// 《使徒行传》第 4 章，「讲成故事」的写法：上一次被人问起时说「不认识」的人，这一次站在公会当中。
// 布景在 acts-stage.js，人物长相在 bible-stage.js。p 里的 cx、cy、z 是镜头；m 是这个布景里正在演哪一段（直接换，不慢慢变）。耶稣和圣灵只画成光。
import { TAU, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, COUNCIL, PORTICO, STREET, UPPER, actsStage } from './acts-stage.js';
import { GOSPEL_FOLK } from './gospel-stage.js';

const START = {
  porch: { cx: 200, cy: 140, z: 0.95, m: 0, come: 0, grab: 0 },
  jail: { cx: 200, cy: 140, z: 0.95, x: 0 },
  cell: { cx: 180, cy: 150, z: 1, mem: 0 },
  town: { cx: 200, cy: 140, z: 0.95, lit: 0, m: 0 },
  hall: { cx: 200, cy: 145, z: 0.95, m: 0, x: 0, look: 0, spirit: 0, mad: 0, lean: 0 },
  night: { cx: 170, cy: 150, z: 1, ask: 0 },
  tomb: { cx: 200, cy: 140, z: 1, light: 0 },
  build: { cx: 200, cy: 145, z: 1, m: 0, t: 0 },
  door: { cx: 200, cy: 145, z: 1, m: 0, sun: 0 },
  crowd: { cx: 200, cy: 140, z: 0.95, m: 0, x: 0 },
  lake: { cx: 200, cy: 140, z: 0.95, a: 0 },
  home: { cx: 200, cy: 145, z: 0.95, m: 0, x: 0, up: 0, lamp: 1, shake: 0, light: 0 },
  kings: { cx: 200, cy: 140, z: 0.95, m: 0, a: 0 },
  lamp: { cx: 200, cy: 150, z: 1, shake: 0 },
  share: { cx: 200, cy: 145, z: 0.95, m: 0, x: 0 },
  isle: { cx: 200, cy: 140, z: 0.9, x: 0 },
  field: { cx: 200, cy: 140, z: 0.95, x: 0 },
  gift: { cx: 200, cy: 150, z: 1, down: 0 },
};
export const BEATS = chain(START, [
  ['彼得的话还没有说完', 'porch', 5, { m: 0, cx: 190, cy: 160, z: 1.5 }],
  ['人群从后面分开', 'porch', 7, { m: 1, come: 1, cx: 120, cy: 142, z: 0.95 }],
  ['还有几个撒都该人', 'porch', 7, { m: 1, come: 1, cx: -10, cy: 160, z: 1.7 }],
  ['让他们恼火的有两件事', 'porch', 7, { m: 2, come: 1, cx: 100, cy: 156, z: 1.3 }],
  ['守卫的手按到彼得肩上', 'porch', 6, { m: 3, come: 1, grab: 1, cx: 176, cy: 152, z: 2 }],
  ['太阳已经落到墙后面', 'jail', 7, { x: 1, cx: 200, cy: 140, z: 0.95 }],
  ['牢里很黑', 'cell', 9, { mem: 1, cx: 140, cy: 150, z: 1.25 }],
  ['明天他们问起来', 'cell', 6, { mem: 0.25, cx: 128, cy: 186, z: 2.2 }],
  ['听过的话还在一家一家地传', 'town', 8, { lit: 1, cx: 190, cy: 134, z: 0.82 }],
  ['第二天，城里说话最有分量的人', 'hall', 7, { m: 0, x: 1, cx: 210, cy: 134, z: 0.76 }],
  ['大祭司亚那来了', 'hall', 7, { m: 0, x: 1, cx: 346, cy: 146, z: 1.65 }],
  ['他们一排一排坐着', 'hall', 8, { m: 1, x: 1, cx: 200, cy: 140, z: 0.9 }],
  ['周围是好料子的长袍', 'hall', 6, { m: 1, x: 1, cx: 124, cy: 196, z: 2.1 }],
  ['你们凭什么能力', 'hall', 6, { m: 2, x: 1, cx: 306, cy: 146, z: 1.5 }],
  ['约翰看了彼得一眼', 'night', 8, { ask: 1, cx: 130, cy: 160, z: 1.6 }],
  ['彼得被圣灵充满', 'hall', 7, { m: 3, x: 1, spirit: 1, cx: 150, cy: 144, z: 1.4 }],
  ['如果我们今天受审问', 'hall', 7, { m: 3, x: 1, spirit: 0.5, cx: 226, cy: 146, z: 1.08 }],
  ['他指着旁边', 'hall', 6, { m: 4, x: 1, cx: 116, cy: 162, z: 1.75 }],
  ['这个人健健康康地站在', 'hall', 6, { m: 4, x: 1, cx: 74, cy: 172, z: 2 }],
  ['你们把他钉了十字架', 'tomb', 8, { light: 1, cx: 176, cy: 148, z: 1.2 }],
  ['昨天他们抓人', 'hall', 6, { m: 5, x: 1, lean: 1, cx: 344, cy: 144, z: 1.8 }],
  ['他又讲起一块石头', 'build', 6, { m: 0, t: 0, cx: 200, cy: 146, z: 0.95 }],
  ['工匠在石头堆里挑', 'build', 8, { m: 1, t: 1, cx: 262, cy: 180, z: 1.6 }],
  ['他回头去看草里那一块', 'build', 8, { m: 2, t: 1, cx: 172, cy: 146, z: 1.4 }],
  ['除他以外', 'hall', 8, { m: 3, x: 1, spirit: 0.4, cx: 154, cy: 156, z: 1.95 }],
  ['坐着的人都觉得奇怪', 'hall', 7, { m: 10, x: 1, cx: 176, cy: 164, z: 1.6 }],
  ['有人认出来了', 'hall', 6, { m: 5, x: 1, lean: 1, look: 1, cx: 224, cy: 150, z: 1.5 }],
  ['想要驳他', 'hall', 6, { m: 4, x: 1, cx: 84, cy: 196, z: 2.3 }],
  ['他们叫彼得和约翰先到外面去', 'door', 7, { m: 0, cx: 196, cy: 146, z: 1.05 }],
  ['门里面，几个头', 'hall', 7, { m: 6, x: 1, cx: 306, cy: 148, z: 1.6 }],
  ['住在耶路撒冷的人全都', 'crowd', 7, { m: 0, cx: 200, cy: 138, z: 0.86 }],
  ['他们商量出一个办法', 'hall', 7, { m: 6, x: 1, cx: 290, cy: 138, z: 2.1 }],
  ['门又开了。两个人被叫回来', 'hall', 7, { m: 7, x: 1, cx: 220, cy: 146, z: 1.12 }],
  ['听起来不难', 'door', 7, { m: 1, sun: 1, cx: 230, cy: 146, z: 1 }],
  ['门开着，外面有太阳', 'door', 6, { m: 1, sun: 1, cx: 176, cy: 160, z: 1.7 }],
  ['听从你们而不听从上帝', 'hall', 7, { m: 8, x: 1, cx: 150, cy: 158, z: 1.7 }],
  ['因为我们看见的', 'lake', 9, { a: 1, cx: 216, cy: 142, z: 1.05 }],
  ['大厅里的声音大了起来', 'hall', 7, { m: 9, x: 1, mad: 1, cx: 226, cy: 142, z: 0.95 }],
  ['因为外面站满了百姓', 'crowd', 6, { m: 0, cx: 130, cy: 148, z: 1.05 }],
  ['那个人四十多岁了', 'crowd', 8, { m: 1, x: 1, cx: 180, cy: 164, z: 1.6 }],
  ['他们只好把两个人放了', 'crowd', 6, { m: 2, x: 1, cx: 290, cy: 152, z: 1.3 }],
  ['彼得和约翰回到自己人那里', 'home', 7, { m: 0, x: 1, cx: 180, cy: 146, z: 1 }],
  ['往后，每说一次那个名字', 'home', 6, { m: 0, x: 1, cx: 262, cy: 158, z: 1.7 }],
  ['然后他们一起高声祷告', 'home', 8, { m: 1, x: 1, up: 1, cx: 200, cy: 140, z: 0.92 }],
  ['他们念起圣灵借着大卫说的', 'kings', 8, { m: 0, a: 0.3, cx: 170, cy: 150, z: 1.25 }],
  ['诗里说，地上的君王', 'kings', 7, { m: 0, a: 1, cx: 214, cy: 136, z: 0.84 }],
  ['这首诗，他们不久以前', 'kings', 8, { m: 1, a: 1, cx: 200, cy: 142, z: 1 }],
  ['可是他们在祷告里说', 'kings', 8, { m: 2, a: 1, cx: 200, cy: 128, z: 0.9 }],
  ['现在，该求什么呢', 'home', 6, { m: 0, x: 1, cx: 150, cy: 160, z: 1.8 }],
  ['求你看看他们的恐吓', 'home', 8, { m: 1, x: 1, up: 1, light: 0.7, cx: 172, cy: 146, z: 1.55 }],
  ['祷告完了。桌上的灯', 'lamp', 6, { shake: 0.4, cx: 200, cy: 150, z: 1.15 }],
  ['接着是墙，是地', 'home', 7, { m: 2, x: 1, up: 0, shake: 1, light: 0.6, cx: 200, cy: 138, z: 0.86 }],
  ['他们都被圣灵充满', 'home', 8, { m: 3, x: 1, up: 0, light: 1, cx: 200, cy: 146, z: 1.1 }],
  ['信的人这么多，心却是一个', 'share', 7, { m: 0, cx: 200, cy: 142, z: 0.88 }],
  ['有田的卖了田', 'share', 8, { m: 1, x: 1, cx: 220, cy: 158, z: 1.4 }],
  ['谁缺什么，就分给谁', 'share', 7, { m: 2, x: 1, cx: 150, cy: 162, z: 1.7 }],
  ['有一个人叫约瑟', 'isle', 8, { x: 1, cx: 220, cy: 138, z: 0.95 }],
  ['他有一块田', 'field', 8, { x: 1, cx: 190, cy: 146, z: 1.15 }],
  ['钱袋很沉', 'gift', 7, { down: 1, cx: 200, cy: 160, z: 1.15 }],
  ['这件事大家都知道了', 'share', 8, { m: 3, x: 1, cx: 118, cy: 160, z: 1.75 }],
]);

