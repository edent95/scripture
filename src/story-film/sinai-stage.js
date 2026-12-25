// 西奈山（《出埃及记》19、20、24、32–34 章共用）：山、山上的云烟火光与闪电、山下的营地与百姓、上山的路、山顶的云里、石版。
// 用法：import { SINAI, sinaiStage } from './sinai-stage.js'；const S = bibleStage(K, {…}), Z = sinaiStage(S)；
//   先 S.sky(…, { hills }) 画天，再 S.lens(v, 0.6, () => Z.mount(now, { x: 200, y: 214, tone: 'storm', cloud: 1, smoke: 1, fire: 1, flash: 1, shake: 1 }))，
//   再 S.lens(v, 1, () => { S.flat(222, 地的颜色); Z.camp(now, {…}); Z.crowd(now, {…}); 人… })。
//   上山 / 下山：Z.trail(v, now, {…}) 画整个背景，Z.trailAt(u) 给出脚的位置（u 0 山脚 → 1 快到顶）。山顶的云里：Z.summit(v, now, {…}) 画整个背景，人站在 y 238 上下。
// 上帝不画，只有云、火、光。闪电大约三秒一次、慢慢暗下去，不要改快（怕闪的人会不舒服）。
import { cl, lerp } from './kit.js';
import { RN } from './people.js';

/** 每一种天色配的山色：face 正面，shade 背光面，lit 受光的边，cloud 云，cloud2 云的暗处，ground 地 */
export const SINAI = {
  day: { face: '#b87e5e', shade: '#935d4a', lit: '#d8a27a', cloud: '#f4eee0', cloud2: '#cfcabf', ground: '#d2aa74', edge: '#b88c5a' },
  dawn: { face: '#9c6468', shade: '#74485a', lit: '#eaa684', cloud: '#f3d2ba', cloud2: '#b98f98', ground: '#c08f70', edge: '#9c6f5c' },
  dusk: { face: '#8c5260', shade: '#633a52', lit: '#e09068', cloud: '#c99aa0', cloud2: '#8a6180', ground: '#a8705a', edge: '#85544c' },
  storm: { face: '#5e4c5c', shade: '#3f3448', lit: '#8a7078', cloud: '#565c6c', cloud2: '#333848', ground: '#75645c', edge: '#594b4a' },
  night: { face: '#33375f', shade: '#222650', lit: '#5a608e', cloud: '#5a6088', cloud2: '#343a62', ground: '#34365a', edge: '#262848' },
};
const RIM = [[-262, 0], [-222, -30], [-184, -44], [-156, -86], [-122, -96], [-98, -134], [-70, -142], [-46, -180], [-22, -186], [2, -206], [24, -188], [44, -184], [64, -150], [98, -138], [120, -104], [156, -92], [182, -50], [222, -32], [266, 0]];
const ROBES = ['#c9b48a', '#8a9a8f', '#a86a7a', '#5a8a94', '#e0b060', '#9a8f7a', '#7f9fb8', '#c98a4a', '#7a8f5a', '#d8c9a8'];
const HEADS = ['#d8d2c0', '#dcb0ba', '#b4d0d4', '#2a1c1a', '#e6d8b4', '#3a2a22'];
// 上山的路：每一折的脚下位置与人的大小
const BENDS = [[348, 270, 1], [92, 232, 0.8], [304, 188, 0.6], [150, 150, 0.45], [262, 116, 0.32], [214, 88, 0.24]];
const un = (x) => ((x % 1) + 1) % 1;

