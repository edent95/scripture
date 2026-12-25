// 《历代志上》第 4 章，「讲成故事」的写法：一个抄书的人在一张长名单里停在雅比斯那几行。母亲给他起了一个听着像痛苦的名字；他在界石旁边跪下来，求上帝别叫他受痛苦，上帝答应了。后面的名字照旧抄下去。
// 西缅人灭了原来住户的那一段只画空了的帐篷。演员表的写法见 kings-stage 的 storyboard。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';

const C = (base, cloth, shade, more = {}) => ({ ...base, cloth, top: cloth, shade, ...more });
const JAB = { skin: '#b07850', hair: '#3a241c', sash: '#e0b060' };
const MORE = {
  ...KINGS_FOLK, copyist: C(FOLK.elder, '#7a6f8a', '#5d546c', { hair: '#6a5a4c', beard: '#6a5a4c', sash: '#c9a26a', wrap: '#e0dccb', band: '#5d546c' }),
  mum: C(FOLK.woman2, '#a8637a', '#83495d', { wrap: '#e3bcc6', band: '#83495d' }), mumold: C(FOLK.woman2, '#a8637a', '#83495d', { hair: '#d9d2c4', wrap: '#e3bcc6', band: '#83495d' }),
  jabboy: C(FOLK.child, '#4f8f8a', '#3a6f6b', { ...JAB, gown: 0 }), jabez: C(FOLK.man, '#4f8f8a', '#3a6f6b', { ...JAB, beard: '#3a241c' }),
  bro1: C(FOLK.child, '#c0744a', '#985835', { gown: 0 }), bro2: C(FOLK.child, '#8f9a54', '#707a3f', { gown: 0 }), eld2: C(FOLK.elder, '#7f6a4a', '#614f35', { hair: '#b9b0a4', beard: '#b9b0a4' }), eld3: C(FOLK.elder, '#5f7a86', '#486069', {}),
  potter: C(FOLK.servant, '#b98a5a', '#936b40', { gown: 1, beard: '#2a1c1a' }), weaver: C(FOLK.woman, '#7f9f6a', '#617f4e', { wrap: '#d3dfbf', band: '#617f4e' }), herd: C(FOLK.brother, '#8a6a4a', '#6b5036', { gown: 0, wrap: '#d8c79a', band: '#6b5036' }),
};
const BASE = { desk: {}, page: { row: 0, stop: 0 }, birth: {}, yard: {}, flockhill: {}, gate: {}, field: { t: 0, wide: 0, light: 0 }, craft: {}, pasture: { gone: 0 } };
const SCRIBE = { w: 'copyist', x: 206, y: 240, f: -1, sit: 1, seat: 24, h1: [34, -48], h2: [24, -42], nod: 0.32, lean: 0.14, hold: 'pen' };
const JJ = { w: 'jabez', x: 128, y: 246, f: 1, sit: 1, seat: 15, legs: 'cross' };
const { BEATS, START, paint } = storyboard(BASE, [
  ['一个抄书的人坐在灯下', 'desk', 7, { cx: 190, cy: 150, z: 1.15, cast: { a: SCRIBE } }],
  ['名单上都是犹大支派的人', 'page', 7, { cx: 190, cy: 120, z: 0.95, row: 5 }],
  ['一辈子过完', 'page', 6, { cx: 210, cy: 150, z: 1.7, row: 7 }],
  ['抄到雅比斯，笔停了', 'page', 6, { cx: 186, cy: 172, z: 2, row: 8, stop: 1 }],
  ['雅比斯出生的那一天', 'birth', 7, { cx: 240, cy: 152, z: 1.3, cast: { m: { w: 'mum', x: 272, y: 238, f: -1, sit: 1, seat: 30, lean: 0.3, nod: 0.3, h1: [20, -34], h2: [14, -32] }, n: { w: 'woman', x: 196, y: 242, f: 1, h1: [24, -50], h2: [20, -46] } } }],
  ['她给他起了这个名字', 'birth', 7, { cx: 262, cy: 166, z: 2.2, cast: { m: { lean: 0.08, nod: 0.36, h1: [24, -46], h2: [16, -44], hold: 'babe' }, n: { x: 120, f: -1, h1: undefined, h2: undefined } } }],
  ['从那天起，家里每喊他一次', 'yard', 6, { cx: 262, cy: 150, z: 1.35, cast: { m: { w: 'mum', x: 310, y: 238, f: -1, h1: [20, -82], nod: -0.1 }, j: { w: 'jabboy', x: 214, y: 246, k: 0.56, f: 1, nod: -0.1 } } }],
  ['开饭了，有人在门口喊', 'yard', 8, { cx: 214, cy: 156, z: 1.12, cast: { j: { x: 262, from: 20, y: 246, t: 5, pace: 11, f: 1 }, b1: { w: 'bro1', x: 284, from: 100, y: 242, k: 0.68, t: 4, pace: 10, f: 1 }, b2: { w: 'bro2', x: 236, from: 60, y: 250, k: 0.62, t: 4.4, pace: 11, f: 1 } } }],
  ['他长大了', 'gate', 8, { cx: 170, cy: 150, z: 1.15, cast: { e1: { w: 'elder', x: 84, y: 238, f: 1, sit: 1, seat: 22 }, e2: { w: 'eld2', x: 150, from: 110, y: 246, f: -1, t: 2, h1: [22, -50] }, e3: { w: 'eld3', x: 356, y: 238, f: -1, sit: 1, seat: 22 }, j: { w: 'jabez', x: 230, from: 340, y: 246, f: -1, t: 5 } } }],
  ['然后他们叫他的名字', 'gate', 6, { cx: 154, cy: 160, z: 1.8, cast: { e2: { x: 30, y: 247, f: 1, h1: [24, -56] }, j: { x: 112, y: 238, sit: 1, seat: 22, f: -1, nod: 0.3 }, e1: { x: 74, h1: [26, -44] } } }],
  ['雅比斯的地不大', 'field', 8, { cx: 200, cy: 146, z: 0.95, cast: { j: { w: 'jabez', x: 268, from: 124, y: 248, f: 1, t: 6 } } }],
  ['一天傍晚，干活的人', 'field', 8, { cx: 170, cy: 156, z: 1.25, t: 1, cast: { j: { ...JJ, x: 130, h1: [30, -40], h2: [20, -44], nod: 0.2 } } }],
  ['但愿你一定赐福给我', 'field', 7, { cx: 138, cy: 176, z: 2, t: 1, cast: { j: { ...JJ, h1: [26, -72], h2: [20, -70], nod: -0.3 } } }],
  ['种地的人，谁都会这样求', 'field', 6, { cx: 150, cy: 214, z: 2.8, t: 1, cast: { j: { ...JJ, h1: [35, -26], h2: [33, -24], nod: 0.36, lean: 0.24 } } }],
  ['愿你的手与我同在', 'field', 7, { cx: 160, cy: 130, z: 1.15, t: 1, light: 1, cast: { j: { ...JJ, h1: [28, -40], h2: [22, -42], nod: -0.24 } } }],
  ['最后他说到了那个词', 'field', 7, { cx: 134, cy: 182, z: 2.4, t: 1, light: 0.6, cast: { j: { ...JJ, h1: [16, -62], h2: [13, -58], nod: 0.5, lean: 0.2 } } }],
  ['后来，他的地一直到了坡', 'field', 9, { cx: 214, cy: 140, z: 0.82, t: 0, wide: 1, cast: { j: { w: 'jabez', x: 176, from: 90, y: 250, f: 1, t: 5 } } }, true],
  ['名字还是那个名字', 'yard', 8, { cx: 244, cy: 152, z: 1.3, cast: { m: { w: 'mumold', x: 312, y: 238, f: -1, h1: [22, -78], lean: 0.12 }, j: { w: 'jabez', x: 238, from: 40, y: 246, t: 5, pace: 10, f: 1 } } }],
  ['雅比斯的事一共就这么几行', 'desk', 6, { cx: 172, cy: 178, z: 2, cast: { a: SCRIBE } }],
  ['有一条山谷里住的全是匠人', 'craft', 8, { cx: 200, cy: 152, z: 1.05, cast: { p: { w: 'potter', x: 106, y: 244, f: 1, sit: 1, seat: 22, h1: [30, -36], h2: [26, -38], nod: 0.3 }, w: { w: 'weaver', x: 246, y: 242, f: 1, h1: [28, -66], h2: [24, -54] } } }],
  ['这些人傍晚在地头上', 'craft', 7, { cx: 118, cy: 186, z: 2.3 }],
  ['草不够了，他们赶着羊', 'pasture', 8, { cx: 200, cy: 142, z: 0.92, cast: { h: { w: 'herd', x: 118, from: -30, y: 246, f: 1, h1: [18, -56], hold: 'staff', t: 6 } } }],
  ['那里本来有人住', 'pasture', 9, { cx: 240, cy: 152, z: 1.3, gone: 1, cast: { h: null } }],
  ['抄书的人把这一行抄完', 'desk', 7, { cx: 200, cy: 150, z: 1.4, cast: { a: { ...SCRIBE, hold: undefined, h1: [20, -40], h2: [14, -38], nod: 0.12, lean: 0 } } }],
  ['他把卷子往回翻', 'page', 8, { cx: 150, cy: 186, z: 1.9, row: 9, stop: 2 }],
]);
export { BEATS };

