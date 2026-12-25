// 《列王纪上》第 3 章，「讲成故事」的写法：年轻的王在梦里只求一颗肯听的心；醒来以后，两个女人抱着一个孩子站到他面前。刀只拿上来、放着，不举起来；死了的婴儿只画一个灰布的襁褓。
// 上帝只画从上面来的光。布景：大殿、城门用 david-stage（新宫还没盖好），山坡、村屋、坛用 kings-stage。演员表的写法见 kings-stage 的 storyboard。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { DAVID_FOLK, HALL } from './david-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';

const BASE = { gate: {}, works: {}, folk: {}, high: { night: 0 }, dream: { light: 0, folk: 0, heart: 0, gold: 0 }, morn: { heart: 0 }, ark: {}, hall: { dusk: 0, sword: 0 }, home: { day: 0 }, caravan: {} };
const KING = { w: 'solomon', x: HALL.seat, y: HALL.dais, f: -1, sit: 1, seat: HALL.sitH }, GUARD = { w: 'kguard', y: 240, hold: 'spear', h1: [18, -58], carry: 1 };
const HOLD = { h1: [21, -66], h2: [13, -58], hold: 'baby', carry: 1 }; // 抱着孩子
const COURTIERS = { c1: { w: 'courtier', x: 16, y: 240, f: 1 }, c2: { w: 'courtier2', x: -26, y: 240, f: 1 }, ben: { ...GUARD, w: 'benaiah', x: 250, y: 240, f: -1 } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['娶了埃及法老的女儿', 'gate', 7, { cx: 186, cy: 154, z: 1.2, cast: { sol: { w: 'solomon', x: 214, from: 120, t: 5, y: 242 }, pr: { w: 'princess', x: 172, from: 76, t: 5, y: 242 }, e1: { w: 'egyptwoman', x: 112, from: 16, t: 5, y: 242 }, e2: { w: 'egyptwoman', x: 74, from: -22, t: 5, y: 242 }, g: { ...GUARD, x: 298, f: -1 } } }],
  ['要盖的东西很多', 'works', 7, { cx: 200, cy: 140, z: 0.95, cast: { sol: { w: 'solomon', x: 120, y: 246 }, c: { w: 'courtier', x: 78, y: 246, h1: [30, -72] } } }],
  ['百姓就到高处去献祭', 'high', 6, { cx: 200, cy: 146, z: 0.9, people: 1, cast: {} }],
  ['照父亲的规矩行事', 'high', 6, { cx: 204, cy: 158, z: 1.7, cast: { sol: { w: 'solomon', x: 152, y: 242, h1: [28, -72], h2: [22, -66] } } }],
  ['最大的高处在基遍', 'high', 7, { cx: 180, cy: 138, z: 0.82, herd: 1, cast: { sol: { w: 'solomon', x: 152, y: 242 }, z1: { w: 'zadok', x: 268, y: 242, f: -1, h1: [22, -70] } } }],
  ['那一夜，王睡在基遍', 'high', 7, { cx: 130, cy: 176, z: 1.5, night: 1, sleep: 1, cast: {} }, { night: 0.6 }],
  ['他做了一个梦', 'high', 5, { cx: 108, cy: 196, z: 2.6 }],
  ['上帝在梦里对他说', 'dream', 8, { cx: 200, cy: 130, z: 1, light: 1, cast: { sol: { w: 'solomon', x: 200, y: 244, nod: -0.35 } } }],
  ['什么都可以求', 'dream', 6, { cx: 200, cy: 150, z: 2, gold: 1 }],
  ['他先说起父亲', 'dream', 8, { cx: 180, cy: 150, z: 1.35, gold: 0, cast: { sol: { x: 214, f: -1, nod: -0.05 }, dav: { w: 'davidold', x: 128, y: 244, from: 60, t: 5, h1: [30, -50] } } }],
  ['可是我是个小孩子', 'dream', 7, { cx: 200, cy: 176, z: 1.4, kid: 1, cast: {} }, { light: 0.8 }],
  ['他就觉得自己很小', 'dream', 6, { cx: 200, cy: 176, z: 1.6, folk: 1 }],
  ['多得数不清、算不过来的民', 'dream', 8, { cx: 200, cy: 146, z: 0.72, folk: 1, kid: 0, cast: { sol: { w: 'solomon', x: 200, y: 246 } } }],
  ['求你赐给你的仆人一颗', 'dream', 8, { cx: 200, cy: 150, z: 1.6, folk: 0, heart: 0, cast: { sol: { sit: 1, seat: 22, nod: -0.3, h1: [20, -68], h2: [14, -64] } } }],
  ['只有这一件', 'dream', 5, { cx: 204, cy: 172, z: 2.7, cast: { sol: { nod: 0.3 } } }],
  ['没有为自己求长寿', 'dream', 7, { cx: 200, cy: 140, z: 1.05, light: 1, gold: 1, cast: { sol: { nod: 0 } } }],
  ['有智慧、有见识的心', 'dream', 8, { cx: 200, cy: 160, z: 2, gold: 0, heart: 1, cast: { sol: { nod: -0.2, h1: [18, -56], h2: [14, -52] } } }],
  ['连你没有求的，我也赐给你', 'dream', 7, { cx: 200, cy: 148, z: 1.15, gold: 1 }],
  ['像你父亲大卫走的那样，我就让', 'dream', 8, { cx: 220, cy: 150, z: 0.9, gold: 0, path: 1, heart: 0.6, cast: { sol: { sit: 0, h1: undefined, h2: undefined, nod: 0 } } }],
  ['天快亮了，坛上的灰', 'morn', 6, { cx: 160, cy: 160, z: 1.2, cast: { sol: { w: 'solomonprince', x: 110, y: 240, sit: 1, seat: 16, legs: 'front' } } }],
  ['他把手放在胸口上。里面', 'morn', 6, { cx: 112, cy: 176, z: 2.7, cast: { sol: { h1: [9, -44], nod: 0.35 } } }],
  ['在约柜前献了祭', 'ark', 7, { cx: 214, cy: 150, z: 1.1, cast: { sol: { w: 'solomon', x: 150, from: 40, y: 242, h1: [24, -82], h2: [18, -78] }, z1: { w: 'zadok', x: 108, from: 0, y: 242 } } }],
  ['一个空着手，一个抱着婴儿', 'hall', 8, { cx: 190, cy: 150, z: 1.02, cast: { sol: KING, ...COURTIERS, b: { w: 'motherb', x: 120, from: -70, y: 243, ...HOLD }, a: { w: 'mothera', x: 172, from: -20, y: 243 } } }],
  ['空着手的那个说', 'hall', 6, { cx: 170, cy: 150, z: 2, cast: { a: { h1: [30, -62] } } }],
  ['只有我们两个人在屋里', 'home', 8, { cx: 200, cy: 158, z: 1.1, cast: { a: { w: 'mothera', x: 118, y: 242, f: 1, sit: 1, seat: 18, h1: [22, -46], h2: [14, -40], hold: 'baby' }, b: { w: 'motherb', x: 296, y: 242, f: -1, sit: 1, seat: 18, h1: [22, -46], h2: [14, -40], hold: 'baby2' } } }],
  ['因为她躺在他身上', 'home', 6, { cx: 296, cy: 196, z: 1.9, night: 'b', cast: {} }, true],
  ['那个女人半夜里起来', 'home', 8, { cx: 200, cy: 172, z: 1.25, night: 'swap', cast: {} }, true],
  ['早晨，她起来喂奶', 'home', 6, { cx: 124, cy: 178, z: 1.9, day: 1, cast: { a: { w: 'mothera', x: 116, y: 242, sit: 1, seat: 16, h1: [22, -44], h2: [14, -38], hold: 'still', nod: 0.4 } } }, true],
  ['她把孩子抱到亮的地方', 'home', 7, { cx: 92, cy: 158, z: 1.7, day: 1, cast: { a: { x: 84, sit: 0, f: -1, h1: [22, -66], h2: [14, -58], carry: 1, nod: 0.45 } } }],
  ['「不是的，」另一个女人说', 'hall', 6, { cx: 134, cy: 150, z: 1.8, cast: { sol: KING, ...COURTIERS, b: { w: 'motherb', x: 92, y: 243, ...HOLD, lean: -0.08 }, a: { w: 'mothera', x: 180, y: 243, f: -1 } } }],
  ['「不，死了的是你的儿子', 'hall', 6, { cx: 146, cy: 150, z: 1.8, cast: { a: { x: 170, h1: [30, -64], lean: 0.14 }, b: { lean: -0.12 } } }],
  ['没有人能作证', 'hall', 6, { cx: 190, cy: 150, z: 0.95, cast: { a: { h1: undefined, lean: 0, f: 1 }, b: { lean: 0 } } }],
  ['他在听', 'hall', 6, { cx: 318, cy: 128, z: 2.7, cast: { sol: { lean: 0.16, nod: 0.12, h1: [20, -66], h2: [13, -44] } } }],
  ['他把两个人的话重说了一遍', 'hall', 6, { cx: 240, cy: 148, z: 1.4, cast: { sol: { h1: [32, -52], h2: undefined, lean: 0.05 } } }],
  ['给我拿一把刀来', 'hall', 5, { cx: 304, cy: 138, z: 2, cast: { sol: { h1: [36, -66] } } }],
  ['刀拿到了王面前', 'hall', 7, { cx: 246, cy: 172, z: 1.6, cast: { ben: { x: 232, from: 420, y: 243, f: 1, hold: 'sword', h1: [24, -50], h2: [16, -48] }, sol: { h1: undefined } } }],
  ['把这活着的孩子劈成两半', 'hall', 7, { cx: 204, cy: 150, z: 1.1, cast: { sol: { h1: [32, -58] } } }],
  ['女人扑倒在地上', 'hall', 7, { cx: 200, cy: 178, z: 1.6, cast: { a: { x: 178, y: 246, bow: 0.82 } } }],
  ['把孩子给另一个女人', 'hall', 6, { cx: 146, cy: 176, z: 2.1, cast: { a: { x: 180, bow: 0, sit: 1, seat: 22, f: -1, h1: [32, -56], h2: [24, -52] } } }],
  ['「劈了吧！」', 'hall', 6, { cx: 120, cy: 144, z: 2.6, cast: { b: { x: 96, f: 1, lean: 0, nod: -0.08, h1: [21, -66], h2: [13, -58] }, a: { h1: undefined, h2: undefined } } }],
  ['所罗门听见了', 'hall', 5, { cx: 320, cy: 124, z: 3, cast: { sol: { h1: undefined, lean: 0, nod: 0 } } }],
  ['她就是他的母亲', 'hall', 7, { cx: 230, cy: 152, z: 1.3, cast: { sol: { ...KING, x: 306, sit: 0, h1: [32, -64] }, a: { f: 1, h1: undefined, h2: undefined, nod: -0.2 } } }],
  ['孩子回到了她怀里', 'hall', 8, { cx: 172, cy: 188, z: 2.5, cast: { a: { f: -1, nod: 0.5, h1: [22, -48], h2: [13, -40], hold: 'baby' }, b: { x: -140, f: -1, h1: undefined, h2: undefined, hold: undefined, t: 5 } } }],
  ['这件事一家传一家', 'gate', 7, { cx: 200, cy: 150, z: 0.95, folk: 1, cast: {} }],
  ['那把刀还放在台阶下面', 'hall', 6, { cx: 232, cy: 186, z: 1.9, dusk: 1, sword: 1, cast: { sol: KING } }, { sword: 1, dusk: 1 }],
  ['所罗门想起了基遍的那个梦', 'high', 6, { cx: 130, cy: 160, z: 1.1, night: 1, sleep: 1, cast: {} }, { night: 1 }],
  ['坐了很久', 'hall', 7, { cx: 314, cy: 142, z: 2.2, dusk: 1, sword: 1, cast: { sol: { ...KING, h1: [9, -58], nod: 0.3 } } }, { sword: 1, dusk: 1 }],
  ['远方有一个女王听说了他', 'caravan', 8, { cx: 200, cy: 146, z: 0.95 }],
]);
export { BEATS };

