// 《妙法莲华经》第 4 章（譬喻品），「讲成故事」：舍利弗说出藏了多年的心事；佛讲一座着火的房子，父亲在里面喊，孩子只顾玩，他改口说门外有羊车、鹿车、牛车，孩子才跑出来，每人得到一辆最好的大车。
// 佛只画光。父亲、孩子、房子、车都在 lotus-stage.js（richman、boy…、oldhouse、oldhall、kidcart、greatcart）。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { HALL as DOOR, PEAK, lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const HILL = { cx: 200, cy: 150, z: 1, st: 1, kn: 0, palm: 1, bow: 0, head: 0, robes: 0, fall: 0, br: 1, kash: 0, awe: 0 };
// 老房子里面。fire 火多近；fx 父亲站在哪；crouch 蹲下；call 张开手喊；play 1 玩 → 0 停下来听；run 0 → 1 往门口跑；wave 最小的那个挥手；drop 木牛掉了；bits 草往下掉
const IN = { cx: 200, cy: 150, z: 1, fire: 0.45, fx: 372, crouch: 0, call: 0, play: 1, run: 0, wave: 0, drop: 0, bits: 0 };
const START = {
  hill: { ...HILL, cx: 230, z: 1.2 }, names: { cx: 90, cy: 140, z: 1.2, n: 0 }, alone: { cx: -210, cy: 150, z: 1.2 }, shore: { cx: 200, cy: 160, z: 1.4 }, mara: { cx: 200, cy: 150, z: 1.2, on: 0 },
  land: { cx: 60, cy: 190, z: 1.3, on: 0 }, past: { cx: 60, cy: 150, z: 1.3 }, sky: { cx: 200, cy: 150, z: 1.1 },
  house: { cx: 200, cy: 150, z: 1, fire: 0, ox: 266, look: 0, near: 0 }, room: { ...IN, fire: 0, fx: 600, cx: 90, cy: 170, z: 1.5 }, fire: IN, block: { cx: 260, cy: 176, z: 1.6 },
  cross: { cx: 200, cy: 160, z: 1.2, sit: 0, kids: 0 }, carts: { cx: 420, cy: 150, z: 1, x: 160 }, none: { cx: 200, cy: 170, z: 1.3 }, ride: { cx: 200, cy: 150, z: 1.1, day: 0 },
  worldIn: { cx: 90, cy: 160, z: 1.3 }, worldOut: { cx: 200, cy: 150, z: 1.6, out: 0 }, three: { cx: 200, cy: 160, z: 1.1, one: 0 }, wait: { cx: 260, cy: 160, z: 1.3 }, listen: { cx: 200, cy: 160, z: 1.2 },
};
Object.assign(START, {
  hillFar: { ...HILL, cx: 170, cy: 180, z: 1.9 }, hillGlad: { ...HILL, st: 0, kn: 1, cx: 200, cy: 150, z: 1 }, hillBack: { ...HILL, st: 0, kn: 1, robes: 1, head: 1, cx: 60, cy: 180, z: 1.6 }, hillAsk: { ...HILL, st: 0, kn: 1, robes: 1, cx: 256, cy: 152, z: 1.6 }, hillEnd: { ...HILL, st: 0, kn: 0, robes: 1, cx: 200, cy: 150, z: 0.9 },
  houseIn: { cx: 230, cy: 160, z: 1.2, fire: 0.45, ox: 292, look: 1, near: 0 }, fireDoor: { ...IN, fx: 300, call: 0, cx: 300, cy: 160, z: 1.3, fire: 0.6 }, fireAsk: { ...IN, fx: 256, crouch: 0, fire: 0.75, cx: 200, cy: 170, z: 1.2 }, fireRun: { ...IN, fx: 330, crouch: 0, play: 0, drop: 1, fire: 0.85, cx: 240, cy: 160, z: 1 },
  houseEnd: { cx: 260, cy: 150, z: 1.2, fire: 0.8, ox: 330, look: 0, near: 2 }, crossAsk: { cx: 200, cy: 160, z: 1.4, sit: 1, kids: 1 }, crossLove: { cx: 200, cy: 170, z: 1.7, sit: 1, kids: 1 }, carts2: { cx: 160, cy: 150, z: 1.4, x: 200 }, father: { cx: 200, cy: 160, z: 1.8, sit: 1, kids: 0 },
});
export const BEATS = chain(START, [
  ['舍利弗合着手掌望着佛', 'hill', 7, { cx: 226, cy: 150, z: 1.4 }],
  ['我心中的焦灼已经消除了', 'hill', 6, { bow: 0.25, cx: 158, cy: 152, z: 2.4 }],
  ['从前他常常听见', 'names', 9, { n: 1, cx: 214, cy: 146, z: 1.0 }],
  ['白天，他一个人到山洞里去', 'alone', 9, { cx: 230 }],
  ['我到底是失去了', 'shore', 8, { cx: 200, cy: 176, z: 2 }],
  ['刚才佛开口的时候', 'mara', 8, { on: 1, cx: 232, cy: 148, z: 1.35 }],
  ['听到后来，他不怕了', 'hillFar', 6, { br: 1.2, cx: 152, cy: 158, z: 2.8 }],
  ['你跟着我学，不是从这一生', 'past', 9, { cx: 560, z: 1.05 }],
  ['将来有一天，你也会成佛', 'land', 7, { on: 0.58, cx: 170, cy: 176, z: 1.35 }],
  ['那个世界又平又干净', 'land', 9, { on: 1, cx: 260, cy: 140, z: 0.8 }],
  ['你应当欢喜', 'hillGlad', 6, { br: 1.3, cx: 230, cy: 152, z: 1.5 }],
  ['满山的人都替他高兴', 'hillGlad', 7, { robes: 1, cx: 220, cy: 156, z: 1.05 }],
  ['天上的神也把衣服抛下来', 'sky', 8, { cx: 200, cy: 120, z: 0.95 }],
  ['舍利弗回头看', 'hillBack', 6, { cx: 70, cy: 188, z: 1.9 }],
  ['他对佛说，自己', 'hillAsk', 6, { bow: 0.35, cx: 186, cy: 172, z: 2 }],
  ['我还要给你打个比方', 'hillAsk', 6, { bow: 0, cx: 290, cy: 150, z: 1.7 }],
  ['从前有一位老人家', 'house', 8, { cx: 200, cy: 146, z: 0.95 }],
  ['屋顶盖着草', 'house', 8, { cx: 130, cy: 112, z: 2 }],
  ['老人家有一大群孩子', 'room', 8, { cx: 200, cy: 172, z: 1.15 }],
  ['有一天，他刚走出门外', 'house', 8, { fire: 0.7, ox: 352, near: 1, cx: 236, cy: 140, z: 0.92 }],
  ['他自己已经在外面了', 'houseIn', 6, { ox: 330, cx: 318, cy: 176, z: 2 }],
  ['他听得见他们的声音', 'fire', 7, { cx: 140, cy: 176, z: 1.45 }],
  ['他冲了进去', 'fire', 6, { fx: 262, call: 0.6, cx: 262, cy: 160, z: 1.35 }],
  ['他力气很大', 'fire', 6, { fx: 236, call: 1, cx: 214, cy: 172, z: 1.8 }],
  ['可是门只有一扇', 'fire', 7, { call: 0.3, cx: 286, cy: 162, z: 1.1 }],
  ['来呀，孩子们，快出来', 'fireDoor', 6, { call: 1, cx: 268, cy: 158, z: 1.7 }],
  ['孩子们听见了', 'fireDoor', 7, { cx: 150, cy: 184, z: 1.7 }],
  ['只是在那里跑来跑去', 'fireDoor', 7, { play: 2, cx: 176, cy: 160, z: 1.05 }],
  ['最小的一个抱着', 'fireDoor', 6, { play: 1, wave: 1, cx: 172, cy: 210, z: 2.9 }],
  ['梁上的草往下掉', 'fireDoor', 6, { fire: 0.8, bits: 1, cx: 190, cy: 92, z: 1.35 }],
  ['说火，他们听不懂', 'fireAsk', 6, { call: 0, cx: 232, cy: 150, z: 2.2 }],
  ['他蹲下来，不再喊火', 'fireAsk', 7, { crouch: 1, call: 1, cx: 206, cy: 196, z: 2 }],
  ['屋里的笑声停了', 'fireAsk', 6, { play: 0, call: 0.5, cx: 140, cy: 186, z: 1.5 }],
  ['木头牛掉在了地上', 'fireAsk', 5, { drop: 1, cx: 174, cy: 228, z: 3.2 }],
  ['谁也不等谁', 'fireRun', 7, { run: 0.55, cx: 266, cy: 164, z: 1.15 }],
  ['一个，两个，三个', 'fireRun', 8, { run: 1, cx: 330, cy: 170, z: 1.8 }],
  ['在他们身后，整座房子', 'houseEnd', 8, { fire: 1, ox: 420, cx: 290, cy: 138, z: 0.86 }],
  ['村子的十字路口', 'cross', 7, { sit: 1, kids: 0.6, cx: 210, cy: 170, z: 1.5 }],
  ['孩子们围了上来', 'crossAsk', 6, { cx: 200, cy: 174, z: 1.7 }],
  ['没有羊车，也没有鹿车', 'none', 7, { cx: 216, cy: 176, z: 1.6 }],
  ['他叫人牵出来的，是大车', 'carts', 9, { x: 120, cx: 250, cy: 146, z: 0.92 }],
  ['每人一辆，全都一样大', 'crossLove', 6, { cx: 172, cy: 176, z: 2.3 }],
  ['孩子们爬了上去', 'carts2', 7, { cx: 180, cy: 146, z: 1.6 }],
  ['佛讲到这里，停下来问', 'hillAsk', 6, { cx: 260, cy: 154, z: 1.35 }],
  ['不算，世尊', 'hillAsk', 6, { bow: 0.1, cx: 158, cy: 178, z: 2.5 }],
  ['就是我们住的这个世界', 'worldOut', 9, { out: 1, z: 0.72, cy: 130 }],
  ['烧着的，是生病', 'worldIn', 8, { cx: 200, cy: 164, z: 1.25 }],
  ['人在里面忙着争', 'worldIn', 7, { cx: 330, cy: 166, z: 1.5 }],
  ['要是直接对他们讲', 'three', 7, { cx: 200, cy: 160, z: 0.98 }],
  ['等他们跑出来了', 'three', 8, { one: 1, cx: 200, cy: 150, z: 0.95 }],
  ['佛又念起诗', 'hillEnd', 6, { cx: 226, cy: 150, z: 1.25 }],
  ['我为孩子们操心', 'father', 6, { cx: 206, cy: 188, z: 2.5 }],
  ['孩子们都出来以后', 'father', 7, { kids: 1, cx: 196, cy: 166, z: 1.35 }],
  ['孩子们坐着车，往四面八方', 'ride', 9, { day: 1, cx: 214, cy: 146, z: 0.95 }],
  ['佛望着满山的人', 'hillEnd', 7, { br: 1.3, cx: 170, cy: 146, z: 0.76 }],
  ['其实那只是跑出了大门', 'wait', 7, { cx: 190, cy: 158, z: 1.05 }],
  ['佛把这件事交给了舍利弗', 'hillEnd', 6, { kn: 1, cx: 246, cy: 156, z: 1.6 }],
  ['要讲给不发脾气的人听', 'listen', 8, { cx: 206, cy: 168, z: 1.5 }],
  ['舍利弗合着掌，把话', 'hillEnd', 6, { bow: 0.5, cx: 168, cy: 188, z: 2.5 }],
  ['坐在旁边的大迦叶', 'hillEnd', 8, { bow: 0.1, kash: 1, cx: 56, cy: 172, z: 1.85 }],
]);

