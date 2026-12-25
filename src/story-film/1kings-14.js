// 《列王纪上》第 14 章，「讲成故事」的写法：王后换了衣服去问瞎眼的先知，她的脚一进城，孩子就要死；后半是南边，金盾牌没了，换成铜的。
// 孩子的死只画门槛和灭了的灯；布景在 kings-stage.js，镜头与走位用它的 storyboard。p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage, FOLK } from './bible-stage.js';
import { KINGS_FOLK, COURT, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';

const Q = (b, m) => ({ ...FOLK[b], ...m });
const LOOKS = {
  jwife: Q('woman', { skin: '#b07850', hair: '#241518', cloth: '#a8486a', top: '#a8486a', shade: '#843552', sash: '#f4cf7d', edge: '#f4cf7d', wrap: undefined, crown: 1 }),
  jwifeD: Q('woman', { skin: '#b07850', hair: '#241518', cloth: '#8f7d6a', top: '#8f7d6a', shade: '#6f6050', sash: '#5a4a3e', edge: '#a89880', wrap: '#b9aa94', band: '#6f6050' }),
  ahijah: Q('elder', { cloth: '#a08a68', top: '#a08a68', shade: '#7f6c4e', sash: '#5a4030', wrap: '#d8cbae', band: '#7f6c4e' }),
  ahijahmid: Q('elder', { hair: '#8a8078', beard: '#8a8078', cloth: '#a08a68', top: '#a08a68', shade: '#7f6c4e', sash: '#5a4030', wrap: '#d8cbae', band: '#7f6c4e' }),
  jeroyoung: Q('jeroboam', { crown: 0 }), abijah: Q('child', { cloth: '#5f9a82', top: '#5f9a82', shade: '#467763', sash: '#f0b451' }), nadab: Q('jeroboam', { hair: '#3a2418', beard: undefined, cloth: '#6f8f5a', top: '#6f8f5a', shade: '#547043', crown: 0 }),
  abijam: Q('rehoboam', { hair: '#241a1a', beard: '#241a1a', cloth: '#b0793a', top: '#b0793a', shade: '#8a5c28' }), egyptian: Q('taskmaster', {}), shishak: Q('pharaoh', {}), smith: Q('servant', { cloth: '#7c6a5a', top: '#705f51', shade: '#63533f', sash: '#c25b3a' }),
};
const SH = '#9a623f';
const WOOL = '#c9a24a';
const D = { w: 'jwifeD' };
const { BEATS: B0, START, paint } = storyboard({
  room: { wet: 1, lamp: 1, boy: 1, gems: 0 }, field: { tear: 0 }, pack: {}, trip: { late: 0, vil: 0 }, lane: {}, hut: { light: 0, drop: 0, bk: 1 }, calves: {}, birds: {}, grave: { n: 0 }, yard: { u: 0 }, reeds: { w: 0 }, gate: {}, sill: { foot: 0, lamp: 1 },
  front: { u: 0 }, throne: { crown: 1 }, palace: {}, court: { sh: 1, crown: 0 }, temple: {}, high: { u: 0 }, march: { u: 0 }, shields: { off: 0, bronze: 0 }, forge: {},
}, [
  ['耶罗波安的儿子亚比雅病了', 'room', 7, { cx: 270, cy: 156, z: 1.25, cast: { mom: { w: 'jwife', x: 304, sit: 1, seat: 34, f: 1, nod: 0.2, h1: [26, -46] } } }],
  ['他的母亲坐在床边', 'room', 7, { cx: 326, cy: 176, z: 2.4, wet: 0, cast: { mom: { h1: [38, -62], lean: 0.16, nod: 0.3 } } }],
  ['王走进来，在床边站了一会儿', 'room', 7, { cx: 246, cy: 152, z: 1.5, wet: 1, cast: { mom: { h1: [24, -46], lean: 0.04, nod: 0, f: -1 }, king: { w: 'jeroboam', x: 196, from: -30, f: 1 } } }],
  ['他要她到示罗去', 'room', 6, { cx: 214, cy: 146, z: 2.3, cast: { king: { h1: [30, -66] } } }],
  ['很多年前，亚希雅', 'field', 8, { tear: 1, cx: 206, cy: 156, z: 1.8, cast: { a: { w: 'ahijahmid', x: 166, f: 1 }, j: { w: 'jeroyoung', x: 246, f: -1 } } }, { tear: 0 }],
  ['你手里拿十个饼', 'pack', 7, { cx: 200, cy: 176, z: 1.7 }],
  ['她摘下首饰', 'room', 8, { gems: 1, lamp: 1, cx: 210, cy: 156, z: 1.35, cast: { mom: { ...D, x: 128, f: 1, h1: [24, -50], bk: 1 } } }],
  ['从宫里到示罗', 'trip', 8, { cx: 240, cy: 148, z: 1.3, cast: { mom: { ...D, x: 270, from: 40, t: 8, carry: 1, pace: 8, lean: 0.12, h1: [24, -50], bk: 1 } } }, { cx: 90 }],
  ['亚希雅已经很老了', 'hut', 7, { cx: 292, cy: 162, z: 2.1, cast: { a: { w: 'ahijah', x: 292, sit: 1, seat: 24, f: 1, h1: [24, -52], nod: 0.14, cane: 1 } } }],
  ['这身衣服，是穿给', 'lane', 7, { cx: 230, cy: 150, z: 1.5, cast: { mom: { ...D, x: 236, from: 110, t: 6, carry: 1, h1: [24, -50], bk: 1, nod: 0.1 } } }],
  ['可是有话先到了他这里', 'hut', 9, { light: 1, cx: 280, cy: 130, z: 1.25, cast: { a: { w: 'ahijah', x: 292, sit: 1, seat: 24, f: 1, h1: [24, -52], nod: -0.16, cane: 1 } } }, { light: 0 }],
  ['她到了门口', 'hut', 6, { light: 0, cx: 70, cy: 162, z: 2.1, cast: { mom: { ...D, x: 74, from: 34, t: 3, carry: 1, pace: 4, h1: [22, -52], nod: 0.16, bk: 1 }, a: { nod: 0 } } }],
  ['耶罗波安的妻子，进来吧', 'hut', 7, { cx: 186, cy: 150, z: 1.2 }],
  ['她站住了。他的脸', 'hut', 6, { cx: 86, cy: 142, z: 2.7, cast: { mom: { nod: -0.05, h1: [18, -56] } } }],
  ['我奉差遣来对你说', 'hut', 6, { cx: 270, cy: 158, z: 2, cast: { a: { nod: 0.05, h2: [28, -66] } } }],
  ['她还一个字也没有问', 'hut', 5, { cx: 180, cy: 146, z: 1.5, cast: { mom: { x: 118 } } }],
  ['这话是要她带回去', 'field', 8, { tear: 1, cx: 226, cy: 176, z: 2.8, cast: { a: { w: 'ahijahmid', x: 166, f: 1 }, j: { w: 'jeroyoung', x: 246, f: -1 } } }],
  ['耶罗波安铸的是两只金牛犊', 'calves', 8, { cx: 216, cy: 146, z: 1.15 }, { cx: 120, z: 1.4 }],
  ['我要把耶罗波安的家清除干净', 'birds', 8, { cx: 200, cy: 130, z: 1.1 }],
  ['篮子越来越沉', 'hut', 6, { cx: 134, cy: 182, z: 2.6, cast: { mom: { ...D, x: 118, h1: [24, -46], bk: 1, nod: 0.2 }, a: { w: 'ahijah', x: 292, sit: 1, seat: 24, f: 1, h1: [24, -52], cane: 1 } } }],
  ['你的脚一进城，孩子就要死了', 'hut', 7, { cx: 200, cy: 146, z: 1.45, cast: { mom: { ...D, x: 118, h1: [24, -46], bk: 1, nod: 0 }, a: { w: 'ahijah', x: 270, f: -1, h1: [22, -56], cane: 1 } } }, true],
  ['篮子从她手里掉了下去', 'hut', 5, { drop: 1, cx: 150, cy: 214, z: 2.3, cast: { mom: { bk: 0, h1: [26, -44] } } }],
  ['全以色列都要为这孩子哀哭', 'grave', 7, { cx: 210, cy: 146, z: 1.1 }, { cx: 320, z: 1.5 }],
  ['那一点好的东西是什么', 'yard', 8, { u: 1, cx: 220, cy: 172, z: 1.5 }, { u: 0, cx: 130 }],
  ['亚希雅后面还说', 'reeds', 8, { w: 1, cx: 200, cy: 150, z: 1.2 }, { w: 0 }],
  ['她只听见了前面那一句', 'hut', 6, { drop: 1, cx: 124, cy: 144, z: 2.8, cast: { mom: { ...D, x: 118, nod: 0.3, h1: [14, -50], h2: [12, -48] }, a: { w: 'ahijah', x: 270, f: -1, h1: [22, -56], cane: 1 } } }],
  ['她往回走。来的时候', 'trip', 7, { vil: 1, late: 0.4, cx: 130, cy: 150, z: 1.35, cast: { mom: { ...D, x: 120, from: 10, t: 7, pace: 3.4, carry: 1, nod: 0.25, lean: 0.06 } } }],
  ['现在每走一步', 'trip', 7, { late: 0.6, cx: 200, cy: 244, z: 3.6, cast: { mom: { x: 190, t: 7 } } }],
  ['她要是停下来', 'trip', 7, { late: 0.8, cx: 230, cy: 126, z: 0.95, cast: { mom: { x: 191, nod: 0 } } }],
  ['可是他病着，在等她', 'room', 7, { gems: 1, cx: 330, cy: 170, z: 2 }],
  ['天快黑了，城门还开着', 'gate', 9, { cx: 200, cy: 140, z: 1.05, cast: { mom: { ...D, x: 206, from: 96, d: 4, t: 4.4, pace: 4, nod: 0.1 } } }],
  ['她穿过院子，看见了屋里的灯', 'sill', 7, { foot: 1, cx: 200, cy: 158, z: 1.35 }, { foot: 0 }],
  ['孩子死了。', 'sill', 6, { lamp: 0, cx: 250, cy: 130, z: 1.8 }],
  ['人们埋葬了他', 'grave', 8, { n: 1, cx: 236, cy: 152, z: 1.3 }],
  ['耶罗波安作王二十二年，死了', 'throne', 7, { cx: 286, cy: 160, z: 1.7, cast: { n: { w: 'nadab', x: 238, from: 90, t: 4, f: 1, h1: [24, -56] } } }, { crown: 1 }],
  ['亚希雅说的话，应验了一句', 'palace', 7, { cx: 206, cy: 130, z: 1.15 }],
  ['南边的犹大，王是罗波安', 'court', 7, { cx: 220, cy: 146, z: 1.1, cast: { r: { w: 'rehoboam', x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH }, c1: { w: 'courtier', x: 120, f: 1 }, c2: { w: 'courtier2', x: 76, f: 1 } } }, { sh: 1, cx: 80 }],
  ['可是一出城门', 'high', 8, { u: 1, cx: 230, cy: 134, z: 0.95 }, { u: 0, cx: 40 }],
  ['比他们祖先所做的一切都厉害', 'high', 6, { cx: 196, cy: 160, z: 1.9 }],
  ['埃及王示撒带兵来攻打', 'march', 8, { u: 1, cx: 200, cy: 144, z: 1.1 }, { u: 0, cx: 260 }],
  ['圣殿里的宝物，王宫里的宝物', 'temple', 8, { cx: 190, cy: 150, z: 1.25, cast: { e1: { w: 'egyptian', x: 40, from: 210, t: 7, load: 1, carry: 1, h1: [22, -52], h2: [18, -50] }, e2: { w: 'egyptian', x: 110, from: 280, t: 7, load: 2, carry: 1, h1: [22, -52], h2: [18, -50] }, s: { w: 'shishak', x: 290, f: -1, h1: [30, -72] } } }],
  ['所罗门当年做的金盾牌', 'shields', 8, { off: 0.62, cx: 200, cy: 142, z: 1.2 }, { off: 0 }],
  ['车队走远了。罗波安抬头', 'shields', 8, { off: 1, cx: 206, cy: 142, z: 1.5, cast: { r: { w: 'rehoboam', x: 250, f: -1, nod: -0.34, h1: [30, -92] } } }, true],
  ['他叫人打了铜的', 'forge', 7, { cx: 206, cy: 170, z: 1.5 }],
  ['他每次进圣殿', 'temple', 9, { cx: 190, cy: 150, z: 1.3, cast: { g1: { w: 'kguard', x: 280, from: 110, t: 9, bz: 1, carry: 1, pace: 5, h1: [20, -54] }, g2: { w: 'kguard', x: 226, from: 56, t: 9, bz: 1, carry: 1, pace: 5, h1: [20, -54] }, r: { w: 'rehoboam', x: 172, from: 2, t: 9, pace: 5 }, g3: { w: 'kguard', x: 118, from: -52, t: 9, bz: 1, carry: 1, pace: 5, h1: [20, -54] }, g4: { w: 'kguard', x: 64, from: -106, t: 9, bz: 1, carry: 1, pace: 5, h1: [20, -54] } } }],
  ['走完了，再一面一面', 'shields', 7, { bronze: 1, off: 0, cx: 220, cy: 142, z: 1.35, cast: { g: { w: 'kguard', x: 292, f: -1, h1: [28, -88], h2: [20, -80] } } }, { off: 0.5 }],
  ['常年有战争', 'front', 7, { u: 1, cx: 200, cy: 134, z: 0.85 }],
  ['他的儿子亚比央坐上了王位', 'court', 8, { sh: 0, crown: 0, cx: 190, cy: 150, z: 1.2, cast: { r: { w: 'abijam', x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH }, g1: { w: 'kguard', x: 160, f: 1, bz: 1, h1: [18, -62] }, g2: { w: 'kguard', x: 108, f: 1, bz: 1, h1: [18, -62] }, g3: { w: 'kguard', x: 56, f: 1, bz: 1, h1: [18, -62] } } }, { cx: 330, cy: 130, z: 1.7 }],
]);
export const BEATS = B0;

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...KINGS_FOLK, ...LOOKS }), G = kingsStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, person, soldier, cam, sky, flat, oil } = S, { mix = G.blend } = {};
  const br = (now, o = 0) => Math.sin(now * 1.25 + o) * 0.55, m1 = (x) => ((x % 1) + 1) % 1;
  const ground = (c, c2, y = 226) => { flat(y, c); for (let n = 0; n < 46; n++) box(-760 + RN[n] * 1900, y + 8 + RN[n + 60] * 90, 14 + RN[n + 9] * 20, 2.2, c2, 1); };
  const smoke = (x, y, k, now, a = 0.45, c = '225,214,204') => { for (let n = 0; n < 7; n++) { const u = m1(now * 0.07 + n / 7); oval(x + Math.sin(u * 4 + n) * 8 * k + u * 26 * k, y - u * 110 * k, (5 + u * 16) * k, (4 + u * 12) * k, `rgba(${c},${a * Math.sin(Math.PI * u)})`); } };
  const loaf = (x, y, k = 1) => put(x, y, k, () => { oval(0, -4, 10, 5, '#b87a3e'); oval(-1, -5.4, 7.6, 3, '#dba65e'); });
  const honey = (x, y, k = 1, rot = 0) => put(x, y, k, () => { poly([[-6, 0], [-8, -9], [-4, -16], [4, -16], [8, -9], [6, 0]], '#c98a2c'); box(-4.4, -21, 8.8, 5, '#a86b1f', 1); oval(0, -21, 5.4, 2, '#ead9b4'); limb([[-7, -9], [7, -9]], '#f0c46a', 1.8); }, rot);
  /** 篮子，提手顶在 (x, y) */
  const basket = (x, y, k = 1, full = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-13, 17); g.quadraticCurveTo(0, -16, 13, 17); g.strokeStyle = '#8a5a34'; g.lineWidth = 2.6; g.stroke(); if (full) { loaf(-6, 18, 0.8); loaf(5, 18, 0.8); loaf(-1, 14, 0.8); honey(9, 19, 0.62); } poly([[-16, 15], [16, 15], [12, 32], [-12, 32]], '#b98a4a'); for (const q of [20, 26]) limb([[-14.5, q], [14.5, q]], '#8a5f30', 1.6); for (const q of [-8, 0, 8]) limb([[q, 16], [q * 0.8, 31]], '#8a5f30', 1.3); limb([[-16, 15], [16, 15]], '#d9b070', 2.8); });
  /** 盾牌：gold 1 金 0 铜 */
  const shield = (x, y, k = 1, gold = 1, sq = 1) => put(x, y, k, () => { const a = gold ? '#f0b93c' : '#b5643a', b = gold ? '#c48a22' : '#84432a', c = gold ? '#fdeaa8' : '#e09a68'; oval(0, 0, 19 * sq, 22, b); oval(0, 0, 16 * sq, 19, a); limb([[0, -17], [0, 17]], b, 2.4); limb([[-14 * sq, 0], [14 * sq, 0]], b, 2.4); poly([[-8 * sq, -12], [-3 * sq, -15], [-11 * sq, 2], [-12 * sq, -4]], c); for (const [u, v] of [[0, -18.6], [0, 18.6], [15.6, 0], [-15.6, 0]]) oval(u * sq, v, 1.6, 1.6, c); });
  const after = (now) => (id, hx, hy, F, k, c, X, Y) => { if (c.bk) basket(hx, hy, 0.92 * k); if (c.bz) shield(hx + 3 * F, hy + 4, 0.94, 0, 0.9); if (c.cane) { limb([[hx, Y], [hx, hy - 12]], '#8a5a34', 3.2); oval(hx, hy, 4, 4, '#a56d47'); } if (c.load === 1) { box(hx - 16, hy - 22, 32, 20, '#8f5634', 2); box(hx - 16, hy - 15, 32, 3, '#f0b451'); poly([[hx - 12, hy - 22], [hx - 6, hy - 30], [hx + 6, hy - 30], [hx + 12, hy - 22]], '#f0c25a'); } if (c.load === 2) { limb([[hx, hy + 6], [hx, hy - 34]], '#f0b93c', 3.4); for (const e of [6, 11, 16]) limb([[hx - e, hy - 36], [hx - e, hy - 31], [hx, hy - 31 + e * 1.1], [hx + e, hy - 31], [hx + e, hy - 36]], '#f0b93c', 2.2); } };
  const P = (p, s, now, o) => G.players(p.cast ? p : { cast: {} }, s, now, { after: after(now), ...o });

  /** 孩子的房间：床在右，他只露出头和被子 */
  function room({ s, now, p, B }) { const v = cam(p, now); G.chamber(v, now, { time: 'dusk', lamp: p.lamp }); lens(v, 1, () => {
    const b = Math.sin(now * 1.7) * 0.7; poly([[222, 200], [232, 190 - b], [262, 187 - b], [300, 184 - b], [332, 188], [338, 200]], '#5f7fae'); poly([[222, 200], [338, 200], [334, 222], [222, 222]], '#4f6f9f'); limb([[222, 221], [334, 221]], '#f0b451', 2.4); limb([[324, 187], [332, 200]], '#ead9b4', 5);
    put(350, 183, 1, () => { oval(6, -1, 11, 9, '#2a1a18'); oval(0, -3, 9.4, 8.4, '#b57c55'); poly([[7, -10], [16, -8], [17, 4], [9, 6], [4, 0]], '#2a1a18'); oval(-2, -10.4, 2, 1.8, '#b57c55'); if (p.wet > 0.4) { poly([[0, -13], [9, -12], [11, -5], [3, -7]], '#f3f0e4'); } });
    limb([[312, 198], [332, 194]], '#b57c55', 5);
    if (p.gems > 0.5) { put(-34, 200, 1, () => { limb([[-10, -2], [-4, -5], [4, -5], [10, -2]], '#f4cf7d', 3); poly([[14, 0], [14, -7], [19, -4], [22, -9], [25, -4], [30, -7], [30, 0]], '#f4cf7d'); }); }
    P(B.p, s, now); if (p.wet < 0.5 && s > 0.4) { const w = B.p.cast?.mom; if (w) { poly([[334, 172], [346, 170], [352, 178], [340, 182]], '#f3f0e4'); for (let n = 0; n < 2; n++) { const u = m1(now * 0.7 + n / 2); oval(342 + n * 3, 182 + u * 12, 1.3, 2, `rgba(200,226,236,${1 - u})`); } } }

  }); }
  /** 很多年前：田野里，撕成十二片的新外衣 */
  function field({ s, now, p, B }) { const v = cam(p, now), t = p.tear; G.hills(v, now, { time: 'day', village: 0 }); lens(v, 1, () => { P(B.p, s, now, { after: () => {} }); const Wc = '#f4e7bd', Wd = '#e2d19c';
    if (t < 0.45) { const q = 1 - t; poly([[184, 176], [226, 176], [232, 214], [206, 220], [180, 214]], Wc); limb([[206, 178], [206, 218]], Wd, 2); limb([[182, 176], [166, 176]], SH, 5); limb([[228, 176], [240, 180]], SH, 5); }
    else { for (let n = 0; n < 12; n++) { const mine = n < 2, u = ramp(t, 0.45, 1), x = mine ? lerp(204, 186, u) + n * 5 : lerp(206, 210, u) + ((n - 2) % 5) * 7.4 * u - 4, y = mine ? 184 + n * 4 : lerp(196, 182, u) + Math.floor((n - 2) / 5) * 11 * u + Math.sin(now * 1.6 + n) * 0.6; poly([[x - 5, y - 6], [x + 4, y - 7], [x + 6, y + 5], [x, y + 8], [x - 5, y + 5]], n % 2 ? Wc : Wd); limb([[x - 5, y + 5], [x, y + 8], [x + 6, y + 5]], '#3f6fa8', 1.2); } limb([[170, 186], [186, 190]], SH, 5); limb([[246, 184], [230, 194], [214, 200]], SH, 5); oval(212, 201, 4, 4, SH); oval(187, 191, 4, 4, SH); }
  }); }
  /** 桌上：篮子、饼、脆饼、蜂蜜 */
  function pack({ now, p }) { const v = cam(p, now); wash(['#6a4a42', '#94685a', '#b08268']); lens(v, 1, () => { glow(290, 150, 170, 0.35, '255,190,110'); box(-1600, 212, 3600, 900, '#8f5634'); box(-1600, 208, 3600, 5, '#b9774a'); for (let n = 0; n < 9; n++) limb([[-400 + n * 130, 226 + (n % 3) * 12], [-320 + n * 130, 226 + (n % 3) * 12]], 'rgba(80,44,28,.4)', 1.6); basket(168, 132, 2.4, 0); for (const [x, y] of [[146, 166], [166, 168], [186, 166], [156, 160], [178, 160], [168, 154]]) loaf(x, y + 4, 1.3); poly([[130, 168], [206, 168], [200, 184], [136, 184]], '#b98a4a'); limb([[130, 168], [206, 168]], '#d9b070', 6); for (const [x, y] of [[228, 210], [250, 210], [238, 203], [262, 210]]) loaf(x, y, 1.2); for (let n = 0; n < 4; n++) box(286 + (n % 2), 204 - n * 5, 30, 4.4, n % 2 ? '#e0b878' : '#c99a58', 2); honey(346, 210, 1.7); person('jwife', 96, 296, { k: 1.25, face: 1, breath: br(now), nod: 0.25, h1: [36, -84] }); oil(118, 210, 0.01, now, 0); }); }
  /** 路上。late 天色晚了多少；vil 远处看得见城 */
  function trip({ s, now, p, B }) { const v = cam(p, now); G.hills(v, now, { time: p.late > 0.3 ? 'dusk' : 'day', village: p.vil > 0.5 ? 1 : 0 }); lens(v, 1, () => { poly([[-1500, 236], [1900, 236], [1900, 262], [-1500, 262]], p.late > 0.3 ? '#b98468' : '#d8c591'); P(B.p, s, now); }); }
  function lane({ s, now, p, B }) { const v = cam(p, now); G.street(v, now, { time: 'day' }); lens(v, 1, () => { person('man', 150, 238, { k: 0.94, face: -1, step: now * 4, h1: [14, -52] }); person('woman2', 82, 240, { face: -1, breath: br(now), h1: [14, -52] }); P(B.p, s, now); }); }
  /** 示罗，亚希雅的屋子。他坐在右边，看不见 */
  function hut({ s, now, p, B }) { const v = cam(p, now); G.cottage(v, now, { time: 'day', fire: 0.4 }); lens(v, 1, () => { S.above(292, 238, p.light, now); box(274, 216, 36, 6, '#7a4a2c', 2); for (const q of [278, 300]) box(q, 220, 5, 21, '#5f3a24'); P(B.p, s, now);
    const d = p.drop; if (d > 0.01) { const f = d * d; put(150, lerp(192, 217, f), 1, () => basket(0, 0, 0.92, 0), f * 0.9); for (let n = 0; n < 7; n++) { const u = ramp(d, 0.35, 1); loaf(150 + (n - 2) * 15 * u, lerp(206, 246 + (n % 3) * 4, f), 0.95); } honey(lerp(156, 190, d), lerp(206, 250, f), 0.8, d * 1.5); if (d > 0.7) oval(214, 252, 17 * ramp(d, 0.7, 1), 3, '#d99a30'); } }); }
  /** 两头金牛犊 */
  function calves({ now, p }) { const v = cam(p, now); G.hills(v, now, { time: 'dusk', village: 0 }); lens(v, 1, () => { G.calf(120, 240, 1.25, now); G.calf(300, 240, 1.25, now); G.hornaltar(210, 242, 0.75, { fire: 0.7, now }); for (const [w, x, f] of [['man', 24, 1], ['woman', -16, 1], ['man2', 386, -1], ['elder', 424, -1]]) G.bowing(w, x, 250, 0.55 + 0.45 * Math.sin(now * 0.5 + x), { face: f }); person('jeroboam', 214, 262, { face: -1, breath: br(now), h1: [18, -84], h2: [14, -80] }); }); }
  function birds({ now, p }) { const v = cam(p, now); sky('storm', v, now, { sun: null, hills: ['#39424e', '#2e3642'], y: 200 }); lens(v, 1, () => { ground('#4a4a48', 'rgba(20,24,30,.4)', 216); const c = '#3a3a48'; box(236, 132, 150, 92, c); box(262, 96, 48, 128, '#444456'); box(332, 112, 40, 112, '#32323f'); for (const [x, y, w] of [[232, 126, 158], [258, 90, 56], [328, 106, 48]]) box(x, y, w, 7, '#565668', 1); for (const [x, y] of [[274, 112], [292, 112], [250, 152], [340, 128], [362, 156]]) box(x, y, 10, 15, '#1d1d28', 1); box(296, 178, 28, 46, '#1d1d28', 2); limb([[96, 244], [92, 190], [70, 160]], '#2c2a30', 5); limb([[92, 194], [116, 166]], '#2c2a30', 4); for (let n = 0; n < 6; n++) { const t = now * 0.4 + n * 1.05; G.raven(190 + Math.cos(t) * (70 + n * 12), 78 + Math.sin(t) * 26 + n * 5, 0.8, now + n, { face: Math.sin(t) > 0 ? -1 : 1 }); } G.raven(70, 152, 0.9, now, { perch: 1 }); put(170, 250, 0.8, () => { limb([[-24, 0], [22, -6]], '#6b5138', 3); }); }); }
  /** 山坡上一座小坟；n 1 = 近看，她也在 */
  function grave({ now, p }) { const v = cam(p, now); G.hills(v, now, { time: 'dusk', village: 1 }); lens(v, 1, () => { poly([[232, 242], [244, 204], [272, 184], [312, 182], [340, 206], [352, 242]], '#8f6a58'); poly([[244, 204], [272, 184], [312, 182], [300, 194], [264, 206]], '#ab8570'); box(276, 210, 32, 32, '#5a3d38', 3); put(292, 226, 1, () => { oval(0, 0, 16, 16, '#cdb094'); for (const [a, b] of [[-9, -6], [3, -9], [4, 4], [-6, 6]]) box(a, b, 5, 1.8, '#a88a70', 1); }); for (let n = 0; n < 5; n++) { oval(262 + n * 14, 246, 2.6, 2.6, ['#f3e6c0', '#e8a0a8'][n % 2]); limb([[262 + n * 14, 246], [260 + n * 14, 251]], '#5f7a4a', 1.4); }
    const M = ['elder', 'woman', 'man', 'woman2', 'man2', 'servant', 'woman', 'elder', 'man']; for (let n = 0; n < 9; n++) person(M[n], 150 - n * 34, 246 + (n % 3) * 5, { k: 0.95, face: 1, breath: br(now, n), nod: 0.34, h1: n % 2 ? [13, -78] : [14, -52], h2: n % 2 ? [10, -74] : [12, -50] }); for (let n = 0; n < 24; n++) soldierless(-330 - n * 18, 234 + (n % 4) * 5, n); if (p.n > 0.5) { person('jeroboam', 372, 250, { face: -1, breath: br(now, 3), nod: 0.3 }); person('jwife', 212, 252, { face: 1, breath: br(now), nod: 0.4, h1: [22, -40] }); } }); }
  const soldierless = (x, y, n) => { box(x - 4, y - 22, 8, 22, ['#8a7a68', '#7a5a5a', '#6a7a80', '#a08a60'][n % 4], 3); oval(x, y - 26, 4.4, 4.8, '#8f5c3c'); };
  /** 从前：院子里跑着的孩子 */
  function yard({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [320, 36, 14], hills: ['#a3a98c', '#8b9670'], y: 190 }); lens(v, 1, () => { box(-1600, 120, 3600, 116, '#d9c39b'); box(-1600, 114, 3600, 9, '#8f5634'); for (let n = -7; n < 12; n++) { const x = n * 74; box(x, 122, 14, 114, '#b9774a'); box(x - 5, 120, 24, 8, '#efddb6', 1); box(x + 26, 146, 34, 90, '#b59a78', 2); } flat(234, '#cbb48c'); for (let n = -6; n < 12; n++) limb([[n * 60, 236], [n * 84 - 80, 330]], '#b89d72', 1.4); S.jar(330, 240, 1.2); const x = lerp(90, 246, p.u), h = Math.abs(Math.sin(now * 7)) * 4; for (const q of [0, 1, 2]) oval(x + 62 + q * 20 + Math.sin(now * 2 + q) * 4, 190 - q * 12 - Math.sin(now * 3 + q) * 6, 4.6, 2.4, '#fbf5e6', Math.sin(now * 14 + q) * 0.7); person('abijah', x, 256 - h, { k: 0.66, step: now * 8, lean: 0.16, h1: [28, -82], h2: [-24, -66] }); g.fillStyle = 'rgba(255,240,205,.16)'; g.fillRect(-1600, -900, 3600, 2200); }); }
  /** 大风里的芦苇 */
  function reeds({ now, p }) { const v = cam(p, now), w = p.w; sky('storm', v, now, { sun: null, hills: ['#39424e', '#2e3642'], y: 170 }); lens(v, 1, () => { flat(196, '#3c5561'); for (let n = 0; n < 34; n++) { const x = ((RN[n] * 1500 + now * (30 + 80 * w)) % 1500) - 600; limb([[x, 204 + RN[n + 40] * 80], [x + 34, 203 + RN[n + 40] * 80]], 'rgba(190,214,220,.3)', 1.8); } for (let n = 0; n < 60; n++) { const x = -420 + n * 21 + RN[n] * 12, y = 226 + (n % 4) * 14, h = 84 + RN[n + 20] * 46, b = (18 + 60 * w) * (0.7 + 0.3 * Math.sin(now * (1.5 + 2.4 * w) + x * 0.02)); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + b * 0.2, y - h * 0.6, x + b, y - h * (1 - 0.25 * w)); g.strokeStyle = n % 3 ? '#8a9a5a' : '#6f8048'; g.lineWidth = 3; g.stroke(); limb([[x + b * 0.86, y - h * (0.93 - 0.25 * w)], [x + b * 1.12, y - h * (1.05 - 0.25 * w)]], '#7a5236', 5); } if (w > 0.1) S.rain(now, 0.22 * w); }); }
  function gate({ s, now, p, B }) { const v = cam(p, now); G.gate(v, now, { time: 'dusk' }); lens(v, 1, () => P(B.p, s, now)); }
  /** 门槛：她的脚，屋里的灯 */
  function sill({ now, p }) { const v = cam(p, now), f = p.foot, L = p.lamp; wash(['#1b1c3c', '#2a2748', '#3a3352']); lens(v, 1, () => { box(-1600, -900, 3600, 1140, '#4a3f5a'); for (let n = 0; n < 50; n++) box(-700 + RN[n] * 1700, -60 + RN[n + 40] * 280, 34, 12, 'rgba(28,22,46,.28)', 2);
    box(176, -40, 170, 272, '#2c2036', 3); box(188, -30, 146, 262, G.blend('#221a30', '#b87a4c', L)); if (L > 0.02) glow(282, 150, 150, 0.6 * L, '255,196,120'); box(188, 196, 146, 36, G.blend('#1c1628', '#8f5a3e', L)); G.lampstand(284, 226, 92, now, L > 0.03 ? L : 0); if (L < 0.3) for (let n = 0; n < 6; n++) { const u = m1(now * 0.12 + n / 6); oval(290 + Math.sin(u * 5 + n) * 6, 124 - u * 70, 3 + u * 7, 3 + u * 6, `rgba(190,184,200,${0.4 * (1 - L) * Math.sin(Math.PI * u)})`); }
    box(-1600, 238, 3600, 900, '#3a3148'); box(164, 230, 196, 14, '#8a7488', 2); box(164, 230, 196, 4, G.blend('#7a6a84', '#e0b088', L), 1); if (L > 0.02) poly([[188, 244], [334, 244], [300, 330], [70, 330]], `rgba(255,196,120,${0.2 * L})`);
    const go = f < 0.97; person('jwifeD', lerp(96, 190, f), lerp(252, 234, ramp(f, 0.7, 1)), { k: 1.25, face: 1, step: go ? now * 4 : null, breath: br(now), nod: L < 0.5 ? 0.3 : 0.05, h1: L < 0.5 ? [14, -80] : [20, -56], h2: L < 0.5 ? [11, -76] : null }); }); }
  /** 两边的兵，中间一条边界 */
  function front({ now, p }) { const v = cam(p, now); G.hills(v, now, { time: 'dawn', village: 0 }); lens(v, 1, () => { ground('#b89272', 'rgba(110,76,56,.3)', 214); for (let r = 0; r < 4; r++) for (let n = 0; n < 16; n++) { const k = 0.9 + r * 0.16, y = 218 + r * 11, u = p.u * 26; soldier(130 - n * 25 + r * 6 + u, y - Math.abs(Math.sin(now * 4 + n)) * 1.4, k, ['#4f7f6a', '#5f8f7a', '#3f6a58'][n % 3], '#8f5c3c'); soldier(272 + n * 25 - r * 6 - u, y - Math.abs(Math.sin(now * 4 + n + 2)) * 1.4, k, ['#a8503f', '#8f4436', '#b8674f'][n % 3], '#8f5c3c'); } S.banner(96, 214, 74, '#3a6150', now, 1); S.banner(306, 214, 74, '#a8503f', now + 2, 1); for (const [x, y] of [[196, 236], [206, 246], [200, 256], [210, 266]]) S.rock(x, y, 0.36); S.dust(250, now, 0.18); }); }
  function throne({ s, now, p, B }) { const v = cam(p, now); G.hall(v, now, { time: 'dusk' }); lens(v, 1, () => { G.crown(326, 180, 1.1); P(B.p, s, now); }); }
  /** 夜里的王宫，乌云压着 */
  function palace({ now, p }) { const v = cam(p, now); G.front(v, now, { time: 'night', open: 0 }); lens(v, 0.8, () => { for (let n = 0; n < 9; n++) oval(-120 + n * 78 + Math.sin(now * 0.2 + n) * 16, -6 + (n % 3) * 12, 78, 24, n % 2 ? 'rgba(20,20,40,.82)' : 'rgba(34,34,60,.8)'); }); lens(v, 1, () => { for (const x of [96, 236, 340]) G.raven(x, 6, 0.9, now, { perch: 1, face: x > 200 ? -1 : 1 }); }); }
  /** 耶路撒冷的大殿。sh 柱上的金盾牌还在不在 */
  function court({ s, now, p, B }) { const v = cam(p, now); G.court(v, now, { shields: p.sh < 0.5 ? 'none' : 'gold' }); lens(v, 1, () => { if (p.crown > 0.5) G.crown(322, 156, 1.1); P(B.p, s, now); }); }
  function temple({ s, now, p, B }) { const v = cam(p, now); G.temple(v, now, { doors: B.p.cast?.s ? 1 : 0.5 }); lens(v, 1, () => P(B.p, s, now)); }
  /** 高冈上、树底下的石柱和木柱 */
  function high({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [60, 26, 14], hills: ['#b5a98a', '#9a9470'], y: 180 }); const spot = (x, y, k) => { S.tree(x + 44 * k, y, 1.05 * k, '#5f8a54', '#4d7446'); box(x - 40 * k, y - 46 * k, 13 * k, 46 * k, '#d9cbb0', 5 * k); box(x - 22 * k, y - 38 * k, 11 * k, 38 * k, '#bfae90', 5 * k); limb([[x - 2 * k, y], [x - 2 * k, y - 70 * k]], '#7a4a2c', 5 * k); for (const q of [58, 48, 38]) limb([[x - 9 * k, y - q * k], [x + 5 * k, y - q * k]], '#c9763f', 2.4 * k); poly([[x - 9 * k, y - 70 * k], [x - 2 * k, y - 82 * k], [x + 5 * k, y - 70 * k]], '#c9763f'); box(x + 10 * k, y - 14 * k, 18 * k, 14 * k, '#a89078', 2); smoke(x + 19 * k, y - 16 * k, 0.55 * k, now, 0.6); };
    lens(v, 0.6, () => { poly([[-1500, 200], [-60, 196], [40, 140], [120, 196], [230, 190], [320, 126], [420, 190], [560, 170], [660, 196], [1900, 200], [1900, 900], [-1500, 900]], '#a8a272'); spot(40, 142, 0.5); spot(320, 130, 0.55); spot(600, 180, 0.5); }); lens(v, 1, () => { poly([[-1500, 250], [-60, 246], [60, 224], [200, 212], [330, 224], [470, 250], [1900, 256], [1900, 900], [-1500, 900]], '#b8a870'); spot(190, 216, 1.05); person('woman', 122, 232, { k: 0.9, face: 1, breath: br(now), h1: [20, -84], h2: [16, -80] }); G.bowing('man', 84, 238, 0.6 + 0.4 * Math.sin(now * 0.7), { k: 0.9, face: 1 }); person('man2', 292, 232, { k: 0.9, face: -1, breath: br(now, 2), h1: [18, -56] }); }); }
  /** 埃及的车队 */
  function march({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [80, 26, 15], hills: ['#c4a888', '#b08f6c'], y: 196 }); lens(v, 0.6, () => { G.town(v, 190, { d: 0 }); }); lens(v, 1, () => { ground('#cdb07e', 'rgba(120,92,60,.28)', 206); const u = lerp(120, -30, p.u); for (let r = 0; r < 3; r++) for (let n = 0; n < 26; n++) soldier(60 + n * 24 + u + r * 8, 214 + r * 7 - Math.abs(Math.sin(now * 5 + n)) * 1.4, 1 + r * 0.1, ['#f1ead8', '#d9c9a0', '#2f7fa0'][(n + r) % 3], '#7a4a30'); for (const x of [20, 260, 420]) S.banner(x + u, 214, 78, '#e0a040', now + x, 1); for (const [x, w] of [[150, 'shishak'], [330, 'egyptian'], [510, 'egyptian']]) G.chariot(x + u, 262, 1, now + x, { face: -1, c: '#2f7fa0', d: '#f0b451', horse: x === 150 ? '#efe6d6' : '#8a5a3c', rider: () => person(w, 0, 0, { face: 1, h1: [24, -56] }) }); S.dust(262, now, 0.26); }); }
  /** 挂盾牌的墙。bronze 0 王宫的金盾牌（off 摘走多少）；1 护卫房，铜的正挂回去 */
  function shields({ s, now, p, B }) { const v = cam(p, now), bz = p.bronze > 0.5; lens(v, 1, () => { if (bz) { box(-1600, -900, 3600, 1140, '#8f8272'); for (let r = 0; r < 8; r++) for (let n = -16; n < 24; n++) if (RN[(n * 7 + r * 31 + 700) % 500] > 0.4) box(n * 62 + (r % 2) * 30, 10 + r * 28, 54, 22, '#9c8f7e', 3); } else { box(-1600, -900, 3600, 1140, '#a8734a'); for (let n = -26; n < 34; n++) box(n * 60, -900, 56, 1130, n % 2 ? '#9a6640' : '#a26c44'); box(-1600, 20, 3600, 10, '#f0b451'); box(-1600, 196, 3600, 44, '#7a4429'); box(-1600, 193, 3600, 4, '#f0b451'); }
    box(-1600, 236, 3600, 900, bz ? '#6f6456' : '#cdb58c'); box(-1600, 236, 3600, 3, 'rgba(60,40,30,.5)'); let n = 0; const rows = [70, 134]; for (const y of rows) box(-1600, y - 26, 3600, 4, bz ? '#5f4632' : '#6d3f27'); for (let q = -8; q < 14; q++) for (const y of rows) { const x = 20 + q * 52, i = n++; limb([[x, y - 24], [x, y - 17], [x + 5, y - 17], [x + 5, y - 20]], '#4a2f24', 2.6); const gone = bz ? (q > 4 && y > 100 ? p.off * 2.2 > 0.3 && q === 5 : 0) : p.off >= 0.99 || (((q + 40) * 2 + (y > 100 ? 1 : 0)) - 78) / 24 < p.off * 1.0; if (!gone) shield(x, y + 4, 1, bz ? 0 : 1); }
    if (!bz && p.off < 0.99) { for (const [x, q] of [[86, 0], [200, 1]]) { person('egyptian', x, 246, { face: -1, breath: br(now, q), h1: [22, -96], h2: [14, -92] }); shield(x - 25, 146, 1, 1); } person('egyptian', 300, 248, { face: 1, step: now * 5, h1: [22, -58], h2: [16, -52] }); for (const d of [0, 1, 2]) shield(322 + d * 3, 198 - d * 12, 0.96, 1, 0.9); }
    P(B.p, s, now, { after: (id, hx, hy) => { if (id === 'g') shield(hx - 2, hy + 6, 1, 0); } }); }); }
  /** 打铜 */
  function forge({ now, p }) { const v = cam(p, now), h = Math.max(0, Math.sin(now * 5.2)); wash(['#2c1c22', '#4a2b28', '#6b3c2c']); lens(v, 1, () => { box(-1600, 236, 3600, 900, '#4a3028'); for (let n = 0; n < 40; n++) box(-700 + RN[n] * 1700, -60 + RN[n + 40] * 270, 30, 10, 'rgba(24,12,16,.3)', 2); poly([[300, 238], [310, 170], [380, 170], [392, 238]], '#6a4a3e'); box(322, 184, 48, 30, '#2a1418', 4); S.blaze(346, 214, 40, 30, now); glow(346, 190, 170, 0.5, '255,150,70'); box(188, 216, 44, 24, '#5f4030', 3); poly([[180, 208], [244, 208], [234, 218], [190, 218]], '#8a8a94'); put(212, 204, 1, () => shield(0, 0, 1.15, 0), Math.PI / 2); person('smith', 160, 246, { face: 1, breath: br(now), lean: 0.12, h1: [lerp(40, 26, h), lerp(-50, -104, h)], h2: [34, -46] }); const hx = lerp(200, 188, h), hy = lerp(194, 142, h); limb([[hx - 2, hy + 2], [hx + 14, hy - 4]], '#8a5a34', 3.6); box(hx + 8, hy - 14, 10, 18, '#c9cdd6', 2); if (h < 0.12) for (let n = 0; n < 9; n++) { const a = -0.3 - n * 0.3; limb([[212 + Math.cos(a) * 10, 198 + Math.sin(a) * 10], [212 + Math.cos(a) * (18 + RN[n] * 14), 198 + Math.sin(a) * (18 + RN[n] * 14)]], '#ffe19a', 1.6); } person('rehoboam', 90, 247, { face: 1, breath: br(now, 2), h1: [16, -54] }); for (const [x, y] of [[262, 226], [276, 222], [290, 226]]) shield(x, y, 0.8, 0, 0.8); }); }

  return paint({ room, field, pack, trip, lane, hut, calves, birds, grave, yard, reeds, gate, sill, front, throne, palace, court, temple, high, march, shields, forge });
};

export function createFilm(g, opts) { return makeFilm(g, { beats: BEATS, start: START, sets }, opts); }
