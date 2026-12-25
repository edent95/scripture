// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《出埃及记》第 19 章故事版的画面：来到西奈山下，预备三天，第三天早晨云、火、烟、角声。
// 摩西 金加一根杖，亚伦 橙，以色列人 蓝白，长老 稍大的蓝白，别的民族 灰蓝的小光。上帝没有样子：只有云、火和光。西奈山和第 3、4、18 章的何烈山同一座。
//
// ── 西奈山的共用布景（第 20、24、32、34 章也用）──
//   从本文件 import { sinaiProps }（与引用 exodus-17 的写法一样）；const S = sinaiProps(K);  // 连同旷野、营地、坛、云（exodus-1、16、17）全部零件
//   S.sinai(x, y, w, h, now, { cloud, fire, smoke, bolts, shake, warm })    // 山脚中间在 (x, y)，半宽 w、高 h；每样 0–1，不给就是 0（一座静静的山）
//       cloud 山头的密云有多厚；fire 云里和山顶的火；smoke 整座山冒的烟（像窑烟，往上会高出山顶约一个 h）；bolts 闪电；shake 震动；warm 山被照暖多少
//       平时的山：S.sinai(230, 172, 260, 146, now)；第 19 章那天早晨：{ cloud: 1, fire: 1, smoke: 1, bolts: 1, shake: 1 }；只有云盖着（第 24 章）：{ cloud: 1, fire: 0.5 }
//       要看见烟柱时把山画矮一点（h 约 110，y 约 190）
//   S.trail(x, y, w, h)(t)      上山的路：t 0 山脚 → 1 山顶，返回 [x, y]；配 S.moses(...S.trail(230, 172, 260, 146)(t), 1.3)
//   S.bounds(x, y, rx, ry, k)   山脚外一圈立着的界石，k 立好了几成；(x, y) 是圈的中间，只画靠我们这半圈
//   S.horn(x, y, k)             公羊角，中间在 (x, y)，约 120 宽，吹口在左、喇叭口在右
//   S.blast(x, y, now, a, far)  角声：从 (x, y) 往右传出去的长弧
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AARON, CORE, FIRE, RED, SAND, STRAW, WOOD } from './exodus-1.js';
import { horebProps } from './exodus-4.js';
import { warProps } from './exodus-17.js';

const RND = (() => { const r = seeded(1913); return Array.from({ length: 1000 }, () => r()); })();
const WAY = [[-0.6, 0.02], [-0.3, 0.14], [-0.44, 0.3], [-0.1, 0.42], [-0.27, 0.6], [-0.02, 0.76], [0, 0.96]];

