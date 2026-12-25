// 《佛所行赞》第 13 章，「讲成故事」：魔罗怕丢了自己的地盘，用话、用花箭、用军队去赶树下那个人，什么都到不了他跟前。
// 王子只是一团光，从头到尾不动。魔军是各种兽头的大个子（fiend），可怕，不血腥；打过来的东西停住、倒下、变成花，留在原地越积越多。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

const START = {
  court: { cx: 200, cy: 150, z: 1, rise: 0, kids: 0, point: 0, go: 0 },
  realm: { cx: 200, cy: 150, z: 1, free: 0 },
  flood: { cx: 200, cy: 150, z: 1, k: 0 },
  meet: { cx: 200, cy: 150, z: 1, mx: 480, talk: 0, draw: 0, kids: 0, shot: 0, slump: 0, turn: 0 },
  horde: { cx: 200, cy: 150, z: 1, near: 0, storm: 0, gods: 0 },
  sea: { cx: 200, cy: 150, z: 1 },
  below: { cx: 200, cy: 170, z: 1, rage: 0 },
  above: { cx: 200, cy: 130, z: 1 },
  lion: { cx: 200, cy: 160, z: 1 },
  fight: { cx: 200, cy: 150, z: 1, order: 0, ev: 0, low: 0 },
  crag: { cx: 200, cy: 140, z: 1 },
  voice: { cx: 200, cy: 130, z: 1, on: 0, down: 0 },
  mount: { cx: 200, cy: 150, z: 1 },
  drill: { cx: 200, cy: 170, z: 1, k: 0 },
  caravan: { cx: 200, cy: 170, z: 1, lit: 0, blow: 0 },
  sapling: { cx: 200, cy: 150, z: 1, grow: 0 },
  perch: { cx: 200, cy: 150, z: 1, rock: 0 },
  end: { cx: 200, cy: 150, z: 1, mx: 330, look: 0, flee: 0, clear: 0, rain: 0 },
};
export const BEATS = chain(START, [
  ['大树底下，悉达多王子坐了下来', 'meet', 6, { cx: 200, cy: 142, z: 0.95 }],
  ['只有一个慌了', 'court', 6, { rise: 1, cx: 200, cy: 146, z: 1.5 }],
  ['他的弓是花做的', 'court', 6, { cx: 232, cy: 184, z: 2.3 }],
  ['他的三个儿子', 'court', 6, { kids: 1, cx: 200, cy: 156, z: 1.05 }],
  ['那边有个修行人', 'court', 6, { point: 1, cx: 212, cy: 140, z: 1.9 }],
  ['他怕的是那个人赢了以后', 'realm', 8, { free: 1, cx: 200, cy: 146, z: 1 }],
  ['现在还来得及', 'flood', 7, { k: 1, cx: 205, cy: 160, z: 1.15 }],
  ['他拿起花弓和五支箭', 'court', 6, { kids: 1, go: 1, cx: 215, cy: 150, z: 0.9 }],
  ['那个人坐在树下，很平静', 'meet', 7, { mx: 316, cx: 250, cy: 160, z: 1.25 }],
  ['「起来！」', 'meet', 6, { talk: 1, cx: 312, cy: 156, z: 2.1 }],
  ['拿起弓箭打天下', 'meet', 6, { talk: 0.6, cx: 262, cy: 162, z: 1.5 }],
  ['树底下没有回答', 'meet', 5, { talk: 0, cx: 204, cy: 190, z: 2.7 }],
  ['魔罗把箭搭上了弓', 'meet', 6, { draw: 1, cx: 296, cy: 166, z: 2.4 }],
  ['这支箭正吐着舌头', 'meet', 6, { cx: 268, cy: 174, z: 3 }],
  ['那个人连坐姿都没有变', 'meet', 5, { cx: 220, cy: 178, z: 1.5 }],
  ['魔罗把女儿和儿子推到前面', 'meet', 6, { kids: 1, cx: 285, cy: 168, z: 1.45 }],
  ['花箭飞到了悉达多身上', 'meet', 7, { shot: 1, cx: 215, cy: 186, z: 2 }],
  ['魔罗愣住了', 'meet', 6, { draw: 0, slump: 0.4, cx: 316, cy: 156, z: 2.4 }],
  ['难道他没有心', 'meet', 6, { slump: 0.8, kids: 0.5, cx: 270, cy: 166, z: 1.3 }],
  ['说好话没有用', 'meet', 6, { turn: 1, slump: 0, kids: 0, cx: 330, cy: 150, z: 1.9 }],
  ['魔罗想起了自己的军队', 'horde', 5, { cx: 330, cy: 140, z: 1.1 }],
  ['天边先是黑了一块', 'horde', 7, { near: 0.35, cx: 260, cy: 130, z: 0.72 }],
  ['走近了才看清楚', 'horde', 8, { near: 1, cx: 330, cy: 168, z: 1.35 }],
  ['獠牙却伸到嘴外面', 'horde', 7, { cx: 60, cy: 150, z: 1.15 }],
  ['把蛇搭在臂上当披肩', 'horde', 6, { cx: 96, cy: 184, z: 2.2 }],
  ['有的在空中翻跟头', 'horde', 8, { cx: 250, cy: 92, z: 1.05 }],
  ['他们把那棵树围了起来', 'horde', 7, { cx: 200, cy: 130, z: 0.7 }],
  ['天空失去了光彩', 'horde', 7, { storm: 1, cx: 200, cy: 112, z: 0.9 }],
  ['所有的海都翻腾起来', 'sea', 6, { cx: 210, cy: 146, z: 1.2 }],
  ['托着大地的龙发怒了', 'below', 7, { rage: 1, cx: 200, cy: 184, z: 1.25 }],
  ['最高的天上', 'above', 7, { cx: 200, cy: 140, z: 1.15 }],
  ['看不到头的黑', 'horde', 7, { near: 1, storm: 1, cx: 200, cy: 128, z: 0.62 }],
  ['那个人没有慌', 'lion', 7, { cx: 200, cy: 172, z: 1.35 }],
  ['魔罗下了命令', 'fight', 5, { order: 1, cx: 436, cy: 140, z: 1.6 }],
  ['舌头甩来甩去的', 'fight', 7, { ev: 1, order: 0, cx: 196, cy: 176, z: 1.6 }],
  ['一个举起铁锤要砸下去', 'fight', 7, { ev: 2, cx: 214, cy: 160, z: 1.7 }],
  ['几个举起大石头和大树', 'fight', 7, { ev: 3, cx: 316, cy: 158, z: 1.3 }],
  ['斧头停在空中不落', 'fight', 7, { ev: 4, cx: 190, cy: 92, z: 1.1 }],
  ['一堆着了火的草', 'fight', 7, { ev: 5, cx: 172, cy: 78, z: 0.95 }],
  ['身子烧得像刚升起来的太阳', 'fight', 7, { ev: 6, cx: 258, cy: 62, z: 1.1 }],
  ['变成了红莲花瓣', 'fight', 8, { ev: 7, cx: 160, cy: 150, z: 1.2 }],
  ['花瓣落了一地', 'fight', 6, { ev: 8, cx: 132, cy: 196, z: 2.5 }],
  ['一个弓箭手搭上箭', 'fight', 6, { ev: 11, cx: 326, cy: 164, z: 2 }],
  ['一个叫「云时黑」的女人', 'fight', 7, { ev: 13, cx: 212, cy: 176, z: 1.9 }],
  ['长着狮子头的一起吼', 'fight', 7, { ev: 15, cx: 215, cy: 128, z: 0.85 }],
  ['他听着，不过是几只乌鸦', 'crag', 7, { cx: 200, cy: 134, z: 1.2 }],
  ['他们越吓不住他', 'fight', 7, { ev: 16, low: 1, cx: 446, cy: 150, z: 2 }],
  ['空中有一个声音开口了', 'voice', 6, { on: 1, cx: 200, cy: 100, z: 0.95 }],
  ['你不该白费力气了', 'mount', 7, { cx: 205, cy: 140, z: 1.1 }],
  ['火也许会不热', 'voice', 6, { on: 1, down: 1, cx: 170, cy: 170, z: 1.5 }],
  ['钻木就能得到火', 'drill', 7, { k: 1, cx: 200, cy: 180, z: 1.3 }],
  ['世人都病着', 'caravan', 7, { cx: 200, cy: 172, z: 1 }],
  ['灯刚刚点着', 'caravan', 7, { lit: 1, blow: 1, cx: 292, cy: 164, z: 1.8 }],
  ['他也是一棵还在长的树', 'sapling', 8, { grow: 1, cx: 200, cy: 152, z: 1.15 }],
  ['「荣华是靠不住的，」', 'perch', 7, { rock: 1, cx: 200, cy: 112, z: 1.45 }],
  ['魔罗又看了一眼树底下', 'end', 6, { look: 1, cx: 262, cy: 164, z: 1.5 }],
  ['他把弓垂下来，走了', 'end', 6, { look: 0, mx: 436, cx: 322, cy: 158, z: 1.4 }],
  ['军队没有了主人', 'end', 7, { flee: 1, mx: 700, cx: 200, cy: 142, z: 0.75 }],
  ['乌云散开，月亮又出来了', 'end', 7, { clear: 1, cx: 200, cy: 92, z: 0.95 }],
  ['带着露水的花', 'end', 7, { rain: 1, cx: 200, cy: 172, z: 1.5 }],
  ['夜还很长', 'end', 7, { cx: 200, cy: 188, z: 2.7 }],
]);

const FOLK = {
  son1: { far: '#74546a', skin: '#8d6880', hair: '#1f1428', top: '#3d3a78', edge: '#c8b4f0', cloth: '#5a4a9a', shade: '#443678', sash: '#e0607a', turban: '#6a5ab0' },
  son2: { far: '#6c4e64', skin: '#83607a', hair: '#1f1428', top: '#8a3a4c', edge: '#f2c0a8', cloth: '#a8485a', shade: '#823443', sash: '#f0b451', turban: '#c56a78' },
  son3: { far: '#644860', skin: '#7a5a72', hair: '#1f1428', top: '#4a2350', edge: '#f2a0a8', cloth: '#7a3a70', shade: '#5a2954', sash: '#f0b451', crown: 1 },
  kali: { far: '#3a355c', skin: '#4a4470', hair: '#120c1c', top: '#2a1f44', edge: '#c9b8d8', cloth: '#352850', shade: '#241a3a', sash: '#a8485a', gown: 1 },
  lost1: { far: '#4a3a4a', skin: '#5d4a5c', hair: '#1a1424', top: null, edge: '#8a7a8a', cloth: '#6a5f7e', shade: '#4d4462', sash: '#5a4a6a' },
  lost2: { far: '#4a3a4a', skin: '#5d4a5c', hair: '#1a1424', top: '#5a4668', edge: '#8a7a8a', cloth: '#6e5472', shade: '#4f3c56', sash: '#5a4a6a', veil: '#7a6a8a', gown: 1, bun: 1 },
};
const KIDS = ['maradaughter', 'maradaughter2', 'maradaughter3', 'son1', 'son2', 'son3'];

