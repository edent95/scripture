// 《尼希米记》「讲成故事」共用的耶路撒冷：断墙与城门（塌的、修到一半、修完）、城内街道、水门前广场、尼希米的屋子，加上这几章反复出现的配角、工具和兵器。
// 用法：import { NEH_FOLK, WALL, STREET, PLAZA, ROOM, nehemiahStage } from './nehemiah-stage.js'；
//   const S = bibleStage(K, { ...NEH_FOLK, 自己的配角 }), J = nehemiahStage(S, K)；（K 就是 sets 收到的那个）
//   const v = S.cam(p, now); J.wall(v, now, { build: p.build }); S.lens(v, 1, () => { 画人 }); J.night(time);
// 每个布景都画满整个背景（自己盖满，不用另画天）。人的脚底 y = 238–246。time：'day' | 'dawn' | 'dusk' | 'night'。人画完以后叫 J.night(time)，夜里和傍晚整个画面压暗一点（灯、火把画在它后面）。
//   wall(v, now, { time, view, build, gate, open, rubble, scaffold })   城墙和一座城门，正面看
//       build 0 塌的 → 0.5 修到一半（缺口堵上了，约一个人高）→ 1 修完带墙垛；中间任何数都行，慢慢变会一块一块长出来
//       gate 'burnt' 烧剩的门 | 'frame' 新门框、还没有门扇（6 章 1 节）| 'doors' 装好门扇，open 0 关 → 1 开 | 'none' 没有城门，整条都是墙
//       view 'out' 从城外看（墙后面是城里的房子和殿）| 'in' 从城里看（墙后面是山）
//       rubble 0–1 墙脚的碎石（不写就跟着 build 变少）；scaffold 0–1 木架子
//   street(v, now, { time, ruin, lit })             城里的街。ruin 1 房子多半塌了 → 0 住满了人；lit 亮几成的窗
//   plaza(v, now, { time, build, gate, open, platform })   水门前的广场（从城里看水门）。platform 1 = 以斯拉站的木台（8 章）
//   room(v, now, { time, lamp, build, table, open }) 尼希米在耶路撒冷的屋子：左边窗外看得见城墙（build 同上），中间一张桌子，右边一扇门 open
// 零件：run（一段墙，可以放在任何远近）、gateway、stone、pile、beam、scaffold、basket、hammer、trowel、sword、spear、shield、bow、horn、torch、letter、city、tone、span、mule（骑着的牲口）、kneel（跪着的人）。
import { cl, lerp } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';

/** 城墙：墙脚 y = foot，一层石头高 course；修完的墙顶 y = top（人可以站上去）；城门洞正中 x = gate，宽 74，两边门楼到 gate ± 94。墙上任何一处现在多高用 J.topAt(x, build) 问 */
export const WALL = { floor: 240, foot: 228, course: 16, top: 68, gate: 270 };
/** 街：人站 y = 240；尼希米的屋子门口 x = door */
export const STREET = { floor: 240, door: 318 };
/** 广场：水门正中 x = gate；木台正中 x = platform，台面 y = deck（人站在上面 k 0.95），台阶在台子左边；群众站 x -100–210、y 240–258 */
export const PLAZA = { floor: 242, gate: 120, platform: 312, deck: 184 };
/** 屋子：桌子 x = table（高 34）；凳子 x = stool（seat sitH，朝右坐）；窗正中 window；门正中 x = door */
export const ROOM = { floor: 238, table: 236, stool: 186, sitH: 24, window: [84, 98], door: 392 };

const Q = (base, more) => ({ ...FOLK[base], ...more });
const C2 = (cloth, shade, more = {}) => ({ cloth, top: cloth, shade, ...more });
/** 配角。主角 nehemiah、ezra、artaxerxes 在 bible-stage.js 的 FOLK 里 */
export const NEH_FOLK = {
  hanani: Q('nehemiah', C2('#c08a4e', '#956734', { sash: '#3f7f8f', hair: '#2a1c1a', beard: '#2a1c1a', wrap: '#ead9b4', band: '#956734' })),
  /** 13 章：多年以后，头发花白的尼希米 */
  nehemiahOld: { ...FOLK.nehemiah, hair: '#8f867c', beard: '#a39a8f' },
  /** 5、8、9 章：女儿被带去抵债的那个母亲，和她的女儿 */
  mother: Q('woman', C2('#8a76b4', '#6a5890', { wrap: '#e9def2', band: '#6a5890', sash: '#f0d9a0' })),
  girl: Q('child', C2('#e0a0a0', '#bd7f80', { sash: '#f4e3b8' })),
  sanballat: Q('man', C2('#6a2f5a', '#4d2041', { skin: '#94603d', sash: '#e0a040', turban: '#d9b060', hair: '#17131a', beard: '#17131a', edge: '#f4cf7d' })),
  tobiah: Q('man', C2('#7f8a3a', '#5e672a', { skin: '#a26a44', sash: '#5a2f2a', hair: '#7a3a22', beard: '#7a3a22' })),
  geshem: Q('man', C2('#efe6d2', '#c9bd9e', { skin: '#a26a44', sash: '#a8332f', wrap: '#a8332f', band: '#17131a', hair: '#17131a', beard: '#17131a' })),
  mason: Q('servant', C2('#b9784a', '#935a34', { sash: '#5a3a2a', wrap: '#e6d8b4', band: '#935a34', beard: '#2a1c1a' })),
  mason2: Q('servant', C2('#6f8f8a', '#55706c', { skin: '#a56b45', sash: '#c98a4a' })),
  porter: Q('servant', C2('#d8c9a8', '#b5a582', { skin: '#a26a44', top: '#c2b597', sash: '#a8543a', turban: '#a8543a' })),
  porter2: Q('servant', C2('#9a8f5f', '#776e46', { sash: '#e6d8b4', beard: '#5a3a2a', hair: '#5a3a2a' })),
  youth: Q('servant', C2('#4f8f9a', '#3a6d76', { skin: '#b07850', sash: '#e9c27a', hair: '#2a1c1a' })),
  youth2: Q('servant', C2('#8a9f5f', '#697b45', { skin: '#a26a44', sash: '#e9c27a', wrap: '#e6e0c4', band: '#697b45' })),
  hornman: Q('servant', C2('#d9a34a', '#b07f30', { gown: 1, sash: '#8f3f3a', wrap: '#fbf0d0', band: '#8f3f3a', beard: '#3a2a22' })),
  nobleman: Q('man', C2('#7a4f7f', '#5c3a60', { sash: '#e0b860', turban: '#d8c79a', edge: '#f4cf7d', beard: '#5a4636', hair: '#5a4636' })),
  official: Q('man', C2('#4f6f5a', '#3a5443', { sash: '#e9dcc0', wrap: '#cfdcc0', band: '#3a5443' })),
  priestj: Q('elder', C2('#f3ecdb', '#cfc6ae', { sash: '#4f6f9f', wrap: '#fffaf0', band: '#4f6f9f' })),
  levite: Q('man', C2('#e9e2d0', '#c4bca6', { sash: '#8a5a8a', wrap: '#e9e2d0', band: '#8a5a8a' })),
  horseman: Q('soldier', C2('#3f5f9a', '#2d4674', { sash: '#f0b451', turban: '#e0a040', beard: '#1d1518', edge: '#f4cf7d' })),
};

