// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《撒母耳记下》第 7 章故事版的画面：大卫想给上帝建房子，上帝说要给大卫立一个家。
// 光：大卫 = 金加王冠（窄金额带，和扫罗那顶同一样子），拿单 = 暖白金、外面一大团柔光，以色列人 = 蓝白，仇敌 = 红，大卫的后代 = 比他浅的金，扫罗 = 紫加王冠。
// 上帝不画样子，只有从上面来的金光。约柜照《撒母耳记上》第 1 章，住在大卫搭的帐篷里。
// 「房子」和「家」是同一个词：香柏木的房子一块块化开，变成一代一代往远处去的光（第 9 刻），最后屋子里和路上都是光。
// 全卷统一：约押 暗玫红，拔示巴 淡粉，乌利亚 陶土色，米非波设 淡青绿，押沙龙 亮橙。第 8–12 章共用的布景在这里：zion(K) 给出耶路撒冷、香柏木的房子、约柜的帐篷、大卫、拿单……从这一章 import。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FOE } from './1samuel-1.js';
import { STONE, WOOD } from './1samuel-5.js';
import { SAUL } from './1samuel-10.js';
import { last } from './1samuel-30.js';

export const JOAB = '196,120,150', NATHAN = '255,236,190', BATHSHEBA = '250,206,218', URIAH = '222,164,120', MEPHI = '150,226,200', ABSALOM = '255,150,90', HEIR = '255,220,160', CEDAR = '226,150,104', EARTH = '214,176,130';
const RND = (() => { const r = seeded(2707); return Array.from({ length: 1200 }, () => r()); })();

