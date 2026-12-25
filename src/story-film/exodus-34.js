// 《出埃及记》第 34 章，「讲成故事」的写法：摩西自己再凿两块石版，一个人上山，替百姓求赦免；四十天后下来，脸上发着光，只有他自己不知道。
// 上帝只用云和光。第三、四幕（一顿饭、还没有的田）是上帝说的以后的日子。镜头：p 里的 cx、cy、z。34 章起摩西用 mosesold。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { SINAI, sinaiStage } from './sinai-stage.js';
import { RN, chain } from './people.js';

const TOP = { cx: 200, cy: 140, z: 0.85, lx: 300, light: 0.4, fog: 0, bow: 0, hand: 0, nod: 0, dark: 0, marks: 0 };
const DOWN = { cx: 190, cy: 150, z: 0.9, mx: 70, back: 0, near: 0, shine: 1, veil: 0, look: 0, talk: 0, peep: 0 };
const START = {
  shard: { cx: 200, cy: 150, z: 0.9 }, calf: { cx: 210, cy: 150, z: 0.9, fire: 0 }, calfF: { cx: 200, cy: 170, z: 1.1, fire: 1 },
  cut: { cx: 200, cy: 140, z: 0.85, done: 0, hit: 0 }, cutD: { cx: 200, cy: 190, z: 1.4, done: 1, hit: 0 },
  herd: { cx: 160, cy: 150, z: 0.9, go: 0 },
  trail: { cx: 200, cy: 150, z: 0.8, u: 0, light: 0, shine: 0, stop: 0 }, trailD: { cx: 220, cy: 120, z: 0.9, u: 0.74, light: 0.3, shine: 1, stop: 0 },
  top: TOP, topB: { ...TOP, bow: 1, light: 0.8, fog: 0.5 }, folk: { cx: 200, cy: 150, z: 0.9 }, gens: { cx: 200, cy: 150, z: 0.9, on: 0 },
  door: { cx: 200, cy: 150, z: 0.95, come: 0 }, table: { cx: 200, cy: 150, z: 1, eat: 0 }, shrine: { cx: 200, cy: 140, z: 0.9, go: 0, fall: 0 }, shrineD: { cx: 200, cy: 140, z: 1, go: 0, fall: 0, bare: 1 },
  field: { cx: 200, cy: 150, z: 0.9, ripe: 0, rest: 0, storm: 0 }, fieldR: { cx: 200, cy: 150, z: 0.9, ripe: 1, rest: 0, storm: 0 },
  bread: { cx: 200, cy: 150, z: 0.95, tear: 0 }, road: { cx: 200, cy: 150, z: 0.85, go: 0 }, first: { cx: 200, cy: 150, z: 1, swap: 0 }, fruit: { cx: 200, cy: 150, z: 0.95 }, goat: { cx: 200, cy: 160, z: 1.1 },
  days: { cx: 200, cy: 130, z: 0.8, t: 0 }, write: { cx: 200, cy: 150, z: 0.95, marks: 0 },
  down: DOWN, downE: { ...DOWN, near: 1, mx: 110 }, inside: { cx: 210, cy: 150, z: 1, veil: 1, light: 1 }, last: { cx: 200, cy: 140, z: 1.1 },
};
export const BEATS = chain(START, [
  ['摩西手里还拿着那片碎石版', 'shard', 6, { z: 1.25 }],
  ['先前那两块就是你摔碎的', 'cut', 6, { cx: 170, cy: 160, z: 1.3 }],
  ['摩西没有辩解', 'calf', 6, { cx: 280, cy: 170, z: 1.4 }],
  ['他找来平整的石头', 'cut', 8, { hit: 1, done: 0.6, cx: 196, cy: 184, z: 1.8 }],
  ['一样高，一样宽', 'cutD', 6, { cx: 246, cy: 196, z: 2.5 }],
  ['还有一个吩咐', 'cutD', 6, { cx: 200, cy: 104, z: 0.75 }],
  ['连牛羊也不能在山对面吃草', 'herd', 7, { go: 1, cx: 250, cy: 156, z: 1.15 }],
  ['他抱着两块石版往上爬', 'trail', 9, { u: 0.62, cx: 160, cy: 140, z: 2 }],
  ['到了山顶，风很大', 'top', 6, { cx: 200, cy: 150, z: 1.05 }],
  ['云来了。先是脚边', 'top', 7, { fog: 1, cx: 190, cy: 176, z: 1.5, light: 0.5, dark: 0.3 }],
  ['一同站在那里', 'top', 7, { fog: 0.7, light: 1, lx: 250, cx: 210, cy: 130, z: 0.9, dark: 0.5 }],
  ['摩西贴着石头', 'top', 6, { cx: 176, cy: 160, z: 2.1, nod: 0.5, light: 0.9, lx: 330, dark: 0.6 }],
  ['摩西听见他宣告自己的名字', 'top', 8, { cx: 200, cy: 140, z: 1.0, lx: 80, light: 1.2, nod: 0.6, dark: 0.7 }],
  ['不轻易发怒，有丰盛的慈爱', 'top', 7, { cx: 190, cy: 120, z: 1.3, lx: 200, light: 1.2, dark: 0.5 }],
  ['赦免。摩西想到了', 'folk', 7, { cx: 210, cy: 168, z: 1.45 }],
  ['话还没有完', 'gens', 8, { on: 1, cx: 214, cy: 160, z: 1.2 }],
  ['他急忙跪下去', 'top', 5, { bow: 1, cx: 200, cy: 200, z: 1.9, light: 1, lx: 280, dark: 0.4 }],
  ['他求过要看见上帝的荣耀。这时', 'topB', 6, { cx: 230, cy: 110, z: 0.8, light: 1.2, lx: 330, dark: 0.6 }],
  ['求主在我们中间同行', 'topB', 6, { bow: 0.35, hand: 1, cx: 216, cy: 178, z: 1.7, light: 0.9, dark: 0.4 }],
  ['他说的是我们', 'folk', 7, { cx: 120, cy: 176, z: 2 }],
  ['看，我要立约', 'topB', 7, { bow: 0, nod: -0.2, cx: 210, cy: 146, z: 1.25, light: 1.2, lx: 290, dark: 0.35 }],
  ['免得这成为你中间的陷阱', 'topB', 6, { bow: 0, cx: 190, cy: 150, z: 2.2, nod: 0.1, light: 0.8, dark: 0.2 }],
  ['傍晚，隔壁有人来敲门', 'door', 7, { come: 1, cx: 210, cy: 156, z: 1.35 }],
  ['桌上有酒有肉', 'table', 8, { eat: 1, cx: 200, cy: 168, z: 1.45 }],
  ['后来两家熟了', 'shrine', 8, { go: 1, cx: 230, cy: 146, z: 1.2 }],
  ['所以要先动手', 'shrineD', 7, { fall: 1, cx: 280, cy: 160, z: 1.4 }],
  ['你不可敬拜别的神', 'topB', 6, { bow: 0, cx: 230, cy: 120, z: 0.95, light: 1.3, lx: 260, dark: 0.55 }],
  ['想起了火里的金子', 'calfF', 6, { cx: 290, cy: 190, z: 2 }],
  ['讲播种，讲收割', 'field', 8, { ripe: 0.4, cx: 230, cy: 150, z: 1.1 }],
  ['春天吃没有发过酵的饼', 'bread', 7, { tear: 1, cx: 200, cy: 170, z: 1.5 }],
  ['麦子初熟的时候一次', 'road', 8, { go: 1, cx: 240, cy: 146, z: 1.1 }],
  ['地被别人占去怎么办', 'field', 6, { ripe: 0.7, cx: 300, cy: 160, z: 1.3, rest: 0.6 }],
  ['麦子熟透了，天边有云', 'fieldR', 8, { rest: 1, storm: 1, cx: 170, cy: 156, z: 1.3 }],
  ['头一胎生的牛羊', 'first', 8, { swap: 1, cx: 210, cy: 168, z: 1.4 }],
  ['地里最先熟的', 'fruit', 6, { cx: 200, cy: 170, z: 1.6 }],
  ['最后一条很短', 'goat', 6, { cx: 214, cy: 190, z: 1.9 }],
  ['你要把这些话写下来', 'write', 6, { marks: 0.12, z: 1.2 }],
  ['太阳落下去，又升起来', 'days', 9, { t: 1, z: 0.95 }],
  ['山下的人等不及', 'folk', 6, { cx: 280, cy: 160, z: 1.5 }],
  ['现在呢？山上全是云', 'topB', 6, { bow: 0, fog: 1.2, dark: 0.6, light: 0.3, nod: 0.3, cx: 190, cy: 160, z: 1.3 }],
  ['空白的石版上，慢慢有了字', 'write', 9, { marks: 1, z: 1.5 }],
  ['第四十天过去了', 'topB', 7, { bow: 0, marks: 1, light: 1, fog: 0.2, cx: 190, cy: 164, z: 1.6 }],
  ['上一次走到这里', 'trailD', 7, { u: 0.45, cx: 210, cy: 156, z: 1.7 }],
  ['营地还在。没有牛犊', 'trailD', 6, { u: 0.16, cx: 170, cy: 176, z: 1.15 }],
  ['亚伦先看见他', 'down', 6, { mx: 92, cx: 170, cy: 152, z: 1.4 }],
  ['后面的人也在往后退', 'down', 6, { back: 1, cx: 296, cy: 158, z: 1.5, peep: 1 }],
  ['摩西不明白', 'down', 6, { look: 1, cx: 100, cy: 156, z: 1.9 }],
  ['他不知道，因为耶和华和他说过话', 'down', 6, { look: 0, cx: 96, cy: 144, z: 3 }],
  ['山下的人睁不开眼', 'down', 6, { cx: 210, cy: 140, z: 1 }],
  ['摩西叫他们。还是那个声音', 'down', 5, { talk: 1, cx: 116, cy: 152, z: 1.8 }],
  ['亚伦先走回来', 'down', 7, { near: 1, back: 0, talk: 0, cx: 180, cy: 158, z: 1.3, mx: 110 }],
  ['他把山上听到的', 'downE', 6, { talk: 1, mx: 110, cx: 200, cy: 132, z: 0.9 }],
  ['用一块帕子蒙在脸上', 'downE', 7, { veil: 1, talk: 0, mx: 110, cx: 112, cy: 146, z: 2.7 }],
  ['从那以后，每次进到', 'inside', 7, { veil: 0, cx: 222, cy: 150, z: 1.6 }],
  ['出来了，他把话告诉大家', 'downE', 7, { veil: 1, mx: 110, cx: 160, cy: 152, z: 1.55 }],
  ['耶和华答应过，要和他们同去', 'last', 8, { cx: 200, cy: 150, z: 0.85 }],
]);