const sets = (K) => {
  const S = bcStage(K, FOLK), { g } = K;
  const { poly, limb, box, oval, glow, fade, put, lens, person, blaze, wash, cam, u1, curve, shape, sky, flat, siddhartha, bodhi, grass, lotus, dusky, devas, mini } = S;
  const moving = (p, B, k, e = 1) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  const petal = (x, y, k, t, c = '#e8606a') => put(x, y, k, () => { shape(c, () => { g.moveTo(-6, 0); g.quadraticCurveTo(0, -6, 7, 0); g.quadraticCurveTo(0, 5, -6, 0); }); limb([[-3, 0], [4, 0]], 'rgba(255,230,224,.7)', 1); }, t);
  const COL = ['#e8606a', '#f08c94', '#d9485c'];

  // ── 魔军 ──
  // 压得很暗：看得见的是轮廓、眼睛、獠牙和兵器
  const SKIN = [['#3f2430', '#2a1824'], ['#343349', '#232236'], ['#2c3a35', '#1d2826'], ['#432c2e', '#2c1d22'], ['#332547', '#221833'], ['#442338', '#2d1727'], ['#263a46', '#192732'], ['#3f3836', '#2a2527']];
  const HEADS = ['boar', 'horse', 'tiger', 'bear', 'elephant', 'three', 'eye', 'ram', 'lion', 'fish', 'cat', 'flame'];
  const eye = (x, y, r = 2.4) => { oval(x, y, r * 1.35, r, '#ffd35c', 0.25); oval(x + 0.6, y + 0.2, r * 0.45, r * 0.85, '#3a1020'); limb([[x - r * 1.6, y - r * 1.7], [x + r * 1.5, y - r * 0.8]], '#1f1424', 1.8); };
  const fang = (x, y, h, d = 1) => poly([[x - 1.9, y], [x + 1.9, y], [x + 0.6, y + h * d]], '#fff3dc');
  /** 一个头，朝右，原点在头的中间，约 34 高。jaw 张嘴；tongue 吐舌 */
  function head(kind, c, d, now, { jaw = 0, tongue = 0 } = {}) {
    const j = 3 + jaw * 9;
    const mouth = (x, y, w) => { shape('#3a0f1e', () => { g.moveTo(x - w, y); g.lineTo(x + w * 0.6, y - 1); g.quadraticCurveTo(x + w * 0.5, y + j + 2, x - w * 0.5, y + j); }); fang(x - w * 0.5, y, 5); fang(x + w * 0.25, y, 5); if (tongue > 0.05) curve('#d9485c', 4.4, () => { const q = Math.sin(now * 7) * 6; g.moveTo(x - w * 0.2, y + 3); g.quadraticCurveTo(x + 10, y + 8 + q * 0.4, x + 12 + 16 * tongue, y + 10 + q); }); };
    if (kind === 'boar') { poly([[-12, -10], [-20, -24], [-4, -15]], d); oval(0, 0, 16, 15, c); box(6, -4, 18, 13, c, 5); oval(24, 2, 4, 6.4, d); mouth(10, 9, 10); limb([[14, 9], [19, 2], [18, -5]], '#fff3dc', 3); for (let n = 0; n < 5; n++) limb([[-4 - n * 4, -14 + n * 3], [-9 - n * 4, -22 + n * 4]], '#2a1c22', 3); eye(7, -6); }
    else if (kind === 'horse') { poly([[-6, -14], [-8, -30], [1, -17]], c); poly([[2, -15], [5, -28], [9, -13]], d); poly([[-14, -8], [2, -17], [12, -12], [30, 10], [26, 19], [14, 16], [-8, 14]], c); mouth(20, 14, 8); for (let n = 0; n < 6; n++) limb([[-8 - n * 1.6, -15 + n * 5], [-20 - n * 1.4 + Math.sin(now * 4 + n) * 2, -14 + n * 6]], '#241722', 4); oval(27, 8, 1.6, 2.2, '#2a1420'); eye(8, -5); }
    else if (kind === 'tiger' || kind === 'cat') { const t = kind === 'tiger' ? '#744628' : c; for (const u of [-9, 8]) kind === 'tiger' ? oval(u, -14, 6, 6, t) : poly([[u - 6, -9], [u + (u < 0 ? -2 : 2), -25], [u + 6, -10]], t); oval(0, 0, 17, 15.6, t); if (kind === 'tiger') for (const [a, b, e, f] of [[-15, -5, -7, -3], [-15, 3, -8, 3], [-3, -15, -1, -7], [4, -15, 4, -8], [10, -12, 8, -6]]) limb([[a, b], [e, f]], '#2a1822', 3); oval(11, 4, 9, 7, '#86694f'); poly([[14, -1], [21, 0], [18, 4]], '#2a1822'); mouth(11, 6, 9); eye(4, -5); eye(14, -6, 2); for (const q of [0, 4]) limb([[14, 4 + q], [28, 2 + q * 2]], '#86694f', 0.9); }
    else if (kind === 'bear') { for (const u of [-10, 7]) { oval(u, -13, 6, 6, c); oval(u, -13, 3, 3, d); } oval(0, 0, 17, 16, c); oval(13, 4, 10, 8, d); oval(20, 0, 4, 3, '#1f1420'); mouth(12, 7, 9); eye(5, -6); }
    else if (kind === 'elephant') { oval(-7, 0, 14, 18, d); oval(3, -2, 16, 17, c); limb([[14, 0], [24, 12], [22, 26], [30, 32 + Math.sin(now * 2) * 3]], c, 9); limb([[10, 9], [22, 12], [28, 6]], '#fff3dc', 4); eye(8, -7); }
    else if (kind === 'ram') { oval(1, 0, 14, 15, c); poly([[4, -4], [22, 6], [18, 15], [2, 14]], c); mouth(14, 11, 7); curve('#7d6c5a', 6, () => { g.moveTo(-1, -12); g.bezierCurveTo(-22, -24, -30, 2, -16, 8); g.quadraticCurveTo(-8, 9, -9, 0); }); eye(9, -4); limb([[8, 15], [6, 26]], '#e6dcc6', 4); }
    else if (kind === 'lion') { for (let n = 0; n < 13; n++) { const t = (n / 13) * TAU; oval(-3 + Math.cos(t) * 17, Math.sin(t) * 18, 9, 9, n % 2 ? '#3f211f' : '#4f2b24'); } oval(1, 0, 15, 15, '#684432'); oval(11, 5, 9, 7, '#84624a'); poly([[13, 0], [21, 1], [17, 5]], '#2a1822'); mouth(11, 7, 9); eye(4, -5); eye(14, -5, 2); }
    else if (kind === 'fish') { poly([[-12, -6], [-26, -18], [-22, 0], [-27, 15], [-12, 8]], d); poly([[-6, -12], [-2, -26], [10, -11]], d); oval(2, 0, 20, 14, c); for (let n = 0; n < 3; n++) curve(d, 1.6, () => { g.moveTo(-9 + n * 6, -8); g.quadraticCurveTo(-4 + n * 6, 0, -9 + n * 6, 8); }); mouth(16, 4, 7); eye(10, -5, 3); }
    else if (kind === 'eye') { oval(0, -1, 16, 17, c); poly([[-4, -16], [0, -30], [5, -16]], '#7d6c5a'); oval(7, -4, 8, 7.4, '#fff0c0'); oval(9, -4, 3.6, 4.4, '#c2413c'); oval(9.6, -4, 1.5, 2.2, '#1f0f1a'); limb([[-3, -13], [16, -12]], '#1f1424', 3.4); mouth(6, 8, 10); }
    else if (kind === 'three') { put(-19, -2, 0.72, () => head('bear', d, '#241828', now, {}), -0.3, -1); put(4, -20, 0.72, () => head('eye', d, '#241828', now, {}), 0); oval(0, 0, 15, 16, c); mouth(7, 6, 10); eye(3, -5); eye(12, -5, 2); }
    else { for (let n = 0; n < 6; n++) { const w = Math.sin(now * 6 + n * 2) * 3; poly([[-14 + n * 5, -7], [-18 + n * 5 + w, -30 - (n % 2) * 9], [-5 + n * 5, -10]], n % 2 ? '#f59a3a' : '#e8602c'); } oval(0, 0, 16, 16, c); mouth(7, 6, 11); eye(3, -5); eye(13, -5, 2); }
  }
  /** 兵器，握在 (0, 0)，往上长 */
  function arms(w) {
    if (w === 'mace') { limb([[0, 14], [0, -34]], '#6d4a3c', 5); oval(0, -42, 12, 12, '#5d6070'); for (let n = 0; n < 7; n++) { const t = (n / 7) * TAU; oval(Math.cos(t) * 11, -42 + Math.sin(t) * 11, 3, 3, '#aab0be'); } }
    else if (w === 'trident') { limb([[0, 30], [0, -52]], '#8a6a4a', 4); limb([[-9, -68], [-9, -56], [0, -52], [9, -56], [9, -68]], '#c8ccd8', 3); limb([[0, -52], [0, -74]], '#c8ccd8', 3); }
    else if (w === 'axe') { limb([[0, 14], [0, -38]], '#6d4a3c', 4.4); poly([[0, -42], [15, -48], [19, -33], [13, -22], [0, -27]], '#c8ccd8'); }
    else if (w === 'spear') { limb([[0, 30], [0, -60]], '#8a6a4a', 3.4); poly([[-5, -58], [0, -78], [5, -58]], '#c8ccd8'); }
    else if (w === 'sword') { poly([[-4, -4], [5, -4], [10, -44], [2, -50]], '#c8ccd8'); limb([[-7, -4], [8, -4]], '#d8a045', 4); }
  }
  /** 一个魔兵，头朝右，脚底在 (x, y)，高约 118。i 换颜色；up 举手 0–1；tall 腿有多长（1 平常，2.4 像棕榈树）；snake 臂上搭蛇；bells 腰带铃铛；go 走 */
  function fiend(kind, x, y, k, now, { i = 0, face = 1, up = 0.2, w = null, tall = 1, jaw = 0, tongue = 0, snake = 0, bells = 0, go = 0, rot = 0, lean = 0, still = 0 } = {}) {
    const [c, d] = SKIN[i % SKIN.length], t = still ? 0 : now, L = 30 * tall, st = Math.sin(t * 7 + x) * go, b = Math.sin(t * 2.2 + i) * 1.6 + Math.abs(st) * 3;
    put(x, y, k, () => {
      for (const [u, q, m] of [[-11, d, 1], [11, c, -1]]) { limb([[u, -L - 8], [u + m * 3 + st * m * 6, -L * 0.5], [u + st * m * 11, -4]], q, 13); limb([[u + st * m * 11 - 2, -3], [u + st * m * 11 + 10, -3]], q, 7); }
      put(0, -L - 4 - b, 1, () => {
        const hand = [lerp(30, 34, up), lerp(-18, -78, up)], hb = [lerp(-27, -32, up), lerp(-14, -64, up)];
        limb([[-19, -42], [-33, -34 - up * 10], hb], d, 11); oval(hb[0], hb[1], 6.4, 6.4, d);
        shape(c, () => { g.moveTo(-22, -48); g.quadraticCurveTo(-27, -14, -17, 4); g.quadraticCurveTo(2, 14, 21, 3); g.quadraticCurveTo(31, -16, 23, -48); g.quadraticCurveTo(0, -60, -22, -48); }); if (i % 3 === 1) for (let n = 0; n < 6; n++) oval(-4 + RN[n + i] * 20, -24 + RN[n + 20] * 20, 2, 2, d);
        poly([[-19, -4], [22, -5], [25, 13], [14, 8], [8, 19], [-2, 9], [-10, 18], [-14, 8], [-22, 12]], i % 2 ? '#4a2c2a' : '#2a1a2a'); limb([[-19, -4], [22, -5]], '#17101c', 5); if (bells) for (let n = 0; n < 6; n++) { const q = Math.sin(t * 9 + n) * 1.6; oval(-15 + n * 7 + q, 2, 2.8, 3.4, '#b08a3c'); }
        if (i % 4 === 2) { limb([[-14, -48], [0, -30], [15, -48]], '#e8d3a0', 2); for (let n = 0; n < 5; n++) oval(-10 + n * 5, -38 + Math.abs(n - 2) * -3 + 6, 3, 3.4, '#f0e6d2'); }
        put(5, -60, 1, () => head(kind, c, d, t, { jaw: jaw * (0.6 + 0.4 * Math.sin(t * 5 + i)), tongue }), lean);
        limb([[19, -42], [36, -36 - up * 8], hand], c, 11.6); limb([[33, -35 - up * 8], lerp2([34, -36 - up * 8], hand, 0.5)], '#6d4f34', 12.4); if (w) put(hand[0], hand[1], 1, () => arms(w), 0.2 + up * 0.25 + Math.sin(t * 3 + i) * 0.05); oval(hand[0], hand[1], 6.8, 6.8, c); for (const q of [-3, 1, 5]) limb([[hand[0] + q, hand[1] - 5], [hand[0] + q + 1, hand[1] - 10]], '#f3e6cc', 1.8);
        if (snake) { curve('#7fae4c', 6.4, () => { g.moveTo(-34, -10); g.bezierCurveTo(-38, -60, 18, -56, 34, -30); g.quadraticCurveTo(40, -18, 44 + Math.sin(t * 3) * 4, -26); }); oval(46 + Math.sin(t * 3) * 4, -29, 5.6, 4, '#7fae4c', 0.4); oval(48 + Math.sin(t * 3) * 4, -30, 1, 1, '#1f1424'); }
      });
      if (kind === 'flame' && !still) for (let n = 0; n < 5; n++) { const u = u1(now * 0.9 + n / 5); oval(-26 + n * 13, -40 - L * 0.3 - u * 60, 4 * (1 - u), 6 * (1 - u), `rgba(255,150,60,${0.9 * (1 - u)})`); }
      if (y > 225 && !rot) { for (let n = 0; n < 6; n++) oval((RN[i + n] - 0.5) * 16, -7 - n, 54 - n * 6, 21 - n * 2.4, 'rgba(24,13,40,.24)'); } // 脚下是黑雾，不露全身
    }, rot, face);
  }
  const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  /** 远处一层一层的黑影：两点眼睛、角、长矛 */
  const shades = (x0, x1, y, m, k, now, c, o = 0) => { for (let n = 0; n < m; n++) { const i = n + o, x = lerp(x0, x1, (n + RN[i % 300]) / m), h = (30 + RN[(i + 50) % 300] * 26) * k, yy = y - Math.abs(Math.sin(now * 3 + i * 1.3)) * 2; limb([[x + 9 * k, yy], [x + 11 * k, yy - h - 22 * k]], '#8f8098', 1.4 * k); box(x - 9 * k, yy - h, 18 * k, h, c, 7 * k); oval(x, yy - h - 4 * k, 7.6 * k, 7.6 * k, c); if (i % 3) for (const d of [-1, 1]) poly([[x + d * 3 * k, yy - h - 9 * k], [x + d * 9 * k, yy - h - 18 * k], [x + d * 7 * k, yy - h - 6 * k]], c); for (const d of [-2.6, 2.6]) oval(x + d * k, yy - h - 4 * k, 1.5 * k, 1.1 * k, i % 4 ? '#ffb84a' : '#ff6a5a'); } };
  /** 夜里的野地。storm 0 有月亮 → 1 全黑、闪电、狂风 */
  function night(v, now, storm = 0) {
    S.wild(v, now, { time: 'night', sun: [96, 30, Math.max(0.01, 16 * (1 - storm))] }); if (storm < 0.02) return;
    g.fillStyle = `rgba(14,6,30,${0.62 * storm})`; g.fillRect(-1600, -900, 3600, 2200);
    lens(v, 0.4, () => { glow(200, 220, 420, 0.5 * storm, '190,50,60'); for (let n = 0; n < 14; n++) { const x = -420 + u1(RN[n] + now * 0.012) * 1300; oval(x, -26 + RN[n + 20] * 46, 110, 30, `rgba(26,14,42,${0.85 * storm})`); oval(x + 40, -12 + RN[n + 20] * 46, 70, 24, `rgba(48,24,62,${0.7 * storm})`); } });
  }
  const bolt = (v, now, storm) => { const q = u1(now * 0.23), a = storm * (q < 0.04 || (q > 0.07 && q < 0.1) ? 1 : 0); if (a > 0.1) lens(v, 0.5, () => { const x = 60 + RN[Math.floor(now * 0.23) % 90] * 300, pts = [[x, -60]]; for (let n = 1; n < 7; n++) pts.push([x + (n % 2 ? 16 : -10) + n * 3, -60 + n * 38]); limb(pts, 'rgba(236,226,255,.9)', 3); }); };
  const wind = (now, a, m = 14) => { for (let n = 0; n < m; n++) { const u = u1(now * (0.5 + RN[n] * 0.4) + RN[n + 30]), x = -220 + u * 860, y = 20 + RN[n + 60] * 220; curve(`rgba(214,200,236,${0.4 * a * Math.sin(Math.PI * u)})`, 1.8, () => { g.moveTo(x - 60, y); g.quadraticCurveTo(x - 20, y - 9, x + 30, y + Math.sin(n) * 5); }); } };
  /** 树和树下的光，树在 x */
  const seat = (x, now, bright = 1.6, k = 1.02, leaves = 1) => { oval(x, 240, 150, 12, '#4a6a5c'); bodhi(x, 236, k, now, { night: 1, a: 0.35, leaves }); grass(x, 244, 1.25, '#a9c46a', '#86a34e'); siddhartha(x, 204, now, { r: 16.5, cool: 1, bright }); };
  /** 花做的弓：握把 (x, y)，高 h，弓背朝左；draw 拉开多少 */
  const flowerBow = (x, y, h, now, draw = 0) => put(x, y, h / 100, () => { const q = draw * 30; curve('#7fae4c', 5, () => { g.moveTo(12 + draw * 6, -50); g.bezierCurveTo(-10, -42, -13, -14, 0, 0); g.bezierCurveTo(-13, 14, -10, 42, 12 + draw * 6, 50); }); limb([[12 + draw * 6, -50], [12 + q, 0], [12 + draw * 6, 50]], '#fdf3de', 1.2); for (let n = -4; n <= 4; n++) { const u = Math.abs(n) / 4, px = lerp(-5, 8 + draw * 5, u * u) - (Math.abs(n) === 2 ? 4 : 0), py = n * 11.4; for (let r = 0; r < 5; r++) { const t = (r / 5) * TAU + n; oval(px + Math.cos(t) * 3.4, py + Math.sin(t) * 3.4, 3, 3, n % 2 ? '#f28aa4' : '#ffd6dc'); } oval(px, py, 2.2, 2.2, '#f3b84a'); } });
  /** 花箭：箭头在 (x, y)，朝左 */
  const flowerArrow = (x, y, k, rot = 0, a = 1) => fade(a, () => put(x, y, k, () => { limb([[6, 0], [46, 0]], '#8fc25c', 2.4); lotus2(0, 0); for (const u of [38, 44]) limb([[u, 0], [u + 7, -5]], '#f28aa4', 2.4), limb([[u, 0], [u + 7, 5]], '#f28aa4', 2.4); }, rot));
  const lotus2 = (x, y) => put(x + 9, y, 0.72, () => lotus(0, 0, 1, '#e8607a', '#f7a8b8'), -Math.PI / 2);
  /** 魔罗。draw 拉弓 */
  const mara = (x, y, now, { k = 1.12, face = -1, talk = 0, draw = 0, slump = 0, step = null, bow = 1, arrow = 1, order = 0, nod = 0 } = {}) => {
    glow(x, y - 60, 90, 0.35, '200,70,120'); const h1 = order > 0.3 ? [40, -78 - order * 8] : draw > 0.3 ? [38, -66] : talk > 0.2 ? [32, -74 + Math.sin(now * 2) * 4] : [26, lerp(-52, -40, slump)], h2 = draw > 0.3 ? [lerp(24, 4, draw), -66] : [12, -44]; const hand = (h) => [x + face * h[0] * k, y + h[1] * k];
    shape('#3a1838', () => { g.moveTo(x - face * 10, y - 88 * k); g.quadraticCurveTo(x - face * 44, y - 44 * k, x - face * (34 + Math.sin(now * 1.3) * 5), y - 2); g.lineTo(x + face * 4, y - 6); g.lineTo(x + face * 6, y - 84 * k); });
    person('mara', x, y, { k, face, lean: 0.03 + slump * 0.12, nod: nod + slump * 0.4, h1, h2, step });
    if (bow) { const [bx, by] = draw > 0.3 ? hand(h1) : hand([24, -40]); if (draw > 0.3) { put(bx, by, 1, () => { flowerBow(0, 0, 92 * k, now, draw); }, 0, face < 0 ? 1 : -1); if (arrow) put(bx, by, 1, () => flowerArrow(-22, 0, 1.05), 0, face < 0 ? 1 : -1); } else put(bx, by + 4, 1, () => flowerBow(0, 0, 84 * k, now, 0), slump * 0.4, face < 0 ? 1 : -1); }
  };
  const kids = (x, y, k, now, o = {}) => KIDS.forEach((w, n) => person(w, x + n * 25 + (n > 2 ? 8 : 0), y + (n % 2) * 6, { k: k * (n > 2 ? 1 : 0.94), face: o.face ?? -1, step: o.step ? now * 5 + n : null, nod: o.nod ?? 0, h1: o.reach ? [28, -64 + Math.sin(now * 2 + n) * 5] : [12, -46], h2: o.reach && n % 2 ? [22, -78] : undefined, lean: o.reach ? 0.12 : 0.02 }));

  // 魔军围在树四周的站位：[头, x, y, 大小, 其余]
  const RING = [['boar', 292, 246, 0.98, { i: 0, w: 'mace', jaw: 1, bells: 1 }], ['horse', 346, 234, 1.26, { i: 1, w: 'spear' }], ['tiger', 408, 252, 1.0, { i: 3, w: 'sword', up: 0.8, jaw: 1 }], ['three', 462, 242, 1.1, { i: 5, w: 'axe' }], ['eye', 516, 252, 1, { i: 4, up: 0.9, jaw: 0.6, w: 'trident' }], ['elephant', 574, 240, 1.2, { i: 1, w: 'mace' }],
    ['cat', 112, 252, 0.52, { i: 5, up: 0.9, jaw: 1 }], ['bear', 66, 246, 1, { i: 3, snake: 1, bells: 1, w: 'axe' }], ['ram', 8, 238, 1.02, { i: 7, w: 'trident', tall: 2.5 }], ['fish', -42, 250, 1, { i: 6, w: 'spear', bells: 1 }], ['lion', -96, 242, 1.1, { i: 3, up: 0.8, jaw: 1, w: 'sword' }], ['flame', -152, 252, 1, { i: 0, up: 0.9, jaw: 1 }], ['boar', 88, 262, 0.46, { i: 2, up: 0.7, jaw: 1 }]];

  return {
    /** 魔罗的宫，在云上 */
    court({ now, p, B }) {
      const v = cam(p, now), go = p.go; wash(['#1a0e30', '#4a1f52', '#a8405f', '#e88a7a'], -120, 210); lens(v, 0.12, () => S.stars(0.7, now)); lens(v, 0.3, () => { glow(320, 190, 200, 0.6, '255,150,130'); for (let n = 0; n < 9; n++) oval(-240 + n * 110, 212 + RN[n] * 14, 86, 18, 'rgba(240,150,150,.35)'); });
      lens(v, 1, () => {
        flat(232, '#3a1a40'); limb([[-1500, 232], [1900, 232]], '#e0607a', 3); for (let r = 0; r < 3; r++) limb([[-1500, 244 + r * 14], [1900, 244 + r * 14]], '#4f2654', 2);
        for (const x of [-250, -60, 372, 560]) { box(x, -80, 24, 312, '#6a2f62'); box(x + 17, -80, 7, 312, '#512050'); box(x - 6, 220, 36, 12, '#e0607a', 2); for (let n = 0; n < 9; n++) { const y = -10 + n * 26; curve('#5d8a4c', 3, () => { g.moveTo(x - 3, y); g.quadraticCurveTo(x + 12, y + 14, x + 27, y + 22); }); oval(x + 6 + (n % 2) * 12, y + 11, 6, 6, n % 2 ? '#f28aa4' : '#ffd6dc'); oval(x + 6 + (n % 2) * 12, y + 11, 2.2, 2.2, '#f3b84a'); } }
        for (let n = -4; n < 7; n++) shape('#8f3f6a', () => { g.moveTo(-60 + n * 144, -30); g.quadraticCurveTo(12 + n * 144, 66 + Math.sin(now + n) * 2, 84 + n * 144, -30); });
        box(120, 218, 120, 14, '#8f3f6a', 3); box(134, 206, 92, 13, '#b04a70', 3); poly([[142, 206], [138, 112], [160, 88], [182, 112], [178, 206]], '#5a2454'); limb([[138, 206], [138, 112], [160, 88], [182, 112]], '#f2a0a8', 4); box(142, 178, 70, 10, '#e0607a', 3); box(144, 186, 66, 20, '#8f3f6a');
        const r = p.rise, out = lerp(0, 230, go), st = go > 0.03 && go < 0.98;
        if (!(p.kids > 0.02) || go < 0.02) ; if (p.kids > 0.02) { const q = p.kids; KIDS.forEach((w, n) => { const L = n < 3, x = L ? lerp(-90, 40 + n * 27, q) : lerp(470, 292 + (n - 3) * 29, q), px = x + (go > 0.02 ? out * (0.8 + n * 0.06) : 0); person(w, px, 238 + (n % 2) * 6, { k: 0.95, face: go > 0.02 ? 1 : L ? 1 : -1, step: st || q < 0.97 ? now * 5 + n : null, h1: [14, -48], nod: -0.05 }); }); }
        mara(lerp(170, 206, r) + out, lerp(224, 238, r), now, { face: 1, step: st ? now * 5 : null, slump: 0.25 * (1 - go) * (1 - p.point), order: p.point * (1 - go) });
      });
    },
    /** 魔罗怕的事：人一个一个走出他的地盘 */
    realm({ now, p }) {
      const v = cam(p, now), f = p.free; wash(['#1a0e30', '#3f1f4e', '#7a3a5a'], -120, 210); lens(v, 0.3, () => glow(420, 176, 230, 0.35 + 0.6 * f, '255,226,160'));
      lens(v, 0.8, () => { for (let n = -4; n < 6; n++) S.townhouse(-60 + n * 62, 214, 54, 50 + RN[n + 9] * 40, n + 9, { night: 1, lit: f < 0.5 + n * 0.04 && n % 2 ? 1 : 0 }); });
      lens(v, 1, () => { flat(212, '#33203f'); poly([[-1500, 236], [380, 226], [1900, 210], [1900, 250], [380, 250], [-1500, 276]], '#6a4a5e'); glow(420, 200, 60, 0.9 * f, '255,240,200'); siddhartha(410, 190, now, { r: 15 * ramp(f, 0, 0.2), bright: 1.5, cool: 1 });
        // 上面垂下来的一只大手，手指上的红线拴着每个人
        put(168, -14, 1, () => { box(-26, -90, 54, 80, '#4a2350', 6); limb([[-26, -12], [28, -12]], '#f2a0a8', 6); shape('#7a5a72', () => { g.moveTo(-24, -10); g.lineTo(26, -10); g.quadraticCurveTo(38, 12, 24, 26); g.lineTo(-22, 26); g.quadraticCurveTo(-34, 10, -24, -10); }); for (let n = 0; n < 5; n++) limb([[-21 + n * 11, 22], [-25 + n * 12.5, 40 + (n % 2) * 4], [-22 + n * 12, 54 - Math.abs(n - 2) * 3]], '#7a5a72', 9); });
        for (let n = 0; n < 15; n++) { const cut = ramp(f, 0.05 + n * 0.035, 0.18 + n * 0.035), x0 = 330 - n * 28, x = lerp(x0, 520, ramp(f, 0.12 + n * 0.035, 0.52 + n * 0.035)), y = 238 + (n % 3) * 9, hx = 146 + (n % 5) * 12, w = Math.sin(now * 2 + n); if (x < 505) mini(x, y - Math.abs(Math.sin(now * 6 + n)) * 2 * (cut > 0.5 ? 1 : 0), 1.15, n, 0); const ey = lerp(y - 26, 66, cut); if (cut >= 0.9) curve('#e0607a', 1.6, () => { g.moveTo(hx, 40); g.quadraticCurveTo(hx + w * 3, 62, hx + w * 5, 76 + (n % 4) * 9); }); else curve('#e0607a', 1.6, () => { g.moveTo(hx, 40); g.quadraticCurveTo((hx + x0) / 2 + w * 3, 130 - cut * 50, cut > 0.02 ? hx + (x0 - hx) * (1 - cut) * 0.8 : x, ey); }); } });
    },
    /** 涨水冲堤 */
    flood({ s, now, p }) {
      const v = cam(p, now), k = p.k, b = ramp(k, 0.45, 0.8); sky('dark', v, now, { sun: [96, 20, 0.01], hills: ['#2a1f44', '#33284c'], y: 170 });
      lens(v, 1, () => { flat(236, '#4a4a56'); for (let n = 0; n < 9; n++) S.tree(250 + n * 44, 246, 0.45 + RN[n] * 0.2, '#3a5a5e', '#2c474e'); for (const [x, q] of [[292, 0.6], [352, 0.5]]) S.hut(x, 262, q, 1 - b);
        const top = lerp(196, 148, ramp(k, 0, 0.5));
        if (b > 0.02) { shape('#33507e', () => { g.moveTo(180, top + 8); g.quadraticCurveTo(240 + 40 * b, top + 6, 230 + 140 * b, 236); g.quadraticCurveTo(320 + 120 * b, 244, 260 + 330 * b, 268 + 20 * b); g.lineTo(180, 420); }); for (let n = 0; n < 26; n++) { const u = u1(now * 0.9 + RN[n]); oval(196 + u * 190 * b, top + 14 + u * u * 90 - Math.sin(u * Math.PI) * 26, 5 * (1 - u) + 2, 4 * (1 - u) + 1.6, 'rgba(220,232,250,.85)'); } }
        for (let r = 0; r < 4; r++) shape(['#33507e', '#2b4470', '#243a62', '#1e3054'][r], () => { const y = top + r * 17; g.moveTo(-1500, y); for (let x = -1500; x < 186; x += 30) g.quadraticCurveTo(x + 15, y - 9 + Math.sin(now * 3 + x * 0.05 + r) * 6, x + 30, y); g.lineTo(190, y + 8); g.quadraticCurveTo(190 + b * (70 - r * 8), y + 20, 190 + b * (190 - r * 22), 420); g.lineTo(-1500, 420); });
        for (let r = 0; r < 6; r++) for (let n = 0; n < 3; n++) { const q = b * (1.2 - r * 0.16), i = r * 3 + n, x = 178 + n * 20 + (r % 2) * 8, y = 244 - r * 18; put(x + q * (50 + RN[i] * 120), y + q * (RN[i + 9] * 60 - 30) + q * q * 40, 1, () => box(-11, -9, 22, 18, i % 2 ? '#8a7468' : '#776258', 4), q * (RN[i + 5] - 0.3) * 4); } });
    },
    /** 魔罗站在树前 */
    meet({ s, now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'mx', 3), kq = p.kids, sh = p.shot; night(v, now, p.turn * 0.4);
      lens(v, 1, () => {
        seat(200, now); const on = p.mx < 470;
        if (on) { const back = 372, front = 262; if (kq > 0.02 || p.mx < 470) KIDS.forEach((w, n) => { const a = p.mx + 44 + n * 24, b = front + n * 21, x = lerp(a, b, kq), y = 240 + (kq > 0.3 ? 12 : 0) + (n % 2) * 6, mv = go || moving(p, B, 'kids', 0.04); person(w, x, y, { k: 0.92, face: -1, step: mv ? now * 5 + n : null, h1: kq > 0.7 && n < 3 ? [28, -66 + Math.sin(now * 1.8 + n) * 5] : [13, -46], h2: kq > 0.7 && n < 3 ? [20, -80 + Math.sin(now * 1.5 + n) * 5] : undefined, nod: p.slump * 0.35, lean: 0.04 }); });
          mara(p.mx + kq * 34, kq > 0.3 ? 236 : 242, now, { face: p.turn > 0.5 ? 1 : -1, talk: p.talk, draw: p.draw, slump: p.slump, step: go ? now * 5 : null, arrow: sh < 0.05, order: p.turn }); }
        if (sh > 0.02) { const u = ramp(sh, 0.05, 0.62), x = lerp(306, 200, u), y = lerp(166, 202, u); if (u < 1) flowerArrow(x, y, 1.15, -0.32, 1 - ramp(u, 0.85, 1)); else for (let n = 0; n < 7; n++) { const q = ramp(sh, 0.62, 1); petal(200 + (n - 3) * 13 * q + Math.sin(now + n) * 2, lerp(204, 246, q * (0.7 + RN[n] * 0.3)), 0.8, now * 0.4 + n, COL[n % 3]); } }
      });
    },
    /** 军队来了，围住那棵树 */
    horde({ now, p, B }) {
      const v = cam(p, now), nr = p.near, st = p.storm, off = (1 - nr) * 620, go = moving(p, B, 'near', 0.02) ? 1 : 0; night(v, now, Math.max(st, nr * 0.35)); bolt(v, now, st);
      lens(v, 0.8, () => { const a = ramp(nr, 0, 0.3); if (a > 0.01) { for (const d of [-1, 1]) { const x0 = d > 0 ? 265 + off * 0.5 : -640 - off * 0.5, x1 = d > 0 ? 1040 + off * 0.5 : 135 - off * 0.5; shades(x0, x1, 222, 26, 1.15, now, '#22132f', d > 0 ? 0 : 60); shades(x0, x1, 232, 22, 1.3, now, '#2e1a3c', d > 0 ? 120 : 160); } } });
      lens(v, 1, () => {
        const q = ramp(nr, 0.1, 0.9); if (q > 0.02) for (let n = 0; n < 5; n++) S.banner([-120, 30, 330, 420, 520][n] + (n < 2 ? -off : off), 236, 116 + RN[n] * 24, '#7a2f4f', now);
        seat(200, now, 1.6, 1.02, st < 0.5);
        for (const [w, x, y, k, o] of [...RING].sort((a, b) => a[2] - b[2])) { const L = x < 200, X = x + (L ? -off : off); if (Math.abs(X - 200) > 900) continue; fiend(w, X, y, k, now, { ...o, face: L ? 1 : -1, go }); }
        // 树梢上走的、空中翻跟头的
        if (nr > 0.6) { const t = u1(now * 0.05), a = ramp(nr, 0.6, 1); fiend('cat', lerp(120, 280, 0.5 - 0.5 * Math.cos(t * TAU)), 26 - Math.sin(t * TAU) * 4 + (1 - a) * -200, 0.42, now, { i: 4, go: 1, up: 0.8, face: t < 0.5 ? 1 : -1 }); for (let n = 0; n < 3; n++) { const c = now * (0.7 + n * 0.12) + n * 2, x = [330, 60, 420][n] + Math.cos(c) * 34, y = [40, 24, 96][n] + Math.sin(c) * 20 - (1 - a) * 260; curve('rgba(190,160,220,.35)', 8, () => { g.arc([330, 60, 420][n], [40, 24, 96][n] - 20, 36, c - 1.4, c); }); fiend(['fish', 'ram', 'boar'][n], x, y, 0.5, now, { i: n * 2 + 1, up: 0.9, jaw: 1, rot: c }); } }
      });
      if (st > 0.02) lens(v, 1, () => wind(now, st));
    },
    sea({ now, p }) {
      const v = cam(p, now); wash(['#0a0718', '#1f1230', '#4a2340'], -140, 170); lens(v, 0.3, () => { for (let n = 0; n < 12; n++) oval(-300 + n * 90, -8 + RN[n] * 40, 90, 28, 'rgba(34,20,50,.9)'); }); bolt(v, now + 1.2, 1);
      const C = ['#3a4a76', '#2f3d68', '#25315a', '#1b254a']; for (let r = 0; r < 4; r++) lens(v, 0.6 + r * 0.15, () => { const y = 150 + r * 34, A = 26 - r * 2, f = (x) => y + Math.sin(x * 0.021 + now * 1.5 + r * 1.9) * A + Math.sin(x * 0.05 - now * 2 + r) * 6; const pts = [[-1500, 1000]]; for (let x = -1500; x <= 1900; x += 14) pts.push([x, f(x)]); pts.push([1900, 1000]); poly(pts, C[r]); for (let x = -520; x < 900; x += 14) if (f(x) < y - A * 0.45) { limb([[x, f(x) + 2], [x + 14, f(x + 14) + 2]], 'rgba(230,238,250,.85)', 5); if (((x / 14) | 0) % 3 === 0) { limb([[x, f(x) + 10], [x + 10, f(x + 10) + 14]], 'rgba(200,214,240,.45)', 2.4); const u = u1(now * 0.7 + RN[Math.abs(x) % 300]); oval(x - u * 26, f(x) - 4 - Math.sin(u * Math.PI) * 24, 2.6 * (1 - u * 0.5), 2.6 * (1 - u * 0.5), `rgba(230,238,250,${0.9 * (1 - u)})`); } } });
    },
    /** 托着大地的龙 */
    below({ now, p }) {
      const v = cam(p, now), r = p.rage; wash(['#160c26', '#2a1636', '#3a1c34'], -100, 200);
      lens(v, 1, () => { box(-1600, -400, 3600, 480, '#1a1030'); siddhartha(200, 52, now, { r: 8, bright: 1.4, cool: 1 }); shades(-260, 150, 82, 18, 0.7, now, '#3a2247'); shades(250, 680, 82, 18, 0.7, now, '#3a2247', 40); put(200, 82, 0.4, () => S.tree(0, 0, 1.5, '#3f7470', '#2f5a5e'));
        flat(80, '#4f342f'); box(-1600, 80, 3600, 8, '#5a6a4c'); for (let n = 0; n < 34; n++) oval(-400 + RN[n] * 1200, 100 + RN[n + 40] * 34, 9, 5, n % 2 ? '#5f4038' : '#432b2c'); shape('#1f1428', () => { g.moveTo(-1500, 150); for (let x = -1500; x < 1900; x += 60) g.quadraticCurveTo(x + 30, 134 + RN[Math.abs(x) % 300] * 12, x + 60, 150); g.lineTo(1900, 900); g.lineTo(-1500, 900); });
        const nag = (x, f, c, d, i) => put(x, 262, 1.15, () => { const sw = Math.sin(now * 1.4 + i) * 3; for (const [y, w] of [[8, 62], [-4, 54], [-15, 44]]) { oval(0, y, w, 11, y === -4 ? c : d); for (let n = -3; n <= 3; n++) oval((n * w) / 4, y + 3, 4, 2.6, '#f0c868'); } curve(c, 21, () => { g.moveTo(0, -20); g.bezierCurveTo(34, -40, -14, -56, 6 + sw, -86); }); curve('#f0c868', 6, () => { g.moveTo(3, -20); g.bezierCurveTo(38, -40, -8, -56, 11 + sw, -80); });
          put(8 + sw, -92, 1, () => { shape(d, () => { g.moveTo(0, 32); g.bezierCurveTo(-36, 16, -32, -24, -4, -22); g.bezierCurveTo(22, -26, 34, 14, 0, 32); }); const j = r * 0.42; put(6, -6, 1, () => { shape('#5a1226', () => { g.moveTo(-6, 2); g.lineTo(26, -8); g.lineTo(24, 14 * r + 2); }); shape(c, () => { g.moveTo(-14, 4); g.quadraticCurveTo(-12, -15, 8, -14); g.quadraticCurveTo(27, -13, 28, -5); g.quadraticCurveTo(14, 2, -14, 4); }); fang(20, -4, 9 * r + 1); fang(13, -2, 6 * r + 1); eye(8, -8, 2.8); }, -j); put(2, 0, 1, () => shape(c, () => { g.moveTo(-10, -2); g.quadraticCurveTo(12, 2, 27, 0); g.quadraticCurveTo(14, 13, -8, 8); }), j); poly([[-6, -20], [0, -34], [6, -20]], '#f0c868'); if (r > 0.4) for (let n = 0; n < 3; n++) { const u = u1(now * 0.8 + n / 3); oval(34 + u * 26, -4 - u * 16, 3 + u * 6, 2 + u * 4, `rgba(220,210,236,${0.4 * (1 - u)})`); } }, -0.35); }, 0, f);
        nag(96, 1, '#3a979c', '#2b777c', 0); nag(306, -1, '#6f9f5a', '#4f7a40', 1.5); nag(-70, 1, '#8a62a8', '#6c4a88', 3); nag(470, -1, '#c9803a', '#a5622a', 4); for (let n = 0; n < 16; n++) { const u = u1(now * 0.5 + RN[n]); oval(-60 + RN[n + 20] * 520, 142 + u * 130, 2.6, 3, `rgba(150,110,90,${1 - u})`); } });
    },
    /** 最高的天上，往下看 */
    above({ now, p }) {
      const v = cam(p, now); wash(['#22306e', '#5a6ab0', '#c0b4d8', '#f0d8d0'], -120, 220); lens(v, 0.2, () => S.stars(0.8, now));
      lens(v, 1, () => { box(-1600, 216, 3600, 900, '#1f1234'); bodhi(200, 262, 0.26, now, { night: 1, leaves: 0, a: 0.6 }); siddhartha(200, 255, now, { r: 4.4, cool: 1, bright: 1.5 }); for (const d of [-1, 1]) shades(200 + d * 26, 200 + d * 110, 264, 9, 0.3, now, '#4a2a52', d > 0 ? 0 : 20);
        for (const [x, y, w] of [[26, 236, 104], [374, 238, 108], [200, 312, 180], [-120, 262, 150], [530, 262, 150], [90, 288, 80], [322, 290, 84]]) { oval(x, y + Math.sin(now * 0.5 + x) * 2, w, 24, '#e6def2'); oval(x + w * 0.3, y - 14, w * 0.5, 18, '#f3ecf8'); oval(x - w * 0.35, y - 9, w * 0.4, 15, '#f3ecf8'); }
        devas(110, 150, 1, now, 4, 52); devas(300, 158, 1, now + 3, 4, 50); devas(204, 92, 0.9, now + 1, 5, 58); });
    },
    /** 狮子坐在牛群中间 */
    lion({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'dusk' });
      const cow = (x, y, k, f, i) => put(x, y, k, () => { const c = ['#6d5468', '#83667a', '#5c4860'][i % 3], d = '#4a3a52', b = Math.sin(now * 2 + i * 2) * 2; for (const u of [-24, -15, 15, 24]) limb([[u, -26], [u + (u > 0 ? 3 : 0), 0]], d, 6); box(-32, -56, 62, 32, c, 13); limb([[24, -48], [40, -42 + b]], c, 16); oval(46, -38 + b, 13, 9, c, 0.5); curve('#e8dcc6', 4, () => { g.moveTo(37, -48 + b); g.quadraticCurveTo(36, -64 + b, 48, -64 + b); }); oval(45, -41 + b, 1.6, 1.6, '#1f1424'); limb([[-32, -48], [-40, -28]], d, 3); oval(-41, -26, 3, 5, d); }, 0, f);
      lens(v, 1, () => { oval(200, 244, 130, 12, '#b0a06a'); [[70, 230, 0.86, 1, 0], [330, 230, 0.86, -1, 1], [24, 250, 1, 1, 2], [382, 252, 1, -1, 0], [-60, 240, 1, 1, 1], [470, 242, 1, -1, 2], [110, 268, 0.96, 1, 1], [300, 270, 0.96, -1, 2]].forEach(([x, y, k, f, i], n) => cow(x, y, k, f, i + n));
        glow(200, 196, 90, 0.7, '255,220,140'); put(196, 246, 1.35, () => { curve('#c98a3c', 4, () => { g.moveTo(-26, -6); g.quadraticCurveTo(-46, -4, -44, -18 + Math.sin(now) * 3); }); shape('#d99a4a', () => { g.moveTo(-28, 0); g.quadraticCurveTo(-32, -30, -4, -44); g.lineTo(14, -44); g.quadraticCurveTo(22, -20, 20, 0); }); oval(-18, -9, 14, 10, '#c98a3c'); limb([[10, -34], [13, -3], [20, -3]], '#d99a4a', 9); limb([[0, -30], [2, -3], [8, -3]], '#c98a3c', 8); for (let n = 0; n < 15; n++) { const t = (n / 15) * TAU; oval(7 + Math.cos(t) * 17, -58 + Math.sin(t) * 19, 8.6, 8.6, n % 2 ? '#8a4a26' : '#a85f2c'); } oval(10, -58, 13, 14, '#e0a85a'); oval(19, -53, 7, 6, '#f3d8a0'); poly([[20, -58], [27, -57], [23, -53]], '#3a2228'); limb([[18, -49], [24, -50]], '#3a2228', 1.4); oval(13, -62, 1.7, 1.9, '#3a2228'); oval(2, -70, 4, 4, '#c98a3c'); }); });
    },
    /** 打过来的东西，一样一样停在半路。ev 第几样；前面的留在原地 */
    fight({ s, now, p, B }) {
      const v = cam(p, now), ev = B.p.ev, T = 124, at = (n) => (ev > n ? 99 : ev === n ? s : -1), past = (n) => ev > n; night(v, now, 1); if (ev === 10 || ev === 15) bolt(v, now, 1);
      lens(v, 0.8, () => { shades(-560, 60, 224, 22, 1.2, now, '#22132f', 30); shades(250, 1000, 224, 26, 1.25, now, '#22132f'); shades(270, 1000, 234, 22, 1.4, now, '#2e1a3c', 90); });
      lens(v, 1, () => {
        seat(T, now, 1.65, 1.02, 0); const pet = ev >= 7 ? 1 : 0;
        // 花瓣铺地
        if (pet) { const a = ev > 7 ? 1 : ramp(s, 1.5, 6); for (let n = 0; n < 60 * a; n++) petal(T - 130 + RN[n + 210] * 290, 238 + RN[n + 280] * 24, 0.8, RN[n] * 6, COL[n % 3]); }
        // 4 停在空中的石头、斧头、树
        const t4 = at(4); if (t4 >= 0) { const H = [[46, 62, 'axe'], [92, 34, 'rock'], [142, 58, 'axe'], [186, 30, 'tree'], [214, 78, 'rock'], [16, 100, 'rock'], [250, 44, 'axe'], [172, 96, 'rock']]; const drop = past(4) ? 1 : ramp(t4, 0.3, 2); fade(ev > 9 ? 0.75 : 1, () => H.forEach(([x, y, w], n) => put(x, lerp(-130 - n * 12, y, 1 - (1 - drop) ** 2), 1, () => { const c = ['#e88a66', '#c97a9a', '#f0b86a', '#a87ab8'][n % 4]; glow(0, 0, 26, 0.5 * drop, '255,170,130'); if (w === 'axe') { limb([[0, 18], [0, -14]], '#7a5444', 4.4); poly([[0, -18], [16, -24], [20, -9], [13, 2], [0, -3]], c); } else if (w === 'rock') poly([[-15, 6], [-12, -8], [0, -14], [13, -7], [15, 5], [2, 12]], c); else { limb([[0, 26], [0, -10]], '#7a5444', 6); oval(0, -20, 19, 17, c); } }, n * 0.9 + (past(4) ? 0 : (1 - drop) * 3)))); if (ev <= 6) for (const [x, y, w, i] of [[70, -22, 'fish', 6], [170, -40, 'cat', 5], [250, -18, 'boar', 2]]) fiend(w, x + Math.sin(now + i) * 8, y + Math.sin(now * 1.6 + i) * 6, 0.6, now, { i, up: ev === 4 && s < 1.2 ? 1 : 0.3, jaw: 1 }); }
        // 5 山那么大的火草堆
        const t5 = at(5); if (t5 >= 0 && !past(5)) { const d = ramp(t5, 0, 2.6), y = lerp(-190, 10, d); if (t5 < 2.6) { shape('#a8502a', () => { g.moveTo(T - 92, y + 30); g.quadraticCurveTo(T - 50, y - 20, T - 24, y - 84); g.quadraticCurveTo(T, y - 104, T + 26, y - 78); g.quadraticCurveTo(T + 56, y - 14, T + 94, y + 30); g.quadraticCurveTo(T, y + 56, T - 92, y + 30); }); for (let n = 0; n < 22; n++) limb([[T - 72 + RN[n] * 144, y + 26 - RN[n + 30] * 60], [T - 78 + RN[n] * 156, y + 40 - RN[n + 30] * 60]], n % 2 ? '#e0a050' : '#c97838', 3); for (let n = 0; n < 5; n++) blaze(T - 64 + n * 32, y - 10 - (2 - Math.abs(n - 2)) * 32, 30, 48, now + n); } else { const b = ramp(t5, 2.6, 5.6); for (let n = 0; n < 100; n++) { const a = RN[n] * TAU, r = (30 + RN[n + 100] * 190) * (1 - (1 - b) ** 2); oval(T + Math.cos(a) * r, 0 + Math.sin(a) * r * 0.7 + b * b * 60, 5 * (1 - b * 0.7), 3.4 * (1 - b * 0.7), n % 3 ? `rgba(255,170,80,${1 - b * 0.85})` : `rgba(255,226,150,${1 - b * 0.85})`); } glow(T, 0, 190, 0.8 * (1 - b), '255,190,110'); } }
        // 6 炭火雨 → 7 莲花瓣
        const t6 = at(6); if (t6 >= 0 && ev <= 7) { const X = 306, Y = ev === 6 ? lerp(90, 44, ramp(s, 0, 2)) : 44; if (ev === 6 || s < 3) { glow(X, Y - 36, 120, 0.9, '255,140,60'); fiend('flame', X, Y, 0.92, now, { i: 0, up: 0.95, jaw: 1, face: -1 }); } const line = ev === 6 ? 300 : lerp(150, 20, ramp(s, 0, 4)); for (let n = 0; n < 90; n++) { const sp = 0.34 + RN[n + 20] * 0.2, u = u1(RN[n] + now * sp), y = -70 + u * 320, x = T - 150 + RN[n + 110] * 330 - u * 20; if (ev === 6 && y > -70 + ramp(s, 0.8, 3) * 260) continue; if (y < line) { limb([[x + 2, y - 15], [x, y]], 'rgba(255,130,50,.55)', 3); oval(x, y, 3.6, 3.6, '#ffc060'); } else petal(x + Math.sin(now * 2 + n) * 6, y, 1.15, now * 1.4 + n, COL[n % 3]); } }
        // 1 伸着舌头凑过来的
        const t1 = at(1); if (t1 >= 0) { const inn = past(1) ? 1 - ramp(ev === 2 ? s : 9, 0, 1.6) : ramp(t1, 0, 1.4), hop = ev === 1 ? Math.abs(Math.sin(now * 5)) * 7 : 0; [['tiger', 196, 3], ['boar', 252, 2], ['cat', 44, 5]].forEach(([w, x, i], n) => { const L = x < T, h = L ? -160 : 600 + n * 46; fiend(w, lerp(h, x, inn), 248 - hop * (n % 2 ? 1 : 0.6), n === 2 ? 0.76 : 1, now + n, { i, face: L ? 1 : -1, up: 0.9, jaw: 1, tongue: ev < 3 ? 1 : 0, lean: 0.18, go: inn > 0.05 && inn < 0.95 ? 1 : 0 }); }); }
        // 2 举着铁锤僵住的
        const t2 = at(2); if (t2 >= 0 && ev < 13) { const inn = past(2) ? 1 : ramp(t2, 0, 1.4), fr = t2 > 2, x = lerp(360, 248, inn), tr = ev === 2 && fr ? Math.sin(now * 40) * 0.6 : 0; if (fr) glow(x - 42, 122, 40, 0.5, '190,220,255'); fiend('bear', x + tr, 246, 1.06, now, { i: 1, w: 'mace', up: fr ? 1 : ramp(t2, 0.8, 2), face: -1, still: fr ? 1 : 0, go: inn < 0.95 ? 1 : 0, jaw: 1 }); }
        // 3 连人带石头倒下的
        const t3 = at(3); if (t3 >= 0 && ev < 6) [[318, 'elephant', 4, 0], [384, 'ram', 7, 0.5]].forEach(([x, w, i, dl], n) => { const inn = ramp(t3, dl, dl + 1.4), f = past(3) ? 1 : ramp(t3, 2.4 + dl, 3.1 + dl), r = f * f * 1.45; put(lerp(x + 90, x, inn), 248, 1, () => { fiend(w, 0, 0, 1, now, { i, up: 1, face: -1, go: inn < 0.95 ? 1 : 0, still: f > 0.9 ? 1 : 0 }); if (n) { limb([[-38, -112], [40, -120]], '#6d4a3c', 9); oval(-52, -116, 26, 20, '#3f7470'); oval(-66, -106, 18, 15, '#2f5a5e'); } else poly([[-46, -110], [-40, -146], [-6, -160], [32, -146], [42, -112], [2, -100]], '#8a7f92'); }, r); if (f > 0.9 && f < 1.01 && ev === 3) for (let q = 0; q < 6; q++) oval(x + 30 + q * 18, 246 - (s % 3) * 4, 12, 6, `rgba(190,170,200,${Math.max(0, 0.4 - (s - 3) * 0.12)})`); });
        // 8/9 吐出来的蛇
        const t9 = at(9); if (t9 >= 0 && !past(9)) { if (ev === 9) fiend('fish', 300, 250, 1.02, now, { i: 6, jaw: 1.6, up: 0.4, face: -1, lean: 0.2 }); for (let n = 0; n < 5; n++) { const q = past(9) ? 1 : ramp(t9, n * 0.25, 2.2 + n * 0.25), x = lerp(276, 162 + n * 17, q), y = 236 + n * 6, w = q < 1 ? now * 8 : 2, c = n % 2 ? '#7fae4c' : '#8a5a9a'; curve(c, 6, () => { g.moveTo(x, y); for (let m = 1; m < 6; m++) g.quadraticCurveTo(x + m * 9 - 4, y + Math.sin(w + m * 1.6 + n) * 6, x + m * 9, y); }); oval(x - 4, y - 2, 7, 4.8, c); oval(x - 6, y - 3.4, 1.1, 1.1, '#1f1424'); if (q >= 1) glow(x, y, 15, 0.35, '190,220,255'); } }
        // 10 乌云下石头，落下来是花
        const t10 = at(10); if (t10 >= 0 && !past(10)) { for (let n = 0; n < 5; n++) { const x = 0 + n * 74 + Math.sin(now * 0.7 + n) * 6, y = -46 + (n % 2) * 16; oval(x, y, 58, 28, '#3a2a4e'); oval(x - 24, y - 14, 34, 22, '#4a3862'); oval(x + 22, y - 12, 32, 20, '#443258'); if (n % 2 === 0) { eye(x - 9, y - 2, 4.6); put(x + 16, y - 2, 1, () => eye(0, 0, 4.6), 0, -1); shape('#1a0c24', () => { g.moveTo(x - 14, y + 10); g.quadraticCurveTo(x + 4, y + 4, x + 22, y + 10); g.quadraticCurveTo(x + 4, y + 26, x - 14, y + 10); }); } } for (let n = 0; n < 70; n++) { const u = u1(RN[n + 7] + now * (0.36 + RN[n] * 0.16)), x = -30 + RN[n + 90] * 350, y = -30 + u * 280; if (y > -30 + ramp(s, 0, 2) * 280) continue; if (y < 74) poly([[x - 7, y + 3], [x - 4, y - 6], [x + 5, y - 6], [x + 8, y + 2], [x, y + 7]], n % 2 ? '#a89cb0' : '#857a92'); else { const c = ['#ffd6dc', '#fff4e6', '#f7c36a'][n % 3]; for (let r = 0; r < 5; r++) { const a = (r / 5) * TAU + now + n; oval(x + Math.cos(a) * 3.8, y + Math.sin(a) * 3.8, 3.1, 3.1, c); } oval(x, y, 2.2, 2.2, '#e8a23c'); } } }
        // 11 箭在弓上烧起来
        const t11 = at(11); if (t11 >= 0 && !past(11)) { fiend('horse', 364, 250, 1.06, now, { i: 4, face: -1, up: 0.42, jaw: t11 > 2 ? 1 : 0, lean: -0.1 }); put(326, 176, 1, () => { curve('#8a5a34', 5, () => { g.moveTo(12, -46); g.quadraticCurveTo(-18, 0, 12, 46); }); limb([[12, -46], [34, 0], [12, 46]], '#f3ead9', 1.4); limb([[-22, 0], [34, 0]], '#c8a070', 3); poly([[-32, 0], [-20, -5], [-20, 5]], '#c8ccd8'); if (t11 > 1.2) { const q = ramp(t11, 1.2, 2.6); glow(6, -8, 60, 0.55 * q, '255,160,80'); for (let n = 3; n >= 0; n--) for (const [k, c] of [[1, '#e8602c'], [0.66, '#f59a3a'], [0.36, '#ffe19a']]) { const h = [44, 30, 19, 11][n] * q * k * (0.85 + 0.15 * Math.sin(now * 8 + n * 2)), x = -24 + n * 11, w = [12, 9, 7, 5][n] * k; shape(c, () => { g.moveTo(x - w, 3); g.quadraticCurveTo(x - w * 0.8, -h * 0.5, x + Math.sin(now * 6 + n) * 3, -h); g.quadraticCurveTo(x + w * 0.9, -h * 0.45, x + w, 3); }); } } }); }
        // 12 停在空中的五支箭
        const t12 = at(12); if (t12 >= 0 && !past(12)) { if (ev === 12) fiend('three', 316, 250, 1.06, now, { i: 5, face: -1, up: 0.6, jaw: 1 }); for (let n = 0; n < 5; n++) { const q = past(12) ? 1 : 1 - (1 - ramp(t12, 0.4, 1.6)) ** 3, x = lerp(300, 168 + Math.abs(n - 2) * 9, q), y = 160 + n * 18; if (q >= 1) glow(x, y, 16, 0.5, '190,220,255'); limb([[x + 6, y], [x + 40, y]], '#c8a070', 2.4); poly([[x - 5, y], [x + 7, y - 4], [x + 7, y + 4]], '#d8dce8'); for (const d of [-1, 1]) limb([[x + 38, y], [x + 45, y + d * 5]], '#e0607a', 2.2); } }
        // 13 云时黑
        const t13 = at(13); if (t13 >= 0 && !past(13)) { const c = now * 1.7, x = 232 + Math.sin(c) * 40, f = Math.cos(c) > 0 ? 1 : -1; glow(x, 190, 70, 0.3, '150,110,210'); person('kali', x, 250 + Math.sin(c * 2) * 5, { k: 1.08, face: f, step: now * 6, lean: 0.12 * Math.sin(now * 2.6), nod: 0.2 * Math.sin(now * 2), h1: [26, -62 + Math.sin(now * 3) * 5], h2: [-20, -74 + Math.sin(now * 2.4) * 8] }); put(x + f * 30, 250 - 70 + Math.sin(now * 3) * 5, 1, () => { shape('#efe6d2', () => { g.moveTo(-12, -4); g.quadraticCurveTo(-11, 10, 0, 10); g.quadraticCurveTo(11, 10, 12, -4); }); oval(0, -4, 12, 3.6, '#5a3a5a'); oval(-4, 3, 2.4, 2.8, '#4a3448'); oval(5, 3, 2.4, 2.8, '#4a3448'); }); for (let n = 0; n < 5; n++) oval(x - f * (10 + n * 13), 250 + Math.sin(c * 2 - n * 0.5) * 5, 4, 1.8, `rgba(200,180,230,${0.5 - n * 0.08})`); }
        // 14 眼睛冒火，看不见他
        const t14 = at(14); if (t14 >= 0 && !past(14)) { const a = -0.62 + Math.sin(now * 1.3) * 0.42, ex = 262, ey = 150; for (const d of [-0.07, 0, 0.07]) { const L = 210; poly([[ex, ey - 2], [ex + Math.cos(Math.PI + a + d) * L, ey + Math.sin(Math.PI + a + d) * L - 7], [ex + Math.cos(Math.PI + a + d) * L, ey + Math.sin(Math.PI + a + d) * L + 7], [ex, ey + 2]], d ? 'rgba(255,120,50,.35)' : 'rgba(255,210,110,.65)'); } fiend('eye', 278, 250, 1.12, now, { i: 0, face: -1, up: 0.1, jaw: 0.6 }); glow(ex, ey, 34, 0.9, '255,150,60'); }
        // 15 吼
        const t15 = at(15); if (t15 >= 0 && !past(15)) { [[236, 1.1], [300, 1.2], [20, 1.05], [364, 1.1]].forEach(([x, k], n) => { fiend('lion', x, 250 + (n % 2) * 6, k, now, { i: 3, face: x < T ? 1 : -1, up: 0.3, jaw: 1.7, lean: -0.32 }); }); for (let n = 0; n < 4; n++) { const u = u1(s * 0.24 + n * 0.21); S.deer(-10 - u * 330 - n * 22, 262, 0.95, now, -1); oval(-10 - u * 330, 262, 10, 3, 'rgba(180,160,190,.3)'); } for (let n = 0; n < 16; n++) { const a = RN[n] * TAU, r = 40 + u1(now * 0.2 + RN[n + 20]) * 260, x = T + Math.cos(a) * r, y = 60 + Math.sin(a) * r * 0.5, w = Math.sin(now * 12 + n) * 6; limb([[x - 9, y - w], [x, y], [x + 9, y - w]], '#c0b0d0', 2.6); } }
        // 魔罗在后面指挥
        const low = p.low; poly([[380, 262], [406, 236], [500, 230], [570, 262]], '#33243f'); mara(458, 236, now, { slump: low, order: p.order, nod: -0.05 }); if (low > 0.3) kids(494, 246, 0.9, now, { nod: 0.4 });
      });
      lens(v, 1, () => wind(now, 0.6, 8));
    },
    /** 金翅鸟听见乌鸦叫 */
    crag({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [92, 120, 22], hills: ['#8a5a80', '#6f4872'], y: 226 }); lens(v, 0.6, () => flat(236, '#5a4260'));
      lens(v, 1, () => { poly([[60, 420], [130, 250], [152, 214], [250, 206], [286, 262], [340, 420]], '#6a5468'); poly([[196, 420], [210, 208], [250, 206], [286, 262], [340, 420]], '#554257');
        glow(200, 140, 120, 0.7, '255,206,120'); put(200, 212, 1.5, () => { for (const u of [-8, 6]) limb([[u, -10], [u, 0], [u + 7, 1]], '#e8a23c', 4); for (let n = 0; n < 4; n++) poly([[-12 - n * 4, -30], [-26 - n * 5, 2 + n * 3], [-14 - n * 3, 2 + n * 2]], n % 2 ? '#c9803a' : '#a8602a'); shape('#e0a040', () => { g.moveTo(-18, -14); g.quadraticCurveTo(-28, -50, 0, -66); g.quadraticCurveTo(22, -60, 20, -26); g.quadraticCurveTo(12, -6, -18, -14); }); shape('#b8702c', () => { g.moveTo(-4, -54); g.quadraticCurveTo(-34, -40, -30, 6); g.quadraticCurveTo(-10, -4, 6, -28); }); for (let n = 0; n < 4; n++) limb([[-24 + n * 7, -4 - n * 7], [-14 + n * 6, -26 - n * 6]], '#8f5220', 2); for (let n = 0; n < 6; n++) oval(8 + (n % 3) * 5, -40 + ((n / 3) | 0) * 9, 2.4, 3, '#f7d58a'); oval(10, -72, 14, 14, '#f6e6c0'); poly([[0, -82], [-9, -96], [8, -86]], '#f0b451'); shape('#e8a23c', () => { g.moveTo(20, -78); g.quadraticCurveTo(36, -76, 32, -62); g.quadraticCurveTo(26, -68, 20, -66); }); oval(14, -75, 2.2, 2.4, '#2a1a20'); limb([[9, -80], [20, -78]], '#a8602a', 2.4); });
        for (let n = 0; n < 7; n++) { const x = [52, 96, 316, 356, 30, 340, 286][n] + Math.sin(now * 1.2 + n) * 9, y = [96, 60, 72, 118, 150, 168, 38][n] + Math.cos(now * 1.5 + n) * 6, w = Math.sin(now * 10 + n * 2), f = x < 200 ? 1 : -1, c = '#2a1c34'; put(x, y, 0.95, () => { poly([[-8, 2], [-20, 0], [-18, 7]], c); oval(0, 2, 10, 6, c); oval(10, -3, 5.4, 5, c); const o = Math.max(0, Math.sin(now * 7 + n)) * 3; poly([[14, -5], [23, -4 - o], [14, -2]], '#5a4a5c'); poly([[14, -2], [21, -1 + o], [13, 0]], '#5a4a5c'); shape('#3a2847', () => { g.moveTo(-5, 1); g.quadraticCurveTo(-4, -9 - 14 * w, -13, -10 - 20 * w); g.quadraticCurveTo(6, -8 - 12 * w, 6, 0); }); oval(11, -4, 1, 1, '#ffb84a'); }, 0, f); } });
    },
    /** 空中的声音：看不见是谁，只有云开了一道缝 */
    voice({ now, p }) {
      const v = cam(p, now), o = p.on; night(v, now, 1); lens(v, 0.8, () => { shades(-560, 90, 226, 24, 1.2, now * (1 - o), '#22132f', 30); shades(290, 1000, 226, 26, 1.25, now * (1 - o), '#22132f'); });
      lens(v, 1, () => { glow(240, -40, 210, 0.95 * o, '214,232,255'); poly([[222, -70], [262, -70], [420, 236], [60, 236]], `rgba(214,232,255,${0.13 * o})`); poly([[232, -70], [252, -70], [340, 236], [140, 236]], `rgba(224,238,255,${0.13 * o})`); for (let n = 0; n < 20; n++) { const u = u1(now * 0.07 + RN[n]); oval(240 + (RN[n + 30] - 0.5) * (40 + u * 240), -50 + u * 270, 1.7, 1.7, `rgba(240,246,255,${0.8 * o * Math.sin(Math.PI * u)})`); } seat(200, now, 1.6, 1.02, 0); for (const [w, x, k, i] of [['tiger', 52, 1, 3], ['boar', 4, 1, 0], ['three', 398, 1.05, 5]]) fiend(w, x, 250, k, now * 0.4, { i, face: x < 200 ? 1 : -1, up: 0.05, lean: -0.3 * o }); mara(330, 246, now, { nod: -0.22 * o + 0.3 * p.down * 0, slump: 0.1 }); });
    },
    /** 风吹不动须弥大山 */
    mount({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [96, 110, 20], hills: null });
      lens(v, 0.7, () => { for (let n = 0; n < 9; n++) oval(-260 + n * 110, 236, 100, 16, '#e8c0b0'); });
      lens(v, 1, () => { const L = [[-10, 250], [58, 214], [96, 160], [132, 118], [160, 60], [186, 8], [206, -22]], R = [[228, 6], [262, 72], [292, 122], [334, 176], [382, 220], [430, 250]]; poly([...L, ...R], '#c98a6a'); poly([[206, -22], ...R, [240, 250], [226, 120]], '#a0647a'); poly([[186, 8], [206, -22], [228, 6], [240, 32], [222, 22], [208, 40], [194, 20], [176, 30]], '#fff4dc'); for (const [x, y, w] of [[120, 170, 34], [170, 120, 26], [150, 210, 40]]) limb([[x, y], [x + w, y - 14], [x + w * 1.6, y - 6]], '#e0a884', 4); flat(250, '#8a6a7c');
        for (let n = 0; n < 16; n++) { const u = u1(now * 0.35 + RN[n]), y = 20 + RN[n + 20] * 190, e = 70 + (y / 230) * -40 + 110 - y * 0.42, x = -260 + u * (260 + e); const k = ramp(u, 0.8, 1); curve(`rgba(255,250,240,${0.85 * Math.sin(Math.PI * u)})`, 3, () => { g.moveTo(x - 70, y); g.quadraticCurveTo(x - 30, y - 8, x, y); g.quadraticCurveTo(x + 10 - k * 6, y - 16 * k, x - 10 * k, y - 22 * k); }); } for (let n = 0; n < 10; n++) { const u = u1(now * 0.4 + RN[n + 50]); oval(-200 + u * 250, 60 + RN[n + 70] * 160 + Math.sin(u * 9 + n) * 8, 4, 2, '#8a6a5c', now * 3 + n); } });
    },
    /** 钻木、挖井 */
    drill({ now, p }) {
      const v = cam(p, now), k = p.k; sky('dawn', v, now, { sun: [330, 90, 18], y: 150, hills: ['#a0788c', '#8f8074'] });
      lens(v, 1, () => { flat(168, '#8f7a5c'); box(-1600, 166, 3600, 7, '#9aa866'); poly([[-1600, 190], [1900, 190], [1900, 900], [-1600, 900]], '#6a4a3c'); for (let n = 0; n < 40; n++) oval(-300 + RN[n + 5] * 1000, 200 + RN[n + 55] * 90, 8, 4, n % 2 ? '#7a584a' : '#573a32');
        // 左：钻木
        const f = ramp(k, 0.55, 1); person('ascetic3', 74, 176, { sit: 1, seat: 12, legs: 'cross', lean: 0.24, nod: 0.25, h1: [34, -46 + Math.sin(now * 9) * 3], h2: [31, -38 - Math.sin(now * 9) * 3] }); box(92, 168, 40, 8, '#7a5038', 2); limb([[109, 168], [109, 106]], '#b08050', 4); for (let n = 0; n < 4; n++) { const u = u1(now * 0.5 + n / 4); oval(110 + Math.sin(u * 7) * 4, 162 - u * 50, 3 + u * 5, 3 + u * 4, `rgba(230,220,214,${0.5 * ramp(k, 0.15, 0.4) * (1 - u)})`); } if (f > 0.02) blaze(118, 170, 22 * f, 34 * f, now);
        // 右：挖井
        const d = lerp(206, 262, ramp(k, 0, 0.7)), w = ramp(k, 0.65, 1); poly([[262, 168], [338, 168], [330, d], [270, d]], '#3a2622'); person('man', 296, d + 1, { k: 0.86, lean: 0.35, nod: 0.3, h1: [30, -34 + Math.sin(now * 5) * 9], h2: [24, -44 + Math.sin(now * 5) * 9] }); limb([[322, d - 40 + Math.sin(now * 5) * 9], [332, d - 4 + Math.sin(now * 5) * 7]], '#b08050', 4); oval(362, 166, 32, 13, '#8a6450'); if (w > 0.02) { box(271, d - 16 * w, 59, 16 * w + 2, '#5aa6b4'); limb([[271, d - 16 * w], [330, d - 16 * w]], '#d3ecdc', 2); for (let n = 0; n < 4; n++) oval(280 + n * 13, d - 16 * w - Math.abs(Math.sin(now * 5 + n)) * 9, 2, 2.6, '#a8dbe0'); } });
    },
    /** 迷路的商队，刚点着的灯 */
    caravan({ now, p }) {
      const v = cam(p, now), l = p.lit; wash(['#080614', '#120d28', '#1f1836'], -120, 210);
      lens(v, 0.6, () => { S.ridge(206, 34, '#181230', 0.02, 2); }); lens(v, 1, () => { flat(222, '#211a38'); for (let n = 0; n < 20; n++) oval(-300 + RN[n] * 1000, 232 + RN[n + 30] * 40, 26, 4, '#2a2244');
        const X = 318; glow(X - 28, 168, 210, 0.45 + 0.45 * l, '255,206,130'); poly([[X + 10, 240], [X + 60, 232], [900, 214], [900, 250], [X, 262]], `rgba(255,214,140,${0.16 + 0.2 * l})`);
        S.steed(66, 246, 0.9, now, '#4a4262', '#383150'); box(44, 178, 34, 22, '#5a4668', 4); [['lost1', 124, 1], ['lost2', 164, 1], ['lost1', 204, 1], ['lost2', 16, 1], ['lost1', -34, -1], ['lost2', -90, -1]].forEach(([w, x, f], n) => person(w, x, 246 + (n % 2) * 5, { k: 0.94, face: f, h1: x > 100 ? [22, -50 + Math.sin(now + n) * 4] : [16, -70], nod: x > 100 ? -0.08 : 0.2, lean: 0.06 }));
        // 举灯的向导：只画光与灯
        siddhartha(X + 6, 184, now, { r: 12, cool: 1, bright: 1 }); S.oil(X - 30, 176, 1.9, now, 0.45 + 0.55 * l); limb([[X - 30, 178], [X - 30, 246]], '#6d4a3c', 4);
        if (p.blow > 0.02) { person('son3', 232, 250, { k: 1.02, lean: 0.24 * p.blow, h1: [30, -84], h2: [22, -80], nod: 0.05 }); const a = p.blow; for (let n = 0; n < 4; n++) { const u = u1(now * 0.7 + n / 4); curve(`rgba(200,200,236,${0.45 * a * Math.sin(Math.PI * u)})`, 2, () => { const x = 256 + u * 20, y = 158 + (n % 2) * 8; g.moveTo(x - 10, y); g.quadraticCurveTo(x, y - 3, x + 10, y); }); } } });
    },
    /** 一棵还在长的树 */
    sapling({ now, p }) {
      const v = cam(p, now), k = p.grow, w = Math.sin(now * 0.9) * 2; sky('dawn', v, now, { sun: [310, 74, 18], y: 162, hills: ['#a0788c', '#8f8a74'] });
      lens(v, 1, () => { flat(176, '#6a4a3c'); box(-1600, 174, 3600, 8, '#8fae66'); for (let n = 0; n < 40; n++) oval(-300 + RN[n + 5] * 1000, 194 + RN[n + 55] * 100, 7, 4, n % 2 ? '#7a584a' : '#573a32'); glow(200, 110, 130, 0.6 * k, '255,226,150');
        for (const [a, b, c, d, r] of [[0, 26, -4, 92, 9], [-26, 20, -74, 62, 5], [28, 18, 80, 58, 5], [-12, 44, -42, 96, 4], [14, 42, 48, 98, 4], [-54, 34, -112, 40, 3], [58, 32, 118, 44, 3]]) { const q = ramp(k, 0, 0.7); curve('#d9b98a', r, () => { g.moveTo(200, 178); g.quadraticCurveTo(200 + a * q, 178 + b * q, 200 + c * q, 178 + d * q); }); }
        const top = lerp(150, 62, k); curve('#8a6448', 11, () => { g.moveTo(200, 180); g.quadraticCurveTo(192, (180 + top) / 2, 200 + w, top); }); const br = [[-1, 0.25, 62], [1, 0.38, 66], [-1, 0.58, 50], [1, 0.72, 44], [0.1, 1, 26]]; for (const [d, u, l] of br) { const y = lerp(172, top, u), L = l * ramp(k, u * 0.5, u * 0.5 + 0.5), ex = 200 + d * L + w, ey = y - L * 0.6; curve('#8a6448', 5.4, () => { g.moveTo(199, y); g.quadraticCurveTo(200 + d * L * 0.6, y - L * 0.1, ex, ey); }); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU + d; put(ex + Math.cos(t) * 13 * (L / 60), ey + Math.sin(t) * 11 * (L / 60), L / 60, () => shape(n % 2 ? '#8cc282' : '#5fa870', () => { g.moveTo(0, -9); g.quadraticCurveTo(10, 0, 0, 13); g.quadraticCurveTo(-10, 0, 0, -9); }), t + 1.5); } const f = ramp(k, 0.6, 1); if (f > 0.02) lotus(ex, ey - 2, 0.85 * f, '#f28aa4', '#ffd6dc'); } });
    },
    /** 站在摇晃的高处 */
    perch({ now, p }) {
      const v = cam(p, now), r = p.rock, a = Math.sin(now * 1.5) * 0.07 * r; wash(['#140a28', '#3a1a44', '#8a3a58'], -140, 230);
      lens(v, 0.3, () => { S.stars(0.6, now); for (let n = 0; n < 8; n++) oval(-240 + n * 120, 236 + RN[n] * 20, 100, 22, 'rgba(230,140,150,.35)'); });
      lens(v, 1, () => { let x = 200, y = 300; for (let n = 0; n < 6; n++) { const h = 30, w = 56 - n * 4, o = Math.sin(now * 1.5 + n * 0.7) * 3.4 * r + (n % 2 ? 6 : -6); put(200 + o + a * (300 - y) * 0.9, y - h / 2, 1, () => { poly([[-w, h / 2], [-w + 7, -h / 2], [w - 9, -h / 2], [w, h / 2]], n % 2 ? '#7a4a6a' : '#8f5a74'); limb([[-w + 7, -h / 2], [w - 9, -h / 2]], '#c98aa0', 2.4); }, a + Math.sin(now * 2 + n) * 0.03 * r); y -= h; } const mx = 200 + a * 170; put(mx, y + 1, 1, () => { mara(0, 0, now, { k: 0.96, face: 1, bow: 0, nod: 0.35 * r }); }, a * 1.2); for (let n = 0; n < 5; n++) { const u = u1(now * 0.6 + n / 5); oval(150 + n * 24, 140 + u * u * 170, 4 - u * 2, 3 - u, '#8f5a74'); } });
    },
    /** 走了 */
    end({ s, now, p, B }) {
      const v = cam(p, now), fl = B.p.flee ? (B.p.clear ? 1 + p.clear * 2 : cl(s / 6)) : 0, c = p.clear, go = moving(p, B, 'mx', 3); S.wild(v, now, { time: 'night', sun: [214, 6, 22] }); const st = 1 - c; if (st > 0.02) { g.fillStyle = `rgba(14,6,30,${0.55 * st})`; g.fillRect(-1600, -900, 3600, 2200); }
      lens(v, 0.4, () => { for (let n = 0; n < 12; n++) { const x0 = -260 + n * 84, d = x0 < 200 ? -1 : 1, x = x0 + d * c * 520; oval(x, -2 + RN[n + 20] * 50, 100, 32, 'rgba(30,18,48,.94)'); oval(x + 30, -16 + RN[n + 20] * 50, 60, 26, 'rgba(48,28,66,.9)'); } });
      if (fl < 2.9) lens(v, 0.8, () => { const o = fl * 420; shades(-560 - o, 100 - o, 226, 22, 1.2, now * (1 + fl * 2), '#22132f', 30); shades(290 + o, 1000 + o, 226, 24, 1.25, now * (1 + fl * 2), '#22132f'); });
      lens(v, 1, () => { seat(200, now, lerp(1.6, 1.9, c), 1.02, 1); if (c > 0.3) glow(200, 60, 240, 0.3 * c, '220,228,255');
        for (let n = 0; n < 34; n++) petal(70 + RN[n + 210] * 260, 240 + RN[n + 280] * 22, 0.8, RN[n] * 6, COL[n % 3]);
        if (fl < 2.9) for (const [w, x, k, i] of [['tiger', 60, 1, 3], ['boar', 8, 1, 0], ['fish', -56, 1, 6], ['three', 420, 1.05, 5], ['elephant', 486, 1.15, 1], ['eye', 366, 0.98, 4]]) { const L = x < 200, o = Math.max(0, fl - RN[i + 5] * 0.16) * 330, run = fl > 0.03; fiend(w, x + (L ? -o : o), 250, k, now * (run ? 1.6 : 1), { i, face: run ? (L ? -1 : 1) : L ? 1 : -1, go: run ? 1 : 0, up: run ? 1 : 0.05, jaw: run ? 1 : 0 }); }
        if (fl > 0.02) { for (const [x, y, w] of [[92, 252, 'mace'], [40, 256, 'axe'], [352, 254, 'spear'], [404, 252, 'mace']]) put(x, y, 0.8, () => arms(w), 1.5); poly([[290, 254], [294, 238], [312, 232], [328, 242], [330, 254]], '#6a6078'); limb([[106, 258], [150, 252]], '#6d4a3c', 7); oval(160, 250, 16, 11, '#3f7470'); }
        if (p.mx < 690) { mara(p.mx, 246, now, { face: p.mx > 345 ? 1 : -1, slump: p.mx > 345 ? 0.75 : 0.45 - 0.2 * p.look, step: go ? now * 4 : null }); }
        if (p.rain > 0.02) for (let n = 0; n < 40; n++) { const u = u1(RN[n + 3] + now * (0.07 + RN[n] * 0.05)), x = 30 + RN[n + 130] * 340 + Math.sin(now + n) * 9, y = -60 + u * 312, k = ['#ffd6dc', '#fff4e6', '#d8c8f4'][n % 3]; for (let r = 0; r < 5; r++) { const a = (r / 5) * TAU + now * 0.5 + n; oval(x + Math.cos(a) * 3.8, y + Math.sin(a) * 3.8, 3, 3, k); } oval(x, y, 2, 2, '#e8a23c'); if (n % 3 === 0) oval(x + 5, y + 5, 1.6, 2, 'rgba(200,232,255,.95)'); } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