const Q = (base, more) => ({ ...FOLK[base], ...more }), robe = (c, d) => ({ cloth: c, top: c, shade: d });
/** 本章配角；使徒、瘸腿的人、公会的人在 acts-stage.js 的 ACTS_FOLK 里 */
const CREW = { pilate: GOSPEL_FOLK.pilate,
  priestw: Q('man', { hair: '#3a2a22', beard: '#3a2a22', ...robe('#f1ead8', '#cbc1a8'), sash: '#b8433a', turban: '#fbf5e6' }), chief: Q('soldier', { ...robe('#3a4f80', '#2a3a62'), sash: '#e0b060', edge: '#f0c46a', turban: '#c9a24a', beard: '#2a1c1a', armour: 1 }),
  sadd: Q('man', { ...robe('#7a3f7f', '#5c2d61'), sash: '#f0b451', edge: '#f4cf7d', wrap: '#e9ddc4', band: '#f0b451', hair: '#4a3a30', beard: '#4a3a30' }), sadd2: Q('man', { ...robe('#2f6f66', '#22534c'), sash: '#f0b451', edge: '#f4cf7d', wrap: '#f0e6d0', band: '#2f6f66', hair: '#8a8078', beard: '#8a8078' }),
  caiaphas: FOLK.highpriest, highpriest: { ...FOLK.highpriest, cloth: '#8a6a9a', top: '#8a6a9a', shade: '#6a4e78' } /* 坐着的是亚那 */, scribe: Q('man2', { ...robe('#d9c79a', '#b5a272'), wrap: '#fbf5e6', band: '#6a5a86', beard: '#4a3a30' }), front: Q('man', { ...robe('#a85f50', '#84463a'), sash: '#e0c07a', wrap: '#e6d8b4', band: '#84463a' }), maid: Q('woman', { ...robe('#8a6f9a', '#6a5378'), sash: '#e2c88f', wrap: '#d8cbe0', band: '#6a5378' }),
};
const DYE = ['#8f6f9a', '#b0713f', '#5a8a94', '#c9b48a', '#7a8f5a', '#a85f50', '#6f7f9a', '#d0a45a'], SKIN = ['#a26a44', '#b57c55', '#94603d'], HAIR = ['#2a1c1a', '#4a3024', '#e6dfd2', '#1d1518'], VEIL = ['#e6d8b4', '#dcb0ba', '#b4d0d4', '#d8cfb8'];
const ri = (n) => ((n % 500) + 500) % 500;

