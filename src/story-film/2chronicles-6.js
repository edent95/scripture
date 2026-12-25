// 《历代志下》第 6 章，「讲成故事」的写法：所罗门在铜台上当着众人跪下祷告；从最后一排一个被征来凿石头的外族人那里听，听到「还有外族人」一句。
// 凿石头的人、挪开半步的两个男人、放下头巾的女人是加的。上帝只用云和光；被掳只画走远的一队人。
// 布景在 kings-stage.js、judah-stage.js；铜台、采石场、一层层的天写在本章。镜头：p 里的 cx、cy、z，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { storyboard } from './kings-stage.js';
import { judahStage, m1, ASSYRIANS, assyria } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more }), WHITE = { cloth: '#f1eadb', top: '#f1eadb', shade: '#cfc5b2', edge: '#e8cf9a' };
const LOOKS = {
  priest1: Q('man', { ...WHITE, skin: '#96603c', hair: '#2a1c1a', beard: '#2a1c1a', turban: '#fbf5e6', sash: '#b8433a' }),
  priest3: Q('man', { ...WHITE, skin: '#8a563a', hair: '#1d1518', beard: '#1d1518', turban: '#fbf5e6', sash: '#b8433a' }),
  trader: Q('man', { skin: '#a56b45', cloth: '#b98a3f', top: '#b98a3f', shade: '#93692c', sash: '#7a2f4a', turban: '#e9dcc0' }),
  stonecutter: Q('man', { skin: '#a26a44', hair: '#1d1518', beard: '#1d1518', cloth: '#7f7466', top: '#7f7466', shade: '#61584c', sash: '#c25b3a', turban: '#b8673a' }),
  foreman: Q('man', { cloth: '#5f7f9a', top: '#5f7f9a', shade: '#486279', sash: '#e0c07a', wrap: '#e9dcc4', band: '#486279' }),
  veiled: Q('woman', { cloth: '#6a5f8f', top: '#6a5f8f', shade: '#50476e', sash: '#d3b9d6', wrap: '#c5b6d8', band: '#50476e' }),
  unveiled: Q('woman', { cloth: '#6a5f8f', top: '#6a5f8f', shade: '#50476e', sash: '#d3b9d6', wrap: undefined }),
  judahman: Q('man', { cloth: '#46618a', top: '#46618a', shade: '#344a6b', sash: '#e0c07a' }),
  farmer: Q('man', { skin: '#94603d', hair: '#3a2a22', beard: '#3a2a22', cloth: '#a8683f', top: '#a8683f', shade: '#844d2c', sash: '#5a6f4a' }),
};
const KN = { x: 200, y: 206, k: 0.86, f: 1, sit: 1, seat: 22, h1: [26, -80], h2: [-14, -82], nod: -0.24 }, CUT = { x: 236, y: 250, f: -1 };
const BASE = { yard: { c: 0 }, back: {}, quarry: {}, david: { li: 0 }, plat: { li: 0 }, sky: { up: 0 }, haul: {}, row: {}, field: { r: 0 }, siege: {}, folk: {}, far: {}, war: {}, captive: {}, river: {}, palms: { u: 0 } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['约柜刚刚抬进新造的殿', 'yard', 8, { cx: 206, cy: 138, z: 1.15, c: 1 }],
  ['院子里站满了以色列人', 'back', 8, { cx: 222, cy: 158, z: 1.7, cast: { stonecutter: { ...CUT, h1: [12, -44] } } }],
  ['造这座殿，所罗门王把', 'quarry', 8, { cx: 200, cy: 152, z: 1.2, cast: { stonecutter: { x: 156, y: 246, f: 1, lean: 0.16 } } }],
  ['前面，王对着那片云', 'yard', 8, { cx: 196, cy: 150, z: 1.6, c: 1, king: 1, cast: { solomon: { x: 150, y: 240, f: 1, nod: -0.12, h1: [28, -72] } } }, { c: 1 }],
  ['我却为你建造了一座殿', 'yard', 7, { cx: 178, cy: 146, z: 2.1, cast: { solomon: { h1: [30, -86], h2: [18, -84] } } }],
  ['幽暗，凿石头的人懂', 'quarry', 8, { cx: 218, cy: 156, z: 1.6, still: 1, cast: { stonecutter: { x: 156, y: 246, f: 1, h1: [16, -44] }, foreman: { x: 290, y: 246, f: -1, h1: [34, -60], hold: 'tablet' } } }, true],
  ['王转过身来，朝着百姓', 'yard', 8, { cx: 204, cy: 150, z: 1.4, c: 1, king: 1, heads: 1, cast: { solomon: { x: 200, y: 236, f: -1, h1: [30, -70], h2: [-18, -60] } } }, { c: 1 }],
  ['我父亲大卫心里曾想要', 'david', 8, { cx: 246, cy: 150, z: 1.55, cast: { davidking: { x: 250, y: 236, f: -1, sit: 1, seat: 34, nod: 0.2, h1: [24, -46] } } }],
  ['上帝对大卫说，', 'david', 8, { cx: 258, cy: 142, z: 1.35, li: 0.8, cast: { davidking: { nod: -0.14, h1: [16, -44] }, boy: { w: 'solomonprince', x: 176, y: 240, f: 1, k: 0.62 } } }],
  ['大卫没有看见这一天', 'yard', 8, { cx: 200, cy: 150, z: 2, c: 1, heads: 1, cast: { solomon: { x: 200, y: 236, f: -1, nod: 0.12, h1: [10, -62] } } }, { c: 1 }],
  ['院子中间摆着一个铜台', 'plat', 7, { cx: 200, cy: 170, z: 1.5 }],
  ['他走了上去', 'plat', 8, { cx: 200, cy: 146, z: 1.2, cast: { solomon: { x: 200, y: 206, k: 0.86, from: 118, fromY: 250, t: 2.6, f: 1 } } }],
  ['跪下，向天伸开手掌', 'plat', 8, { cx: 200, cy: 142, z: 1.5, cast: { solomon: KN } }],
  ['凿石头的人愣住了', 'back', 7, { cx: 230, cy: 154, z: 2.2, cast: { stonecutter: { ...CUT, nod: -0.06, h1: [14, -40] } } }, true],
  ['天上地下没有哪个神像你', 'plat', 7, { cx: 200, cy: 150, z: 2.2, li: 0.3, cast: { solomon: KN } }, true],
  ['难道上帝真的会和人', 'sky', 8, { cx: 200, cy: 160, z: 1.1, up: 0.35 }],
  ['看哪，天和天上的天', 'sky', 9, { cx: 200, cy: 140, z: 1, up: 1 }],
  ['凿石头的人望着那面墙', 'haul', 8, { cx: 200, cy: 158, z: 1.2 }],
  ['那造它做什么呢', 'back', 6, { cx: 236, cy: 150, z: 2.5, cast: { stonecutter: { ...CUT, nod: 0.14 } } }, true],
  ['王求的是，有人朝这个', 'plat', 8, { cx: 200, cy: 142, z: 1.3, li: 0.8, cast: { solomon: KN } }, true],
  ['接着，他把人会碰上', 'plat', 7, { cx: 200, cy: 156, z: 1.7, cast: { solomon: { ...KN, h1: [30, -62], h2: [-14, -66], nod: 0 } } }, true],
  ['有人亏待了邻居', 'row', 8, { cx: 200, cy: 158, z: 1.7 }],
  ['百姓得罪了上帝，天就关住', 'field', 8, { cx: 200, cy: 150, z: 1.2, r: 1 }],
  ['有蝗虫，有瘟疫', 'siege', 8, { cx: 200, cy: 140, z: 1.1 }],
  ['还有一样，王没有说', 'plat', 7, { cx: 200, cy: 148, z: 2, cast: { solomon: { ...KN, h1: [14, -60], h2: [8, -58], nod: 0.2 } } }, true],
  ['人群里有个女人', 'folk', 9, { cx: 200, cy: 152, z: 2 }],
  ['只有你知道世人的心', 'plat', 8, { cx: 200, cy: 146, z: 1.6, li: 0.8, cast: { solomon: KN } }, true],
  ['凿石头的人已经转过了身', 'back', 7, { cx: 250, cy: 158, z: 1.6, cast: { stonecutter: { x: 290, y: 250, from: 236, t: 7, f: 1, go: 1, pace: 4 } } }, true],
  ['还有外族人，', 'plat', 7, { cx: 200, cy: 146, z: 1.9, li: 0.4, cast: { solomon: { ...KN, h1: [34, -66] } } }, true],
  ['他站住了', 'back', 6, { cx: 286, cy: 150, z: 2.4, cast: { stonecutter: { x: 290, y: 250, f: -1, nod: -0.08 } } }, true],
  ['有一天会有这样的人', 'far', 9, { cx: 200, cy: 152, z: 1.2 }],
  ['王求上帝，「照着', 'plat', 8, { cx: 200, cy: 142, z: 1.25, li: 1, cast: { solomon: KN } }, true],
  ['这几年，天天有人来数', 'quarry', 8, { cx: 200, cy: 156, z: 1.5, still: 1, count: 1, cast: { stonecutter: { x: 156, y: 246, f: 1, nod: 0.2, h1: [14, -42] }, foreman: { x: 262, y: 246, f: 1, h1: [16, -56], hold: 'tablet' } } }, true],
  ['太阳移过来了', 'plat', 7, { cx: 204, cy: 142, z: 2.4, time: 'dawn', sweat: 1, cast: { solomon: KN } }, true],
  ['他说到了出门打仗的人', 'war', 8, { cx: 200, cy: 160, z: 1.3, cast: { kguard: { x: 170, y: 248, f: 1, sit: 1, seat: 22, h1: [24, -78], h2: [15, -80], nod: -0.2 } } }],
  ['最后他说到一件谁也', 'captive', 9, { cx: 200, cy: 152, z: 1.2 }],
  ['今天是这座殿最好的日子', 'yard', 8, { cx: 206, cy: 134, z: 1, c: 0.4, heads: 1 }, { c: 0.4 }],
  ['在那边，他们「如果醒悟', 'river', 9, { cx: 196, cy: 154, z: 1.4 }],
  ['赦免你的民得罪了你', 'plat', 7, { cx: 200, cy: 150, z: 1.8, li: 0.7, time: 'dawn', cast: { solomon: { ...KN, nod: 0.24, h1: [22, -66], h2: [14, -64] } } }, true],
  ['他的声音已经哑了', 'plat', 7, { cx: 204, cy: 142, z: 1.35, li: 0.8, time: 'dawn', cast: { solomon: KN } }],
  ['最后一句，他说的还是父亲', 'david', 8, { cx: 240, cy: 150, z: 1.7, li: 0.5, both: 1, cast: { davidking: { x: 250, y: 236, f: -1, sit: 1, seat: 34, h1: [40, -54] }, boy: { w: 'solomonprince', x: 192, y: 240, f: 1, k: 0.62 } } }, true],
  ['说完了，他没有站起来', 'plat', 8, { cx: 200, cy: 140, z: 1.08, li: 0.9, time: 'dusk', cast: { solomon: KN } }, true],
  ['凿石头的人不会以色列人', 'back', 8, { cx: 262, cy: 154, z: 1.9, time: 'dusk', cast: { stonecutter: { x: 270, y: 250, f: -1, nod: -0.14, h1: [28, -52], h2: [18, -48] } } }, true],
  ['手掌上全是茧', 'palms', 8, { cx: 200, cy: 150, z: 1.3, u: 1 }],
]);
export { BEATS };

