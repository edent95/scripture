// 《历代志上》第 11 章，「讲成故事」的写法：大卫作王，攻下耶路撒冷；修墙的夜里，年轻的兵问老兵为什么跟着他。三个勇士里的一个讲起那一口水：他们闯过敌营打回来，看着大卫全倒在地上。名单没有停在乌利亚。
// 三个勇士和撒母耳记下第 23 章同一个长相（hero1–3），以利亚撒也是。闯营和打井那一章细讲过，这里只一刻带过，看的是倒水那一下。演员表的写法见 kings-stage 的 storyboard。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK } from './david-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';

const C = (base, cloth, shade, more = {}) => ({ ...base, cloth, top: cloth, shade, ...more });
const MORE = {
  ...DAVID_FOLK, ...KINGS_FOLK,
  hero1: C(FOLK.joab, '#8a4f3a', '#6a3b2b', { armour: 0, sash: '#e0b060', hair: '#2a1c1a', beard: '#2a1c1a' }), hero2: C(FOLK.joab, '#4f7a63', '#3a5c4a', { armour: 0, sash: '#d9c49a', hair: '#5a3a26', beard: '#5a3a26', skin: '#a26a44' }), hero3: C(FOLK.joab, '#a8893f', '#80682d', { armour: 0, sash: '#7a3a34', hair: '#17131a', beard: '#17131a', skin: '#9a623f' }),
  eleazar: C(FOLK.joab, '#a5583c', '#80422c', { hair: '#3a2a22', beard: '#3a2a22' }), old1: C(FOLK.joab, '#6f7f8f', '#55636f', { armour: 0, hair: '#8a8078', beard: '#8a8078', sash: '#c9a26a' }), old2: C(FOLK.joab, '#7f6a4a', '#614f35', { armour: 0, hair: '#5a4a40', beard: '#5a4a40', sash: '#8c3a34' }),
  young: C(FOLK.servant, '#d2a75f', '#a98240', { hair: '#3a231b', sash: '#3f6f9f', skin: '#b57c55' }), young2: C(FOLK.servant, '#8fae7a', '#6e8a5c', { sash: '#5a3a2a' }),
  jebus: C(FOLK.man, '#7a5a8a', '#5c4169', { sash: '#e0b060', turban: '#c9803f', hair: '#1d1518', beard: '#1d1518' }),
};
const BASE = { hebron: { oil: 0 }, wallfoot: { climb: 0 }, build: {}, fire: {}, barley: { cut: 0 }, cave: { d: 0, wet: 0 }, camp: {}, pit: {}, door: {}, names: { row: 0 } };
const OLD = { a: { w: 'old1', x: 70, y: 250, f: 1, sit: 1, seat: 18 }, b: { w: 'old2', x: 116, y: 244, f: 1, sit: 1, seat: 18 }, y: { w: 'young', x: 268, y: 248, f: -1, sit: 1, seat: 18 } };
const TRI = { h1: { w: 'hero1', x: 116, y: 246, f: 1, sit: 1, seat: 18 }, h2: { w: 'hero2', x: 158, y: 242, f: 1, sit: 1, seat: 18, h1: [28, -40], h2: [24, -36] }, h3: { w: 'hero3', x: 72, y: 250, f: 1, sit: 1, seat: 18 }, y: { w: 'young', x: 280, y: 248, f: -1, sit: 1, seat: 18 } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['以色列人从北边、从河东边走来', 'hebron', 7, { cx: 200, cy: 140, z: 0.85, cast: { d: { w: 'david', x: 238, y: 236, f: -1 } } }],
  ['我们是你的骨头和你的肉', 'hebron', 7, { cx: 196, cy: 150, z: 1.45, cast: { e: { w: 'elder', x: 152, from: 60, y: 242, f: 1, h1: [28, -58], t: 3 }, e2: { w: 'man2', x: 104, from: 14, y: 246, f: 1, t: 3 } } }],
  ['油倒在大卫头上', 'hebron', 7, { cx: 206, cy: 156, z: 1.95, oil: 1, cast: { d: { sit: 1, seat: 16, legs: 'cross', nod: 0.46, x: 232 }, e: { x: 186, h1: [40, -92], h2: [32, -84], lean: 0.12 } } }],
  ['有了国，还没有都城', 'wallfoot', 7, { cx: 200, cy: 116, z: 0.75, cast: { d: { w: 'davidking', x: 116, y: 262, f: 1, k: 0.9 }, j: { w: 'joab', x: 74, y: 264, f: 1, k: 0.9 } } }],
  ['你进不了这里', 'wallfoot', 5, { cx: 250, cy: 60, z: 1.7 }],
  ['谁先攻打耶布斯人', 'wallfoot', 9, { cx: 214, cy: 130, z: 1.15, climb: 1, cast: { d: { f: -1, h1: [26, -84] }, j: null } }],
  ['城拿下来了，改了名字', 'build', 8, { cx: 200, cy: 146, z: 1, cast: { d: { w: 'davidking', x: 118, y: 244, f: 1, h1: [28, -66] }, j: { w: 'joab', x: 286, y: 246, f: -1, lean: 0.3, h1: [28, -40], h2: [22, -36] }, a: { w: 'young2', x: 210, y: 248, f: 1, lean: 0.4, h1: [26, -34], h2: [20, -30] } } }],
  ['修墙的人夜里在墙根下烤火', 'fire', 7, { cx: 180, cy: 146, z: 1, cast: OLD }],
  ['有个年轻的兵问他们', 'fire', 6, { cx: 250, cy: 176, z: 1.9, cast: { y: { h1: [24, -48], nod: -0.08 } } }],
  ['老兵们笑了，抢着说', 'fire', 7, { cx: 108, cy: 174, z: 1.75, cast: { a: { h1: [26, -72], nod: -0.2 }, b: { h1: [30, -52], lean: 0.12 }, y: { h1: undefined, nod: 0 } } }],
  ['还有以利亚撒', 'barley', 8, { cx: 200, cy: 148, z: 1, cast: { d: { w: 'david', x: 222, y: 248, f: 1, h1: [26, -56], hold: 'sword' }, e: { w: 'eleazar', x: 174, y: 252, f: 1, h1: [26, -56], hold: 'sword' } } }],
  ['他们站在那块田中间', 'barley', 8, { cx: 206, cy: 158, z: 1.5, cut: 1, cast: { d: null, e: null, w1: { w: 'man2', x: 150, y: 250, f: 1, lean: 0.8, h1: [28, -14] }, w2: { w: 'woman', x: 262, y: 254, f: -1, lean: 0.7, h1: [28, -18] } } }, true],
  ['年轻的兵说，会打仗的王', 'fire', 6, { cx: 236, cy: 158, z: 1.35, cast: { ...OLD, y: { ...OLD.y, h1: [24, -34], lean: -0.1 } } }],
  ['火的另一头坐着三个人', 'fire', 7, { cx: 132, cy: 174, z: 1.7, cast: TRI }, true],
  ['那时候大卫还不是王', 'cave', 7, { cx: 200, cy: 146, z: 0.95, cast: { d: { w: 'david', x: 300, y: 246, f: -1, sit: 1, seat: 22 }, a: { w: 'hero1', x: 92, y: 246, f: 1, sit: 1, seat: 16 }, b: { w: 'hero2', x: 214, y: 248, f: -1, sit: 1, seat: 16 } } }],
  ['有一天热得厉害', 'cave', 6, { cx: 282, cy: 166, z: 1.9, cast: { d: { h1: [16, -66], nod: -0.18 } } }],
  ['那不是命令', 'cave', 7, { cx: 240, cy: 172, z: 1.7, cast: { d: { x: 254, sit: 0, f: -1, lean: 0.34, nod: 0.1, h1: [30, -44], hold: 'skin' }, b: { h1: [26, -42], h2: [20, -38], f: 1 } } }],
  ['怎么「闯过非利士人的营」', 'camp', 8, { cx: 210, cy: 160, z: 1.25, cast: { c: { w: 'hero3', x: 190, from: 60, y: 252, t: 7, go: 1, pace: 11, lean: 0.34 }, a: { w: 'hero1', x: 246, from: 116, y: 254, t: 7, go: 1, pace: 11, lean: 0.34 }, b: { w: 'hero2', x: 302, from: 172, y: 252, t: 7, go: 1, pace: 11, lean: 0.34, h1: [14, -48], hold: 'skin' } } }],
  ['水提回来了', 'cave', 7, { cx: 190, cy: 154, z: 1.3, d: 1, cast: { a: { w: 'hero1', x: 116, y: 246, f: 1 }, c: { w: 'hero3', x: 70, y: 250, f: 1 }, b: { w: 'hero2', x: 200, y: 246, f: 1, h1: [32, -52], h2: [26, -46], hold: 'skin', bleed: 0 }, d: { w: 'david', x: 262, y: 246, f: -1, h1: [24, -54], h2: [20, -48] } } }],
  ['大卫捧着它，走到外面', 'cave', 9, { cx: 150, cy: 154, z: 1.25, d: 1, wet: 1, cast: { d: { x: 122, from: 262, y: 240, f: -1, t: 3, h1: [28, -58], h2: [22, -54], hold: 'pour' }, a: { x: 196, y: 254, f: -1 }, b: { x: 244, y: 252, f: -1, h1: undefined, h2: undefined, hold: undefined }, c: { x: 290, y: 256, f: -1 } } }],
  ['年轻的兵一下坐直了', 'fire', 5, { cx: 268, cy: 172, z: 2.3, cast: { ...TRI, y: { ...TRI.y, lean: -0.16, nod: -0.1, h1: [18, -42] } } }],
  ['他当时差点喊出来', 'fire', 7, { cx: 154, cy: 182, z: 2.4, cast: { h2: { w: 'hero2', x: 158, y: 242, sit: 1, seat: 18, f: 1, h1: [26, -48], h2: [16, -46], arm: 1 } } }],
  ['然后他们才明白', 'cave', 8, { cx: 132, cy: 150, z: 1.75, d: 1, wet: 2, lit: 1, cast: { d: { w: 'david', x: 122, y: 240, f: -1, sit: 0, h1: [24, -78], h2: [18, -74], nod: -0.26 }, a: { w: 'hero1', x: 206, y: 254, f: -1, nod: 0.2 }, b: { w: 'hero2', x: 252, y: 252, f: -1, nod: 0.2 } } }],
  ['那人把袖子拉下来', 'fire', 9, { cx: 190, cy: 158, z: 1.4, cast: TRI }],
  ['他解下自己的水袋', 'fire', 7, { cx: 208, cy: 176, z: 2, cast: { y: { x: 246, from: 282, y: 250, sit: 0, lean: 0.5, h1: [32, -44], h2: [26, -40], hold: 'skin', t: 1.6 }, h2: { h1: [32, -48], h2: [26, -44] } } }],
  ['讲比拿雅，下雪的日子', 'pit', 8, { cx: 206, cy: 176, z: 1.35 }],
  ['比拿雅自己不在火边', 'door', 7, { cx: 214, cy: 154, z: 1.25, cast: { b: { w: 'benaiah', x: 266, y: 238, f: -1, h1: [18, -56], hold: 'spear' } } }],
  ['后来有人把这些人写了下来', 'names', 7, { cx: 200, cy: 130, z: 0.95, row: 5 }],
  ['赫人叫乌利亚', 'names', 7, { cx: 200, cy: 150, z: 1.6, row: 7, mark: 1 }],
  ['这一份接着往下写', 'names', 7, { cx: 200, cy: 150, z: 1.05, row: 12, mark: 1 }],
  ['最后一个叫雅西业', 'fire', 9, { cx: 214, cy: 142, z: 0.92, cast: { ...TRI, y: { ...TRI.y, h1: [22, -40], hold: 'skin' } } }],
]);
export { BEATS };

