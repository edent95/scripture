// 《但以理书》第 4 章，「讲成故事」的写法：王自己写信讲他的事。他梦见顶到天的树被砍倒，但以理说那就是他；十二个月以后他像牛一样吃草，直到抬起头来。
// 人是平涂的（people.js），长相在 bible-stage.js，王宫与城在 babylon-stage.js；天上来的只画成光。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BABYLON_FOLK, BED, HALL, babylonStage } from './babylon-stage.js';

const NEB = FOLK.nebuchadnezzar;
const MORE = {
  ...BABYLON_FOLK,
  scribe: { ...FOLK.wiseman, top: '#e6d6b4', cloth: '#e6d6b4', shade: '#c4b088', sash: '#2f7f7a', turban: '#d8cfb8' },
  bare: { ...NEB, crown: 0 }, // 王冠掉了以后
  wild: { ...NEB, crown: 0, top: '#5f6684', cloth: '#5f6684', shade: '#494f6a', sash: '#4a4038', edge: '#6a6f8a', gown: 0 }, // 在田野里：袍子破旧了
  lord1: { ...FOLK.wiseman, top: '#b8433a', cloth: '#b8433a', shade: '#92322c', sash: '#f0b451', turban: '#e6d2a4', beard: '#2a1c1a', hair: '#2a1c1a' },
  lord2: { ...FOLK.wiseman, top: '#2f7f7a', cloth: '#2f7f7a', shade: '#22625e', sash: '#e8cf9a', turban: '#c98a3c', beard: '#4a3024', hair: '#4a3024' },
};

const START = {
  letter: { cx: 200, cy: 130, z: 0.85, look: 0, end: 0 },
  room: { cx: 210, cy: 150, z: 1, up: 0, night: 1, lamp: 0.35, win: 0 },
  hall: { cx: 200, cy: 130, z: 0.8, wise: 1, dan: 0, lean: 0, hand: 0, near: 0, bow: 0 },
  tree: { cx: 200, cy: 170, z: 1.1, grow: 0.12, sky: 0, watcher: 0, flee: 0, fall: 0, band: 0, man: 0, king: 0, dawn: 0 },
  roof: { cx: 200, cy: 130, z: 0.8, kx: 60, arms: 0, voice: 0, crown: 0, walk: 0 },
  city: { cx: 200, cy: 120, z: 0.8, out: 0, home: 0, night: 0, beam: 0 },
  field: { cx: 200, cy: 140, z: 0.85, night: 0, dry: 0, long: 0, down: 1, up: 0, dawn: 0, lords: 0, stand: 0, robe: 0, hand: 0, light: 0 },
};
export const BEATS = chain(START, [
  ['王在念他的信', 'letter', 7, { cx: 222, cy: 140, z: 1.05 }],
  ['看了看自己的手', 'letter', 6, { cx: 300, cy: 142, z: 2.7, look: 1 }],
  ['仗打赢了', 'city', 7, { cx: 200, cy: 128, z: 0.95 }],
  ['他猛地坐了起来', 'room', 7, { cx: 196, cy: 168, z: 1.6, up: 1, lamp: 0.2 }],
  ['窗外还是他的城', 'roof', 7, { cx: 150, cy: 118, z: 1.2 }],
  ['巴比伦的智者全来了', 'hall', 7, { cx: 190, cy: 132, z: 0.95 }],
  ['他们低下头，互相看', 'hall', 6, { cx: 92, cy: 142, z: 1.7, bow: 1 }],
  ['最后进来的是但以理', 'hall', 7, { cx: 150, cy: 140, z: 1.2, wise: 0.5, dan: 1 }],
  ['王松了一口气', 'hall', 6, { cx: 262, cy: 148, z: 1.65, lean: 1, hand: 1 }],
  ['看见地中央有一棵树', 'tree', 7, { cx: 200, cy: 180, z: 1.35, grow: 0.42 }],
  ['它还在长', 'tree', 8, { cx: 200, cy: 60, z: 0.66, grow: 1 }],
  ['鹿卧在树荫里', 'tree', 7, { cx: 200, cy: 176, z: 1.25 }],
  ['凡有血肉的都从它得吃的', 'tree', 6, { cx: 128, cy: 138, z: 1.3 }],
  ['他喜欢这棵树', 'tree', 7, { cx: 226, cy: 176, z: 1.75, king: 1 }],
  ['一位守望者，一位圣者', 'tree', 7, { cx: 200, cy: -190, z: 0.72, watcher: 1, sky: 0.7 }],
  ['砍倒这棵树', 'tree', 6, { cx: 200, cy: -262, z: 1.35, watcher: 1, sky: 1 }],
  ['鸟一下子全飞了起来', 'tree', 7, { cx: 200, cy: 130, z: 0.8, flee: 1 }],
  ['那么高的树，倒了下来', 'tree', 8, { cx: 220, cy: 120, z: 0.62, fall: 1, king: 0 }],
  ['用铁和铜的链子箍住', 'tree', 7, { cx: 200, cy: 206, z: 2, band: 1, sky: 0.8, watcher: 0.5 }],
  ['给他一颗野兽的心', 'tree', 7, { cx: 160, cy: 200, z: 1.55, man: 1, sky: 1, watcher: 0 }],
  ['他想把国交给谁，就交给谁', 'city', 7, { cx: 200, cy: 100, z: 0.8, night: 1, beam: 1 }],
  ['王看着但以理。', 'hall', 6, { cx: 236, cy: 134, z: 1.2, wise: 0.5, dan: 1, lean: 0.6, hand: 1 }],
  ['但以理说不出话', 'hall', 6, { cx: 168, cy: 172, z: 2.4, hand: 0 }],
  ['反过来安慰他', 'hall', 6, { cx: 256, cy: 150, z: 1.75, lean: 1, hand: 1 }],
  ['但愿这个梦应在恨你的人身上', 'hall', 6, { cx: 196, cy: 160, z: 2, near: 0.5, hand: 0, lean: 0.4 }],
  ['王啊，那棵树就是你', 'hall', 7, { cx: 214, cy: 136, z: 1.1, wise: 0.5, dan: 1, near: 0.5 }],
  ['你的伟大不断增长', 'tree', 7, { cx: 214, cy: 110, z: 0.72, grow: 1, king: 1 }],
  ['他记得那棵树后来怎么样了', 'hall', 6, { cx: 312, cy: 148, z: 2.4, wise: 0.5, dan: 1, near: 0.5 }],
  ['你会被赶出人群', 'hall', 7, { cx: 220, cy: 152, z: 1.5 }],
  ['像喂牛一样', 'field', 7, { cx: 150, cy: 180, z: 1.3, down: 0 }],
  ['可是树墩还在', 'tree', 6, { cx: 196, cy: 208, z: 2.4, fall: 1, flee: 1, grow: 1, band: 1, sky: 0, dawn: 1 }],
  ['但以理往前走了一步', 'hall', 7, { cx: 246, cy: 158, z: 1.8, wise: 0.5, dan: 1, near: 1 }],
  ['也许。王听着', 'hall', 6, { cx: 262, cy: 130, z: 1.05, near: 1 }],
  ['起先他夜里还会醒', 'room', 7, { cx: 214, cy: 160, z: 1.3, up: 0, lamp: 0.1 }],
  ['在巴比伦的王宫上面走着', 'roof', 8, { cx: 170, cy: 124, z: 0.95, kx: 170, walk: 1 }],
  ['那么多砖', 'roof', 6, { cx: 196, cy: 192, z: 1.75, kx: 224 }],
  ['看不见一个穷人', 'roof', 7, { cx: 146, cy: 128, z: 1.35, kx: 230 }],
  ['他张开两只手', 'roof', 7, { cx: 232, cy: 164, z: 1.8, arms: 1 }],
  ['是为了显出我威严的荣耀', 'roof', 6, { cx: 222, cy: 112, z: 0.78, arms: 1 }],
  ['就有声音从天上落下来', 'roof', 7, { cx: 230, cy: 104, z: 1.1, arms: 0, voice: 1 }],
  ['国已经离开你了', 'roof', 6, { cx: 232, cy: 158, z: 2.2, voice: 1 }],
  ['王冠掉下来', 'roof', 7, { cx: 262, cy: 200, z: 2.25, voice: 0.5, crown: 1 }],
  ['他被赶出了人群', 'city', 7, { cx: 212, cy: 150, z: 1.2, out: 1 }],
  ['他两只手撑在地上', 'field', 7, { cx: 204, cy: 196, z: 1.75 }],
  ['露水落在牛的背上', 'field', 7, { cx: 190, cy: 170, z: 1.15, night: 1, long: 0.3 }],
  ['草黄了又青', 'field', 8, { cx: 214, cy: 206, z: 2.3, night: 0, dry: 1, long: 1 }],
  ['看得见巴比伦的城墙', 'field', 7, { cx: 200, cy: 128, z: 0.78, dry: 0, long: 1 }],
  ['那天早上和别的早上一样', 'field', 7, { cx: 222, cy: 236, z: 2.6, dawn: 1, long: 1 }],
  ['他抬起了头。', 'field', 7, { cx: 224, cy: 190, z: 2, up: 1, dawn: 1 }],
  ['我的理智回到了我身上', 'field', 7, { cx: 214, cy: 122, z: 0.95, up: 1, light: 1 }],
  ['他把手举到眼前', 'field', 7, { cx: 232, cy: 182, z: 2.9, hand: 1, up: 1, light: 0.6 }],
  ['他很久没有说过话了', 'field', 7, { cx: 214, cy: 146, z: 1.4, hand: 0, up: 1, light: 1 }],
  ['在田野上一路找', 'field', 7, { cx: 280, cy: 144, z: 1.05, lords: 1, light: 0.3 }],
  ['他们给他披上袍子', 'field', 7, { cx: 236, cy: 150, z: 1.6, lords: 1, stand: 1, robe: 1, light: 0 }],
  ['国真的给他留着', 'city', 7, { cx: 206, cy: 146, z: 1.2, home: 1 }],
  ['信念到最后几句', 'letter', 6, { cx: 146, cy: 206, z: 2, end: 1 }],
  ['那些走路骄傲的人', 'letter', 7, { cx: 288, cy: 128, z: 1.5, end: 1 }],
  ['草是什么味道', 'field', 7, { cx: 330, cy: 236, z: 2, down: 0, dawn: 1 }],
]);

