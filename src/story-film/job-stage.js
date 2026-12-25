// 《约伯记》「讲成故事」共用的人物和布景：约伯（花白胡子，深红褐外袍；第 1 章末尾起撕了袍、剃了头）、十个儿女、四个报信的人、抢牲口的骑队、
// 他的房子和院子、坛和十块石头、篱笆，还有约伯看不见的天上：上面来的光、一排静静的光、一团冷灰蓝的影子。
// 上帝只画成上面来的光；上帝的众子是一排光；撒旦不画人形，只是一团边缘不稳的冷影。所有人同一套肤色（#94603d–#b67a50），敌我只看衣服和头巾。
import { TAU, cl, lerp, ramp } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN } from './people.js';

const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#e8cf9a', cloth, shade, sash, gown: 1, far: '#94603d', ...more });
const ROBE = '#8c3f33', ROBE2 = '#682b25', LINEN = '#dccaa6';
export const JOBFOLK = {
  job: P('#a86f48', '#8f877e', ROBE, ROBE2, '#d9b27a', { beard: '#b5ada2' }),
  jobshorn: P('#a86f48', '#8f877e', ROBE, ROBE2, '#d9b27a', { beard: '#b5ada2', bald: 2 }),
  // 七个儿子
  son1: P('#a26a44', '#2a1c1a', '#3f6f9a', '#2f5577', '#e9c27a', { beard: '#2a1c1a', trim: 1, short: 1 }), son2: P('#ad7449', '#3a2622', '#5f8f4f', '#48703b', '#e9dcc0', { beard: '#3a2622', trim: 1, short: 1 }),
  son3: P('#9a623f', '#1d1518', '#d99a35', '#b07a24', '#6b3f2a', { beard: '#1d1518', trim: 1, short: 1 }), son4: P('#b07850', '#4a3024', '#7a5a9a', '#5e4379', '#e9c27a', { short: 1 }),
  son5: P('#a86f48', '#2a1c1a', '#2f8a84', '#226a66', '#f0d9a0', { short: 1 }), son6: P('#b57a50', '#5a3a2a', '#efe4cc', '#cdbf9f', '#b8503a', { short: 1 }), son7: P('#b07850', '#2a1a18', '#e0743f', '#b6572b', '#f4dca0', { short: 1 }),
  // 三个女儿：都戴头巾
  girl1: P('#b57a50', '#2a1a18', '#c9566a', '#a13f52', '#f0c46a', { wrap: '#f0b3bb', band: '#c9566a' }), girl2: P('#ad7449', '#2a1a18', '#5a9ab8', '#437a94', '#f4dca0', { wrap: '#c5e2ee', band: '#5a9ab8' }), girl3: P('#b07850', '#3a241c', '#e3b84a', '#b98f2c', '#8a4a5a', { wrap: '#fbeab8', band: '#c98a2c' }),
  // 四个报信的人：赶牛的、看羊的、看骆驼的、宴席上伺候的
  msg1: P('#a26a44', '#2a1c1a', '#c08a3e', '#94682b', '#5a3a2a', { gown: 0, turban: '#e4cf9c' }), msg2: P('#ad7449', '#3a2622', '#7f9a68', '#627a4f', '#5a3a2a', { gown: 0, beard: '#3a2622', trim: 1, short: 1 }),
  msg3: P('#9a623f', '#1d1518', '#4f6694', '#3b4e74', '#e0b060', { gown: 0, wrap: '#c9d3e4', band: '#4f6694', beard: '#1d1518', trim: 1 }), msg4: P('#b07850', '#2a1a18', '#e6d9bf', '#c2b393', '#a8443a', { gown: 0, short: 1 }),
  hand: P('#a86f48', '#2a1c1a', '#b9a27a', '#93805c', '#5f7a5a', { gown: 0, short: 1 }), hand2: P('#ad7449', '#3a2622', '#94a596', '#738374', '#a8683f', { gown: 0, turban: '#e9dfc8' }),
  // 示巴人：黄头巾、墨绿衣；迦勒底人：白尖头巾、靛紫衣
  sabean: P('#ad7449', '#2a1c1a', '#2f5a4a', '#224437', '#e0a83a', { gown: 0, wrap: '#e0a83a', band: '#2f5a4a' }), chaldean: P('#ad7449', '#2a1c1a', '#54407a', '#3f2f5e', '#e8e0d0', { gown: 0, turban: '#f1ead8', beard: '#2a1c1a', trim: 1, short: 1 }),
  east1: P('#a56d47', '#cfc6b4', '#4f7f8f', '#3b626f', '#e9c27a', { beard: '#cfc6b4', wrap: '#e6e0cf', band: '#4f7f8f' }), east2: P('#a26a44', '#3a2a22', '#a8864a', '#836836', '#5a3a5a', { beard: '#3a2a22', turban: '#d9a24a' }), east3: P('#ad7449', '#5a4a40', '#7f6a94', '#625074', '#f0c46a', { beard: '#5a4a40', wrap: '#ded2e8', band: '#7f6a94' }),
};
export const SONS = ['son1', 'son2', 'son3', 'son4', 'son5', 'son6', 'son7'], GIRLS = ['girl1', 'girl2', 'girl3'];