export function sinaiProps(K) {
  const { g, at, ell, fill, ink, path, seg } = K, P = warProps(K), { cloud: puffs, glow, rock, shape, tongue } = P, { mount } = horebProps(K);
  const trail = (x, y, w, h) => (t) => { const m = cl(t) * (WAY.length - 1), i = Math.min(WAY.length - 2, Math.floor(m)), f = m - i; return [x + lerp(WAY[i][0], WAY[i + 1][0], f) * w, y - lerp(WAY[i][1], WAY[i + 1][1], f) * h]; };
  const bolt = (x, y, len, n, a) => { const pts = [[x, y]]; let px = x; for (let m = 1; m <= 6; m++) { px += (RND[n * 7 + m] - 0.5) * len * 0.34; pts.push([px, y + (len * m) / 6]); } path(pts); ink('190,206,255', 0.5 * a, 6); path(pts); ink('250,250,255', a, 2); const [bx, by] = pts[3], e = n % 2 ? 1 : -1; path([[bx, by], [bx + e * len * 0.14, by + len * 0.12], [bx + e * len * 0.2, by + len * 0.32]]); ink('240,244,255', 0.85 * a, 1.2); };
  function sinai(x0, y, w, h, now, { cloud = 0, fire = 0, smoke = 0, bolts = 0, shake = 0, warm = 0 } = {}) {
    const x = x0 + Math.sin(now * 23) * 1.6 * shake, top = y - h;
    if (fire > 0.01) glow(x, top + h * 0.2, w * 1.25, 0.6 * fire);
    // 烟：从山顶和两边的山肩滚滚往上，越高越散
    if (smoke > 0.01) for (let n = 0; n < 54; n++) { const t = (now * 0.075 + n / 54) % 1, u = (RND[n] - 0.5) * 0.9, r = w * (0.07 + t * 0.15), px = x + u * w * (0.55 + t * 0.35) + Math.sin(t * 5 + n) * w * 0.05, py = lerp(top + Math.abs(u) * h * 0.95, top - h * 1.15, t), f = fire * cl(1 - t * 1.9); g.globalAlpha = smoke * Math.min(1, t * 7, (1 - t) * 2.4) * 0.8; ell(px, py, r, r * 0.8); fill(`rgb(${Math.round(lerp(52, 176, f))},${Math.round(lerp(52, 92, f))},${Math.round(lerp(72, 62, f))})`); for (let m = 0; m < 2; m++) { ell(px, py + m * 2, r * (1 - m * 0.3), r * 0.8 * (1 - m * 0.3), 0, Math.PI * 1.05, Math.PI * 1.85); ink(f > 0.4 ? '255,206,150' : '176,176,204', m ? 0.35 : 0.8, m ? 0.6 : 1); } g.globalAlpha = 1; }
    mount(x, y, w, h, 1, Math.max(warm, fire)); if (Math.max(warm, fire) > 0.01) glow(x, top + h * 0.1, h * 0.95, 0.5 * Math.max(warm, fire));
    if (bolts > 0.01) for (let n = 0; n < 5; n++) { const q = 0.45 + 0.55 * cl(Math.sin(now * 1.9 + n * 2.4)), e = (n - 2) / 2; bolt(x + e * w * 0.62, top + h * (0.16 + Math.abs(e) * 0.2), h * (0.44 + RND[n + 90] * 0.12), n, bolts * q); }
    if (fire > 0.01) { for (let n = 0; n < 11; n++) { const u = (n - 5) / 5; tongue(x + u * w * 0.26, top + h * (0.09 + Math.abs(u) * 0.24), h * (0.46 - Math.abs(u) * 0.2) * fire * (0.9 + 0.1 * Math.sin(now * 3 + n)), w * 0.07, now * 3 + n * 2, fire); } glow(x, top + h * 0.02, h * 0.42, 0.95 * fire, CORE); }
    if (cloud > 0.01) { for (const [u, v, s, sd] of [[-0.44, 0.2, 0.3, 40], [0.46, 0.18, 0.3, 90], [0, -0.02, 0.5, 0]]) puffs(x + u * w * (2 - cloud), top + v * h, w * s * lerp(0.6, 1, cloud), h * (0.2 + s * 0.1), now, fire * (u ? 0.45 : 0.85), cloud * (fire > 0.01 && !u ? 0.8 : 1), u ? 20 : 30, sd); }
  }
  const bounds = (x, y, rx, ry, k = 1) => { for (let n = 0; n < 21; n++) { const t = Math.PI * (0.98 - (n / 20) * 0.96), a = ramp(k * 21, n, n + 1.4), px = x + Math.cos(t) * rx, py = y + Math.sin(t) * ry; if (a <= 0) continue; const z = 0.8 + Math.sin(t) * 0.5, h = (7 + RND[n + 60] * 15) * z; at(px, py - (1 - a) * 18, (RND[n + 30] - 0.5) * 0.24, () => { path([[-7 * z, 0], [-8 * z, -h * 0.45], [-5 * z, -h * (0.7 + RND[n + 90] * 0.3)], [1 * z, -h], [5 * z, -h * (0.5 + RND[n + 12] * 0.4)], [8 * z, -h * 0.35], [7 * z, 0]]); g.closePath(); fill('#6a6480'); ink('236,226,240', a, 1.2); seg(-1 * z, -h * 0.8, 1 * z, -h * 0.3, '236,226,240', 0.4 * a, 0.7); }); } };
  const horn = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); const D = () => { shape([[-60, 14], [-34, 34, 0, 24], [30, 14, 40, -26], [48, -34, 62, -30], [64, -12, 56, 2], [36, 42, 0, 46], [-40, 48, -63, 19]]); g.closePath(); }; D(); fill('#6e5238'); ink('246,222,176', 1, 1.8); g.save(); D(); g.clip(); for (let n = 0; n < 13; n++) { const t = n / 12, a = lerp(2.5, -0.5, t); g.beginPath(); g.moveTo(-2 + Math.cos(a) * (30 + t * 8), -12 + Math.sin(a) * 34); g.quadraticCurveTo(-2 + Math.cos(a) * 52, -10 + Math.sin(a) * 50, 2 + Math.cos(a + 0.1) * 72, -8 + Math.sin(a + 0.1) * 66); ink('246,222,176', 0.55, 1.1); } g.restore(); ell(51, -30, 12, 4.6, 0.15); fill('#1c1216'); ink('246,222,176', 1, 1.4); });
  const blast = (x, y, now, a = 1, far = 240, dir = -0.12) => { for (let n = 0; n < 6; n++) { const q = (now * 0.17 + n / 6) % 1, r = 16 + q * far; for (let m = 0; m < 3; m++) { const c = dir + (m - 1) * 0.42 + (RND[n * 3 + m + 600] - 0.5) * 0.16, h = 0.12 + RND[n * 3 + m + 630] * 0.07, e = r + (RND[n * 3 + m + 660] - 0.5) * 16; g.beginPath(); for (let k = -5; k <= 5; k++) { const t = c + (k / 5) * h; g.lineTo(x + Math.cos(t) * e, y + Math.sin(t) * e * 0.9); } ink(STRAW, a * Math.sin(Math.PI * q) * (m === 1 ? 1 : 0.7), 2.8 - q); } } };
  return { ...P, blast, bounds, horn, sinai, trail };
}

