// 《列王纪上》第 1 章，「讲成故事」的写法：老王冷得盖不暖，亚多尼雅先摆了宴席要作王；拔示巴和拿单一前一后走进内室，王想起了自己的誓，当天就让所罗门骑上王的骡子。
// 布景：王的内室和宝座厅、城门用 david-stage，宴席、泉边、坛用 kings-stage。演员表的写法见 kings-stage 的 storyboard。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { DAVID_FOLK, HALL } from './david-stage.js';
import { KINGS_FOLK, TENT, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';

const BASE = { room: { wraps: 3, night: 0, crown: 1 }, bath: { spin: 1 }, road: {}, feast: { smoke: 1 }, gate: { shake: 0 }, spring: { pour: 0 }, altar: {}, hall: { dark: 0 } };
const LIE = { w: 'davidbed', x: 250, y: 187, lie: 1 }, SIT = { w: 'davidbed', x: 334, y: 206, f: -1, sit: 1, seat: 14, legs: 'cross', lie: 0 };
const GUESTS = { g1: { w: 'prince1', x: 78, y: 244, sit: 1, seat: 24, f: 1 }, g2: { w: 'joabold', x: 124, y: 244, sit: 1, seat: 24, f: 1 }, ado: { w: 'adonijah', x: 198, y: 244, sit: 1, seat: 28, f: 1 }, g3: { w: 'abiathar', x: 252, y: 244, sit: 1, seat: 24, f: -1 }, g4: { w: 'prince2', x: 300, y: 244, sit: 1, seat: 24, f: -1 }, g5: { w: 'courtier', x: 344, y: 244, sit: 1, seat: 24, f: -1 } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['一层又一层衣服', 'room', 6, { cx: 250, cy: 150, z: 0.95, night: 1, cast: { dav: LIE, s1: { w: 'servant', x: 196, y: 242, f: 1, h1: [30, -56], h2: [26, -50], lean: 0.25 } } }],
  ['打倒过巨人歌利亚', 'room', 7, { cx: 318, cy: 170, z: 2.3, cast: { s1: { x: 40, h1: undefined, h2: undefined, lean: 0 } } }],
  ['臣仆们想了一个办法', 'room', 6, { cx: 160, cy: 156, z: 1.5, cast: { s1: { x: 176, f: -1, lean: 0.15, h1: [22, -62] }, s2: { w: 'courtier2', x: 108, f: 1, nod: 0.1 } } }],
  ['她叫亚比煞，是书念人', 'gate', 6, { cx: 216, cy: 150, z: 1.05, cast: { abi: { w: 'abishag', x: 200, from: 60, t: 5, f: 1 }, s2: { w: 'courtier2', x: 158, from: 14, t: 5, f: 1 }, gd: { w: 'kguard', x: 286, f: -1, y: 240 } } }],
  ['她端水，添衣服', 'room', 7, { cx: 258, cy: 160, z: 1.6, night: 1, cast: { dav: LIE, abi: { w: 'abishag', x: 218, from: 140, h1: [30, -50], h2: [27, -46], carry: 1, hold: 'bowl', lean: 0.18, nod: 0.2 } } }],
  ['谁来坐他的位', 'hall', 6, { cx: 292, cy: 160, z: 1.45, dark: 0.35 }],
  ['叫亚多尼雅，是大卫的儿子', 'road', 6, { cx: 190, cy: 176, z: 1.9 }],
  ['又找来五十个人', 'road', 6, { cx: 260, cy: 150, z: 0.8 }],
  ['从来没有问过他一句', 'road', 6, { cx: 176, cy: 160, z: 2.6 }],
  ['元帅约押站到了他那边', 'hall', 7, { cx: 130, cy: 156, z: 1.25, cast: { ado: { w: 'adonijah', x: 70, y: 242 }, joa: { w: 'joabold', x: 116, from: 200, f: -1, y: 242, d: 0.3 }, aba: { w: 'abiathar', x: 158, from: 252, f: -1, y: 242, d: 1 } } }],
  ['另一些人没有动', 'hall', 6, { cx: 282, cy: 160, z: 1.3, cast: { ado: null, joa: null, aba: null, zad: { w: 'zadok', x: 214, f: -1, y: 242 }, nat: { w: 'nathan', x: 252, f: -1, y: 242 }, ben: { w: 'benaiah', x: 292, f: -1, y: 242, hold: 'spear', h1: [18, -58] }, m1: { w: 'kguard', x: 332, f: -1, y: 242 } } }, true],
  ['隐罗结泉旁边冒起了烟', 'feast', 7, { cx: 200, cy: 140, z: 0.78, cast: { ...GUESTS, ado: { ...GUESTS.ado, h1: [22, -78], hold: 'cup' } } }],
  ['那是他的弟弟所罗门', 'gate', 6, { cx: 124, cy: 160, z: 1.5, cast: { sol: { w: 'solomonprince', x: 118, f: -1, y: 242, nod: 0.1 } } }],
  ['他说，「我们的主大卫却不知道', 'bath', 7, { cx: 170, cy: 158, z: 1.2, cast: { bat: { w: 'bathshebaold', x: 236, f: -1, sit: 1, seat: 24, y: 242, h1: [24, -52], h2: [14, -50], hold: 'spindle' }, nat: { w: 'nathan', x: 146, from: 40, f: 1, y: 242, h1: [24, -58] } } }],
  ['手里的纺锤停住了', 'bath', 5, { cx: 218, cy: 188, z: 2.6, spin: 0 }],
  ['会让这个弟弟活着吗', 'bath', 6, { cx: 226, cy: 158, z: 1.9, cast: { bat: { nod: 0.3 }, nat: { h1: undefined } } }],
  ['我也会随后进去', 'bath', 6, { cx: 190, cy: 154, z: 1.45, cast: { bat: { x: 214, sit: 0, hold: undefined, h1: undefined, h2: undefined, nod: 0 }, nat: { x: 150, h1: [26, -62] } } }],
  ['内室里很暗', 'room', 6, { cx: 230, cy: 150, z: 1, cast: { dav: LIE, abi: { w: 'abishag', x: 206, lean: 0.35, h1: [34, -46], h2: [30, -42] }, bat: { w: 'bathshebaold', x: 84, from: 10, d: 1 } } }],
  ['在床前拜了下去', 'room', 5, { cx: 200, cy: 172, z: 1.4, cast: { abi: { x: 404, y: 238, f: -1, lean: 0, h1: undefined, h2: undefined }, bat: { x: 150, bow: 1 } } }],
  ['「你要什么？」王说', 'room', 5, { cx: 320, cy: 176, z: 2.2 }],
  ['你曾指着耶和华你的上帝', 'room', 7, { cx: 240, cy: 160, z: 1.5, cast: { bat: { x: 176, y: 242, bow: 0, sit: 1, seat: 22, h1: [26, -44], h2: [22, -40] } } }],
  ['她只好往下说', 'room', 6, { cx: 190, cy: 166, z: 2.1, cast: { bat: { h1: [30, -62], lean: 0.12 } } }],
  ['以色列众人的眼睛都望着你', 'gate', 6, { cx: 200, cy: 150, z: 0.85, cast: {}, crowd: 1 }],
  ['还有一句，她最怕', 'room', 6, { cx: 236, cy: 168, z: 1.8, cast: { dav: LIE, bat: { w: 'bathshebaold', x: 182, y: 242, sit: 1, seat: 22, nod: 0.45, h1: [20, -30], h2: [16, -30] } } }],
  ['拔示巴退了出去', 'room', 5, { cx: 170, cy: 150, z: 1.05, cast: { bat: { x: 20, sit: 0, nod: 0.1, h1: undefined, h2: undefined, y: 240 }, nat: { w: 'nathan', x: 96, from: -40, d: 1.2, y: 242 } } }],
  ['当面说破的', 'hall', 7, { cx: 250, cy: 150, z: 1.25, dark: 0.45, cast: { dav: { w: 'davidking', x: HALL.seat, y: HALL.dais, f: -1, sit: 1, seat: HALL.sitH, nod: 0.5 }, nat: { w: 'nathan', x: 196, y: 242, f: 1, h1: [36, -74] } } }],
  ['这一回，拿单把脸伏在地上', 'room', 7, { cx: 210, cy: 166, z: 1.35, cast: { dav: LIE, nat: { w: 'nathan', x: 150, y: 242, bow: 1 } } }],
  ['那些人正在亚多尼雅面前吃喝', 'feast', 6, { cx: 196, cy: 172, z: 1.6, cast: { ...GUESTS, ado: { ...GUESTS.ado, h1: [22, -76], hold: 'cup' }, g2: { ...GUESTS.g2, h1: [20, -70], hold: 'cup' }, g3: { ...GUESTS.g3, h1: [20, -66], hold: 'cup' }, g4: { ...GUESTS.g4, h1: [18, -72], hold: 'cup' }, g1: { ...GUESTS.g1, h1: [18, -72], hold: 'cup' } } }],
  ['撑住床沿', 'room', 5, { cx: 312, cy: 184, z: 2.7, cast: { dav: { ...SIT, lean: 0.35, h1: [34, -13], h2: [22, -10] } } }],
  ['王已经坐直了', 'room', 6, { cx: 220, cy: 156, z: 1.25, wraps: 1, cast: { dav: SIT, nat: null, bat: { w: 'bathshebaold', x: 170, from: 40, y: 242 } } }],
  ['我指着活着的耶和华起誓', 'room', 7, { cx: 314, cy: 158, z: 2.1, cast: { dav: { h1: [22, -72] } } }],
  ['坐在我的位上代替我', 'room', 6, { cx: 262, cy: 158, z: 1.6, cast: { dav: { h1: [36, -46] } } }],
  ['拔示巴的脸贴到了地上', 'room', 5, { cx: 222, cy: 170, z: 1.5, cast: { dav: { h1: undefined }, bat: { x: 166, bow: 1 } } }],
  ['站成一排，听王吩咐', 'room', 7, { cx: 200, cy: 150, z: 1.02, cast: { bat: { bow: 0, x: 400, y: 240, f: -1 }, zad: { w: 'zadok', x: 176, from: 40, y: 243 }, nat: { w: 'nathan', x: 130, from: 0, y: 243 }, ben: { w: 'benaiah', x: 84, from: -40, y: 243 }, dav: { h1: [34, -50] } } }],
  ['「阿们！」比拿雅说', 'room', 5, { cx: 104, cy: 152, z: 1.9, cast: { ben: { h1: [14, -92] } } }],
  ['出了城门，往泉边走', 'gate', 8, { cx: 150, cy: 158, z: 1.15, ride: 1 }],
  ['撒督带着一只羊角', 'spring', 6, { cx: 172, cy: 160, z: 1.5, cast: { sol: { w: 'solomonprince', x: 214, y: 242, f: -1, sit: 1, seat: 22 }, zad: { w: 'zadok', x: 146, from: 90, y: 242, h1: [24, -56], hold: 'horn', carry: 1 } } }],
  ['顺着头发流下来', 'spring', 7, { cx: 196, cy: 140, z: 2.4, pour: 1, cast: { zad: { x: 168, h1: [36, -96], tip: 1 }, sol: { nod: 0.4 } } }],
  ['羊角号响了', 'spring', 6, { cx: 200, cy: 136, z: 0.85, pour: 0, cast: { zad: { x: 150, h1: undefined, hold: undefined }, sol: { sit: 0, nod: 0, f: 1 }, tr: { w: 'levite', x: 262, y: 243, f: 1, h1: [24, -86], hold: 'shofar', lean: -0.12 } } }],
  ['人们吹着笛子跟他回城', 'gate', 8, { cx: 190, cy: 150, z: 0.95, shake: 1, ride: 2 }],
  ['杯子还在手里', 'feast', 5, { cx: 190, cy: 180, z: 1.7, cast: { ...GUESTS, ado: { ...GUESTS.ado, h1: [20, -58], hold: 'cup' }, g4: { ...GUESTS.g4, h1: [18, -54], hold: 'cup' } } }],
  ['听得出那是号角', 'feast', 6, { cx: 128, cy: 160, z: 2, cast: { g2: { sit: 0, y: 238, f: -1, nod: -0.1 }, g4: { h1: undefined, hold: undefined }, ado: { h1: undefined, hold: undefined, f: -1 }, g3: { f: -1 } } }],
  ['一个人从城里跑来', 'feast', 6, { cx: 110, cy: 150, z: 0.95, cast: { jon: { w: 'runner', x: 24, y: 248, from: -190, t: 3.4, pace: 12, f: 1 } } }],
  ['「不，我们的主大卫王', 'feast', 6, { cx: 96, cy: 160, z: 1.6, cast: { jon: { h1: [26, -66] }, ado: { nod: 0.12 } } }],
  ['而且所罗门已经坐上了王位', 'hall', 7, { cx: 260, cy: 150, z: 1.25, cast: { sol: { w: 'solomon', x: HALL.seat, y: HALL.dais, f: -1, sit: 1, seat: HALL.sitH }, a: { w: 'zadok', x: 214, y: 242 }, b: { w: 'benaiah', x: 172, y: 242, hold: 'spear', h1: [18, -58] }, c: { w: 'courtier', x: 128, y: 242, nod: 0.3 } } }],
  ['老王在床上俯伏下拜', 'room', 6, { cx: 284, cy: 166, z: 1.8, wraps: 1, crown: 0, cast: { dav: { w: 'davidbed', x: 352, y: 203, f: -1, bow: 1 }, abi: { w: 'abishag', x: 196, y: 242, f: 1 } } }],
  ['客人一个一个站起来', 'feast', 7, { cx: 200, cy: 150, z: 0.95, smoke: 0.3, cast: { ado: { ...GUESTS.ado, f: -1 }, g1: { w: 'prince1', x: -150, from: 78, y: 236, t: 5 }, g2: { w: 'joabold', x: -90, from: 124, y: 236, t: 6 }, g3: { w: 'abiathar', x: 560, from: 252, y: 236, t: 6 }, g4: { w: 'prince2', x: 600, from: 300, y: 236, t: 5.4 }, g5: { w: 'courtier', x: 640, from: 344, y: 236, t: 5 } } }],
  ['只剩下亚多尼雅一个人', 'feast', 5, { cx: 200, cy: 178, z: 1.8, smoke: 0.1, cast: { ado: { nod: 0.4, f: 1 } } }],
  ['两只手抓住坛的角', 'altar', 7, { cx: 200, cy: 156, z: 1.12, cast: { ado: { w: 'adonijah', x: 106, y: 242, from: -80, t: 2.6, pace: 11, h1: [31, -68], h2: [27, -64], lean: 0.2 } } }],
  ['不用刀杀他的仆人', 'altar', 6, { cx: 142, cy: 186, z: 2.3, cast: { ado: { x: 108, sit: 1, seat: 24, nod: 0.35, lean: 0.12, h1: [30, -67], h2: [26, -63] } } }],
  ['就要决定哥哥的生死', 'hall', 6, { cx: 288, cy: 144, z: 1.7, cast: { sol: { w: 'solomon', x: HALL.seat, y: HALL.dais, f: -1, sit: 1, seat: HALL.sitH, nod: 0.2 }, c: { w: 'courtier', x: 218, y: 242, f: 1, h1: [24, -56] } } }],
  ['他的一根头发也不会掉到地上', 'hall', 6, { cx: 312, cy: 128, z: 2.4, cast: { sol: { nod: 0, h1: [30, -66] } } }],
  ['在弟弟面前拜了下去', 'hall', 7, { cx: 220, cy: 160, z: 1.25, cast: { sol: { h1: undefined }, c: null, ado: { w: 'adonijah', x: 160, from: -50, y: 243, bow: 1, t: 3.4 }, ben: { w: 'benaiah', x: 86, from: -120, y: 240, hold: 'spear', h1: [18, -58], carry: 1 } } }],
  ['看着他的背影', 'hall', 7, { cx: 130, cy: 152, z: 1, cast: { ado: { x: -58, bow: 0, f: -1, t: 5 }, ben: { x: 232, f: -1 } } }],
  ['内室里的灯还亮着', 'room', 7, { cx: 240, cy: 154, z: 1.35, night: 1, wraps: 2, crown: 0, cast: { dav: SIT, sol: { w: 'solomon', x: 200, from: 90, y: 242 } } }],
]);
export { BEATS };