const sets = (K) => {
  const { g } = K, S = lotusStage(K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, buddha, bodhisattva, listeners, seat, cam, stars, ridge, flat, curve, shape, u1, tree, oldhouse, greatcart, kidcart } = S;
  const moving = (p, B, k, e) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  /** 披在空中 / 搭在座上的一件衣服 */
  const robe = (x, y, k, c, d, now, r = 0) => put(x, y, k, () => { const w = Math.sin(now * 2 + x) * 3; shape(c, () => { g.moveTo(-22, -7); g.quadraticCurveTo(-8, -15 + w, 4, -8); g.quadraticCurveTo(16, -3 - w, 26, -9); g.quadraticCurveTo(21, 6, 25, 13); g.quadraticCurveTo(10, 9 + w, -2, 12); g.quadraticCurveTo(-14, 15, -24, 9); g.quadraticCurveTo(-19, 2, -22, -7); }); curve(d, 2, () => { g.moveTo(-15, -6); g.quadraticCurveTo(-10, 4, -13, 10); g.moveTo(6, -6); g.quadraticCurveTo(9, 3, 5, 10); }); limb([[-24, 9], [-2, 12], [25, 13]], '#f4cf7d', 1.8); }, r);
  const COL = [['#d9833a', '#b0642a'], ['#f3ead9', '#cfc2a6'], ['#c94a68', '#a23753'], ['#3f8f94', '#2d7276'], ['#e0a04a', '#b87c32'], ['#8a62a8', '#6c4a88']];
  const hill = ({ now, p }) => {
    const v = cam(p, now); S.peak(v, now, { time: 'day' });
    lens(v, 1, () => {
      bodhisattva('maitreya', 206, 134, now, { r: 7.5 }); bodhisattva('manjushri', 246, 138, now, { r: 7.5 }); for (let n = 0; n < 5; n++) bodhisattva(['255,190,190', '178,236,206', '200,226,255'][n % 3], [46, 88, 470, 506, -20][n], [146, 134, 140, 150, 140][n], now, { r: 5, seat: 0, bright: 0.5 });
      listeners(-560, 250, 203, 28, 3, 0.5, now, { gone: 0.25 }); listeners(410, 1000, 203, 20, 3, 0.5, now, { face: -1, o: 90, gone: 0.2 }); seat(PEAK.seat, 232, 1);
      // 一件件衣服飞过去，披在佛座上
      if (p.robes > 0.02) for (let n = 0; n < 11; n++) { const t = ramp(p.robes, n * 0.05, 0.5 + n * 0.05), x0 = n % 2 ? 470 + n * 12 : 20 + n * 16, x = lerp(x0, PEAK.seat - 44 + (n * 37) % 90, t), y = lerp(214, 208 + (n % 3) * 7, t) - Math.sin(t * Math.PI) * 86; if (t > 0.02) robe(x, y, 0.74, ...COL[n % 6], t < 1 ? now : 0, (1 - t) * Math.sin(n * 2) * 0.8); }
      buddha(PEAK.seat, PEAK.light, now, { bright: p.br });
      monk('maudgalyayana', 88, 246, { now }); monk('kashyapa', 34, 240, { now, palm: p.kash > 0.5 ? 0 : 0.3, nod: p.kash * 0.24 }); monk('monk3', -30, 245, { now }); monk('gotami', 440, 240, { now, face: -1, palm: 0.6 }); monk('nun', 488, 246, { now, face: -1 }); monk('ananda', 388, 246, { now, face: -1, palm: p.robes ? 1 : 0 });
      monk('shariputra', 150, 243, { now, stand: p.st, kneel: p.kn > 0.5 ? 1 : 0, palm: p.palm, bow: p.bow, face: p.head > 0.5 ? -1 : 1 });
      if (p.kash > 0.05) { const a = p.kash; glow(22, 116, 46, 0.55 * a, '255,226,170'); for (const [x, y, r] of [[34, 146, 2.4], [30, 138, 3.6]]) oval(x, y, r, r, `rgba(255,248,228,${0.8 * a})`); oval(20, 112, 32, 19, `rgba(255,248,228,${0.88 * a})`); fade(a, () => { person('richman2', 6, 128, { k: 0.26 }); person('lostson', 36, 128, { k: 0.24, face: 1 }); }); }
    });
  };
  // ── 孩子 ──
  const KIDS = [['boy', 56, 246, 0.64, 'cross'], ['girl', 92, 250, 0.6, 'chase'], ['boy2', 128, 240, 0.66, 'ball'], ['boy3', 172, 252, 0.5, 'ox'], ['boy2', 20, 240, 0.58, 'chase'], ['boy', 206, 238, 0.62, 'top'], ['girl', -16, 250, 0.6, 'cross']]; // [谁, x, y, 大小, 在玩什么]；最小的那个是第四个（木牛）
  const woodox = (x, y, k, r = 0) => put(x, y, k, () => put(0, 0, 0.3, () => S.ox(0, 0, 1, 0, { c: '#e0a040', d: '#b87c2a', horn: '#8a4a2a' })), r);
  const kid = (i, now, p) => {
    const [w, x0, y, k, act] = KIDS[i], small = act === 'ox', wild = cl(p.play - 1), stop = p.play < 0.5, t = p.run > 0.01 ? cl((p.run - (small ? 0.42 : i * 0.045)) / 0.52) : 0;
    if (t > 0.01) { const x = lerp(x0, DOOR.door, t); if (x > DOOR.door - 6) return; person(w, x, lerp(y, 232, t), { k, step: now * 11 + i, lean: 0.28, h1: [24, -62 + (i % 2) * 8], h2: i % 2 ? [20, -70] : [-10, -50] }); return; }
    if (stop) { person(w, x0, y, { k, nod: -0.24, face: 1, h1: small ? undefined : [12, -50] }); return; }
    if (wild > 0.2 && !small) { const a = now * 1.5 + i * 1.3, x = x0 + Math.sin(a) * 34; person(w, x, y, { k, face: Math.cos(a) > 0 ? 1 : -1, step: now * 9 + i, lean: 0.14, h1: [20, -70], h2: [-12, -64], nod: Math.sin(now * 0.9 + i) > 0.3 ? -0.2 : 0 }); return; }
    if (act === 'cross') person(w, x0, y, { k, sit: 1, seat: 9, legs: 'cross', lean: 0.18, nod: 0.24, h1: [27, -20 + Math.sin(now * 3 + i) * 3], h2: [24, -16] });
    if (act === 'chase') { const a = now * 1.2 + i * 2; person(w, x0 + Math.sin(a) * 15, y, { k, face: Math.cos(a) > 0 ? 1 : -1, step: now * 8 + i, lean: 0.12, h1: [20, -66], h2: [-10, -60] }); }
    if (act === 'ball') { const u = u1(now * 0.8), h = Math.sin(u * Math.PI); person(w, x0, y, { k, h1: [24, -62 - h * 10], h2: [18, -58 - h * 10], nod: -0.16 }); oval(x0 + 19, y - 50 - h * 40, 7, 7, '#c2413c'); limb([[x0 + 13, y - 52 - h * 40], [x0 + 25, y - 48 - h * 40]], '#fdf3de', 2); }
    if (act === 'top') { person(w, x0, y, { k, face: -1, sit: 1, seat: 12, lean: 0.34, nod: 0.2, h1: [30, -26], h2: [26, -20] }); put(x0 - 30, y + 4, 1, () => { poly([[-7, -13], [7, -13], [0, 0]], '#3a979c'); limb([[0, -13], [0, -19]], '#8a5a34', 2); }, Math.sin(now * 9) * 0.12); }
    if (small) { const wv = p.wave; person(w, x0, y, { k, sit: 1, seat: 9, legs: 'cross', face: 1, nod: lerp(0.24, -0.16, wv > 0.5 && Math.sin(now * 0.7) > -0.4 ? 1 : 0), h1: wv > 0.2 ? [22 + Math.sin(now * 7) * 6, -70] : [22, -26], h2: [20, -24] }); woodox(x0 + 13, y - 5, 0.85); }
  };
  const room = ({ s, now, p, B }) => {
    const v = cam(p, now); S.oldhall(v, now, { fire: p.fire, open: 1 });
    lens(v, 1, () => {
      const run = p.run; for (const i of [1, 5, 2, 4, 0, 6, 3]) if (!(KIDS[i][4] === 'ox' && run > 0.72)) kid(i, now, p);
      if (p.drop > 0.02) { const u = cl(p.drop); woodox(188, lerp(226, 254, u) - Math.sin(u * Math.PI) * 4, 0.9, lerp(0, 1.5, u)); if (u > 0.7) for (const d of [-1, 1]) oval(188 + d * 12, 255, 5 * (u - 0.7) * 3, 1.6, 'rgba(210,170,140,.5)'); }
      const go = moving(p, B, 'fx', 2), c = p.call, cr = p.crouch, sway = Math.sin(now * 3) * 3 * c, last = ramp(run, 0.72, 1), fx = p.fx;
      if (fx < 560) { if (run > 0.72) { const x = lerp(330, 366, last); person('richman', x, 238, { k: 1, step: last < 0.98 ? x / 6 : null, lean: 0.1, h1: [22, -60], h2: [18, -52] }); person('boy3', x + 13, 214, { k: 0.5, sit: 1, seat: 12, face: -1, h1: [16, -44], h2: [14, -40] }); }
        else person('richman', fx, 240, { k: 1, face: -1, step: go ? fx / 7 : null, sit: cr * 0.8, seat: 26, lean: 0.1 + 0.16 * c + cr * 0.12, nod: p.fire > 0.7 && !c && !cr ? 0.24 : 0, h1: c || cr ? [lerp(20, 38, c), lerp(-52, -76, c) + cr * 26 + sway] : run > 0.02 ? [30, -64] : [12, -58], h2: c || cr ? [lerp(16, 34, c), lerp(-48, -56, c) + cr * 20 - sway] : undefined }); }
      if (p.bits > 0.02) for (let n = 0; n < 12; n++) { const u = u1(RN[n] + now * (0.24 + RN[n + 9] * 0.12)), x = 60 + RN[n + 20] * 260 + Math.sin(now * 2 + n) * 6, y = 16 + u * u * 226; glow(x, y, 14, 0.7 * p.bits, '255,170,80'); limb([[x - 6, y], [x + 6, y - 4]], '#ffcf6a', 3); limb([[x - 4, y - 5], [x + 1, y - 11]], '#f0803a', 2.4); }
    });
    if (p.fire > 0.6) { g.fillStyle = `rgba(120,40,20,${0.12 * p.fire})`; g.fillRect(-1600, -900, 3600, 2200); }
  };
  const house = ({ now, p, B }) => {
    const v = cam(p, now); S.wild(v, now, { time: 'dusk' });
    lens(v, 1, () => {
      tree(-60, 236, 1.2, '#6f7a5e', '#5a644e'); tree(470, 238, 1.3, '#6f7a5e', '#5a644e');
      oldhouse(190, 232, 1.06, now, { fire: p.fire, inside: () => { if (p.near < 1.5) { person('boy', -6, -4, { k: 0.4, step: now * 7, face: Math.sin(now * 1.3) > 0 ? 1 : -1 }); person('girl', 10, -2, { k: 0.38, sit: 1, seat: 9, legs: 'cross' }); } } });
      if (p.fire < 0.05) { // 猫头鹰、蛇
        for (const [x, y] of [[112, 86], [128, 88]]) { oval(x, y, 6, 8, '#6f5a5e'); oval(x, y - 7, 5.4, 5, '#8a7276'); poly([[x - 5, y - 10], [x - 3, y - 14], [x - 1, y - 11]], '#8a7276'); poly([[x + 5, y - 10], [x + 3, y - 14], [x + 1, y - 11]], '#8a7276'); if (Math.sin(now * 0.9 + x) > -0.8) { oval(x - 2, y - 7, 1.3, 1.5, '#ffe19a'); oval(x + 2, y - 7, 1.3, 1.5, '#ffe19a'); } }
        curve('#5f7f4e', 4, () => { g.moveTo(96, 164); for (let n = 1; n < 8; n++) g.lineTo(96 + n * 5, 164 - n * 3 + Math.sin(n * 1.6 + now * 2) * 3); }); oval(134, 143 + Math.sin(7.4 * 1.6 + now * 2) * 2, 4, 3, '#5f7f4e'); }
      const go = moving(p, B, 'ox', 2); if (p.near > 1.5) { [['boy2', 60, 0.66], ['girl', 88, 0.6], ['boy', 112, 0.64], ['boy2', 134, 0.58], ['boy', 38, 0.62], ['girl', 18, 0.6]].forEach(([w, d, k], i) => person(w, p.ox + d, 244 + (i % 3) * 4, { k, step: go ? now * 10 + i : null, lean: go ? 0.2 : 0, h1: go ? [22, -62] : undefined, face: go ? 1 : -1 })); person('richman', p.ox, 244, { step: go ? p.ox / 7 : null, lean: 0.12, h1: [22, -60], h2: [18, -52] }); person('boy3', p.ox + 13, 220, { k: 0.5, sit: 1, seat: 12, face: -1, h1: [16, -44] }); }
      else if (p.fire < 0.05 && p.near < 0.6) person('richman', 330, 244, { face: -1, nod: -0.06 }); else person('richman', p.ox, 244, { face: p.fire > 0.1 ? (go ? 1 : -1) : -1, step: go ? p.ox / 7 : null, lean: p.fire > 0.1 && !go ? -0.1 : 0, h1: p.fire > 0.1 && !go ? [24, -84] : undefined, h2: p.fire > 0.1 && !go ? [18, -74] : undefined });
    });
  };
  /** 村口的十字路口，远处还有烟 */
  const crossroad = (v, now, smoke = 1) => { S.sky('dawn', v, now, { sun: null, hills: ['#9a7a9c', '#8a7f8a'], y: 200 }); lens(v, 0.6, () => { flat(204, '#a3a57c'); for (const [x, i] of [[-150, 0], [-70, 1], [20, 2], [390, 3], [450, 4], [500, 5]]) S.hut(x, 212, 0.86, i % 2 ? 0.6 : 0); if (smoke) { glow(292, 196, 60, 0.7, '255,150,70'); S.flames(292, 208, 44, 20, now); S.smoke(292, 192, 0.3, now, 0.8); } }); lens(v, 1, () => { flat(222, '#b0a670'); poly([[-1500, 236], [1900, 236], [1900, 266], [-1500, 266]], '#ecd2a0'); poly([[176, 222], [226, 222], [330, 520], [70, 520]], '#ecd2a0'); }); };
  const GROUP = [['boy', 116, 246, 0.64], ['girl', 146, 256, 0.6], ['boy2', 88, 254, 0.66], ['boy2', 262, 256, 0.6], ['boy', 292, 246, 0.62], ['girl', 316, 256, 0.6], ['boy3', 238, 250, 0.5]];
  const cross = ({ now, p, B }) => { const v = cam(p, now); crossroad(v, now); lens(v, 1, () => { const s = p.sit, go = moving(p, B, 'kids', 0.02); S.rock(200, 246, 1.05, '#a89088', '#8a7470'); person('richman', 200, 246, { sit: s, seat: 22, lean: 0.05, nod: p.kids > 0.8 ? 0.16 : p.z > 2.2 ? 0.3 : 0.06, breath: Math.sin(now * 3) * 1.2, h1: p.kids > 0.8 ? [32, -46] : [24, -36], h2: p.kids > 0.8 ? [26, -40] : [18, -34] }); GROUP.forEach(([w, x, y, k], i) => { const far = x < 200 ? x - 210 : x + 210, xx = lerp(far, x, p.kids), f = x < 200 ? 1 : -1; person(w, xx, y, { k, face: f, step: go ? now * 9 + i : null, h1: p.kids > 0.8 ? [24, -76 + Math.sin(now * 5 + i) * 5] : [20, -60], h2: i % 2 ? [20, -66 + Math.sin(now * 5 + i + 2) * 5] : undefined, nod: -0.14 }); }); }); };
  const carts = ({ now, p, B }) => { const v = cam(p, now); S.wild(v, now, { time: 'day' }); const go = moving(p, B, 'x', 2) ? 1 : 0; lens(v, 0.72, () => { for (let n = 0; n < 5; n++) greatcart(-260 + n * 250 + p.x * 0.6, 226, 0.6, now + n, { go: 0, shine: 0 }); }); lens(v, 1, () => { flat(238, '#e3cb95'); greatcart(p.x + 20, 256, 1.02, now, { go, roll: p.x, over: p.z > 1.45 || B.at[0] === '孩' ? () => { person('girl', -24, 0, { k: 0.6, sit: 1, seat: 8, h1: [18, -56] }); person('boy', 14, 0, { k: 0.62, h1: [20, -84 + Math.sin(now * 6) * 4], h2: [-8, -80] }); } : undefined }); if (B.at[0] !== '孩') { person('steward', p.x + 214, 256, { face: -1, h1: [30, -60], step: go ? now * 5 : null }); for (const [w, d, k] of [['boy', -100, 0.64], ['girl', -124, 0.6], ['boy2', -150, 0.66]]) person(w, p.x + d + 40, 258, { k, h1: [16, -80 + Math.sin(now * 6 + d) * 4], h2: [10, -78], nod: -0.24 }); } else { person('boy2', p.x - 62, 258, { k: 0.64, lean: 0.24, h1: [26, -78], h2: [22, -70] }); person('boy3', p.x - 96, 260, { k: 0.52, h1: [16, -80 + Math.sin(now * 6) * 5], h2: [-10, -78], nod: -0.2 }); } }); };
  return {
    hill, hillFar: hill, hillGlad: hill, hillBack: hill, hillAsk: hill, hillEnd: hill, house, houseIn: house, houseEnd: house, room, fire: room, fireDoor: room, fireAsk: room, fireRun: room, cross, crossAsk: cross, crossLove: cross, father: cross, carts, carts2: carts,
    /** 从前：一位一位菩萨被叫到名字，亮起来；他坐在边上的暗处 */
    names({ now, p }) { const v = cam(p, now); S.peak(v, now, { time: 'night', fig: 0 }); lens(v, 1, () => { buddha(-10, 146, now, { r: 18 }); seat(-10, 230, 0.9, 1); const C = ['maitreya', 'manjushri', 'avalokiteshvara', 'pratibhana', 'samantabhadra']; C.forEach((c, i) => { const x = 82 + i * 44, y = 196 - (i % 2) * 14, on = ramp(p.n, i * 0.17, i * 0.17 + 0.2); bodhisattva(c, x, y, now, { r: lerp(4, 9, on), bright: 0.3 + 0.8 * on, a: 0.4 + 0.6 * on }); if (on > 0.02 && on < 0.98) glow(lerp(-10, x, on), lerp(146, y, on), 26, 1, '255,240,196'); if (on > 0.9) for (let n = 0; n < 5; n++) { const t = n * 1.26 + now * 0.4; oval(x + Math.cos(t) * 17, y + Math.sin(t) * 14, 1.8, 1.8, 'rgba(255,240,196,.9)'); } }); monk('shariputra', 344, 244, { now, face: -1, nod: 0.34 * p.n, bow: 0.1 }); }); },
    /** 一个人走：山洞口、林子边，镜头跟着他 */
    alone({ s, now, p, B }) { const v = cam(p, now); S.sky('pale', v, now, { sun: null, hills: ['#9ab0ac', '#86a094'], y: 200 }); lens(v, 0.5, () => { poly([[-1500, 400], [-560, 60], [-420, 30], [-280, 70], [-120, 190], [0, 220], [1900, 230], [1900, 500]], '#93a09a'); }); lens(v, 1, () => { flat(222, '#a3b384'); poly([[-900, 260], [-760, 60], [-520, -30], [-330, 20], [-216, 130], [-170, 236], [-900, 300]], '#7f8478'); shape('#38404a', () => { g.moveTo(-370, 238); g.quadraticCurveTo(-366, 128, -304, 124); g.quadraticCurveTo(-246, 132, -242, 238); }); S.footprints(-250, p.cx - 30, 244, 40, 'rgba(90,100,70,.35)'); for (const [x, k] of [[-96, 1.1], [40, 0.9], [330, 1.6], [460, 1.1]]) tree(x, 232, k, '#6f9f7a', '#588864'); S.rock(130, 236, 0.9); const go = s < B.dur && moving(p, B, 'cx', 4); monk('shariputra', p.cx - 8, 246, { now, stand: 1, step: go ? p.cx / 7.5 : null, nod: 0.3 }); }); },
    shore({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: [90, 142, 20], hills: ['#8a5580', '#6f4872'], y: 184 }); lens(v, 1, () => { box(-1600, 186, 3600, 40, '#b0708a'); for (let n = 0; n < 24; n++) { const x = -400 + u1(RN[n] + now * 0.012) * 1200; limb([[x, 190 + RN[n + 40] * 32], [x + 22, 190 + RN[n + 40] * 32]], 'rgba(255,220,190,.55)', 1.8); } poly([[-1600, 224], [120, 228], [300, 220], [1900, 226], [1900, 900], [-1600, 900]], '#7a6470'); tree(318, 236, 1.7, '#5f5a6a', '#4c4858'); S.rock(196, 246, 1.1, '#8a7080', '#6e5868'); monk('shariputra', 200, 226, { now, face: -1, nod: 0.36, bow: 0.12 }); for (let n = 0; n < 7; n++) limb([[60 + n * 9, 232], [57 + n * 10 + Math.sin(now + n) * 2, 204 - (n % 3) * 8]], '#5f6a5e', 2.4); }); },
    /** 会不会是魔变的：同一团光，在他眼里发紫、发冷，然后又暖回来 */
    mara({ s, now, p }) { const v = cam(p, now), m = p.on * (1 - ramp(s, 5, 7)); S.peak(v, now, { time: 'day' }); g.fillStyle = `rgba(34,16,56,${0.72 * m})`; g.fillRect(-1600, -900, 3600, 2200); lens(v, 1, () => { seat(PEAK.seat, 232, 1); if (m > 0.02) { put(PEAK.seat, 142, 1, () => { for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.3, l = 62 + 14 * Math.sin(now * 3 + n * 2); poly([[Math.cos(t - 0.12) * 26, Math.sin(t - 0.12) * 26], [Math.cos(t + 0.1) * l, Math.sin(t + 0.1) * l], [Math.cos(t + 0.24) * 26, Math.sin(t + 0.24) * 26]], `rgba(120,50,140,${0.75 * m})`); } }); glow(PEAK.seat, 142, 110, 0.7 * m, '190,90,210'); } buddha(PEAK.seat, 142, now, { a: 1 - 0.55 * m, bright: 1 - 0.4 * m }); monk('shariputra', 150, 243, { now, stand: 1, bow: -0.36 * m, h1: [lerp(16, 26, m), lerp(-64, -82, m)], h2: [lerp(14, 20, m), lerp(-62, -72, m)] }); }); },
    /** 很久很久以前：他一世一世跟着同一团光 */
    past({ now, p, B }) { const v = cam(p, now); S.space(v, now, { cs: ['#161640', '#43326e', '#b07a86'], clouds: 1 }); lens(v, 1, () => { [['page', 40], ['farmer', 170], ['brahmin', 300], ['woman2', 430], ['merchant', 560]].forEach(([w, x], i) => { oval(x + 30, 240, 62, 10, 'rgba(236,220,240,.5)'); buddha(x + 66, 178, now + i, { r: 11 }); person(w, x, 240, { k: 0.86, h1: [16, -64], h2: [14, -62], breath: Math.sin(now + i) * 0.5 }); }); oval(720, 240, 70, 10, 'rgba(236,220,240,.5)'); buddha(756, 176, now, { r: 13 }); monk('shariputra', 690, 240, { now, stand: 1, palm: 1, k: 0.92 }); }); },
    /** 莲华光佛的世界：蓝宝石的地、金绳的格子、宝树 */
    land({ now, p }) { const v = cam(p, now), o = p.on; wash(['#3f6fb0', '#9fc4d8', '#fbe6cc'], -100, 160); lens(v, 0.4, () => { for (let n = 0; n < 9; n++) oval(-400 + n * 140, 60 + RN[n] * 60, 70, 9, 'rgba(255,250,240,.6)'); }); lens(v, 1, () => { const H = 150; flat(H, '#2f62a8'); { const q = g.createLinearGradient(0, H, 0, 300); q.addColorStop(0, 'rgba(190,226,250,.85)'); q.addColorStop(1, 'rgba(60,110,190,0)'); g.fillStyle = q; g.fillRect(-1600, H, 3600, 200); } const row = [150, 160, 175, 197, 230, 280, 360]; row.forEach((y, i) => limb([[-1500, y], [-1500 + 3400 * cl(o * 1.5), y]], '#f6d98c', 1 + i * 0.6)); for (let n = -14; n < 19; n++) { const u = cl(o * 1.6), xb = 200 + n * 150, xt = 200 + n * 34; limb([[xb, 420], [lerp(xb, xt, u), lerp(420, H, u)]], '#f6d98c', 2); } const T = (x, y, k, i) => put(x, y, k, () => { limb([[0, 0], [0, -46]], '#e9b44c', 6); limb([[0, -40], [-18, -60]], '#e9b44c', 4); limb([[0, -40], [18, -62]], '#e9b44c', 4); const c = [['#8fd8c4', '#5fb0a4'], ['#f2b0c0', '#d98a9e'], ['#c4b0ee', '#9c86cf']][i % 3]; for (const [a, b, r] of [[-22, -68, 18], [22, -70, 18], [0, -86, 22]]) { oval(a, b, r, r * 0.86, c[1]); oval(a - 2, b - 3, r * 0.8, r * 0.66, c[0]); } for (let n = 0; n < 9; n++) { const s = 1 + 0.3 * Math.sin(now * 2 + n); oval(-28 + RN[n + i] * 56, -98 + RN[n + 20 + i] * 42, 2.6 * s, 2.6 * s, n % 2 ? '#fff6dc' : '#ffd36a'); } }); for (let r = 0; r < 4; r++) for (let n = -7; n < 9; n++) { const y = [167, 186, 213, 255][r], w = 34 + (y - H) * 0.43, x = 200 + (n + 0.5) * w; if (Math.abs(x - 200) < 30 && r > 0) continue; const on = cl(o * 2.4 - 0.5 - RN[(n + 9) * 5 + r] * 0.8); if (on > 0.03) T(x, y, on * [0.22, 0.34, 0.52, 0.86][r], n + 9 + r); } if (o > 0.3) { buddha(200, 146, now, { r: 20, a: ramp(o, 0.3, 0.8) }); S.lotus(200, 200, 1.7 * ramp(o, 0.3, 0.8), '#f0a6b4', '#fbdce0'); } }); if (p.on < 0.6) lens(v, 1, () => { monk('shariputra', 118, 236, { now, stand: 1, palm: 1, k: 0.9 }); }); },
    sky({ now, p }) { const v = cam(p, now); wash(['#2c6f8c', '#8cc4bc', '#f4e6bc']); lens(v, 1, () => { S.devas(200, 34, 1, now, 7, 66); for (let n = 0; n < 6; n++) { const x = -40 + n * 96, y = 86 + (n % 2) * 18 + Math.sin(now * 1.3 + n) * 4; put(x, y, 0.8, () => { S.drum(0, 16, 1, n % 2 ? '#3a979c' : '#b8433a'); }, Math.sin(now * 8 + n) * 0.06); for (const d of [-1, 1]) { const h = Math.abs(Math.sin(now * 6 + n + d)) * 7; limb([[x + d * 16, y - 26 - h], [x + d * 4, y - 13]], '#fdf3de', 2.6); oval(x + d * 16, y - 27 - h, 3, 3, '#f0b451'); } } for (let n = 0; n < 15; n++) { const u = u1(RN[n] + now * 0.07); robe(-90 + RN[n + 30] * 600 + Math.sin(now + n) * 18, 70 + u * 210, 0.7 + RN[n + 9] * 0.4, ...COL[n % 6], now + n, now * 0.7 + n); } }); lens(v, 1, () => S.flowers(now, 1)); },
    /** 原来等着的地方，羊车鹿车都没有：孩子东张西望 */
    none({ now, p }) { const v = cam(p, now); crossroad(v, now, 0); lens(v, 1, () => { person('boy', 170, 248, { k: 0.64, face: Math.sin(now * 1.4) > 0 ? 1 : -1, h1: [10, -92], nod: -0.05 }); person('girl', 204, 254, { k: 0.6, face: Math.sin(now * 1.1 + 2) > 0 ? 1 : -1, h1: [14, -74] }); person('boy3', 236, 256, { k: 0.5, face: 1, nod: 0.1, h1: [10, -74] }); person('boy2', 140, 256, { k: 0.66, face: -1, h1: [10, -94] }); const I = (x, y, f) => { oval(x, y, 38, 24, 'rgba(255,250,236,.86)'); for (const [a, b, r] of [[26, 27, 4.4], [32, 36, 2.8]]) oval(x - (x > 200 ? 1 : -1) * a, y + b, r, r, 'rgba(255,250,236,.86)'); put(x - 6, y + 12, 0.46, f); }; I(130, 130, () => { kidcart(0, 0, 0.8, now, { kind: 'goat' }); }); I(276, 128, () => { kidcart(0, 0, 0.8, now, { kind: 'deer' }); }); }); },
    ride({ now, p }) { const v = cam(p, now), d = p.day, t = d < 0.38 ? 'dusk' : d < 0.72 ? 'night' : 'dawn'; S.sky(t, v, now, { sun: t === 'night' ? [300, 36, 15] : [t === 'dusk' ? 80 : 320, 130, 19], snow: 1, hills: t === 'night' ? ['#232c60', '#22305a'] : ['#8a6a94', '#6f7480'], y: 176 }); lens(v, 1, () => { const G = t === 'night' ? ['#26365c', '#3f4a78'] : ['#9aa97c', '#ecd2a0']; flat(180, G[0]); curve(G[1], 26, () => { g.moveTo(-500, 330); g.quadraticCurveTo(80, 250, 200, 214); g.quadraticCurveTo(300, 190, 330, 182); }); curve(G[1], 26, () => { g.moveTo(900, 330); g.quadraticCurveTo(330, 250, 200, 214); g.quadraticCurveTo(80, 192, 40, 182); }); const kids = (a, b) => () => { person(a, -20, 0, { k: 0.6, sit: 1, seat: 8, h1: [18, -70] }); person(b, 16, 0, { k: 0.6, sit: 1, seat: 8 }); }, r = now * 22; greatcart(292, 196, 0.24, now, { go: 1, roll: r, shine: 0, over: kids('boy', 'girl') }); greatcart(96, 200, 0.28, now + 1, { go: 1, roll: r, shine: 0, face: -1, over: kids('boy2', 'boy') }); greatcart(330, 246, 0.56, now + 2, { go: 1, roll: r, shine: t === 'night' ? 0.8 : 0.3, over: kids('girl', 'boy2') }); greatcart(80, 262, 0.66, now + 3, { go: 1, roll: r, shine: t === 'night' ? 0.8 : 0.3, face: -1, over: kids('boy', 'boy3') }); }); },
    /** 从房子往后退：原来房子就是一整个世界，屋顶下面是城、田、人 */
    worldOut({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#0a0e2c', '#2a1f4e', '#6a3a50'], clouds: 0 }); lens(v, 1, () => { glow(200, 150, 330, 0.6, '255,130,60'); box(6, 96, 388, 156, '#6a3a34'); g.save(); g.beginPath(); g.rect(16, 100, 368, 146); g.clip(); { const q = g.createLinearGradient(0, 100, 0, 246); q.addColorStop(0, '#7a3a4a'); q.addColorStop(1, '#f0a060'); g.fillStyle = q; g.fillRect(16, 100, 368, 146); } for (let n = 0; n < 8; n++) S.townhouse(20 + n * 48, 226, 38, 34 + RN[n + 5] * 34, n, {}); box(16, 224, 368, 30, '#a9705c'); S.crowd(24, 376, 238, 16, 0.5, now, { rows: 2 }); for (const [x, h] of [[44, 40], [128, 24], [300, 50], [362, 34]]) S.flames(x, 226, 34, h, now + x); g.restore(); for (const [a, t] of [[8, 5], [136, -4], [266, 4], [392, -5]]) limb([[a, 252], [a + t, 98]], '#4a2a2a', 10); poly([[-24, 100], [40, 34], [118, 26], [132, 48], [164, 24], [268, 22], [288, 44], [316, 28], [364, 40], [424, 96]], '#5a3430'); poly([[-24, 100], [424, 96], [422, 106], [-22, 110]], '#3f2424'); for (const [x, y, w, h] of [[30, 52, 54, 50], [126, 40, 40, 60], [216, 26, 70, 70], [294, 40, 40, 54], [380, 66, 46, 46]]) S.flames(x, y, w, h, now + x); S.smoke(200, 30, 1.2, now, 0.8); poly([[-60, 252], [460, 252], [380, 300], [230, 330], [120, 318], [10, 290]], '#4a2f3a'); }); },
    /** 房子里面的大人：躺着的病人、老人、分开的两个人；另一头在争钱、下棋 */
    worldIn({ now, p }) { const v = cam(p, now); S.oldhall(v, now, { fire: 0.62, open: 0.6 }); lens(v, 1, () => { S.couch(72, 246, 0.8, '#b0908a', '#8a6460'); S.sleeper('sickman', 72, 218, 0.78, now); person('nurse', 20, 248, { k: 0.86, lean: 0.24, nod: 0.24, h1: [30, -46] }); person('oldman', 146, 250, { k: 0.9, lean: 0.34, nod: 0.24, h1: [22, -44] }); limb([[166, 212], [168, 250]], '#8a5a34', 3); person('woman', 196, 246, { k: 0.86, face: 1, h1: [26, -58], nod: 0.16 }); person('traveller2', 240, 246, { k: 0.88, face: -1, h1: [26, -58], nod: 0.16 }); S.chest(332, 254, 0.7, 0); person('merchant', 296, 250, { k: 0.9, lean: 0.2, h1: [32, -44 + Math.sin(now * 5) * 3], h2: [28, -40] }); person('layman', 368, 250, { k: 0.9, face: -1, lean: 0.2, h1: [32, -44 - Math.sin(now * 5) * 3], h2: [28, -40] }); for (let n = 0; n < 5; n++) { const u = u1(now * 0.7 + n / 5); oval(332 + (n - 2) * 9 * u, 206 - Math.sin(u * Math.PI) * 26 + u * 30, 3, 3, '#ffd36a'); } }); },
    /** 三辆小车排在门外；one 1 → 每个人上的都是同一辆大车 */
    three({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'dawn' }); const o = p.one; lens(v, 1, () => { flat(238, '#d9b988'); if (o < 0.5) { ['goat', 'deer', 'ox'].forEach((k, i) => kidcart(40 + i * 128, 246 + o * 40, 0.95, now, { kind: k })); [['monk', 6], ['brahmin', 136], ['laywoman', 262]].forEach(([w, x], i) => (w === 'monk' ? monk(w, x - 22, 252, { now, k: 0.72, stand: 1 }) : person(w, x - 14, 252, { k: 0.72, h1: [18, -56] }))); } else { greatcart(158, 256, 1.12, now, { over: () => { monk('monk', -34, 0, { now, k: 0.6 }); person('brahmin', -4, 0, { k: 0.6, sit: 1, seat: 9, legs: 'cross' }); person('laywoman', 28, 0, { k: 0.6, sit: 1, seat: 9, legs: 'cross' }); } }); buddha(356, 92, now, { r: 15 }); } }); },
    /** 从大门跑出来的人坐在门边歇着，以为到了；大车停在前面等 */
    wait({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'day' }); lens(v, 1, () => { flat(238, '#e3cb95'); oldhouse(-40, 236, 1, now, { fire: 0.55 }); [['monk3', 70, 1], ['monk2', 104, 1], ['monk', 138, 1]].forEach(([w, x]) => monk(w, x, 250 + (x % 3) * 3, { now, k: 0.8, nod: 0.05 })); greatcart(290, 256, 0.98, now, {}); }); },
    listen({ now, p }) { const v = cam(p, now); S.garden(v, now, { time: 'dusk', pondAt: 360, hall: 0 }); lens(v, 1, () => { tree(116, 236, 1.6, '#7f8f62', '#6a7a56'); monk('shariputra', 134, 248, { now, h1: [30, -46 + Math.sin(now * 1.6) * 2], h2: [14, -30] }); person('farmer', 214, 250, { k: 0.9, face: -1, sit: 1, seat: 9, legs: 'cross', nod: 0.1 }); S.deer(252, 254, 0.8, now, -1, 0); person('laywoman', 296, 250, { k: 0.88, face: -1, sit: 1, seat: 9, legs: 'cross', h1: [18, -44], h2: [16, -42] }); person('child', 326, 254, { k: 0.6, face: -1, sit: 1, seat: 9, legs: 'cross' }); person('oldman', 176, 254, { k: 0.84, face: -1, sit: 1, seat: 9, legs: 'cross', nod: 0.16 }); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