export function sinaiStage(S) {
  const { poly, limb, box, oval, glow, fade, put, lens, wash } = S;

  /** 一道闪电，从 (x, y) 往下 h；seed 换样子 */
  const bolt = (x, y, h, seed, a) => { if (a <= 0.02) return; const q = [[x, y]]; for (let n = 1; n <= 6; n++) q.push([x + (RN[seed + n] - 0.5) * h * 0.42 * (n < 6 ? 1 : 0.6), y + (h * n) / 6]); glow(x, y + h * 0.4, h * 0.9, 0.5 * a, '214,226,255'); limb(q, `rgba(190,206,255,${0.5 * a})`, 6); limb(q, `rgba(255,252,236,${a})`, 2.4); const b = q[3]; limb([b, [b[0] + h * 0.13, b[1] + h * 0.12], [b[0] + h * 0.17, b[1] + h * 0.27]], `rgba(255,252,236,${0.8 * a})`, 1.6); };
  /** 这一刻闪电有多亮：约三秒一下，亮起来再暗下去 */
  const flashAt = (now) => { const u = un(now / 3.1 + 0.1); return u < 0.03 ? u / 0.03 : u < 0.26 ? Math.pow(1 - (u - 0.03) / 0.23, 1.6) : 0; };
  /** 整片天跟着亮一下（画在天后面、山前面） */
  const flashSky = (now, a = 1) => { const f = flashAt(now) * a; if (f > 0.02) box(-1600, -900, 3800, 2400, `rgba(196,208,240,${0.26 * f})`); };
  /** 一团厚云：中心 (x, y)，宽 w、高 h；a 有多大（0 没有 → 1） */
  const cloudBank = (x, y, w, h, now, a = 1, c = '#f4eee0', d = '#cfcabf', n = 13) => { if (a <= 0.02) return; for (const [q, dy, s] of [[d, 0.2, 1], [c, -0.08, 0.86]]) for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = (0.62 + RN[i + 3] * 0.5) * (1 - Math.abs(u) * 0.9) * h * 0.62 * s * a; oval(x + u * w * a + Math.sin(now * 0.35 + i * 1.7) * 4, y + (RN[i + 40] - 0.5) * h * 0.36 * a + dy * h * a, r * 1.45, r, q); } };
  /** 往上冒的烟，像窑：底在 (x, y)，冒到 h 高 */
  const smokeUp = (x, y, h, now, a = 1, c = '70,62,76', w = 1, m = 11) => { if (a <= 0.02) return; for (let n = 0; n < m; n++) { const u = un(n / m + RN[n + 60] * 0.06 + now * 0.045); glow(x + (RN[n + 120] - 0.5) * 40 * w + Math.sin(u * 5 + n) * 10 * w + u * u * 50, y - u * h, (26 + u * 74) * w, 0.95 * a * Math.min(1, u * 7) * (1 - u), c); } };

  /**
   * 西奈山。(x, y) 山脚正中，k 大小（1 = 宽约 520、高约 206，最高处在 (x + 2k, y - 206k)）。
   * tone 见 SINAI；cloud 山顶的厚云 0–1；smoke 冒的烟 0–1；fire 山顶的火光 0–1；flash 闪电 0–1；shake 震动 0–1；light 山顶安静的光 0–1；bush 山脚的小树丛
   */
  function mount(now, { x = 200, y = 214, k = 1, tone = 'day', cloud = 0, smoke = 0, fire = 0, flash = 0, shake = 0, light = 0 } = {}) {
    const C = SINAI[tone], sx = shake * Math.sin(now * 31) * 1.1, sy = shake * Math.sin(now * 23) * 0.6, dark = tone === 'storm' || tone === 'night', f = 0.88 + 0.12 * Math.sin(now * 5.3) * Math.sin(now * 2.1);
    put(x + sx, y + sy, k, () => {
      if (light) glow(2, -196, 230, 0.75 * light, '255,238,190');
      if (fire) { glow(2, -186, 300, 0.75 * fire * f, '255,120,60'); glow(2, -196, 150, 0.8 * fire * f, '255,206,120'); }
      if (fire > 0.02) { cloudBank(2, -228, 400, 96, now, cloud, C.cloud, C.cloud2); glow(2, -200, 150, 0.8 * fire * f, '255,140,64'); }
      // 山后面还有一层
      poly([[-420, 4], [-340, -40], [-290, -34], [-236, -84], [-196, -76], [-150, -120], [160, -128], [206, -88], [250, -98], [300, -46], [350, -52], [430, 4]], C.shade);
      if (fire > 0.02) for (const [u, b, w, h] of [[-40, -160, 54, 66], [44, -160, 56, 60], [2, -178, 84, 92]]) S.blaze(u, b, w, h * fire, now + u, fire);
      smokeUp(2, -190, 300, now, smoke, dark ? '44,38,52' : '120,108,112', 1.5);
      poly(RIM, C.face);
      // 背光的几面
      for (const q of [[[2, -206], [24, -188], [44, -184], [64, -150], [98, -138], [120, -104], [156, -92], [182, -50], [222, -32], [266, 0], [120, 0], [104, -46], [70, -72], [52, -118], [18, -148]], [[-98, -134], [-70, -142], [-58, -104], [-84, -64], [-70, -26], [-92, 0], [-130, 0], [-116, -50], [-122, -96]], [[-22, -186], [2, -206], [-4, -160], [-26, -120], [-12, -78], [-36, -34], [-48, -84], [-40, -140]]]) poly(q, C.shade);
      for (const q of [[[-46, -180], [-22, -186], [-34, -150], [-62, -112], [-58, -134]], [[-156, -86], [-122, -96], [-134, -62], [-166, -34], [-172, -56]], [[64, -150], [98, -138], [84, -110], [72, -122]], [[156, -92], [182, -50], [168, -44], [150, -66]]]) poly(q, C.lit);
      // 石缝：山着火时里面透出红光
      for (const q of [[[18, -142], [30, -104], [22, -70], [38, -30]], [[-60, -98], [-72, -60], [-62, -30]], [[92, -88], [104, -58], [98, -24]], [[-150, -40], [-158, -14]], [[158, -44], [170, -16]], [[-14, -70], [-4, -38], [-12, -8]]]) limb(q, fire > 0.02 ? `rgba(${Math.round(lerp(60, 255, fire))},${Math.round(lerp(40, 122, fire))},${Math.round(lerp(50, 58, fire))},${0.35 + 0.35 * fire * f})` : 'rgba(60,34,44,.28)', 2.2);
      for (let n = 0; n < 16; n++) oval(-240 + n * 32 + RN[n] * 12, -2 - RN[n + 9] * 8, 13 + RN[n + 20] * 9, 7, n % 2 ? C.shade : C.face);
      if (smoke) for (const [u, w] of [[-104, -120], [128, -100]]) smokeUp(u, w, 130, now + u, smoke * 0.8, dark ? '50,42,56' : '140,126,128', 0.5, 4);
      // 有火的时候云裂开：后面一层厚的，火在中间，前面两团低低地绕着山顶
      if (fire > 0.02) { glow(2, -196, 74, 0.6 * fire * f, '255,150,70'); cloudBank(-92, -158, 130, 40, now, cloud, C.cloud, C.cloud2, 7); cloudBank(98, -154, 140, 40, now + 9, cloud, C.cloud, C.cloud2, 7); } else cloudBank(2, -184, 250, 74, now, cloud, C.cloud, C.cloud2);
      if (light && cloud) glow(2, -190, 130, 0.7 * light, '255,244,210');
      if (flash) { const e = flashAt(now) * flash, i = Math.floor(now / 3.1 + 0.1), s = ((i % 5) + 5) % 5; bolt([-70, 60, -10, 104, -120][s], -196, [110, 90, 84, 100, 116][s], 200 + s * 9, e); if (s % 2) bolt([0, -96, 0, -60][s], -200, 84, 260 + s * 7, e * 0.8); }
    });
  }

  /** 一个小人影，脚底 (x, y)，高约 21k；arms 1 举手 */
  const tiny = (x, y, k, i, { arms = 0, bow = 0 } = {}) => { const c = ROBES[i % ROBES.length], h = HEADS[(i * 7) % HEADS.length]; put(x, y, k, () => { poly([[-4.6, 0], [-3, -14], [3, -14], [4.8, 0]], c); if (arms) limb([[-3, -12], [-7, -19]], c, 2.2); if (arms) limb([[3, -12], [7, -19]], c, 2.2); oval(bow * 2, -17 + bow * 1.6, 3.3, 3.7, h); oval(bow * 2 + 0.8, -16.4 + bow * 1.6, 2, 2.5, '#a26a44'); }, bow * 0.34); };
  /** 一大群百姓（小人影）：x0–x1，最前一排脚底 y，rows 排、每排 n 个；tremble 发抖；arms 举手；back 站远一点往后退多少 */
  const crowd = (now, { x0 = -260, x1 = 660, y = 262, rows = 3, n = 44, k = 1, tremble = 0, arms = 0, bow = 0, gap = 9 } = {}) => { for (let r = rows - 1; r >= 0; r--) for (let i = 0; i < n; i++) { const j = r * 37 + i, q = k * (1 - r * 0.13) * (0.86 + RN[j % 300] * 0.3), x = lerp(x0, x1, (i + 0.5 + (r % 2) * 0.5 + (RN[(j + 50) % 300] - 0.5) * 0.8) / n) + tremble * Math.sin(now * 17 + j * 2) * 0.55; tiny(x, y - r * gap * k + RN[(j + 90) % 300] * 3, q, j, { arms: arms && (j % 3 ? arms : 0), bow }); } };

  /** 一顶远处的小帐篷 */
  const tentlet = (x, y, k, lit = 0, c = '#5a474a', d = '#403440') => put(x, y, k, () => { if (lit) glow(3, -7, 24, 0.5 * lit, '255,190,100'); poly([[-19, 0], [-13, -12], [0, -17], [12, -13], [20, 0]], c); poly([[-19, 0], [-13, -12], [0, -17], [-5, 0]], d); poly([[2, 0], [5, -10], [10, 0]], lit > 0.3 ? '#ffce82' : '#2a2028'); });
  /** 山下的营地：一排排小帐篷，越前面越大。x0–x1 铺多宽，y 最前一排的地，rows 排（第六排起不再变小）；lit 点灯；people 帐篷间的小人影 0–1；smoke 炊烟 0–1 */
  const camp = (now, { x0 = -520, x1 = 900, y = 250, rows = 3, k = 1, lit = 0, people = 0.5, smoke = 0, c = '#5e4a4a', d = '#43363f' } = {}) => {
    for (let r = rows - 1; r >= 0; r--) { const q = k * Math.max(0.16, 1 - r * 0.2), step = Math.max(2, 54 * q), yy = y - r * 15 * k; let i = 0; for (let x = x0 + (r % 2) * step * 0.5; x < x1; x += step, i++) { const j = (r * 41 + i) % 280, X = x + RN[j] * step * 0.3, L = lit * (RN[j + 60] > 0.35 ? 1 : 0.2); tentlet(X, yy, q * (0.85 + RN[j + 20] * 0.35), L, j % 4 === 1 ? '#7a5c4a' : c, j % 4 === 1 ? '#5c4438' : d); if (RN[j + 100] < people) tiny(X + step * 0.45, yy + 3, q * 0.62, j); if (smoke && j % 5 === 0) for (let n = 0; n < 5; n++) { const u = un(n / 5 + now * 0.09 + RN[j]); oval(X + step * 0.45 + u * 8, yy - 4 - u * 44 * q, (2 + u * 6) * q, (2 + u * 5) * q, `rgba(236,226,214,${0.34 * smoke * Math.sin(Math.PI * u)})`); } } }
  };
  /** 山脚的界线：一堆堆石头排成一条；set 0–1 从左到右摆出来 */
  const bounds = (now, { x0 = -300, x1 = 700, y = 232, k = 1, set = 1, c = '#d8c6a8', d = '#a8947c' } = {}) => { const n = Math.floor((x1 - x0) / (26 * k)); for (let i = 0; i < n * set; i++) { const x = x0 + i * 26 * k, yy = y + Math.sin(i * 0.9) * 2; put(x, yy, k, () => { oval(0, 0, 8.4, 5, d); oval(-1, -1.4, 7, 4, c); oval(1, -6.4, 4.8, 3.4, i % 2 ? c : d); }); } };

  /** 侧着看的界线：从远处 (x0, y0) 斜着摆到近处 (x1, y1)，越近石堆越大；一边是人，一边是山 */
  const boundsTo = (x0, y0, x1, y1, { n = 9, k0 = 0.5, k1 = 1.5, set = 1, c = '#d8c6a8', d = '#a8947c' } = {}) => { for (let i = 0; i < n * set; i++) { const t = Math.pow(i / (n - 1), 1.35), q = lerp(k0, k1, t); put(lerp(x0, x1, t), lerp(y0, y1, t), q, () => { oval(0, 0, 10, 5.4, d); oval(-1.4, -1.6, 8, 4.2, c); oval(1.6, -7, 5.6, 3.8, i % 2 ? c : d); oval(0, -11, 3.2, 2.4, c); }); } };

  /** 山路上 u 处（0 山脚 → 1 快到顶）：{ x, y, k 人的大小, face } */
  const trailAt = (u) => { const q = cl(u) * (BENDS.length - 1), i = Math.min(BENDS.length - 2, Math.floor(q)), t = q - i, a = BENDS[i], b = BENDS[i + 1]; return { x: lerp(a[0], b[0], t), y: lerp(a[1], b[1], t), k: lerp(a[2], b[2], t), face: b[0] > a[0] ? 1 : -1 }; };
  /** 半山腰：整个背景。路折来折去往上走；左右下方看得见小小的营地。sky 见 S.sky；cloud 山顶的云；fire / light 山顶的光 */
  function trail(v, now, { tone = 'day', sky = tone === 'storm' ? 'storm' : tone, sun = null, cloud = 1, fire = 0, light = 0, flash = 0, smoke = 0, lit = 0, shake = 0 } = {}) {
    const C = SINAI[tone]; S.sky(sky, v, now, { sun, hills: [C.shade, C.face], y: 236 }); if (flash) flashSky(now, flash);
    lens(v, 0.6, () => { box(-1600, 236, 3600, 900, C.ground); camp(now, { x0: -900, x1: 1500, y: 262, rows: 4, k: 0.42, people: 0, lit }); });
    lens(v, 1, () => put(shake * Math.sin(now * 31) * 0.9, 0, 1, () => {
      if (light) glow(222, 48, 200, 0.7 * light, '255,238,190'); if (fire) glow(222, 40, 230, 0.8 * fire * (0.9 + 0.1 * Math.sin(now * 6)), '255,128,64'); smokeUp(222, 40, 220, now, smoke, '62,52,64', 1.2);
      poly([[-1500, 1100], [-420, 420], [-160, 304], [-96, 262], [-40, 240], [-6, 204], [44, 190], [74, 150], [116, 132], [142, 92], [176, 78], [196, 40], [224, 20], [248, 44], [276, 62], [300, 100], [338, 116], [366, 160], [410, 182], [440, 226], [500, 256], [560, 300], [800, 400], [1900, 1100]], C.face);
      for (const q of [[[224, 20], [248, 44], [276, 62], [300, 100], [338, 116], [366, 160], [410, 182], [440, 226], [500, 256], [560, 300], [800, 400], [560, 420], [420, 300], [372, 236], [336, 206], [316, 150], [276, 122], [252, 74]], [[-6, 204], [44, 190], [38, 236], [2, 300], [-60, 330], [-40, 240]], [[142, 92], [176, 78], [168, 112], [132, 138], [116, 132]]]) poly(q, C.shade);
      for (const q of [[[196, 40], [224, 20], [216, 58], [188, 72]], [[74, 150], [116, 132], [104, 164], [70, 180]], [[-96, 262], [-40, 240], [-56, 272], [-110, 300]]]) poly(q, C.lit);
      for (let i = 0; i < BENDS.length - 1; i++) { const a = BENDS[i], b = BENDS[i + 1], w = (t) => 11 * t; poly([[a[0], a[1] - w(a[2])], [b[0], b[1] - w(b[2])], [b[0], b[1] + w(b[2]) * 0.6], [a[0], a[1] + w(a[2]) * 0.8]], tone === 'day' ? '#e6c394' : C.lit); oval(b[0], b[1] - w(b[2]) * 0.2, w(b[2]) * 1.5, w(b[2]) * 0.82, tone === 'day' ? '#e6c394' : C.lit); }
      for (let n = 0; n < 22; n++) { const x = -20 + RN[n + 5] * 440, y = 140 + RN[n + 25] * 170; if (Math.abs(x - 210) < (y - 40) * 0.95) S.rock(x, y, 0.16 + (y - 120) * 0.0022, C.lit, C.shade); }
      cloudBank(222, 34, 260, 78, now, cloud, C.cloud, C.cloud2); if (fire) glow(222, 44, 110, 0.5 * fire, '255,160,80'); if (light) glow(222, 40, 120, 0.7 * light, '255,244,210');
      if (flash) bolt(300, -20, 90, 214, flashAt(now) * flash);
    }));
  }
  /** 山顶，在云里：整个背景。脚下一块石台（人站在 y 238 上下，x 60–340）；light 云里透出来的光（0–1，在 lx, ly 一带），fire 光里带火色，dark 云有多黑 */
  function summit(v, now, { light = 0.6, lx = 290, ly = 90, fire = 0, dark = 0, flash = 0, shake = 0 } = {}) {
    const m = (a, b) => { const t = cl(dark); return `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], t))).join(',')})`; };
    wash([m([150, 164, 190], [18, 18, 30]), m([206, 204, 206], [40, 38, 54]), m([238, 224, 200], [66, 58, 72])], -140, 260); if (flash) flashSky(now, flash);
    lens(v, 0.3, () => { glow(lx, ly, 300, 0.85 * light, fire > 0.5 ? '255,150,80' : '255,240,200'); if (fire) glow(lx, ly, 190, 0.7 * fire * (0.9 + 0.1 * Math.sin(now * 5)), '255,190,110'); for (let r = 0; r < 3; r++) for (let n = 0; n < 16; n++) { const w = 1500, x = un((n * 97 + RN[n + r * 20] * 60 + now * (3 + r * 2)) / w) * w - 560, y = 26 + r * 62 + RN[n + r * 20 + 7] * 34; oval(x, y, 74 + RN[n + 30] * 40, 20 + RN[n + 50] * 14, dark > 0.5 ? `rgba(${22 + r * 10},${20 + r * 9},${34 + r * 9},.34)` : `rgba(255,250,240,${0.2 + r * 0.05})`); } glow(lx, ly, 130, 0.8 * light, '255,248,224'); });
    lens(v, 1, () => put(shake * Math.sin(now * 31) * 0.9, 0, 1, () => {
      const A = m([176, 124, 98], [70, 54, 66]), B = m([142, 96, 80], [48, 38, 52]), Cc = m([214, 168, 130], [104, 80, 86]);
      poly([[-1500, 1000], [-1500, 210], [-240, 196], [-150, 150], [-104, 158], [-70, 118], [-34, 132], [-8, 176], [22, 220], [60, 232], [360, 232], [396, 216], [424, 168], [456, 150], [486, 104], [530, 120], [574, 90], [640, 170], [1900, 200], [1900, 1000]], A);
      for (const q of [[[-70, 118], [-34, 132], [-8, 176], [22, 220], [60, 232], [10, 236], [-40, 200]], [[486, 104], [530, 120], [520, 200], [470, 236], [400, 236], [456, 180]]]) poly(q, B); for (const q of [[[-104, 158], [-70, 118], [-62, 168], [-98, 196]], [[396, 216], [424, 168], [436, 190], [414, 226]]]) poly(q, Cc);
      poly([[30, 232], [370, 232], [430, 262], [-30, 262]], Cc); poly([[-30, 262], [430, 262], [470, 330], [-70, 330]], A); for (const q of [[[90, 240], [140, 250], [130, 262]], [[250, 236], [272, 248], [330, 252]], [[180, 266], [210, 284], [200, 310]]]) limb(q, B, 2);
      for (let n = 0; n < 9; n++) { const u = un(RN[n + 70] + now * 0.03), x = -200 + u * 800; oval(x, 262 + RN[n] * 34, 60, 9, dark > 0.5 ? 'rgba(40,36,54,.3)' : 'rgba(255,250,240,.24)'); }
    }));
  }
  /** 两块石版，底边正中在 (x, y)，每块高约 34k；broken 0–1 裂开散在地上；上面只有几道刻痕，不是字 */
  const tablets = (x, y, k = 1, { broken = 0, c = '#d9cdb8', d = '#b3a48c', glowing = 0 } = {}) => { if (glowing) glow(x, y - 16 * k, 60 * k, 0.6 * glowing, '255,240,200'); put(x, y, k, () => { for (const s of [-1, 1]) { if (broken < 0.05) put(s * 12.5, 0, 1, () => { poly([[-11, 0], [-11, -26], [-7, -32], [0, -34], [7, -32], [11, -26], [11, 0]], d); poly([[-10, -1], [-10, -25], [-6, -31], [0, -32.6], [5, -31], [8.6, -25], [8.6, -1]], c); for (let n = 0; n < 5; n++) limb([[-6.4, -25 + n * 5], [n % 2 ? 3 : 5, -25 + n * 5]], d, 1.3); }); else for (let n = 0; n < 5; n++) put(s * (8 + n * 9 * broken) + (RN[n + 11] - 0.5) * 8, -1 - (n % 2) * 3, 1, () => { poly([[-7, 0], [-5, -8 - RN[n] * 4], [3, -10], [8, -3], [5, 1]], n % 2 ? c : d); limb([[-3, -5], [3, -6]], n % 2 ? d : c, 1.2); }, (RN[n + 30] - 0.5) * 1.4 * broken); } }); };

  return { SINAI, mount, bolt, flashAt, flashSky, cloudBank, smokeUp, tiny, crowd, tentlet, camp, bounds, boundsTo, trail, trailAt, summit, tablets };
}