const sets = (K) => {
  const S = bibleStage(K, { ...DAVID_FOLK, ...KINGS_FOLK,
    davidbed: { ...KINGS_FOLK.solomonold, skin: '#a8714a', hair: '#efe9dd', top: '#3f6f9f', cloth: '#3f6f9f', shade: '#2f557c', sash: '#f0b451', edge: '#f4cf7d', crown: 0, beard: 1 }, // 床上的大卫：和 davidold 一样，只是没戴冠
    prince1: { ...DAVID_FOLK.amnon, cloth: '#8a6f3a', top: '#8a6f3a', shade: '#6a5429' }, prince2: { ...DAVID_FOLK.amnon, cloth: '#7a4f6a', top: '#7a4f6a', shade: '#5c3a50', beard: 0 }, levite: { ...KINGS_FOLK.zadok, beard: '#5a4a40', cloth: '#f1ead8', top: '#f1ead8', shade: '#cfc6ae' } });
  const G = kingsStage(S), { poly, limb, box, oval, glow, put, lens, cam, person } = S, GOLD = '#f0b451';
  /** 手里的东西 */
  const held = (now, spin = 0) => (id, x, y, f, k, c) => {
    if (c.hold === 'cup') G.cup(x, y + 5, 1);
    if (c.hold === 'bowl') put(x, y, 1, () => { poly([[-13, -5], [13, -5], [8, 5], [-8, 5]], '#c9854a'); oval(0, -5, 13, 3, '#7fb4c0'); });
    if (c.hold === 'spear') put(x, y, 1, () => { limb([[0, 58], [0, -52]], '#8a5a34', 3); poly([[-5, -52], [0, -70], [5, -52]], '#dfe5e8'); });
    if (c.hold === 'spindle') { const q = Math.sin(now * 9) * 3 * spin; limb([[x, y], [x + 1, y + 24]], '#f3ead6', 1.4); limb([[x + 1 - q * 0.2, y + 22], [x + 1 + q * 0.2, y + 42]], '#8a5a34', 2.4); oval(x + 1, y + 30, 5, 6, '#c2506a'); limb([[x - 6 - q, y + 37], [x + 8 + q, y + 37]], '#6b4530', 3); }
    if (c.hold === 'horn' || c.hold === 'shofar') { const sh = c.hold === 'shofar'; put(x, y, 1, () => { K.g.beginPath(); K.g.moveTo(sh ? -8 : -14, sh ? -2 : 6); K.g.quadraticCurveTo(6, 8, 17, -8); K.g.lineTo(sh ? 25 : 22, sh ? -14 : 0); K.g.quadraticCurveTo(8, 18, sh ? -8 : -14, sh ? 2 : 8); K.g.closePath(); K.g.fillStyle = '#e6d3a6'; K.g.fill(); limb([[16, -7], [22, -1]], '#8a5a34', 3); }, c.tip ? 0.75 : sh ? -0.35 : -0.5, f); if (sh) for (let n = 0; n < 4; n++) { const u = (now * 0.8 + n / 4) % 1; limb([[x + f * (30 + u * 34), y - 22 - u * 22 - n * 5 + 8], [x + f * (40 + u * 34), y - 26 - u * 24 - n * 5 + 8]], `rgba(255,236,190,${0.8 * (1 - u)})`, 2.4); } }
  };
  /** 盖在大卫身上的衣服。n 几层；up 1 = 人坐起来，只盖腿 */
  const wraps = (n, up) => { const top = up ? 186 : 173, r = up ? 336 : 326; [['#7a4a5a', 0], ['#5f7fae', 5], ['#b98a4a', 10]].forEach(([c, d], i) => { if (n < i + 0.5) return; K.g.beginPath(); K.g.moveTo(236 - d * 0.4, 226 + d * 0.5); K.g.lineTo(236 - d * 0.4, 190 - d * 0.4); K.g.quadraticCurveTo(250, top - 2 + 6 - d * 0.6, 276, top + 2 - d * 0.6); K.g.quadraticCurveTo(306, top - 3 - d * 0.6, r - d * 2.2, top + 4 - d * 0.5); K.g.lineTo(r - 4 - d * 2.2, 226 + d * 0.5); K.g.closePath(); K.g.fillStyle = c; K.g.fill(); limb([[238 - d * 0.4, 224 + d * 0.5], [r - 6 - d * 2.2, 224 + d * 0.5]], GOLD, 1.8); limb([[r - 1 - d * 2.2, top + 6 - d * 0.5], [r - 5 - d * 2.2, 222 + d * 0.5]], 'rgba(255,255,255,.22)', 2); }); };
  const crowd = (y, k, x0, step, n, now, o = {}) => { const W = ['man', 'woman', 'man2', 'woman2', 'courtier', 'elder', 'maid', 'child']; for (let i = 0; i < n; i++) { const w = W[(i * 5 + (o.o ?? 0)) % 8], x = x0 + i * step + RN[i + 9] * 10, up = o.cheer && i % 2; person(w, x, y - (o.cheer ? Math.abs(Math.sin(now * 5 + i)) * 3 : 0), { k: k * (w === 'child' ? 0.7 : 1), face: o.f ?? (x < (o.mid ?? 200) ? 1 : -1), h1: up ? [14, -98] : o.flute && i % 3 === 0 ? [15, -84] : undefined, h2: up ? [8, -96] : o.flute && i % 3 === 0 ? [20, -80] : undefined, step: o.go ? now * 7 + i : null }); if (o.flute && i % 3 === 0) limb([[x + 9 * k, y - 88 * k], [x + 27 * k, y - 78 * k]], '#e6d3a6', 3); } };
  return paint({
    room({ s, now, p, B }) {
      const v = cam(p, now), time = p.night > 0.5 ? 'night' : 'dusk', D = B.p.cast.dav; G.chamber(v, now, { time, lamp: 1 });
      lens(v, 1, () => { box(53, 208, 26, 5, '#8f5634', 2); limb([[66, 212], [66, 234]], '#6d3f27', 4); limb([[57, 236], [75, 236]], '#6d3f27', 4); if (p.crown > 0.5) G.crown(66, 208, 0.9);
        if (D?.lie) { G.lying('davidbed', D.x, D.y, { breath: Math.sin(now * 0.9) * 0.4 }); wraps(p.wraps, 0); } else if (D) { G.players({ cast: { dav: D } }, s, now); if (!D.bow) wraps(p.wraps, 1); }
        G.players(B.p, s, now, { skip: ['dav'], after: held(now) }); });
    },
    bath({ s, now, p, B }) { const v = cam(p, now); G.chamber(v, now, { time: 'day', lamp: 0, bed: 0 }); lens(v, 1, () => { G.stool(238, 242); put(300, 240, 1, () => { poly([[-20, -22], [20, -22], [15, 0], [-15, 0]], '#b98a4a'); for (const [x, y, c] of [[-9, -24, '#c2506a'], [4, -26, '#f0d9a0'], [12, -23, '#5f7fae']]) oval(x, y, 8, 7, c); }); G.players(B.p, s, now, { after: held(now, p.spin) }); }); },
    road({ now, p }) {
      const v = cam(p, now); G.hills(v, now, { time: 'day' }); lens(v, 0.8, () => { for (let n = 0; n < 9; n++) person(n % 2 ? 'guard' : 'runner', 250 + n * 36, 232, { k: 0.72, step: now * 10 + n * 1.4, lean: 0.12, h1: [16, -56], h2: [-10, -50] }); });
      lens(v, 1, () => { S.dust(240, now, 0.22); G.chariot(166, 246, 1.05, now, { rider: () => person('adonijah', 0, 0, { h1: [24, -42], h2: [20, -40], breath: 0 }) }); for (let n = 0; n < 9; n++) person(n % 2 ? 'runner' : 'guard', 330 + n * 40, 250 + (n % 2) * 4, { k: 0.95, step: now * 10 + n * 1.7, lean: 0.14, h1: [18, -58], h2: [-12, -52] }); S.dust(254, now + 4, 0.2); });
    },
    feast({ s, now, p, B }) {
      const v = cam(p, now); G.hills(v, now, { time: 'day', village: 0 }); lens(v, 0.55, () => { for (let n = 0; n < 9; n++) G.block(-70 + n * 22, 182 - (n % 3) * 6 - n * 1.5, 0.5); G.merlons(-90, 130, 192, 0.5, '#dcc7a0'); box(-90, 192, 220, 10, '#dcc7a0'); });
      const smoke = (x, y) => { for (let n = 0; n < 9; n++) { const u = (n / 9 + now * 0.05) % 1; oval(x + Math.sin(now * 0.5 + n) * 6 + u * 26, y - u * 200, 8 + u * 22, 8 + u * 14, `rgba(240,232,222,${0.42 * p.smoke * (1 - u)})`); } };
      lens(v, 1, () => { S.rock(-20, 240, 3.4, '#b5a084', '#96826a'); S.rock(400, 236, 2.2, '#b5a084', '#96826a'); box(382, 238, 90, 16, '#8c7a66', 6); oval(427, 240, 42, 7, '#6fa8ba'); limb([[410 + Math.sin(now) * 3, 240], [436 + Math.sin(now) * 3, 240]], 'rgba(255,255,255,.6)', 1.6); S.blaze(56, 232, 34, 30 * p.smoke, now, 1); smoke(56, 206);
        const behind = Object.entries(B.p.cast).filter(([, c]) => c.y < 247).map(([id]) => id); G.players(B.p, s, now, { only: behind, after: held(now) }); G.table(50, 256, 320, {}); G.players(B.p, s, now, { skip: behind, after: held(now) }); });
    },
    gate({ s, now, p, B }) {
      const v0 = cam(p, now), v = p.shake > 0.1 ? { ...v0, cx: v0.cx + Math.sin(now * 31) * 0.9, cy: v0.cy + Math.sin(now * 27) * 0.8 } : v0, r = B.p.ride; G.gate(v, now, { time: 'day' });
      lens(v, 1, () => {
        if (B.p.crowd) { crowd(214, 0.8, -190, 44, 18, now, { mid: 230 }); crowd(246, 1, -170, 58, 13, now, { o: 3, mid: 230 }); }
        if (r === 1) { const x = lerp(250, 86, ramp(s, 0, 8)); for (const d of [-62, -112]) person('guard', x + d, 240, { face: -1, step: now * 6 + d }); person('nathan', x + 62, 240, { face: -1, step: now * 6 }); for (const d of [100, 142]) person('guard', x + d, 240, { face: -1, step: now * 6 + d }); G.rider('solomonprince', x, 246, { now, face: -1, go: 1 }); }
        if (r === 2) { const x = lerp(60, 206, ramp(s, 0, 8)); crowd(236, 0.9, x - 330, 42, 7, now, { go: 1, flute: 1, f: 1, o: 2 }); person('zadok', x + 60, 238, { step: now * 6 }); G.rider('solomonprince', x, 244, { now, go: 1 }); crowd(256, 1.05, x - 380, 52, 6, now, { go: 1, flute: 1, f: 1 }); S.dust(252, now, 0.25); }
        G.players(B.p, s, now, { after: held(now) });
      });
    },
    spring({ s, now, p, B }) {
      const v = cam(p, now); G.hills(v, now, { time: 'day' }); lens(v, 1, () => {
        S.rock(330, 232, 3, '#b5a084', '#96826a'); crowd(222, 0.8, -160, 40, 7, now, { cheer: p.cy < 138 && p.z < 1.2, mid: 200 }); crowd(226, 0.8, 262, 40, 7, now, { cheer: p.cy < 138 && p.z < 1.2, mid: 200, o: 4 });
        oval(330, 250, 78, 11, '#8c7a66'); oval(330, 249, 68, 8, '#6fa8ba'); for (let n = 0; n < 3; n++) limb([[290 + n * 24 + Math.sin(now + n) * 3, 247 + n * 2], [308 + n * 24 + Math.sin(now + n) * 3, 247 + n * 2]], 'rgba(255,255,255,.6)', 1.6);
        S.donkey(84, 238, 1.2, now, { load: 1, c: '#8a7466' }); G.players(B.p, s, now, { after: held(now) });
        if (p.pour > 0.3) { const u = cl((s - 1.6) / 1.4); if (u > 0) { const y = lerp(153, 166, u); limb([[216, 152], [215, y]], '#e9b93f', 3); if (u > 0.8) { limb([[213, 168], [221, 174], [224, 186]], '#f4d06a', 3); limb([[210, 168], [205, 178]], '#f4d06a', 2.4); glow(214, 168, 50, 0.5); } } }
      });
    },
    altar({ s, now, p, B }) { const v = cam(p, now); G.tentyard(v, now, { time: 'dusk', fire: 0.3 }); lens(v, 1, () => { G.players(B.p, s, now); if (s > 2.4 || p.z > 1.8) { oval(TENT.horns[0] - 3, 173, 4, 4, '#b57c55'); oval(TENT.horns[0] - 7, 178, 4, 4, '#a56c48'); } }); },
    hall({ s, now, p, B }) { const v = cam(p, now); G.hall(v, now, { time: p.dark > 0.2 ? 'dusk' : 'day' }); lens(v, 1, () => G.players(B.p, s, now, { after: held(now) })); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
