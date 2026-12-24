// 《薄伽梵歌》18 章共用的布景：谁是哪种光、大弓、战车、海螺、两军、旗。每一章的画面写在 bhagavad-gita-<章号>.js。
// 用法：const sets = (K) => { const { g, light, … } = K; const { arjuna, krishna, chariot, … } = gita(K); return { 布景名: … }; };
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, seeded } from './kit.js';

/** 阿周那 = GOLD 金；黑天 = KRISHNA 青蓝，外面多一圈细环；俱卢一方 = RED 红；般度一方 = LAMP 蓝白；老国王持国 = KING 暗紫；全胜 = SANJAYA 青 */
export const RED = '226,104,80', KRISHNA = '110,176,240', KING = '168,132,196', SANJAYA = '142,200,170', SILVER = '236,242,255';
/** 三德：萨埵（清明）= SATTVA 清亮的白，罗阇（躁动）= RAJAS 橙，多摩（昏沉）= TAMAS 灰紫；住在身体里的真我 = SELF 不摇的暖白小火 */
export const SATTVA = '236,242,255', RAJAS = '238,142,70', TAMAS = '112,100,140', SELF = '255,240,206';
export const RND = (() => { const r = seeded(83); return Array.from({ length: 500 }, () => r()); })();

export function gita(K) {
  const { g, at, ell, fill, hills: ridge, horse, ink, light, path, ring, seg, spokes } = K;
  const hills = (y, ...a) => { ridge(y, ...a); g.fillStyle = '#121c38'; g.fillRect(L - 300, y - 0.5, R - L + 600, 60); };
  const ground = (y, c = '#1a2038') => { g.fillStyle = c; g.fillRect(L - 300, y, R - L + 600, 700); for (let n = 0; n < 11; n++) seg(L - 300, y + n * (4 + n), R + 300, y + n * (4 + n), PALE, n ? 0.16 : 0.8, n ? 0.6 : 1.1); };
  const arjuna = (x, y, a = 1, r = 5) => light(x, y, r, GOLD, a), krishna = (x, y, a = 1, r = 5.6) => { light(x, y, r, KRISHNA, a); ring(x, y, r + 5, KRISHNA, 0.75 * a, 1); };
  const dots = (x0, y0, x1, y1, k, c = GOLD, bow = 0) => { for (let n = 0; n <= 22 * k; n++) { const t = n / 22; ell(lerp(x0, x1, t), lerp(y0, y1, t) - Math.sin(Math.PI * t) * bow, 1.2, 1.2); fill(`rgba(${c},0.85)`); } };
  /** 一面旗。ape：阿周那那面，画着猴子（只画卷尾巴的侧影） */
  const flag = (x, y, h, c, now, ape = 0, k = 1) => { seg(x, y, x, y - h, GOLD, 0.95, 1.3 * k); const w = 17 * k, t = y - h, s = Math.sin(now * 2.3 + x) * 2.4 * k; g.beginPath(); g.moveTo(x, t); g.quadraticCurveTo(x + w * 0.5, t + s, x + w, t + 3 * k); g.lineTo(x + w * 0.72, t + 6.4 * k + s * 0.4); g.lineTo(x + w, t + 10 * k); g.quadraticCurveTo(x + w * 0.5, t + 9 * k + s, x, t + 12 * k); g.closePath(); fill(`rgba(${c},0.55)`); ink(GOLD, 0.95, 0.9 * k); if (ape) at(x + 7 * k, t + 6 * k, 0, () => { g.scale(k, k); ell(0, 1.2, 1.9, 2.5); fill('#1a1424'); ell(1.6, -1.8, 1.6, 1.5); fill('#1a1424'); g.beginPath(); g.moveTo(-1.6, 2.6); g.quadraticCurveTo(-6, 3, -5, -1.4); g.quadraticCurveTo(-4.2, -3.6, -2.8, -2.2); ink('26,20,36', 1, 1); }); };
  /** 海螺：螺旋的尾、鼓起来的身、张开的口。口朝右，长约 100 */
  function shell(x, y, k, rot, c = SILVER, a = 1) {
    at(x, y, rot, () => {
      g.scale(k, k); g.globalAlpha = a;
      g.beginPath(); g.moveTo(-54, 2); g.quadraticCurveTo(-40, -13, -26, -17); g.quadraticCurveTo(-4, -35, 22, -28); g.quadraticCurveTo(44, -24, 58, -10); g.quadraticCurveTo(50, 2, 42, 11); g.quadraticCurveTo(18, 29, -8, 21); g.quadraticCurveTo(-34, 15, -54, 2); g.closePath(); fill('#2c3a62'); ink(c, 1, 1.8);
      g.beginPath(); g.moveTo(58, -10); g.quadraticCurveTo(30, -15, 12, 0); g.quadraticCurveTo(4, 9, 0, 21); g.quadraticCurveTo(20, 25, 42, 11); g.quadraticCurveTo(50, 2, 58, -10); g.closePath(); fill('#8a5a62'); ink(c, 0.95, 1.3); for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(54 - n * 3, -8 + n); g.quadraticCurveTo(30 - n * 2, -10 + n * 2.6, 14 + n, 4 + n * 2.4); ink(c, 0.4, 0.6); }
      for (const [u, h] of [[-44, 7], [-35, 11], [-25, 16], [-13, 21], [2, 24]]) { g.beginPath(); g.moveTo(u, -h * 0.9); g.quadraticCurveTo(u + 8, 0, u + 1, h * 0.72); ink(c, 0.85, 1.1); g.beginPath(); g.moveTo(u + 3, -h * 0.9); g.quadraticCurveTo(u + 11, 0, u + 4, h * 0.72); ink(c, 0.35, 0.6); }
      for (let n = 0; n < 6; n++) { ell(-16 + n * 9, -25 - Math.sin((n / 5) * Math.PI) * 5, 2.3, 1.9); fill('#2c3a62'); ink(c, 0.9, 0.9); } seg(-54, 2, -63, 5, GOLD, a, 4.4); for (const u of [-40, 6]) { g.beginPath(); g.moveTo(u, -20); g.quadraticCurveTo(u + 8, 0, u + 2, 17); ink(GOLD, 0.95, 1.6); }
      g.globalAlpha = 1;
    });
  }
  const waves = (x, y, dir, now, c = GOLD, a = 1, far = 210) => { for (let n = 0; n < 6; n++) { const t = (now * 0.32 + n / 6) % 1; g.beginPath(); g.arc(x, y, 14 + t * far, dir - 0.62, dir + 0.62); ink(c, a * 0.85 * (1 - t), 1.8 - t); } };
  /** 一张大弓；(0,0) 是握把，弦在左、箭朝右。pull 拉多满 */
  function gandiva(x, y, k, rot, pull = 0, { arrow = 1, a = 1 } = {}) {
    at(x, y, rot, () => {
      g.scale(k, k); g.globalAlpha = a; const b = pull * 12;
      for (const [w, c] of [[8, '74,48,34'], [1.5, GOLD]]) for (const e of [-1, 1]) { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(9, e * 24, 1 - b, e * 56, -15 - b, e * 76); g.quadraticCurveTo(-20 - b, e * 85, -12 - b, e * 90); ink(c, 1, w); }
      for (const e of [-1, 1]) for (const u of [0.24, 0.5, 0.76]) { const px = lerp(0, -15 - b, u * u) + 5 * Math.sin(u * Math.PI), py = e * u * 78; at(px, py, -e * u * 0.5, () => { g.beginPath(); g.rect(-5, -2.6, 10, 5.2); fill('#8a5a2a'); ink(GOLD, 1, 1); }); } g.beginPath(); g.rect(-4.6, -9, 9.2, 18); fill('#5a3140'); ink(GOLD, 1, 1.3); for (let n = -2; n <= 2; n++) seg(-4.6, n * 3.4, 4.6, n * 3.4, GOLD, 0.7, 0.8);
      const sx = -17 - b - pull * 34; path([[-15 - b, -79], [sx, 0], [-15 - b, 79]]); ink(SILVER, 1, 1.2);
      if (arrow) { seg(sx, 0, 52 - pull * 28, 0, GOLD, 1, 1.9); const tip = 52 - pull * 28; path([[tip, -5.4], [tip + 16, 0], [tip, 5.4], [tip + 4, 0]]); g.closePath(); fill('#c8d4f2'); ink(GOLD, 1, 1); for (let n = 0; n < 4; n++) for (const e of [-1, 1]) seg(sx + 2 + n * 3.4, 0, sx - 3 + n * 3.4, e * 6, SILVER, 0.95, 1); }
      g.globalAlpha = 1;
    });
  }
  const arrow = (x, y, rot, k = 1, a = 1, c = GOLD) => at(x, y, rot, () => { g.scale(k, k); seg(-26, 0, 20, 0, c, a, 1.7); path([[20, -4.4], [33, 0], [20, 4.4], [23, 0]]); g.closePath(); fill(`rgba(200,212,242,${a})`); ink(c, a, 0.9); for (let n = 0; n < 4; n++) for (const e of [-1, 1]) seg(-25 + n * 3.2, 0, -29 + n * 3.2, e * 5, SILVER, 0.9 * a, 0.9); });
  /** 阿周那的战车（侧面）：黑天在前面驾车，四匹白马 */
  function chariot(x, y, k, t, now, { horses = 1, riders = 1 } = {}) {
    if (horses) for (const [dx, dy] of [[70, -7], [62, -3], [78, 2], [68, 7]]) horse(x + dx * k, y + dy * k, k * 1.02, t + dx * 0.13, 1, ['#aab8dc', SILVER, '240,190,96']);
    at(x, y, 0, () => { g.scale(k, k); seg(6, -25, 60, -29, GOLD, 1, 2.6); g.beginPath(); g.moveTo(-46, -16); g.lineTo(12, -16); g.lineTo(19, -36); g.quadraticCurveTo(9, -31, 0, -32); g.lineTo(-42, -32); g.quadraticCurveTo(-52, -34, -55, -44); g.closePath(); fill('#5a3140'); ink(GOLD, 1, 1.7); for (let n = 0; n < 8; n++) { ell(-40 + n * 7, -24, 2.3, 2.3); ink(GOLD, 0.95, 0.9); ell(-40 + n * 7, -24, 0.9, 0.9); fill(`rgba(${GOLD},1)`); } for (const u of [-42, 2]) seg(u, -32, u, -84, GOLD, 1, 2); g.beginPath(); g.moveTo(-56, -80); g.quadraticCurveTo(-20, -112, 16, -80); g.closePath(); fill('#7a4a2c'); ink(GOLD, 1, 1.6); for (let n = -3; n <= 3; n++) { g.beginPath(); g.moveTo(-20 + n * 2, -96); g.quadraticCurveTo(-20 + n * 6, -90, -20 + n * 11, -80); ink(GOLD, 0.6, 0.8); } for (let n = 0; n < 11; n++) { ell(-53 + n * 6.6, -77 + Math.sin(now * 3 + n) * 0.6, 1.7, 2); fill(`rgba(${GOLD},1)`); } flag(-20, -96, 40, '236,190,110', now, 1, 1.5); });
    for (const u of [-34, -2]) spokes(x + u * k, y - 13 * k, 14 * k, t * 0.5); if (riders) { arjuna(x - 24 * k, y - 48 * k, 1, 5.4 * Math.max(0.7, k)); krishna(x + 6 * k, y - 42 * k, 1, 5.4 * Math.max(0.7, k)); }
  }
  /** 从高处斜看的两军：左般度，右俱卢 */
  const host = (e, k, now, tone, y0 = 170, rows = 7) => { for (let r = 0; r < rows; r++) for (let n = 0; n < 17; n++) { const x = 200 + e * (36 + n * (17 + r * 2.2) + r * 5), y = y0 + r * 11, a = cl(k * 1.7 - n * 0.045); if (a <= 0) continue; const j = RND[(r * 17 + n) % 400]; if (r % 3 === 0 && n % 4 === 1) flag(x, y, 23 + r * 2, tone, now + j, 0, 0.7 + r * 0.06); if ((r + n) % 2) seg(x + 2, y + 2, x + 2 - e * 3, y - 11 - r, PALE, 0.6 * a, 0.9); light(x, y + Math.sin(now * 1.3 + j * 9) * 0.6, 1.9 + r * 0.14, tone, 0.95 * a); } };
  /** 车上近景：车板、栏杆、伞盖的柱子。阿周那坐在 (150, 224)、弓在 (232, 246)、黑天在 (276, 178)；两人在车上对话的刻都用它，天、山、地、两军自己先画 */
  const cockpit = () => {
    path([[40, 206], [360, 206], [400, 268], [0, 268]]); g.closePath(); fill('#4a2c38'); ink(GOLD, 1, 1.7); for (let n = 1; n < 12; n++) seg(40 + n * 26.7, 206, n * 33.4, 268, GOLD, 0.35, 0.8); g.beginPath(); g.moveTo(40, 206); g.lineTo(48, 158); g.quadraticCurveTo(200, 146, 352, 158); g.lineTo(360, 206); g.closePath(); fill('rgba(90,49,64,0.94)'); ink(GOLD, 1, 1.7); for (let n = 0; n < 13; n++) { ell(68 + n * 22, 182, 6, 6); ink(GOLD, 0.9, 1.1); for (let m = 0; m < 6; m++) seg(68 + n * 22, 182, 68 + n * 22 + Math.cos(m * 1.05) * 6, 182 + Math.sin(m * 1.05) * 6, GOLD, 0.45, 0.6); } for (const x of [56, 344]) { seg(x, 160, x, -60, GOLD, 1, 4); for (let n = 0; n < 9; n++) seg(x - 3, 150 - n * 22, x + 3, 146 - n * 22, '90,49,64', 1, 1.4); }
  };
  return { cockpit, hills, ground, arjuna, krishna, dots, flag, shell, waves, gandiva, arrow, chariot, host };
}
