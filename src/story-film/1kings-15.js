// 《列王纪上》第 15 章，「讲成故事」的写法：亚撒拆掉祖母立的像，把银子搬进圣殿；老了以后，又把同一批银子搬出来，买别人的兵。后半是北边：巴沙怎么坐上王位。
// 死都不画：空了的王座、灭了的灯、倒下的旗。布景在 kings-stage.js、judah-stage.js；拉玛的墙、溪边的火、大马士革的大殿、得撒的大殿写在本章。p 里的 cx、cy、z 是镜头。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { COURT, storyboard } from './kings-stage.js';
import { assyria, judahStage, m1, treasury } from './judah-stage.js';

const Q = (b, m) => ({ ...FOLK[b], ...m }), BLUE = { cloth: '#2f8a94', top: '#2f8a94', shade: '#226a72' }, RUST = { skin: '#94603d', cloth: '#8f4a2f', top: '#8f4a2f', shade: '#6f3722', sash: '#e0b060', edge: '#f4cf7d' };
const LOOKS = {
  abijam: Q('rehoboam', { hair: '#241a1a', beard: '#241a1a', cloth: '#b0793a', top: '#b0793a', shade: '#8a5c28' }),
  asayoung: Q('hezekiah', { hair: '#3a2a22', beard: '#3a2a22', ...BLUE }), asamid: Q('hezekiah', { hair: '#857b72', beard: '#857b72', ...BLUE }), asaold: Q('hezekiah', { hair: '#d6cec2', beard: '#d6cec2', ...BLUE }),
  maacah: Q('woman', { skin: '#a8714a', hair: '#cfc6ba', cloth: '#6f3f6f', top: '#6f3f6f', shade: '#532d53', sash: '#f0b451', edge: '#f4cf7d', wrap: '#c9a9cf', band: '#f0b451', crown: 1 }),
  baasha: Q('man', { ...RUST, hair: '#6a5a4c', beard: '#6a5a4c', crown: 1 }), baashayoung: Q('man', { ...RUST, hair: '#4a3a30', beard: '#4a3a30' }), baashaking: Q('man', { ...RUST, hair: '#4a3a30', beard: '#4a3a30', crown: 1 }),
  nadab: Q('jeroboam', { hair: '#3a2418', beard: undefined, cloth: '#6f8f5a', top: '#6f8f5a', shade: '#547043' }),
  ahijah: Q('elder', { cloth: '#a08a68', top: '#a08a68', shade: '#7f6c4e', sash: '#5a4030', wrap: '#d8cbae', band: '#7f6c4e' }),
  envoy: Q('man', { hair: '#4a3a30', beard: '#4a3a30', cloth: '#7f86a0', top: '#7f86a0', shade: '#60667e', sash: '#e0c07a' }), porter: Q('servant', { cloth: '#c98a5a', top: '#c98a5a', shade: '#a56c42' }), porter2: Q('servant', { skin: '#a26a44', cloth: '#7f9a9a', top: '#7f9a9a', shade: '#617a7a' }),
};
const SEAT = { x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH }, GRAN = { x: 404, y: COURT.dais, f: -1, sit: 1, seat: 32 }, LOAD = { carry: 1, h1: [22, -52], h2: [18, -48] };
const T0 = { x: 292, y: 222, f: -1, sit: 1, seat: 30 };
const BASE = { court: {}, jeru: { beam: 0 }, grove: { u: 0 }, image: { fall: 0 }, brook: { fire: 0 }, temple: {}, store: { full: 1 }, shelf: { on: 0 }, ramah: { h: 0 }, aram: {}, gate: { u: 0 }, raid: { u: 0 }, geba: { h: 0 }, bed: {}, camp: { flag: 1 }, tirzah: {}, calf: {}, hut: {}, lights: { lit: 1 } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['亚比央在耶路撒冷的王位上', 'court', 7, { cx: 262, cy: 146, z: 1.3, cast: { abijam: { ...SEAT, h1: [20, -46] }, g1: { w: 'kguard', x: 150, f: 1, hold: 'spear', h1: [15, -58] } } }],
  ['父亲犯过的罪，他照样犯', 'camp', 7, { cx: 206, cy: 150, z: 1.05, war: 1 }],
  ['大卫不是这样的人', 'court', 8, { cx: 314, cy: 138, z: 1.9, night: 1, cast: { davidold: { ...SEAT, nod: 0.3, h1: [14, -58] } } }, true],
  ['给亚比央留了一盏灯', 'jeru', 8, { cx: 232, cy: 116, z: 1.25, beam: 0.9 }, { beam: 0 }],
  ['那盏灯，是一个儿子', 'court', 7, { cx: 290, cy: 142, z: 1.5, cast: { asayoung: { ...SEAT } } }, true],
  ['大殿里有两把椅子', 'court', 7, { cx: 352, cy: 142, z: 1.5, two: 1, cast: { asayoung: { ...SEAT }, maacah: { ...GRAN } } }, true],
  ['那是太后玛迦', 'court', 7, { cx: 392, cy: 134, z: 2.5, cast: { maacah: { h1: [20, -46] } } }],
  ['祖先立起来的偶像', 'grove', 9, { u: 1, cx: 206, cy: 146, z: 1.05, cast: { asayoung: { x: 86, y: 246, f: 1, h1: [32, -72] } } }, { u: 0 }],
  ['到最后，剩下一尊最难的', 'image', 7, { cx: 230, cy: 126, z: 1.35, cast: { maacah: { x: 160, y: 242, f: 1, h1: [28, -72] } } }],
  ['别人的像，说搬就搬', 'court', 7, { cx: 362, cy: 134, z: 2.1, two: 1, cast: { asayoung: { ...SEAT, f: 1, h1: [20, -44] }, maacah: { ...GRAN } } }, true],
  ['亚撒走到她面前', 'court', 8, { cx: 346, cy: 140, z: 1.7, two: 1, cast: { asayoung: { x: 318, y: 192, f: 1, nod: 0.12 }, maacah: { ...GRAN, nod: -0.12 } } }, true],
  ['他说了。从这一天起', 'court', 7, { cx: 384, cy: 122, z: 2.7, cast: { maacah: { nod: 0.36, h1: [16, -36] } } }],
  ['斧子砍下去，木像倒了', 'image', 8, { fall: 1, cx: 214, cy: 150, z: 1.25, cast: { porter: { x: 158, y: 242, f: 1, ax: 1, lean: 0.24, h1: [34, -46], h2: [28, -42] }, asayoung: { x: 92, y: 242, f: 1 } } }, { fall: 0 }],
  ['火是他看着点的', 'brook', 9, { fire: 1, cx: 206, cy: 160, z: 1.25, cast: { asayoung: { x: 120, y: 246, f: 1 } } }, { fire: 0.1 }],
  ['山上那些拜神的高处', 'grove', 7, { u: 0, far: 1, cx: 240, cy: 160, z: 1.35 }, true],
  ['祖父罗波安的时候', 'store', 7, { full: 0, cx: 260, cy: 142, z: 1.25 }, true],
  ['亚撒带着人，把银子', 'temple', 9, { cx: 196, cy: 152, z: 1.25, cast: { porter: { x: 190, y: 246, from: 20, t: 8, f: 1, hold: 'box', ...LOAD }, porter2: { x: 126, y: 246, from: -40, t: 8, f: 1, hold: 'gold', ...LOAD }, asayoung: { x: 250, y: 246, from: 84, t: 8, f: 1, hold: 'bowl', ...LOAD } } }],
  ['架子又满了。最后一只银碗', 'shelf', 8, { on: 1, cx: 224, cy: 130, z: 1.8, cast: { asayoung: { x: 176, y: 240, f: 1, h1: [32, -101] } } }, { on: 0 }],
  ['很多年过去，亚撒的胡子', 'court', 7, { cx: 312, cy: 132, z: 1.9, cast: { asamid: { ...SEAT, h1: [16, -56] } } }, true],
  ['有一天，报信的人跑进来', 'ramah', 8, { h: 0.45, cx: 214, cy: 146, z: 1.1, work: 1, cast: { baasha: { x: 104, y: 250, f: 1, h1: [32, -80] } } }, { h: 0.1 }],
  ['巴沙要把路堵死', 'ramah', 7, { h: 0.6, cx: 128, cy: 144, z: 1.9 }],
  ['驮货的驴走到拉玛', 'ramah', 9, { h: 1, turn: 1, work: 1, cx: 190, cy: 154, z: 1.2, cast: {} }, { h: 0.6 }],
  ['亚撒拿着灯，走进圣殿的库房', 'store', 8, { full: 1, cx: 200, cy: 144, z: 1.4, cast: { asamid: { x: 180, from: 20, t: 5, f: 1, hold: 'lamp', carry: 1, h1: [24, -62] } } }, true],
  ['他叫人搬。殿里的', 'store', 9, { full: 0.03, cx: 210, cy: 150, z: 1.15, cast: { asamid: { x: 330, f: -1, hold: null, h1: [30, -72] }, porter: { x: -40, from: 230, t: 7, f: -1, hold: 'box', ...LOAD }, porter2: { x: 20, from: 290, t: 7, f: -1, hold: 'gold', ...LOAD } } }, { full: 1 }],
  ['那只银碗也在里面', 'shelf', 7, { on: 0, cx: 236, cy: 122, z: 2.4, cast: { porter2: { x: 178, y: 240, f: 1, hold: 'bowl', h1: [30, -80] } } }, { on: 0 }],
  ['这些要送到大马士革去', 'aram', 7, { cx: 250, cy: 146, z: 1.3, cast: { benhadad: { x: 318, y: 222, f: -1, sit: 1, seat: 30 }, envoy: { x: 164, y: 244, from: 40, t: 3.4, f: 1 } } }],
  ['我们之间有盟约', 'aram', 7, { cx: 196, cy: 146, z: 1.8, cast: { envoy: { lean: 0.2, h1: [30, -62], h2: [24, -54] } } }],
  ['可是便哈达和巴沙', 'aram', 7, { cx: 304, cy: 142, z: 2.1, cast: { benhadad: { h1: [14, -58], nod: 0.14 } } }],
  ['看，我送给你银子和金子', 'aram', 8, { cx: 206, cy: 168, z: 1.45, chest: 1, cast: { envoy: { x: 116, y: 244, f: 1, h1: [34, -54], lean: 0.1 }, benhadad: { x: 318, y: 222, f: -1, sit: 1, seat: 30, lean: 0.2, h1: [30, -50] } } }, true],
  ['天没亮，车队就绕着小路', 'gate', 10, { u: 1, cx: 214, cy: 150, z: 1.1, cast: { asamid: { x: 160, y: 244, f: 1 } } }, { u: 0 }],
  ['便哈达收下了', 'raid', 9, { u: 1, cx: 206, cy: 144, z: 1.02 }, { u: 0 }],
  ['城里的灯一处一处灭了', 'raid', 7, { u: 1, folk: 1, cx: 150, cy: 160, z: 1.6 }],
  ['巴沙听见了，丢下砌到一半', 'ramah', 8, { h: 0.7, cx: 200, cy: 150, z: 1.2, cast: { baasha: { x: 330, y: 250, from: 130, t: 6, f: 1, lean: 0.1 } } }, { h: 0.7 }],
  ['他们上了拉玛，把巴沙的石头', 'ramah', 9, { h: 0.12, carts: 1, cx: 196, cy: 152, z: 1.15, cast: {} }, { h: 0.7 }],
  ['同一批石头，在迦巴', 'geba', 9, { h: 1, cx: 214, cy: 146, z: 1.15, cast: { asamid: { x: 96, y: 248, f: 1, h1: [30, -80] } } }, { h: 0.2 }],
  ['路通了。驴又驮着货', 'ramah', 7, { h: 0.08, open: 1, cx: 206, cy: 160, z: 1.25, cast: {} }, { h: 0.08 }],
  ['圣殿的架子上，是空的', 'shelf', 7, { on: 0, cx: 230, cy: 118, z: 1.5, bare: 1 }, true],
  ['亚撒作王四十一年', 'bed', 8, { cx: 262, cy: 168, z: 1.7, cast: { asaold: { x: 262, y: 236, f: -1, sit: 1, seat: 34, nod: 0.26, h1: [22, -40] } } }],
  ['现在他走不到城门口了', 'bed', 8, { cx: 196, cy: 142, z: 1.3, cast: { asaold: { nod: -0.05, h1: [17, -45] } } }],
  ['他死了，和祖先葬在一起', 'court', 7, { cx: 272, cy: 144, z: 1.4, cast: { jehoshaphat: { ...SEAT, h1: [20, -44] }, c1: { w: 'courtier', x: 150, f: 1, lean: 0.24, nod: 0.24 }, c2: { w: 'courtier2', x: 110, f: 1, lean: 0.24, nod: 0.24 } } }, true],
  ['北边的事，要往回说', 'tirzah', 7, { cx: 262, cy: 148, z: 1.4, cast: { nadab: { ...T0, h1: [20, -44] }, n1: { w: 'northguard', x: 150, f: 1, hold: 'spear', h1: [15, -58] } } }],
  ['那时以色列的军队在外面', 'camp', 8, { cx: 216, cy: 142, z: 1.1, cast: { nadab: { x: 172, y: 250, f: 1, h1: [32, -72] }, n1: { w: 'northguard', x: 128, y: 252, f: 1, hold: 'spear', h1: [15, -58] } } }],
  ['巴沙也在。他就在那里', 'camp', 8, { night: 1, flag: 0, cx: 196, cy: 154, z: 1.5, cast: { baashayoung: { x: 246, y: 250, f: 1, from: 206, t: 3.4 } } }, { flag: 1 }],
  ['他又杀了耶罗波安的全家', 'lights', 8, { lit: 0, cx: 206, cy: 142, z: 1.25 }, { lit: 0.85 }],
  ['从前，耶和华借着瞎了眼', 'hut', 8, { cx: 214, cy: 150, z: 1.45, cast: { jwifed: { x: 130, f: 1, nod: 0.26, h1: [14, -50] }, ahijah: { x: 270, f: -1, h1: [26, -64] } } }],
  ['巴沙在得撒坐了二十四年', 'tirzah', 7, { cx: 280, cy: 150, z: 1.8, cast: { baashaking: { ...T0, h1: [20, -44] } } }, true],
  ['耶罗波安的家，他杀光了', 'tirzah', 6, { cx: 214, cy: 146, z: 1.12, dusk: 1 }],
  ['山上那只金牛犊', 'calf', 9, { dawn: 1, cx: 224, cy: 136, z: 1.05, cast: {} }, true],
]);
export { BEATS };