const hex = (c) => c[0] === 'r' ? c.match(/\d+/g).map(Number) : [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };
const wrap = (x) => ((x % 1) + 1) % 1;

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), Y = babylonStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, sky, above, sheep, ridge } = S;
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const crown = (x, y, k = 1, r = 0) => put(x, y, k, () => { poly([[-11, 0], [11, 0], [12, -8], [-12, -8]], '#f4cf7d'); poly([[-12, -7], [-9, -15], [-5, -8], [0, -20], [5, -8], [9, -15], [12, -7]], '#f0bd5a'); oval(0, -12, 2, 2, '#c2413c'); limb([[-10, -3], [10, -3]], '#c98d2c', 1.6); }, r);
  /** 牛，头朝右；h 0 抬着头 → 1 低头吃草 */
  const cow = (x, y, k, now, { c = '#a8683f', d = '#85502f', face = 1, h = 0 } = {}) => put(x, y, k, () => {
    for (const u of [-24, 15]) limb([[u, -26], [u, -2]], d, 8); for (const u of [-17, 23]) limb([[u, -26], [u, -2]], c, 8); oval(0, -40, 35, 18, c); limb([[-33, -46], [-40, -30], [-39, -14 + Math.sin(now * 1.4) * 3]], d, 3);
    const w = Math.sin(now * 1.1 + x) * 1.5; put(26, -46, 1, () => { poly([[-8, -8], [14, -14 + w], [20, 2 + w], [0, 16]], c); limb([[17, -8 + w], [30, 4 + w]], c, 14); oval(32, 6 + w, 6, 6, '#d9b090'); limb([[13, -15 + w], [10, -25 + w], [16, -29 + w]], '#efe3c8', 3.6); limb([[20, -14 + w], [24, -24 + w], [30, -26 + w]], '#efe3c8', 3.6); oval(9, -10 + w, 7, 3.4, d, 0.4); }, h * 0.95);
  }, 0, face);
  /** 鹿，卧着或跑着，头朝右 */
  const deer = (x, y, k, now, { face = 1, run = 0 } = {}) => put(x, y, k, () => {
    const c = '#b8783f', d = '#96602f', t = now * 9, b = run ? -Math.abs(Math.sin(t)) * 6 : 14; if (run) for (const [u, q, e] of [[-16, 0, d], [13, 2.6, d], [-11, 0.8, c], [18, 3.2, c]]) limb([[u, -28 + b], [u + Math.sin(t + q) * 8, -14 + b], [u + Math.sin(t + q) * 16, -2]], e, 3.6); else { limb([[-16, -12], [-4, -3], [8, -2]], d, 4.4); limb([[14, -12], [24, -4], [12, -1]], c, 4.4); }
    oval(0, -30 + b, 23, 10.5, c); oval(-20, -32 + b, 5, 4, '#f2e2c4'); poly([[12, -36 + b], [24, -60 + b], [31, -57 + b], [22, -26 + b]], c); limb([[28, -60 + b], [39, -56 + b]], c, 7); oval(24, -65 + b, 3, 6, d, -0.6); for (const u of [0, 1]) limb([[27 + u * 3, -64 + b], [22 + u * 9, -76 + b], [26 + u * 9, -88 + b]], '#e6d2a8', 2); for (const u of [0, 1]) limb([[22 + u * 9, -76 + b], [16 + u * 20, -83 + b]], '#e6d2a8', 1.8); for (let n = 0; n < 5; n++) oval(-12 + n * 6, -34 + b + (n % 2) * 4, 1.4, 1.4, '#f2e2c4');
  }, 0, face);
  /** 狮子，卧着或跑着，头朝右 */
  const lion = (x, y, k, now, { face = 1, run = 0 } = {}) => put(x, y, k, () => {
    const c = '#d9a24a', d = '#b8823a', t = now * 8.4, b = run ? -Math.abs(Math.sin(t)) * 6 : 13; if (run) for (const [u, q, e] of [[-20, 0, d], [15, 2.6, d], [-14, 0.8, c], [21, 3.2, c]]) limb([[u, -24 + b], [u + Math.sin(t + q) * 8, -12 + b], [u + Math.sin(t + q) * 16, -2]], e, 6); else { limb([[-20, -10], [-6, -4], [4, -4]], d, 8); limb([[14, -10], [30, -4], [40, -4]], c, 7.4); }
    limb([[-26, -30 + b], [-42, -26 + b], [-50, -34 + b + Math.sin(now * 2) * 3]], c, 3.6); oval(-51, -36 + b + Math.sin(now * 2) * 3, 4.4, 4.4, '#8a5227'); oval(0, -29 + b, 29, 12, c); oval(24, -40 + b, 17, 18, '#a8622c'); oval(29, -40 + b, 10.4, 10.4, c); limb([[33, -37 + b], [40, -35 + b]], c, 7); oval(43, -37 + b, 2.6, 2.2, '#5a3426'); oval(24, -52 + b, 4, 4, d);
  }, 0, face);
  const bird = (x, y, k, t, c, face = 1) => put(x, y, k, () => { const w = Math.sin(t) * 9; oval(0, 0, 7, 3.4, c, -0.12); oval(7, -2.4, 3, 2.8, c); limb([[9, -2], [13, -1.4]], '#e8a040', 1.6); poly([[-6, 0], [-14, -2], [-13, 3]], c); poly([[-3, -1], [4, -1], [-2, -4 - w], [-8, -3 - w]], c); }, 0, face);
  const perched = (x, y, k, c, face, now) => put(x, y, k, () => { oval(0, -5, 4.4, 6, c, 0.25); oval(2.4, -12 + Math.sin(now * 2 + x) * 0.6, 3.4, 3.2, c); limb([[5, -12], [8.4, -11]], '#e8a040', 1.6); limb([[-2, -1], [-5, 6]], c, 2.6); }, 0, face);
  const BIRDS = ['#f4ecd8', '#5fa0c0', '#e07a5a', '#f0c050'];

  /** 梦里的大树：树脚在 (200, 232)。grow 1 时高约 470 */
  const CROWN = [[-150, -250, 74], [150, -256, 76], [-96, -210, 66], [100, -214, 68], [-190, -206, 50], [192, -210, 52], [-60, -300, 78], [66, -306, 80], [0, -250, 86], [-120, -330, 66], [124, -336, 66], [0, -376, 80], [-62, -404, 56], [66, -408, 56], [4, -452, 48]];
  const bigTree = (now, { bare = 0, birds = 1, fly = 0, s = 0 } = {}) => {
    const T = '#7a5236', D = '#5f3d2a'; poly([[-44, 4], [-26, -40], [-22, -150], [-34, -230], [34, -230], [24, -150], [28, -40], [48, 4]], T); poly([[8, 4], [8, -230], [34, -230], [24, -150], [28, -40], [48, 4]], D);
    for (const [a, b] of [[-150, -240], [150, -246], [-96, -310], [104, -316], [-10, -390]]) limb([[0, -170], [a * 0.5, lerp(-170, b, 0.6)], [a, b]], T, 13);
    if (bare < 0.98) { const sw = (i) => Math.sin(now * 0.8 + i) * 2.4; CROWN.forEach(([x, y, r], i) => oval(x + sw(i), y + 8, r * 1.06, r * 0.86, '#2f6b45')); CROWN.forEach(([x, y, r], i) => oval(x + sw(i) - 4, y - 5, r * 0.94, r * 0.74, i % 3 ? '#3f8a55' : '#4a9a5c')); CROWN.forEach(([x, y, r], i) => { oval(x + sw(i) - r * 0.2, y - r * 0.32, r * 0.5, r * 0.26, 'rgba(180,220,130,.30)'); for (let n = 0; n < 4; n++) { const fx = x + sw(i) + (RN[i * 4 + n] - 0.5) * r * 1.4, fy = y + (RN[i * 4 + n + 70] - 0.35) * r * 0.8; oval(fx, fy, 6, 6.6, n % 2 ? '#e0662f' : '#f0a83c'); oval(fx - 1.8, fy - 2, 1.8, 1.8, 'rgba(255,240,200,.7)'); } }); }
    if (birds) for (let n = 0; n < 16; n++) { const [x, y, r] = CROWN[n % 15], bx = x + (RN[n + 200] - 0.5) * r * 1.2, by = y + (RN[n + 230] - 0.2) * r * 0.7, t = fly ? cl(s * 0.42 - RN[n] * 0.14) : 0, f = n % 2 ? 1 : -1; if (t <= 0) perched(bx, by, 1.25, BIRDS[n % 4], f, now); else bird(bx + f * t * (260 + RN[n] * 160), by - t * (130 + RN[n + 9] * 150) + Math.sin(now * 3 + n) * 4, 1.5, now * 13 + n, BIRDS[n % 4], f); }
  };
  /** 树墩，中心 (x, y)；band 箍上的链子；sprout 旁边发出的芽 */
  const stump = (x, y, k, band, now, sprout = 0) => put(x, y, k, () => {
    limb([[-30, 0], [-54, 5], [-70, 4]], '#5f3d2a', 9); limb([[32, 0], [56, 6], [74, 4]], '#4f3222', 9); limb([[0, 2], [8, 12]], '#5f3d2a', 9); poly([[-44, 6], [-30, -46], [30, -46], [46, 6]], '#7a5236'); poly([[8, 6], [8, -46], [30, -46], [46, 6]], '#5f3d2a'); for (const u of [-22, -10, 2, 18]) limb([[u, -36], [u * 1.24, -4]], 'rgba(50,28,20,.35)', 2); oval(0, -46, 30, 8, '#d9b078'); oval(-3, -46, 20, 5, '#c4965c'); oval(-5, -46, 10, 2.4, '#d9b078');
    if (band > 0.01) for (const [v, w, c, d] of [[-28, 35, '#7f8794', '#b8c0cc'], [-13, 40, '#b8733a', '#e8a868']]) { const n1 = Math.round(11 * ramp(band, v === -28 ? 0 : 0.3, v === -28 ? 0.65 : 1)); for (let n = 0; n < n1; n++) { const u = -w + (n + 0.5) * (w * 2 / 11), yy = v + Math.sqrt(Math.max(0, 1 - (u / w) ** 2)) * 6; g.beginPath(); g.ellipse(u, yy, 4.6, n % 2 ? 2 : 3.6, 0, 0, 6.2832); g.strokeStyle = n % 2 ? d : c; g.lineWidth = 2.6; g.stroke(); } }
    if (sprout > 0.01) { limb([[24, -44], [30, -60], [28, -44 - 34 * sprout]], '#5f9a4a', 2.6); for (const [u, v, r] of [[34, -58, 0.5], [23, -66, -0.6], [31, -78, 0.2]]) oval(u, lerp(-46, v, sprout), 7 * sprout, 3.6 * sprout, '#7fc060', r); }
  });
  /** 草。c 青 dry 黄 */
  const grass = (x0, x1, y0, y1, n, now, dry, night, h = 13, seed = 0) => { for (let i = 0; i < n; i++) { const u = RN[(i * 3 + seed) % 600], t = RN[(i * 3 + 1 + seed) % 600], x = lerp(x0, x1, u), y = lerp(y0, y1, t), w = Math.sin(now * 1.4 + x * 0.05) * 2.4, c = mix(['#6fa04a', '#5a8f40', '#86b45a'][i % 3], ['#d0b058', '#c09a48', '#dcc070'][i % 3], dry); limb([[x, y], [x + w - 1, y - h * (0.7 + t * 0.6)]], night > 0.01 ? (night > 0.99 ? '#2f4a5c' : c) : c, 2); limb([[x + 2, y], [x + 5 + w, y - h * 0.7]], c, 1.6); } };
  /** 田野里的王：四肢着地。long 头发和指甲多长；up 抬头；face 朝右 */
  const beastman = (x, y, k, now, { long = 0, up = 0, chew = 1 } = {}) => put(x, y, k, () => {
    const C = MORE.wild, sk = C.skin, far = '#7a4e34', b = Math.sin(now * 1.3) * 0.8, hip = [-26, -34], sh = [18, lerp(-34, -44, up) + b], hd = [lerp(35, 30, up), lerp(-19, -62, up) + b + (1 - up) * chew * Math.sin(now * 2.2) * 1.6];
    const hand = (hx, hy, c) => { limb([[hx - 2, hy], [hx + 5, hy]], c, 6); for (let n = 0; n < 3; n++) limb([[hx + 4 + n * 2, hy - 1 + n * 0.8], [hx + 9 + n * 2 + 5 * long, hy + 1 + n * 0.8 + 2 * long]], '#e8d8b8', 1.7); };
    limb([[sh[0] - 4, sh[1] + 4], [sh[0] - 7, -18], [sh[0] - 2, -3]], far, 7); hand(sh[0] - 2, -3, far); limb([[hip[0] - 2, hip[1]], [hip[0] + 13, -6], [hip[0] - 12, -3]], C.shade, 12); limb([[hip[0] - 12, -3], [hip[0] - 20, -3]], far, 5);
    limb([hip, [hip[0] + 19, -5], [hip[0] - 8, -3]], C.cloth, 13); limb([[hip[0] - 9, -3], [hip[0] - 18, -2]], sk, 6); poly([[hip[0] - 11, hip[1] - 9], [-2, -46], [sh[0] + 5, sh[1] - 10], [sh[0] + 9, sh[1] + 9], [0, -22], [hip[0] - 6, hip[1] + 11]], C.top); limb([[hip[0] - 7, hip[1] - 4], [-2, -39], [sh[0] + 2, sh[1] - 3]], C.top, 12); poly([[hip[0] - 4, -24], [hip[0] + 4, -13], [hip[0] + 10, -23], [hip[0] + 18, -12], [hip[0] + 24, -24]], C.top);
    limb([sh, hd], sk, 9); limb([[sh[0] + 3, sh[1] + 3], [sh[0] + 8, -20], [sh[0] + 7, -3]], sk, 8); hand(sh[0] + 7, -3, sk);
    // 头发一缕一缕，像羽毛
    const H = C.hair, H2 = '#3a2c34'; put(hd[0], hd[1], 1, () => { const r = lerp(0.95, -0.35, up); put(0, 0, 1, () => { oval(-2, -1.4, 11, 11.6, H); oval(2.4, 1, 8.8, 10, sk); poly([[-9, -3], [-5, -11], [4, -12.6], [11.4, -5], [3, -5.6], [-3, -1], [-4.4, 4]], H); poly([[-3, 4], [10.8, 2.4], [9 + 2 * long, 13 + 9 * long], [4, 20 + 16 * long], [-1, 12]], H); }, r); });
    const n0 = 5 + Math.round(5 * long); for (let n = 0; n < n0; n++) { const u = n / (n0 - 1), L = lerp(13, 40, long) * (0.8 + RN[n] * 0.4), bx = hd[0] - 6 - u * lerp(4, 9, up), by = hd[1] - 8 + u * 14, dx = lerp(-0.62, -0.5, up), dy = lerp(0.5, 0.92, up), ex = bx + dx * L - n * 0.8, ey = Math.min(-2, by + dy * L), q = Math.sin(now * 1.2 + n) * 1.4; poly([[bx - 3, by - 2], [bx + 4, by + 2], [(bx + ex) / 2 + 5, (by + ey) / 2 + 1], [ex + q, ey], [(bx + ex) / 2 - 5, (by + ey) / 2 - 2]], n % 2 ? H2 : H); }
  });

  const SETS = {
    /** 夜里的大殿：王口述，抄写的人压泥版。end 2 = 许多年后，宝座上换了人 */
    letter({ now, p, B }) {
      const v = cam(p, now), other = B.at.startsWith('换了'); Y.hall(v, now, { night: 1 });
      lens(v, 1, () => {
        const l = p.look; if (other) { person('belshazzar', HALL.seat, HALL.dais, { k: 1.04, face: -1, sit: 1, seat: HALL.sitH, lean: -0.12, h1: [28, -72 + Math.sin(now) * 2], h2: [16, -45] }); const hx = HALL.seat - 28 * 1.04, hy = HALL.dais - 74 * 1.04; Y.vessel('cup', hx - 3, hy + 6, 0.9, 0, 1); person('cupbearer', 206, 238, { k: 0.98, face: 1, lean: 0.12, h1: [26, -62], h2: [20, -56] }); Y.vessel('jug', 232, 190, 0.8, 0, 1); return; }
        person('nebuchadnezzar', HALL.seat, HALL.dais, { k: 1.04, face: -1, sit: 1, seat: HALL.sitH, lean: 0.06 * l, nod: 0.04 + 0.34 * l, h1: [lerp(30, 31, l), lerp(-62 + Math.sin(now * 1.6) * 4, -50, l)], h2: [16, -45], breath: Math.sin(now * 1.3) * 0.7 });
        if (l > 0.4) { const x = HALL.seat - 31 * 1.04, y = HALL.dais - 50 * 1.04; fade(l, () => { for (let n = 0; n < 4; n++) { const t = 3.5 + n * 0.32, a = Math.cos(t), b = Math.sin(t); limb([[x, y], [x + a * 9, y + b * 9]], NEB.skin, 2.8); limb([[x + a * 9, y + b * 9], [x + a * 9.8, y + b * 9.8]], '#e9c9a8', 1.7); } }); }
        const h = p.end > 0.5 ? 2 : Math.sin(now * 5) * 1.6; person('scribe', 128, 262, { k: 1.02, sit: 1, seat: 8, legs: 'cross', lean: 0.2, nod: p.end > 0.5 ? 0 : 0.3, h1: [30 + h, -25], h2: [24, -16] }); const N = p.end > 0.5 ? 26 : 15; put(18, 16, 1, () => { poly([[122, 236], [152, 230], [156, 214], [127, 219]], '#d39a6a'); poly([[122, 236], [152, 230], [153, 234], [123, 240]], '#9a6844'); for (let q = 0; q < N; q++) { const r = Math.floor(q / 6), n = q % 6, x = 130 + n * 4 - r * 0.6, y = 220.8 + r * 3 - n * 0.75; poly([[x, y], [x + 2.2, y - 0.6], [x + 0.8, y + 1.8]], '#7a4a30'); } limb([[141 + h, 219], [146 + h, 208]], '#e8cf9a', 2.2); }); S.oil(84, 266, 1, now); for (let n = 0; n < 4; n++) box(46 - n * 2, 262 - n * 7, 26, 6, n % 2 ? '#c98f62' : '#b07a50', 2);
      });
    },
    /** 寝宫 */
    room({ s, now, p, B }) {
      const v = cam(p, now); Y.bedroom(v, now, { night: 1, lamp: p.lamp });
      const wake = B.at.startsWith('起先') ? ramp(s, 0.4, 1.2) * (1 - ramp(s, 2.6, 4)) : p.up;
      lens(v, 1, () => { Y.sleeper('nebnight', BED.x, BED.top, { up: wake, light: 0.35 + 0.3 * p.lamp, now: now * (wake > 0.5 ? 2.4 : 1), nod: B.at.startsWith('窗外') ? -0.1 : 0.12, h1: wake > 0.6 && !B.at.startsWith('窗外') ? [17, -34] : undefined }); });
    },
    /** 大殿：智者、但以理、王 */
    hall({ now, p, B }) {
      const v = cam(p, now); Y.hall(v, now, { lamps: 0.8 });
      lens(v, 1, () => {
        const still = B.at.startsWith('屋子里'), w = p.wise;
        // 智者们：wise 1 站满 → 0.5 退到左后边
        [['magician', 176, 246], ['wise1', 132, 252], ['wise2', 88, 246], ['wise3', 44, 254], ['wiseman', 2, 248], ['magician', -42, 252], ['wise2', -84, 248]].forEach(([q, x, y], n) => { const back = ramp(w, 1, 0.5), xx = x - (1 - cl((w - 0.5) * 2)) * 150; person(q, xx, y - 4 * back, { k: 0.98, step: still ? null : gait('w' + n, xx), face: p.bow > 0.5 && n % 3 === 1 ? -1 : 1, nod: lerp(0.02, n % 3 === 1 ? 0.05 : 0.42, p.bow) + (still ? 0.2 : 0), h1: n % 2 ? [15, -54] : p.bow > 0.5 && n % 3 === 0 ? [15, -72] : null, h2: n % 2 ? [11, -50] : null, breath: Math.sin(now * 1.3 + n) * 0.5 }); });
        const near = p.near, stunned = B.at.startsWith('但以理说不出话'), dx = lerp(HALL.door - 20, 160, p.dan) + near * 44, plead = B.at.startsWith('但以理往前') || B.at.startsWith('但愿'); if (p.dan > 0.01) person('daniel', dx, 248, { k: 1.03, step: gait('dan', dx), nod: stunned ? 0.36 : plead ? -0.1 : 0.02, h1: stunned ? [15, -50] : plead ? [32, -64 + Math.sin(now * 1.5) * 2] : [16, -52], h2: stunned ? [12, -48] : plead ? [27, -56] : [12, -48], breath: Math.sin(now * (stunned ? 2.6 : 1.4)) * 0.8 });
        const L = p.lean, h = p.hand, sad = B.at.startsWith('他记得') || B.at.startsWith('也许'); person('nebuchadnezzar', HALL.seat, HALL.dais, { k: 1.04, face: -1, sit: 1, seat: HALL.sitH, lean: 0.26 * L, nod: sad ? 0.24 : -0.05 * L, h1: [lerp(20, 34, h), lerp(-45, -58 + Math.sin(now * 1.8) * 2, h)], h2: [16, -44], breath: Math.sin(now * 1.3) * 0.7 });
        person('guard', 436, HALL.dais, { k: 1, face: -1 }); Y.spear(424, HALL.dais);
      });
    },
    /** 梦里：地中央的树 */
    tree({ s, now, p, B }) {
      const v = cam(p, now), G = p.grow, sk = p.sky; sky('noon', v, now, { hills: ['#8fb0a8', '#7fa088'], y: 214 }); if (p.dawn > 0.01) fade(p.dawn, () => sky('dawn', v, now, { sun: [70, 120, 15], hills: ['#a98a92', '#8f8478'], y: 214 })); if (sk > 0.01) fade(sk, () => sky('dusk', v, now, { hills: ['#5a4a6a', '#4a4058'], y: 214 }));
      lens(v, 1, () => {
        const gr = mix(mix('#8fb45e', '#5f7a58', sk), '#a0b868', p.dawn); flat(222, gr); { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 40) q.push([x, 234 + Math.sin(x * 0.01) * 4]); q.push([1900, 1100]); poly(q, mix('#7da24e', '#52694c', sk)); }
        const fl = p.fall, run = p.flee > 0.02, hot = B.at.startsWith('鸟一下子'), rs = hot ? s : run ? 99 : 0;
        if (G < 0.98) for (let n = 0; n < 7; n++) S.bush(-120 + n * 108, 236, 0.7 + RN[n] * 0.5, '#6f9a4e');
        oval(200, 240, 190 * G * (1 - fl), 13 * G * (1 - fl), 'rgba(40,70,40,.32)');
        if (p.watcher > 0.01) { const w = p.watcher; g.save(); g.translate(200, -330); g.scale(0.5, 1.15); glow(0, 0, 210, 0.95 * w, '255,246,214'); glow(0, 0, 100, w, '255,255,240'); g.restore(); above(200, -200, 0.9 * w, now); for (const e of [-1, 1]) poly([[200 + e * 6, -420], [200 + e * 20, -420], [200 + e * 150, 240], [200 + e * 70, 240]], `rgba(255,244,206,${0.13 * w})`); }
        // 树
        const tilt = ramp(fl, 0, 0.92) ** 2.2 * 1.5; if (tilt < 1.45) put(200 + tilt * 26, 234 - (fl > 0.02 ? 40 * cl(fl * 8) * Math.max(0, 1 - tilt) : 0), G, () => bigTree(now, { birds: fl < 0.02, fly: run, s: rs }), tilt);
        if (fl > 0.02) { stump(200, 240, 1, p.band, now, p.dawn); if (tilt >= 1.45) { limb([[262, 236], [560, 226]], '#7a5236', 34); limb([[262, 240], [560, 232]], '#5f3d2a', 20); oval(258, 234, 8, 18, '#d9b078'); CROWN.slice(0, 11).forEach(([x, y, r], i) => oval(470 - y * 0.42 - 70 + x * 0.3, 226 - Math.abs(x) * 0.22 + (i % 3) * 5, r * 0.8, r * 0.5, i % 2 ? '#3a7a4c' : '#2f6b45')); } for (let n = 0; n < 26; n++) { const x = -60 + n * 24 + RN[n] * 12, y = 244 + RN[n + 40] * 44; if (n % 3 === 0) { oval(x, y, 5.4, 5.6, '#e0662f'); oval(x - 1.6, y - 1.8, 1.6, 1.6, 'rgba(255,240,200,.7)'); } else oval(x, y, 7, 2.6, n % 2 ? '#4a8a4c' : '#6fa04a', RN[n] * 2); }
          if (B.at.startsWith('那么高')) for (let n = 0; n < 8; n++) { const u = ramp(s, 2.5, 5) * 1; if (u > 0) oval(250 + n * 44, 236 - u * 14, 40 * u, 16 * u, `rgba(214,200,150,${0.5 * (1 - u)})`); } }
        if (p.watcher > 0.4 || sk > 0.6) for (let n = 0; n < 30; n++) { const u = wrap(now * 0.11 + RN[n]); if (fl < 0.6 && run) oval(20 + RN[n + 30] * 360 + Math.sin(u * 8 + n) * 14, -60 + u * 300, 5, 2.4, n % 2 ? '#4a9a5c' : '#7fb060', u * 9 + n); }
        // 树荫里的走兽
        if (G > 0.6) { const d = hot ? Math.max(0, s - 0.5) * 150 : run ? 9999 : 0; if (d < 900) { deer(70 - d, 250, 1, now, { face: -1, run: d > 0 }); deer(24 - d * 1.15, 262, 0.86, now + 1, { face: d > 0 ? -1 : 1, run: d > 0 }); lion(322 + d, 252, 1, now, { face: d > 0 ? 1 : -1, run: d > 0 }); sheep(262 + d * 0.8, 262, 1.1, now, '#f2ead9', d > 0 ? 1 : -1, d > 0 ? 0 : 0.7); cow(410 + d * 0.9, 256, 0.95, now, { face: d > 0 ? 1 : -1, h: d > 0 ? 0 : 0.8 }); sheep(130 - d, 266, 1.05, now + 3, '#f2ead9', d > 0 ? -1 : 1, d > 0 ? 0 : 0.8); } }
        // 梦里的王，站在树下抬头看
        if (p.king > 0.4 && fl < 0.02) person('nebnight', 218, 262, { k: 0.98, nod: -0.42, lean: -0.06, h1: [16, -52], h2: [12, -48], breath: Math.sin(now * 1.3) });
        // 树墩旁边：一个人的影子，四肢着地
        if (p.man > 0.01) { const m = ramp(p.man, 0.3, 1), x = 92; fade(cl(p.man * 3), () => { if (m < 0.5) person('nebnight', x, 262, { k: 1, lean: m * 1.6, nod: m * 0.6, h1: [24 + m * 20, -46 + m * 30], h2: [18 + m * 20, -44 + m * 30] }); else beastman(x + 6, 262, 1, now, { long: 0.1 }); }); }
        grass(-300, 700, 246, 300, 70, now, 0, sk > 0.6 ? 1 : 0, 10);
      });
    },
    /** 宫顶平台 */
    roof({ s, now, p, B }) {
      const v = cam(p, now); const nite = B.at.startsWith('窗外'); Y.terrace(v, now, nite ? { kind: 'night', lit: 1 } : { kind: 'dusk', lit: 0.8 }); if (nite) return; const w = p.voice;
      if (w > 0.01) { g.fillStyle = `rgba(20,16,50,${0.4 * w})`; g.fillRect(-1600, -900, 3600, 2200); lens(v, 1, () => { above(236, 220, w, now); for (const e of [-1, 1]) poly([[236 + e * 4, -260], [236 + e * 16, -260], [236 + e * 74, 240], [236 + e * 30, 240]], `rgba(255,244,206,${0.16 * w})`); }); }
      lens(v, 1, () => {
        if (B.at.startsWith('那么多砖')) { for (let r = 0; r < 4; r++) for (let n = 0; n < 12; n++) { const x = 70 + n * 23 + (r % 2) * 11, y = 238 + r * 9; box(x, y, 21, 7.4, ['#d9a070', '#c98e60', '#e0ac7c'][(n + r) % 3], 1); if ((n * 3 + r) % 4 === 0) { box(x + 5, y + 2, 11, 3.6, '#a8704a', 1); for (let q = 0; q < 3; q++) limb([[x + 7 + q * 3, y + 2.8], [x + 7.6 + q * 3, y + 4.4]], '#7a4a30', 0.8); } } }
        const x = p.kx, a = p.arms, c = p.crown, st = gait('roof', x), who = c > 0.02 ? 'bare' : 'nebuchadnezzar', up = ramp(w, 0.1, 0.8); oval(x, 247, 26, 4.4, 'rgba(70,40,40,.35)');
        person(who, x, 246, { k: 1.06, step: st, face: B.at.startsWith('看不见') || B.at.startsWith('那么多') ? -1 : 1, lean: -0.05 * a - 0.12 * up + 0.3 * c, nod: -0.1 * a - 0.32 * up * (1 - c) + 0.4 * c, h1: a > 0.05 ? [lerp(8, 34, a), lerp(-42, -98, a)] : up > 0.1 ? [lerp(8, 24, up), lerp(-42, -100, up)] : B.at.startsWith('那么多') ? [22, -56] : null, h2: a > 0.05 ? [lerp(-4, -36, a), lerp(-42, -96, a)] : up > 0.1 ? [lerp(-4, 18, up), lerp(-42, -60, up)] : null, breath: Math.sin(now * (w > 0.4 ? 4 : 1.4)) * 0.8 });
        if (c > 0.01) { const t = B.at.startsWith('王冠') ? s : 9, f = cl(t / 0.8) ** 2, r = ramp(t, 0.8, 2.2); crown(lerp(x + 12, x + 26, f) + r * 34, lerp(136, 252, f) - Math.abs(Math.sin(Math.min(t, 2.2) * 5)) * 6 * (1 - r) * (f >= 1 ? 1 : 0), 1.1, lerp(0.3 * f, 3.4, r) - (r >= 1 ? 1.6 : 1.6 * r)); }
      });
    },
    /** 城门：一次是赶出去，一次是走回来 */
    city({ now, p, B }) {
      const back = p.home > 0.01, out = p.out > 0.01, v = cam(p, now); const nite = B.p.night > 0.5; Y.city(v, now, { kind: nite ? 'night' : out ? 'dusk' : 'day', night: nite ? 1 : out ? 0.3 : 0, ...(nite ? { sun: [330, 20, 12] } : {}) }); if (p.beam > 0.01) lens(v, 0.8, () => { above(200, 190, p.beam, now); for (const e of [-1, 1]) poly([[200 + e * 4, -300], [200 + e * 20, -300], [200 + e * 170, 236], [200 + e * 80, 236]], `rgba(255,244,206,${0.13 * p.beam})`); });
      lens(v, 1, () => {
        if (!out && !back && !nite) { for (const [w, x, y, k, f] of [['man', 92, 244, 0.8, 1], ['woman', 128, 248, 0.78, 1], ['guard', 156, 238, 0.76, 1], ['guard', 248, 238, 0.76, -1], ['elder', 306, 246, 0.8, -1], ['child', 330, 250, 0.52, -1], ['woman2', 372, 248, 0.8, -1]]) person(w, x, y, { k, face: f, breath: Math.sin(now + x) * 0.6 }); S.donkey(30, 252, 0.8, now, { load: 1 }); S.camel(440, 256, 0.8, now, { face: -1, load: 1 }); }
        if (out) { // 城门关上，兵站在门前
          const c = ramp(p.out, 0.3, 0.9); for (const e of [-1, 1]) { const w = 31 * c; box(e < 0 ? 200 - 31 : 200 + 31 - w, 154, w, 78, '#6a4632'); for (let n = 1; n < 4; n++) box(e < 0 ? 169 : 231 - w, 154 + n * 19, w, 3, '#c98d2c'); } person('guard', 166, 242, { k: 0.8, face: 1, h1: [32, -62] }); Y.spear(152, 242, 96); person('guard', 236, 242, { k: 0.8, face: 1, h1: [32, -62] }); Y.spear(224, 242, 96);
          const x = lerp(214, 304, p.out); person('bare', x, 262, { k: 0.92, step: gait('out', x) ?? now * 2.2, lean: 0.42, nod: 0.42, h1: [22, -40], h2: [16, -36] }); }
        if (back) { const x = lerp(330, 214, p.home), y = lerp(268, 252, p.home), mv = p.home < 0.97; person('bare', x, y, { k: 0.9, face: -1, step: mv ? now * 4 : null, nod: -0.05 }); [['lord1', 46, 0], ['lord2', 90, 4], ['wise1', 128, -2]].forEach(([w, d, o], n) => person(w, x + d, y + o, { k: 0.88, face: -1, step: mv ? now * 4 + n + 1 : null, nod: 0.08 })); person('guard', 148, 240, { k: 0.78, face: 1, lean: 0.3, nod: 0.2 }); person('woman', 108, 250, { k: 0.8, face: 1, lean: 0.24, nod: 0.15 }); person('man', 66, 254, { k: 0.84, face: 1, lean: 0.3, nod: 0.2 }); }
      });
    },
    /** 田野：远处看得见城墙；牛在吃草 */
    field({ s, now, p, B }) {
      const v = cam(p, now), n = p.night, D = p.dawn; let dry = p.dry; if (B.at.startsWith('草黄了')) dry = ramp(s, 0.4, 2.4) * (1 - ramp(s, 4, 6.2));
      sky('day', v, now, { hills: null }); if (D > 0.01) fade(D, () => sky('dawn', v, now, { sun: [312, 118, 15], hills: null })); if (n > 0.01) fade(n, () => sky('night', v, now, { sun: [96, 36, 12], hills: null }));
      const N = (c) => (n > 0.01 ? mix(c, '#1f2850', 0.72 * n) : c);
      // 远处的巴比伦
      lens(v, 0.4, () => { ridge(206, 14, N('#b8b48a'), 0.011, 1); Y.ziggurat(74, 200, 0.42, n * 0.9); Y.roofs(-40, 210, 201, 15, n, n, 8); box(-90, 190, 330, 15, N('#d3a673')); Y.teeth(-90, 240, 190, N('#d3a673'), 7); box(-90, 197, 330, 4, N('#2b63a6')); Y.gate(140, 206, 0.17, n); });
      lens(v, 1, () => {
        const c1 = mix('#9cba62', '#d8bd6c', dry), c2 = mix('#7fa650', '#c9a858', dry); box(-1600, 206, 3600, 900, N(dry > 0.01 ? '#b8b060' : '#9cba62')); if (dry < 0.01 && n < 0.01) box(-1600, 206, 3600, 900, c1); { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 40) q.push([x, 228 + Math.sin(x * 0.012) * 5]); q.push([1900, 1100]); poly(q, n > 0.01 ? N('#7fa650') : c2); }
        grass(-300, 720, 214, 240, 50, now, dry, n, 9, 100); S.palm(-60, 226, 0.9, now); S.bush(440, 226, 1, N('#6f9a4e')); S.bush(-10, 224, 0.8, N('#6f9a4e'));
        const far = D > 0.5 ? 40 : 0; cow(22 - far, 244, 0.98, now, { c: N('#7d5a48'), d: N('#614334'), h: 0.9 }); cow(330 + far * 2 + p.lords * 160, 240, 0.9, now + 2, { face: -1, c: N('#a8683f'), d: N('#85502f'), h: 0.5 + 0.4 * Math.sin(now * 0.4) }); cow(86 - far, 232, 0.72, now + 4, { c: N('#c9a07a'), d: N('#a47c58'), h: 0.8 });
        if (p.light > 0.01) above(214, 210, p.light, now);
        if (B.p.down > 0.5) {
          const st = p.stand, up = p.up, y = 258; oval(206, y + 1, 46, 5, 'rgba(50,70,40,.32)');
          if (st < 0.02 && up < 0.5) beastman(200, y, 1.12, now, { long: p.long, up: B.at.startsWith('他抬起了头') || up > 0 ? up * 2 * 0.9 : 0 });
          else { // 直起身来，跪坐着；后来有人扶他站起来
            const sit = 1 - st, H = '#17131a', rb = ramp(p.robe, 0.3, 0.8), who = rb > 0.5 ? 'bare' : 'wild', hd = p.hand, talk = B.at.startsWith('他很久'), k = 1.1, X = 204; const lk = up * (1 - hd), hx = lerp(18, 30, hd), hy = lerp(-32, -62, hd), seat = lerp(12, 24, st);
            const hair = (1 - rb); if (hair > 0.02) fade(hair, () => put(X, y, k, () => { const top = lerp(-62, -97, st); for (let q = 0; q < 6; q++) { const w = Math.sin(now * 1.1 + q) * 1.4; poly([[-7 - q * 1.6, top - 4 + q * 3], [2, top + 4 + q], [-6 - q * 2, top + 26 + q * 3], [-16 - q * 2.6 + w, top + 42 + q * 2]], q % 2 ? '#3a2c34' : H); } }));
            person(who, X, y, { k, sit: st > 0.6 ? 0 : sit, seat, legs: st > 0.5 ? 'front' : 'cross', nod: -0.4 * lk + 0.12 * hd - 0.1 * (talk ? 1 : 0), lean: 0.02, h1: st > 0.5 ? [20, -52] : [hx, hy], h2: st > 0.5 ? null : talk ? [22, -44] : [14, -24], breath: Math.sin(now * 1.6) });
            if (hd > 0.3) { const ax = X + hx * k, ay = y + hy * k; fade(ramp(hd, 0.3, 0.8), () => { for (let q = 0; q < 4; q++) { const t = -2.0 + q * 0.42, a = Math.cos(t), b = Math.sin(t); limb([[ax, ay], [ax + a * 9, ay + b * 9]], NEB.skin, 2.8); const ex = ax + a * 9, ey = ay + b * 9; g.beginPath(); g.moveTo(ex, ey); g.quadraticCurveTo(ex + a * 9, ey + b * 9, ex + a * 9 + 6, ey + b * 9 + 5); g.strokeStyle = '#8f7a52'; g.lineWidth = 1.9; g.lineCap = 'round'; g.stroke(); } }); } }
          if (p.lords > 0.01) { const e = (1 - p.lords) * 260, t = p.stand; [['lord1', lerp(300, 246, t), 260, 0], ['lord2', lerp(346, 166, t > 0.02 ? 0 : 0), 256, 1], ['wise1', 392, 262, 2]].forEach(([w, x, yy, q]) => { const xx = x + e; person(w, xx, yy, { k: 1.04, face: -1, step: gait('l' + q, xx), lean: q === 0 ? 0.14 + 0.06 * t : 0.05, h1: q === 0 ? (t > 0.5 ? [28, -70] : [32, -58]) : q === 1 ? [22, -58] : null, h2: q === 1 ? [18, -54] : q === 0 && t > 0.5 ? [24, -58] : null }); if (q === 1) { if (p.robe < 0.5) { poly([[xx - 36, 194], [xx - 10, 190], [xx - 6, 214], [xx - 34, 218]], '#2f4f9f'); limb([[xx - 35, 217], [xx - 7, 213]], '#f4cf7d', 2); } else crown(xx - 22, 196, 1); } }); }
        }
        // 前面的草和露水
        grass(-260, 700, 262, 304, 90, now, dry, n, 15, 300); if (n > 0.3 || D > 0.3) { const a = Math.max(n, D); for (let q = 0; q < 44; q++) { const x = 20 + RN[q + 60] * 420, y = 246 + RN[q + 120] * 44, t = 0.5 + 0.5 * Math.sin(now * 1.8 + q); oval(x, y, 1.7, 2, `rgba(${n > 0.3 ? '200,220,255' : '255,250,226'},${a * (0.45 + 0.5 * t)})`); } }
        if (n > 0.3) for (let q = 0; q < 26; q++) { const u = wrap(now * 0.08 + RN[q]); oval(40 + RN[q + 30] * 330, 70 + u * 180, 1.1, 1.6, `rgba(206,222,255,${0.6 * Math.sin(Math.PI * u) * n})`); } if (n > 0.3) { for (const [x, y] of [[172, 208], [190, 204], [206, 206], [40, 194], [62, 193], [80, 196]]) oval(x, y, 1.6, 1.8, `rgba(220,234,255,${0.6 + 0.35 * Math.sin(now * 2 + x)})`); }
      });
    },
  };
  return SETS;
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