const sets = (K) => {
  const P = judahStage(K, { ...ASSYRIANS, ...LOOKS }), { S, G, br, mini, crowd, file } = P, { poly, limb, box, oval, glow, put, lens, person, cam, blaze, sky, flat } = S;
  const cloud = (x, y, w, h, a, now, n1 = 26) => { if (a < 0.02) return; glow(x, y, Math.max(w, h) * 1.1, 0.5 * a, '255,244,214'); for (let n = 0; n < n1 + 12; n++) { const u = m1(n * 0.618 + 0.1) - 0.5, d = m1(n * 0.7549 + 0.3) - 0.5, r = (0.13 + RN[n + 310] * 0.13) * Math.min(w, h) * (0.7 + 0.5 * a), q = Math.sin(now * 0.35 + n * 1.7) * r * 0.16; oval(x + u * w * a + q, y + d * h * a - q * 0.6, r * 1.35, r, `rgba(${n % 3 ? '253,248,234' : '246,237,218'},${0.3 + 0.55 * a})`); } };
  /** 前景：一排排背对着我们的人头 */
  const throng = (y, rows, k, now, { gap = 0, mid = 200, bow = 0 } = {}) => { const C = ['#5a7aa0', '#a88a62', '#96627a', '#7a8f7a', '#c9b48a', '#b8704a']; for (let r = 0; r < rows; r++) for (let n = -16; n < 32; n++) { const q = k * (1 + r * 0.12), x = n * 25 + (r % 2) * 12 + RN[(n + 16 + r * 48) % 500] * 8; if (Math.abs(x - mid) < gap) continue; const yy = y + r * 11 + Math.sin(now * 0.8 + n + r) * 0.4, c = C[(n * 5 + r * 2 + 96) % 6], h = ['#3a2a24', '#d8c9a8', '#5a4032', '#a9c0c4', '#dcb0ba'][(n * 2 + r + 64) % 5]; if (bow) { oval(x, yy, 12 * q, 8 * q, c); oval(x + 11 * q, yy + 4 * q, 5.6 * q, 5 * q, h); } else { box(x - 6.5 * q, yy - 25 * q, 13 * q, 34 * q, c, 5 * q); oval(x, yy - 31 * q, 5.6 * q, 6.2 * q, h); } } };
  /** 铜台：两米半见方，一个孩子那么高。人站在 y - 46 */
  const platform = (x, y, k = 1, t = (c) => c) => put(x, y, k, () => { box(-56, -46, 112, 46, t('#b8743a'), 2); box(26, -44, 30, 44, t('#93592c')); box(-60, -50, 120, 7, t('#e0a058'), 2); box(-58, -8, 116, 8, t('#cf8f50'), 1); for (let n = 0; n < 6; n++) oval(-45 + n * 18, -26, 3, 3, t('#e0a860')); for (let n = 0; n < 3; n++) box(-78 + n * 8, -14 - n * 14, 30, 14 + n * 14, t(n % 2 ? '#c4854a' : '#b0713a'), 1); });
  /** 圣殿正面；c 云 0–1：先从门里涌出来，再漫过整座殿 */
  const house = (v, now, { time = 'day', doors = 0.7, c = 0, smoke = 0.6, light = 0.7, li = 0, ...o } = {}) => { G.temple(v, now, { time, doors, smoke, light, ...o }); if (c > 0.02) lens(v, 0.7, () => { cloud(210, 150, 62, 116, cl(c * 2), now, 16); if (c > 0.45) { const a = cl((c - 0.45) * 1.8); cloud(210, 118, 128 * a + 20, 150, a * 0.9, now + 9, 22); } }); if (li > 0.02) lens(v, 0.7, () => S.above(210, 180, li, now)); };
  /** 近看：一只摊开的手掌 */
  const fist = (x, y, k, f, sk, line) => put(x, y, k, () => { limb([[2, 76], [0, 14]], sk, 30); poly([[-22, 14], [-24, -22], [18, -26], [24, 10], [6, 26]], sk); for (const [a, b, c, d] of [[-18, -18, -24, -56], [-6, -22, -8, -66], [6, -22, 9, -64], [16, -18, 24, -50]]) limb([[a, b], [c, d]], sk, 10.6); limb([[18, 8], [42, -14]], sk, 11); for (const [a, b] of [[-17, -16], [-5, -19], [7, -19], [16, -13]]) oval(a, b, 5, 3.6, line); limb([[-18, -2], [4, 2], [18, -6]], line, 2); limb([[-12, 16], [2, 8], [10, -4]], line, 2); }, 0, f);
  const after = (id, x, y, f, k, c, X, Y) => { const h = c.hold;
    if (h === 'tablet') { box(x - 9 + f * 4, y - 14, 18, 14, '#e9d7ac', 1); for (const q of [-10, -6]) limb([[x - 5 + f * 4, y + q], [x + 5 + f * 4, y + q]], '#8a6a4a', 1.4); }
    else P.after(id, x, y, f, k, c, X, Y); };
  const act = (B, s, now, o = {}) => G.players(B.p, s, now, { after, ...o });
  const stoneblock = (x, y, w, h) => { box(x, y, w, h, '#e2d3b0', 2); box(x + w * 0.8, y, w * 0.2, h, '#c4ac84', 2); limb([[x + 5, y + 5], [x + w * 0.76, y + 5]], '#f3e8cf', 2); };
  const all = {
    yard: (v, now, p, B, s) => { house(v, now, { doors: 0.8, c: p.c, li: 0.4 }); lens(v, 1, () => { if (!B.p.king && !B.p.heads) for (const [n, x] of [[0, 104], [1, 134], [2, 296], [3, 326]]) person(n % 2 ? 'priest3' : 'priest1', x, 244, { k: 0.86, face: x < 200 ? 1 : -1, nod: -0.08, breath: br(now, n) }); act(B, s, now); throng(B.p.heads ? 266 : 274, 3, 0.95, now, { gap: B.p.heads ? 0 : 60 }); }); },
    /** 最后一排：前面是背影，远处才是殿和铜台 */
    back: (v, now, p, B, s) => { const t = G.tone(B.p.time ?? 'day'); G.temple(v, now, { time: B.p.time ?? 'day', doors: 0.7 }); lens(v, 0.8, () => { platform(112, 214, 0.5, t); person('solomon', 112, 191, { k: 0.42, sit: 1, seat: 22, h1: [26, -80], h2: [-14, -82] }); }); lens(v, 1, () => { crowd(-300, 190, 250, 0.72, now, { rows: 2, face: 1, t }); crowd(310, 680, 246, 0.8, now, { rows: 2, face: -1, t }); act(B, s, now); }); },
    /** 山上的采石场 */
    quarry: (v, now, p, B, s) => { const u = Math.abs(Math.sin(now * 2)); sky('day', v, now, { sun: [330, 36, 15], hills: ['#c9b48a', '#b59d6c'], y: 170 }); lens(v, 0.8, () => { poly([[-1600, 600], [-1600, 90], [40, 84], [60, 130], [150, 134], [160, 176], [420, 178], [430, 120], [1900, 116], [1900, 600]], '#dcc7a0'); for (let r = 0; r < 4; r++) limb([[-1600, 112 + r * 30], [40 + r * 34, 112 + r * 30]], '#c4ac84', 3); for (let n = 0; n < 7; n++) limb([[-300 + n * 56, 90], [-300 + n * 56, 230]], '#cbb48a', 2); }); lens(v, 1, () => { flat(228, '#d2bd92'); for (let n = 0; n < 26; n++) S.rock(-200 + RN[n] * 900, 232 + RN[n + 30] * 44, 0.16 + RN[n + 60] * 0.2); if (B.p.count) for (let n = 0; n < 5; n++) stoneblock(286 + (n % 3) * 40, 216 - Math.floor(n / 3) * 24 + 8, 38, 23); stoneblock(184, 204, 74, 44); if (!B.p.still) { B.p.cast.stonecutter.h1 = [36, lerp(-52, -80, u)]; B.p.cast.stonecutter.h2 = [32, -44]; } act(B, s, now); if (!B.p.still) { put(156 + 36, 246 + lerp(-52, -80, u), 1, () => { limb([[-6, 4], [12, -4]], '#8a5a34', 3.4); box(8, -14, 12, 18, '#8f8f94', 2); }, u * -0.4); limb([[190, 204], [196, 190]], '#6d727a', 4); if (u < 0.25) for (let n = 0; n < 5; n++) oval(190 + n * 5, 198 - (n % 3) * 5, 2.4, 2, '#f3e8cf'); for (const [w, x, f] of [['worker', 300, -1], ['worker2', 344, 1]]) person(w, x, 244, { face: f, lean: 0.2, step: x > 320 ? now * 4 : null, h1: [22, -56], breath: br(now, x) }); } }); },
    david: (v, now, p, B, s) => { G.chamber(v, now, { time: 'night', lamp: 1 }); lens(v, 1, () => { box(120, 212, 60, 6, '#8f5634', 2); for (const x of [124, 170]) box(x, 218, 6, 22, '#6d3f27', 1); box(138, 186, 26, 26, '#f1ead8', 1); box(135, 182, 32, 5, '#f0b451', 1); box(146, 196, 10, 16, '#8f5634'); if (p.li > 0.02) S.above(236, 230, p.li, now); act(B, s, now); }); },
    /** 院子中间的铜台，人围着 */
    plat: (v, now, p, B, s) => { const k = B.p.time ?? 'day', t = G.tone(k); house(v, now, { time: k, doors: 0.9, c: 0.4, li: p.li * 0.7 }); lens(v, 1, () => { crowd(-300, 104, 238, 0.78, now, { rows: 2, t }); crowd(300, 700, 238, 0.78, now, { rows: 2, face: -1, t }); platform(200, 252, 1, t); if (p.li > 0.02) S.above(200, 206, p.li, now); act(B, s, now); if (B.p.sweat) for (let n = 0; n < 3; n++) { const u = m1(now * 0.24 + n / 3); oval(204 - n, 133 + u * 11, 1.1, 1.7, `rgba(226,240,250,${Math.sin(Math.PI * u)})`); } throng(286, 2, 0.95, now); }); },
    /** 从殿一直升到天外；up 升了多高 */
    sky: (v, now, p) => { const u = p.up, c = (a, b) => G.blend(a, b, u); S.wash([c('#8fc4dc', '#0a0c26'), c('#c5e0dc', '#1c2654'), c('#f3e6bc', '#3a4f8a')]); lens(v, 0.3, () => { for (let n = 0; n < 150 * u; n++) oval(-160 + RN[n] * 720, -90 + RN[n + 160] * 380, 0.6 + RN[n + 300] * 1.2, 0.6 + RN[n + 300] * 1.2, `rgba(255,248,230,${0.3 + 0.5 * Math.abs(Math.sin(now * 0.7 + n))})`); }); lens(v, 1, () => { for (let r = 0; r < 5; r++) { const y = 60 + r * 44 + u * (90 - r * 14); for (let n = -4; n < 9; n++) { const x = n * 92 + r * 37 + Math.sin(now * 0.1 + r) * 14; oval(x, y, 60 - r * 3, 5.6, `rgba(255,250,236,${0.42 - r * 0.05})`); oval(x + 20, y - 5, 30, 6, `rgba(255,250,236,${0.36 - r * 0.04})`); } } const k = lerp(0.62, 0.16, u), y = lerp(232, 250, u); oval(200, y + 320, 900, 324, '#8c9f78'); put(200, y - 2, k, () => { box(-62, -10, 124, 12, '#cdb48a'); box(-24, -92, 48, 84, '#efe2c4'); box(-28, -97, 56, 7, '#f0b451'); box(-9, -60, 18, 52, '#ffd890'); for (const x of [-15, 15]) limb([[x, -58], [x, -8]], '#b8743a', 5); }); }); },
    /** 几十个人拉一块石头 */
    haul: (v, now, p, B, s) => { P.road(v, now, { time: 'day', dry: 0.4 }); lens(v, 1, () => { const x = lerp(96, 134, cl(s / 8)), y = 252; for (let n = 0; n < 7; n++) oval(x - 50 + n * 17, y + 2, 7, 7, '#8f5634'); stoneblock(x - 60, y - 66, 118, 62); for (const d of [-60, -40]) limb([[x + 58, y + d], [x + 300, y - 40]], '#caa86a', 2.6); for (let r = 0; r < 2; r++) for (let n = 0; n < 9; n++) mini(x + 86 + n * 25 + r * 11, y - 6 + r * 13, 0.86, n * 3 + r, { face: 1, walk: now * 3, bow: 0.7 }); }); },
    /** 前排两个男人，各自挪开半步 */
    row: (v, now, p, B, s) => { G.temple(v, now, { doors: 0.7 }); lens(v, 1, () => { const u = ramp(s, 2.6, 3.6) * 22, w = s > 2.4 && s < 3.8 ? now * 5 : null; person('judahman', 184 - u, 250, { face: u > 4 ? -1 : 1, nod: 0.14, h1: [10, -42], step: w, breath: br(now) }); person('farmer', 216 + u, 250, { face: u > 4 ? 1 : -1, nod: 0.1, h1: [10, -42], step: w, breath: br(now, 2) }); for (const [q, x, f] of [['elder', 112, 1], ['woman2', 78, 1], ['man2', 290, -1], ['woman', 324, -1]]) person(q, x, 252, { face: f, nod: -0.05, breath: br(now, x) }); }); },
    field: (v, now, p, B, s) => { const r = ramp(s, 3.6, 5.6); G.hills(v, now, { time: 'day', dry: 1 - r * 0.7, storm: r }); lens(v, 1, () => { person('farmer', 150, 248, { face: 1, nod: -0.26, h1: [22, -80 * r - 40 * (1 - r)], h2: r > 0.5 ? [12, -78] : null, breath: br(now) }); person('child', 196, 250, { k: 0.62, face: 1, nod: -0.24, h1: [18, -60], breath: br(now, 2) }); if (r > 0.02) S.rain(now, 0.5 * r); }); },
    siege: (v, now, p, B, s) => { P.city(v, now, { time: 'dusk' }); lens(v, 1, () => { for (let n = 0; n < 60; n++) { const x = m1(n * 0.0618 + s * 0.05) * 620 - 110, y = 40 + RN[n] * 130 + Math.sin(now * 5 + n) * 4; oval(x, y, 3, 1.6, '#3a2436', -0.3); limb([[x, y], [x - 3, y - 4 - Math.sin(now * 20 + n) * 2]], 'rgba(70,46,60,.8)', 1.2); } P.babs(-300, 700, 250, 1.2, 19, 2, G.tone('dusk')); }); },
    /** 一直拉着头巾的女人：听到那一句，放了下来 */
    folk: (v, now, p, B, s) => { const u = ramp(s, 3.6, 4.8); G.temple(v, now, { doors: 0.7 }); lens(v, 1, () => { crowd(-200, 640, 240, 0.86, now, { rows: 1, step: 30 }); person(u < 0.5 ? 'veiled' : 'unveiled', 200, 254, { k: 1.1, face: 1, nod: lerp(0.26, -0.06, u), h1: [lerp(9, 14, u), lerp(-84, -44, u)], breath: br(now) }); if (u >= 0.5) { poly([[186, 172], [192, 164], [212, 163], [218, 172], [212, 180], [204, 176], [196, 182], [188, 196], [182, 194]], '#c5b6d8'); } else poly([[196, 170], [213, 164], [215, 184], [200, 192]], '#c5b6d8'); }); },
    far: (v, now, p, B, s) => { const A = assyria(S, G); sky('dawn', v, now, { sun: [80, 116, 18], hills: ['#c99a86', '#b08474'], y: 180 }); lens(v, 0.6, () => { flat(196, '#d9b07e'); A.hillcity(300, 206, 0.56, now, { time: 'day', temple: 1 }); }); lens(v, 1, () => { flat(232, '#d3a873'); const x = lerp(70, 150, cl(s / 9)); S.camel(x - 52, 252, 0.94, now, { go: 1, load: 1 }); person('trader', x + 20, 252, { face: 1, step: now * 4.6, h1: [22, -54] }); }); },
    war: (v, now, p, B, s) => { sky('night', v, now, { sun: [330, 26, 11], hills: ['#28305a', '#20274b'], y: 200 }); lens(v, 0.6, () => { flat(212, '#262c50'); P.camp(now, 216, { night: 1, gap: 66 }); }); lens(v, 1, () => { flat(236, '#2a2f55'); S.tent(300, 246, 0.8, 0.5); blaze(238, 250, 18, 22, now, 1); glow(238, 244, 90, 0.5); P.spear(128, 250); act(B, s, now); }); },
    captive: (v, now, p, B, s) => { P.road(v, now, { time: 'dusk', dry: 0.8 }); lens(v, 1, () => { const t = G.tone('dusk'); file(140 + s * 9, 244, 0.86, now, 12, { gap: 26, load: 0.6, t }); for (let n = 0; n < 3; n++) { const x = 180 + s * 9 - n * 130; S.soldier(x, 258, 2, t('#7a3a3f'), t('#3a2a22')); } }); },
    /** 很远的地方，水边，几个人朝家的方向跪下 */
    river: (v, now, p, B, s) => { sky('dusk', v, now, { sun: [84, 124, 19], hills: ['#7f4d68', '#64405f'], y: 184 }); lens(v, 1, () => { flat(200, '#a86a5a'); box(-1600, 206, 3600, 22, '#7a5a86'); for (let n = 0; n < 12; n++) limb([[-60 + n * 46 + Math.sin(now + n) * 4, 212 + (n % 3) * 5], [-34 + n * 46 + Math.sin(now + n) * 4, 212 + (n % 3) * 5]], 'rgba(255,206,160,.5)', 1.8); box(-1600, 228, 3600, 700, '#8a5450'); S.palm(330, 232, 1); S.palm(-10, 230, 0.8); for (const [w, x, y, d] of [['elder', 150, 250, 0], ['woman2', 206, 248, 0.8], ['man', 262, 252, 1.4]]) { const u = ramp(s, d, d + 1.4); person(w, x, y, { face: -1, sit: u, seat: lerp(14, 22, u), nod: 0.2, h1: [lerp(8, 24, u), lerp(-40, -66, u)], h2: [lerp(4, 15, u), lerp(-40, -64, u)], breath: br(now, x) }); } }); },
    /** 近看：两只翻过来的手掌，指根全是硬茧 */
    palms: (v, now, p) => { S.wash(['#8a4a50', '#d98a5a']); lens(v, 1, () => { glow(200, 60, 230, 0.6); const y = lerp(232, 160, ramp(p.u, 0, 1)); limb([[100, 420], [112, y + 92]], '#7f7466', 54); limb([[300, 420], [288, y + 92]], '#7f7466', 54); fist(134, y, 1.3, -1, '#a26a44', '#d9b080'); fist(266, y, 1.3, 1, '#a26a44', '#d9b080'); }); },
  };
  return paint(Object.fromEntries(Object.entries(all).map(([k, f]) => [k, ({ s, now, p, B }) => f(cam(p, now), now, p, B, s)])));
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
