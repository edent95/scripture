// 《列王纪下》第 19 章，「讲成故事」的写法：亚述王送来一封恐吓信，希西家一个人拿着它走进圣殿，把它摊开在上帝面前；一夜之间，城外的营火全灭了。
// 人是平涂的（people.js），布景在 kings-stage.js、david-stage.js；上帝只用上面来的光。那一夜只画熄灭的营火，不画人。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { COURT, KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { ASSYRIANS, assyria } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more });
/** 换上粗麻布：同一张脸 */
const SACK = { top: '#8f7a58', cloth: '#8f7a58', shade: '#73613f', sash: '#5c4a32', edge: '#a8926a', crown: 0 };
const MORE = {
  ...KINGS_FOLK, ...ASSYRIANS,
  king: Q('hezekiah', SACK), runner: Q('servant', { cloth: '#d2a75f', top: '#d2a75f', shade: '#a98240', sash: '#8c3a34' }),
  eliakim: Q('man', { hair: '#5a4a40', beard: '#5a4a40', ...SACK, wrap: '#dfe8dc', band: '#3b6e5d' }), shebna: Q('man', { hair: '#2a1c1a', beard: '#2a1c1a', ...SACK }), oldpriest: Q('eli', { ...SACK, wrap: '#efe9dd', band: '#5c4a32' }),
};
const kneel = { sit: 1, seat: 9, legs: 'cross' };
const BASE = {
  court: { rip: 0, time: 0 }, yard: {}, isaiah: { }, camp: { time: 0 }, gate: {}, letter: { read: 0 }, door: {}, holy: { open: 0, beam: 0 }, burn: {}, night: {}, hall: {},
  boast: {}, ox: { lead: 0 }, field: { grow: 0 }, wall: { }, dark: { out: 0 }, dawn: {}, leave: {}, shrine: { end: 0 }, wheat: {}, bed: {},
};
const { BEATS, START, paint } = storyboard(BASE, [
  ['希西家听完了。他抓住自己的王袍', 'court', 7, { cx: 262, cy: 128, z: 1.5, rip: 1, cast: { hezekiah: { x: 292, y: COURT.dais, f: -1, h1: [10, -72], h2: [14, -66], nod: 0.2 }, eliakim0: { x: 172, f: 1, nod: 0.3 } } }],
  ['他换上粗麻布，没有往城墙去', 'yard', 8, { cx: 196, cy: 140, z: 0.95, cast: { king: { x: 170, from: 330, t: 6, f: -1, nod: 0.2 } } }],
  ['亚述的大军就在城外', 'wall', 7, { cx: 200, cy: 150, z: 0.95, time: 1, cast: { eliakim: { x: 120, from: -60, t: 7, f: 1 }, shebna: { x: 76, from: -104, t: 7, f: 1 }, oldpriest: { x: 32, from: -148, t: 7, f: 1 } } }],
  ['他们把王的话带到了', 'isaiah', 7, { cx: 146, cy: 160, z: 1.2, cast: { isaiah: { x: 204, f: -1, sit: 1, seat: 24 }, eliakim: { x: 116, from: 30, t: 3, f: 1, h1: [24, -54], h2: [18, -50] }, shebna: { x: 78, from: 10, t: 3, d: 0.6, f: 1, nod: 0.25 }, oldpriest: { x: 44, from: 0, t: 3, d: 1.2, f: 1, nod: 0.3 } } }],
  ['使者又说，城外那个人辱骂了活着的上帝', 'isaiah', 7, { cx: 116, cy: 160, z: 1.9, cast: { eliakim: { x: 116, bow: 0, lean: 0.25, h1: [30, -62], h2: [26, -58] } } }],
  ['以赛亚听着，没有站起来', 'isaiah', 7, { cx: 206, cy: 176, z: 2.0 }],
  ['他说，回去告诉你们的主人', 'isaiah', 7, { cx: 168, cy: 164, z: 1.45, beam: 0.8, cast: { isaiah: { x: 204, h1: [30, -62] }, eliakim: { x: 116, lean: 0, h1: null, h2: null } } }],
  ['一个消息？几个人不敢相信', 'isaiah', 6, { cx: 84, cy: 158, z: 2.0, beam: 0, cast: { isaiah: { x: 204, h1: null }, eliakim: { x: 116, f: -1 }, shebna: { x: 78, f: 1, nod: 0 }, oldpriest: { x: 44, f: 1, nod: 0 } } }],
  ['消息真的来了', 'camp', 7, { cx: 200, cy: 150, z: 1.05, cast: { sennacherib: { x: 262, f: -1 }, r: { w: 'runner', x: 192, from: -20, t: 3, f: 1, lean: 0.35, h1: [32, -56] } } }],
  ['亚述王分不出身了', 'camp', 7, { cx: 262, cy: 146, z: 1.85, cast: { sennacherib: { x: 262, f: 1, h1: [14, -76], nod: 0.2 }, r: null } }],
  ['他叫人写了一封信', 'gate', 8, { cx: 206, cy: 144, z: 0.95 }],
  ['希西家接过来，一行一行往下读', 'court', 7, { cx: 252, cy: 140, z: 1.35, time: 1, cast: { king: { x: 214, y: 240, f: 1, h1: [24, -64], h2: [18, -62], nod: 0.3 }, m: { w: 'assyrian', x: 90, f: 1 } } }, true],
  ['信里列着一长串地名', 'letter', 8, { cx: 200, cy: 118, z: 1.25, read: 0.8 }],
  ['下一个空着的地方', 'letter', 7, { cx: 200, cy: 206, z: 2.1, read: 1 }],
  ['他没有叫人来商量', 'court', 6, { cx: 206, cy: 146, z: 1.0, time: 2, cast: { king: { x: 150, from: 240, t: 6, f: -1, h1: [18, -56] } } }, true],
  ['他拿着信，一个人走上圣殿的台阶', 'door', 8, { cx: 214, cy: 146, z: 1.15, cast: { king: { x: 232, y: 222, from: 90, fromY: 238, t: 5, f: 1, h1: [18, -56], carry: 1 } } }],
  ['里面很暗，只有灯', 'holy', 9, { cx: 200, cy: 146, z: 1.0, open: 1, cast: { king: { x: 168, f: 1, ...kneel, lean: 0.55, h1: [40, -8], h2: [34, -6], nod: 0.2 } } }],
  ['两边压平了', 'holy', 7, { cx: 208, cy: 216, z: 2.7, open: 1 }],
  ['求你侧耳听', 'holy', 7, { cx: 192, cy: 178, z: 1.75, open: 1, cast: { king: { x: 168, lean: -0.05, nod: -0.4, h1: [26, -70], h2: [20, -76] } } }],
  ['信里说的，有一半是真的', 'ruins', 7, { cx: 200, cy: 136, z: 1.0 }],
  ['那些国家的神，被扔进了火里', 'burn', 8, { cx: 200, cy: 160, z: 1.25 }],
  ['他的手还按在信上', 'holy', 7, { cx: 206, cy: 196, z: 2.1, open: 1, cast: { king: { x: 168, f: 1, ...kneel, lean: 0.6, h1: [44, -6], h2: [36, -5], nod: 0.35 } } }, true],
  ['说完了。殿里静静的', 'holy', 8, { cx: 214, cy: 128, z: 0.85, open: 1, beam: 0.25, cast: { king: { x: 168, lean: 0.3, h1: [24, -20], h2: [18, -18] } } }],
  ['有人在敲王宫的门', 'night', 7, { cx: 190, cy: 156, z: 1.3, cast: { m: { w: 'runner', x: 184, from: 40, t: 2.6, f: 1, y: 228, h1: [26, -72] } } }],
  ['他带来上帝的话：「你为亚述王', 'hall', 7, { cx: 200, cy: 150, z: 1.1, beam: 0.7, cast: { king: { x: 262, f: -1 }, m: { w: 'runner', x: 168, f: 1, h1: [28, -60] } } }],
  ['希西家坐了下来', 'hall', 7, { cx: 268, cy: 164, z: 1.9, cast: { king: { x: 262, sit: 1, seat: 34, lean: 0.2, nod: 0.35, h1: [18, -52], h2: [14, -50] } } }],
  ['那个王夸过口', 'boast', 9, { cx: 200, cy: 140, z: 0.95 }],
  ['你怎样坐下、出去、进来', 'ox', 7, { cx: 216, cy: 164, z: 1.55 }],
  ['然后牵着他', 'ox', 8, { cx: 200, cy: 146, z: 0.95, lead: 1 }],
  ['城外的田早就被军队踩坏了', 'field', 7, { cx: 200, cy: 150, z: 1.05, cast: { a: { w: 'man', x: 150, f: 1, nod: 0.35 } } }],
  ['今年，「吃自己长出来的」', 'field', 9, { cx: 206, cy: 162, z: 1.35, grow: 1, cast: { a: { x: 150, sit: 1, seat: 9, lean: 0.4, h1: [30, -14] } } }],
  ['剩下的人不多了', 'root', 8, { cx: 200, cy: 150, z: 1.1 }],
  ['至于那个王，', 'arrow', 7, { cx: 200, cy: 140, z: 1.05 }],
  ['天快黑了。希西家走上城墙', 'wall', 8, { cx: 204, cy: 154, z: 1.25, time: 2, cast: { king: { x: 176, from: 60, t: 4, f: 1 } } }, true],
  ['那一夜，没有号角', 'dark', 7, { cx: 200, cy: 140, z: 0.9, out: 0 }],
  ['营火一处接一处地暗下去', 'dark', 9, { cx: 200, cy: 156, z: 1.15, out: 1 }],
  ['经文写的是', 'still', 9, { cx: 200, cy: 150, z: 1.05 }],
  ['天亮了。远处没有炊烟', 'dark', 8, { cx: 200, cy: 146, z: 1.0, out: 2 }, true],
  ['城墙上的人站着看', 'wall', 7, { cx: 200, cy: 152, z: 1.2, time: 3 }, true],
  ['西拿基立拔了营', 'leave', 8, { cx: 200, cy: 144, z: 0.95 }],
  ['他回到都城尼尼微', 'shrine', 6, { cx: 200, cy: 140, z: 0.95, hall: 1, cast: { sennacherib: { x: 318, y: 222, f: -1, sit: 1, seat: 30, nod: 0.35 } } }],
  ['后来有一天，他在自己的神面前', 'shrine', 7, { cx: 240, cy: 154, z: 1.4, hall: 0, cast: { sennacherib: { x: 214, f: 1, bow: 1 } } }, true],
  ['他倚靠的那个神', 'shrine', 7, { cx: 262, cy: 176, z: 1.5, hall: 0, end: 1 }, true],
  ['耶路撒冷的城门开了', 'wheat', 9, { cx: 200, cy: 144, z: 1.0, cast: { a: { w: 'man', x: 176, from: 232, t: 5, f: -1 }, b: { w: 'child', x: 132, from: 230, t: 4, f: -1, k: 0.62, h1: [22, -70] }, c: { w: 'woman', x: 216, from: 234, t: 5, d: 1, f: -1 } } }],
  ['王自己倒下了', 'bed', 8, { cx: 282, cy: 164, z: 1.45 }],
]);
export { BEATS };