const sets = (K) => {
  const J = judahStage(K, { ...LOOKS, jwifed: Q('woman', { skin: '#b07850', hair: '#241518', cloth: '#8f7d6a', top: '#8f7d6a', shade: '#6f6050', sash: '#5a4a3e', edge: '#a89880', wrap: '#b9aa94', band: '#6f6050' }) }), { S, G, br, veil, mini, cart, idol, incense } = J, A = assyria(S, G), vault = treasury(S, G);
  const { poly, limb, box, oval, glow, put, lens, person, cam, blaze, sky, flat, ridge } = S;
  const after = (id, x, y, f, k, c, X, Y) => { if (c.ax) { limb([[x - f * 8, y + 6], [x + f * 16, y - 12]], '#8a5a34', 3.6); poly([[x + f * 10, y - 18], [x + f * 20, y - 16], [x + f * 24, y - 2], [x + f * 14, y - 6]], '#c9cdd6'); } else if (c.hold === 'bowl') silver(x + f * 3, y - 1, 0.95); else J.after(id, x, y, f, k, c, X, Y); };
  const act = (B, s, now) => G.players(B.p.cast ? B.p : { cast: {} }, s, now, { after });
  /** 银碗，底在 (x, y) */
  const silver = (x, y, k = 1) => { glow(x, y - 8 * k, 26 * k, 0.3, '235,240,250'); put(x, y, k, () => { poly([[-13, -13], [13, -13], [8, -3], [-8, -3]], '#d5dbe2'); poly([[2, -13], [13, -13], [8, -3], [2, -3]], '#aab4c0'); oval(0, -13, 13, 3.4, '#f4f7fa'); box(-5, -3, 10, 3, '#aab4c0', 1); limb([[-10, -9], [-3, -9]], '#ffffff', 1.6); }); };
  /** 立在石座上的木像（比远处那些柱子大），底 (x, y)；rot 倒下去多少 */
  const asherah = (x, y, k, rot = 0) => put(x, y, k, () => idol(0, 0, 1), rot);
  const stele = (x, y, k, t, rot = 0) => put(x, y, k, () => { poly([[-15, 0], [-13, -84], [-8, -97], [2, -101], [10, -95], [14, -82], [16, 0]], t('#b8a898')); poly([[6, 0], [6, -98], [10, -95], [14, -82], [16, 0]], t('#968878')); }, rot);
  /** 砌着的墙：从 (x0, y) 往右 n 块宽，h 0–1 砌到第几层 */
  const courses = (x0, y, n, rows, h, t, w = 34, q = 15) => { for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const o = (r + (i / n) * 0.7) / rows; if (o > h) continue; const x = x0 + i * w + (r % 2) * w * 0.4, Y = y - (r + 1) * q; box(x, Y, w - 1.5, q - 1.5, t(['#dcc7a0', '#cdb58c', '#e4d2ae'][(i * 2 + r) % 3]), 2); box(x + w - 9, Y, 7, q - 1.5, t('#b39a6e'), 1); } };
  const seat = (x, y) => put(x, y, 1, () => { box(-20, -30, 44, 30, '#8a3f2c', 2); box(-24, -34, 50, 8, '#b0583a', 2); box(16, -104, 13, 104, '#a04a32', 2); box(23, -104, 6, 104, '#73301f'); poly([[12, -102], [22, -124], [33, -102]], '#e0a840'); oval(22, -126, 5, 5, '#f0c46a'); for (const u of [-14, 0]) box(u, -24, 8, 17, '#e0a840', 1); box(-18, -38, 34, 6, '#7a2f4a', 3); });
  return paint({
    court({ s, now, p, B }) {
      const v = cam(p, now); G.court(v, now, { shields: B.p.night ? 'none' : 'bronze', time: B.p.night ? 'night' : 'day' });
      lens(v, 1, () => { if (B.p.two) { box(396, 84, 10, 108, '#c9a26a', 3); box(384, 162, 42, 30, '#8f5a86', 2); box(382, 156, 46, 7, '#c98fbf', 3); poly([[392, 86], [412, 86], [408, 72], [402, 66], [396, 72]], '#f0b451'); box(412, 86, 12, 106, '#c9a26a', 3); limb([[412, 90], [412, 158]], '#f0b451', 2); } act(B, s, now); });
    },
    /** 夜里的耶路撒冷，一扇窗里有灯 */
    jeru({ now, p }) { const v = cam(p, now); J.city(v, now, { time: 'night', lit: 0.14 }); lens(v, 0.62, () => { box(228, 84, 16, 22, '#ffe0a0', 1); glow(236, 94, 120, 0.8); S.above(236, 128, p.beam, now); }); lens(v, 1, () => { for (let n = 0; n < 5; n++) S.bush(-60 + n * 130, 262, 1.1, '#28325a'); }); },
    /** 山上的高处。u 往下搬了多少；far 1 = 还留着的那些 */
    grove({ s, now, p, B }) {
      const v = cam(p, now), t = G.tone('day'); G.hills(v, now, { time: 'day', village: 0 });
      lens(v, 1, () => { if (B.p.far) { ridge(232, 26, '#a9a56a', 0.009, 0.4); for (const [x, y, k] of [[96, 214, 0.55], [250, 226, 0.8], [386, 208, 0.5]]) { S.tree(x + 34 * k, y, k, '#5f8a54', '#4d7446'); stele(x - 26 * k, y, 0.55 * k, t); idol(x - 2 * k, y, 0.62 * k, t); incense(x + 62 * k, y + 2, 0.7 * k, now, t); } return; }
        flat(232, '#b5a574'); S.tree(300, 236, 1.5, '#5f8a54', '#4d7446'); const u = p.u, a = ramp(u, 0.05, 0.4), b = ramp(u, 0.35, 0.7), c = ramp(u, 0.6, 0.95);
        box(150, 228, 210, 12, '#cdb890', 2); stele(178, 228, 0.8, t, -1.35 * a); idol(236, 228, 0.86, t); if (b < 1) stele(338, 228, 0.9, t, 0.0 + 1.3 * b); else for (let n = 0; n < 6; n++) S.rock(340 + n * 13, 234 + (n % 2) * 4, 0.32); for (let n = 0; n < 7 * a; n++) S.rock(112 + n * 11, 236 + (n % 3) * 4, 0.26);
        const pull = 1 - c; person('porter', 216 - c * 10, 246, { face: 1, lean: -0.2 - 0.1 * c, h1: [30, -76 + c * 14], h2: [24, -66] }); person('porter2', 262, 248, { face: -1, lean: -0.1, h1: [24, -74], h2: [20, -64] }); void pull; person('kguard', 386, 248, { face: -1, breath: br(now), h1: [16, -56] }); act(B, s, now); });
    },
    /** 王宫旁边的小院：玛迦立的木像。fall 0 立着 → 1 倒在地上 */
    image({ s, now, p, B }) {
      const v = cam(p, now), f = p.fall, r = 1.48 * f * f; sky('dusk', v, now, { sun: [70, 110, 17], hills: ['#7f4d68', '#64405f'], y: 170 }); const t = G.tone('dawn');
      lens(v, 1, () => { box(-1600, 116, 3600, 124, t('#c9a47e')); for (let r0 = 0; r0 < 4; r0++) for (let n = -14; n < 24; n++) if (RN[(n * 5 + r0 * 41 + 400) % 500] > 0.5) box(n * 60 + (r0 % 2) * 28, 124 + r0 * 28, 52, 23, t('#d6b48e'), 3); box(-1600, 110, 3600, 8, t('#8f5634')); G.merlons(-1600, 1900, 111, 1, t('#c9a47e')); flat(236, t('#b59068')); for (let x = -900; x < 1300; x += 84) limb([[x, 239], [(x - 200) * 1.8 + 200, 360]], t('#9c7a56'), 1.4);
        S.jar(336, 242, 1.1, '#8f3f5a'); box(206, 224, 74, 16, t('#a8907c'), 2); box(212, 216, 62, 9, t('#c9b098'), 2); asherah(243, lerp(217, 234, f), 1.16, r); if (f < 0.06) { S.oil(222, 216, 0.8, now); S.oil(264, 216, 0.8, now); glow(243, 130, 110, 0.35, '255,190,120'); } if (f > 0.7) { const a = (f - 0.7) / 0.3; for (let n = 0; n < 7; n++) oval(260 + n * 22, 238 - a * 6, 14 * a, 6 * a, `rgba(236,206,170,${0.4 * (1 - a * 0.6)})`); box(238, 206, 10, 11, '#6d3f27', 1); oval(243, 206, 6, 2.4, '#d9a878'); } act(B, s, now); });
    },
    /** 汲沦溪边：城在上面，像在火里 */
    brook({ s, now, p, B }) {
      const v = cam(p, now); J.city(v, now, { time: 'night', lit: 0.4 });
      lens(v, 1, () => { flat(230, '#4a4560'); poly([[-1600, 262], [120, 256], [260, 262], [420, 256], [2000, 264], [2000, 292], [400, 280], [250, 288], [90, 280], [-1600, 290]], '#3f6484'); for (let n = 0; n < 12; n++) limb([[-160 + n * 60 + Math.sin(now * 1.2 + n) * 5, 270 + (n % 3) * 4], [-134 + n * 60 + Math.sin(now * 1.2 + n) * 5, 270 + (n % 3) * 4]], 'rgba(255,196,120,.45)', 1.8); for (let n = 0; n < 13; n++) S.rock(-80 + n * 46, 256 + (n % 2) * 3, 0.3, '#6a607a', '#524a64');
        asherah(214, 246, 0.8, 1.46); for (const x of [222, 246, 272, 296]) limb([[x - 10, 250], [x + 14, 240]], '#4a3028', 5); blaze(258, 248, 96, 70 * p.fire, now); for (let n = 0; n < 16; n++) { const u = m1(now * 0.2 + RN[n]); oval(258 + Math.sin(u * 6 + n) * 26, 200 - u * 120, 1.6, 1.6, `rgba(255,200,120,${p.fire * (1 - u)})`); } person('kguard', 356, 250, { face: -1, breath: br(now), h1: [16, -56] }); person('porter', 330, 252, { face: -1, breath: br(now, 1) }); act(B, s, now); });
    },
    temple({ s, now, p, B }) { const v = cam(p, now); G.temple(v, now, { doors: 1, time: 'day' }); lens(v, 1, () => act(B, s, now)); },
    store({ s, now, p, B }) { const v = cam(p, now); vault(v, now, { full: p.full }); lens(v, 1, () => act(B, s, now)); },
    /** 架子近看：一只银碗。on 1 碗在架上；bare 1 整排空了 */
    shelf({ s, now, p, B }) {
      const v = cam(p, now), bare = B.p.bare; lens(v, 1, () => { box(-1600, -900, 3600, 1140, '#6b4c40'); for (let r = 0; r < 8; r++) for (let n = -14; n < 22; n++) if (RN[(n + 15) * 8 + r] > 0.45) box(n * 58 + (r % 2) * 26, 10 + r * 28, 50, 23, '#77584a', 3); box(-1600, 236, 3600, 900, '#8f755e');
        for (const [y, c] of [[78, 0], [138, 1], [196, 2]]) { box(-600, y, 1600, 8, '#8f5634', 1); box(-600, y + 8, 1600, 3, '#5d3a2c'); for (let n = -14; n < 26; n++) { const x = 20 + n * 34, near = c === 1 && Math.abs(x - 224) < 26; if (near) continue; if (bare || (p.on < 0.04 + m1(n * 0.37 + c * 0.21) * 0.8 && n > 1)) { oval(x, y - 1, 10, 1.6, 'rgba(225,205,175,.28)'); continue; } if ((n + c + 60) % 3 === 0) S.jar(x, y, 0.75, '#e0a840'); else if ((n + c + 60) % 3 === 1) { for (const [a, b] of [[-6, 0], [6, 0], [0, -8]]) poly([[x + a - 6, y + b], [x + a - 4, y + b - 7], [x + a + 4, y + b - 7], [x + a + 6, y + b]], '#d5d9de'); } else { poly([[x - 9, y - 22], [x + 9, y - 22], [x + 4, y - 6], [x + 7, y], [x - 7, y], [x - 4, y - 6]], '#f0b451'); } } }
        for (const x of [-180, 90, 372]) box(x, 40, 8, 198, '#6d3f27', 1); if (bare) { oval(226, 137, 15, 2, 'rgba(225,205,175,.5)'); poly([[330, -60], [400, -60], [250, 240], [120, 240]], 'rgba(255,236,190,.10)'); for (let n = 0; n < 14; n++) { const u = m1(now * 0.04 + RN[n]); oval(330 - u * 150 + RN[n + 9] * 50, 20 + u * 190, 1.3, 1.3, `rgba(255,240,205,${0.6 * Math.sin(Math.PI * u)})`); } } else if (p.on > 0.02) silver(226, 138, 1.15); act(B, s, now); if (p.on > 0.02 && !bare && s < 0.01) silver(226, 138, 1.15); });
    },
    /** 拉玛：山口上的一道墙。h 砌了多高；turn 驴掉头；carts 往外运；open 路通了 */
    ramah({ s, now, p, B }) {
      const v = cam(p, now), t = (c) => c, q = B.p; G.hills(v, now, { time: 'day', village: 0, dry: 0.3 });
      lens(v, 1, () => { flat(228, '#c0a872'); poly([[176, 228], [250, 228], [420, 420], [40, 420]], '#dcc594'); const x0 = 118; for (const x of [96, 372]) { const H = 96 * cl(p.h * 1.3 + 0.1); box(x - 6, 232 - H, 40, H, '#d8c196'); box(x + 24, 232 - H, 10, H, '#b39a6e'); if (H > 90) G.merlons(x - 6, x + 34, 233 - H, 0.8, '#d8c196'); } courses(x0, 232, 8, 6, p.h, t);
        for (let n = 0; n < 6; n++) box(410 + (n % 3) * 28, 236 - Math.floor(n / 3) * 14, 26, 13, n % 2 ? '#dcc7a0' : '#cdb58c', 2); for (let n = 0; n < 4; n++) limb([[424, 252 + n * 4], [500, 250 + n * 4]], '#8f5634', 5);
        if (q.work) { limb([[300, 236], [300, 120]], '#8a6442', 4); limb([[372, 236], [372, 120]], '#8a6442', 4); box(290, 168, 92, 5, '#a8794c', 1); const h = Math.max(0, Math.sin(now * 4)); person('porter', 330, 168, { k: 0.8, face: -1, h1: [22, -46 - h * 40], h2: [18, -44] }); person('porter2', 262 + Math.sin(now * 0.5) * 18, 246, { k: 0.95, face: -1, step: now * 4, h1: [22, -52], h2: [18, -48] }); box(262 + Math.sin(now * 0.5) * 18 - 36, 186, 26, 14, '#e4d2ae', 2); person('servant', 402, 246, { face: -1, lean: 0.3, h1: [28, -34], breath: br(now) }); }
        if (q.turn) { const u = ramp(s, 1.2, 6.5); const X = lerp(150, 30, u), f = u > 0.02 ? -1 : 1; S.donkey(X, 262, 1.25, now, { face: f, load: 1, go: u > 0.01 && u < 0.99 }); person('man2', X + 36, 264, { face: f, step: u > 0.01 && u < 0.99 ? now * 5 : null, h1: [18, -54] }); S.donkey(X - 96, 268, 1.2, now + 1, { face: f, load: 1, go: u > 0.01 && u < 0.99, c: '#8a7466' }); }
        if (q.carts) { const u = m1(s * 0.05); cart(70 + u * 120, 262, 1.1, now, { load: 'stone' }); cart(-100 + u * 120, 268, 1.1, now + 1, { load: 'timber' }); J.file(410 + u * 120, 268, 1.05, now, 7, { face: 1, load: 1, gap: 26 }); }
        if (q.open) { for (let n = 0; n < 3; n++) { const X = m1(n / 3 + s * 0.03) * 520 - 60; S.donkey(X, 258 + n * 4, 1.2, now + n, { load: 1, go: 1, c: n % 2 ? '#8a7466' : '#9a8c86' }); if (n < 2) person(n ? 'woman2' : 'man', X - 44, 260 + n * 4, { step: now * 4.4 + n }); } }
        act(B, s, now); });
    },
    /** 大马士革的大殿 */
    aram({ s, now, p, B }) {
      const v = cam(p, now); lens(v, 1, () => { box(-1600, -900, 3600, 1140, '#3f7f7a'); for (let n = -10; n < 18; n++) { const x = n * 92; poly([[x + 12, 196], [x + 12, 92], [x + 38, 58], [x + 64, 92], [x + 64, 196]], '#35706c'); limb([[x + 12, 196], [x + 12, 92], [x + 38, 58], [x + 64, 92], [x + 64, 196]], '#6fb0a4', 2.4); box(x - 12, 24, 14, 214, '#c9814a'); box(x - 3, 24, 5, 214, '#a5633a'); box(x - 17, 18, 24, 9, '#f0c46a', 1); } box(-1600, 200, 3600, 38, '#7a3f34'); box(-1600, 197, 3600, 4, '#f0c46a'); box(-1600, -900, 3600, 918, '#2a3f48'); box(-1600, 14, 3600, 6, '#f0c46a'); flat(236, '#b08a68'); for (let x = -900; x < 1300; x += 84) limb([[x, 239], [(x - 200) * 1.8 + 200, 360]], '#987353', 1.4); poly([[-60, 246], [252, 246], [258, 258], [-76, 258]], '#a03f3a'); limb([[-66, 252], [254, 252]], '#f0c46a', 1.6);
        box(258, 230, 150, 9, '#8f6a4c'); box(272, 222, 136, 9, '#c9a47e'); box(330, 118, 12, 104, '#7a3f34', 2); box(298, 192, 42, 30, '#7a3f34', 2); box(296, 187, 46, 8, '#e0a840', 3); poly([[326, 120], [336, 102], [346, 120]], '#f0c46a'); person('courtier2', 392, 240, { face: -1, breath: br(now, 2) });
        if (B.p.chest) { for (const [x, y] of [[176, 246], [214, 250]]) { box(x - 18, y - 24, 38, 24, '#7a4a2f', 2); limb([[x - 18, y - 24], [x + 20, y - 24]], '#c98a4a', 3); for (const [a, b, c] of [[-9, -27, '#e6ebf0'], [1, -31, '#f0c46a'], [11, -27, '#d5dbe2']]) oval(x + a, y + b, 7, 4.6, c); } silver(195, 246, 1.1); glow(196, 226, 60, 0.4); } act(B, s, now); });
    },
    /** 天没亮的城门：车队出去 */
    gate({ s, now, p, B }) { const v = cam(p, now); G.gate(v, now, { time: 'dawn' }); lens(v, 1, () => { const u = p.u; person('kguard', 116, 242, { face: 1, breath: br(now), h1: [15, -58] }); J.spear(131, 242, 116); for (let n = 2; n >= 0; n--) cart(lerp(236, 550, u) - n * 128 + 40, 254 + n * 2, lerp(1, 1.05, u), now + n, { load: 'silver', go: u < 0.98 }); act(B, s, now); }); },
    /** 以色列北边的几座城，灯一处处灭；folk 1 = 逃出来的人 */
    raid({ s, now, p, B }) {
      const v = cam(p, now), t = G.tone('night'); sky('night', v, now, { sun: [330, 22, 10], hills: ['#28305a', '#20274b'], y: 150 }); lens(v, 0.6, () => { flat(168, '#2b3358'); poly([[210, 176], [300, 170], [380, 178], [330, 192], [240, 190]], '#5a7fa8'); for (const [x, y, k, q] of [[60, 178, 0.32, 0.3], [330, 172, 0.26, 0.55], [180, 214, 0.42, 0.8]]) { const on = 1 - ramp(p.u, q - 0.25, q); A.hillcity(x, y, k, now, { time: 'night', lit: on * 0.8, ruin: 1 - on, hill: '#5a5a7a' }); if (on < 0.95) { glow(x, y - 22 * k, 70 * k * 2, 0.4 * (1 - on), '255,120,60'); blaze(x + 30 * k, y - 48 * k, 24 * k, 40 * k * (1 - on), now); } } });
      lens(v, 1, () => { flat(236, '#2a2f50'); if (B.p.folk) { J.file(290 - s * 4, 252, 1, now, 9, { face: -1, load: 0.7, gap: 30, t }); person('woman', 150 - s * 3, 262, { face: -1, step: now * 4.4, h1: [16, -56], h2: [12, -52] }); person('child', 184 - s * 3, 262, { k: 0.62, face: -1, step: now * 6 }); veil(0.12); } else for (let r = 0; r < 3; r++) for (let n = 0; n < 30; n++) S.soldier(-140 + n * 20 + p.u * 60 + r * 7, 246 + r * 9 - Math.abs(Math.sin(now * 5 + n)) * 1.2, 1.1 + r * 0.12, t('#b06a2c'), t('#8a563a'), n % 7 === 3 && r === 1 ? 0.7 : 0); });
    },
    /** 迦巴、米斯巴：同一批石头 */
    geba({ s, now, p, B }) { const v = cam(p, now); G.hills(v, now, { time: 'dusk', village: 1 }); const t = G.tone('dawn'); lens(v, 1, () => { flat(234, t('#b5a06c')); courses(150, 240, 10, 7, p.h, t); if (p.h > 0.94) G.merlons(150, 500, 136, 1, t('#dcc7a0')); const h = Math.max(0, Math.sin(now * 4)); person('porter', 214, 250, { face: 1, h1: [26, -50 - h * 34], h2: [20, -46] }); person('porter2', 292, 252, { face: 1, lean: 0.26, h1: [30, -36], h2: [24, -34], breath: br(now) }); box(316, 238, 30, 15, t('#e4d2ae'), 2); cart(10, 262, 1, now, { load: 'stone', go: 0 }); act(B, s, now); }); },
    bed({ s, now, p, B }) { const v = cam(p, now); G.chamber(v, now, { time: 'day' }); lens(v, 1, () => { act(B, s, now); poly([[245, 222], [232, 222], [225, 231], [225, 239], [246, 239]], '#f7f1e2'); for (const u of [0, 1, 2]) limb([[229 + u * 5, 238], [234 + u * 5, 224]], '#cdbf9e', 1.4); limb([[402, 238], [414, 150]], '#8a5a34', 4); }); },
    /** 军营。war 1 = 两边的兵；flag 王的旗还立着多少 */
    camp({ s, now, p, B }) {
      const q = B.p, time = q.night ? 'night' : q.war ? 'dawn' : 'day', v = cam(p, now), t = G.tone(time); sky(time, v, now, { sun: { day: [330, 40, 15], dawn: [330, 118, 17], night: [320, 16, 10] }[time], hills: time === 'night' ? ['#28305a', '#20274b'] : ['#a9b596', '#8c9f78'], y: 178 });
      lens(v, 0.6, () => { flat(190, t('#b0a066')); if (!q.war) A.hillcity(300, 206, 0.6, now, { time, lit: q.night ? 0.6 : 0 }); });
      lens(v, 1, () => { flat(218, t('#bfa872')); if (q.war) { for (let r = 0; r < 4; r++) for (let n = 0; n < 15; n++) { S.soldier(160 - n * 24 + r * 6 + Math.sin(now * 0.6) * 5, 226 + r * 11, 1 + r * 0.15, t('#b0793a'), t('#8f5c3c')); S.soldier(250 + n * 24 - r * 6 - Math.sin(now * 0.6) * 5, 226 + r * 11, 1 + r * 0.15, t('#4f7f6a'), t('#8f5c3c')); } S.banner(120, 222, 78, '#b0793a', now); S.banner(292, 222, 78, '#4f7f6a', now + 2); S.dust(256, now, 0.2); return; }
        for (let r = 0; r < 2; r++) for (let n = 0; n < 9; n++) { const x = -260 + n * 92 + r * 44; if (r && x > 60 && x < 330) continue; S.tent(x, 228 + r * 16, 0.55 + r * 0.2, q.night ? 0.3 : 0, t('#b59a72'), t('#927a56')); } for (const x of [60, 392]) blaze(x, 252, 14, 20, now + x); S.tent(300, 248, 1.15, q.night ? 0.8 * p.flag : 0, t('#6f8f5a'), t('#547043'));
        put(218, 250, 1, () => S.banner(0, 0, 96, '#6f8f5a', now, 1), -1.4 * (1 - p.flag)); act(B, s, now); });
    },
    /** 得撒的大殿 */
    tirzah({ s, now, p, B }) {
      const v = cam(p, now), t = G.tone(B.p.dusk ? 'dusk' : 'day'); lens(v, 1, () => {
        box(-1600, -900, 3600, 1140, t('#a86a4a')); for (let r = 0; r < 6; r++) for (let n = -12; n < 22; n++) if (RN[(r * 23 + n + 60) % 500] > 0.55) box(n * 60 + (r % 2) * 28, 30 + r * 27, 50, 21, t('#b37654'), 3); box(-1600, 176, 3600, 62, t('#74402f')); box(-1600, 172, 3600, 5, t('#e0a840')); box(-1600, -900, 3600, 914, t('#4a2a26')); box(-1600, 10, 3600, 9, t('#8a5030'));
        for (const x of [-250, -90, 84, 400, 560, 720]) { box(x - 10, 18, 20, 222, t('#8a4f34')); box(x + 3, 18, 7, 222, t('#6d3b27')); box(x - 17, 16, 34, 10, t('#c98a4a'), 1); box(x - 16, 231, 32, 9, t('#5a3024'), 1); } for (const x of [-6, 166]) { box(x - 21, 56, 42, 62, t('#6d3b27'), 2); box(x - 16, 61, 32, 57, B.p.dusk ? '#e08a5a' : '#9fc9d8'); poly([[x - 16, 118], [x - 16, 104], [x, 98], [x + 16, 106], [x + 16, 118]], t('#a5b184')); }
        poly([[262, 24], [366, 24], [372, 214], [256, 214]], t('#5f2f4a')); for (let n = 0; n < 7; n++) box(266 + n * 15, 24, 4, 190, t('#4d243b')); box(252, 18, 124, 8, t('#e0a840'), 2); flat(236, t('#b98a64')); box(-1600, 236, 3600, 3, t('#6d3b27')); for (let x = -900; x < 1300; x += 84) limb([[x, 239], [(x - 200) * 1.8 + 200, 360]], t('#a57853'), 1.4); box(236, 231, 150, 9, t('#9a6a4a'), 1); box(246, 222, 130, 10, t('#c99a72'), 1); seat(296, 222); for (const x of [212, 392]) { limb([[x, 240], [x, 176]], t('#8a6a34'), 4); oval(x, 174, 12, 5, t('#b08a44')); if (B.p.dusk) blaze(x, 172, 11, 17, now + x); }
        act(B, s, now); });
    },
    /** 高处的金牛犊 */
    calf({ s, now, p, B }) { const time = B.p.dawn ? 'dawn' : 'day', v = cam(p, now), t = G.tone(time); G.hills(v, now, { time, village: 0 }); lens(v, 1, () => { flat(230, t('#b5a574')); for (const [x, y, w, c] of [[196, 206, 220, '#e2cfa8'], [184, 216, 244, '#cdb890'], [172, 226, 268, '#b9a37a']]) box(x, y, w, 11, t(c), 1); G.calf(306, 206, 1.15, now); incense(214, 206, 0.8, now, t); if (B.p.dawn) { person('baashaking', 128, 248, { face: 1, breath: br(now), h1: [28, -62] }); for (let n = 0; n < 4; n++) G.bowing(['man', 'woman', 'man2', 'elder'][n], 70 - n * 46, 250, 1, { face: 1 }); } act(B, s, now); }); },
    hut({ s, now, p, B }) { const v = cam(p, now); G.cottage(v, now, { time: 'dusk', fire: 0.5, lamp: 1 }); lens(v, 1, () => act(B, s, now)); },
    /** 得撒：窗里的灯都灭了 */
    lights({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: [330, 20, 10], hills: ['#28305a', '#20274b'], y: 176 }); lens(v, 1, () => { flat(226, '#2a2f50'); A.hillcity(206, 236, 1.05, now, { time: 'night', lit: p.lit, hill: '#6a688a' }); for (let n = 0; n < 6; n++) S.bush(-80 + n * 110, 262, 1.2, '#20274b'); }); },
  });
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
