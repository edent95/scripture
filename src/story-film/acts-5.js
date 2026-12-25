// 《使徒行传》第 5 章，「讲成故事」的写法：少说了一句的夫妻，锁好却空了的监牢，和站起来说「由他们去」的老师。
// 布景在 acts-stage.js，人物长相在 bible-stage.js。p 里的 cx、cy、z 是镜头；m 是这个布景里正在演哪一段（直接换，不慢慢变）。耶稣、天使只画成光；亚拿尼亚夫妻的死不画。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, COUNCIL, PORTICO, PRISON, STREET, UPPER, actsStage } from './acts-stage.js';

const START = {
  field: { cx: 200, cy: 140, z: 0.95, m: 0, x: 0 },
  count: { cx: 200, cy: 150, z: 1, m: 0, part: 0 },
  room: { cx: 200, cy: 145, z: 0.95, m: 0, x: 0, back: 0, sun: 0, nod: 0 },
  grave: { cx: 200, cy: 140, z: 0.95, m: 0, x: 0 },
  sill: { cx: 200, cy: 150, z: 1.05, x: 0 },
  porch: { cx: 200, cy: 140, z: 0.95, m: 0, x: 0 },
  mats: { cx: 200, cy: 145, z: 0.95, x: 0 },
  child: { cx: 200, cy: 150, z: 1, sh: 0 },
  road: { cx: 200, cy: 140, z: 0.95, x: 0 },
  jail: { cx: 200, cy: 140, z: 0.95, m: 0, x: 0, open: 0 },
  cell: { cx: 200, cy: 145, z: 1, m: 0, open: 0, light: 0 },
  moon: { cx: 200, cy: 140, z: 0.95, a: 0 },
  walk: { cx: 200, cy: 140, z: 0.95, m: 0, x: 0, lit: 0 },
  hall: { cx: 200, cy: 145, z: 0.95, m: 0, x: 0, rise: 0, mad: 0 },
  tomb: { cx: 200, cy: 140, z: 1, light: 0 },
  school: { cx: 200, cy: 150, z: 1, nod: 0 },
  rebels: { cx: 200, cy: 140, z: 0.95, m: 0, go: 0 },
  push: { cx: 200, cy: 140, z: 0.95, x: 0 },
  door: { cx: 200, cy: 145, z: 1, m: 0, x: 0 },
  line: { cx: 200, cy: 150, z: 1, x: 0 },
};
export const BEATS = chain(START, [
  ['那对夫妻，丈夫叫亚拿尼亚', 'field', 8, { m: 0, x: 1, cx: 190, cy: 150, z: 1.25 }],
  ['钱倒在桌上，两个人数了一遍', 'count', 7, { m: 0, part: 1, cx: 200, cy: 156, z: 1.3 }],
  ['一堆装进袋子', 'count', 7, { m: 1, part: 1, cx: 206, cy: 176, z: 2.3 }],
  ['这件事，只有他们两个知道', 'count', 6, { m: 1, part: 1, cx: 200, cy: 134, z: 0.82 }],
  ['亚拿尼亚把袋子放在使徒脚前', 'room', 7, { m: 0, x: 1, cx: 196, cy: 150, z: 1.15 }],
  ['彼得没有去看袋子', 'room', 9, { m: 1, x: 1, cx: 206, cy: 162, z: 1.9 }],
  ['地没卖的时候，不是你自己的吗', 'field', 7, { m: 1, x: 1, cx: 170, cy: 152, z: 1.4 }],
  ['你不是欺骗人，是欺骗上帝', 'room', 6, { m: 1, x: 1, nod: 1, cx: 200, cy: 138, z: 0.9 }],
  ['亚拿尼亚听见这些话，就倒下', 'room', 6, { m: 2, x: 1, back: 1, cx: 200, cy: 192, z: 1.9 }],
  ['几个年轻人起来', 'grave', 8, { m: 0, x: 1, cx: 150, cy: 142, z: 1 }],
  ['太阳从窗子这一边', 'room', 9, { m: 3, x: 1, back: 1, sun: 1, cx: 200, cy: 166, z: 1.35 }],
  ['撒非喇进来了', 'room', 7, { m: 4, x: 1, back: 1, sun: 1, cx: 176, cy: 146, z: 1.05 }],
  ['你们卖那块地，是不是就卖了这么多', 'room', 7, { m: 5, x: 1, back: 1, sun: 1, cx: 206, cy: 162, z: 1.8 }],
  ['她看了看地上的袋子', 'room', 6, { m: 5, x: 1, back: 1, sun: 1, nod: 1, cx: 178, cy: 194, z: 2.3 }],
  ['是的，就是这么多', 'room', 6, { m: 5, x: 1, back: 1, sun: 1, nod: 0.2, cx: 164, cy: 152, z: 2.5 }],
  ['你们为什么串通起来', 'sill', 8, { x: 1, cx: 200, cy: 158, z: 1.15 }],
  ['她立刻倒在彼得脚前', 'grave', 7, { m: 1, x: 1, cx: 226, cy: 160, z: 1.3 }],
  ['经文没有再解释', 'room', 9, { m: 2, x: 1, back: 1, sun: 1.6, cx: 190, cy: 136, z: 0.8 }],
  ['使徒们照样聚在圣殿', 'porch', 7, { m: 0, cx: 200, cy: 138, z: 0.84 }],
  ['信的人还是一群一群地加进来', 'porch', 7, { m: 1, x: 1, cx: 230, cy: 146, z: 1.12 }],
  ['病人被抬到大街上', 'mats', 7, { x: 0, cx: 76, cy: 166, z: 1.35 }],
  ['他们在等彼得走过', 'mats', 8, { x: 1, cx: 150, cy: 146, z: 1 }],
  ['一个孩子躺在垫子上', 'child', 9, { sh: 1, cx: 200, cy: 160, z: 1.1 }],
  ['城外的人也来了', 'road', 8, { x: 1, cx: 200, cy: 146, z: 1.05 }],
  ['大祭司和他身边的撒都该人', 'porch', 7, { m: 2, cx: 120, cy: 156, z: 1.55 }],
  ['这一回，他们把使徒抓起来', 'jail', 7, { m: 0, x: 1, cx: 176, cy: 142, z: 1 }],
  ['门锁上了。看守的人站在门外', 'jail', 6, { m: 1, x: 1, cx: 220, cy: 160, z: 1.7 }],
  ['到了夜里，门开了', 'cell', 7, { m: 0, open: 1, light: 0.6, cx: 230, cy: 146, z: 1.1 }],
  ['是主的一位天使', 'cell', 9, { m: 0, open: 1, light: 1, cx: 256, cy: 154, z: 1.45 }],
  ['圣殿？那可是大祭司管的地方', 'moon', 7, { a: 1, cx: 200, cy: 130, z: 1.1 }],
  ['街上空空的，天上还有星', 'walk', 8, { m: 0, x: 1, cx: 150, cy: 144, z: 1 }],
  ['天刚亮，他们已经站在圣殿里', 'porch', 7, { m: 3, cx: 210, cy: 148, z: 1.2 }],
  ['同一个早上，大祭司把公会的人都叫齐', 'hall', 7, { m: 0, x: 1, cx: 214, cy: 138, z: 0.84 }],
  ['差役到了监牢。锁是好的', 'jail', 7, { m: 2, x: 1, open: 0, cx: 210, cy: 152, z: 1.4 }],
  ['一地稻草，一个水罐', 'cell', 7, { m: 1, open: 1, cx: 180, cy: 146, z: 0.98 }],
  ['我们看见监牢锁得严严实实', 'hall', 8, { m: 1, x: 1, cx: 238, cy: 150, z: 1.35 }],
  ['守殿官和祭司长都困惑了', 'hall', 7, { m: 2, x: 1, cx: 192, cy: 154, z: 1.75 }],
  ['这时候跑进来一个人', 'hall', 7, { m: 3, x: 1, cx: 170, cy: 150, z: 1.2 }],
  ['守殿官亲自去带人', 'porch', 8, { m: 4, x: 1, cx: 176, cy: 150, z: 1.2 }],
  ['还是那间大厅', 'hall', 7, { m: 4, x: 1, cx: 170, cy: 140, z: 0.92 }],
  ['我们严严地吩咐过你们', 'hall', 7, { m: 5, x: 1, cx: 306, cy: 148, z: 1.6 }],
  ['应当顺从的是上帝', 'hall', 7, { m: 6, x: 1, cx: 150, cy: 156, z: 1.6 }],
  ['上一次，彼得请他们自己判断', 'hall', 6, { m: 6, x: 1, cx: 168, cy: 154, z: 2.2 }],
  ['我们祖先的上帝已经使耶稣复活', 'tomb', 9, { light: 1, cx: 236, cy: 120, z: 0.8 }],
  ['座位上的人跳了起来', 'hall', 7, { m: 7, x: 1, mad: 1, cx: 226, cy: 144, z: 1 }],
  ['这时候，有一个人慢慢站了起来', 'hall', 7, { m: 8, x: 1, mad: 1, rise: 1, cx: 210, cy: 156, z: 1.6 }],
  ['他叫迦玛列，是教律法的老师', 'school', 9, { nod: 1, cx: 196, cy: 156, z: 1.25 }],
  ['他叫人先把使徒带到外面去', 'hall', 8, { m: 9, x: 1, mad: 0.6, cx: 240, cy: 150, z: 1.35 }],
  ['从前有个丢大', 'rebels', 9, { m: 0, go: 1, cx: 200, cy: 144, z: 1 }],
  ['后来又有加利利人犹大', 'rebels', 9, { m: 1, go: 1, cx: 200, cy: 144, z: 1.05 }],
  ['不要管这些人，由他们去吧', 'hall', 7, { m: 9, x: 1, mad: 0.6, cx: 206, cy: 158, z: 2.1 }],
  ['如果是出于上帝，你们就没法', 'push', 8, { x: 1, cx: 196, cy: 136, z: 0.98 }],
  ['举起来的手，一只一只放了下来', 'hall', 7, { m: 10, x: 1, mad: 0, rise: 0, cx: 226, cy: 140, z: 1 }],
  ['使徒没有被杀。可是他们挨了打', 'door', 7, { m: 0, cx: 200, cy: 146, z: 1.05 }],
  ['他们互相搀着，走下台阶', 'door', 8, { m: 1, x: 0.5, cx: 190, cy: 144, z: 1 }],
  ['可是他们心里欢喜', 'door', 8, { m: 1, x: 1, cx: 130, cy: 164, z: 1.8 }],
  ['第二天，圣殿的廊下又有了', 'porch', 7, { m: 5, cx: 190, cy: 154, z: 1.45 }],
  ['第三天也是，天天都是', 'walk', 7, { m: 1, x: 1, cx: 290, cy: 156, z: 1.45 }],
  ['敲开的门，一天比一天多', 'walk', 7, { m: 2, x: 1, lit: 1, cx: 190, cy: 136, z: 0.84 }],
  ['人越来越多，每天分饭的队伍', 'line', 9, { x: 1, cx: 116, cy: 154, z: 1.2 }],
]);

