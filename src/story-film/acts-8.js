// 《使徒行传》第 8 章，「讲成故事」的写法：扫罗一扇门一扇门地敲，信的人往外逃；逃出来的腓利到了撒玛利亚，西门想用钱买；然后腓利被叫到一条荒野的路上，跟着一辆车跑。
// 耶稣只有光，没有人形。布景在 acts-stage.js；车、水、剪羊毛这些写在本章。p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, STREET, actsStage } from './acts-stage.js';
import { RN, chain } from './people.js';

// ── 这几章共用的小零件（人群里轻一点的大人、饼和篮子、特写的手、长凳上的长老）──
const TONES = { day: null, dawn: [0.98, 0.84, 0.82], dusk: [0.93, 0.72, 0.66], night: [0.34, 0.37, 0.62] };
const ROBES = ['#c9b48a', '#8a9a8f', '#a86a7a', '#5a8a94', '#d8b060', '#9a8f7a', '#7f9fb8', '#c98a4a', '#7a8f5a', '#d8c9a8'], WRAPS = ['#e6dcc4', '#b4c8d0', '#d8c0a8', '#c8d0b4', '#dcb8b4', '#efe6d2'], SKINS = ['#a26a44', '#94603d', '#b07850'];
const wrapN = (n, m) => ((n % m) + m) % m;
const extras = (S, K) => {
  const { poly, limb, box, oval, glow, put, lens, person } = S;
  const tone = (time) => { const m = TONES[time]; return (hex) => (m ? `rgb(${m.map((k, i) => Math.round(parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) * k)).join(',')})` : hex); };
  /** 人群里的一个人（比 person 轻）：脚底 (x, y)，站着约 104k 高。sit 只露上身；arm 举手 0–1；point 往前指 0–1；nod 低头 */
  const folk = (x, y, k, i, { face = 1, arm = 0, point = 0, nod = 0, t = (c) => c, white = 0, sway = 0, load = 0 } = {}) => put(x, y, k, () => {
    const c = t(white ? '#f4eee0' : ROBES[wrapN(i, 10)]), d = t(white ? '#cfc8b4' : '#6a5444'), s = t(SKINS[wrapN(i, 3)]), w = t(white ? '#fbf7ec' : WRAPS[wrapN(i * 5 + 2, 6)]), h = t('#2a1c1a'), bare = !white && wrapN(i * 3, 4) === 0;
    if (load) { oval(-15, -66, 13, 17, t('#a8845a')); limb([[-24, -72], [-6, -60]], t('#7a5a3a'), 2); }
    poly([[-12, -2], [-9, -46], [-13, -74], [-7, -80], [7, -80], [13, -74], [9, -46], [13, -2]], c); poly([[-12, -2], [-9, -46], [-12, -72], [-5, -60], [-3, -2]], 'rgba(40,24,40,.16)'); limb([[-9, -46], [9, -46]], d, 4); limb([[-5, -1], [-1, -1]], s, 4); limb([[5, -1], [10, -1]], s, 4);
    limb([[0, -80], [nod * 6, -88]], s, 7);
    put(nod * 9, -94 + nod * 3, 1, () => { oval(-1.6, -1, 10.4, 11.2, bare ? h : w); if (!bare) poly([[-12, -2], [-4, 2], [-5, 20], [-14, 17]], w); oval(2.2, 1, 8.4, 9.6, s); poly([[-8, -4], [-4, -11], [5, -11.6], [10.4, -5], [2, -6]], bare ? h : w); if (wrapN(i, 3)) poly([[-2, 4], [10, 2], [8.6, 12], [4, 19], [0, 11]], t(wrapN(i, 5) === 1 ? '#d9d2c4' : '#3a2a22')); }, nod * 0.5);
    const q = Math.max(arm, point), hx = lerp(8, arm > point ? 14 : 36, q), hy = lerp(-42, arm > point ? -112 - sway * 5 : -78 + sway * 3, q); limb([[8, -73], [lerp(12, 20, q), lerp(-56, arm > point ? -88 : -70, q)], [hx, hy]], c, 7.4); oval(hx, hy, 3.8, 3.8, s);
  }, 0, face);
  /** 饼 */
  const bread = (x, y, k = 1, c = '#d9a45c') => put(x, y, k, () => { oval(0, -3, 9, 4.6, '#a8703c'); oval(0, -4.4, 8.6, 4, c); limb([[-4, -5.4], [3, -6]], '#f0cf90', 1.4); });
  /** 篮子，底在 (x, y)；n 里面几个饼 */
  const basket = (x, y, k = 1, n = 4, rot = 0) => put(x, y, k, () => { for (let i = 0; i < n; i++) bread(-10 + i * 7, -15 - (i % 2) * 3, 0.9); poly([[-19, -15], [19, -15], [14, 1], [-14, 1]], '#a87842'); for (const u of [-10, -5]) limb([[-17 - u * 0.1, u], [17 + u * 0.1, u]], '#7f5629', 1.6); for (let i = -3; i < 4; i++) limb([[i * 5, -14], [i * 4, 0]], '#c69558', 1.6); limb([[-20, -15], [20, -15]], '#d9ab6a', 3.4); }, rot);
  const bowl = (x, y, k = 1, full = 0) => put(x, y, k, () => { if (full > 0.02) { oval(0, -10, 12, 6 * full + 2, '#e6c98c'); bread(-3, -11 - full * 3, 0.8 * full); } poly([[-15, -10], [15, -10], [8, 1], [-8, 1]], '#9a5a3a'); oval(0, -10, 15, 3, full > 0.02 ? '#e6c98c' : '#5d3322'); limb([[-15, -10], [15, -10]], '#c98a5a', 1.8); if (full > 0.02) bread(2, -9 - full * 4, 0.8 * full); });
  /** 特写用的手臂：从 (x0, y0) 伸到手 (x, y)，手心向下 */
  const hand = (x0, y0, x, y, sleeve, skin, k = 1) => { const a = Math.atan2(y - y0, x - x0); limb([[x0, y0], [lerp(x0, x, 0.72), lerp(y0, y, 0.72)]], sleeve, 44 * k); limb([[lerp(x0, x, 0.6), lerp(y0, y, 0.6)], [x, y]], skin, 20 * k); put(x, y, k, () => { oval(4, 0, 17, 12, skin); for (let n = 0; n < 4; n++) limb([[12, -7 + n * 5], [32 - Math.abs(n - 1.4) * 3, -7 + n * 5.6]], skin, 6.4); for (let n = 0; n < 3; n++) limb([[18, -4.4 + n * 5.4], [29, -4.4 + n * 5.6]], 'rgba(70,36,26,.35)', 1); limb([[2, 8], [16, 17]], skin, 7); }, a); };
  /** 公会后面长凳上的长老：up 0 坐着 → 1 站起来；nod 点头；fury 发怒；look 都朝 x 看；from 只画第几个以后 */
  const bench = (v, now, { up = 0, nod = 0, fury = 0, look = 150 } = {}) => lens(v, 0.92, () => { for (let n = 0; n < 8; n++) { const x = -34 + n * 44 + (n % 2) * 4, j = fury * Math.sin(now * 8 + n * 2) * 1.5; person(n % 2 ? 'councillor2' : 'councillor', x + j, 199 + (n % 2) * 4 + up * 8, { k: lerp(0.72, 0.78, up), face: x < look ? 1 : -1, sit: 1 - up, seat: 24, breath: Math.sin(now * 1.2 + n) * 0.6, lean: 0.24 * fury, nod: 0.05 * (n % 3) + nod * 0.4 * Math.max(0, Math.sin(now * 2.4 + n * 1.7)), h1: fury > 0.3 ? [lerp(8, 30 - (n % 2) * 14, fury), lerp(-40, n % 2 ? -104 + Math.sin(now * 7 + n) * 5 : -70, fury)] : undefined }); } });
  return { tone, folk, bread, basket, bowl, hand, bench };
};
const LANE = { cx: 200, cy: 150, z: 1, lit: 1, open: 0, sx: 40, dr: 0 };
const CITY = { cx: 200, cy: 150, z: 1, more: 0, joy: 0, walk: 0 };
const LAY = { cx: 200, cy: 150, z: 1, px: 0, bag: 0, turn: 0, low: 0, spill: 0 };
const CART = { cx: 200, cy: 150, z: 1, run: 0, up: 0, ask: 0, sun: 0, light: 0, pt: 0 };
const POOL = { cx: 200, cy: 150, z: 1, wade: 0, dip: 0, gone: 0, point: 0, look: 0 };
const START = {
  outside: { cx: 260, cy: 160, z: 1.4, take: 0, near: 0 }, grave: { cx: 200, cy: 150, z: 1.2 },
  lane: LANE, lane2: { ...LANE, sx: 318, open: 1, lit: 0.6, dr: 1 }, laneEnd: { ...LANE, lit: 0, sx: 200, cx: 160, cy: 150, z: 1.2 },
  flee: { cx: 200, cy: 150, z: 0.9 },
  city: CITY, city2: { ...CITY, more: 1, cx: 200, cy: 150, z: 1.1 }, crutch: { z: 1 },
  past: { cx: 200, cy: 150, z: 1, back: 0, show: 0 }, river: { cx: 200, cy: 150, z: 1, x: 0 }, river2: { cx: 200, cy: 156, z: 1.3, x: 1 }, follow: { cx: 200, cy: 150, z: 1.1, hand: 0 },
  arrive: { x: 0 }, lay: LAY, lay2: { ...LAY, px: 1, cx: 250, cy: 160, z: 1.4 }, palm: { on: 0, z: 1 }, bagSet: { give: 0, fall: 0, z: 1 }, bag2: { give: 1, fall: 0, z: 1.1 }, gall: { cx: 200, cy: 150, z: 1 }, villages: { x: 0 },
  angel: { cx: 200, cy: 150, z: 1, a: 0, up: 0 }, road: { x: 0, z: 1.2 }, far: { x: 0 },
  cart: CART, cart2: { ...CART, run: 1, cx: 170, cy: 150, z: 1.2 }, cart3: { ...CART, up: 1, run: 1, cx: 180, cy: 140, z: 1.7 }, scroll: { z: 1, move: 0 }, scroll2: { z: 1.3, move: 1 },
  shear: { cx: 200, cy: 160, z: 1.2 }, good: { cx: 200, cy: 150, z: 1, light: 0 },
  pool: { ...POOL, cx: 60, z: 1 }, pool2: { ...POOL, wade: 1, cx: 210, cy: 170, z: 1.5 }, pool3: { ...POOL, wade: 1, gone: 1, cx: 200, cy: 160, z: 1.3 }, home: { x: 0 }, coast: { x: 0 },
};
export const BEATS = chain(START, [
  ['作证的人把外衣一件一件拿回去', 'outside', 7, { take: 1, cx: 250, cy: 156, z: 1.25 }],
  ['扫罗也赞成杀他', 'outside', 6, { cx: 314, cy: 146, z: 2.4 }],
  ['几个虔诚的人把司提反埋葬了', 'grave', 7, { cx: 190, cy: 156, z: 1.5 }],
  ['就在那一天，扫罗开始敲门', 'lane', 7, { sx: 314, cx: 270, cy: 148, z: 1.5 }],
  ['巷子里灭了一盏灯', 'lane2', 8, { lit: 0, dr: 0, cx: 170, cy: 146, z: 0.95 }],
  ['都往城外逃', 'flee', 8, { cx: 180, cy: 156, z: 1.1 }],
  ['里面有一个人，前些日子', 'flee', 7, { cx: 208, cy: 162, z: 2.1 }],
  ['腓利往北走，进了撒玛利亚', 'city', 7, { walk: 1, cx: 200, cy: 140, z: 0.95 }],
  ['他站在街口，讲耶稣', 'city', 7, { more: 1, cx: 210, cy: 156, z: 1.35 }],
  ['他们不光听见，也看见了', 'follow', 7, { hand: 1, cx: 190, cy: 176, z: 1.7 }],
  ['拐杖靠在墙边', 'crutch', 6, { z: 1.2 }],
  ['那座城里就有了极大的喜乐', 'city2', 7, { joy: 1, cx: 200, cy: 146, z: 0.95 }],
  ['从前，这条街上的人围着看的', 'past', 6, { show: 1, cx: 200, cy: 160, z: 1.7 }],
  ['他叫西门，会行巫术', 'past', 7, { back: 1, cx: 200, cy: 150, z: 1 }],
  ['现在，他们都去了腓利那边', 'river', 8, { x: 1, cx: 210, cy: 154, z: 1.15 }],
  ['连西门自己也信了', 'river2', 6, { cx: 250, cy: 156, z: 1.7 }],
  ['从那天起，腓利走到哪里', 'follow', 8, { cx: 260, cy: 154, z: 1.7 }],
  ['使徒派了两个人下来', 'arrive', 7, { x: 1 }],
  ['两个人祷告，把手按在', 'lay', 7, { px: 1, cx: 170, cy: 156, z: 1.35 }],
  ['西门站在旁边看', 'palm', 6, { on: 1, z: 1.15 }],
  ['他走开了一会儿', 'lay2', 7, { bag: 1, cx: 280, cy: 156, z: 1.6 }],
  ['他想要的是，', 'bagSet', 6, { give: 1, z: 1.2 }],
  ['彼得没有碰那个袋子', 'lay2', 7, { turn: 1, bag: 1, cx: 262, cy: 144, z: 2 }],
  ['银子撒了几块', 'bag2', 6, { fall: 1, z: 1 }],
  ['你正泡在苦胆汁里', 'gall', 7, { cx: 200, cy: 184, z: 1.7 }],
  ['西门的手垂了下去', 'lay2', 7, { turn: 1, bag: 0, low: 1, cx: 290, cy: 172, z: 1.6 }],
  ['彼得和约翰回耶路撒冷去', 'villages', 8, { x: 1 }],
  ['城里正热闹，主的一位天使', 'angel', 7, { a: 1, cx: 190, cy: 146, z: 1.2 }],
  ['往南，是从耶路撒冷下到迦萨', 'road', 7, { x: 0.3, z: 0.8 }],
  ['腓利起身就去了', 'road', 6, { x: 1, z: 1.35 }],
  ['前面扬起一道尘土', 'far', 7, { x: 1 }],
  ['车上坐着一个埃提阿伯人', 'cart', 8, { cx: 176, cy: 140, z: 1.25 }],
  ['他膝上摊着一卷书', 'cart', 6, { cx: 142, cy: 140, z: 2.4 }],
  ['腓利跑了起来', 'cart', 7, { run: 1, cx: 140, cy: 156, z: 1.15 }],
  ['他跟着车轮跑', 'cart2', 7, { cx: 96, cy: 166, z: 1.8 }],
  ['你念的，你明白吗', 'cart2', 6, { ask: 1, cx: 116, cy: 146, z: 2 }],
  ['那个人往旁边挪了挪', 'cart2', 7, { up: 1, ask: 0, cx: 150, cy: 146, z: 1.5 }],
  ['两个人并排坐着', 'cart3', 6, { cx: 142, cy: 134, z: 2.6 }],
  ['他像一只羊被牵去宰杀', 'shear', 9, { cx: 190, cy: 170, z: 1.7 }],
  ['太监的手指停在那一行上', 'scroll', 7, { move: 1, z: 1.25 }],
  ['先知这话是说谁', 'cart3', 6, { pt: 1, cx: 142, cy: 132, z: 2.3 }],
  ['腓利就从这一行讲起', 'good', 8, { light: 1, cx: 172, cy: 146, z: 0.96 }],
  ['车子往前走，太阳往西走', 'cart3', 8, { sun: 1, cx: 190, cy: 140, z: 0.9 }],
  ['路转了一个弯', 'pool', 7, { cx: 130, cy: 146, z: 0.78 }],
  ['太监先看见了', 'pool', 6, { point: 1, cx: 0, cy: 146, z: 1.5 }],
  ['两个人「一同下到水里」', 'pool2', 8, { dip: 1, cx: 262, cy: 208, z: 1.5 }],
  ['主的灵把腓利提走了', 'pool3', 7, { cx: 250, cy: 150, z: 1.25 }],
  ['太监站在岸上，左右看了看', 'pool3', 7, { look: 1, cx: 214, cy: 178, z: 1.9 }],
  ['他回到车上', 'home', 9, { x: 1 }],
  ['有人在海边的亚锁都看见了腓利', 'coast', 8, { x: 1 }],
  ['扫罗那边，还在一扇门一扇门地敲', 'laneEnd', 8, { sx: 312, cx: 262, cy: 150, z: 1.5 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...ACTS_FOLK, simon: { ...ACTS_FOLK.philosopher, skin: '#a26a44', hair: '#1d1518', beard: '#1d1518', top: '#5a3a7a', cloth: '#5a3a7a', shade: '#43285e', sash: '#e0b04c', edge: '#f4cf7d', turban: '#8f5fae' }, ethbare: { ...FOLK.ethiopian, turban: undefined } });
  const A = actsStage(S, K), X = extras(S, K), { poly, limb, box, oval, glow, put, wash, lens, person, cam, sky, flat, sheep, palm, rock, blaze, above, staff, steed } = S, { folk, hand } = X;
  const br = (now, n, k = 0.6) => Math.sin(now * 1.3 + n * 1.7) * k;
  const grit = (y, c = 'rgba(110,70,40,.2)', o = 0) => { for (let n = 0; n < 40; n++) oval(-700 + RN[n + o] * 1800, y + RN[n + 60 + o] * 70, 12 + RN[n + 90] * 16, 2, c); };
  const roll = (x, step, o, n) => wrapN(x + n * step - o, step * 12) - step * 5;

  /** 女王的车：四个轮子，上面有篷。(x, y) 是轮子着地的中点，头朝右；riders 坐在车板上（原点是座位）；go 在走 */
  const wagon = (x, y, k, now, { go = 1, riders, driver = 1 } = {}) => put(x, y, k, () => {
    const b = go ? Math.sin(now * 9) * 0.8 : 0; limb([[60, -30], [104, -40], [176, -42]], '#7a4a2c', 4); steed(134, -3 - Math.abs(Math.sin(now * 6)) * 3 * go, 1, now * (go ? 5 : 1), '#8a5a3c', '#6d452d'); steed(150, 2 - Math.abs(Math.sin(now * 6 + 1)) * 3 * go, 1, now * (go ? 5 : 1) + 1, '#a8704a', '#84553a');
    for (const u of [-84, 30]) limb([[u, -36 + b], [u, -156 + b]], '#e0b04c', 3.4); if (driver) put(60, -38 + b, 0.86, () => { person('africanj', 0, 0, { sit: 1, seat: 12, h1: [30, -36], h2: [28, -32], breath: br(now, 3) }); }); limb([[86, -70 + b], [128, -56], [166, -58]], '#5d3a28', 1.6);
    if (riders) put(0, -40 + b, 1, riders);
    poly([[-96, -56 + b], [44, -56 + b], [40, -26 + b], [-90, -26 + b]], '#8c2f4a'); limb([[-97, -56 + b], [46, -56 + b]], '#e8b84a', 4.4); limb([[-90, -27 + b], [80, -27 + b]], '#7a4a2c', 5); for (let n = 0; n < 6; n++) poly([[-84 + n * 21, -41 + b], [-75 + n * 21, -49 + b], [-66 + n * 21, -41 + b], [-75 + n * 21, -33 + b]], n % 2 ? '#e8b84a' : '#2f8a8a'); box(46, -40 + b, 36, 13, '#7a4a2c', 2);
    poly([[-98, -152 + b], [-74, -174 + b], [22, -174 + b], [46, -152 + b]], '#2f7f8a'); poly([[-50, -152 + b], [-40, -174 + b], [-14, -174 + b], [-6, -152 + b]], '#e8b84a'); limb([[-100, -152 + b], [48, -152 + b]], '#f4cf7d', 4); for (let n = 0; n < 15; n++) limb([[-94 + n * 9.6, -150 + b], [-94 + n * 9.6 + Math.sin(now * 3 + n) * (go ? 1.4 : 0.4), -142 + b]], '#8c2f4a', 2);
    for (const u of [-62, 26]) put(u, -19, 1, () => { g.beginPath(); g.arc(0, 0, 18, 0, TAU); g.strokeStyle = '#6b4028'; g.lineWidth = 4.6; g.stroke(); for (let n = 0; n < 3; n++) { const t = (n * Math.PI) / 3; limb([[Math.cos(t) * 16, Math.sin(t) * 16], [-Math.cos(t) * 16, -Math.sin(t) * 16]], '#a8703c', 2.8); } oval(0, 0, 4, 4, '#e8b84a'); }, go ? now * 5 : 0.3);
  });
  /** 荒野的路，地会往后退；o 退了多少 */
  const wild = (v, now, o, { time = 'day', sun = [90, 26, 16] } = {}) => { const dusk = time === 'dusk'; sky(time, v, now, { sun, hills: null }); lens(v, 1, () => { S.ridge(198, 34, dusk ? '#8a5068' : '#c4a690', 0.012, 1 + o * 0.0012); S.ridge(214, 20, dusk ? '#74435a' : '#b0907a', 0.017, 3 + o * 0.004); flat(224, dusk ? '#a8705a' : '#d6b07c'); poly([[-1600, 238], [2000, 238], [2000, 266], [-1600, 266]], dusk ? '#c08a68' : '#e6c999'); limb([[-1600, 238], [2000, 238]], 'rgba(120,80,50,.25)', 2); for (let n = 0; n < 12; n++) { const x = roll(0, 170, o, n), q = n % 4; if (q === 1) rock(x, 236, 0.8, dusk ? '#8c5a52' : '#a8886a', dusk ? '#6d4244' : '#8a6d54'); else if (q === 3) S.bush(x, 236, 0.6, '#8f8e5a'); } for (let n = 0; n < 12; n++) oval(roll(40, 120, o * 1.2, n), 256 + (n % 3) * 9, 16, 2, 'rgba(110,70,40,.2)'); }); };

  /** 城外：扫罗站着，衣服被一件一件拿走 */
  const COL = ['#c9b48a', '#8a9a8f', '#7a5a6a', '#b98a4a'];
  const lane = ({ now, p }) => {
    const v = cam(p, now); A.street(v, now, { time: 'night', lit: p.lit, open: p.open });
    lens(v, 1, () => {
      const X0 = STREET.door, on = ramp(p.sx, 240, 300), y = lerp(243, STREET.step, on), k = p.sx > 306 && p.open < 0.1 ? Math.max(0, Math.sin(now * 7)) * (Math.sin(now * 1.1) > -0.2 ? 1 : 0) : 0;
      if (p.lit > 0.03) glow(X0, 170, 90, 0.4 * p.lit, '255,196,110');
      person('saulp', p.sx, y, { face: 1, step: p.sx < 306 ? now * 5 : null, h1: p.open < 0.1 && p.sx > 300 ? [lerp(16, 25, k), -76] : [12, -50], breath: br(now, 1) });
      for (const [x, d] of [[p.sx - 74, 0], [p.sx - 104, 1]]) { person('tguard', x, 246 + d * 4, { face: 1, step: p.sx < 306 ? now * 5 + d : null, h1: [18, -66] }); if (!d) { A.torch(x + 18, 184, 0.9, now, 1); glow(x + 18, 160, 120, 0.4, '255,170,90'); } }
      if (p.dr > 0.02 || p.open > 0.5) { const q = 1 - p.dr, x = lerp(300, -40, q); person('tguard', x - 46, 248, { face: -1, step: now * 5, h1: [12, -60], h2: [-24, -52] }); person('man2', x, 246, { face: -1, step: now * 5 + 1, nod: 0.3, h1: [20, -42], h2: [18, -40] }); limb([[x - 22, 196], [x - 16, 204]], '#8a6a44', 4); person('woman', x + 40, 248, { face: -1, step: now * 5 + 2, nod: 0.3, h1: [20, -42], h2: [18, -40] }); person('tguard', x + 84, 250, { face: -1, step: now * 5 + 3, h1: [34, -58] }); }
    });
  };
  /** 撒玛利亚的城：腓利站在街口讲 */
  const city = ({ now, p }) => {
    const v = cam(p, now), full = p.joy; A.city(v, now, { time: 'day', temple: 1, stalls: 0 });
    lens(v, 0.92, () => A.crowd(-220, 620, 230, Math.round(6 + 30 * p.more), now, { k: 1.9, spread: 5, seed: 33, arms: full }));
    lens(v, 1, () => {
      box(172, 232, 76, 14, '#d8c8a8', 2); box(180, 222, 60, 12, '#e9dcc0', 2); const x = lerp(-60, 210, p.walk || p.more), y = lerp(248, 222, ramp(x, 160, 200)); person('philip', x, y, { face: 1, step: x < 206 ? now * 6 : null, breath: br(now, 1), h1: p.more > 0.3 ? [30, -64 + Math.sin(now * 1.7) * 4] : undefined, h2: p.more > 0.3 ? [-20, -56] : undefined }); if (p.walk > 0 && x < 170) oval(x - 14, y - 66, 10, 13, '#8a6a44');
      const m = p.more; for (let n = 0; n < 9; n++) { const l = n % 2, i = Math.floor(n / 2), x1 = l ? 140 - i * 44 : 284 + i * 42, u = full * Math.abs(Math.sin(now * 3.4 + n)); folk(lerp(x1 + (l ? -260 : 260), x1, cl(m * 1.4 - i * 0.1)), 252 + (n % 3) * 4 - u * 6, 1, n * 3 + 1, { face: l ? 1 : -1, arm: full * (n % 3 === 0 ? 0.3 : 1), sway: Math.sin(now * 4 + n) }); }
    });
  };
  /** 腓利的手放到病人身上；西门跟在旁边看 */
  const riverSet = ({ now, p }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [70, 26, 16], hills: ['#a8b08a', '#8c9870'], y: 200 }); lens(v, 0.7, () => { box(-1500, 208, 3400, 900, '#9aa468'); for (let n = -8; n < 14; n++) n % 3 ? palm(n * 92, 214, 0.7, now) : A.block(n * 92, 214, 60, 46, { seed: n + 20, door: 1 }); });
    lens(v, 1, () => {
      flat(222, '#b8a86c'); poly([[96, 232], [330, 232], [430, 262], [520, 420], [-120, 420], [20, 262]], '#5a9fb4'); poly([[110, 236], [318, 236], [400, 262], [40, 262]], '#6fb2c4'); for (let n = 0; n < 9; n++) { const f = n < 5; folk(f ? -10 - n * 38 : 376 + (n - 5) * 40, 246 + (n % 2) * 6, 1, n * 3 + 2, { face: f ? 1 : -1, nod: 0.1 }); }
      person('philip', 176, 268, { face: 1, breath: br(now, 1), h1: [32, -62], h2: [28, -54] }); const S2 = p.x > 0.98 && v.cx > 215 && p.z > 1.25, d = 0.5 + 0.5 * Math.sin(now * 0.9); person(S2 ? 'simon' : 'woman2', 232, 268 + d * 16, { face: -1, nod: 0.3, h1: [14, -58], h2: [12, -56] }); if (!S2) { person('man', 290, 262, { face: -1, breath: br(now, 5) }); person('rhoda', 62, 258, { face: 1, breath: br(now, 6) }); }
      box(-1600, 256, 3600, 900, 'rgba(90,160,182,.0)'); poly([[30, 252], [420, 252], [520, 430], [-120, 430]], 'rgba(78,150,176,.93)'); for (let n = 0; n < 14; n++) { const x = 60 + RN[n] * 300, y = 258 + RN[n + 20] * 34; limb([[x + Math.sin(now + n) * 5, y], [x + 26 + Math.sin(now + n) * 5, y]], 'rgba(232,246,248,.6)', 1.8); } for (const u of [0, 1]) { const r = wrapN(now * 0.35 + u * 0.5, 1); g.beginPath(); g.ellipse(232, 256, 18 + r * 50, 4 + r * 9, 0, 0, TAU); g.strokeStyle = `rgba(236,248,250,${0.6 * (1 - r)})`; g.lineWidth = 2; g.stroke(); }
    });
  };
  /** 彼得、约翰按手；西门在右边看，后来提着银子来 */
  const lay = ({ now, p }) => {
    const v = cam(p, now); A.city(v, now, { time: 'dusk', temple: 1, lit: 0.6, folk: 0 });
    lens(v, 1, () => {
      const x = lerp(70, 176, p.px), t = p.turn, K2 = [['woman2', 104], ['man', 142], ['rhoda', 180], ['man2', 218]]; glow(x + 34, 170, 70, 0.6 * (1 - t), '255,240,200');
      person('philip', -26, 244, { face: 1, breath: br(now, 8) }); person('john', 26, 243, { face: 1, nod: 0.2, h1: [16, -56], h2: [14, -55], breath: br(now, 2) });
      const lx = 352 + (p.bag || p.turn ? -34 : 0); if (t < 0.02) person('peter', x, 242, { face: 1, step: p.px > 0.02 && p.px < 0.98 ? now * 4 : null, nod: 0.24, h1: [33, -66], h2: [28, -66] });
      K2.forEach(([w, x1], n) => person(w, x1, 250, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.4, breath: br(now, n, 0.4), h1: [14, -26], h2: [11, -25] }));
      if (t > 0.02) person('peter', 236, 246, { face: 1, lean: 0.06, h1: [lerp(10, 31, 1 - 0.3 * p.low), lerp(-46, -88 + Math.sin(now * 3) * 2, 1 - 0.45 * p.low)], h2: [-14, -50], breath: br(now, 1) });
      const b = p.bag; person('simon', lx, 247, { face: -1, lean: 0.12 * b, nod: lerp(0.05, 0.42, p.low), h1: b > 0.03 ? [lerp(10, 34, b), lerp(-44, -60, b)] : p.low > 0.1 ? undefined : [14, -58], h2: b > 0.03 ? [lerp(6, 26, b), lerp(-42, -54, b)] : undefined, breath: br(now, 4) }); if (b > 0.03) purse(lx - lerp(10, 37, b), 247 - lerp(38, 48, b), 0.95); if (p.low > 0.1) { purse(lx - 62, 254, 0.9, 1); }
    });
  };
  /** 一袋银子；open 1 倒着、口开了 */
  const purse = (x, y, k = 1, open = 0) => { glow(x, y - 6 * k, 26 * k, 0.3, '230,236,250'); put(x, y, k, () => { poly([[-6, -14], [6, -14], [14, 2], [10, 14], [-10, 14], [-14, 2]], '#8a5a3a'); poly([[2, -14], [6, -14], [14, 2], [10, 14], [3, 14]], '#6d4530'); limb([[-7, -13], [7, -13]], '#e0b04c', 3); poly([[-6, -14], [-10, -22], [0, -18], [10, -22], [6, -14]], '#a87048'); }, open * 1.5); if (open) for (const [u, w] of [[26, 8], [36, 13], [22, 15], [46, 9]]) { oval(x + u * k, y + w * k, 5 * k, 3 * k, '#aebccd'); oval(x + (u - 0.5) * k, y + (w - 1) * k, 4.2 * k, 2 * k, '#eef4fa'); } };
  /** 特写：伸过来的手和银子 */
  const bagSet = (two) => ({ now, p, s }) => {
    const v = { cx: 200, cy: 150, z: p.z }; wash(['#4a2c50', '#a85a58', '#e8a068']); lens(v, 0.5, () => { for (const [x, y, r] of [[40, 50, 60], [340, 70, 80], [180, 20, 50], [-160, 80, 80], [560, 60, 80]]) glow(x, y, r * 1.6, 0.35, '255,214,140'); });
    lens(v, 1, () => { flat(238, '#8a5a50'); limb([[-1600, 238], [1900, 238]], 'rgba(60,30,40,.4)', 2);
      const w = br(now, 1, 2), x = 206, y = 172 + w, coin = (a, b, r = 0) => put(a, b, 1.5, () => { oval(0, 1.4, 8, 4.6, '#8f9db0'); oval(0, 0, 8, 4.6, '#dfe8f0'); oval(-1.6, -1, 4, 1.8, '#ffffff'); }, r);
      limb([[470, 260], [340, 208 + w]], '#5a3a7a', 62); limb([[360, 214 + w], [262, 184 + w]], '#a26a44', 27); limb([[338, 210 + w], [350, 214 + w]], '#e0b04c', 34);
      put(x, y - 46, 2.6, () => { glow(0, 0, 40, 0.4, '230,236,250'); poly([[-7, -15], [7, -15], [17, 2], [13, 16], [-13, 16], [-17, 2]], '#8a5a3a'); poly([[2, -15], [7, -15], [17, 2], [13, 16], [4, 16]], '#6d4530'); for (const [u, h] of [[-5, -16], [2, -18], [7, -15.6], [-1, -14.6]]) { oval(u, h, 4, 2.4, '#aebccd'); oval(u, h - 0.7, 3.6, 1.6, '#eef4fa'); } limb([[-8, -13.4], [8, -13.4]], '#e0b04c', 2.6); });
      oval(222, y + 3, 44, 13, '#a26a44'); for (let n = 0; n < 4; n++) limb([[200 - n * 1, y + 2 + n * 3], [160 + n * 7, y - 8 + n * 5]], '#a26a44', 10); 
      if (two) for (let n = 0; n < 5; n++) { const q = ramp(s, 0.6 + n * 0.5, 1.4 + n * 0.5), a = 176 - n * 26 + (n % 2) * 40; if (q > 0.01) coin(lerp(184, a, q), lerp(120, 252 + (n % 3) * 9, q * q), (1 - q) * 5); } else { limb([[-120, 214], [-20, 196]], '#4f7fa0', 50); limb([[-30, 197], [34, 186]], '#a56b45', 24); oval(48, 183, 18, 13, '#a56b45'); for (let n = 0; n < 4; n++) limb([[54, 176 + n * 5], [70, 168 + n * 6]], '#a56b45', 7); }
    });
  };
  const cart = (end) => ({ now, p, s }) => {
    const v = cam(p, now), u = p.sun; wild(v, now, now * 70, { time: u > 0.5 ? 'dusk' : 'day', sun: u > 0.5 ? [320, 150, 20] : [90, 26, 16] }); if (u > 0.02 && u < 0.98) { g.fillStyle = `rgba(214,110,60,${0.85 * Math.sin(Math.PI * u) ** 3})`; g.fillRect(-1600, -900, 3800, 2400); }
    lens(v, 1, () => {
      const up = p.up, L2 = end || up > 0.72, aside = 24 * cl(up * 2);
      wagon(170, 256, 1, now, { go: 1, riders: () => { const rd = up > 0.6 || end; person('ethiopian', -14 + aside * 0.4 - (end ? 0 : 0), 0, { k: 0.95, face: end || up > 0.1 ? -1 : 1, sit: 1, seat: 15, nod: p.ask || p.pt ? 0 : 0.34, breath: br(now, 1), h1: p.pt ? [24, -56 + Math.sin(now * 2) * 3] : [24, -32], h2: [20, -30] }); if (L2) person('philip', -64, 0, { k: 0.95, face: 1, sit: 1, seat: 15, nod: p.pt ? 0.05 : 0.32, breath: br(now, 2), h1: [24, -32], h2: [20, -30] }); if (L2) put(-39, -34, 1, () => A.scroll(0, 0, 0.92, 1)); else put(8, -33, 1, () => A.scroll(0, 0, 0.9, 1, -0.1)); if (rd) return; } });
      if (!L2) { const x = lerp(-160, 62, p.run), j = ramp(up, 0.2, 0.72), t = now * 9.4; person('philip', lerp(x, 96, j), lerp(262, 226, j), { face: 1, step: j > 0.05 ? now * 6 : t, lean: lerp(0.26, 0.1, j), h1: p.ask > 0.3 ? [28, -84] : j > 0.1 ? [26, -80] : [22 + Math.sin(t) * 10, -56], h2: j > 0.1 ? [18, -70] : [-4 - Math.sin(t) * 12, -54], nod: p.ask ? -0.25 : 0 }); if (j < 0.05) for (let n = 0; n < 3; n++) oval(x - 24 - n * 15, 262 - n * 2, 8 + n * 3, 3 + n, `rgba(240,216,176,${0.5 - n * 0.12})`); }
      for (let n = 0; n < 6; n++) oval(70 - n * 30 - (now * 20) % 30, 262 - n * 3, 16 + n * 5, 5 + n * 2, `rgba(240,216,176,${0.34 - n * 0.05})`);
    });
  };
  const pool = (st) => ({ now, p }) => {
    const v = cam(p, now); wild(v, now, 40, { time: 'dusk', sun: [330, 150, 20] });
    lens(v, 1, () => {
      for (const [x, k] of [[380, 1.1], [430, 0.9], [342, 0.8], [-40, 0.8]]) palm(x, 236, k, now); wagon(-30, 246, 0.94, now, { go: 0, riders: st > 0 ? () => put(-28, -30, 1, () => { A.scroll(0, 0, 1, 1); }) : st === 0 ? () => { person('ethiopian', -14, 0, { k: 0.95, sit: 1, seat: 15, h1: p.point > 0.02 ? [lerp(24, 38, p.point), lerp(-32, -74, p.point)] : [24, -32], h2: [20, -30], breath: br(now, 1) }); person('philip', -64, 0, { k: 0.95, face: 1, sit: 1, seat: 15, h1: [22, -32], breath: br(now, 2) }); } : undefined });
      poly([[196, 240], [360, 240], [450, 262], [480, 420], [90, 420], [120, 262]], '#7f86a8'); poly([[206, 243], [352, 243], [426, 262], [142, 262]], '#e8a078'); for (let n = 0; n < 8; n++) limb([[356 + n * 9, 250 + n * 3], [360 + n * 9 + Math.sin(now + n) * 2, 226 + n * 3]], '#5f7a4a', 2.6);
      if (st === 1) { const d = p.dip, dn = Math.sin(Math.PI * cl(d * 1.02)) * 40; person('philip', 236, 300, { face: 1, h1: [32, -58 + dn * 0.4], h2: [28, -50], nod: 0.16, breath: br(now, 1) }); person('ethbare', 296, 303 + dn, { face: -1, nod: 0.3, h1: [14, -58], h2: [12, -56] }); }
      if (st === 2) glow(236, 190, 130, 0.75 * (1 - p.look), '255,244,206');
      poly([[132, 264], [434, 264], [480, 420], [90, 420]], 'rgba(120,128,168,.94)'); for (let n = 0; n < 12; n++) { const x = 160 + RN[n] * 240, y = 266 + RN[n + 20] * 26; limb([[x + Math.sin(now + n) * 5, y], [x + 24 + Math.sin(now + n) * 5, y]], 'rgba(255,214,170,.7)', 1.8); }
      if (st > 0) for (let u = 0; u < 3; u++) { const r = wrapN(now * 0.3 + u / 3, 1), x = st === 1 ? 296 : 236; g.beginPath(); g.ellipse(x, 266, 16 + r * 60, 4 + r * 10, 0, 0, TAU); g.strokeStyle = `rgba(255,232,206,${0.7 * (1 - r)})`; g.lineWidth = 2; g.stroke(); }
      if (st === 2) { for (let n = 0; n < 5; n++) { oval(176 - n * 15, 258 + (n % 2) * 6, 5, 2.3, 'rgba(90,50,50,.55)', 0.1); } if (p.look < 0.98) for (let n = 0; n < 20; n++) { const u = wrapN(RN[n] + now * 0.16, 1); oval(236 + (RN[n + 30] - 0.5) * 70, 256 - u * 190, 1.8, 1.8, `rgba(255,246,214,${0.9 * Math.sin(Math.PI * u) * (1 - p.look)})`); } person('ethbare', 196, 254, { face: p.look > 0.1 ? (Math.sin(now * 1.1) > 0 ? 1 : -1) : 1, nod: -0.16 * (1 - p.look), breath: br(now, 1), h1: p.look < 0.3 ? [24, -72] : undefined }); }
    });
  };
  return {
    lane, lane2: lane, laneEnd: lane, city, city2: city, river: riverSet, river2: riverSet, lay, lay2: lay, bagSet: bagSet(0), bag2: bagSet(1), cart: cart(0), cart2: cart(0), cart3: cart(1), pool: pool(0), pool2: pool(1), pool3: pool(2),
    outside({ now, p, s }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#8a5a72', '#74465e'], y: 176 });
      lens(v, 0.4, () => { box(-1500, 120, 3400, 90, '#a8786c'); for (let n = -70; n < 90; n++) box(n * 20, 111, 12, 10, '#a8786c'); for (let r = 0; r < 4; r++) limb([[-1500, 138 + r * 17], [1900, 138 + r * 17]], 'rgba(80,40,50,.2)', 1.3); for (const x of [-260, 60, 380, 700]) { box(x, 94, 50, 118, '#b58476'); box(x + 34, 94, 16, 118, '#8f6260'); } box(214, 150, 32, 60, '#4a3038', 2); box(-1500, 206, 3400, 300, '#8f6458'); });
      lens(v, 1, () => { flat(228, '#966a58'); grit(236, 'rgba(60,30,40,.2)'); A.pebbles(110, 250, 190, 22, '#8a7470'); rock(410, 246, 1.2, '#8c6a62', '#6d4f4e'); const t = p.take, n = Math.max(0, 4 - Math.floor(t * 4.6)); person('saulp', 330, 246, { face: -1, breath: br(now, 3, 0.4), h1: [15, -56], h2: [18, -52] }); for (let i = 0; i < n; i++) { const y = 257 - i * 5, x = 296 + (i % 2) * 5; poly([[x - 22, y], [x - 17, y - 7], [x + 4, y - 9], [x + 19, y - 6], [x + 23, y]], COL[i]); } if (t < 0.99) [['man', 0], ['man2', 1]].forEach(([w, i]) => { const x = lerp(250 - i * 50, 120 - i * 60, ramp(t, 0.4, 1)); person(w, x, 250 + i * 4, { face: t > 0.42 ? -1 : 1, lean: t < 0.4 ? 0.36 * (1 - i) : 0, step: t > 0.42 ? now * 5 + i : null, h1: t > 0.42 ? [16, -56] : [30, -30], h2: t > 0.42 ? [14, -54] : undefined }); if (t > 0.42) poly([[x - 26, 206 + i * 4], [x - 6, 200 + i * 4], [x - 4, 226 + i * 4], [x - 24, 228 + i * 4]], COL[i]); }); });
    },
    /** 石头凿的坟，石头滚过去堵住门；几个人站着哭 */
    grave({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [60, 146, 18], hills: ['#7a4a66', '#5f3a54'] }); lens(v, 1, () => { flat(228, '#7a5450'); grit(238, 'rgba(40,20,34,.25)'); poly([[190, 240], [214, 150], [262, 108], [340, 92], [430, 118], [560, 96], [900, 240]], '#8f6a62'); poly([[340, 92], [430, 118], [560, 96], [900, 240], [380, 240]], '#6d4a4e'); g.beginPath(); g.moveTo(262, 240); g.lineTo(262, 190); g.arc(292, 190, 30, Math.PI, 0); g.lineTo(322, 240); g.closePath(); g.fillStyle = '#2a1a28'; g.fill(); oval(300, 208, 33, 33, '#b08a78'); oval(303, 210, 29, 29, '#9a7466'); limb([[282, 196], [298, 190]], '#c9a490', 3); [['philip', 196, 0.36], ['woman', 156, 0.5], ['elder', 112, 0.4], ['widow', 74, 0.5], ['aquila', 34, 0.36]].forEach(([w, x, n], i) => { const q = i % 2; person(w, x, 246 + q * 5, { face: 1, nod: n, lean: 0.1, breath: Math.sin(now * 2 + i) * 1.2, h1: q ? [12, -78] : [14, -54], h2: q ? [10, -76] : [11, -52] }); }); S.oil(238, 244, 1, now, 1); }); },
    flee({ now, p, s }) { const v = cam(p, now), o = s * 22; sky('night', v, now, { sun: null, hills: null }); lens(v, 1, () => { glow(420, 210, 260, 0.6, '240,150,110'); S.ridge(196, 34, '#2c2f5c', 0.012, 1); }); lens(v, 0.5, () => { for (let n = -6; n < 6; n++) A.block(n * 54 - 60, 204, 50, 24 + RN[n + 50] * 22, { time: 'night', lit: n % 4 ? 0 : 0.8, seed: n + 30 }); A.holy(-60, 190, 0.6, 'night'); }); lens(v, 1, () => { flat(222, '#3a3a5e'); poly([[-1600, 236], [2000, 236], [2000, 268], [-1600, 268]], '#4f4c6e'); const T = X.tone('night'); for (let n = 0; n < 9; n++) folk(roll(0, 62, -o * 0.8, n) * 0.9 - 40, 238 - Math.abs(Math.sin(now * 5 + n)) * 1.5, 0.86, n * 3 + 1, { load: n % 2, t: T }); [['jbrother', 316], ['rhoda', 270], ['philip', 208], ['woman2', 150], ['aquila', 96], ['elder', 44], ['widow', -8], ['timothy', -60]].forEach(([w, x], n) => { person(w, x + (n % 2) * 3, 256 + (n % 2) * 4, { step: now * 5 + n * 1.3, lean: 0.12, nod: 0.08, h1: [14, -60] }); oval(x - 13, 256 - 66 + Math.sin(now * 5 + n), 12, 15, ['#7a5a48', '#5f5670', '#8a6a44'][n % 3]); limb([[x - 6, 180], [x + 10, 198]], '#c9b48a', 2); }); person('child', 124, 258, { k: 0.62, step: now * 7 }); }); g.fillStyle = 'rgba(16,18,54,.08)'; g.fillRect(-1600, -900, 3800, 2400); },
    /** 特写：两根拐杖靠着墙 */
    crutch({ now, p }) { const v = { cx: 200, cy: 146, z: p.z }; wash(['#d9c096', '#d9c096']); lens(v, 1, () => { for (let r = 0; r < 9; r++) for (let n = -12; n < 18; n++) if (RN[wrapN(n * 7 + r * 31, 400)] > 0.4) box(n * 76 + (r % 2) * 38, -110 + r * 38, 72, 34, '#e3cda6', 3); poly([[-300, -200], [90, -200], [330, 236], [-160, 236]], 'rgba(255,244,206,.4)'); flat(236, '#c4a67a'); limb([[-1600, 236], [2000, 236]], 'rgba(90,60,40,.4)', 2.4); limb([[196, 262], [246, 66]], 'rgba(90,60,40,.25)', 9); limb([[266, 262], [300, 66]], 'rgba(90,60,40,.25)', 9); for (const [a, b] of [[176, 222], [250, 278]]) { limb([[a, 258], [b, 66]], '#7a4e30', 9); limb([[a + 2, 252], [b + 1, 70]], '#a8744a', 3.4); limb([[b - 24, 62], [b + 24, 70]], '#6b4228', 11); limb([[b - 22, 60], [b + 22, 68]], '#b88254', 3.4); } A.matt(60, 262, 1.7, 1); const w = wrapN(now * 0.12, 1); S.dust(270, now, 0.12); oval(120 + w * 160, 90 + Math.sin(now) * 8, 2, 2, 'rgba(255,250,230,.8)'); }); },
    /** 从前的西门：手里一团火，人往后退 */
    past({ now, p }) { const v = cam(p, now), b = p.back, sh = p.show; A.city(v, now, { time: 'night', temple: 1, lit: 0.7, folk: 0 }); lens(v, 1, () => { box(150, 230, 100, 16, '#4a4668', 2); box(162, 218, 76, 14, '#5d587c', 2); const T = X.tone('night'); glow(200, 130, 190, 0.6 * sh, '190,120,240'); for (const f of [-1, 1]) blaze(200 + f * 62, 246, 26, 40 + 18 * b, now + f, 1); for (let n = 0; n < 10; n++) { const l = n % 2, i = Math.floor(n / 2); folk(200 + (l ? -1 : 1) * (104 + i * 36 + b * 34), 254 + (i % 2) * 7, 1, n * 3 + 1, { face: l ? 1 : -1, nod: -0.3, arm: b * (i === 0 ? 0.6 : 0), t: (c) => T(c) }); } person('simon', 200, 218, { face: 1, h1: [lerp(10, 26, sh), lerp(-44, -96, sh)], h2: [lerp(-4, -26, sh), lerp(-40, -96, sh)], breath: br(now, 1) }); for (const f of [-1, 1]) { glow(200 + f * 27, 116, 34, 0.7 * sh, '220,150,255'); for (let n = 0; n < 6; n++) { const t = now * 2.4 + n * 1.05; oval(200 + f * 27 + Math.cos(t) * 12, 114 + Math.sin(t) * 7 - n * 2.4, 2, 2, `rgba(244,214,255,${0.9 * sh})`); } } }); },
    follow({ now, p }) { const v = cam(p, now); A.city(v, now, { time: 'day', temple: 1, folk: 1 }); lens(v, 1, () => { const h = p.hand, u = ramp(h, 0.4, 1); A.matt(112, 258, 1, 0); person('lame', 128, lerp(256, 248, u), { face: 1, sit: 1 - u, seat: lerp(24, 11, 1 - u), legs: u < 0.5 ? 'cross' : 'front', nod: lerp(0.2, -0.1, u), h1: [lerp(20, 28, u), lerp(-40, -62, u)] }); glow(152, 190, 60, 0.5 * h, '255,242,204'); person('philip', 184, 246, { face: -1, lean: 0.3 * (1 - u) * h, h1: [lerp(10, 30, h), lerp(-44, lerp(-46, -62, u), h)], h2: [lerp(8, 24, h), -50], breath: br(now, 1) }); [['woman', 72], ['man2', 36]].forEach(([w, x], n) => person(w, x, 246, { face: 1, h1: [14, -62], breath: br(now, n) })); person('simon', 272, 247, { face: -1, lean: 0.14, nod: 0.06, h1: [16, -62], breath: br(now, 5) }); folk(316, 250, 1, 4, { face: -1 }); folk(352, 246, 1, 7, { face: -1 }); }); },
    arrive({ now, p, s }) { const v = { cx: 200, cy: 150, z: lerp(0.9, 1.4, p.x) }; wild(v, now, 0, { time: 'day' }); lens(v, 0.6, () => { for (let n = 0; n < 9; n++) A.block(250 + n * 48, 212 - (n % 3) * 6, 46, 46 + RN[n + 30] * 34, { seed: n + 20 }); A.shrine(400, 158, 0.7); }); lens(v, 1, () => { const x = lerp(-20, 176, p.x) + s * 4; person('john', x - 46, 254, { step: now * 5 + 1, h1: [20, -56] }); staff(x - 26, 256, 92); person('peter', x, 256, { step: now * 5, lean: 0.05, h1: [22, -58] }); staff(x + 22, 258, 96); }); },
    /** 特写：一只手落在一个人头上，光 */
    palm({ now, p, s }) { const v = { cx: 200, cy: 146, z: p.z }; wash(['#4a2c50', '#a85a58', '#e8a068']); lens(v, 1, () => { const u = ramp(s, 0.4, 2.2); glow(196, 150, 210, 0.7 * u, '255,238,196'); put(190, 250, 3.1, () => { poly([[-26, 24], [-18, -8], [18, -8], [26, 24]], '#5a8a94'); limb([[0, -8], [0, -18]], '#a26a44', 13); }); oval(186, 182, 45, 48, '#b4d0d4'); poly([[142, 176], [160, 200], [150, 280], [116, 270]], '#b4d0d4'); oval(204, 192, 34, 38, '#a26a44'); poly([[160, 172], [176, 146], [214, 144], [238, 170], [206, 164], [178, 176]], '#b4d0d4'); limb([[146, 166], [190, 152], [238, 168]], '#5a8a94', 7); hand(lerp(-40, -20, u), lerp(0, 60, u), lerp(120, 166, u), lerp(70, 134, u) + br(now, 1, 1), '#4f7fa0', '#a56b45', 1.35); }); },
    /** 泡在苦胆汁里，被绳子捆着 */
    /** 西门一个人坐在暗处 */
    gall({ now, p }) { const v = cam(p, now); wash(['#15181c', '#262e24', '#3f4a2c']); lens(v, 1, () => { flat(246, '#2c331f'); glow(200, 196, 170, 0.32, '190,200,110'); oval(196, 249, 44, 6, 'rgba(10,14,8,.4)'); person('simon', 196, 248, { sit: 1, seat: 12, legs: 'cross', nod: 0.4, lean: 0.12, h1: [16, -20], h2: [12, -18], breath: br(now, 1) }); }); },
    villages({ now, p, s }) { const v = { cx: 200, cy: 146, z: lerp(1.2, 0.95, p.x) }, o = s * 40; sky('dawn', v, now, { sun: [320, 146, 18], hills: null }); lens(v, 1, () => { S.ridge(196, 32, '#a88a7a', 0.012, 1 + o * 0.001); S.ridge(214, 20, '#96906a', 0.017, 3 + o * 0.003); flat(222, '#b8a470'); for (let n = 0; n < 12; n++) { const x = roll(0, 150, o * 0.8, n); n % 3 === 2 ? S.tree(x, 236, 0.8, '#6f8a56', '#557044') : S.house(x, 236, 1.1, 0.6); if (n % 3 === 1) folk(x + 66, 242, 0.9, n, { face: -1, arm: 0.5 }); } poly([[-1600, 244], [2000, 244], [2000, 270], [-1600, 270]], '#d8bf8c'); person('john', 150, 258, { step: now * 5 + 1 }); person('peter', 204, 260, { step: now * 5, h1: [22, -58] }); staff(226, 262, 96); }); },
    angel({ now, p }) { const v = cam(p, now); A.city(v, now, { time: 'dusk', temple: 1, lit: 0.8, folk: 1 }); lens(v, 1, () => { above(180, 242, p.a, now); for (let n = 0; n < 5; n++) folk(300 + n * 40, 248 + (n % 2) * 6, 1, n * 3 + 1, { face: 1, arm: n % 2, sway: Math.sin(now * 4 + n) }); person('philip', 180, 248, { face: -1, nod: -0.3 * p.a, h1: p.a > 0.1 ? [lerp(8, 24, p.a), lerp(-42, -60, p.a)] : undefined, breath: br(now, 1) }); }); },
    /** 荒野的路，一个很小的人 */
    road({ now, p, s }) { const v = { cx: 200, cy: 150, z: p.z }; wild(v, now, s * 20 + p.x * 260, { time: 'noon', sun: [310, 14, 17] }); lens(v, 1, () => { const big = p.x; person('philip', lerp(40, 190, big), 254, { k: lerp(0.62, 1, big), step: now * 5.4, lean: 0.06, h1: [20, -56] }); limb([[lerp(40, 190, big) + 20 * lerp(0.62, 1, big), 254], [lerp(40, 190, big) + 20 * lerp(0.62, 1, big), 254 - 94 * lerp(0.62, 1, big)]], '#8a5a34', 2.8); }); },
    far({ now, p, s }) { const v = { cx: 200, cy: 150, z: lerp(1, 1.15, p.x) }; sky('noon', v, now, { sun: [80, 16, 16], hills: null }); lens(v, 1, () => { S.ridge(190, 34, '#c4a690', 0.012, 1); flat(196, '#d6b07c'); poly([[150, 300], [330, 300], [300, 226], [276, 206], [250, 197], [246, 197], [262, 208], [262, 228]], '#e6c999'); grit(222); rock(60, 236, 1, '#a8886a', '#8a6d54'); rock(370, 226, 0.6, '#a8886a', '#8a6d54'); const x = lerp(300, 252, p.x) - s * 1.6, k = lerp(0.2, 0.34, p.x), y = lerp(202, 214, p.x); for (let n = 0; n < 12; n++) { const u = wrapN(now * 0.3 + n / 12, 1); oval(x - 20 - n * 9, y - 4 - u * 16 - n * 1.4, 10 + u * 12, 5 + u * 8, `rgba(244,222,184,${0.6 * (1 - u)})`); } wagon(x, y, k, now, { riders: () => person('ethiopian', -20, 0, { sit: 1, seat: 15 }) }); person('philip', 96, 262, { face: 1, h1: [12, -90], breath: br(now, 1) }); }); },
    /** 特写：书卷和一根手指，字只是一道一道的墨 */
    scroll({ now, p, s }) { const v = { cx: 200, cy: 146, z: p.z }; wash(['#6a2f44', '#a8506a', '#d98a6a']); lens(v, 1, () => { poly([[-900, 210], [1300, 190], [1300, 900], [-900, 900]], '#d9a03f'); poly([[-900, 230], [190, 214], [200, 900], [-900, 900]], '#c98a4a'); box(56, 60, 288, 176, '#e2cf9f', 4); box(62, 64, 276, 168, '#f2e4bf'); for (const x of [48, 334]) { box(x, 48, 20, 200, '#d8c08a', 8); box(x + 12, 48, 7, 200, '#b89a60', 4); limb([[x + 10, 34], [x + 10, 48]], '#7a4a2c', 7); limb([[x + 10, 248], [x + 10, 262]], '#7a4a2c', 7); } for (let c = 0; c < 3; c++) for (let r = 0; r < 9; r++) { let x = 80 + c * 84; const end = x + 70 - RN[r + c * 9] * 12, hot = c === 1 && r === 4; while (x < end) { const w = 4 + RN[wrapN(Math.round(x * 3 + r), 500)] * 9; limb([[x, 82 + r * 16.6], [Math.min(end, x + w), 82 + r * 16.6 + (RN[wrapN(Math.round(x), 500)] - 0.5) * 2]], hot ? '#5a2a20' : 'rgba(90,58,40,.62)', hot ? 5 : 4); x += w + 5; } } glow(200, 148, 80, 0.4 * p.move, '255,226,140'); const q = ramp(s, 0.2, 3), x = lerp(262, 206, q), y = lerp(208, 158, q); hand(x + 130, y + 110, x + 22, y + 20, '#d9a03f', '#5a3622', 1); limb([[x + 14, y + 14], [x - 10, y - 6]], '#5a3622', 10); oval(x - 11, y - 7, 4, 3.4, '#a8745a'); }); },
    /** 剪羊毛：羊不出声；远处另一只被牵着走 */
    shear({ now, p, s }) { const v = cam(p, now); sky('dawn', v, now, { sun: [70, 144, 18], hills: ['#a8908a', '#8f9070'] }); lens(v, 0.7, () => { box(-1500, 210, 3400, 900, '#a8a86c'); const x = 330 + s * 5; person('man2', x + 34, 222, { k: 0.5, step: now * 4 }); sheep(x, 222, 0.62, now, '#f7f0e0'); limb([[x + 12, 209], [x + 28, 200]], '#7a5a3a', 1.4); }); lens(v, 1, () => { flat(226, '#b8a86a'); for (let n = 0; n < 30; n++) limb([[-300 + n * 34, 244 + (n % 4) * 9], [-297 + n * 34, 236 + (n % 4) * 9]], '#96904f', 2); const w = Math.sin(now * 2.4) * 5; person('farmer', 128, 250, { face: 1, sit: 1, seat: 13, legs: 'cross', lean: 0.34, nod: 0.2, h1: [48 + w, -36], h2: [40, -20] }); sheep(206, 254, 1.9, now, '#f7f0e0', 1, 0.42); limb([[174 + w, 216], [188 + w, 208]], '#8f9aa8', 3.4); limb([[174 + w, 212], [188 + w, 214]], '#c2ccd6', 3); for (let n = 0; n < 9; n++) oval(150 + n * 17, 262 + (n % 3) * 4, 12, 6, n % 2 ? '#f7f0e0' : '#e3d8c2'); }); },
    /** 腓利讲到耶稣：路的尽头只有光 */
    good({ now, p, s }) { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#8a5068', '#74435a'], y: 204 }); lens(v, 1, () => { flat(222, '#a8705a'); poly([[120, 420], [420, 420], [330, 268], [306, 238], [296, 222], [288, 222], [282, 238], [240, 268]], '#d8a078'); grit(236, 'rgba(70,30,40,.2)'); glow(292, 160, 260, 0.6 * p.light, '255,226,160'); A.risen(292, 226, p.light, now, 118); for (let n = 0; n < 8; n++) sheep(262 + (n * 53) % 190, 244 + (n % 3) * 9, 0.62, now + n, '#f7e6cc', n % 2 ? 1 : -1, 0.5); wagon(66, 262, 0.84, now, { go: 0, riders: () => { person('ethiopian', -6, 0, { k: 0.95, face: 1, sit: 1, seat: 15, nod: -0.06, breath: br(now, 1), h1: [22, -34], h2: [18, -32] }); person('philip', -60, 0, { k: 0.95, face: 1, sit: 1, seat: 15, breath: br(now, 2), h1: [34, -66 + Math.sin(now * 1.6) * 4], h2: [22, -32] }); A.scroll(20, -33, 0.85, 1); } }); }); },
    home({ now, p, s }) { const v = { cx: 200, cy: 146, z: lerp(1.5, 0.9, p.x) }; wild(v, now, now * 70, { time: 'dusk', sun: [330, 148, 20] }); lens(v, 1, () => { wagon(170, 256, 1, now, { go: 1, riders: () => { person('ethiopian', -40, 0, { k: 0.95, sit: 1, seat: 15, nod: -0.2, h1: [30, -72 + Math.sin(now * 3) * 5], h2: [18, -34], breath: br(now, 1) }); A.scroll(-14, -32, 0.9, 1); } }); for (let n = 0; n < 6; n++) oval(60 - n * 30, 262 - n * 3, 16 + n * 5, 5 + n * 2, `rgba(244,200,160,${0.34 - n * 0.05})`); }); },
    coast({ now, p, s }) { const v = { cx: 200, cy: 146, z: lerp(0.9, 1.2, p.x) }; sky('day', v, now, { sun: [320, 26, 16], hills: null }); lens(v, 0.4, () => { box(-1500, 172, 3400, 300, '#4f9ab4'); for (let n = 0; n < 26; n++) limb([[-500 + n * 52 + Math.sin(now * 0.7 + n) * 8, 182 + (n % 4) * 9], [-470 + n * 52 + Math.sin(now * 0.7 + n) * 8, 182 + (n % 4) * 9]], 'rgba(236,248,250,.6)', 1.6); put(120, 178, 0.24, () => A.bigship(0, 0, 1, { now })); }); lens(v, 0.7, () => { box(-1500, 210, 3400, 900, '#dfc490'); for (let n = 0; n < 7; n++) A.block(270 + n * 56, 218, 54, 50 + RN[n + 20] * 40, { door: 1, seed: n + 30, dome: n % 3 === 0 }); for (const x of [-120, 30, 250]) palm(x, 218, 0.9, now); }); lens(v, 1, () => { flat(230, '#e2c896'); grit(238); const x = lerp(20, 170, p.x); person('philip', x, 252, { step: p.x < 0.98 ? now * 5 : null, h1: [30, -64], h2: [-16, -52], breath: br(now, 1) }); for (let n = 0; n < 5; n++) folk(236 + n * 38, 250 + (n % 2) * 6, 1, n * 3 + 2, { face: -1, arm: n === 1 ? 0.8 : 0 }); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