export function jobStage(K, MORE = {}) {
  const { g } = K, S = bibleStage(K, { ...JOBFOLK, ...MORE }), { person, poly, limb, box, oval, glow, fade, put, wash, lens, flat, sheep, camel, donkey, altar, house, tent } = S;
  const slow = (p, now, s) => { const v = S.cam(p, now); v.z *= 1 + 0.006 * Math.max(0, s); return v; };
  const man = (who, x, y, o = {}) => { oval(x, y + 2, 19 * (o.k ?? 1), 3.6 * (o.k ?? 1), 'rgba(40,24,34,.22)'); person(who, x, y, o); };
  const dark = (a, c = '12,14,38') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(-1700, -900, 3900, 2400); } };
  const ground = (y, c, d = 'rgba(90,60,40,.18)', o = 0) => { flat(y, c); for (let n = 0; n < 34; n++) { const w = RN[n + 40 + o]; oval(-320 + RN[n + o] * 1060, y + 8 + w * 90, 7 + w * 9, 1.4 + w * 1.6, d); } };
  const reach = (a, b, l1, l2) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = cl(Math.hypot(dx, dy), 2, l1 + l2 - 0.2), t = Math.atan2(dy, dx), u = t + Math.acos(cl((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); return [a, [a[0] + Math.cos(u) * l1, a[1] + Math.sin(u) * l1], [a[0] + Math.cos(t) * d, a[1] + Math.sin(t) * d]]; };
  /** 撕了外袍的约伯：t 撕开多少；shorn 剃了头没有。其余参数同 person（h1 不写就垂着） */
  const torn = (x, y, { t = 1, shorn = 1, ...o } = {}) => {
    if (o.kneel) o = { ...o, sit: 1, seat: 30, legs: 'cross' }; const { k = 1, face = 1, sit = 0, seat = 14, lean = 0, breath = 0 } = o; man(shorn ? 'jobshorn' : 'job', x, y, o); if (t < 0.02) return;
    put(x, y, k, () => {
      const hip = [lerp(0, -4, sit), lerp(-47, -seat, sit)], sh = [hip[0] + Math.sin(lean) * 35, hip[1] - Math.cos(lean) * 35 - breath], nx = Math.cos(lean), ny = Math.sin(lean), at = (u, w) => [lerp(hip[0], sh[0], u) + nx * w, lerp(hip[1], sh[1], u) + ny * w];
      if (o.kneel) { limb([[-44, -4], [-33, -4]], '#a86f48', 6); const q = [[-12, -33], [6, -33], [19, -28], [23, -16], [20, -3], [-35, -3], [-37, -10], [-22, -16]]; poly(q, ROBE); limb([...q, q[0]], ROBE, 5); poly([[-37, -9], [-20, -13], [10, -9], [14, -2], [-36, -2]], ROBE2); poly([[5, -30], [16, -19], [10, -13], [17, -3], [7, -3], [4, -15]], LINEN); limb([[-13, -31], [6, -31]], '#d9b27a', 6); }
      const e = 1 - t, y0 = lerp(1.08, 0.1, t);
      poly([at(1.1, -2), at(0.86, 1.5 * t - 1), at(0.68, -3.4 * t), at(Math.max(y0, 0.42), 0.6), at(y0, 2 + 2 * e), at(Math.max(y0, 0.4), 7.6 * t + 2), at(0.66, 5.4 * t + 1), at(0.86, 10 * t + 1), at(1.1, 6)], LINEN);
      limb([at(1.1, -2), at(0.86, 1.5 * t - 1), at(0.68, -3.4 * t), at(Math.max(y0, 0.42), 0.6), at(y0, 2)], ROBE2, 1.8);
      if (sit < 0.4 && t > 0.5) { const w = (t - 0.5) * 2; poly([[hip[0] + 3, hip[1] + 8], [hip[0] + 7 * w + 2, hip[1] + 20], [hip[0] + 5, hip[1] + 28], [hip[0] + 9 * w, -7], [hip[0] - 1, -7], [hip[0] + 1, hip[1] + 26]], LINEN); poly([at(0.94, -10), at(0.6, -12), [hip[0] - 17 * w, hip[1] - 2], [hip[0] - 13 * w, hip[1] + 9], [hip[0] - 21 * w, hip[1] + 15], [hip[0] - 9, hip[1] + 5]], ROBE2); }
      const p = reach([sh[0] + 5, sh[1] + 5], o.h1 ?? (sit > 0.5 ? [17, -seat - 11] : [6, -39.5]), 20, 20); limb(p, '#a86f48', 7); limb([p[0], [lerp(p[0][0], p[1][0], 0.75), lerp(p[0][1], p[1][1], 0.75)]], ROBE, 9.5); limb([[lerp(p[1][0], p[2][0], 0.72), lerp(p[1][1], p[2][1], 0.72)], [lerp(p[1][0], p[2][0], 0.8), lerp(p[1][1], p[2][1], 0.8)]], '#e8cf9a', 7.6); oval(p[2][0], p[2][1], 4, 4, '#a86f48');
    }, 0, face);
  };
  /** 俯伏在地：膝盖着地，额头贴地，两手往前。头在 face 那一边 */
  const bowed = (x, y, k = 1, face = 1, now = 0) => { const b = Math.sin(now * 0.9) * 0.7; oval(x + 6 * face * k, y + 2, 56 * k, 4.4 * k, 'rgba(24,18,34,.3)'); put(x, y, k, () => {
    limb([[-46, -4], [-38, -3]], '#a86f48', 6); limb([[14, -17], [32, -6], [56, -3]], '#94603d', 6.4);
    const q = [[-40, -4], [-39, -20], [-28, -33 - b], [-8, -36 - b], [12, -27 - b], [25, -16], [23, -8], [8, -4]]; poly(q, ROBE); limb([...q, q[0]], ROBE, 5); poly([[-40, -4], [-39, -14], [-18, -14], [2, -9], [8, -3]], ROBE2);
    poly([[-9, -38 - b], [3, -33 - b], [-2, -24], [4, -16], [-3, -9], [-7, -18], [-13, -26]], LINEN); limb([[-9, -38 - b], [-13, -26], [-7, -18], [-3, -9]], ROBE2, 1.6); limb([[-25, -35 - b], [-19, -5]], '#d9b27a', 5);
    limb([[22, -14], [32, -13]], '#a86f48', 9); oval(37, -11.4, 10.6, 9.4, '#a86f48', 0.25); poly([[31, -5], [40, -3.6], [46, -6], [44, -1], [33, -0.6]], '#b5ada2'); oval(31, -11, 1.8, 2.2, '#94603d');
    limb([[18, -15], [36, -3.5], [60, -2.6]], '#a86f48', 6.6); limb([[18, -15], [34, -5]], ROBE, 9.5); oval(61, -2.8, 4.6, 3, '#a86f48');
  }, 0, face); };
  /** 一身尘土的报信人 */
  const dusty = (who, x, y, o = {}) => { const { k = 1, face = 1, lean = 0 } = o; man(who, x, y, o); put(x, y, k, () => { for (let n = 0; n < 13; n++) { const u = RN[n + 11] * 74, w = (RN[n + 31] - 0.5) * 15; oval(w + Math.sin(lean) * Math.max(0, u - 47), -8 - u, 1.6 + RN[n + 51] * 2.6, 1.1 + RN[n + 71] * 1.4, 'rgba(226,196,150,.62)'); } }, 0, face); };
  const puff = (x, y, k, now, face = 1) => { for (let n = 0; n < 7; n++) { const u = (((now * 1.1 + n / 7) % 1) + 1) % 1; oval(x - face * (6 + u * 44) * k, y - (2 + u * 13) * k, (4 + u * 12) * k, (3 + u * 7) * k, `rgba(236,208,164,${0.42 * (1 - u)})`); } };

  /** 牛，头朝右 */
  const ox = (x, y, k, now, { face = 1, go = 0, c = '#a8683c', d = '#86502c' } = {}) => put(x, y, k, () => {
    [[-22, d, 0], [17, d, 2], [-16, c, 1.6], [23, c, 3.6]].forEach(([u, q, o]) => { const w = go ? Math.sin(now * 4.4 * go + o) * 6 : 0; limb([[u, -26], [u + w * 0.4, -13], [u + w, -2]], q, 6.4); limb([[u + w, -1.6], [u + w + 2, -1.6]], '#3a2622', 4.6); });
    limb([[-31, -44], [-37, -30], [-36, -14]], d, 2.6); const q = [[-32, -48], [-20, -54], [14, -58], [27, -54], [28, -30], [16, -22], [-20, -22], [-32, -30]]; poly(q, c); limb([...q, q[0]], c, 5); poly([[24, -52], [40, -54], [40, -36], [26, -28]], c); limb([[43, -48], [54, -38]], c, 11); oval(56, -36, 4.6, 4.8, '#d9a98a'); limb([[40, -55], [37, -65], [43, -71]], '#efe2c8', 3.2); limb([[46, -54], [49, -63], [46, -70]], '#efe2c8', 3.2);
  }, 0, face);
  /** 木犁：扶手在左，犁头插在 (x, y)，辕木往右伸到牛轭 */
  const plough = (x, y, k = 1, rot = 0, face = 1) => put(x, y, k, () => { limb([[0, 0], [-14, -26], [-28, -46]], '#7a5030', 6); limb([[-34, -46], [-22, -47]], '#7a5030', 4.4); limb([[-8, -16], [34, -28], [92, -46]], '#8f6038', 5); poly([[-6, -9], [15, 4], [-3, 3]], '#8b8f94'); limb([[84, -56], [96, -36]], '#6b4226', 5); }, rot, face);
  /** 奔跑的马 */
  const horse = (x, y, k, now, { o = 0, face = 1, c = '#7d4f36', d = '#613a27' } = {}) => put(x, y - Math.abs(Math.sin(now * 6 + o)) * 4 * k, k, () => { const leg = (u, q, ph) => { const a = Math.sin(now * 11 + ph + o) * 0.7, kx = u + Math.sin(a) * 17, ky = -35 + Math.cos(a) * 17; limb([[u, -38], [kx, ky], [kx + Math.sin(a - 0.3) * 16, Math.min(-1, ky + 17)]], q, 5.6); }; leg(-23, d, 0.6); leg(20, d, 3.4); limb([[-31, -48], [-45, -50], [-55, -42]], '#2f1f22', 6); oval(0, -44, 34, 13.5, c); poly([[14, -54], [36, -80], [47, -74], [33, -37]], c); limb([[40, -77], [57, -64]], c, 11.5); poly([[36, -84], [40, -94], [44, -82]], c); poly([[13, -55], [32, -84], [39, -85], [27, -60]], '#2f1f22'); leg(-18, c, 2.2); leg(26, c, 5); }, 0, face);
  /** 骑着马或骆驼冲过来的人，拿长矛 */
  const rider = (who, x, y, k, now, { face = 1, on = 'horse', o = 0 } = {}) => {
    const cam = on === 'camel', b = Math.abs(Math.sin(now * 6 + o)) * 4, h = cam ? 70 : 44 + b; if (cam) camel(x, y - b * 0.6 * k, k, now * 1.9 + o, { face, go: 1 }); else horse(x, y, k, now, { o, face, c: ['#7d4f36', '#b98d62', '#5d4038'][Math.floor(o) % 3], d: ['#613a27', '#94704c', '#48302a'][Math.floor(o) % 3] });
    const sx = x + face * 20 * k, sy = y - (h + 46) * k; limb([[sx - face * 34 * k, sy + 14 * k], [sx + face * 52 * k, sy - 20 * k]], '#8a5a34', 2.8 * k); poly([[sx + face * 50 * k, sy - 23.5 * k], [sx + face * 66 * k, sy - 26 * k], [sx + face * 53 * k, sy - 16.5 * k]], '#d5d9da');
    person(who, x - face * 3 * k, y - h * k, { k, face, sit: 1, seat: 14, lean: 0.24, nod: -0.1, h1: [23, -46], h2: [26, -26] });
  };
  /** 远看的一只羊，便宜的画法 */
  const dot = (x, y, k, c = '#f2ead9') => { box(x - 4 * k, y - 4 * k, 1.4 * k, 4 * k, '#5a463c'); box(x + 3 * k, y - 4 * k, 1.4 * k, 4 * k, '#5a463c'); oval(x, y - 6 * k, 6.6 * k, 4.4 * k, c); oval(x + 6.6 * k, y - 7.4 * k, 2.3 * k, 2 * k, '#6a5346'); };
  const smoke = (x, y, h, now, a = 0.3, c = '232,226,220', w = 1) => { for (let n = 0; n < 9; n++) { const u = (((now * 0.09 + n / 9) % 1) + 1) % 1; oval(x + (Math.sin(u * 5 + n) * 9 + u * 26) * w, y - u * h, (6 + u * 18) * w, (5 + u * 12) * w, `rgba(${c},${a * (1 - u) * Math.min(1, u * 6)})`); } };
  /** 一缕细烟 */
  const thread = (x, y, h, now, a = 1) => { if (a < 0.02) return; const q = []; for (let i = 0; i <= 9; i++) { const u = i / 9; q.push([x + Math.sin(u * 5 - now * 1.1 + x) * 6 * u + u * 9, y - u * h]); } limb(q, `rgba(240,232,222,${0.2 * a})`, 5); limb(q.slice(0, 7), `rgba(250,244,234,${0.45 * a})`, 1.8); };

  /** 约伯的坛，前面一排十块石头：n 献了几份（一份一块石头冒烟）；cold 只剩冷灰 */
  const STONE = (n) => 73 + n * 28.2;
  const offering = (x, y, now, { fire = 0, n = 0, cold = 0 } = {}) => {
    altar(x, y, 1.45, now, 0); if (cold) { poly([[x - 26, y - 50], [x - 12, y - 58], [x + 6, y - 56], [x + 24, y - 50]], '#8f8f96'); poly([[x - 12, y - 58], [x + 6, y - 56], [x + 4, y - 51], [x - 16, y - 51]], '#a9a9b0'); limb([[x - 16, y - 54], [x + 3, y - 60]], '#3a3438', 3.4); limb([[x + 2, y - 55], [x + 17, y - 58]], '#3a3438', 3); }
    if (fire > 0.02) { for (const q of [-14, 0, 13]) limb([[x + q - 13, y - 51], [x + q + 13, y - 54]], '#5d3b28', 5); S.blaze(x, y - 52, 46, 62 * fire, now); smoke(x, y - 100 * fire, 190, now, 0.26 * fire); }
    for (let i = 0; i < 10; i++) { const on = cl(n - i), sx = STONE(i), sy = y + 22 + (i % 2) * 2; put(sx, sy, 1, () => { poly([[-12, 0], [-11, -9], [-5, -12], [7, -12], [12, -7], [12.4, 0]], i % 2 ? '#a18d79' : '#93806d'); poly([[5, 0], [7, -12], [12, -7], [12.4, 0]], '#77665a'); if (cold) { poly([[-9, -11], [-5, -15 - (i % 3)], [1, -14], [5, -16 + (i % 2)], [10, -11]], '#adadb4'); limb([[-3 + (i % 3) * 2, -13], [3 + (i % 3) * 2, -14]], '#4a444a', 1.8); } else if (on > 0.02) { for (const [u, r, c] of [[-5, 4, '#e8602c'], [5, 4.4, '#d9502a'], [0, 6.5, '#f59a3a'], [-2, 3.6, '#ffd98a']]) poly([[u - 3.4, -11], [u + 0.6, -11 - r * on * 1.5], [u + 3.6, -11]], c); } }); if (!cold) thread(sx, sy - 14, 62 + (i % 3) * 9, now, on); }
  };

  /** 约伯家的院子：左边是石头房子（门在 x 48–96，门框右柱在 100），右边一条路通向远处小山上大儿子的家（son 1 还在，2 塌了，0 不画） */
  const yard = (now, { c = '#c9a877', d = 'rgba(100,66,42,.18)', wall = '#d3b78c', wall2 = '#b0936a', path = '#dfc597', lit = 0, son = 1, y = 210 } = {}) => {
    ground(y, c, d, 60); if (son) { poly([[250, y + 1], [300, y - 9], [352, y - 14], [404, y - 9], [470, y + 1]], c); if (son > 1) hall(352, y - 9, 0.13, { fall: 1 }); else house(352, y - 11, 0.34, 0); S.palm(374, y - 10, 0.2, now); }
    poly([[110, 246], [150, 236], [262, 222], [330, y + 1], ...(son ? [[346, y - 12], [354, y - 12]] : [[340, y], [352, y]]), [346, y + 2], [312, 230], [250, 262], [330, 420], [40, 420]], path);
    box(-330, 84, 448, 154, wall); box(-330, 84, 448, 8, wall2); box(-338, 74, 466, 13, wall2, 2); box(-230, 22, 190, 54, wall); box(-236, 14, 202, 10, wall2, 2); box(-150, 36, 22, 26, '#4a352c', 1);
    for (let n = 0; n < 30; n++) box(-322 + RN[n + 20] * 360, 98 + RN[n + 60] * 128, 14 + RN[n] * 9, 3, 'rgba(90,64,40,.2)', 1); for (const x of [-240, -110]) { box(x, 126, 26, 30, '#4a352c', 1); box(x - 3, 156, 32, 5, wall2); }
    for (let n = 0; n < 7; n++) oval(-300 + n * 66, 98, 3.6, 3.6, '#7a5236');
    box(48, 122, 50, 116, lit ? '#e9a85c' : '#33262b'); if (lit) glow(74, 190, 80, 0.5 * lit); box(40, 116, 66, 9, '#7a5236', 1); box(41, 122, 8, 116, '#8a5f3e'); box(97, 122, 8, 116, '#8a5f3e'); box(44, 236, 60, 5, '#a08a70', 1);
    box(120, 224, 54, 6, '#8f7a62', 2); box(125, 229, 8, 10, '#7a6650'); box(160, 229, 8, 10, '#7a6650');
  };

  /** 大儿子的房子，正面加一点侧面，四个角看得见。fall 0 好好的 → 1 塌成一堆；sway 晃 */
  const COLS = 6, ROWS = 4, BW = 32, BH = 27;
  const hall = (x, y, k, { fall = 0, sway = 0, lit = 0.6 } = {}) => put(x, y, k, () => {
    const c = ['#d8bd92', '#cdb185', '#dfc79f', '#c7a97c'], f = cl(fall);
    if (f < 0.01) { g.save(); g.transform(1, 0, sway, 1, 0, 0); poly([[96, 0], [96, -108], [142, -122], [142, -16]], '#a58861'); box(-96, -108, 192, 108, '#d8bd92'); for (let n = 0; n < 26; n++) box(-92 + RN[n + 90] * 170, -100 + RN[n + 130] * 92, 14, 2.6, 'rgba(90,64,40,.2)', 1); box(-22, -74, 38, 74, lit ? '#f0b566' : '#3d2c2a'); box(-27, -80, 48, 7, '#7a5236'); for (const u of [-74, 42]) { box(u, -78, 26, 26, lit ? '#ffcf82' : '#3d2c2a', 1); box(u - 3, -52, 32, 5, '#b0936a'); } for (const u of [-98, 88]) box(u, -110, 12, 110, '#b99b70'); limb([[139, -121], [139, -17]], '#8f744f', 6); poly([[-104, -108], [102, -108], [150, -122], [-62, -122]], '#b99b70'); box(-104, -109, 206, 8, '#94774f'); poly([[102, -109], [150, -123], [150, -115], [102, -101]], '#80663f'); g.restore(); if (lit) glow(-3, -34, 80, 0.4 * lit); return; }
    for (let r = 0; r < ROWS; r++) for (let q = 0; q < COLS + 2; q++) { const i = r * (COLS + 2) + q, x0 = -80 + q * BW + (q > 5 ? -8 : 0), y0 = -13 - r * BH - (q > 5 ? 9 : 0), t = cl((f - 0.06 * (3 - r) - RN[i + 200] * 0.12) / 0.72), e = t * t, x1 = x0 * 1.12 + (RN[i + 230] - 0.5) * 46, pile = 44 * Math.exp(-(((x1 - 14) / 92) ** 2)), y1 = -7 - RN[i + 260] * pile; put(lerp(x0, x1, t), lerp(y0, y1, e), 1, () => { box(-16, -13.5, 32, 27, c[i % 4], 3 * t); if (t > 0.3) poly([[-16, 13], [16, 13], [16, 3], [-10, 7]], 'rgba(90,60,44,.3)'); }, (RN[i + 290] - 0.5) * 2.4 * t); }
    const t = cl(f * 1.2), e = t * t; for (const m of [-1, 1]) put(m * 52 + 18, lerp(-112, -34, e), 1, () => { box(-56, -6, 112, 12, '#94774f', 2); for (let n = 0; n < 4; n++) limb([[-50 + n * 28, 4], [-36 + n * 28, 15]], '#6b4530', 4.4); }, m * 0.42 * e);
    for (const [u, h, a] of [[-86, 46, -0.5], [6, 58, 0.3], [104, 44, 0.75]]) put(u, 0, 1, () => limb([[0, 0], [0, -h * 1.3]], '#6b4530', 6), a * e);
  });

  /** 天上：光在最上面，下面是云，没有地平线。gap 云开多大，看得见底下那片小山坡；front 前面那几层云另外画（影子要落到云下面时用） */
  const row = (y, h, c, o, now, sp = 74) => { for (let n = 0; n < 21; n++) { const x = -560 + n * sp + Math.sin(now * 0.12 + n + o) * 9 + o * 17, r = 40 + RN[(n * 3 + o * 40) % 600] * 26; oval(x, y + RN[(n + o * 23) % 600] * 14, r * 1.3, h * (0.7 + RN[n + o * 11] * 0.6), c); } box(-1600, y + h * 0.35, 3600, 900, c); };
  const GX = 200, GY = 236;
  const heavens = (v, now, { light = 1, gap = 0, lamb } = {}) => {
    wash(['#fff3cf', '#f3cfa8', '#a98bb8', '#5d5a9c', '#3a3f7a'], -190, 250);
    lens(v, 0.5, () => { glow(200, -120, 420, 0.9 * light, '255,246,214'); for (let n = 0; n < 9; n++) { const a = -0.62 + n * 0.155 + Math.sin(now * 0.13 + n) * 0.02; poly([[200 + a * 60, -200], [200 + a * 620 - 13, 250], [200 + a * 620 + 19, 250]], `rgba(255,244,210,${0.055 * light})`); } });
    lens(v, 0.6, () => { for (let n = 0; n < 8; n++) { const x = -330 + n * 150 + Math.sin(now * 0.1 + n) * 12; oval(x, 44 + RN[n] * 60, 88, 10, 'rgba(255,236,214,.16)'); } });
    lens(v, 1, () => { row(206, 26, '#8d86bd', 1, now); row(222, 24, '#a9a3cf', 2, now);
      if (gap > 0.12) fade(ramp(gap, 0.12, 0.42), () => { const w = 142 * gap, h = 48 * gap; g.save(); g.beginPath(); g.ellipse(GX, GY, w, h, 0, 0, TAU); g.ellipse(GX - w * 0.55, GY + h * 0.25, w * 0.6, h * 0.7, 0, 0, TAU); g.ellipse(GX + w * 0.5, GY - h * 0.2, w * 0.62, h * 0.72, 0, 0, TAU); g.clip(); lamb(); g.restore();
        for (let n = 0; n < 26; n++) { const a = (n / 26) * TAU + Math.sin(now * 0.2 + n) * 0.03, q = 1.07 + RN[n + 70] * 0.16; oval(GX + Math.cos(a) * w * q * 1.04, GY + Math.sin(a) * h * q * 1.08, (24 + RN[n + 9] * 15) * lerp(0.5, 1, gap), (10 + RN[n + 19] * 6) * lerp(0.5, 1, gap), n % 2 ? '#c9c4e2' : '#b7b1d8'); } });
    });
  };
  /** 前景的云，离镜头近 */
  const veilclouds = (v, now) => lens(v, 1.15, () => { for (let n = 0; n < 16; n++) { const x = -470 + n * 88 + Math.sin(now * 0.14 + n) * 10; if (Math.abs(x - 200) < 150) continue; oval(x, 292 + RN[n + 4] * 14, 74, 27, 'rgba(222,218,240,.9)'); } });
  /** 上帝的众子：九道静静的光，不是人形 */
  const host = (now, a = 1) => { for (let n = 0; n < 9; n++) { const x = 46 + n * 38.5, y = 130 - Math.sin((n / 8) * Math.PI) * 15, b = 1 + 0.05 * Math.sin(now * 0.8 + n * 1.3); glow(x, y, 32 * b, 0.62 * a, '255,232,176'); g.beginPath(); g.moveTo(x, y - 31 * b); g.quadraticCurveTo(x + 7.5, y - 4, x, y + 21 * b); g.quadraticCurveTo(x - 7.5, y - 4, x, y - 31 * b); g.fillStyle = `rgba(255,248,224,${0.95 * a})`; g.fill(); } };
  /** 撒旦：一团冷灰蓝的影子，边缘一直在散，没有形状 */
  const foe = (x, y, k, now, a = 1, drift = 0) => { if (a < 0.02) return; put(x, y, k, () => {
    glow(0, 0, 74, 0.5 * a, '122,150,190');
    for (let n = 0; n < 6; n++) { const q = [], s0 = n * 1.1 + 0.4; for (let i = 0; i <= 7; i++) { const u = i / 7; q.push([-14 - u * (44 + n * 7) - drift * u * 30 + Math.sin(u * 4 + now * 1.4 + s0) * 6 * u, -18 + n * 7 + Math.sin(u * 5 - now * 1.3 + s0) * 10 * u - u * 12]); } limb(q, `rgba(116,138,174,${0.26 * a})`, 7 - n * 0.7); }
    for (let n = 0; n < 34; n++) { const u = n / 33, w = now * (0.5 + RN[n + 3] * 0.7) + n * 2.1, r = lerp(9, 24, Math.sin(Math.PI * Math.min(1, u * 0.72 + 0.12))) * (0.75 + RN[n + 33] * 0.5); oval(lerp(-52, 36, u) - drift * (1 - u) * 26 + Math.sin(w) * 7, Math.sin(u * 4.4 + 0.5) * 13 - 4 + (RN[n + 63] - 0.5) * 26 + Math.cos(w * 1.2) * 6, r * 1.25, r * 0.8, n % 3 === 0 ? `rgba(126,150,186,${0.2 * a})` : n % 3 === 1 ? `rgba(66,82,118,${0.27 * a})` : `rgba(44,56,88,${0.3 * a})`, Math.sin(w * 0.6) * 0.5); }
  }); };

  /** 篱笆：围着 (x, y) 的一圈矮树，会发微光；dim 0 全亮 → 1 一段段暗完。back 1 画后半圈，0 画前半圈 */
  const RING = { x: 200, y: 214, rx: 184, ry: 58 };
  const hedge = (now, dim, back) => {
    const N = 48; for (let i = 0; i < N; i++) { const t = (i / N) * TAU, si = Math.sin(t); if (back ? si >= 0 : si < 0) continue;
      const x = RING.x + Math.cos(t) * RING.rx, y = RING.y + si * RING.ry, k = 0.78 + 0.26 * (si + 1) / 2, on = 1 - cl((dim * 1.25 - ((i * 17) % N) / N) * 5), w = 0.75 + 0.25 * Math.sin(now * 1.5 + i * 0.7);
      put(x, y, k, () => { if (on > 0.02 && i % 4 === 0) glow(0, -14, 46, 0.42 * on * w, '255,222,140'); const c = on > 0.5 ? '#6f8f5c' : '#55526a', d = on > 0.5 ? '#54744a' : '#454258'; oval(-7, -8, 11, 10, d); oval(8, -9, 11, 10.5, c); oval(0, -16, 11, 10, c); for (let m = 0; m < 4; m++) limb([[-10 + m * 7, -9 - (m % 2) * 8], [-13 + m * 8.6, -22 - (m % 2) * 7]], on > 0.5 ? '#8aa66c' : '#6a667e', 1.6); if (on > 0.02) for (let m = 0; m < 6; m++) oval(-13 + RN[i + m * 9] * 26, -24 + RN[i + m * 9 + 5] * 22, 1.7, 1.7, `rgba(255,238,176,${on * w})`); }); }
  };
  return { ...S, slow, man, dark, ground, torn, bowed, dusty, puff, ox, plough, horse, rider, dot, smoke, thread, STONE, offering, yard, hall, heavens, veilclouds, host, foe, hedge, RING, sheep, donkey, tent };
}
