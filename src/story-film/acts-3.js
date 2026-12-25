// 《使徒行传》第 3 章，「讲成故事」的写法：一个只认得鞋子的人，被人叫着抬起头来。
// 布景在 acts-stage.js，人物长相在 bible-stage.js。p 里的 cx、cy、z 是镜头；m 是这个布景里正在演哪一段（直接换，不慢慢变）。耶稣只画成光。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, GATE, PORTICO, actsStage } from './acts-stage.js';

const START = {
  feet: { cx: 200, cy: 150, z: 1, m: 0, go: 0 },
  gate: { cx: 200, cy: 140, z: 0.95, m: 0, x: 0, nod: 0.3, bowl: 0, give: 0, up: 0, go: 0 },
  face: { cx: 200, cy: 150, z: 1, m: 0, open: 0 },
  hand: { cx: 200, cy: 150, z: 1.1, up: 0 },
  sole: { cx: 200, cy: 160, z: 1.1, m: 0, up: 0, roll: 0 },
  court: { cx: 200, cy: 140, z: 0.95, m: 0, x: 0, turn: 0, run: 0 },
  porch: { cx: 200, cy: 140, z: 0.95, m: 0, open: 0, bow: 0, near: 0, come: 0, eve: 0 },
  trial: { cx: 200, cy: 140, z: 0.95, m: 0, a: 0 },
  tomb: { cx: 200, cy: 140, z: 1, light: 0 },
  night: { cx: 170, cy: 150, z: 1, ask: 0 },
  wax: { cx: 200, cy: 150, z: 1, wipe: 0 },
  rest: { cx: 200, cy: 140, z: 0.95, a: 0 },
  above: { cx: 200, cy: 138, z: 1, a: 0 },
  old: { cx: 200, cy: 140, z: 0.95, m: 0, a: 0 },
};
export const BEATS = chain(START, [
  ['他认得全城的鞋子', 'feet', 8, { cx: 190, cy: 160, z: 1.15 }],
  ['新的凉鞋，磨薄了底的凉鞋', 'gate', 7, { m: 0, cx: 118, cy: 186, z: 1.9 }],
  ['他从娘胎里出来就瘸腿', 'gate', 6, { m: 0, cx: 96, cy: 206, z: 2.7 }],
  ['这天下午，几个人又把他抬到老地方', 'gate', 8, { m: 1, x: 1, cx: 130, cy: 160, z: 1.25 }],
  ['那道门叫美门', 'gate', 8, { m: 0, cx: 214, cy: 118, z: 0.78 }],
  ['第九时到了', 'gate', 7, { m: 2, cx: 128, cy: 214, z: 2.6 }],
  ['又来了两双旧凉鞋', 'feet', 7, { m: 1, go: 1, cx: 210, cy: 160, z: 1.1 }],
  ['穿凉鞋的是彼得和约翰', 'gate', 7, { m: 3, x: 1, cx: 156, cy: 166, z: 1.35 }],
  ['那两双凉鞋没有走过去', 'feet', 5, { m: 1, go: 1.01, cx: 176, cy: 186, z: 1.7 }],
  ['眼睛总是看着碗', 'gate', 6, { m: 4, x: 1, nod: -0.42, cx: 112, cy: 196, z: 2.4 }],
  ['两张脸，一张胡子灰白', 'face', 7, { m: 0, cx: 200, cy: 128, z: 1.12 }],
  ['他把碗举高了一点', 'gate', 6, { m: 4, x: 1, nod: -0.42, bowl: 1, cx: 140, cy: 176, z: 1.7 }],
  ['金子银子我都没有', 'face', 6, { m: 1, open: 1, cx: 176, cy: 146, z: 1.25 }],
  ['碗还举着', 'gate', 6, { m: 4, x: 1, nod: -0.3, bowl: 1, cx: 122, cy: 204, z: 2.9 }],
  ['但我有的，我给你', 'gate', 8, { m: 4, x: 1, nod: -0.42, bowl: 0, give: 1, cx: 146, cy: 170, z: 1.55 }],
  ['右手已经被人拉住了', 'hand', 5, { up: 0.15, cx: 200, cy: 158, z: 1.25 }],
  ['那是一只打鱼的手', 'hand', 6, { up: 1, cx: 214, cy: 140, z: 1.05 }],
  ['这双脚他从来没有用过', 'sole', 7, { m: 0, up: 1, cx: 200, cy: 170, z: 1.35 }],
  ['碗翻了，小钱', 'sole', 6, { m: 1, up: 1, roll: 1, cx: 200, cy: 160, z: 1.05 }],
  ['他一下子跳了起来', 'gate', 7, { m: 5, x: 1, up: 1, cx: 142, cy: 146, z: 1.2 }],
  ['天天坐在门外的人', 'gate', 8, { m: 6, x: 1, go: 1, cx: 220, cy: 134, z: 1.05 }],
  ['他走几步就跳起来', 'court', 8, { m: 0, x: 1, cx: 214, cy: 146, z: 1.05 }],
  ['祷告的人都转过头来', 'court', 6, { m: 1, x: 1, turn: 1, cx: 300, cy: 156, z: 1.45 }],
  ['一个女人先看见他的脚', 'court', 7, { m: 2, x: 1, turn: 1, cx: 262, cy: 160, z: 1.8 }],
  ['话从一个人传到另一个人', 'court', 7, { m: 3, x: 1, turn: 1, run: 1, cx: 200, cy: 134, z: 0.78 }],
  ['他紧紧拉着彼得和约翰', 'porch', 7, { m: 0, cx: 168, cy: 166, z: 1.9 }],
  ['他们站在所罗门廊下', 'porch', 8, { m: 0, near: 1, cx: 200, cy: 128, z: 0.72 }],
  ['所有的眼睛都盯着彼得', 'porch', 6, { m: 0, near: 1, cx: 290, cy: 158, z: 1.4 }],
  ['他把两只手摊开', 'porch', 7, { m: 1, near: 1, open: 1, cx: 160, cy: 164, z: 1.95 }],
  ['这个名字，在场的人都听过', 'trial', 8, { m: 0, cx: 220, cy: 146, z: 1.1 }],
  ['那一天可以放一个人', 'trial', 8, { m: 1, a: 1, cx: 200, cy: 136, z: 0.82 }],
  ['前排有一个人低下了头', 'porch', 7, { m: 1, near: 1, bow: 1, cx: 312, cy: 162, z: 1.9 }],
  ['你们杀了那生命的创始者', 'tomb', 9, { light: 1, cx: 176, cy: 146, z: 1.12 }],
  ['他转向身边那个人', 'porch', 7, { m: 2, near: 1, bow: 1, cx: 186, cy: 170, z: 1.7 }],
  ['他的名使你们所看见', 'porch', 6, { m: 2, near: 1, bow: 1, cx: 200, cy: 134, z: 0.85 }],
  ['彼得却叫他们弟兄', 'porch', 8, { m: 3, near: 1, bow: 1, cx: 262, cy: 160, z: 1.55 }],
  ['前排那个人把头抬了起来', 'porch', 6, { m: 3, near: 1, bow: 0, cx: 306, cy: 158, z: 2.2 }],
  ['所以你们要悔改', 'porch', 6, { m: 3, near: 1, bow: 0, cx: 250, cy: 146, z: 1.1 }],
  ['想一块记账的蜡板', 'wax', 9, { wipe: 1, cx: 200, cy: 146, z: 1.12 }],
  ['舒畅的日子就会从主面前来到', 'rest', 7, { a: 1, cx: 200, cy: 146, z: 1.05 }],
  ['有人从柱子中间往上看', 'above', 8, { a: 1, cx: 200, cy: 120, z: 1.12 }],
  ['还有更早的', 'old', 9, { m: 2, a: 1, cx: 186, cy: 140, z: 1.1 }],
  ['你们是先知的子孙', 'porch', 7, { m: 4, near: 1, eve: 1, cx: 240, cy: 150, z: 1.2 }],
  ['那个人一直站在旁边听', 'porch', 8, { m: 4, near: 1, eve: 1, cx: 192, cy: 196, z: 2.3 }],
  ['太阳快落下去了', 'porch', 7, { m: 5, near: 1, eve: 1, come: 1, cx: 62, cy: 146, z: 1.02 }],
  ['他低头一看', 'feet', 8, { m: 2, go: 1, cx: 200, cy: 160, z: 1.12 }],
]);