const fr = (x) => ((x % 1) + 1) % 1;
const sets = (K) => {
  const S = bibleStage(K, { ...MORE, eliakim0: Q('man', { hair: '#5a4a40', beard: '#5a4a40', cloth: '#4f8f7a', top: '#4f8f7a', shade: '#3b6e5d', sash: '#f0b451', wrap: '#dfe8dc', band: '#3b6e5d' }) }), G = kingsStage(S), A = assyria(S, G);
  const { poly, limb, box, oval, glow, put, wash, lens, person, blaze, cam, flat, ridge, sky, above, rock, tree, dust, steed, wheat } = S, { tone, players } = G;
  const slit = (X, Y, F, a) => { if (a < 0.03) return; put(X, Y, 1, () => { const e = lerp(-82, -48, a), w = 7 * a; poly([[-3 - w * 0.4, -85], [5 + w * 0.4, -86], [6, lerp(-82, -62, a)], [2, e], [-3, lerp(-82, -60, a)]], '#b07850'); poly([[5 + w * 0.4, -86], [13, -80], [9 + w * 0.6, lerp(-82, -58, a)], [6, lerp(-82, -62, a)]], '#e8dcc0'); poly([[-3 - w * 0.4, -85], [-9, -78], [-7 - w * 0.5, lerp(-82, -56, a)], [-3, lerp(-82, -60, a)]], '#d6c8a8'); }, 0, F); };
  /** 卷着的信 */
  const roll = (x, y, rot = 0.5) => put(x, y, 1, () => { box(-14, -4.5, 28, 9, '#efe0bb', 4); limb([[-3, -4], [-3, 4]], '#a8384a', 3); for (const e of [-15, 15]) oval(e, 0, 2.4, 4.6, '#d9c295'); }, rot);
  /** 地上展开的信，(x, y) 正中；o 展开几成 */
  const spread = (x, y, o, k = 1) => put(x, y, k, () => { const w = lerp(5, 44, o); poly([[-w + 4, -9], [w + 4, -9], [w - 4, 9], [-w - 4, 9]], '#f1e4c2'); for (let r = 0; r < 4; r++) for (let n = 0; n < 7; n++) { const a = -34 + n * 10.4; if (Math.abs(a) < w - 5) limb([[a + 3 - r * 2, -6 + r * 4], [a + 8 - r * 2 - RN[n + r * 7] * 3, -6 + r * 4]], 'rgba(96,60,44,.65)', 1.3); } for (const e of [-1, 1]) limb([[e * w + 4, -10], [e * w - 4, 10]], '#d2b985', 5); });
  /** 躺在床上的王 */
  const abed = (who, now, { turn = 0, up = 0 } = {}) => { put(262, 190, 1, () => { person(who, 0, 0, { face: -1, breath: Math.sin(now * 1.4) * 0.8, h1: [6, -44], h2: [4, -42] }); if (turn) { oval(0, -98, 11.8, 12.6, '#4a3024'); poly([[-11, -96], [11, -96], [8, -82], [-8, -82]], '#4a3024'); } }, Math.PI / 2 - up); poly([[222, 180], [320, 177], [326, 200], [322, 224], [214, 224], [212, 200]], '#5f7fae'); limb([[222, 180], [320, 177]], '#8aa5cc', 3); limb([[214, 223], [322, 223]], '#f0b451', 2.4); };
  const T3 = ['day', 'dusk', 'night'];

  return paint({
    court({ s, now, p, B }) { const v = cam(p, now); G.court(v, now, { time: T3[B.p.time] }); lens(v, 1, () => players(B.p, s, now, { after: (id, x, y, F, k, c, X, Y) => { if (id === 'eliakim0') slit(X, Y, F, 1); if (id === 'hezekiah' && B.p.rip) slit(X, Y, F, ramp(s, 1.6, 2.8)); if (id === 'king' && B.p.time === 1) G.scroll(x + 6, y - 6, 0.62, 1, -0.3); else if (id === 'king') roll(x, y - 2); } })); },
    /** 圣殿院子：门上的金子已经没有了 */
    yard({ s, now, p, B }) { const v = cam(p, now); G.temple(v, now, { time: 'dusk', smoke: 0.3, light: 0 }); lens(v, 0.7, () => { box(178, 70, 64, 134, '#6b3f2c'); limb([[210, 70], [210, 204]], '#3a201a', 2); for (const x of [188, 199, 221, 232]) limb([[x, 72], [x, 203]], '#5c3424', 1.4); }); lens(v, 1, () => players(B.p, s, now)); },
    isaiah({ s, now, p, B }) { const v = cam(p, now); G.cottage(v, now, { time: 'day', bed: 1, table: 1, lamp: 0 }); lens(v, 1, () => { for (let n = 0; n < 5; n++) put(112 + (n % 3) * 15 + (n > 2 ? 8 : 0), 194 - (n > 2 ? 9 : 0), 0.8, () => { oval(0, 0, 8, 6, '#efe0bb'); limb([[-3, 1], [0, -2], [3, 1]], '#c9b285', 1.4); }); if (p.beam) above(204, 224, p.beam, now); players(B.p, s, now); }); },
    /** 亚述王的营地 */
    camp({ s, now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [70, 40, 14], hills: ['#a9b596', '#8c9f78'], y: 176 }); lens(v, 0.5, () => A.hillcity(90, 200, 0.6, now, { ruin: 1 })); lens(v, 0.8, () => { flat(196, '#b8a46c'); A.camp(224, now, { time: 'day', fires: 0, smoke: 1 }); });
      lens(v, 1, () => { flat(230, '#c8ac7c'); poly([[288, 238], [300, 108], [368, 72], [444, 108], [460, 238]], '#a8384a'); poly([[312, 238], [322, 122], [368, 98], [420, 122], [436, 238]], '#5a1828'); for (let n = 0; n < 7; n++) poly([[300 + n * 20, 108 - (3 - Math.abs(n - 3)) * 11], [321 + n * 20, 108 - (3 - Math.abs(n - 3)) * 11], [310 + n * 20, 124 - (3 - Math.abs(n - 3)) * 11]], '#e0b060'); A.guard(74, 246, {}); S.banner(20, 240, 130, '#a8384a', now); S.banner(120, 236, 110, '#5b3a72', now); A.guard(330, 242, { face: -1 }); players(B.p, s, now); });
    },
    /** 送信的人骑马进城 */
    gate({ s, now, p }) {
      const v = cam(p, now); G.gate(v, now, { time: 'day', open: ramp(s, 1, 4) }); const x = lerp(-60, 150, ramp(s, 0, 6)), b = Math.abs(Math.sin(now * 7)) * (s < 6 ? 2.4 : 0); lens(v, 1, () => { for (const [q, k] of [[-70, 0.95], [0, 1.15]]) { oval(x + q, 252, 42, 5, 'rgba(90,60,40,.25)'); person('assyrian', x + q - 2, 252 - 46 * k - b, { k: 1, sit: 1, seat: 12, h1: q ? [22, -34] : [26, -70], lean: 0.12 }); steed(x + q, 252 - b, k, now * 5, q ? '#8a5a3c' : '#c9b8a0', q ? '#6b442c' : '#a8967e'); limb([[x + q + 2, 252 - 50 * k - b], [x + q + 12, 252 - 24 * k - b]], '#75634a', 10); limb([[x + q + 12, 252 - 24 * k - b], [x + q + 19, 252 - 22 * k - b]], '#8f5a3a', 5); } roll(x + 26, 252 - 58 - 68 - b, 0.3); if (s < 6) dust(256, now, 0.2); });
    },
    /** 摊开在手里的信：一行行划痕，每一行前面一座塌了的城；最底下空着一行 */
    letter({ s, now, p, B }) {
      const v = cam(p, now); wash(['#3a2430', '#5a3440', '#7a4a42']); const e = B.p.read < 0.9 ? ramp(s, 0.4, 7) : 1;
      lens(v, 1, () => { glow(200, 130, 260, 0.3); box(96, 10, 208, 246, '#e2cfa0', 3); box(100, 10, 200, 246, '#f1e4c2', 2); for (const y of [6, 258]) { box(88, y - 9, 224, 18, '#d2b985', 8); for (const x of [84, 316]) oval(x, y, 8, 10, '#7a4a2c'); }
        for (let r = 0; r < 6; r++) { const y = 40 + r * 32, a = cl(e * 7 - r); if (a < 0.02) continue; put(130, y + 8, 0.5 * a, () => { box(-28, -16, 56, 16, '#8a5a44'); for (let n = 0; n < 4; n++) if (n !== (r % 4)) box(-28 + n * 15, -26 - (n + r) % 2 * 9, 11, 12 + ((n + r) % 2) * 9, '#8a5a44'); poly([[8, 0], [14, -18], [22, -8], [28, -16], [30, 0]], '#f1e4c2'); }); for (let n = 0; n < 9; n++) { const u = cl(a * 9 - n); if (u > 0) { const x = 158 + n * 14; const q = RN[n + r * 9]; if (q > 0.12) limb([[x, y - 4], [x + (5 + q * 5) * u, y - 4]], '#6b4034', 2.4); if (q < 0.75) limb([[x, y + 4], [x + (4 + (1 - q) * 6) * u, y + 4]], '#6b4034', 2.4); } } }
        const f = B.p.read >= 0.9 ? 0.4 + 0.3 * Math.sin(now * 1.6) : 0; if (e > 0.95) { limb([[118, 240], [282, 240]], 'rgba(150,110,80,.55)', 1.6); if (f) { glow(200, 226, 80, f * 0.5); } }
        for (const d of [-1, 1]) { const X = 200 + d * 112; poly([[X + d * 60, 320], [X + d * 74, 210], [X + d * 16, 176], [X - d * 4, 196], [X + d * 6, 250], [X + d * 10, 320]], '#8f7a58'); oval(X - d * 2, 184, 15, 19, '#b07850'); limb([[X - d * 6, 176], [X - d * 24, 168]], '#b07850', 9); for (let n = 0; n < 2; n++) limb([[X, 190 + n * 9], [X - d * 14, 186 + n * 10]], '#a06a44', 7); limb([[X + d * 8, 206], [X + d * 22, 184]], '#a8926a', 6); } });
    },
    /** 圣殿门口的台阶，门是光的木头 */
    door({ s, now, p, B }) {
      const v = cam(p, now); wash(['#2f2352', '#7d4672', '#df7f58']); const t = tone('dusk');
      lens(v, 1, () => { box(-1600, -900, 3600, 1140, t('#dccba6')); for (let r = 0; r < 10; r++) for (let n = -10; n < 20; n++) if (RN[(n + 11) * 10 + r] > 0.45) box(n * 66 + (r % 2) * 30, -30 + r * 28, 58, 23, t('#e8dabb'), 3); flat(238, t('#c9b487')); box(178, 224, 180, 16, t('#c4ac84')); box(166, 232, 204, 10, t('#e2d2ae')); box(192, 24, 152, 202, t('#6d3f27')); box(202, 34, 132, 192, '#ffcf82'); const o = ramp(s, 3.4, 6.4), w = 65 * (1 - o * 0.75); for (const e of [0, 1]) { const x = e ? 334 - w : 202; box(x, 34, w, 192, t('#a0643e')); for (let n = 1; n < 4; n++) limb([[x + (w * n) / 4, 36], [x + (w * n) / 4, 224]], t('#7a4428'), 1.6); for (const y of [80, 128, 176]) for (const q of [0.12, 0.88]) oval(x + w * q, y, 1.8, 1.8, t('#4a2a1c')); } if (o > 0.05) glow(268, 160, 130, 0.5 * o); players(B.p, s, now, { after: (id, x, y) => roll(x, y - 2) }); });
    },
    /** 圣殿里面：香柏木墙，灯台，尽头一幅幔子 */
    holy({ s, now, p, B }) {
      const v = cam(p, now), first = B.at.startsWith('里面'), o = first ? ramp(s, 2.4, 6.5) : 1; wash(['#120c14', '#1d1418', '#2c1c1a']);
      lens(v, 1, () => { box(-1600, -900, 3600, 1140, '#4a2c22'); for (let x = -900; x < 1300; x += 46) { box(x, -60, 42, 296, '#54332a'); limb([[x + 21, 70], [x + 21, 150]], '#6b4430', 3); for (const y of [84, 104, 124]) for (const e of [-1, 1]) limb([[x + 21, y], [x + 21 + e * 11, y - 9]], '#6b4430', 2.4); } box(-1600, 22, 3600, 6, '#8a6230'); box(-1600, 200, 3600, 5, '#8a6230'); box(-1600, -900, 3600, 908, '#1d1216');
        poly([[316, 8], [470, 8], [466, 236], [320, 236]], '#4a2f66'); for (let n = 0; n < 8; n++) limb([[326 + n * 19, 10], [327 + n * 19, 234]], n % 2 ? '#3b2553' : '#6b2f4a', 4); for (let r = 0; r < 3; r++) for (const x of [352, 420]) { limb([[x, 70 + r * 56], [x - 18, 56 + r * 56]], '#c99a4a', 2.4); limb([[x, 70 + r * 56], [x + 18, 56 + r * 56]], '#c99a4a', 2.4); limb([[x, 78 + r * 56], [x, 62 + r * 56]], '#c99a4a', 2.4); } limb([[312, 10], [480, 10]], '#c99a4a', 5);
        flat(236, '#3a2620'); for (let x = -900; x < 1300; x += 88) limb([[x, 238], [(x - 200) * 1.8 + 200, 360]], '#2e1d19', 1.6); box(-1600, 236, 3600, 2.4, '#22140f');
        for (const x of [-160, -60, 40, 120, 262, 330]) { const k = 1; limb([[x, 238], [x, 142]], '#c99a4a', 3.6); limb([[x - 10, 238], [x, 230], [x + 10, 238]], '#c99a4a', 3.4); for (const q of [-16, 0, 16]) { if (q) limb([[x, 168], [x + q, 160], [x + q, 146]], '#c99a4a', 2.6); const h = 7 + Math.sin(now * 7 + x + q) * 1.2; poly([[x + q - 3, 143], [x + q + Math.sin(now * 5 + q) * 0.8, 143 - h * 1.8], [x + q + 3, 143]], '#ffe3a0'); } glow(x, 138, 62 * k, 0.5, '255,190,110'); }
        box(284, 196, 30, 42, '#c99a4a', 1); box(280, 190, 38, 8, '#e0b060', 1); for (let n = 0; n < 5; n++) { const u = fr(now * 0.08 + n / 5); oval(299 + Math.sin(u * 5 + n) * 7, 186 - u * 90, 3 + u * 8, 3 + u * 7, `rgba(230,214,200,${0.26 * (1 - u)})`); }
        if (p.beam) above(216, 232, p.beam, now); glow(214, 236, 110, 0.35, '255,200,130'); spread(216, 246, o, 1); players(B.p, s, now, { after: (id, x, y) => void [id, x, y] }); });
    },
    /** 一座座塌了的城 */
    ruins({ now, p }) { const v = cam(p, now), t = tone('dusk'); sky('dusk', v, now, { sun: [80, 122, 18], hills: ['#7f4d68', '#64405f'], y: 170 }); lens(v, 0.5, () => { A.hillcity(70, 190, 0.5, now, { time: 'dusk', ruin: 1 }); A.hillcity(330, 188, 0.5, now, { time: 'dusk', ruin: 1 }); }); lens(v, 0.8, () => { flat(196, t('#a8925e')); A.hillcity(210, 226, 0.86, now + 4, { time: 'dusk', ruin: 1 }); }); lens(v, 1, () => { flat(232, t('#9a8556')); for (let n = 0; n < 18; n++) rock(-300 + n * 52, 244 + (n % 3) * 9, 0.4 + RN[n] * 0.4, t('#b5a88f'), t('#8f8474')); }); },
    /** 木头和石头做的像，在火里 */
    burn({ s, now, p }) {
      const v = cam(p, now); wash(['#1a0f18', '#4a1f22', '#8a3f2a']); lens(v, 0.5, () => ridge(196, 24, '#2a1620', 0.012, 1)); lens(v, 1, () => { flat(228, '#3a2224'); const im = (x, y, r, c, k = 1) => put(x, y, k, () => { poly([[-15, 0], [-19, -52], [19, -52], [15, 0]], c); oval(0, -66, 14, 15, c); poly([[-15, -72], [-8, -94], [0, -80], [8, -94], [15, -72]], c); limb([[-19, -40], [19, -40]], 'rgba(40,20,20,.5)', 3); limb([[-17, -20], [17, -20]], 'rgba(40,20,20,.5)', 3); }, r); for (const [x, w, h] of [[128, 70, 76], [200, 100, 100], [270, 74, 74]]) blaze(x, 240, w, h, now + x); im(150, 236, -0.5, '#4a2620'); im(214, 238, 0.24, '#5a2f24', 1.05); const f = ramp(s, 0.6, 2); im(lerp(340, 268, f), lerp(120, 232, f * f), lerp(1.4, 0.85, f), '#3f201c', 0.9); for (const [x, w, h] of [[120, 40, 17], [160, 44, 20], [204, 50, 22], [246, 44, 19], [284, 38, 16]]) blaze(x, 248, w, h, now + x, 0.55); for (let n = 0; n < 14; n++) { const u = fr(now * 0.22 + n / 14); oval(130 + RN[n] * 150 + Math.sin(u * 6 + n) * 8, 200 - u * 190, 1.8, 1.8, `rgba(255,200,120,${1 - u})`); } for (let n = 0; n < 9; n++) rock(70 + n * 32, 258, 0.36, '#6b5a58', '#4f4244'); });
    },
    night({ s, now, p, B }) { const v = cam(p, now); G.front(v, now, { time: 'night', open: 0 }); lens(v, 1, () => players(B.p, s, now)); },
    hall({ s, now, p, B }) { const v = cam(p, now); G.chamber(v, now, { time: 'night' }); lens(v, 1, () => { if (p.beam) above(214, 236, p.beam * 0.7, now); players(B.p, s, now); }); },
    /** 他夸的口：战车上到山顶，砍倒香柏树 */
    boast({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: null }); lens(v, 0.4, () => { poly([[-1500, 1000], [-1500, 210], [-60, 160], [40, 90], [120, 150], [240, 60], [330, 140], [430, 96], [1900, 220], [1900, 1000]], '#a8909a'); poly([[214, 80], [240, 60], [266, 84], [250, 88], [238, 80], [226, 90]], '#f3ece6'); poly([[24, 102], [40, 90], [58, 104], [42, 108]], '#f3ece6'); });
      const cedar = (x, y, k, r = 0) => put(x, y, k, () => { limb([[0, 0], [0, -104]], '#5d3d33', 8); for (let n = 0; n < 5; n++) { const w = 46 - n * 7; poly([[-w, -36 - n * 17], [0, -50 - n * 17], [w, -36 - n * 17], [w * 0.5, -32 - n * 17], [-w * 0.5, -32 - n * 17]], n % 2 ? '#3f6b52' : '#325845'); } }, r);
      lens(v, 1, () => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, 250 - 74 * Math.exp(-(((x - 250) / 150) ** 2))]); q.push([1900, 1100]); poly(q, '#8c8f62'); cedar(-20, 250, 1.1); cedar(44, 246, 1.35); const f = ramp(s, 2, 4); limb([[116, 226], [116, 210]], '#5d3d33', 11); cedar(116, 212, 1.3, -f * f * 1.4); cedar(398, 226, 1.2); cedar(452, 244, 1.4); G.chariot(lerp(150, 226, ramp(s, 0, 5)), 180, 0.78, now, { c: '#7a2438', go: s < 5 ? 1 : 0, rider: () => person('sennacherib', 0, 0, { k: 0.95, h1: [20, -98], nod: -0.2 }) }); person('servant', 160, 208, { k: 0.7, face: -1, h1: [26, -50], h2: [22, -46], lean: 0.2 }); });
    },
    /** 一头横冲直撞的公牛，鼻子上穿了环，被牵着掉头回去 */
    ox({ s, now, p, B }) {
      const v = cam(p, now), led = B.p.lead, t = tone('dusk'); sky('dusk', v, now, { sun: [80, 124, 18], hills: ['#7f4d68', '#64405f'], y: 180 }); lens(v, 0.5, () => A.hillcity(led ? 420 : 380, 204, 0.6, now, { time: 'dusk', temple: 1, lit: 0.6 }));
      lens(v, 1, () => { flat(226, t('#b8a070')); box(-1600, 240, 3600, 28, t('#d6bd8c')); const x = led ? lerp(250, 150, ramp(s, 0, 9)) : 214, F = led ? -1 : 1, go = led ? Math.sin(now * 4) * 7 : 0; if (led) above(x - 150, 250, 0.5, now);
        put(x, 256, 1.25, () => { for (const [u, c, m] of [[-26, '#3a2624', go], [16, '#3a2624', -go], [-18, '#5a3a34', -go], [24, '#5a3a34', go]]) { limb([[u, -30], [u + m * 0.4, -15], [u + m, -2]], c, 8.6); limb([[u + m, -1], [u + m + 4, -1]], '#241616', 6); } oval(-2, -44, 38, 20, '#5a3a34'); oval(18, -52, 23, 21, '#5a3a34'); limb([[-38, -50], [-46, -32], [-44, -14 + Math.sin(now * 2) * 3]], '#3a2624', 3.4); const hy = led ? 4 : Math.sin(now * 1.6) * 3; poly([[22, -68], [46, -66 + hy], [52, -42 + hy], [30, -34]], '#4a2f2c'); limb([[46, -56 + hy], [60, -42 + hy]], '#4a2f2c', 17); oval(63, -40 + hy, 8, 8, '#8f6a5c'); for (const e of [0, 1]) { K.g.beginPath(); K.g.moveTo(40 + e * 8, -66 + hy); K.g.quadraticCurveTo(48 + e * 14, -76 + hy, 46 + e * 18, -90 + hy); K.g.strokeStyle = e ? '#efe3c8' : '#c9bb9a'; K.g.lineWidth = 5; K.g.lineCap = 'round'; K.g.stroke(); } oval(36, -62 + hy, 8, 4, '#3a2624', 0.5); K.g.beginPath(); K.g.arc(69, -35 + hy, 6, 0, 7); K.g.strokeStyle = '#f0b451'; K.g.lineWidth = 2.8; K.g.stroke(); const tug = Math.sin(now * 2) * 3; limb(led ? [[74, -34 + hy], [104, -26 + tug], [150, -62]] : [[74, -34 + hy], [96, -20 + tug], [122, -58]], '#e8d3a0', 2.6); }, 0, F); dust(262, now, led ? 0.12 : 0.24); });
    },
    /** 踩坏的田；后来自己长出来 */
    field({ s, now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [70, 40, 14], hills: ['#a9b596', '#8c9f78'], y: 180 }); const g = B.p.grow ? ramp(s, 0.6, 7) : 0; lens(v, 0.6, () => { flat(196, '#b8a46c'); A.hillcity(330, 210, 0.62, now, { temple: 1 }); });
      lens(v, 1, () => { flat(222, '#9c7a52'); for (let r = 0; r < 5; r++) limb([[-600, 236 + r * 13], [1000, 236 + r * 13]], '#8a6842', 3); for (let n = 0; n < 34; n++) { const x = -300 + n * 27, y = 236 + (n % 4) * 12; oval(x, y, 9, 2.6, '#7a5a3a', 0.2); if (n % 2) limb([[x + 8, y], [x + 20, y - 4]], '#c9a85a', 2); } for (let n = 0; n < 64; n++) { const x = -260 + n * 15 + RN[n] * 8, y = 232 + (n % 5) * 12, h = (12 + RN[n + 70] * 26) * cl(g * 1.8 - RN[n + 140] * 0.8); if (h < 1 || Math.abs(x - 158) < 22) continue; const w = Math.sin(now * 1.3 + n) * h * 0.08; limb([[x, y], [x + w, y - h]], '#7f9a4a', 2.4); limb([[x, y - h * 0.4], [x + 6, y - h * 0.7]], '#93ad58', 2); if (h > 22) oval(x + w, y - h - 4, 2.4, 6, '#d9bd58'); } players(B.p, s, now); });
    },
    /** 剖开来看：根往下扎，枝上结果 */
    root({ s, now, p }) {
      const v = cam(p, now), e = ramp(s, 0.3, 7.4); sky('dawn', v, now, { sun: [330, 60, 15], hills: ['#a9b596', '#8c9f78'], y: 130 }); lens(v, 1, () => { flat(154, '#7a5638'); box(-1600, 150, 3600, 9, '#7f9150'); for (let n = 0; n < 40; n++) oval(-500 + RN[n] * 1300, 176 + RN[n + 40] * 100, 5 + RN[n + 9] * 6, 3, n % 2 ? '#6b4a30' : '#8f6a48');
        const grow = (pts, d, w) => { const u = cl(e * 1.5 - d) ; if (u < 0.02) return; const q = [pts[0]]; for (let n = 1; n < pts.length; n++) { const a = cl(u * (pts.length - 1) - (n - 1)); if (a <= 0) break; q.push([lerp(pts[n - 1][0], pts[n][0], a), lerp(pts[n - 1][1], pts[n][1], a)]); } limb(q, '#d8bd92', w); };
        grow([[200, 156], [196, 190], [206, 224], [198, 262]], 0, 7); grow([[198, 172], [168, 196], [150, 230], [122, 252]], 0.15, 5); grow([[202, 178], [236, 200], [250, 236], [284, 254]], 0.25, 5); grow([[176, 190], [144, 194], [112, 212]], 0.35, 3.4); grow([[228, 196], [262, 200], [298, 214]], 0.4, 3.4); grow([[204, 214], [224, 240], [226, 268]], 0.5, 3.4);
        limb([[200, 158], [196, 120], [204, 86]], '#6b4a34', 11); for (const [a, b] of [[[199, 112], [160, 78]], [[200, 104], [246, 74]], [[204, 88], [190, 46]], [[204, 88], [228, 42]]]) limb([a, b], '#6b4a34', 5.4); const f = cl(e * 1.3); for (const [x, y, r] of [[156, 74, 24], [250, 70, 25], [190, 42, 24], [230, 38, 23], [206, 66, 28], [176, 56, 20]]) oval(x, y, r * 1.1 * f, r * 0.8 * f, '#6f9a4a'); for (let n = 0; n < 9; n++) { const a = cl(e * 3 - 1.8 - n * 0.09); oval(150 + RN[n + 4] * 108, 40 + RN[n + 24] * 48, 5.4 * a, 6 * a, '#8f3f5a'); } });
    },
    /** 城墙前面：箭没有射出去，掉在地上 */
    arrow({ s, now, p }) {
      const v = cam(p, now); G.gate(v, now, { time: 'dusk', open: 0 }); const t = tone('dusk'); lens(v, 1, () => { above(230, 236, 0.35, now); const y = 254; S.bow(110, y, 78, 0.12); for (const [x, r] of [[178, 0.1], [206, -0.25], [64, 0.5]]) put(x, y + 4, 1, () => { limb([[-22, 0], [20, 0]], '#8a5a34', 2.4); poly([[20, -4], [30, 0], [20, 4]], '#c9ccd4'); poly([[-24, -4], [-14, 0], [-24, 4]], '#a8384a'); }, r); put(306, y, 1, () => { oval(0, 0, 32, 9, t('#8a5a34')); oval(0, -2, 26, 6.6, t('#b98a4a')); limb([[-26, -2], [26, -2]], t('#8a5a34'), 2.4); }, -0.08); for (let n = 0; n < 3; n++) rock(350 + n * 24, 262, 0.4, t('#b5a88f'), t('#8f8474')); });
    },
    wall({ s, now, p, B }) {
      const v = cam(p, now), k = B.p.time; A.rampart(v, now, k === 3 ? { time: 'dawn', fires: 0 } : k === 2 ? { time: 'dusk', fires: 1 } : { time: 'day', fires: 0, smoke: 1 });
      lens(v, 1, () => { if (k === 3) [['elder', 44], ['woman', 88], ['kguard', 132], ['man', 176], ['child', 214], ['woman2', 250], ['man2', 296], ['servant', 342], ['elder', 388]].forEach(([w, x], n) => person(w, x, 242 + (n % 2) * 3, { k: w === 'child' ? 0.7 : 1, face: 1, nod: 0.06, breath: Math.sin(now + n) * 0.5, h1: n % 3 === 1 ? [13, -80] : null })); players(B.p, s, now); });
    },
    /** 城外的整片营地。out 0 火都亮着 → 1 一处接一处灭 → 2 天亮，什么动静也没有 */
    dark({ s, now, p, B }) {
      const v = cam(p, now), o = B.p.out, time = o === 2 ? 'dawn' : 'night', t = tone(time), f = o === 2 ? 0 : o === 1 ? 1 - ramp(s, 0.6, 7.4) : 1; sky(time, v, now, { sun: o === 2 ? [330, 116, 16] : [320, 16, 10], hills: o === 2 ? ['#a8909a', '#8c7f7c'] : ['#28305a', '#20274b'], y: 150 });
      lens(v, 0.6, () => { flat(160, t('#a99a6c')); A.camp(196, now, { time, fires: f, x0: -520, x1: 940 }); }); lens(v, 0.9, () => { flat(222, t('#a08f60')); A.camp(262, now + 3, { time, fires: f, x0: -400, x1: 820 }); });
    },
    /** 走近了看：帐篷，插在地上的矛，一处灭了的火 */
    still({ s, now, p }) {
      const v = cam(p, now), t = tone('night'); sky('night', v, now, { sun: [320, 16, 10], hills: ['#28305a', '#20274b'], y: 170 }); lens(v, 0.6, () => { flat(180, t('#a99a6c')); A.camp(212, now, { time: 'night', fires: 0 }); });
      lens(v, 1, () => { flat(224, t('#a08f60')); A.pavilion(76, 244, 2.4, t); A.pavilion(340, 246, 2.7, t, '#c9a878', '#a5875c'); for (const [x, r] of [[176, 0.05], [190, -0.04], [204, 0.08]]) put(x, 246, 1, () => { limb([[0, 0], [0, -112]], t('#8a5a34'), 3); poly([[0, -130], [-5, -112], [5, -112]], '#8d97b8'); }, r); put(236, 252, 1, () => { oval(0, 0, 24, 8, t('#8a5a34')); oval(0, -1.6, 19, 5.6, t('#b98a4a')); }); for (let n = 0; n < 7; n++) oval(128 + n * 7, 262, 6, 3.4, t('#8f8474')); const a = 1 - ramp(s, 1, 6); for (let n = 0; n < 5; n++) oval(136 + n * 7, 259, 2.8, 1.8, `rgba(230,120,60,${0.8 * a})`); for (let n = 0; n < 5; n++) { const u = fr(now * 0.07 + n / 5); oval(148 + Math.sin(u * 5 + n) * 6 + u * 10, 256 - u * 100, 3 + u * 9, 3 + u * 7, `rgba(170,176,206,${0.24 * (1 - u) * (0.3 + a)})`); } });
    },
    /** 拔营回去：来的时候一大队，现在稀稀落落 */
    leave({ s, now, p }) {
      const v = cam(p, now), t = tone('dawn'); sky('dawn', v, now, { sun: [330, 118, 16], hills: ['#a8909a', '#8c7f7c'], y: 172 }); lens(v, 0.6, () => { flat(190, t('#a99a6c')); A.camp(218, now, { time: 'dawn', fires: 0, tents: 0 }); }); const x = lerp(260, 130, ramp(s, 0, 9)); lens(v, 1, () => { flat(228, t('#b8a070')); box(-1600, 240, 3600, 28, t('#d6bd8c')); G.chariot(x, 258, 1.05, now, { face: -1, c: '#7a2438', rider: () => person('sennacherib', 0, 0, { k: 0.92, h1: [26, -56], nod: 0.4 }) }); A.guard(x + 84, 256, { face: -1, step: now * 4, shield: 0 }); A.guard(x + 168, 260, { face: -1, step: now * 4 + 2, spear: 0 }); limb([[380, 236], [398, 176]], t('#8a5a34'), 3); poly([[398, 176], [380, 184], [392, 196]], t('#a8384a')); dust(262, now, 0.1); });
    },
    shrine({ s, now, p, B }) { const v = cam(p, now); A.palace(v, now, { time: B.p.hall ? 'day' : 'dusk', shrine: B.p.hall ? 0 : 1 }); lens(v, 1, () => { if (B.p.end) { G.crown(222, 250, 1.35, 0.5); } players(B.p, s, now); }); },
    /** 城门开了，田里自己长出麦子 */
    wheat({ s, now, p, B }) { const v = cam(p, now); G.gate(v, now, { time: 'day', open: ramp(s, 0.3, 2.4) }); lens(v, 1, () => { wheat(-420, 30, 248, 38, now); wheat(330, 820, 248, 36, now); players(B.p, s, now); wheat(-420, 118, 276, 40, now); wheat(280, 820, 278, 40, now); }); },
    bed({ now, p }) { const v = cam(p, now); G.chamber(v, now, { time: 'dusk' }); lens(v, 1, () => { abed('king', now); G.crown(240, 252, 0.95, 0.25); person('servant', 178, 240, { face: 1, nod: 0.3, h1: [24, -56], h2: [18, -54] }); }); },
  });
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
