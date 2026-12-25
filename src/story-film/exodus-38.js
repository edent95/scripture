// 《出埃及记》第 38 章故事版的画面：照着吩咐真的动手做。第 27 章画的是样式，这里画的是手艺：立板、包铜、浇铸、铺布、绣花、打橛子，最后把金银铜一他连得一他连得数出来。
// 比撒列 珊瑚浅粉 BEZ，亚何利亚伯 淡紫蓝 OHO（和第 35–37 章同一个颜色），别的匠人 蓝白，以他玛 小一点的橙（亚伦的儿子），摩西 金加一根杖。坛和帐幕从 exodus-26.js 来，铜盆从 exodus-29.js 来，凉棚、石砧、炭火坩埚从 exodus-35、36.js 的 crafts、forge 来。
// 帐幕和院子到第 40 章才立起来，所以这一章的布和柱子都还放在地上，只试挂一两处。
// 第 39、40 章共用的手艺布景在这里：workProps(K) 给出 锤 strike、坩埚 crucible、浇 pour、一他连得的锭 ingot 与 piles、匠棚 shop、烧红到冷 cool、量绳 cord。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, MUD, SAND, WOOD } from './legacy/exodus-1.js';
import { ACACIA, BLUE, BRONZE, GOAT, LINEN, PURPLE, SCARLET, SILVER } from './exodus-26.js';
import { riteProps } from './exodus-29.js';
import { BEZALEL, OHOLIAB } from './legacy/exodus-35.js';
import { forge } from './legacy/exodus-36.js';

export const BEZ = BEZALEL, OHO = OHOLIAB;
const RND = (() => { const r = seeded(3811); return Array.from({ length: 1400 }, () => r()); })(), HOT = '255,214,120', EMBER = '240,120,60';

export function workProps(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K, T = { ...forge(K), laver: riteProps(K).basin }, { box, earth, fade, far, glow, mixl, quad, shape, tone } = T, STR = '226,206,176';
  /** 金属从化开到冷下来：k 0 刚浇的 → 1 冷了，to 是冷下来的颜色 */
  const cool = (k, to) => (k < 0.5 ? mixl(HOT, EMBER, k * 2) : mixl(EMBER, to, k * 2 - 1));
  /** 一点光握着一块圆石头敲 (x, y)。dir 人在哪一边，t 敲的节拍；停下来（on 0）石头就放低 */
  const strike = (x, y, dir, t, { k = 1, c = LAMP, r = 5, on = 1, spark = HOT } = {}) => { const h = on ? Math.abs(Math.sin(t)) : 0.12, px = x + dir * 17 * k, py = y - 8 * k; at(px, py, dir * h * 0.95, () => { shape([[-dir * 17 * k - 6 * k, -5 * k], [-dir * 17 * k - 5 * k, -9 * k, -dir * 17 * k + 1 * k, -9 * k], [-dir * 17 * k + 7 * k, -8 * k, -dir * 17 * k + 6 * k, 0], [-dir * 17 * k + 7 * k, 8 * k, -dir * 17 * k, 9 * k], [-dir * 17 * k - 7 * k, 8 * k, -dir * 17 * k - 6 * k, -5 * k]]); g.closePath(); fill('#5a5668'); ink(PALE, 1, 1.1);  }); if (on && h < 0.33) for (let n = 0; n < 6; n++) { const a = Math.PI + (n + 0.5) * (Math.PI / 6), d = (5 + (1 - h * 3) * 9) * k; seg(x + Math.cos(a) * d * 0.5, y + Math.sin(a) * d * 0.5, x + Math.cos(a) * d, y + Math.sin(a) * d, spark, 1 - h * 2.8, 1.3); } light(px, py, r, c, 1); };
  /** 陶坩埚，用两根木棍夹着；(x, y) 是锅口中间，tip 往左倾多少，full 里面化开的金属 */
  const crucible = (x, y, k, tip = 0, { full = 1, c = HOT, grip = 1 } = {}) => at(x, y, -tip, () => { g.scale(k, k); if (grip) for (const d of [4, 12]) { seg(12, d, 62, d - 8, '60,38,28', 1, 5); seg(12, d, 62, d - 8, WOOD, 1, 3); } ell(0, 0, 18, 5.4); fill('#1a1220'); if (full > 0) { ell(0, 1, 15.5, 4.2); fill(`rgb(${c})`); glow(0, -2, 34, 0.7 * full, c); } shape([[-18, 0], [-18, 24, 0, 25], [18, 24, 18, 0], [12, 6, 0, 6], [-12, 6, -18, 0]]); g.closePath(); fill('#6a4338'); ink(SAND, 1, 1.3); });
  /** 化开的金属流下来，从 (x0, y0) 到 (x1, y1) */
  const pour = (x0, y0, x1, y1, w, now, a = 1, c = HOT) => fade(a, () => { const S = () => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x1, y0 + 2, x1, y1); }; S(); ink(EMBER, 1, w + 2.4); S(); ink(c, 1, w); glow(x1, y1, w * 9, 0.7, c); for (let n = 0; n < 5; n++) { const q = (now * 1.6 + n / 5) % 1; ell(x1 + (n - 2) * 5 * q, y1 - Math.sin(q * Math.PI) * 9, 1.2, 1.2); fill(`rgba(${c},${1 - q})`); } });
  /** 一他连得的锭（四角不齐的长块，每块差一点，不是方砖，不画成方砖）：底边中间在 (x, y)，宽 w。m gold | silver | bronze，i 第几块（每块形状差一点） */
  const ingot = (x, y, w, m, i = 0) => { const t = tone(1, m), h = w * 0.27, j = (n) => (RND[(i * 7 + n) % 900] - 0.5) * w * 0.07, a = w * 0.48 + j(1), b = w * 0.48 + j(2); x += j(3); quad([[x - a, y], [x - a * 0.94, y - h * 0.7], [x - a * 0.76, y - h + j(5) * 0.4], [x + b * 0.72, y - h + j(6) * 0.4], [x + b * 0.95, y - h * 0.66], [x + b, y]], t[0], t[3], 1, 0.9); quad([[x - a * 0.92, y - h * 0.66], [x - a * 0.74, y - h * 0.94 + j(5) * 0.4], [x + b * 0.7, y - h * 0.94 + j(6) * 0.4], [x + b * 0.93, y - h * 0.62]], t[1]); if (w > 24) { seg(x - a * 0.7, y - h * 0.82, x - a * 0.1, y - h * 0.82, '255,252,236', 0.95, w > 40 ? 2 : 1.2); seg(x + b * 0.1, y - h * 0.82, x + b * 0.24, y - h * 0.82, '255,252,236', 0.8, w > 40 ? 2 : 1.2); } };
  /** 一摞一摞的锭：每摞十块，最后一摞是零头。(x, y) 第一摞的底，n 一共几块（可以是小数，最后一块正落下来），w 锭宽 */
  const piles = (x, y, w, n, m, { gap = 1.12, drop = 60, tall = 10 } = {}) => { const h = w * 0.3; for (let i = 0; i < Math.ceil(n); i++) { const k = ease(n - i), s = Math.floor(i / tall), r = i % tall; fade(cl(k * 3), () => ingot(x + s * w * gap, y - r * h - (1 - k) * drop, w, m, i)); } };
  /** 一小堆碎块（不满一他连得的零头）：底中间在 (x, y) */
  const crumbs = (x, y, w, h, n, m, sd = 0) => { const t = tone(1, m); for (let i = 0; i < n; i++) { const u = RND[i * 2 + sd] * 2 - 1, v = RND[i * 2 + 1 + sd] * (1 - Math.abs(u)), px = x + u * w, py = y - v * h, r = 2.4 + RND[i + sd + 300] * 2; quad([[px - r, py + r * 0.4], [px - r * 0.5, py - r * 0.7], [px + r * 0.7, py - r * 0.6], [px + r, py + r * 0.3], [px + r * 0.2, py + r * 0.8]], t[i % 3 === 0 ? 1 : 0], t[3], 1, 0.7); } };
  /** 做工的棚子：山羊毛布搭的顶，几根木柱，前后敞着 */
  const shop = (y = 200, now = 0, dusk = 0.4) => { sky(1 - dusk * 0.7); K.dawn(dusk); far(y - 46, 0.8); earth(y - 40, '#2c2434', SAND, 0.5); T.awning(18, undefined, y - 14); };
  const cord = (a, b, n, k = 1) => fade(k, () => { path([a, b]); ink(SAND, 1, 1.5); for (let m = 0; m <= n; m++) { ell(lerp(a[0], b[0], m / n), lerp(a[1], b[1], m / n), 2.2, 2.2); fill(`rgba(${SAND},1)`); } });
  /** 平放在地上的一根柱子：银的顶、银箍，铜座在脚边。(x, y) 柱脚，(dx, dy) 柱身朝哪边倒、多长 */
  const lying = (x, y, dx, dy, w, base = 1) => { const u = (t) => [x + dx * t, y + dy * t]; seg(...u(0), ...u(1), '50,32,24', 1, w + 1.8); seg(...u(0), ...u(1), ACACIA, 1, w); seg(...u(0.9), ...u(1), SILVER, 1, w + 0.6); seg(...u(0.45), ...u(0.5), SILVER, 1, w + 0.6); if (base) { const b = w * 1.7, bx = x - dx * 0.12, by = y - dy * 0.12; quad([[bx - b, by + b * 0.6], [bx - b * 0.6, by - b * 0.6], [bx + b * 0.6, by - b * 0.6], [bx + b, by + b * 0.6]], tone(1, 'bronze')[0], BRONZE, 1, 0.9); } };
  /** 天平：柱子顶在 (x, y)。q -1…1 往哪边沉。返回左右两个盘子的位置 */
  const scale = (x, y, k, q = 0) => { const P = [-1, 1].map((e) => [x + e * 62 * k * Math.cos(q * 0.16), y + 6 * k + e * 62 * k * Math.sin(q * 0.16)]); seg(x, y - 4 * k, x, y + 118 * k, '60,38,28', 1, 8 * k); seg(x, y - 4 * k, x, y + 118 * k, WOOD, 1, 5.4 * k); seg(x - 20 * k, y + 119 * k, x + 20 * k, y + 119 * k, WOOD, 1, 5 * k); seg(...P[0], ...P[1], '60,38,28', 1, 6 * k); seg(...P[0], ...P[1], WOOD, 1, 4 * k); ell(x, y + 6 * k, 4 * k, 4 * k); fill(`rgb(${BRONZE})`); return P.map(([a, b]) => { const Y = b + 62 * k; for (const d of [-22, 0, 22]) seg(a, b, a + d * k, Y, STR, 0.9, 1); shape([[a - 26 * k, Y], [a - 18 * k, Y + 12 * k, a, Y + 12 * k], [a + 18 * k, Y + 12 * k, a + 26 * k, Y]]); g.closePath(); fill('#7a4630'); ink(BRONZE, 1, 1.4); return [a, Y]; }); };
  /** 坛的五样器具的轮廓，中间在 (x, y)：0 桶 1 铲 2 碗 3 肉叉 4 火盆。c 填色，l 线 */
  const tool = (n, x, y, k, c, l, w = 1.4) => at(x, y, 0, () => { g.scale(k, k); const done = () => { g.closePath(); fill(c); ink(l, 1, w); }, bar = (a, b, q) => { seg(...a, ...b, l, 1, q + 1.6); path([a, b]); g.strokeStyle = c; g.lineWidth = q; g.stroke(); };
    if (n === 0) { for (const e of [-1, 1]) { ell(e * 20, -13, 4, 3.4); ink(l, 1, 2.2); } shape([[-21, -20], [-17, -14], [-25, 6, -12, 17], [0, 21, 12, 17], [25, 6, 17, -14], [21, -20]]); done(); path([[-17, -14], [17, -14]]); ink(l, 0.7, w); } if (n === 1) { bar([0, -30], [0, 2], 4); shape([[-13, 2], [13, 2], [13, 22], [0, 27, -13, 22]]); done(); } if (n === 2) { shape([[-22, -8], [-19, 14, 0, 14], [19, 14, 22, -8]]); done(); } if (n === 3) { bar([0, -30], [0, 2], 4); for (const e of [-1, 0, 1]) bar([0, 0], [e * 11, 24], 3); } if (n === 4) { bar([0, -32], [0, -8], 5); ell(0, 6, 19, 15); done(); ell(0, 6, 14, 10.5); ink(l, 0.8, w); } });
  /** 铜座，底边中间在 (x, y)，半宽 w。t 是 tone() 给的颜色 */
  const base = (x, y, w, t = tone(1, 'bronze'), a = 1) => fade(a, () => { quad([[x - w, y], [x - w * 0.62, y - w * 1.05], [x + w * 0.62, y - w * 1.05], [x + w, y]], t[0], t[3], 1, w > 6 ? 1.4 : 0.9); quad([[x - w * 0.62, y - w * 1.05], [x + w * 0.62, y - w * 1.05], [x + w * 0.42, y - w * 1.35], [x - w * 0.42, y - w * 1.35]], '#17121e', t[3], 1, w > 6 ? 1.1 : 0.7); });
  return { ...T, base, cool, cord, crucible, crumbs, ingot, lying, piles, pour, scale, shop, strike, tool };
}