const sets = (K) => {
  const S = bibleStage(K, MORE), G = kingsStage(S), { g } = K, { poly, limb, box, oval, glow, fade, put, lens, cam, wash, blaze, tent } = S;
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
  const flock = (list, now) => { for (const [x, y, k, f, gr] of list) S.sheep(x, y, k, now, '#f2ead9', f, gr); };
  const all = (B, s, now, o = {}) => G.players(B.p, s, now, { after: heldBy(now), ...o });
  /** 一行看不清的字：从右往左写，w 长短；u 写到哪 */
  const line = (x1, y, w, u = 1, c = '#5a3d33') => { for (let q = 0; q < w * u; q += 9) limb([[x1 - q, y - 3 + (Math.round(q) % 2) * 2], [x1 - q - 5, y + 2]], c, 2.2); };
  const stoneAt = (x, y, k = 1) => put(x, y, k, () => { poly([[-13, 0], [-12, -34], [-5, -42], [6, -41], [12, -32], [13, 0]], '#cbb796'); poly([[3, 0], [5, -41], [12, -32], [13, 0]], '#a9936f'); limb([[-7, -26], [4, -27]], '#8f7a58', 2.4); });
  return paint({
    desk({ s, now, p, B }) {
      const v = cam(p, now); G.cottage(v, now, { time: 'night', table: 1, lamp: 1 });
      lens(v, 1, () => { poly([[104, 197], [184, 197], [180, 202], [100, 202]], '#efe0bb'); poly([[100, 201], [112, 201], [108, 236], [96, 232]], '#e2d0a4'); for (let n = 0; n < 6; n++) limb([[112 + n * 11, 199.6], [118 + n * 11, 199.6]], '#6a4a3a', 1.2); oval(98, 236, 9, 4.4, '#d9c295'); all(B, s, now, { after: (id, x, y, f, k, c) => { if (c.hold === 'pen') limb([[x + 1, y + 7], [x + 9, y - 16]], '#7a5030', 2.2); } }); });
    },
    page({ s, now, p, B }) { // 摊开的卷子，一行一行；写到雅比斯停住
      const v = cam(p, now); wash(['#3a2a30', '#5a3f38']); lens(v, 1, () => {
        box(-1600, -900, 3600, 2300, '#6b4a38'); for (let n = -8; n < 14; n++) limb([[-1600, n * 44], [2000, n * 44 + 6]], '#5d3f30', 2.4); box(44, -400, 312, 1300, 'rgba(30,16,20,.25)'); box(36, -400, 312, 1300, '#efe0bb'); for (const x of [36, 340]) box(x, -400, 8, 1300, '#dcc898'); limb([[192, -400], [192, 900]], 'rgba(150,120,80,.35)', 1.4);
        for (let n = 0; n < 17; n++) line(326, -160 + n * 21, 70 + RN[n + 9] * 52); // 右边一栏早就抄好了
        const r = p.row; for (let n = 0; n < 12; n++) { const y = 20 + n * 20, u = cl(r - n), long = n === 8; if (n > 8 || u <= 0.01) continue; line(178, y, long ? 58 : 60 + RN[n + 30] * 60, u, long ? '#7a2f2a' : '#5a3d33'); }
        if (B.p.stop === 2) { for (let n = 0; n < 3; n++) line(178, 200 + n * 20, 104 + n * 5); const q = ramp(s, 1, 7); glow(lerp(178, 60, md3(q)), 180 + Math.min(2, Math.floor(q * 2.99)) * 20, 40, 0.5, '255,214,120'); }
        const n = Math.min(8, Math.floor(r)), hx = B.p.stop === 2 ? lerp(178, 60, md3(ramp(s, 1, 7))) : B.p.stop ? 112 : 178 - (r - n) * 100, hy = B.p.stop === 2 ? 180 + Math.min(2, Math.floor(ramp(s, 1, 7) * 2.99)) * 20 + 12 : 20 + n * 20 + (B.p.stop ? -8 * ramp(s, 1.5, 2.5) : Math.sin(now * 9) * 1.6);
        if (B.p.stop !== 2) limb([[hx, hy], [hx + 34, hy - 54]], '#8a5a34', 4); const X = hx + (B.p.stop === 2 ? 2 : 16), Y = hy + (B.p.stop === 2 ? 6 : -14); poly([[X + 20, Y + 6], [X + 60, Y + 190], [X + 200, Y + 260], [X + 120, Y + 30], [X + 46, Y - 8]], '#7a6f8a'); limb([[X + 30, Y + 22], [X + 62, Y + 2]], '#c9a26a', 6); limb([[X + 38, Y + 8], [X + 12, Y + 2]], '#a8714a', 24); limb([[X + 14, Y - 2], [X, Y]], '#a8714a', 9); limb([[X + 12, Y + 8], [X + 2, Y + 8]], '#9a6340', 8); limb([[X + 18, Y + 16], [X + 6, Y + 16]], '#a8714a', 8);
        glow(60, -20, 330, 0.3, '255,196,110'); });
    },
    birth({ s, now, p, B }) { const v = cam(p, now); G.cottage(v, now, { time: 'night', bed: 1, lamp: 1, fire: 0.7 }); lens(v, 1, () => all(B, s, now)); },
    yard({ s, now, p, B }) { const v = cam(p, now); G.street(v, now, { time: 'day' }); lens(v, 1, () => all(B, s, now)); },
    gate({ s, now, p, B }) { const v = cam(p, now); G.gate(v, now, { time: 'day' }); lens(v, 1, () => all(B, s, now)); },
    field({ s, now, p, B }) { // 两块界石中间的一小块地；wide 地一直到了坡那一边
      const v = cam(p, now), dusk = p.t > 0.5, t = G.tone(dusk ? 'dusk' : 'day'), w = B.p.wide ? ramp(s, 0.6, 4.5) : 0, X0 = 92, X1 = lerp(214, 372, w); G.hills(v, now, { time: dusk ? 'dusk' : 'day', village: 1 });
      const bow = B.p.cast.j; const at = () => { stoneAt(166, 252, 0.92); };
      lens(v, 1, () => { poly([[X0 - 20, 226], [X1 + 14, 226], [X1 + 30, 292], [X0 - 44, 292]], t('#9a7a4a')); for (let r = 0; r < 4; r++) for (let x = X0 - 8 - r * 7; x < X1 + r * 5; x += 9) { const i = Math.abs(Math.round(x * 3 + r * 40)) % 380, y = 230 + r * 11, sw = Math.sin(now * 1.3 + x * 0.04) * 2.6, h = (dusk ? 12 : 16) + RN[i] * 6; if (!dusk || r > 2 || x > 190) { limb([[x, y], [x + sw, y - h]], t(i % 2 ? '#d8a83e' : '#e6bd58'), 2.2); oval(x + sw, y - h - 3, 2, 4.4, t('#f0cf74'), 0.2); } }
        if (dusk) { stoneAt(166, 250); stoneAt(330, 246, 0.8); } else { stoneAt(X0 - 24, 244); stoneAt(X1 + 24, 244); }
        if (p.light > 0.02) S.above(132, 190, 0.85 * p.light, now); all(B, s, now); if (dusk) limb([[-1600, 262], [-1600, 262]], '#000', 0.1); });
    },
    craft({ s, now, p, B }) {
      const v = cam(p, now); G.street(v, now, { time: 'dusk', lit: 1 });
      lens(v, 1, () => { const cloth = (x, w, h, c) => { const q = Math.sin(now * 1.2 + x) * 2.4; poly([[x, 128], [x + w, 128], [x + w + q, 128 + h], [x + q, 128 + h]], c); for (let n = 1; n < 4; n++) limb([[x + (w * n) / 4, 130], [x + (w * n) / 4 + q, 126 + h]], 'rgba(150,130,100,.3)', 1.6); }; limb([[196, 236], [196, 122]], '#5d4030', 4); limb([[330, 236], [330, 122]], '#5d4030', 4); limb([[192, 127], [334, 127]], '#7a5236', 3); cloth(262, 26, 76, '#f1e8d4'); cloth(292, 30, 64, '#e6d9bd'); cloth(202, 24, 70, '#efe2c6');
        for (const [x, k, c] of [[36, 1, '#c2713f'], [62, 0.8, '#a8744a'], [16, 0.7, '#b5663a']]) S.jar(x, 246, k, c); box(126, 226, 30, 20, '#7a5a42', 2); oval(141, 225, 21, 5, '#5a4030'); S.jar(141, 226, 0.72 + Math.sin(now * 2) * 0.02, '#b98a62'); for (let n = 0; n < 2; n++) limb([[133 + n * 9 + Math.sin(now * 7) * 3, 212], [139 + n * 9 + Math.sin(now * 7) * 3, 211]], '#d9b48a', 1.6); all(B, s, now); });
    },
    pasture({ s, now, p, B }) { // 先有人住着，后来只剩帐篷架子和新来的羊
      const v = cam(p, now), go = B.p.gone, u = go ? ramp(s, 2.6, 5) : 0; G.hills(v, now, { time: go ? 'dusk' : 'day', village: 0 });
      lens(v, 1, () => { if (!go) { for (const [x, k] of [[196, 0.6], [292, 0.74], [388, 0.62]]) { tent(x, 228, k, 0, '#6a5a4a', '#524436'); } for (let n = 0; n < 5; n++) oval(306 + Math.sin(now + n) * 4, 184 - n * 14, 4 + n * 2, 4 + n * 2, `rgba(240,236,226,${0.28 - n * 0.05})`); const q = lerp(-60, 60, ramp(s, 0, 6)); flock([[q, 252, 1, 1, 0], [q - 34, 246, 0.95, 1, 0], [q - 62, 254, 1.05, 1, 0], [q + 30, 258, 1.05, 1, 0], [q - 96, 249, 1, 1, 0], [q + 6, 262, 1.1, 1, 0]], now); all(B, s, now); return; }
        for (const [x, k] of [[186, 0.95], [286, 1.15], [386, 0.95]]) put(x, 240, k, () => { limb([[-44, 0], [-20, -44], [6, 0]], '#5a4030', 3.6); limb([[30, 0], [40, -34]], '#5a4030', 3.4); poly([[-50, 2], [-36, -12], [-8, -16], [20, -7], [52, -10], [62, 3]], '#4a3a40'); limb([[-36, -11], [-8, -15], [20, -6]], '#6b5560', 2.4); }); S.jar(236, 250, 0.5, '#a8623a'); limb([[222, 252], [230, 247]], '#a8623a', 4);
        if (u > 0.01) flock([[lerp(-60, 150, u), 256, 1.1, 1, 0.7], [lerp(-110, 224, u), 262, 1.15, 1, 0.8], [lerp(-160, 330, u), 258, 1.1, 1, 0.7], [lerp(-190, 104, u), 264, 1.2, 1, 0.3]], now); });
    },
  });
};
const md3 = (q) => (q >= 1 ? 1 : (q * 3) % 1);
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