export const BEATS = [
  { at: '来到了西奈的旷野', set: 'come', dur: 7, p: { on: 1 } },
  { at: '对着山扎了营', set: 'camp', dur: 7, p: { on: 1 } },
  { at: '摩西上到上帝那里去', set: 'call', dur: 7, p: { on: 1 } },
  { at: '驮在鹰的翅膀上', set: 'eagle', dur: 7.5, p: { on: 1 } },
  { at: '作我珍藏的产业', set: 'treasure', dur: 7, p: { on: 1 } },
  { at: '作祭司的国度', set: 'priests', dur: 7, p: { on: 1 } },
  { at: '全体百姓一齐回答说', set: 'answer', dur: 7, p: { on: 1 } },
  { at: '我要在厚厚的云里', set: 'thick', dur: 7, p: { on: 1 } },
  { at: '叫他们洗衣服', set: 'wash', dur: 7, p: { on: 1 } },
  { at: '又要在四围给百姓划定界限', set: 'bounds', dur: 7.5, p: { on: 1 } },
  { at: '等候第三天', set: 'wait', dur: 8, p: { on: 1 } },
  { at: '山上有雷声', set: 'storm', dur: 7, p: { on: 1 } },
  { at: '他们就站在山脚下', set: 'foot', dur: 7, p: { on: 1 } },
  { at: '西奈山整座冒烟', set: 'smoke', dur: 7.5, p: { on: 1 } },
  { at: '角声越来越响', set: 'horn', dur: 7.5, p: { on: 1 } },
  { at: '耶和华降到山顶', set: 'top', dur: 7.5, p: { on: 1 } },
  { at: '免得他们闯过来', set: 'press', dur: 7, p: { on: 1 } },
  { at: '亚伦同你一起', set: 'down', dur: 7.5, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, seg, sky } = K;
  const S = sinaiProps(K), { altar, blast, bounds, bowl, camp, crowd, day, desert, earth, elder, far, folk, glow, horn, longTent, moses, one, prints, pylon, quad, say, shape, sheep, sinai, sun, tongue, trail } = S;
  const land = (y, c = '#33293a') => { far(y - 2, 0.6); earth(y, c, SAND, 0.6); };
  /** 洗好的一块布，搭在绳子上或石头上；上边中间在 (x, y) */
  const cloth = (x, y, w, h, now, a = 1, c = '222,216,202') => { const q = Math.sin(now * 1.1 + x) * 2.4; g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.quadraticCurveTo(x + w / 2 + q, y + h * 0.5, x + w / 2 + q, y + h); g.quadraticCurveTo(x + q, y + h + 3, x - w / 2 + q, y + h - 1); g.quadraticCurveTo(x - w / 2 + q * 0.6, y + h * 0.5, x - w / 2, y); g.closePath(); fill(`rgba(${c},${0.95 * a})`); ink('255,250,238', a, 1.2); for (const u of [-0.25, 0.05, 0.3]) { g.beginPath(); g.moveTo(x + u * w, y + 1); g.quadraticCurveTo(x + u * w + q * 0.4, y + h * 0.5, x + u * w + q, y + h - 1); ink('150,140,140', 0.55 * a, 0.8); } };
  const people = (y0, y1, n, f = 1, r = 3.6, tremble = 0, now = 0, skip) => { for (let m = 0; m < n * 1.5; m++) { const c = Math.floor(m / 6), x = -160 + ((c * 97.3) % 720) + (RND[m + 300] - 0.5) * 74, v = cl(RND[c + 420] * 0.7 + (RND[m + 460] - 0.2) * 0.5), y = lerp(y0, y1 + 6, v); if (skip?.(x, y)) continue; light(x + Math.sin(now * 21 + m * 2) * tremble, y, r * (0.8 + v * 0.5), LAMP, f); } };

  return {
    come({ s, now }) {
      // 一长队人从左边的谷口走进来，前面露出一座大山
      const k = ramp(s, 0, 6.2); sky(0.4); K.dawn(0.75); far(158, 0.7); sinai(lerp(330, 290, k), 160, 230, 134, now); earth(160, '#3f343e', SAND, 0.6); for (const [pts, c] of [[[[L, 330], [L, 40], [-190, 62], [-120, 100], [-70, 112], [-24, 168], [6, 206], [16, 330]], '#241f3c']]) { path(pts); g.closePath(); fill(c); ink(SAND, 0.9, 1.5); for (const q of [[[-190, 62], [-170, 150], [-200, 260]], [[-120, 100], [-100, 180], [-116, 270]], [[-70, 112], [-52, 190], [-60, 270]]]) { path(q); ink(SAND, 0.4, 1); } } const X = lerp(70, 226, k); for (let n = 0; n < 50; n++) { const d = n * 6.4 + RND[n] * 6, x = X - 16 - d; if (x > 2) folk(x, 222 + (RND[n + 60] - 0.5) * 22 - Math.abs(Math.sin(now * 3 + n)) * 1.2, 1, 3.4 + RND[n + 90]); } one(X - 4, 228, AARON, 5.6, 1, now); moses(X + 12, 216, 1.5);
    },
    camp({ s, now }) {
      // 天黑下来，帐篷一顶顶支起来，门口全对着山
      const k = ramp(s, 0, 5); sky(0.4 + 0.6 * k); K.dawn(0.55 * (1 - k)); far(148, 0.6); sinai(200, 150, 270, 128, now); earth(150, '#2c2638', SAND, 0.6); [[60, 184], [128, 180], [200, 178], [272, 180], [340, 184], [-16, 190], [416, 190], [-96, 194], [496, 194], [20, 220], [104, 218], [200, 216], [296, 218], [380, 220], [-80, 226], [480, 226], [-170, 214], [570, 214]].forEach(([x, y], n) => { const a = ramp(s, 0.2 + n * 0.24, 1.3 + n * 0.24); if (a <= 0) return; longTent(x, y + (1 - a) * 6, y > 205 ? 0.68 : 0.52, 0.25 + 0.7 * a, a); for (let m = 0; m < 3; m++) folk(x - 14 + m * 13, y + 8 + (m % 2) * 4, a, 3); }); moses(200, 246, 1.5);
    },
    call({ s, now }) {
      // 摩西一个人往山上走；山顶亮起一团光，声音从那里下来
      const k = ramp(s, 0.2, 6.2), Q = trail(230, 176, 250, 146); sky(1); far(174, 0.6); sinai(230, 176, 250, 146, now, { warm: 0.5 * k }); earth(176, '#26223a', SAND, 0.6); glow(230, 34, 130, 0.8 * k, CORE); glow(230, 34, 40, 0.9 * k, CORE); prints(Q, k * 0.8, GOLD, 1.1, 0.03); for (let n = 0; n < 26; n++) { const q = (now * 0.22 + RND[n + 700]) % 1, t = 1.75 + (RND[n + 730] - 0.5) * 1.1, r = 24 + q * 92; seg(230 + Math.cos(t) * r, 34 + Math.sin(t) * r, 230 + Math.cos(t) * (r + 9), 34 + Math.sin(t) * (r + 9), CORE, k * Math.sin(Math.PI * q), 1.6); } moses(...Q(k * 0.8), 1.35); camp(0.5, { dy: 26, k: 0.6, skip: (x, y) => y > 210 }); for (let n = 0; n < 30; n++) folk(-120 + RND[n] * 640, 232 + RND[n + 40] * 24, 0.8, 3);
    },
    eagle({ s, now }) {
      // 一只大鹰展开翅膀往右飞，背上驮着一点点小光；左下是埃及的塔门，右边是山
      const k = ramp(s, 0, 6.4); sky(0.8); K.dawn(0.25); far(236, 0.7); earth(242, '#26223a', SAND, 0.5); pylon(48, 242, 0.62); sinai(388, 240, 118, 84, now); glow(388, 156, 70, 0.6 * k, CORE); const x = lerp(90, 196, k), y = lerp(178, 112, k) + Math.sin(now * 1.3) * 3, fl = Math.sin(now * 1.7) * 7; glow(x, y, 150, 0.28, GOLD);
      at(x, y, 0.85, () => { const B = '#5a4030', E = '240,206,150'; shape([[-9, 34], [-22, 66], [0, 72, 22, 66], [9, 34]]); g.closePath(); fill('#6e5038'); ink(E, 1, 1.4); for (let n = -3; n <= 3; n++) seg(n * 2, 38, n * 6, 67, E, 0.6, 0.9); for (const e of [-1, 1]) { const f = (a, b) => [e * a, b]; g.beginPath(); g.moveTo(...f(8, -22)); g.quadraticCurveTo(...f(52, -48 - fl), ...f(98, -34 - fl)); for (let n = 0; n < 6; n++) { const tx = 134 - n * 7, ty = -34 - fl + n * 13; g.lineTo(...f(tx, ty)); g.lineTo(...f(103 - n * 8, -20 - fl + n * 9)); } g.quadraticCurveTo(...f(40, 34), ...f(9, 24)); g.closePath(); fill(B); ink(E, 1, 1.5); for (let n = 0; n < 9; n++) { g.beginPath(); g.moveTo(...f(16 + n * 9, -24 - Math.sin(n * 0.4) * 9 - fl * n * 0.1)); g.quadraticCurveTo(...f(22 + n * 9, 0), ...f(18 + n * 8, 26 - n * 1.6)); ink(E, 0.45, 0.9); } } shape([[-9, -26], [-13, 8, -8, 38], [0, 44, 8, 38], [13, 8, 9, -26], [8, -46, 0, -48], [-8, -46, -9, -26]]); g.closePath(); fill('#7a5a3c'); ink(E, 1, 1.4); shape([[-7, -42], [-8, -56, 0, -58], [8, -56, 7, -42]]); g.closePath(); fill('#e6d6b4'); ink(E, 1, 1.2); path([[-3, -57], [0, -67], [3, -57]]); g.closePath(); fill('rgb(236,178,84)'); ink(E, 1, 1); for (const [a, b, r] of [[0, -20, 5.4], [-7, -2, 5], [7, 2, 5], [-2, 16, 4.8], [-28, -14, 5], [-48, -20, 4.6], [-38, 2, 4.8], [28, -14, 5], [48, -20, 4.6], [38, 2, 4.8], [-66, -18, 4.2], [66, -18, 4.2]]) light(a, b, r, LAMP, 1); });
    },
    treasure({ s, now }) {
      // 大地上到处是各族的灯火；其中一小群被收拢到一起，围上一圈光
      const k = ramp(s, 0.4, 5.4); sky(1); far(96, 0.7); earth(104, '#1f2036', SAND, 0.5); for (const [x, y, w, h] of [[-90, 124, 120, 24], [330, 118, 130, 22], [520, 128, 120, 26]]) { shape([[x - w / 2, y], [x - w * 0.2, y - h, x, y - h], [x + w * 0.25, y - h, x + w / 2, y]]); g.closePath(); fill('#1a2446'); ink(PALE, 0.6, 1); } [[-120, 150], [-40, 176], [56, 134], [130, 128], [286, 132], [352, 158], [440, 140], [520, 180], [40, 212], [-70, 236], [330, 226], [420, 238], [70, 252], [270, 258], [600, 230]].forEach(([x, y], c) => { for (let n = 0; n < 11; n++) light(x + (RND[c * 11 + n] - 0.5) * 60, y + (RND[c * 11 + n + 200] - 0.5) * 22, 2.4 + y * 0.004, '140,158,206', 0.85); }); glow(196, 186, 130, 0.65 * k, GOLD); glow(196, 186, 60, 0.7 * k, CORE); for (let n = 0; n < 40; n++) { const t = RND[n + 500] * TAU, q = Math.sqrt(RND[n + 540]), z = lerp(1.9, 1, k); light(196 + Math.cos(t) * q * 44 * z, 188 + Math.sin(t) * q * 19 * z, lerp(3.4, 4.8, k), k > 0.5 ? '255,232,186' : LAMP, 1); }
    },
    priests({ s, now }) {
      // 坛上的火和烟往上；一大片人站在坛前，光从坛那边传过他们，再传到外面别的民族
      const k = ramp(s, 0.4, 6); sky(0.9); K.dawn(0.2); land(140, '#2c2638'); glow(200, 130, 190, 0.5); for (let n = 0; n < 6; n++) tongue(176 + n * 10, 120, 34 - Math.abs(n - 2.5) * 5, 11, now * 3 + n * 2, 1); altar(200, 172, 0.92, 1); for (let n = 0; n < 14; n++) { const t = (now * 0.1 + n / 14) % 1, r = 5 + t * 14; ell(200 + Math.sin(t * 6 + n) * 7 * t, 84 - t * 120, r, r * 0.8); fill(`rgba(180,174,194,${0.26 * Math.sin(Math.PI * t)})`); } for (let n = 0; n < 130; n++) { const t = Math.PI * (RND[n + 300] * 1.24 - 0.12), q = RND[n + 440], d = 0.42 + q * 1.35, x = 200 + Math.cos(t) * 160 * d, y = 176 + Math.sin(t) * 54 * d; if (y < 168 || y > 270) continue; const a = ramp(k * 1.5 - d * 0.62, 0, 0.35), own = d < 0.95; light(x, y, own ? 4.4 : 3.2, a > 0.5 ? (own ? '255,232,186' : '236,206,150') : own ? LAMP : '140,158,206', own ? 1 : 0.6 + 0.4 * a); }
    },
    answer({ s, now }) {
      // 摩西对着众人；所有的人同时出声，声音汇成一股往山上去
      const k = ramp(s, 0.6, 3); sky(0.8); K.dawn(0.25); far(150, 0.6); sinai(300, 152, 210, 122, now, { warm: 0.4 }); glow(300, 32, 90, 0.7, CORE); land(152); for (let n = 0; n < 5; n++) elder(148 + n * 26, 182 + (n % 2) * 7, 1, 5); moses(222, 164, 1.6); people(200, 264, 80, 1, 4.2); for (let n = 0; n < 60; n++) { const t = (now * 0.2 + RND[n + 200]) % 1, x0 = -60 + RND[n + 260] * 520, x = lerp(x0, 296, t ** 1.5), y = lerp(206, 44, t), x1 = lerp(x0, 296, cl(t + 0.05) ** 1.5), y1 = lerp(206, 44, cl(t + 0.05)); seg(x, y, lerp(x, x1, 0.5), lerp(y, y1, 0.5), LAMP, 0.35 * k * Math.sin(Math.PI * t), 1.2); ell(x, y, 2.4, 2.4); fill(`rgba(${n % 3 ? LAMP : GOLD},${k * Math.sin(Math.PI * t)})`); }
    },
    thick({ s, now }) {
      // 厚厚的云从两边聚过来，压到山头上，云里有光
      const k = ramp(s, 0.2, 5.6); sky(1); far(172, 0.6); sinai(200, 174, 250, 128, now, { cloud: k, warm: 0.4 * k }); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) S.cloud(200 + e * lerp(330 + n * 90, 96 + n * 96, k), 50 + n * 9, 74, 27, now, 0.1 * k, 1, 22, 30 + n * 60 + (e > 0 ? 200 : 0)); S.cloud(200, 58, 100, 36, now, 0.8 * k, k, 34, 7); earth(174, '#26223a', SAND, 0.6); glow(200, 100, 160, 0.45 * k, CORE); moses(200, 232, 2); people(214, 262, 60, 0.9, 3.8, 0, 0, (x) => Math.abs(x - 200) < 46);
    },
    wash({ s, now }) {
      // 大陶盆里洗衣服；洗好的一块块搭在石头和绳子上
      const k = cl(s / 6); day(0.7); far(134, 0.7); sinai(330, 138, 160, 92, now); earth(138, '#463a3e', SAND, 0.6); for (const x of [12, 236]) seg(x, 206, x + 2, 128, WOOD, 1, 4); g.beginPath(); g.moveTo(14, 134); g.quadraticCurveTo(124, 146, 238, 134); ink(STRAW, 1, 1.6); [[44, 138, 36], [90, 141, 42], [140, 141, 38], [188, 138, 40]].forEach(([x, y, w], n) => { const a = ramp(s, 0.4 + n * 1.2, 1.5 + n * 1.2); if (a > 0) cloth(x, y, w, [50, 34, 56, 40][n] * a, now, a, ['206,190,160', '150,92,78', '196,186,170', '122,128,150'][n]); }); for (const [x, y, c] of [[92, 232, 0], [214, 238, 1], [324, 222, 2], [-60, 236, 3], [470, 236, 4]]) { bowl(x, y, 0.78, 0.0); ell(x, y + 1, 34, 7); fill('#3f78b8'); ink(LAMP, 0.9, 1.1); for (let n = 0; n < 2; n++) { ell(x + Math.sin(now * 2 + n) * 5, y + 1, 18 - n * 8, 3.6 - n * 1.4); ink(LAMP, 0.7, 0.9); } const d = Math.sin(now * 2.6 + c) * 5; shape([[x - 27, y - 20 + d], [x - 12, y - 11, x, y - 12], [x + 12, y - 11, x + 29, y - 18 - d], [x + 27, y - 6, x + 15, y + 3], [x, y + 6, x - 14, y + 3], [x - 26, y - 6, x - 27, y - 20 + d]]); g.closePath(); fill(['#a8644e', '#b8a47e', '#7c84a0'][c % 3]); ink('255,240,214', 1, 1.2); for (const q of [-0.6, 0, 0.6]) { g.beginPath(); g.moveTo(x + q * 26, y - 12 - Math.abs(q) * 5 + d * -q); g.quadraticCurveTo(x + q * 18, y - 5, x + q * 14, y + 2); ink('150,140,140', 0.7, 0.9); } one(x - 26, y - 20 + d, LAMP, 7, 1, now); one(x + 28, y - 18 - d, LAMP, 6, 1, now); }
    },
    bounds({ s, now }) {
      // 山脚外立起一圈界石；人和羊都停在外面
      const k = cl(s / 5.4); sky(0.7); K.dawn(0.4); far(166, 0.6); sinai(200, 168, 190, 136, now, { warm: 0.3 }); earth(168, '#3a303c', SAND, 0.6); glow(200, 178, 170, 0.3 * k, GOLD); bounds(200, 172, 214, 46, k); const m = ramp(s, 0, 3); people(236, 266, 60, 1, 4, 0, 0, (x) => Math.abs(x - 298) < 66); at(lerp(330, 300, m), 252, 0, () => { g.scale(-1, 1); const w = s * 6 * (m < 0.98 ? 1 : 0); sheep(38, -8, 0.85, w + 2, 0); sheep(-34, 2, 0.8, w + 4, 0); sheep(0, 0, 1.05, w, 0); }); const t = Math.PI * (0.98 - k * 0.96); moses(200 + Math.cos(t) * 232, 184 + Math.sin(t) * 52, 1.5);
    },
    wait({ s, now }) {
      // 太阳过去两回，夜里两回；衣服白白地搭着，大家等，第三天的天边开始亮
      const d = cl(s / 7.4) * 2.25, f = d % 1, up = f < 0.6 ? Math.sin((f / 0.6) * Math.PI) : 0, last = ramp(d, 2, 2.25); sky(1 - 0.75 * (last ? 0.2 : up)); K.dawn(last ? 0.35 * last : up * 0.95); far(142, 0.9); if (!last && f < 0.6) sun(lerp(20, 380, f / 0.6), 126 - up * 92, 13, now); else if (!last) moon(lerp(40, 330, (f - 0.6) / 0.4), 62 - Math.sin(((f - 0.6) / 0.4) * Math.PI) * 26, 1, 0); sinai(300, 146, 200, 112, now, { cloud: 0.7 * last }); earth(146, '#33293a', SAND, 0.6); if (last) glow(-20, 140, 170, 0.55 * last, '246,190,120'); [[56, 200], [150, 196], [246, 202], [340, 198], [-50, 204], [440, 204], [540, 198], [-150, 200]].forEach(([x, y], n) => { longTent(x, y, 0.68, 0.4 + 0.4 * (1 - up)); for (const e of [36, 62]) seg(x + e, y + 3, x + e, y - 21, WOOD, 1, 2); seg(x + 35, y - 19, x + 63, y - 19, STRAW, 1, 1.1); cloth(x + 49, y - 19, 18, 17, now + n, 1); }); people(214, 258, 58, 1, 4.2, 0, 0, (x) => Math.abs(x - 206) < 28); moses(200, 234, 1.8);
    },
    storm({ s, now }) {
      // 第三天天亮：山上浓云、闪电；营里的人都在发抖
      const k = ramp(s, 0, 3.4); sky(0.8); K.dawn(0.4); far(166, 0.6); sinai(224, 168, 240, 128, now, { cloud: k, bolts: ramp(s, 1, 2.6), fire: 0.12 * k }); for (const e of [-1, 1]) for (let n = 0; n < 2; n++) S.cloud(224 + e * (190 + n * 110), 48 + n * 8, 80, 27, now, 0.04, k, 20, 260 + n * 50 + (e > 0 ? 130 : 0)); earth(168, '#2c2638', SAND, 0.6); for (const [x, y] of [[40, 204], [128, 200], [230, 204], [330, 200], [-60, 206], [430, 206], [530, 202], [-160, 204]]) longTent(x, y, 0.7, 0.35); people(214, 262, 80, 0.9, 4, 1.7 * k, now); blast(224, 70, now, 0.9 * ramp(s, 2.4, 3.8), 170, 1.75);
    },
    foot({ s, now }) {
      // 摩西在前，百姓从帐篷那边出来，在界石外面站定
      const k = ramp(s, 0.2, 5.4); sky(0.7); K.dawn(0.5); far(158, 0.6); sinai(262, 160, 250, 132, now, { cloud: 1, bolts: 0.8, fire: 0.25 }); earth(160, '#33293a', SAND, 0.6); for (const [x, y] of [[-150, 214], [-70, 206], [-20, 226], [30, 208]]) longTent(x, y, 0.95, 0.3); bounds(268, 160, 210, 34, 1); for (let n = 0; n < 88; n++) { const x1 = 110 + RND[n] * 330, y1 = 214 + RND[n + 90] * 48, a = ramp(k * 1.4 - RND[n + 180] * 0.4, 0, 1); light(lerp(-120 + RND[n] * 130, x1, a), lerp(222 + RND[n + 90] * 30, y1, a), 4.2, LAMP, 1); } moses(lerp(60, 262, k), lerp(226, 206, k), 1.8);
    },
    smoke({ s, now }) {
      // 火降在山上，整座山冒烟，烟柱滚滚往上，山在震
      const k = ramp(s, 0, 3.6); sky(0.8 - 0.3 * k); far(196, 0.6); glow(200, 120, 330, 0.4 * k, RED); if (k < 0.98) { const fy = lerp(-30, 96, k); for (let n = 0; n < 9; n++) seg(200 + (n - 4) * 7, fy - 40, 200 + (n - 4) * 12, fy - 130 - (n % 3) * 26, n % 2 ? FIRE : CORE, 0.6 * (1 - k), 2); glow(200, fy - 20, 90, 0.9, CORE); } if (k < 0.98) for (let n = 0; n < 5; n++) tongue(200 + (n - 2) * 11, lerp(-30, 96, k) + Math.abs(n - 2) * 5, 60, 18, now * 3 + n * 2, 1 - k * 0.8); sinai(200, 200, 270, 116, now, { fire: ramp(s, 1.6, 4), smoke: ramp(s, 1.4, 4.6), shake: k }); earth(200, '#2c2230', SAND, 0.6); for (let n = 0; n < 7; n++) { const t = (now * 0.5 + n / 7) % 1, e = n % 2 ? 1 : -1, x = 200 + e * (120 + n * 18 + t * 26); at(x, lerp(158 + n * 4, 204, t * t), t * 7, () => { path([[-5, 2], [-3, -4], [4, -3], [5, 3], [0, 5]]); g.closePath(); fill('#5a5470'); ink(PALE, k, 1); }); } people(222, 262, 74, 0.95, 4, 1.4 * k, now);
    },
    horn({ s, now }) {
      // 一只公羊角在云里，声音一道比一道响；底下摩西说话，光从山上回答他
      const k = ramp(s, 0, 5), b = ramp(s, 3.6, 5.6); sky(0.7); far(184, 0.6); sinai(322, 186, 170, 122, now, { cloud: 0.9, fire: 0.9, smoke: 0.5 }); earth(186, '#2c2230', SAND, 0.6); S.cloud(92, 118, 100, 34, now, 0.25, 0.9, 30, 330); horn(96, 92, lerp(0.8, 1.15, k)); blast(154, 60, now, lerp(0.35, 1, k), lerp(90, 270, k), 0.1); moses(196, 232, 2); for (let n = 0; n < 9; n++) { const t = (now * 0.26 + n / 9) % 1; ell(lerp(204, 312, t), lerp(222, 92, t) - Math.sin(t * Math.PI) * 6, 2.3, 2.3); fill(`rgba(${GOLD},${0.95 * ramp(s, 2.4, 3.6) * Math.sin(Math.PI * t)})`); ell(lerp(332, 218, t), lerp(96, 232, t) + Math.sin(t * Math.PI) * 22, 3, 3); fill(`rgba(${CORE},${b * Math.sin(Math.PI * t)})`); } people(228, 264, 50, 0.85, 3.8, 0.8, now, (x) => Math.abs(x - 196) < 40);
    },
    top({ s, now }) {
      // 火和光停在山顶；摩西一个人沿着山路上去，走进云里
      const k = ramp(s, 0.4, 7), Q = trail(200, 214, 300, 170); sky(0.8); far(212, 0.6); sinai(200, 214, 300, 170, now, { cloud: 0.85, fire: 0.75 }); earth(214, '#2c2230', SAND, 0.6); prints(Q, k * 0.86, GOLD, 1.3, 0.024); const [x, y] = Q(k * 0.86); glow(x, y, 44, 0.6, GOLD); moses(x, y - 3, 1.6); people(234, 266, 60, 0.9, 3.6);
    },
    press({ s, now }) {
      // 界石前面：有些人越挤越近，光已经探过了界线；山上的火猛地亮起来，他们停住
      const a = ramp(s, 0, 2.2), b = ramp(s, 4, 5.6); sky(0.6); glow(220, 60, 300, 0.45 + 0.35 * b); far(130, 0.5); sinai(220, 132, 330, 124, now, { cloud: 0.6, fire: 0.6 + 0.4 * b }); earth(134, '#382a34', SAND, 0.6); [[-150, 0], [-96, 1], [-40, 2], [18, 3], [76, 4], [134, 5], [192, 6], [250, 7], [308, 8], [366, 9], [424, 10], [482, 11], [540, 12]].forEach(([x, n]) => { const h = 34 + RND[n] * 12; at(x, 190 + (n % 2) * 4, (RND[n + 20] - 0.5) * 0.16, () => { path([[-14, 0], [-16, -h * 0.6], [-7, -h], [6, -h * 0.95], [15, -h * 0.5], [14, 0]]); g.closePath(); fill('#5a5470'); ink('236,226,240', 1, 1.5); seg(-3, -h * 0.8, 1, -h * 0.3, '236,226,240', 0.4, 0.9); }); }); for (let n = 0; n < 70; n++) { const x = -150 + RND[n + 40] * 700, bold = n % 4 === 0, y = lerp(238 + RND[n + 120] * 30, bold ? lerp(160, 222, b) : lerp(194, 224, b) + RND[n + 120] * 24, a); light(x + Math.sin(now * 14 + n) * b * 1.2, y, 5.4, LAMP, 1); }
    },
    down({ s, now }) {
      // 摩西走下来到界石外，对众人说；亚伦站在他旁边。回头看，山路一直通到云里
      const k = ramp(s, 0.2, 5), Q = trail(250, 184, 240, 142); sky(0.8); K.dawn(0.2); far(182, 0.6); sinai(250, 184, 240, 142, now, { cloud: 0.9, fire: 0.55 }); earth(184, '#2f2736', SAND, 0.6); prints(Q, 0.86, GOLD, 1, 0.03); bounds(250, 182, 214, 28, 1); const [qx, qy] = Q(0.86 * (1 - ramp(k, 0, 0.75))), e = ramp(k, 0.7, 1), x = lerp(qx, 178, e), y = lerp(qy, 226, e); one(206, 230, AARON, 7.4, 1, now); people(222, 266, 80, 1, 4, 0, 0, (px, py) => Math.abs(px - 190) < 44 && py < 252); moses(x, y, lerp(1.3, 1.9, e)); const v = ramp(s, 4.6, 5.6); for (let n = 0; n < 26; n++) { const t = (now * 0.3 + RND[n + 760]) % 1, e = n % 2 ? 1 : -1; ell(190 + e * (22 + t * 150), 230 + (RND[n + 790] - 0.3) * 44 * t, 2.2, 2.2); fill(`rgba(${GOLD},${v * Math.sin(Math.PI * t)})`); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