const sets = (K) => {
  const S = bibleStage(K), Z = sinaiStage(S), { g } = K, { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, sky, flat, above, tent, house, rock, sheep, donkey, tree, blaze, oil, stars, ridge, jar, wheat } = S;
  const breath = (now) => Math.sin(now * 1.3) * 0.5, un = (x) => ((x % 1) + 1) % 1;
  const pillar = (x, y, now, down, w = 1, warm = 0) => {
    if (down <= 0.02) return; const top = y - 620 * w, end = lerp(top, y - 8 * w, down), H = end - top; if (H < 30) return; glow(x, end - 120 * w, 190 * w, 0.5, '255,240,206');
    const sway = (u) => Math.sin(u * 9 + now * 0.4) * 6 * w + Math.sin(u * 4) * 5 * w, C3 = warm ? ['#a98f8c', '#e3bf92', '#f8dfae'] : ['#b9bccb', '#dfdcdd', '#f6f0e4'];
    C3.forEach((c, k) => { const q = [1, 0.84, 0.56][k], o = [5, 0, -6][k] * w; limb([0, 0.25, 0.5, 0.75, 1].map((u) => [x + o + sway(u), lerp(top, end - 16 * w, u)]), c, 38 * w * q); for (let n = 0; n < 26; n++) { const u = (((n / 26 + RN[n + k * 30] * 0.02 + now * 0.004) % 1) + 1) % 1, side = n % 2 ? 1 : -1, r = (13 + RN[n + 60 + k * 7] * 10) * w * q; oval(x + o + sway(u) + side * (15 + RN[n + 90] * 7) * w * q, lerp(top, end - 14 * w, u), r, r * 1.2, c); } });
    if (down > 0.9) C3.forEach((c, k) => { for (let n = 0; n < 5; n++) oval(x + sway(1) + (n - 2) * 17 * w * (1 - k * 0.16), y - (3 + k * 2) * w + (n % 2) * 2, 17 * w * (1 - k * 0.14), 8 * w * (1 - k * 0.2), c); });
  };
  const calf = (x, y, k) => put(x, y, k, () => { const c = '#eab63e', d = '#bd8726'; glow(0, -30, 80, 0.5, '255,214,110'); for (const u of [-18, 14]) limb([[u, -22], [u, -2]], d, 6); for (const u of [-13, 19]) limb([[u, -22], [u, -2]], c, 6); oval(0, -29, 25, 12, c); oval(-4, -25, 20, 7, d); poly([[12, -38], [26, -52], [34, -46], [24, -24]], c); oval(32, -50, 9, 7, c, 0.4); oval(39, -46, 5, 4, d, 0.4); limb([[27, -55], [25, -63]], '#fff0b8', 2.6); limb([[33, -56], [35, -64]], '#fff0b8', 2.6); limb([[-24, -32], [-31, -16]], d, 3); });
  const bowed = (who, x, y, b, now, o = {}) => person(who, x, y, { sit: Math.min(1, b * 1.4), seat: lerp(30, 12, b), lean: 1.28 * b, nod: 0.25 * b, h1: b > 0.3 ? [lerp(22, 52, b), lerp(-40, -4, b)] : null, h2: b > 0.3 ? [lerp(20, 47, b), lerp(-40, -3, b)] : null, breath: breath(now), ...o });
  const pebbles = (y, c, d) => { for (let n = 0; n < 26; n++) rock(-420 + n * 48 + RN[n] * 26, y + RN[n + 30] * 60, 0.14 + RN[n + 60] * 0.24, c, d); };
  /** 一对石版，底边正中在 (x, y)，每块高约 34k；marks 刻了几成（0 空白 → 1 刻满），一行行短横，不是字 */
  const slabs = (x, y, k = 1, marks = 0, lit = 0, n = 2) => { if (lit) glow(x, y - 16 * k, 58 * k, 0.6 * lit, '255,240,200'); put(x, y, k, () => { for (const s of n === 2 ? [-1, 1] : [0]) put(s * 12.5, 0, 1, () => { poly([[-11, 0], [-11, -26], [-7, -32], [0, -34], [7, -32], [11, -26], [11, 0]], '#b3a48c'); poly([[-10, -1], [-10, -25], [-6, -31], [0, -32.6], [5, -31], [8.6, -25], [8.6, -1]], '#d9cdb8'); for (let q = 0; q < 5; q++) { const u = cl(marks * 10 - q - (s > 0 ? 5 : 0)); if (u > 0.02) limb([[-6.4, -25 + q * 5], [lerp(-6.4, q % 2 ? 3 : 5, u), -25 + q * 5]], lit ? '#c98f3a' : '#a08e74', 1.4); } }); }); };
  /** 抱着石版的摩西：版贴在胸前，手在下面托着。shine 脸上的光，veil 帕子 */
  const face = (x, y, { k = 1, f = 1, lean = 0, nod = 0, shine = 0, veil = 0, now = 0 } = {}, draw) => {
    const n = lean * 0.55 + nod, hx = x + (Math.sin(lean) * 35 + Math.sin(n) * 15) * k * f, hy = y - (47 + Math.cos(lean) * 35 + Math.cos(n) * 15) * k, w = 0.94 + 0.06 * Math.sin(now * 1.6), a = shine * (1 - 0.62 * veil);
    if (a > 0.02) { glow(hx, hy, 118 * k, 0.75 * a * w, '255,232,164'); glow(hx, hy, 50 * k, 0.85 * a * w, '255,246,214'); } draw();
    if (a > 0.02) put(hx, hy, k, () => { oval(3, 1, 8.4, 9.6, `rgba(255,240,190,${0.72 * a})`); glow(3, 1, 22, 0.7 * a * w, '255,250,224'); }, n * f, f);
    if (veil > 0.02) put(hx, hy, k, () => { const h = lerp(-6, 27, veil), z = Math.sin(now * 1.1) * 0.8; poly([[-4, -8], [11, -8.4], [13.4, 0], [13 + z, h * 0.6], [11 + z, h], [2 + z, h + 2], [-5 + z, h - 1], [-5, 0]], '#efe6d2'); if (veil > 0.5) { limb([[1, -3], [2 + z, h - 3]], '#cfc3a6', 1.2); limb([[7, -3], [8 + z, h - 3]], '#cfc3a6', 1.2); } limb([[-9, -6.6], [2, -9], [11.4, -7.6]], '#a8543a', 2.6); }, n * f, f);
  };
  const carry = (x, y, now, o = {}) => { const { k = 1, f = 1, step = null, marks = 0, lean = 0.04, nod = 0, a = 1 } = o; face(x, y, { ...o, now, lean, nod }, () => { person('mosesold', x, y, { k, face: f, step, lean, nod, a, h1: [17, -50], h2: [14, -47], breath: breath(now) }); }); slabs(x + 13 * k * f, y - 47 * k, 0.72 * k, marks); limb([[x + 4 * k * f, y - 55 * k], [x + 12 * k * f, y - 47 * k]], '#a8543a', 8 * k); limb([[x + 12 * k * f, y - 47 * k], [x + 19 * k * f, y - 47 * k]], '#a26a44', 6 * k); };
  const top = ({ now, p }) => {
    const v = cam(p, now); Z.summit(v, now, { light: Math.min(1.2, p.light), lx: p.lx, ly: 80, dark: p.dark });
    lens(v, 1, () => {
      // 左边一块高石头，他靠着它
      poly([[60, 246], [66, 160], [84, 104], [120, 84], [146, 112], [150, 180], [162, 246]], '#8f6250'); poly([[120, 84], [146, 112], [150, 180], [162, 246], [128, 246], [126, 150]], '#754c40'); limb([[84, 104], [120, 84], [146, 112]], '#d6a882', 3); limb([[98, 130], [104, 176], [94, 214]], 'rgba(60,34,34,.35)', 2.4);
      if (p.light > 0.3) glow(p.lx, 130, 190, 0.5 * cl(p.light), '255,242,206');
      const b = p.bow; if (b < 0.98 && p.marks > 0.5) carry(186, 244, now, { marks: 1, shine: 0.9 }); else { slabs(146, 252, 1.05, p.marks); if (b > 0.02) bowed('mosesold', 190, 246, b, now, p.hand > 0.5 ? { h1: [38, -46], h2: [33, -38], nod: 0.2, lean: 0.4 } : {}); else person('mosesold', 184, 244, { nod: p.nod, lean: p.nod * 0.16, breath: breath(now), h1: p.nod > 0.4 ? [13, -60] : [12, -42] }); }
      for (let n = 0; n < 30; n++) { const u = un(RN[n] + now * 0.05); oval(p.lx + (RN[n + 40] - 0.5) * 300, 230 - u * 220, 1.5, 1.5, `rgba(255,246,214,${0.8 * cl(p.light) * Math.sin(Math.PI * u)})`); }
      if (p.fog > 0.02) for (let n = 0; n < 16; n++) { const x = un(RN[n + 70] + now * 0.012) * 900 - 250; oval(x, 262 - RN[n + 9] * 40 * p.fog, 80 + RN[n] * 40, 22 * p.fog + 4, `rgba(248,242,234,${0.34 * Math.min(1, p.fog)})`); }
    });
    if (p.fog > 0.5) { g.fillStyle = `rgba(240,234,228,${0.16 * (p.fog - 0.5)})`; g.fillRect(-1600, -900, 3800, 2400); }
  };
  const cut = ({ s, now, p, B }) => {
    const v = cam(p, now), C = SINAI.day; sky('day', v, now, { hills: [C.shade, C.face], y: 212 }); lens(v, 0.6, () => Z.mount(now, { x: 240, y: 216, cloud: 0.7 }));
    lens(v, 1, () => {
      flat(224, C.ground); pebbles(240, C.lit, C.edge); above(160, 236, B.at.startsWith('还有一个') || B.at.startsWith('先前那两块') ? ramp(s, 0.2, 2) : 0, now); poly([[196, 244], [204, 224], [300, 220], [314, 244]], C.shade); poly([[204, 224], [300, 220], [296, 214], [210, 217]], C.lit);
      const d = p.done, m = (a, b) => a.map((q, n) => [lerp(q[0], b[n][0], cl(d * 1.4)), lerp(q[1], b[n][1], cl(d * 1.4))]), A = [[-33, 0], [-36, -44], [-30, -82], [-4, -76], [24, -90], [37, -40], [31, 0]], Bb = [[-22, 0], [-22, -52], [-14, -64], [0, -68], [14, -64], [22, -52], [22, 0]];
      for (const x of [292, 236]) put(x, 218, x > 280 ? 0.94 : 1, () => { const q = m(A, Bb); poly(q, '#b3a48c'); poly(q.map(([a, b]) => [a * 0.9 - 0.6, b * 0.955 - 1]), '#d9cdb8'); if (d < 0.7) poly([q[1], [-10, -30], [-16, -4], q[0]].map(([a, b]) => [a * 0.9, b * 0.95]), `rgba(150,132,106,${0.5 * (1 - d)})`); if (d < 0.7) for (let n = 0; n < 5; n++) limb([[-14 + n * 7, -12 - RN[n] * 40], [-8 + n * 6, -20 - RN[n] * 40]], '#b3a48c', 2); }, x > 280 ? 0.04 : -0.03);
      // 比着用的那片碎石版
      put(336, 240, 1, () => { poly([[-17, 0], [-14, -20], [-2, -27], [9, -21], [16, -4], [6, 1]], '#a3937c'); poly([[-14, -1], [-12, -18], [-2, -24], [8, -19], [13, -4]], '#dccfb8'); for (let n = 0; n < 3; n++) limb([[-9, -16 + n * 5], [6 - n * 2, -16 + n * 5]], '#a08e74', 1.6); });
      const w = p.hit * Math.max(0, Math.sin(now * 4.2)), on = p.hit > 0.3; const hx = lerp(40, 28, w), hy = lerp(-52, -84, w);
      person('mosesold', 160, 244, { sit: 1, seat: 16, lean: 0.12 + 0.08 * (1 - w) * p.hit, nod: 0.12, h2: on || d < 0.5 ? [44, -46] : [20, -28], h1: on ? [hx, hy] : [20, -28], breath: breath(now) });
      if (on) { limb([[204, 199], [216, 194]], '#6b6f78', 4); const X = 160 + hx, Y = 244 + hy; limb([[X - 7, Y + 6], [X + 8, Y - 7]], '#8a5a34', 4); oval(X + 10, Y - 9, 8, 6.4, '#7d6652', -0.7); if (w < 0.3) for (let n = 0; n < 9; n++) { const u = un(now * 1.6 + RN[n]); oval(216 - u * 26 * RN[n + 5], 194 + u * u * 40 - RN[n + 9] * 14, 1.8, 1.5, `rgba(232,220,196,${1 - u})`); } for (let n = 0; n < 12; n++) oval(200 + RN[n] * 60, 226 + RN[n + 8] * 14, 2.6, 1.6, '#e6dac2'); }
    });
  };
  const calfSet = ({ now, p }) => {
    const v = cam(p, now), C = SINAI[p.fire > 0.5 ? 'night' : 'day']; sky(p.fire > 0.5 ? 'night' : 'day', v, now, { hills: [C.shade, C.face], y: 210 }); lens(v, 0.6, () => Z.mount(now, { x: 40, y: 214, cloud: 0.8, tone: p.fire > 0.5 ? 'night' : 'day' }));
    lens(v, 1, () => { flat(218, C.ground); if (p.fire > 0.5) { glow(290, 200, 200, 0.6, '255,150,70'); blaze(290, 244, 130, 74, now); poly([[244, 196], [336, 196], [322, 228], [258, 228]], '#5a4038'); oval(290, 196, 46, 9, '#7a5648'); oval(290, 196, 39, 6.6, '#ffd66e'); glow(290, 194, 90, 0.8, '255,214,110'); for (let n = 0; n < 6; n++) { const u = un(now * 0.35 + n / 6), x = 262 + RN[n + 3] * 56; g.beginPath(); g.ellipse(x, 90 + u * u * 104, 5, 6.4 - 3 * Math.abs(Math.sin(now * 3 + n)), n, 0, 6.3); g.strokeStyle = `rgba(255,214,96,${Math.min(1, (1 - u) * 8, u * 8)})`; g.lineWidth = 2.8; g.stroke(); } blaze(256, 254, 44, 40, now + 2, 0.92); blaze(326, 254, 46, 36, now + 5, 0.92); for (let n = 0; n < 7; n++) limb([[220 + n * 20, 252], [244 + n * 18, 246]], n % 2 ? '#5a3a28' : '#6f4628', 7); } else { Z.crowd(now, { x0: 60, x1: 620, y: 230, rows: 3, n: 30, arms: 1 }); S.altar(290, 246, 1.1); calf(290, 206, 0.95); for (let n = 0; n < 5; n++) { const x = [196, 238, 338, 376, 420][n], w = Math.sin(now * 4.4 + n * 1.7); person(['man', 'woman', 'man2', 'woman2', 'servant'][n], x, 252 + (n % 2) * 6 - Math.abs(w) * 5, { k: 0.72, face: x < 290 ? 1 : -1, lean: w * 0.1, h1: [16 + w * 4, -96], h2: [-10 + w * 5, -94], step: now * 4.4 + n }); } } });
  };
  const trail = (tone) => ({ now, p, B }) => {
    const v = cam(p, now); Z.trail(v, now, { tone, cloud: 1, light: p.shine > 0.5 ? 0.5 : 0.3, lit: tone === 'dawn' ? 0.5 : 0 });
    lens(v, 1, () => { const q = Z.trailAt(p.u), moving = Math.abs(p.u - B.p.u) > 0.004, f = p.shine > 0.5 ? -q.face : q.face; carry(q.x, q.y, now, { k: Math.max(0.3, q.k * 1.05), f, step: moving ? now * 5 : null, marks: p.shine > 0.5 ? 1 : 0, shine: p.shine, lean: p.shine > 0.5 ? 0.02 : 0.16 }); });
  };
  const PEOPLE = [['man', 250, 240], ['woman', 300, 246], ['man2', 342, 240], ['elder', 150, 238], ['woman2', 104, 246], ['brother', 58, 240], ['brother2', 392, 246]];
  const folk = ({ now, p }) => {
    const v = cam(p, now), C = SINAI.day; sky('day', v, now, { hills: [C.shade, C.face], y: 210 }); lens(v, 0.55, () => Z.mount(now, { x: 200, y: 214, cloud: 1 })); lens(v, 0.8, () => { flat(214, C.edge); Z.camp(now, { y: 228, rows: 2, k: 0.8, people: 0.4, smoke: 0.6 }); });
    lens(v, 1, () => { flat(230, C.ground); pebbles(246, C.lit, C.edge); const b = breath(now); PEOPLE.forEach(([w, x, y], n) => person(w, x, y, { face: x < 200 ? 1 : -1, nod: n % 3 === 0 ? 0.4 : -0.28, breath: b, h1: n % 3 === 1 ? [13, -60] : null })); person('child', 124, 250, { k: 0.62, nod: -0.3, breath: b, h1: [-8, -52] }); person('child', 276, 252, { k: 0.58, face: 1, nod: -0.2, breath: b }); });
  };
  /** 帐棚里的布墙 */
  const cloth = () => { for (let n = -12; n < 20; n++) { const x = n * 58; box(x, -400, 58, 626, n % 2 ? '#6e4638' : '#7b5040'); limb([[x + 14, -300], [x + 14, 226]], 'rgba(40,22,22,.16)', 4); } poly([[-1500, -500], [1900, -500], [1900, -20], [240, 26], [-200, 4], [-1500, -40]], '#4c302c'); limb([[-1500, -40], [-200, 4], [240, 26], [1900, -20]], '#d8a85a', 2.6); box(-1600, 226, 3600, 900, '#8a6248'); };
  const down = ({ s, now, p, B }) => {
    const v = cam(p, now), C = SINAI.day, again = B.at.startsWith('出来了'); sky('day', v, now, { hills: [C.shade, C.face], y: 210 }); lens(v, 0.55, () => Z.mount(now, { x: 20, y: 214, k: 1.05, cloud: 0.8, light: 0.3 })); lens(v, 0.8, () => { flat(214, C.edge); Z.camp(now, { x0: 180, y: 228, rows: 3, k: 0.8, people: 0.3 }); });
    lens(v, 1, () => {
      flat(230, C.ground); pebbles(246, C.lit, C.edge); const b = breath(now), bk = p.back, nr = p.near, go = (x, x2) => x + bk * 46 - nr * x2, mv = Math.abs(p.back - B.p.back) > 0.02 || Math.abs(p.near - B.p.near) > 0.02, st = (n) => (mv ? now * 6 + n : null), sh = bk > 0.4 ? [17, -92] : null;
      Z.crowd(now, { x0: go(380, 90), x1: 1100, y: 236, rows: 3, n: 34, k: 1.5 });
      const P0 = (w, x, x2, y, n, o = {}) => person(w, go(x, x2), y, { face: -1, lean: -0.12 * bk, nod: 0.05, breath: b, step: st(n), h1: sh, ...o });
      P0('elder', 306, 70, 238, 1); P0('man2', 346, 74, 240, 2); if (nr > 0.6) person('child', go(262, 44) - 4, 146, { k: 0.54, face: -1, sit: 1, seat: 6, h1: [20, -44], breath: b }); P0('man', 262, 44, 240, 3); P0('aaron', 206, 26, 244, 0, { h1: bk > 0.4 ? [18, -88] : nr > 0.6 ? [14, -44] : [18, -52] }); 
      if (p.peep > 0.02) person('child', go(348, 40), 249, { k: 0.6, face: -1, lean: 0.12, breath: b }); P0('woman', 330, 40, 250, 4); P0('woman2', 392, 80, 248, 5);
      const vl = again ? ramp(s, 3.4, 5) : p.veil, f = p.look > 0.5 && un(now / 5) < 0.55 ? -1 : 1, moving = Math.abs(p.mx - B.p.mx) > 2;
      if (nr > 0.5 || p.veil > 0.02 || again) { slabs(p.mx - 34, 250, 1.05, 1); const lift = vl > 0.02 && vl < 0.98; face(p.mx, 244, { shine: p.shine, veil: vl, now, nod: 0.04 }, () => person('mosesold', p.mx, 244, { nod: 0.04, breath: b, h1: lift ? [18, -96] : p.talk > 0.3 || (again && vl < 0.02) ? [28, -62 - Math.sin(now * 1.7) * 2] : null, h2: lift ? [12, -96] : null, step: moving ? now * 6 : null })); } else carry(p.mx, 244, now, { f, marks: 1, shine: p.shine, nod: p.look > 0.5 && f > 0 ? 0.4 : 0.02, step: moving ? now * 5 : null });
      if (p.talk > 0.3 && nr < 0.5) limb([[p.mx + 4, 162], [p.mx + 22, 158], [p.mx + 36, 146]], '#a8543a', 8); if (p.talk > 0.3 && nr < 0.5) { limb([[p.mx + 30, 151], [p.mx + 38, 144]], '#a26a44', 6); oval(p.mx + 40, 142, 4.4, 4.4, '#a26a44'); }
    });
  };
  const idol = (x, y, k, c = '#8f7a5a') => put(x, y, k, () => { box(-10, -5, 20, 5, '#6b5644', 1); poly([[-7, -5], [-6, -26], [6, -26], [7, -5]], c); oval(0, -32, 5.6, 6.6, c); poly([[-7, -37], [0, -46], [7, -37]], '#c9a04a'); limb([[-6, -22], [-12, -14], [-4, -12]], c, 3.4); limb([[6, -22], [12, -14], [4, -12]], c, 3.4); });
  const shrine = ({ now, p }) => {
    const v = cam(p, now), f = p.fall, tilt = (n) => cl(f * 1.5 - n * 0.2); sky('dusk', v, now, { sun: [60, 60, 14], hills: ['#7d5a78', '#5f4a66'], y: 206 });
    lens(v, 1, () => {
      poly([[-1500, 1100], [-1500, 236], [60, 236], [180, 222], [260, 204], [400, 200], [520, 214], [1900, 236], [1900, 1100]], '#8a6f52'); poly([[40, 240], [70, 236], [250, 206], [272, 206], [120, 270], [60, 280]], '#b99468'); for (const [x, k] of [[470, 0.9], [560, 1.1]]) tree(x, 214, k, '#4a6a4a', '#38533c');
      // 石柱、木柱、坛
      const st = (x, y, h, n) => put(x, y, 1, () => { poly([[-10, 0], [-9, -h * 0.8], [-3, -h], [5, -h * 0.96], [10, -h * 0.7], [11, 0]], '#a08c78'); poly([[4, 0], [5, -h * 0.96], [10, -h * 0.7], [11, 0]], '#7d6a5c'); }, tilt(n) * 1.5);
      st(366, 204, 62, 1); st(392, 206, 50, 2); put(286, 206, 1, () => { limb([[0, 0], [0, -92]], '#6b4530', 8); box(-6, -92, 12, 6, '#a8743f', 2); for (let n = 0; n < 4; n++) limb([[-3.4, -74 + n * 17], [0, -70 + n * 17], [3.4, -74 + n * 17]], '#c9954f', 2.2); for (const u of [-1, -0.4, 0.4, 1]) oval(u * 9, -99 + Math.abs(u) * 4, 4, 8.5, '#8a5a34', u * 0.8); }, -tilt(0) * 1.45);
      if (f < 0.4) S.altar(328, 206, 0.8, now, 22 * (1 - f * 2.5)); else for (const [u, w, r] of [[-24, 0, 0.2], [-6, 2, 0.6], [14, 0, -0.3], [32, 3, 0.4], [4, -9, 0.1]]) put(328 + u, 206 + w, 1, () => box(-9, -10, 19, 11, u % 4 ? '#8c7a6a' : '#a08c78', 4), r); if (f > 0.2 && f < 0.98) for (let n = 0; n < 6; n++) oval(290 + n * 20, 206 - RN[n] * 20, 24, 12, 'rgba(216,190,150,.4)');
      const b = breath(now); if (p.bare > 0.5) { const w = Math.sin(now * 3) * 0.08; person('man', 226, 224, { k: 0.9, lean: 0.35 + w, h1: [38, -62], h2: [34, -52], breath: b }); person('brother2', 416, 216, { k: 0.9, face: -1, lean: 0.3 - w, h1: [30, -66], h2: [26, -56], breath: b }); } else { const u = p.go; person('woman2', lerp(110, 246, u), lerp(248, 212, u), { k: lerp(0.95, 0.78, u), step: u < 0.98 ? now * 6 : null, h1: [22, -58], breath: b }); person('brother', lerp(56, 206, u), lerp(258, 220, u), { k: lerp(1, 0.82, u), step: u < 0.98 ? now * 6 : null, nod: 0.12, breath: b }); person('elder', 30, 268, { k: 1.04, nod: 0.1, breath: b }); }
    });
  };
  const field = ({ now, p }) => {
    const v = cam(p, now), r = p.ripe, st = p.storm; sky('noon', v, now, { sun: st > 0.5 ? null : [300, 10, 15], hills: ['#9ab08a', '#7f9a6c'], y: 204 }); if (st > 0.02) lens(v, 0.3, () => fade(st, () => Z.cloudBank(430, 60, 420, 80, now, 1, '#8f96a4', '#6d7484')));
    lens(v, 1, () => {
      flat(212, '#b98a52'); for (let n = 0; n < 6; n++) limb([[-1500, 226 + n * 15], [1900, 224 + n * 15]], '#a67845', 3); house(20, 226, 1.25); 
      const h = lerp(16, 62, r), x0 = 96; if (r > 0.02) { wheat(x0, 900, 224, h, now); wheat(x0 + 10, 900, 242, h * 1.05, now + 1); }
      const b = breath(now);
      if (p.rest > 0.9) { limb([[46, 172], [46, 178]], '#4a3020', 3); g.beginPath(); g.arc(50, 190, 13, -1.9, 1.2); g.strokeStyle = '#c9ccd2'; g.lineWidth = 4; g.stroke(); limb([[46, 178], [45, 190]], '#8a5a34', 4.4); tree(148, 246, 1.15); person('man', 112, 254, { sit: 1, seat: 12, legs: 'cross', breath: b, h1: [18, -24] }); person('woman', 176, 256, { sit: 1, seat: 12, legs: 'cross', face: -1, breath: b, h1: [22, -30] }); person('child', 146, 262, { k: 0.62, sit: 1, seat: 10, breath: b }); donkey(226, 256, 0.9, now, { face: -1 }); }
      else if (p.rest < 0.3) { person('man', 170, 252, { step: now * 3.4, h1: [30, -56], breath: b, lean: 0.08 }); for (let n = 0; n < 10; n++) { const u = un(now * 0.7 + RN[n]); oval(202 + u * 44, 198 + u * u * 56 - Math.sin(u * 3) * 16, 1.9, 1.5, '#f0d38a'); } oval(160, 208, 11, 9, '#a8743f'); donkey(76, 258, 0.9, now, { go: 1, load: 1 }); }
    });
  };
  const hand = (x, y, k, f, sk, sd) => put(x, y, k, () => { limb([[-60, 40], [-14, 10]], sk, 26); limb([[-14, 10], [6, 4]], sk, 27); for (const [a, b, c] of [[-7, 28, -2], [0, 32, 5], [7, 30, 12]]) limb([[4, 3 + a], [b, a + c]], a > 5 ? sd : sk, 9); limb([[-6, -4], [10, -14], [20, -12]], sk, 9); }, 0, f);
  const all = {
    shard({ now, p }) {
      const v = cam(p, now); wash(['#2f2352', '#7d4672', '#c96f5a']); lens(v, 0.3, () => Z.mount(now, { x: 260, y: 300, k: 1.2, tone: 'dusk' })); 
      lens(v, 1, () => {
        const sk = '#a26a44', sd = '#7d4d30'; glow(200, 130, 170, 0.35, '255,210,160'); limb([[-60, 330], [96, 214]], '#a8543a', 70); limb([[460, 330], [306, 214]], '#823d2a', 70); limb([[72, 184], [124, 246]], '#e8cf9a', 6); limb([[330, 184], [278, 246]], '#e8cf9a', 6);
        limb([[104, 212], [140, 186]], sk, 34); limb([[298, 212], [262, 186]], sd, 34);
        poly([[118, 176], [128, 92], [170, 66], [206, 74], [232, 60], [268, 104], [286, 168], [250, 196], [214, 186], [180, 204], [146, 194]], '#a3937c'); poly([[124, 168], [134, 96], [172, 73], [206, 81], [230, 68], [262, 107], [278, 164], [248, 187], [214, 177], [180, 194], [150, 185]], '#dccfb8'); 
        for (const [y, a, b] of [[104, 146, 182], [104, 192, 236], [122, 142, 206], [122, 216, 256], [140, 140, 172], [140, 182, 224], [158, 146, 186]]) limb([[a, y], [(a + b) / 2, y - 1.6], [b, y + 0.6]], '#a08e74', 3.4);
        for (const [y, o] of [[158, 0], [172, 5], [186, 12]]) { limb([[126 + o, y + 16], [156 + o, y]], sk, 11); limb([[276 - o, y + 16], [246 - o, y]], sd, 11); } limb([[118, 190], [124, 146]], sk, 12); limb([[284, 190], [280, 146]], sd, 12);
      });
    },
    calf: calfSet, calfF: calfSet, cut, cutD: cut,
    herd({ now, p }) {
      const v = cam(p, now), C = SINAI.dusk; sky('dusk', v, now, { hills: [C.shade, C.face], y: 212 }); lens(v, 0.55, () => Z.mount(now, { x: 20, y: 216, tone: 'dusk', cloud: 1 }));
      lens(v, 1, () => { flat(222, C.ground); pebbles(240, C.lit, C.edge); const u = p.go * 110; for (let n = 0; n < 9; n++) sheep(120 + (n % 5) * 34 + u + RN[n] * 14, 236 + (n > 4 ? 18 : 0) - Math.abs(Math.sin(now * 5 + n)) * 2, 0.9, now + n, n % 4 ? '#f0dccb' : '#6f564c', 1, 0); person('servant', 66 + u, 246, { step: now * 5, h1: [20, -58], breath: 0 }); S.staff(86 + u, 246, 78, 1); person('child', 92 + u, 262, { k: 0.64, step: now * 7, h1: [20, -66] }); });
    },
    trail: trail('dawn'), trailD: trail('day'), top, topB: top, folk,
    /** 父亲、儿子、孙子走在一条路上，父亲的影子拖得很长，盖到后面的人身上 */
    gens({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [60, 118, 20], hills: ['#8a5f7a', '#6a4a66'], y: 212 });
      lens(v, 1, () => { flat(224, '#a06a58'); poly([[-1500, 236], [1900, 234], [1900, 262], [-1500, 266]], '#b98068'); const q = [['elder', 110, 1], ['man', 196, 0.94], ['brother2', 272, 0.84], ['child', 336, 0.62]]; const L = p.on * 330; fade(0.62, () => poly([[104, 254], [112, 246], [112 + L * 0.6, 238], [112 + L, 232], [130 + L, 240], [126 + L, 256], [112 + L * 0.6, 262], [108, 260]], '#2c1430')); q.forEach(([w, x, k], n) => { person(w, x, 254, { k, face: 1, nod: 0.12 + n * 0.04, step: now * 2.6 + n, breath: 0 }); }); });
    },
    door({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#7d5a78', '#5f4a66'], y: 206 });
      lens(v, 1, () => { flat(228, '#a07850'); for (const x of [-190, 560]) house(x, 230, 1.5, 0.7, '#b98f70', '#96705a'); box(-1500, 40, 1600, 190, '#c79f78'); box(-1500, 30, 1610, 14, '#96705a'); box(36, 118, 52, 112, '#ffcf82', 3); limb([[36, 230], [36, 118], [88, 118], [88, 230]], '#6b4530', 6); glow(62, 180, 120, 0.5, '255,200,120'); house(372, 230, 1.7, 1, '#b98f70', '#96705a'); const b = breath(now), x = lerp(300, 158, p.come); person('man', 80, 240, { breath: b, h1: [14, -42] }); person('brother', x, 244, { face: -1, step: p.come < 0.98 ? now * 6 : null, breath: b, lean: 0.06, h1: [26, -74 - Math.sin(now * 3) * 3], h2: [16, -44] }); jar(x - 18, 246 - 40, 0.4, '#a03f4f'); });
    },
    table({ now, p }) {
      const v = cam(p, now); wash(['#4a2f36', '#7a4f44', '#9a6a50']); 
      lens(v, 1, () => {
        for (let n = 0; n < 34; n++) box(-600 + RN[n] * 1500, -60 + RN[n + 40] * 250, 24, 4, 'rgba(50,28,28,.2)', 2); box(-1600, 222, 3600, 900, '#7a5340');
        // 墙上一个龛，里面立着他们的神像
        g.beginPath(); g.moveTo(160, 134); g.lineTo(160, 84); g.arc(200, 84, 40, Math.PI, 0); g.lineTo(240, 134); g.closePath(); g.fillStyle = '#35202a'; g.fill(); glow(200, 104, 70, 0.6, '255,170,90'); idol(200, 134, 1.25, '#b08a4a'); box(152, 134, 96, 6, '#5a3a2c', 2); oil(174, 134, 0.6, now); oil(226, 134, 0.6, now + 3); 
        const b = breath(now), e = p.eat; person('brother', 306, 250, { sit: 1, seat: 22, face: -1, breath: b, h1: [38, -52] }); person('man', 94, 250, { sit: 1, seat: 22, breath: b, h1: e > 0.5 ? [lerp(38, 24, 0.5 + 0.5 * Math.sin(now * 1.4)), lerp(-48, -72, 0.5 + 0.5 * Math.sin(now * 1.4))] : [28, -44], nod: 0.06 });
        box(124, 200, 152, 9, '#a8743f', 3); box(136, 208, 9, 42, '#7a5230'); box(256, 208, 9, 42, '#7a5230'); oval(196, 199, 34, 6, '#d8c7a4'); poly([[170, 197], [178, 182], [200, 176], [218, 184], [224, 197]], '#9a4f32'); poly([[178, 182], [200, 176], [206, 184], [186, 188]], '#c07048'); limb([[222, 190], [238, 182]], '#f0e2c4', 5); for (let n = 0; n < 4; n++) { const u = un(now * 0.2 + n / 4); oval(190 + n * 8 + Math.sin(u * 6 + n) * 3, 172 - u * 30, 4 + u * 4, 5, `rgba(255,240,220,${0.18 * Math.sin(Math.PI * u)})`); } jar(256, 201, 0.7, '#7a2f3a'); for (const x of [146, 240]) { poly([[x - 6, 188], [x + 6, 188], [x + 4, 200], [x - 4, 200]], '#c9a04a'); oval(x, 188, 6, 2, '#7a2030'); }
      });
    },
    shrine, shrineD: shrine, field, fieldR: field,
    /** 无酵饼：两只手掰开一张薄饼 */
    bread({ now, p }) {
      const v = cam(p, now), t = p.tear; wash(['#e9c79a', '#d9a878', '#b98058']); lens(v, 0.4, () => { box(250, -60, 190, 190, '#8fc0d4', 6); poly([[250, 100], [330, 82], [440, 96], [440, 130], [250, 130]], '#8fb068'); limb([[250, -60], [250, 130], [440, 130]], '#7a5338', 9); limb([[344, -60], [344, 130]], '#7a5338', 5); });
      lens(v, 1, () => { box(-1600, 216, 3600, 900, '#a8743f'); limb([[-1600, 216], [1900, 216]], '#c99a62', 5); oval(196, 236, 96, 15, '#7a5230'); oval(196, 232, 92, 14, '#d8c7a4'); for (const [x, y] of [[160, 226], [234, 226], [196, 221]]) { oval(x, y, 40, 9, '#c99a56'); oval(x, y - 2, 39, 8, '#ecc98a'); for (let n = 0; n < 6; n++) oval(x - 24 + n * 10, y - 3 + (n % 2) * 3, 3, 1.4, '#a8703a'); }
        const d = t * 15; for (const f of [-1, 1]) put(200 + f * d, 160, 1, () => { g.beginPath(); g.moveTo(0, -30); g.lineTo(4, -16); g.lineTo(-2, 0); g.lineTo(5, 14); g.lineTo(0, 30); g.bezierCurveTo(34, 34, 52, 14, 52, 0); g.bezierCurveTo(52, -16, 34, -34, 0, -30); g.closePath(); g.fillStyle = '#ecc98a'; g.fill(); g.strokeStyle = '#c99a56'; g.lineWidth = 2.6; g.stroke(); for (const [u, w] of [[14, -14], [28, 4], [16, 14], [36, -8]]) oval(u, w, 4, 2.6, '#b57d42'); }, f * t * 0.2, f);
        hand(114 - d, 168, 1, 1, '#a26a44', '#8f5c3c'); hand(286 + d, 168, 1, -1, '#a26a44', '#8f5c3c'); if (t > 0.1) for (let n = 0; n < 8; n++) { const u = un(now * 0.5 + RN[n]); oval(200 + (RN[n + 9] - 0.5) * 24, 172 + u * 50, 1.8, 1.4, `rgba(200,150,80,${1 - u})`); } });
    },
    road({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { hills: ['#a8849a', '#86889a'], y: 200 });
      lens(v, 1, () => { flat(208, '#9aa860'); wheat(-300, 90, 236, 26, now); poly([[-1500, 262], [100, 250], [250, 226], [330, 200], [344, 200], [300, 236], [180, 270], [-1500, 300]], '#e0bf8c'); poly([[250, 208], [300, 186], [350, 176], [410, 186], [470, 210]], '#8a9a58'); glow(352, 150, 130, 0.7, '255,240,196'); tent(350, 180, 0.5, 0.6, '#8f5a48', '#6b4038'); for (let n = 0; n < 15; n++) { const u = cl((n / 15) * 0.95 + p.go * 0.12 - 0.05), x = u < 0.6 ? lerp(-120, 200, u / 0.6) : lerp(200, 332, (u - 0.6) / 0.4), y = u < 0.6 ? lerp(266, 244, u / 0.6) : lerp(244, 202, (u - 0.6) / 0.4); Z.tiny(x, y - Math.abs(Math.sin(now * 5 + n * 2)) * 1.6, lerp(2.3, 0.75, u), n * 3); } sheep(34, 268, 0.9, now); });
    },
    first({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [70, 10, 14], hills: ['#8fae94', '#7a9a78'], y: 204 });
      lens(v, 1, () => { flat(218, '#a8b068'); house(-40, 226, 1.4); for (let n = 0; n < 12; n++) limb([[-60 + n * 46, 224], [-60 + n * 46, 196]], '#8a5a34', 4); limb([[-60, 204], [560, 204]], '#8a5a34', 3.4); donkey(150, 246, 1.25, now, { c: '#a89a92' }); donkey(214, 250, 0.72, now); person('man', 268, 248, { face: -1, breath: breath(now), h1: [lerp(20, 30, p.swap), -44] }); sheep(lerp(330, 306, p.swap), 256, 0.72, now, '#fbf5e8', -1); limb([[238, 206], [lerp(316, 292, p.swap), 240]], '#8a5a34', 1.6); person('woman', 356, 248, { face: -1, breath: breath(now), h1: [16, -62], h2: [12, -55] }); put(343, 184, 1, () => { oval(0, 0, 12, 7, '#e9dcc0', 0.4); oval(-8, -5, 4.8, 4.8, '#b57c55'); }); });
    },
    /** 第一篮收成 */
    fruit({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { hills: ['#a8849a', '#86889a'], y: 200 }); lens(v, 0.7, () => { flat(206, '#b98a52'); wheat(-500, 900, 222, 40, now); });
      lens(v, 1, () => { flat(236, '#c79a5e'); glow(200, 180, 150, 0.4, '255,236,180'); for (let n = 0; n < 9; n++) { const u = (n - 4) / 4; limb([[200 + u * 26, 206], [200 + u * 46, 150 + Math.abs(u) * 16]], '#c9953a', 3.4); oval(200 + u * 49, 143 + Math.abs(u) * 16, 4, 10, '#f0cf74', u * 0.5); } for (const [x, y, c] of [[160, 200, '#7a2f4f'], [174, 193, '#8f3a5f'], [168, 206, '#6d2846'], [186, 201, '#8f3a5f'], [212, 198, '#6f8a3a'], [226, 203, '#7f9a42'], [240, 198, '#c2413c'], [250, 205, '#a83632']]) oval(x, y, 11, 10, c); poly([[138, 202], [262, 202], [244, 254], [156, 254]], '#a8743f'); for (let n = 0; n < 5; n++) limb([[142 + n * 3, 211 + n * 10], [258 - n * 3, 211 + n * 10]], '#855827', 3); for (let n = 0; n < 9; n++) limb([[148 + n * 13, 206], [156 + n * 11, 252]], 'rgba(214,166,100,.6)', 2.4); limb([[136, 202], [264, 202]], '#d3a363', 7); hand(112, 226, 1, 1, '#a26a44', '#8f5c3c'); hand(288, 226, 1, -1, '#a26a44', '#8f5c3c'); });
    },
    goat({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#7d5a78', '#5f4a66'], y: 206 });
      lens(v, 1, () => { flat(222, '#8a7a50'); rock(330, 240, 1.4); const G = (x, y, k, c, d, f, horn) => put(x, y, k, () => { for (const u of [-15, 12]) limb([[u, -18], [u, 0]], d, 4.4); for (const u of [-10, 17]) limb([[u, -18], [u, 0]], c, 4.4); oval(0, -26, 22, 11, c); poly([[10, -32], [22, -50], [32, -46], [22, -20]], c); const w = Math.sin(now * 1.2) * 1.5; oval(31, -48 + w, 9, 6, c, 0.4); limb([[24, -50 + w], [17, -46 + w]], d, 4); if (horn) { limb([[27, -53 + w], [20, -64 + w], [12, -66 + w]], '#d8c7a4', 3); limb([[36, -42 + w], [35, -35 + w]], d, 3); } limb([[-20, -32], [-27, -38]], d, 4); }, 0, f); G(176, 252, 1.35, '#c9b8a4', '#9a8874', 1, 1); G(256, 254, 0.66, '#f0e6d6', '#c9b8a4', -1, 0); });
    },
    /** 山上的云，太阳和月亮一次次过去 */
    days({ s, now, p }) {
      const u = un(now * 0.22), night = cl(Math.sin(u * 6.283 - 0.5) * 2.2 * -1 + 0.2), v = cam(p, now), C = SINAI.day; sky('day', v, now, { hills: null }); fade(night, () => wash(['#0b0f2c', '#1a2350', '#3a3f70'])); if (night > 0.3) lens(v, 0.12, () => stars(night, now));
      const arc = (q, r, c, gl) => { if (q < 0 || q > 1) return; const x = lerp(-160, 560, q), y = 150 - Math.sin(q * Math.PI) * 190; lens(v, 0.14, () => { glow(x, y, r * 6, 0.6, gl); oval(x, y, r, r, c); }); }; arc((u - 0.02) / 0.6, 15, '#ffeebd', '255,226,160'); arc((u - 0.6) / 0.38, 12, '#f1ecd8', '200,215,255');
      const M = (tone) => { lens(v, 0.6, () => Z.mount(now, { x: 200, y: 216, tone, cloud: 1, light: 0.8 })); lens(v, 1, () => { flat(222, SINAI[tone].ground); Z.camp(now, { y: 250, rows: 3, k: 0.95, lit: tone === 'night' ? 1 : 0, people: 0.4 }); }); }; M(night > 0.5 ? 'night' : 'day');
    },
    /** 石版近看：一行一行刻上去 */
    write({ now, p }) {
      const v = cam(p, now); wash(['#6a5a74', '#a8909a', '#dcc0a8']); lens(v, 0.3, () => { glow(200, 40, 300, 0.7, '255,240,200'); for (let n = 0; n < 14; n++) oval(un(RN[n] + now * 0.01) * 1100 - 350, 20 + RN[n + 20] * 220, 100, 26, 'rgba(255,248,238,.22)'); });
      lens(v, 1, () => { poly([[-1500, 236], [1900, 230], [1900, 1100], [-1500, 1100]], '#8f6250'); limb([[-1500, 236], [1900, 230]], '#c8967a', 5); glow(200, 140, 190, 0.35 + 0.35 * p.marks, '255,232,170');
        for (const f of [-1, 1]) put(200 + f * 62, 240, 1, () => { poly([[-55, 0], [-55, -128], [-36, -158], [0, -168], [36, -158], [55, -128], [55, 0]], '#a3937c'); poly([[-50, -2], [-50, -126], [-32, -153], [0, -162], [31, -153], [48, -126], [48, -2]], '#dccfb8'); for (let r = 0; r < 5; r++) { const t = p.marks * 10.2 - r - (f > 0 ? 5 : 0), y = -124 + r * 25; let x = -38; for (let n = 0; n < 3; n++) { const w = 15 + RN[r * 5 + n + (f > 0 ? 40 : 0)] * 16, a = cl(t * 3 - n), x1 = Math.min(38, x + w); if (a > 0.02 && x1 > x + 4) { limb([[x, y], [lerp(x, (x + x1) / 2, cl(a * 2)), y - 1.4], [lerp(x, x1, a), y + 0.6]], '#8f7a5c', 4.4); if (a < 0.98) glow(lerp(x, x1, a), y, 26, 0.9, '255,226,150'); } x = x1 + 7; } } }); });
    },
    down, downE: down,
    inside({ now, p }) {
      const v = cam(p, now); wash(['#3f2a2c', '#5a3a34', '#6b4638']); lens(v, 1, () => { cloth(); glow(330, 150, 270, 0.85, '255,238,196'); glow(330, 150, 110, 0.8, '255,248,224'); poly([[250, 232], [420, 232], [380, 300], [60, 300]], 'rgba(255,240,200,.26)'); box(110, 234, 190, 9, '#b8553f', 4); for (let n = 0; n < 9; n++) limb([[122 + n * 20, 235], [122 + n * 20, 242]], '#e8c47a', 2.4); jar(30, 236, 0.9, '#a8623c'); oil(76, 236, 1, now); const w = p.veil, up = w > 0.03 && w < 0.97; face(196, 242, { shine: 1, veil: w, now }, () => person('mosesold', 196, 242, { breath: breath(now), h1: up ? [18, -96] : [26, -52], h2: up ? [13, -96] : [22, -46] })); if (w < 0.03) { poly([[214, 192], [226, 190], [230, 214], [222, 224], [212, 214]], '#efe6d2'); limb([[219, 194], [221, 219]], '#cfc3a6', 1.2); } });
    },
    /** 营地中间空着一块地 */
    last({ now, p }) {
      const v = cam(p, now), C = SINAI.dusk; sky('dusk', v, now, { hills: [C.shade, C.face], y: 208 }); lens(v, 0.55, () => Z.mount(now, { x: 330, y: 212, k: 0.95, tone: 'dusk', cloud: 0.8, light: 0.4 }));
      lens(v, 1, () => { flat(212, C.ground); Z.camp(now, { x0: -900, x1: 1300, y: 224, rows: 2, k: 0.9, lit: 1, people: 0.5 }); tent(-70, 262, 1.1, 1); tent(470, 258, 1.1, 1); const b = breath(now); face(96, 246, { shine: 1, veil: 1, now }, () => person('mosesold', 96, 246, { breath: b })); person('aaron', 58, 250, { breath: b }); person('woman', 338, 246, { face: -1, breath: b, h1: [20, -46], h2: [17, -42] }); person('man', 376, 250, { face: -1, breath: b }); person('child', 312, 254, { k: 0.62, face: -1, breath: b }); });
    },
  };
  return all;
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
