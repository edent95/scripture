// 大卫的耶路撒冷（撒母耳记下 9–20 章共用）：宝座厅、王宫平顶、王宫门口、王的卧房、城门口，加上这几章反复出现的配角和家具。
// 用法：import { DAVID_FOLK, HALL, ROOF, GATE, FRONT, ROOM, davidStage } from './david-stage.js'；const S = bibleStage(K, { ...DAVID_FOLK, 自己的配角 }), D = davidStage(S);
//   先 D.hall(v, now, { time }) 画满整个背景（自己盖满，不用另画天），再 S.lens(v, 1, () => { 画人 })。人的脚底在 y = 236–244；time：'day' | 'dawn' | 'dusk' | 'night'。
// 位置写在下面几个常量里，照着站，别章的同一个地方才对得上。
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';

/** 宝座厅：王 x = seat、脚踩 y = dais，朝左坐（sit 1, seat sitH）；来的人从左边的门 door 进，在 x 60–230 说话；琴挂在 harp */
export const HALL = { floor: 236, dais: 214, seat: 326, sitH: 32, door: -62, harp: [226, 104] };
/** 平顶：人站 y = 238，矮墙的上沿在 y = wall，墙外往下是全城的屋顶；榻从 x = 40 到 150（坐处 seat sitH） */
export const ROOF = { floor: 238, wall: 198, bed: 92, sitH: 26 };
/** 城门口（从城外看）：门洞正中 x = arch；两边石凳 x = bench（seat sitH）；守望的人站在城门顶 y = top；门楼上那间屋的窗正中 upper */
export const GATE = { floor: 238, arch: 230, bench: [96, 364], sitH: 22, top: 30, upper: [230, 68] };
/** 王宫门口（从外面看）：门正中 x = door，门槛 y = sill，台阶下的平地 y = 240 */
export const FRONT = { floor: 240, door: 210, sill: 222 };
/** 卧房：床从 x = 214 到 384，床沿坐处 seat sitH，枕头在右；窗正中 window */
export const ROOM = { floor: 236, bed: 250, sitH: 34, pillow: 352, window: [92, 98] };

const Q = (base, more) => ({ ...FOLK[base], ...more });
/** 9–20 章会反复出现的配角。主角（davidking、joab、bathsheba、uriah、nathan、absalom、mephibosheth）在 bible-stage.js 的 FOLK 里 */
export const DAVID_FOLK = {
  ziba: Q('man', { hair: '#6a5a4c', beard: '#6a5a4c', cloth: '#a9743c', top: '#a9743c', shade: '#855829', sash: '#3f5a4a', wrap: '#e0cfa4', band: '#855829' }),
  abishai: Q('joab', { hair: '#3f2a1f', beard: '#3f2a1f', cloth: '#6f5a3f', top: '#6f5a3f', shade: '#54432e', sash: '#3f6f8f' }),
  ittai: Q('joab', { cloth: '#7a4a3a', top: '#7a4a3a', shade: '#5c362a', sash: '#d9b060', turban: '#c98a3c' }),
  hushai: Q('elder', { hair: '#8a8078', beard: '#8a8078', cloth: '#5f7a5a', top: '#5f7a5a', shade: '#485e44', sash: '#d9b060', wrap: '#cfd8bc', band: '#5f7a5a' }),
  ahithophel: Q('elder', { cloth: '#6a4a5f', top: '#6a4a5f', shade: '#513647', sash: '#c9a26a', wrap: '#b8a3ae', band: '#513647' }),
  zadok: Q('priestly', { ...FOLK.eli, hair: '#5a4a40', beard: '#5a4a40', wrap: '#f1ead8', band: '#3f6f9f', sash: '#3f6f9f' }),
  abiathar: Q('eli', { hair: '#8a8078', beard: '#8a8078', wrap: '#e2d6bb', band: '#8c5a34', sash: '#8c5a34', cloth: '#cbbd9c', top: '#cbbd9c', shade: '#a89a7a' }), // 和 kings-stage 同一身，年轻一点
  amnon: Q('man', { hair: '#2a1a16', beard: '#2a1a16', cloth: '#4f6f5a', top: '#4f6f5a', shade: '#3b5544', sash: '#c96a4c', edge: '#f4cf7d' }),
  tamar: Q('woman', { cloth: '#d9a24a', top: '#c2506a', shade: '#b37f30', sash: '#4f8fae', wrap: '#f0d6a0', band: '#c2506a', edge: '#f4cf7d' }),
  shimei: Q('man2', { hair: '#5a4636', beard: '#5a4636', cloth: '#7f6f52', top: '#7f6f52', shade: '#61543c', sash: '#4a3a30', wrap: undefined }),
  barzillai: Q('elder', { cloth: '#8a6f8f', top: '#8a6f8f', shade: '#6b546f', sash: '#e0c07a', wrap: '#e6e0d4', band: '#6b546f' }),
  guard: Q('soldier', { cloth: '#4f6a86', top: '#4f6a86', shade: '#3a5068', sash: '#c9a26a', turban: '#a8843f', beard: '#1d1518' }),
  runner: Q('servant', { cloth: '#d2a75f', top: '#d2a75f', shade: '#a98240', sash: '#8c3a34' }),
  maid: Q('woman', { cloth: '#8fa9a0', top: '#8fa9a0', shade: '#6c867d', sash: '#f0d9a0', wrap: '#dfe6dc', band: '#6c867d' }),
};

