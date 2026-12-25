// 《以斯帖记》「讲成故事」共用的波斯王宫：宝座大殿、花园里的酒席、王后的小宴厅、朝门、花园、女院、卧房、书珊城的街，加上金杖、冠冕、卷轴、酒杯这些道具。
// 用法：import { PERSIA_FOLK, HALL, GATE, estherStage } from './esther-stage.js'；const S = bibleStage(K, { ...PERSIA_FOLK, 自己的配角 }), E = estherStage(S, K)；（K 就是 sets 收到的那个）
//   先 E.hall(v, now, {…}) 画整个背景（自己盖满，不用另画天），再 S.lens(v, 1, () => { 画人 })。人的脚底都在 y = 236 上下（FLOOR）。
// 各处的位置（人的脚底）写在下面几个常量里，照着站，别章的同一个地方才对得上。
import { TAU, cl, lerp, ramp } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';

export const FLOOR = 236;
/** 大殿：台子 y = dais，王 x = seat 朝左坐（sit 1, seat sitH）；王后的椅子 x = queen；来的人从左边 door 进，在 x 60–210 说话 */
export const HALL = { floor: 236, dais: 214, seat: 330, sitH: 30, queen: 428, door: -210 };
/** 朝门：门洞正中 x = arch；末底改的石凳 x = bench，朝右坐（sit 1, seat 22） */
export const GATE = { arch: 262, bench: 92, sitH: 22 };
/** 花园酒席：王的卧榻 x = king（朝左坐, seat sitH）；两边的榻 x = 60、-90、470。小宴厅：王 x = king、哈曼 x = haman、以斯帖 x = esther，三张榻同高 */
export const FEAST = { king: 316, sitH: 24 }, DINING = { king: 236, haman: 96, esther: 372, sitH: 24 };
/** 卧房：床从 x = 196 到 372，床沿坐处 seat sitH；枕头在右边 */
export const BED = { x: 236, sitH: 34, pillow: 346 };
/** 女院：廊下站人 x 200–360；院子前面的路 x -200–180；楼上格子窗中点 window */
export const COURT = { window: [292, 92] };

const Q = (base, more) => ({ ...FOLK[base], ...more });
/** 宫里的配角。estherqueen = 戴上冠冕以后的以斯帖（2 章 17 节起）；太监都穿长袍、没有胡子 */
export const PERSIA_FOLK = {
  kingbed: Q('ahasuerus', { crown: 0, top: '#cdbfe0', cloth: '#cdbfe0', shade: '#a797c2' }), page: Q('man2', { skin: '#a86f48', top: '#e8dfc8', cloth: '#e8dfc8', shade: '#c9bd9e', sash: '#2f7fa0', wrap: 0, beard: 0, hair: '#1d1518' }),
  // 末底改：平时用 mordecai；披麻蒙灰 mordsack（4 章，8、9 章回想）；作了大臣以后 mordlord（8 章出宫门起：蓝白朝服、紫外袍、金冠）
  mordsack: Q('mordecai', { hair: '#a39a92', beard: '#a39a92', cloth: '#7d6a58', top: '#7d6a58', shade: '#5f4f42', sash: '#4a3d34', wrap: undefined, edge: '#7d6a58' }), mordlord: Q('mordecai', { top: '#3f6fa8', cloth: '#3f6fa8', shade: '#2f5685', sash: '#f6f0e2', robe: 1, veil: '#6a4590', crown: 1, edge: '#f4cf7d', wrap: '#f1ead8', band: '#e0a040' }),
  estherqueen: Q('esther', { crown: 1 }), esthergirl: Q('esther', { edge: '#cdbb92', sash: '#d9b98a', band: '#2f8f8a' }),
  eunuch: Q('servant', { cloth: '#e4d6ba', top: '#e4d6ba', shade: '#c0b090', sash: '#5f3f8f', gown: 1, wrap: '#8f7ab8', band: '#5f3f8f' }), hegai: Q('servant', { skin: '#a56b45', cloth: '#d98f5a', top: '#d98f5a', shade: '#b56f3e', sash: '#f4e3b8', gown: 1, wrap: '#f4e3b8', band: '#b56f3e', edge: '#f4cf7d' }),
  hathach: Q('servant', { cloth: '#d9b45a', top: '#d9b45a', shade: '#b38f3c', sash: '#7a3f4a', gown: 1, wrap: '#f4ead0', band: '#7a3f4a' }), eunuch2: Q('servant', { skin: '#a26a44', cloth: '#7f9f8a', top: '#7f9f8a', shade: '#5f7f6b', sash: '#f0d9a0', gown: 1, wrap: '#dfe6d2', band: '#5f7f6b' }), harbona: Q('servant', { skin: '#9a623f', cloth: '#c9b05a', top: '#c9b05a', shade: '#a58d3d', sash: '#5a3f7a', gown: 1, wrap: '#5a3f7a', band: '#f4cf7d' }),
  bigthan: Q('servant', { skin: '#a86f48', cloth: '#6a5a6a', top: '#6a5a6a', shade: '#4f424f', sash: '#a8703f', gown: 1, wrap: '#3f3440', band: '#a8703f' }), teresh: Q('servant', { skin: '#a56b45', cloth: '#5a6a62', top: '#5a6a62', shade: '#434f49', sash: '#a8703f', gown: 1, wrap: '#33403a', band: '#a8703f' }),
  memucan: Q('elder', { hair: '#5a4a44', beard: '#5a4a44', cloth: '#3f7a6a', top: '#3f7a6a', shade: '#2e5c50', sash: '#f0b451', wrap: undefined, turban: '#e6d3a0', edge: '#f4cf7d' }), noble: Q('man', { cloth: '#b8733a', top: '#b8733a', shade: '#93592a', sash: '#f4dca0', turban: '#7a3f4a', edge: '#f4cf7d' }), noble2: Q('man2', { cloth: '#6a7fa8', top: '#6a7fa8', shade: '#4f6388', sash: '#f0b451', wrap: undefined, turban: '#e0c890', beard: '#3a2a22', edge: '#f4cf7d' }),
  guard: Q('soldier', { cloth: '#d9a04a', top: '#d9a04a', shade: '#b07c30', sash: '#2f5f8f', turban: '#2f5f8f', gown: 1, beard: '#1d1518', edge: '#f4cf7d' }), scribe: Q('man', { cloth: '#d8cfb8', top: '#d8cfb8', shade: '#b3a98f', sash: '#4f6388', beard: undefined, wrap: '#4f6388', band: '#d8cfb8' }),
  maid: Q('woman', { cloth: '#d9a0a8', top: '#d9a0a8', shade: '#b87a84', sash: '#f4e3b8', wrap: undefined }), maid2: Q('woman2', { cloth: '#9fb8d0', top: '#9fb8d0', shade: '#7893ae', sash: '#f4e3b8', wrap: undefined }), lady: Q('woman', { cloth: '#8f5f9f', top: '#8f5f9f', shade: '#6f467d', sash: '#f4cf7d', wrap: '#c9a9d4', band: '#8f5f9f', edge: '#f4cf7d' }), lady2: Q('woman', { cloth: '#c98a3c', top: '#c98a3c', shade: '#a56c2a', sash: '#fbeec0', wrap: '#f0cf90', band: '#c98a3c', edge: '#f4cf7d' }),
  zeresh: Q('woman', { cloth: '#b5562f', top: '#b5562f', shade: '#8c3f20', sash: '#f4cf7d', wrap: '#e8a878', band: '#8c3f20', edge: '#f4cf7d' }),
};

const mix = (a, b, k) => { const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), p = h(a), q = h(b); return `rgb(${p.map((x, i) => Math.round(lerp(x, q[i], cl(k)))).join(',')})`; };