const sets = (K) => {
  const S = bibleStage(K, MORE), G = kingsStage(S), { g } = K, { poly, limb, box, oval, glow, fade, put, lens, cam, wash, person, soldier, blaze, sky, ridge } = S;
  const md = (x) => ((x % 1) + 1) % 1;
  const COATS = ['#a8543a', '#5f8fae', '#c9a46a', '#7f8f5a', '#8a6a86', '#d8c9a8', '#4f7a72', '#b98a4a'], SKINS = ['#a26a44', '#94603d', '#b57c55'];
  /** 远处的一个人：一小块袍子加一个头；up 举着手 */
  const tiny = (x, y, k, n = 0, up = 0) => { const c = COATS[n % 8]; poly([[x - 3 * k, y - 14 * k], [x + 3 * k, y - 14 * k], [x + 4.4 * k, y], [x - 4.4 * k, y]], c); if (up) for (const e of [-1, 1]) limb([[x + e * 3 * k, y - 13 * k], [x + e * 6 * k, y - (17 + 3 * up) * k]], c, 1.8 * k); oval(x, y - 17.4 * k, 3 * k, 3.4 * k, SKINS[n % 3]); oval(x - 0.8 * k, y - 18.8 * k, 2.9 * k, 2.4 * k, n % 2 ? '#2a1c1a' : '#d9cdb0'); };
  /** 一片人：几排，从 x0 到 x1；bob 跟着音乐动，up 举手 */
  const crowd = (x0, x1, y, k, now, { rows = 2, gap = 15, bob = 0, up = 0, slope = 0 } = {}) => { for (let r = rows - 1; r >= 0; r--) for (let x = x0 + (r % 2) * gap * 0.5, n = r * 5; x < x1; x += gap, n++) { const q = RN[(n * 7 + r) % 400]; tiny(x + q * 5, y - r * 8 * k + q * 3 - (x - x0) * slope - bob * Math.abs(Math.sin(now * 5 + q * 6)) * 4, k * (0.92 + q * 0.16), n * 3 + r, up && q > 0.4 ? up * (0.6 + 0.4 * Math.sin(now * 5 + n)) : 0); } };
  /** 一排排小兵，从 x0 往右 n 列 */
  const troop = (x0, y, n, cols, now, { rows = 3, k = 1.45, go = 0, gap = 15 } = {}) => { for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) soldier(x0 + i * gap + (r % 2) * 7, y + r * 8 - (go ? Math.abs(Math.sin(now * 5 + i * 1.3 + r)) * 1.7 : 0), k + r * 0.1, cols[(i + r) % cols.length], SKN[(i * 2 + r) % 3]); };
  const SKN = ['#a26a44', '#94603d', '#8f5a3a'];
  /** 琴：底在 (x, y)，高约 42 */
  const lyre = (x, y, k, now, play = 0, rot = 0) => put(x, y, k, () => { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 8, -10); g.bezierCurveTo(e * 19, -20, e * 9, -32, e * 15, -44); g.strokeStyle = '#8a5030'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); } limb([[-18, -41], [18, -41]], '#a8683a', 3.4); box(-13, -14, 26, 14, '#b8743f', 5); for (let n = 0; n < 6; n++) { const u = -7.5 + n * 3; limb([[u, -8], [u + play * Math.sin(now * 38 + n * 2) * 0.8, -25], [u, -41]], '#fbf0d0', 0.8); } }, rot);
  const sword = (x, y, rot, h = 44) => put(x, y, 1, () => { limb([[0, 8], [0, 0]], '#5a3626', 4); limb([[-6, -1], [6, -1]], '#e0a040', 3.4); poly([[-3, -2], [3, -2], [2.6, -h + 6], [0, -h], [-2.6, -h + 6]], '#dfe6ea'); }, rot);
  const skin = (x, y, k = 1, full = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-3, -13); g.bezierCurveTo(-6, -8, -15 * full - 2, -4, -12 * full - 1, 8); g.bezierCurveTo(-8, 17, 8, 17, 12 * full + 1, 8); g.bezierCurveTo(15 * full + 2, -4, 6, -8, 3, -13); g.closePath(); g.fillStyle = '#8a5636'; g.fill(); limb([[-4, -12], [4, -12]], '#e8cf9a', 2.4); limb([[-6 * full, 2], [-5 * full, 9]], '#b47c54', 2); });
  const flower = (x, y, k = 1) => put(x, y, k, () => { limb([[0, 8], [0, -4]], '#5f8a4a', 1.8); for (let n = 0; n < 5; n++) oval(Math.cos(n * 1.257) * 4, -6 + Math.sin(n * 1.257) * 4, 3, 3, '#c9445a'); oval(0, -6, 2.2, 2.2, '#f0c46a'); });
  /** 手里的东西，画在每个人后面；(x, y) 手，f 朝向，k 大小，(X, Y) 脚 */
  const heldBy = (now) => (id, x, y, f, k, c, X, Y) => { const h = c.hold; if (!h) return;
    if (h === 'spear') { limb([[x, y + 58 * k], [x, y - 56 * k]], '#8a5a34', 3.2 * k); poly([[x - 5 * k, y - 54 * k], [x, y - 74 * k], [x + 5 * k, y - 54 * k]], '#dfe5e8'); }
    if (h === 'staff') limb([[x, Y - 2], [x, y - 30 * k]], '#8a5a34', 3); if (h === 'goad') limb([[x - f * 6, y + 12], [x + f * 34, y - 34]], '#8a5a34', 3);
    if (h === 'bow') S.heldBow(x, y, 74 * k, f < 0 ? 1 : 0); if (h === 'sword') sword(x, y, f * 0.7); if (h === 'swordlow') sword(x, y, f * 2.5);
    if (h === 'list') G.scroll(x - f * 2, y + 2, 0.8 * k, 1, f * 0.12); if (h === 'rolled') G.scroll(x, y + 1, 0.8 * k, 0, 0.5);
    if (h === 'skin') skin(x, y + 6, k); if (h === 'flower') flower(x, y - 3, 1.2);
    if (h === 'loaf') { oval(x + f * 3, y - 4, 10 * k, 5.4 * k, '#c98a45'); oval(x + f * 2, y - 5.6, 8 * k, 3.6 * k, '#e6b066'); }
    if (h === 'cake') { oval(x + f * 3, y - 4, 7 * k, 4 * k, '#8a4a5a'); for (const u of [-3, 1, 4]) oval(x + f * 3 + u, y - 5, 1.4, 1.2, '#4a2338'); }
    if (h === 'cord') { limb([[x, y], [x + f * 5, y + 14], [x + f * 2, y + 30]], '#e9d9a8', 2.6); for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(x + f * 2, y + 3, 5 + n * 1.6, 8 + n, 0.3, 0, 6.28); g.strokeStyle = '#d9c68e'; g.lineWidth = 2; g.stroke(); } }
    if (h === 'lyre') lyre(X + f * 21 * k, Y - 44 * k, 0.9 * k, now, 0, f * 0.12); if (h === 'babe') { oval(x - f * 4, y - 3, 14, 8, '#efe5cf', -0.3 * f); oval(x + f * 7, y - 9, 6, 6.4, '#b57c55'); oval(x + f * 6, y - 13, 5, 3, '#2a1a18'); }
    if (h === 'comb') { box(x - 2, y - 9, 5, 12, '#e9dcc0', 1); for (let n = 0; n < 4; n++) limb([[x - f * 3, y - 8 + n * 3], [x - f * 8, y - 8 + n * 3]], '#e9dcc0', 1.4); }
    if (h === 'jar') S.jar(x + f * 4, y + 14, 0.6 * k); };
  /** 山洞里往外看，洞口在左边 */
  const HOLE = [[18, 246], [10, 190], [22, 120], [52, 74], [104, 52], [160, 56], [208, 86], [232, 140], [236, 196], [228, 246]];
  const caveRock = (n) => { const rock = n ? '#241d30' : '#5d4638', rock2 = n ? '#1b1626' : '#4a372d'; g.beginPath(); g.rect(-1700, -1000, 3900, 1247); HOLE.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = rock; g.fill('evenodd'); limb(HOLE, n ? '#3a3150' : '#8d6c52', 5);
    for (let i = 0; i < 22; i++) { const x = 250 + RN[i] * 420 - (i % 3 === 0 ? 640 : 0), y = -40 + RN[i + 30] * 240; limb([[x, y], [x + 20, y + 9], [x + 46, y + 4]], rock2, 3); } box(-1700, 236, 3900, 1100, n ? '#2c2438' : '#7a5f49'); if (!n) poly([[18, 240], [228, 240], [330, 320], [40, 320]], 'rgba(255,236,190,.22)'); S.rock(338, 248, 1.7, n ? '#352c44' : '#6f5644', n ? '#292236' : '#594436'); };
  const drip = (now) => { const f0 = heldBy(now); return (id, x, y, f, k, c, X, Y) => {
    if (c.hold === 'pour') { put(x + f * 6, y - 2, 1, () => skin(0, 0, 0.95, 0.5), f * -1.9 + Math.PI); for (let n = 0; n < 9; n++) { const u = md(now * 1.4 + n / 9); oval(x + f * (17 + u * 5), y + 4 + u * u * (Y - y + 2), 2.2, 3.6, '#9fd8e4'); } limb([[x + f * 16, y + 3], [x + f * 20, y + 20], [x + f * 22, Y + 3]], 'rgba(159,216,228,.8)', 3.6); return; }
    if (c.arm) { limb([[X + 6, Y - 48], [X + 13, Y - 42], [x, y]], '#a26a44', 8); limb([[lerp(X + 10, x, 0.35), lerp(Y - 44, y, 0.35) - 3], [lerp(X + 10, x, 0.75), lerp(Y - 44, y, 0.75) - 2]], '#d98a72', 3); }
    f0(id, x, y, f, k, c, X, Y); }; };
  const all = (B, s, now) => G.players(B.p, s, now, { after: drip(now) });
  return paint({
    hebron({ s, now, p, B }) { const v = cam(p, now); G.gate(v, now, { time: 'day' }); lens(v, 1, () => { for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const q = RN[i + r * 12]; tiny(lerp(-250, -190, ramp(s, 0, 6)) + i * 30 + r * 11, 248 + r * 9 - 6, 2.5 + q * 0.4, i * 3 + r); } all(B, s, now); if (B.p.oil) { const u = ramp(s, 1.4, 2.4); put(228, 142, 1, () => { g.beginPath(); g.moveTo(-14, -8); g.quadraticCurveTo(-6, 6, 12, 6); g.lineTo(14, -1); g.quadraticCurveTo(2, -4, -4, -14); g.closePath(); g.fillStyle = '#e6cf9c'; g.fill(); }); if (u > 0) { limb([[241, 148], [241, lerp(148, 178, u)]], 'rgba(247,214,120,.95)', 3); glow(241, 180, 46, 0.6 * u); } } }); },
    wallfoot({ s, now, p, B }) { // 山城：岩石上的高墙
      const v = cam(p, now); sky('day', v, now, { sun: [60, 40, 15], hills: ['#a9b596', '#8c9f78'], y: 236 });
      lens(v, 1, () => { poly([[-1600, 1100], [-1600, 262], [60, 262], [150, 214], [214, 150], [250, 118], [1900, 100], [1900, 1100]], '#a88d6c'); poly([[214, 150], [250, 118], [420, 116], [380, 176], [300, 226], [240, 262], [150, 262], [190, 210]], '#bda17c'); for (let n = 0; n < 12; n++) limb([[210 + n * 16, 150 + (n % 4) * 26], [226 + n * 16, 160 + (n % 4) * 26]], '#94795a', 3);
        box(236, 26, 1700, 96, '#d3b586'); for (let x = 236; x < 1000; x += 26) box(x, 14, 15, 13, '#d3b586'); box(236, 30, 1700, 4, '#b3946a'); for (let n = 0; n < 30; n++) box(242 + RN[n] * 300, 42 + RN[n + 40] * 70, 22, 3, 'rgba(96,68,42,.25)', 1); box(290, -8, 46, 130, '#c2a274'); for (const u of [290, 306, 322]) box(u, -18, 11, 11, '#c2a274');
        g.save(); g.beginPath(); g.rect(200, -120, 400, 146); g.clip(); person('jebus', 262, 78, { face: -1, k: 0.62, h1: [24, -86 + Math.sin(now * 5) * 4], nod: 0.2 }); person('jebus', 362, 78, { face: -1, k: 0.6, h1: [20, -70], nod: 0.24 }); g.restore();
        if (B.p.climb) { const u = ramp(s, 1.2, 8), x = lerp(150, 232, u), y = lerp(238, 82, u); person('joab', x, y, { k: 0.72, face: 1, lean: 0.24, h1: [18, -92 + Math.sin(now * 5) * 7], h2: [20, -80 - Math.sin(now * 5) * 7], step: now * 4 }); }
        box(-1600, 258, 3600, 900, '#b8a070'); for (let i = 0; i < 13; i++) soldier(-120 + i * 13, 276 + (i % 3) * 7, 1.7, ['#4f6a86', '#7a5a3f', '#5f7f4a'][i % 3], SKN[i % 3]); all(B, s, now); });
    },
    build({ s, now, p, B }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 120, 16], hills: ['#a8909a', '#8c7f7c'], y: 200 }); lens(v, 0.6, () => G.town(v, 226, { time: 'dawn' })); lens(v, 1, () => { box(-1600, 236, 3600, 1100, '#bfa27c'); for (let r = 0; r < 5; r++) for (let n = -20; n < 30; n++) { const x = n * 36 + (r % 2) * 16; if (x > 330 - r * 34 && x < 520) continue; if (r === 4 && n % 3 === 0) continue; box(x, 214 - r * 24, 34, 22, (n + r) % 3 ? '#d9c197' : '#c9ae82', 2); } for (const [x, w] of [[320, 30], [354, 26], [236, 24]]) box(x, 224, w, 18, '#d2b88c', 2); all(B, s, now); box(306, 232, 24, 15, '#e0caa0', 2); }); },
    fire({ s, now, p, B }) { // 墙根下的火
      const v = cam(p, now); sky('night', v, now, { sun: [60, 30, 9], hills: ['#28305a', '#20274b'], y: 180 });
      lens(v, 1, () => { for (let r = 0; r < 7; r++) for (let n = -14; n < 24; n++) { const x = n * 40 + (r % 2) * 18; if (x > 250 - r * 22 && x < 560 && r > 2) continue; box(x, 208 - r * 28, 38, 26, (n + r) % 3 ? '#4c4a68' : '#434260', 2); } box(-1600, 236, 3600, 1100, '#3a3450'); poly([[60, 240], [330, 240], [420, 330], [-20, 330]], 'rgba(255,170,90,.14)');
        glow(204, 200, 190, 0.5, '255,170,90'); for (const [x, y] of [[84, 250], [120, 245], [160, 243], [276, 250]]) box(x - 26, y - 17, 34, 15, '#6a5a5c', 4); for (const x of [340, 366]) box(x, 220, 30, 20, '#565272', 2);
        blaze(208, 252, 30, 40, now); limb([[186, 254], [230, 250]], '#4a3024', 6); limb([[190, 249], [228, 255]], '#4a3024', 6); all(B, s, now); });
    },
    barley({ s, now, p, B }) { const v = cam(p, now), c = B.p.cut; G.hills(v, now, { time: c ? 'dusk' : 'day', village: 0 }); lens(v, 0.9, () => { if (!c) { troop(280 - ramp(s, 0, 8) * 26, 222, 16, ['#5f7590', '#56698a', '#6a7f98', '#4f627c'], now, { go: 1 }); for (let i = 0; i < 6; i++) tiny(-10 - i * 26 - s * 10, 228 + (i % 2) * 6, 1.7, i); } }); lens(v, 1, () => { S.wheat(60, 350, 244, c ? 26 : 40, now, c ? lerp(60, 230, ramp(s, 0, 8)) : -9999); all(B, s, now); S.wheat(40, 366, 268, c ? 26 : 30, now + 2, c ? lerp(40, 210, ramp(s, 0, 8)) : -9999); if (c) for (const x of [76, 112, 314]) { poly([[x - 12, 262], [x - 6, 236], [x + 6, 236], [x + 12, 262]], '#d8a83e'); limb([[x - 7, 250], [x + 7, 250]], '#8a5a34', 3); } }); },
    cave({ s, now, p, B }) { const v = cam(p, now), late = p.d > 0.5; sky(late ? 'dawn' : 'noon', v, now, { sun: [70, late ? 110 : 40, 15], hills: late ? ['#a8909a', '#8c7f7c'] : ['#c2ab84', '#ac956c'], y: 178 }); const t = G.tone(late ? 'dawn' : 'day');
      lens(v, 0.75, () => { ridge(196, 12, t('#a8996a'), 0.013, 3); for (let i = 0; i < 7; i++) G.block(108 + i * 13, 178 - Math.sin(i * 0.5) * 8 - (i % 2) * 5, 0.44, { t }); poly([[-1500, 400], [-1500, 206], [60, 200], [300, 210], [1900, 204], [1900, 400]], t('#b9a468')); for (let i = 0; i < 9; i++) { const x = 20 + i * 25, y = 214 + (i % 3) * 6; poly([[x - 8, y], [x, y - 10], [x + 8, y]], t('#e6dcc4')); } });
      lens(v, 1, () => { caveRock(0); const w = B.p.wet === 2 ? 1 : B.p.wet ? ramp(s, 3.4, 7) : 0; if (w > 0.02) { oval(98, 246, 26 * w, 5 * w, '#5f4a38'); oval(95, 245, 14 * w, 2.4 * w, 'rgba(170,215,222,.7)'); } if (B.p.lit) S.above(110, 210, 0.7 * ramp(s, 0.5, 3), now); all(B, s, now); });
    },
    camp({ s, now, p, B }) { const v = cam(p, now); sky('night', v, now, { sun: [330, 30, 9], hills: ['#28305a', '#20274b'], y: 176 }); lens(v, 1, () => { box(-1600, 206, 3600, 1100, '#252c50'); for (let n = -9; n < 16; n++) { const x = n * 58 + 16, k = 0.8 + (((n % 2) + 2) % 2) * 0.3; poly([[x - 44 * k, 232], [x, 232 - 64 * k], [x + 44 * k, 232]], n % 3 ? '#565478' : '#6a5670'); poly([[x - 10 * k, 232], [x, 232 - 34 * k], [x + 10 * k, 232]], n % 2 ? '#f2b860' : '#2a2036'); } for (const x of [96, 330]) blaze(x, 240, 22, 34, now + x); all(B, s, now); for (let n = 0; n < 5; n++) limb([[lerp(420, 220, md(now * 0.4 + n / 5)), 120 + n * 14], [lerp(444, 244, md(now * 0.4 + n / 5)), 114 + n * 14]], '#e9d9b8', 2); }); },
    pit({ s, now, p }) { // 坑底往上看：雪落下来，一个人跳下来
      const v = cam(p, now); wash(['#2a2430', '#3a2f38']); lens(v, 1, () => { box(-1600, -900, 3600, 1000, '#c3ccd8'); poly([[-1600, 96], [110, 92], [96, 260], [-1600, 1100]], '#6b594e'); poly([[1900, 96], [300, 92], [318, 260], [1900, 1100]], '#6b594e'); box(-1600, -900, 1712, 994, '#eef2f5'); box(298, -900, 1700, 994, '#eef2f5'); box(110, 92, 190, 170, '#3a2f38'); for (let r = 0; r < 6; r++) for (const e of [0, 1]) limb([[e ? 306 : 78, 108 + r * 26], [e ? 340 : 104, 114 + r * 26]], '#8d7a6a', 4); box(-1600, 250, 3600, 1000, '#544540'); oval(206, 254, 96, 7, '#dfe6ec'); const u = ramp(s, 1, 2.4), y = lerp(70, 252, u * u); person('benaiah', 156, y, { face: 1, k: 0.95, h1: [30, -62], h2: [-14, u < 1 ? -80 : -46], lean: 0.14 }); if (u > 0.2) sword(156 + 28, y - 60, 0.8, 40); G.lion(258, 254, 1.15, { face: -1, now, step: now * 2 }); }); for (let n = 0; n < 70; n++) { const y = md(RN[n] + now * (0.05 + RN[n + 80] * 0.05)) * 340 - 20, x = -120 + RN[n + 200] * 660 + Math.sin(now + n) * 8; oval(x, y, 1.6 + RN[n + 9], 1.6 + RN[n + 9], 'rgba(255,255,255,.85)'); } },
    door({ s, now, p, B }) { const v = cam(p, now); G.front(v, now, { time: 'night', open: 0 }); lens(v, 1, () => all(B, s, now)); },
    names({ s, now, p, B }) { // 名册，一行一个；mark 是乌利亚那一行
      const v = cam(p, now); wash(['#3a2a30', '#5a3f38']); lens(v, 1, () => { box(-1600, -900, 3600, 2300, '#6b4a38'); for (let n = -8; n < 14; n++) limb([[-1600, n * 44], [2000, n * 44 + 6]], '#5d3f30', 2.4); box(98, -400, 212, 1300, 'rgba(30,16,20,.25)'); box(90, -400, 212, 1300, '#efe0bb'); for (const x of [90, 294]) box(x, -400, 8, 1300, '#dcc898');
        for (let n = -14; n < 15; n++) { const y = 20 + n * 19, u = cl(p.row - n + 1); if (u <= 0.01) continue; const w = 70 + RN[n + 40] * 70, hot = B.p.mark && n === 7; for (let q = 0; q < w * u; q += 9) limb([[280 - q, y - 3 + (Math.round(q) % 2) * 2], [275 - q, y + 2]], hot ? '#a83a2f' : '#5a3d33', hot ? 3 : 2.2); }
        glow(90, 40, 300, 0.24, '255,196,110'); });
    },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