/** 各个时辰的光：红绿蓝各乘多少 */
const TONE = { dawn: [1, 0.88, 0.84], dusk: [0.88, 0.64, 0.62], night: [0.32, 0.36, 0.6] };
const SUN = { day: [330, 44, 15], dawn: [330, 128, 17], dusk: [80, 128, 19], night: [320, 26, 10] };
const HILLS = { day: ['#a9b596', '#8c9f78'], dawn: ['#a8909a', '#8c7f7c'], dusk: ['#7f4d68', '#64405f'], night: ['#28305a', '#20274b'] };

export function davidStage(S) {
  const { poly, limb, box, oval, glow, put, lens, oil } = S;
  const GOLD = '#f0b451', CEDAR = '#8f5634', CEDAR2 = '#6d3f27', STONE = '#dcc7a0', STONE2 = '#bfa67c';
  /** 按时辰给布景上色：D.tone('night')('#dcc7a0') */
  const tone = (time) => { const m = TONE[time]; return (hex) => (m ? `rgb(${m.map((k, i) => Math.round(parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) * k)).join(',')})` : hex); };
  const span = (v, d, step, f) => { const k = 1 + (v.z - 1) * d, c = 200 + (v.cx - 200) * d, h = 700 / Math.max(0.3, k) + step; for (let n = Math.floor((c - h) / step); n <= (c + h) / step; n++) f(n * step, n); };
  const odd = (n) => ((n % 2) + 2) % 2, ri = (n) => ((n % 500) + 500) % 500;
  /** 凿平的大石块砌的墙，画在 y0 到 y1 */
  const ashlar = (v, y0, y1, h, c) => { for (let y = y0, r = 0; y < y1 - 2; y += h, r++) span(v, 1, h * 2.3, (x, n) => { if (RN[ri(n * 7 + r * 31)] > 0.45) box(x + odd(r) * h * 1.1 + 2, y + 2, h * 2.3 - 4, Math.min(h, y1 - y) - 4, c, 3); }); };
  /** 香柏木柱：柱头两边各一个卷，底在 (x, y)，高 h */
  const column = (x, y, h, w, t) => { box(x - w / 2, y - h + 22, w, h - 28, t(CEDAR)); box(x + w * 0.12, y - h + 22, w * 0.38, h - 28, t(CEDAR2)); box(x - w * 0.8, y - 8, w * 1.6, 8, t(STONE2), 2); box(x - w * 0.62, y - h + 22, w * 1.24, 5, t(GOLD), 1); poly([[x - w * 0.5, y - h + 23], [x - w * 1.05, y - h + 8], [x + w * 1.05, y - h + 8], [x + w * 0.5, y - h + 23]], t(STONE)); for (const e of [-1, 1]) { oval(x + e * w * 0.86, y - h + 13, w * 0.38, w * 0.38, t(STONE)); oval(x + e * w * 0.86, y - h + 13, w * 0.17, w * 0.17, t(STONE2)); } box(x - w * 1.15, y - h, w * 2.3, 9, t(STONE2), 1); };
  /** 墙垛 */
  const merlons = (x0, x1, y, k, c) => { for (let x = x0; x < x1 - 6 * k; x += 20 * k) box(x, y - 12 * k, 12 * k, 13 * k, c, 1); };
  /** 从高处看见的一座平顶房子：正面 + 顶上亮的一片；底边中点 (x, y)。lit 窗里有灯 */
  const block = (x, y, k, { w = 44, h = 34, lit = 0, t = (c) => c, c = '#d9c094' } = {}) => put(x, y, k, () => {
    box(-w / 2, -h, w, h, t(c)); poly([[w / 2, 0], [w / 2, -h], [w / 2 + 9, -h - 10], [w / 2 + 9, -10]], t('#a98d63')); poly([[-w / 2, -h], [w / 2, -h], [w / 2 + 9, -h - 10], [-w / 2 + 9, -h - 10]], t('#c7ab7d')); limb([[-w / 2, -h], [-w / 2 + 9, -h - 10], [w / 2 + 9, -h - 10], [w / 2, -h], [-w / 2, -h]], t('#efdfbd'), 2.2);
    box(-w * 0.28, -h + 9, 8, 10, lit ? '#ffcf82' : t('#6a4f3a'), 1); if (lit) glow(-w * 0.28 + 4, -h + 14, 26, 0.45 * lit);
  });
  /** 城里的屋顶，一排排往下。画在 lens 里；y 是最近一排的底。lit：夜里亮灯的多少 0–1 */
  const town = (v, y, { time = 'day', lit = time === 'night' ? 0.4 : time === 'dusk' ? 0.25 : 0, d = 0.6 } = {}) => { const t = tone(time);
    for (const [r, dy, k, st] of [[0, -34, 0.55, 34], [1, -18, 0.72, 44], [2, 0, 0.95, 56]]) { box(-1600, y + dy - 6, 3600, 400, t(['#b79f78', '#a98f68', '#97805c'][r])); span(v, d, st, (x, n) => { const q = ri(n * 13 + r * 71); if (RN[q] < 0.12) { if (r) { limb([[x, y + dy], [x, y + dy - 26 * k]], t('#5d4636'), 3); oval(x, y + dy - 34 * k, 9 * k, 17 * k, t('#4f7a56')); } return; } block(x + (RN[q + 1] - 0.5) * 12, y + dy + RN[q + 2] * 5, k * (0.9 + RN[q + 3] * 0.25), { w: 38 + RN[q + 4] * 16, h: 26 + RN[q + 5] * 16, t, lit: RN[q + 6] < lit ? 1 : 0, c: ['#d9c094', '#d0b487', '#e0caa0'][Math.floor(RN[q + 7] * 3)] }); }); } };
  /** 窗：看得见外面的天和远山。左上角 (x, y) */
  const casement = (x, y, w, h, time) => { const t = tone(time); box(x - 6, y - 6, w + 12, h + 12, t(STONE2), 3); box(x, y, w, h, { day: '#a8d0dc', dawn: '#f3c49a', dusk: '#d9785a', night: '#1c2654' }[time], 2); if (time === 'night') for (let n = 0; n < 6; n++) oval(x + 4 + RN[n + 40] * (w - 8), y + 4 + RN[n + 60] * h * 0.5, 1, 1, '#f1ecd8'); poly([[x, y + h], [x, y + h * 0.72], [x + w * 0.3, y + h * 0.6], [x + w * 0.62, y + h * 0.74], [x + w, y + h * 0.64], [x + w, y + h]], HILLS[time][1]); const n = Math.max(3, Math.round(w / 11)); for (let q = 0; q < n; q++) { const px = x + (q + 0.5) * (w / n); limb([[px, y + h * 0.74], [px, y + h]], t(STONE), 3); oval(px, y + h * 0.8, 2.8, 2.2, t(STONE)); } box(x - 2, y + h * 0.7, w + 4, 4, t(STONE), 1); };
  /** 把 casement 的那扇窗换成看得见近处东西的窗：同样的左上角和宽高，view 画窗外，会裁在窗框里；g 是画布（画在 lens 里） */
  const outlook = (g, x, y, w, h, time, view) => { box(x, y, w, h, { day: '#a8d0dc', dawn: '#f3c49a', dusk: '#d9785a', night: '#1c2654' }[time], 2); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); view(); g.restore(); box(x - 6, y + h, w + 12, 6, tone(time)(STONE2), 2); };
  /** 小竖琴（大卫的琴），底边中点 (x, y) */
  const harp = (x, y, k = 1, rot = 0) => put(x, y, k, () => { limb([[-14, 0], [-20, -34]], '#a8703c', 4.4); limb([[14, 0], [22, -36]], '#a8703c', 4.4); limb([[-23, -34], [25, -37]], '#d9a55a', 3.6); poly([[-17, 2], [17, 2], [14, -9], [-14, -9]], '#7a4a2c'); for (let n = 0; n < 6; n++) limb([[-10 + n * 4, -9], [-14 + n * 6, -35]], '#f7ecd0', 0.9); }, rot);

  /** 宝座。(x, y) 是台面上座位正中，朝左 */
  const throne = (x, y, t = (c) => c) => { box(x + 13, y - 112, 12, 112, t(CEDAR), 3); poly([[x + 10, y - 110], [x + 19, y - 124], [x + 28, y - 110]], t(GOLD)); box(x + 13, y - 104, 4, 70, t('#f0e2c0'), 1); box(x - 20, y - 30, 42, 30, t(CEDAR), 2); box(x - 16, y - 24, 30, 5, t('#f0e2c0'), 1); box(x - 16, y - 14, 30, 5, t('#f0e2c0'), 1); box(x - 22, y - 35, 46, 7, t('#a83f4c'), 3); };
  /** 王的长桌。左上角起 x，宽 w，脚在 y；桌面在 y - 36。cloth 桌布垂到地（坐着的人的脚看不见） */
  const table = (x, y, w, { cloth = 1, food = 1, t = (c) => c } = {}) => { if (cloth) { poly([[x + 2, y - 32], [x + w - 2, y - 32], [x + w + 3, y], [x - 3, y]], t('#ead9b4')); for (let q = x + 14; q < x + w - 8; q += 24) limb([[q, y - 28], [q - 1, y - 2]], t('#cdb98e'), 2); limb([[x - 3, y - 4], [x + w + 3, y - 4]], t('#a83f4c'), 3); } else for (const q of [x + 8, x + w - 14]) box(q, y - 30, 7, 30, t(CEDAR2), 1); box(x - 6, y - 38, w + 12, 7, t(CEDAR), 3); if (food) for (let q = x + 22, n = 0; q < x + w - 14; q += 42, n++) { oval(q, y - 39, 14, 3, t('#f0e2c0')); if (n % 3 === 1) for (const u of [-6, 0, 6]) oval(q + u, y - 43, 4, 4, t('#7a3f6a')); else for (const u of [-6, 1, 7]) oval(q + u, y - 42, 5, 3.4, t(n % 3 ? '#a8703c' : '#d99a4a')); cup(q + 21, y - 38, 1, t); } };
  const cup = (x, y, k = 1, t = (c) => c) => put(x, y, k, () => { poly([[-5, -13], [5, -13], [3, -4], [-3, -4]], t('#e0a84a')); limb([[0, -4], [0, -1]], t('#e0a84a'), 2); limb([[-4, 0], [4, 0]], t('#e0a84a'), 2); });
  /** 凳子：人坐 seat 24 */
  const stool = (x, y, t = (c) => c) => { box(x - 15, y - 24, 30, 5, t(CEDAR), 2); for (const q of [-11, 8]) box(x + q, y - 20, 4, 20, t(CEDAR2)); };
  /** 立着的灯台，底 (x, y)，高 h */
  const lampstand = (x, y, h, now, on = 1) => { limb([[x, y - 2], [x, y - h]], '#a8843f', 3); limb([[x - 9, y], [x, y - 7], [x + 9, y]], '#a8843f', 3); oil(x, y - h, 0.9, now, on); };

  /** 宝座厅。seat 0 = 不摆宝座台（摆桌子用）；door 门开多少；lamps 点灯 */
  function hall(v, now, { time = 'day', seat = 1, door = 1, lamps = time === 'night' || time === 'dusk' ? 1 : 0, rug = 1 } = {}) {
    const t = tone(time);
    lens(v, 1, () => {
      box(-1600, -900, 3600, 1140, t('#d9c39b')); ashlar(v, 30, 236, 34, t('#e2cfab')); box(-1600, 168, 3600, 68, t('#c4a97e')); span(v, 1, 46, (x) => box(x + 3, 176, 40, 54, t('#b99c70'), 2)); box(-1600, 164, 3600, 5, t(CEDAR));
      box(-1600, -900, 3600, 922, t('#4c2f26')); box(-1600, 8, 3600, 16, t(CEDAR)); span(v, 1, 44, (x) => { box(x, 10, 13, 12, t('#b9774a'), 1); box(x, -900, 10, 906, t('#5d3a2c')); }); box(-1600, 24, 3600, 4, t(GOLD));
      box(-1600, 236, 3600, 1100, t('#b59a78')); box(-1600, 236, 3600, 3, t('#7d6248')); span(v, 1, 88, (x) => limb([[x, 239], [(x - 200) * 1.8 + 200, 360]], t('#9c8262'), 1.4)); for (const q of [262, 300]) limb([[-1600, q], [2000, q]], t('#9c8262'), 1.4);
      for (const x of [-360, -230, 34, 118, 468, 620, 760]) casement(x, 66, 48, 56, time);
      // 门
      box(-98, 92, 72, 146, t(CEDAR2), 3); box(-90, 100, 56, 138, time === 'night' ? '#1c2654' : time === 'dusk' ? '#e08a5a' : '#f7e6b8'); if (time !== 'night') poly([[-90, 238], [-34, 238], [30, 290], [-70, 290]], 'rgba(255,240,190,.22)'); if (door < 1) box(-90, 100, 56 * (1 - door), 138, t(CEDAR));
      for (const x of [-150, 6, 186, 432, 580]) column(x, 238, 214, 17, t);
      if (rug) { poly([[-60, 244], [300, 244], [306, 256], [-74, 256]], t('#7a3a44')); for (const q of [245.5, 254.5]) limb([[-68, q], [302, q]], t(GOLD), 1.6); }
      if (seat) {
        poly([[268, 30], [388, 30], [384, 178], [272, 178]], t('#7d3a5c')); for (let n = 0; n < 6; n++) limb([[280 + n * 19, 32], [281 + n * 18.6, 176]], t('#66294a'), 3); limb([[272, 178], [384, 178]], t(GOLD), 3); for (let n = 0; n < 12; n++) limb([[276 + n * 9.6, 179], [276 + n * 9.6, 185]], t(GOLD), 1.6);
        box(262, 226, 152, 12, t(STONE2), 1); box(276, 214, 138, 13, t(STONE), 1); limb([[262, 226], [414, 226]], t('#a58a60'), 1.6); limb([[276, 214], [414, 214]], t(GOLD), 2);
        throne(HALL.seat, 214, t); limb([[226, 72], [226, 78]], t(CEDAR2), 3); harp(HALL.harp[0], 108, 0.92, 0.1);
      }
      if (lamps) for (const x of [96, 250, 420]) lampstand(x - (x === 250 ? 0 : 0), 238, 92, now);
    });
  }

  /** 平顶。couch 摆不摆榻；lit 城里亮灯的多少。wall 0 = 不画矮墙，只看城；sky 0 = 天已经自己画好了 */
  function roof(v, now, { time = 'dusk', couch = 0, lit, wall = 1, sky = 1 } = {}) {
    const t = tone(time); if (sky) S.sky(time, v, now, { sun: SUN[time], hills: HILLS[time], y: 164 });
    lens(v, 0.6, () => town(v, 214, { time, lit }));
    if (wall) lens(v, 1, () => {
      box(-1600, 234, 3600, 1100, t('#cdb48a')); for (const q of [252, 282]) limb([[-1600, q], [2000, q]], t('#b89d72'), 1.4); span(v, 1, 96, (x) => limb([[x, 236], [(x - 200) * 1.7 + 200, 340]], t('#b89d72'), 1.4));
      box(-1600, ROOF.wall, 3600, 38, t('#d9c197')); box(-1600, ROOF.wall - 5, 3600, 7, t('#efddb6'), 1); span(v, 1, 40, (x, n) => { box(x + 4, 208 + odd(n) * 10, 24, 5, t('#c2a679'), 2); }); limb([[-1600, 236], [2000, 236]], t('#a58a60'), 2);
      if (couch) { box(40, 212, 112, 8, t(CEDAR), 2); for (const q of [44, 142]) box(q, 218, 6, 22, t(CEDAR2), 1); box(38, 204, 116, 9, t('#3f6f9f'), 4); box(40, 192, 26, 14, t('#ead9b4'), 6); }
    });
  }

  /** 城门口（从城外看）。open 门开多少；upper 门楼那间屋点灯；c、d 换城墙颜色就是别的城 */
  function gate(v, now, { time = 'day', open = 1, upper = 0, c = STONE, d = STONE2, inside = 1 } = {}) {
    const t = tone(time); S.sky(time, v, now, { sun: SUN[time], hills: HILLS[time], y: 196 });
    lens(v, 1, () => {
      box(-1600, 90, 3600, 160, t(c)); merlons(-1600, 1900, 92, 1.2, t(c)); ashlar(v, 100, 236, 27, t(d)); box(-1600, 86, 3600, 5, t(d));
      // 门洞：里面是街
      if (inside) { box(186, 112, 88, 128, time === 'night' ? '#141a38' : time === 'dusk' ? '#d98a62' : time === 'dawn' ? '#f0c8a0' : '#cfe0d8'); box(186, 210, 88, 30, t('#b89d72')); for (const [x, k, li] of [[206, 0.95, 1], [246, 1.15, 0], [230, 0.7, 0]]) block(x, 216, k, { t, lit: time === 'night' || time === 'dusk' ? li : 0 }); }
      if (open < 1) for (const e of [-1, 1]) { const w = 44 * (1 - open); box(e < 0 ? 186 : 274 - w, 112, w, 128, t(CEDAR)); for (const q of [134, 172, 212]) box(e < 0 ? 186 : 274 - w, q, w, 5, t('#a8843f')); }
      // 两座门楼、中间的楼房
      box(176, 30, 108, 84, t(c)); box(176, 104, 108, 10, t(CEDAR2)); box(170, 26, 120, 7, t(d)); merlons(172, 288, 28, 1, t(c)); const [ux, uy] = GATE.upper; box(ux - 15, uy - 17, 30, 34, upper ? '#ffcf82' : t('#5a4334'), 3); limb([[ux, uy - 16], [ux, uy + 16]], t(CEDAR2), 2.4); if (upper) glow(ux, uy, 70, 0.6 * upper);
      for (const x of [130, 276]) { box(x, 14, 54, 226, t(c)); box(x + 36, 14, 18, 226, t(d)); for (let r = 0; r < 8; r++) box(x + 5 + odd(r) * 12, 34 + r * 25, 17, 8, t(d), 2); merlons(x - 3, x + 60, 12, 1.05, t(c)); box(x - 4, 10, 62, 6, t(d)); box(x + 15, 50, 7, 22, t('#5a4334'), 1); }
      // 地、路、石凳
      box(-1600, 236, 3600, 1100, t('#c8ac7c')); poly([[186, 236], [274, 236], [420, 420], [40, 420]], t('#dcc594')); for (let n = 0; n < 26; n++) box(-300 + RN[n] * 1100, 244 + RN[n + 30] * 60, 10, 2, t('#ab8f62'), 1);
      for (const x of GATE.bench) { box(x - 24, 238 - 22, 48, 7, t('#efddb6'), 2); box(x - 19, 222, 9, 17, t(d)); box(x + 10, 222, 9, 17, t(d)); }
    });
  }

  /** 王宫门口（从外面看）。open 门开多少，里面有光 */
  function front(v, now, { time = 'day', open = 0 } = {}) {
    const t = tone(time), dark = time === 'night' || time === 'dusk'; S.sky(time, v, now, { sun: SUN[time], hills: HILLS[time], y: 190 });
    lens(v, 0.6, () => town(v, 226, { time }));
    lens(v, 1, () => {
      box(20, 34, 390, 206, t(STONE)); for (let r = 0; r < 6; r++) for (let n = 0; n < 6; n++) if (RN[r * 9 + n + 90] > 0.4) box(24 + n * 64 + odd(r) * 24, 48 + r * 31, 52, 25, t('#e6d5b2'), 3); box(12, 26, 406, 12, t(CEDAR)); for (let n = 0; n < 14; n++) box(18 + n * 29, 28, 11, 8, t('#b9774a'), 1); merlons(14, 416, 26, 1, t(STONE));
      for (const x of [58, 322]) { box(x, 78, 38, 48, t(STONE2), 2); box(x + 5, 83, 28, 43, dark ? '#ffcf82' : t('#5a4334'), 1); for (const q of [12, 19, 26]) limb([[x + q, 84], [x + q, 125]], t(CEDAR2), 2); if (dark) glow(x + 19, 104, 44, 0.4); }
      box(168, 86, 84, 140, t(CEDAR2), 2); box(176, 94, 68, 130, dark ? '#ffcf82' : '#7a5a40'); if (dark && open > 0.05) glow(210, 160, 110, 0.5 * open); for (const e of [-1, 1]) { const w = 34 * (1 - open * 0.8); box(e < 0 ? 176 : 244 - w, 94, w, 130, t(CEDAR)); for (const q of [112, 150, 190]) box(e < 0 ? 176 : 244 - w, q, w, 4, t('#c9a04a')); }
      for (const x of [146, 274]) column(x, 224, 158, 15, t); box(118, 60, 184, 10, t(CEDAR), 1);
      box(-1600, 238, 3600, 1100, t('#c2a878')); for (const [x, y, w, c] of [[130, 222, 160, STONE], [118, 230, 184, '#cdb48a'], [106, 238, 208, STONE2]]) box(x, y, w, 9, t(c), 1); for (let n = 0; n < 22; n++) box(-300 + RN[n] * 1100, 254 + RN[n + 30] * 50, 16, 2, t('#a58a5e'), 1);
      if (dark) for (const x of [128, 292]) { limb([[x, 222], [x, 168]], '#5a3d2c', 3); S.blaze(x, 170, 9, 18, now); }
    });
  }

  /** 王的卧房。lamp 灯亮不亮；bed 0 = 不摆床（换成别人的房间） */
  function chamber(v, now, { time = 'night', lamp = time === 'night' || time === 'dusk' ? 1 : 0, bed = 1 } = {}) {
    const t = tone(time);
    lens(v, 1, () => {
      box(-1600, -900, 3600, 1140, t('#cfae8a')); ashlar(v, 40, 230, 38, t('#d8bb98')); box(-1600, -900, 3600, 920, t('#4c2f26')); box(-1600, 16, 3600, 12, t(CEDAR)); span(v, 1, 56, (x) => box(x, 18, 12, 8, t('#b9774a'), 1)); box(-1600, 196, 3600, 40, t('#a8805c')); box(-1600, 193, 3600, 4, t(GOLD));
      box(-1600, 236, 3600, 1100, t('#8f6a4c')); box(-1600, 236, 3600, 3, t('#5f4432')); for (const q of [256, 286]) limb([[-1600, q], [2000, q]], t('#7a583e'), 1.4);
      casement(60, 64, 64, 68, time); if (time !== 'night') poly([[60, 132], [124, 132], [220, 262], [110, 262]], 'rgba(255,240,200,.16)');
      for (const x of [-120, 176, 440]) column(x, 238, 212, 15, t);
      poly([[214, 26], [404, 26], [400, 150], [388, 176], [226, 176], [218, 150]], t('#3f5f86')); for (let n = 0; n < 9; n++) limb([[226 + n * 21, 30], [228 + n * 20, 172]], t('#33506f'), 3); limb([[226, 176], [388, 176]], t(GOLD), 3);
      poly([[30, 246], [330, 246], [352, 266], [12, 266]], t('#8f3f4a')); limb([[22, 256], [340, 256]], t(GOLD), 2);
      box(-60, 204, 58, 34, t(CEDAR), 3); box(-62, 200, 62, 8, t(CEDAR2), 2); box(-34, 212, 8, 9, t(GOLD), 1); S.jar(24, 238, 0.95, t('#c2713f'));
      if (bed) { box(214, 204, 172, 10, t(CEDAR), 2); for (const q of [218, 374]) box(q, 212, 8, 28, t(CEDAR2), 1); box(382, 158, 10, 80, t(CEDAR), 3); box(212, 196, 172, 10, t('#ead9b4'), 4); poly([[212, 200], [326, 200], [322, 224], [214, 224]], t('#5f7fae')); limb([[214, 223], [322, 223]], t(GOLD), 2.4); box(336, 184, 44, 16, t('#f3e8cf'), 7); }
      if (lamp) { glow(170, 130, 210, 0.32, '255,190,110'); lampstand(170, 240, 96, now, lamp); }
    });
  }
  return { tone, outlook, hall, roof, gate, front, chamber, town, block, column, casement, harp, throne, table, cup, stool, lampstand, merlons };
}