const Q = (base, more) => ({ ...FOLK[base], ...more }), robe = (c, d) => ({ cloth: c, top: c, shade: d });
/** 本章配角；使徒、瘸腿的人、公会的人在 acts-stage.js 的 ACTS_FOLK 里 */
const CREW = {
  priestw: Q('man', { hair: '#3a2a22', beard: '#3a2a22', ...robe('#f1ead8', '#cbc1a8'), sash: '#b8433a', turban: '#fbf5e6' }), chief: Q('soldier', { ...robe('#3a4f80', '#2a3a62'), sash: '#e0b060', edge: '#f0c46a', turban: '#c9a24a', beard: '#2a1c1a', armour: 1 }),
  sadd: Q('man', { ...robe('#7a3f7f', '#5c2d61'), sash: '#f0b451', edge: '#f4cf7d', wrap: '#e9ddc4', band: '#f0b451', hair: '#4a3a30', beard: '#4a3a30' }), sadd2: Q('man', { ...robe('#2f6f66', '#22534c'), sash: '#f0b451', edge: '#f4cf7d', wrap: '#f0e6d0', band: '#2f6f66', hair: '#8a8078', beard: '#8a8078' }),
  caiaphas: FOLK.highpriest, highpriest: { ...FOLK.highpriest, cloth: '#8a6a9a', top: '#8a6a9a', shade: '#6a4e78' } /* 坐着的是亚那 */, scribe: Q('man2', { ...robe('#d9c79a', '#b5a272'), wrap: '#fbf5e6', band: '#6a5a86', beard: '#4a3a30' }), front: Q('man', { ...robe('#a85f50', '#84463a'), sash: '#e0c07a', wrap: '#e6d8b4', band: '#84463a' }), young: Q('servant', { ...robe('#a9b48a', '#848f66') }), maid: Q('woman', { ...robe('#c96f5a', '#a15341'), wrap: '#f0d2b8', band: '#a15341' }),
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
  const tomb = (v, now, light) => { sky('dawn', v, now, { hills: ['#8f7a96', '#7a6a80'], sun: null }); lens(v, 0.5, () => { S.ridge(180, 16, '#7f6f70', 0.02, 2); }); lens(v, 1, () => { poly([[120, 240], [146, 110], [210, 62], [320, 70], [420, 40], [700, 20], [1900, -20], [1900, 260], [120, 260]], '#a08c78'); poly([[320, 70], [420, 40], [700, 20], [1900, -20], [1900, 260], [360, 260]], '#8c7966'); g.beginPath(); g.moveTo(208, 236); g.lineTo(208, 176); g.arc(244, 176, 36, Math.PI, TAU); g.lineTo(280, 236); g.fillStyle = mix('#241c26', '#fff0c4', light); g.fill(); glow(244, 190, 210, 0.85 * light, '255,238,190'); oval(318, 200, 38, 40, '#75634f'); oval(312, 200, 38, 40, '#bba68c'); for (let n = 0; n < 5; n++) limb([[296 + n * 8, 182 + (n % 2) * 14], [306 + n * 8, 186 + (n % 2) * 14]], 'rgba(90,70,50,.35)', 2); flat(236, '#a3906c'); poly([[208, 236], [280, 236], [330, 300], [110, 300]], `rgba(255,240,190,${0.4 * light})`); for (const [x, q] of [[60, 1], [100, 0.7], [400, 0.9], [-40, 0.8]]) S.bush(x, 244, q, '#7f9460'); }); };
  /** 特写：一只穿凉鞋的脚，脚底在 (x, y)。shoe 换成好皮鞋的颜色 */
  const foot = (x, y, { skin = '#a2653d', sole = '#7a5236', strap = '#5a3826', shoe = null, rot = 0, bare = 0, k = 1, grey = 0 } = {}, face = 1) => put(x, y, k, () => {
    limb([[-5, -110], [-4, -18]], skin, 23); poly([[-16, -26], [-17, -5], [44, -4], [49, -9], [36, -17], [10, -30]], skin); for (let n = 0; n < 4; n++) oval(35 + n * 4.4, -7 - n * 0.6, 6, 5.4, skin); if (!bare || shoe) box(-20, -5, 74, 8, sole, 4);
    if (shoe) { poly([[-18, -40], [-19, -4], [50, -4], [53, -9], [38, -20], [12, -32], [9, -44]], shoe); limb([[-17, -40], [9, -43]], GOLD, 4); limb([[14, -31], [24, -6]], GOLD, 2.4); limb([[-17, -5], [50, -5]], 'rgba(30,14,20,.35)', 3); } else if (!bare) { limb([[13, -30], [28, -5]], strap, 5.4); limb([[33, -18], [14, -5]], strap, 5); limb([[-16, -24], [9, -31]], strap, 5); } if (grey) for (let n = 0; n < 12; n++) oval(-14 + RN[n + 3] * 58, -4 - RN[n + 33] * 16, 2.4, 1.6, 'rgba(226,206,172,.75)');
  }, rot, face);
  /** 特写：一个人的下半身走过去。x 身子在哪，ph 步子（null 站着），c d 衣服 */
  const strider = (x, y, ph, c, d, o = {}, k = 1, face = 1) => put(x, y, k, () => { const s = ph === null ? 0 : Math.sin(ph), l1 = ph === null ? 0 : Math.max(0, Math.cos(ph)) * 16, l2 = ph === null ? 0 : Math.max(0, -Math.cos(ph)) * 16; foot(-18 - s * 44, -l2, { ...o, rot: l2 * 0.018, skin: '#8a5738' }); foot(16 + s * 44, -l1, { ...o, rot: l1 * 0.018 }); const a = Math.min(-18 - s * 44, 16 + s * 44) - 28, b = Math.max(-18 - s * 44, 16 + s * 44) + 26; poly([[-46, -420], [46, -420], [b, -72], [a, -72]], c); poly([[-46, -420], [-14, -420], [lerp(a, b, 0.32), -72], [a, -72]], d); limb([[a, -72], [b, -72]], o.trim ?? '#e8cf9a', 6); }, 0, face);
  /** 小钱袋，底在 (x, y) */
  const purse = (x, y, k = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-5, -20); g.bezierCurveTo(-22, -14, -20, 1, -10, 1); g.lineTo(10, 1); g.bezierCurveTo(20, 1, 22, -14, 5, -20); g.closePath(); g.fillStyle = '#a5713f'; g.fill(); limb([[-6, -20], [6, -20]], '#e8cf9a', 3); poly([[-6, -21], [-9, -28], [0, -25], [9, -28], [6, -21]], '#a5713f'); });
  const coin = (x, y, k = 1, q = 1) => { oval(x, y, 4 * k, 4 * k * q, '#b9822e'); oval(x - 0.4 * k, y - 0.6 * k, 3.2 * k, 3.2 * k * q, '#f4cf7d'); };
  /** 讨钱的碗 */
  const bowl = (x, y, k = 1, rot = 0, coins = 1) => put(x, y, k, () => { poly([[-13, -9], [13, -9], [7, 1], [-7, 1]], '#a9622f'); oval(0, -9, 13, 3.6, '#6a3a22'); if (coins) { coin(-3, -9, 0.8, 0.5); coin(4, -9.4, 0.8, 0.5); } limb([[-13, -9], [13, -9]], '#d99a5c', 1.6); }, rot);
  const straw = (x0, x1, y) => { for (let n = 0; n < 34; n++) { const x = lerp(x0, x1, RN[n + 11]), q = y + RN[n + 61] * 14; limb([[x, q], [x + 14 - RN[n + 90] * 28, q - 4 + RN[n + 130] * 6]], n % 2 ? '#d8b864' : '#b8954a', 2); } };
  const still = (x, to) => Math.abs(x - to) < 1.5;
  /** 夜里、傍晚整个压一层颜色 */
  const veil = (c) => { g.fillStyle = c; g.fillRect(-1600, -900, 3600, 2200); };
  return { straw, mob, ashlar, jail, tomb, foot, strider, purse, coin, bowl, veil };
}

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...ACTS_FOLK, ...CREW }), A = actsStage(S, K), D = props(S, K, A);
  const { poly, limb, box, oval, glow, put, wash, lens, person, oil, sky, flat, cam, jar } = S, { mix } = A;
  const TEAM = ['peter', 'john', 'james', 'andrew', 'thomas', 'matthew', 'philipA'];
  const bench = (now, o = {}, c = {}) => { const w = Math.sin(now * 1.2); person('highpriest', COUNCIL.seat, COUNCIL.dais, { sit: 1, seat: COUNCIL.sitH, face: -1, breath: w * 0.6, ...o }); person('caiaphas', 384, 230, { face: -1, ...c }); person('sadd', 424, 238, { face: -1, breath: -w * 0.5 }); };
  /** 躺着的人：头在左边 */
  const lying = (q, x, y, k = 1, c = '#a8543f') => { put(x, y - 11 * k, 1, () => person(q, 0, 0, { k, h1: [8, -40] }), -Math.PI / 2); poly([[x - 52 * k, y], [x - 50 * k, y - 19 * k], [x - 6 * k, y - 17 * k], [x + 4 * k, y - 4 * k], [x + 4 * k, y]], c); };
  const cot = (x, y, w) => { box(x - w / 2, y - 6, w, 6, '#8a6242', 2); for (const u of [-w / 2 + 4, w / 2 - 8]) box(x + u, y - 2, 4, 12, '#6b4a32', 1); };

  return {
    /** 0 夫妻俩在田边；1 他一个人在自己的田里 */
    field({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now); sky(m ? 'day' : 'dusk', v, now, { sun: m ? [320, 30, 15] : [300, 128, 18], hills: m ? ['#a9b0a0', '#93a184'] : ['#7f5570', '#6a4560'], y: 182 }); lens(v, 0.8, () => { flat(198, m ? '#a9a864' : '#8a6a58'); for (let n = -10; n < 20; n++) box(n * 64, 206, 40, 8, m ? '#b9b478' : '#7a5c50', 3); }); lens(v, 1, () => { flat(222, m ? '#b08d58' : '#8a5f4c'); if (m) S.wheat(214, 760, 236, 44, now); for (let n = -3; n < 12; n++) limb([[n * 60, 226], [(n * 60 - 200) * 1.8 + 200, 330]], 'rgba(70,40,30,.25)', 3); for (let n = 0; n < 9; n++) S.rock(340 + n * 34, 236, 0.7, m ? '#a89a84' : '#7c6468', m ? '#8c7f6c' : '#68525a');
        if (m) { S.tree(24, 230, 1.15); person('ananias', lerp(110, 168, p.x), 242, { step: p.x < 0.985 ? now * 4 : null, h1: p.x < 0.985 ? null : [38, -46 + w * 2], nod: 0.06 }); } else { const go = p.x < 0.985 ? now * 3.6 : null; person('sapphira', lerp(100, 152, p.x), 242, { step: go, h1: [26, -56] }); person('ananias', lerp(168, 214, p.x), 243, { face: go === null ? -1 : 1, step: go === null ? null : go + 1, h1: go === null ? [24, -62 + w * 2] : null }); } });
    },
    /** 夜里，桌上的两堆钱 */
    count({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.6), q = p.part; wash(['#2a2038', '#4a3444']); lens(v, 1, () => { D.ashlar(-1600, 2000, -500, 226, '#4d3c4c', 'rgba(255,230,200,.04)', 28); box(302, 40, 50, 60, '#141c44', 3); for (let n = 0; n < 9; n++) oval(306 + RN[n] * 42, 44 + RN[n + 9] * 50, 1, 1, '#f1ecd8'); limb([[327, 40], [327, 100]], '#5a4038', 3); limb([[302, 70], [352, 70]], '#5a4038', 3); glow(200, 150, 210, 0.6, '255,186,100'); flat(226, '#3a2a38'); box(40, 76, 40, 50, '#5a4038', 2); box(40, 98, 40, 3, '#7a5a48');
        person('ananias', 112, 240, { sit: 1, seat: 24, lean: 0.2, nod: 0.24, h1: [m ? 40 : 38 + w * 3, -50], h2: [34, -48] }); person('sapphira', 290, 240, { face: -1, sit: 1, seat: 24, lean: 0.18, nod: 0.24, h1: [38, -50 - (m ? 0 : w * 3)], h2: [32, -48] }); for (const x of [112, 290]) box(x - 14, 217, 28, 24, '#54351f', 2);
        box(132, 188, 138, 8, '#7a5036', 2); limb([[133, 189], [269, 189]], '#a5764a', 2); box(142, 196, 8, 46, '#54351f'); box(252, 196, 8, 46, '#54351f'); const a = lerp(200, 170, q), b = lerp(200, 234, q); for (let n = 0; n < 26; n++) { const L = n % 2, r = Math.floor(n / 9); if (m && L === 0) continue; D.coin((L ? b : a) + (RN[n + 4] - 0.5) * (26 - r * 9), 186 - r * 3.4 - RN[n + 34] * 2, 0.8, 0.55); } if (m) D.purse(170, 188, 0.95); oil(202, 188, 1.05, now); });
    },
    /** 使徒聚会的屋子。钱袋放在 x = 222 */
    room({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, F = UPPER.floor, w = Math.sin(now * 1.2), late = p.sun > 1.2; A.upper(v, now, { time: late ? 'dusk' : 'day', lit: late ? 0.6 : 0 }); lens(v, 1, () => {
        if (m >= 3 && !late) { const x = lerp(60, 250, cl(p.sun)); poly([[x, 236], [x + 62, 236], [x + 40, 292], [x - 46, 292]], 'rgba(255,236,170,.5)'); }
        const b = p.back * 26, sad = m >= 2 ? 0.22 : 0; D.mob(-330 - b, 30 - b, 230, now, { rows: 2, face: 1, seed: 6 }); person('james', 372 + b, F - 6, { face: -1, nod: sad }); person('andrew', 408 + b, F - 2, { face: -1, nod: sad }); person('matthew', 72 - b, F - 4, { nod: sad, h1: m === 2 ? [15, -84] : null }); person('mary', 36 - b, F - 1, { nod: sad, h1: m === 2 ? [13, -86] : null });
        person('john', 316 + b * 0.5, F - 3, { face: -1, nod: sad }); person('peter', 272, F, { face: -1, nod: m === 0 ? 0.14 : m === 2 || m === 3 ? 0.36 : 0.02, h1: m === 1 ? [30, -56 + w * 2] : m === 5 ? [26, -54] : null, breath: w * 0.5 });
        const laid = m === 0 ? ramp(p.x, 0.75, 0.98) : 1;
        if (m === 0) { const go = p.x < 0.74 ? now * 4.8 : null, x = lerp(-80, 176, ramp(p.x, 0, 0.75)), d = ramp(p.x, 0.7, 0.92) * (1 - 0.55 * ramp(p.x, 0.95, 1)); person('ananias', x, F + 3, { step: go, lean: d * 0.75, nod: d * 0.2, h1: [lerp(22, 36, d), lerp(-50, -14, d)], h2: [lerp(18, 32, d), lerp(-48, -14, d)] }); if (laid < 1) D.purse(x + lerp(24, 46, d), F - lerp(42, 0, d) + 2, 1); }
        if (laid >= 1 || m) D.purse(222, F + 4, 1);
        if (m === 1) person('ananias', 172, F + 3, { nod: 0.05 + p.nod * 0.34, lean: p.nod * 0.05, h1: p.nod > 0.5 ? [13, -44] : null });
        if (m === 4) { const go = p.x < 0.985 ? now * 4.6 : null; person('sapphira', lerp(-100, 146, p.x), F + 3, { step: go, nod: 0.02, h1: [18, -56] }); }
        if (m === 5) person('sapphira', 168, F + 3, { nod: p.nod * 0.44, h1: p.nod > 0.1 && p.nod < 0.5 ? [24, -58] : [14, -50], breath: w * 0.7 });
      }); if (m === 2 && !late) D.veil('rgba(30,14,40,.22)'); if (late) D.veil('rgba(30,14,50,.2)');
    },
    /** 城外的石坡：封好的石头。只画封好的石头和走开的年轻人 */
    grave({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; sky(m ? 'dusk' : 'day', v, now, { sun: m ? [80, 130, 18] : [90, 30, 14], hills: m ? ['#7a4a6a', '#643c58'] : ['#a9a59a', '#98907c'], y: 180 }); lens(v, 1, () => { poly([[-1600, 236], [120, 236], [168, 128], [250, 84], [380, 74], [560, 40], [1900, 20], [1900, 300], [-1600, 300]], m ? '#8a6a6c' : '#b3a088'); poly([[250, 84], [380, 74], [560, 40], [1900, 20], [1900, 300], [300, 300], [236, 160]], m ? '#7a5b62' : '#a39078'); flat(234, m ? '#6e5258' : '#a08e68'); for (const x of m ? [226, 306] : [226]) { box(x - 30, 170, 60, 66, m ? '#4a3642' : '#6a5a4c', 24); oval(x + 3, 206, 33, 33, m ? '#63505a' : '#877560'); oval(x, 206, 32, 32, m ? '#a08a88' : '#c9b89c'); for (let n = 0; n < 4; n++) limb([[x - 16 + n * 9, 194 + (n % 2) * 14], [x - 8 + n * 9, 197 + (n % 2) * 14]], 'rgba(70,50,46,.3)', 2); } for (const [x, k] of [[150, 1], [372, 1.2], [20, 0.9]]) S.bush(x, 242, k, m ? '#5a5a58' : '#7f9460');
        const u = p.x, go = now * 4; for (const [n, q] of [[0, 'young'], [1, 'servant'], [2, 'young'], [3, 'man2']]) { const x = (m ? lerp(170, 40, u) : lerp(196, 60, u)) - n * 36; person(q, x, 244 + (n % 2) * 4, { face: -1, step: u < 0.985 ? go + n : null, nod: 0.24 }); } });
    },
    /** 门槛外的脚步 */
    sill({ now, p }) {
      const v = cam(p, now); wash(['#6a4a44', '#94685a']); lens(v, 1, () => { box(-1600, -900, 3600, 1112, '#a87e5e'); box(20, -600, 360, 816, '#6b452f'); box(40, -600, 320, 816, '#f0d49a'); glow(200, 90, 220, 0.6, '255,236,180'); flat(212, '#8a5f44'); poly([[40, 212], [360, 212], [330, 340], [-60, 340]], 'rgba(255,230,160,.35)'); box(20, 208, 360, 12, '#5a3828', 2); const e = lerp(330, 0, p.x), go = p.x < 0.985 ? now * 4 : null; [['#a9b48a', '#848f66', 96, 1], ['#d8c9a8', '#b5a582', 214, 0], ['#8a9a8f', '#6a7a70', 318, 1]].forEach(([c, d, x, r], n) => D.strider(x + e, 214 + r * 10, go === null ? null : go + n * 1.5, c, d, { grey: 1, sole: '#6b4a32' }, 0.92, -1)); box(360, -900, 1700, 1112, '#a87e5e'); box(-1600, -900, 1620, 1112, '#a87e5e'); box(358, -600, 22, 816, '#6b452f'); });
    },
    /** 所罗门廊。0 别人远远站着；1 一群一群加进来；2 大祭司看着；3 天刚亮，他们在讲；4 守殿官来请；5 又回来了 */
    porch({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, F = PORTICO.floor, w = Math.sin(now * 1.3); A.portico(v, now, { time: m === 3 ? 'dawn' : 'day' }); lens(v, 1, () => {
        const team = (x0, n, dx, o = {}) => TEAM.slice(0, n).reverse().forEach((q, i) => { const k = n - 1 - i; person(q, x0 - k * dx, F - (k % 2) * 5, { h1: q === 'peter' ? [34, -72 + w * 2] : k % 3 === 2 ? [20, -56] : null, breath: w * 0.4, ...o }); });
        if (m === 0) { team(290, 7, 30); D.mob(-360, 6, F - 9, now, { rows: 2, face: 1, seed: 4 }); D.mob(420, 800, F - 9, now, { rows: 2, face: -1, seed: 14 }); }
        if (m === 1) { team(170, 5, 34); const e = lerp(210, 0, p.x), go = p.x < 0.985; D.mob(250 + e, 820 + e, F - 9, now * (go ? 5 : 1), { rows: 3, face: -1, seed: 14, up: 0.15 }); person('woman', 226 + e, F + 2, { face: -1, step: go ? now * 5 : null, h1: [28, -64] }); person('front', 264 + e, F + 4, { face: -1, step: go ? now * 5 + 1 : null }); person('woman2', 304 + e, F + 3, { face: -1, step: go ? now * 5 + 2 : null }); }
        if (m === 2) { D.mob(214, 780, F - 8, now * 2, { rows: 3, face: 1, seed: 21, up: 0.4 }); person('sadd2', 48, F, { h1: [26, -66 + w * 2] }); person('caiaphas', 92, F + 2, { nod: 0.08, h1: [16, -56], h2: [12, -54] }); person('highpriest', 138, F + 3, { nod: 0.06, h1: [14, -58], h2: [10, -55], breath: w }); }
        if (m === 3 || m === 5) { team(176, m === 5 ? 6 : 7, 32, {}); D.mob(262, 760, F - 8, now, { rows: 3, face: -1, seed: m === 5 ? 9 : 17 }); person('maid', 252, F + 2, { face: -1 }); person('elder', 290, F + 4, { face: -1 }); if (m === 5) person('lame', 330, F + 3, { face: -1, h1: [18, -96 + w * 3] }); }
        if (m === 4) { const x = lerp(-240, 0, p.x), go = p.x < 0.985 ? now * 4.6 : null; D.mob(278, 780, F - 8, now * 1.6, { rows: 3, face: -1, seed: 17, up: 0.12 }); D.mob(-420, -90, F - 8, now * 1.6, { rows: 2, face: 1, seed: 23 }); person('tguard', x + 4, F + 1, { step: go }); person('tguard', x + 42, F + 3, { step: go === null ? null : go + 1 }); person('chief', x + 92, F + 2, { step: go === null ? null : go + 2, h1: [26, -48], h2: [20, -46], nod: 0.08 }); person('peter', 172, F + 2, { face: -1, nod: 0.02 }); person('john', 212, F, { face: -1 }); person('james', 248, F - 3, { face: -1 }); A.pebbles(210, F + 14, 330, 16, '#a08f7c'); }
      });
    },
    /** 街边一排病人，太阳斜了，彼得走过来 */
    mats({ now, p }) {
      const v = cam(p, now), w = Math.sin(now * 1.2), x = lerp(440, 242, p.x), go = p.x < 0.985 ? now * 4.2 : null; A.street(v, now, { time: 'dusk', open: 1 }); lens(v, 1, () => { D.mob(-420, 120, 226, now, { rows: 1, face: 1, seed: 11 }); cot(34, 236, 116); lying('elder', 86, 231, 0.95, '#4f7f82'); cot(-104, 236, 116); lying('man', -52, 231, 0.95, '#a8543f'); A.matt(-210, 256, 1.3, 0, 'dusk'); person('man2', -208, 253, { sit: 1, seat: 8, nod: 0.2, h1: [28, -18] }); A.matt(160, 256, 1.3, 0, 'dusk'); person('woman2', 154, 253, { sit: 1, seat: 8, nod: -0.1, h1: [34, -40 + w * 2] });
        poly([[x, 246], [x - 46, 238], [x - 104, 230], [x - 128, 220], [x - 156, 222], [x - 164, 232], [x - 146, 240], [x - 112, 244], [x - 60, 250], [x - 6, 252]], 'rgba(50,20,60,.36)'); person('john', x + 52, 246, { face: -1, step: go === null ? null : go + 1.4 }); person('peter', x, 249, { face: -1, step: go, rim: 0.3, rimC: '255,190,120' }); });
    },
    /** 特写：影子盖过孩子的手 */
    child({ now, p }) {
      const v = cam(p, now), w = Math.sin(now * 1.4), q = p.sh; wash(['#d99a78', '#e0ae84']); lens(v, 1, () => { flat(-300, '#d8a882'); for (let n = -8; n < 14; n++) limb([[n * 90, -300], [n * 90 - 120, 420]], 'rgba(120,70,60,.16)', 2.4); for (const y of [40, 250]) limb([[-1600, y], [1900, y]], 'rgba(120,70,60,.16)', 2.4); poly([[-40, 96], [430, 86], [452, 224], [-58, 232]], '#c9a566'); for (let n = 0; n < 17; n++) limb([[-30 + n * 28, 97], [-42 + n * 29, 230]], '#a98849', 2.6); limb([[-40, 96], [430, 86]], '#e6c98c', 4); limb([[-58, 232], [452, 224]], '#8f7038', 4);
        put(392, 176, 1, () => person('child', 0, 0, { k: 3, h1: [10, -46], h2: [-8, -46], breath: w * 0.5 }), -Math.PI / 2); poly([[214, 128], [404, 124], [416, 214], [206, 216]], '#5f8a94'); poly([[214, 128], [232, 128], [226, 216], [206, 216]], '#8fb4ba'); for (let n = 0; n < 3; n++) limb([[262 + n * 48, 130], [258 + n * 50, 213]], 'rgba(30,50,60,.25)', 3); limb([[176, 146], [204, 132], [246, 142 + w * 1.4]], '#b57c55', 19); oval(254, 143 + w * 1.4, 13, 11, '#b57c55'); for (let n = 0; n < 4; n++) limb([[260, 137 + n * 4.4 + w * 1.4], [275, 136 + n * 5.6 + w * 1.4]], '#b57c55', 5);
        const x = lerp(470, 226, q); poly([[x, -700], [x + 26, -60], [x + 4, 60], [x - 8, 130], [x + 6, 190], [x + 30, 270], [x + 60, 700], [1900, 700], [1900, -700]], 'rgba(56,26,70,.40)'); });
    },
    /** 城外的路 */
    road({ now, p }) {
      const v = cam(p, now), x = lerp(-150, 0, p.x), go = now * 4.4; sky('day', v, now, { hills: ['#a9b0a0', '#93a184'], sun: [60, 28, 14], y: 176 }); lens(v, 0.5, () => { poly([[120, 200], [210, 142], [400, 130], [560, 160], [1900, 170], [1900, 300], [100, 300]], '#c2ab80'); A.holy(320, 138, 0.62, 'day'); for (let n = 0; n < 9; n++) A.block(176 + n * 36, 170 + (n % 2) * 8, 36, 24, { seed: n, dome: n % 3 === 0 }); }); lens(v, 1, () => { flat(206, '#b5a872'); poly([[-1600, 226], [160, 226], [330, 200], [372, 200], [300, 236], [260, 268], [-1600, 268]], '#dcc492'); S.palm(-30, 212, 1, now); S.bush(382, 236, 1.1, '#7f9460'); A.crowd(150, 330, 210, 14, now, { k: 0.8, face: 1, seed: 12 });
        S.donkey(x + 128, 248, 1.1, now, { go: 1 }); person('woman', x + 124, 212, { sit: 1, seat: 4, k: 0.95, nod: 0.25 }); person('man', x + 182, 246, { step: go, h1: [-12, -52] }); person('front', x + 50, 248, { step: go + 1, lean: 0.24, nod: 0.05, h1: [18, -54] }); put(x + 40, 208, 1, () => person('child', 0, 0, { k: 0.62, sit: 1, seat: 6, nod: 0.3 })); person('woman2', x - 12, 246, { step: go + 2, h1: [24, -50] }); person('elder', x - 54, 248, { step: go * 0.8 + 1, nod: 0.24, h1: [26, -52] }); S.staff(x - 27, 248, 58); });
    },
    /** 监牢外面。0 傍晚押进去；1 夜里锁好；2 早上来提人 */
    jail({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, F = 242, op = m === 0 ? 1 : m === 2 ? ramp(s, 3.6, 5.4) : 0; D.jail(v, now, { time: m === 0 ? 'dusk' : m === 1 ? 'night' : 'dawn', open: op }); lens(v, 1, () => {
        if (m === 0) { const x = lerp(-220, 0, p.x), go = p.x < 0.985 ? now * 5 : null; person('tguard', x + 186, F + 2, { step: go }); TEAM.forEach((q, n) => person(q, x + 146 - n * 31, F - (n % 2) * 5, { step: go === null ? null : go + n * 1.3, nod: 0.14, h1: [6, -44] })); person('tguard', x - 78, F + 3, { step: go, h1: [18, -62] }); person('chief', x - 118, F + 2, { step: go === null ? null : go + 1 }); }
        else { for (const [x, f] of [[158, 1], [284, -1]]) { person('tguard', x, F, { face: f, h1: [18, -58], breath: Math.sin(now + x) * 0.5 }); limb([[x + 18 * f, F + 2], [x + 18 * f, F - 122]], '#c9a26a', 3); poly([[x + 18 * f - 5, F - 120], [x + 18 * f, F - 138], [x + 18 * f + 5, F - 120]], '#c9ced6'); } if (m === 1) for (const x of [130, 312]) A.torch(x, 120, 0.9, now); }
        if (m === 2) { person('chief', 196, F + 4, { h1: [28, -64] }); person('tguard', 112, F + 4, {}); }
      }); if (m === 0) D.veil('rgba(120,40,70,.18)');
      if (m === 1) { D.veil('rgba(14,16,58,.34)'); lens(v, 1, () => { for (const x of [130, 312]) glow(x, 92, 90, 0.6, '255,170,90'); }); }
    },
    /** 牢里。0 夜里门开了，光；1 早上，空的 */
    cell({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, L = p.light, w = Math.sin(now * 1.1); A.prison(v, now, { torch: m ? 0 : 0.15, open: p.open, day: m ? 1 : L * 0.25 }); lens(v, 1, () => { if (m) { D.straw(20, 280, 238); jar(116, 246, 0.9); for (const x of [176, 236]) poly([[x - 26, 250], [x - 14, 242], [x + 24, 242], [x + 30, 250]], '#8a7f72'); return; } if (L > 0.01) { const X = PRISON.door; glow(X, 150, 260, 0.85 * L, '255,246,214'); g.save(); g.translate(X, 156); g.scale(0.6, 1.3); glow(0, 0, 76, 0.95 * L, '255,255,240'); g.restore(); poly([[X - 36, 230], [X + 36, 230], [X - 40, 340], [X - 330, 340]], `rgba(255,244,206,${0.34 * L})`); }
        const up = ramp(L, 0.62, 0.98); [['thomas', 30], ['matthew', 72], ['james', 116], ['john', 164], ['peter', 214]].forEach(([q, x], n) => person(q, x, 242 + (n % 2) * 4, { sit: up > 0.5 ? 0 : 1, seat: 10, legs: up > 0.5 ? 'front' : 'cross', nod: lerp(0.2 - L * 0.3, -0.06, up), h1: n > 2 && L > 0.3 ? [24, up > 0.5 ? -76 : -46] : null, breath: w * 0.5 })); });
    },
    /** 月光下的圣殿 */
    moon({ now, p }) { const v = cam(p, now); sky('night', v, now, { hills: ['#232a56', '#1c224a'], sun: [92, 40, 15], y: 184 }); lens(v, 0.6, () => { A.holy(226, 214, 1.5, 'night'); glow(226, 130, 170, 0.22 * p.a, '200,215,255'); }); lens(v, 1, () => { D.ashlar(-1600, 2000, 208, 262, '#3a3d66', 'rgba(210,220,255,.05)', 24); for (let n = -20; n < 26; n++) box(n * 46, 196, 28, 14, '#3a3d66', 1); flat(258, '#2b2d52'); for (const x of [-20, 300]) { A.torch(x, 214, 0.9, now); person('tguard', x + 26, 262, { k: 0.8, face: x > 0 ? -1 : 1 }); } }); },
    /** 街。0 夜里走去圣殿；1 白天在人家门口；2 傍晚一家一家亮起来 */
    walk({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.4); A.street(v, now, { time: m === 0 ? 'night' : m === 1 ? 'day' : 'dusk', lit: m === 2 ? p.lit : 0, open: m ? 1 : 0 }); lens(v, 1, () => {
        if (m === 0) TEAM.forEach((q, n) => person(q, lerp(-40, 256, p.x) - n * 40, 246 + (n % 2) * 5, { step: p.x < 0.985 ? now * 4.8 + n * 1.2 : null, nod: n ? 0 : -0.06 }));
        if (m === 1) { const go = p.x < 0.985 ? now * 4 : null; person('woman', 366, STREET.step, { face: -1, h1: [18, -56] }); person('child', 336, STREET.step, { k: 0.62, face: -1 }); person('peter', lerp(150, 288, p.x), STREET.step + 1 + 28 * (1 - ramp(p.x, 0.55, 0.85)), { step: go, h1: go === null ? [30, -66 + w * 3] : null }); person('john', lerp(100, 236, p.x), 246, { step: go === null ? null : go + 1.4 }); person('elder', 398, STREET.step + 1, { face: -1 }); }
        if (m === 2) { glow(346, 176, 90, 0.5 * p.lit); person('peter', 320, STREET.step, { h1: [24, -64 + w * 2] }); person('front', 362, STREET.step, { face: -1 }); person('james', -164, 244, { face: -1, h1: [24, -62 - w * 2] }); person('woman2', -200, 243, {}); person('andrew', 64, 244, { h1: [26, -64 + w * 2] }); person('man2', 104, 244, { face: -1 }); person('child', 126, 246, { k: 0.6, face: -1 }); glow(-180, 190, 70, 0.4 * p.lit); }
      });
    },
    hall({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, F = COUNCIL.floor, w = Math.sin(now * 1.3), mad = p.mad, up = mad > 0.05 && m >= 7; A.council(v, now, { seated: up ? 0 : 8 });
      if (up) lens(v, 0.92, () => { for (let n = 0; n < 8; n++) { const a = m === 7 ? 1 : cl(mad * 1.6 - n * 0.09); person(n % 2 ? 'councillor2' : 'councillor', -34 + n * 44, 201 + (n % 2) * 4, { k: 0.72, face: n > 3 ? -1 : 1, h1: n % 3 ? [lerp(8, 26, a), lerp(-44, -94, a) + (m === 7 ? Math.sin(now * 5 + n) * 6 : 0)] : [22, -58], lean: 0.08 * a }); } });
      lens(v, 1, () => {
        const crew = (x0, n, dx, o = {}) => TEAM.slice(0, n).reverse().forEach((q, i) => { const k = n - 1 - i; person(q, x0 - k * dx, F - (k % 2) * 5 + 3, { breath: w * 0.4, ...(typeof o === 'function' ? o(q) : o) }); });
        if (m === 0) { bench(now, { h1: [34, -62 + w * 2] }); const go = now * 5, u = p.x; person('tguard', lerp(210, 40, u), F, { face: -1, step: u < 0.985 ? go : null }); person('tguard', lerp(246, 82, u), F + 2, { face: -1, step: u < 0.985 ? go + 1.5 : null }); person('scribe', 252, F - 2, { face: 1 }); }
        if (m === 1) { bench(now, { nod: 0.05, lean: 0.08 }); person('tguard', 172, F, { h1: [30, -78 + w * 3], h2: [24, -50], lean: 0.08 }); person('tguard', 126, F + 2, { nod: 0.1 }); }
        if (m === 2) { bench(now, { nod: 0.2, h1: [17, -72] }); person('chief', 158, F, { face: 1, h1: [12, -84], nod: 0.12 }); person('priestw', 212, F + 2, { face: -1, h1: [28, -56 + w * 3], h2: [24, -54] }); person('tguard', 104, F, { nod: 0.1 }); }
        if (m === 3) { bench(now, { lean: 0.12 }); const go = p.x < 0.985 ? now * 7 : null; person('chief', 212, F - 2, { face: -1 }); person('young', lerp(-150, 132, p.x), F + 2, { step: go, lean: 0.2, h1: go === null ? [-24, -72 + w * 4] : [24, -62], h2: go === null ? [20, -56] : null }); person('tguard', 40, F, {}); }
        if (m === 4) { bench(now); crew(170, 7, 31); person('tguard', -54, F + 2, {}); person('chief', 214, F - 4, { face: -1 }); }
        if (m === 5) { bench(now, { h1: [38, -68 + w * 3], lean: 0.12 }, { nod: 0.06 }); crew(200, 5, 32); }
        if (m === 6) { bench(now); crew(172, 7, 31, (q) => (q === 'peter' ? { h1: [30, -72 + w * 2], h2: [24, -50] } : q === 'john' ? { h1: [20, -56] } : {})); }
        if (m === 7) { person('highpriest', 318, 236, { face: -1, lean: 0.14, h1: [38, -80 + Math.sin(now * 5) * 4] }); person('caiaphas', 376, 232, { face: -1, h1: [30, -92 + Math.sin(now * 6) * 5] }); person('sadd', 276, F, { face: -1, lean: 0.12, h1: [32, -78 + Math.sin(now * 5.4) * 5] }); person('sadd2', 418, F, { face: -1, h1: [28, -88] }); crew(186, 6, 32); }
        if (m >= 8) { person('highpriest', COUNCIL.seat, COUNCIL.dais, { sit: 1, seat: COUNCIL.sitH, face: -1, nod: m === 10 ? 0.24 : 0.05 }); person('caiaphas', 384, 230, { face: -1, h1: mad > 0.5 && m === 8 ? [28, -80] : null }); person('sadd', 424, 238, { face: -1 }); box(186, 212, 44, 34, '#7d5d48', 2); box(182, 208, 52, 7, '#a5825f', 2); const r = m === 9 ? 1 : p.rise; person('gamaliel', 204, F + 3, { sit: 1 - r, seat: 32, nod: m === 10 ? 0.12 : 0.03, h1: m === 9 ? [24, -76 + w * 3] : r < 0.9 ? [22, -42] : [18, -56], h2: m === 9 ? [17, -52] : null, breath: w * 0.5 }); if (m === 8) crew(120, 4, 34); if (m === 9) person('scribe', 128, F, {}); }
      });
    },
    tomb({ now, p }) { const v = cam(p, now); D.tomb(v, now, p.light); lens(v, 1, () => S.above(244, 214, 1.1 * p.light, now, '255,240,196')); },
    /** 迦玛列教学生，年轻的保罗坐在前面 */
    school({ now, p }) {
      const v = cam(p, now), w = Math.sin(now * 1.2), F = UPPER.floor; A.upper(v, now, { time: 'day' }); lens(v, 1, () => { box(252, 212, 40, 32, '#7a5036', 2); box(286, 158, 8, 86, '#7a5036', 2); person('gamaliel', 268, F + 2, { face: -1, sit: 1, seat: 30, nod: 0.12, h1: [38, -52 + w * 2], h2: [32, -46] }); A.scroll(222, F - 52, 1.05, 1, -0.12); person('saulp', 158, F + 3, { sit: 1, legs: 'cross', seat: 12, nod: -0.06, h1: [30, -50 - w * 2], breath: w * 0.6 }); person('philip', 108, F + 1, { sit: 1, legs: 'cross', seat: 12 }); person('young', 62, F + 4, { sit: 1, legs: 'cross', seat: 12, nod: 0.1 }); for (let r = 0; r < 2; r++) { box(338, 116 + r * 40, 90, 6, '#6b452f', 1); for (let n = 0; n < 5; n++) A.scroll(350 + n * 16, 106 + r * 40, 0.7, 0.05); } });
    },
    /** 0 丢大：四百人，散了；1 犹大：火把一支一支灭 */
    rebels({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, q = p.go * ramp(s, 3.4, 8), t = m ? 'night' : 'day'; sky(t, v, now, { hills: m ? ['#28305a', '#20274b'] : ['#b09a80', '#9c8468'], y: 186, sun: m ? null : [320, 30, 14] }); lens(v, 1, () => { flat(206, m ? '#2c2a48' : '#c2a878'); S.rock(214, 226, 2.2, m ? '#4a4664' : '#a08a70', m ? '#3a3654' : '#846f5a');
        for (let n = 0; n < 72; n++) { const r = RN[n + 9], a = RN[n + 90], bx = 40 + ((n * 0.618) % 1) * 330, by = 214 + (n % 6) * 9, dir = bx < 206 ? -1 : 1, x = bx + dir * q * (90 + a * 250), y = by - q * r * 10, on = m && a > 0.45 ? cl(1.4 - q * 2 - r * 0.5) : 0; if (Math.abs(bx - 214) < 34 && by < 236) continue; S.fade(1 - q * 0.55, () => A.little(x, y, 1.05 + (n % 6) * 0.05, A.tone(['#c9b48a', '#8a9a8f', '#a5653f', '#7a8f5a', '#8a7a9a'][n % 5], t), { face: q > 0.05 ? dir : bx < 214 ? 1 : -1, arm: q > 0.05 ? 0 : r > 0.6 ? 1 : 0 })); if (on > 0.03) { limb([[x + 7, y - 14], [x + 7, y - 34]], '#7a5a3a', 1.8); S.blaze(x + 7, y - 33, 6, 11 * on, now + n, on); } }
        const gone = q > 0.35; if (!gone) { person(m ? 'brother' : 'judah', 212, 184, { h1: [22, -112], h2: [-16, -60], lean: 0.04 }); if (m) A.torch(234, 78, 0.9, now); } else { limb([[190, 182], [250, 176]], '#8a6242', 3.4); if (m) glow(250, 176, 24, 0.3, '255,140,80'); } if (!m) S.put(214, 184, 1, () => { if (!gone) { limb([[-22, 0], [-22, -124]], '#8a6242', 3); S.banner(-22, 0, 122, '#a8433a', now); } else poly([[36, -8], [76, -2], [70, 8], [34, 2]], '#a8433a'); }); }); if (m) D.veil('rgba(12,12,50,.16)');
    },
    /** 推不动的山 */
    push({ now, p }) {
      const v = cam(p, now), w = Math.sin(now * 5) * 1.2; sky('dawn', v, now, { hills: ['#a07a96', '#86688a'], y: 190 }); lens(v, 0.8, () => { glow(420, 40, 330, 0.8, '255,246,210'); }); lens(v, 1, () => { poly([[232, 240], [246, 176], [268, 108], [318, 34], [396, -50], [520, -190], [1900, -800], [1900, 260]], '#a58a86'); poly([[268, 108], [318, 34], [396, -50], [520, -190], [560, -200], [430, 20], [340, 140], [300, 240], [232, 240], [246, 176]], '#d6bda4'); for (const [x, y] of [[300, 96], [360, 60], [286, 170], [350, 150], [430, 30]]) limb([[x, y], [x + 26, y - 16]], 'rgba(110,70,70,.3)', 3); S.above(404, 40, 0.7, now, '255,248,220'); flat(236, '#9c7a70'); [['sadd', 206, 0], ['tguard', 160, 1], ['sadd2', 116, 2]].forEach(([q, x, n]) => person(q, lerp(x - 46, x + 15, p.x) + w * 0.6, 246 + (n % 2) * 3, { lean: 0.46, nod: 0.05, step: p.x < 0.985 ? now * 3 + n : 0.9, h1: [38, -66], h2: [36, -54] })); limb([[x0(now), 252], [x0(now) - 26, 254]], 'rgba(230,200,170,.4)', 4); });
    },
    /** 公会门外。0 门关着，差役的棍子靠在墙边；1 使徒互相搀着走下台阶 */
    door({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.2); wash(['#c8b18c', '#e0cba2']); lens(v, 1, () => {
        const oy = m ? -36 : 0; D.ashlar(-1600, 2000, -500, 226, '#dcc7a0', 'rgba(120,90,60,.16)', 28); const X = m ? 312 : 200; for (const x of [X - 72, X + 72]) A.pillar(x, 226 + oy, 230, 24); box(X - 50, 40 + oy, 100, 186, m ? '#4a3a38' : '#6b4530', 3); if (!m) for (const x of [153, 202]) { box(x, 44, 45, 182, '#8a5c3c', 1); for (let r = 0; r < 4; r++) box(x + 7, 52 + r * 44, 31, 34, '#754c31', 1); } else { box(X - 50, 44 + oy, 18, 182, '#8a5c3c', 1); box(X + 32, 44 + oy, 18, 182, '#8a5c3c', 1); }
        A.paving(m ? 240 : 226, '#cdb688', 'day'); if (!m) { for (const u of [0, 9, 18]) limb([[284 + u, 236], [298 + u * 0.7, 128]], '#8a5a34', 4.4); person('tguard', 118, 240, { nod: 0.12 }); person('lame', 58, 242, { nod: 0.3, h1: [14, -52], h2: [10, -50] }); person('woman', 20, 241, { nod: 0.24 }); person('barnabas', -20, 242, { nod: 0.2 }); }
        else { for (let n = 0; n < 5; n++) box(196 - n * 22, 190 + n * 10, 1800, 60, ['#ead7b2', '#dbc59c'][n % 2]); for (let n = 0; n < 5; n++) limb([[196 - n * 22, 191 + n * 10], [1900, 191 + n * 10]], '#f8ecd0', 1.6); const ground = (x) => (x > 196 ? 190 : x < 108 ? 242 : 190 + Math.ceil((196 - x) / 22) * 10), e = lerp(150, 0, p.x), go = p.x < 0.985 && Math.abs(p.x - 0.5) > 0.012 ? now * 3.4 : null; TEAM.slice(0, 6).reverse().forEach((q, i) => { const n = 5 - i, x = 84 + n * 33 + (n > 1 ? 14 : 0) + (n > 3 ? 14 : 0) + e; person(q, x, ground(x) + 2 + (n % 2) * 2, { face: -1, step: go === null ? null : go + n, lean: 0.1 - 0.05 * p.x, nod: lerp(0.24, -0.08, p.x), h1: n % 2 ? [30, -74] : [16, -52], breath: w * 0.5 }); }); }
      });
    },
    /** 分饭的队伍，后头有人小声抱怨 */
    line({ now, p }) {
      const v = cam(p, now), F = UPPER.floor, w = Math.sin(now * 1.5); A.upper(v, now, { time: 'day' }); lens(v, 1, () => { D.mob(-420, -120, 230, now, { rows: 1, face: 1, seed: 8 }); person('john', 372, F - 2, { face: -1, h1: [30, -52 + w * 2] }); person('andrew', 414, F - 4, { face: -1 }); box(300, 196, 86, 8, '#9a6d47', 2); box(308, 204, 6, 36, '#6b4a32'); box(372, 204, 6, 36, '#6b4a32'); for (const [x, y] of [[314, 196], [334, 196], [354, 196], [324, 188], [344, 188]]) A.loaf(x, y, 0.8); const e = lerp(-40, 0, p.x), go = p.x < 0.985 ? now * 3 : null; [['man2', 272], ['woman2', 230], ['child', 200], ['elder', 168], ['woman', 122]].forEach(([q, x], n) => { person(q, x + e, F + (n % 2) * 3, { k: q === 'child' ? 0.62 : 1, step: go === null ? null : go + n, h1: n === 0 ? [30, -54] : [18, -52] }); if (q !== 'child') D.bowl(x + e + 22, F - 46, 0.6, 0, 0); }); person('widow', 74, F + 2, { nod: 0.1, h1: [20, -50] }); D.bowl(96, F - 43, 0.6, 0, 0); person('maid', 30, F + 3, { h1: [18, -80 + w * 2], lean: 0.1 }); person('naomi', -16, F + 1, { nod: 0.14, h1: [16, -52] }); });
    },
  };
};
const x0 = (now) => 90 - (((now * 24) % 60) + 60) % 60;
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
