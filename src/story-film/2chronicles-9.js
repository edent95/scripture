// 《历代志下》第 9 章，「讲成故事」的写法：站在宝座后面斟酒的人看见的。示巴女王说「你的这些仆人也有福了」，又说这把椅子是上帝的；最后椅子空了。
// 斟酒的人、溜进大厅的孔雀、罗波安急着要酒的手是加的（经文只记女王看见了斟酒的人）。上帝只用上面来的光；王的死不画，只画空椅子和坟。
// 布景在 kings-stage.js、judah-stage.js；擦椅子、酒滴、狮子台阶写在本章。镜头：p 里的 cx、cy、z，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { COURT, storyboard } from './kings-stage.js';
import { judahStage, m1 } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more }), WHITE = { cloth: '#f1eadb', top: '#f1eadb', shade: '#cfc5b2', edge: '#e8cf9a' };
const LOOKS = {
  priest1: Q('man', { ...WHITE, skin: '#96603c', hair: '#2a1c1a', beard: '#2a1c1a', turban: '#fbf5e6', sash: '#b8433a' }),
  trader: Q('man', { skin: '#a56b45', cloth: '#b98a3f', top: '#b98a3f', shade: '#93692c', sash: '#7a2f4a', turban: '#e9dcc0' }),
  nking: Q('man', { hair: '#17131a', beard: '#17131a', cloth: '#3f7f7a', top: '#3f7f7a', shade: '#2e605c', sash: '#f0b451', crown: 1, edge: '#f4cf7d' }),
  nking2: Q('man', { skin: '#9a623f', hair: '#6a5a4c', beard: '#6a5a4c', cloth: '#8f4a3a', top: '#8f4a3a', shade: '#6d362a', sash: '#f0b451', crown: 1, edge: '#f4cf7d' }),
  cupman: Q('servant', { skin: '#a26a44', hair: '#2a1c1a', beard: 0, cloth: '#e9dcc0', top: '#e9dcc0', shade: '#c4b492', sash: '#2f7f86', turban: '#2f7f86', gown: 1 }),
  cupold: Q('servant', { skin: '#a26a44', hair: '#e6dfd2', beard: '#e6dfd2', cloth: '#e9dcc0', top: '#e9dcc0', shade: '#c4b492', sash: '#2f7f86', turban: '#2f7f86', gown: 1 }),
  judahman: Q('man', { cloth: '#46618a', top: '#46618a', shade: '#344a6b', sash: '#e0c07a' }),
  farmer: Q('man', { skin: '#94603d', hair: '#3a2a22', beard: '#3a2a22', cloth: '#a8683f', top: '#a8683f', shade: '#844d2c', sash: '#5a6f4a' }),
  maid: Q('woman', { cloth: '#b84f74', top: '#b84f74', shade: '#8f3a59', sash: '#f0d9a0', wrap: '#e6a9b8', band: '#8f3a59' }),
};
const SIT = { x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH }, KING = { solomon: { ...SIT, h1: [16, -62] } }, OLD = { solomonold: { ...SIT, h1: [16, -56], nod: 0.14 } };
const CUP = { x: 362, y: COURT.dais, f: -1, hold: 'cup', h1: [14, -52] }, QUEEN = { sheba: { x: 178, f: 1, h1: [16, -54] }, maid: { x: 136, f: 1 } };
const BASE = { court: { li: 0 }, gate: {}, table: {}, steps: {}, drop: { u: 0 }, wipe: { li: 0 }, gifts: {}, sea: {}, shields: {}, lions: {}, peacock: { u: 0 }, head: {}, stalls: {}, land: {}, tomb: {}, books: {} };
const { BEATS, START, paint } = storyboard(BASE, [
  ['所罗门王的宝座后面', 'court', 8, { cx: 316, cy: 132, z: 1.75, cast: { ...KING, cupman: CUP } }],
  ['这一天，来的客人是示巴', 'gate', 9, { cx: 200, cy: 152, z: 1.1, cast: { sheba: { x: 214, y: 244, f: 1, h1: [16, -54] }, maid: { x: 176, y: 244, f: 1 } } }],
  ['她是来出题的', 'court', 8, { cx: 250, cy: 142, z: 1.2, cast: { ...KING, cupman: CUP, ...QUEEN, sheba: { x: 178, from: 60, t: 3.4, f: 1, h1: [26, -66] } } }, true],
  ['她问，王答。她再问', 'court', 8, { cx: 262, cy: 142, z: 1.3, time: 'dusk', cast: { ...KING, cupman: CUP, ...QUEEN, sheba: { x: 178, f: 1, h1: [30, -76] } } }, true],
  ['没有一件事是所罗门', 'court', 7, { cx: 318, cy: 126, z: 2, time: 'dusk', cast: { solomon: { ...SIT, h1: [30, -74] } } }],
  ['问完了，她还不走', 'table', 9, { cx: 206, cy: 152, z: 1.25, cast: { sheba: { x: 250, from: 96, t: 8, f: 1 }, maid: { x: 208, from: 54, t: 8, f: 1 } } }],
  ['看着看着，她的眼睛', 'court', 8, { cx: 300, cy: 140, z: 1.55, cast: { ...KING, cupman: { ...CUP, nod: 0 }, sheba: { x: 226, f: 1, nod: -0.16, h1: [14, -76] } } }, true],
  ['他吓了一跳。客人看的', 'court', 7, { cx: 346, cy: 128, z: 2.5, cast: { cupman: { nod: 0.36, h1: [16, -48], h2: [2, -36] } } }],
  ['后来，王走上通往圣殿', 'steps', 9, { cx: 206, cy: 146, z: 1.3, cast: { sheba: { x: 124, y: 250, f: 1, nod: -0.16, h1: [9, -66], h2: [6, -62] }, maid: { x: 88, y: 252, f: 1, nod: -0.1 } } }],
  ['过了好一会儿，她才说得出话', 'court', 8, { cx: 196, cy: 152, z: 2, cast: { ...KING, ...QUEEN, cupman: CUP } }, true],
  ['人家告诉她的，', 'court', 7, { cx: 232, cy: 146, z: 1.5, cast: { sheba: { h1: [26, -90], h2: [-14, -80], nod: -0.08 } } }],
  ['你的这些仆人常常站在', 'court', 8, { cx: 272, cy: 140, z: 1.45, cast: { sheba: { h1: [36, -80], h2: [6, -40], nod: -0.14 } } }],
  ['斟酒的人手一抖', 'drop', 7, { cx: 200, cy: 150, z: 1.25, u: 1 }],
  ['接着她说到了那把椅子', 'court', 7, { cx: 316, cy: 124, z: 1.9, cast: { ...KING, cupman: CUP } }, true],
  ['愿耶和华你的上帝得称颂', 'court', 9, { cx: 284, cy: 130, z: 1.25, li: 0.9, cast: { ...KING, cupman: CUP, sheba: { x: 200, f: 1, nod: -0.16, h1: [26, -92], h2: [14, -94] }, maid: { x: 154, f: 1 } } }],
  ['他的宝座。斟酒的人', 'wipe', 8, { cx: 316, cy: 134, z: 1.7, cast: { cupman: { x: 286, y: 200, f: 1, hold: 'cloth2' } } }],
  ['她说，上帝立你作王', 'court', 8, { cx: 246, cy: 142, z: 1.25, li: 0.4, plea: 1, cast: { solomon: { ...SIT, h1: [32, -70] }, cupman: CUP } }, true],
  ['她送给王一百二十他连得', 'gifts', 8, { cx: 226, cy: 158, z: 1.4, cast: { ...KING, maid: { x: 118, f: 1, h1: [26, -56] }, sheba: { x: 76, f: 1 } } }],
  ['那时候，船也从远方', 'sea', 8, { cx: 200, cy: 150, z: 1.15, cast: { worker: { x: 116, y: 244, f: -1, h1: [6, -80] }, worker2: { x: 168, y: 246, f: -1, h1: [6, -80] } } }],
  ['女王要什么，王就给', 'gate', 9, { cx: 196, cy: 150, z: 1.2, away: 1, cast: { solomon: { x: 262, y: 244, f: -1, h1: [24, -84] } } }],
  ['那天晚上擦椅子', 'wipe', 8, { cx: 312, cy: 150, z: 2.3, li: 0.3, cast: { cupman: { x: 286, y: 200, f: 1, hold: 'cloth2', nod: 0.16 } } }],
  ['金子一年一年地来', 'shields', 8, { cx: 200, cy: 146, z: 1.2, cast: { worker: { x: 138, y: 244, f: 1, lean: 0.12 } } }],
  ['那把椅子，远方的人越传', 'court', 8, { cx: 304, cy: 130, z: 1.35, cast: {} }, true],
  ['来的人先看狮子', 'lions', 9, { cx: 200, cy: 150, z: 1.2 }],
  ['斟酒的人手里的壶', 'drop', 8, { cx: 200, cy: 146, z: 1.1, u: 0, pour: 1 }, true],
  ['船三年回来一次', 'peacock', 9, { cx: 262, cy: 152, z: 1.35, u: 1, cast: { ...KING, cupman: CUP } }],
  ['王笑了。斟酒的人站在后面', 'head', 8, { cx: 200, cy: 146, z: 1.2 }],
  ['地上所有的王都求见', 'court', 9, { cx: 210, cy: 148, z: 1.15, cast: { ...KING, cupman: CUP, nking: { x: 206, f: 1, h1: [22, -58] }, nking2: { x: 160, f: 1, hold: 'gold', h1: [16, -54] }, trader: { x: 112, f: 1, hold: 'box', h1: [18, -50] }, courtier2: { x: 66, f: 1 } } }, true],
  ['他们年年来，年年带', 'stalls', 9, { cx: 210, cy: 150, z: 1.15 }],
  ['从东北的大河，到埃及', 'land', 9, { cx: 200, cy: 146, z: 1 }],
  ['斟酒的人听得多了', 'court', 8, { cx: 326, cy: 130, z: 1.9, cast: { ...KING, cupman: { ...CUP, nod: 0.12 }, nking: { x: 214, f: 1, h1: [30, -70] } } }, true],
  ['所罗门作了四十年王', 'court', 8, { cx: 320, cy: 130, z: 1.7, time: 'dusk', cast: { ...OLD, cupold: { ...CUP, lean: 0.24 } } }, true],
  ['有一天，他把杯子递到', 'court', 8, { cx: 330, cy: 138, z: 2.4, time: 'dusk', cast: { solomonold: { ...SIT, h1: [14, -36], nod: 0.36, lean: 0.06 }, cupold: { x: 356, y: 192, f: -1, hold: 'cup', lean: 0.3, h1: [30, -46] } } }],
  ['所罗门与祖先同睡', 'tomb', 8, { cx: 214, cy: 154, z: 1.25 }],
  ['他老了以后也走偏过', 'books', 7, { cx: 200, cy: 150, z: 1.2 }],
  ['那天晚上，斟酒的人照样', 'wipe', 8, { cx: 306, cy: 142, z: 1.6, cast: { cupold: { x: 284, y: 200, f: 1, lean: 0.12, hold: 'cloth2' } } }],
  ['很多年前，有一个客人', 'wipe', 8, { cx: 318, cy: 128, z: 1.35, li: 0.9, cast: { cupold: { x: 256, y: 218, f: 1, nod: -0.1, hold: '', h1: [10, -42] } } }],
  ['过了些日子，所罗门的儿子', 'court', 8, { cx: 290, cy: 138, z: 1.4, cast: { rehoboam: { ...SIT, from: 180, fromY: 240, t: 2.6, lean: -0.1, h1: [34, -60] }, cupold: { ...CUP, lean: 0.2 } } }, true],
  ['那只手伸得很急', 'court', 9, { cx: 320, cy: 136, z: 2.1, cast: { rehoboam: { ...SIT, f: 1, lean: 0.06, h1: [28, -46] }, cupold: { x: 372, y: 192, f: -1, lean: 0.26, hold: 'cup', h1: [24, -44] } } }, true],
]);
export { BEATS };

