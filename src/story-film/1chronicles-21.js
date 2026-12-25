// 《历代志上》第 21 章，「讲成故事」的写法：和《撒母耳记下》第 24 章同一件事，换成从山顶上打麦子的阿珥楠和他四个儿子那边看：山下的灯少了，天使拿着刀站在天和地中间，王走上来要按足价买他的禾场，火从天上落下来，刀收回去。
// 天使只画成一道光和一把光的刀，不画人形。山顶的禾场是这一章自己画的（和 2samuel-24 的样子对得上），王宫、卧房、城门用 david-stage，演员表用 kings-stage 的 storyboard。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK, HALL } from './david-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';

const C = (base, cloth, shade, more = {}) => ({ ...base, cloth, top: cloth, shade, ...more });
const MORE = {
  ...DAVID_FOLK, ...KINGS_FOLK,
  gad: { ...FOLK.elder, hair: '#8f8478', beard: '#8f8478', cloth: '#8c5a3f', top: '#8c5a3f', shade: '#6d442f', sash: '#d9c49a', wrap: '#e8dcc0', band: '#8c5a3f' },
  ornan: { ...FOLK.elder, hair: '#6a5a4c', beard: '#6a5a4c', cloth: '#b8893c', top: '#b8893c', shade: '#90692a', sash: '#5a4a6a', wrap: undefined, turban: '#7a5a8a' },
  son1: C(FOLK.man, '#7f6a9a', '#61507a', { gown: 0, sash: '#e0c07a' }), son2: C(FOLK.man, '#5f8f7a', '#46705c', { gown: 0, beard: undefined, sash: '#e9dcc0' }), son3: C(FOLK.man, '#c0704a', '#985434', { gown: 0, beard: undefined, sash: '#f0d9a0', hair: '#4a3024' }), son4: C(FOLK.child, '#d9b45a', '#b5913d', { gown: 0, sash: '#7a5a8a' }),
  davidsack: C(FOLK.davidold, '#8f7f66', '#73644e', { crown: 0, sash: '#5f523f', edge: '#a8987c' }), eldersack: C(FOLK.elder, '#857660', '#6a5c49', { sash: '#5a4c3a' }), eldersack2: C(FOLK.elder, '#978870', '#786a54', { sash: '#5a4c3a', hair: '#8a8078', beard: '#8a8078', wrap: '#c9bda2', band: '#786a54' }),
};
const BASE = { floor: { t: 1, angel: 0, sw: 1, lit: 0.5, ox: 0, toss: 0, altar: 0, fire: 0, peek: 1, yoke: 1 }, hall: { shade: 0 }, count: {}, room: { t: 3, kneel: 0 }, road: {}, mourn: {}, plea: { up: 0 }, climb: { t: 1, fire: 0, angel: 0 }, scale: {}, tent: {} };
const KING = { w: 'davidold', x: HALL.seat, y: HALL.dais, f: -1, sit: 1, seat: HALL.sitH, nod: 0.08 };
const WORK = { orn: { w: 'ornan', x: 196, y: 254, f: 1, h1: [30, -54], hold: 'fork' }, s1: { w: 'son1', x: 304, y: 246, f: 1, h1: [28, -40], h2: [22, -34], lean: 0.2, hold: 'fork' }, s2: { w: 'son2', x: 156, y: 244, f: -1, h1: [22, -44], h2: [18, -40], hold: 'basket' }, s3: { w: 'son3', x: 262, y: 240, f: 1, h1: [24, -56] }, s4: { w: 'son4', x: 232, y: 258, k: 0.72, f: -1 } };
const HIDE = { s3: { w: 'son3', x: 16, y: 254, f: 1, sit: 1, seat: 18, lean: 0.5, nod: 0.3, h1: [6, -56] }, s2: { w: 'son2', x: 48, y: 254, f: 1, sit: 1, seat: 18, lean: 0.55, nod: 0.3, h1: [6, -56] }, s1: { w: 'son1', x: 372, y: 262, f: -1, bow: 1 } };
const COME = { orn: { w: 'ornan', x: 236, y: 254, f: -1 }, dav: { w: 'davidsack', x: 178, y: 252, f: 1 }, gd: { w: 'gad', x: 134, y: 250, f: 1 }, el: { w: 'eldersack', x: 100, y: 248, f: 1 } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['有一块打麦子的平地', 'floor', 8, { cx: 214, cy: 142, z: 0.85, cast: WORK }],
  ['麦子往上一扬', 'floor', 7, { cx: 214, cy: 164, z: 1.9, toss: 1, cast: { orn: { h1: [28, -74], h2: [20, -58] } } }],
  ['他们是耶布斯人', 'floor', 7, { cx: 96, cy: 140, z: 1.15, toss: 0, cast: { orn: { x: 150, f: -1, h1: [18, -46], h2: undefined, hold: undefined }, s2: { x: 204, f: 1 } } }],
  ['撒旦起来攻击以色列', 'hall', 8, { cx: 290, cy: 140, z: 1.35, shade: 1, cast: { dav: { ...KING, nod: 0.24, h1: [16, -58] } } }],
  ['元帅约押不肯', 'hall', 7, { cx: 232, cy: 150, z: 1.4, cast: { dav: KING, joa: { w: 'joab', x: 206, from: 120, y: 244, f: 1, h1: [32, -56], h2: [24, -48] } } }, true],
  ['王的话胜过了约押', 'hall', 7, { cx: 232, cy: 148, z: 1.05, cast: { dav: { h1: [38, -64], lean: 0.12 }, joa: { x: 60, d: 1.6, nod: 0.36, f: -1, h1: undefined, h2: undefined } } }],
  ['看见一队人带着驴子', 'count', 8, { cx: 200, cy: 154, z: 1.12, cast: { joa: { w: 'joab', x: 30, y: 246, f: 1 }, scr: { w: 'hushai', x: 116, y: 248, f: 1, nod: 0.24, h1: [28, -52], h2: [22, -46], hold: 'shard' }, m1: { w: 'man', x: 172, y: 246, f: -1 }, m2: { w: 'brother2', x: 202, y: 246, f: -1 }, m3: { w: 'simeon', x: 232, y: 246, f: -1 }, m4: { w: 'servant', x: 262, y: 246, f: -1 }, m5: { w: 'man2', x: 292, y: 246, f: -1 }, m6: { w: 'elder', x: 322, y: 246, f: -1 } } }],
  ['会来数我们吗', 'floor', 7, { cx: 158, cy: 182, z: 2.2, cast: { orn: { w: 'ornan', x: 142, y: 254, f: 1, h1: [26, -48], nod: 0.2 }, s4: { w: 'son4', x: 184, y: 256, k: 0.72, f: -1, nod: -0.22 }, s2: { w: 'son2', x: 268, y: 246, f: 1, h1: [28, -44], hold: 'fork' } } }],
  ['约押带着数目回来了', 'hall', 7, { cx: 246, cy: 164, z: 1.5, cast: { dav: { ...KING, h1: [34, -52] }, joa: { w: 'joab', x: 212, from: 110, y: 244, f: 1, h1: [26, -48], h2: [20, -44], hold: 'bag', carry: 1, nod: 0.3 } } }],
  ['大卫怕了起来', 'room', 7, { cx: 226, cy: 168, z: 1.6, kneel: 1, cast: { dav: { w: 'davidold', x: 214, y: 244, f: -1, sit: 1, seat: 12, lean: 0.28, nod: 0.36, h1: [26, -34], h2: [22, -30] } } }],
  ['要他从三样里选一样', 'room', 7, { cx: 200, cy: 152, z: 1.3, t: 0, cast: { dav: { w: 'davidold', x: 268, y: 244, f: -1, nod: 0.16 }, gd: { w: 'gad', x: 146, from: 60, y: 244, f: 1, h1: [26, -76], hold: 'three' } } }, true],
  ['我非常为难', 'room', 8, { cx: 258, cy: 152, z: 2.1, t: 0, cast: { dav: { h1: [32, -54], h2: [24, -60], nod: 0.3 }, gd: { h1: undefined, hold: undefined } } }],
  ['往城里去的路忽然空了', 'road', 7, { cx: 214, cy: 156, z: 0.95 }],
  ['山下的灯怎么少了', 'floor', 8, { cx: 96, cy: 150, z: 1.25, t: 3, lit: 0.08, cast: { s1: { w: 'son1', x: 140, y: 252, f: -1, h1: [32, -64] }, orn: { w: 'ornan', x: 182, y: 254, f: -1, nod: 0.06 } } }, { lit: 0.62 }],
  ['风把哭声送了上来', 'mourn', 7, { cx: 200, cy: 160, z: 1.35 }],
  ['以色列倒下了七万人', 'floor', 8, { cx: 40, cy: 146, z: 1.7, t: 3, lit: 0.03, cast: {} }, { lit: 0.1 }],
  ['父子五个照旧打麦子', 'floor', 7, { cx: 240, cy: 158, z: 1.2, cast: { ...WORK, orn: { w: 'ornan', x: 186, y: 254, f: 1, nod: 0.3, h1: [22, -40] } } }, true],
  ['牛拖着打谷的木板', 'floor', 7, { cx: 236, cy: 176, z: 1.5, ox: 1, cast: { orn: { w: 'ornan', x: 160, y: 256, f: 1, go: 1, pace: 4, h1: [24, -50], hold: 'goad' }, s4: { w: 'son4', x: 96, y: 254, k: 0.72, f: 1, h1: [20, -40] }, s2: { w: 'son2', x: 54, y: 250, f: 1, h1: [26, -44], hold: 'fork' }, s3: { x: 24, y: 252 }, s1: { x: 452, y: 252, f: -1, lean: 0.1 } } }],
  ['牛忽然不肯走了', 'floor', 5, { cx: 290, cy: 188, z: 2.4, ox: 1, stop: 1, angel: 0.35, cast: { orn: { go: 0 } } }],
  ['阿珥楠转过身来', 'floor', 7, { cx: 146, cy: 146, z: 1.25, angel: 1, stop: 1, cast: { orn: { f: -1, lean: -0.1 }, s4: null, s2: null, s3: null, s1: null } }],
  ['手里拿着出了鞘的刀', 'floor', 8, { cx: 40, cy: 112, z: 0.95 }],
  ['四个儿子都不见了', 'floor', 7, { cx: 206, cy: 168, z: 0.95, cast: { ...HIDE, orn: { f: 1 } } }],
  ['只有他还站着', 'floor', 7, { cx: 148, cy: 160, z: 1.5, cast: { orn: { f: -1 } } }],
  ['已经对天使说了', 'floor', 7, { cx: 40, cy: 96, z: 1.35 }],
  ['大卫也看见了', 'plea', 7, { cx: 206, cy: 142, z: 0.92, cast: { dav: { w: 'davidsack', x: 206, y: 246, f: 1, bow: 1 }, e1: { w: 'eldersack', x: 132, y: 244, f: 1, bow: 1 }, e2: { w: 'eldersack2', x: 74, y: 248, f: 1, bow: 1 }, e3: { w: 'eldersack', x: 20, y: 244, f: 1, bow: 1 } } }],
  ['犯了罪、做了大恶的是我', 'plea', 7, { cx: 226, cy: 184, z: 2.1, cast: { dav: { bow: 0, sit: 1, seat: 12, h1: [18, -58], h2: [14, -52], nod: 0.2 } } }],
  ['愿你的手攻击我和我的父家', 'plea', 7, { cx: 230, cy: 150, z: 1.35, cast: { dav: { h1: [30, -78], h2: [22, -82], nod: -0.24 } } }],
  ['叫大卫上山', 'climb', 7, { cx: 200, cy: 148, z: 1.1, angel: 1, cast: { dav: { w: 'davidsack', x: 214, from: 70, y: 219, fromY: 259, t: 7, f: 1, lean: 0.2, pace: 4 }, gd: { w: 'gad', x: 262, from: 118, y: 204, fromY: 246, t: 7, f: 1, lean: 0.2, pace: 4 }, el: { w: 'eldersack', x: 164, from: 20, y: 233, fromY: 272, t: 7, f: 1, lean: 0.2, pace: 4 } } }],
  ['露出一只眼睛', 'floor', 6, { cx: 392, cy: 206, z: 2.9, angel: 1, cast: { s1: HIDE.s1 } }],
  ['走在前面的是个老人', 'floor', 7, { cx: 140, cy: 156, z: 1.25, angel: 1, cast: { ...COME, ...HIDE, orn: { ...COME.orn, x: 272 }, dav: { ...COME.dav, x: 172, from: 6, t: 5 }, gd: { ...COME.gd, from: -40, t: 5 }, el: { ...COME.el, from: -76, t: 5 } } }],
  ['一边是拿刀的天使，一边是王', 'floor', 7, { cx: 176, cy: 148, z: 1.08, cast: { orn: { x: 262, bow: 1 } } }],
  ['把这禾场的地方让给我', 'floor', 7, { cx: 202, cy: 162, z: 2, angel: 1, cast: { dav: { x: 178, h1: [32, -54] }, orn: { x: 246, bow: 0 } } }],
  ['好使瘟疫从百姓身上止住', 'floor', 6, { cx: 92, cy: 136, z: 1.1, cast: { dav: { f: -1, h1: [34, -66] } } }],
  ['足价？', 'floor', 6, { cx: 242, cy: 160, z: 2.5, cast: { dav: { f: 1, h1: undefined }, orn: { nod: -0.08, h1: [14, -56] } } }],
  ['你拿去吧', 'floor', 7, { cx: 292, cy: 170, z: 1.35, cast: { orn: { x: 256, f: 1, h1: [36, -62], h2: [-28, -58] } } }],
  ['我一定要按足价买', 'floor', 7, { cx: 196, cy: 160, z: 2.1, cast: { orn: { x: 246, f: -1, h1: undefined, h2: undefined }, dav: { h1: [28, -64], h2: undefined, nod: 0.12 } } }],
  ['秤拿来了，金子放了上去', 'scale', 7, { cx: 200, cy: 146, z: 1.1 }],
  ['从麦堆里爬出来', 'floor', 7, { cx: 330, cy: 192, z: 1.9, peek: 0, cast: { s4: { w: 'son4', x: 318, from: 392, y: 256, k: 0.72, f: -1, t: 3, straw: 1, h1: [14, -50] }, orn: { w: 'ornan', x: 272, y: 254, f: 1, h1: [24, -50], h2: [20, -46], hold: 'gold' } } }],
  ['大卫自己搬石头', 'floor', 8, { cx: 196, cy: 166, z: 1.45, altar: 1, yoke: 0, angel: 1, peek: 0, cast: { ...HIDE, dav: { w: 'davidsack', x: 172, from: 96, y: 254, t: 5, pace: 4, carry: 1, h1: [30, -46], h2: [26, -42], lean: 0.24, hold: 'stone' }, gd: { w: 'gad', x: 104, y: 248, f: 1 }, orn: { w: 'ornan', x: 316, y: 254, f: -1 }, s4: { w: 'son4', x: 344, y: 258, k: 0.72, f: -1 }, s1: { w: 'son1', x: 376, y: 252, f: -1 } } }, { altar: 0 }],
  ['大卫站在坛前', 'floor', 6, { cx: 200, cy: 150, z: 1.2, cast: { dav: { x: 160, h1: [26, -80], h2: [18, -84], lean: 0, nod: -0.2, hold: undefined } } }],
  ['火从天上降下来', 'floor', 7, { cx: 220, cy: 120, z: 0.9, fire: 1, fall: 1, cast: { orn: { nod: -0.2, h1: [14, -74] }, s4: { h1: [16, -76], f: -1 } } }],
  ['使者就把刀收回鞘里', 'floor', 8, { cx: 74, cy: 108, z: 1.15, sw: 0 }],
  ['两个儿子慢慢站了起来', 'floor', 7, { cx: 54, cy: 180, z: 1.8, angel: 0, cast: { s2: { sit: 0, lean: 0, nod: 0, h1: undefined, y: 250 }, s3: { sit: 0, lean: 0, nod: -0.05, h1: undefined, y: 250, d: 0.8 }, gd: null } }],
  ['都在基遍的山上', 'tent', 7, { cx: 236, cy: 144, z: 0.95 }],
  ['继续献祭', 'floor', 7, { cx: 214, cy: 156, z: 1.3, t: 2, altar: 1, fire: 0.8, yoke: 0, peek: 0, cast: { dav: { w: 'davidsack', x: 162, y: 254, f: 1, sit: 1, seat: 12, nod: 0.3, h1: [28, -44], h2: [24, -40] }, gd: { w: 'gad', x: 104, y: 250, f: 1, nod: 0.16 } } }],
  ['天黑的时候，阿珥楠带着儿子们', 'climb', 8, { cx: 196, cy: 152, z: 1.1, t: 3, cast: { orn: { w: 'ornan', x: 120, from: 230, y: 245, fromY: 214, t: 8, f: -1, pace: 4, h1: [22, -48], h2: [18, -44], hold: 'gold', carry: 1 }, s1: { w: 'son1', x: 172, from: 282, y: 231, fromY: 199, t: 8, pace: 4 }, s2: { w: 'son2', x: 216, from: 326, y: 218, fromY: 187, t: 8, pace: 4 }, s3: { w: 'son3', x: 258, from: 366, y: 206, fromY: 176, t: 8, pace: 4 }, s4: { w: 'son4', x: 296, from: 404, y: 195, fromY: 165, k: 0.72, t: 8, pace: 5 } } }],
  ['山下的窗子，又有灯了', 'floor', 7, { cx: 40, cy: 146, z: 1.6, t: 3, lit: 0.65, cast: {} }, { lit: 0.05 }],
  ['小儿子回头看', 'climb', 7, { cx: 250, cy: 150, z: 1.4, t: 3, fire: 1, cast: { s4: { w: 'son4', x: 196, y: 224, k: 0.72, f: 1, nod: -0.24 }, s3: { w: 'son3', x: 130, y: 242, f: -1 } } }],
  ['不会再打麦子了', 'floor', 8, { cx: 226, cy: 146, z: 0.9, t: 3, altar: 1, fire: 0.7, yoke: 0, ox: 2, peek: 0, lit: 0.6, cast: {} }],
]);
export { BEATS };

