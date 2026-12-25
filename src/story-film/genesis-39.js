// 《创世记》第 39 章，「讲成故事」的写法：约瑟被卖到埃及，一样一样被交在他手里；他说了不，衣服落在女主人手里，他又到了底下。
// 演员在 people.js，布景在 bible-stage.js；波提乏的家在 egyptHouse，第 39、40 章各抄一份；监牢、法老的大殿、彩衣在 egypt-stage.js，和后面几章共用。p 里的 cx、cy、z 是镜头。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BROTHERS, EGYPT_FOLK, egyptStage } from './egypt-stage.js';
import { RN, chain } from './people.js';

// ── 第 39、40 章一样的一段：埃及的人和房子（两章各抄一份，改一边记得改另一边）──
const E1 = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: null, edge: '#f0b451', cloth, shade, sash, gown: 1, ...more });
/** josephp 是没有外衣的约瑟：里面还是那件青绿的，下身是粗麻布 */
const EGYPTIANS = {
  ...BROTHERS,
  josephp: EGYPT_FOLK.josephp, trader: E1('#a56b45', '#1d1518', '#b5562f', '#8f4022', '#e9c98a', { top: '#b5562f', beard: '#1d1518', turban: '#e6d3a6' }),
  guard: EGYPT_FOLK.guard, maid: E1('#a26a44', '#17131a', '#e3cfa4', '#c2ab7c', '#b5533c', { top: '#e3cfa4' }), cook: E1('#94603d', '#17131a', '#e9dfc8', '#c9bd9f', '#5f8f7a', { gown: 0 }), old: E1('#a56d47', '#d8d0c4', '#8f8474', '#726857', '#5a4c3e', { top: '#8f8474', beard: '#d8d0c4', edge: '#a89a84' }), jail: E1('#96603c', '#4a4048', '#8c6a4a', '#6c5038', '#d9b060', { top: '#8c6a4a', beard: '#4a4048' }),
  con: E1('#a26a44', '#2a1c1a', '#94866c', '#776a53', '#5a4636', { top: '#94866c', edge: '#a89a84' }), con2: E1('#9a623f', '#1d1518', '#7d8478', '#626a5e', '#4a4a3e', { gown: 0, top: '#7d8478', edge: '#9aa090' }),
  cup: EGYPT_FOLK.cupman, baker: EGYPT_FOLK.baker,
};
const egyptHouse = (K, S, E) => {
  const { g } = K, { poly, limb, box, oval, glow, fade, put, wash, lens, jar } = S;
  /** 砌的石墙缝：一条路径画完 */
  const bricks = (x0, x1, y0, y1, w, h, c, lw = 1.6) => { g.beginPath(); for (let y = y0, r = 0; y <= y1; y += h, r++) { g.moveTo(x0, y); g.lineTo(x1, y); for (let x = x0 + (r % 2) * w * 0.5; x < x1; x += w) { g.moveTo(x, y); g.lineTo(x, Math.min(y1, y + h)); } } g.strokeStyle = c; g.lineWidth = lw; g.stroke(); };
  /** 墙上的一条花边：三角一个挨一个，上下两道线 */
  const frieze = (y, h, base, c1, c2, x0 = -720, x1 = 1120) => { box(x0 - 900, y, x1 - x0 + 1800, h, base); for (const [c, o] of [[c1, 0], [c2, 1]]) { g.beginPath(); for (let x = x0, n = 0; x < x1; x += h, n++) if (n % 2 === o) { g.moveTo(x, y + h - 3); g.lineTo(x + h / 2, y + 4); g.lineTo(x + h, y + h - 3); g.closePath(); } g.fillStyle = c; g.fill(); } box(x0 - 900, y - 3, x1 - x0 + 1800, 3, c1); box(x0 - 900, y + h, x1 - x0 + 1800, 3, c1); };
  /** 柱子：柱头像一朵张开的纸莎草 */
  const column = (x, y0, y1, c = '#c9563f', d = '#a8432f') => { poly([[x - 13, y0], [x + 13, y0], [x + 15, y1], [x - 15, y1]], c); poly([[x + 3, y0], [x + 13, y0], [x + 15, y1], [x + 4, y1]], d); box(x - 19, y1 - 9, 38, 9, '#e8d9b4'); for (const [y, q] of [[y0 + 4, '#e8b65a'], [y0 + 11, '#2f7f8a'], [y0 + 18, '#e8b65a']]) box(x - 13.5, y, 27, 5, q); g.beginPath(); g.moveTo(x - 13, y0); g.quadraticCurveTo(x - 16, y0 - 22, x - 30, y0 - 32); g.lineTo(x + 30, y0 - 32); g.quadraticCurveTo(x + 16, y0 - 22, x + 13, y0); g.closePath(); g.fillStyle = '#3f8f8a'; g.fill(); for (const u of [-18, -7, 7, 18]) limb([[x + u * 0.5, y0 - 3], [x + u, y0 - 30]], '#e8d08a', 2); box(x - 22, y0 - 42, 44, 11, '#e8d9b4'); };
  /** 椅子：坐面离地 30，靠背在后面；face 朝哪边 */
  const chair = (x, y, k = 1, face = 1, c = '#8a5a34') => put(x, y, k, () => { for (const u of [-19, 15]) limb([[u, -28], [u + 2, -12], [u - 2, 0]], '#6b4226', 5); box(-23, -31, 44, 6, c, 2); poly([[-23, -29], [-31, -78], [-24, -80], [-15, -29]], c); limb([[-28, -76], [-20, -34]], '#f0b451', 2); box(-20, -36, 38, 6, '#c9563f', 3); }, 0, face);
  const table = (x, y, k = 1) => put(x, y, k, () => { box(-30, -34, 60, 5, '#a8743f', 2); limb([[-24, -30], [-27, 0]], '#7d5330', 4); limb([[24, -30], [27, 0]], '#7d5330', 4); limb([[-25, -14], [25, -14]], '#7d5330', 3); });
  const loaf = (x, y, k = 1, c = '#d99a4e') => put(x, y, k, () => { g.beginPath(); g.moveTo(-11, 0); g.quadraticCurveTo(-11, -11, 0, -11); g.quadraticCurveTo(11, -11, 11, 0); g.closePath(); g.fillStyle = c; g.fill(); for (const u of [-5, 0, 5]) limb([[u - 1, -7], [u + 1, -3]], '#a8672c', 1.4); });
  /** 约瑟那件管家的衣服：提在手里，从 (x, y) 垂下来 */
  const drape = (x, y, k = 1, now = 0, blow = 0) => put(x, y, k, () => { const w = Math.sin(now * 2) * 1.6 + blow * 16; g.beginPath(); g.moveTo(-5, -3); g.lineTo(6, -3); g.quadraticCurveTo(20, 18, 21 + w, 58); g.lineTo(-15 + w, 62); g.quadraticCurveTo(-14, 22, -5, -3); g.fillStyle = '#e9b44c'; g.fill(); poly([[-1, 4], [4 + w, 60], [-8 + w, 61], [-4, 6]], '#c79231'); poly([[5, 4], [16 + w, 58], [10 + w, 59]], '#c79231'); limb([[-15 + w, 61], [21 + w, 57]], '#fbe6b0', 3); limb([[-9, 20], [13, 19]], '#c2413c', 4); });
  /** 同一件衣服，叠着放，底在 (x, y) */
  const folded = (x, y, k = 1) => put(x, y, k, () => { poly([[-24, 0], [-26, -7], [-18, -14], [16, -15], [26, -8], [24, 0]], '#e9b44c'); poly([[-24, 0], [-26, -7], [26, -8], [24, 0]], '#c79231'); limb([[-25, -7], [25, -8]], '#fbe6b0', 2.4); poly([[10, -1], [16, 13], [24, 11], [21, -2]], '#e9b44c'); limb([[16, 13], [24, 11]], '#fbe6b0', 2.4); limb([[-14, -14], [-12, -1]], '#c2413c', 4); });
  const spear = (x, y, h = 128) => { limb([[x, y], [x, y - h]], '#a8743f', 3); poly([[x - 5, y - h], [x, y - h - 17], [x + 5, y - h]], '#d9a45a'); };
  /** 大房子的外面：白墙，彩门，平顶，两根柱子的门廊 */
  const villa = (x, y, k = 1, lit = 0) => put(x, y, k, () => { box(-120, -92, 240, 92, '#f3e8d0'); box(40, -92, 80, 92, '#dccdac'); box(-126, -100, 252, 9, '#c9563f'); box(-60, -128, 110, 30, '#f3e8d0'); box(-64, -134, 118, 7, '#c9563f'); for (let n = 0; n < 12; n++) poly([[-118 + n * 20, -80], [-108 + n * 20, -88], [-98 + n * 20, -80]], n % 2 ? '#2f7f8a' : '#e0a040'); for (const u of [-96, -70, 70, 96]) box(u - 7, -62, 14, 16, lit ? '#ffcf82' : '#5a4436', 1); for (const u of [-34, 8]) box(u, -118, 13, 14, lit ? '#ffcf82' : '#5a4436', 1); box(-36, -72, 72, 7, '#c9563f'); for (const u of [-30, 30]) box(u - 4, -66, 8, 66, '#3f8f8a'); box(-15, -54, 30, 54, lit ? '#ffcf82' : '#6b4226', 1); limb([[-15, -27], [15, -27]], '#e0a040', 2); if (lit) glow(0, -26, 70, 0.5 * lit); });
  const lotus = (x, y, k = 1) => put(x, y, k, () => { for (const [u, c] of [[-0.8, '#e7a0b4'], [0.8, '#e7a0b4'], [-0.4, '#f3c3cf'], [0.4, '#f3c3cf'], [0, '#fbdfe5']]) put(0, 0, 1, () => poly([[0, 0], [-4, -9], [0, -17], [4, -9]], c), u); });
  /** 门的木板，从 (x, y0) 到 y1 */
  const planks = (x, y0, w, h) => { box(x, y0, w, h, '#6b4530'); for (let n = 1; n < 4; n++) limb([[x + (w * n) / 4, y0 + 1], [x + (w * n) / 4, y0 + h - 1]], '#4a2f22', 2); for (const u of [0.2, 0.75]) box(x, y0 + h * u, w, 7, '#8a7a5a'); };
  /** 监牢在 egypt-stage.js；day 0 夜 1 日，open 门开几成，feet 门外有人，marks 墙上划了几道 */
  const { STEP, prison } = E, cell = (now, { day = 1, open = 0, feet = 0, marks = 0 } = {}) => prison(now, { sun: day, door: open, feet, marks });
  /** 夜色或昏暗盖一层 */
  const dim = (a, c = '12,8,30') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1700, -1000, 3900, 2300); } };
  const mat = (x, y, w = 92) => { oval(x, y, w * 0.55, 6, '#a88a58'); for (let n = -3; n <= 3; n++) limb([[x + n * w * 0.13, y - 4], [x + n * w * 0.13 + 4, y + 4]], '#86693f', 1.6); };
  return { bricks, frieze, column, chair, table, loaf, drape, folded, spear, villa, lotus, planks, STEP, cell, dim, mat, jar };
};
// ── 一样的一段到这里 ──