const MULT = { night: [0.4, 0.42, 0.68], dusk: [0.93, 0.74, 0.74], dawn: [1, 0.87, 0.84] };
const OLD = '#a8927a', OLD2 = '#8d7864', NEW = '#e2c99c', NEW2 = '#c4a676', WOOD = '#9a6a42', WOOD2 = '#754c2e', CHAR = '#2f2628';

export function nehemiahStage(S, K) {
  const { g } = K, { poly, limb, box, oval, glow, fade, put, lens, person, donkey } = S;
  const tone = (time) => { const m = MULT[time]; return (hex) => (m ? `rgb(${m.map((k, i) => Math.round(parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) * k)).join(',')})` : hex); };
  /** 这一层看得见的左右边，重复的东西只画看得见的 */
  const span = (v, d, step, f) => { const k = 1 + (v.z - 1) * d, c = 200 + (v.cx - 200) * d, h = 700 / Math.max(0.3, k) + step; for (let n = Math.floor((c - h) / step); n <= (c + h) / step; n++) f(n * step, n); };
  const at = (n) => RN[((n % 199) + 199) % 199];

  // ── 石头、木头 ──
  const stone = (x, y, k = 1, c = NEW, d = NEW2) => put(x, y, k, () => { poly([[-13, 0], [-14, -13], [-11, -16], [12, -16], [14, -13], [13, 0]], c); poly([[4, 0], [6, -16], [12, -16], [14, -13], [13, 0]], d); limb([[-10, -13], [2, -13]], 'rgba(255,250,230,.4)', 1.4); });
  /** 一堆碎石，w 宽 */
  const pile = (x, y, w, h, t = (c) => c, seed = 0) => { const R = Math.max(3, Math.round(h / 10)); for (let r = 0; r < R; r++) { const m = Math.max(2, Math.round((w / 15) * (1 - (r * 0.9) / R))); for (let n = 0; n < m; n++) { const i = seed * 13 + r * 17 + n, px = x + ((n + 0.5) / m - 0.5) * w * (1 - (r * 0.9) / R) + (at(i) - 0.5) * 6, py = y - (r * h * 0.9) / R, q = 7 + at(i + 40) * 6; put(px, py, 1, () => poly([[-q, 0], [-q * 0.8, -q * 0.9], [q * 0.2, -q * 1.2], [q, -q * 0.6], [q * 0.9, 0]], t([OLD, OLD2, '#b9a386', '#77675a'][Math.floor(at(i + 80) * 4)])), (at(i + 20) - 0.5) * 0.7); } } };
  /** 一根木梁，中点 (x, y)，长 w */
  const beam = (x, y, w, rot = 0, c = WOOD, d = WOOD2) => put(x, y, 1, () => { box(-w / 2, -5, w, 10, c, 1.5); box(-w / 2, 1, w, 4, d, 1); oval(w / 2, 0, 2.6, 5, '#d9b07a'); for (const u of [-0.3, 0.05, 0.28]) limb([[w * u, -2], [w * u + 16, -2]], 'rgba(70,40,24,.35)', 1); }, rot);

  // ── 一段墙 ──
  /** 塌了以后第 n 列剩几层石头：有高有低，有几处是缺口 */
  const left = (n) => { const m = ((n % 23) + 23) % 23; if (m === 4 || m === 5 || m === 16) return at(n) > 0.5 ? 1 : 0; return Math.round(cl(3.4 + 1.9 * Math.sin(n * 0.8) + 1.5 * Math.sin(n * 2.1 + 2) + (at(n + 7) - 0.5) * 2, 1, 7)); };
  const FULL = 10;
  const rise = (n, b) => (b >= 0.995 ? FULL : Math.max(left(n), Math.min(FULL, Math.floor(b * FULL + (at(n + 31) - 0.35) * 2.4 * Math.min(1, b * 5) * (1 - b)))));
  /** 墙上 x 这一处现在的顶（y）。只对 wall() 里那道墙；gate 'none' 以外，城门洞那一段不能站人 */
  const topAt = (x, build = 0) => WALL.foot - rise(Math.floor(x / 30), build) * WALL.course;
  /** 从 x0 到 x1 的一段墙。u 大小（1 = 演员那一层）；skip [a, b] 这一段不画（留给城门） */
  const run = (v, d, { foot = WALL.foot, build = 0, u = 1, time = 'day', skip, x0 = -1700, x1 = 2000 } = {}) => {
    const t = tone(time), W = 30 * u, H = 16 * u, J = [], D = [], L = [], ro = [], rn = [];
    span(v, d, W, (x, n) => { if (x + W <= x0 || x >= x1 || (skip && x >= skip[0] && x + W <= skip[1])) return; const o = left(n), h = rise(n, build); if (o) ro.push([x, foot - o * H, W + 0.6, o * H]); if (h > o) rn.push([x, foot - h * H, W + 0.6, (h - o) * H]); for (let c = 0; c < h; c++) { const y = foot - c * H, jx = x + (c % 2 ? W * 0.5 : 0.4 * u); J.push([x, y - H, x + W, y - H], [jx, y - H, jx, y]); const q = at(n * 7 + c * 3); if (q > 0.7) D.push([x + (c % 2 ? W * 0.5 : 0), y - H, W * 0.5, H]); else if (q < 0.18) L.push([x + (c % 2 ? 0 : W * 0.5), y - H, W * 0.5, H]); } if (h < FULL && h > 0) (h > o ? rn : ro).push([x + W * (0.1 + 0.4 * at(n + 90)), foot - h * H - H * 0.55, W * 0.45, H * 0.6]); });
    const fill = (r, c) => { if (!r.length) return; g.beginPath(); for (const q of r) g.rect(...q); g.fillStyle = c; g.fill(); };
    fill(ro, t(OLD)); fill(rn, t(NEW)); fill(D, 'rgba(70,46,40,.13)'); fill(L, 'rgba(255,246,220,.16)');
    g.beginPath(); for (const [a, b, c, e] of J) { g.moveTo(a, b); g.lineTo(c, e); } g.strokeStyle = 'rgba(80,52,42,.3)'; g.lineWidth = 1.3 * u; g.lineCap = 'butt'; g.stroke();
    // 修完了才有墙垛
    const m = cl((build - 0.93) / 0.07); if (m > 0.01) { const y = foot - FULL * H; span(v, d, 44 * u, (x) => { if (x < x0 || x + 26 * u > x1 || (skip && x > skip[0] && x + 26 * u < skip[1])) return; box(x, y - 15 * u * m, 26 * u, 15 * u * m + 1, t(NEW)); box(x + 17 * u, y - 15 * u * m, 9 * u, 15 * u * m + 1, t(NEW2)); }); box(Math.max(x0, -1700), y, Math.min(x1, 2000) - Math.max(x0, -1700), 4 * u, 'rgba(90,60,46,.18)'); }
    limb([[Math.max(x0, -1700), foot], [Math.min(x1, 2000), foot]], 'rgba(60,38,38,.28)', 3 * u);
  };
  /** 门洞和两边的门楼，脚在 (x, y) */
  const gateway = (x, y, k, { build = 0, gate = 'burnt', open = 0, time = 'day' } = {}) => { const t = tone(time); put(x, y, k, () => {
    const tower = (e, o) => { const h = build >= 0.995 ? 13 : Math.max(o, Math.floor(build * 13)), cx = e * 66, a = cx - 29; const old = Math.min(o, h);
      box(a, -h * 16, 58, h * 16, t(NEW)); box(a, -old * 16, 58, old * 16, t(OLD)); if (h < 13) { box(a + (e < 0 ? 4 : 26), -h * 16 - 9, 24, 10, t(h > o ? NEW : OLD)); if (e > 0 && h === o) poly([[a, -h * 16], [a + 26, -h * 16], [a, -h * 16 + 26]], t(OLD2)); }
      box(a + 40, -h * 16, 18, h * 16, 'rgba(80,50,44,.15)'); g.beginPath(); for (let c = 0; c < h; c++) { g.moveTo(a, -c * 16 - 16); g.lineTo(a + 58, -c * 16 - 16); for (const q of c % 2 ? [15, 43] : [29]) { g.moveTo(a + q, -c * 16 - 16); g.lineTo(a + q, -c * 16); } } g.strokeStyle = 'rgba(80,52,42,.3)'; g.lineWidth = 1.3; g.stroke();
      if (gate === 'burnt' || build < 0.4) fade(1 - build, () => poly([[cx - e * 29, 0], [cx - e * 29, -o * 14], [cx - e * 20, -o * 9], [cx - e * 24, -o * 5], [cx - e * 12, 0]], 'rgba(36,26,30,.55)'));
      const m = cl((build - 0.93) / 0.07); if (m > 0.01) { for (const q of [-29, -8, 13]) box(cx + q, -208 - 14 * m, 16, 14 * m + 1, t(NEW)); box(a - 3, -210, 64, 6, t(NEW2)); box(cx - 5, -168, 10, 22, t('#5a4038'), 3); } };
    // 门洞上面的一截墙
    if (gate !== 'burnt' && build > 0.7) { const h = build >= 0.995 ? 11 : Math.floor(lerp(8, 11, (build - 0.7) / 0.3)); if (h > 8) { box(-38, -h * 16, 76, (h - 7.6) * 16, t(NEW)); g.beginPath(); for (let c = 8; c < h; c++) { g.moveTo(-38, -c * 16); g.lineTo(38, -c * 16); for (const q of c % 2 ? [-14, 14] : [0]) { g.moveTo(q, -c * 16); g.lineTo(q, -c * 16 - 16); } } g.strokeStyle = 'rgba(80,52,42,.3)'; g.lineWidth = 1.3; g.stroke(); } const m = cl((build - 0.93) / 0.07); if (m > 0.01) for (const q of [-32, -6, 20]) box(q, -176 - 13 * m, 15, 13 * m + 1, t(NEW)); }
    const leaf = (e) => { const w = lerp(36, 9, open), a = e * 37, b = a - e * w, drop = 4 * open; poly([[a, -118], [b, -118 + drop], [b, 3 + drop], [a, 0]], t(WOOD)); for (let n = 1; n < 4; n++) limb([[lerp(a, b, n / 4), -117], [lerp(a, b, n / 4), 1]], t(WOOD2), 1.4); for (const q of [-100, -62, -22]) limb([[a, q], [b, q + drop * 0.6]], t('#c98a3c'), 4.4); if (open < 0.5) oval(b + e * 6, -56, 2.6, 3.4, t('#e9c27a')); };
    if (gate === 'doors') { leaf(-1); leaf(1); if (open < 0.04) { limb([[-32, -78], [32, -78]], t('#6d4630'), 7); limb([[-32, -79.6], [32, -79.6]], t('#a8784a'), 1.6); } }
    tower(-1, 7); tower(1, 4);
    if (gate === 'burnt') {
      limb([[-34, 0], [-35, -96]], t(CHAR), 8); poly([[-39, -94], [-36, -112], [-31, -98]], t(CHAR)); limb([[33, 0], [36, -58]], t(CHAR), 8); poly([[31, -56], [38, -74], [40, -56]], t(CHAR));
      limb([[-33, -84], [30, -8]], t(CHAR), 8); for (const [a, b] of [[0.2, 0.3], [0.5, 0.58], [0.76, 0.84]]) limb([[lerp(-33, 30, a), lerp(-84, -8, a) - 2], [lerp(-33, 30, b), lerp(-84, -8, b) - 2]], t('#6a5a58'), 1.6);
      put(-24, 0, 1, () => { poly([[-9, 0], [-9, -64], [-3, -70], [2, -58], [7, -66], [13, -50], [14, 0]], t('#3d3030')); for (const u of [-2, 5]) limb([[u, -2], [u, -56]], t('#1f181b'), 1.6); limb([[-9, -22], [14, -20]], t('#7a5a3c'), 3.4); }, 0.14); poly([[-40, 3], [-10, -5], [24, -4], [44, 4]], t('#4a4044'));
    } else { limb([[-37, 0], [-37, -120]], t(WOOD2), 8); limb([[37, 0], [37, -120]], t(WOOD2), 8); limb([[-46, -121], [46, -121]], t(WOOD), 12); limb([[-46, -118], [46, -118]], t(WOOD2), 3); }
  }); };
  /** 木架子：脚 (x, y)，宽 w，每层 48 高，n 层；梯子在右边。人站的板 y = y - 48 * 层数 */
  const scaffold = (x, y, w, n = 1, t = (c) => c) => { const h = n * 48; for (const u of [0, 0.5, 1]) limb([[x + w * u, y], [x + w * u, y - h - 12]], t(WOOD2), 4); for (let i = 1; i <= n; i++) { box(x - 8, y - i * 48, w + 16, 6, t(WOOD), 1); limb([[x, y - i * 48 + 48], [x + w * 0.5, y - i * 48 + 6]], t(WOOD2), 2.4); for (const u of [0, 0.5, 1]) limb([[x + w * u - 3, y - i * 48 + 8], [x + w * u + 3, y - i * 48 + 2]], t('#d9c393'), 2); } const lx = x + w + 14; for (const u of [0, 13]) limb([[lx + u + 9, y], [lx + u - 3, y - h - 14]], t(WOOD), 3); for (let q = 10; q < h; q += 12) { const s = lx + 9 - (q / (h + 14)) * 12; limb([[s, y - q], [s + 13, y - q]], t(WOOD), 2.4); } };

  // ── 工具、兵器，都是手在 (x, y) ──
  const basket = (x, y, k = 1, full = 1) => put(x, y, k, () => { if (full) for (const [u, w, r] of [[-9, -20, 6], [0, -23, 7], [9, -20, 6]]) oval(u, w, r, r * 0.8, u ? OLD2 : OLD); poly([[-16, -18], [16, -18], [12, 0], [-12, 0]], '#c39a5c'); for (const w of [-13, -7]) limb([[-15 - w * 0.1, w], [15 + w * 0.1, w]], '#94703c', 1.8); limb([[-17, -18], [17, -18]], '#94703c', 3); });
  const hammer = (x, y, rot = 0, f = 1) => put(x, y, 1, () => { limb([[0, 6], [0, -20]], WOOD2, 3.4); box(-8, -27, 17, 9, '#77808a', 2); }, rot * f, f);
  const trowel = (x, y, rot = 0, f = 1) => put(x, y, 1, () => { limb([[-3, 0], [6, 0]], WOOD2, 4); poly([[6, -4], [22, 0], [6, 5]], '#c8d0d8'); }, rot * f, f);
  /** 刀。rot 0 刀尖朝上 */
  const sword = (x, y, rot = 0, f = 1, h = 40) => put(x, y, 1, () => { limb([[0, 7], [0, 0]], WOOD2, 4); limb([[-6, -1], [6, -1]], '#e0a040', 3.4); poly([[-3, -2], [3, -2], [2.6, -h + 6], [0, -h], [-2.6, -h + 6]], '#dfe6ea'); limb([[0, -4], [0, -h + 6]], '#a9b4bd', 1); }, rot * f, f);
  /** 插在腰间的刀鞘：腰在 (x, y) */
  const scabbard = (x, y, f = 1) => put(x, y, 1, () => { limb([[-5, -7], [-1, 0]], '#e0a040', 4); limb([[0, 2], [15, 26]], '#5a3626', 5.4); limb([[13, 23], [15, 26]], '#e0a040', 5.4); limb([[-7, 1], [4, -3]], '#e0a040', 2.6); }, 0, -f);
  const spear = (x, y, h = 116, rot = 0) => put(x, y, 1, () => { limb([[0, 42], [0, 42 - h]], '#8a5a34', 3); poly([[-4, 42 - h], [0, 26 - h], [4, 42 - h]], '#dfe6ea'); }, rot);
  const shield = (x, y, k = 1, c = '#a8543a') => put(x, y, k, () => { oval(0, 0, 14, 21, '#7a4a2c'); oval(0, 0, 11.6, 18.4, c); limb([[0, -17], [0, 17]], '#e0a040', 2.2); limb([[-11, 0], [11, 0]], '#e0a040', 2.2); oval(0, 0, 4, 4.6, '#f0c46a'); });
  /** 号角（羊角），嘴在 (x, y)，朝 f；up 抬高多少；sound 正在吹 */
  const horn = (x, y, f = 1, up = 0, sound = 0, now = 0) => put(x, y, 1, () => { g.beginPath(); g.moveTo(0, -1.6); g.quadraticCurveTo(20, 5, 34, -10); g.quadraticCurveTo(38, -17, 37, -25); g.lineTo(50, -20); g.quadraticCurveTo(49, -8, 41, 0); g.quadraticCurveTo(22, 15, 0, 1.8); g.closePath(); g.fillStyle = '#ead3a0'; g.fill(); oval(43.5, -22.5, 7, 3.2, '#8a5f3c', 0.36); for (const [a, b, c, d] of [[14, 2, 13, 8], [25, -1, 28, 7]]) limb([[a, b], [c, d]], '#b8874a', 2.4); if (sound > 0.02) for (let n = 0; n < 3; n++) { const q = (((now * 0.9 + n / 3) % 1) + 1) % 1; limb([[52 + q * 34, -34 - q * 14 + n * 9], [60 + q * 40, -38 - q * 20 + n * 13]], `rgba(255,236,180,${0.8 * sound * Math.sin(Math.PI * q)})`, 2.6); } }, -0.5 * up * f, f);
  /** 手里的火把 */
  const torch = (x, y, now, h = 34, on = 1) => { limb([[x, y + 8], [x, y - h]], WOOD2, 4); if (on > 0.02) S.blaze(x, y - h + 2, 11, 20, now, on); };
  /** 王的信：卷着、有封泥；open 1 摊开（没有字，只有横线） */
  const letter = (x, y, k = 1, open = 0, rot = 0) => put(x, y, k, () => { const w = lerp(4, 19, open); box(-w, -8, w * 2, 16, '#f3e6c4', 1); if (open > 0.4) for (let n = 0; n < 3; n++) limb([[-w + 5, -4 + n * 4], [w - 5 - (n % 2) * 6, -4 + n * 4]], 'rgba(120,84,60,.5)', 1.1); for (const e of [-1, 1]) limb([[e * w, -10], [e * w, 10]], '#d9c393', 4); if (open < 0.4) { limb([[-5, 0], [5, 0]], '#a8332f', 2); oval(0, 0, 3.6, 3.6, '#c2413c'); } }, rot);
  /** 人骑着牲口：蹄子在 (x, y)。骑的人的其他姿势放 o 里 */
  const mule = (who, x, y, now, { face = 1, go = 0, k = 1, o = {} } = {}) => { const b = go ? Math.sin(now * 10) * 0.8 : 0; donkey(x, y, 1.42 * k, now, { face, go, c: '#a5978f' }); put(x, y + b, 1, () => { poly([[-19 * k, -62 * k], [16 * k, -62 * k], [19 * k, -42 * k], [-22 * k, -42 * k]], '#a8543a'); limb([[-22 * k, -42 * k], [19 * k, -42 * k]], '#e9c27a', 2.4); }); person(who, x - 2 * face, y - 32 * k + b, { k, face, sit: 1, seat: 30, h1: [24, -46], h2: [20, -43], ...o }); };

  /** 双膝跪着，膝盖在 (x, y) 一带；o 同 person（h1、h2 还是以站着的脚底为原点，整个人比站着矮 26） */
  const kneel = (who, x, y, o = {}) => { const f = o.face ?? 1, k = o.k ?? 1, c = FOLK[who] ?? NEH_FOLK[who] ?? FOLK.man; limb([[x - 2 * f * k, y - 5], [x - 25 * f * k, y - 4]], c.shade, 9 * k); limb([[x - 26 * f * k, y - 5], [x - 31 * f * k, y - 1]], c.skin, 5 * k); g.save(); g.beginPath(); g.rect(x - 400, y - 600, 800, 601); g.clip(); person(who, x, y + 26 * k, { ...o, step: null }); g.restore(); limb([[x - 9 * k, y - 1], [x + 9 * k, y - 1]], c.edge, 1.8); };

  // ── 远处的城 ──
  /** 城里的房子和殿：y 是房子的脚。ruin 0–1 几成是塌的 */
  const city = (v, d, y, { time = 'day', ruin = 0.6, lit, temple = 1, u = 1 } = {}) => { const t = tone(time), on = lit ?? (time === 'night' ? 0.3 : time === 'dusk' ? 0.2 : 0);
    if (temple) { const X = 392; poly([[X - 190, y + 10], [X - 110, y - 40 * u], [X + 116, y - 40 * u], [X + 200, y + 10]], t('#b59a78')); box(X - 84, y - 62 * u, 176, 26 * u, t('#d9c094')); box(X - 40, y - 122 * u, 84, 84 * u, t('#efdcb4')); box(X + 18, y - 122 * u, 26, 84 * u, t('#cfb488')); box(X - 46, y - 130 * u, 96, 9 * u, t('#cfb488')); box(X - 14, y - 104 * u, 28, 66 * u, t('#6a4a3a')); limb([[X - 46, y - 130 * u], [X + 50, y - 130 * u]], t('#e9c27a'), 2.4); }
    span(v, d, 62 * u, (x, n) => { const h = (30 + at(n + 3) * 30) * u, w = 58 * u, c = t(['#d2b48a', '#c4a37a', '#dcc29a'][Math.floor(at(n + 50) * 3)]), dk = t('#a88860'); if (at(n + 11) < ruin) { const a = at(n + 60) * 0.5 + 0.2; poly([[x, y], [x, y - h * 0.9], [x + w * a, y - h * 0.5], [x + w * 0.66, y - h * 0.34], [x + w * 0.72, y - h * 0.62], [x + w, y - h * 0.5], [x + w, y]], t('#a38a70')); box(x + w * 0.2, y - h * 0.32, 10 * u, h * 0.32, t('#5a4640')); } else { box(x, y - h, w, h, c); box(x + w * 0.72, y - h, w * 0.28, h, 'rgba(90,60,50,.16)'); box(x - 2, y - h - 5 * u, w + 4, 6 * u, dk); const L = at(n + 70) < on; box(x + 9 * u, y - h * 0.72, 9 * u, 11 * u, L ? '#ffcf82' : t('#5f463c')); box(x + 27 * u, y - h * 0.55, 11 * u, h * 0.55, t('#5f463c')); if (L) glow(x + 13 * u, y - h * 0.6, 26 * u, 0.4); } }); };
  const backdrop = (v, now, time, view, y = 206) => { const n = time === 'night'; S.sky(time, v, now, { hills: n ? ['#262a52', '#20234a'] : time === 'dusk' ? ['#8a5a74', '#6f4a66'] : time === 'dawn' ? ['#b08a92', '#94747e'] : ['#a9a08c', '#96886e'], y, sun: n ? [96, 26, 12] : time === 'dusk' ? [78, 138, 18] : time === 'dawn' ? [66, 146, 16] : null });
    if (view === 'in') lens(v, 0.6, () => { S.ridge(y + 4, 22, tone(time)('#a2946c'), 0.012, 2); span(v, 0.6, 44, (x, i) => { const q = at(i + 5); if (q > 0.3) S.bush(x + q * 20, y - 6 - 12 * at(i + 6), 0.42 + 0.2 * q, tone(time)('#75824f')); }); }); };
  const ground = (time, y, c = '#cbb08a') => { const t = tone(time); box(-1700, y, 3800, 1200, t(c)); };
  const speck = (v, time, y) => { const t = tone(time); span(v, 1, 58, (x, n) => { oval(x + at(n) * 40, y + 16 + at(n + 9) * 60, 5 + at(n + 4) * 6, 2.4, t(at(n + 2) > 0.5 ? '#b4976f' : '#dcc4a0')); }); };

  /** 城墙和城门 */
  function wall(v, now, { time = 'day', view = 'out', build = 0, gate = 'burnt', open = 1, rubble, scaffold: sc = 0 } = {}) {
    const t = tone(time), r = rubble ?? cl(1 - build * 1.1); backdrop(v, now, time, view);
    if (view === 'out') lens(v, 0.7, () => { city(v, 0.7, 216, { time, ruin: lerp(0.62, 0.15, build), u: 1.15 }); });
    lens(v, 1, () => { ground(time, 214); const G = WALL.gate, has = gate !== 'none'; if (has) poly([[G - 34, 214], [G + 34, 214], [G + 74, 300], [G - 60, 300]], t('#dcc5a0'));
      run(v, 1, { build, time, skip: has ? [G - 92, G + 92] : null }); if (has) gateway(G, WALL.foot, 1, { build, gate, open, time });
      if (sc > 0.02) fade(sc, () => { for (const x of [-250, 16, 420, 760]) scaffold(x, 238, 96, build > 0.6 ? 2 : 1, t); });
      if (r > 0.04) span(v, 1, 96, (x, n) => { const px = x + at(n + 12) * 40; if (Math.abs(px - G) > 60 || !has) pile(px, 236 + at(n) * 5, (40 + at(n + 5) * 44) * lerp(0.5, 1, r), 26 * r, t, n); }); speck(v, time, 240); });
  }
  /** 城里的街 */
  function street(v, now, { time = 'day', ruin = 0.7, lit } = {}) {
    const t = tone(time), on = lit ?? (time === 'night' ? 0.5 : time === 'dusk' ? 0.35 : 0); backdrop(v, now, time, 'out', 200); lens(v, 0.55, () => { ground(time, 200, '#bfa27c'); city(v, 0.55, 208, { time, ruin: ruin * 0.8, lit: on * 0.6 }); });
    lens(v, 1, () => { ground(time, 222, '#c9ad86'); span(v, 1, 128, (x, n) => { const D = n === 2, h = 86 + at(n + 14) * 40, w = 116; if (!D && at(n + 21) < ruin) { poly([[x, 226], [x, 226 - h * 0.86], [x + 16, 226 - h * 0.8], [x + 24, 226 - h * 0.5], [x + 58, 226 - h * 0.42], [x + 66, 226 - h * 0.2], [x + 88, 226 - h * 0.24], [x + 92, 226 - h * 0.56], [x + w, 226 - h * 0.5], [x + w, 226]], t('#a89078')); poly([[x, 226 - h * 0.86], [x + 16, 226 - h * 0.8], [x + 22, 226 - h * 0.5], [x + 8, 226 - h * 0.56]], 'rgba(40,28,30,.4)'); g.beginPath(); for (let q = 14; q < h * 0.42; q += 14) { g.moveTo(x, 226 - q); g.lineTo(x + w * (q < h * 0.2 ? 1 : 0.5), 226 - q); } g.strokeStyle = 'rgba(70,46,40,.25)'; g.lineWidth = 1.4; g.stroke(); pile(x + 74, 232, 60, 26, t, n); } else { box(x, 226 - h, w, h, t(['#dcc198', '#d0b084', '#e4cda6'][Math.floor(at(n + 33) * 3)])); box(x + w * 0.76, 226 - h, w * 0.24, h, 'rgba(90,60,50,.14)'); box(x - 4, 226 - h - 8, w + 8, 10, t('#b0905f'), 1); const L = at(n + 44) < on || (D && on > 0); box(x + 14, 226 - h * 0.74, 20, 22, L ? '#ffcf82' : t('#5a443a'), 2); box(x + 46, 226 - 62, 32, 62, t('#6d4a34'), 2); limb([[x + 44, 226 - 64], [x + 80, 226 - 64]], t('#8a6440'), 5); for (const q of [54, 62, 70]) limb([[x + q, 170], [x + q, 224]], t('#573a29'), 1.3); if (L) glow(x + 24, 226 - h * 0.6, 60, 0.4); } }); limb([[-1700, 226], [2000, 226]], 'rgba(70,44,40,.25)', 3); speck(v, time, 230); });
  }
  /** 水门前的广场 */
  function plaza(v, now, { time = 'day', build = 1, gate = 'doors', open = 1, platform = 0 } = {}) {
    const t = tone(time); backdrop(v, now, time, 'in', 190);
    lens(v, 0.8, () => { ground(time, 200, '#bfa27c'); const G = PLAZA.gate, u = 0.82; run(v, 0.8, { foot: 212, build, u, time, skip: [G - 92 * u, G + 92 * u] }); gateway(G, 212, u, { build, gate, open, time }); if (build < 0.8) span(v, 0.8, 90, (x, n) => { if (Math.abs(x + 20 - G) > 56) pile(x + 20, 216, 48, 20 * (1 - build), t, n); }); });
    lens(v, 1, () => { ground(time, 220, '#d8c09a'); g.beginPath(); for (const y of [232, 250, 274, 304]) { g.moveTo(-1700, y); g.lineTo(2000, y); } span(v, 1, 70, (x) => { g.moveTo(x, 220); g.lineTo((x - 200) * 1.8 + 200, 330); }); g.strokeStyle = 'rgba(110,78,56,.2)'; g.lineWidth = 1.4; g.stroke();
      if (platform > 0.01) fade(platform, () => { const X = PLAZA.platform, y = PLAZA.deck; for (const u of [-78, -28, 28, 78]) limb([[X + u, 240], [X + u, y + 6]], t(WOOD2), 7); for (const u of [-78, 28]) limb([[X + u, 238], [X + u + 50, y + 8]], t(WOOD2), 3); box(X - 90, y, 180, 9, t('#b98552'), 1); limb([[X - 90, y + 9], [X + 90, y + 9]], t(WOOD2), 2); for (let n = 0; n < 4; n++) { box(X - 106 - n * 13, y + 13 + n * 13, 20, 6, t('#b98552'), 1); limb([[X - 96 - n * 13, y + 19 + n * 13], [X - 96 - n * 13, 240]], t(WOOD2), 3); } }); });
  }
  /** 尼希米在耶路撒冷的屋子 */
  function room(v, now, { time = 'night', lamp = 1, build = 0, table = 1, open = 0 } = {}) {
    const n = time === 'night', q = (a, b) => (n ? b : a), t = tone(time); S.wash(n ? ['#2a2036', '#4a3444', '#6a4a48'] : ['#a88a68', '#cdb088', '#e0c8a0'], -100, 230);
    lens(v, 0.8, () => { for (const y of [6, 18]) limb([[-1700, y], [2000, y]], q('#8a6440', '#3a2a30'), 9); g.beginPath(); for (let y = 44, i = 0; y < 220; y += 24, i++) { g.moveTo(-1700, y); g.lineTo(2000, y); span(v, 0.8, 74, (x) => { g.moveTo(x + (i % 2) * 37, y); g.lineTo(x + (i % 2) * 37, y + 24); }); } g.strokeStyle = 'rgba(70,46,44,.16)'; g.lineWidth = 1.5; g.stroke();
      const [wx, wy] = ROOM.window; box(wx - 52, wy - 46, 104, 92, q('#b89468', '#57404a'), 3); g.save(); g.beginPath(); g.rect(wx - 44, wy - 38, 88, 76); g.clip(); box(wx - 44, wy - 38, 88, 76, { night: '#1a2350', dusk: '#df7f58', dawn: '#f0b890' }[time] ?? '#9ccad8'); if (n) for (let i = 0; i < 12; i++) oval(wx - 42 + RN[i + 60] * 84, wy - 36 + RN[i + 80] * 36, 1, 1, '#f1ecd8'); const f = wy + 40; for (let i = 0; i < 9; i++) { const h = rise(i + 2, build) * 4.6; box(wx - 46 + i * 11, f - h, 11.4, h, t(build > 0.3 ? NEW : OLD)); } if (build >= 0.995) for (let i = 0; i < 7; i++) box(wx - 44 + i * 14, f - 51, 8, 6, t(NEW)); g.restore(); limb([[wx - 54, wy + 47], [wx + 54, wy + 47]], q('#8a6440', '#3a2a30'), 7);
      box(ROOM.door - 36, 70, 72, 160, q('#8a6440', '#3a2a30'), 2); box(ROOM.door - 29, 78, 58, 152, n ? '#141a3c' : '#e8d3a0'); const w = lerp(58, 12, open); box(ROOM.door + 29 - w, 78, w, 152, q('#a8784a', '#57404a')); for (let i = 1; i < 4; i++) limb([[ROOM.door + 29 - (w * i) / 4, 80], [ROOM.door + 29 - (w * i) / 4, 228]], q('#7d5533', '#3a2a30'), 1.6); });
    lens(v, 1, () => { box(-1700, 226, 3800, 1200, q('#b8956a', '#4a3640')); limb([[-1700, 227], [2000, 227]], 'rgba(50,30,34,.3)', 3); poly([[120, 240], [330, 240], [362, 268], [88, 268]], q('#a8543a', '#6a3436')); limb([[90, 266], [360, 266]], q('#e9c27a', '#a8864e'), 2.4); if (table) { const X = ROOM.table; for (const u of [-34, 32]) limb([[X + u, 206], [X + u * 1.06, 240]], q(WOOD2, '#4a3028'), 5); box(X - 46, 201, 92, 7, q(WOOD, '#7a5238'), 2); const s = ROOM.stool; box(s - 17, 238 - ROOM.sitH, 34, 6, q(WOOD, '#7a5238'), 2); for (const u of [-12, 12]) limb([[s + u, 220], [s + u * 1.1, 240]], q(WOOD2, '#4a3028'), 4); if (lamp > 0.01) { glow(X + 26, 180, 190, 0.35 * lamp); S.oil(X + 28, 200, 1.1, now, lamp); } } });
  }
  /** 背对着我们的一个人，脚在原点：有肩膀、垂着的手、头巾带子；三个里有一个露着头发。c 衣服 w 头巾 h 肩高 n 第几个；hands 0 不画手（举着手的时候） */
  const behind = (c, w, h, n, { t = (q) => q, hands = 1 } = {}) => {
    const i = ((n % 15) + 15) % 15, skin = t('#a26a44'), hair = t(i % 2 ? '#33231f' : '#4a342a'), bd = t(['#8a4f3c', '#4f6f8a', '#7a6a3c', '#6a4f7a', '#4f7a66'][i % 5]);
    if (hands) for (const e of [-1, 1]) { limb([[e * 13, -h + 7], [e * 18, -h + 21], [e * 15.5, -h + 34]], c, 7.4); oval(e * 15, -h + 38, 3.6, 4, skin); }
    poly([[-8, -h - 2], [8, -h - 2], [16, -h + 5], [13, -h + 26], [18, 0], [-18, 0], [-13, -h + 26], [-16, -h + 5]], c); limb([[4, -h + 30], [7, -4]], 'rgba(40,24,34,.16)', 4); limb([[-12.5, -h + 27], [12.5, -h + 27]], bd, 4.4); box(-4, -h - 7, 8, 8, skin);
    if (i % 3 === 1) { for (const e of [-1, 1]) oval(e * 10, -h - 11, 2.2, 3.2, skin); oval(0, -h - 13, 10, 11.4, hair); poly([[-9.4, -h - 13], [9.4, -h - 13], [7.4, -h - 1], [-7.4, -h - 1]], hair); }
    else { oval(0, -h - 13, 10.5, 12, w); poly([[-10.4, -h - 14], [10.4, -h - 14], [14, -h + 8], [4, -h + 11], [-14, -h + 8]], w); limb([[-10.4, -h - 16], [0, -h - 13.4], [10.4, -h - 16]], bd, 3.2); }
  };
  /** 狐狸：脚在 (x, y)；sit 坐着；第 3、12 章用 */
  const foxy = (x, y, k, now, { face = 1, go = 0, sit = 0, sniff = 0 } = {}) => put(x, y, k, () => { const c = '#d9743a', d = '#a8522a', w = '#f4e6cf', t = Math.sin(now * 2) * 3;
    if (sit) { limb([[-10, -5], [-24, -3], [-32, -9 + t * 0.6]], c, 9); limb([[-31, -8 + t * 0.6], [-36, -12 + t * 0.6]], w, 7); oval(-4, -10, 11, 10, c); limb([[0, -12], [7, -28]], c, 12); limb([[8, -18], [9, -2]], d, 4.4); limb([[4, -16], [5, -2]], c, 4.4); poly([[4, -26], [12, -24], [10, -12], [6, -14]], w); }
    else { const s = go ? Math.sin(now * 12) * 6 : 0; limb([[-16, -14], [-30, -14], [-40, -18 + t]], c, 8); limb([[-39, -17 + t], [-45, -20 + t]], w, 6); for (const [u, q, o] of [[-12, d, s], [10, d, -s], [-9, c, -s], [13, c, s]]) limb([[u, -10], [u + o, -1]], q, 3.6); oval(0, -14, 17, 7, c); limb([[12, -16], [18, lerp(-24, -14, sniff)]], c, 9); }
    const hx = sit ? 9 : 21, hy = sit ? -33 : lerp(-26, -9, sniff) + (sniff ? Math.sin(now * 9) * 0.8 : 0); poly([[hx - 7, hy - 4], [hx - 5, hy - 14], [hx, hy - 5]], d); poly([[hx - 1, hy - 5], [hx + 3, hy - 14], [hx + 6, hy - 3]], c); oval(hx, hy, 8, 7, c); poly([[hx + 3, hy - 4], [hx + 17, hy + 3], [hx + 3, hy + 6]], c); poly([[hx + 2, hy + 2], [hx + 16, hy + 3], [hx + 2, hy + 7]], w); oval(hx + 16.4, hy + 2.8, 1.8, 1.6, '#2a1c1a'); oval(hx + 4, hy - 1, 1.2, 1.4, '#2a1c1a'); }, 0, face);
  /** 人画完以后压暗 */
  const night = (time, a) => { const q = a ?? { night: 0.3, dusk: 0.08 }[time] ?? 0; if (q > 0.01) { g.fillStyle = `rgba(16,16,56,${q})`; g.fillRect(-1700, -1100, 4200, 2800); } };
  return { WALL, STREET, PLAZA, ROOM, tone, span, topAt, run, gateway, stone, pile, beam, scaffold, basket, hammer, trowel, sword, scabbard, spear, shield, horn, torch, letter, mule, kneel, city, backdrop, ground, wall, street, plaza, room, night, behind, foxy };
}
