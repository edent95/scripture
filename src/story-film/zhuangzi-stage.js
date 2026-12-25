// 《庄子·内篇》「讲成故事」共用的人物长相与布景：北方的大海、大鱼（鲲）、大鸟（鹏）、荒野与大树、战国的街市、河边、屋子、大堂、山。1–7 篇用。
// 用法：import { ZHUANG_FOLK, FLOOR, zhuangStage } from './zhuangzi-stage.js'；import { bibleStage } from './bible-stage.js';
//   const S = bibleStage(K, { ...ZHUANG_FOLK, 自己的配角 }), Z = zhuangStage(S, K, { 自己的配角 })；（自己的配角两边都要传；写法 robe('皮肤', '头发', '袍子', '袍子暗面', '腰带', { … })）
//   const v = S.cam(p, now); Z.street(v, now, { time: 'day' }); S.lens(v, 1, () => { Z.gent('zhuangzi', 150, FLOOR, { … }) });
// 人一律用 Z.gent（不用 S.person）：多了宽袖、交领、冠。参数同 person，再加：
//   kneel 1 跪坐在席子上（脚底 y = 席子那条线）；one 1 只有一只脚；staff 高度 = 手里拄一根杖（跟着 h1）；hat 换帽子（'guan' 士人的小冠 | 'mian' 王的冕 | 'straw' 斗笠 | 'none'）
// 整幅布景（自己画满，不用另画天）：ocean 北海 / aloft 云上 / wild 荒野 / street 街市 / river 河边 / room 屋里 / hall 大堂 / peaks 山。人站的 y 都是 FLOOR = 240。
// time：'dawn' | 'day' | 'dusk' | 'night'。tattoo 1 / short 1 写在长相里（刺花纹、短发）。Z.gait('名字', x) 给 step；Z.cap('mian' | 'guan' | 'straw', x, y, k) 单独一顶冠。零件：kun peng bigtree roof house2 cottage willow bamboo reed boat gourd desk mat scroll lamp stool ding sparrow butterfly basket curtain mist
import { TAU, cl, lerp } from './kit.js';
import { RN } from './people.js';

export const FLOOR = 240;
/** 一个穿袍子的人：皮肤、头发、袍子、袍子暗面、腰带 */
export const robe = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: more.top ?? cloth, edge: '#e6d6b0', cloth, shade, sash, gown: 1, bun: 1, wide: 1, ...more });
const R = robe;
export const ZHUANG_FOLK = {
  // 每一篇都会来的人
  zhuangzi: R('#d9a47c', '#2a2430', '#5f7f8c', '#48636f', '#c9b48a', { beard: '#2a2430', patch: 1, edge: '#8fa9b0' }),
  huizi: R('#e0ad86', '#1f1a26', '#a8523f', '#833d2f', '#2f2a3a', { beard: '#1f1a26', hat: 'guan', edge: '#f0cf8a' }),
  confucius: R('#d6a078', '#8a8580', '#6b5a86', '#51436a', '#e6d6b0', { beard: '#8a8580', hat: 'guan' }),
  yanhui: R('#e2b18c', '#1f1a26', '#8fae9a', '#6f8c7a', '#e6d6b0', { hat: 'guan' }),
  zigong: R('#dba880', '#1f1a26', '#c08a3c', '#99692a', '#4a3a4a', { hat: 'guan', beard: '#1f1a26' }),
  laozi: R('#d6a078', '#f1ede4', '#e4dcc8', '#c0b69e', '#7a8f9a', { beard: 1, edge: '#a8b4b4' }),
  liezi: R('#deac84', '#2a2430', '#7fb0b4', '#5f8c92', '#e6d6b0', { beard: '#2a2430' }),
  huzi: R('#cf9a70', '#cfc9be', '#8a7a5c', '#6a5c44', '#4a3a30', { beard: '#cfc9be' }),
  jianwu: R('#e0ad86', '#2a2430', '#7f9460', '#617347', '#e6d6b0', { hat: 'guan' }),
  lianshu: R('#d6a078', '#b8b2a8', '#4f7a78', '#3b5e5d', '#e0c088', { beard: '#b8b2a8' }),
  jieyu: R('#cf9a70', '#4a3f3a', '#c9774a', '#a35a36', '#4f6f5a', { beard: '#4a3f3a', bun: 0, patch: 1 }),
  nieque: R('#e0ad86', '#2a2430', '#c79a4c', '#a07838', '#5a4636'),
  wangni: R('#d6a078', '#d9d3c8', '#6f86a8', '#55698a', '#e6d6b0', { beard: '#d9d3c8' }),
  yao: R('#d9a47c', '#4a4040', '#b8862f', '#916722', '#8c2f3a', { beard: '#4a4040', hat: 'mian', edge: '#f7dc92' }),
  shun: R('#dba880', '#2a2430', '#8c3f4a', '#6c2f39', '#f0cf8a', { beard: '#2a2430', hat: 'guan' }),
  lord: R('#deac84', '#1f1a26', '#4a3f7a', '#372e5e', '#d8a03c', { beard: '#1f1a26', hat: 'mian', edge: '#f0c468' }),
  // 街上、田里的人（没有名字的都用这些）
  villager: R('#cf9a70', '#2a2430', '#a58a62', '#836c4a', '#5a4636', { gown: 0, wide: 0 }),
  villager2: R('#c89068', '#2a2430', '#6f8a86', '#546c69', '#c9b48a', { gown: 0, wide: 0, beard: '#2a2430' }),
  townsman: R('#dba880', '#2a2430', '#7a6a8a', '#5d506b', '#d8b070', { beard: '#2a2430' }),
  townsman2: R('#d6a078', '#5a4f48', '#9a6a4a', '#775036', '#e6d6b0', { hat: 'guan', beard: '#5a4f48' }),
  vwoman: R('#e2b18c', '#1f1a26', '#c4697a', '#9d4f5f', '#f0d9a0'),
  vwoman2: R('#deac84', '#2a2430', '#4f8f8a', '#3b6f6b', '#f0d9a0'),
  velder: R('#cf9a70', '#ece6da', '#8f8878', '#6f695b', '#5a4636', { beard: 1 }),
  vgranny: R('#d6a078', '#dcd6cc', '#7a6478', '#5d4b5c', '#c9b48a'),
  vchild: R('#e6b690', '#2a2430', '#e0a04a', '#b87d34', '#a8443a', { gown: 0, wide: 0 }),
  disciple: R('#e0ad86', '#1f1a26', '#d2c6a8', '#aca084', '#5f7f8c'),
  disciple2: R('#d6a078', '#2a2430', '#a9b79a', '#87957a', '#5a4636'),
  guard: R('#c89068', '#1f1a26', '#6a3a3a', '#4f2a2b', '#c9a24a', { gown: 0, wide: 0, armour: 1, beard: '#1f1a26', edge: '#c9a24a' }),
};
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
/** 两个 #rrggbb 之间，t 0 → 1 */
export const mix = (a, b, t) => { const q = hex(b); return `#${hex(a).map((v, i) => Math.round(lerp(v, q[i], cl(t))).toString(16).padStart(2, '0')).join('')}`; };
export const frac = (x) => ((x % 1) + 1) % 1;