const sets = (K) => {
  const S = bibleStage(K, MORE), G = kingsStage(S), { g } = K, { poly, limb, box, oval, glow, fade, put, lens, cam, person, blaze } = S, md = (x) => ((x % 1) + 1) % 1, TIME = ['dawn', 'day', 'dusk', 'night'];
  const held = (now) => (id, x, y, f, k, c, X, Y) => {
    const h = c.hold; if (c.straw) for (let n = 0; n < 9; n++) { const a = (RN[n] - 0.5) * 22, b = RN[n + 9] * 16; limb([[X + a, Y - 74 - b * 0.6], [X + a + 8, Y - 80 - b]], '#ecce7c', 1.8); } if (!h) return;
    if (h === 'fork') { const a = [x - f * 14, y + 34], b = [x + f * 20, y - 34]; limb([a, b], '#8a5a34', 2.8); for (const u of [-5, 0, 5]) limb([b, [b[0] + f * 9 + u * 0.7, b[1] - 14 + u * f * 0.7]], '#8a5a34', 2.2); }
    if (h === 'goad') limb([[x - f * 6, y + 12], [x + f * 44, y - 24]], '#8a5a34', 2.6);
    if (h === 'basket') { poly([[x - 16, y - 8], [x + 16, y - 8], [x + 11, y + 9], [x - 11, y + 9]], '#a8783f'); oval(x, y - 8, 16, 5, '#ecce7c'); }
    if (h === 'shard') { poly([[x - 11, y - 9], [x + 8, y - 13], [x + 13, y + 2], [x - 4, y + 7]], '#c9835a'); for (let n = 0; n < 5; n++) limb([[x - 6 + n * 3.4, y - 7], [x - 7 + n * 3.4, y + 1]], '#5a2f20', 1); }
    if (h === 'bag') { poly([[x - 18, y + 12], [x - 20, y - 8], [x - 6, y - 20], [x + 8, y - 20], [x + 20, y - 6], [x + 18, y + 12]], '#a98658'); limb([[x - 7, y - 18], [x + 9, y - 18]], '#6b4a30', 3.6); }
    if (h === 'gold') { poly([[x - 12, y + 9], [x - 14, y - 3], [x - 5, y - 11], [x + 6, y - 11], [x + 14, y - 2], [x + 12, y + 9]], '#8a4a3a'); limb([[x - 6, y - 10], [x + 7, y - 10]], '#f0b451', 3); for (const u of [-3, 3, 0]) oval(x + u, y - 14 - (u ? 0 : 2), 3, 2.4, '#f6cf66'); glow(x, y - 12, 18, 0.5); }
    if (h === 'three') for (let n = 0; n < 3; n++) limb([[x, y - 1], [x - f * 2 + f * n * 5, y - 14 + Math.abs(n - 1) * 1.6]], '#a8714a', 3);
    if (h === 'stone') S.rock(x + f * 3, y + 10, 0.56, '#b39d86', '#8c7a68');
  };
  const all = (B, s, now, o = {}) => G.players(B.p, s, now, { after: held(now), ...o });
  const ox = (x, y, k, now, { face = 1, c = '#b98a5c', yoke = 1, go = 0, up = 0 } = {}) => put(x, y, k, () => { const d = '#94693f'; [[-24, d], [17, d], [-17, c], [24, c]].forEach(([u, q], i) => { const w = go ? Math.sin(now * 3.4 + i * 1.6) * 5 : 0; limb([[u, -26], [u + w, -4]], q, 7); limb([[u + w, -2], [u + w + 2, -2]], '#4a3a3a', 5); }); oval(0, -38, 34, 16, c); oval(18, -46, 16, 12, c); limb([[-32, -44], [-39, -22 + Math.sin(now * 1.4) * 3]], d, 3); const hy = Math.sin(now * 0.9) * 1.6 - up * 10; oval(42, -42 + hy, 11, 9, c); oval(50, -37 + hy - up * 3, 6, 5, '#d8b48c'); limb([[36, -50 + hy], [32, -62 + hy], [38, -68 + hy]], '#efe2c8', 3.4); limb([[43, -51 + hy], [48, -62 + hy], [44, -69 + hy]], '#efe2c8', 3.4); if (yoke) { box(18, -62, 9, 20, '#7a5030', 2); limb([[14, -60], [32, -60]], '#7a5030', 6); } }, 0, face);
  const sledge = (x, y, k = 1) => put(x, y, k, () => { poly([[-34, 0], [-30, -8], [30, -8], [42, -18], [46, -14], [34, 0]], '#8a5a38'); limb([[-26, -4], [30, -4]], '#6b4530', 1.6); for (let n = 0; n < 7; n++) limb([[-28 + n * 9, 0], [-28 + n * 9, 3]], '#4a4a52', 3); });
  const heap = (x, y, k, t) => put(x, y, k, () => { poly([[-52, 0], [-34, -20], [-10, -36], [8, -38], [30, -24], [52, 0]], t('#e0b852')); poly([[8, -38], [30, -24], [52, 0], [14, 0]], t('#c89c3e')); for (let n = 0; n < 12; n++) limb([[-36 + n * 6, -6 - (n % 4) * 6], [-31 + n * 6, -9 - (n % 4) * 6]], t('#f0d47e'), 1.6); });
  /** 天使：一道停在天和地中间的光，和一把往左伸向城的光的刀；sw 1 伸着 → 0 收回去 */
  const angel = (x, y, a, now, sw = 1) => { if (a <= 0.01) return; const w = 1 + 0.06 * Math.sin(now * 1.1); g.save(); g.translate(x, y - 78); g.scale(0.42 * w, 1.1); glow(0, 0, 130, 0.95 * a, '232,240,255'); g.restore(); g.save(); g.translate(x, y - 78); g.scale(0.13, 0.9); glow(0, 0, 120, a, '255,255,255'); g.restore(); glow(x, y - 70, 150, 0.35 * a, '226,236,255');
    fade(a, () => { const L = lerp(6, 178, sw), p = (u, v) => [x - 12 - u * 0.95 - v * 0.31, y - 92 + u * 0.31 - v * 0.95]; g.save(); const [mx, my] = p(L * 0.55, 0); g.translate(mx, my); g.rotate(-0.32 + Math.PI); g.scale(1, 0.16); glow(0, 0, Math.max(10, L * 0.72), 0.8, '236,242,255'); g.restore(); if (sw > 0.04) { poly([p(0, 5), p(L - 16, 4), p(L, 0), p(L - 16, -4), p(0, -5)], '#ffffff'); limb([p(4, 0), p(L - 14, 0)], '#c9d8f2', 1.4); } limb([p(0, 13), p(0, -13)], '#ffe9b0', 5); limb([p(0, 0), p(-15, 0)], '#ffe9b0', 5); });
    for (let n = 0; n < 16; n++) { const u = md(now * 0.1 + RN[n]); oval(x + (RN[n + 20] - 0.5) * 70, y - 210 + u * 190, 1.3, 1.3, `rgba(244,248,255,${0.8 * a * Math.sin(Math.PI * u)})`); } };
  const wall = (t) => { for (let r = 0; r < 3; r++) for (let n = 0; n < 5; n++) if (!(r === 2 && (n === 0 || n === 4))) box(-14 + n * 19 + (r % 2) * 6, 246 - r * 12, 18, 11.4, t(['#a8927a', '#b9a388', '#968069'][(n + r * 2) % 3]), 4); };
  const floor = ({ s, now, p, B }) => {
    const time = TIME[B.p.t], v = cam(p, now), t = G.tone(time), n = time === 'night', dk = time === 'dusk'; S.sky(time, v, now, { sun: n ? [330, 30, 10] : dk ? [80, 124, 18] : [330, 44, 15], hills: n ? ['#28305a', '#20274b'] : dk ? ['#8a5a74', '#6d4a66'] : ['#a9b596', '#8c9f78'], y: 186 });
    lens(v, 0.6, () => G.town(v, 214, { time, lit: n ? p.lit : 0 }));
    lens(v, 1, () => {
      const run = B.p.ox === 1 && !B.p.stop; poly([[-1500, 262], [-60, 252], [30, 230], [1900, 224], [1900, 1100], [-1500, 1100]], t('#c4a474')); oval(250, 250, 236, 20, t('#dcc496')); for (let q = 0; q < 12; q++) { const a = q * 0.56; S.rock(250 + Math.cos(a) * 240, 250 + Math.sin(a) * 20 + 3, 0.26, t('#b8a184'), t('#93806a')); } for (let q = 0; q < 46; q++) { const x = 50 + RN[q] * 390, y = 238 + RN[q + 40] * 24; limb([[x, y], [x + 7, y - 1.6]], t('#ecce7c'), 1.6); }
      angel(112, 178, p.angel, now, p.sw);
      if (B.p.ox !== 2 && !(p.altar > 0.5)) { if (B.p.ox === 1) { const X = run ? 262 + s * 5 : 302; ox(X + 34, 240, 0.95, now + 2, { c: '#8f6a50', go: run, up: B.p.stop ? 1 : 0 }); limb([[X - 40, 244], [X + 26, 200]], '#7a5030', 2.4); sledge(X - 62, 256, 0.95); ox(X + 20, 254, 1, now, { go: run, up: B.p.stop ? 1 : 0 }); } else if (!n) { ox(352, 238, 0.9, now + 2, { face: -1, c: '#8f6a50' }); sledge(416, 262, 0.85); } }
      if (!B.p.peek) heap(430, 240, 1.1, t); const L = B.p.cast, back = ['s2', 's3'].filter((i) => L[i]?.sit || (L[i] && B.p.was?.[i]?.sit));
      if (B.p.peek) { if (!L.s4 && p.angel > 0.2) { g.save(); g.beginPath(); g.rect(340, 100, 120, 118); g.clip(); person('son4', 408, 277, { k: 0.72, face: -1, nod: 0.05 }); for (let q = 0; q < 7; q++) limb([[401 + q * 2.6, 197 + (q % 3) * 2], [406 + q * 2.6, 189 + (q % 2) * 3]], '#ecce7c', 1.6); g.restore(); } heap(410, 252, 1.12, t); }
      if (back.length) all(B, s, now, { only: back }); wall(t);
      if (p.altar > 0.02) { const u = p.altar; put(0, 0, 1, () => { g.save(); g.beginPath(); g.rect(180, 254 - 62 * u, 120, 70 * u); g.clip(); S.altar(236, 254, 1.25, now, 0); g.restore(); }); if (u > 0.9) { for (let q = 0; q < 4; q++) limb([[214 + q * 4, 206 - q * 3], [256 - q * 3, 204 - q * 3]], ['#8a5a38', '#6b4530'][q % 2], 5); const f = B.p.fall ? ramp(s, 1.2, 1.7) : 1; if (p.fire > 0.02 && f > 0) blaze(236, 200, 46, 52 * p.fire * f, now, 1); if (B.p.fall) { const d = ramp(s, 0.5, 1.4), o = 1 - ramp(s, 3, 5.5); if (d > 0 && o > 0.02) { g.save(); g.translate(236, lerp(-240, 60, d)); g.scale(0.16, 1.5); glow(0, 0, 130, o, '255,210,120'); g.restore(); for (let q = 0; q < 5; q++) fade(o, () => blaze(236 + Math.sin(q * 2 + now * 3) * 6, lerp(-260, 196 - q * 46, d), 24, 60, now + q, 0.8)); } } if (p.fire > 0.05) for (let q = 0; q < 14; q++) { const w = md(now * 0.09 + q / 14); oval(236 + Math.sin(w * 7 + q) * (3 + w * 13), 170 - w * 230, 7 + w * 18, 8 + w * 16, `rgba(240,232,222,${0.36 * p.fire * (1 - w)})`); } } }
      all(B, s, now, { skip: back });
      if (p.toss > 0.05) for (let q = 0; q < 60; q++) { const w = md(now * 0.45 + RN[q]), grain = q % 3 === 0; if (grain) oval(232 + (RN[q + 60] - 0.5) * 30 - w * 8, 160 + (w * w * 1.5 - w * 0.8) * 90, 2.2, 1.6, `rgba(232,186,84,${p.toss})`); else oval(236 - w * (120 + RN[q + 60] * 90), 150 + (RN[q + 90] - 0.7) * 60 * w - Math.sin(w * 3) * 12, 2.6, 1.1, `rgba(255,240,196,${p.toss * (1 - w) * 0.95})`, w * 9); }
    });
  };
  const PY = (x) => lerp(272, 178, cl((x - 20) / 320));
  return paint({
    floor,
    hall({ s, now, p, B }) { const v = cam(p, now); G.hall(v, now, { time: p.shade > 0.5 ? 'dusk' : 'day' }); lens(v, 1, () => { all(B, s, now); if (p.shade > 0.02) { const a = ramp(s, 0.6, 6) * p.shade; g.save(); g.translate(470 - 40 * a, 60); g.scale(1, 1.5); glow(0, 0, 230, 0.85 * a, '18,8,26'); g.restore(); glow(400, 250, 150, 0.7 * a, '18,8,26'); glow(380, 20, 150, 0.6 * a, '18,8,26'); } }); },
    count({ s, now, p, B }) { const v = cam(p, now); G.street(v, now, { time: 'day' }); lens(v, 1, () => { S.donkey(-30, 248, 1.1, now, { load: 1 }); all(B, s, now); }); },
    room({ s, now, p, B }) { const v = cam(p, now), n = B.p.kneel; G.chamber(v, now, { time: n ? 'night' : 'dawn', lamp: n ? 1 : 0 }); lens(v, 1, () => { all(B, s, now); if (n) { poly([[146, 246], [144, 226], [158, 214], [174, 214], [188, 228], [186, 246]], '#a98658'); limb([[157, 216], [175, 216]], '#6b4a30', 3.6); } }); },
    road({ now, p }) { const v = cam(p, now); G.gate(v, now, { time: 'day', open: 0.35 }); lens(v, 1, () => { put(96, 250, 1, () => { box(-24, -14, 44, 12, '#8a5a38', 2); for (const u of [-15, 12]) { oval(u, -4, 8, 8, '#5a3a28'); oval(u, -4, 4, 4, '#a8784a'); } limb([[20, -8], [52, 0]], '#7a5030', 3); }); for (let n = 0; n < 5; n++) { const x = -160 + md(n * 0.21 + now * 0.03) * 800; oval(x, 254 + (n % 3) * 8 - Math.abs(Math.sin(now * 3 + n)) * 5, 5, 3.6, '#8a7450'); } S.dust(262, now, 0.22); }); },
    mourn({ now, p }) { const v = cam(p, now); G.street(v, now, { time: 'dusk', lit: 0 }); lens(v, 1, () => [['woman', 110, 1], ['elder', 152, 1], ['woman2', 236, -1], ['man', 284, -1]].forEach(([w, x, f], n) => person(w, x, 250, { sit: 1, seat: 12, face: f, lean: 0.24, nod: 0.46, breath: 0.6 * Math.sin(now * 2.6 + n), h1: n % 2 ? [24, -16] : [17, -56], h2: n % 2 ? null : [14, -52] }))); },
    plea({ s, now, p, B }) { const v = cam(p, now); G.front(v, now, { time: 'dawn' }); lens(v, 0.8, () => angel(380, 150, 1, now, 1)); lens(v, 1, () => all(B, s, now)); },
    climb({ s, now, p, B }) { const time = TIME[B.p.t], n = time === 'night', v = cam(p, now), t = G.tone(time); S.sky(time, v, now, { sun: n ? [90, 30, 10] : [90, 44, 15], hills: n ? ['#28305a', '#20274b'] : ['#a9b596', '#8c9f78'], y: 214 }); lens(v, 0.6, () => G.town(v, 236, { time, lit: n ? 0.6 : 0 })); lens(v, 1, () => { if (p.angel > 0.1) angel(330, 128, 1, now, 1); if (p.fire > 0.05) { glow(352, 160, 130, 0.6); S.altar(352, 180, 0.6, now, 26); }
      poly([[-900, 330], [-60, 292], [20, 272], [340, 178], [420, 150], [1900, 140], [1900, 1100], [-900, 1100]], t('#a98a66')); poly([[-60, 306], [20, 284], [340, 190], [420, 162], [1900, 152], [1900, 1100], [-60, 1100]], t('#957854')); for (const x of [90, 300, 390]) S.bush(x, PY(x) + 24, 0.6, t('#8a9a5c')); all(B, s, now); }); },
    scale({ s, now, p }) { // 秤：一边是秤砣，一边放金子
      const v = cam(p, now), q = ramp(s, 1, 5), a = lerp(0.2, 0, q); S.wash(['#e7d0a0', '#d9bd86', '#c4a474']); lens(v, 1, () => { box(-1600, 232, 3600, 900, '#b08c5c'); for (let n = 0; n < 40; n++) { const x = -200 + RN[n] * 800, y = 238 + RN[n + 40] * 60; limb([[x, y], [x + 12, y - 2]], '#ecce7c', 2); } limb([[200, 252], [200, 62]], '#6b4530', 9); limb([[164, 254], [236, 254]], '#6b4530', 10); oval(200, 60, 8, 8, '#f0b451');
        const e = (d) => [200 + d * Math.cos(a) * 112, 70 + (d > 0 ? -1 : 1) * Math.sin(a) * 112]; limb([e(-1), e(1)], '#a8743a', 7); for (const d of [-1, 1]) { const [x, y] = e(d); limb([[x - 40, y + 104], [x, y], [x + 40, y + 104]], '#c9a26a', 2.4); poly([[x - 48, y + 102], [x + 48, y + 102], [x + 34, y + 120], [x - 34, y + 120]], '#b8743a'); limb([[x - 48, y + 102], [x + 48, y + 102]], '#e0a860', 4); if (d < 0) { box(x - 26, y + 76, 24, 26, '#6f6a70', 4); box(x + 2, y + 68, 28, 34, '#5a565e', 4); } else for (let n = 0; n < 12; n++) { const f = cl(q * 13 - n), r = Math.floor(n / 5), i = n % 5; if (f > 0) { const px = x - 30 + i * 14 + r * 7, py = lerp(y - 40, y + 96 - r * 10, f); fade(f, () => { poly([[px - 8, py + 6], [px - 5, py - 4], [px + 7, py - 4], [px + 10, py + 6]], n % 2 ? '#f0b451' : '#f8cf6a'); limb([[px - 4, py - 3], [px + 6, py - 3]], '#fff0b8', 1.6); }); } } if (d > 0) glow(x, y + 88, 70, 0.5 * q); }
        const hx = 344, hy = 66 + 40 * Math.sin(now * 1.6) * (1 - q); poly([[460, 60], [460, 130], [372, hy + 26], [368, hy + 4]], '#8f7f66'); oval(362, hy + 14, 13, 11, '#a8714a'); limb([[358, hy + 18], [hx, hy + 30]], '#a8714a', 7); });
    },
    tent({ now, p }) { const v = cam(p, now); G.tentyard(v, now, { time: 'dawn', fire: 0.4 }); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