const sets = (K) => {
  const P = judahStage(K, { ...LOOKS }), { S, G, br, mini, crowd } = P, { poly, limb, box, oval, glow, put, lens, person, cam, sky, flat } = S;
  const lyre = (x, y, k = 1, f = 1) => put(x, y, k, () => { poly([[-9, 8], [9, 8], [11, 18], [0, 22], [-11, 18]], '#a8703c'); limb([[-9, 10], [-13, -12], [-9, -20]], '#a8703c', 3); limb([[9, 10], [13, -12], [9, -20]], '#a8703c', 3); limb([[-14, -18], [14, -18]], '#d9a55a', 3); for (const u of [-6, -2, 2, 6]) limb([[u, -17], [u * 0.8, 11]], '#fbf5e6', 0.9); }, f * 0.12);
  const horse = (x, y, k, now, c, f = 1, go = 1) => put(x, y, k, () => { [-22, -16, 16, 22].forEach((u, i) => { const w = go ? Math.sin(now * 8 + i * 1.7) * 11 : 0; limb([[u, -36], [u + w * 0.4, -19], [u + w, -1]], c, 5.4); }); oval(0, -44, 31, 13, c); poly([[16, -50], [30, -80], [44, -74], [30, -40]], c); oval(43, -74, 12, 6, c, 0.4); limb([[17, -54], [28, -82]], '#2a1c1a', 6); limb([[-30, -48], [-42, -38], [-40, -20]], '#2a1c1a', 5); }, 0, f);
  const pile = (x, y, k, now) => put(x, y, k, () => { glow(0, -16, 60, 0.4); for (const [a, b, r] of [[-22, -6, 12], [0, -8, 14], [22, -6, 12], [-11, -18, 11], [11, -18, 11], [0, -28, 10]]) { oval(a, b, r, r * 0.6, '#e0a030'); oval(a - 2, b - 2, r * 0.7, r * 0.34, '#ffdf8a'); } for (let n = 0; n < 4; n++) { const u = m1(now * 0.4 + n / 4); oval(-18 + n * 13, -14 - n % 2 * 12, 1.6 * Math.sin(Math.PI * u), 1.6 * Math.sin(Math.PI * u), '#fffbe0'); } });
  const peacock = (x, y, k, now, u = 1) => put(x, y, k, () => { const a0 = 1.36 * u; if (u > 0.05) for (let n = -7; n < 8; n++) { const a = (n / 7) * a0, L = 88 - Math.abs(n) * 1.6, w = Math.sin(now * 5 + n) * 0.6; limb([[0, -26], [Math.sin(a) * L + w, -26 - Math.cos(a) * L]], n % 2 ? '#2f7f6a' : '#3f9a7a', 9); oval(Math.sin(a) * L + w, -26 - Math.cos(a) * L, 7, 7, '#c9a03c'); oval(Math.sin(a) * (L + 1) + w, -26 - Math.cos(a) * (L + 1), 3.6, 3.6, '#2b4fa6'); } else poly([[0, -28], [60, -14], [66, -4], [4, -18]], '#2f7f6a'); limb([[-4, -10], [-5, 0]], '#8a6a4a', 2.4); limb([[4, -10], [5, 0]], '#8a6a4a', 2.4); oval(0, -22, 15, 12, '#2b5fae'); limb([[-8, -28], [-12, -46], [-12, -56]], '#2b5fae', 8); oval(-13, -59, 5.6, 5, '#2b5fae'); poly([[-18, -60], [-26, -57], [-18, -56]], '#e0b060'); for (const e of [-1, 0, 1]) limb([[-12, -63], [-12 + e * 4, -72]], '#9fc3e6', 1.4); });
  /** 凿在山边的王的坟 */
  const hole = (x, y, k, t = (c) => c) => put(x, y, k, () => { poly([[-120, 0], [-104, -58], [-58, -92], [10, -100], [70, -86], [112, -50], [126, 0]], t('#b5a585')); poly([[40, 0], [50, -92], [70, -86], [112, -50], [126, 0]], t('#94866a')); box(-34, -66, 68, 66, t('#d8c59b'), 2); box(-42, -74, 84, 10, t('#e6d6b4'), 2); box(-24, -56, 48, 56, t('#3a2c38')); });
  const after = (id, x, y, f, k, c, X, Y) => { const h = c.hold;
    if (h === 'cup') { poly([[x - 6 + f * 5, y - 18], [x + 6 + f * 5, y - 18], [x + 4 + f * 5, y - 7], [x - 4 + f * 5, y - 7]], '#eebb4e'); limb([[x + f * 5, y - 7], [x + f * 5, y - 1]], '#c08a2c', 2.4); limb([[x - 5 + f * 5, y], [x + 5 + f * 5, y]], '#eebb4e', 2.6); }
    else if (h === 'cloth2') poly([[x - 8, y - 5], [x + 9, y - 6], [x + 11, y + 8], [x + 2, y + 5], [x - 7, y + 9]], '#fbf5e6');
    else P.after(id, x, y, f, k, c, X, Y); };
  const act = (B, s, now, o = {}) => G.players(B.p, s, now, { after, ...o });
  const throneonly = (v, now, time, li) => { G.court(v, now, { time }); if (li > 0.02) lens(v, 1, () => S.above(326, 192, li, now)); };
  const all = {
    court: (v, now, p, B, s) => { throneonly(v, now, B.p.time ?? 'day', p.li); lens(v, 1, () => { if (B.p.plea) for (const [w, x, f] of [['widow', 216, 1], ['farmer', 164, 1], ['courtier', 106, 1]]) person(w, x, 240, { face: f, nod: 0.12, h1: w === 'widow' ? [24, -62] : null, breath: br(now, x) }); act(B, s, now); }); },
    gate: (v, now, p, B, s) => { const a = B.p.away; G.gate(v, now, { time: a ? 'dusk' : 'day' }); lens(v, 1, () => { for (let n = 0; n < 5; n++) { const x = a ? 186 - s * 11 - n * 88 : 128 - n * 88 + Math.min(s, 6) * 4; S.camel(x, 252 + (n % 2) * 9, 1, now + n, { load: 1, go: a || s < 6 ? 1 : 0, face: a ? -1 : 1 }); if (a && !n) person('sheba', x, 186, { k: 0.8, face: 1, sit: 1, seat: 10, h1: [20, -50], breath: 0 }); } act(B, s, now); }); },
    /** 席上的菜、站着的仆人 */
    table: (v, now, p, B, s) => { G.court(v, now, { throne: 0 }); lens(v, 1, () => { for (const [w, x] of [['courtier', 126], ['elder', 172], ['courtier2', 218], ['man2', 264], ['judahman', 310]]) person(w, x, 240, { sit: 1, seat: 22, face: x < 220 ? 1 : -1, k: 0.94, h1: [18, -44], breath: br(now, x) }); act(B, s, now); G.table(92, 256, 250); for (const [w, x] of [['servant', 62], ['servant', 352]]) person(w, x, 246, { face: x < 200 ? 1 : -1, h1: [18, -58], breath: br(now, x) }); }); },
    steps: (v, now, p, B, s) => { G.temple(v, now, { doors: 1, light: 0.9 }); lens(v, 1, () => { const u = cl(s / 8); for (const [w, x, d] of [['priest1', 176, 0.12], ['solomon', 206, 0], ['kguard', 236, 0.16]]) { const q = cl(u - d + 0.05); person(w, lerp(x, 206 + (x - 206) * 0.6, q), lerp(246, 206, q), { k: lerp(0.86, 0.56, q), face: 1, step: u < 1 ? now * 4 : null, breath: 0 }); } act(B, s, now); }); },
    /** 近看：金杯。u 1 洒出一滴；pour 金壶在倒 */
    drop: (v, now, p, B, s) => { S.wash(['#6a3f7a', '#4a2f5a']); lens(v, 1, () => { const sh = B.p.pour ? 0 : Math.sin(now * 16) * 2.4 * (1 - ramp(s, 1.6, 2.6)); glow(200, 130, 200, 0.4); P.arm([470, 330], [228 + sh, 188], '#e9dcc0', '#2f7f86', '#a26a44', 44); put(200 + sh, 214, 1, () => { poly([[-52, -118], [52, -118], [36, -48], [-36, -48]], '#eebb4e'); poly([[20, -118], [52, -118], [36, -48], [12, -48]], '#c98f30'); limb([[0, -48], [0, -10]], '#c08a2c', 10); limb([[-28, -6], [28, -6]], '#eebb4e', 9); oval(0, -118, 52, 12, '#ffe39a'); oval(0, -117, 45, 9, '#7a2338'); }, sh * 0.006); for (let n = 0; n < 4; n++) limb([[242 + sh, 150 + n * 12], [218 + sh, 152 + n * 12]], '#a26a44', 10);
      if (B.p.pour) { put(96, 60, 1, () => { poly([[-26, -30], [22, -30], [34, 14], [0, 40], [-34, 14]], '#eebb4e'); limb([[20, -26], [48, -36]], '#ffe39a', 7); limb([[-28, -20], [-46, 0], [-30, 20]], '#c98f30', 6); }, 0.75); limb([[150, 74], [172, 82], [180, 100]], '#8a2a40', 6); for (let n = 0; n < 5; n++) { const x = 40 + n * 80; poly([[x - 12, 236], [x + 12, 236], [x + 8, 252], [x - 8, 252]], '#e0a840'); } } else { const u = m1(Math.max(0, s - 1.4) / 1.9), on = s > 1.4 && s < 3.3; if (on) oval(148, 100 + u * u * 150, 4, 6.4, '#a83450'); if (s >= 3.3) { const q = cl((s - 3.3) / 0.8); oval(148, 252, 16 * q, 4 * q, '#a83450'); } } }); },
    /** 夜里擦空椅子 */
    wipe: (v, now, p, B, s) => { throneonly(v, now, 'night', p.li); lens(v, 1, () => { glow(300, 150, 120, 0.4); S.oil(248, 206, 0.9, now, 1); for (const c of Object.values(B.p.cast)) if (c.hold === 'cloth2') { c.h1 = [34 + Math.sin(now * 2) * 5, -50 + Math.cos(now * 2) * 8]; } act(B, s, now); }); },
    gifts: (v, now, p, B, s) => { G.court(v, now, {}); lens(v, 1, () => { act(B, s, now); for (const [x, y, k] of [[168, 246, 1.1], [220, 252, 1.3], [272, 250, 1]]) pile(x, y, k, now + x); for (const [x, c] of [[144, '#c2713f'], [250, '#a9c7c4'], [196, '#e9dcc0']]) S.jar(x, 262, 0.9, c); for (let n = 0; n < 9; n++) { const u = m1(now * 0.08 + n / 9); oval(196 + Math.sin(u * 5 + n) * 20, 226 - u * 110, 4 + u * 9, 4 + u * 7, `rgba(236,206,170,${0.3 * Math.sin(Math.PI * u)})`); } }); },
    sea: (v, now, p, B, s) => { sky('day', v, now, { sun: [80, 44, 16], hills: null }); lens(v, 0.7, () => { box(-1600, 176, 3600, 700, '#2f7f9f'); for (let n = 0; n < 24; n++) limb([[-300 + n * 42 + Math.sin(now + n) * 5, 184 + (n % 5) * 9], [-280 + n * 42 + Math.sin(now + n) * 5, 184 + (n % 5) * 9]], 'rgba(220,240,244,.5)', 1.8); put(280, 208 + Math.sin(now) * 1.6, 1.1, () => { poly([[-86, -22], [90, -22], [70, 6], [-62, 6]], '#8a5a34'); limb([[-90, -26], [96, -28]], '#c98a4a', 5); limb([[0, -22], [0, -122]], '#6d4530', 5); poly([[4, -118], [66 + Math.sin(now) * 3, -96], [60, -40], [4, -34]], '#f1e6cc'); for (const y of [-98, -74, -52]) limb([[5, y], [62, y + 8]], '#c2574a', 4); }); }); lens(v, 1, () => { flat(228, '#d9c094'); act(B, s, now); limb([[70, 164], [214, 162]], '#8a3f34', 10); limb([[76, 154], [208, 152]], '#a3503f', 9); for (let n = 0; n < 5; n++) { limb([[240, 256 - n * 8], [330, 254 - n * 8]], n % 2 ? '#8a3f34' : '#a3503f', 9); oval(331, 254 - n * 8, 3.4, 4.6, '#d98a6a'); } lyre(292, 200, 1.1, 1); }); },
    /** 打成盾牌，一面一面挂起来 */
    shields: (v, now, p, B, s) => { const u = Math.abs(Math.sin(now * 2.2)); G.court(v, now, { throne: 0 }); lens(v, 1, () => { const N = 6 + Math.floor(cl(s / 7) * 12), sh = (x, y, k) => put(x, y, k, () => { poly([[-15, -18], [15, -18], [15, 2], [10, 14], [0, 22], [-10, 14], [-15, 2]], '#c98a2c'); poly([[-11, -14], [11, -14], [11, 2], [7, 11], [0, 17], [-7, 11], [-11, 2]], '#f0b451'); limb([[0, -14], [0, 16]], '#fbe3a0', 2.4); }); for (let n = 0; n < N; n++) sh(60 + (n % 6) * 58, 92 + Math.floor(n / 6) * 42, 0.95); box(172, 214, 54, 34, '#6d4a34', 3); put(198, 206, 1.1, () => { poly([[-20, 0], [20, 0], [14, 8], [-14, 8]], '#f0b451'); }); B.p.cast.worker.h1 = [38, lerp(-46, -82, u)]; act(B, s, now); put(176, 244 + lerp(-46, -82, u), 1, () => { limb([[-6, 4], [14, -4]], '#8a5a34', 3.6); box(10, -15, 13, 18, '#8f8f94', 2); }, u * -0.4); }); },
    /** 台阶上的狮子：先看见狮子，最后才看见人 */
    lions: (v, now, p, B, s) => { S.wash(['#6a3f7a', '#54305f']); lens(v, 1, () => { for (let n = -12; n < 24; n++) limb([[n * 34, -200], [n * 34, 420]], '#5e376c', 5); for (let r = 0; r < 6; r++) box(110 - r * -14, 258 - r * 22, 900, 24, r % 2 ? '#f3e9d0' : '#e0d2b0'); glow(320, 90, 130, 0.5); box(318, 40, 26, 92, '#f3e9d0', 4); oval(331, 34, 13, 13, '#f0b451'); person('solomon', 306, 138, { k: 0.44, face: -1, sit: 1, seat: 30, h1: [16, -56], breath: br(now) }); for (let r = 5; r >= 0; r--) { const k = lerp(1.35, 0.5, r / 5), x = 96 + r * 30, y = 268 - r * 24; glow(x, y - 20, 34 * k, 0.4); G.lion(x, y, k, { face: -1, sit: 1, c: '#eebb4e', d: '#c08a2c' }); } const q = m1(now * 0.12); oval(70 + q * 260, 236 - q * 170, 3, 3, `rgba(255,250,220,${Math.sin(Math.PI * q)})`); }); },
    peacock: (v, now, p, B, s) => { G.court(v, now, {}); lens(v, 1, () => { act(B, s, now); const u = ramp(s, 2.6, 4.2); peacock(lerp(120, 236, ramp(s, 0, 2.4)), 250, 1, now, u); }); },
    /** 从后面看：王冠底下有了白头发 */
    head: (v, now) => { S.wash(['#8a4f34', '#5a3024']); lens(v, 1, () => { for (let n = -8; n < 16; n++) box(n * 46, -200, 20, 700, n % 2 ? '#8a4f30' : '#7a4429'); const b = Math.sin(now * 5) * 1.6; box(96, 236 + b * 0.4, 208, 300, '#7a4fa0', 60); box(182, 196 + b, 36, 60, '#a8714a'); oval(200, 142 + b, 62, 70, '#3a241c'); poly([[140, 150 + b], [146, 226 + b], [172, 240 + b], [228, 240 + b], [254, 226 + b], [260, 150 + b]], '#3a241c'); for (let n = 0; n < 11; n++) { const x = 152 + n * 9.6; limb([[x, 118 + b + Math.abs(n - 5) * 3], [x + Math.sin(n) * 5, 176 + b], [x + Math.sin(n) * 3, 232 + b]], [1, 4, 5, 8].includes(n) ? '#efe9dd' : '#4a3024', [1, 4, 5, 8].includes(n) ? 2.6 : 2); } poly([[140, 110 + b], [134, 68 + b], [160, 88 + b], [200, 56 + b], [240, 88 + b], [266, 68 + b], [260, 110 + b]], '#f0b451'); limb([[140, 108 + b], [260, 108 + b]], '#fbe3a0', 7); }); },
    stalls: (v, now, p, B, s) => { sky('day', v, now, { sun: [330, 32, 15], hills: ['#a9b596', '#8c9f78'], y: 170 }); lens(v, 1, () => { flat(214, '#cdb27e'); for (let r = 0; r < 2; r++) { const y = 206 + r * 48; box(-1600, y - 62, 3600, 8, '#8f5634'); box(-1600, y - 74, 3600, 14, '#b9774a'); for (let n = -8; n < 16; n++) { const x = n * 62 + r * 24; box(x, y - 54, 7, 58, '#6d3f27'); horse(x + 36, y + 2, 0.56, now * 0.3 + n, ['#8a5a3c', '#e8dfd0', '#5a4038', '#a8734a', '#c9b48a'][((n + r * 2) % 5 + 5) % 5], 1, 0); } box(-1600, y - 14, 3600, 5, '#8f5634'); } P.cart(lerp(20, 130, cl(s / 9)), 274, 0.86, now, { load: 'chest' }); }); },
    /** 从大河到埃及边界的一片地：每一处都有人带着礼物走来 */
    land: (v, now, p, B, s) => { sky('dawn', v, now, { sun: [310, 96, 17], hills: null }); lens(v, 1, () => { flat(134, '#c9b07a'); poly([[250, 134], [262, 134], [330, 160], [300, 176], [400, 210], [700, 230], [700, 206], [410, 190], [330, 172], [352, 158]], '#5f97ad'); poly([[-400, 260], [-40, 238], [30, 262], [60, 300], [-400, 320]], '#5f97ad'); for (const [x, y, k] of [[60, 158, 0.4], [330, 206, 0.5], [120, 246, 0.55], [292, 250, 0.6]]) for (let n = 0; n < 4; n++) G.block(x + n * 20 * k * 2, y - (n % 2) * 4, k); A9(); for (const [a, b, c, d, f] of [[340, 222, 226, 200, -1], [300, 170, 216, 184, -1], [40, 172, 172, 188, 1], [120, 262, 188, 212, 1]]) for (let n = 0; n < 4; n++) { const u = m1(now * 0.05 + n / 4); mini(lerp(a, c, u), lerp(b, d, u), 0.34, n * 3 + a, { face: f, walk: now * 4, load: 1 }); } }); function A9() { box(168, 172, 72, 26, '#dcc7a0'); G.merlons(166, 242, 173, 0.6, '#dcc7a0'); box(206, 128, 24, 46, '#efe2c4'); box(202, 124, 32, 6, '#f0b451'); glow(214, 150, 70, 0.4); } },
    tomb: (v, now, p, B, s) => { G.hills(v, now, { time: 'dusk', village: 0 }); lens(v, 1, () => { const t = G.tone('dusk'); hole(270, 244, 1.1, t); crowd(20, 180, 244, 0.86, now, { rows: 2, t, bow: 0.3 }); person('kguard', 208, 250, { face: 1, nod: 0.24, breath: br(now) }); }); },
    /** 几位先知写的书，收在架子上 */
    books: (v, now) => { S.wash(['#5a3a34', '#3a2630']); lens(v, 1, () => { glow(120, 110, 200, 0.6, '255,196,110'); box(-600, 206, 1600, 10, '#8f5634'); box(-600, 216, 1600, 6, '#5d3a2c'); S.oil(96, 200, 1.6, now, 1); for (const [x, y, k, r] of [[190, 190, 2.1, 0], [276, 190, 2.1, 0.02], [234, 168, 2.1, -0.02]]) P.roll(x, y, k, r); for (let n = 0; n < 8; n++) { const u = m1(now * 0.05 + n / 8); oval(130 + RN[n] * 200, 200 - u * 120, 1.4, 1.4, `rgba(255,230,190,${0.6 * Math.sin(Math.PI * u)})`); } }); },
  };
  return paint(Object.fromEntries(Object.entries(all).map(([k, f]) => [k, ({ s, now, p, B }) => f(cam(p, now), now, p, B, s)])));
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