export function zhuangStage(S, K, MORE = {}) {
  if (!K?.g) throw new Error('zhuangStage(S, K)：K 是 sets 收到的那个，要一起传');
  const { g } = K, LOOK = { ...ZHUANG_FOLK, ...MORE }, { poly, limb, box, oval, glow, fade, put, wash, lens, person, ridge, flat } = S;
  /** 按时辰压颜色 */
  const tone = (c, time) => (time === 'night' ? mix(c, '#1a2350', 0.6) : time === 'dusk' ? mix(c, '#6e3450', 0.28) : time === 'dawn' ? mix(c, '#7a6088', 0.2) : c);
  const curve = (pts, c, w) => { g.beginPath(); g.moveTo(...pts[0]); if (pts.length === 3) g.quadraticCurveTo(...pts[1], ...pts[2]); else g.bezierCurveTo(...pts[1], ...pts[2], ...pts[3]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); };
  const blob = (start, segs, c) => { g.beginPath(); g.moveTo(...start); for (const q of segs) (q.length === 6 ? g.bezierCurveTo(...q) : q.length === 4 ? g.quadraticCurveTo(...q) : g.lineTo(...q)); g.closePath(); g.fillStyle = c; g.fill(); };

  // ── 人 ──
  const reach = (a, b, l) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = cl(Math.hypot(dx, dy), 2, l * 2 - 0.2), t = Math.atan2(dy, dx), u = t + Math.acos(cl(d / (2 * l), -1, 1)); return [a, [a[0] + Math.cos(u) * l, a[1] + Math.sin(u) * l], [a[0] + Math.cos(t) * d, a[1] + Math.sin(t) * d]]; };
  const HATS = {
    guan: (c) => { poly([[-8, -13], [-6, -21], [3, -21], [4, -12]], '#2b2536'); limb([[-9, -12.4], [5, -11.6]], '#2b2536', 2.6); limb([[-10, -16], [7, -15.4]], c.edge, 1.5); },
    mian: (c) => { poly([[-7, -12], [-6, -19], [5, -19], [6, -11]], '#2b2536'); poly([[-16, -19], [16, -22], [17, -25], [-15, -22]], '#2b2536'); limb([[-16, -19], [16, -22]], c.edge, 1.4); for (const [x, y] of [[14, -20], [10, -19.6], [-14, -18], [-10, -18.4]]) { limb([[x, y], [x, y + 8]], '#f0cf8a', 0.9); oval(x, y + 9, 1.3, 1.3, '#d8483c'); } },
    straw: () => { poly([[-19, -7], [0, -23], [20, -9], [8, -8]], '#d9b566'); limb([[-19, -7], [20, -9]], '#b08a3e', 2); limb([[-9, -9], [0, -22], [9, -10]], '#b08a3e', 1); },
  };
  /** 战国的人：宽袖、交领、束发。见文件头 */
  function gent(who, x, y, o = {}) {
    const c = LOOK[who]; if (!c) throw new Error(`zhuangzi-stage 没有这个人：${who}`);
    const { k = 1, face = 1, lean = 0, nod = 0, step = null, breath = 0, a = 1, kneel = 0, one = 0, staff = 0, hat = c.hat, ...rest } = o;
    const q = kneel ? { ...rest, sit: 1, seat: 13, legs: 'cross' } : rest, sit = q.sit ?? 0, seat = q.seat ?? 14;
    const walk = step === null ? 0 : Math.sin(step), bob = step === null ? 0 : Math.abs(Math.cos(step)) * 1.6;
    const hip = [lerp(0, -4, sit), lerp(-47, -seat, sit) - bob], sh = [hip[0] + Math.sin(lean) * 35, hip[1] - Math.cos(lean) * 35 - breath], neck = lean * 0.55 + nod, hd = [sh[0] + Math.sin(neck) * 15, sh[1] - Math.cos(neck) * 15];
    const nx = Math.cos(lean), ny = Math.sin(lean), at = (u, w) => [lerp(hip[0], sh[0], u) + nx * w, lerp(hip[1], sh[1], u) + ny * w];
    const r1 = q.h1 ?? (sit > 0.5 ? [17, -seat - 11] : [6 + walk * -9, -39.5]), r2 = q.h2 ?? (sit > 0.5 ? [12, -seat - 8] : [-5 + walk * 9, -39.5]);
    /** 宽袖：袖口从手腕往下垂 */
    const sleeve = (to, off, col, hand) => {
      const p = reach([sh[0] + off, sh[1] + 5], to, 20), dx = p[2][0] - p[1][0], dy = p[2][1] - p[1][1], d = Math.max(1, Math.hypot(dx, dy)); let n = [-dy / d, dx / d]; if (n[1] - n[0] * 0.45 < 0) n = [-n[0], -n[1]];
      const w = [lerp(p[1][0], p[2][0], 0.86), lerp(p[1][1], p[2][1], 0.86)], cuff = [w[0] + n[0] * 14 - (dx / d) * 2, w[1] + n[1] * 14 + 3], pit = [p[0][0] - 2, p[0][1] + 11], el = [p[1][0] + n[0] * 8, p[1][1] + n[1] * 8];
      limb([p[0], p[1], w], col, 9); poly([p[0], p[1], w, cuff, el, pit], col); limb([w, cuff], c.edge, 2);
      if (hand) { limb([w, p[2]], hand, 5.4); oval(p[2][0], p[2][1], 4, 4, hand); }
    };
    fade(a, () => put(x, y, k, () => {
      if (staff) { const [sx, sy] = r1; limb([[sx + 1, sy - staff], [sx + 2, 0]], '#7a5636', 3.4); }
      if (c.wide) sleeve(r2, -4, c.shade, null);
      if (one) { g.save(); g.beginPath(); g.rect(-200, -400, 400, 394); g.clip(); }
      person(who, 0, 0, { ...q, lean, nod, step, breath });
      if (one) { g.restore(); limb([[2, -9], [2, -2], [9, -2]], c.skin, 5); }
      if (kneel) { poly([[hip[0] - 10, hip[1] - 5], [hip[0] + 10, hip[1] - 6], [27, -13], [31, -4], [27, 0], [-19, 0], [-20, -5]], c.cloth); limb([[27, -9], [28, -3], [-17, -2]], c.cloth, 5); poly([[hip[0] - 10, hip[1] - 4], [hip[0] - 2, hip[1]], [2, 0], [-19, 0], [-20, -5]], c.shade); limb([[-18, 0], [27, 0]], c.edge, 1.7); limb([at(0.02, -9), at(0.02, 9)], c.sash, 6); }
      if (c.patch) for (const [u, w, r] of [[0.36, 4, 0.2], [0.62, -5, -0.3]]) { const [px, py] = at(u, w); put(px, py, 1, () => { box(-4, -4, 8, 8, c.shade, 1); limb([[-4, -4], [4, -4]], c.edge, 0.8); }, r); }
      if (!c.armour && c.top !== null) { limb([at(1.1, 7), at(0.72, 3), at(0.3, -5)], c.edge, 2.8); limb([at(1.1, -4), at(0.82, 5)], c.edge, 2.2); }
      put(hd[0], hd[1], 1, () => { oval(-3.6, 4, 2.2, 3.4, mix(c.skin, '#7a4634', 0.22)); if (c.beard && !c.wrap) limb([[7.6, 3.6], [11, 5.2]], c.beard === 1 ? '#efe9dd' : c.beard, 1.6); if (hat && HATS[hat]) HATS[hat](c); else if (c.bun && !c.short) limb([[-9, -14.4], [4, -13]], c.edge, 1.4); }, neck);
      if (c.tattoo) for (const u of [0.3, 0.55, 0.8]) curve([at(u, -6), at(u + 0.16, 0), at(u, 6)], '#3f5f7a', 1.8);
      if (c.wide) sleeve(r1, 5, c.cloth === c.top ? mix(c.cloth, '#ffffff', 0.09) : c.top ?? c.cloth, c.skin);
    }, 0, face));
  }
  /** 单独一顶冠（捧着、摆着），(x, y) 是冠的底边中点。kind 见 HATS */
  const cap = (kind, x, y, k = 1, rot = 0, edge = '#f0cf8a') => put(x, y, k, () => put(1, 12, 1, () => HATS[kind]({ edge })), rot);
  /** 走路的相位：x 在变就走，停了就站。用法 step: gait('名字', x)；每个人一个名字 */
  const seen = {}, gait = (id, x) => { const go = Math.abs(x - (seen[id] ?? x)) > 0.04; seen[id] = x; return go ? x * 0.13 : null; };
  /** 躺着（睡、歇）：头在右边，(x, y) 是身子下面那条线的中点；face -1 头在左边；breath 0–1 */
  const lying = (who, x, y, { k = 1, face = 1, breath = 0, a = 1, cover = null } = {}) => { const c = LOOK[who]; fade(a, () => put(x, y, k, () => {
    limb([[-52, -4], [-59, -10]], c.skin, 5.4); const h = 19 + breath * 1.6;
    blob([-54, 0], [[-52, -11, -30, -13], [-6, -15, 8, -h], [26, -h - 3, 38, -9], [40, 0]], c.cloth); blob([-54, 0], [[-52, -8, -30, -7], [0, -4, 38, 0]], c.shade); limb([[-53, -1], [-51, -9]], c.edge, 2);
    limb([[4, -h + 3], [2, -1]], c.sash, 4.6); oval(52, -9, 11, 10.4, c.hair); oval(48.6, -11, 9.6, 8.8, c.skin); poly([[50, -20.4], [58, -17], [62, -9], [56, -5], [53, -12]], c.hair); if (c.bun) oval(64, -8, 4.8, 4.8, c.hair); if (c.beard) poly([[44, -13], [44, -18.6], [34, -15], [30, -8], [42, -8]], c.beard === 1 ? '#efe9dd' : c.beard);
    limb([[30, -13], [16, -8], [8, -h + 1]], mix(c.cloth, '#ffffff', 0.1), 8); oval(7, -h, 3.8, 3.6, c.skin); if (cover) blob([-58, 1], [[-54, -14, -30, -16], [-6, -18, 6, -h - 2], [16, -h - 2, 20, 1]], cover);
  }, 0, face)); };

  // ── 大鱼、大鸟、小东西 ──
  /** 大鱼，头朝右；k 1 时长约 230，(x, y) 身子中点。小船、浪放在旁边才显得大 */
  const kun = (x, y, k, now, { face = 1, rot = 0, c = '#2f5570', d = '#1f3c54', belly = '#a9c3c4', a = 1 } = {}) => fade(a, () => put(x, y, k, () => {
    const t = Math.sin(now * 1.1) * 9; blob([-78, 0], [[-104, -8 + t * 0.4, -140, -42 + t], [-126, -8 + t, -130, 4 + t], [-128, 18 + t, -146, 36 + t], [-108, 22 + t * 0.4, -78, 10]], d);
    blob([-14, -40], [[-20, -70, -48, -76], [-42, -52, -46, -34]], d);
    blob([-90, 0], [[-60, -38, 0, -54, 52, -42], [92, -34, 116, -10, 114, 4], [108, 24, 72, 40, 30, 40], [-20, 40, -62, 24, -90, 8]], c);
    blob([113, 7], [[104, 26, 70, 40, 30, 40], [-20, 40, -56, 26, -80, 12], [-30, 20, 40, 22, 113, 7]], belly); for (let n = 0; n < 6; n++) curve([[96 - n * 20, 14 + n * 1.2], [84 - n * 20, 25], [64 - n * 20, 33 - n]], 'rgba(31,60,84,.35)', 1.6);
    for (let r = 0; r < 3; r++) for (let n = 0; n < 7; n++) curve([[30 - n * 16 - r * 6, -30 + r * 13], [22 - n * 16 - r * 6, -25 + r * 13], [30 - n * 16 - r * 6, -20 + r * 13]], 'rgba(180,212,216,.22)', 1.8);
    blob([36, 16], [[24, 44, -10, 62 + t], [-12, 40, 6, 14]], d); curve([[113, 6], [100, 9], [88, 5]], d, 2.4); oval(86, -10, 4.6, 4.6, '#eef2e6'); oval(87.4, -10, 2.6, 2.6, '#14202c'); curve([[62, -30], [52, -4], [62, 20]], 'rgba(20,40,56,.5)', 3);
  }, rot, face));
  /** 大鸟，头朝右，从侧上方看；k 1 时翼展约 260。beat 扇多快，open 翅膀张多开（0–1），(x, y) 身子中点 */
  const peng = (x, y, k, now, { face = 1, rot = 0, open = 1, beat = 1.5, c = '#34507a', d = '#24395c', lite = '#dfe7ea', a = 1 } = {}) => fade(a, () => put(x, y, k, () => {
    const f = open * (0.88 + 0.16 * Math.sin(now * beat));
    const wing = (dir, col, col2) => {
      const A = (t) => [lerp(lerp(24, 58, t), lerp(58, -8, t), t), dir * f * lerp(lerp(4, 62, t), lerp(62, 134, t), t)];
      for (const [N, len, q, w] of [[19, 1, col2, 9.6], [19, 0.66, col, 9.4], [22, 0.34, mix(c, lite, 0.62), 7.6]]) for (let n = 0; n <= N; n++) { const t = n / N, [px, py] = A(t), u = 0.12 + t * t * 0.98, l = (54 + 30 * Math.sin(Math.PI * Math.min(1, t * 1.15))) * len; limb([[px, py], [px - Math.cos(u) * l, py + dir * Math.sin(u) * l * f]], q, w * (1 - t * 0.25)); }
      g.beginPath(); for (let t = 0; t <= 1.001; t += 0.1) (t ? g.lineTo(...A(t)) : g.moveTo(...A(t))); g.strokeStyle = col; g.lineWidth = 11; g.lineCap = g.lineJoin = 'round'; g.stroke();
    };
    wing(-1, mix(c, '#101a30', 0.2), mix(d, '#101a30', 0.2));
    for (let n = -3; n <= 3; n++) limb([[-34, 0], [-92 + Math.abs(n) * 6, n * 10 + Math.sin(now * 1.2 + n) * 1.6]], n % 2 ? d : c, 10);
    blob([-46, 0], [[-20, -20, 22, -20, 52, -9], [64, -14, 78, -9, 80, -1], [76, 8, 62, 8, 50, 9], [20, 18, -20, 16, -46, 0]], c); blob([44, 9], [[20, 18, -20, 16, -40, 3], [0, 8, 44, 9]], lite);
    blob([78, -5], [[92, -4, 96, 6], [86, 4, 77, 3]], '#e3a83f'); oval(70, -4, 2.4, 2.4, '#f4efdf'); oval(70.6, -4, 1.4, 1.4, '#14202c'); curve([[56, -11], [48, -20], [36, -22]], lite, 3);
    wing(1, c, d);
  }, rot, face));
  /** 小鸟：麻雀、斑鸠。fly 1 扑着翅膀；k 1 时约 16 宽 */
  const sparrow = (x, y, k, now, { face = 1, fly = 0, c = '#9a6a44', d = '#6f4a30', belly = '#e9d6b4', peck = 0 } = {}) => put(x, y, k, () => { const f = fly ? Math.sin(now * 17 + x) : 0; if (!fly) for (const u of [-1, 2]) limb([[u, -4], [u + 1, 0]], '#7a4a30', 1.1); const b = fly ? -4 : 0; put(0, -6 + b, 1, () => { poly([[-6, -1], [-16, -4], [-15, 1], [-6, 3]], d); oval(0, 0, 8, 6, c); oval(2, 2, 6, 3.8, belly); oval(7, -5, 4.6, 4.4, c); oval(8, -3.4, 2.4, 2, belly); poly([[11, -6], [15.4, -4.2], [11, -3]], '#4a3a30'); oval(8.8, -5.6, 0.8, 0.8, '#1a1420'); if (fly) poly([[4, -2], [-4, -4 - f * 14], [-12, -3 - f * 11], [-5, 2]], d); else poly([[4, -2], [-4, -4], [-11, 1], [-2, 3]], d); }, peck * 0.8); }, 0, face);
  /** 蝴蝶；k 1 时约 26 宽 */
  const butterfly = (x, y, k, now, { rot = 0, c = '#f0a83c', d = '#c4562e', a = 1, beat = 7 } = {}) => fade(a, () => put(x, y, k, () => { const f = 0.28 + 0.72 * Math.abs(Math.sin(now * beat * 0.5)); for (const e of [-1, 1]) { g.save(); g.scale(e * f, 1); blob([0, 0], [[4, -15, 17, -15], [16, -3, 0, 1]], c); blob([0, 0], [[13, 1, 12, 9], [6, 14, 0, 3]], d); oval(11, -9.6, 2.4, 2.4, '#fff0cc'); oval(8, 6, 1.6, 1.6, '#fbd98a'); g.restore(); } limb([[0, -5], [0, 6]], '#3a2620', 2.2); curve([[0, -5], [-2, -10], [-5, -12]], '#3a2620', 0.9); curve([[0, -5], [2, -10], [5, -12]], '#3a2620', 0.9); }, rot));

  // ── 树、草、房子、船、家什 ──
  /** 又大又疙瘩的老树，底边中点 (x, y)；k 1 时高约 250、树荫宽约 300。holes 1 露出一个个树洞；wind 0–1 摇；bare 1 没叶子 */
  const bigtree = (x, y, k, now, { time = 'day', holes = 0, wind = 0.2, bare = 0, leaf = '#5f8a58', leaf2 = '#47704a' } = {}) => put(x, y, k, () => {
    const c = tone('#7a5a44', time), d = tone('#573d31', time), sw = Math.sin(now * (0.8 + wind)) * (2 + 9 * wind);
    const tuft = (u, v, r, q) => { const o = sw * (0.6 + r / 80) + Math.sin(now * (1 + wind) + u) * 2 * wind; oval(u + o, v, r * 1.3, r * 0.86, tone(q, time)); };
    if (!bare) for (const [u, v, r] of [[-112, -176, 42], [-52, -214, 50], [32, -224, 54], [110, -186, 44], [150, -150, 28], [-146, -146, 26]]) tuft(u, v, r, leaf2);
    curve([[-6, -118], [-46, -146], [-60, -122], [-116, -170]], c, 17); curve([[12, -122], [40, -170], [66, -128], [112, -178]], c, 18); curve([[2, -112], [-14, -168], [18, -182], [6, -222]], c, 17); curve([[-58, -138], [-86, -132], [-94, -118], [-124, -132]], d, 9); curve([[62, -146], [94, -138], [106, -112], [140, -134]], d, 9); curve([[84, -154], [92, -186], [72, -196], [80, -216]], d, 8);
    blob([-62, 4], [[-38, -14, -26, -40], [-42, -62, -24, -82], [-34, -104, -20, -130], [4, -122, 24, -134], [36, -108, 26, -88], [46, -64, 30, -44], [36, -14, 66, 4]], c); blob([66, 4], [[36, -14, 30, -44], [46, -64, 26, -88], [36, -108, 24, -134], [16, -110, 14, -80], [10, -40, 22, 4]], d);
    for (const [u, v, r] of [[-28, -66, 9], [30, -60, 10], [-18, -104, 7], [22, -104, 7]]) { oval(u, v, r, r * 0.8, d); curve([[u - r * 0.5, v], [u, v - r * 0.5], [u + r * 0.5, v]], c, 1.6); } for (let n = 0; n < 7; n++) curve([[-20 + n * 6, -6 - n], [-26 + n * 7, -50], [-12 + n * 4, -112]], 'rgba(50,32,30,.22)', 2);
    if (holes) { const h = tone('#241722', time); oval(-6, -92, 8, 11, h); oval(8, -54, 13, 9, h); oval(-14, -34, 6, 9, h); box(12, -114, 10, 9, h, 2); oval(-2, -118, 4.4, 4.4, h); oval(14, -80, 5, 7, h); }
    if (!bare) for (const [u, v, r, q] of [[-84, -190, 36, leaf], [-128, -152, 24, leaf], [-14, -232, 42, leaf], [66, -212, 42, leaf], [128, -164, 32, leaf], [20, -196, 30, leaf2], [-46, -172, 26, leaf2], [84, -172, 24, leaf2]]) tuft(u, v, r, q);
    if (!bare) for (let n = 0; n < 16; n++) { const u = -130 + RN[n + 11] * 262, w = -236 + RN[n + 31] * 88 + Math.abs(u) * 0.24; oval(u + sw, w, 9, 3.4, tone(mix(leaf, '#f0e6a0', 0.32), time)); }
  });
  const willow = (x, y, k, now, time = 'day') => put(x, y, k, () => { const c = tone('#6b5040', time); limb([[0, 0], [4, -40], [-4, -82]], c, 11); curve([[-2, -76], [-18, -100], [-34, -98]], c, 5); curve([[0, -78], [14, -104], [32, -100]], c, 5); for (const [u, v, r] of [[-26, -104, 20], [2, -114, 26], [28, -104, 20]]) oval(u, v, r * 1.2, r * 0.7, tone('#7fa05a', time)); for (let n = 0; n < 17; n++) { const u = -50 + n * 6.2, h = 44 + RN[n + 15] * 38, w = Math.sin(now * 1 + n * 0.5) * 6; curve([[u, -104 + Math.abs(u) * 0.12], [u * 1.12 + w * 0.3, -90 + h * 0.4], [u * 1.14 + w, -98 + h]], tone(n % 2 ? '#8fb068' : '#6f9350', time), 2.4); } });
  const bamboo = (x, y, k, now, time = 'day', n = 5) => put(x, y, k, () => { for (let q = 0; q < n; q++) { const u = q * 13 - n * 6, h = 150 + RN[q + 9] * 60, w = Math.sin(now * 0.8 + q) * 5, c = tone(q % 2 ? '#6f9a5c' : '#5a854e', time); curve([[u, 0], [u, -h * 0.6], [u + 8 + w, -h]], c, 4.4); for (let m = 1; m < 6; m++) { const yy = -h * m / 6.4, xx = u + 8 * (m / 6.4) ** 2; limb([[xx - 2.6, yy], [xx + 2.6, yy]], tone('#c4d29a', time), 1.6); if (m > 2) for (const e of [-1, 1]) blob([xx, yy], [[xx + e * 12, yy - 7, xx + e * 25 + w, yy + 5], [xx + e * 11, yy + 3, xx, yy]], tone(m % 2 ? '#7fae68' : '#5f8f54', time)); } } });
  /** 一丛草 / 芦苇，底在 (x, y) */
  const reed = (x, y, k, now, time = 'day', plume = 1) => put(x, y, k, () => { for (let n = 0; n < 8; n++) { const u = (n - 3.5) * 5, h = 34 + RN[n + 60] * 26, w = Math.sin(now * 1.1 + n + x) * 4; curve([[u, 0], [u * 1.2, -h * 0.6], [u * 1.6 + w, -h]], tone(n % 2 ? '#8a9a5a' : '#6f8248', time), 2.4); if (plume && n % 2) oval(u * 1.6 + w, -h - 4, 2.6, 7, tone('#e3d2a4', time), 0.25); } });
  /** 直脊的灰瓦顶：檐口左右 (x0, x1)，檐口高 y，屋脊高 h。thatch 1 茅草 */
  const roof = (x0, x1, y, h, time = 'day', thatch = 0) => { const c = tone(thatch ? '#b8965a' : '#5f6672', time), d = tone(thatch ? '#8f7040' : '#474d59', time), i = Math.min(26, (x1 - x0) * 0.2); poly([[x0, y], [x0 + i, y - h], [x1 - i, y - h], [x1, y]], c); for (let x = x0 + 8; x < x1 - 4; x += thatch ? 7 : 10) { const u = (x - x0) / (x1 - x0), t = lerp(x0 + i, x1 - i, u); limb([[x, y - 1], [t, y - h + 2]], d, thatch ? 1 : 1.8); if (!thatch) oval(x, y, 3.2, 3.2, d); } limb([[x0 + i - 4, y - h], [x1 - i + 4, y - h]], d, thatch ? 6 : 5); if (!thatch) for (const e of [x0 + i - 4, x1 - i + 4]) limb([[e, y - h], [e, y - h - 6]], d, 4); };
  /** 街上的一间屋，正面，底边中点 (x, y)；k 1 时宽 150、檐下高 104。门在正中；lit 亮灯；open 1 敞开的铺面，里面有架子；cloth 门帘颜色 */
  const house2 = (x, y, k, { time = 'day', lit = 0, open = 0, thatch = 0, wall = '#e3d3b2', cloth } = {}) => put(x, y, k, () => {
    const w = tone(wall, time), t = tone('#7a4a36', time), in0 = mix(tone('#3a2a2c', time), '#f2b25e', lit); box(-78, -6, 156, 6, tone('#a8957c', time)); box(-70, -106, 140, 100, w); box(-70, -106, 140, 14, mix(w, '#5a4038', 0.22));
    if (lit) glow(0, -46, 110, 0.45 * lit);
    if (open) { box(-60, -88, 120, 82, in0); for (const yy of [-66, -46]) { limb([[-54, yy], [54, yy]], t, 3); for (let n = 0; n < 6; n++) put(-44 + n * 17.4, yy - 1.5, 0.42, () => pot(0, 0, 1, tone(['#b8623c', '#8a5a44', '#c98a4a'][n % 3], time))); } box(-62, -28, 124, 22, tone('#9a6a46', time), 1); limb([[-64, -28], [64, -28]], tone('#c4905c', time), 4); }
    else { box(-20, -86, 40, 80, in0); for (const e of [-1, 1]) { box(e * 45 - 14, -76, 28, 30, in0, 1); for (let n = 0; n < 4; n++) limb([[e * 45 - 10.5 + n * 7, -76], [e * 45 - 10.5 + n * 7, -46]], t, 1.8); limb([[e * 45 - 15, -61], [e * 45 + 15, -61]], t, 1.8); } if (cloth) { poly([[-20, -86], [20, -86], [19, -50], [7, -52], [0, -49], [-8, -52], [-19, -50]], tone(cloth, time)); limb([[0, -84], [0, -52]], 'rgba(30,20,30,.25)', 1.4); } }
    for (const u of [-70, -23, 23, 70]) if (!open || Math.abs(u) > 30) box(u - 3.4, -106, 6.8, 100, t); box(-76, -110, 152, 7, t); roof(-94, 94, -106, thatch ? 50 : 40, time, thatch);
  });
  /** 茅屋；底边中点 (x, y)。门朝正面 */
  const cottage = (x, y, k, { time = 'day', lit = 0 } = {}) => house2(x, y, k, { time, lit, thatch: 1, wall: '#c9a87c' });
  /** 小船，(x, y) 吃水线中点；deck 里画人（原点在船板中点） */
  const boat = (x, y, k, { rot = 0, time = 'day', deck } = {}) => put(x, y, k, () => { if (deck) put(0, -6, 1, deck); const c = tone('#8a5f42', time); poly([[-86, -20], [-66, -6], [66, -6], [88, -22], [66, 11], [-62, 11]], c); limb([[-86, -20], [-66, -6], [66, -6], [88, -22]], tone('#c4905c', time), 3.4); limb([[-70, 3], [72, 2]], tone('#6a452f', time), 2); }, rot);
  const pot = (x, y, k = 1, c = '#b8623c') => put(x, y, k, () => { blob([-8, -34], [[-7, -28, -22, -26, -20, -14], [-19, -3, -10, 0, -8, 0], [8, 0], [10, 0, 19, -3, 20, -14], [22, -26, 7, -28, 8, -34]], c); limb([[-9, -34], [9, -34]], mix(c, '#ffffff', 0.25), 3); limb([[-19, -17], [19, -17]], mix(c, '#2a1a20', 0.3), 1.8); });
  /** 大葫芦，底边中点 (x, y)；k 1 时高 100。cut 1 剖开成瓢（只剩一半，敞口朝上） */
  const gourd = (x, y, k = 1, { rot = 0, cut = 0, c = '#d9b35c', d = '#b08a3c' } = {}) => put(x, y, k, () => { if (cut) { blob([-46, -18], [[-48, 2, 48, 2, 46, -18]], d); oval(0, -18, 46, 9, mix(c, '#fff4d0', 0.5)); oval(0, -17, 39, 6.4, mix(d, '#5a3a20', 0.25)); return; } oval(0, -30, 35, 30, c); oval(0, -76, 21, 19, c); poly([[-15, -66], [15, -66], [21, -50], [-21, -50]], c); blob([14, -91], [[25, -76, 14, -60], [44, -44, 30, -16], [16, 0, 4, 0], [22, -24, 14, -46], [8, -60, 14, -91]], d); curve([[0, -94], [2, -106], [12, -108]], '#6f8a4a', 4); oval(-13, -40, 5, 10, 'rgba(255,248,214,.45)', 0.3); }, rot);
  /** 矮几，底边中点 (x, y)，宽 70 高 20 */
  const desk = (x, y, k = 1, c = '#7a3f34', d = '#542a26') => put(x, y, k, () => { for (const e of [-1, 1]) { limb([[e * 29, -17], [e * 32, -1]], d, 5); limb([[e * 27, 0], [e * 36, 0]], d, 3); } box(-37, -22, 74, 6, c, 2); limb([[-36, -22], [36, -22]], '#d99a5a', 1.6); });
  const mat = (x, y, w = 90, c = '#c9ad74') => { poly([[x - w / 2, y + 5], [x - w / 2 + 6, y - 3], [x + w / 2 + 6, y - 3], [x + w / 2, y + 5]], c); limb([[x - w / 2, y + 5], [x + w / 2, y + 5]], '#7a4a3a', 2); };
  /** 竹简：roll 1 卷着，0 摊开（长 60） */
  const scroll = (x, y, k = 1, roll = 0) => put(x, y, k, () => { if (roll) { oval(0, -5, 11, 5.4, '#d6b878'); limb([[-3, -10], [-3, 0]], '#8a4a36', 1.6); limb([[4, -10], [4, 0]], '#8a4a36', 1.6); } else { for (let n = 0; n < 12; n++) box(-30 + n * 5, -4, 4.2, 5, n % 2 ? '#d6b878' : '#e6cc92', 0.6); limb([[-30, -2.8], [30, -2.8]], '#8a4a36', 0.9); limb([[-30, 0], [30, 0]], '#8a4a36', 0.9); } });
  /** 豆形灯，底在 (x, y)，高 40 */
  const lamp = (x, y, k, now, on = 1) => { glow(x, y - 44 * k, 92 * k, 0.7 * on); put(x, y, k, () => { limb([[-9, 0], [9, 0]], '#6a4a3a', 4); limb([[0, 0], [0, -34]], '#7a5642', 4); poly([[-13, -41], [13, -41], [8, -33], [-8, -33]], '#9a6a48'); if (on > 0.03) { const f = Math.sin(now * 8 + x) * 1.1; blob([f, -42 - 17 * on], [[7, -46, 0, -40], [-7, -46, f, -42 - 17 * on]], '#ffe3a0'); } }); };
  /** 三足鼎；fire 底下的火 */
  const ding = (x, y, k, now, fire = 0) => { if (fire) S.blaze(x, y, 34 * k, 18 * k * fire, now, fire); put(x, y, k, () => { for (const u of [-20, 0, 20]) limb([[u, -20], [u * 1.15, 0]], '#4f6a5e', 6); blob([-30, -46], [[-32, -14, 0, -14], [32, -14, 30, -46]], '#5f7f70'); limb([[-33, -46], [33, -46]], '#86a690', 5); for (const e of [-1, 1]) limb([[e * 24, -48], [e * 24, -59], [e * 15, -59], [e * 15, -48]], '#5f7f70', 4); limb([[-29, -34], [29, -34]], '#3f594e', 2); }); };
  const basket = (x, y, k = 1, fill = null) => put(x, y, k, () => { if (fill) oval(0, -21, 18, 8, fill); poly([[-20, -20], [20, -20], [15, 0], [-15, 0]], '#c08f4e'); for (const yy of [-15, -9, -4]) limb([[-18.4 - yy * 0.1, yy], [18.4 + yy * 0.1, yy]], '#8f6530', 1.4); limb([[-21, -20], [21, -20]], '#e0b46c', 3.4); });
  const curtain = (x, y0, y1, w, c = '#8c3a44', now = 0) => { const q = Math.sin(now * 0.7 + x) * 2; poly([[x - w / 2, y0], [x + w / 2, y0], [x + w * 0.3 + q, lerp(y0, y1, 0.62)], [x + w * 0.46 + q, y1], [x - w * 0.46 + q, y1], [x - w * 0.3 + q, lerp(y0, y1, 0.62)]], c); for (const u of [-0.25, 0, 0.25]) limb([[x + u * w, y0 + 4], [x + u * w * 0.7 + q, y1 - 4]], 'rgba(20,10,30,.2)', 2); limb([[x - w * 0.31 + q, lerp(y0, y1, 0.62)], [x + w * 0.31 + q, lerp(y0, y1, 0.62)]], '#e0b05c', 3); };
  /** 一条条横着飘的雾 */
  const mist = (y, now, a = 0.3, c = '240,240,236', n = 7) => { for (let q = 0; q < n; q++) { const x = -500 + frac(RN[q + 4] + now * 0.006 * (1 + (q % 3))) * 1400; oval(x, y + (q % 4) * 11, 120 + RN[q] * 70, 9 + RN[q + 20] * 7, `rgba(${c},${a * (0.6 + 0.4 * RN[q + 8])})`); } };
  /** 一团团的云 */
  const cloud = (x, y, k, c, d) => put(x, y, k, () => { oval(0, 10, 88, 17, d ?? c); for (const [u, v, r] of [[-50, 2, 22], [-20, -10, 31], [20, -6, 28], [52, 3, 20]]) oval(u, v, r * 1.15, r * 0.86, c); if (d) box(-76, 9, 152, 9, d, 5); });

  // ── 整幅布景 ──
  const SKY = { dawn: ['#3f4a78', '#a98096', '#f2b98c', '#fae0b0'], day: ['#6aa3c0', '#a9ccce', '#efe8cc'], dusk: ['#352a58', '#8f5072', '#e58d62', '#f8cf8c'], night: ['#0b1130', '#1b2752', '#3b4a78'] };
  const air = (time, v, now, sun = [320, 40, 15]) => { wash(SKY[time] ?? SKY.day); if (time === 'night' || time === 'dusk') lens(v, 0.12, () => S.stars(time === 'night' ? 1 : 0.3, now)); if (sun) lens(v, 0.14, () => { const [x, y, r] = sun, n = time === 'night'; glow(x, y, r * 7, 0.55, n ? '205,218,255' : '255,232,178'); oval(x, y, r, r, n ? '#f1ecd8' : '#fff0c8'); }); };
  /** 北方的大海。storm 0–1 风浪；base 海平线；far 几条小船在远处。返回后自己画鱼，再用 seaFront 盖住下半身 */
  function ocean(v, now, { time = 'day', storm = 0, base = 176, boats = 0 } = {}) {
    if (storm > 0.4) { wash(['#1c2438', '#3a4a60', '#7c8c94']); lens(v, 0.2, () => { for (let n = 0; n < 12; n++) cloud(-420 + n * 120 + Math.sin(now * 0.1 + n) * 14, 2 + (n % 3) * 26, 1.2, n % 2 ? '#2a3448' : '#354156'); }); } else air(time, v, now, [318, 46, 16]);
    const T = ['#5f98a8', '#4d8799', '#3d7488'].map((c) => tone(storm > 0.4 ? mix(c, '#2a3a4c', 0.55) : c, time)); lens(v, 0.4, () => S.sea(0, now, { storm: storm * 0.4, base, c: T[0] })); lens(v, 0.65, () => { S.sea(1, now + 2, { storm: storm * 0.6, base, c: T[1] }); if (boats) for (const [x, k] of [[92, 0.2], [142, 0.15], [296, 0.18]]) S.ship(x, S.seaY(x, 1, now + 2, storm * 0.6, base) + 2, k, { sail: storm > 0.4 ? 0.2 : 1, now, rot: Math.sin(now + x) * (0.05 + 0.2 * storm) }); });
  }
  /** 近处的海浪，盖在鱼的下半身上；写在 lens(v, 1) 里 */
  const seaFront = (now, { time = 'day', storm = 0, base = 236, layers = 3 } = {}) => { for (let n = 0; n < layers; n++) S.sea(n, now + n * 1.7, { storm: storm * (0.75 - n * 0.12), base: base + n * 12, c: tone(storm > 0.4 ? ['#34566a', '#2a485c', '#203a4e'][n] ?? '#203a4e' : ['#33687e', '#295a70', '#204c62'][n] ?? '#204c62', time) }); };
  /** 云上面的高空。deep 0–1 蓝得多深；low 云海的高度，null 没有云海 */
  function aloft(v, now, { deep = 0.4, low = 250 } = {}) { wash([mix('#3f86b8', '#12336e', deep), mix('#79b3cf', '#2c65a4', deep), mix('#cfe4e2', '#6fa6cc', deep)], -160, 300); lens(v, 0.14, () => glow(330, -10, 170, 0.55, '255,248,220')); if (low !== null) { lens(v, 0.35, () => { for (let n = 0; n < 13; n++) cloud(-560 + n * 130 + ((now * 3) % 130), low - 26 + (n % 3) * 9, 0.8, '#e6eef0', '#c2d6e0'); }); lens(v, 0.7, () => { for (let n = 0; n < 11; n++) cloud(-560 + n * 160 + ((now * 8) % 160), low + 12 + (n % 2) * 12, 1.25, '#f6f7f2', '#d3e0e6'); box(-1600, low + 24, 3600, 900, '#e4ecee'); }); } }
  /** 空旷的荒野。grass 草多高（0–1） */
  function wild(v, now, { time = 'day', grass = 0.6, sun = [318, 52, 16], hills = 1 } = {}) {
    air(time, v, now, sun); if (hills) { lens(v, 0.24, () => ridge(196, 26, tone('#9db4b0', time), 0.009, 2)); lens(v, 0.42, () => ridge(204, 14, tone('#8aa48c', time), 0.014, 5)); }
    lens(v, 0.7, () => { ridge(218, 7, tone('#9aab72', time), 0.011, 1); }); lens(v, 1, () => { ridge(234, 4, tone('#83985c', time), 0.009, 3); for (let n = 0; n < 60; n++) { const x = -640 + n * 27 + RN[n] * 16, y = 236 + RN[n + 60] * 74, h = (7 + RN[n + 120] * 15) * grass, w = Math.sin(now * 1.2 + x * 0.02) * 3; for (const e of [-3, 0, 3]) limb([[x + e, y], [x + e * 1.7 + w, y - h]], tone(n % 3 ? '#a3b06a' : '#6f8450', time), 1.8); } });
  }
  /** 战国的街市。crowd 远处走动的人；stalls 近处的货摊 */
  function street(v, now, { time = 'day', lit = time === 'night' ? 1 : 0, crowd = 1, stalls = 1 } = {}) {
    air(time, v, now, [330, 34, 14]); lens(v, 0.3, () => { ridge(190, 20, tone('#a3b4b4', time), 0.011, 1); box(-1500, 160, 3400, 60, tone('#cdb088', time)); for (let n = -20; n < 32; n++) box(n * 60, 153, 34, 9, tone('#cdb088', time)); for (let r = 0; r < 4; r++) limb([[-1500, 170 + r * 9], [1900, 170 + r * 9]], 'rgba(110,76,50,.16)', 1.4); box(150, 120, 100, 80, tone('#b8966c', time)); box(180, 158, 40, 42, tone('#4a3a38', time)); box(158, 98, 84, 24, tone('#d9c4a0', time)); roof(136, 264, 100, 24, time); roof(126, 274, 122, 12, time); });
    lens(v, 0.62, () => { box(-1500, 204, 3400, 600, tone('#c9ae84', time)); [-560, -430, -300, -170, -44, 440, 566, 700, 830].forEach((x, n) => house2(x, 212, 0.72, { time, lit: lit * (n % 3 ? 1 : 0.3), thatch: n % 3 === 1, cloth: ['#8c5a4a', '#5a7a86', '#a8843f'][n % 3], wall: n % 2 ? '#e3d3b2' : '#d6bf98' })); house2(86, 210, 0.62, { time, lit, cloth: '#7a4a5a' }); house2(318, 210, 0.62, { time, lit: lit * 0.6, thatch: 1 }); if (crowd) for (let n = 0; n < 7; n++) { const e = n % 2 ? 1 : -1, x = -160 + frac(RN[n + 3] + e * now * 0.012) * 720; walker(x, 220 + (n % 3) * 3, 0.36, now + n, e, ['#a58a62', '#6f8a86', '#7a6a8a', '#c4697a'][n % 4], time); } });
    lens(v, 1, () => { flat(228, tone('#c4a478', time)); box(-1600, 228, 3600, 3, 'rgba(90,60,44,.18)'); for (const o of [250, 268]) limb([[-1600, o], [1900, o + 2]], 'rgba(110,76,52,.22)', 3); for (let n = 0; n < 34; n++) oval(-660 + RN[n + 5] * 1760, 236 + RN[n + 45] * 66, 9 + RN[n] * 12, 1.6, 'rgba(110,76,52,.2)'); for (const [x, c, o] of [[-250, '#8c5a4a', 0], [-420, '#5a7a86', 1], [640, '#a8843f', 1], [820, '#7a4a5a', 0]]) house2(x, 234, 1.15, { time, lit, open: o, cloth: c }); if (stalls) { stall(-108, 238, 1, '#a8523f', time); stall(500, 238, 1, '#4f7a78', time); } });
  }
  /** 远处走路的小人，k 1 时约 100 高 */
  const walker = (x, y, k, now, face, c, time = 'day') => put(x, y, k, () => { const w = Math.sin(now * 4) * 8, q = tone(c, time), sk = tone('#d6a078', time); limb([[w, -4], [w + 5, -2]], sk, 5); limb([[-w, -4], [-w + 5, -2]], sk, 5); poly([[-9, -74], [9, -74], [12 + Math.abs(w), -6], [-12 - Math.abs(w), -6]], q); limb([[0, -70], [8 - w, -44]], mix(q, '#000000', 0.15), 9); oval(1, -88, 9, 10.4, sk); oval(-1.4, -91, 9.4, 8.6, '#2a2430'); oval(-3, -101, 4.6, 4.6, '#2a2430'); }, 0, face);
  /** 货摊：布棚、木板、几样东西 */
  const stall = (x, y, k, c = '#a8523f', time = 'day') => put(x, y, k, () => { for (const u of [-52, 52]) limb([[u, 0], [u, -92]], tone('#7a5636', time), 4); poly([[-64, -84], [-52, -104], [52, -104], [64, -84]], tone(c, time)); for (let n = 0; n < 5; n++) poly([[-64 + n * 25.6, -84], [-51 + n * 25.6, -76], [-38.4 + n * 25.6, -84]], tone(n % 2 ? '#ecd9a8' : c, time)); box(-56, -34, 112, 7, tone('#b8865a', time)); for (const u of [-46, 46]) limb([[u, -28], [u, 0]], tone('#7a5636', time), 4); put(-34, -34, 0.6, () => basket(0, 0, 1, tone('#c4562e', time))); put(-2, -34, 0.6, () => basket(0, 0, 1, tone('#8fa050', time))); pot(32, -34, 0.6, tone('#b8623c', time)); });
  /** 河边：岸在下面，水在中间。water 平静的河；row 对岸有几间屋 */
  function river(v, now, { time = 'day', homes = 1 } = {}) {
    air(time, v, now, [306, 50, 15]); lens(v, 0.26, () => ridge(168, 26, tone('#9db4b8', time), 0.01, 4)); lens(v, 0.4, () => { ridge(182, 6, tone('#8fa67a', time), 0.02, 2); if (homes) for (const [x, k] of [[-120, 0.3], [-60, 0.26], [246, 0.3], [470, 0.3]]) cottage(x, 182, k, { time, lit: time === 'night' ? 1 : 0 }); for (const x of [-190, -10, 60, 318, 410]) willow(x, 183, 0.34, now, time); });
    lens(v, 0.6, () => { box(-1600, 182, 3600, 900, tone('#7fb0b4', time)); box(-1600, 206, 3600, 900, tone('#6a9fa8', time)); for (let n = 0; n < 46; n++) { const x = -640 + n * 38 + Math.sin(now * 0.6 + n) * 9, y = 187 + (n % 6) * 8; limb([[x, y], [x + 15 + (n % 3) * 9, y]], 'rgba(238,246,240,.4)', 1.7); } });
    lens(v, 1, () => { blob([-1600, 900], [[-1600, 246], [-500, 232, 200, 238], [800, 246, 1900, 234], [1900, 900]], tone('#a9a56c', time)); blob([-1600, 900], [[-1600, 250], [-500, 237, 200, 243], [800, 251, 1900, 239], [1900, 900]], tone('#94945a', time)); willow(-60, 246, 1.5, now, time); willow(520, 250, 1.6, now, time); for (const [x, k] of [[8, 0.9], [392, 1], [424, 1.2], [-250, 1.2], [-300, 1], [700, 1.1]]) reed(x, 250, k, now, time); });
  }
  /** 屋里。lit 灯亮不亮；time 窗外的天色；fine 1 讲究一点的漆柱；win 窗的中点 x（null 没有窗） */
  function room(v, now, { time = 'day', lit = 0, fine = 0, win = 292, door = null } = {}) {
    const dk = time === 'night' ? 0.64 - 0.24 * lit : time === 'dusk' ? 0.25 : 0, q = (c) => mix(c, '#1b1a3a', dk), post = fine ? '#8c3a34' : '#7a5640'; wash([q('#8f7a66'), q('#c0a684')], -100, 240);
    lens(v, 0.86, () => { box(-1600, -300, 3600, 540, q(fine ? '#d9c49c' : '#cdb48c')); box(-1600, 206, 3600, 40, q(fine ? '#9a5a48' : '#a88a64')); for (let n = 0; n < 24; n++) limb([[-620 + n * 62, 40 + RN[n] * 140], [-604 + n * 62, 40 + RN[n] * 140]], 'rgba(90,60,44,.14)', 2); box(-1600, 14, 3600, 12, q(post)); box(-1600, -40, 3600, 10, q(mix(post, '#201820', 0.3)));
      if (win !== null) { const o = SKY[time] ?? SKY.day; box(win - 50, 62, 100, 80, o[1]); box(win - 50, 104, 100, 38, o[2]); if (time === 'night') { glow(win + 18, 84, 46, 0.6, '205,218,255'); oval(win + 18, 84, 9, 9, '#f1ecd8'); } for (let n = 0; n < 7; n++) limb([[win - 42 + n * 14, 62], [win - 42 + n * 14, 142]], q('#6a4836'), 2.6); limb([[win - 50, 102], [win + 50, 102]], q('#6a4836'), 2.6); for (const y of [60, 143]) limb([[win - 54, y], [win + 54, y]], q(post), 6); for (const e of [-1, 1]) limb([[win + e * 52, 60], [win + e * 52, 143]], q(post), 6); if (time !== 'night') poly([[win - 50, 143], [win + 50, 143], [win - 40, 240], [win - 190, 240]], 'rgba(255,240,196,.13)'); }
      if (door !== null) { box(door - 34, 86, 68, 154, (SKY[time] ?? SKY.day)[2]); box(door - 34, 200, 68, 40, q('#94a066')); for (const e of [-1, 1]) box(door + e * 38 - 5, 78, 10, 162, q(post)); box(door - 48, 76, 96, 9, q(post)); }
      for (const x of [-520, -330, -140, 50, 400, 590, 780]) if (Math.abs(x - (win ?? -999)) > 60 && Math.abs(x - (door ?? -999)) > 50) { box(x - 8, 20, 16, 220, q(post)); box(x - 12, 230, 24, 10, q('#a89a84')); } });
    lens(v, 1, () => { flat(236, q(fine ? '#8a5a46' : '#a5845c')); for (const y of [250, 268, 290]) limb([[-1600, y], [1900, y]], 'rgba(60,36,34,.18)', 1.8); for (let n = -14; n < 22; n++) limb([[n * 84, 236], [(n * 84 - 200) * 1.6 + 200, 340]], 'rgba(60,36,34,.12)', 1.4); });
  }
  /** 君主的大堂：漆柱、帐子、台子（台面 y = 222，x 250–470）；人在台下 FLOOR */
  function hall(v, now, { time = 'day', dais = 1, lamps = 1 } = {}) {
    const dk = time === 'night' ? 0.45 : 0, q = (c) => mix(c, '#1a1838', dk); wash([q('#5a3a44'), q('#8c5a4c'), q('#b8805c')], -120, 240);
    lens(v, 0.6, () => { box(-1600, -40, 3600, 280, q('#a8684c')); box(-1600, 18, 3600, 16, q('#5a2a30')); for (let n = -30; n < 44; n++) poly([[n * 40, 18], [n * 40 + 20, 34], [n * 40 + 40, 18]], q(n % 2 ? '#d8a03c' : '#8c2f3a')); for (let n = -9; n < 14; n++) { box(n * 130 + 66, 60, 78, 96, q('#e3cfa4')); for (let m = 0; m < 6; m++) limb([[n * 130 + 72 + m * 13, 60], [n * 130 + 72 + m * 13, 156]], q('#7a3a34'), 2.4); limb([[n * 130 + 66, 108], [n * 130 + 144, 108]], q('#7a3a34'), 2.4); } box(-1600, 196, 3600, 40, q('#6a3338')); });
    lens(v, 0.86, () => { for (let n = -5; n < 9; n++) { const x = n * 190 - 40; box(x - 11, -60, 22, 296, q('#8c2f34')); box(x - 5, -60, 5, 296, q('#a8443f')); box(x - 16, 226, 32, 11, q('#9a8c80')); } for (const x of [-200, 55, 445, 700]) curtain(x, -10, 130, 74, q('#3f5f78'), now); });
    lens(v, 1, () => { flat(232, q('#5f3a3c')); for (const y of [246, 266, 290]) limb([[-1600, y], [1900, y]], 'rgba(20,10,20,.25)', 1.8); if (dais) { box(244, 222, 232, 12, q('#a8683f'), 1); box(236, 232, 248, 10, q('#7a4a34'), 1); limb([[244, 222], [476, 222]], q('#e0b05c'), 2.4); } if (lamps) for (const x of [22, 500]) lamp(x, 238, 1.3, now, lamps); });
  }
  /** 高山与云雾 */
  function peaks(v, now, { time = 'day', snow = 1 } = {}) { air(time, v, now, [84, 44, 15]); const pk = (x, y, w, h, c, d) => { poly([[x - w, y], [x - w * 0.42, y - h * 0.58], [x - w * 0.2, y - h * 0.66], [x, y - h], [x + w * 0.24, y - h * 0.62], [x + w * 0.5, y - h * 0.46], [x + w, y]], tone(c, time)); poly([[x, y - h], [x + w * 0.24, y - h * 0.62], [x + w * 0.5, y - h * 0.46], [x + w, y], [x + w * 0.1, y]], tone(d, time)); if (snow) poly([[x, y - h], [x + w * 0.16, y - h * 0.74], [x + w * 0.05, y - h * 0.78], [x - w * 0.04, y - h * 0.7], [x - w * 0.14, y - h * 0.76]], tone('#f6f8f6', time)); }; lens(v, 0.22, () => { for (const [x, w, h] of [[-300, 170, 130], [-90, 150, 160], [96, 130, 120], [330, 180, 190], [560, 170, 140], [800, 190, 170]]) pk(x, 220, w, h, '#a9c0c8', '#94aeb8'); mist(170, now, 0.4); }); lens(v, 0.45, () => { for (const [x, w, h] of [[-220, 150, 120], [30, 120, 96], [250, 170, 176], [520, 160, 120], [760, 170, 140]]) pk(x, 250, w, h, '#7f9ea6', '#688891'); mist(214, now + 9, 0.5); }); lens(v, 1, () => { ridge(238, 6, tone('#8a9a76', time), 0.012, 2); ridge(256, 5, tone('#74865f', time), 0.015, 5); }); }

  return { tone, mix, curve, blob, gait, cap, gent, lying, kun, peng, sparrow, butterfly, bigtree, willow, bamboo, reed, roof, house2, cottage, boat, pot, gourd, desk, mat, scroll, lamp, ding, basket, curtain, mist, cloud, stall, walker, air, ocean, seaFront, aloft, wild, street, river, room, hall, peaks };
}
