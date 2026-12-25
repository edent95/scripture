// 《创世记》第 38 章，「讲成故事」的写法：他玛等一句没有兑现的话，等到自己走上路口；三样东西替她说了话。
// 画得克制：同房只画递过去的东西和暗下来的天，不画火刑。犹大的印（蓝石头、金绳子）和杖从头跟到尾。人物长相在 bible-stage.js 的 FOLK，他玛和犹大的三个儿子写在这里。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BROTHERS, COAT_OLD as DIM, EGYPT_FOLK } from './egypt-stage.js';
import { RN, chain } from './people.js';

const VEIL = '#d9b7a0', VEIL2 = '#b98f7c', RED = '#d23b36', STONE = '#2f62a8', CORD = '#e0a845', WOOD = '#8a5a34';
const T = { skin: '#b57c55', hair: '#2a1a18', edge: '#e8cf9a', gown: 1 };
const son = (cloth, shade, sash, more = {}) => ({ ...FOLK.child, cloth, top: cloth, shade, sash, hair: '#2a1c1a', ...more });
const MORE = {
  josephp: EGYPT_FOLK.josephp, levi: BROTHERS.levi,
  tamar: { ...T, cloth: '#3f9187', top: '#3f9187', shade: '#2d6f68', sash: '#f0c46a', wrap: '#a8d6cc', band: '#3f9187' },
  widow: { ...T, cloth: '#4b4658', top: '#4b4658', shade: '#393546', sash: '#6f687e', wrap: '#6d667c', band: '#4b4658', edge: '#8d86a0' },
  veiled: { ...T, cloth: VEIL, top: VEIL, shade: VEIL2, sash: '#a8705f', wrap: '#e8cdb8', band: '#a8705f', edge: '#e8cf9a' },
  er: son('#8c6f4e', '#6f573c', '#d9b060'), onan: son('#5d7a78', '#456060', '#c9b48a', { beard: '#2a1c1a' }), shelah: son('#8fb27a', '#6e905a', '#e9dcc0'),
  onanboy: son('#5d7a78', '#456060', '#c9b48a'),
  hirah: { ...FOLK.man2, beard: '#3a2a22' }, midwife: { ...FOLK.woman2 },
};