export const BEATS = [
  { at: '他先用皂荚木做燔祭坛', set: 'boards', dur: 7, p: { on: 1 } },
  { at: '各做一个翘起来的角', set: 'plate', dur: 7, p: { on: 1 } },
  { at: '坛用的桶、铲子、碗', set: 'cast', dur: 8, p: { on: 1 } },
  { at: '他给坛做了一个铜网', set: 'rings', dur: 7, p: { on: 1 } },
  { at: '抬坛的杠是皂荚木的', set: 'poles', dur: 6.5, p: { on: 1 } },
  { at: '妇女们的镜子', set: 'mirrors', dur: 7.5, p: { on: 1 } },
  { at: '用这些镜子的铜', set: 'melt', dur: 8, p: { on: 1 } },
  { at: '南面要一百肘长的帷幔', set: 'south', dur: 7.5, p: { on: 1 } },
  { at: '每根柱子有一个铜底座', set: 'hook', dur: 7.5, p: { on: 1 } },
  { at: '北面也是一百肘', set: 'four', dur: 7, p: { on: 1 } },
  { at: '东面中间留出大门', set: 'gap', dur: 6.5, p: { on: 1 } },
  { at: '大门的门帘是绣花的', set: 'stitch', dur: 7.5, p: { on: 1 } },
  { at: '挂在四根柱子上', set: 'screen', dur: 7, p: { on: 1 } },
  { at: '拉紧绳子的橛子', set: 'pegs', dur: 7.5, p: { on: 1 } },
  { at: '摩西吩咐一样一样清点', set: 'tally', dur: 7.5, p: { on: 1 } },
  { at: '做工的是比撒列', set: 'bezalel', dur: 7.5, p: { on: 1 } },
  { at: '和他一起的有亚何利亚伯', set: 'oholiab', dur: 7.5, p: { on: 1 } },
  { at: '金子一共二十九他连得', set: 'gold', dur: 7, p: { on: 1 } },
  { at: '银子有一百他连得', set: 'silver', dur: 7, p: { on: 1 } },
  { at: '一个人一个人交来的', set: 'half', dur: 8, p: { on: 1 } },
  { at: '正好铸了一百个底座', set: 'bases', dur: 8, p: { on: 1 } },
  { at: '做了柱子上的钩子，包了柱顶', set: 'tops', dur: 7, p: { on: 1 } },
  { at: '铜有七十他连得', set: 'three', dur: 7, p: { on: 1 } },
  { at: '这些铜做成了坛和坛上的网', set: 'became', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K, W = workProps(K);
  const { altar, base, box, cool, cord, crucible, crumbs, day, desert, earth, fade, far, fire, folk, glow, hanging, ingot, laver, linenWall, lying, marks, moses, near, one, piles, pour, quad, scale, shape, shop, strike, tone, tool, view } = W;
  const WD = tone(0), BR = tone(1, 'bronze'), SI = tone(1, 'silver');
  /** 磨亮的铜镜：圆的铜片，一个木柄。shine 照出来的那点光 */
  const mirror = (x, y, r, rot, shine = 1) => at(x, y, rot, () => { seg(0, r * 0.9, 0, r * 2.1, '60,38,28', 1, r * 0.42); seg(0, r * 0.9, 0, r * 2.1, WOOD, 1, r * 0.26); ell(0, 0, r * 1.08, r * 0.92); fill('#c98452'); ink('255,216,170', 1, 1.8); g.save(); ell(0, 0, r, r * 0.84); g.clip(); for (const [d, w, a] of [[-0.5, 0.26, 0.5], [-0.12, 0.1, 0.4]]) quad([[r * (d - 0.5), r], [r * (d + w - 0.5), r], [r * (d + w + 0.7), -r], [r * (d + 0.7), -r]], `rgba(255,244,224,${a})`); g.restore(); if (shine > 0.02) { glow(r * 0.1, r * 0.1, r * 0.9, 0.8 * shine, LAMP); ell(r * 0.1, r * 0.1, r * 0.24, r * 0.24); fill(`rgba(255,255,255,${shine})`); } });

  return {
    boards: ({ s, now }) => {
      // 木板两人一块抬过来，一层一层围成坛
      shop(190, now); const V = near({ x: 186, y: 224, k: 27 }), u = 2.5, side = [(z) => [[-u, u, z], [u, u, z]], (z) => [[-u, -u, z], [-u, u, z]], (z) => [[u, -u, z], [u, u, z]], (z) => [[-u, -u, z], [u, -u, z]]], fly = [];
      quad([V(-u, -u), V(u, -u), V(u, u), V(-u, u)], '#17121e', ACACIA, 0.6, 1); for (let n = 0; n < 5; n++) { seg(-60 + n * 7, 232 - n * 7, 22 + n * 5, 226 - n * 7, '50,32,24', 1, 8); seg(-60 + n * 7, 232 - n * 7, 22 + n * 5, 226 - n * 7, ACACIA, 1, 5.6); }
      for (let f = 0; f < 4; f++) for (let z = 0; z < 3; z++) { const n = z * 4 + f, k = ramp(s, 0.1 + n * 0.43, 1.3 + n * 0.43), [a, b] = side[f](z), c = side[f](z + 1), e = f === 2 || f === 3 ? 1 : -1, ox = (1 - k) * 190 * e, oy = (1 - k) * 26 - Math.sin(k * Math.PI) * 24, pts = [V(...a), V(...b), V(...c[1]), V(...c[0])].map(([x, y]) => [x + ox, y + oy]), draw = () => { quad(pts, f % 3 ? WD[2] : WD[0], ACACIA, 1, 1.4); if (k < 0.985) { light(pts[0][0] - 3, pts[0][1] + 3, 4.6, f === 3 ? BEZ : LAMP, 1); light(pts[1][0] + 3, pts[1][1] + 3, 4.6, LAMP, 1); } }; if (k <= 0.02) continue; if (k < 0.985) fly.push(draw); else draw(); } fly.forEach((f) => f());
      one(318, 226, BEZ, 7.6, 1, now); cord(V(-2.5, -3.1), V(2.5, -3.1), 5, ramp(s, 5.6, 6.6)); for (const [x, y] of [[66, 246], [344, 250], [362, 214]]) folk(x, y, ramp(s, 5.4, 6.4), 5);
    },
    plate: ({ s, now }) => {
      // 木头的坛立着四个角，铜皮从左往右一锤一锤包过去
      shop(190, now); const V = near({ x: 186, y: 224, k: 30 }), o = { grate: 0, poles: 0, horns: ramp(s, 0, 1.2) }, q = ramp(s, 1.2, 6.6), X = lerp(92, 330, q); altar(V, 0, 0, now, { ...o, bronze: 0 }); g.save(); g.beginPath(); g.rect(40, -40, X - 40, 340); g.clip(); altar(V, 0, 0, now, { ...o, bronze: 1 }); g.restore();
      if (q > 0.02 && q < 0.96) { const y0 = 136, y1 = lerp(218, 232, q); shape([[X, y0], [X + 13, (y0 + y1) / 2, X, y1]]); ink('58,32,22', 1, 5); shape([[X, y0], [X + 13, (y0 + y1) / 2, X, y1]]); ink('255,196,140', 1, 3); } if (s < 6.6) { strike(lerp(108, 300, q), 172, 1, now * 5, { c: BEZ, r: 6.4, k: 1.1 }); strike(lerp(96, 262, q), 212, -1, now * 5 + 1.4); } else { one(352, 200, BEZ, 7, 1, now); light(70, 240, 5, LAMP, 1); } light(lerp(150, 346, q), 246, 5, LAMP, 1);
    },
    cast: ({ s, now }) => {
      // 沙床上挖好五个模子，化开的铜一个一个浇进去，冷了就是器具
      shop(170, now, 0.25); W.melt(206, 154, now, HOT, 1.15); quad([[-440, 262], [840, 262], [700, 186], [-300, 186]], '#5a4840', SAND, 1, 1.4); for (let n = 0; n < 90; n++) { ell(-300 + RND[n] * 1000, 192 + RND[n + 90] * 64, 1, 0.7); fill(`rgba(${SAND},0.5)`); }
      const X = [48, 124, 204, 284, 354], cur = cl((s - 0.4) / 6.6) * 5; X.forEach((x, n) => { const k = cl(cur - n), c = cl((cur - n - 0.8) / 1.6); tool(n, x, 226, 0.94, '#1b1420', '150,112,92', 1.6); if (k > 0) { g.save(); g.beginPath(); g.rect(x - 40, 256 - 66 * ramp(k, 0.15, 0.9), 80, 80); g.clip(); glow(x, 226, 50, 0.75 * (1 - c), HOT); tool(n, x, 226, 0.94, `rgb(${c >= 1 ? '172,96,56' : cool(c, '172,96,56')})`, c > 0.7 ? '255,196,140' : CORE, 1.6); g.restore(); } });
      const i = Math.min(4, Math.floor(cur)), f = cur - i, x = lerp(X[Math.max(0, i - 1)], X[i], i ? ramp(f, 0, 0.22) : 1), on = cur < 4.97 && f > 0.2 && f < 0.92; crucible(x + 22, 158, 0.95, on ? 0.75 : 0.1, { full: cur < 4.97 ? 1 : 0 }); if (on) pour(x + 8, 166, x, 216, 3.2, now); light(x + 88, 146, 6.4, BEZ, 1); light(x + 80, 162, 4.8, LAMP, 1);
    },
    rings: ({ s, now }) => {
      // 铜网搁在两根木头上，四个角的泥模敲开，露出刚铸好的环
      shop(170, now); const V = (u, v) => [200 + (u - 0.5) * 226 + (v - 0.5) * -70, 176 + (v - 0.5) * 96], N = 10; for (const v of [0.16, 0.84]) { const a = V(-0.14, v), b = V(1.14, v); seg(a[0], a[1] + 11, b[0], b[1] + 11, '50,32,24', 1, 11); seg(a[0], a[1] + 11, b[0], b[1] + 11, ACACIA, 1, 8); } for (const [d, f] of [[0, (t, m) => V(t, m)], [1, (t, m) => V(m, t)]]) for (let n = 0; n <= N; n++) { const pts = []; for (let m = 0; m <= 30; m++) { const [x, y] = f(n / N, m / 30); pts.push([x, y - Math.sin((m / 30) * N * Math.PI + (n + d) * Math.PI) * 2.2]); } path(pts); ink('58,32,22', 1, 5.4); path(pts); ink(BRONZE, 1, 3); }
      [[1, 1], [0, 1], [0, 0], [1, 0]].forEach((c, n) => { const t0 = 0.4 + n * 1.45, k = ramp(s, t0 + 0.75, t0 + 1.15), h = ramp(s, t0 + 0.9, t0 + 3), [x, y] = V(...c), e = c[0] ? 1 : -1, X = x + e * 14; if (k > 0) glow(X, y, 40, 0.8 * (1 - h) + 0.12, HOT); ring(X, y, 12, '58,32,22', k, 7.6); ring(X, y, 12, cool(h, BRONZE), k, 5); for (const d of [-1, 1]) at(X + d * k * 23, y + k * (15 + d * 3), d * k * 0.9, () => { shape([[0, -19], [d * 23, -17, d * 22, 1], [d * 21, 18, 0, 19]]); g.closePath(); fill('#7a5644'); ink(SAND, 1, 1.3); if (k > 0.1) { shape([[0, -10], [d * 11, -9, d * 11, 0], [d * 11, 9, 0, 10]]); g.closePath(); fill('#3a2628'); } }); const c1 = n ? LAMP : BEZ, r = n ? 5 : 6.4; if (s > t0 && s < t0 + 1.2) strike(X, y - 16, e, (s - t0) * 4.6, { c: c1, r }); else light(X + e * 24, y - 26, r, c1, 1); });
    },
    poles: ({ s, now }) => {
      // 从高处看：坛中间是空的；两根包铜的杠从左边穿进环里
      day(0.45); desert(70, { n: 0 }); const V = view({ x: 200, y: 186, k: 23, ox: 0, oy: 0, ax: 0.97, ay: 0.05, bx: 0.42, by: 0.66 }), q = ramp(s, 0.4, 5.4); altar(V, 0, 0, now, { poles: Math.max(0.02, q) }); for (const d of [2.85, -2.85]) { const [x, y] = V(lerp(-9, -4.2, q), d, 1.5), [x1, y1] = V(lerp(-0.8, 4.2, q), d, 1.5), a = ramp(s, 4.4, 5.8); light(x - 7, y, 5.4, d < 0 ? BEZ : LAMP, 1); light(x - 24, y + 5, 4.6, LAMP, 1); light(x1 + lerp(60, 8, a), y1 + 2, 5, LAMP, a); }
    },
    mirrors: ({ s, now }) => {
      // 妇女们一个一个走来，把自己的铜镜放成一堆；镜子里那点光跟着人离开了
      day(0.5); far(118, 0.8); earth(126, '#33293a', SAND, 0.6); W.longTent(330, 152, 1.7, 0.8); for (const [x, y] of [[-200, 150], [-110, 146], [500, 150], [600, 148]]) W.longTent(x, y, 0.9, 0.6); const N = 11, H = Array.from({ length: N }, (_, n) => [152 + ((n * 41) % 108), 232 - Math.floor(n / 4) * 18 + (n % 3) * 3, (RND[n + 40] - 0.5) * 2.4 + (n % 2 ? 1.4 : -1.4)]);
      ell(206, 246, 96, 9); fill('rgba(8,8,20,0.45)'); for (let n = 0; n < N; n++) { const t0 = 0.1 + n * 0.5, k = ramp(s, t0, t0 + 1.7), [hx, hy, r] = H[n], x = lerp(-40, hx, k), y = lerp(196 + (n % 3) * 9, hy, k) - Math.sin(k * Math.PI) * 16; if (k <= 0) continue; mirror(x, y, 18, r * k, 1 - ramp(k, 0.8, 1)); const go = ramp(s, t0 + 1.7, t0 + 3.2); light(lerp(x - 28, 262 + (n % 6) * 21, go), lerp(y + 4, 172 + Math.floor(n / 6) * 20 + (n % 2) * 7, go), 5.2, LAMP, 1); }
      for (let n = 0; n < 8; n++) { const x = -30 - n * 32 + ramp(s, 0, 5) * 60; mirror(x + 20, 194 + (n % 2) * 12, 15, 0.2, 1); light(x, 204 + (n % 2) * 12, 5, LAMP, 1); }
    },
    melt: ({ s, now }) => {
      // 左边：镜子一面面沉进火上的坩埚；右边：铜浇下去，盆和座从泥模里长出来
      shop(190, now, 0.2); fire(98, 252, 1.7, now); for (const e of [-34, 34]) { shape([[98 + e - 11, 252], [98 + e - 12, 236, 98 + e, 234], [98 + e + 12, 236, 98 + e + 11, 252]]); g.closePath(); fill('#3a3850'); ink(PALE, 0.9, 1.1); } const q = ramp(s, 3, 7), full = ramp(s, 0.6, 2.4); ell(98, 182, 42, 11); fill('#1a1220'); ell(98, 184, 37, 8.6); fill(`rgba(${HOT},${full})`); glow(98, 182, 70, 0.7 * full, HOT); g.save(); g.beginPath(); g.rect(0, -40, 400, 226); g.clip(); for (let n = 0; n < 5; n++) { const k = ramp(s, n * 0.45, 1.5 + n * 0.45); if (k < 1) mirror(98 + (n - 2) * 11, lerp(96 - n * 12, 214, k), 13, (n - 2) * 0.3 + 3.1, 0.2); } g.restore(); shape([[56, 182], [46, 226, 74, 236], [98, 240, 122, 236], [150, 226, 140, 182], [124, 194, 98, 194], [72, 194, 56, 182]]); g.closePath(); fill('#6a4338'); ink(SAND, 1, 1.6);
      const V = near({ x: 286, y: 250, k: 40 }), y1 = lerp(252, 150, q), clip = (f) => { g.save(); g.beginPath(); g.rect(200, y1, 200, 200); g.clip(); f(); g.restore(); }; if (q > 0.005 && q < 0.995) { const S = () => { g.beginPath(); g.moveTo(138, 184); g.bezierCurveTo(170, 120, 270, 110, 286, y1); }; S(); ink(EMBER, 1, 6); S(); ink(HOT, 1, 3.6); glow(286, y1, 60, 0.8, HOT); } clip(() => laver(V, 0, 0, now, { water: 0 })); if (q > 0.02) fade(1 - ramp(s, 6.4, 7.8), () => clip(() => glow(286, y1 + 10, 80, 0.95, HOT))); fade(0.9 * (1 - ramp(s, 6.4, 7.6)), () => { seg(222, 254, 350, 254, SAND, 1, 3); seg(218, 146, 354, 146, SAND, 0.8, 1.4); for (const e of [-1, 1]) { shape([[286 + e * 66, 254], [286 + e * 68, 146], [286 + e * 58, 152], [286 + e * 52, 194, 286 + e * 28, 205], [286 + e * 40, 226, 286 + e * 47, 250], [286 + e * 47, 254]]); g.closePath(); fill('#6d5044'); ink(SAND, 1, 1.2); } }); one(366, 232, BEZ, 7, 1, now); light(28, 232, 5.4, LAMP, 1); light(170, 244, 5.4, LAMP, 1);
    },
    south: ({ s, now }) => {
      // 细麻布卷从眼前往远处推开，一百肘；旁边躺着二十根柱子
      day(0.6); far(92, 0.8); earth(98, '#352b3a', SAND, 0.6); const Z = (z) => 1 / (1 + z * 0.052), P = (X, z) => [206 + X * Z(z) * 22, 92 + 168 * Z(z)], q = ramp(s, 0.3, 6), z1 = lerp(3, 100, q * q * 0.35 + q * 0.65); quad([P(-7, -3), P(-1.6, -3), P(-1.6, z1), P(-7, z1)], '#a49d94', LINEN, 1, 1.3); g.beginPath(); for (let n = 1; n < 8; n++) { g.moveTo(...P(-7 + n * 0.675, -3)); g.lineTo(...P(-7 + n * 0.675, z1)); } ink('72,70,92', 0.4, 0.8); for (let z = 0; z < z1; z += 5) seg(...P(-7, z), ...P(-1.6, z), '255,248,230', 0.35, 0.8);
      { const a = P(-7.2, z1), b = P(-1.4, z1), r = Math.max(1.6, 18 * Z(z1)) * (1.2 - q * 0.6); seg(a[0], a[1] - r, b[0], b[1] - r, '96,90,98', 1, r * 2 + 1.6); seg(a[0], a[1] - r, b[0], b[1] - r, '196,188,174', 1, Math.max(1, r * 2 - 0.4)); ell(b[0], b[1] - r, r * 0.5, r); ink('96,88,104', 1, 1); light(a[0] - r * 0.4, a[1] + r * 0.6, Math.max(2, r * 0.5), LAMP, 1); light(b[0] + r * 0.4, b[1] + r * 0.6, Math.max(2, r * 0.5), LAMP, 1); }
      for (let n = 19; n >= 0; n--) { const z = 2 + n * 5, k = ramp(s, 0.6 + n * 0.25, 1.4 + n * 0.25), f = Z(z); if (k <= 0) continue; const [x, y] = P(1.6, z), [x1] = P(7, z); fade(k, () => lying(x + (1 - k) * 60 * f, y, x1 - x, -3 * f, 7.4 * f)); } one(...P(0, -1.6), BEZ, 7, 1, now);
    },
    hook: ({ s, now }) => {
      // 试立一根：柱脚插进铜座，银箍敲紧，帷幔一扣一扣挂上银钩
      day(0.45); far(150, 0.7); earth(206, '#30283a', SAND, 0.6); const a = ramp(s, 0, 1.8), rot = (1 - a) * -1.05, lift = ramp(s, 4.4, 6.8), X = 176, y = lerp(250, 66, lift); if (lift > 0) { g.save(); g.beginPath(); g.rect(X, -200, 900, 440); g.clip(); linenWall((u, v) => [X + u * 38, y + v * 38], 18, 4.4, { gap: 0.62, line: 1.2 }); g.restore(); }
      base(X, 254, 36); at(X, 226, rot, () => { box(-12, -208, 24, 210, '#6b4b35', ACACIA, 1, 1.7); for (const u of [-6, 1, 7]) seg(u, -204, u + 1, -4, '190,142,100', 0.5, 0.9); fade(ramp(s, 1.6, 2.6), () => { for (const v of [-190, -150]) { box(-16, v, 32, 9, SI[0], SILVER, 1, 1.5); seg(-12, v + 3, 12, v + 3, '250,252,255', 0.8, 1.1); } for (const [cc, w] of [['60,66,90', 7], [SILVER, 4.4]]) { shape([[12, -174], [26, -176, 28, -166], [28, -158, 22, -157]]); ink(cc, 1, w); } }); }); quad([[X - 36, 254], [X - 26, 230], [X + 26, 230], [X + 36, 254]], BR[0], BRONZE, 1, 1.8); seg(X - 20, 237, X + 20, 237, '255,206,160', 0.8, 1.3);
      if (a < 1) { path([[X + Math.sin(rot) * 200, 226 - Math.cos(rot) * 200], [330, 236]]); ink(SAND, 1, 2); for (const n of [0, 1, 2]) light(330 + n * 15, 236 - (n % 2) * 5, 5, LAMP, 1); light(X - 52, 236, 5, LAMP, 1); } else strike(X - 17, s > 3.2 ? 80 : 40, -1, now * 5, { on: s < 4.6 ? 1 : 0, spark: SILVER, c: BEZ, r: 6.4 });
      if (lift > 0) { ring(X + 28, y - 1, 5, '96,90,98', lift, 4); ring(X + 28, y - 1, 5, LINEN, lift, 2.4); for (const x of [250, 330, 420, 520]) light(x, lerp(y + 10, 250, ramp(s, 6.8, 7.4)), 5, LAMP, 1); }
    },
    four: ({ s, now }) => {
      // 从高处看：四面的帷幔都在地上铺开，柱子一根根摆在外侧；东面留着口
      day(0.6); desert(66, { n: 0 }); const V = view({ x: 200, y: 160, k: 3.1, ox: 50, oy: 25, ax: 0.99, ay: 0.03, bx: 0.36, by: 0.86 }), k = [1, ramp(s, 0.2, 3), ramp(s, 1.6, 4.2), ramp(s, 3, 5.6)]; quad([V(0, 0), V(100, 0), V(100, 50), V(0, 50)], 'rgba(92,70,72,0.4)', SAND, 0.35, 0.8);
      const sheet = (F, len, q) => { if (q <= 0) return; quad([F(0, 0), F(len * q, 0), F(len * q, 6.4), F(0, 6.4)], '#aca59b', LINEN, 1, 1.1); g.beginPath(); for (let u = 2.5; u < len * q; u += 2.5) { g.moveTo(...F(u, 0.4)); g.lineTo(...F(u, 6)); } ink('72,70,92', 0.4, 0.7); if (q < 1) for (const v of [1, 5.6]) light(...F(len * q, v), 3.6, LAMP, 1); for (let u = 2.5; u < len * q; u += 5) { const [x, y] = F(u, -2.4), [x1, y1] = F(u, -8.4); lying(x1, y1, x - x1, y - y1, 2, 1); } };
      sheet((u, v) => V(u, v), 100, k[0]); sheet((u, v) => V(100 - u, 50 - v), 100, k[1]); sheet((u, v) => V(v, 50 - u), 50, k[2]); sheet((u, v) => V(100 - v, u), 15, cl(k[3] * 2)); sheet((u, v) => V(100 - v, 35 + u), 15, cl(k[3] * 2 - 1)); one(...V(46, 25), BEZ, 6.4, 1, now); for (let n = 0; n < 9; n++) folk(...V(20 + n * 7 + RND[n] * 5, 16 + RND[n + 9] * 20), 1, 3); glow(...V(118, 25), 120, 0.7 * ramp(s, 5, 6.6), '255,226,158');
    },
    gap: ({ s, now }) => {
      // 试立东面：两边各三根柱子、十五肘布，中间二十肘空着
      day(0.62); desert(120, { n: 5 }); const F = (Y, Z) => [200 + (Y - 25) * 7.6, 224 - Z * 15]; for (const e of [-1, 1]) { const P = (u) => 25 + e * (25 - u), post = (i, k) => { const [x, y] = F(P(2.5 + i * 5), 0); base(x, y + 6, 9); at(x, y - 3, (1 - k) * 1.3 * e, () => { box(-3.4, -76, 6.8, 76, '#6b4b35', ACACIA, 1, 1.2); box(-5, -80, 10, 9, SI[0], SILVER, 1, 1.1); box(-4.6, -40, 9.2, 4, SI[0], SILVER, 1, 1); }); }; for (let i = 0; i < 3; i++) { const k = ramp(s, 0.2 + i * 0.6, 1.6 + i * 0.6); if (k > 0) post(i, k); } const w = 15 * ramp(s, 2.6, 5); if (w > 0.2) { const a = F(P(0), 4.7), [x1] = F(P(w), 0); linenWall((u, v) => [lerp(a[0], x1, u / w), a[1] + v * 15], w, 4.6, { gap: 1.05, line: 1.1 }); for (let i = 0; i < 3; i++) { const [x, y] = F(P(2.5 + i * 5), 0); if (2.5 + i * 5 < w) { base(x, y + 6, 9); box(x - 5, y - 83, 10, 9, SI[0], SILVER, 1, 1.1); } } light(x1, 240, 5, LAMP, 1); } } const a = ramp(s, 4.6, 6); glow(200, 190, 100, 0.55 * a, '255,226,158'); cord(F(15, -0.8), F(35, -0.8), 4, a); one(200, 206, BEZ, 7, 1, now);
    },
    stitch: ({ s, now }) => {
      // 绷在木架上的布，带着彩线的针一上一下，花纹一行行长出来
      shop(230, now, 0.3); glow(200, 130, 240, 0.25); const F = (u, v) => [36 + u * 328, 40 + v * 172], q = cl(s / 7) * 5; quad([F(0, 0), F(1, 0), F(1, 1), F(0, 1)], '#28448c', LINEN, 1, 1.4); g.beginPath(); for (let n = 1; n < 60; n++) { g.moveTo(...F(n / 60, 0)); g.lineTo(...F(n / 60, 1)); } ink(BLUE, 0.16, 0.8); let tip = null; for (let n = 0; n < 5; n++) { const k = cl(q - n), v = 0.12 + n * 0.19, c = [PURPLE, SCARLET, LINEN, SCARLET, PURPLE][n]; if (k <= 0) continue; const N = 26, pts = []; for (let m = 0; m <= N * k; m++) pts.push(F(0.03 + (0.94 * m) / N, v + (m % 2 ? -0.05 : 0.05))); if (pts.length > 1) { path(pts); ink('16,24,60', 0.8, 7); path(pts); ink(c, 1, 4.6); for (const [x, y] of pts) { ell(x, y, 2.4, 2.4); fill(`rgb(${c})`); } } if (k < 1) tip = [...(pts.at(-1) ?? F(0.03, v)), c]; }
      for (const [a, b] of [[[0, -0.03], [1, -0.03]], [[0, 1.03], [1, 1.03]], [[-0.02, -0.12], [-0.02, 1.2]], [[1.02, -0.12], [1.02, 1.2]]]) { seg(...F(...a), ...F(...b), '60,38,28', 1, 11); seg(...F(...a), ...F(...b), WOOD, 1, 8); } if (tip) { const [x, y, c] = tip, h = Math.sin(now * 5) * 11; shape([[x, y], [x + 16, y - 26 + h, x + 30, y - 10 + h]]); ink(c, 1, 2.4); seg(x + 30, y - 10 + h, x + 44, y - 19 + h, '255,232,170', 1, 3); light(x + 54, y - 24 + h, 7.4, LAMP, 1); } [PURPLE, SCARLET, LINEN].forEach((c, n) => { const x = 110 + n * 90; ell(x, 246, 15, 9); fill(`rgb(${c})`); for (let m = 0; m < 5; m++) { ell(x, 246, 15 - m * 1.4, 9 - m * 0.4, 0.5 - m * 0.3); ink('40,30,60', 0.45, 0.9); } });
    },
    screen: ({ s, now }) => {
      // 四根柱子站好，绣花的门帘从地上拉起来
      day(0.65); K.hills(118, L - 200, R + 200, 0.8); W.sun(200, 104, 15, now, ramp(s, 3, 6)); earth(120, '#352b3a', SAND, 0.6); const X = (u) => 64 + u * 13.6, q = ramp(s, 0.6, 5.2), yb = 226, top = lerp(222, 86, q), post = (x) => { box(x - 5, 80, 10, yb - 86, '#6b4b35', ACACIA, 1, 1.4); box(x - 7, 72, 14, 12, SI[0], SILVER, 1, 1.3); }; for (let i = 0; i < 4; i++) post(X(2.5 + i * 5)); hanging((u, v) => [X(u), top + v * 26], 20, Math.max(0.1, (yb - 4 - top) / 26), { now, line: 1.2 }); for (let i = 0; i < 4; i++) { const x = X(2.5 + i * 5), h = x + (i - 1.5) * 12; path([[x, 76], [x + 3, top]]); ink(LINEN, 1, 1.8); base(x, yb + 8, 13); ring(x + 3, top, 3.4, SILVER, 1, 2); if (q < 1) { path([[x, 76], [h, 246]]); ink(SAND, 0.9, 1.4); } light(h, 250, 5, LAMP, 1); } for (const e of [-1, 1]) { const f = e < 0 ? (u, v) => [X(0) - u * 13.6, 88 + v * 27] : (u, v) => [X(20) + u * 13.6, 88 + v * 27]; linenWall(f, 34, 4.7, { gap: 1.05 }); for (let i = 0; i < 7; i++) { const [x] = f(2.5 + i * 5, 0); base(x, yb + 8, 10); box(x - 5, 76, 10, 11, SI[0], SILVER, 1, 1.1); } }
    },
    pegs: ({ s, now }) => {
      // 石砧上锤铜条，锤一根，地上多一根橛子
      shop(180, now, 0.25); fire(64, 206, 1.25, now); W.block(202, 172, 104, 42); const N = 34, n = cl(s / 7) * N, busy = n < N - 0.01, h = cl((n * 0.22) % 1), peg = (x, y, k, c = BR[0], l = BRONZE) => at(x, y, 0, () => { quad([[-3 * k, 0], [3 * k, 0], [1.6 * k, 22 * k], [0, 27 * k], [-1.6 * k, 22 * k]], c, l, 1, 1); box(-5 * k, -4 * k, 10 * k, 4.6 * k, c, l, 1, 1); }); at(176, 163, -Math.PI / 2, () => peg(0, 0, lerp(1.5, 2.1, h), busy ? `rgb(${cool(h, BRONZE)})` : BR[0], busy ? CORE : BRONZE)); if (busy) glow(200, 166, 46, 0.7 * (1 - h * 0.6), HOT); strike(206, 160, 1, now * 6, { on: busy ? 1 : 0, c: BEZ, r: 7, k: 1.35 }); light(152, 172, 5.6, LAMP, 1);
      for (let i = 0; i < Math.floor(n); i++) { const r = i >= 17 ? 1 : 0; peg(44 + (i % 17) * 19.6 + r * 6, 222 + r * 22, 0.7); } for (let i = 0; i < 30; i++) for (const e of [-1, 1]) peg(200 + e * (190 + i * 19.6), 222 + (i % 2) * 22, 0.7);
    },
    tally: ({ s, now }) => {
      // 摩西站在一边；以他玛带着利未人，一块一块过秤，在陶片上划一道记一笔
      shop(200, now, 0.35); const N = 10, n = cl(s / 7) * N, f = n % 1, m = ['gold', 'silver', 'bronze'], of = (r) => Math.ceil(Math.max(0, Math.min(n, 9.99) - r) / 3), [a, b] = scale(150, 70, 1.1, n >= N ? 0 : Math.sin(Math.min(1, f * 2) * Math.PI) * lerp(0.9, 0, ramp(f, 0.1, 0.6))); for (const d of [-9, 9]) W.rock(a[0] + d, a[1] + 8, 20, 15, '#6a6478'); ingot(b[0], b[1] + 8, 40, m[Math.floor(Math.min(n, 9)) % 3]);
      piles(24, 248, 28, of(0), 'gold', { drop: 20 }); piles(60, 256, 28, of(1), 'silver', { drop: 20 }); piles(222, 250, 28, of(2), 'bronze', { drop: 20 });
      quad([[258, 142], [286, 130], [318, 136], [350, 126], [384, 144], [378, 172], [388, 196], [352, 216], [320, 208], [288, 220], [262, 206], [268, 178]], '#8a5f48', SAND, 1, 1.8); path([[263, 146], [287, 135], [318, 141], [350, 131]]); ink('250,222,180', 0.6, 1.2); for (let r = 0; r < 3; r++) { for (let i = 0; i < 4; i++) if (r + i * 3 < Math.floor(n)) { const x = 296 + i * 15 + (r % 2) * 3, y = 146 + r * 20; seg(x, y, x + 1, y + 13, '58,32,26', 1, 3.4); } ingot(276, 157 + r * 20, 15, m[r]); } const z = Math.max(0, Math.min(9, Math.floor(n) - 1)), px = 297 + Math.floor(z / 3) * 15, py = 158 + (z % 3) * 20; seg(px, py, px + 20, py + 20, WOOD, 1, 3); one(px + 25, py + 25, AARON, 7, 1, now); for (const [x, y] of [[108, 246], [190, 244], [204, 226]]) light(x, y, 5.4, LAMP, 1); moses(338, 108, 1.7);
    },
    bezalel: ({ s, now }) => {
      // 一样接一样：包金的木器、铜活、石头、木工，他走到哪里，哪里就成了
      shop(170, now, 0.2); const S = [[74, 178], [160, 216], [250, 186], [334, 222]], t = cl(s / 7) * 4, i = Math.min(3, Math.floor(t)), mv = i ? ramp(t - i, 0, 0.3) : 1, from = S[Math.max(0, i - 1)], X = t >= 4 ? 200 : lerp(from[0], S[i][0], mv), Y = t >= 4 ? 132 : lerp(from[1], S[i][1], mv) - 38 - Math.sin(mv * Math.PI) * 10, k = (n) => cl((t - n - 0.25) / 0.7); S.forEach(([x, y], n) => { ell(x, y + 5, 46, 8); fill('rgba(8,8,20,0.45)'); glow(x, y - 14, 60, 0.7 * k(n), GOLD); });
      W.table(near({ x: 74, y: 180, k: 30 }), 0, 0, now, { bread: 0, gold: k(0), poles: 0 }); { const q = k(1); shape([[132, 192], [134, 218, 160, 218], [186, 218, 188, 192]]); g.closePath(); fill(q <= 0 ? '#3a2a30' : q >= 1 ? BR[0] : `rgb(${cool(q, '146,78,44')})`); ink(BRONZE, 1, 1.5); ell(160, 192, 28, 7); fill('#2a1a1c'); ink(BRONZE, 1, 1.5); } quad([[214, 190], [222, 160], [280, 156], [288, 188]], '#96382f', '250,170,140', 1, 1.6); for (let n = 0; n < 2; n++) marks(236 + n * 30, 174, 24, 18, n + 3, cl(k(2) * 2 - n)); { const q = k(3), w = lerp(20, 13, q) * 0.7; for (let n = 0; n < 3; n++) quad([[290, 226 - n * 13], [376, 222 - n * 13], [376, 222 - n * 13 - w], [290, 226 - n * 13 - w]], WD[n % 2 ? 2 : 0], ACACIA, 1, 1.3); }
      if (t < 4) for (let n = 0; n < 5; n++) { const q = (now * 0.9 + n / 5) % 1; ell(X + (n - 2) * 4, Y + 8 + q * 20, 1.6, 1.6); fill(`rgba(${BEZ},${1 - q})`); } glow(X, Y, 60, 0.4, BEZ); one(X, Y, BEZ, 9, 1, now); for (let n = 0; n < 5; n++) folk(24 + n * 90, 252 - (n % 2) * 4, 1, 4);
    },
    oholiab: ({ s, now }) => {
      // 左：石头上刻；中：泥板上划出图样；右：照同一个图样绣到布上
      shop(212, now, 0.25); const a = ramp(s, 0.2, 2), b = ramp(s, 2, 4), c = ramp(s, 4.2, 7), sew = s >= 4.2, [x, y] = s < 2 ? [lerp(48, 98, a), 128 + Math.sin(now * 14) * 1.5] : sew ? [lerp(284, 356, c), 100 + Math.sin(now * 5) * 8] : [lerp(162, 236, b), 126 + Math.sin(b * 20) * 14]; quad([[-26, 180], [268, 178], [272, 212], [-30, 213]], '#5c4034', SAND, 0.9, 1.2); for (let n = 0; n < 26; n++) { const u = -18 + RND[n] * 270, v = 185 + RND[n + 30] * 22; seg(u, v, u + 5 + RND[n + 60] * 8, v + 1, MUD, 0.7, 0.9); } quad([[28, 180], [34, 118], [108, 116], [114, 180]], '#96382f', '250,170,140', 1, 1.8); for (let n = 0; n < 4; n++) marks(54 + (n % 2) * 36, 132 + (n >> 1) * 26, 28, 18, n * 2 + 1, cl(a * 4 - n)); quad([[152, 180], [154, 104], [248, 102], [252, 180]], '#8a6650', SAND, 1, 1.8); const zz = (x0, x1, y0, dy, k, col, w) => { for (let r = 0; r < 4; r++) { const q = cl(k * 4 - r), pts = []; if (q > 0) for (let m = 0; m <= 10 * q; m++) pts.push([lerp(x0, x1, m / 10), y0 + r * dy + (m % 2 ? -5 : 5)]); if (pts.length > 1) { path(pts); ink(col[r], 1, w); } } }; zz(162, 242, 116, 17, b, Array(4).fill('52,30,28'), 2.6);
      quad([[284, 206], [284, 84], [386, 84], [386, 206]], '#28448c', LINEN, 1, 1.5); for (const q of [[279, 72, 279, 222], [391, 72, 391, 222], [276, 80, 394, 80], [276, 210, 394, 210]]) { seg(...q, '60,38,28', 1, 8); seg(...q, WOOD, 1, 5.4); } zz(294, 376, 108, 25, c, [SCARLET, LINEN, PURPLE, SCARLET], 4.4); if (sew) seg(x, y + 12, x + 4, y - 2, '255,232,170', 1, 2.6); else { seg(x, y + 14, x + 10, y - 6, SILVER, 1, 2.6); seg(x + 10, y - 6, x + 16, y - 18, WOOD, 1, 5); } glow(x + 14, y - 22, 40, 0.4, OHO); one(x + 14, y - 22, OHO, 7.4, 1, now); one(200, 240, BEZ, 7.4, 1, now); for (const [u, v] of [[60, 246], [120, 252], [290, 246], [346, 238]]) folk(u, v, 1, 4.4);
    },
    gold: ({ s, now }) => {
      // 二十九块锭：十块、十块、九块，再加一小堆零头
      shop(200, now, 0.15); const q = ramp(s, 0.1, 5.4) * 29, z = ramp(s, 5, 6.4); glow(190, 190, 210, 0.55 * ramp(s, 0.5, 5), GOLD); ell(180, 250, 150, 11); fill('rgba(8,8,20,0.5)'); piles(78, 248, 66, q, 'gold', { drop: 90, gap: 1.2 }); fade(z, () => crumbs(306, 250 - (1 - z) * 20, 26, 26, 46, 'gold')); for (const [x, y] of [[20, 238], [368, 224], [380, 246]]) light(x, y, 6, LAMP, 1); one(350, 206, AARON, 6.4, 1, now); glow(306, 240, 40, 0.5 * z, GOLD);
    },
    silver: ({ s, now }) => {
      // 一百块锭：十摞，每摞十块，再加一小堆零头
      shop(190, now, 0.15); const q = ramp(s, 0.1, 5.6) * 100, z = ramp(s, 5.4, 6.6); glow(200, 180, 240, 0.4 * ramp(s, 0.5, 5), SILVER); ell(196, 236, 190, 11); fill('rgba(8,8,20,0.5)'); piles(34, 234, 32, q, 'silver', { drop: 70, gap: 1.13 }); fade(z, () => crumbs(364, 256 - (1 - z) * 16, 17, 20, 34, 'silver', 80)); for (const [x, y] of [[60, 256], [130, 262], [286, 260]]) light(x, y, 5.4, LAMP, 1); one(216, 256, AARON, 6.4, 1, now);
    },
    half: ({ s, now }) => {
      // 人从左边来，过去的时候各放下半舍客勒，走到右边；中间的银子越堆越高
      day(0.45); far(96, 0.8); earth(104, '#2f2738', SAND, 0.6); const q = ramp(s, 0, 7.6); for (let n = 0; n < 640; n++) { const t = (RND[n] + s * 0.05) % 1, left = n % 5 < 3, x = left ? L + t * 560 : 250 + t * 560, y = 112 + RND[n + 330] ** 1.4 * 148; if (Math.abs(x - 200) < 74 && y > 140) continue; const r = 0.9 + ((y - 104) / 156) * 2.4; ell(x, y, r, r); fill(`rgba(${LAMP},${left ? 0.62 : 0.95})`); }
      ell(200, 242, 78, 10); fill('rgba(8,8,20,0.5)'); glow(200, 214, 100, 0.55 * q, SILVER); crumbs(200, 240, lerp(20, 66, q), lerp(10, 74, q), Math.round(lerp(16, 210, q)), 'silver', 40); for (let n = 0; n < 5; n++) { const t = (s * 0.32 + n / 5) % 1, x = lerp(20, 380, t), y = 226 + (n % 2) * 14, d = cl((t - 0.24) / 0.14); light(x, y, 7, LAMP, 1); const hx = lerp(x + 11, 188 + n * 6, d), hy = lerp(y - 8, 236 - 60 * q, d) - Math.sin(d * Math.PI) * 24; if (d < 1) quad([[hx - 5, hy + 2], [hx - 2, hy - 4], [hx + 5, hy - 3], [hx + 4, hy + 3]], SI[1], '255,255,255', 1, 1); } one(200, 262, AARON, 6, 1, now);
    },
    bases: ({ s, now }) => {
      // 一百个底座照帐幕的位置摆开：南北各四十，后面十六，隔幔四个
      shop(110, now, 0.12); const V = view({ x: 200, y: 172, k: 11.4, ox: 15, oy: 5, ax: 0.96, ay: 0.04, bx: 0.34, by: 0.92 }), list = []; for (let n = 0; n < 40; n++) list.push([0.4 + n * 0.75, 11]); for (let n = 0; n < 16; n++) list.push([-0.9, 10.2 - n * 0.69]); for (let n = 0; n < 40; n++) list.push([0.4 + n * 0.75, -1]); for (let n = 0; n < 4; n++) list.push([10, 9 - n * 2.6]); const q = cl(s / 7.4) * 110; quad([V(-1.6, -2), V(31, -2), V(31, 11.8), V(-1.6, 11.8)], 'rgba(20,16,30,0.6)', SAND, 0.4, 1); for (const [[X, Y], i] of list.map((v, i) => [v, i]).sort((a, b) => b[0][1] - a[0][1])) { if (q < i) continue; const k = cl((q - i) / 9), [x, y] = V(X, Y), veil = i >= 96; if (k < 1) glow(x, y, 20, 0.8 * (1 - k), HOT); base(x, y + 4, veil ? 9 : i >= 40 && i < 56 ? 5 : 4.6, k < 1 ? [`rgb(${cool(k, '112,124,150')})`, 0, 0, k < 0.6 ? CORE : SILVER] : SI); if (veil && k > 0.5) glow(x, y - 4, 26, 0.45, SILVER); }
      if (q < 100) { const [x, y] = V(...list[Math.floor(q)]); crucible(x + 13, y - 30, 0.55, 0.8); pour(x + 5, y - 25, x, y - 2, 2.2, now); light(x + 54, y - 38, 6, BEZ, 1); } else one(...V(20, 5), BEZ, 7.4, 1, now); for (const Y of [3, 7]) folk(...V(26 + Y * 0.3, Y), 1, 4.4); const left = Math.ceil(10 - q / 10); if (left > 0) piles(338, 252, 20, left, 'silver', { drop: 0 });
    },
    tops: ({ s, now }) => {
      // 一排木柱：银子薄薄包上柱顶，箍打紧，钩子安上；左边那一小堆越来越少
      day(0.35); far(140, 0.7); earth(196, '#2b2436', SAND, 0.6); const q = ramp(s, 0.4, 6.4), post = (x, k) => { box(x - 9, 60, 18, 160, '#6b4b35', ACACIA, 1, 1.4); base(x, 226, 17); const a = cl(k * 3), b = cl(k * 3 - 1), c = cl(k * 3 - 2); if (a > 0) { g.save(); g.beginPath(); g.rect(x - 14, 78 - 26 * a, 28, 40); g.clip(); box(x - 11, 52, 22, 24, SI[0], SILVER, 1, 1.4); seg(x - 6, 57, x + 5, 57, '250,252,255', 0.8, 1.3); g.restore(); glow(x, 62, 34, 0.6 * a, SILVER); } fade(b, () => { for (const y of [96, 150]) box(x - 12, y - (1 - b) * 14, 24, 7, SI[0], SILVER, 1, 1.3); }); fade(c, () => { for (const [cc, w] of [['60,66,90', 5.6], [SILVER, 3.4]]) { shape([[x + 9, 84], [x + 20, 82, x + 21, 90], [x + 21, 97, x + 15, 97]]); ink(cc, 1, w); } }); }; for (let n = -5; n < 11; n++) if (n !== -1) post(146 + n * 62, n < 0 ? 1 : cl(q * 4.4 - n)); crumbs(66, 248, lerp(36, 9, q), lerp(40, 6, q), Math.round(lerp(80, 5, q)), 'silver', 140); strike(134 + Math.floor(Math.min(3, q * 4.4)) * 62, 100, -1, now * 5, { on: q < 0.99 ? 1 : 0, c: BEZ, r: 6, spark: SILVER }); for (const [x, y] of [[116, 240], [196, 246], [320, 244]]) light(x, y, 5, LAMP, 1);
    },
    three: ({ s, now }) => {
      // 三样并排，一样大的锭：金二十九，银一百，铜七十
      shop(190, now, 0.15); const w = 16.4, y = 222, q = ramp(s, 0.2, 5.4); glow(48, 190, 70, 0.4, GOLD); glow(158, 190, 110, 0.3, SILVER); glow(316, 190, 100, 0.45 * q, BRONZE); ell(200, 225, 196, 9); fill('rgba(8,8,20,0.5)'); piles(18, y, w, 29, 'gold'); piles(84, y, w, 100, 'silver'); piles(278, y, w, q * 70, 'bronze', { drop: 80 }); crumbs(50, 246, 10, 9, 12, 'gold'); crumbs(166, 246, 14, 12, 18, 'silver', 80); fade(ramp(s, 5.2, 6.6), () => crumbs(332, 246, 18, 15, 24, 'bronze', 160)); one(110, 254, AARON, 6, 1, now); for (const [x, v] of [[226, 252], [274, 248], [386, 246]]) light(x, v, 5, LAMP, 1);
    },
    became: ({ s, now }) => {
      // 铜化开，变成地上摆着的一件件：坛和网、器具、门口五个座、院子六十个座、橛子
      sky(1); K.dawn(0.18); far(84, 0.7); earth(92, '#28213a', SAND, 0.6); const hot = (x, y, r, q) => { if (q > 0 && q < 1) glow(x, y, r, 0.85 * Math.sin(q * Math.PI), HOT); }, k = ramp(s, 0.2, 1.5); hot(110, 130, 90, k); fade(k, () => altar(near({ x: 104, y: 166, k: 17 }), 0, 0, now, { poles: 0 })); for (let n = 0; n < 5; n++) { const q = ramp(s, 1.4 + n * 0.25, 2.3 + n * 0.25); hot(204 + n * 40, 126, 40, q); fade(q, () => tool(n, 204 + n * 40, 122, 0.72, BR[0], BRONZE)); } for (let n = 0; n < 5; n++) { const q = ramp(s, 2.7 + n * 0.16, 3.6 + n * 0.16); hot(206 + n * 38, 166, 30, q); base(206 + n * 38, 172, 11, BR, q); } for (let n = 0; n < 60; n++) { const q = ramp(s, 3.6 + n * 0.035, 4.4 + n * 0.035), r = Math.floor(n / 20), x = 24 + (n % 20) * 18.6 + (r % 2) * 5; hot(x, 194 + r * 15, 16, q); base(x, 198 + r * 15, 6, BR, q); } for (let n = 0; n < 46; n++) { const q = ramp(s, 6 + n * 0.025, 6.8 + n * 0.025), x = 16 + n * 8.2; fade(q, () => { seg(x, 238, x, 252, '58,32,22', 1, 4.4); seg(x, 238, x, 252, BRONZE, 1, 2.8); seg(x - 2.6, 238, x + 2.6, 238, BRONZE, 1, 2.6); }); } for (let n = 0; n < 22; n++) for (const e of [-1, 1]) for (const y of [198, 228]) base(200 + e * (206 + n * 18.6), y, 6, BR, ramp(s, 4, 6)); one(178, 178, BEZ, 7, 1, now); for (const [x, y] of [[28, 152], [44, 168], [382, 150]]) light(x, y, 4.6, LAMP, 1);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