export function zion(K) {
  const { g, at, ell, fill, ink, path, ring, seg, sky } = K;
  const S = last(K), { ark, box, crown, fade, haze, one, quad, shape } = S;
  /** 大卫：金光；king 王冠显出几成 */
  const dav = (x, y, r = 11, now = 0, { a = 1, king = 1 } = {}) => { haze(x, y, r * 6, r * 5, 0.5 * a); one(x, y, GOLD, r, a, now); if (king > 0.01) crown(x, y - r * 1.2, r / 8.5, king * a); };
  /** 拿单：暖白金的光，外面一大团柔光（不画圈，圈会像眼睛） */
  const nathan = (x, y, r = 11, now = 0, a = 1) => { haze(x, y, r * 6.4, r * 5.4, 0.6 * a, NATHAN); one(x, y, NATHAN, r, a, now); };
  /** 别的有名字的人：一点有颜色的光 */
  const man = (x, y, c, r = 11, now = 0, a = 1) => { haze(x, y, r * 5, r * 4.4, 0.4 * a, c); one(x, y, c, r, a, now); };
  /** 大石头砌的一段墙：r 行，每行高 h */
  const stones = (x0, x1, y, rows, h = 10, seed = 0, a = 1) => { for (let r = 0; r < rows; r++) for (let q = x0, n = 0; q < x1 - 1; n++) { const w = Math.min(x1 - q, h * (1.3 + RND[(n * 7 + r * 31 + seed) % 900] * 1.1)); g.beginPath(); g.roundRect(q, y - h * (r + 1), w - 0.8, h - 0.7, h * 0.3); fill((n + r) % 2 ? '#39425f' : '#434d6b'); ink(STONE, 0.7 * a, 0.8); q += w; } };
  /** 香柏木的平顶房子，底边中间在 (x, y)，宽 190、高约 96：石头基脚，上面横的香柏木板，梁头露在檐下，顶是平的，右边有上屋顶的石阶。built 盖到几成 */
  const cedar = (x, y, k, now, { lit = 1, built = 1, stair = 1, a = 1 } = {}) => fade(a, () => at(x, y, 0, () => {
    g.scale(k, k); const lw = Math.max(1, 0.8 / k), glow = (v) => `rgba(255,206,122,${v * lit})`; haze(0, -44, 140, 80, 0.45 * lit);
    if (stair) for (let n = 0; n < 8; n++) box(86, -10.4 * (n + 1), 8 * (8 - n), 10.4, '#3a4462', STONE, 0.75, lw * 0.8);
    stones(-88, 88, 0, 2, 11, 60);
    const N = 7; for (let n = 0; n < N; n++) { const q = cl(built * N - n); if (q <= 0) break; box(-88, -22 - (n + 1) * 8.6, 176 * q, 8.2, n % 2 ? '#6b3f2c' : '#7a4a32', CEDAR, 0.85, lw * 0.8); for (let m = 0; m < 4; m++) { const u = -80 + RND[n * 5 + m] * 150; if (u + 14 < -88 + 176 * q) seg(u, -26 - n * 8.6, u + 13, -26 - n * 8.6, CEDAR, 0.35, lw * 0.7); } }
    if (built > 0.98) { for (const e of [-88, -46, 46, 88]) box(e - 3.5, -84, 7, 84, '#8a5638', '246,186,136', 1, lw); box(-95, -92, 190, 9, '#8a5638', '246,186,136', 1, lw * 1.2); for (let n = 0; n < 15; n++) { ell(-86 + n * 12.3, -81, 3, 3); fill('#5a3424'); ink(CEDAR, 1, lw * 0.8); } seg(-97, -93, 97, -93, STONE, 1, lw * 2.2);
      for (const e of [-68, 60]) box(e - 6, -62, 13, 13, lit > 0.02 ? glow(0.9) : '#0a1022', '246,186,136', 1, lw); }
    box(-16, -52, 32, 52, '#0a0f1f'); { const q = g.createLinearGradient(0, -52, 0, 0); q.addColorStop(0, glow(0.6)); q.addColorStop(1, `rgba(255,230,168,${lit})`); box(-16, -52, 32, 52, q); } if (built > 0.98) { for (const e of [-19, 19]) box(e - 3, -56, 6, 56, '#8a5638', '246,186,136', 1, lw); box(-25, -62, 50, 8, '#8a5638', '246,186,136', 1, lw); }
  }));
  /** 耶路撒冷：窄窄的山脊上一座小城，下面是一层层石头垒起来的梯形护坡，王的香柏木房子在最高处。坡脚中间在 (x, y)，k=1 时宽 420、高约 150 */
  const HOUSES = [[-112, -58, 24, 17], [-86, -64, 26, 20], [-60, -70, 24, 18], [64, -70, 25, 19], [90, -64, 24, 18], [114, -58, 22, 16], [-98, -80, 22, 15], [-72, -86, 24, 17], [76, -88, 22, 16], [100, -80, 20, 14], [-36, -72, 22, 17], [38, -73, 22, 17]];
  const city = (x, y, k, now, { lit = 0.7, king = 1, glow = 1 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); const lw = Math.max(1, 0.7 / k); haze(0, -86, 180, 80, 0.45 * glow); shape([[-230, 6], [-176, -8, -146, -44], [-120, -74, -84, -92], [-30, -104, 30, -104], [84, -92], [120, -74, 146, -44], [176, -8, 230, 6]]); g.closePath(); fill('#1a2544'); ink(PALE, 0.6, lw);
    for (let n = 0; n < 13; n++) { const e = -1 + n / 6; if (Math.abs(e) < 0.42) continue; shape([[e * 120, -44], [e * 150, -20, e * 200, 2]]); ink(PALE, 0.2, lw * 0.8); }
    HOUSES.forEach(([q, b, w, h], n) => { const on = RND[n + 30] < lit; box(q - w / 2, b - h, w, h, n % 2 ? '#2a3860' : '#24304f', PALE, 0.65, lw * 0.8); seg(q - w / 2 - 2, b - h, q + w / 2 + 2, b - h, STONE, 1, lw * 1.6); box(q - 6, b - h + 5, 5, 6, on ? 'rgba(255,206,122,0.95)' : '#0a1022'); box(q + 3, b - 9, 5, 9, on ? 'rgba(255,206,122,0.8)' : '#0a1022'); if (on) haze(q, b - 8, 18, 14, 0.5); });
    stones(-138, 138, -44, 2, 8, 11); box(-11, -62, 22, 19, `rgba(255,214,140,${0.35 + 0.5 * lit})`, WOOD, 1, lw); box(-15, -65, 30, 5, '#6a4a2e', WOOD, 1, lw);
    for (let r = 0; r < 6; r++) { const y0 = -44 + r * 8, w = 40 + r * 9; stones(-w, w, y0 + 8, 1, 8, 100 + r * 17); seg(-w, y0, w, y0, STONE, 0.85, lw); } // 梯形的石头护坡，一级一级
    if (king) cedar(0, -78, 0.42, now, { lit, stair: 0 });
  });
  /** 约柜的帐篷：大卫搭的，粗布的顶，前面的幔子挽在两边。底边中间在 (x, y)，宽 130、高约 96 */
  const arkTent = (x, y, k, now, { a = 1, glow = 1, open = 1, sway = 1 } = {}) => fade(a, () => at(x, y, 0, () => {
    g.scale(k, k); const w = Math.sin(now * 0.9) * 1.6 * sway; haze(0, -40, 130, 86, 0.8 * glow);
    for (const e of [-1, 1]) { seg(e * 58, -74, e * 92, 2, STONE, 0.8, 1); seg(e * 92, -4, e * 92, 5, WOOD, 1, 2.4); }
    quad([[-60, 0], [-56, -72], [56, -72], [60, 0]], '#101530'); haze(0, -26, 60, 44, 1.1 * glow); ark(0, -5, 0.6, now, { glow });
    for (const e of [-1, 1]) { const u = lerp(8, 34, open); shape([[e * 58, -74], [e * 6, -74], [e * lerp(3, 18, open), -52, e * (u + w * 0.4), -34], [e * lerp(4, 46, open), -18, e * (lerp(6, 42, open) + w), 0], [e * 61, 0]]); g.closePath(); fill('#34406e'); ink('150,170,226', 1, 1.2); for (let n = 0; n < 4; n++) { const q = 0.2 + n * 0.24; shape([[e * lerp(8, 58, q), -72], [e * lerp(u + 3, 58, q), -36, e * lerp(lerp(8, 46, open), 60, q), -1]]); ink(n % 2 ? '120,104,178' : '104,128,196', 0.55, 1.1); } }
    shape([[-66, -70], [-58, -84, -50, -88], [0, -80, 50, -88], [58, -84, 68, -68], [40, -64, 20, -67], [0, -65, -24, -66], [-44, -64, -66, -70]]); g.closePath(); fill('#5b4657'); ink('226,196,190', 1, 1.4); for (const e of [-38, -20, 0, 20, 38]) seg(e, -83 - Math.abs(e) * 0.07, e * 1.1, -67, '226,196,190', 0.35, 0.8); for (const e of [-58, 58]) box(e - 2.5, -76, 5, 78, '#7a5634', WOOD, 1, 1);
  }));
  /** 香柏木房子的里面：竖的木板墙、木柱、石头地。FY 地面高；win 窗、door 门在哪，view 窗外 */
  const cedarRoom = (now, { FY = 200, win = null, door = null, open = 1, view = null, dark = 0, lampX = null } = {}) => {
    g.fillStyle = '#3a2530'; g.fillRect(L, -400, R - L, 1100); for (let x = L, n = 0; x < R; x += 20, n++) { box(x, -400, 19.4, FY + 400, n % 2 ? '#442b30' : '#3c2730'); seg(x, -200, x, FY, CEDAR, 0.3, 0.9); const u = RND[n + 200] * 150; shape([[x + 8, u], [x + 12, u + 14, x + 8, u + 30]]); ink(CEDAR, 0.18, 0.8); }
    box(L, 18, R - L, 12, '#7a4a32', CEDAR, 1, 1.2); for (let n = -9; n < 18; n++) { ell(n * 46 + 14, 37, 6, 6); fill('#5a3424'); ink(CEDAR, 1, 1); }
    if (win !== null) { g.save(); g.beginPath(); g.rect(win - 22, 76, 44, 44); fill('#0a1022'); g.clip(); (view ?? (() => sky(1)))(); g.restore(); box(win - 22, 76, 44, 44, null, '246,186,136', 1, 1.6); box(win - 28, 70, 56, 7, '#8a5638', '246,186,136', 1, 1.1); box(win - 27, 119, 54, 6, '#8a5638', '246,186,136', 1, 1.1); }
    if (door !== null) { const q = g.createLinearGradient(0, FY - 96, 0, FY); q.addColorStop(0, `rgba(120,104,120,${open})`); q.addColorStop(1, `rgba(255,220,156,${open})`); box(door - 25, FY - 96, 50, 96, '#0a0f1f'); box(door - 25, FY - 96, 50, 96, q); for (const e of [-1, 1]) box(door + e * 29 - 5, FY - 100, 10, 100, '#8a5638', '246,186,136', 1, 1.2); box(door - 40, FY - 108, 80, 10, '#8a5638', '246,186,136', 1, 1.3); }
    g.fillStyle = '#2b2a42'; g.fillRect(L, FY, R - L, 500); seg(L, FY, R, FY, STONE, 0.9, 1.3); for (let n = 1; n < 8; n++) seg(L, FY + n * (5 + n), R, FY + n * (5 + n), STONE, 0.14, 0.7);
    if (dark) { g.fillStyle = `rgba(6,8,20,${0.6 * dark})`; g.fillRect(L, -400, R - L, 1100); } if (lampX !== null) { box(lampX - 17, 128, 34, 5, '#8a5638', CEDAR, 1, 1); S.lamp(lampX, 122, now, 0.9); }
  };
  /** 地上矮矮的木桌，上面摆着饼、碗、陶杯；底边中间在 (x, y)，半宽 w */
  const table = (x, y, w, now, n = 5) => { quad([[x - w, y], [x - w * 0.86, y - 24], [x + w * 0.86, y - 24], [x + w, y]], '#6b4030', CEDAR, 1, 1.4); quad([[x - w, y], [x + w, y], [x + w, y + 6], [x - w, y + 6]], '#52301f', CEDAR, 1, 1); for (const e of [-0.86, 0.86]) box(x + e * w - 3, y + 6, 6, 9, '#52301f', CEDAR, 1, 1); for (let m = 0; m < n; m++) { const u = x + lerp(-w * 0.76, w * 0.76, n > 1 ? m / (n - 1) : 0.5), v = y - 8 - (m % 2) * 7; if (m % 3 === 1) S.bowl(u, v + 3, 0.8); else { S.loaf(u - 4, v, 8); if (m % 3 === 0) S.loaf(u + 5, v - 4, 7); } } };
  /** 一代代的光：沿着 P 往远处去，t 亮到第几成 */
  const line = (P, n, t, now, { r0 = 9, r1 = 3, c = HEIR } = {}) => { for (let m = n - 1; m >= 0; m--) { const q = n > 1 ? m / (n - 1) : 0, a = cl(t * (n + 1) - m); if (a <= 0.01) continue; const [x, y] = P(1 - (1 - q) ** 1.6), r = lerp(r0, r1, q); haze(x, y, r * 4, r * 3.4, 0.6 * a, c); one(x, y, m ? c : GOLD, r * (0.6 + 0.4 * a), a, now); } };
  return { ...S, arkTent, cedar, cedarRoom, city, dav, line, man, nathan, stones, table };
}