/** 这几章自己的零件：中景的人群、特写的脚、钱、空坟、院子里的火、监牢外面 */
function props(S, K, A) {
  const { g } = K, { poly, limb, box, oval, glow, put, lens, person, sky, flat } = S, { mix } = A, GOLD = '#e8b04c', WOOD2 = '#6b4530';
  /** 一群人：站着的小人影。face 朝哪边，up 几成的人举着手，bow 低头 */
  const mob = (x0, x1, y, now, { step = 26, rows = 1, face = 1, k = 1, seed = 0, up = 0, skip } = {}) => {
    for (let r = rows - 1; r >= 0; r--) for (let x = x0 + (r % 2) * step * 0.5, n = 0; x < x1; x += step, n++) {
      const i = ri(n * 7 + r * 53 + seed * 31), X = x + (RN[i] - 0.5) * 9, q = k * (0.92 + RN[i + 40] * 0.12), Y = y - r * 15 * k; if (skip && skip(X)) continue;
      const c = DYE[(n * 3 + r * 5 + seed) % 8], sk = SKIN[(n + r + seed) % 3], hr = HAIR[(n * 2 + r + seed) % 4], f = typeof face === 'function' ? face(X) : face, w = (n + r) % 3 === 1, b = Math.sin(now * 1.1 + i) * 0.7;
      put(X, Y, q, () => { limb([[-5, 0], [-1, 0]], sk, 5); limb([[4, 0], [9, 0]], sk, 5); box(-10.5, -82 + b, 21, 82, c, 8); box(-10.5, -60, 7, 58, 'rgba(40,20,30,.16)', 3); limb([[-9, -46], [9, -46]], VEIL[(n + r) % 4], 4); if (RN[i + 90] < up) { limb([[5, -74 + b], [15, -88], [14, -104 + b * 2]], c, 7); oval(14, -106 + b * 2, 3.8, 3.8, sk); }
        if (w) { oval(-1.6, -94 + b, 11.4, 12, VEIL[(n + seed) % 4]); poly([[-12, -94], [-2, -84], [-6, -66], [-15, -68]], VEIL[(n + seed) % 4]); } else oval(-1.8, -96 + b, 10.4, 10.6, hr); oval(2, -93 + b, 8.2, 9.4, sk); poly([[-8, -96 + b], [-4, -104 + b], [4, -105 + b], [10, -99 + b], [2, -99.6 + b], [-3, -95 + b]], w ? VEIL[(n + seed) % 4] : hr); if (!w && (n + r) % 2) poly([[-2, -89 + b], [10, -90 + b], [7, -78], [2, -76]], hr); }, 0, f);
    }
  };
  /** 大石块砌的墙 */
  const ashlar = (x0, x1, y0, y1, c = M2, d = 'rgba(120,90,60,.16)', h = 24) => { box(x0, y0, x1 - x0, y1 - y0, c); for (let r = 0, y = y0; y < y1 - 3; y += h, r++) for (let x = x0 + (r % 2) * h, n = 0; x < x1 - h * 1.8; x += h * 2.1, n++) if (RN[ri(n * 13 + r * 37)] > 0.5) box(x + 2, y + 2, h * 2.1 - 4, Math.min(h, y1 - y) - 4, d, 3); };
  /** 监牢外面：门在正中 x = 220，两个看守在两边。open 门开了多少 */
  const jail = (v, now, { time = 'night', open = 0, light = 0 } = {}) => {
    sky(time, v, now, { hills: time === 'night' ? ['#222a52', '#1c2346'] : ['#a08a9a', '#8f7a86'], sun: time === 'night' ? [72, 34, 11] : [70, 112, 15], y: 190 });
    lens(v, 1, () => { ashlar(60, 420, 8, 226, '#a8977c', 'rgba(80,60,50,.16)', 26); box(50, -2, 380, 14, '#8c7b62', 2); for (let n = 0; n < 12; n++) box(56 + n * 32, -16, 20, 16, '#8c7b62', 1); ashlar(-1600, 60, 90, 226, '#98876e', 'rgba(80,60,50,.14)', 24); ashlar(420, 2000, 90, 226, '#98876e', 'rgba(80,60,50,.14)', 24); for (const x of [110, 330]) { box(x, 50, 26, 26, '#2a2230', 2); for (const u of [7, 13, 19]) limb([[x + u, 50], [x + u, 76]], '#6a6470', 2.4); }
      box(180, 84, 80, 144, '#6a5a48', 4); box(188, 92, 64, 136, '#17131f'); if (open > 0.01 && light > 0.01) { box(188, 92, 64, 136, `rgba(255,240,200,${light * open})`); glow(220, 160, 170, 0.7 * light * open, '255,240,200'); } const w = lerp(64, 14, open); box(252 - w, 92, w, 136, '#7a4e34', 2); for (const y of [110, 156, 202]) box(252 - w, y, w, 7, '#4a4450', 1); if (open < 0.3) { box(184, 164, 72, 9, '#5a4030', 2); box(196, 176, 14, 16, '#b9b2a4', 2); }
      A.paving(226, '#b7a283', time); });
  };
  /** 山坡上的空坟：石头滚开了，里面有光（不画人） */
  const tomb = (v, now, light) => { sky('dawn', v, now, { hills: ['#8f7a96', '#7a6a80'], sun: null }); lens(v, 0.5, () => { for (const [x, k] of [[60, 0.8], [88, 1], [116, 0.8]]) { limb([[x, 170], [x, 170 - 44 * k]], '#5a4450', 3.6 * k); limb([[x - 12 * k, 170 - 34 * k], [x + 12 * k, 170 - 34 * k]], '#5a4450', 3.4 * k); } S.ridge(180, 16, '#7f6f70', 0.02, 2); }); lens(v, 1, () => { poly([[120, 240], [146, 110], [210, 62], [320, 70], [420, 40], [700, 20], [1900, -20], [1900, 260], [120, 260]], '#a08c78'); poly([[320, 70], [420, 40], [700, 20], [1900, -20], [1900, 260], [360, 260]], '#8c7966'); g.beginPath(); g.moveTo(208, 236); g.lineTo(208, 176); g.arc(244, 176, 36, Math.PI, TAU); g.lineTo(280, 236); g.fillStyle = mix('#241c26', '#fff0c4', light); g.fill(); glow(244, 190, 210, 0.85 * light, '255,238,190'); oval(318, 200, 38, 40, '#75634f'); oval(312, 200, 38, 40, '#bba68c'); for (let n = 0; n < 5; n++) limb([[296 + n * 8, 182 + (n % 2) * 14], [306 + n * 8, 186 + (n % 2) * 14]], 'rgba(90,70,50,.35)', 2); flat(236, '#a3906c'); poly([[208, 236], [280, 236], [330, 300], [110, 300]], `rgba(255,240,190,${0.4 * light})`); for (const [x, q] of [[60, 1], [100, 0.7], [400, 0.9], [-40, 0.8]]) S.bush(x, 244, q, '#7f9460'); }); };
  /** 大祭司院子里的那一夜：一盆火，彼得和使女 */
  const fireNight = (v, now, ask) => { sky('night', v, now, { hills: null }); lens(v, 0.7, () => { ashlar(-1300, 1700, 60, 220, '#4a4660', 'rgba(255,255,255,.04)', 26); for (let n = -6; n < 10; n++) { box(n * 130 + 20, 96, 46, 124, '#2c2a42', 22); } box(280, 116, 46, 104, '#c98a4a', 22); }); lens(v, 1, () => { flat(218, '#3f3a50'); glow(196, 200, 190, 0.6, '255,150,80'); person('tguard', 306, 236, { face: -1, h1: [24, -52], h2: [18, -50] }); S.blaze(200, 238, 36, 46, now); for (const u of [-1, 1]) limb([[200 - u * 22, 242], [200 + u * 20, 236]], '#5a3626', 6); person('peter', 138, 240, { face: ask > 0.5 ? 1 : 1, h1: [26, -48], h2: [22, -44], lean: 0.12, nod: 0.12 + ask * 0.25 }); person('maid', 76, 240, { h1: ask > 0.3 ? [36, -72] : [18, -54] }); }); };
  /** 特写：一只穿凉鞋的脚，脚底在 (x, y)。shoe 换成好皮鞋的颜色 */
  const foot = (x, y, { skin = '#a2653d', sole = '#7a5236', strap = '#5a3826', shoe = null, rot = 0, bare = 0, k = 1, grey = 0 } = {}, face = 1) => put(x, y, k, () => {
    limb([[-5, -110], [-4, -18]], skin, 23); poly([[-16, -26], [-17, -5], [44, -4], [49, -9], [36, -17], [10, -30]], skin); for (let n = 0; n < 4; n++) oval(35 + n * 4.4, -7 - n * 0.6, 6, 5.4, skin); if (!bare || shoe) box(-20, -5, 74, 8, sole, 4);
    if (shoe) { poly([[-18, -40], [-19, -4], [50, -4], [53, -9], [38, -20], [12, -32], [9, -44]], shoe); limb([[-17, -40], [9, -43]], GOLD, 4); limb([[14, -31], [24, -6]], GOLD, 2.4); limb([[-17, -5], [50, -5]], 'rgba(30,14,20,.35)', 3); } else if (!bare) { limb([[13, -30], [28, -5]], strap, 5.4); limb([[33, -18], [14, -5]], strap, 5); limb([[-16, -24], [9, -31]], strap, 5); } if (grey) for (let n = 0; n < 12; n++) oval(-14 + RN[n + 3] * 58, -4 - RN[n + 33] * 16, 2.4, 1.6, 'rgba(226,206,172,.75)');
  }, rot, face);
  /** 特写：一个人的下半身走过去。x 身子在哪，ph 步子（null 站着），c d 衣服 */
  const strider = (x, y, ph, c, d, o = {}, k = 1, face = 1) => put(x, y, k, () => { const s = ph === null ? 0 : Math.sin(ph), l1 = ph === null ? 0 : Math.max(0, Math.cos(ph)) * 16, l2 = ph === null ? 0 : Math.max(0, -Math.cos(ph)) * 16; foot(-18 - s * 44, -l2, { ...o, rot: l2 * 0.018, skin: '#8a5738' }); foot(16 + s * 44, -l1, { ...o, rot: l1 * 0.018 }); const a = Math.min(-18 - s * 44, 16 + s * 44) - 28, b = Math.max(-18 - s * 44, 16 + s * 44) + 26; poly([[-46, -420], [46, -420], [b, -72], [a, -72]], c); poly([[-46, -420], [-14, -420], [lerp(a, b, 0.32), -72], [a, -72]], d); limb([[a, -72], [b, -72]], o.trim ?? '#e8cf9a', 6); }, 0, face);
  /** 小钱袋，底在 (x, y) */
  const purse = (x, y, k = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-5, -20); g.bezierCurveTo(-22, -14, -20, 1, -10, 1); g.lineTo(10, 1); g.bezierCurveTo(20, 1, 22, -14, 5, -20); g.closePath(); g.fillStyle = '#a5713f'; g.fill(); limb([[-6, -20], [6, -20]], '#e8cf9a', 3); poly([[-6, -21], [-9, -28], [0, -25], [9, -28], [6, -21]], '#a5713f'); });
  const still = (x, to) => Math.abs(x - to) < 1.5;
  /** 夜里、傍晚整个压一层颜色 */
  const veil = (c) => { g.fillStyle = c; g.fillRect(-1600, -900, 3600, 2200); };
  return { mob, ashlar, jail, tomb, fireNight, foot, strider, purse, veil };
}

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...ACTS_FOLK, ...CREW }), A = actsStage(S, K), D = props(S, K, A);
  const { poly, limb, box, oval, glow, put, wash, lens, person, oil, sky, flat, cam, jar } = S, { mix } = A;
  const HALL = [['peter', 156], ['john', 114]];
  /** 大祭司亚那坐着，该亚法和撒都该人站在他后面 */
  const bench = (now, o = {}, c = {}) => { const w = Math.sin(now * 1.2); person('highpriest', COUNCIL.seat, COUNCIL.dais, { sit: 1, seat: COUNCIL.sitH, face: -1, breath: w * 0.6, ...o }); person('caiaphas', 384, 230, { face: -1, ...c }); person('sadd', 424, 238, { face: -1, breath: -w * 0.5 }); };

  return {
    porch({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, F = PORTICO.floor, w = Math.sin(now * 1.3); A.portico(v, now, { time: 'dusk' });
      lens(v, 1, () => {
        const part = m ? 90 : 0; D.mob(-460 - part, 66 - part * 2.4, F - 7, now, { face: 1, rows: 3, seed: 2 }); D.mob(318, 760, F - 7, now, { face: -1, rows: 3, seed: 7, up: m === 3 ? 0.2 : 0 });
        const f = m ? -1 : 1; if (m < 3) { person('john', 116, F, { face: f }); person('peter', 160, F + 1, { face: f, h1: m ? [22, -54] : [34, -72 + w * 2], h2: m ? null : [26, -54] }); person('lame', 206, F + 3, { face: f, nod: 0.06 }); }
        if (m === 1 || m === 2) { const x = lerp(-330, 0, p.come), go = p.come < 0.985 ? now * 6 : null; [['sadd2', -128], ['sadd', -90], ['tguard', -52], ['chief', -12], ['priestw', 28]].forEach(([q, u], n) => person(q, x + u + (m === 2 ? 26 : 0), F + 2 + (n % 2) * 3, { step: go === null ? null : go + n, lean: go === null ? 0.05 : 0.12, h1: m === 2 && n === 4 ? [36, -72 + w * 3] : n === 1 ? [16, -56] : null })); }
        if (m === 3) { person('lame', 262, F, { face: -1, h1: [18, -56] }); const q = p.grab; person('peter', 170, F + 1, { face: -1, nod: 0.12 }); person('john', 220, F + 1, { nod: 0.1 }); person('chief', 134, F + 4, { h1: [lerp(10, 33, q), lerp(-44, -84, q)] }); person('tguard', 254, F + 4, { face: -1, h1: [lerp(10, 31, q), lerp(-44, -83, q)] }); person('priestw', 88, F + 2, { h1: [20, -58] }); }
      });
    },
    /** 天黑以前，押进监牢 */
    jail({ now, p }) {
      const v = cam(p, now); D.jail(v, now, { time: 'dusk', open: 1 }); lens(v, 1, () => { const x = lerp(-170, 60, p.x), go = p.x < 0.985 ? now * 5 : null; [['tguard', 104], ['peter', 62], ['john', 24], ['tguard', -16]].forEach(([q, u], n) => person(q, x + u, 240 + (n % 2) * 3, { step: go === null ? null : go + n, nod: q === 'tguard' ? 0 : 0.14, h1: q === 'tguard' ? [16, -60] : [6, -44] })); }); D.veil('rgba(120,40,70,.18)');
    },
    cell({ now, p }) {
      const v = cam(p, now), w = Math.sin(now); A.prison(v, now, { torch: 1 }); lens(v, 1, () => {
        const a = p.mem; if (a > 0.02) { glow(52, 112, 120, 0.7 * a, '255,150,80'); g.save(); g.globalAlpha = 0.9 * a; S.blaze(56, 150, 26, 34, now, 1); poly([[84, 152], [80, 116], [84, 98], [98, 98], [102, 118], [100, 152]], '#1a1026'); oval(91, 90, 8, 9, '#1a1026'); limb([[86, 108], [70, 122]], '#1a1026', 6); poly([[8, 152], [10, 112], [16, 100], [28, 100], [34, 152]], '#1a1026'); oval(22, 92, 8, 9, '#1a1026'); limb([[26, 108], [46, 106]], '#1a1026', 5); g.restore(); }
        person('john', 214, 240, { face: -1, sit: 1, legs: 'cross', seat: 12, nod: 0.3, breath: w * 0.5 }); person('peter', 128, 242, { sit: 1, seat: 10, nod: 0.36, lean: 0.12, h1: [28, -26], h2: [24, -24], breath: -w * 0.6 });
      });
    },
    /** 夜里的街：话从一家传到另一家，窗一扇一扇亮 */
    town({ now, p }) {
      const v = cam(p, now); A.street(v, now, { time: 'night', lit: 0.15 + 0.85 * p.lit, open: 1 }); lens(v, 1, () => { glow(346, 180, 110, 0.5, '255,206,130'); person('man', 324, STREET.step, { face: -1, h1: [26, -70 + Math.sin(now * 2) * 3] }); person('woman', 290, STREET.floor + 2, { face: 1, nod: -0.1 }); const x = ((now * 24) % 420) - 160; person('woman2', x, 244, { step: now * 5 }); person('man2', x - 34, 246, { step: now * 5 + 1.4, h1: [26, -66] }); oil(x + 28, 200, 0.7, now); person('elder', 70, 242, { h1: [24, -60] }); person('front', 112, 242, { face: -1 }); });
    },
    hall({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, F = COUNCIL.floor, w = Math.sin(now * 1.3); A.council(v, now, { seated: m === 6 ? 3 : m === 9 ? 0 : 8 });
      if (m === 9) lens(v, 0.92, () => { for (let n = 0; n < 8; n++) person(n % 2 ? 'councillor2' : 'councillor', -34 + n * 44, 201 + (n % 2) * 4, { k: 0.72, face: n > 3 ? -1 : 1, h1: n % 3 ? [26, -92 + Math.sin(now * 5 + n) * 6] : [24, -60], lean: 0.08 }); });
      if (p.spirit > 0.02) lens(v, 1, () => S.above(156, 190, p.spirit, now, '255,240,196'));
      lens(v, 1, () => {
        if (m === 0) { bench(now); person('scribe', 250, F, { face: -1, h1: [18, -54] }); A.scroll(232, F - 54, 0.6, 0.2, 1.4); for (const [q, x, n] of [['sadd2', 130, 0], ['councillor2', 176, 1], ['elder', 84, 2]]) { const X = x - (1 - p.x) * 200; person(q, X, F, { step: p.x < 0.985 ? now * 4.6 + n : null, face: 1 }); } }
        if (m === 1) { bench(now, { nod: 0.05 }); const e = m === 1 ? lerp(-210, 0, p.x) : 0, go = p.x < 0.985 ? now * 4.8 : null; HALL.forEach(([q, x], n) => { person(q, x + e, F + n * 2, { step: go === null ? null : go + n * 1.4, breath: w * 0.5 }); const X = x + e; for (let i = 0; i < 5; i++) limb([[X - 8 + RN[i + n * 9] * 14, F - 22 - RN[i + 20 + n * 9] * 50], [X - 2 + RN[i + n * 9] * 14, F - 25 - RN[i + 20 + n * 9] * 50 + (i % 3) * 3]], '#ecc95e', 1.5); }); person('tguard', 66 + e, F, { step: go }); }
        if (m === 2) { bench(now, { h1: [38, -62 + w * 2], lean: 0.08 }, { nod: 0.06 }); HALL.forEach(([q, x]) => person(q, x, F, {})); }
        if (m === 3) { bench(now); person('john', 114, F + 2, {}); person('peter', 158, F, { nod: -0.05, h1: [32, -66 + w * 2], h2: [22, -50] }); }
        if (m === 4) { bench(now, { nod: 0.1 }); person('peter', 170, F, { face: -1, h1: [38, -68 + w], h2: [10, -44] }); person('john', 212, F + 3, { face: -1 }); person('lame', 84, F + 2, { nod: -0.06, breath: w * 0.8 }); }
        if (m === 5) { bench(now, { lean: p.lean * 0.16, nod: 0.05 }, { face: p.lean > 0.5 ? -1 : 1, lean: p.lean * 0.18, h1: p.lean > 0.5 ? [28, -80] : null }); person('sadd2', 292, F, { face: -1, lean: 0.1 * p.lean, h1: p.look && p.lean > 0.5 ? [17, -88] : null }); person('lame', 82, F + 2, {}); person('john', 120, F + 2, {}); person('peter', 160, F, {}); }
        if (m === 6) { person('highpriest', COUNCIL.seat, COUNCIL.dais, { sit: 1, seat: COUNCIL.sitH, face: -1, lean: 0.2, nod: 0.1, h1: [30, -52 + w * 2] }); person('caiaphas', 372, 232, { face: -1, lean: 0.24, nod: 0.12 }); person('sadd', 288, F - 4, { lean: 0.22, nod: 0.14, h1: [26, -56 - w * 2] }); person('sadd2', 250, F - 1, { lean: 0.2, nod: 0.1 }); person('councillor2', 306, F + 5, { lean: 0.2, nod: 0.2 }); }
        if (m === 7) { bench(now, { h1: [38, -72 + w * 4], lean: 0.12 }); HALL.forEach(([q, x]) => person(q, x, F, { nod: 0.05 })); person('tguard', 70, F + 2, {}); }
        if (m === 8) { bench(now, { nod: 0.05 }); person('john', 118, F + 2, { h1: [24, -56 - w] }); person('peter', 160, F, { h1: [34, -58 + w * 2], h2: [28, -50] }); }
        if (m === 9) { person('highpriest', 318, 236, { face: -1, lean: 0.14, h1: [38, -80 + Math.sin(now * 5) * 4] }); person('caiaphas', 376, 232, { face: -1, h1: [30, -92 + Math.sin(now * 6) * 5] }); person('sadd', 276, F, { face: -1, lean: 0.12, h1: [32, -74 + Math.sin(now * 5.4) * 5] }); person('sadd2', 420, F, { face: -1, h1: [28, -88] }); HALL.forEach(([q, x]) => person(q, x, F + 2, {})); }
        if (m === 10) { box(28, 214, 300, 9, '#a5825f', 2); box(40, 222, 276, 22, '#7d5d48', 2); [['councillor', 66, 1], ['elder', 126, -1], ['councillor2', 206, 1], ['councillor', 268, -1]].forEach(([q, x, f], n) => person(q, x, 246, { face: f, sit: 1, seat: 32, lean: 0.12, nod: 0.08 + 0.05 * Math.sin(now * 1.6 + n), h1: n === 1 ? [26, -64 + w * 3] : n === 2 ? [24, -70 - w * 3] : null })); }
      });
    },
    night({ now, p }) { D.fireNight(cam(p, now), now, p.ask); },
    tomb({ now, p }) { D.tomb(cam(p, now), now, p.light); },
    /** 工匠和一块没人要的石头 */
    build({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, t = p.t, w = Math.sin(now * 1.4); sky('day', v, now, { hills: ['#a9b0a0', '#93a184'], y: 180 });
      const odd = (x, y, k = 1, r = 0) => put(x, y, k, () => { poly([[-22, 13], [-20, -13], [-5, -16], [20, -13], [23, 13]], '#e2b872'); poly([[8, 13], [9, -15], [20, -13], [23, 13]], '#c0934f'); limb([[-13, -5], [-4, -7]], '#f6dcaa', 2); }, r);
      lens(v, 1, () => {
        flat(228, '#b9a878'); for (let n = 0; n < 30; n++) { const x = -260 + n * 30, y = 232 + RN[n] * 26; for (const u of [-3, 0, 3]) limb([[x + u, y], [x + u * 1.7 + w, y - 8]], '#7f9460', 1.8); }
        for (let r = 0; r < 5; r++) for (let n = 0; n < 9; n++) { const x = 176 - (n + 1) * 52 + (r % 2) * 14 - (r % 2 ? 0 : 0), y = 228 - (r + 1) * 26; if (r === 4 && n === 0) continue; box(Math.min(x, 176 - 52 * n - 52), y, n ? 50 : 50, 25, ['#d9cdb4', '#cbbd9f', '#c2b292'][(n + r * 2) % 3], 3); } if (m === 2 && t > 0.96) { odd(150, 112, 1.06); glow(150, 112, 70, 0.5, '255,236,180'); }
        limb([[196, 236], [196, 70]], '#8a6242', 5); limb([[250, 240], [250, 78]], '#8a6242', 5); limb([[188, 150], [262, 150]], '#a5764a', 6);
        for (const [x, y, k] of [[330, 236, 1.2], [368, 238, 1.4], [350, 216, 1.1], [400, 236, 1.2], [384, 214, 1]]) S.rock(x, y, k, '#b3a48c', '#948670');
        if (m === 0) { odd(300, 224, 0.95); person('man2', 270, 240, { lean: 0.42, nod: 0.25, h1: [30, -26], h2: [24, -24] }); person('servant', 90, 98, { k: 0.86, nod: 0.15, h1: [20, -40] }); }
        if (m === 1) { const q = ramp(t, 0.5, 1), a = ramp(t, 0, 0.35); person('man2', 288, 240, { face: q > 0.02 ? -1 : 1, lean: 0.1, nod: q > 0.02 ? 0 : 0.2, h1: q > 0.02 ? [34, -64] : [28, -30 - a * 28], h2: q > 0.02 ? [26, -58] : [22, -28 - a * 28] }); if (q > 0.02) odd(lerp(254, 214, q), lerp(178, 234, q * q) - Math.sin(q * Math.PI) * 22, 0.9, -0.9 * q); else odd(320, 208 - a * 28, 0.9); }
        if (m === 2) { const a = ramp(t, 0.1, 0.42), b = ramp(t, 0.45, 0.96), x = lerp(214, 150, b), y = lerp(lerp(234, 128, a), 112, b); if (t < 0.965) odd(x, y, lerp(0.9, 1.06, a), (1 - a) * -0.9); person('man2', 224, a > 0.4 ? 147 : lerp(240, 147, a / 0.4), { k: 0.9, face: -1, lean: 0.12 + b * 0.18, h1: [lerp(16, 38, b), lerp(-40, -42, b)], h2: [lerp(12, 34, b), -36] }); }
      });
    },
    /** 0 公会门外，门关着；1 从里面看，门开着，外面是太阳 */
    door({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.2);
      if (m === 0) { wash(['#c8b18c', '#e0cba2']); lens(v, 1, () => { D.ashlar(-1600, 2000, -500, 226, '#dcc7a0', 'rgba(120,90,60,.16)', 28); for (const x of [128, 272]) A.pillar(x, 226, 214, 24); box(150, 40, 100, 186, '#6b4530', 3); for (const x of [153, 202]) { box(x, 44, 45, 182, '#8a5c3c', 1); for (let r = 0; r < 4; r++) box(x + 7, 52 + r * 44, 31, 34, '#754c31', 1); } for (const x of [191, 209]) oval(x, 140, 3.4, 5, '#e8b04c'); A.paving(226, '#cdb688', 'day'); person('peter', 108, 242, { nod: 0.05, breath: w * 0.5 }); person('john', 66, 243, { nod: 0.1 }); person('lame', 24, 242, {}); person('tguard', 292, 240, { face: -1, h1: [16, -62] }); limb([[276, 244], [276, 120]], '#c9a26a', 3); }); }
      else { wash(['#4a3c48', '#6d5850']); lens(v, 1, () => { D.ashlar(-1600, 2000, -500, 226, '#7a675c', 'rgba(40,24,30,.18)', 28); box(262, 28, 116, 200, '#4a3a38', 4); g.save(); g.beginPath(); g.rect(270, 36, 100, 190); g.clip(); box(270, 36, 100, 120, '#a9d6e0'); A.block(262, 168, 70, 66, { door: 1 }); A.block(336, 170, 60, 50, {}); box(270, 166, 100, 60, '#ecd7a8'); A.crowd(272, 368, 176, 9, now, { k: 0.8, face: -1, seed: 8 }); glow(320, 90, 130, 0.6 * p.sun, '255,244,206'); g.restore(); box(246, 32, 24, 196, '#8a5c3c', 2); box(370, 32, 24, 196, '#8a5c3c', 2); flat(226, '#7c6656'); poly([[270, 226], [370, 226], [330, 320], [70, 320]], `rgba(255,236,180,${0.4 * p.sun})`); person('john', 148, 242, { face: -1, rim: 0.5, rimC: '255,236,180' }); person('peter', 194, 243, { face: -1, rim: 0.5, rimC: '255,236,180', breath: w * 0.6 }); }); }
    },
    /** 公会外面的百姓 */
    crowd({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.4); A.street(v, now, { time: 'day', open: m === 2 ? 1 : 0 }); lens(v, 1, () => { D.mob(-470, m === 1 ? 70 : 215, 238, now * (m === 1 ? 1 : 2), { rows: 3, face: 1, up: m === 1 ? 0.12 : 0.4, seed: 5 }); if (m === 1) { D.mob(262, 440, 242, now, { rows: 1, face: -1, up: 0.2, seed: 15 }); const x = lerp(96, 196, 0.5 + 0.5 * Math.sin(now * 0.7)), f = Math.cos(now * 0.7) >= 0 ? 1 : -1; person('lame', x, 246, { face: f, step: now * 4.4, h1: [20, -96 + w * 3], nod: -0.08 }); } if (m === 0) { person('woman', 232, 244, { h1: [16, -110 + w * 3], h2: [-8, -108] }); person('lame', 196, 246, { h1: [22, -104 - w * 3], nod: -0.1 }); person('elder', 152, 244, { h1: [18, -104] }); } if (m === 2) { person('john', lerp(346, 300, p.x), STREET.step, { face: -1, step: p.x < 0.985 ? now * 4 : null }); person('peter', lerp(330, 262, p.x), lerp(STREET.step, 244, ramp(p.x, 0.5, 1)), { face: -1, step: p.x < 0.985 ? now * 4 + 1 : null }); person('lame', 206, 246, { h1: [32, -72], h2: [28, -66] }); person('tguard', 392, STREET.step, { face: -1, h1: [16, -60] }); } });
    },
    /** 天刚亮的湖边：船上的人看见岸上有光 */
    lake({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { hills: ['#8f7a9a', '#7a6a86'], y: 178 }); lens(v, 0.7, () => { box(-1600, 186, 3600, 900, '#7a8fae'); S.sea(0, now, { base: 184, c: '#7f93b0' }); });
      lens(v, 1, () => { poly([[252, 236], [300, 210], [380, 198], [1900, 186], [1900, 900], [230, 900]], '#c9a97c'); A.risen(332, 210, p.a, now, 92); for (let n = 0; n < 9; n++) { const y = 214 + n * 7; limb([[270 - n * 14 + Math.sin(now * 1.3 + n) * 6, y], [300 - n * 14 + Math.sin(now * 1.3 + n) * 6, y]], `rgba(255,246,214,${(0.6 - n * 0.05) * p.a})`, 2.4); }
        const y = 226 + Math.sin(now * 1.1) * 1.6; put(120, y, 1, () => { limb([[4, -8], [4, -120]], '#6b4530', 4); limb([[-34, -112], [42, -112]], '#6b4530', 3); for (let n = 0; n < 4; n++) oval(-24 + n * 19, -108, 11, 5, '#ecdcb8'); person('john', 38, -6, { k: 0.92, h1: [38, -78], breath: Math.sin(now) }); person('peter', -4, -6, { k: 0.92, lean: 0.1, h1: [24, -54] }); person('james', -48, -6, { k: 0.92, sit: 1, seat: 14 }); poly([[-92, -20], [-74, -8], [70, -8], [96, -26], [76, 16], [-70, 16]], '#8a5436'); limb([[-92, -20], [-74, -8], [70, -8], [96, -26]], '#e0b060', 3.4); limb([[-80, 2], [82, 2]], '#6d3f28', 2.2); }); S.sea(2.4, now, { base: 208, c: '#6a80a4' }); poly([[266, 300], [300, 268], [420, 244], [1900, 230], [1900, 900], [240, 900]], '#b8976b'); });
    },
    /** 楼上的屋子。0 听他们讲；1 一起祷告；2 震动；3 都被光照着，开口讲 */
    home({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, F = UPPER.floor, q = m === 2 ? p.shake : 0, w = Math.sin(now * 1.3), u = p.up; g.save(); if (q > 0.01) g.translate(Math.sin(now * 31) * 2.6 * q, Math.sin(now * 37) * 1.8 * q);
      A.upper(v, now, { time: 'dusk', lit: 1, wind: m === 2 ? 0.5 : 0 }); lens(v, 1, () => {
        if (p.light > 0.02) S.above(200, 190, p.light, now, '255,238,190'); const R = [['mary', 300, -1], ['james', 336, -1], ['thomas', 268, -1], ['matthew', 374, -1], ['andrew', 60, 1], ['woman2', 22, 1], ['philipA', -18, 1], ['man', 412, -1], ['matthias', -58, 1]];
        const e = m === 0 ? lerp(-190, 0, p.x) : 0, go = m === 0 && p.x < 0.985 ? now * 4.8 : null, pray = (i) => (u > 0.02 ? { h1: [lerp(8, 20, u), lerp(-44, -112 + Math.sin(now * 1.4 + i) * 2, u)], h2: [lerp(-2, 6, u), lerp(-44, -110, u)], nod: -0.2 * u } : m === 2 ? { h1: [24, -62 - (i % 3) * 14], h2: [-18, -60], lean: 0.05 * Math.sin(now * 9 + i) } : m === 3 ? { nod: -0.16, h1: i % 2 ? [28, -74 + w * 3] : [18, -58], breath: w } : { nod: 0.05 });
        R.forEach(([n, x, f], i) => person(n, x, F - 4 - (i % 3) * 4, { face: m === 3 ? (i % 2 ? 1 : -1) * f : f, ...pray(i) })); person('john', 128 + e, F + 2, { step: go, ...pray(9) }); person('peter', 176 + e, F + 4, { step: go === null ? null : go + 1.3, ...pray(10), ...(m === 0 ? { h1: [28, -60 + w * 2] } : {}) });
        if (m === 3) for (const [x, y] of [[176, 128], [128, 126], [300, 122], [268, 122], [336, 120], [60, 124], [22, 122]]) glow(x, y, 34, 0.35 * p.light, '255,240,190');
      }); if (q > 0.01) lens(v, 1, () => { for (let n = 0; n < 24; n++) { const t = (((RN[n] + now * 0.5) % 1) + 1) % 1; oval(-80 + RN[n + 30] * 560, 20 + t * 220, 2, 2, `rgba(240,220,180,${0.7 * q * (1 - t)})`); } }); g.restore();
    },
    /** 0 诗里的君王们，对着一道光；1 这城里聚在一起的几个人 */
    kings({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.3);
      if (m === 0) { sky('fire', v, now, { hills: ['#5a2838', '#45202f'], y: 200 }); lens(v, 0.8, () => { for (let n = 0; n < 44; n++) S.soldier(-560 + n * 21, 226 + (n % 3) * 5, 1.5, '#3a1f2e', '#5a3040'); }); lens(v, 1, () => { S.above(362, 190, p.a, now, '255,244,210'); flat(232, '#3a1c2a'); [['belshazzar', 218], ['ahab', 168], ['nebuchadnezzar', 118], ['jeroboam', 68], ['saul', 18], ['artaxerxes', -32]].forEach(([q, x], n) => { limb([[x + 24, 250], [x + 24, 96 + (n % 2) * 8]], '#d8b777', 3); poly([[x + 19, 98 + (n % 2) * 8], [x + 24, 78 + (n % 2) * 8], [x + 29, 98 + (n % 2) * 8]], '#d9dde4'); person(q, x, 246 + (n % 2) * 4, { h1: [24, -62], lean: 0.05, h2: n % 2 ? [20, -92 + w * 3] : null }); }); }); }
      else if (m === 2) { A.skyline(v, now, 'dawn', 0.2, 200); lens(v, 0.5, () => { S.above(200, 170, p.a, now, '255,246,214'); glow(200, 60, 260, 0.5 * p.a, '255,246,214'); }); lens(v, 1, () => { D.ashlar(-1600, 2000, 232, 260, '#a88a78', 'rgba(70,40,40,.16)', 22); for (let n = -20; n < 26; n++) box(n * 46, 220, 28, 14, '#a88a78', 1); box(-1600, 258, 3600, 900, '#8c7068'); }); }
      else { A.skyline(v, now, 'night', 0.5, 200); lens(v, 1, () => { A.paving(222, '#8a7a70', 'night'); A.risen(200, 236, 0.8 * p.a, now, 92); [['herod', 78, 1], ['roman', 36, 1], ['pilate', 122, 1], ['caiaphas', 280, -1], ['sadd', 322, -1], ['man2', 364, -1], ['roman', -6, 1], ['councillor', 402, -1]].forEach(([q, x, f], n) => person(q, x, 240 + (n % 2) * 6, { face: f, h1: n % 3 === 0 ? [36, -70 + w * 2] : [14, -54] })); D.mob(-420, -30, 236, now, { rows: 2, face: 1, seed: 3 }); D.mob(434, 800, 236, now, { rows: 2, face: -1, seed: 13 }); }); D.veil('rgba(20,16,60,.24)'); }
    },
    /** 桌上的灯，晃了一下 */
    lamp({ now, p }) {
      const v = cam(p, now), q = p.shake, w = Math.sin(now * 26) * q; wash(['#3a2838', '#6a4640']); glow(210, 130, 260, 0.5); lens(v, 1, () => { box(-1600, 206, 3600, 900, '#7a5036'); limb([[-1600, 206], [1900, 206]], '#a5764a', 5); put(200 + w * 2, 204, 1, () => oil(0, 0, 3.4, now, 1), w * 0.05); jar(318 + w, 206, 1.7); jar(86 - w, 206, 1.3, '#a86a44'); A.loaf(136, 206 - Math.abs(w) * 2, 1.4); for (let n = 0; n < 4; n++) A.loaf(266 + n * 3, 206 - n * 0 - Math.abs(w), 0.01); limb([[-1600, 236], [1900, 236]], 'rgba(40,20,20,.25)', 2); for (const r of [0, 1]) limb([[312 + w - 14, 160 + r * 6], [324 + w, 160 + r * 6]], 'rgba(255,240,210,.18)', 2); });
    },
    /** 大家公用。0 一起吃饭；1 把钱拿来；2 分给缺的人；3 有一对夫妻在看 */
    share({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, F = UPPER.floor, w = Math.sin(now * 1.3); A.upper(v, now, { time: 'day' }); lens(v, 1, () => {
        const sit = (q, x, f, i = 0) => person(q, x, F, { face: f, sit: 1, legs: 'cross', seat: 12, h1: i % 2 ? [28, -40 + w * 3] : [20, -28], breath: w * 0.5 });
        if (m === 0) { D.mob(-300, -60, 232, now, { rows: 1, face: 1, seed: 6 }); person('james', 40, 228, { face: 1, h1: [24, -54] }); A.loaf(66, 174, 0.8); person('andrew', 360, 228, { face: -1, h1: [22, -54] }); person('woman', 398, 230, { face: -1 }); sit('man', 60, 1, 1); sit('widow', 118, 1); sit('elder', 172, 1, 1); sit('woman2', 256, -1); sit('man2', 310, -1, 1); sit('child', 214, 1); A.table(190, 262, 250); for (const x of [96, 150, 220, 280]) A.loaf(x, 240, 0.9); jar(186, 240, 0.7); jar(252, 240, 0.55, '#a86a44'); }
        if (m === 1 || m === 3) { person('john', 344, F, { face: -1, h1: m === 3 ? [20, -52] : null }); person('peter', 300, F + 2, { face: -1, nod: 0.12, h1: [18, -54], h2: [14, -50] }); person('james', 386, F, { face: -1 }); for (const [x, k] of [[270, 1], [252, 0.85], [284, 0.8]]) D.purse(x, F + 6, k); }
        if (m === 1) { const e = lerp(-170, 0, p.x), go = p.x < 0.985 ? now * 4.6 : null; [['woman2', 214], ['man2', 166], ['elder', 118], ['maid', 70]].forEach(([q, x], n) => { person(q, x + e, F + (n % 2) * 3, { step: go === null ? null : go + n, h1: [22, -52], h2: [18, -50], lean: n ? 0 : 0.16 }); D.purse(x + e + 24, F - 44, 0.72); }); }
        if (m === 2) { person('peter', 214, F + 2, { face: -1, lean: 0.1, h1: [32, -56 + w], h2: [28, -52] }); A.loaf(180, F - 54, 0.9); person('widow', 142, F, { h1: [30, -52], h2: [26, -48], lean: 0.08 }); person('child', 108, F + 3, { k: 0.62, h1: [16, -76] }); person('john', 258, F, { face: -1, h1: [22, -52] }); S.oval(238, F - 50, 14, 8, '#b5985e'); for (let n = 0; n < 3; n++) A.loaf(230 + n * 8, F - 53, 0.55); person('elder', 66, F, {}); person('woman', 28, F, {}); }
        if (m === 3) { person('barnabas', 214, F, { face: 1, nod: 0.05 }); D.mob(-260, 60, 230, now, { rows: 2, face: 1, seed: 6 }); person('sapphira', 136, F + 4, { face: -1, nod: 0.05, h1: [18, -56] }); person('ananias', 94, F + 5, { nod: 0.05, h1: [18, -60 + w] }); }
      });
    },
    isle({ now, p }) {
      const v = cam(p, now); A.voyage(v, now, { coast: 1 }); lens(v, 1, () => { A.bigship(lerp(330, 170, p.x), 210, 0.62, { now, rot: Math.sin(now * 0.9) * 0.02, deck: () => person('barnabas', 58, 0, { k: 0.62, face: 1, h1: [20, -50] }) }); A.swell(now, 0); });
    },
    /** 巴拿巴的田 */
    field({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [90, 118, 18], hills: ['#a99a86', '#8f9a70'], y: 184 }); lens(v, 0.8, () => { flat(200, '#b9a65e'); S.wheat(-500, 900, 214, 22, now); }); lens(v, 1, () => { flat(222, '#a88652'); S.wheat(196, 760, 236, 46, now); for (let n = -8; n < 6; n++) limb([[n * 40 - 20, 226], [n * 58 - 110, 320]], 'rgba(80,50,30,.25)', 3); S.tree(40, 232, 1.15, '#6f8a5a', '#55704a'); const x = lerp(60, 150, p.x); person('barnabas', x, 242, { step: p.x < 0.985 ? now * 4 : null, h1: p.x < 0.985 ? null : [36, -44 + Math.sin(now) * 2], nod: 0.08 }); });
    },
    /** 特写：钱袋放在使徒脚前 */
    gift({ now, p }) {
      const v = cam(p, now), d = p.down; wash(['#d8b98c', '#c79a6c']); lens(v, 1, () => { flat(206, '#a3473f'); limb([[-1600, 214], [1900, 214]], '#e8c07a', 3); D.strider(296, 236, null, '#4f7fa0', '#3a617d', { sole: '#6b4a32' }, 1, -1); D.strider(424, 226, null, '#7fa06a', '#617d4f', {}, 0.98, -1); const y = lerp(120, 240, ramp(d, 0, 0.72)), up = ramp(d, 0.78, 1) * 60; oval(178, 243, 40 * ramp(d, 0.2, 0.7), 6, 'rgba(50,16,20,.3)'); D.purse(178, y, 2.5); limb([[-60, 40 - up], [70, 110 - up + (y - 240) * 0.4], [150 - up * 0.6, y - 84 - up]], '#5f8f7a', 46); limb([[136 - up * 0.6, y - 92 - up], [160 - up * 0.6, y - 74 - up]], '#e9dcc0', 26); limb([[154 - up * 0.6, y - 78 - up], [178 - up * 0.4, y - 62 - up]], '#ad7449', 24); limb([[176 - up * 0.4, y - 68 - up], [190 - up * 0.4, y - 52 - up]], '#ad7449', 11); });
    },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