const START = {
  road: { cx: 60, cy: 150, z: 1.15, go: 0 }, market: { cx: 200, cy: 150, z: 1, pot: 0, give: 0 },
  quarters: { cx: 200, cy: 170, z: 1.3, light: 0 },
  works: { cx: 90, cy: 160, z: 1.3 }, watch: { cx: 200, cy: 150, z: 1.1 },
  hall: { cx: 200, cy: 150, z: 0.85 }, dinner: { cx: 190, cy: 160, z: 1.3 }, estate: { cx: 120, cy: 150, z: 0.95 },
  store: { cx: 200, cy: 160, z: 1.1 }, days: { cx: 40, cy: 158, z: 1.2 }, detour: { cx: 200, cy: 150, z: 0.95 },
  room: { cx: 240, cy: 155, z: 1.1, x: 330 }, late: { cx: 150, cy: 160, z: 1.2, sun: 0 },
  run: { cx: 60, cy: 150, z: 1.1, x: -40 }, robe: { cx: 200, cy: 155, z: 1.1 },
  led: { cx: 120, cy: 150, z: 1, x: 120 }, pit: { cx: 200, cy: 110, z: 0.95 },
  jail: { cx: 330, cy: 130, z: 1, x: 420, shut: 0 }, dark: { cx: 180, cy: 170, z: 1.4, light: 0 }, day: { cx: 180, cy: 160, z: 1.2 }, door: { cx: 380, cy: 120, z: 1.2, feet: 0 },
};
export const BEATS = chain(START, [
  ['走到了沙漠的尽头', 'road', 8, { cx: 90, cy: 150, z: 0.9, go: 0.3 }],
  ['他还不到二十岁', 'road', 6, { cx: 44, cy: 168, z: 1.9, go: 0.42 }],
  ['前面是一条很宽的河', 'road', 8, { cx: 486, cy: 146, z: 0.82, go: 1 }],
  ['人群忽然让开一条路', 'market', 7, { pot: 1, cx: 220, cy: 152, z: 1.05 }],
  ['他看了看约瑟的肩膀', 'market', 6, { cx: 196, cy: 158, z: 1.75 }],
  ['绳子的一头', 'market', 6, { give: 1, cx: 218, cy: 180, z: 2.7 }],
  ['坐在奴仆屋里的一张席子上', 'quarters', 7, { cx: 214, cy: 178, z: 1.5 }],
  ['可是他不是一个人', 'quarters', 7, { light: 1, cx: 200, cy: 146, z: 0.95 }],
  ['他们给了他一把扫帚', 'works', 6, { cx: 86, cy: 172, z: 1.6 }],
  ['给了他一群牛', 'works', 9, { cx: 610, cy: 156, z: 0.95 }],
  ['波提乏都看在眼里', 'watch', 7, { cx: 214, cy: 150, z: 1.25 }],
  ['当着大家的面', 'hall', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['一件管家穿的好衣服', 'hall', 6, { cx: 224, cy: 172, z: 2.1 }],
  ['从那天起', 'estate', 8, { cx: 330, cy: 148, z: 0.78 }],
  ['波提乏什么都不用问了', 'dinner', 6, { cx: 140, cy: 172, z: 1.7 }],
  ['约瑟长大了', 'dinner', 6, { cx: 262, cy: 154, z: 2 }],
  ['家里有一个人也看见了', 'dinner', 6, { cx: 340, cy: 150, z: 1.25 }],
  ['那天约瑟在库房里点油罐', 'store', 6, { cx: 196, cy: 154, z: 1.05 }],
  ['「同我睡吧。」她说', 'store', 5, { cx: 100, cy: 152, z: 2 }],
  ['约瑟的手停在罐子上', 'store', 6, { cx: 300, cy: 164, z: 2.9 }],
  ['他说了不。', 'store', 7, { cx: 196, cy: 154, z: 1.35 }],
  ['我怎么能做这样的大恶事', 'store', 6, { cx: 262, cy: 146, z: 2.2 }],
  ['第二天，她又说了一遍', 'days', 9, { cx: 690, cy: 154, z: 1.05 }],
  ['约瑟开始绕路走', 'detour', 7, { cx: 230, cy: 152, z: 1.15 }],
  ['他能告诉谁呢', 'detour', 6, { cx: 292, cy: 160, z: 2.4 }],
  ['有这么一天', 'room', 6, { x: 218, cx: 224, cy: 152, z: 1.05 }],
  ['太安静了', 'room', 7, { cx: -30, cy: 176, z: 1.35 }],
  ['一只手从后面抓住了', 'room', 5, { cx: 196, cy: 158, z: 1.6 }],
  ['她抓得很紧', 'room', 5, { cx: 190, cy: 172, z: 3 }],
  ['他从衣服里脱出身来', 'room', 5, { cx: 262, cy: 152, z: 1.1 }],
  ['外面的太阳很亮', 'run', 6, { x: 300, cx: 270, cy: 148, z: 1.05 }],
  ['她站在屋子中间', 'late', 6, { cx: 168, cy: 166, z: 2 }],
  ['家里的人都跑来了', 'late', 7, { cx: 216, cy: 152, z: 0.98 }],
  ['她把衣服举起来', 'late', 6, { cx: 176, cy: 146, z: 1.75 }],
  ['那确实是约瑟的衣服', 'late', 6, { cx: 318, cy: 152, z: 1.75 }],
  ['上一回，哥哥们把约瑟的袍子', 'robe', 8, { cx: 196, cy: 160, z: 1.45 }],
  ['太阳从这面墙', 'late', 8, { cx: 170, cy: 150, z: 1.15, sun: 1 }],
  ['天快黑的时候', 'late', 7, { cx: 214, cy: 152, z: 1.1 }],
  ['我一提高声音喊叫', 'late', 6, { cx: 236, cy: 150, z: 1.75 }],
  ['在灯底下', 'late', 6, { cx: 112, cy: 188, z: 3 }],
  ['「你的奴仆就是这样对待我的。」', 'late', 6, { cx: 286, cy: 150, z: 2 }],
  ['约瑟说了什么', 'led', 6, { cx: 122, cy: 156, z: 2.1 }],
  ['他被押着走过院子', 'led', 8, { x: 300, cx: 262, cy: 150, z: 0.95 }],
  ['石阶一级一级往下', 'jail', 7, { x: 296, shut: 1, cx: 330, cy: 146, z: 1.1 }],
  ['他没有做错事', 'dark', 7, { cx: 134, cy: 186, z: 2.1 }],
  ['和在波提乏家里的时候一样', 'dark', 7, { light: 1, cx: 200, cy: 134, z: 0.86 }],
  ['墙高处的窄窗里', 'day', 7, { cx: 150, cy: 170, z: 1.5 }],
  ['监牢主管在台阶上看见了', 'day', 8, { cx: 230, cy: 142, z: 0.86 }],
  ['监牢主管一概不查看', 'day', 6, { cx: 350, cy: 176, z: 1.7 }],
  ['又是都交在他手里', 'day', 6, { cx: 210, cy: 180, z: 2.9 }],
  ['只有一样东西不归他管', 'door', 7, { cx: 400, cy: 104, z: 1.7 }],
  ['门外响起了脚步声', 'door', 7, { feet: 1, cx: 446, cy: 112, z: 2.7 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...EGYPTIANS, stew: { ...FOLK.joseph, robe: 1, shade: '#d9a23a' } }), E = egyptStage(S, K), H = egyptHouse(K, S, E);
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, oil, cam, ridge, flat, sky, above, house, palm, bush, rock, camel, tent, jar, dust, blaze } = S, { frieze, column, chair, table, loaf, drape, folded, spear, villa, lotus, cell, dim, mat, STEP } = H;
  const is = (B, t) => B.at.startsWith(t);
  /** 手的位置（画绳子、拿东西用） */
  const hand = (x, y, k, f, h) => [x + h[0] * k * f, y + h[1] * k];
  /** 屋里：墙、花边、地 */
  const inside = (w1, w2, floor, base = '#2f7f8a', c1 = '#c9563f', c2 = '#e8c06a') => { box(-1600, -900, 3600, 1140, w1); box(-1600, 176, 3600, 62, w2); frieze(156, 20, base, c1, c2); box(-1600, -900, 3600, 872, '#7d5330'); for (let n = 0; n < 31; n++) box(-710 + n * 60, -44, 22, 18, '#5d3b22'); box(-1600, -28, 3600, 6, '#c9563f'); box(-1600, 238, 3600, 900, floor); for (let n = 0; n < 27; n++) limb([[-640 + n * 62, 238], [-900 + n * 82, 420]], 'rgba(90,50,30,.22)', 2); limb([[-1600, 262], [1900, 262]], 'rgba(90,50,30,.18)', 2); };
  const broom = (x, y, rot) => put(x, y, 1, () => { limb([[0, 0], [0, -70]], '#8a5a34', 3); poly([[-3, -10], [3, -10], [11, 14], [-11, 14]], '#d9b060'); limb([[-4, -4], [4, -4]], '#8a5a34', 2.4); for (const u of [-6, 0, 6]) limb([[u * 0.4, -2], [u, 13]], '#b58c3f', 1.2); }, rot);
  /** 牛，头朝右 */
  const ox = (x, y, k, now, face = 1, c = '#a8603c', d = '#86492c', graze = 0) => put(x, y, k, () => { for (const [u, q] of [[-22, d], [15, d], [-17, c], [21, c]]) { limb([[u, -26], [u, -3]], q, 7); limb([[u, -1], [u + 2, -1]], '#3a2a22', 5); } oval(0, -40, 32, 16, c); oval(-8, -44, 11, 7, '#f0e0c4'); oval(9, -34, 7, 5, '#f0e0c4'); const hy = lerp(-52, -18, graze) + Math.sin(now * 1.1 + x) * 1.2; limb([[24, -44], [38, hy]], c, 13); oval(43, hy + 1, 10, 7.4, c); oval(50, hy + 3, 4.6, 4.8, '#d9a890'); limb([[38, hy - 6], [34, hy - 17], [42, hy - 22]], '#efe6d2', 3); limb([[-31, -44], [-39, -26 + Math.sin(now * 1.6 + x) * 3]], d, 3); }, 0, face);
  /** 尖顶的圆粮仓 */
  const silo = (x, y, k) => put(x, y, k, () => { g.beginPath(); g.moveTo(-32, 0); g.quadraticCurveTo(-34, -72, 0, -98); g.quadraticCurveTo(34, -72, 32, 0); g.closePath(); g.fillStyle = '#e6cfa0'; g.fill(); g.beginPath(); g.moveTo(8, 0); g.quadraticCurveTo(14, -66, 0, -98); g.quadraticCurveTo(34, -72, 32, 0); g.closePath(); g.fillStyle = '#ccb07c'; g.fill(); box(-9, -78, 17, 14, '#5a4030', 2); box(-10, -22, 18, 22, '#5a4030', 2); });
  const sack = (x, y, k = 1) => put(x, y, k, () => { poly([[-13, 0], [-16, -14], [-8, -28], [8, -28], [16, -14], [13, 0]], '#cdb083'); limb([[-8, -25], [8, -25]], '#7a5a3a', 2.4); poly([[-7, -27], [-10, -34], [9, -34], [7, -27]], '#cdb083'); });
  const crops = (x0, x1, y, now, c = '#9ab84e', d = '#7f9f40') => { for (let x = x0, n = 0; x < x1; x += 11, n++) { const w = Math.sin(now * 1.2 + x * 0.04) * 2.4; limb([[x, y], [x + w, y - 17 - (n % 3) * 3]], n % 2 ? c : d, 3); } };
  const day = (v, now, sun = [320, 40, 15]) => sky('noon', v, now, { sun, hills: ['#d9b88a', '#c9a470'], y: 206 });
  const wall = (x0, x1, y, h) => { box(x0, y - h, x1 - x0, h, '#f1e4c8'); box(x0, y - h - 6, x1 - x0, 8, '#c9563f'); box(x0, y - 15, x1 - x0, 15, '#dcc79c'); };
  /** 主人家的正厅；柱子之间看得见外面 */
  const court = (now) => { inside('#ecd6a6', '#d9b87e', '#c79a68'); box(312, -22, 92, 260, '#bfe0dc'); box(312, 150, 92, 88, '#f0dfb4'); palm(362, 214, 0.9, now); box(306, -28, 8, 266, '#c9563f'); box(404, -28, 8, 266, '#c9563f'); poly([[312, 238], [404, 238], [330, 330], [190, 330]], 'rgba(255,244,206,.32)'); for (const x of [-250, -100, 40, 470, 620]) column(x, 28, 238); };
  /** 出事的那间屋子：右边没有墙，出去就是院子 */
  const chamber = (now, sun = 0, dusk = 0) => {
    inside('#d9ad80', '#bd8a5c', '#a87850', '#8c4a4e', '#e8c06a', '#2f7f8a');
    const out = dusk ? ['#6a4a78', '#e08a5c', '#8a5a4c'] : ['#a9d8e0', '#eef0cc', '#f0dba6']; { const q = g.createLinearGradient(0, -20, 0, 170); q.addColorStop(0, out[0]); q.addColorStop(1, out[1]); g.fillStyle = q; g.fillRect(352, -22, 1500, 200); box(352, 172, 1500, 400, out[2]); } wall(430, 1900, 176, 60); palm(468, 226, 1, now); if (!dusk) glow(420, 100, 170, 0.4, '255,246,210');
    column(352, 28, 238, '#2f7f8a', '#246570'); column(-160, 28, 238, '#2f7f8a', '#246570');
    if (!dusk) { const x = lerp(250, -20, sun); poly([[x, 40], [x + 74, 26], [x + 74, 118], [x, 136]], `rgba(255,${Math.round(lerp(240, 190, sun))},${Math.round(lerp(190, 110, sun))},${lerp(0.42, 0.55, sun)})`); limb([[x + 37, 33], [x + 37, 127]], 'rgba(160,100,60,.3)', 4); poly([[352, 238], [470, 238], [lerp(330, 130, sun), 330], [lerp(200, -60, sun), 330]], 'rgba(255,240,196,.3)'); }
    // 长凳与门帘
    box(64, 208, 96, 8, '#8a5a34', 2); for (const u of [70, 150]) limb([[u, 214], [u - 2, 238]], '#6b4226', 6); box(66, 201, 92, 8, '#c9563f', 3); for (const u of [84, 110, 136]) limb([[u, 202], [u, 208]], '#e8c06a', 3);
    g.beginPath(); g.moveTo(-40, -22); g.lineTo(34, -22); g.quadraticCurveTo(26, 90, 40, 238); g.lineTo(6, 238); g.quadraticCurveTo(4, 90, -40, 60); g.closePath(); g.fillStyle = '#8c4a4e'; g.fill(); for (const u of [8, 20]) limb([[u, -20], [u + 2, 236]], '#713a40', 2.6);
  };
  const quern = (x, y) => { poly([[x - 30, y - 9], [x + 28, y - 17], [x + 32, y - 6], [x + 30, y], [x - 30, y]], '#a39a90'); oval(x + 4, y - 17, 13, 5, '#7d746c', -0.13); oval(x - 28, y - 4, 12, 4, '#f6ecd4'); };
  /** 院子，后面是大房子 */
  const yard = (now, dusk = 0) => { flat(222, dusk ? '#b98a68' : '#efd9a8'); wall(-1500, 1900, 224, 74); villa(60, 224, 1.35, dusk ? 0.8 : 0); palm(250, 228, 1.25, now); palm(-150, 228, 1.1, now); poly([[300, 246], [470, 246], [500, 266], [280, 266]], '#dcc79c'); poly([[308, 249], [464, 249], [488, 262], [294, 262]], dusk ? '#6a6f98' : '#5aa6b4'); lotus(352, 256, 0.9); lotus(420, 258, 0.8); oval(385, 258, 9, 2.6, '#4f8a5a'); };
  /** 有绳子拴着的约瑟 */
  const bound = (x, y, o = {}) => { person('josephp', x, y, { h1: [16, -48], h2: [13, -46], nod: 0.22, ...o }); const f = o.face ?? 1, k = o.k ?? 1; limb([[x + 13 * k * f, y - 51 * k], [x + 17 * k * f, y - 44 * k]], '#e6d3a6', 4); };

  return {
    /** 沙漠尽头，一直走到河边 */
    road({ now, p }) {
      const v = cam(p, now), X = lerp(-40, 420, p.go), st = now * 5; sky('noon', v, now, { sun: [330, 30, 15], hills: ['#d9b88a', '#cfa873'], y: 208 });
      lens(v, 1, () => {
        poly([[-1500, 1100], [-1500, 214], [-300, 206], [-60, 222], [240, 226], [380, 230], [520, 1100]], '#e6c284'); poly([[-900, 1100], [60, 300], [372, 229], [1900, 224], [1900, 1100]], '#9ab862'); box(560, 208, 1400, 30, '#4f9ab0'); for (let n = 0; n < 9; n++) limb([[570 + n * 70, 216 + (n % 2) * 9], [600 + n * 70, 216 + (n % 2) * 9]], '#9fd0d6', 2); poly([[540, 240], [1900, 234], [1900, 274], [420, 270]], '#86a850');
        villa(700, 210, 0.75); villa(470, 226, 0.62); for (const [x, k] of [[446, 0.9], [566, 1.1], [820, 0.85], [870, 1]]) palm(x, 230, k, now); crops(420, 960, 250, now); crops(410, 980, 266, now, '#8fb046', '#a6c25a'); rock(-150, 226, 1.1, '#cda06a', '#b0834e'); rock(150, 230, 0.7, '#cda06a', '#b0834e');
        poly([[-1500, 246], [380, 244], [1900, 250], [1900, 274], [380, 268], [-1500, 270]], '#f0d8a0');
        if (p.go > 0.7) { person('cook', 664, 248, { k: 0.95, face: -1, h1: [24, -62 + Math.sin(now * 3) * 4] }); person('maid', 700, 249, { k: 0.95, face: -1, h1: [14, -80] }); jar(698, 153, 0.8); }
        person('trader', X + 190, 256, { step: st, h1: [26, -52] }); limb([[X + 214, 204], [X + 150, 196]], '#8a6a44', 2); camel(X + 118, 258, 0.95, now, { go: 1, load: 1 }); camel(X + 8, 258, 0.95, now + 0.8, { go: 1, load: 1, c: '#bd8b52', d: '#9a6e3e' });
        limb([[X - 22, 200], [X - 40, 214], [X - 64, 206]], '#e6d3a6', 2.6); bound(X - 84, 262, { step: st + 1, nod: 0.36, lean: 0.12, h1: [20, -53], h2: [17, -51] });
      }); lens(v, 1.15, () => dust(268, now, 0.2));
    },
    market({ s, now, p }) {
      const v = cam(p, now), t = p.pot, gv = p.give; day(v, now); lens(v, 0.6, () => { for (const [x, k] of [[-200, 1], [-70, 1.2], [90, 1], [250, 1.25], [400, 1.05], [540, 1.2]]) house(x, 216, k * 1.15, 0, '#f1e4c8', '#dcc79c'); });
      lens(v, 1, () => {
        flat(222, '#e9cd94'); for (const [x, c] of [[-60, '#c9563f'], [462, '#2f7f8a']]) { for (const u of [-52, 52]) limb([[x + u, 226], [x + u, 116]], '#8a5a34', 4); poly([[x - 66, 122], [x - 52, 98], [x + 52, 98], [x + 66, 122]], c); for (let n = 0; n < 4; n++) poly([[x - 54 + n * 30, 122], [x - 44 + n * 28, 98], [x - 32 + n * 28, 98], [x - 40 + n * 30, 122]], '#f3e8d0'); box(x - 48, 198, 96, 28, '#a8743f'); for (let n = 0; n < 5; n++) oval(x - 36 + n * 18, 195, 8, 7, ['#d9703f', '#8fae4e', '#e0b050'][n % 3]); }
        camel(44, 232, 0.86, now, { load: 1, face: -1 });
        person('trader', 118, 240, { h1: [lerp(27, 30, gv), lerp(-52, -60, gv)], h2: [20, -48] }); bound(168, 244, { nod: 0.3 });
        const hx = lerp(380, 252, t), h = gv > 0.05 ? [lerp(16, 34, gv), lerp(-46, -56, gv)] : [t > 0.9 ? 22 : 8, t > 0.9 ? -60 : -40]; person('potiphar', hx, 242, { k: 1.06, face: -1, step: t < 0.97 && t > 0.01 ? now * 6 : null, h1: h, nod: t > 0.9 ? 0.14 : 0 });
        const a = hand(118, 240, 1, 1, [lerp(27, 30, gv), lerp(-52, -60, gv)]), b = hand(hx, 242, 1.06, -1, [34, -56]), e = [lerp(a[0], b[0], gv), lerp(a[1], b[1], gv)]; limb([e, [lerp(e[0], 184, 0.5), Math.max(e[1], 196) + 7], [184, 197]], '#e6d3a6', 2.8);
        person('guard', 306 + (1 - t) * 90, 240, { face: -1, h1: [18, -58] }); spear(288 + (1 - t) * 90, 240);
        const open = t * 34; person('cook', 352 + open * 1.3, 236, { k: 0.95, face: -1, lean: -0.12 * t }); person('maid', 388 + open * 1.2, 238, { k: 0.95, face: -1 }); person('man', 6 - open * 0.4, 240, { k: 0.96 }); person('woman2', -30 - open * 0.4, 238, { k: 0.94 });
      });
    },
    /** 奴仆屋的夜里 */
    quarters({ now, p }) {
      const v = cam(p, now); wash(['#2a2440', '#2a2440']); lens(v, 1, () => {
        box(-1600, -900, 3600, 1140, '#4d4258'); H.bricks(-720, 1120, -300, 238, 74, 24, '#443a50', 1.4); box(-1600, 238, 3600, 900, '#5a4a48'); box(300, 30, 70, 74, '#16204a'); for (const [x, y] of [[314, 46], [340, 58], [356, 40], [322, 80], [350, 88]]) oval(x, y, 1.6, 1.6, `rgba(240,240,255,${0.6 + 0.3 * Math.sin(now * 2 + x)})`); oval(334, 68, 10, 10, '#f1ecd8'); oval(339, 65, 9, 9, '#16204a'); limb([[296, 28], [374, 28]], '#6b5442', 6); poly([[300, 104], [370, 104], [250, 238], [140, 238]], 'rgba(160,180,240,.1)');
        for (const [x, w] of [[-70, 0], [30, 1]]) { mat(x, 240, 110); put(x + 48, 230, 0.94, () => person(w ? 'con' : 'cook', 0, 0, { breath: 1.2 + Math.sin(now * 1.2 + x) }), -Math.PI / 2); }
        jar(396, 238, 1.1, '#96603c'); limb([[-20, 60], [-20, 90]], '#6b5442', 4); mat(214, 246, 124); if (p.light > 0.02) { above(206, 210, 0.85 * p.light, now); }
        const up = p.light; person('josephp', 196, 246, { sit: 1, seat: 12, h1: [26, -30], h2: [22, -28], nod: lerp(0.5, -0.1, up), lean: lerp(0.28, 0.06, up), breath: Math.sin(now * 1.2) * 0.6 });
      }); dim(0.22 * (1 - p.light));
    },
    /** 扫院子 → 牛 → 粮仓 */
    works({ now, p }) {
      const v = cam(p, now); day(v, now); lens(v, 1, () => {
        flat(224, '#efd9a8'); wall(-1500, 268, 226, 70); palm(-20, 226, 1.1, now); jar(196, 228, 1.1); jar(222, 230, 0.9);
        const w = Math.sin(now * 3.2), bx = 128 + w * 13; person('josephp', 86, 240, { lean: 0.32, nod: 0.2, h1: [32 + w * 4, -52], h2: [26 + w * 4, -38] }); put(bx, 233, 1, () => broom(0, 0, -0.42 + w * 0.06)); for (let n = 0; n < 7; n++) { const u = (((now * 0.5 + n / 7) % 1) + 1) % 1; oval(140 + u * 44, 238 - u * 12 - (n % 3) * 3, 3 + u * 5, 2 + u * 3, `rgba(214,178,118,${0.4 * (1 - u)})`); }
        poly([[290, 1100], [300, 226], [620, 222], [650, 1100]], '#9ab862'); for (const x of [300, 380, 540, 620]) limb([[x, 232], [x, 204]], '#8a5a34', 4); limb([[300, 212], [620, 210]], '#8a5a34', 3); ox(362, 238, 0.95, now, 1, '#a8603c', '#86492c', 1); ox(560, 236, 0.92, now, -1, '#d9b48a', '#b98f66', 0.9); person('josephp', 456, 246, { h1: [30, -56], lean: 0.08 }); ox(520, 252, 1.02, now, -1, '#7d4a34', '#5f3625', 0); limb([[486, 252], [486, 160]], '#8a5a34', 3); crops(310, 620, 262, now, '#86ab4a', '#a6c25a');
        silo(700, 228, 1.1); silo(860, 228, 1.1); silo(780, 232, 1.25); for (const [x, y] of [[736, 246], [840, 248], [824, 240], [900, 244]]) sack(x, y, 1); person('josephp', 772, 250, { face: 1, lean: 0.12, h1: [28, -66], h2: [24, -60] }); sack(800, 198, 0.9); person('cook', 690, 248, { face: 1, step: null, lean: 0.35, h1: [22, -86], h2: [16, -84] }); sack(704, 166, 0.9);
      });
    },
    /** 波提乏在廊下看 */
    watch({ now, p }) {
      const v = cam(p, now); day(v, now, [120, 34, 15]); lens(v, 0.8, () => { flat(214, '#efd9a8'); wall(-1500, 1900, 216, 58); palm(330, 218, 1, now); silo(260, 220, 0.8); silo(312, 222, 0.72); });
      lens(v, 1, () => {
        const u = (Math.sin(now * 0.5) + 1) / 2, x = 236 + u * 60, f = Math.cos(now * 0.5) >= 0 ? 1 : -1; glow(x, 180, 70, 0.55, '255,240,200'); person('josephp', x, 230, { k: 0.8, face: f, step: now * 5, h1: [18, -72], h2: [10, -74] }); sack(x + 4 * f, 172, 0.72); person('cook', 372, 230, { k: 0.78, face: -1, lean: 0.4, h1: [32, -26], h2: [28, -24] }); sack(340, 232, 0.72);
        box(-1600, 244, 3600, 900, '#c79a68'); box(-1600, 238, 3600, 8, '#e8d9b4'); box(-1600, -900, 3600, 880, '#7d5330'); frieze(-20, 18, '#2f7f8a', '#c9563f', '#e8c06a'); column(52, 40, 250); column(424, 40, 250); column(-150, 40, 250);
        person('potiphar', 128, 262, { k: 1.3, h1: [15, -72], h2: [9, -46], nod: 0.04 });
      });
    },
    /** 正厅，当着大家的面 */
    hall({ s, now, p, B }) {
      const v = cam(p, now), on = is(B, '一件') ? 1 : 0; wash(['#ecd6a6', '#ecd6a6']); lens(v, 1, () => {
        court(now); person('guard', -70, 240, { h1: [16, -58] }); spear(-54, 240); for (const [w, x, f] of [['cook', 336, -1], ['maid', 372, -1], ['guard', 412, -1], ['maid', 6, 1]]) person(w, x, 242, { face: f, nod: 0.12 });
        chair(120, 246, 1.1); const st = on ? 1 : 0; if (st) { person('potiphar', 178, 248, { k: 1.06, h1: [38, -66], h2: [34, -60], lean: 0.1 }); person('stew', 244, 250, { face: -1, nod: 0.24, h1: [18, -50], h2: [14, -46] }); } else { person('potiphar', 176, 248, { k: 1.06, h1: [36, -72] }); person('josephp', 246, 250, { face: -1, nod: 0.3, h1: [15, -46], h2: [12, -44] }); person('maid', 292, 250, { face: -1, h1: [26, -56], h2: [22, -52] }); folded(268, 196, 0.9); }
      });
    },
    /** 主人吃饭，约瑟站着，她在门口看 */
    dinner({ now, p }) {
      const v = cam(p, now); wash(['#ecd6a6', '#ecd6a6']); lens(v, 1, () => {
        court(now); chair(84, 248, 1.1); const b = Math.max(0, Math.sin(now * 1.3)); person('potiphar', 88, 248, { k: 1.06, sit: 1, seat: 34, h1: [lerp(32, 20, b), lerp(-46, -70, b)], h2: [22, -46], nod: 0.16 }); loaf(88 + lerp(35, 22, b) * 1.06, 248 + lerp(-46, -72, b) * 1.06, 0.6); table(156, 250, 1.1); for (const [x, y] of [[140, 212], [158, 212], [149, 202]]) loaf(x, y, 0.8); jar(178, 213, 0.62, '#2f7f8a');
        person('stew', 256, 250, { face: -1, h1: [22, -52], h2: [18, -48], breath: Math.sin(now * 1.2) * 0.5 }); box(226, 189, 17, 12, '#e6d3a6', 1); for (let n = 0; n < 3; n++) limb([[229, 192 + n * 3], [240, 192 + n * 3]], '#8a6a44', 1);
        g.beginPath(); g.moveTo(404, -20); g.lineTo(446, -20); g.quadraticCurveTo(440, 110, 452, 238); g.lineTo(416, 238); g.quadraticCurveTo(414, 110, 404, -20); g.fillStyle = '#8c4a4e'; g.fill(); limb([[424, -18], [430, 236]], '#713a40', 2.6); person('egyptwoman', 390, 248, { face: -1, h1: [-14, -72], h2: [12, -46], nod: 0.02 }); g.beginPath(); g.moveTo(400, -20); g.lineTo(424, -20); g.quadraticCurveTo(420, 110, 428, 238); g.lineTo(406, 238); g.quadraticCurveTo(404, 110, 400, -20); g.fillStyle = '#9c5558'; g.fill();
      });
    },
    /** 家里的、田里的 */
    estate({ now, p }) {
      const v = cam(p, now); day(v, now, [360, 34, 16]); lens(v, 1, () => {
        flat(196, '#b5c878'); box(-1600, 200, 3600, 18, '#5aa6b4'); for (let n = 0; n < 16; n++) limb([[-300 + n * 70, 206 + (n % 2) * 7], [-272 + n * 70, 206 + (n % 2) * 7]], '#a9d6da', 2); poly([[-1600, 218], [1900, 216], [1900, 1200], [-1600, 1200]], '#a6c060'); villa(120, 222, 1.15); for (const [x, k] of [[-60, 1.05], [-96, 0.85], [292, 1.1], [520, 1], [660, 1.15]]) palm(x, 226, k, now); silo(330, 228, 0.7); silo(372, 230, 0.78);
        ox(450, 236, 0.72, now, -1, '#a8603c', '#86492c', 0.9); ox(520, 240, 0.76, now, 1, '#d9b48a', '#b98f66', 0.3); ox(590, 234, 0.7, now, -1, '#7d4a34', '#5f3625', 1);
        for (let r = 0; r < 3; r++) crops(-420, 820, 256 + r * 17, now + r, '#e0bd58', '#c9a43e'); person('cook', 200, 256, { k: 0.8, lean: 0.5, h1: [36, -30], h2: [30, -26] }); person('maid', 460, 262, { k: 0.8, face: -1, h1: [14, -72], step: now * 4 }); sack(456, 198, 0.75); person('stew', 300, 258, { k: 0.95, h1: [34, -66] }); person('cook', 380, 264, { k: 0.84, face: -1, nod: 0.12 });
      });
    },
    /** 库房 */
    store({ now, p, B }) {
      const v = cam(p, now), m = is(B, '他说了不。') || is(B, '我怎么能') ? 1 : 0; wash(['#8a6248', '#8a6248']); lens(v, 1, () => {
        box(-1600, -900, 3600, 1140, '#a87c5a'); H.bricks(-720, 1120, -300, 238, 74, 24, '#96694a', 1.6); box(-1600, 238, 3600, 900, '#8a6248'); box(60, 74, 76, 164, '#f7e6b4'); box(52, 64, 92, 11, '#6b4226'); for (const x of [52, 136]) box(x, 74, 8, 164, '#6b4226'); glow(98, 150, 120, 0.5, '255,240,196'); poly([[60, 238], [136, 238], [250, 330], [90, 330]], 'rgba(255,238,190,.3)');
        for (const y of [94, 158]) box(214, y, 700, 8, '#6b4226'); for (let n = 0; n < 11; n++) { jar(236 + n * 40, 95, 1.02, n % 3 ? '#c2713f' : '#a85a32'); jar(236 + n * 40, 159, 1.02, n % 3 === 1 ? '#a85a32' : '#cf8450'); } for (let n = 0; n < 7; n++) jar(336 + n * 46, 246, 1.5, n % 2 ? '#b5653a' : '#c97a48'); for (const x of [-60, -20, 16]) jar(x, 244, 1.4, x ? '#b5653a' : '#c97a48');
        person('egyptwoman', 98, 246, { h1: m ? [14, -44] : [20, -62 + Math.sin(now * 1.1) * 1.5], h2: [-13, -52], nod: 0 });
        if (m) { const q = is(B, '我怎么能'); person('stew', 262, 250, { face: -1, h1: q ? [14, -72] : [36, -66], h2: q ? [-6, -44] : [24, -50], lean: q ? 0 : -0.06, nod: q ? -0.12 : 0 }); } else person('stew', 270, 250, { h1: [32, -70], h2: [14, -48], nod: is(B, '约瑟的手') ? 0.12 : 0 });
        jar(312, 246, 1.75, '#cf8450');
      });
    },
    /** 三天，同一条走廊 */
    days({ now, p }) {
      const v = cam(p, now); wash(['#ecd6a6', '#ecd6a6']); lens(v, 1, () => {
        const C = [['#ecd6a6', '#ffe9a8'], ['#e2b98c', '#ffd890'], ['#c08a7c', '#f0a468']]; inside(C[0][0], '#d9b87e', '#c79a68'); box(290, -22, 300, 178, C[1][0]); box(590, -22, 1400, 178, C[2][0]);
        for (let i = 0; i < 3; i++) { const o = i * 300 - 60; box(o + 40, 64, 70, 174, C[i][1]); box(o + 32, 54, 86, 11, '#6b4226'); for (const x of [o + 32, o + 110]) box(x, 64, 8, 174, '#6b4226'); glow(o + 75, 150, 90, 0.35, '255,236,180'); person('egyptwoman', o + 78, 246, { h1: [[24, -62], [30, -66], [34, -70]][i], h2: [-10, -46], lean: i * 0.06 }); const x = o + [168, 190, 214][i] + Math.sin(now * 0.4) * 3; person('stew', x, 250, { face: 1, step: now * 5 + i, nod: 0.2 + i * 0.1, lean: 0.05 + i * 0.06, h1: [20, -50], h2: [17, -46] }); jar(x + 24, 218, 0.8, '#c2713f'); }
        for (let n = -2; n < 5; n++) column(n * 300 - 72 + 0, 28, 238);
      }); 
    },
    /** 绕路走：她在窗里，他从开着的门里出来 */
    detour({ now, p, B }) {
      const v = cam(p, now), a = is(B, '他能'); day(v, now); lens(v, 1, () => {
        flat(230, '#efd9a8'); box(-1500, 26, 1900, 206, '#f3e8d0'); box(400, 26, 2, 206, '#c9b88e'); box(-1500, 214, 1900, 18, '#dcc79c'); box(-1500, 18, 1908, 10, '#c9563f'); for (let n = 0; n < 40; n++) poly([[-400 + n * 20, 46], [-390 + n * 20, 34], [-380 + n * 20, 46]], n % 2 ? '#2f7f8a' : '#e0a040');
        box(38, 88, 74, 76, '#5a4436'); box(32, 162, 86, 8, '#c9563f'); box(32, 80, 86, 8, '#c9563f'); g.save(); g.beginPath(); g.rect(38, 88, 74, 76); g.clip(); person('egyptwoman', 72, 214, { h1: [14, -50], h2: [6, -48] }); g.restore();
        box(226, 80, 74, 152, '#5a4436'); box(218, 70, 90, 11, '#c9563f'); poly([[300, 80], [334, 92], [334, 246], [300, 232]], '#8a5a34'); for (const u of [120, 200]) limb([[302, u], [332, u + 8]], '#e0a040', 3); jar(250, 232, 1.1); 
        palm(470, 236, 1.25, now); bush(150, 236, 1.1); bush(20, 238, 0.9); poly([[226, 232], [300, 232], [420, 330], [260, 330]], 'rgba(255,248,220,.4)');
        const x = 296 + (a ? 0 : Math.sin(now * 0.5) * 6); person('stew', x, 252, { face: 1, step: a ? null : now * 5, h1: [22, -50], h2: [18, -46], nod: a ? 0.4 : 0.1, lean: a ? 0.12 : 0.08 }); jar(x + 25, 218, 0.9, '#c2713f');
      });
    },
    /** 没有别人的屋子 */
    room({ s, now, p, B }) {
      const v = cam(p, now); wash(['#d9ad80', '#d9ad80']); lens(v, 1, () => {
        chamber(now); quern(-60, 246); put(-104, 236, 1, () => broom(0, -8, 0.16)); jar(-128, 244, 1.1); oval(-52, 250, 60, 5, 'rgba(250,240,214,.35)');
        if (is(B, '有这么') || is(B, '太安静')) { const mv = Math.abs(p.x - 218) > 2 && is(B, '有这么'); person('stew', p.x, 250, { face: -1, step: mv ? now * 6 : null, h1: [16, -48], nod: mv ? 0 : -0.04 }); }
        else if (is(B, '他从')) { const u = cl((s - 0.4) / 4), w = ramp(s, 0.4, 1.4), x = lerp(212, 560, u * u * 0.4 + u * 0.6); person('egyptwoman', 158, 250, { h1: [34, -62], h2: [16, -52], lean: 0.16 }); if (x < 700) person('josephp', x, 252, { step: now * 10, lean: 0.34, h1: [28, -70], h2: [-20, -58] }); drape(193, 190, lerp(1.02, 1, w), now, (1 - w) * 1.4); }
        else { const k = is(B, '她抓') ? 1 : ramp(s, 0.3, 1.3), q = Math.sin(now * 7) * 0.8; person('egyptwoman', lerp(130, 156, k), 250, { h1: [36, -64], h2: [30, -58], lean: 0.2 * k }); person('stew', 214, 250, { lean: 0.16 * k, nod: -0.05, h1: [24, -64], h2: [-4, -44] }); const hx = lerp(166, 193, k) + q; poly([[214, 172], [hx - 2, 184], [hx - 1, 194], [204, 236], [218, 232], [222, 178]], '#e9b44c'); limb([[214, 173], [hx, 185]], '#fbe6b0', 2.4); limb([[212, 190], [hx, 189]], '#c79231', 2); limb([[210, 212], [hx, 192]], '#c79231', 2); oval(hx, 189, 5.4, 5.4, '#a26a44'); }
      });
    },
    run({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [200, 26, 20], hills: null }); lens(v, 1, () => { yard(now); const x = p.x; oval(x, 262, 30, 5, 'rgba(120,80,40,.3)'); person('josephp', x, 260, { step: now * 10, lean: 0.36, h1: [30, -72], h2: [-20, -60], nod: -0.1 }); for (let n = 0; n < 6; n++) { const u = (((now * 1.4 + n / 6) % 1) + 1) % 1; oval(x - 14 - u * 60, 258 - u * 8, 4 + u * 9, 3 + u * 5, `rgba(222,190,130,${0.6 * (1 - u)})`); } }); 
    },
    /** 她拿着衣服叫人，等到天黑 */
    late({ s, now, p, B }) {
      const v = cam(p, now), dusk = is(B, '天快') || is(B, '我一') || is(B, '在灯') || is(B, '「你的') ? 1 : 0, wait = is(B, '太阳'); wash(['#d9ad80', '#d9ad80']); lens(v, 1, () => {
        chamber(now, p.sun, dusk);
        if (dusk) dim(0.34, '30,12,46');
        if (is(B, '她站')) { person('egyptwoman', 158, 250, { h1: [26, -58], h2: [22, -54], nod: 0.36 }); drape(185, 194, 1, now); }
        else if (wait) { person('egyptwoman', 140, 248, { sit: 1, seat: 38, h1: [27, -46], h2: [22, -46] }); folded(92, 201, 1); }
        else if (!dusk) {
          const up = is(B, '她把') || is(B, '那确') ? 1 : 0, r = is(B, '家里') ? ramp(s, 0.2, 2.4) : 1; person('egyptwoman', 158, 250, { h1: up ? [24, -108] : [36, -70], h2: up ? [-8, -46] : [20, -52], nod: -0.05 }); drape(up ? 183 : 185, up ? 144 : 194, 1, now); if (!up) drape(185, 194, 0.001, now);
          const sad = is(B, '那确'); for (const [w, x, y, d] of [['cook', 270, 250, 0], ['maid', 306, 246, 20], ['guard', 340, 250, 44], ['cook', 382, 246, 66], ['maid', 416, 252, 90]]) person(w, x + (1 - r) * (150 + d), y, { face: sad && (x === 306 || x === 382) ? 1 : -1, step: r < 0.98 ? now * 8 + d : null, h1: x === 270 && !sad ? [22, -62] : null, nod: sad ? 0.18 : 0 });
        } else {
          const t = is(B, '天快') ? ramp(s, 0.2, 2.6) : 1, mad = is(B, '「你的'); limb([[54, 238], [54, 176]], '#6b4226', 4); box(40, 172, 28, 5, '#8a5a34', 2); glow(58, 160, 190, 0.5, '255,190,110'); oil(54, 173, 1.2, now); folded(108, 201, 1.05);
          person('egyptwoman', 184, 250, { h1: is(B, '我一') ? [30, -96] : [-26, -62], h2: [16, -50], nod: 0 }); const x = lerp(430, 268, t); person('potiphar', x, 252, { k: 1.06, face: mad ? 1 : -1, step: t < 0.98 ? now * 6 : null, h1: mad ? [18, -62 + Math.sin(now * 9) * 0.7] : [12, -46], h2: mad ? [10, -60] : null, lean: mad ? 0.14 : 0, nod: mad ? 0.1 : 0.12 });
        }
      });
    },
    /** 上一回：父亲捧着那件袍子 */
    robe({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [80, 120, 14] }); lens(v, 1, () => { flat(222, '#9a7a5a'); tent(40, 234, 1.25); bush(380, 232, 1.1, '#5f7a52'); person('jacobold', 176, 246, { lean: 0.26, nod: 0.5, h1: [32, -56], h2: [26, -58] }); E.robe(222, 252, 0.8, { spread: 0.6, sway: Math.sin(now * 1.6) * 1.4 }); person('levi', 268, 246, { face: -1, h1: [16, -46], nod: 0.18 }); person('simeon', 304, 242, { face: -1, nod: 0.3 }); person('dan', 338, 246, { face: -1, nod: 0.1, h1: [14, -50] }); }); dim(0.12);
    },
    /** 押着走过院子 */
    led({ now, p, B }) {
      const v = cam(p, now), go = is(B, '他被'); sky('dusk', v, now, { sun: null, hills: null }); lens(v, 1, () => {
        yard(now, 1); const x = p.x, st = go && Math.abs(x - 300) > 2 ? now * 5 : null; for (const [w, u, f] of [['maid', 152, 1], ['cook', 190, 1], ['cook', 402, -1], ['maid', 440, -1], ['maid', 114, 1]]) person(w, u, 236, { k: 0.92, face: f, nod: 0.55, lean: 0.08 });
        person('guard', x - 48, 262, { step: st, h1: [20, -58] }); spear(x - 28, 262); bound(x, 264, { step: st === null ? null : st + 1, nod: go ? 0.3 : 0.12 }); person('guard', x + 50, 262, { step: st === null ? null : st + 2, h1: [20, -58] }); spear(x + 70, 262);
      }); dim(0.16, '40,14,50');
    },
    /** 坑：他在底下，哥哥们在上面吃饭 */
    pit({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: null, y: 90, hills: ['#a89a78', '#8f8460'] }); lens(v, 1, () => {
        box(-1600, 104, 3600, 1200, '#8a6a4c'); box(-1600, 104, 3600, 8, '#c2a872'); for (let n = 0; n < 40; n++) oval(-380 + RN[n] * 1160, 124 + RN[n + 40] * 220, 9 + RN[n + 80] * 12, 5 + RN[n + 80] * 5, 'rgba(60,40,30,.2)'); poly([[172, 104], [228, 104], [262, 200], [274, 262], [126, 262], [138, 200]], '#33262e'); poly([[178, 104], [222, 104], [246, 262], [154, 262]], 'rgba(200,220,240,.13)'); limb([[168, 105], [232, 105]], '#33262e', 6);
        for (const [w, x, f] of [['judah', 50, 1], ['simeon', 82, 1], ['levi', 128, -1], ['reuben', 296, 1], ['dan', 340, -1]]) { const e = Math.max(0, Math.sin(now * 1.5 + x)); person(w, x, 106, { k: 0.62, face: f, sit: 1, seat: 12, legs: 'cross', h1: [lerp(24, 14, e), lerp(-26, -52, e)] }); } loaf(104, 104, 0.6); loaf(318, 104, 0.6);
        person('josephp', 196, 256, { k: 0.8, h1: [14, -100], h2: [4, -46], nod: -0.5 });
      });
    },
    /** 走下石阶，门关上 */
    jail({ s, now, p }) {
      const v = cam(p, now), x = p.x, o = 1 - ramp(s, 4, 5.4); wash(['#3a2f40', '#3a2f40']); lens(v, 1, () => { cell(now, { day: 0.1, open: o }); if (o > 0.4) person('guard', 452, 138, { k: 0.98, face: -1, h1: [18, -58] }); person('josephp', x, STEP(x) + (x < 324 ? 6 : 0), { face: -1, step: Math.abs(x - 296) > 1.5 ? now * 4 : null, nod: 0.28, h1: [15, -47], h2: [12, -45] }); }); dim(0.34 * (1 - o) + 0.05);
    },
    dark({ now, p }) {
      const v = cam(p, now); wash(['#3a2f40', '#3a2f40']); lens(v, 1, () => { cell(now, { day: 0 }); mat(128, 246, 110); }); dim(0.3 * (1 - p.light) + 0.06); lens(v, 1, () => { above(128, 212, 0.95 * p.light, now); person('josephp', 118, 246, { sit: 1, seat: 12, h1: [24, -30], h2: [20, -28], nod: lerp(0.52, 0.02, p.light), lean: lerp(0.34, 0.1, p.light), breath: Math.sin(now * 1.1) * 0.7 }); });
    },
    /** 白天：先是一罐水，后来是整座监牢 */
    day({ now, p, B }) {
      const v = cam(p, now); wash(['#3a2f40', '#3a2f40']); lens(v, 1, () => {
        cell(now, { day: 1 }); for (const x of [84, 20, -60]) mat(x, 246, 78);
        if (is(B, '墙高')) { const c = Math.sin(now * 6) * 1.2 * Math.max(0, Math.sin(now * 1.2)); person('old', 76 + c, 246, { sit: 1, seat: 12, lean: 0.22, nod: 0.3, h1: [36, -42], h2: [14, -34] }); person('josephp', 164, 252, { face: -1, sit: 0.45, seat: 30, lean: 0.34, nod: 0.16, h1: [36, -40], h2: [32, -34] }); jar(124, 224, 0.78); }
        else {
          const idle = is(B, '监牢主管一概'); person('con2', -56, 246, { sit: 1, seat: 12, h1: [28, -30] }); loaf(-26, 218, 0.7); person('old', 70, 246, { sit: 1, seat: 12, h1: [22, -56], h2: [18, -52] }); loaf(93, 192, 0.7); person('con', 134, 246, { sit: 1, seat: 12, h1: [30, -40] });
          person('josephp', 200, 252, { face: -1, h1: [26, -56], h2: [22, -48], nod: 0.2, lean: 0.12 }); jar(173, 214, 0.86);
          person('con2', 268, 250, { face: -1, h1: [17, -46], h2: [14, -44] }); jar(250, 220, 0.8, '#a85a32');
          if (idle) { chair(356, 252, 1, -1, '#7a5338'); person('jail', 354, 252, { face: -1, sit: 1, seat: 36, lean: -0.14, nod: 0.5, h1: [14, -50], h2: [10, -48], breath: Math.sin(now * 1.1) * 1.4 }); } else person('jail', 396, STEP(396), { face: -1, h1: [14, -44], nod: 0.3 });
        }
      });
    },
    door({ now, p }) {
      const v = cam(p, now); wash(['#3a2f40', '#3a2f40']); lens(v, 1, () => { cell(now, { day: 0.55, feet: p.feet }); person('josephp', 344, 218, { face: 1, nod: -0.3, h1: [15, -50] }); }); dim(0.12);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