export const BEATS = [
  { at: '使他四面平安', set: 'rest', dur: 6.5, p: {} },
  { at: '却住在帐篷的幔子里', set: 'two', dur: 7, p: {} },
  { at: '凡你心里想的', set: 'wish', dur: 6.5, p: {} },
  { at: '当天夜里，耶和华的话', set: 'night', dur: 7, p: {} },
  { at: '在帐幕里走来走去', set: 'wander', dur: 8, p: {} },
  { at: '你们为什么不给我建', set: 'tribes', dur: 7, p: {} },
  { at: '从羊群后面，把你召来', set: 'pasture', dur: 7.5, p: {} },
  { at: '你无论走到哪里', set: 'cleared', dur: 7.5, p: {} },
  { at: '把他们栽种在那里', set: 'plant', dur: 7.5, p: {} },
  { at: '要为你建立一座房子', set: 'turn', dur: 8, p: {} },
  { at: '你与你的祖先同睡', set: 'sleep', dur: 7.5, p: {} },
  { at: '他要为我的名建造', set: 'build', dur: 7.5, p: {} },
  { at: '我要作他的父亲', set: 'rod', dur: 8, p: {} },
  { at: '你的宝座也要永远坚立', set: 'throne', dur: 8, p: {} },
  { at: '拿单就照这一切话', set: 'tell', dur: 6.5, p: {} },
  { at: '坐在耶和华面前', set: 'sit', dur: 7.5, p: {} },
  { at: '说到很久以后的事', set: 'far', dur: 7.5, p: {} },
  { at: '你认识你的仆人', set: 'known', dur: 7, p: {} },
  { at: '除了你以外也没有别的神', set: 'none', dur: 7, p: {} },
  { at: '把他们从埃及赎出来', set: 'out', dur: 8, p: {} },
  { at: '他才鼓起勇气', set: 'heart', dur: 7, p: {} },
  { at: '愿你仆人的家，因你的赐福', set: 'bless', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, ring, seg, sky } = K;
  const Z = zion(K), { above, arkTent, box, cam, cedar, cedarRoom, circlet, city, crown, curve, dav, day, dots, dry, fade, foe, folk, haze, hill, host, house, land, line, mat, motes, nathan, olive, one, out, ph, prints, quad, road, rock, room, saul, say, seat, shape, sheep, spear, stones, tent, tufts } = Z;
  const crook = (x, y, k = 1) => at(x, y, 0.05, () => { for (const [c, w] of [['120,86,54', 4], ['255,226,158', 1.5]]) { g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -36 * k); g.bezierCurveTo(0, -48 * k, 13 * k, -48 * k, 12 * k, -36 * k); ink(c, 1, w * k); } });
  /** 只在心里的房子：一点点的轮廓 */
  const ghost = (x, y, k, a, now) => { if (a <= 0.01) return; const P = [[-88, 0], [-88, -92], [88, -92], [88, 0]]; for (let m = 0; m < 3; m++) { const [u, v] = P[m], [p, q] = P[m + 1]; for (let n = 0; n < 16; n++) { ell(x + lerp(u, p, n / 16) * k, y + lerp(v, q, n / 16) * k, 1.7, 1.7); fill(`rgba(${CEDAR},${a * (0.75 + 0.25 * Math.sin(now * 2 + n))})`); } } for (const [e, v, w, h] of [[-14, -46, 28, 46], [-62, -64, 14, 14], [48, -64, 14, 14]]) for (let n = 0; n < 12; n++) { const q = n / 12, i = Math.floor(q * 4), f = q * 4 - i, [u, z] = [[e + w * f, v], [e + w, v + h * f], [e + w * (1 - f), v + h], [e, v + h * (1 - f)]][i]; ell(x + u * k, y + z * k, 1.2, 1.2); fill(`rgba(${CEDAR},${0.8 * a})`); } };
  /** 列国的神：立石，或刻了纹的木柱；不画样子 */
  const idol = (x, y, k, wood, rot = 0) => at(x, y, rot, () => { g.scale(k, k); if (wood) { shape([[-8, 0], [-6, -40, -9, -78], [0, -84, 9, -78], [6, -40, 8, 0]]); g.closePath(); fill('#6a4a2e'); ink(WOOD, 1, 1.5); for (const v of [-14, -30, -46, -62]) { seg(-7, v, 7, v - 3, WOOD, 0.9, 1.4); seg(-7, v - 5, 7, v - 8, WOOD, 0.5, 1); } } else { path([[-15, 0], [-19, -26], [-13, -52], [-4, -74], [5, -68], [9, -44], [17, -22], [14, 0]]); g.closePath(); fill('#4b5572'); ink(STONE, 1, 1.5); for (const [u, v] of [[-8, -40], [4, -26], [2, -52]]) seg(u, v, u + 6, v + 4, STONE, 0.4, 1); } });
  return {
    rest({ now, s }) {
      const t = ramp(s, 0.6, 5.4); sky(0.95); land(196); city(200, 236, 1.08, now, { lit: 0.4 + 0.6 * t }); dav(200, 104, 10, now); for (let n = 0; n < 34; n++) { const e = n % 2 ? 1 : -1, u = 200 + e * (lerp(122, 250, t) + RND[n] * 70), v = 206 + RND[n + 40] * 52; foe(u, v, 4.4, 1 - 0.85 * t); if (n % 3 === 0) spear(u + 6, v + 8, 28, 1 - t, e * -0.25); } // 四面的红光都退远了
    },
    two({ now, s }) {
      sky(0.9); land(192); const t = ramp(s, 1.6, 4.4); cedar(118, 216, 1.02, now); arkTent(320, 232, 0.86, now, { a: lerp(0.15, 1, t), glow: 0.4 + 0.6 * t }); dav(84, 238, 12, now); nathan(150, 240, 11, now); dots((q) => [lerp(168, 250, q), 236 - Math.sin(q * Math.PI) * 14], ramp(s, 3, 5.4), GOLD, 9, 1.7);
    },
    wish({ now, s }) {
      sky(0.9); land(192); const t = ramp(s, 1.2, 5.4); arkTent(250, 236, 0.9, now); ghost(250, 240, 1.32, t, now); dav(64, 236, 12, now); nathan(128, 238, 11, now); say(128, 238, Math.PI, now, NATHAN, 1 - t * 0.6, 26, 18, 0.4); dots((q) => [lerp(80, 140, q), lerp(218, 150, q) - Math.sin(q * Math.PI) * 20], t, GOLD, 10, 1.7);
    },
    night({ now, s }) {
      const t = ramp(s, 0.6, 4), k = ramp(s, 3.4, 6.4); room(now, { FY: 200, win: 330, view: () => { sky(1); K.moon(334, 92, 0.9); } }); above(170, t, now, -70); mat(170, 256, 92); haze(170, 232, 100, 60, 0.8 * t, NATHAN); nathan(170, lerp(236, 226, t), 14, now, lerp(0.45, 1, t)); ghost(62, 192, 0.62, ramp(s, 0.2, 1.4) * (1 - k), now); motes(62, 165, 10, 60, -Math.PI, 0, now, Math.sin(Math.PI * cl(k)), { n: 18, flow: 0.2, c: CEDAR }); // 那所房子的影子散掉了
    },
    wander({ now, s }) {
      day(0.45); dry(170, now, 1.1); const t = lerp(0.16, 0.86, ramp(s, 1.2, 6)), up = ramp(s, 6, 7.6), P = curve([-40, 190], [120, 262], [230, 184], [336, 236]), [x, y] = P(t); above(x, 0.8, now, -60); road(P, 24, 40, 0.5); [0.16, 0.5].forEach((q) => { const [u, v] = P(q), a = ramp(t, q + 0.02, q + 0.12); if (a > 0) { fade(a * 0.75, () => { quad([[u - 34, v - 26], [u + 34, v - 26], [u + 40, v - 12], [u - 40, v - 12]], 'rgba(18,20,44,0.5)', STONE, 0.7, 1); for (const e of [-37, 0, 37]) { ell(u + e, v - 12, 2.6, 1.6); fill(`rgb(${WOOD})`); } }); } }); // 帐幕拆走以后，地上留下的印子
      host(P, t * 0.96, 46, now, { wide: 40, tail: 0.24, r: 3.4, spears: 0 }); prints(P, t, GOLD, 1, 0.04); { const a = 1 - ramp(s, 0.7, 2), [u, v] = P(0.16); arkTent(u, v + 12, 0.8, now, { a }); arkTent(x, y + 16, 0.9, now, { a: up }); } fade(cl(ramp(s, 1, 2) * (1 - up) * 1.4), () => ph.carry(x, y + 12, lerp(0.66, 0.8, t), now, { c: LAMP, walk: t < 0.86 ? 1 : 0 }));
    },
    tribes({ now, s }) {
      day(0.3); dry(120, now, 1); const h = (s / 7) * 13; arkTent(200, 214, 0.72, now); for (let n = 0; n < 12; n++) { const a = -Math.PI / 2 + ((n + 0.5) / 12) * Math.PI * 2, x = 200 + Math.cos(a) * 158, y = 196 + Math.sin(a) * 62, on = cl(h - n); tent(x - 9, y + 4, 0.72, 0.35 + 0.6 * on); tent(x + 11, y + 8, 0.62, 0.35 + 0.6 * on); haze(x, y, 32, 24, 1.1 * on); for (let m = 0; m < 4; m++) folk(x - 14 + m * 10, y + 14 + (m % 2) * 4, 3, 0.55 + 0.45 * on); } above(200, 0.5, now, -110);
    },
    pasture({ now, s }) {
      const t = ramp(s, 1.4, 6); day(0.55); land(176); hill(92, 116, 150, 200, '#26364e'); [[40, 122], [74, 116], [118, 118], [58, 142], [104, 144]].forEach(([x, y], n) => sheep(x, y + 6, 0.62, 1 + n, 0.5 + 0.5 * Math.sin(now * 0.5 + n * 2))); city(350, 196, 0.42, now, { lit: 0.8 }); const P = curve([92, 116], [150, 150], [150, 230], [256, 226]), [x, y] = P(t); above(x, 0.7 + 0.3 * t, now); crook(100, 122, 0.8); prints(P, t, GOLD, 1.2, 0.055); for (let n = 0; n < 26; n++) { const u = 290 + RND[n + 20] * 100, v = 212 + RND[n + 60] * 44; folk(u, v, 4, 0.3 + 0.6 * t); } dav(x, y - 4, lerp(7, 13, t), now, { king: ramp(s, 5, 6.6) }); // 牧杖留在山坡上
    },
    cleared({ now, s }) {
      const t = ramp(s, 0.2, 6.6), P = curve([-10, 236], [120, 250], [220, 190], [330, 224]), [x, y] = P(lerp(0.06, 0.86, t)); day(0.35); land(166); road(P, 40, 26); above(x, 1, now); prints(P, lerp(0.06, 0.84, t), GOLD, 1.2, 0.05); for (let n = 0; n < 22; n++) { const q = 0.2 + (n / 22) * 0.82, [u0, v0] = P(Math.min(1, q)), u = u0 + (RND[n + 10] - 0.5) * 22 + (q > 1 ? 20 : 0), v = v0 + (RND[n + 50] - 0.5) * 62, near = lerp(0.06, 0.86, t) > q - 0.12; if (near) out(u, v, 4.6, FOE, 0.9); else { foe(u, v, 5.4); if (n % 2) spear(u + 7, v + 9, 30, 1, -0.2); } } dav(x, y - 8, 14, now);
    },
    plant({ now, s }) {
      const t = s / 7; day(0.6); land(150); hill(200, 104, 330, 210, '#26364e'); for (let r = 0; r < 4; r++) { const y = 150 + r * 27; g.beginPath(); for (let x = L; x <= R; x += 12) g.lineTo(x, y + 9 + Math.sin(x * 0.02 + r) * 4); ink(EARTH, 0.7, 1.6); for (let n = 0; n < 10; n++) { const x = 16 + n * 41 + (r % 2) * 18 + (RND[r * 10 + n] - 0.5) * 14, Y = y + 6 + Math.sin(x * 0.02 + r) * 4, q = ramp(t * 1.35, 0.05 + RND[r * 10 + n + 50] * 0.45, 0.3 + RND[r * 10 + n + 50] * 0.45), h = ramp(t * 1.2, 0.35 + RND[r * 10 + n + 90] * 0.4, 0.7 + RND[r * 10 + n + 90] * 0.4), k = 0.75 + r * 0.14; if (q <= 0) continue; if ((n * 3 + r) % 4 === 0 && h > 0) house(x, Y, 0.26 * k * (0.5 + 0.5 * h), now, { stair: 0, lit: h }); else if (h > 0) { seg(x, Y, x, Y - 16 * k * h, '150,120,90', 1, 1.8); for (const [e, f] of [[-1, 0.5], [1, 0.65], [-1, 0.82], [1, 0.95], [0, 1.1]]) { ell(x + e * 5 * k * h, Y - 17 * k * h * f, 4.4 * k * h, 2.6 * k * h, e * -0.5); fill('#3c6a58'); ink('168,226,180', 0.9, 0.9); } } folk(x + 6, lerp(Y - 70, Y - 3, q), 3.6 * k, q); } } above(200, 0.7, now, -120);
    },
    turn({ now, s }) {
      // 木头的房子一点一点化开，每一点光走出去，变成一代一代的人
      const t = ramp(s, 1.4, 7.2), D = 0.62 * ramp(s, 1, 4.6); sky(0.9); land(186); above(200, 0.8, now); cedar(200, 222, 1.28, now, { a: 1 - D, lit: 1 });
      for (let n = 0; n < 48; n++) { const e = n % 4, q = Math.floor(n / 4) / 12, [hx, hy] = e === 0 ? [lerp(-88, 88, q), -92] : e === 1 ? [-88, -92 * q] : e === 2 ? [88, -92 * q] : [lerp(-80, 80, q), -46], w = n / 48, gen = [0, 1, 1, 2, 2, 2, 3, 3, 3, 3][n] ?? 4 + Math.floor((n - 10) / 8), k = ramp(t, w * 0.35, 0.62 + w * 0.38), z = 0.8 ** gen, [px, py] = [66 + gen * 48, lerp(250, 150, 1 - z)], m = n - [0, 1, 3, 6][gen], wide = gen < 4 ? gen : 7, i = gen < 4 ? m : (n - 10) % 8, tx = px + (gen < 3 ? 0 : (((i * 3) % 4) / 3 - 0.5) * 34), ty = py + (wide ? i / wide - 0.5 : 0) * 74 * Math.min(1, 0.55 + gen * 0.2) * z ** 0.4, x = lerp(200 + hx * 1.2, tx, k), y = lerp(222 + hy * 1.2, ty, k) - Math.sin(Math.PI * k) * 26, a = ramp(s, 0.6 + w, 2.4 + w); one(x, y, HEIR, lerp(2.4, 1 + 8 * z, k), a, now); } dav(40, 216, 13, now);
    },
    sleep({ now, s }) {
      const t = ramp(s, 0.8, 4), k = ramp(s, 3.8, 6.8); sky(1); land(196); rock([[-40, 262], [-10, 190], [40, 132], [104, 104], [170, 112], [220, 160], [246, 214], [262, 262]], { n: 20 }); quad([[62, 250], [66, 188], [166, 186], [170, 250]], '#080b18', EARTH, 1, 1.6); quad([[56, 190], [58, 179], [174, 177], [176, 188]], '#46425c', EARTH, 1, 1.3); box(72, 236, 86, 8, '#3a3850', EARTH, 0.9, 1); for (const x of [80, 97, 114]) { shape([[x - 6, 231], [x - 5, 236, x, 236], [x + 5, 236, x + 7, 230], [x + 2, 230, x - 6, 231]]); g.closePath(); fill('#5a4636'); ink('214,170,120', 0.9, 1); } above(306, k, now, -80); const x = lerp(196, 146, t), y = lerp(236, 227, t); one(x, y, GOLD, 12, 1 - 0.9 * ramp(s, 2.4, 4.4), now); ring(x, y, 6.5, GOLD, 0.9 * t, 1.5); one(306, lerp(250, 208, k), HEIR, lerp(3, 13, k), k, now); haze(306, 208, 90, 70, 0.9 * k); const c = ramp(s, 3, 6.4); if (c < 0.98) circlet(lerp(196, 306, c), lerp(222, 196, c) - Math.sin(Math.PI * c) * 46, 1.3); else crown(306, 192.4, 1.53); // 大卫的光歇在祖先旁边，王冠到了下一个人那里
    },
    build({ now, s }) {
      const t = ramp(s, 0.4, 5.6), n = 11; day(0.35); land(196); above(244, 0.9, now); const q = Math.floor(t * n); for (let r = 0; r <= Math.min(q, n - 1); r++) { const v = r < q ? 0 : (1 - (t * n - q)) * 22; fade(r < q ? 1 : 0.7, () => stones(168, 322, 226 - r * 10.6 - v, 1, 10.6, 300 + r * 23)); } box(230, 172, 32, 54, '#0a0f1f', STONE, 1, 1.4); { const l = g.createLinearGradient(0, 172, 0, 226); l.addColorStop(0, `rgba(226,170,96,${t})`); l.addColorStop(1, `rgba(255,230,168,${t})`); box(230, 172, 32, 54, l); } if (t > 0.97) { box(160, 104, 170, 9, '#8a5638', '246,186,136', 1, 1.4); for (let m = 0; m < 13; m++) { ell(168 + m * 13, 118, 3.2, 3.2); fill('#5a3424'); ink(CEDAR, 1, 1); } }
      seat(66, 254, 1.15); one(124, 218, HEIR, 13, 1, now); haze(124, 218, 80, 70, 0.8); crown(124, 202.4, 1.53); for (let m = 0; m < 9; m++) folk(lerp(118, 172, RND[m]) + (m % 3) * 74, 246 + RND[m + 30] * 14, 4.6); 
    },
    rod({ now, s }) {
      const hit = ramp(s, 1.4, 2.8) * (1 - 0.18 * ramp(s, 2.8, 3.4)), k = ramp(s, 4.4, 7); sky(0.95); land(200); above(246, 1, now); g.fillStyle = 'rgba(255,220,150,0.09)'; haze(246, 150, 60, 130, 1); one(246, 222, HEIR, 14, lerp(1, 0.72, hit) , now); crown(246, 205.2, 1.65); haze(246, 222, 100, 80, 0.5 + 0.6 * k);
      at(330, 252, lerp(0.12, -1.02, hit), () => { shape([[0, 0], [-3, -40, 2, -76], [-1, -96, 1, -112]]); ink('90,60,38', 1, 11); shape([[0, 0], [-3, -40, 2, -76], [-1, -96, 1, -112]]); ink('214,160,104', 1, 6.4); for (const v of [-30, -62, -94]) { ell(1, v, 4.6, 3); fill('#7a5232'); ink('246,206,150', 1, 1); } }); // 一根木杖打下来；上面的光一直在
      saul(76, 222, 11, now, { a: 0.42 }); haze(76, 90, 60, 80, 0.7 * (1 - ramp(s, 0.4, 3.4))); for (let n = 0; n < 7; n++) { ell(76 + (RND[n] - 0.5) * 60, 90 - n * 16 - 60 * ramp(s, 0.4, 3.4), 1.8, 1.8); fill(`rgba(${GOLD},${0.9 * (1 - ramp(s, 1, 4))})`); }
    },
    throne({ now, s }) {
      const n = 8, t = cl(s / 7.4) * (n - 1), P = (q) => [lerp(124, 372, q), 240 - Math.sin(q * 2.4) * 34 - q * 20]; sky(0.95); land(180); city(214, 176, 0.62, now, { lit: 0.9 }); above(200, 0.8, now, -110); haze(66, 226, 70, 56, 0.6 + 0.5 * ramp(s, 1, 6)); seat(66, 256, 1.3); // 同一张座一直在那里，光一代接一代从旁边过去
      road((q) => P(q).map((v, m) => (m ? v + 24 : v)), 34, 14, 0.7); for (let m = 0; m < n; m++) { const [x, y] = P(m / (n - 1)), a = cl(t - m + 1.2), k = lerp(1, 0.62, m / n); if (a <= 0) continue; one(x, y - 6 * k, m ? HEIR : GOLD, 10 * k, a, now); haze(x, y - 6, 44 * k, 38 * k, 0.6 * a); fade(a, () => crown(x, y - 6 * k - 12 * k, 1.18 * k)); }
    },
    tell({ now, s }) {
      const t = ramp(s, 0.2, 2.6), k = ramp(s, 2.6, 5.4); cedarRoom(now, { win: 336, view: () => { sky(0.3); K.dawn(0.4 + 0.6 * k); }, lampX: 60 }); seat(74, 254, 1.3); dav(136, 224, 14, now); const x = lerp(400, 226, t); prints((q) => [lerp(410, x + 16, q), 252], t, NATHAN, 1.1, 0.1); nathan(x, 228, 13, now); say(x, 228, Math.PI + 0.1, now, NATHAN, t, 38, 20, 0.4); line((q) => [lerp(168, 300, q), 150 - Math.sin(q * 2.2) * 26], 7, k, now, { r0: 6, r1: 2.6 });
    },
    sit({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 2.6, 6.8); sky(0.95); land(180); hill(-6, 128, 130, 196, '#223150'); sheep(-4, 136, 0.5, 1, 0.5); sheep(26, 138, 0.46, 2, 0.2); crook(48, 142, 0.6); arkTent(286, 240, 1.24, now, { glow: 0.8 + 0.4 * t }); const P = curve([40, 146], [90, 170], [60, 240], [156, 244]); prints(P, k, GOLD, 1.1, 0.05); mat(172, 260, 34); dav(172, lerp(226, 240, t), 9.5, now); // 坐在约柜前面；身后一路从羊群走来
    },
    far({ now, s }) {
      const t = cl(s / 7.2), P = curve([176, 256], [330, 232], [120, 190], [226, 142]); sky(1 - 0.5 * t); K.dawn(0.45 * t); land(140); haze(226, 134, 200, 60, 1.4 * t, '255,206,140'); road(P, 90, 5, 0.9); line(P, 12, t, now, { r0: 11, r1: 2 }); dav(104, 226, 13, now); cedar(40, 206, 0.5, now); above(226, 0.5 * t, now, -120);
    },
    known({ now, s }) {
      const t = ramp(s, 0.8, 4.6); sky(1); land(200); arkTent(330, 222, 0.8, now, { glow: 0.8 }); above(170, t, now, -70); haze(170, 160, 44, 120, 1.1 * t); one(170, 222, GOLD, 22, lerp(0.95, 0.5, t), now); crown(170, 196, 2.55, lerp(1, 0.75, t)); haze(170, 222, 60, 50, 1.2 * t, '255,240,206'); one(170, 222, '255,248,226', 6, t, now); // 上面的光照透他，看得见最里面那一点
    },
    none({ now, s }) {
      const t = ramp(s, 1, 5.4); sky(0.95); land(192); above(200, 0.3 + 0.9 * t, now, -80); haze(200, 60, 240, 110, 0.8 * t); [[44, 1.05, 0], [98, 0.8, 1], [300, 0.86, 1], [356, 1.1, 0]].forEach(([x, k, d], n) => { const v = 226 + (n % 2) * 12; fade(1 - 0.75 * t, () => idol(x, v, k, d, 0.16 * t * (n < 2 ? -1 : 1))); Z.bowl(x + (n < 2 ? 26 : -26), v + 4, 0.6, 0); }); dav(200, 238, 13, now); // 别的神：立石和木柱，都歪了、暗下去
    },
    out({ now, s }) {
      const t = ramp(s, 0, 7.4), P = curve([-60, 208], [90, 250], [210, 238], [352, 204]); day(0.4); land(160); g.fillStyle = 'rgba(92,62,58,0.35)'; g.fillRect(L, 160, R - L, 400); for (const [x, w, h] of [[34, 52, 62], [96, 34, 42]]) { quad([[x - w, 170], [x, 170 - h], [x + w, 170]], '#5a4430', EARTH, 0.9, 1.2); quad([[x, 170 - h], [x + w, 170], [x + w * 0.35, 170]], 'rgba(20,16,30,0.4)'); for (let n = 1; n < 6; n++) seg(x - w * (n / 6), 170 - h * (1 - n / 6), x + w * (n / 6), 170 - h * (1 - n / 6), EARTH, 0.3, 0.7); } road(P, 46, 34, 0.8); const [x] = P(t); above(x, 1, now, -70); host(P, t * 1.02, 110, now, { wide: 48, tail: 0.62, r: 4, spears: 0, k: 0.8 }); for (let n = 0; n < 16; n++) { const u = 300 + RND[n + 70] * 90 + 110 * ramp(s, 2.4, 6.6), v = 184 + RND[n + 90] * 60; foe(u, v, 4.6, 0.95); if (n % 3 === 0) spear(u + 6, v + 8, 26, 0.9, 0.35); } fade(1 - 0.8 * ramp(s, 3, 6.6), () => { idol(352, 188, 0.6, 0, 0.9 * ramp(s, 3, 6)); idol(384, 192, 0.6, 1, 1.1 * ramp(s, 3.6, 6.4)); });
    },
    heart({ now, s }) {
      const t = ramp(s, 0.6, 3), k = ramp(s, 2.8, 6); sky(1); land(196); arkTent(296, 236, 1.08, now, { glow: 1 }); dav(118, 230, 14, now); ghost(118, 180, 0.62, t * (1 - 0.6 * k), now); haze(118, 230, 26, 24, 1.6 * k, '255,240,206'); one(118, 230, '255,250,232', 5.5, k, now); for (let n = 0; n < 15; n++) { const q = (n / 15 + now * 0.09) % 1; ell(lerp(134, 236, q), 222 - Math.sin(q * Math.PI * 0.9) * 40, 2.1, 2.1); fill(`rgba(${GOLD},${k * Math.sin(Math.PI * q)})`); }
    },
    bless({ now, s }) {
      const t = cl(s / 7.2), P = curve([150, 246], [230, 262], [300, 236], [420, 196]); sky(0.85); K.dawn(0.25 * t); land(176); above(150, 0.5 + 0.6 * t, now, -80); cedar(126, 218, 1.16, now, { lit: 0.55 + 0.45 * t, stair: 0 }); haze(126, 170, 150, 100, 0.9 * t); road(P, 40, 16, 0.8); line(P, 9, t, now, { r0: 11, r1: 4.5 }); for (let n = 0; n < 12; n++) one(188 + RND[n] * 190, 226 + RND[n + 12] * 36 - RND[n] * 30, HEIR, 3.4, ramp(t, 0.2 + n * 0.05, 0.5 + n * 0.04), now); dav(98, 240, 12, now); arkTent(338, 164, 0.36, now, { glow: 0.8 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