const sets = (K) => {
  const S = bibleStage(K, { ...DAVID_FOLK, ...KINGS_FOLK,
    solomonkid: { ...KINGS_FOLK.solomonprince, beard: 0 },
    mothera: { ...KINGS_FOLK.abishag, skin: '#b57c55', cloth: '#d08a4a', top: '#d08a4a', shade: '#a86a32', sash: '#7a3f3a', wrap: '#f0d2a0', band: '#7a3f3a' }, motherb: { ...KINGS_FOLK.abishag, skin: '#a26a44', cloth: '#4f7f86', top: '#4f7f86', shade: '#3a6067', sash: '#d9b060', wrap: '#a9c9cc', band: '#3a6067' } });
  const G = kingsStage(S), { poly, limb, box, oval, glow, put, lens, cam, person } = S, GOLD = '#f0b451';
  /** 包在布里的婴儿，(x, y) 是抱着的手；头朝 face 那边高起来。still 1 = 灰布，不动 */
  const baby = (x, y, f, now, still = 0, k = 1) => put(x, y - 4, k, () => { const q = still ? 0 : Math.sin(now * 2.4) * 0.7; const [c, d] = still ? ['#a9a49c', '#8b867f'] : ['#fbf0d8', '#e0c89a']; oval(-1, 2, 15, 8.6, d, -0.28); oval(-1, 0.6, 14, 7.6, c, -0.28); limb([[-8, -2], [-4, 8]], d, 1.8); limb([[0, -5], [4, 6]], d, 1.8); oval(11, -6 + q * 0.4, 6.6, 6.6, d); if (still) limb([[6, -9], [14, -1]], c, 2.4); else oval(12, -6 + q * 0.4, 4.8, 5, '#b57c55'); if (!still) limb([[4, -4], [8, -12 + q * 2]], '#b57c55', 3); }, 0, f);
  const blade = (x, y, k = 1, rot = 0) => put(x, y, k, () => { poly([[-34, -2.8], [26, -2.8], [37, 0], [26, 2.8], [-34, 2.8]], '#e6ecee'); limb([[-30, 0], [28, 0]], '#a9b3ba', 1.4); limb([[-35, -8], [-35, 8]], GOLD, 4); limb([[-36, 0], [-49, 0]], '#6b4530', 5); oval(-51, 0, 4, 4, GOLD); }, rot);
  const held = (now) => (id, x, y, f, k, c) => {
    if (c.hold === 'spear') put(x, y, 1, () => { limb([[0, 58], [0, -52]], '#8a5a34', 3); poly([[-5, -52], [0, -70], [5, -52]], '#dfe5e8'); });
    if (c.hold === 'baby' || c.hold === 'baby2' || c.hold === 'still') baby(x, y, f, now, c.hold === 'still');
    if (c.hold === 'sword') { blade(x + 2, y - 5, 0.74); oval(x - 6, y, 4, 4, '#8f5a3a'); oval(x + 10, y, 4, 4, '#83502f'); }
  };
  const smoke = (x, y, a, now, c = '236,226,214') => { for (let n = 0; n < 9; n++) { const u = (n / 9 + now * 0.05) % 1; oval(x + Math.sin(now * 0.4 + n) * 7 + u * 30, y - u * 210, 9 + u * 26, 8 + u * 16, `rgba(${c},${0.4 * a * (1 - u)})`); } };
  /** 心口的光 */
  const spark = (x, y, a, now) => { if (a < 0.02) return; glow(x, y, 46 + Math.sin(now * 2) * 3, 0.9 * a, '255,226,150'); oval(x, y, 4 * a, 4 * a, '#fff4cf'); };
  /** 小小的人群：r 排，从前往后 */
  const throng = (y, rows, k, now, gap = 34) => { for (let r = rows - 1; r >= 0; r--) for (let n = -14; n < 30; n++) { const x = n * 24 + (r % 2) * 12 + RN[(n + 14 + r * 44) % 500] * 8; if (Math.abs(x - 200) < gap - r * 2) continue; const q = k * (1 - r * 0.09), yy = y - r * 7 + Math.sin(now * 0.8 + n) * 0.5; box(x - 5 * q, yy - 25 * q, 10 * q, 25 * q, ['#5a7aa0', '#a88a62', '#96627a', '#7a8f7a', '#c9b48a'][(n * 3 + r + 90) % 5], 4 * q); oval(x, yy - 30 * q, 5 * q, 5.6 * q, ['#8f5c4c', '#6b4a3a', '#d8c9a8'][(n + r + 30) % 3]); } };
  const sleeper = (x, y, now) => { box(x - 6, y + 9, 132, 6, '#7a4a5a', 3); box(x + 98, y - 2, 32, 12, '#e6d6b4', 5); G.lying('solomonprince', x, y, { breath: Math.sin(now * 0.9) * 0.5 }); K.g.beginPath(); K.g.moveTo(x - 8, y + 12); K.g.lineTo(x - 8, y - 6); K.g.quadraticCurveTo(x + 30, y - 18, x + 74, y - 11); K.g.lineTo(x + 78, y + 12); K.g.closePath(); K.g.fillStyle = '#5a4a8f'; K.g.fill(); limb([[x + 74, y - 9], [x + 77, y + 10]], GOLD, 2.4); };
  return paint({
    gate({ s, now, p, B }) { const v = cam(p, now); G.gate(v, now, { time: 'day' }); lens(v, 1, () => { if (B.p.folk) ['woman', 'elder', 'man', 'woman2', 'man2', 'child', 'maid', 'courtier', 'elder', 'woman'].forEach((w, i) => { const x = -40 + i * 52 + (i % 2) * 12, f = i % 2 ? -1 : 1; person(w, x, 242 + (i % 3) * 3, { k: w === 'child' ? 0.68 : 1, face: f, h1: i % 3 === 0 ? [22, -72] : i % 3 === 1 ? [16, -58] : undefined, lean: 0.1, nod: 0.08 * Math.sin(now * 2 + i) }); }); G.players(B.p, s, now, { after: held(now) }); }); },
    works({ s, now, p, B }) {
      const v = cam(p, now); G.hills(v, now, { time: 'day' }); lens(v, 0.8, () => { const row = (x0, x1, y, n) => { for (let r = 0; r < n; r++) for (let x = x0 + (r % 2) * 14; x < x1 - r * 16; x += 30) box(x, y - (r + 1) * 16, 28, 14, r % 2 ? '#dcc7a0' : '#e6d6b4', 2); }; row(190, 440, 232, 5); row(-160, 60, 226, 3); for (const x of [226, 290, 354, 418]) limb([[x, 232], [x, 78]], '#7a5236', 4); for (const y of [92, 140, 186]) limb([[214, y], [430, y]], '#8a6442', 4); limb([[180, 232], [226, 142]], '#7a5236', 4); const mite = (x, y, c, i) => { const b = Math.sin(now * 4 + i) * 3; limb([[x, y - 12], [x - 3, y]], '#8f5c3c', 2.6); limb([[x, y - 12], [x + 3, y]], '#8f5c3c', 2.6); limb([[x, y - 12], [x, y - 23]], c, 6); oval(x, y - 29, 3.6, 4, '#33221c'); limb([[x, y - 21], [x + 9, y - 22 + b]], '#8f5c3c', 2.4); }; for (const [x, y, c] of [[250, 140, '#a08a6e'], [316, 92, '#5a8a94'], [384, 140, '#a86a7a'], [270, 186, '#c9b48a'], [350, 186, '#8a9a8f'], [20, 226, '#a08a6e'], [-60, 178, '#5a8a94']]) mite(x, y, c, x); });
      lens(v, 1, () => { for (let n = 0; n < 5; n++) box(262 + n * 34, 238 - (n % 2) * 3, 30, 18, n % 2 ? '#e6d6b4' : '#d0ba90', 2); for (let n = 0; n < 4; n++) limb([[-90, 252 - n * 7], [36, 252 - n * 7]], n % 2 ? '#8f5634' : '#a8683f', 7); G.players(B.p, s, now); S.dust(256, now, 0.12); });
    },
    high({ s, now, p, B }) {
      const v = cam(p, now), nt = p.night > 0.3, t = G.tone(nt ? 'night' : 'dusk'); G.hills(v, now, { time: nt ? 'night' : B.p.herd || B.p.people ? 'day' : 'dusk', village: 0 });
      lens(v, 1, () => { poly([[-700, 250], [-60, 246], [20, 232], [380, 232], [470, 248], [1100, 252], [1100, 900], [-700, 900]], nt ? '#3a3a52' : '#b8a468'); smoke(214, 168, nt ? 0.35 : 1, now, nt ? '150,150,190' : undefined); G.hornaltar(214, 240, 1.15, { fire: nt ? 0.35 : 1, now, t: nt ? G.tone('night') : undefined });
        for (const x of [300, 334]) { box(x, 152, 13, 88, nt ? t('#c9b48a') : '#c9b48a', 5); }
        if (B.p.people) ['man', 'woman', 'elder', 'child', 'man2', 'woman2'].forEach((w, i) => { const x = [60, 98, 136, 22, 370, 410][i]; person(w, x, 244, { k: w === 'child' ? 0.68 : 1, face: x < 214 ? 1 : -1, h1: i % 2 ? undefined : [20, -88], h2: i % 2 ? undefined : [14, -84] }); });
        if (B.p.herd) { for (let n = 0; n < 13; n++) { const x = -330 + n * 33 + RN[n] * 10; S.sheep(x, 246 + (n % 3) * 7, 0.95, now, n % 4 ? '#f2ead9' : '#a88a62'); } for (let n = 0; n < 5; n++) put(-290 + n * 74, 232, 1, () => { for (const u of [-18, -11, 13, 20]) limb([[u, -20], [u, -1]], '#6b4530', 5); oval(0, -29, 26, 13, n % 2 ? '#8f5634' : '#a8744a'); oval(28, -36, 9, 8, n % 2 ? '#8f5634' : '#a8744a'); limb([[26, -43], [33, -51]], '#e6d6b4', 3); }); }
        G.players(B.p, s, now); if (B.p.sleep) { sleeper(54, 238, now); S.above(160, 210, 0.45 * p.night, now, '200,214,255'); person('guard', 372, 242, { face: 1 }); } });
    },
    dream({ s, now, p, B }) {
      const v = cam(p, now); S.wash(['#141040', '#2f2a70', '#6a5a9a', '#c9a0a8']); lens(v, 0.2, () => S.stars(1, now));
      lens(v, 0.5, () => { for (let n = 0; n < 8; n++) { const x = -260 + ((n * 130 + now * 5) % 1000); oval(x, 206 + (n % 3) * 12, 120, 18, 'rgba(214,190,226,.16)'); } });
      lens(v, 1, () => {
        S.above(200, 214, p.light, now); poly([[-900, 246], [1300, 246], [1300, 1000], [-900, 1000]], '#3f3768'); for (let n = 0; n < 9; n++) oval(-160 + n * 90 + Math.sin(now * 0.3 + n) * 12, 248 + (n % 2) * 9, 90, 8, 'rgba(190,170,220,.2)'); glow(200, 246, 150, 0.35 * p.light);
        if (p.folk > 0.03) S.fade(p.folk, () => throng(238, 6, 1.1, now, 46));
        if (B.p.path) { const g0 = p.heart; poly([[186, 250], [216, 250], [470, 150], [456, 147]], `rgba(255,226,150,${0.75 * cl(g0 * 1.6)})`); person('davidold', 368, 190, { k: 0.5, step: now * 3 }); glow(462, 148, 70, 0.7); }
        if (p.gold > 0.03) S.fade(p.gold, () => { const b = (n) => Math.sin(now * 0.9 + n) * 4; put(98, 150 + b(0), 1.2, () => { poly([[-22, -10], [22, -10], [18, 12], [-18, 12]], '#8f5634'); limb([[-22, -10], [22, -10]], GOLD, 3); for (let n = 0; n < 7; n++) oval(-15 + n * 5, -13 - (n % 3) * 4, 5, 4, n % 2 ? '#ffd277' : '#e8a83c'); }); blade(306, 146 + b(1), 0.85, -0.7); put(116, 62 + b(2), 1.5, () => { limb([[0, 14], [0, -8]], '#5d4636', 4); for (const [u, w] of [[-10, -12], [10, -12], [0, -20], [0, -8]]) oval(u, w, 11, 9, '#7fae78'); }); G.crown(288, 74 + b(3), 1.7); }); // 他没有求的：财富、仇敌的性命、长寿、尊荣
        if (B.p.kid) person('solomonkid', 200, 244, { k: 0.62, nod: -0.3 }); G.players(B.p, s, now);
        const c = B.p.cast.sol; if (c && p.heart > 0.02) { const low = c.sit ? 1 : 0; spark(c.x + (low ? 4 : 2), 244 - (low ? 46 : 74), p.heart * (B.p.path ? 0.7 : 1), now); if (low) { const u = (now * 0.4) % 1; oval(c.x + 4, lerp(60, 196, u), 2.6, 2.6, `rgba(255,240,190,${Math.sin(Math.PI * u)})`); } }
      });
    },
    morn({ s, now, p, B }) { const v = cam(p, now); G.hills(v, now, { time: 'dawn', village: 0 }); lens(v, 1, () => { poly([[-700, 250], [-60, 246], [20, 232], [380, 232], [470, 248], [1100, 252], [1100, 900], [-700, 900]], '#b0946a'); smoke(214, 168, 0.3, now); G.hornaltar(214, 240, 1.15, { t: G.tone('dawn') }); for (let n = 0; n < 6; n++) oval(196 + n * 7, 173, 7, 4, n % 2 ? '#8b8078' : '#a8a098'); glow(214, 172, 30, 0.4, '255,140,80'); box(56, 236, 130, 7, '#7a4a5a', 3); G.players(B.p, s, now); poly([[104, 240], [112, 222], [138, 222], [150, 240]], '#5a4a8f'); }); },
    ark({ s, now, p, B }) { const v = cam(p, now); G.chamber(v, now, { time: 'dusk', bed: 0, lamp: 0 }); lens(v, 1, () => { poly([[200, -60], [440, -60], [440, 236], [200, 236]], '#5f4a8f'); for (let n = 0; n < 12; n++) limb([[210 + n * 20, -60], [210 + n * 20, 234]], n % 3 ? '#524080' : '#8f3f5a', 4); limb([[200, 40], [440, 40]], GOLD, 4); const x = 290, y = 236; glow(x, y - 60, 150, 0.6); box(x - 60, y - 12, 120, 12, '#c4ac84', 2); limb([[x - 82, y - 26], [x + 82, y - 26]], '#b97f28', 5); box(x - 44, y - 60, 88, 46, '#e8a83c', 2); for (const q of [y - 52, y - 22]) limb([[x - 44, q], [x + 44, q]], '#fbe3a0', 2.6); box(x - 49, y - 67, 98, 8, '#fbe3a0', 1); for (const f of [-1, 1]) { poly([[x + f * 36, y - 67], [x + f * 38, y - 92], [x + f * 4, y - 100], [x + f * 18, y - 84], [x + f * 22, y - 67]], '#e8a83c'); oval(x + f * 36, y - 95, 6, 6.6, '#fbe3a0'); } G.lampstand(222, 240, 96, now); G.players(B.p, s, now); }); },
    hall({ s, now, p, B }) { const v = cam(p, now); G.hall(v, now, { time: p.dusk > 0.5 ? 'dusk' : 'day' }); lens(v, 1, () => { if (p.sword > 0.5) blade(236, 243, 0.95, 0.03); G.players(B.p, s, now, { after: held(now) }); }); },
    home({ s, now, p, B }) {
      const v = cam(p, now), nt = B.p.night; G.cottage(v, now, { time: nt ? 'night' : p.day > 0.5 ? 'dawn' : 'dusk', lamp: nt ? 0.35 : p.day > 0.5 ? 0 : 1, fire: nt ? 0.15 : 0.5 });
      const mat = (x, c) => { box(x - 8, 240, 136, 7, c, 3); }, quilt = (x, c) => { K.g.beginPath(); K.g.moveTo(x - 8, 242); K.g.lineTo(x - 8, 226); K.g.quadraticCurveTo(x + 32, 214, x + 74, 221); K.g.lineTo(x + 78, 242); K.g.closePath(); K.g.fillStyle = c; K.g.fill(); };
      lens(v, 1, () => { mat(58, '#a8623a'); mat(246, '#3a6067');
        if (nt === 'b') { G.lying('motherb', 246, 231, {}); quilt(246, '#6a5a7a'); baby(312, 226, 1, now, 1, 0.8); } // 只画她翻过身，盖住了孩子那边
        if (nt === 'swap') { G.lying('mothera', 58, 231, { breath: Math.sin(now) * 0.4 }); quilt(58, '#7a4a3a'); const took = s > 2.6, x = s < 2.6 ? lerp(300, 208, ramp(s, 0, 2.4)) : lerp(208, 306, ramp(s, 3.4, 6.4)), go = (s < 2.4) || (s > 3.4 && s < 6.4); if (!took) baby(164, 238, 1, now, 0, 0.85); else baby(164, 238, 1, now, 1, 0.85); const lean = s > 2.1 && s < 3.4 ? 0.7 : 0.05; person('motherb', x, 243, { face: s < 3.4 ? -1 : 1, lean, nod: 0.25, step: go ? now * 5 : null, h1: [lean > 0.4 ? 40 : 21, lean > 0.4 ? -26 : -62], h2: [lean > 0.4 ? 34 : 13, lean > 0.4 ? -22 : -56] }); const f = s < 3.4 ? -1 : 1; if (lean < 0.4) baby(x + f * 21, 181, f, now, took ? 0 : 1); }
        G.players(B.p, s, now, { after: held(now) }); if (nt) { K.g.fillStyle = 'rgba(16,18,54,.22)'; K.g.fillRect(-1600, -900, 3800, 2400); } });
    },
    caravan({ s, now, p }) { const v = cam(p, now), x = lerp(-10, 60, ramp(s, 0, 8)); S.sky('dusk', v, now, { sun: [300, 150, 20], hills: null }); lens(v, 0.4, () => S.ridge(200, 26, '#a8586a', 0.012, 2)); lens(v, 0.7, () => S.ridge(218, 18, '#c0705a', 0.016, 1)); lens(v, 1, () => { S.ridge(246, 7, '#d08a5a', 0.02, 3); for (let n = 0; n < 5; n++) { const q = x + 230 - n * 92; S.camel(q, 246, 0.95, now + n, { load: 1, go: 1 }); if (n === 1) person('sheba', q - 2, 246 - 46, { sit: 1, seat: 24, h1: [24, -34] }); } S.dust(250, now, 0.25); }); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