export function estherStage(S, K) {
  const { g } = K, { poly, limb, box, oval, glow, fade, put, wash, lens, person, oil, flat } = S;
  const GOLD = '#f0b451', PALEGOLD = '#ffdf95', LAPIS = '#2b4f8c', DEEP = '#1f3763', TURQ = '#4aa3a0', CREAM = '#ecdcb8', RED = '#a83f3c', PURPLE = '#6a4590';
  /** 这一层看得见的左右边，给重复的花纹省着画 */
  const span = (v, d, step, f) => { const k = 1 + (v.z - 1) * d, c = 200 + (v.cx - 200) * d, h = 700 / Math.max(0.3, k) + step; for (let n = Math.floor((c - h) / step); n <= (c + h) / step; n++) f(n * step, n); };
  const odd = (n) => ((n % 2) + 2) % 2;
  /** 八瓣花 */
  const rosette = (x, y, r, c = CREAM, m = GOLD) => { for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU; oval(x + Math.cos(t) * r * 0.62, y + Math.sin(t) * r * 0.62, r * 0.36, r * 0.2, c, t); } oval(x, y, r * 0.26, r * 0.26, m); };
  /** 琉璃砖墙上走着的狮子，头朝 face，脚在 y */
  const lion = (x, y, k, c = '#e3b567', d = '#b98a42', face = 1) => put(x, y, k, () => { for (const [u, q, w] of [[-17, -23, d], [15, 21, d], [-22, -15, c], [20, 13, c]]) limb([[u, -17], [q, -8], [q + 1, -1], [q + 6, -1]], w, 4.6); poly([[-28, -26], [-20, -31], [8, -30], [24, -32], [26, -14], [4, -13], [-20, -13], [-28, -18]], c); limb([[-27, -25], [-38, -27], [-41, -17]], c, 2.6); oval(-41, -15, 3, 4.4, d); poly([[10, -34], [20, -42], [32, -38], [32, -20], [22, -12], [11, -18]], d); poly([[24, -36], [34, -37], [42, -29], [41, -25], [32, -23], [25, -26]], c); }, 0, face);
  /** 双牛头柱：细高的石柱，顶上两只背靠背的公牛。底在 (x, y)，高 h */
  const column = (x, y, h, w = 18, c = '#e2cda0', d = '#bfa274') => {
    const t = y - h; box(x - w / 2, t + 34, w, h - 40, c); box(x + w * 0.14, t + 34, w * 0.36, h - 40, d); for (const u of [-0.24, -0.02]) limb([[x + w * u, t + 52], [x + w * u, y - 22]], 'rgba(120,86,50,.25)', 1.3);
    poly([[x - w * 0.55, y - 22], [x + w * 0.55, y - 22], [x + w * 1.0, y - 5], [x - w * 1.0, y - 5]], c); poly([[x + w * 0.15, y - 22], [x + w * 0.55, y - 22], [x + w * 1.0, y - 5], [x + w * 0.4, y - 5]], d); box(x - w * 1.1, y - 6, w * 2.2, 6, d, 1); limb([[x - w * 0.6, y - 22], [x + w * 0.6, y - 22]], GOLD, 2);
    limb([[x - w * 0.55, t + 48], [x + w * 0.55, t + 48]], GOLD, 2.4); poly([[x - w * 0.5, t + 46], [x - w * 0.95, t + 34], [x + w * 0.95, t + 34], [x + w * 0.5, t + 46]], c);
    put(x, t + 34, w / 18, () => { poly([[-20, 0], [-25, -16], [-14, -20], [14, -20], [25, -16], [20, 0]], c); poly([[2, 0], [2, -20], [14, -20], [25, -16], [20, 0]], d); for (const e of [-1, 1]) { const q = e < 0 ? c : d; limb([[e * 20, -14], [e * 29, -19]], q, 9); limb([[e * 28, -20], [e * 36, -12]], q, 6.4); limb([[e * 27, -24], [e * 30, -31], [e * 36, -32]], GOLD, 2.4); limb([[e * 21, -9], [e * 25, -14]], GOLD, 1.8); } box(-13, -34, 26, 14, c); box(3, -34, 10, 14, d); });
  };
  /** 一条花边：蓝底一排八瓣花，上下金线 */
  const frieze = (v, d, y, h = 18, c = DEEP) => { box(-1600, y, 3600, h, c); box(-1600, y - 2.4, 3600, 2.4, GOLD); box(-1600, y + h, 3600, 2.4, GOLD); span(v, d, h * 1.5, (x) => rosette(x, y + h / 2, h * 0.38)); };
  /** 阶梯形的墙垛 */
  const merlons = (x0, x1, y, k, c) => { for (let x = x0; x < x1 - 1; x += 24 * k) poly([[x, y], [x, y - 6 * k], [x + 4 * k, y - 6 * k], [x + 4 * k, y - 11 * k], [x + 8 * k, y - 11 * k], [x + 8 * k, y - 16 * k], [x + 13 * k, y - 16 * k], [x + 13 * k, y - 11 * k], [x + 17 * k, y - 11 * k], [x + 17 * k, y - 6 * k], [x + 21 * k, y - 6 * k], [x + 21 * k, y]], c); };
  /** 石板地 */
  const slabs = (v, y, c, line = 'rgba(70,44,50,.22)') => { box(-1600, y, 3600, 1100, c); box(-1600, y, 3600, 2.4, 'rgba(50,30,40,.35)'); span(v, 1, 92, (x) => limb([[x, y + 3], [(x - 200) * 1.75 + 200, y + 118]], line, 1.4)); for (const q of [17, 46, 88]) limb([[-1600, y + q], [2000, y + q]], line, 1.4); };
  /** 红石、白石、珍珠母、黑石铺的地 */
  const mosaic = (v, y, night = 0) => { box(-1600, y, 3600, 1100, mix('#d9ccb4', '#4a4668', night)); const rows = [0, 9, 22, 40, 64, 98]; for (let r = 0; r < 5; r++) { const s0 = 1 + rows[r] / 62, s1 = 1 + rows[r + 1] / 62, w = 34, vis = Math.ceil((640 / Math.max(0.5, v.z) + Math.abs(v.cx - 200)) / (w * s0)) + 1; for (let n = -vis; n <= vis; n++) { const X = (u, s) => 200 + u * w * s; if (odd(n + r)) poly([[X(n, s0), y + rows[r]], [X(n + 1, s0), y + rows[r]], [X(n + 1, s1), y + rows[r + 1]], [X(n, s1), y + rows[r + 1]]], mix('#c3ccc8', '#565a80', night)); const mx = X(n, s1), my = y + rows[r + 1], q = 4.4 * s1; poly([[mx - q, my], [mx, my - q * 0.42], [mx + q, my], [mx, my + q * 0.42]], odd(n) ? mix('#a8483f', '#7a3f58', night) : mix('#403b4a', '#25223c', night)); } } box(-1600, y, 3600, 2, 'rgba(70,50,50,.4)'); };
  /** 柏树 */
  const cypress = (x, y, k, c = '#3f6f58', d = '#2f5645') => put(x, y, k, () => { limb([[0, 0], [0, -14]], '#6a4a38', 5); g.beginPath(); g.moveTo(0, -122); g.quadraticCurveTo(21, -56, 13, -14); g.quadraticCurveTo(0, -6, -13, -14); g.quadraticCurveTo(-21, -56, 0, -122); g.fillStyle = c; g.fill(); g.beginPath(); g.moveTo(0, -122); g.quadraticCurveTo(21, -56, 13, -14); g.quadraticCurveTo(7, -9, 3, -10); g.quadraticCurveTo(10, -60, 0, -122); g.fillStyle = d; g.fill(); });
  /** 一丛开花的灌木 */
  const flowers = (x, y, k, c = '#e08a94', leaf = '#5a8560') => put(x, y, k, () => { for (const [u, w, r] of [[-15, -9, 12], [13, -9, 13], [0, -16, 14]]) oval(u, w, r, r * 0.86, leaf); for (const [u, w] of [[-20, -11], [-10, -17], [-2, -25], [6, -14], [14, -19], [20, -8], [-6, -7]]) oval(u, w, 3, 3, c); });

  // ── 道具 ──
  /** 王的金杖，手握在 (x, y)；rot 0 竖着，正数往右倒，长 h */
  const scepter = (x, y, h = 58, rot = 0) => put(x, y, 1, () => { limb([[0, 10], [0, -h + 8]], '#a56a2a', 5); limb([[0, 10], [0, -h + 8]], GOLD, 3.2); for (const u of [0.3, 0.62]) limb([[-2.6, -h * u], [2.6, -h * u]], PALEGOLD, 2.2); oval(0, -h + 3, 5.6, 6.4, GOLD); oval(-1.4, -h + 1, 2, 2.6, '#fff1c4'); poly([[-4, -h - 2], [0, -h - 11], [4, -h - 2]], GOLD); }, rot);
  /** 王后的冠冕，底边中点在 (x, y) */
  const crown = (x, y, k = 1, shine = 0) => { glow(x, y - 6 * k, 40 * k, 0.5 * shine); put(x, y, k, () => { poly([[-15, 0], [-17, -11], [-10, -6], [-6, -16], [0, -8], [6, -16], [10, -6], [17, -11], [15, 0]], GOLD); box(-15, -3, 30, 5, '#d8942f', 1); for (const u of [-9, 0, 9]) oval(u, -0.6, 1.9, 1.9, u ? '#4aa3a0' : '#c2413c'); for (const [u, w] of [[-17, -11], [-6, -16], [6, -16], [17, -11]]) oval(u, w, 1.9, 1.9, '#fff1c4'); }); };
  /** 卷轴，中点 (x, y)；open 0 卷着 → 1 摊开；只画几道横线，没有字；seal 1 有封泥 */
  const scroll = (x, y, k = 1, open = 0, rot = 0, seal = 0) => put(x, y, k, () => { const w = lerp(3, 24, open); box(-w, -10, w * 2, 20, '#f3e6c4', 1); if (open > 0.4) for (let n = 0; n < 4; n++) limb([[-w + 6, -6 + n * 4], [w - 6 - (n % 2) * 5, -6 + n * 4]], 'rgba(120,84,60,.5)', 1.1); for (const e of [-1, 1]) { box(e * w - 3, -12, 6, 24, '#d9c393', 3); limb([[e * w, -15], [e * w, 15]], '#8a5a34', 1.8); } if (seal) oval(0, open > 0.4 ? 12 : 0, 4, 4, RED); }, rot);
  /** 金杯，底在 (x, y)；style 0–3 四种样子，每只都不同 */
  const goblet = (x, y, k = 1, style = 0, c = GOLD, d = '#c4822c') => put(x, y, k, () => { const s = ((style % 4) + 4) % 4; if (s === 0) { poly([[-6, -15], [6, -15], [3, -6], [1, -4], [1, -1.6], [4, 0], [-4, 0], [-1, -1.6], [-1, -4], [-3, -6]], c); poly([[1, -15], [6, -15], [3, -6], [1, -4]], d); } else if (s === 1) { oval(0, -8, 6.6, 5.6, c); box(-4, -15, 8, 5, c); box(-3.4, -3, 6.8, 3, d, 1); limb([[-6, -8], [6, -8]], d, 1.6); } else if (s === 2) { limb([[-1, -14], [0, -6], [6, -2], [11, -3]], c, 5); oval(-1, -15, 4.6, 1.6, d); limb([[10, -5], [12, -9]], d, 1.8); } else { poly([[-4, -17], [4, -17], [5, 0], [-5, 0]], c); for (const u of [-13, -8, -4]) limb([[-4.4, u], [4.4, u]], d, 1.4); } if (s !== 2) oval(0, s === 3 ? -17 : -15, s === 0 ? 6 : 4, 1.4, '#6d2338'); });
  /** 酒坛：王的酒，双耳 */
  const wineJar = (x, y, k = 1, c = GOLD) => put(x, y, k, () => { g.beginPath(); g.moveTo(-6, -40); g.lineTo(6, -40); g.quadraticCurveTo(20, -28, 8, -2); g.lineTo(-8, -2); g.quadraticCurveTo(-20, -28, -6, -40); g.fillStyle = c; g.fill(); box(-8, -3, 16, 3, '#c4822c'); limb([[-8, -41], [8, -41]], PALEGOLD, 3); for (const e of [-1, 1]) limb([[e * 6, -37], [e * 16, -36], [e * 13, -25]], '#c4822c', 2.4); limb([[-13, -21], [13, -21]], PALEGOLD, 1.6); });
  /** 金的或银的卧榻，中点 x、脚在 y，坐面离地 24；gold 0 = 银 */
  const couch = (x, y, k = 1, gold = 1, cloth = RED, face = 1) => put(x, y, k, () => { const c = gold ? GOLD : '#cdd6de', d = gold ? '#c4822c' : '#97a5b2'; for (const u of [-40, 38]) { limb([[u, -18], [u, -2]], d, 5); oval(u, -2, 4, 2.6, c); } box(-48, -20, 96, 6, c, 2); box(-46, -26, 90, 8, cloth, 4); limb([[-46, -20], [44, -20]], PALEGOLD, 1.4); g.beginPath(); g.moveTo(-45, -18); g.bezierCurveTo(-52, -34, -60, -46, -50, -50); g.strokeStyle = c; g.lineWidth = 5; g.lineCap = 'round'; g.stroke(); oval(-41, -31, 6, 9, mix(cloth, '#ffffff', 0.28), -0.3); }, 0, face);
  /** 矮桌：上面有盘子、果子；cups 几只杯 */
  const table = (x, y, k = 1, cups = 2, c = '#7a4a34') => put(x, y, k, () => { for (const u of [-24, 22]) limb([[u, -14], [u + (u > 0 ? 3 : -3), 0]], '#5f3828', 3.6); box(-32, -18, 64, 5, c, 2); limb([[-31, -17.6], [31, -17.6]], GOLD, 1.4); oval(-2, -20, 12, 3, CREAM); for (const [u, w, q] of [[-7, -23, '#c2413c'], [0, -24, '#8f4a7a'], [6, -23, '#e0a040'], [-2, -28, '#c2713f']]) oval(u, w, 3.8, 3.6, q); for (let n = 0; n < cups; n++) goblet(n % 2 ? 22 : -23, -18, 0.66, n); });
  /** 立着的铜灯架，底在 (x, y) */
  const lamp = (x, y, now, on = 1, h = 74) => { limb([[x, y], [x, y - h]], '#b0793a', 3); limb([[x - 9, y], [x, y - 8], [x + 9, y]], '#b0793a', 3); limb([[x - 4, y - h * 0.6], [x + 4, y - h * 0.6]], GOLD, 2.4); oil(x - 1, y - h, 1.05, now, on); };
  /** 宝座，朝左；queen 1 = 王后那把小一点的 */
  const throne = (x, y, h = 30, queen = 0) => put(x, y, 1, () => { const t = queen ? 92 : 116, c = '#e0a040', d = '#b87c2c', q = queen ? TURQ : PURPLE; poly([[12, -h], [18, -t], [27, -t - 4], [27, 0], [18, 0], [17, -h + 4]], d); limb([[17, -t + 8], [13, -h - 4]], q, 7); poly([[14, -t], [22, -t - 13], [31, -t - 2]], c); rosette(22, -t + 12, 7); box(-22, -h, 44, 7, c, 2); box(-20, -h - 4, 34, 6, q, 3); for (const u of [-20, 15]) { limb([[u + 2, -h + 6], [u + 2, -5]], c, 5); poly([[u - 6, 0], [u - 4, -7], [u + 6, -8], [u + 8, 0]], c); } limb([[-15, -h + 15], [16, -h + 15]], d, 3); limb([[-18, -h - 18], [16, -h - 20]], c, 4.4); limb([[-17, -h - 18], [-17, -h]], c, 3.6); });
  /** 守卫拿的长矛 */
  const spear = (x, y, h = 112) => { limb([[x, y], [x, y - h]], '#8a5a34', 2.6); poly([[x - 3.6, y - h], [x, y - h - 13], [x + 3.6, y - h]], '#dfe6ea'); oval(x, y, 3, 3, GOLD); };
  /** 守卫：站好，手扶长矛 */
  const guard = (x, y, o = {}) => { const f = o.face ?? 1; person('guard', x, y, { h1: [15, -58], ...o }); spear(x + f * 15 * (o.k ?? 1), y, 112 * (o.k ?? 1)); };
  /** 脸伏在地上下拜。b 0 站着 → 1 伏在地上 */
  const bowing = (who, x, y, b = 1, o = {}) => { const q = cl(b); if (q < 0.04) return person(who, x, y, o); person(who, x, y, { ...o, sit: q, seat: lerp(24, 15, q), legs: q > 0.5 ? 'cross' : 'front', lean: 1.42 * q, nod: 0.42 * q, step: null, h1: [lerp(8, 47, q), lerp(-40, -3, q)], h2: [lerp(4, 43, q), lerp(-40, -3, q)] }); };
  /** 整个画面暗下去 */
  const dim = (a, c = '14,12,44') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(-1700, -1000, 4000, 2600); } };

  /** 挂着的布幔，从 (x0, y) 到 (x1, y)，垂 h，中间往上兜；c 布色 */
  const swag = (x0, x1, y, h, c, d, now) => { const w = x1 - x0, q = Math.sin(now * 0.8 + x0) * 2; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.quadraticCurveTo(x1 - w * 0.05, y + h * 0.7, x1 - w * 0.02, y + h + q); g.quadraticCurveTo(x1 - w * 0.12, y + h * 0.5, x0 + w * 0.5, y + h * 0.42 + q); g.quadraticCurveTo(x0 + w * 0.12, y + h * 0.5, x0 + w * 0.02, y + h - q); g.quadraticCurveTo(x0 + w * 0.05, y + h * 0.7, x0, y); g.fillStyle = c; g.fill(); for (const u of [0.25, 0.5, 0.75]) { g.beginPath(); g.moveTo(x0 + w * u, y); g.quadraticCurveTo(x0 + w * (u + (u - 0.5) * 0.3), y + h * 0.2, x0 + w * u, y + h * 0.42); g.strokeStyle = d; g.lineWidth = 2; g.stroke(); } for (const u of [0.02, 0.25, 0.5, 0.75, 0.98]) { limb([[x0 + w * u, y - 6], [x0 + w * u, y + 1]], PURPLE, 1.6); g.beginPath(); g.arc(x0 + w * u, y - 7, 3, 0, TAU); g.strokeStyle = '#dfe6ea'; g.lineWidth = 1.6; g.stroke(); } };
  /** 门帘：open 0 垂着 → 1 拉开；中点 x、下沿 y */
  const curtain = (x, y, w, h, now, open = 0, c = PURPLE, d = '#4f3170') => { for (const e of [-1, 1]) { const cw = lerp(w / 2, w * 0.12, open), q = Math.sin(now * 0.9 + e) * 1.4 * (1 - open), a = x + (e * w) / 2, b = a - e * cw; poly([[a, y - h], [b, y - h], [b + q, y - 3], [a, y - 3]], c); for (let n = 1; n < 4; n++) limb([[lerp(a, b, n / 4), y - h + 2], [lerp(a, b, n / 4) + (q * n) / 4, y - 6]], d, 2.2); limb([[a, y - 8], [b + q, y - 8]], GOLD, 2.6); } limb([[x - w / 2 - 6, y - h], [x + w / 2 + 6, y - h]], GOLD, 4); };
  const moonIn = (x, y, r) => { glow(x, y, r * 5, 0.5, '200,215,255'); oval(x, y, r, r, '#f1ecd8'); };

  /** 一张告示：皮卷摊开钉着，几道横线（不是字），下面垂着封泥。hot：后三道变红；(x, y) 上沿中点 */
  const notice = (x, y, k, { hot = 0, old = 0, seal = 1 } = {}) => put(x, y, k, () => {
    poly([[-33, 1], [34, 0], [35, 86], [12, 89], [-10, 86], [-34, 88]], 'rgba(50,30,30,.28)'); poly([[-35, -2], [33, -2], [34, 83], [12, 86], [-10, 83], [-35, 85]], old ? '#dcc79a' : '#f6ead0'); poly([[-35, -2], [33, -2], [33, 4], [-35, 5]], old ? '#c4ab7c' : '#dfcda4');
    for (let n = 0; n < 9; n++) { const a = -28, b = 26 - (n % 3) * 6, y0 = 13 + n * 7; limb([[a, y0], [b, y0]], old ? '#8f7450' : '#a08a66', 1.7); if (n > 3 && n < 7 && hot > 0.01) fade(cl(hot * 3 - (n - 4)), () => limb([[a, y0], [b, y0]], '#b0302c', 3)); }
    if (seal) { limb([[0, 82], [0, 94]], '#7a4a34', 1.8); oval(0, 100, 8.6, 8, '#8f3f34'); oval(0, 99.4, 6.4, 5.8, '#b55a48'); lion(1, 103.4, 0.17, '#7a2f28', '#7a2f28'); }
    for (const u of [-31, 29]) oval(u, 1, 2, 2, '#5f3828');
  });
  /** 签：一颗方的小泥块，两面有刻痕，中点 (x, y) */
  const lot = (x, y, k = 1, rot = 0) => put(x, y, k, () => { box(-7, -7, 14, 14, '#f0dcb0', 2.4); poly([[-7, -7], [-3, -11], [11, -11], [7, -7]], '#fff2d0'); poly([[7, -7], [11, -11], [11, 3], [7, 7]], '#c9ad7a'); limb([[-3.4, -3], [3.4, -3]], '#8a4a34', 1.6); limb([[-3.4, 1], [1, 1]], '#8a4a34', 1.6); limb([[-3.4, 4.4], [2.6, 4.4]], '#8a4a34', 1.6); }, rot);

  /** 宝座大殿。night 0–1；queen 王后的椅子画不画；seat false 不画宝座；door 大门开多少（外面亮着） */
  function hall(v, now, { night = 0, queen = 1, seat = true, door = 1 } = {}) {
    wash([mix('#16203f', '#0c1028', night), mix('#24406f', '#161d42', night), mix('#335a8a', '#222b56', night)], -160, 230);
    lens(v, 0.5, () => {
      box(-1600, 96, 3600, 160, mix(LAPIS, '#1a2550', night)); span(v, 0.5, 34, (x, n) => { limb([[x + odd(n) * 8, 100], [x + odd(n) * 8, 196]], 'rgba(150,190,220,.07)', 1.2); }); frieze(v, 0.5, 78, 16); frieze(v, 0.5, 178, 13);
      fade(lerp(1, 0.45, night), () => span(v, 0.5, 112, (x) => lion(x + 30, 168, 1.05, '#d9ab5c', '#a97d3c')));
      frieze(v, 0.5, -34, 22, '#4a2f3f'); box(-1600, -900, 3600, 864, '#1b1730');
    });
    lens(v, 0.66, () => { if (night < 0.98) fade(1 - night, () => span(v, 0.66, 260, (x) => poly([[x, -20], [x + 30, -20], [x + 170, 236], [x + 84, 236]], 'rgba(255,232,180,.09)'))); span(v, 0.66, 130, (x) => column(x + 66, 234, 236, 19, mix('#e2cda0', '#8a83a0', night), mix('#bfa274', '#625c80', night))); });
    lens(v, 1, () => {
      slabs(v, 226, mix('#b88f6c', '#4a4266', night)); poly([[-1600, 233], [262, 233], [262, 249], [-1600, 249]], mix('#9a2f3c', '#5a2442', night)); for (const y of [234.4, 247.6]) limb([[-1600, y], [262, y]], GOLD, 2);
      const x = HALL.door; box(x - 74, 40, 148, 188, mix('#d2b486', '#6a6384', night)); box(x - 84, 26, 168, 16, mix('#e6cfa0', '#7d7698', night), 2); box(x - 50, 62, 100, 166, night > 0.5 ? '#1c2450' : '#bfe0df'); if (night < 0.5) { box(x - 50, 176, 100, 52, '#e8d3a0'); cypress(x - 22, 186, 0.62); cypress(x + 24, 184, 0.5); glow(x, 150, 120, 0.4, '255,236,190'); } const dw = lerp(50, 9, door); for (const e of [-1, 1]) { const a = x + e * 50; poly([[a, 62], [a - e * dw, 62], [a - e * dw, 228], [a, 228]], '#7a4a34'); for (const y of [92, 130, 168, 206]) limb([[a - e * 1, y], [a - e * (dw - 1), y]], GOLD, 2.4); } for (const y of [70, 110, 150, 190]) for (const e of [-1, 1]) rosette(x + e * 62, y + 8, 7, CREAM);
      const end = queen ? 486 : 420; box(238, 230, end - 214, 14, '#8a5a48', 1); box(250, 222, end - 238, 10, '#c49a72', 1); box(262, 214, end - 262, 10, '#dcb98c', 1); for (const [a, y] of [[238, 230], [250, 222], [262, 214]]) limb([[a, y + 1], [end + (262 - a), y + 1]], GOLD, 2);
      // 宝座上面的华盖
      for (const u of [276, end - 10]) { limb([[u, 214], [u, 46]], '#c4822c', 5); limb([[u, 214], [u, 46]], GOLD, 2.4); } poly([[262, 24], [end + 4, 24], [end + 14, 50], [252, 50]], PURPLE); for (let u = 252; u < end + 12; u += 15) poly([[u, 49], [u + 7.5, 61], [u + 15, 49]], odd(Math.round((u - 252) / 15)) ? GOLD : '#8a63b0'); limb([[252, 50], [end + 14, 50]], GOLD, 3);
      if (seat) throne(HALL.seat, HALL.dais, HALL.sitH); if (queen) throne(HALL.queen, HALL.dais, 28, 1);
    });
    dim(0.2 * night);
  }

  /** 王宫花园院子里的大酒席：白石柱子、白的蓝的布幔、金银卧榻、拼花地。night 0–1；seats 0 不画卧榻和桌子 */
  function feast(v, now, { night = 0, seats = 1 } = {}) {
    wash(night > 0.5 ? ['#15183c', '#2d2d63', '#6a4a7a'] : ['#5fa3c8', '#a9d3d2', '#f3e6bd'], -140, 210); if (night > 0.5) lens(v, 0.12, () => { S.stars(0.8, now); moonIn(96, 20, 13); });
    const N = (c, d) => mix(c, d, night);
    lens(v, 0.4, () => { box(-1600, 150, 3600, 200, N('#c9a878', '#3a3560')); merlons(-1000, 1400, 150, 1.4, N('#c9a878', '#3a3560')); frieze(v, 0.4, 160, 11, N(LAPIS, '#1d2450')); });
    lens(v, 0.6, () => { span(v, 0.6, 86, (x, n) => cypress(x + 20, 214, 1 + odd(n) * 0.24, N('#4f8a68', '#2c3f5a'), N('#3b6d52', '#222f4a'))); box(-1600, 206, 3600, 60, N('#7fa86a', '#2f4058')); span(v, 0.6, 58, (x, n) => flowers(x, 216, 0.8, odd(n) ? N('#e58a94', '#9a6a94') : N('#f7e6b0', '#b8a894'), N('#5a8560', '#2f4a58'))); });
    lens(v, 0.8, () => { span(v, 0.8, 150, (x, n) => { swag(x + 10, x + 140, 14, 74, odd(n) ? N('#f6f0e2', '#a8a4c4') : N('#3f74b8', '#33417f'), odd(n) ? N('#d9cfba', '#8a86aa') : N('#2f5c98', '#273266'), now); }); span(v, 0.8, 150, (x) => column(x, 230, 236, 17, N('#f4eee0', '#a39fc0'), N('#d3c9b4', '#7d79a0'))); limb([[-1600, 6], [2000, 6]], N('#8a5a34', '#4a3a50'), 6); });
    lens(v, 1, () => { mosaic(v, 226, night); if (seats) { couch(FEAST.king + 8, FLOOR, 1.12, 1, PURPLE, -1); table(238, 244, 1, 2); couch(52, FLOOR, 1, 0, TURQ); couch(-98, FLOOR, 1, 1, RED); couch(478, FLOOR, 1, 0, RED, -1); } if (night > 0.02) for (const x of [-20, 156, 404]) lamp(x, 232, now, night, 90); });
  }

  /** 宫里的小宴厅（王后瓦实提请妇女；以斯帖请王和哈曼）：night 0 看见花园、1 点灯；seats 0 不画榻；kingFace -1 中间那张榻的靠头在右边（坐的人朝左） */
  function dining(v, now, { night = 1, seats = 1, wall = '#7a4a5f', kingFace = 1 } = {}) {
    wash([mix('#3f2a48', '#221a3a', night), mix(wall, '#46305a', night), mix('#a8707a', '#6a4668', night)], -120, 230);
    lens(v, 0.55, () => { box(-1600, -900, 3600, 860, '#251a33'); frieze(v, 0.55, -30, 18, '#3a2850'); span(v, 0.55, 210, (x) => { const X = x + 16; box(X - 48, 30, 96, 150, mix('#e0bd86', '#8f7090', night), 3); g.save(); g.beginPath(); g.moveTo(X - 38, 180); g.lineTo(X - 38, 76); g.quadraticCurveTo(X - 36, 44, X, 38); g.quadraticCurveTo(X + 36, 44, X + 38, 76); g.lineTo(X + 38, 180); g.closePath(); g.clip(); box(X - 40, 30, 80, 150, night > 0.5 ? '#1b2352' : '#a9d3d2'); if (night > 0.5) { for (let n = 0; n < 7; n++) oval(X - 32 + RN[n + 40] * 64, 50 + RN[n + 60] * 60, 1, 1, '#f1ecd8'); } box(X - 40, 158, 80, 24, night > 0.5 ? '#2c3a5c' : '#7fa86a'); cypress(X - 16, 170, 0.78, night > 0.5 ? '#2c4260' : '#4f8a68', night > 0.5 ? '#223350' : '#3b6d52'); cypress(X + 18, 172, 0.6, night > 0.5 ? '#2c4260' : '#4f8a68', night > 0.5 ? '#223350' : '#3b6d52'); g.restore(); }); box(-1600, 186, 3600, 60, mix('#5a3550', '#33244a', night)); frieze(v, 0.55, 188, 11, '#4a2f52'); });
    lens(v, 0.72, () => span(v, 0.72, 210, (x) => { column(x + 110, 232, 236, 16, mix('#f0dfba', '#a58aa8', night), mix('#cbb288', '#7d6688', night)); swag(x + 122, x + 308, 4, 46, mix('#c9566a', '#7a3560', night), mix('#a13f52', '#5e274c', night), now); }));
    lens(v, 1, () => { slabs(v, 226, mix('#b98a6a', '#54406a', night)); poly([[-40, 236], [470, 236], [540, 290], [-120, 290]], mix('#a03f4c', '#6d2c50', night)); limb([[-40, 236], [470, 236]], GOLD, 2.4); if (seats) { couch(DINING.haman - 6, FLOOR, 1, 0, TURQ); couch(DINING.king + 4, FLOOR, 1.05, 1, PURPLE, kingFace); couch(DINING.esther + 6, FLOOR, 1, 1, '#d98a5a', -1); table(164, 246, 1.05, 2); table(306, 246, 1.05, 2); } for (const x of [18, 298, 452]) lamp(x, 232, now, night > 0.02 ? night : 0, 92); });
  }

  /** 书珊的王宫，建在高台上，远看。(x, y) 台脚中点 */
  const citadel = (x, y, k, c = '#d8b27c', d = '#b58c5c', win = 0) => put(x, y, k, () => { poly([[-150, 0], [-128, -44], [128, -44], [150, 0]], d); for (let n = 0; n < 6; n++) limb([[-140 + n * 3, -8 - n * 7], [140 - n * 3, -8 - n * 7]], 'rgba(70,40,40,.16)', 1.4); poly([[-20, 0], [-10, -44], [14, -44], [26, 0]], c); box(-122, -76, 244, 33, c); merlons(-122, 122, -76, 0.6, c); box(-70, -118, 140, 44, c); merlons(-70, 70, -118, 0.6, c); box(-70, -82, 140, 6, LAPIS); for (let n = 0; n < 7; n++) box(-62 + n * 19, -110, 7, 28, n % 2 ? d : '#f0dfba'); for (const u of [-108, 84]) { box(u, -104, 24, 62, d); merlons(u, u + 24, -104, 0.42, d); } for (let n = 0; n < 8; n++) { const u = -92 + n * 26; box(u, -64, 6, 11, win ? '#ffd58a' : '#6a4638', 1); } box(-8, -66, 18, 23, win ? '#ffcf82' : '#5a3a34', 2); if (win) glow(0, -78, 130, 0.42); });

  /** 朝门（王的门口）。time: 'day' | 'dawn' | 'dusk' | 'night'；bench 末底改坐的石凳；open 门扇开多少 */
  function gate(v, now, { time = 'day', bench = 1, open = 1 } = {}) {
    const n = time === 'night' ? 1 : time === 'dusk' ? 0.35 : 0, N = (c, d) => mix(c, d, n); S.sky(time, v, now, { hills: [N('#a99a9a', '#3a3a68'), N('#8f7f86', '#2c2c55')], sun: time === 'night' ? [120, 40, 12] : time === 'dusk' ? [70, 150, 18] : null });
    lens(v, 0.55, () => { box(-1600, 196, 3600, 200, N('#c9a57a', '#38345c')); for (const [x, k] of [[-330, 1], [-250, 0.8], [-170, 1.1], [-96, 0.86], [-30, 1], [34, 0.8]]) S.house(x, 206, k, n > 0.3 ? 1 : 0, N('#d8bd92', '#544c78'), N('#b99b70', '#3f3862')); });
    lens(v, 1, () => {
      const A = GATE.arch, W = N('#c99f6c', '#4a4470'), D = N('#a87f52', '#393360'), B = N(LAPIS, '#222c5c');
      box(-1600, 224, 3600, 1100, N('#c4a27c', '#3f3a5e')); box(-1600, 224, 3600, 2.4, 'rgba(60,40,50,.3)');
      box(A + 60, -4, 1700, 230, W); merlons(A + 170, 1900, -4, 1.7, W); box(A + 60, 24, 1700, 24, B); span(v, 1, 36, (x) => { if (x > A + 130) rosette(x, 36, 8, N(CREAM, '#a8a0c0')); }); span(v, 1, 130, (x) => { if (x > A + 230) lion(x, 150, 1.5, N('#e3b567', '#8a7a8a'), N('#b98a42', '#665a78'), -1); });
      // 门洞里看进去：台阶、宫殿
      g.save(); g.beginPath(); g.rect(A - 52, 48, 104, 180); g.clip(); box(A - 60, 40, 120, 190, N('#a9d3d2', '#1c2350')); citadel(A + 6, 206, 0.44, N('#e6c890', '#6a6290'), N('#c2a06c', '#4c4672'), n > 0.3 ? 1 : 0); box(A - 60, 202, 120, 40, N('#dcc096', '#47426a')); cypress(A - 38, 208, 0.5, N('#4f8a68', '#2c3f5a'), N('#3b6d52', '#222f4a')); cypress(A + 40, 208, 0.56, N('#4f8a68', '#2c3f5a'), N('#3b6d52', '#222f4a')); g.restore();
      poly([[A - 52, 228], [A + 52, 228], [A + 84, 262], [A - 84, 262]], N('#e2c79c', '#514a74'));
      const dw = lerp(52, 12, open); for (const e of [-1, 1]) { const a = A + e * 52; poly([[a, 48], [a - e * dw, lerp(48, 56, open)], [a - e * dw, lerp(228, 222, open)], [a, 228]], '#7a4a34'); for (const y of [76, 116, 156, 196]) limb([[a, y], [a - e * dw, y]], GOLD, 3); }
      for (const e of [-1, 1]) { const x = A + e * 88; box(x - 38, -52, 76, 280, W); box(x + 10, -52, 28, 280, D); merlons(x - 38, x + 38, -52, 1.1, W); box(x - 38, -30, 76, 22, B); for (const u of [-24, 0, 24]) rosette(x + u, -19, 8, N(CREAM, '#a8a0c0')); box(x - 30, 60, 60, 74, B); box(x - 30, 57, 60, 3, GOLD); box(x - 30, 134, 60, 3, GOLD); lion(x - 2 * e, 120, 0.92, N('#e3b567', '#8a7a8a'), N('#b98a42', '#665a78'), -e); box(x - 42, 212, 84, 16, D, 1); }
      box(A - 56, 14, 112, 36, W); box(A - 56, 20, 112, 20, B); for (const u of [-40, -20, 0, 20, 40]) rosette(A + u, 30, 7.4, N(CREAM, '#a8a0c0')); box(A - 56, 45, 112, 5, GOLD);
      if (n > 0.3) for (const e of [-1, 1]) { limb([[A + e * 56, 114], [A + e * 62, 100]], '#8a5a34', 4); S.blaze(A + e * 63, 101, 11, 20, now, n); }
      if (bench) { const x = GATE.bench; box(x - 44, FLOOR - 21, 84, 8, N('#e6d3ac', '#6f6892'), 2); for (const u of [-38, 24]) box(x + u, FLOOR - 13, 11, 13, N('#b99b70', '#4f4872')); }
    });
  }

  /** 宫墙上通里面的门：门口 x≈394 */
  const palaceDoor = (v, N, lit) => {
      box(330, -10, 1600, 238, N('#dcbf90', '#5c5480')); merlons(330, 1900, -10, 1.5, N('#dcbf90', '#5c5480')); box(330, 16, 1600, 18, N(LAPIS, '#262f62')); span(v, 1, 32, (x) => { if (x > 344) rosette(x, 25, 6.6, N(CREAM, '#a8a0c0')); }); box(322, 212, 1600, 18, N('#b99767', '#453e68'));
      box(350, 78, 88, 150, N('#f0dfba', '#8079a2'), 3); box(361, 92, 66, 136, lit ? '#f2b566' : N('#6a4a58', '#241f40')); if (lit) { glow(394, 170, 110, 0.5 * lit, '255,196,110'); poly([[361, 228], [427, 228], [410, 262], [280, 262]], `rgba(255,206,130,${0.28 * lit})`); }
  };
  /** 外院：一层一层的石门、柏树、远处的王宫。xs 石门的位置；door 1 右边 x≈394 是通里面的门（和花园那道同一个样子），lit 里面点着灯 */
  function outer(v, now, { time = 'day', xs = [-40, 250, 540], door = 0, lit = 0 } = {}) {
    const n = time === 'night' ? 1 : time === 'dusk' ? 0.5 : time === 'dawn' ? 0.12 : 0, N = (a, b) => mix(a, b, n);
    S.sky(time, v, now, { hills: null, sun: time === 'night' ? [300, 20, 12] : time === 'dusk' ? [330, 120, 18] : null }); lens(v, 0.4, () => { citadel(330, 204, 1, N('#d8b27c', '#453e6c'), N('#b58c5c', '#363058'), n > 0.3 ? 1 : 0); box(-1600, 200, 3600, 200, N('#cbb089', '#38335a')); }); lens(v, 0.7, () => { span(v, 0.7, 84, (q, i) => cypress(q + 30, 222, 0.8 + odd(i) * 0.22, N('#4f8a68', '#263a54'), N('#3b6d52', '#1d2c46'))); });
    lens(v, 1, () => { slabs(v, 226, N('#d3b78e', '#433d62'));
      for (const X of xs) { const W = N('#e6cfa0', '#5f5782'), D = N('#c2a06c', '#463f6a'); for (const e of [-1, 1]) { box(X + e * 62 - 15, 20, 30, 210, W); box(X + e * 62 + 5, 20, 10, 210, D); } box(X - 84, -4, 168, 30, W); box(X - 84, 4, 168, 13, N('#2b4f8c', '#222c5c')); for (const u of [-60, -30, 0, 30, 60]) rosette(X + u, 10.5, 5); merlons(X - 84, X + 84, -4, 1, W); }
      if (door) palaceDoor(v, N, lit); else for (let q = 0; q < 2; q++) flowers(108 + q * 288, 232, 1.05); });
  }
  /** 内院：正对着王的殿门。night 1 夜里；open 殿门开多少（里面远远坐着王）。站在院子里的人用 innerAt(u)：u 0 院子这一头 → 1 殿门前 */
  const innerAt = (u) => ({ x: 200, y: lerp(262, 166, u), k: lerp(1.08, 0.58, u) });
  function inner(v, now, { night = 0, open = 0 } = {}) {
    const N = (c, d) => mix(c, d, night), W = N('#e6cfa0', '#5a527e'), D = N('#c2a06c', '#453e68'); wash([N('#5fa3c8', '#0b0f2c'), N('#a9d3d2', '#1a2350'), N('#f3e6bd', '#3a3f70')]); if (night > 0.5) lens(v, 0.15, () => S.stars(0.9, now));
    lens(v, 1, () => {
      box(-1500, 40, 3400, 110, D); merlons(-1500, 1900, 40, 1, D); box(-1600, 148, 3600, 1100, N('#d3b78e', '#3a3560')); for (const [y, w] of [[162, 1], [184, 1.4], [216, 1.8]]) limb([[-1600, y], [2000, y]], 'rgba(70,44,50,.14)', w); poly([[176, 148], [224, 148], [330, 420], [70, 420]], N('#9a2f3c', '#5a3a5c')); limb([[176, 148], [70, 420]], '#c08a4a', 1.8); limb([[224, 148], [330, 420]], '#c08a4a', 1.8);
      box(140, 14, 120, 136, W); merlons(140, 260, 14, 1, W); box(146, 26, 108, 13, N(LAPIS, '#222c5c')); for (const u of [160, 180, 200, 220, 240]) rosette(u, 32.5, 5, N(CREAM, '#a8a0c0')); if (night > 0.5) glow(200, 130, 60, 0.35); box(170, 62, 60, 88, open > 0.05 ? '#2b4f8c' : '#ffcf82');
      if (open > 0.05) { box(170, 62, 60, 30, '#1f3763'); for (const u of [181, 219]) box(u - 2.5, 62, 5, 80, '#d9c08c'); glow(200, 118, 46, 0.7); box(182, 138, 36, 4, '#dcb98c'); box(178, 142, 44, 4, '#c49a72'); box(170, 146, 60, 4, '#8a5a48'); put(202, 138, 0.42, () => throne(0, 0)); person('ahasuerus', 202, 138, { k: 0.42, face: -1, sit: 1, seat: 30, h1: [20, -40] }); }
      const dw = lerp(28.5, 5, open); for (const e of [-1, 1]) { const a = 200 + e * 30; poly([[a, 62], [a - e * dw, 62], [a - e * dw, 149], [a, 149]], '#6a3f34'); for (const y of [76, 100, 124]) limb([[a - e * 1.6, y], [a - e * (dw - 1.6), y]], GOLD, 2.4); if (open < 0.3) oval(a - e * (dw - 2.6), 108, 2.4, 2.4, PALEGOLD); }
      for (const [x, y, h, w] of [[132, 166, 120, 9], [268, 166, 120, 9], [96, 196, 176, 14], [304, 196, 176, 14], [32, 250, 280, 24], [368, 250, 280, 24]]) column(x, y, h, w, N('#e2cda0', '#8a83a0'), N('#bfa274', '#625c80'));
      if (night > 0.5) for (const x of [152, 248]) S.blaze(x, 146, 8, 15, now); });
  }

  /** 王宫的花园：左边一条水渠、柏树、花；右边 x≈390 是通宴厅的门，lit 里面点着灯。time 同上 */
  function garden(v, now, { time = 'dusk', lit = 0 } = {}) {
    const n = time === 'night' ? 1 : time === 'dusk' ? 0.45 : 0, N = (c, d) => mix(c, d, n); S.sky(time, v, now, { hills: null, sun: time === 'night' ? [110, 34, 13] : time === 'dusk' ? [96, 150, 17] : null });
    lens(v, 0.4, () => { box(-1600, 160, 3600, 200, N('#c9a878', '#3a3560')); merlons(-1000, 1400, 160, 1.4, N('#c9a878', '#3a3560')); });
    lens(v, 0.6, () => { span(v, 0.6, 70, (x, i) => cypress(x, 214, 1.06 + odd(i) * 0.26, N('#4f8a68', '#22344e'), N('#3b6d52', '#1a2740'))); box(-1600, 206, 3600, 80, N('#86ac70', '#263a50')); });
    lens(v, 1, () => {
      box(-1600, 222, 3600, 1100, N('#93b57a', '#2a3f52')); poly([[-1600, 232], [2000, 232], [2000, 254], [-1600, 254]], N('#e0c79c', '#5a5478')); limb([[-1600, 232], [2000, 232]], N('#f3e2bd', '#7a7398'), 2);
      poly([[-1600, 262], [2000, 262], [2000, 292], [-1600, 292]], N('#5fa0b8', '#2f4a7c')); limb([[-1600, 262], [2000, 262]], N('#f3e2bd', '#7a7398'), 4); span(v, 1, 74, (x, i) => limb([[x + Math.sin(now * 0.8 + i) * 6, 272 + odd(i) * 10], [x + 26 + Math.sin(now * 0.8 + i) * 6, 272 + odd(i) * 10]], 'rgba(230,245,250,.45)', 1.8));
      span(v, 1, 96, (x, i) => { if (x < 300 || x > 560) flowers(x, 230, 1.05, odd(i) ? N('#e58a94', '#a06a94') : N('#f7e6b0', '#c0b094'), N('#5a8560', '#2c4a52')); });
      // 宫墙和门
      palaceDoor(v, N, lit);
    });
  }

  /** 女院：前面一条路（末底改天天在这里走来走去），矮墙，墙里是廊子和二楼的格子窗。lit 窗里的灯。time 同上 */
  function court(v, now, { time = 'day', lit = 0 } = {}) {
    const n = time === 'night' ? 1 : time === 'dusk' ? 0.4 : time === 'dawn' ? 0.12 : 0, N = (c, d) => mix(c, d, n); S.sky(time, v, now, { hills: null, sun: time === 'night' ? [84, 26, 12] : time === 'dusk' ? [40, 120, 17] : null });
    lens(v, 0.5, () => { citadel(20, 200, 1.05, N('#d8b27c', '#453e6c'), N('#b58c5c', '#363058'), n > 0.3 ? 1 : 0); span(v, 0.5, 90, (x, i) => cypress(x + 30, 216, 0.8 + odd(i) * 0.2, N('#5a9270', '#263a54'), N('#447658', '#1d2c46'))); box(-1600, 210, 3600, 100, N('#cbb089', '#38335a')); });
    lens(v, 1, () => {
      const W = N('#eed9ae', '#645c88'), D = N('#caa878', '#4a4370');
      box(-1600, 222, 3600, 1100, N('#d3b78e', '#433d62')); box(-1600, 222, 3600, 2.4, 'rgba(70,44,50,.3)');
      box(188, 24, 1700, 204, W); merlons(188, 1900, 24, 1.3, W); box(188, 134, 1700, 14, N(TURQ, '#2c4a6c')); box(188, 131, 1700, 3, GOLD); box(188, 148, 1700, 3, GOLD);
      // 二楼的格子窗
      for (const [i, x] of [[0, 292], [1, 396], [2, 500], [3, 604]]) { const on = lit * (i ? 0.7 : 1); box(x - 28, 56, 56, 68, D, 3); box(x - 23, 61, 46, 60, on ? mix('#4a3a50', '#ffcf82', on) : N('#5a4a58', '#262044'), 2); if (on) glow(x, 92, 70, 0.42 * on); if (i) for (let q = -20; q < 24; q += 9) { limb([[x + q, 62], [x + q, 120]], D, 2); limb([[x - 22, 92 + q * 1.3], [x + 22, 92 + q * 1.3]], D, 2); } }
      // 楼下的廊子
      for (let i = 0; i < 9; i++) { const x = 240 + i * 74; g.beginPath(); g.moveTo(x - 26, 228); g.lineTo(x - 26, 180); g.quadraticCurveTo(x - 24, 158, x, 156); g.quadraticCurveTo(x + 24, 158, x + 26, 180); g.lineTo(x + 26, 228); g.closePath(); g.fillStyle = N('#8a6a6a', '#2c264c'); g.fill(); }
      // 门口的矮墙和门柱
      box(150, 176, 40, 54, D); box(146, 168, 48, 10, W, 2); for (const x of [-1600]) box(x, 206, 1640, 20, D); box(-1600, 200, 1640, 7, W); box(24, 176, 30, 54, D); box(20, 168, 38, 10, W, 2);
      flowers(-40, 206, 1, N('#e58a94', '#a06a94')); flowers(-150, 206, 1.1, N('#f7e6b0', '#c0b094')); flowers(-290, 206, 1, N('#e58a94', '#a06a94'));
    });
  }
  /** 二楼格子窗里的人：在 lens(v, 1) 里用，f 里照常 person(…, COURT.window[0], 152, { k: 0.72 })，超出窗子的裁掉，木格盖在人前面 */
  const inWindow = (f) => { const [x, y] = COURT.window; g.save(); g.beginPath(); g.rect(x - 23, y - 31, 46, 60); g.clip(); f(); g.restore(); for (const q of [-12, 0, 12]) limb([[x + q, y - 30], [x + q, y + 28]], '#a8835a', 1.6); for (const q of [-17, 14]) limb([[x - 23, y + q], [x + 23, y + q]], '#a8835a', 1.6); };

  /** 女院里的房间（希该给以斯帖的那间，也是她作王后以后住的）：左窗、右边镜台和香膏瓶子、门帘。night 点灯；open 门帘拉开；royal 1 作了王后以后 */
  function chamber(v, now, { night = 0, open = 0, royal = 0 } = {}) {
    const N = (c, d) => mix(c, d, night); wash([N('#5f8f94', '#22284e'), N('#a5c9bf', '#3f4470'), N('#dfe0c4', '#5f5a80')], -120, 230);
    lens(v, 0.7, () => { frieze(v, 0.7, 2, 15, N('#2f7f7d', '#263a60')); box(-1600, 178, 3600, 90, N('#7fb0a5', '#383d68')); box(-1600, 175, 3600, 3, GOLD); span(v, 0.7, 62, (x) => poly([[x, 190], [x + 8, 202], [x, 214], [x - 8, 202]], N('#a5cdc0', '#4a5080')));
      // 窗
      box(24, 42, 100, 108, N('#efe0bb', '#7a7298'), 3); box(33, 51, 82, 90, night > 0.5 ? '#1b2352' : '#b8dfe0'); if (night > 0.5) { moonIn(92, 76, 9); } g.save(); g.beginPath(); g.rect(33, 51, 82, 90); g.clip(); if (night <= 0.5) cypress(56, 156, 0.68); cypress(96, 156, 0.8, N('#4f8a68', '#2c4260'), N('#3b6d52', '#223350')); g.restore(); for (const u of [33, 60, 87, 113]) limb([[u, 51], [u, 141]], N('#caa878', '#5c5480'), 3); limb([[33, 96], [115, 96]], N('#caa878', '#5c5480'), 3); });
    lens(v, 1, () => { slabs(v, 226, N('#d0a987', '#564e78')); poly([[60, 238], [330, 238], [372, 282], [16, 282]], royal ? N('#6a4590', '#4a3270') : N('#4a9a94', '#35557c')); limb([[60, 238], [330, 238]], GOLD, 2.4); if (night < 0.5) poly([[70, 228], [130, 228], [210, 290], [110, 290]], 'rgba(255,244,205,.25)');
      box(-128, 62, 88, 166, N('#efe0bb', '#7a7298'), 3); box(-118, 74, 68, 154, N('#6a5260', '#2a2448')); curtain(-84, 228, 68, 154, now, open, royal ? PURPLE : '#c9704a', royal ? '#4f3170' : '#a35434');
      // 镜台：铜镜、瓶子
      box(338, 188, 86, 8, '#9a6240', 2); for (const u of [346, 412]) box(u, 196, 7, 36, '#7a4a34'); limb([[338, 189], [424, 189]], GOLD, 1.8); limb([[396, 188], [396, 168]], GOLD, 4); oval(396, 148, 19, 23, GOLD); oval(396, 148, 15.4, 19.4, '#f6dca6'); poly([[388, 160], [404, 134], [409, 142], [396, 164]], 'rgba(255,255,255,.4)'); for (const [u, h, c] of [[346, 15, '#dfe6ea'], [357, 21, TURQ], [368, 13, '#c2713f']]) { box(u - 4, 188 - h, 8, h, c, 3); box(u - 2, 184 - h, 4, 5, GOLD, 1); }
      if (night > 0.02) { lamp(312, 232, now, night, 86); } });
  }

  /** 王的卧房，夜里：床在右、窗在左。lampOn 灯亮多少；moon 窗外的月亮；day 1 天亮了 */
  function bedroom(v, now, { lampOn = 1, day = 0 } = {}) {
    const N = (c, d) => mix(c, d, 1 - day); wash([N('#5a4a86', '#121331'), N('#a878a0', '#2a2856'), N('#efc49a', '#45407a')], -130, 230);
    lens(v, 0.65, () => { frieze(v, 0.65, -14, 17, N(LAPIS, '#1b2450')); box(-1600, 176, 3600, 90, N('#6a5a90', '#242450')); box(-1600, 173, 3600, 3, '#b98a42'); span(v, 0.65, 150, (x, i) => { if (i !== 0) lion(x + 60, 158, 1.1, N('#d9ab5c', '#4f4a78'), N('#a97d3c', '#3a3866'), -1); });
      box(22, 26, 108, 134, N('#e6cfa0', '#5a5488'), 3); box(32, 36, 88, 114, N('#f6d9a8', '#1a2356')); if (day < 0.5) { for (let n = 0; n < 9; n++) oval(38 + RN[n + 10] * 76, 42 + RN[n + 25] * 70, 0.9, 0.9, '#f1ecd8'); moonIn(92, 70, 11); } box(32, 122, 88, 28, N('#c9a878', '#2c2c5a')); merlons(32, 116, 124, 0.7, N('#c9a878', '#2c2c5a')); limb([[76, 36], [76, 150]], N('#caa878', '#4a4478'), 3.6); });
    lens(v, 1, () => { slabs(v, 226, N('#b98d74', '#383360')); if (day < 0.5) poly([[44, 228], [104, 228], [176, 290], [84, 290]], 'rgba(180,200,255,.13)');
      // 床：四根柱子、帐子
      for (const x of [186, 384]) { limb([[x, 232], [x, 36]], '#8a5a34', 6); limb([[x, 232], [x, 36]], GOLD, 2.2); } box(176, 28, 218, 12, PURPLE, 2); for (let u = 176; u < 392; u += 18) poly([[u, 39], [u + 9, 52], [u + 18, 39]], '#8a63b0'); poly([[384, 40], [350, 40], [368, 130], [364, 200], [384, 200]], '#4f3170'); box(180, 202, 210, 14, '#9a6240', 3); limb([[180, 203], [390, 203]], GOLD, 2.4); for (const x of [190, 372]) box(x, 214, 9, 20, '#7a4a34'); box(186, 190, 198, 13, '#e9dfcb', 5); oval(BED.pillow + 14, 186, 26, 10, '#f6efe0');
      lamp(150, 232, now, lampOn, 80); });
  }
  /** 躺在床上盖着被子的人，头在枕头那边（bedroom 里用）；王睡觉用 kingbed（没戴冠）；turn 1 脸朝下埋着 */
  const lying = (who, turn = 0, now = 0) => { const y = 188 - Math.sin(now * 1.1) * 0.5; put(256, y, 1, () => person(who, 0, 0, { face: turn ? 1 : -1 }), Math.PI / 2); g.beginPath(); g.moveTo(192, 201); g.quadraticCurveTo(196, 176, 228, 178); g.quadraticCurveTo(280, 166, 326, 176); g.quadraticCurveTo(334, 188, 330, 201); g.closePath(); g.fillStyle = '#6a4590'; g.fill(); limb([[326, 177], [330, 200]], GOLD, 3); for (const u of [232, 270, 300]) limb([[u, 180], [u - 10, 199]], '#4f3170', 2); };

  /** 书珊城的街：房子、市集的布棚，远处高台上是王宫。time 同上 */
  function street(v, now, { time = 'day', lit = 0 } = {}) {
    const n = time === 'night' ? 1 : time === 'dusk' ? 0.4 : 0, N = (c, d) => mix(c, d, n); S.sky(time, v, now, { hills: [N('#a99aa4', '#3a3a68'), N('#96848e', '#2e2e58')], sun: time === 'night' ? [320, 30, 12] : time === 'dusk' ? [330, 140, 17] : null });
    lens(v, 0.4, () => citadel(210, 196, 0.95, N('#dcb880', '#4a4270'), N('#b8905e', '#383258'), n > 0.3 ? 1 : 0)); lens(v, 0.4, () => box(-1600, 195, 3600, 200, N('#c9a57a', '#38345c')));
    lens(v, 0.65, () => { box(-1600, 200, 3600, 200, N('#c9a57a', '#38345c')); span(v, 0.65, 74, (x, i) => { if (i !== 3 && i !== 2) S.house(x + 20, 214, 1.05 + 0.25 * RN[(((i * 7) % 90) + 90) % 90], n > 0.3 && odd(i) ? 1 : lit * odd(i), odd(i) ? N('#dcc198', '#58507c') : N('#cfae80', '#4d4570'), N('#b3946a', '#3f3862')); }); });
    lens(v, 1, () => { box(-1600, 224, 3600, 1100, N('#cdaa80', '#443e64')); box(-1600, 224, 3600, 2.4, 'rgba(70,44,50,.25)'); span(v, 1, 60, (x, i) => box(x, 244 + odd(i) * 24, 17, 3, 'rgba(110,74,50,.2)', 1.5)); });
  }
  /** 街边的布棚摊子 */
  const stall = (x, y, k = 1, c = RED) => put(x, y, k, () => { for (const u of [-40, 40]) limb([[u, 0], [u, -76]], '#7a4a34', 3.6); box(-44, -26, 88, 26, '#a8734a', 1); poly([[-50, -72], [-38, -88], [38, -88], [50, -72]], c); for (let n = 0; n < 5; n++) if (n % 2 === 0) poly([[-50 + n * 20, -72], [-38 + n * 15.2, -88], [-22.8 + n * 15.2, -88], [-30 + n * 20, -72]], CREAM); for (const [u, q] of [[-28, '#c2413c'], [-10, '#e0a040'], [8, '#8f4a7a'], [26, '#6f8f4a']]) { oval(u, -28, 8, 5, q); oval(u - 3, -32, 4, 4, q); } });

  /** 掷签：桌上一个铜盘，墙上十二块小泥板，掷到哪个月哪一块就亮。m 第几个月，roll 1 在掷，lean 哈曼往前倾 */
  function lotRoom(v, now, p) {
      const c = ((now * 0.62) % 1 + 1) % 1, roll = p.roll > 0.5 ? 1 : 0;
      wash(['#1a1230', '#32203e', '#4d2f44']); lens(v, 0.7, () => { for (let n = -12; n < 18; n++) box(n * 96, -400, 5, 640, 'rgba(20,10,26,.25)'); box(-1500, 74, 3400, 5, '#8a5a48'); box(-1500, 132, 3400, 5, '#8a5a48'); });
      lens(v, 1, () => {
        flat(230, '#3a2434'); for (let n = -10; n < 14; n++) limb([[n * 90, 232], [(n * 90 - 200) * 1.6 + 200, 330]], 'rgba(20,10,24,.3)', 1.6);
        for (let n = 0; n < 12; n++) { const x = 57 + n * 26, on = cl(1.15 - Math.abs(p.m - (n + 1)) * 1.4), end = n === 11 && p.m > 11.8 ? 1 : 0; box(x - 9, 82, 18, 40, n % 2 ? '#8f6250' : '#a3705a', 3); if (on > 0) { glow(x, 102, 26 + end * 14, 0.7 * on, '255,190,100'); fade(on, () => box(x - 9, 82, 18, 40, '#ffcf82', 3)); } for (let m = 0; m < 3; m++) limb([[x - 4, 92 + m * 9], [x + 4 - (m + n) % 3 * 2, 92 + m * 9]], 'rgba(70,36,36,.6)', 1.8); }
        glow(200, 170, 150, 0.32, '255,180,100');
        box(62, 208, 34, 22, '#6b3a3a', 3); person('haman', 82, 230, { sit: 1, seat: 24, lean: 0.12 + p.lean * 0.22, nod: 0.1 + p.lean * 0.18, h1: [34, -32], h2: [26, -30] });
        box(140, 204, 122, 7, '#9a6040', 2); box(148, 211, 7, 21, '#6f4330'); box(247, 211, 7, 21, '#6f4330'); 
        const th = roll ? Math.sin(cl(c / 0.42) * Math.PI) : 0; person('wiseman', 318, 230, { face: -1, sit: 1, seat: 12, lean: 0.16, nod: 0.12, h1: [lerp(44, 54, th), lerp(-32, -48, th)], h2: [22, -20] });
        oval(200, 202, 40, 8.5, '#7f4d26'); oval(200, 200, 39, 7.6, '#d59a4a'); oval(200, 201, 31, 5.4, '#b87c34');
        // 签：一颗方的小泥块，两面有刻痕
        const u = cl((c - 0.3) / 0.5), dx = roll ? lerp(58, 0, ramp(u, 0, 1)) : 0, dy = roll ? -Math.abs(Math.cos(u * 9)) * (1 - u) * 34 : 0, rot = roll ? (1 - u) * 11 : 0.12, show = roll ? c > 0.3 : 1;
        if (show) lot(200 + dx, 194 + dy, 1, rot);
        oil(154, 203, 1, now, 0.7 + 0.3 * Math.sin(now * 0.8) ** 2);
      });
    }
  /** 哈曼的家，屋里：day 0 夜里点灯 → 1 白天（窗里看得见那根木头，post 0 不画）。坐着的人脚在 y = 232 */
  function hamanRoom(v, now, D = 0, post = 1) {
    wash([mix('#4a2a30', '#b98a5c', D), mix('#6a3c38', '#cfa06c', D)]);
    lens(v, 0.85, () => {
      box(-1600, 34, 3600, 12, mix('#8a4a3a', '#a8543a', D)); for (let n = -20; n < 30; n++) poly([[n * 46, 46], [n * 46 + 23, 62], [n * 46 + 46, 46]], mix('#a8643c', '#c98a4a', D));
      // 窗：晚上是夜，白天看得见那根木头
      box(64, 72, 84, 78, mix('#3a2028', '#8a5c3c', D)); g.save(); g.beginPath(); g.rect(70, 78, 72, 66); g.clip(); box(70, 78, 72, 66, mix('#141a3c', '#9ccad8', D)); if (D < 0.5) for (let n = 0; n < 9; n++) oval(74 + RN[n] * 64, 82 + RN[n + 9] * 40, 1, 1, '#f1ecd8'); box(70, 128, 72, 20, mix('#241c3c', '#c9a270', D)); if (D > 0.5 && post) { box(117, 60, 7, 90, '#6a3f26'); } g.restore(); if (D < 0.5) limb([[106, 78], [106, 144]], '#3a2028', 3);
      for (const x of [-190, 250, 610]) { poly([[x, 60], [x + 62, 60], [x + 56, 150], [x + 6, 150]], mix('#7a1f2f', '#a8393f', D)); limb([[x + 6, 150], [x + 56, 150]], '#e0a040', 3); for (let n = 0; n < 3; n++) poly([[x + 31, 72 + n * 25], [x + 42, 83 + n * 25], [x + 31, 94 + n * 25], [x + 20, 83 + n * 25]], '#e0a040'); }
      box(414, 74, 70, 160, mix('#2a1620', '#e9cf9a', D)); box(404, 66, 90, 10, mix('#8a4a3a', '#8a5c3c', D)); box(404, 74, 10, 160, mix('#8a4a3a', '#8a5c3c', D)); box(484, 74, 10, 160, mix('#8a4a3a', '#8a5c3c', D));
    });
    lens(v, 1, () => {
      flat(222, mix('#5a3430', '#a87a50', D)); box(-140, 226, 660, 32, mix('#8c3a3a', '#a8433f', D), 3); for (let n = 0; n < 22; n++) box(-134 + n * 30, 230, 16, 3, '#e0a040', 1); limb([[-140, 252], [520, 252]], '#e0a040', 2);
      if (D < 0.5) { for (const x of [18, 372]) { limb([[x, 222], [x, 128]], '#c98a2c', 3); limb([[x - 9, 222], [x + 9, 222]], '#c98a2c', 4); S.oil(x, 126, 1.3, now, 1); } glow(200, 150, 260, 0.35); }
    });
  }

  return { HALL, GATE, FEAST, DINING, BED, COURT, mix, span, rosette, lion, column, frieze, merlons, slabs, mosaic, cypress, flowers, scepter, crown, scroll, goblet, wineJar, couch, table, lamp, throne, spear, guard, bowing, dim, swag, curtain, notice, lot, lotRoom, hamanRoom, outer, inner, innerAt, hall, feast, dining, citadel, gate, garden, court, inWindow, chamber, bedroom, lying, street, stall };
}