const Q = (base, more) => ({ ...FOLK[base], ...more }), robe = (c, d) => ({ cloth: c, top: c, shade: d });
/** 本章配角；使徒、瘸腿的人、公会的人在 acts-stage.js 的 ACTS_FOLK 里 */
const CREW = {
  priestw: Q('man', { hair: '#3a2a22', beard: '#3a2a22', ...robe('#f1ead8', '#cbc1a8'), sash: '#b8433a', turban: '#fbf5e6' }), chief: Q('soldier', { ...robe('#3a4f80', '#2a3a62'), sash: '#e0b060', edge: '#f0c46a', turban: '#c9a24a', beard: '#2a1c1a', armour: 1 }),
  sadd: Q('man', { ...robe('#7a3f7f', '#5c2d61'), sash: '#f0b451', edge: '#f4cf7d', wrap: '#e9ddc4', band: '#f0b451', hair: '#4a3a30', beard: '#4a3a30' }), front: Q('man', { ...robe('#a85f50', '#84463a'), sash: '#e0c07a', wrap: '#e6d8b4', band: '#84463a' }), maid: Q('woman', { ...robe('#8a6f9a', '#6a5378'), sash: '#e2c88f', wrap: '#d8cbe0', band: '#6a5378' }),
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
  /** 山坡上的空坟：石头滚开了，里面有光（不画人） */
  /** 从坟墓里往外看：石头滚开了，外面天亮，石台上只剩叠好的布 */
  const tomb = (v, now, light) => {
    sky('dawn', v, now, { hills: ['#8f7a96', '#7a6a80'], sun: [214, 118, 17], y: 196 }); lens(v, 0.9, () => { flat(206, '#a3906c'); for (const [x, q] of [[150, 0.8], [262, 0.7]]) S.bush(x, 210, q, '#7f9460'); });
    lens(v, 1, () => {
      oval(296, 176, 44, 52, '#8c7560'); for (let n = 0; n < 4; n++) limb([[270 + n * 7, 146 + (n % 2) * 18], [280 + n * 7, 150 + (n % 2) * 18]], 'rgba(60,44,40,.4)', 2.4);
      g.beginPath(); g.rect(-1600, -900, 3600, 2000); g.moveTo(140, 230); g.lineTo(140, 146); g.arc(206, 146, 66, Math.PI, TAU); g.lineTo(272, 230); g.closePath(); g.fillStyle = mix('#1f1826', '#4a3a3c', light); g.fill('evenodd');
      g.beginPath(); g.moveTo(140, 230); g.lineTo(140, 146); g.arc(206, 146, 66, Math.PI, TAU); g.lineTo(272, 230); g.strokeStyle = mix('#3a2e38', '#c9a67c', light); g.lineWidth = 7; g.stroke();
      for (let n = 0; n < 26; n++) { const x = -260 + RN[n + 40] * 920, y = 6 + RN[n + 90] * 200; if (x < 118 || x > 288 || y < 58) limb([[x, y], [x + 16, y + 5]], 'rgba(20,14,24,.35)', 3); }
      box(-1600, 230, 3600, 900, mix('#19131f', '#3c2f34', light)); poly([[140, 230], [272, 230], [372, 420], [40, 420]], `rgba(255,232,180,${0.55 * light})`); glow(206, 150, 190, 0.5 * light, '255,236,190');
      box(-60, 196, 172, 12, mix('#2c2430', '#8a705c', light), 2); box(-54, 208, 160, 36, mix('#241d28', '#5e4a44', light)); oval(62, 191, 25, 5, '#f4ead2'); oval(58, 186, 19, 4.5, '#fffaf0'); limb([[40, 193], [84, 193]], 'rgba(150,120,90,.45)', 1.4);
    });
  };
  /** 大祭司院子里的那一夜：一盆火，彼得和使女 */
  const fireNight = (v, now, ask) => { sky('night', v, now, { hills: null }); lens(v, 0.7, () => { ashlar(-1300, 1700, 60, 220, '#4a4660', 'rgba(255,255,255,.04)', 26); for (let n = -6; n < 10; n++) { box(n * 130 + 20, 96, 46, 124, '#2c2a42', 22); } box(280, 116, 46, 104, '#c98a4a', 22); }); lens(v, 1, () => { flat(218, '#3f3a50'); glow(196, 200, 190, 0.6, '255,150,80'); person('tguard', 306, 236, { face: -1, h1: [24, -52], h2: [18, -50] }); S.blaze(200, 238, 36, 46, now); for (const u of [-1, 1]) limb([[200 - u * 22, 242], [200 + u * 20, 236]], '#5a3626', 6); person('peter', 138, 240, { face: ask > 0.5 ? 1 : 1, h1: [26, -48], h2: [22, -44], lean: 0.12, nod: 0.12 + ask * 0.25 }); person('maid', 76, 240, { h1: ask > 0.3 ? [36, -72] : [18, -54] }); }); };
  /** 特写：一只穿凉鞋的脚，脚底在 (x, y)。shoe 换成好皮鞋的颜色 */
  const foot = (x, y, { skin = '#a2653d', sole = '#7a5236', strap = '#5a3826', shoe = null, rot = 0, bare = 0, k = 1, grey = 0 } = {}, face = 1) => put(x, y, k, () => {
    limb([[-5, -110], [-4, -18]], skin, 23); poly([[-16, -26], [-17, -5], [44, -4], [49, -9], [36, -17], [10, -30]], skin); for (let n = 0; n < 4; n++) oval(35 + n * 4.4, -7 - n * 0.6, 6, 5.4, skin); if (!bare || shoe) box(-20, -5, 74, 8, sole, 4);
    if (shoe) { poly([[-18, -40], [-19, -4], [50, -4], [53, -9], [38, -20], [12, -32], [9, -44]], shoe); limb([[-17, -40], [9, -43]], GOLD, 4); limb([[14, -31], [24, -6]], GOLD, 2.4); limb([[-17, -5], [50, -5]], 'rgba(30,14,20,.35)', 3); } else if (!bare) { limb([[13, -30], [28, -5]], strap, 5.4); limb([[33, -18], [14, -5]], strap, 5); limb([[-16, -24], [9, -31]], strap, 5); } if (grey) for (let n = 0; n < 12; n++) oval(-14 + RN[n + 3] * 58, -4 - RN[n + 33] * 16, 2.4, 1.6, 'rgba(226,206,172,.75)');
  }, rot, face);
  /** 特写：一个人的下半身走过去。x 身子在哪，ph 步子（null 站着），c d 衣服 */
  const strider = (x, y, ph, c, d, o = {}, k = 1, face = 1) => put(x, y, k, () => { const s = ph === null ? 0 : Math.sin(ph), l1 = ph === null ? 0 : Math.max(0, Math.cos(ph)) * 16, l2 = ph === null ? 0 : Math.max(0, -Math.cos(ph)) * 16; foot(-18 - s * 44, -l2, { ...o, rot: l2 * 0.018, skin: '#8a5738' }); foot(16 + s * 44, -l1, { ...o, rot: l1 * 0.018 }); const a = Math.min(-18 - s * 44, 16 + s * 44) - 28, b = Math.max(-18 - s * 44, 16 + s * 44) + 26; poly([[-46, -420], [46, -420], [b, -72], [a, -72]], c); poly([[-46, -420], [-14, -420], [lerp(a, b, 0.32), -72], [a, -72]], d); limb([[a, -72], [b, -72]], o.trim ?? '#e8cf9a', 6); }, 0, face);
  const coin = (x, y, k = 1, q = 1) => { oval(x, y, 4 * k, 4 * k * q, '#b9822e'); oval(x - 0.4 * k, y - 0.6 * k, 3.2 * k, 3.2 * k * q, '#f4cf7d'); };
  /** 讨钱的碗 */
  const bowl = (x, y, k = 1, rot = 0, coins = 1) => put(x, y, k, () => { poly([[-13, -9], [13, -9], [7, 1], [-7, 1]], '#a9622f'); oval(0, -9, 13, 3.6, '#6a3a22'); if (coins) { coin(-3, -9, 0.8, 0.5); coin(4, -9.4, 0.8, 0.5); } limb([[-13, -9], [13, -9]], '#d99a5c', 1.6); }, rot);
  const still = (x, to) => Math.abs(x - to) < 1.5;
  /** 夜里、傍晚整个压一层颜色 */
  const veil = (c) => { g.fillStyle = c; g.fillRect(-1600, -900, 3600, 2200); };
  return { mob, ashlar, tomb, fireNight, foot, strider, coin, bowl, veil };
}

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...ACTS_FOLK, ...CREW }), A = actsStage(S, K), D = props(S, K, A);
  const { poly, limb, box, oval, glow, wash, lens, person, sky, flat, cam } = S, { mix } = A;
  const PETER = ['#4f7fa0', '#3a617d'], JOHN = ['#7fa06a', '#617d4f'];
  /** 讨钱的人坐在垫子上。up 0 坐着 → 1 站起来 */
  const beggar = (now, p, o = {}) => { A.matt(94, GATE.floor + 3, 0.95); const s = 1 - p.up; person('lame', 92, GATE.floor + 1, { sit: s, seat: 9, nod: p.nod, breath: Math.sin(now * 1.3) * 0.5, h1: [lerp(24, 37, p.bowl), lerp(-22, -44, p.bowl)], h2: [18, -14], ...o }); D.bowl(lerp(120, 134, p.bowl) - (o.b ?? 0), lerp(GATE.floor - 16, GATE.floor - 42, p.bowl), 0.8); };

  return {
    /** 台阶底下，贴着地看：一双一双脚。0 路过的人；1 两双旧凉鞋停住；2 几双好鞋急急走来 */
    feet({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; if (m === 2) wash(['#8a6a62', '#c08a68']); else wash(['#cdb48c', '#e6d3aa']);
      lens(v, 0.7, () => { for (let n = 0; n < 5; n++) { box(-1600, 40 + n * 34, 3600, 36, m === 2 ? mix(['#e9dcc0', '#d9c8a2'][n % 2], '#6e3450', 0.34) : ['#e9dcc0', '#d9c8a2'][n % 2]); limb([[-1600, 41 + n * 34], [1900, 41 + n * 34]], 'rgba(255,250,236,.5)', 2.4); } box(-1600, -900, 3600, 942, m === 2 ? '#9c7a72' : '#cfbd98'); if (m === 2) for (let n = -7; n < 12; n++) box(n * 170 - 30, -600, 64, 642, '#c09a88'); });
      lens(v, 1, () => {
        flat(212, m === 2 ? '#a8846e' : '#d6c096'); for (let n = -12; n < 20; n++) limb([[n * 110, 213], [(n * 110 - 200) * 1.6 + 200, 330]], 'rgba(90,60,40,.2)', 2); limb([[-1600, 252], [1900, 252]], 'rgba(90,60,40,.18)', 2);
        if (m === 0) { const W = [['#b8563f', '#93402e', { sole: '#5a3826', strap: '#8c3a34', trim: '#f0c46a' }, 1.05], ['#8f8a6a', '#6f6b50', { grey: 1, sole: '#a08a66' }, 1], ['#e0b060', '#bd8d3d', { bare: 1, trim: '#e8cf9a' }, 0.6], ['#6f8fb0', '#547091', { strap: '#3a2620' }, 1.02], ['#e6d8ba', '#c4b48f', { grey: 1 }, 1]]; W.forEach(([c, d, o, k], n) => { const x = ((now * 78 + n * 236) % 1180) - 380; for (const q of [x, x - 1180]) if (q > -700) D.strider(q, 232 + (n % 2) * 12, now * 3.6 + n * 1.3, c, d, o, k); }); }
        if (m === 1) { const e = lerp(330, 0, Math.min(1, p.go)), w = e > 4 ? now * 4 : null; D.strider(288 + e, 232, w, ...JOHN, { grey: 1, sole: '#8f7350' }, 1, -1); D.strider(152 + e, 244, w === null ? null : w + 1, ...PETER, { grey: 1, sole: '#6b4a32' }, 1.04, -1); }
        if (m === 2) { const e = lerp(-520, 0, Math.min(1, p.go)), T = [['#7a3f7f', '#5c2d61', { shoe: '#6a2432', trim: '#f4cf7d' }], ['#f1ead8', '#cbc1a8', { shoe: '#8a5a34', trim: '#b8433a' }], ['#3a4f80', '#2a3a62', { shoe: '#3a2a30', trim: '#e0b060' }]]; T.forEach(([c, d, o], n) => D.strider(20 + n * 150 + e, 234 + (n % 2) * 12, now * 5 + n * 1.7, c, d, o, 1.04)); }
      });
      if (m === 2) D.veil('rgba(120,40,70,.10)');
    },
    gate({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; A.gate(v, now, { time: 'day', open: 1 });
      lens(v, 1, () => {
        const F = GATE.floor, peter = 158, john = 204;
        if (m === 0 || m === 2) { // 上来祷告的人
          const W = [['man2', 0], ['woman', 150], ['elder', 320], ['woman2', 470]]; for (const [w, o] of W) { const u = ((now * 26 + o) % 620) - 40, x = u < 250 ? 420 - u : 170; if (u > 0 && u < 430) { const h = ramp(u, 60, 130), q = ramp(u, 190, 250); person(w, 430 - Math.min(u, 208), lerp(F + 1, GATE.step, h), { face: -1, step: u < 208 ? now * 5 : null, a: 1 - q, k: 0.98 }); } }
        }
        if (m === 1) { const x = lerp(-150, 92, p.x), go = p.x < 0.985 ? now * 5.2 : null; person('man2', x - 52, F - 2, { step: go, h1: [16, -44] }); limb([[x - 62, F - 46], [x + 62, F - 46]], '#7a5236', 5); limb([[x - 42, F - 46], [x + 42, F - 46]], '#c4a166', 8); person('lame', x - 8, F - 48, { sit: 1, seat: 9, nod: 0.25, h1: [22, -16] }); person('man', x + 52, F, { step: go === null ? null : go + 1.5, h1: [-6, -44], h2: [-10, -44] }); limb([[x - 62, F - 42], [x + 62, F - 42]], '#8f6242', 4); }
        if (m === 0) beggar(now, p);
        if (m === 2) { beggar(now, { ...p, nod: 0.34 }); const d = cl((s - 1.1) / 0.5); if (d < 1) D.coin(128 - (1 - d) * 6, lerp(F - 96, F - 23, d * d), 0.9, 0.7); }
        if (m === 3) { const e = lerp(230, 0, p.x), w = p.x < 0.985 ? now * 5.2 : null; person('john', john + e, F + 2, { face: -1, step: w, nod: 0.08 }); person('peter', peter + e, F + 4, { face: -1, step: w === null ? null : w + 1.2, nod: 0.08 }); beggar(now, p, { h1: [36, -40] }); }
        if (m === 4) { person('john', john, F + 2, { face: -1, nod: 0.3 }); person('peter', peter, F + 4, { face: -1, nod: 0.3, lean: 0.1 + p.give * 0.1, h1: p.give > 0.02 ? [lerp(8, 33, p.give), lerp(-42, -50, p.give)] : null }); beggar(now, p); }
        if (m === 5) { const j = Math.abs(Math.sin(now * 3.1)), y = F + 2 - j * 24 * p.up; oval(100, F + 4, 18 - j * 5, 3, 'rgba(70,40,40,.25)'); person('john', john + 14, F + 2, { face: -1, nod: 0.05 }); person('peter', peter + 14, F + 4, { face: -1, h1: [24, -60], h2: [18, -56] }); A.matt(58, F + 4, 0.8); person('lame', 104, y, { h1: [lerp(10, 20, j), lerp(-60, -116, j)], h2: [lerp(-8, -18, j), lerp(-60, -112, j)], nod: -0.12, step: 0.6 + j * 0.7 }); D.bowl(60, F + 6, 0.8, 1.9, 0); }
        if (m === 6) { A.matt(58, F + 4, 0.8); D.bowl(100, F + 8, 0.8, 1.9, 0); const u = p.go, w = u < 0.985 ? now * 5.2 : null, y = lerp(F + 4, GATE.step, ramp(u, 0.2, 0.75)), x = lerp(120, 214, u), k = lerp(1, 0.94, u); person('john', x + 34, y, { k, step: w }); person('lame', x + 2, y + 1 - (w ? Math.abs(Math.sin(now * 3)) * 9 : 0), { k, step: w === null ? null : w + 2, h1: [18, -96], nod: -0.1 }); person('peter', x - 30, y + 2, { k, step: w === null ? null : w + 1 }); }
      });
    },
    /** 从地上往上看：两张脸 */
    face({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.2); sky('day', v, now, { hills: null });
      lens(v, 0.5, () => { poly([[-40, 300], [10, -200], [390, -200], [440, 300]], '#d9a23c'); poly([[-6, 300], [36, -200], [364, -200], [406, 300]], '#f0e2c4'); for (let r = 0; r < 4; r++) for (const f of [-1, 1]) poly([[200 + f * 34, 250 - r * 88], [200 + f * 150, 260 - r * 88], [200 + f * 142, 190 - r * 88], [200 + f * 32, 186 - r * 88]], r % 2 ? '#c98a34' : '#b87a2c'); glow(200, 30, 260, 0.45, '255,244,214'); });
      lens(v, 1, () => { person('john', 292, 338, { k: 2.35, face: -1, nod: 0.24, lean: 0.06, breath: w * 0.4 }); person('peter', 128, 344, { k: 2.4, nod: 0.24, lean: 0.08, breath: -w * 0.4, h1: m ? [lerp(8, 33, p.open), lerp(-42, -62, p.open)] : null, h2: m ? [lerp(-4, 24, p.open), lerp(-42, -52, p.open)] : null }); });
    },
    /** 两只手 */
    hand({ now, p }) {
      const v = cam(p, now), u = p.up * 46, w = Math.sin(now * 2) * 1.2; wash(['#e8c98a', '#c9984f']); lens(v, 0.4, () => { for (let n = -5; n < 9; n++) box(n * 96, -400, 46, 900, 'rgba(255,240,200,.22)'); }); glow(210, 130 - u, 230, 0.5, '255,244,214');
      lens(v, 1, () => { const x = 200, y = 172 - u + w;
        limb([[430, 40 - u], [300, 104 - u], [262, 132 - u + w]], PETER[0], 62); limb([[272, 118 - u], [290, 146 - u]], '#e8cf9a', 9); limb([[272, 130 - u], [x + 18, y - 8]], '#a56b45', 36);
        limb([[-60, 330 - u * 0.4], [70, 250 - u * 0.6], [128, 214 - u + w]], '#b09a78', 50); limb([[112, 198 - u], [138, 232 - u]], '#8d7a5c', 8); limb([[132, 212 - u], [x - 16, y + 6]], '#94603d', 31);
        limb([[x - 26, y + 12], [x + 12, y - 2]], '#94603d', 34); for (let n = 0; n < 4; n++) limb([[x + 26 - n * 3, y - 24 + n * 11], [x - 8 - n * 2, y - 18 + n * 11], [x - 22, y - 8 + n * 10]], n % 2 ? '#a56b45' : '#b0764f', 12.5); limb([[x - 14, y + 20], [x + 14, y + 24], [x + 34, y + 12]], '#94603d', 12); limb([[x + 30, y - 6], [x + 16, y - 30], [x - 6, y - 32]], '#b0764f', 13);
      });
    },
    /** 0 两只脚踩住石头；1 小钱滚下台阶 */
    sole({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, u = p.up; wash(['#d9c49a', '#efe0ba']); lens(v, 1, () => {
        if (m === 0) { flat(214, '#e2d0a6'); limb([[-1600, 215], [1900, 215]], '#fbf2d8', 3); for (let n = -8; n < 14; n++) limb([[n * 130 + 30, 216], [(n * 130 - 170) * 1.5 + 200, 330]], 'rgba(120,90,60,.22)', 2.4); glow(200, 236, 190, 0.5 * u, '255,226,150'); for (const [x, f, a] of [[136, -1, 1.15], [250, 1, 1.3]]) { oval(x + 14, 246, 52, 7, 'rgba(90,60,40,.25)'); S.put(x - 6, 84, 1, () => D.foot(6, 160 + (1 - u) * 10, { bare: 1, k: 1.45, skin: f > 0 ? '#94603d' : '#80512f' }), (1 - u) * 0.3 * a * f); } const y = lerp(126, 100, u); poly([[96, y + 14], [288, y + 10], [292, -300], [90, -300]], '#b09a78'); poly([[96, y + 14], [170, y + 12], [168, -300], [90, -300]], '#8d7a5c'); limb([[97, y + 13], [287, y + 9]], '#d9c49a', 6); } else {
          for (let n = 0; n < 5; n++) { box(-1600, 96 + n * 38, 3600, 900, ['#f3e8ce', '#e2d2ac'][n % 2]); limb([[-1600, 97 + n * 38], [1900, 97 + n * 38]], '#fffaf0', 3); box(-1600, 122 + n * 38, 3600, 12, 'rgba(120,90,60,.14)'); } D.bowl(92, 92, 3, 1.15, 0);
          for (let n = 0; n < 6; n++) { const t = Math.max(0, s - 0.3 - n * 0.34), k = Math.min(4, Math.floor(t / 0.55)), f = Math.min(1, t / 0.55 - k), x = 122 + Math.min(t, 2.6 + RN[n + 7] * 0.8) * (40 + ((n * 5) % 7) * 12), y = 88 + k * 38 + (k < 4 ? 38 * f * f : 0) - (t > 0 && k < 4 ? Math.sin(Math.PI * f) * 12 : 0); D.coin(x, y, 2.1, k < 4 ? 0.35 + 0.65 * Math.abs(Math.cos(t * 9 + n)) : 0.45); }
        } });
    },
    /** 圣殿的院子 */
    court({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; sky('day', v, now, { hills: null }); lens(v, 0.4, () => { box(-1500, 176, 3400, 500, '#e0cda4'); A.holy(212, 182, 1.35, 'day'); }); lens(v, 0.72, () => { for (let n = -10; n < 16; n++) A.pillar(n * 74 + 20, 206, 74, 12, '#efe2c6'); box(-1600, 122, 3600, 10, '#cdb88e'); box(-1600, 206, 3600, 900, '#d9c69c'); });
      lens(v, 1, () => { A.paving(216, '#e0cda4', 'day', 84); const x = lerp(-40, 172, p.x), j = Math.abs(Math.sin(now * 3)), w = p.x < 0.985;
        const f = (q) => (m ? (q < x ? 1 : -1) : q % 2 > 1 ? 1 : -1), r = p.run;
        if (m < 3) { D.mob(-330, -40, 232, now, { face: m ? 1 : -1, seed: 4 }); D.mob(m === 2 ? 326 : 300, 720, 232, now, { face: m ? -1 : 1, seed: 9, rows: 2 }); } else { D.mob(-420 + r * 210, -70 + r * 170, 236, now * 3, { face: 1, rows: 3, seed: 4, up: 0.35 }); D.mob(560 - r * 260, 1000 - r * 260, 236, now * 3, { face: -1, rows: 3, seed: 9, up: 0.35 }); }
        person('john', x + 74, 240, { step: w ? now * 5 : null, face: w ? 1 : -1 }); person('peter', x - 52, 242, { step: w ? now * 5 + 1 : null });
        oval(x + 12, 244, 18 - j * 6, 3, 'rgba(70,40,40,.22)'); if (m < 2) person('lame', x + 10, 242 - j * 30, { step: 0.5 + j, nod: -0.16, h1: [lerp(12, 22, j), lerp(-66, -118, j)], h2: [lerp(-8, -20, j), lerp(-62, -114, j)] }); else person('lame', x + 10, 242, { nod: -0.1, h1: [20, -100], h2: [-16, -98] });
        if (m === 2) { person('woman', 292, 242, { face: -1, nod: -0.04, h1: [14, -82], h2: [8, -52], breath: Math.sin(now * 2) * 0.6 }); }
      });
    },
    /** 所罗门廊下：彼得讲话 */
    porch({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, F = PORTICO.floor, w = Math.sin(now * 1.3), t = p.eve > 0.5 ? 'dusk' : 'day'; A.portico(v, now, { time: t });
      lens(v, 1, () => {
        const e = (1 - p.near) * 90, px = m === 3 ? 214 : 150, part = m === 5 ? 150 * p.come : 0;
        D.mob(-420 - part * 0.4 - e, 66 - part - e, F - 7, now, { face: m === 5 ? (x) => (x < -40 ? 1 : -1) : 1, rows: 3, seed: 2 }); D.mob(318 + e, 760 + e, F - 7, now, { face: -1, rows: 3, seed: 7, up: m === 0 ? 0.12 : 0 });
        if (m === 0) { person('peter', 134, F, { nod: 0.05, h2: [22, -46] }); person('john', 212, F, { face: -1, nod: 0.05, h2: [22, -46] }); person('lame', 172, F + 3, { nod: 0.05, breath: w, h1: [24, -56], h2: [-22, -56] }); }
        if (m === 1) { person('john', 88, F, {}); person('lame', 122, F + 1, { h1: [20, -54] }); person('peter', px + 12, F + 3, { h1: [lerp(8, 34, p.open), lerp(-42, -64 + w, p.open)], h2: [lerp(-4, 26, p.open), lerp(-42, -52 - w, p.open)] }); }
        if (m === 2) { person('john', 96, F, {}); person('peter', px - 8, F + 1, { h1: [36, -66 + w], nod: 0.04 }); person('lame', 214, F + 3, { nod: -0.04, breath: w * 0.6 }); }
        if (m === 3) { person('john', 100, F, {}); person('lame', 142, F + 1, {}); person('peter', px + 14, F + 3, { lean: 0.08, h1: [36, -62 + w * 2], h2: [28, -50] }); }
        if (m === 4 || m === 5) { person('john', 108, F, m === 5 ? { face: -1 } : {}); person('peter', 152, F + 1, m === 5 ? { face: -1 } : { h1: [34, -72 + w * 2] }); person('lame', 198, F + 3, { face: m === 5 ? -1 : 1, nod: m === 5 ? 0.3 : 0.16, breath: w * 0.5 }); }
        if (m === 5) { const x = lerp(-330, -46, p.come), go = p.come < 0.985 ? now * 6 : null; ['tguard', 'chief', 'sadd', 'priestw'].forEach((q, n) => person(q, x - 78 + n * 38, F + 2 + (n % 2) * 3, { step: go === null ? null : go + n, lean: 0.1 })); }
        if (m !== 5) { person('front', 306, F + 3, { face: -1, nod: 0.04 + p.bow * 0.5, lean: p.bow * 0.1 }); person('woman2', 344, F + 6, { face: -1 }); person('elder', 384, F + 3, { face: -1 }); }
      });
    },
    /** 总督府门前。0 总督要放人；1 众人要的是另一个 */
    trial({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.4); sky('dawn', v, now, { hills: null }); lens(v, 0.6, () => { box(-1500, 60, 3400, 400, '#b79a88'); for (let n = -8; n < 13; n++) A.pillar(n * 116 + 60, 206, 180, 20, '#dccab4'); box(-1500, -400, 3400, 432, '#9a7f74'); limb([[-1500, 34], [1900, 34]], '#d9a84c', 4); });
      lens(v, 1, () => { flat(206, '#cbb49a'); for (let n = 0; n < 3; n++) box(96 - n * 16, 196 + n * 9, 330 + n * 32, 12, ['#efe2cc', '#e0d0b4', '#cdbb9c'][n], 1);
        box(330, 158, 44, 38, '#8c3f3a', 2); box(372, 116, 8, 80, '#8c3f3a', 2); person('governor', 348, 198, { face: -1, sit: 1, seat: 36, h1: m ? [22, -52] : [38, -66 + w * 2], nod: m ? 0.3 : 0 }); person('roman', 408, 200, { face: -1, h1: [14, -60] }); limb([[394, 206], [394, 74]], '#c9a26a', 3);
        const L = lerp(1, 0.45, p.a); A.risen(230, 198, L, now, 96); const bx = lerp(148, 92, p.a); person('servant', bx, 198, { face: m ? -1 : 1, step: m && p.a < 0.98 ? now * 4 : null, nod: m ? 0 : 0.25, h1: [6, -44], h2: [2, -44] }); limb([[bx + 1, 154], [bx + 9, 155]], '#e0cfa4', 3);
        flat(224, '#a88f7a'); if (m) { D.mob(-420, 760, 300, now * 2, { rows: 2, face: (x) => (x < 120 ? 1 : -1), up: 0.45, seed: 12, step: 30 }); } else D.mob(-420, 100, 292, now, { rows: 2, face: 1, seed: 12, step: 30 });
      });
      D.veil('rgba(60,30,70,.14)');
    },
    tomb({ now, p }) { D.tomb(cam(p, now), now, p.light); },
    night({ now, p }) { D.fireNight(cam(p, now), now, p.ask); },
    /** 记账的蜡板，笔的平头抹过去 */
    wax({ now, p }) {
      const v = cam(p, now), q = p.wipe, w = Math.sin(now * 1.5); wash(['#7a5444', '#a87a58']); glow(200, 110, 300, 0.4); lens(v, 1, () => { box(-1600, 226, 3600, 900, '#6b4530'); limb([[-1600, 226], [1900, 226]], '#8f6242', 4); poly([[76, 58], [316, 50], [330, 230], [66, 236]], '#7a4e30'); poly([[92, 72], [302, 65], [314, 216], [82, 222]], '#33231f'); for (let r = 0; r < 6; r++) { const y = 92 + r * 21, e = cl(q * 6.4 - r); for (let n = 0; n < 6; n++) { const x = 106 + n * 32; if ((n + 1) / 6 > e) { limb([[x, y - n * 0.6], [x + 10 + RN[r * 6 + n] * 13, y - n * 0.6 + 1]], '#d9b98a', 3); if (RN[r * 9 + n] > 0.6) limb([[x + 6, y - 5], [x + 4, y + 6]], '#d9b98a', 2.4); } } if (e > 0) limb([[102, y], [102 + 196 * e, y - 4 * e]], 'rgba(96,66,54,.75)', 17); }
        const r = Math.min(5, Math.floor(q * 6.4)), e = cl(q * 6.4 - r), x = lerp(104, 300, e), y = 92 + r * 21 - 4 * e + w * 0.6; limb([[430, y + 190], [x + 86, y + 84]], '#8a7a9a', 58); limb([[x + 92, y + 94], [x + 48, y + 42]], '#a26a44', 31); limb([[x + 84, y - 44], [x + 6, y + 2]], '#d9b060', 6); poly([[x - 7, y - 9], [x + 11, y - 6], [x + 9, y + 8], [x - 5, y + 9]], '#f0d08a'); limb([[x + 52, y + 42], [x + 40, y + 6], [x + 30, y - 8]], '#a26a44', 12); limb([[x + 60, y + 36], [x + 58, y + 6], [x + 46, y - 16]], '#b0764f', 12); limb([[x + 38, y + 44], [x + 22, y + 24], [x + 26, y + 0]], '#94603d', 11); });
    },
    /** 雨过了，草绿了 */
    rest({ now, p }) {
      const v = cam(p, now), a = p.a; sky('dawn', v, now, { sun: [300, lerp(150, 86, a), 18], hills: ['#a99ab0', '#8f9a86'], y: 168 }); lens(v, 0.6, () => S.ridge(186, 18, mix('#a08e66', '#86a86a', a), 0.012, 3)); lens(v, 1, () => { flat(204, mix('#b39c70', '#8fb06a', a)); g.beginPath(); g.moveTo(300, 204); g.bezierCurveTo(150, 216, 330, 236, 180, 262); g.lineTo(60, 420); g.lineTo(420, 420); g.bezierCurveTo(260, 260, 420, 226, 318, 204); g.closePath(); g.fillStyle = mix('#a8936c', '#8ccbd8', a); g.fill(); for (let n = 0; n < 7; n++) { const y = 218 + n * 9; limb([[232 - n * 6 + Math.sin(now + n) * 5, y], [262 - n * 6 + Math.sin(now + n) * 5, y]], `rgba(255,255,250,${0.55 * a})`, 1.8); } S.tree(92, 226, 1.25, mix('#8a8460', '#4f9060', a), mix('#77704f', '#3d7850', a)); person('front', 134, 238, { sit: 1, seat: 8, nod: -0.2, h1: [30, -16], breath: Math.sin(now) }); S.sheep(360, 236, 1, now, '#f6efe0', -1, 1); S.sheep(404, 244, 1.1, now + 2, '#f2ead9', -1, 0); for (let n = 0; n < 26; n++) { const x = -300 + n * 40, y = 214 + RN[n] * 40; if (x < 190 || x > 330) for (const u of [-3, 0, 3]) limb([[x + u, y], [x + u * 1.8 + Math.sin(now * 1.6 + n) * 2, y - 9 * a - 2]], '#6f9a55', 1.8); } });
    },
    /** 从柱子中间往上看 */
    above({ now, p }) {
      const v = cam(p, now); wash(['#f6dca0', '#e9b98a', '#c98f8a']); lens(v, 0.3, () => { S.above(200, 220, p.a, now, '255,246,214'); glow(200, 90, 240, 0.6 * p.a, '255,248,220'); for (const [x, y, r] of [[60, 60, 40], [330, 130, 54], [120, 170, 36], [300, 30, 30]]) { oval(x + Math.sin(now * 0.2 + x) * 8, y, r * 1.6, r * 0.22, 'rgba(255,246,226,.55)'); } for (let n = 0; n < 5; n++) { const x = 130 + n * 26 + Math.sin(now * 0.4) * 24, y = 110 + (n % 2) * 14 + n * 4, f = Math.sin(now * 6 + n) * 4; limb([[x - 7, y - f], [x, y], [x + 7, y - f]], '#7a5560', 1.8); } });
      lens(v, 1, () => { for (const f of [-1, 1]) for (const [a, b, o] of [[70, 112, 0], [190, 250, 1], [390, 480, 2]]) { const X = (q, k) => 200 + f * q * k; poly([[X(a, 1.75), 420], [X(b, 1.9), 420], [X(b, 0.86), -60], [X(a, 0.92), -60]], ['#d8b896', '#c9a688', '#b99478'][o]); poly([[X(a, 1.75), 420], [X(lerp(a, b, 0.32), 1.8), 420], [X(lerp(a, b, 0.32), 0.9), -60], [X(a, 0.92), -60]], '#f6e2bc'); for (const u of [0.5, 0.72]) limb([[X(lerp(a, b, u), 1.83), 420], [X(lerp(a, b, u), 0.89), -60]], 'rgba(120,70,60,.25)', 3); poly([[X(a - 16, 0.94), -50], [X(b + 16, 0.9), -50], [X(b + 22, 0.92), -80], [X(a - 22, 0.96), -80]], '#e8b04c'); } });
    },
    /** 很久以前的人：0 摩西；1 一个接一个的先知；2 亚伯拉罕和满天的星 */
    old({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.2);
      if (m === 0) { sky('dusk', v, now, { hills: ['#7a4a68', '#643c58'], y: 196 }); lens(v, 1, () => { S.above(196, 150, 0.8 * p.a, now); poly([[-1500, 280], [-60, 262], [70, 204], [140, 182], [236, 180], [300, 206], [430, 262], [1900, 284], [1900, 900], [-1500, 900]], '#5a3a48'); person('moses', 186, 184, { h1: [26, -88 + w], h2: [-14, -50] }); S.staff(171, 184, 92); A.crowd(-60, 120, 258, 15, now, { k: 0.95, time: 'dusk', face: 1, seed: 3 }); A.crowd(280, 470, 262, 16, now, { k: 0.95, time: 'dusk', face: -1, seed: 40 }); }); }
      if (m === 1) { sky('dawn', v, now, { sun: [330, 140, 18], hills: ['#a07a96', '#86688a'], y: 190 }); lens(v, 1, () => { S.ridge(226, 9, '#6d4a5c', 0.012, 2); const go = now * 3.4; [['isaiah', 330, 0], ['elijah', 258, 1], ['nathan', 186, 2], ['samuel', 114, 3], ['elisha', 42, 4], ['jonah', -34, 5]].forEach(([q, x, n]) => { const X = x + lerp(-46, 0, p.a), y = 222 - Math.sin(X * 0.012 + 2) * 3.6; person(q, X, y, { step: p.a < 0.985 ? go + n : null, h1: [18, -58], k: 0.98 }); S.staff(X + 18, y, 86, n % 2); }); flat(268, '#57394c'); }); }
      if (m === 2) { sky('night', v, now, { hills: ['#232a56', '#1c224a'], y: 206 }); lens(v, 0.2, () => { for (let n = 0; n < 150; n++) { const a = p.a * (0.5 + 0.5 * Math.sin(now * 1.6 + n * 1.7)); oval(-200 + RN[n + 100] * 800, -90 + RN[n + 260] * 280, 0.9 + RN[n] * 1.3, 0.9 + RN[n] * 1.3, `rgba(255,244,212,${a})`); } }); lens(v, 1, () => { S.above(168, 180, 0.4 * p.a, now); flat(222, '#2b2848'); S.tent(318, 232, 1.05, 0.9); person('abraham', 156, 238, { nod: -0.4, lean: -0.05, h1: [22, -76 + w] }); S.staff(140, 238, 88, 1); S.bush(40, 238, 1, '#2a3a4a'); S.sheep(66, 248, 0.9, now, '#8f93b4', 1, 1); }); }
    },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