const START = {
  down: { cx: 190, cy: 140, z: 0.8 },
  yard: { cx: 200, cy: 150, z: 0.8, dusk: 0 },
  home: { cx: 200, cy: 150, z: 0.95, night: 0 },
  night: { cx: 200, cy: 150, z: 0.9 },
  road: { cx: 200, cy: 150, z: 0.85, dusk: 0 },
  room: { cx: 200, cy: 150, z: 1, night: 0, veil: 0 },
  field: { cx: 230, cy: 150, z: 0.9 },
  cross: { cx: 220, cy: 150, z: 0.75, dusk: 0, jx: 560 },
  three: { cx: 200, cy: 145, z: 1 },
  memory: { cx: 200, cy: 150, z: 0.95 },
  birth: { cx: 200, cy: 150, z: 0.95, day: 0 },
  hand: { cx: 200, cy: 150, z: 1.1 },
  egypt: { cx: 230, cy: 130, z: 0.8 },
};
/** m：同一个布景里的哪一场；头一个字母一样的接着演，不一样的先暗一下再换 */
export const BEATS = chain(START, [
  ['一个人下山去了', 'down', 8, { cx: 214, cy: 150, z: 1.1 }],
  ['他在亚杜兰住下', 'yard', 7, { m: 'a1', cx: 230, cy: 156, z: 1.12 }],
  ['他玛走进这家的门', 'home', 7, { m: 'a1', cx: 250, cy: 156, z: 1.2 }],
  ['她的丈夫死了', 'home', 7, { m: 'b1', cx: 236, cy: 166, z: 1.35, night: 0.7 }],
  ['给你哥哥留个后代', 'home', 6, { m: 'c1', cx: 176, cy: 158, z: 1.4, night: 0.3 }],
  ['俄南知道，孩子不会算他的', 'night', 7, { cx: 222, cy: 156, z: 1.35 }],
  ['桌子边空了两个位子', 'home', 7, { m: 'd1', cx: 204, cy: 178, z: 1.15, night: 0.4 }],
  ['犹大看看示拉，又看看他玛', 'home', 6, { m: 'e1', cx: 214, cy: 158, z: 1.35, night: 0 }],
  ['有一句话，他没有对她说', 'home', 6, { m: 'e2', cx: 140, cy: 180, z: 2.2 }],
  ['沿原路走回去', 'road', 8, { m: 'a1', cx: 206, cy: 154, z: 1.15, dusk: 1 }],
  ['她坐在窗边纺线', 'room', 7, { m: 'a1', cx: 196, cy: 160, z: 1.35 }],
  ['窗外的树绿了', 'room', 9, { m: 'a2', cx: 268, cy: 118, z: 2.1 }],
  ['有一天，她看见了示拉', 'field', 7, { cx: 224, cy: 150, z: 1.2 }],
  ['还是没有人来。', 'road', 6, { m: 'b1', cx: 200, cy: 146, z: 0.9, dusk: 1 }],
  ['犹大的妻子也死了', 'room', 7, { m: 'b1', cx: 214, cy: 158, z: 1.3 }],
  ['她手里的线停了', 'room', 6, { m: 'b2', cx: 188, cy: 196, z: 2.6 }],
  ['用面纱蒙住脸', 'room', 8, { m: 'c1', cx: 188, cy: 158, z: 1.55, veil: 1 }],
  ['有一个地方叫伊拿印', 'cross', 7, { m: 'a1', cx: 176, cy: 156, z: 1.15 }],
  ['远处来了两个人', 'cross', 6, { m: 'a2', jx: 400, cx: 270, cy: 150, z: 1.05 }],
  ['把她当成了妓女', 'cross', 6, { m: 'b1', jx: 262, cx: 214, cy: 156, z: 1.4 }],
  ['面纱后面的人没有走开', 'cross', 6, { m: 'b1', jx: 262, cx: 150, cy: 172, z: 2.3 }],
  ['送一只小山羊来', 'cross', 6, { m: 'b2', jx: 250, cx: 232, cy: 152, z: 1.8 }],
  ['留一样抵押', 'cross', 6, { m: 'b1', jx: 246, cx: 196, cy: 166, z: 1.55, dusk: 1 }],
  ['一样一样地指', 'three', 8, { m: 'a1', cx: 206, cy: 146, z: 1.12 }],
  ['在湿泥上一滚', 'three', 8, { m: 'b1', cx: 200, cy: 150, z: 1.2 }],
  ['他解下来，都给了她', 'three', 8, { m: 'c1', cx: 200, cy: 142, z: 1.05 }],
  ['回到家，她摘下面纱', 'room', 8, { m: 'd1', cx: 186, cy: 176, z: 1.7, night: 1 }],
  ['犹大托希拉送小山羊去', 'yard', 6, { m: 'b1', cx: 226, cy: 160, z: 1.25 }],
  ['路口空空的', 'cross', 6, { m: 'd1', cx: 160, cy: 164, z: 1.3 }],
  ['希拉去问当地人', 'cross', 7, { m: 'e1', cx: 234, cy: 158, z: 1.25 }],
  ['免得我们被人笑话', 'yard', 7, { m: 'c1', cx: 214, cy: 158, z: 1.45, dusk: 1 }],
  ['他玛的肚子遮不住了', 'room', 6, { m: 'e1', cx: 204, cy: 160, z: 1.6 }],
  ['有人去告诉犹大', 'yard', 6, { m: 'd1', cx: 236, cy: 156, z: 1.2, dusk: 0 }],
  ['犹大没有问她一句', 'yard', 6, { m: 'd2', cx: 206, cy: 150, z: 1.9 }],
  ['一群人来到她父亲家门口', 'road', 6, { m: 'c1', cx: 168, cy: 152, z: 1.05, dusk: 0 }],
  ['拿出那个布包', 'road', 6, { m: 'c2', cx: 106, cy: 176, z: 2.2 }],
  ['她托人把布包先送到公公那里', 'road', 7, { m: 'd1', cx: 226, cy: 154, z: 1.05 }],
  ['这印、这绳子、这杖是谁的', 'yard', 6, { m: 'e1', cx: 236, cy: 162, z: 1.5 }],
  ['蘸了血的长袍送到雅各面前', 'memory', 8, { cx: 206, cy: 168, z: 1.35 }],
  ['布打开了', 'three', 7, { m: 'd1', cx: 200, cy: 150, z: 1.15 }],
  ['犹大认出来了', 'yard', 7, { m: 'f1', cx: 236, cy: 156, z: 1.2 }],
  ['一只一只松开了', 'yard', 7, { m: 'f2', cx: 304, cy: 164, z: 1.75 }],
  ['屋里点着灯', 'birth', 6, { m: 'a1', cx: 200, cy: 170, z: 1.25 }],
  ['一只小手先伸了出来', 'hand', 7, { m: 'a1', cx: 200, cy: 146, z: 1.25 }],
  ['那只手又缩回去了', 'hand', 6, { m: 'a2', cx: 188, cy: 146, z: 1.1 }],
  ['这孩子就叫法勒斯', 'birth', 6, { m: 'b1', cx: 250, cy: 156, z: 1.6 }],
  ['手上系着红线的也来了', 'birth', 6, { m: 'c1', cx: 256, cy: 172, z: 2.1 }],
  ['他玛的两只胳膊里', 'birth', 9, { m: 'd1', cx: 186, cy: 164, z: 1.7, day: 1 }],
  ['他住进了波提乏的家', 'egypt', 8, { cx: 206, cy: 150, z: 1.15 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, stars, flat, ridge, sky, tent, house, palm, bush, rock, sheep, jar, oil, dust } = S;
  const mod = (x, n = 1) => ((x % n) + n) % n;
  const veilAll = (a, c = '10,12,40') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1600, -900, 3800, 2400); } };
  const dip = (s, B) => { const i = BEATS.indexOf(B), q = BEATS[i - 1]; if (q && q.set === B.set && (q.p.m ?? '')[0] !== (B.p.m ?? '')[0]) veilAll(1 - ramp(s, 0, 0.5), '7,12,28'); };
  const shadow = (x, y, w = 18) => oval(x, y, w, w * 0.17, 'rgba(40,24,30,.18)');
  const crowd = (rows, now) => rows.forEach(([who, x, y, o = {}], i) => { shadow(x, y + 1, 18 * (o.k ?? 1)); person(who, x, y, { breath: Math.sin(now * 1.3 + i * 1.7) * 0.6, ...o }); });
  /** 印：蓝色的小石柱，两头包金，挂在绳子上。(x, y) 是中心 */
  const seal = (x, y, k = 1, rot = 0) => put(x, y, k, () => { box(-9, -5, 18, 10, STONE, 2); limb([[-5, -2.4], [-5, 2.6]], '#8fb4e2', 1.1); limb([[-1, -3], [1, 0], [-1, 3]], '#8fb4e2', 1.1); limb([[5, -2.6], [5, 2.6]], '#8fb4e2', 1.1); box(-11, -5.4, 3, 10.8, CORD, 1); box(8, -5.4, 3, 10.8, CORD, 1); }, rot);
  /** 犹大的杖：顶上弯一个结，缠两道红皮 */
  const rod = (x, y, h, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], WOOD, 3.6); oval(1.6, -h - 3, 5.4, 4.6, '#6d4325'); limb([[-1.4, -h * 0.86], [1.4, -h * 0.86]], '#b8433a', 4.6); limb([[-1.4, -h * 0.78], [1.4, -h * 0.78]], '#b8433a', 4.6); }, rot);
  /** 犹大。own 1 时印挂在胸前、杖拿在手里 */
  const judah = (x, y, o = {}, own = 0, now = 0) => { const f = o.face ?? 1; if (own) o = { h1: [22, -56], ...o }; crowd([['judah', x, y, o]], now); if (own) { put(x, y, 1, () => { limb([[-6, -80], [3, -64], [9, -80]], CORD, 1.6); seal(3, -62, 0.5); }, 0, f); rod(x + 22 * f, y, 82); } };
  /** 他玛：veil 1 面纱盖脸；belly 肚子多大 */
  const tamar = (who, x, y, o = {}, { veil = 0, belly = 0, now = 0 } = {}) => {
    const f = o.face ?? 1, k = o.k ?? 1, sit = o.sit ?? 0, seat = o.seat ?? 14, br = Math.sin(now * 1.3) * 0.6; shadow(x, y + 1, 18 * k); person(who, x, y, { breath: br, ...o });
    if (belly) put(x, y, k, () => { oval(6, -53, 10 + 3 * belly, 13, MORE[who].cloth); oval(o.h1?.[0] ?? 15, o.h1?.[1] ?? -52, 4, 4, T.skin); oval((o.h1?.[0] ?? 15) - 5, (o.h1?.[1] ?? -52) + 1, 4, 3.4, MORE[who].edge); }, 0, f);
    if (veil > 0.01) fade(veil, () => put(x, y, k, () => put(lerp(0, -4, sit), lerp(-47, -seat, sit) - 50 - br, 1, () => { oval(2.4, 1, 9.8, 11, '#e2c1aa'); poly([[-8, 1], [12.2, 1], [13, 20], [7, 31], [-5, 27], [-9, 14]], '#e2c1aa'); poly([[2, 11], [12.6, 6], [13, 20], [7, 31]], '#d3ab94'); limb([[-10, -6], [2, -8.6], [11.6, -5]], '#a8705f', 2.4); }, o.nod ?? 0), 0, f));
  };
  const kid = (x, y, k = 1, now = 0, face = 1, o = {}) => { S.sheep(x, y, k, now, '#7a5a44', face, o.graze ?? 0); put(x, y, k, () => { limb([[15, -22], [12, -30]], '#d8c79a', 2.2); limb([[18, -22], [16, -31]], '#d8c79a', 2.2); limb([[19, -14], [19.5, -9]], '#d8c79a', 2.4); }, 0, face); };
  /** 裹好的布包，露着一截杖 */
  const bundle = (x, y, k = 1, rot = 0) => put(x, y, k, () => { limb([[-34, 5], [36, -7]], WOOD, 4.4); oval(37, -7.4, 5.4, 4.8, '#6d4325'); g.beginPath(); g.moveTo(-19, 2); g.bezierCurveTo(-19, -14, 17, -16, 20, -3); g.bezierCurveTo(21, 9, -17, 13, -19, 2); g.closePath(); g.fillStyle = '#cbb68e'; g.fill(); limb([[-3, -10], [1, 8]], '#a08a62', 3.4); limb([[-1, -2], [-9, -9]], '#a08a62', 2.6); limb([[-1, -2], [7, -11]], '#a08a62', 2.6); }, rot);
  const baby = (x, y, k, face = 1, thread = 0, now = 0) => put(x, y, k, () => { const q = Math.sin(now * 1.6) * 1; g.beginPath(); g.moveTo(-20, 6); g.bezierCurveTo(-26, -9, -6, -12, 6, -9); g.bezierCurveTo(16, -7, 16, 8, 4, 10); g.bezierCurveTo(-6, 11, -16, 12, -20, 6); g.closePath(); g.fillStyle = '#f0e4c8'; g.fill(); for (const u of [-13, -5, 3]) limb([[u, -8], [u - 4, 9]], '#d8c6a0', 2); oval(12, -2, 8.4, 8, '#c08762'); g.beginPath(); g.ellipse(11, -4, 9, 7.6, -0.2, 3.0, 6.0); g.fillStyle = '#2a1a18'; g.fill(); if (thread) { limb([[0, -6], [3, -15 + q]], '#c08762', 4); oval(3.4, -17 + q, 3, 3, '#c08762'); limb([[0.6, -11.6 + q], [4.2, -12.2 + q]], RED, 2.2); limb([[0.6, -11.6 + q], [-4, -8 + q]], RED, 1.2); } }, 0, face);
  const wool = (x, y, r, c = '#e9dcc0') => { oval(x, y, r, r, c); for (let n = -1; n < 2; n++) { g.beginPath(); g.ellipse(x, y, r * 0.86, r * 0.4, 0.6 + n * 0.5, 0, Math.PI); g.strokeStyle = 'rgba(140,110,80,.45)'; g.lineWidth = 1.2; g.stroke(); } };
  /** 大手：从 (x, y) 伸向 (u, w)，袖口颜色 c；grab 1 握着 */
  const arm = (x, y, u, w, c, skin, grab = 0, W = 1) => { const a = Math.atan2(w - y, u - x); limb([[x, y], [u, w]], skin, 20 * W); limb([[x, y], [lerp(x, u, 0.55), lerp(y, w, 0.55)]], c, 32 * W); limb([[lerp(x, u, 0.55), lerp(y, w, 0.55)], [lerp(x, u, 0.58), lerp(y, w, 0.58)]], '#e8cf9a', 32 * W); put(u, w, W, () => { oval(6, 0, 13, 11, skin); if (grab) { for (let n = 0; n < 4; n++) limb([[12 + n * 0.5, -9 + n * 6], [20, -8 + n * 5.4]], skin, 6.4); limb([[4, -8], [14, -13]], skin, 6.4); } else { limb([[10, -5], [36, -5]], skin, 6.4); for (let n = 1; n < 4; n++) limb([[12, -5 + n * 4.4], [20, -3 + n * 4.4]], skin, 6.4); limb([[4, -8], [16, -14]], skin, 6); } }, a); };
  const cloudy = { hills: ['#a9a283', '#8f9068'], y: 204 };

  return {
    /** 犹大离开兄弟们的帐篷，下山 */
    down({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [336, 128, 18], hills: ['#8a5570', '#6d4460'], y: 214 });
      const y = (x) => (x < 60 ? 172 + (x + 200) * 0.03 : 180 + (x - 60) * 0.2);
      lens(v, 1, () => { tent(-50, y(-50) + 4, 0.62, 0.7); tent(24, y(24) + 3, 0.5, 0.5, '#5a4448', '#43333a'); for (const [w, x] of [['simeon', -14], ['levi', 52], ['reuben', 66]]) person(w, x, y(x) + 3, { k: 0.3, face: 1 }); const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, y(x)]); q.push([1900, 1100]); poly(q, '#8a5c50'); const a = [], b = []; for (let x = 70; x <= 640; x += 20) { a.push([x, y(x) + 5]); b.unshift([x, y(x) + 5 + (x - 40) * 0.09]); } poly([...a, ...b], '#c08a66'); bush(150, y(150) + 1, 0.6, '#5f5a4a'); rock(330, y(330) + 48, 0.9, '#8a6658', '#6e4f48'); const x = lerp(150, 236, cl(s / 8)); judah(x, y(x) + 22, { step: now * 4.4, nod: 0.25, lean: 0.06 }, 1, now); });
    },
    /** 犹大在亚杜兰的家，屋外 */
    yard({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, k0 = m[0], d = p.dusk; sky('day', v, now, { sun: [330, 30, 15], ...cloudy }); if (d > 0.01) fade(d, () => sky('dusk', v, now, { sun: [330, 158, 17], hills: ['#8a5570', '#6d4460'], y: 204 }));
      lens(v, 1, () => {
        flat(220, d > 0.5 ? '#a87a5a' : '#c9ab78'); S.tree(462, 230, 1.15, '#5f8052', '#4c6a44'); house(62, 232, 2, 0); house(-90, 230, 1.5, 0, '#cdb088', '#ab8f68'); for (let n = 0; n < 14; n++) oval(-200 + n * 58, 246 + (n % 3) * 13, 9, 2, 'rgba(100,70,44,.18)');
        if (k0 === 'a') { crowd([['woman', 206, 240, { face: 1, h1: [16, -48] }]], now); judah(172, 242, {}, 1, now); const j = (n) => Math.abs(Math.sin(now * 3 + n)) * 5; crowd([['er', 256, 244 - j(0), { k: 0.66, h1: [22, -92], h2: [-22, -84] }], ['onanboy', 286, 246 - j(1.4), { k: 0.54, face: -1 }], ['shelah', 232, 250, { k: 0.38, h1: [20, -60] }], ['hirah', 344, 242, { face: -1, h1: [30, -84 + Math.sin(now * 3) * 4] }]], now); }
        else if (k0 === 'b') { judah(190, 242, {}, 0, now); person('judah', -900, 0); crowd([['judah', 190, 242, { h1: [42, -74] }], ['hirah', 282, 244, { face: s > 3 ? 1 : -1, h1: [24, -44], step: s > 3.4 ? now * 4 : null }]], now); limb([[s > 3 ? 306 : 258, 200], [s > 3 ? 338 : 250, 222]], '#c9a26a', 2); kid(s > 3 ? 330 : 236, 246, 1, now, 1); }
        else if (k0 === 'c') { crowd([['judah', 176, 242, { h1: [34, -62 - Math.abs(Math.sin(now * 2.4)) * 8], nod: 0.1 }], ['hirah', 254, 244, { face: -1, nod: 0.2, h1: [16, -44], h2: [-8, -42] }]], now); kid(290, 246, 1, now, -1, { graze: 1 }); limb([[262, 202], [276, 228]], '#c9a26a', 2); }
        else if (k0 === 'd') { const w = ramp(s, 0, 1.6), y2 = m === 'd2'; judah(186, 242, y2 ? { h1: [42, -80 + Math.sin(now * 7) * 1.4], lean: 0.08 } : { h1: [14, -50] }, 0, now); crowd([['man', y2 ? 268 : lerp(420, 268, w), 244, { face: -1, step: !y2 && w < 1 ? now * 6 : null, h1: y2 ? null : [30, -66 + Math.sin(now * 3) * 4], nod: y2 ? 0.2 : 0 }], ['man2', y2 ? 312 : lerp(480, 312, w), 242, { face: -1, step: !y2 && w < 1 ? now * 6 + 1 : null }], ['elder', 352, 246, { face: -1 }]], now); }
        else if (k0 === 'e') { const w = ramp(s, 0, 1.4); crowd([['judah', 190, 242, { h1: w > 0.9 ? [24, -58] : null, lean: 0.04 }]], now); const x = lerp(330, 254, w); crowd([['servant', x, 244, { face: -1, step: w < 1 ? now * 7 : null, h1: [27, -57], h2: [20, -52], lean: 0.08 }]], now); bundle(x - 30, 184, 0.8, 0.1); crowd([['man', 338, 242, { face: -1 }], ['elder', 374, 244, { face: -1 }]], now); }
        else { const go = m === 'f2' ? [ramp(s, 0.6, 1.8), ramp(s, 1.8, 3)] : [0, 0]; crowd([['elder', 424, 240, { face: -1 }], ['man2', 392 + go[1] * 14, 242, { face: -1, h1: go[1] > 0.5 ? null : [38, -60], nod: 0.25 * go[1] }]], now); tamar('widow', 326, 244, { face: -1, nod: m === 'f2' ? -0.04 : 0.1, h1: [15, -52] }, { belly: 1, now }); crowd([['man', 288 - go[0] * 16, 246, { face: go[0] > 0.9 ? -1 : 1, h1: go[0] > 0.5 ? null : [28, -58], nod: 0.25 * go[0] }]], now); crowd([['judah', 184, 242, { nod: 0.38, h1: [22, -52], h2: [17, -46] }]], now); put(207, 189, 1, () => { limb([[-5, 2], [-8, 16], [1, 22], [6, 6]], CORD, 1.8); seal(0, 0, 0.62, 0.2); }); if (m === 'f1') rod(150, 244, 82, -0.06); if (m === 'f1') crowd([['shelah', 116, 240, { nod: 0.1 }]], now); }
        if (d > 0.01) veilAll(0.12 * d);
      });
      dip(s, B);
    },
    /** 犹大家里：门、桌子、五个坐垫 */
    home({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, k0 = m[0], n = p.night; wash(['#a37a56', '#b98f66', '#c69d72']);
      lens(v, 1, () => {
        for (let k = 0; k < 40; k++) box(-500 + RN[k] * 1500, -80 + RN[k + 40] * 270, 26, 4, 'rgba(90,60,38,.16)', 2); for (let k = -5; k < 9; k++) box(k * 160 - 20, -400, 18, 440, '#7a5338'); box(-1600, 34, 3600, 14, '#6b4730'); box(-1600, 216, 3600, 700, '#86603f'); limb([[-1600, 216], [1900, 216]], '#6e4c34', 3);
        g.save(); g.beginPath(); g.roundRect(326, 92, 72, 126, 10); g.clip(); box(320, 80, 90, 140, n > 0.4 ? '#232c5c' : '#a9d3da'); poly([[320, 196], [360, 186], [410, 196], [410, 230], [320, 230]], n > 0.4 ? '#39406a' : '#b8a672'); g.restore(); g.beginPath(); g.roundRect(326, 92, 72, 126, 10); g.strokeStyle = '#5f4130'; g.lineWidth = 7; g.stroke(); poly([[330, 218], [394, 218], [350, 262], [250, 262]], `rgba(255,232,170,${0.25 * (1 - n)})`);
        box(20, 150, 78, 7, '#5f4130', 2); jar(38, 150, 0.7, '#b0653a'); jar(62, 150, 0.6, '#c98a4a'); jar(84, 150, 0.66, '#a5583a');
        const mats = [[118, 246], [156, 238], [208, 236], [262, 238], [300, 246]], table = (gone = []) => { mats.forEach(([x, y], i) => oval(x, y, 20, 5.4, gone.includes(i) ? '#c9a878' : '#a8483f')); box(170, 238, 80, 9, '#6b4329', 4); limb([[182, 246], [180, 258]], '#54331f', 6); limb([[238, 246], [240, 258]], '#54331f', 6); for (const [u, i] of [[180, 0], [194, 1], [210, 2], [226, 3], [240, 4]]) { if (gone.includes(i)) { poly([[u - 6, 237], [u + 6, 237], [u + 3, 231], [u - 3, 231]], '#8f5a36'); } else { poly([[u - 6, 231], [u + 6, 231], [u + 3, 237], [u - 3, 237]], '#c98a4a'); limb([[u - 6, 231], [u + 6, 231]], '#f0d9a0', 1.4); } } };
        if (k0 === 'a') { const w = ramp(s, 0.2, 2.4), x = lerp(360, 300, w); crowd([['woman', 122, 240, {}], ['onan', 160, 238, { k: 0.86 }], ['shelah', 92, 246, { k: 0.5 }]], now); judah(196, 242, { h1: [24, -56] }, 1, now); crowd([['er', 254, 240, { h1: w > 0.8 ? [22, -58] : null }]], now); tamar('tamar', x, 242, { face: -1, step: w < 1 ? now * 5 : null, h1: [15, -62], h2: [11, -54] }, { now }); jar(x - 15, 197, 0.86, '#d98a4a'); oval(x - 17, 180, 4, 4, T.skin); }
        else if (k0 === 'b') { table([3]); crowd([['woman', 132, 246, { sit: 1, seat: 12, nod: 0.4 }]], now); judah(172, 236, { nod: 0.3 }, 0, now); tamar('widow', 296, 244, { face: -1, sit: 1, seat: 12, nod: 0.42, h1: [22, -26] }, { now }); box(238, 60, 46, 5, '#5f4130', 2); limb([[261, 64], [261, 70]], '#5f4130', 3); poly([[244, 74], [278, 74], [286, 132], [236, 132]], MORE.er.cloth); poly([[244, 74], [252, 74], [250, 132], [236, 132]], MORE.er.shade); limb([[237, 132], [285, 132]], '#e8cf9a', 2.4); limb([[250, 96], [272, 96]], MORE.er.sash, 5); }
        else if (k0 === 'c') { tamar('widow', 292, 238, { face: 1, nod: 0.35 }, { now }); judah(136, 242, { h1: [40, -72 + Math.sin(now * 2.2) * 3] }, 0, now); crowd([['onan', 214, 244, { face: -1, nod: 0.12, h1: [14, -50] }]], now); }
        else if (k0 === 'd') { table([2, 3]); crowd([['woman', 118, 250, { sit: 1, seat: 12, nod: 0.25 }], ['judah', 154, 242, { sit: 1, seat: 12, nod: 0.2, h1: [26, -26] }], ['shelah', 262, 0, { a: 0 }]], now); tamar('widow', 306, 250, { face: -1, sit: 1, seat: 12, nod: 0.3, h1: [24, -28] }, { now }); crowd([['shelah', 100, 262, { k: 0.56, sit: 1, seat: 14 }]], now); }
        else { const w = m === 'e2' ? 1 : 0, pull = ramp(s, 0.4, 2); crowd([['shelah', lerp(168, 108, w * pull), 246, { k: 0.58, face: 1, step: w && pull > 0 && pull < 1 ? now * 5 : null }]], now); crowd([['judah', 140, 242, { h1: w ? [16, -44] : [38, -66], h2: w ? [-26, -48] : null, face: 1, nod: w ? 0.2 : 0 }]], now); if (w && pull > 0.9) oval(114, 196, 4.4, 4.4, '#8f5c3c'); tamar('widow', 270, 244, { face: -1, nod: w ? 0.2 : ramp(s, 3, 4) * 0.35 }, { now }); }
        if (n > 0.01) { veilAll(0.36 * n); if (k0 === 'b' || k0 === 'd') { glow(210, 210, 180, 0.32 * n, '255,180,100'); oil(210, 231, 0.8, now, cl(n * 2)); } }
      });
      dip(s, B);
    },
    /** 夜里的屋外：窗里的灯灭了 */
    night({ s, now, p }) {
      const v = cam(p, now), on = 1 - ramp(s, 2.4, 3.6); sky('night', v, now, { sun: [330, 34, 13], hills: ['#3d3a66', '#332f58'], y: 206 });
      lens(v, 1, () => { flat(222, '#4a466c'); S.tree(380, 232, 1.2, '#33475a', '#29394a'); house(176, 236, 2.4, 0, '#8d7d88', '#6e6076'); box(152, 164, 48, 72, '#3a2c34', 4); limb([[156, 170], [156, 232]], '#57434a', 2); box(109, 135, 26, 28, on > 0.02 ? `rgb(${Math.round(lerp(40, 250, on))},${Math.round(lerp(32, 196, on))},${Math.round(lerp(48, 112, on))})` : '#282030', 2); if (on > 0) glow(122, 149, 74, 0.5 * on, '255,190,110'); person('onan', 262, 246, { face: 1, nod: 0.3, h1: [12, -50], h2: [9, -46], breath: Math.sin(now) * 0.6 }); shadow(262, 247); veilAll(0.2); });
    },
    /** 娘家门口和路。a 他玛走回来；b 空的路；c 一群人；d 拉着她走 */
    road({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, k0 = m[0], d = p.dusk; sky('noon', v, now, { sun: [310, 34, 15], hills: ['#b3a27e', '#998c66'], y: 206 }); if (d > 0.01) fade(d, () => sky('dusk', v, now, { sun: [320, 156, 18], hills: ['#8a5570', '#6d4460'], y: 206 }));
      lens(v, 1, () => {
        const wy = (x) => 246 - (x - 60) * 0.11; flat(218, d > 0.5 ? '#a2745a' : '#c7a873'); { const a = [], b = []; for (let x = 40; x <= 900; x += 20) { const w = Math.max(3, 20 - (x - 40) * 0.05); a.push([x, Math.max(216, wy(x)) - w * 0.3]); b.unshift([x, Math.max(216, wy(x)) + w]); } poly([...a, ...b], d > 0.5 ? '#d0a077' : '#e2ca96'); }
        house(36, 234, 2.1, k0 === 'a' ? 0.8 : 0, '#c9a980', '#a78a64'); palm(-66, 236, 1.1, now); bush(210, 224, 0.8, '#7d8a58'); bush(470, 222, 0.7, '#7d8a58'); jar(92, 240, 0.8, '#b0653a');
        if (k0 === 'a') { const x = lerp(300, 186, cl(s / 8)); tamar('widow', x, 252, { face: -1, step: now * 4, nod: 0.24, h1: [15, -62], h2: [11, -54] }, { now }); jar(x - 15, 208, 0.86, '#d98a4a'); oval(x - 17, 190, 4, 4, T.skin); }
        else if (k0 === 'b') { tamar('widow', 100, 248, { h1: [16, -56] }, { now }); if (s > 1) for (let n = 0; n < 3; n++) { const u = mod(now * 0.12 + n / 3); oval(180 + u * 320, 234 - u * 8, 20 * (1 - u * 0.5), 3, `rgba(240,214,170,${0.4 * Math.sin(Math.PI * u)})`); } }
        else if (k0 === 'c') { const w = m === 'c2' ? 1 : ramp(s, 0, 1.8), sh = Math.sin(now * 6) * 3; tamar('widow', 92, 246, { h1: m === 'c2' ? [24, -56] : [15, -52], h2: m === 'c2' ? [20, -50] : null, nod: m === 'c2' ? 0.15 : 0 }, { belly: m === 'c2' ? 0 : 1, now }); if (m === 'c2') bundle(121, 188, 0.86, -0.06); crowd([['man', lerp(330, m === 'c2' ? 212 : 186, w), 248, { face: -1, step: w < 1 ? now * 6 : null, h1: [36, -76 + sh] }], ['elder', lerp(366, m === 'c2' ? 246 : 226, w), 244, { face: -1, step: w < 1 ? now * 6 + 1 : null }], ['man2', lerp(400, 262, w), 250, { face: -1, step: w < 1 ? now * 6 + 2 : null, h1: [30, -88 - sh] }], ['woman', lerp(440, 300, w), 244, { face: -1, step: w < 1 ? now * 6 : null, h1: [12, -84] }], ['man', lerp(480, 334, w), 248, { face: -1, step: w < 1 ? now * 6 + 1 : null }]], now); }
        else { const q = s * 7, st = now * 3.6, r = 222 + s * 20; crowd([['servant', r, 240, { step: now * 9, lean: 0.24, h1: [22, -56], h2: [16, -50] }]], now); bundle(r + 24, 184, 0.7, 0.05); crowd([['man2', 96 + q, 248, { step: st, h1: [36, -58] }]], now); tamar('widow', 136 + q, 248, { step: st, nod: 0.08, h1: [15, -52] }, { belly: 1, now }); crowd([['man', 178 + q, 250, { face: -1, step: st, h1: [30, -56], lean: -0.1 }], ['elder', 60 + q, 244, { step: st }]], now); }
        if (d > 0.01) veilAll(0.1 * d);
      });
      dip(s, B);
    },
    /** 娘家的屋里：一扇窗，窗外一棵树，篮子里的线团越来越多 */
    room({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, k0 = m[0], n = p.night; wash(['#8d7060', '#a48672', '#b59680']);
      lens(v, 1, () => {
        for (let k = 0; k < 30; k++) box(-500 + RN[k] * 1500, -80 + RN[k + 40] * 270, 24, 4, 'rgba(80,54,44,.16)', 2); box(-1600, 218, 3600, 700, '#76584a'); limb([[-1600, 218], [1900, 218]], '#5f463c', 3); box(-1600, 24, 3600, 12, '#5f463c');
        // 窗和树：四季
        const yr = m === 'a2' ? s * 0.22 : k0 === 'a' ? 0.05 : 0.1, ph = mod(yr), leaf = ph < 0.45 ? 1 : ph < 0.6 ? 1 - (ph - 0.45) / 0.15 : ph < 0.85 ? 0 : (ph - 0.85) / 0.15, dry = ph > 0.3 && ph < 0.6 ? ramp(ph, 0.3, 0.45) : 0, cold = ph > 0.5 && ph < 0.9;
        g.save(); g.beginPath(); g.roundRect(228, 70, 92, 92, 6); g.clip(); box(220, 60, 110, 110, n > 0.5 ? '#1d2650' : cold ? '#b9c4c8' : '#a9d6de'); poly([[220, 146], [270, 138], [330, 148], [330, 170], [220, 170]], n > 0.5 ? '#333a62' : cold ? '#a89a7c' : '#a2ab6c'); limb([[276, 148], [276, 120]], '#6a4a38', 6); limb([[276, 126], [262, 104]], '#6a4a38', 3.4); limb([[276, 124], [292, 102]], '#6a4a38', 3.4); limb([[276, 122], [277, 98]], '#6a4a38', 3); if (leaf > 0.03) for (const [x, y, r] of [[262, 104, 13], [292, 104, 13], [277, 94, 16], [270, 112, 9], [286, 113, 9]]) oval(x, y, r * leaf, r * 0.88 * leaf, n > 0.5 ? '#2f4a52' : dry > 0.5 ? '#d18a3e' : '#6a9a55'); if (dry > 0.4 && leaf < 0.95) for (let k = 0; k < 7; k++) { const u = mod(now * 0.5 + k / 7); oval(256 + k * 7 + Math.sin(u * 8 + k) * 5, 104 + u * 42, 2.4, 1.6, '#d18a3e'); } if (n > 0.5) for (let k = 0; k < 9; k++) oval(232 + RN[k] * 84, 74 + RN[k + 9] * 50, 1, 1, '#f0ecff'); g.restore();
        g.beginPath(); g.roundRect(228, 70, 92, 92, 6); g.strokeStyle = '#5f463c'; g.lineWidth = 7; g.stroke(); box(220, 160, 108, 7, '#5f463c', 2); poly([[232, 218], [320, 218], [270, 290], [150, 290]], `rgba(255,232,180,${0.16 * (1 - n)})`);
        const balls = k0 === 'a' ? (m === 'a1' ? 2 : 2 + Math.min(4, Math.floor(s))) : 7; const pos = [[330, 224], [346, 226], [362, 224], [338, 214], [354, 214], [346, 205], [378, 238]]; for (let k = 0; k < balls; k++) wool(pos[k][0], pos[k][1] - 4, 8.6, ['#e9dcc0', '#d9c8a4', '#c9a58a'][k % 3]); g.beginPath(); g.moveTo(312, 222); g.lineTo(380, 222); g.lineTo(370, 244); g.lineTo(322, 244); g.closePath(); g.fillStyle = '#9a6c40'; g.fill(); for (const y of [228, 235]) limb([[315, y], [377, y]], '#7d5430', 2);
        jar(66, 238, 0.96, '#d98a4a'); box(100, 242, 176, 7, '#7c4a52', 3); for (let k = 0; k < 9; k++) limb([[108 + k * 20, 243], [108 + k * 20, 248]], '#d8b088', 2);
        const spin = (stop) => { const u = stop ? 0 : Math.sin(now * 1.6), hx = 184 + 32, hy = 244 - 58 + u * 3; tamar('widow', 184, 244, { sit: 1, seat: 14, nod: stop ? -0.05 : 0.2, h1: [32, -58 + u * 3], h2: [24, -46] }, { now }); limb([[hx, hy], [hx - 9, hy + 11]], '#efe3c8', 3); const l = 24 + (stop ? 0 : Math.sin(now * 0.8) * 6); limb([[hx, hy], [hx + 1, hy + l]], '#efe3c8', 1.3); put(hx + 1, hy + l, 1, () => { limb([[0, -4], [0, 13]], '#8a5a34', 2.4); oval(0, 4, 5.4 + (stop ? 0 : Math.sin(now * 14) * 0.8), 4.4, '#efe3c8'); oval(0, 11, 5.6, 2, '#6d4325'); }); };
        if (k0 === 'a') spin(false);
        else if (k0 === 'b') { crowd([['woman', 278, 244, { face: -1, h1: m === 'b1' ? [28, -62 + Math.sin(now * 2.4) * 4] : null }]], now); spin(m === 'b2'); }
        else if (k0 === 'c') { const q = p.veil; put(250, 240, 1, () => { box(-22, -7, 44, 8, '#4b4658', 3); box(-19, -14, 38, 8, '#6d667c', 3); }); tamar('veiled', 180, 244, { h1: [lerp(15, 12, q), lerp(-52, -78, Math.sin(Math.PI * cl(q)) * 1) - (q > 0.98 ? 0 : 0)], h2: [10, lerp(-48, -72, Math.sin(Math.PI * cl(q)))] }, { veil: ramp(q, 0.3, 0.9), now }); }
        else if (k0 === 'd') { const w = ramp(s, 2.4, 4); put(262, 240, 1, () => { box(-24, -7, 46, 8, VEIL, 3); box(-20, -13, 36, 7, '#e8cdb8', 3); }); tamar('widow', 168, 246, { sit: 1, seat: 14, lean: 0.14, nod: 0.3, h1: [36, -20], h2: [28, -16] }, { now }); if (w < 0.98) { poly([[190, 238], [214, 228], [246, 236], [222, 247]], '#cbb68e'); limb([[190, 246], [252, 226]], WOOD, 3.6); oval(253, 225.6, 4.6, 4, '#6d4325'); g.beginPath(); g.ellipse(214, 236, 9, 3.4, 0, 0, 6.28); g.strokeStyle = CORD; g.lineWidth = 1.8; g.stroke(); seal(216, 232, 0.66, -0.1); } fade(w, () => bundle(216, 236, 0.96, -0.08)); }
        else tamar('widow', 190, 244, { nod: 0.34, h1: [16, -50], h2: [10, -42] }, { belly: 1, now });
        if (n > 0.01) { veilAll(0.3 * n); glow(130, 214, 150, 0.28 * n, '255,180,100'); box(116, 236, 26, 6, '#5f463c', 2); oil(128, 236, 0.9, now, n); }
      });
      dip(s, B);
    },
    /** 她看见了示拉：矮墙后面 */
    field({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 34, 15], hills: ['#9dae84', '#849a68'], y: 200 });
      lens(v, 1, () => { flat(214, '#93a862'); S.tree(410, 224, 1, '#5f8052', '#4c6a44'); for (const [x, y] of [[330, 224], [364, 230], [396, 238]]) sheep(x + s * 3, y, 0.8, now, '#f2ead9', 1, 0); const x = 246 + s * 8, lift = Math.abs(Math.cos(now * 4.4)) * -1.6; put(x - 14, 162 + lift, 1, () => { oval(14, -3, 33, 11, '#f2ead9'); oval(49, -7, 7, 5.4, '#6a5346'); oval(44, -10, 3.4, 2, '#5a463c', 0.5); }); crowd([['shelah', x, 236, { step: now * 4.4, h1: [13, -71], h2: [-10, -71] }]], now); put(x - 14, 162 + lift, 1, () => { limb([[38, 3], [27, 12]], '#5a463c', 3.4); limb([[-10, 4], [1, 12]], '#5a463c', 3.4); }); tamar('widow', 132, 256, { h1: [22, -52] }, { now }); box(-262, 236, 454, 200, '#8c7658'); for (let r = 0; r < 3; r++) for (let n = 0; n < 14; n++) box(-260 + n * 34 + (r % 2) * 15, 216 + r * 15 + 18, 32, 14, (n + r) % 2 ? '#b39c7c' : '#a28b6c', 4); });
    },
    /** 伊拿印的路口：两根石柱是村口，旁边一块坐的石头 */
    cross({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, k0 = m[0], d = p.dusk; sky('noon', v, now, { sun: [330, 34, 15], hills: ['#bda67e', '#a3936a'], y: 204 }); if (d > 0.01) fade(d, () => sky('dusk', v, now, { sun: [330, 156, 18], hills: ['#8a5570', '#6d4460'], y: 204 }));
      lens(v, 0.8, () => { for (const [x, k] of [[-70, 0.8], [-24, 0.7], [20, 0.82]]) house(x, 212, k * 1.2, 0, '#d2b68a', '#b0946a'); });
      lens(v, 1, () => {
        flat(218, d > 0.5 ? '#b08260' : '#cfb07a'); poly([[-1500, 250], [1900, 236], [1900, 262], [-1500, 288]], d > 0.5 ? '#d6a67c' : '#e6cf9c'); poly([[30, 220], [74, 220], [150, 262], [60, 268]], d > 0.5 ? '#d6a67c' : '#e6cf9c');
        for (const x of [22, 82]) { box(x - 11, 122, 22, 104, '#b89c74', 3); box(x + 3, 122, 8, 104, '#9c8260', 2); box(x - 15, 114, 30, 11, '#c9ae86', 3); } S.tree(-70, 232, 1.1, '#6f8a52', '#5a7344'); bush(470, 230, 1, '#7d8a58'); rock(390, 234, 0.7);
        poly([[106, 244], [110, 226], [124, 220], [150, 222], [160, 234], [162, 246]], '#a58d72'); poly([[142, 246], [146, 223], [150, 222], [160, 234], [162, 246]], '#8a735c'); dust(250, now, 0.1);
        if (k0 === 'a' || k0 === 'b') { const w = Math.abs(p.jx - B.p.jx) > 3 && p.jx < 556; if (k0 === 'b') { const hx = 330 + Math.min(130, s * 14 + (m === 'b2' ? 130 : 0)); if (hx < 456) crowd([['hirah', hx, 240, { step: now * 4 }]], now); } else if (m === 'a2') { crowd([['hirah', p.jx + 46, 244, { face: -1, step: w ? now * 5 + 1 : null }]], now); }
          tamar('veiled', 134, 248, { sit: 1, seat: 25, h1: k0 === 'b' ? [23, -40] : [20, -36], h2: [15, -34], nod: m === 'a1' ? 0.08 : 0 }, { veil: 1, now }); if (m !== 'a1') judah(p.jx, 250, { face: -1, step: w ? now * 5 : null, lean: k0 === 'b' ? 0.06 : 0, nod: 0.04, h2: m === 'b2' ? [36, -70 + Math.sin(now * 2.2) * 4] : null }, 1, now); if (m === 'b2') limb([[p.jx - 10, 178], [p.jx - 30, 182]], FOLK.judah.skin, 0.1); }
        else if (k0 === 'd') { for (let n = 0; n < 5; n++) { const u = mod(now * 0.16 + n / 5); put(-60 + u * 460, 238 - Math.abs(Math.sin(u * 14)) * 12, 1, () => { limb([[-5, 0], [4, -3]], '#b98d5a', 2); limb([[-2, 3], [3, -5]], '#a87c48', 1.6); }, u * 22); } poly([[118, 221], [126, 219], [124, 238], [116, 236]], 'rgba(80,60,50,.12)'); const x = 420 - ramp(s, 1.5, 5) * 110; crowd([['hirah', x, 248, { face: -1, step: s > 1.5 && s < 5 ? now * 5 : null, h1: [18, -44] }]], now); kid(x + 34, 250, 1, now, -1); limb([[x - 14, 204], [x + 18, 230]], '#c9a26a', 1.8); }
        else { const no = Math.sin(now * 3) * 0.16; crowd([['man', 176, 246, { nod: no * 0.6, h1: [26, -66], h2: [-14, -58] }], ['elder', 138, 250, { nod: -no * 0.6 }], ['hirah', 262, 248, { face: -1, h1: [30, -72], h2: [18, -44] }]], now); kid(302, 250, 1, now, -1, { graze: 1 }); limb([[248, 206], [286, 232]], '#c9a26a', 1.8); }
        if (d > 0.01) veilAll(0.12 * d);
      });
      dip(s, B);
    },
    /** 近看那三样：a 挂在犹大身上，她的手指着；b 印在湿泥上滚；c 递过去；d 布打开 */
    three({ s, now, p, B }) {
      const v = cam(p, now), k0 = B.p.m[0], J = FOLK.judah, big = (x, y, k, r) => seal(x, y, k, r);
      const cordLoop = (x, y, w, h) => { g.beginPath(); g.moveTo(x - w * 0.2, y); g.bezierCurveTo(x - w, y + h * 0.2, x - w * 0.7, y + h, x, y + h * 0.9); g.bezierCurveTo(x + w * 0.8, y + h * 0.8, x + w, y + h * 0.1, x + w * 0.2, y); g.strokeStyle = CORD; g.lineWidth = 5; g.stroke(); };
      if (k0 === 'a') {
        wash(['#c98a62', '#e2a878', '#f0c896']); lens(v, 1, () => {
          poly([[214, -200], [420, -200], [452, 500], [196, 500]], J.cloth); poly([[380, -200], [420, -200], [452, 500], [392, 500]], J.shade); limb([[198, 214], [448, 214]], J.sash, 34); poly([[236, -200], [330, -200], [296, 6]], J.skin); poly([[262, -200], [326, -200], [298, -34]], J.beard);
          limb([[250, -120], [272, 60], [292, 104]], CORD, 5); limb([[336, -120], [314, 60], [292, 104]], CORD, 5); const w = Math.sin(now * 1.4) * 0.06; put(292, 104, 1, () => big(0, 18, 2.5), w);
          limb([[176, 420], [176, -60]], WOOD, 15); oval(182, -66, 20, 16, '#6d4325'); for (const y of [-18, 6]) limb([[170, y], [182, y]], '#b8433a', 18); limb([[404, 20], [398, 206], [262, 188]], J.shade, 46); limb([[402, 20], [396, 200], [262, 184]], J.cloth, 42); limb([[252, 183], [196, 174]], J.skin, 24); limb([[250, 183], [244, 182]], '#e8cf9a', 40); for (let n = 0; n < 4; n++) limb([[190, 158 + n * 10], [166, 156 + n * 10]], J.skin, 10);
          const t = s < 2.4 ? 0 : s < 4.4 ? ramp(s, 2.4, 3.2) : 1 + ramp(s, 4.4, 5.4), P = [[238, 126], [230, 66], [128, 118]], a = Math.min(1, Math.floor(t)), tx = lerp(P[a][0], P[a + 1][0], t - a), ty = lerp(P[a][1], P[a + 1][1], t - a); arm(-40, 330, tx - 40, ty + 30, VEIL, T.skin, 0, 1);
        });
      } else if (k0 === 'b') {
        wash(['#6f5042', '#8a6650']); lens(v, 1, () => { box(-1600, 90, 3600, 900, '#7a5544'); for (let n = 0; n < 9; n++) limb([[-260 + n * 110, 92], [-330 + n * 124, 420]], '#6a4839', 3); const u = ramp(s, 0.6, 5), x = lerp(84, 316, u); g.beginPath(); g.moveTo(46, 150); g.bezierCurveTo(120, 128, 290, 130, 352, 146); g.bezierCurveTo(372, 170, 362, 214, 340, 222); g.bezierCurveTo(250, 238, 130, 236, 58, 222); g.bezierCurveTo(34, 206, 34, 164, 46, 150); g.closePath(); g.fillStyle = '#b98a68'; g.fill(); g.strokeStyle = '#96694c'; g.lineWidth = 5; g.stroke();
          if (x > 88) { box(76, 156, x - 76, 52, '#a67656', 4); for (let k = 0; 92 + k * 30 < x - 6; k++) { const q = 92 + k * 30; if (k % 3 === 0) { limb([[q - 6, 190], [q - 6, 200]], '#7f5438', 2.6); limb([[q + 7, 190], [q + 7, 200]], '#7f5438', 2.6); oval(q, 185, 11, 6, '#7f5438'); limb([[q + 9, 181], [q + 13, 172]], '#7f5438', 4); limb([[q + 13, 172], [q + 8, 165]], '#7f5438', 2); } else if (k % 3 === 1) { limb([[q, 200], [q, 168]], '#7f5438', 2.6); for (const y of [172, 180, 188]) { limb([[q, y + 4], [q - 8, y - 3]], '#7f5438', 2.4); limb([[q, y + 4], [q + 8, y - 3]], '#7f5438', 2.4); } } else for (const y of [166, 182, 198]) limb([[q - 8, y], [q, y - 7], [q + 8, y]], '#7f5438', 2.4); } }
          limb([[x, 128], [x - 30, 92], [x - 84, 84], [x - 120, 110]], CORD, 4.4); put(x, 181, 1, () => { box(-17, -30, 34, 60, STONE, 5); const r = mod(x * 0.05); for (let k = 0; k < 3; k++) { const o = mod(r + k / 3) * 30 - 15; limb([[o, -20], [o, 20]], '#8fb4e2', 2); } box(-18, -38, 36, 10, CORD, 3); box(-18, 28, 36, 10, CORD, 3); }); arm(x + 170, -30, x + 26, 118, J.cloth, J.skin, 0, 1.05);
        });
      } else if (k0 === 'c') {
        wash(['#2f2352', '#7d4672', '#c96a5a']); lens(v, 0.2, () => stars(0.5, now)); lens(v, 1, () => { const u = ramp(s, 0.6, 3), y = Math.sin(now * 1.2) * 2; arm(330, -130, lerp(276, 246, u), lerp(96, 124, u) + y, J.cloth, J.skin, 0, 1.15); arm(70, 400, lerp(120, 146, u), lerp(214, 196, u) + y, VEIL, T.skin, 0, 1.15); const gx = lerp(250, 200, u), gy = lerp(128, 158, u) + y; limb([[gx - 130, gy + 62], [gx + 150, gy - 66]], WOOD, 12); oval(gx + 156, gy - 69, 15, 12, '#6d4325'); for (const q of [0.8, 0.88]) limb([[gx - 130 + 280 * q - 2, gy + 62 - 128 * q + 5], [gx - 130 + 280 * q + 2, gy + 62 - 128 * q - 5]], '#b8433a', 11); limb([[gx - 6, gy - 2], [gx - 22, gy + 34], [gx - 4, gy + 62]], CORD, 4.4); limb([[gx + 8, gy - 6], [gx + 16, gy + 34], [gx - 4, gy + 62]], CORD, 4.4); big(gx - 4, gy + 72, 2, Math.sin(now * 1.6) * 0.12); for (const [hx, hy, c, f] of [[lerp(262, 232, u), 122 + y, J.skin, 1], [lerp(146, 166, u), 176 + y, T.skin, -1]]) for (let n = 0; n < 4; n++) limb([[hx + (n - 1.5) * 9, hy + f * -6 - (n - 1.5) * 4], [hx + (n - 1.5) * 9 + 3, hy + f * 12 - (n - 1.5) * 4]], c, 8); veilAll(0.16 * ramp(s, 4, 7)); });
      } else {
        wash(['#b8966a', '#cfae7e']); lens(v, 1, () => { box(-1600, -400, 3600, 1300, '#c4a270'); for (let n = 0; n < 30; n++) oval(-200 + RN[n] * 800, -40 + RN[n + 30] * 340, 9, 3, 'rgba(110,76,44,.16)'); const o = ramp(s, 0.3, 2), w = lerp(50, 176, o), h = lerp(30, 96, o); poly([[200 - w, 156], [200 - 20, 156 - h], [200 + w, 150], [200 + 24, 156 + h]], '#e2d3ae'); poly([[200 - w, 156], [224, 156 + h], [222, 148 + h], [200 - w + 14, 152]], '#c0ac82'); fade(ramp(s, 0.6, 1.4), () => { limb([[78, 196], [322, 110]], WOOD, 11); oval(328, 107, 14, 11, '#6d4325'); for (const q of [0.82, 0.9]) limb([[78 + 244 * q - 2, 196 - 86 * q + 5], [78 + 244 * q + 2, 196 - 86 * q - 5]], '#b8433a', 10); cordLoop(196, 116, 46, 52); big(196, 116, 2.3, -0.12); }); arm(lerp(420, 380, o), 330, lerp(330, 280, ramp(s, 2.4, 4)), lerp(260, 196, ramp(s, 2.4, 4)) + Math.sin(now * 8) * 0.8, J.cloth, J.skin, 0, 1.05); });
      }
      dip(s, B);
    },
    /** 很多年前：父亲的帐篷，那件长袍 */
    memory({ s, now, p }) {
      const v = cam(p, now); wash(['#3a282b', '#5a4038', '#6f5042']);
      lens(v, 1, () => {
        for (let k = -7; k < 12; k++) poly([[k * 76 - 40, -400], [k * 76 + 2, -400], [k * 70 + 10, 214], [k * 70 - 26, 214]], 'rgba(30,18,24,.22)'); flat(214, '#7a5544'); box(60, 244, 200, 8, '#96483f', 3); for (let k = 0; k < 10; k++) limb([[70 + k * 20, 245], [70 + k * 20, 250]], '#e0b878', 2);
        crowd([['jacobold', 128, 246, { sit: 1, seat: 14, lean: 0.26, nod: 0.4, h1: [38, -22 + Math.sin(now * 2.6) * 1.5] }], ['simeon', 326, 244, { face: -1, nod: 0.3 }], ['judah', 290, 246, { face: ramp(s, 3, 3.1) > 0.5 ? 1 : -1, nod: 0.45, h1: [14, -44] }], ['reuben', 362, 246, { face: -1, nod: 0.35 }]], now);
        poly([[150, 252], [196, 238], [250, 246], [212, 260]], '#d8c9a8'); put(200, 248, 0.72, () => { limb([[30, -13], [58, -9], [74, 1]], DIM[0], 12); limb([[46, -11], [54, -9.6]], DIM[3], 12.4); limb([[64, -5], [68, -2.6]], DIM[2], 12.4); limb([[-30, -10], [-56, -7], [-66, 2]], DIM[5], 12); limb([[-46, -8], [-50, -7.6]], DIM[1], 12.4); g.beginPath(); g.moveTo(-52, 2); g.bezierCurveTo(-58, -8, -40, -11, -34, -19); g.bezierCurveTo(-26, -31, -8, -25, 2, -30); g.bezierCurveTo(16, -36, 24, -19, 36, -17); g.bezierCurveTo(46, -13, 60, -8, 56, 3); for (let n = 0; n < 9; n++) g.lineTo(50 - n * 12, n % 2 ? 2 : 9 + (n % 3) * 3); g.closePath(); g.save(); g.clip(); for (let n = 0; n < 15; n++) { const u = -62 + n * 9; g.beginPath(); g.moveTo(u - 8, 14); g.bezierCurveTo(u - 2, -6, u + 12, -14, u + 7 + Math.sin(n) * 7, -40); g.strokeStyle = DIM[n % 12]; g.lineWidth = 9.6; g.stroke(); } g.restore(); });
        glow(196, 214, 170, 0.22, '255,214,150'); veilAll(0.24, '60,40,60');
      });
    },
    /** 生产的屋子。人盖着被躺着，端端正正 */
    birth({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, k0 = m[0], d = p.day; wash(['#5b3f42', '#7a5650', '#93695a']);
      lens(v, 1, () => {
        box(-1600, 216, 3600, 700, '#5f443c'); limb([[-1600, 216], [1900, 216]], '#4a342e', 3); box(228 - 200, 66, 76, 82, '#4a342e', 6); g.save(); g.beginPath(); g.roundRect(34, 72, 64, 70, 4); g.clip(); box(30, 70, 72, 76, '#1d2650'); for (let k = 0; k < 8; k++) oval(38 + RN[k] * 56, 76 + RN[k + 9] * 50, 1, 1, '#f0ecff'); if (d > 0) fade(d, () => { const q = g.createLinearGradient(0, 72, 0, 142); q.addColorStop(0, '#8a5f86'); q.addColorStop(0.6, '#f0a878'); q.addColorStop(1, '#f9d9a0'); g.fillStyle = q; g.fillRect(30, 70, 72, 76); oval(70, 128, 10, 10, '#ffeebd'); }); g.restore(); if (d > 0) { poly([[40, 142], [96, 142], [300, 262], [190, 262]], `rgba(255,220,160,${0.22 * d})`); glow(66, 110, 120, 0.4 * d); }
        box(310, 168, 60, 7, '#4a342e', 2); jar(326, 168, 0.6, '#b0653a'); box(338, 158, 26, 10, '#e9dcc0', 2); 
        const br = Math.sin(now * 1.8); box(70, 232, 196, 16, '#8a6a4c', 5); box(66, 226, 40, 12, '#e9dcc0', 6);
        if (k0 !== 'd') { g.save(); g.beginPath(); g.rect(60, 120, 112, 118); g.clip(); put(228, 232, 1, () => person('tamar', 0, 0, { h1: [10, -56], h2: [4, -46], breath: br * 0.6 }), -Math.PI / 2); g.restore(); g.beginPath(); g.moveTo(150, 238); g.bezierCurveTo(150, 214, 170, 202 - br, 192, 204 - br); g.bezierCurveTo(222, 206, 244, 214, 254, 238); g.closePath(); g.fillStyle = '#c9856a'; g.fill(); limb([[170, 210], [178, 236]], '#a8674f', 2.4); limb([[204, 207], [212, 236]], '#a8674f', 2.4); limb([[150, 237], [254, 237]], '#e8cf9a', 2.4); }
        if (k0 === 'a') crowd([['midwife', 292, 246, { face: -1, sit: 1, seat: 16, lean: 0.24, h1: [38, -34 + br * 1.4], h2: [28, -30] }]], now);
        if (k0 === 'b') { const u = ramp(s, 0.3, 1.8); crowd([['midwife', 284, 246, { face: -1, h1: [30, -56 - 14 * u], h2: [22, -50 - 14 * u], nod: -0.06 }]], now); baby(256, 184 - 14 * u, 1.05, -1, 0, now); }
        if (k0 === 'c') { crowd([['midwife', 296, 246, { face: -1, sit: 1, seat: 16, h1: [30, -40], h2: [20, -34], nod: 0.2 }]], now); baby(268, 200, 1.05, 1, 1, now); baby(222, 214, 0.95, -1, 0, now + 1); }
        if (k0 === 'd') { tamar('tamar', 176, 240, { sit: 1, seat: 16, nod: 0.24 + Math.sin(now * 0.8) * 0.06, legs: 'cross', h1: [12, -28], h2: [-2, -28] }, { now }); limb([[166, 190], [140, 214], [160, 222]], MORE.tamar.shade, 9); limb([[182, 190], [214, 214], [192, 222]], MORE.tamar.cloth, 9); baby(152, 205, 1.05, -1, 0, now + 1); baby(202, 206, 1.05, 1, 1, now); oval(162, 217, 4.4, 4.4, '#8f5c3c'); oval(191, 218, 4.4, 4.4, T.skin); crowd([['midwife', 292, 246, { face: -1, h1: [14, -50], h2: [10, -48], nod: 0.14 }]], now); jar(330, 244, 0.96, '#d98a4a'); }
        const n = 1 - d; veilAll(0.18 * n); glow(330, 150, 170, 0.26 * n, '255,184,104'); if (n > 0.05) oil(352, 158, 0.9, now, n);
      });
      dip(s, B);
    },
    /** 近看：小手和红线 */
    hand({ s, now, p, B }) {
      const v = cam(p, now), back = B.p.m === 'a2' ? ramp(s, 0.4, 2.2) : 0, out = B.p.m === 'a1' ? ramp(s, 0, 1.4) : 1; wash(['#6b4640', '#8a5c4e', '#a87260']);
      lens(v, 1, () => {
        glow(300, 40, 300, 0.4, '255,190,110'); const next = back && s > 2.6, x = next ? lerp(-80, 138, ramp(s, 2.7, 4.6)) : lerp(30, 150, out) - back * 230, q = Math.sin(now * 2.2) * 2 - (next ? 18 : 0), sk = next ? '#b9805c' : '#c98f6a';
        limb([[x - 170, 176], [x, 158 + q]], sk, 46); oval(x + 14, 156 + q, 32, 29, sk); for (let n = 0; n < 4; n++) { const w = Math.sin(now * 2 + n) * 3; limb([[x + 30, 138 + n * 12 + q], [x + 56 + (n === 1 || n === 2 ? 6 : 0), 128 + n * 15 + q + w]], sk, 14); } limb([[x + 6, 136 + q], [x + 28, 108 + q]], sk, 14);
        const tie = next ? 0 : B.p.m === 'a1' ? ramp(s, 2.2, 4) : 1; if (tie > 0.02) { const wx = x - 26, wy = 161 + q; for (const o of [0, 6]) { g.beginPath(); g.moveTo(wx + o - 2, wy - 23); g.quadraticCurveTo(wx + o + 6, wy, wx + o + 2, wy - 23 + 47 * tie); g.strokeStyle = RED; g.lineWidth = 5; g.lineCap = 'round'; g.stroke(); } if (tie > 0.9) { limb([[wx + 2, wy - 24], [wx - 16, wy - 44], [wx - 4, wy - 48], [wx + 3, wy - 26]], RED, 4); limb([[wx + 4, wy - 24], [wx + 26, wy - 40], [wx + 34, wy - 28 + q]], RED, 4); } }
        { const hem = (o) => { g.beginPath(); g.moveTo(8 + o, -300); g.bezierCurveTo(60 + o, -40, 18 + o, 60, 34 + o, 150); g.bezierCurveTo(50 + o, 230, 26 + o, 300, 40 + o, 700); }; for (const [o, c] of [[0, '#a8674f'], [-34, '#c9856a']]) { hem(o); g.lineTo(-900, 700); g.lineTo(-900, -300); g.closePath(); g.fillStyle = c; g.fill(); } hem(0); g.strokeStyle = '#e8cf9a'; g.lineWidth = 5; g.stroke(); }
        if (B.p.m === 'a1') { const u = ramp(s, 1, 2.2); if (s < 4.4) limb([[x - 24, 140 + q], [lerp(300, 210, u), lerp(120, 98, u)]], RED, 4 * cl(s)); arm(470, 20, lerp(330, 226, u), lerp(90, 96, u) + Math.sin(now * 4) * 2 * (1 - tie), MORE.midwife.cloth, MORE.midwife.skin, 0, 1.1); }
        else { const u = ramp(s, 0.6, 2); arm(480, 30, lerp(226, 310, u), lerp(96, 120, u), MORE.midwife.cloth, MORE.midwife.skin, 1, 1.1); }
      });
      dip(s, B);
    },
    /** 埃及：波提乏家的院子，约瑟 */
    egypt({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 120, 18], hills: null });
      lens(v, 0.8, () => { palm(20, 214, 1.2, now); palm(420, 214, 1.35, now); });
      lens(v, 1, () => { box(-1600, 120, 3600, 110, '#d9b888'); box(-1600, 110, 3600, 13, '#c09a68'); limb([[-1600, 206], [1900, 206]], '#c96a4c', 4); limb([[-1600, 213], [1900, 213]], '#2f7fa0', 3.4); flat(226, '#c79a6c'); for (const x of [40, 150, 290, 400]) { box(x - 12, 36, 24, 192, '#ead3a4'); box(x + 3, 36, 9, 192, '#cdb080'); poly([[x - 12, 40], [x - 20, 14], [x + 20, 14], [x + 12, 40]], '#5f9a7a'); box(x - 18, 222, 36, 9, '#c2a070', 2); } box(-1600, -2, 3600, 17, '#d9bc88'); box(-1600, 4, 3600, 5, '#2f7fa0'); const x = 180 + ramp(s, 0, 4) * 34, w = s < 4; crowd([['josephp', x, 250, { step: w ? now * 4 : null, h1: [15, -64], h2: [11, -56], nod: w ? 0.05 : -0.1 }]], now); jar(x + 15, 206, 0.86, '#c98a4a'); oval(x + 17, 189, 4, 4, FOLK.joseph.skin); veilAll(0.1); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
