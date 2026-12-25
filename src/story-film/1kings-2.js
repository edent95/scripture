// 《列王纪上》第 2 章，「讲成故事」的写法：大卫临终留给所罗门两个名字；亚多尼雅、亚比亚他、约押、示每一个一个来到年轻的王面前，每一次出门去的都是比拿雅。人死只画灭了的灯、坛边留下的一双鞋、没有人骑的驴。
// 布景：内室、大殿、城门用 david-stage，帐幕和坛、村街、山坡用 kings-stage。演员表的写法见 kings-stage 的 storyboard。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { DAVID_FOLK, HALL } from './david-stage.js';
import { KINGS_FOLK, TENT, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';

const BASE = { room: {}, hall: { dusk: 0, crowd: 0 }, grave: {}, meet: {}, jeer: {}, gifts: {}, bath: {}, house: { lamp: 1 }, tent: { shoes: 0 }, ark: {}, gate: {}, field: {}, roof: {}, kidron: {}, street: { lit: 0, build: 1 }, road: { back: 0 } };
const DAV = { w: 'davidbed', x: 334, y: 206, f: -1, sit: 1, seat: 14, legs: 'cross' }, KING = { w: 'solomon', x: HALL.seat, y: HALL.dais, f: -1, sit: 1, seat: HALL.sitH };
const BEN = { w: 'benaiah', y: 242, hold: 'spear', h1: [18, -58], carry: 1 };
const { BEATS, START, paint } = storyboard(BASE, [
  ['他把所罗门叫到床前', 'room', 6, { cx: 210, cy: 150, z: 1.05, cast: { dav: { ...DAV, lean: -0.15 }, sol: { w: 'solomon', x: 196, from: 10, y: 242 } } }],
  ['你要刚强，作个大丈夫', 'room', 7, { cx: 282, cy: 160, z: 1.9, cast: { dav: { lean: 0.05, h1: [32, -46] }, sol: { x: 222, sit: 1, seat: 24, h1: [30, -46] } } }],
  ['他先讲上帝的路', 'room', 6, { cx: 316, cy: 150, z: 2.2, cast: { dav: { h1: [26, -72] }, sol: {} } }],
  ['你就不会断了坐在以色列王位上', 'hall', 6, { cx: 306, cy: 150, z: 1.7, dusk: 1 }],
  ['老人停下来歇了一阵', 'room', 6, { cx: 262, cy: 158, z: 1.5, cast: { dav: { ...DAV, nod: 0.45, lean: 0.1 }, sol: { w: 'solomon', x: 222, y: 242, sit: 1, seat: 24 } } }],
  ['儿子约押对我做的事', 'hall', 6, { cx: 200, cy: 156, z: 1.6, dusk: 1, cast: { joa: { w: 'joabold', x: 190, y: 242, f: 1, hold: 'sheath' } } }],
  ['像是要跟人家打招呼', 'meet', 7, { cx: 196, cy: 158, z: 1.35, cast: { abn: { w: 'abner', x: 246, y: 242, f: -1, h1: [22, -60] }, joa: { w: 'joab', x: 178, from: 40, y: 242, h1: [26, -66], h2: [-14, -42], hold2: 'dagger', carry: 1 } } }],
  ['这笔血债，大卫没有忘', 'room', 6, { cx: 312, cy: 164, z: 2.4, cast: { dav: { ...DAV, h1: [15, -22], h2: [12, -20], nod: 0.2 } } }],
  ['一面朝他扔石头', 'jeer', 8, { cx: 200, cy: 146, z: 1.05 }],
  ['现在你不要放过他', 'room', 7, { cx: 276, cy: 158, z: 1.8, cast: { dav: { ...DAV, lean: 0.2, h1: [38, -40] }, sol: { w: 'solomon', x: 222, y: 242, sit: 1, seat: 24, h1: [34, -30], h2: [30, -28] } } }],
  ['老人巴西莱送来过吃的', 'gifts', 7, { cx: 200, cy: 152, z: 1.2, cast: { dav: { w: 'davidking', x: 118, y: 242, sit: 1, seat: 24 }, bar: { w: 'barzillai', x: 216, from: 300, y: 242, f: -1, h1: [26, -52], h2: [22, -48], hold: 'basket', carry: 1 }, s: { w: 'servant', x: 276, from: 360, y: 242, f: -1, h1: [24, -50], h2: [20, -46], hold: 'sack', carry: 1 } } }],
  ['所罗门看着父亲的手', 'room', 6, { cx: 268, cy: 182, z: 2.9, cast: { dav: { ...DAV, lean: 0.1, h1: [40, -16], h2: [36, -14], nod: 0.35 }, sol: { w: 'solomon', x: 232, y: 242, sit: 1, seat: 24, nod: 0.3, h1: [40, -52], h2: [36, -50] } } }],
  ['大卫死了，葬在大卫城', 'grave', 7, { cx: 210, cy: 148, z: 0.95, cast: { sol: { w: 'solomon', x: 214, y: 242, nod: 0.4 }, bat: { w: 'bathshebaold', x: 172, y: 242, nod: 0.45 }, nat: { w: 'nathan', x: 130, y: 242, nod: 0.3 }, zad: { w: 'zadok', x: 90, y: 242, nod: 0.3 }, ben: { ...BEN, x: 40 } } }],
  ['现在坐在那个位子上的', 'hall', 7, { cx: 278, cy: 142, z: 1.5, cast: { sol: KING } }],
  ['也留给他两个名字', 'hall', 5, { cx: 316, cy: 134, z: 2.5, cast: { sol: { nod: 0.4, h1: [19, -42], h2: [16, -40] } } }],
  ['拔示巴的门口来了一个人', 'bath', 7, { cx: 160, cy: 152, z: 1.1, cast: { bat: { w: 'bathshebaold', x: 214, y: 242, f: -1 }, ado: { w: 'adonijah', x: 126, from: 20, y: 242 } } }],
  ['「是平安。」他说', 'bath', 5, { cx: 160, cy: 142, z: 2, cast: { ado: { h1: [18, -58], h2: [22, -50] } } }],
  ['王位却转了过去', 'hall', 6, { cx: 214, cy: 150, z: 1.15, cast: { sol: KING, ado: { w: 'adonijah', x: 86, y: 242, f: 1, nod: 0.2 } } }],
  ['现在他只求一件事', 'bath', 6, { cx: 168, cy: 152, z: 1.7, cast: { bat: { w: 'bathshebaold', x: 206, y: 242, f: -1 }, ado: { w: 'adonijah', x: 142, y: 242, lean: 0.2, h1: [30, -56], h2: [26, -52] } } }],
  ['床边服侍他的那个少女', 'room', 6, { cx: 150, cy: 150, z: 1.6, cast: { abi: { w: 'abishag', x: 150, y: 242, f: -1, nod: 0.3, h1: [20, -44], h2: [16, -42], hold: 'bowl' } } }],
  ['她走进大殿，王就站了起来', 'hall', 7, { cx: 230, cy: 150, z: 1.12, cast: { bat: { w: 'bathshebaold', x: 150, from: -20, y: 242 }, sol: { ...KING, x: 256, sit: 0, y: 242, lean: 0.4, nod: 0.3 }, ben: { ...BEN, x: 92 } } }],
  ['我向你求一件小事', 'hall', 7, { cx: 286, cy: 152, z: 1.6, cast: { seat: 1, sol: KING, bat: { w: 'bathshebaold', x: 252, y: 242, f: 1, sit: 1, seat: 24, h1: [28, -46] } } }],
  ['请把书念女子亚比煞赐给', 'hall', 6, { cx: 262, cy: 156, z: 2, cast: { bat: { h1: [28, -58], lean: 0.08 } } }],
  ['王的脸色变了', 'hall', 5, { cx: 320, cy: 128, z: 2.8, dusk: 1, cast: { sol: { lean: 0.12 }, bat: { h1: undefined } } }],
  ['也可以替他求王位啊', 'hall', 6, { cx: 288, cy: 148, z: 1.6, cast: { sol: { ...KING, x: 306, sit: 0, h1: [32, -70] } } }],
  ['所罗门放过了他', 'tent', 6, { cx: 186, cy: 156, z: 1.15, cast: { ado: { w: 'adonijah', x: 106, y: 242, f: 1, sit: 1, seat: 24, h1: [30, -67], h2: [26, -63] }, ben: { ...BEN, x: 60, f: 1 } } }],
  ['亚多尼雅今天必须被处死', 'hall', 6, { cx: 230, cy: 146, z: 1.25, dusk: 1, cast: { seat: 1, sol: { ...KING, h1: [12, -96] }, bat: { w: 'bathshebaold', x: 252, y: 242, f: 1, sit: 1, seat: 24, nod: 0.5 }, ben: { ...BEN, x: 130, f: 1 } } }],
  ['他派了比拿雅去', 'house', 7, { cx: 214, cy: 168, z: 1.7, lamp: 0 }, { lamp: 1 }],
  ['还有祭司亚比亚他', 'hall', 7, { cx: 230, cy: 152, z: 1.2, cast: { sol: KING, aba: { w: 'abiathar', x: 178, from: 20, y: 242, nod: 0.35 }, ben: { ...BEN, x: 96 } } }],
  ['后来又在他面前抬过约柜', 'ark', 8, { cx: 190, cy: 150, z: 1.05 }],
  ['老祭司回亚拿突种田去了', 'field', 7, { cx: 190, cy: 152, z: 1.1, cast: { aba: { w: 'abiatharhome', x: 214, from: 40, t: 6, y: 244, h1: [20, -52], hold: 'staff', carry: 1 } } }],
  ['抓住了坛的角', 'tent', 7, { cx: 190, cy: 156, z: 1.15, cast: { joa: { w: 'joabold', x: 106, from: -90, t: 3, pace: 11, y: 242, h1: [31, -68], h2: [27, -64], lean: 0.2 } } }],
  ['比拿雅来了，站在他面前', 'tent', 6, { cx: 172, cy: 158, z: 1.45, cast: { joa: { f: 1 }, ben: { ...BEN, x: 238, from: 340, f: -1 } } }],
  ['「不，我要死在这里。」', 'tent', 6, { cx: 122, cy: 150, z: 2.4, cast: { joa: { lean: 0.05, nod: -0.05 } } }],
  ['他转身回去问王', 'tent', 6, { cx: 210, cy: 154, z: 1.05, cast: { ben: { x: 470, t: 5, f: 1 }, joa: { nod: 0.2 } } }],
  ['照他说的做吧。击杀他', 'hall', 6, { cx: 262, cy: 146, z: 1.4, dusk: 1, cast: { sol: KING, ben: { ...BEN, x: 196 } } }],
  ['他提起了押尼珥和亚玛撒', 'meet', 6, { cx: 200, cy: 160, z: 1.2, cast: { abn: { w: 'abner', x: 176, y: 242 }, ama: { w: 'amasa', x: 226, y: 242, f: -1 } } }],
  ['在那里杀了约押', 'tent', 7, { cx: 140, cy: 190, z: 1.9, shoes: 1, cast: {} }, { shoes: 1 }],
  ['比拿雅接了他的位子', 'hall', 6, { cx: 190, cy: 152, z: 1.2, cast: { ben: { ...BEN, x: 214, f: -1 }, zad: { w: 'zadok', x: 252, y: 242, f: -1 }, a: { w: 'guard', x: 60, y: 242, nod: 0.3 }, b: { w: 'guard', x: 96, y: 242, nod: 0.3 }, c: { w: 'guard', x: 132, y: 242, nod: 0.3 }, sol: KING } }],
  ['王没有杀示每', 'hall', 7, { cx: 250, cy: 152, z: 1.35, cast: { sol: { ...KING, h1: [30, -62] }, shi: { w: 'shimeiold', x: 178, y: 242, lean: 0.12, nod: 0.25 } } }, true],
  ['城东边的谷里有一条汲沦溪', 'kidron', 7, { cx: 200, cy: 156, z: 1.1 }],
  ['「这话很好。」示每说', 'hall', 5, { cx: 192, cy: 146, z: 2.3, cast: { sol: KING, shi: { w: 'shimeiold', x: 178, y: 242, lean: 0.3, nod: 0.3, h1: [14, -54], h2: [18, -50] } } }],
  ['他盖了房子，住了下来', 'street', 8, { cx: 240, cy: 150, z: 1.1, build: 1, cast: { shi: { w: 'shimeiold', x: 222, y: 242, f: 1 } } }, { build: 0 }],
  ['示每的两个奴仆跑了', 'gate', 7, { cx: 180, cy: 156, z: 1.1, cast: { a: { w: 'servant', x: -90, from: 224, t: 6, pace: 11, y: 240, f: -1 }, b: { w: 'slave3', x: -50, from: 262, t: 6, pace: 11, y: 244, f: -1 }, tell: { w: 'man', x: 206, from: 262, d: 3, y: 242, f: -1, h1: [32, -72] } } }],
  ['汲沦溪在东边', 'street', 6, { cx: 214, cy: 146, z: 1.9, cast: { shi: { w: 'shimeiold', x: 206, y: 242, f: -1, nod: 0.1 } } }],
  ['示每给驴备上鞍', 'gate', 7, { cx: 140, cy: 160, z: 1.2, ride: 1 }],
  ['把他们带了回来', 'road', 8, { cx: 190, cy: 154, z: 1 }],
  ['已经等在他家门口', 'street', 7, { cx: 236, cy: 154, z: 1.15, lit: 1, cast: { g1: { w: 'guard', x: 288, y: 240, f: -1 }, g2: { w: 'guard', x: 352, y: 240, f: -1 }, shi: { w: 'shimeiold', x: 188, from: 60, y: 242 } } }],
  ['又把那天的话念了一遍', 'hall', 7, { cx: 262, cy: 146, z: 1.45, cast: { sol: { ...KING, h1: [34, -56], lean: 0.12 }, shi: { w: 'shimeiold', x: 184, y: 242, sit: 1, seat: 22, nod: 0.4 }, ben: { ...BEN, x: 128 } } }],
  ['示每答不出话来', 'hall', 5, { cx: 188, cy: 178, z: 2.5, cast: { shi: { bow: 1 } } }],
  ['比拿雅把他带出去', 'street', 6, { cx: 252, cy: 162, z: 1.4, lit: 0, cast: { donkey: 1 } }, true],
  ['都了结了', 'hall', 6, { cx: 200, cy: 146, z: 0.95, dusk: 1, cast: { sol: KING, ben: { ...BEN, x: -60, from: 150, f: -1, t: 5 } } }],
  ['窗外是数不清的百姓', 'roof', 8, { cx: 200, cy: 146, z: 1, cast: { sol: { w: 'solomon', x: 206, y: 239, f: 1, h1: [16, -42], h2: [12, -42] } } }],
]);
export { BEATS };
const sets = (K) => {
  const S = bibleStage(K, { ...DAVID_FOLK, ...KINGS_FOLK,
    davidbed: { ...KINGS_FOLK.solomonold, skin: '#a8714a', hair: '#efe9dd', top: '#3f6f9f', cloth: '#3f6f9f', shade: '#2f557c', sash: '#f0b451', edge: '#f4cf7d', crown: 0, beard: 1 }, // 床上的大卫：和 davidold 一样，只是没戴冠
    shimeiold: { ...DAVID_FOLK.shimei, hair: '#d9d2c4', beard: '#d9d2c4' }, amasa: { ...DAVID_FOLK.abishai, hair: '#5c3a22', beard: '#5c3a22', cloth: '#7f8a5a', top: '#7f8a5a', shade: '#626b44', sash: '#e0b060' }, slave3: { ...DAVID_FOLK.runner, cloth: '#a08a6e', top: '#a08a6e', shade: '#806c54' }, abiatharhome: { ...KINGS_FOLK.abiathar, cloth: '#a08f74', top: '#a08f74', shade: '#806f56', sash: '#5a4030', band: '#806f56' } });
  const G = kingsStage(S), { poly, limb, box, oval, glow, put, lens, cam, person } = S, GOLD = '#f0b451';
  const held = (id, x, y, f, k, c, X, Y) => {
    if (c.hold === 'spear') put(x, y, 1, () => { limb([[0, 58], [0, -52]], '#8a5a34', 3); poly([[-5, -52], [0, -70], [5, -52]], '#dfe5e8'); });
    if (c.hold === 'bowl') put(x, y, 1, () => { poly([[-13, -5], [13, -5], [8, 5], [-8, 5]], '#c9854a'); oval(0, -5, 13, 3, '#7fb4c0'); });
    if (c.hold === 'staff') limb([[x, y - 30], [x, y + 52]], '#7a5236', 3.4);
    if (c.hold === 'basket') { box(x - 14, y - 8, 28, 15, '#a8743f', 4); for (const u of [-8, 0, 8]) oval(x + u, y - 10, 6, 4.4, '#d9a05a'); }
    if (c.hold === 'sack') put(x, y, 1, () => { poly([[-12, 10], [-14, -8], [-5, -20], [5, -20], [14, -8], [12, 10]], '#b8925e'); limb([[-5, -17], [5, -17]], '#6b4a30', 3); });
    if (c.hold === 'sheath') put(X + f * 9, Y - 46, 1, () => { limb([[0, 0], [-7, 32]], '#4a2f24', 6); limb([[1, -3], [3, -11]], GOLD, 4); }, 0, f);
    if (c.hold2 === 'dagger') put(X - f * 15, Y - 42, 1, () => { limb([[0, 0], [-3, 6]], '#4a2f24', 4); poly([[-3, -1], [3, 1], [-1, -20]], '#dfe5e8'); });
  };
   const cover = () => { poly([[238, 226], [238, 190], [276, 187], [306, 183], [336, 189], [331, 226]], '#5f7fae'); limb([[240, 224], [330, 224]], GOLD, 1.8); poly([[232, 230], [232, 188], [270, 184], [300, 186], [296, 230]], '#7a4a5a'); limb([[234, 228], [295, 228]], GOLD, 1.8); };
  return paint({
    room({ s, now, p, B }) { const v = cam(p, now), D = B.p.cast.dav; G.chamber(v, now, { time: 'night', lamp: 1 }); lens(v, 1, () => { if (D) { G.players(B.p, s, now, { only: ['dav'] }); cover(); } G.players(B.p, s, now, { skip: ['dav'], after: held }); }); },
    hall({ s, now, p, B }) { const v = cam(p, now); G.hall(v, now, { time: p.dusk > 0.5 ? 'dusk' : 'day' }); lens(v, 1, () => { const { seat, ...cast } = B.p.cast; if (seat) { G.stool(254, 242); box(238, 214, 32, 7, '#a03f5f', 3); } G.players({ ...B.p, cast, was: B.p.was }, s, now, { after: held }); }); },
    grave({ s, now, p, B }) { const v = cam(p, now); G.hills(v, now, { time: 'dusk' }); lens(v, 1, () => { poly([[236, 244], [250, 150], [290, 104], [370, 84], [470, 96], [560, 150], [640, 244]], '#a8705a'); poly([[250, 150], [290, 104], [370, 84], [330, 130], [286, 160]], '#c08468'); box(300, 160, 62, 84, '#2c1a26', 4); box(292, 152, 78, 11, '#c99a7a', 2); oval(396, 206, 38, 38, '#8f5c4c'); oval(394, 206, 33, 33, '#a86e58'); glow(330, 214, 60, 0.4); S.oil(330, 238, 0.9, now); G.players(B.p, s, now, { after: held }); }); },
    meet({ s, now, p, B }) { const v = cam(p, now); G.gate(v, now, { time: 'day' }); lens(v, 1, () => G.players(B.p, s, now, { after: held })); },
    jeer({ s, now, p }) {
      const v = cam(p, now); G.hills(v, now, { time: 'day', village: 0 }); lens(v, 1, () => {
        poly([[210, 250], [250, 190], [310, 164], [420, 150], [700, 140], [700, 260]], '#a99a62'); poly([[210, 250], [250, 190], [310, 164], [300, 186], [262, 214]], '#c0b076'); const x = lerp(20, 130, ramp(s, 0, 8));
        for (const [d, w] of [[-86, 'guard'], [-44, 'hushai'], [46, 'abishai']]) person(w, x + d, 246, { step: now * 5 + d, nod: 0.25 }); person('davidking', x, 246, { step: now * 5, nod: 0.55, lean: 0.14 });
        const t = (now * 0.55) % 1, up = t < 0.25; person('shimei', 296, 172, { face: -1, h1: up ? [-6, -98] : [34, -70], h2: [-16, -50], lean: up ? -0.12 : 0.22 }); if (!up) { const u = (t - 0.25) / 0.75, sx = lerp(262, x + 26, u), sy = lerp(100, 236, u * u); oval(sx, sy, 4.4, 3.8, '#8a7a66'); } for (let n = 0; n < 8; n++) oval(x - 50 + n * 22, 252 + RN[n] * 8, 4, 3, '#8a7a66'); S.rock(330, 172, 0.5); S.dust(252, now, 0.18);
      });
    },
    gifts({ s, now, p, B }) { const v = cam(p, now); G.hills(v, now, { time: 'dusk', village: 0 }); lens(v, 1, () => { S.tent(30, 240, 1.15, 0.4); S.tent(372, 232, 0.9, 0); box(102, 220, 32, 20, '#8d7766', 6); for (const [x, c] of [[150, '#b98a4a'], [166, '#5f7fae']]) box(x, 236, 22, 8, c, 4); G.players(B.p, s, now, { after: held }); }); },
    bath({ s, now, p, B }) { const v = cam(p, now); G.chamber(v, now, { time: 'day', lamp: 0, bed: 0 }); lens(v, 1, () => { box(-10, 90, 60, 150, '#6d3f27', 3); box(-3, 98, 46, 142, '#f7e6b8'); G.stool(300, 242); G.players(B.p, s, now, { after: held }); }); },
    house({ s, now, p, B }) { // 亚多尼雅的屋子：门开着，灯灭了，杯子倒了
      const v = cam(p, now), l = p.lamp; G.chamber(v, now, { time: 'night', lamp: 0, bed: 0 }); lens(v, 1, () => { box(284, 96, 66, 146, '#2a1712', 3); box(292, 104, 50, 138, '#39406f'); for (let n = 0; n < 6; n++) oval(298 + RN[n] * 38, 110 + RN[n + 9] * 60, 1, 1, '#f1ecd8'); G.table(150, 244, 110, { food: 0 }); S.oil(176, 206, 1.1, now, l); if (l < 0.3) for (let n = 0; n < 5; n++) { const u = (now * 0.3 + n / 5) % 1; oval(184 + Math.sin(now + n) * 3, 192 - u * 50, 3 + u * 5, 3 + u * 4, `rgba(220,216,230,${0.3 * (1 - u)})`); } const q = ramp(s, 0.4, 1.4); put(224, 206, 1, () => { poly([[-6, -14], [6, -14], [3, -4], [-3, -4]], '#e0a84a'); limb([[0, -4], [0, -1]], '#e0a84a', 2); limb([[-4, 0], [4, 0]], '#e0a84a', 2); }, q * 1.5); });
    },
    tent({ s, now, p, B }) { const v = cam(p, now), C = B.p.cast, w = C.joa ?? C.ado; G.tentyard(v, now, { time: 'dusk', fire: 0.3 }); lens(v, 1, () => { G.players(B.p, s, now, { after: held }); if (w && (w.from === undefined || s > 2.8)) { oval(TENT.horns[0] - 3, 173, 4, 4, '#8f5a3a'); oval(TENT.horns[0] - 7, 178, 4, 4, '#83502f'); } if (p.shoes > 0.5) { for (const [x, y, q] of [[92, 245, 0.1], [112, 249, -0.25]]) put(x, y, 1, () => { oval(0, 0, 13, 4.6, '#6b4530'); oval(0, -1.4, 11, 3.2, '#a8744a'); limb([[-3, -1], [2, -7], [7, -1]], '#4a2f24', 2.6); limb([[2, -7], [-9, -2]], '#4a2f24', 2); }, q); } }); },
    ark({ s, now }) { // 从前：亚比亚他抬着约柜，大卫在前面
      const p = { cx: 190, cy: 150, z: lerp(0.95, 1.2, ramp(s, 0, 6)) }, v = cam(p, now), x = lerp(120, 190, ramp(s, 0, 8)); G.hills(v, now, { time: 'dawn' }); lens(v, 1, () => { glow(x, 160, 130, 0.5); for (const [d, w] of [[-52, 'zadok'], [54, 'zadok']]) person(w, x + d, 238, { step: now * 5 + d, h1: [8, -84] }); limb([[x - 74, 160], [x + 78, 160]], '#b97f28', 5); box(x - 27, 138, 54, 32, '#e8a83c', 2); limb([[x - 27, 145], [x + 27, 145]], '#fbe3a0', 2.4); limb([[x - 27, 163], [x + 27, 163]], '#b97f28', 2.4); box(x - 30, 133, 60, 6, '#fbe3a0', 1); for (const f of [-1, 1]) { poly([[x + f * 22, 133], [x + f * 20, 118], [x + f * 3, 114], [x + f * 12, 124], [x + f * 13, 133]], '#e8a83c'); oval(x + f * 21, 117, 4, 4.4, '#fbe3a0'); } limb([[x - 74, 168], [x + 78, 168]], '#d8932f', 5); person('abiathar', x - 58, 246, { step: now * 5, h1: [8, -78] }); person('zadok', x + 62, 246, { step: now * 5 + 2, h1: [8, -78] }); person('davidking', x + 122, 246, { step: now * 5 + 1, h1: [16, -92], h2: [-8, -90] }); });
    },
    field({ s, now, p, B }) { const v = cam(p, now); G.hills(v, now, { time: 'day' }); lens(v, 1, () => { for (let r = 0; r < 5; r++) limb([[-600, 246 + r * 10], [900, 246 + r * 10]], '#94783f', 2.4); S.house(330, 238, 1.25); S.wheat(262, 300, 248, 30, now); S.wheat(384, 560, 248, 30, now); G.players(B.p, s, now, { after: held }); }); },
    kidron({ s, now, p }) { const v = cam(p, now); G.wadi(v, now, { time: 'day', water: 0.75 }); lens(v, 0.6, () => { box(-120, 70, 150, 14, '#d9c197'); G.merlons(-118, 30, 72, 0.8, '#d9c197'); for (let n = 0; n < 4; n++) G.block(-96 + n * 32, 66, 0.6); }); },
    street({ s, now, p, B }) {
      const v = cam(p, now), { donkey, ...cast } = B.p.cast; G.street(v, now, { time: p.lit > 0.5 || donkey ? 'dusk' : 'day', lit: donkey ? 0 : p.lit });
      lens(v, 1, () => { if (p.build < 0.98) { const u = p.build; for (let n = 0; n < 3; n++) if (u < 0.35 + n * 0.25) box(196 - n * 3, 238 - (n + 1) * 10, 30, 9, '#d2b182', 2); limb([[262, 236], [262, 92]], '#7a5236', 3.4 * (1 - u)); limb([[410, 236], [410, 92]], '#7a5236', 3.4 * (1 - u)); for (const y of [150, 196]) limb([[258, y], [414, y]], '#8a6442', 3 * (1 - u)); } if (donkey) { S.donkey(226, 244, 1.3, now, { face: 1, load: 1 }); limb([[262, 182], [272, 214], [286, 236]], '#8a5a34', 2); } G.players({ ...B.p, cast }, s, now, { after: held }); });
    },
    gate({ s, now, p, B }) { const v = cam(p, now); G.gate(v, now, { time: 'dawn' }); lens(v, 1, () => { if (B.p.ride) G.rider('shimeiold', lerp(236, 60, ramp(s, 0, 7)), 246, { now, face: -1, go: 1 }); G.players(B.p, s, now, { after: held }); }); },
    road({ s, now, p }) { const v = cam(p, now), x = lerp(60, 236, ramp(s, 0, 8)); G.hills(v, now, { time: 'day' }); lens(v, 1, () => { person('servant', x - 74, 246, { step: now * 6, nod: 0.45 }); person('slave3', x - 112, 246, { step: now * 6 + 1, nod: 0.45 }); G.rider('shimeiold', x, 248, { now, go: 1 }); S.dust(252, now, 0.18); }); },
    roof({ s, now, p, B }) { const v = cam(p, now); G.roof(v, now, { time: 'dawn' }); lens(v, 0.8, () => { for (let r = 0; r < 3; r++) for (let n = 0; n < 34; n++) { const x = -160 + n * 21 + RN[n + r * 40] * 10; if (Math.abs(x - 206) < 1) continue; oval(x, 168 + r * 9, 3.2, 3.6, ['#6b4a3a', '#d8c9a8', '#8f5c4c'][(n + r) % 3]); box(x - 3.6, 171 + r * 9, 7.2, 10, ['#5a8a94', '#c9b48a', '#a86a7a', '#8a9a8f'][(n * 3 + r) % 4], 2); } }); lens(v, 1, () => { box(-1600, 193, 3600, 41, '#d6b796'); box(-1600, 190, 3600, 6, '#ecd3ae', 1); G.players(B.p, s, now, { after: held }); }); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
