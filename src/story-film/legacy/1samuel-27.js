// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《撒母耳记上》第 27 章故事版的画面：大卫投奔迦特王亚吉，住在洗革拉。
// 光：大卫 = 金，亚吉 = 玫红，头上非利士人的羽毛冠带再加一圈金冠；扫罗 = 紫加王冠，非利士人 = 红，大卫的人与以色列人 = 蓝白，亚比该 = 淡粉，亚希暖 = 淡绿。
// 方位：非利士人的平原在左（西），犹大的山地在右（东）；南边的旷野在画面下方。攻打各族只画烟尘和空了的帐棚，不画人。
// 第 28、29 章共用的布景也在这里：gath(K) 给出亚吉、迦特的厅、烟尘、骆驼。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FOE } from './1samuel-1.js';
import { SAUL } from './1samuel-10.js';
import { BRICK, philistia } from './1samuel-5.js';
import { EARTH, camp } from './1samuel-26.js';

export const ACHISH = '244,96,132';
const WOOD = '196,150,100', STONE = '222,204,170', ABIGAIL = '246,170,196', AHINOAM = '176,226,176';
const RND = (() => { const r = seeded(2707); return Array.from({ length: 900 }, () => r()); })();

export function gath(K) {
  const { g, at, ell, fill, ink, path, ring, seg } = K;
  const S = camp(K), P = philistia(K), { box, haze, one, shape } = S;
  /** 亚吉：玫红的光，羽毛冠带，下面一圈金冠 */
  const achish = (x, y, r0, now, a = 1) => { one(x, y, ACHISH, r0, a, now); y -= r0 * 0.95; const r = r0 * 0.62; S.fade(a, () => { for (let n = 0; n < 11; n++) { const u = n / 10 - 0.5; seg(x + u * r * 1.9, y - r * 1.5, x + u * r * 2.5, y - r * 2.7 + Math.abs(u) * r * 0.9, '255,190,170', 1, Math.max(1.1, r * 0.15)); } path([[x - r * 1.02, y - r * 0.7], [x - r * 1.1, y - r * 1.55], [x + r * 1.1, y - r * 1.55], [x + r * 1.02, y - r * 0.7]]); g.closePath(); fill('#8a6426'); ink(GOLD, 1, 1.4); for (const e of [-0.6, 0, 0.6]) { ell(x + e * r, y - r * 1.12, r * 0.15, r * 0.15); fill('#ffe9b0'); } }); };
  /** 泥砖屋里：砖墙、木梁、两根立在石础上的木柱。地面 206 */
  const court = (now, { x0 = 40, x1 = 360 } = {}) => { g.fillStyle = '#2a1f30'; g.fillRect(L, -400, R - L, 1100); for (let y = -60, m = 0; y < 206; y += 13, m++) { seg(L, y, R, y, BRICK, 0.13, 0.6); for (let x = L + (m % 2) * 15; x < R; x += 30) seg(x, y, x, Math.min(206, y + 13), BRICK, 0.08, 0.6); } box(L, 10, R - L, 11, '#5c4028', WOOD, 1, 1.2); for (let n = -9; n < 18; n++) { ell(n * 46 + 6, 27, 5.6, 5.6); fill('#4a3426'); ink(WOOD, 0.95, 1); } g.fillStyle = '#2e2634'; g.fillRect(L, 206, R - L, 500); seg(L, 206, R, 206, STONE, 0.9, 1.3); for (let n = 1; n < 8; n++) seg(L, 206 + n * (5 + n), R, 206 + n * (5 + n), STONE, 0.13, 0.7); for (const x of [x0, x1]) { box(x - 7, 21, 14, 184, '#6a4a30', WOOD, 1, 1.4); for (const d of [-3, 1, 4]) seg(x + d, 26, x + d + 1, 200, WOOD, 0.4, 0.8); ell(x, 206, 14, 5); fill('#6a6470'); ink(STONE, 1, 1.2); } };
  /** 烟尘：一团团往上翻的土，从 x0 铺到 x1 */
  const dust = (x0, x1, y, h, now, a = 1, n = 60) => { if (a <= 0.01 || x1 - x0 < 4) return; S.fade(a, () => { for (let m = 0; m < n; m++) { const u = RND[m], v = RND[m + 100], x = lerp(x0, x1, u) + Math.sin(now * 0.7 + m) * 5, up = v * h * (0.5 + 0.5 * Math.sin(Math.PI * cl(u * 0.9 + 0.05))), r = 10 + RND[m + 200] * 17; ell(x, y - up, r, r * 0.72); fill(`rgba(${m % 3 ? '122,100,88' : '150,122,100'},0.5)`); if (m % 2) { g.beginPath(); g.arc(x, y - up, r * 0.8, Math.PI * 1.05, Math.PI * 1.75); ink('226,196,160', 0.5, 1.1); } } for (let m = 0; m < 40; m++) { const q = (now * 0.4 + RND[m + 300]) % 1; ell(lerp(x0, x1, RND[m + 350]), y - q * h * 1.2, 1.3, 1.3); fill(`rgba(236,206,166,${0.8 * (1 - q)})`); } }); };
  /** 旷野民族的黑帐棚：山羊毛织的，又低又长，几根柱子顶起来，前面敞开。lit 里面的火光；0 = 空了，里面黑的 */
  const bare = (x, y, k, lit = 0) => at(x, y, 0, () => { g.scale(k, k); haze(0, -8, 44, 24, 0.7 * lit); const C = '182,160,152'; for (const [a, b] of [[-22, -40], [22, 40]]) { seg(a, -14, b, 3, C, 0.6, 0.8); seg(b * 0.985, -1, b * 1.01, 4, WOOD, 1, 1.5); }; path([[-25, 0], [-25, -11], [25, -11], [25, 0]]); g.closePath(); fill('#070a16'); if (lit > 0.02) { S.fade(lit, () => { path([[-25, 0], [-25, -11], [25, -11], [25, 0]]); g.closePath(); fill('rgba(236,170,96,0.75)'); }); } shape([[-33, 0], [-27.4, -8.2, -20.5, -16.4], [-9.9, -16.8, 0, -20], [9.9, -16.8, 20.5, -16.4], [27.4, -8.2, 33, 0], [26, 0], [25, -6, 23, -10], [12, -9, 0, -10], [-12, -9, -23, -10], [-25, -6, -26, 0]]); g.closePath(); fill('#2c2430'); ink(C, 1, 1.2); for (const e of [-17, 0, 17]) { seg(e, e ? -16.4 : -19.6, e * 1.1, -10, C, 0.45, 0.8); seg(e * 1.1, -8, e * 1.1, 0, WOOD, 1, 1.4); } });
  /** 骆驼，头朝左；驮着东西 */
  const camel = (x, y, k, t) => at(x, y, 0, () => { g.scale(-k, k); const E = '236,206,156'; for (const [lx, ph] of [[-20, 0], [-14, 2.4], [14, 3.4], [20, 0.9]]) { const w = Math.sin(t + ph) * 5; path([[lx, -30], [lx + w * 0.4, -15], [lx + w, 0]]); ink(E, 1, 4); path([[lx, -30], [lx + w * 0.4, -15], [lx + w, -1]]); ink('106,82,56', 1, 2); } shape([[-28, -40], [-22, -46, -12, -46], [-6, -66, 0, -66], [7, -64, 11, -46], [20, -44, 25, -36], [32, -32, 36, -46], [38, -60, 44, -68], [50, -72, 60, -65], [62, -60, 56, -59], [48, -59, 46, -52], [45, -28, 28, -25], [0, -22, -20, -27], [-32, -30, -28, -40]]); g.closePath(); fill('#6a5238'); ink(E, 1, 1.4); seg(-28, -38, -33, -22, E, 1, 1.4); ell(51, -65, 1.2, 1.2); fill('#0a1022'); K.bale(-10, -32, 17, 15, 1); K.bale(9, -30, 15, 14, 1); });
  const oval = (x, y, rx, ry, a, f) => S.fade(a, () => { g.save(); ell(x, y, rx, ry); fill('#101834'); g.clip(); f(); g.restore(); ell(x, y, rx, ry); ink(STONE, 0.95, 1.5); });
  /** 想象的画面：没有边框，四周淡淡化进夜色里 */
  const vision = (x, y, rx, ry, a, f) => S.fade(a, () => { const disc = (r0, r1, a0, a1, R1) => at(x, y, 0, () => { g.scale(rx, ry); const q = g.createRadialGradient(0, 0, r0, 0, 0, r1); q.addColorStop(0, `rgba(16,24,52,${a0})`); q.addColorStop(1, `rgba(16,24,52,${a1})`); ell(0, 0, R1, R1); fill(q); }); disc(0.98, 1.22, 1, 0, 1.22); g.save(); ell(x, y, rx, ry); g.clip(); f(); disc(0.76, 0.99, 0, 1, 1.05); g.restore(); });
  /** 一缕光：从那个人身上细细地弯上去，连到他想的画面 */
  const wisp = (x0, y0, x1, y1, a, c = GOLD, bend = 12) => S.fade(a, () => { const P = S.curve([x0, y0], [x0 + bend, lerp(y0, y1, 0.35)], [x1 - bend, lerp(y0, y1, 0.65)], [x1, y1]); for (let m = 0; m < 3; m++) for (let n = 0; n < 24; n++) { const [u, v] = P(n / 24), [w, z] = P((n + 1) / 24); seg(u, v, w, z, c, [0.12, 0.25, 0.8][m] * (1 - (n / 24) * 0.75), [9, 4.5, 1.5][m]); } });
  return { ...S, vision, wisp, achish, bare, camel, court, dust, lord: P.lord, oval, ptown: P.town, sea: P.sea };
}

export const BEATS = [
  { at: '总有一天我会死在扫罗手里', set: 'think', dur: 7, p: {} },
  { at: '没有比逃到非利士人的地方更好的办法了', set: 'plan', dur: 7, p: {} },
  { at: '一同投奔迦特王亚吉', set: 'over', dur: 7, p: {} },
  { at: '各人带着一家，住在迦特', set: 'homes', dur: 7, p: {} },
  { at: '他就不再找大卫了', set: 'stop', dur: 7, p: {} },
  { at: '给我一个地方', set: 'ask', dur: 7, p: {} },
  { at: '亚吉把洗革拉给了他', set: 'ziklag', dur: 7, p: {} },
  { at: '一共是一整年又四个月', set: 'months', dur: 8, p: {} },
  { at: '侵袭基述人、基色人和亚玛力人', set: 'south', dur: 7.5, p: {} },
  { at: '男的女的都不留一个活口', set: 'dust', dur: 8, p: {} },
  { at: '他拿了羊、牛、驴、骆驼和衣服', set: 'loot', dur: 7, p: {} },
  { at: '你们今天侵袭了哪里', set: 'claims', dur: 7.5, p: {} },
  { at: '恐怕他们会告发我们', set: 'silent', dur: 7.5, p: {} },
  { at: '他就永远作我的仆人了', set: 'trust', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, bale, ell, fill, ink, jar, light, moon, palm, path, ring, seg, sky } = K;
  const S = gath(K), { achish, bare, box, camel, court, curve, david, day, donkey, dots, dust, fade, foe, folk, haze, host, kingSpear, land, mat, mount, olive, one, oval, ox, prints, ptown, road, saul, say, sea, seat, shape, sheep, spear, tent, tufts, village, vision, wild, wisp } = S;
  /** 迦特街上的泥砖屋 */
  const street = (x, y, w, h, n, lit) => { box(x, y - h, w, h, n % 2 ? '#43303c' : '#382838', BRICK, 0.95, 1.3); for (let q = 9; q < h; q += 9) seg(x + 1, y - h + q, x + w - 1, y - h + q, BRICK, 0.2, 0.6); seg(x - 4, y - h, x + w + 4, y - h, BRICK, 1, 2.6); box(x + w / 2 - 12, y - 42, 24, 42, '#0a0f1e', WOOD, 1, 1.4); fade(lit, () => { box(x + w / 2 - 12, y - 42, 24, 42, 'rgba(255,200,122,0.9)'); haze(x + w / 2, y - 18, 44, 40, 0.8); }); };
  return {
    think({ now, s }) {
      sky(1); wild(186); const t = ramp(s, 0.6, 2.4), u = ramp(s, 2.6, 6); david(108, 222, 14, now); wisp(112, 206, 160, 156, t); vision(232, 98, 108, 74, t, () => { haze(330, 60, 120, 100, 0.9, SAUL); saul(306, 78, 11, now); box(100, 142, 280, 60, '#262a48', EARTH, 0.8, 1.1); at(lerp(290, 226, u), lerp(54, 80, u), 0, () => at(0, 0, -1.94, () => kingSpear(0, 46, 82))); one(176, 124, GOLD, 11, 1 - u, now); ring(176, 124, 11, GOLD, u, 1.6); ring(176, 124, 18, GOLD, 0.35 * u, 1); }); // 他想的：总有一天，自己的光会灭在扫罗手里
      for (let n = 0; n < 6; n++) ring(108, 222, 24, GOLD, 0.12, 1);
    },
    plan({ now, s }) {
      sky(0.9); land(118, 1); g.fillStyle = '#2a2235'; path([[L, 118], [146, 118], [120, 180], [150, 300], [L, 300]]); g.closePath(); g.fill(); sea(118, 300, -40, now); ptown(56, 158, 0.36, now, { lit: 0.9 }); mount(330, 118, 120, 190, '#232a4c'); mount(262, 150, 90, 230, '#26305a'); mount(392, 160, 100, 260, '#232a4c'); path([[146, 118], [120, 180], [150, 300]]); ink(GOLD, 0.9, 1.6); const t = ramp(s, 1.4, 5); david(222, 236, 12, now); dots(curve([206, 230], [170, 214], [110, 220], [64, 168]), t, GOLD, 24, 1.9);
      // 扫罗的脚印满山找，到了边界就没有了
      const C = curve([420, 180], [350, 250], [280, 130], [160, 214]); prints(C, lerp(0.3, 1, ramp(s, 0.2, 6)), SAUL, 1.4, 0.035); const [x, y] = C(lerp(0.3, 0.72, ramp(s, 0.2, 6))); saul(x + 4, y - 18, 8, now); ring(56, 148, 40, GOLD, ramp(s, 4.8, 6.4), 1.3);
    },
    over({ now, s }) {
      day(0.45); land(150); ptown(84, 208, 0.84, now, { lit: 0.8 }); palm(196, 196, 34, 0.8); const P = curve([460, 196], [370, 206], [270, 262], [160, 246]); road(curve([470, 194], [370, 206], [270, 262], [84, 210]), 14, 40); const t = lerp(0.35, 0.94, ramp(s, 0, 6.2)); host(P, t - 0.08, 130, now, { wide: 38, tail: 0.95, r: 3.8, spears: 7, k: 0.7 }); const [x, y] = P(t); prints(P, t, GOLD, 1.2, 0.05); david(x, y - 6, 11, now); achish(94, 228, 12, now); for (const [a, b] of [[60, 238], [44, 228], [120, 214]]) foe(a, b, 6); say(94, 228, 0.1, now, ACHISH, ramp(s, 5, 6), 34, 18);
    },
    homes({ now, s }) {
      sky(1); moon(318, 30, 0.95, 0); g.fillStyle = '#2a2230'; g.fillRect(L, 176, R - L, 500); for (let n = -4; n < 8; n++) street(n * 92 + 4, 178, 84, 66 + RND[n + 9] * 26, n, ramp(s, 0.4 + ((n + 8) % 4) * 0.9, 1.6 + ((n + 8) % 4) * 0.9)); seg(L, 178, R, 178, BRICK, 1, 1.4); const t = ramp(s, 0, 3); const fam = (x, y, k, d) => { const u = x + (1 - t) * d; for (const [a, b, r] of [[-10, 0, 6], [6, 3, 5.4], [18, 8, 3.2], [27, 5, 2.8]]) one(u + a * k, y + b * k, LAMP, r * k, 1, now); bale(u - 26 * k, y + 14 * k, 15 * k, 11 * k, 0.9); };
      fam(44, 200, 1, 140); fam(330, 204, 1, 140); fam(-70, 206, 1, 140); fam(450, 206, 1, 140); fam(60, 252, 1.2, 160); fam(340, 254, 1.2, 160); mat(200, 250, 66); david(200, 214, 12, now); one(168, 230, ABIGAIL, 9.5, 1, now); one(232, 230, AHINOAM, 9.5, 1, now); jar(268, 246, 24); g.beginPath(); g.arc(200, 214, 50, 0.35, Math.PI - 0.35); ink(GOLD, 0.8 * ramp(s, 3, 5), 1.4);
    },
    stop({ now, s }) {
      day(0.3); land(150); g.fillStyle = '#2a2235'; path([[L, 150], [120, 150], [96, 210], [110, 300], [L, 300]]); g.closePath(); g.fill(); ptown(38, 176, 0.42, now, { lit: 0.8 }); david(38, 186, 6, now); path([[120, 150], [96, 210], [110, 300]]); ink(GOLD, 0.9, 1.6); mount(334, 128, 130, 196, '#26305a'); const u = ramp(s, 3, 6.4), t = ramp(s, 0, 1.8); prints((q) => [lerp(400, 196, q), 232 + Math.sin(q * 6) * 5], 1, SAUL, 1.4, 0.06); one(lerp(60, 166, t), 226, LAMP, 6.4, 1, now); prints((q) => [lerp(60, lerp(60, 156, t), q), 240], 1, LAMP, 1, 0.12); say(166, 226, 0, now, LAMP, ramp(s, 1.6, 2.2) * (1 - u), 24, 11); const x = lerp(206, 312, u); for (let n = 0; n < 26; n++) { const a = lerp(232 + RND[n] * 120, 320 + RND[n] * 130, u), b = 206 + RND[n + 40] * 46; folk(a, b, 3.8); if (n % 4 === 0) spear(a + 4, b + 6, 26); } prints((q) => [lerp(206, x, q), 256], u, SAUL, 1.3, 0.1); saul(x, 226, 13, now); // 脚印到这里为止，他转身回去
    },
    ask({ now, s }) {
      court(now); seat(96, 246, 1.5); achish(96, 188, 16, now); for (const x of [20, 158]) { foe(x, 214, 7); spear(x + 12, 236, 78); } david(290, 224, 13, now); say(290, 224, Math.PI, now, GOLD, 1 - ramp(s, 2.4, 3.4), 90, 22, 0.4); const t = ramp(s, 1.8, 3.4); wisp(288, 208, 262, 164, t); vision(246, 106, 84, 60, t, () => { box(150, 126, 200, 60, '#262a48', EARTH, 0.8, 1.1); ptown(246, 142, 0.36, now, { lit: 0.8 }); palm(306, 146, 26, 0.9); david(216, 150, 5.4, now); for (let n = 0; n < 9; n++) folk(228 + RND[n] * 62, 149 + RND[n + 30] * 9, 2.6); });
    },
    ziklag({ now, s }) {
      const t = ramp(s, 0.4, 5.4), u = ramp(s, 3.6, 6); day(0.4); wild(146, 40, '#2c2840'); haze(268, 170, 150, 80, 1.1 * u); ptown(268, 214, 0.72, now, { lit: 0.12 + 0.88 * u, seed: 4, gate: 0.2 + 0.8 * u }); palm(372, 214, 34, 0.8); const P = curve([-60, 240], [60, 262], [190, 268], [262, 226]); road(P, 26, 24); achish(38, 192, 13, now); say(38, 192, 0.1, now, ACHISH, 1 - ramp(s, 3, 4), 70, 20, 0.36); host(P, t * 0.98, 80, now, { wide: 22, tail: 0.6, r: 3.6, spears: 9, k: 0.9 }); const [x, y] = P(lerp(0.2, 0.97, t)); david(x, y - 6, 10.5, now); S.rings(268, 176, u, GOLD, 2, 78, now);
    },
    months({ now, s }) {
      // 泥砖墙上一个月刻一道：十二道，再加四道
      g.fillStyle = '#4a3440'; g.fillRect(L, -400, R - L, 1100); for (let y = -116, m = 0; y < 214; y += 22, m++) { seg(L, y, R, y, BRICK, 0.4, 1); for (let x = L + (m % 2) * 24; x < R; x += 48) seg(x, y, x, Math.min(214, y + 22), BRICK, 0.3, 0.9); } haze(190, 120, 240, 130, 0.5); box(334, 38, 30, 76, '#0a1022', BRICK, 1, 1.6); box(326, 31, 46, 7, '#5a4430', WOOD, 1, 1.2); g.save(); g.beginPath(); g.rect(335, 39, 28, 74); g.clip(); g.fillStyle = '#0c1430'; g.fillRect(318, 40, 62, 74); { const m = (Math.min(s, 6.8) * 0.9) % 1; moon(lerp(300, 398, s >= 6.8 ? 0.5 : m), 74, 1, 0); } g.restore(); g.fillStyle = '#2e2634'; g.fillRect(L, 214, R - L, 500); seg(L, 214, R, 214, STONE, 0.9, 1.4);
      const N = cl(s / 6.6) * 16; for (let n = 0; n < 16; n++) { const k = cl(N - n), x = n < 12 ? 36 + (n % 6) * 25 : 212 + (n - 12) * 24, y = n < 12 ? 58 + Math.floor(n / 6) * 56 : 114; if (k > 0) { seg(x + 1.6, y + 1.6, x - 1 + 1.6, y + 38 * k + 1.6, '20,12,22', 1, 5); seg(x, y, x - 1, y + 38 * k, n < 12 ? '255,236,200' : '255,206,112', 1, 4); } } const n = Math.min(15, Math.floor(N)), hx = n < 12 ? 36 + (n % 6) * 25 : 212 + (n - 12) * 24; david(s > 6.7 ? 236 : hx, s > 6.7 ? 236 : lerp(228, 236, 0.5), 12, now); jar(366, 250, 34); one(296, 238, ABIGAIL, 8, 1, now); one(320, 242, AHINOAM, 8, 1, now);
    },
    south({ now, s }) {
      sky(0.6); g.fillStyle = '#33293a'; g.fillRect(L, 74, R - L, 700); K.hills(76, L - 200, R + 200, 0.8); for (let n = 0; n < 15; n++) { g.beginPath(); for (let x = L; x <= R; x += 16) { const y = 88 + n * (9 + n * 0.6) + Math.sin(x * 0.018 + n * 1.6) * 5; x === L ? g.moveTo(x, y) : g.lineTo(x, y); } ink(EARTH, 0.24, 0.9); } ptown(332, 96, 0.3, now, { seed: 4, lit: 0.9 }); const P = curve([330, 100], [250, 120], [330, 190], [190, 210]), Q = curve([190, 210], [110, 222], [40, 236], [-80, 274]); road(P, 6, 20); road(Q, 20, 34); for (const [x, y, k] of [[214, 132, 0.8], [250, 138, 0.9], [188, 142, 0.86], [330, 184, 0.95], [364, 194, 1], [348, 208, 1], [84, 194, 1.1], [44, 204, 1.1], [120, 206, 1.05], [112, 262, 1.2], [168, 258, 1.15]]) bare(x, y, k, 1); for (const [x, y] of [[20, 180], [140, 176], [268, 214]]) palm(x, y, 30, 0.75);
      const t = lerp(0.05, 0.62, ramp(s, 0.4, 7)); host(P, t, 70, now, { wide: 16, tail: 0.42, r: 3, spears: 6, k: 0.6 }); prints(P, t, GOLD, 1.2, 0.05); const [x, y] = P(t); david(x, y - 5, 8.5, now); const u = ramp(s, 3, 6.4); dots((q) => (q < 0.5 ? P(lerp(0.62, 1, q * 2)) : Q((q - 0.5) * 1.6)), u, GOLD, 34, 1.7);
    },
    dust({ now, s }) {
      // 只有烟尘卷过去；过后，帐棚都空了
      day(0.35); g.fillStyle = '#33293a'; g.fillRect(L, 150, R - L, 700); K.hills(152, L - 200, R + 200, 0.8); for (let n = 1; n < 9; n++) seg(L, 152 + n * (6 + n), R, 152 + n * (6 + n), EARTH, 0.18, 0.9); const f = lerp(470, -190, cl((s - 0.6) / 5.6)); for (const [x, y, k] of [[-120, 190, 1.4], [40, 184, 1.35], [150, 180, 1.2], [262, 186, 1.35], [366, 182, 1.25], [480, 190, 1.4], [92, 240, 1.9], [226, 246, 2], [346, 240, 1.9], [-60, 246, 2], [500, 246, 2]]) { const gone = cl((x - f - 40) / 60); bare(x, y, k, 1 - gone); if (y > 200) { ell(x + 46, y + 8, 10, 3.4); fill('#0a0c18'); ink(STONE, 0.9, 1); if (gone < 0.9) S.fire(x + 46, y + 7, 0.5, now, 1 - gone); else S.smoke(x + 46, y + 4, 40, now, 0.6, 0.3); } } dust(f, f + 250, 262, 150, now, 1, 100); light(f + 60, 214, 7, GOLD, 0.85); for (let n = 0; n < 26; n++) { const x = f + 230 + n * 17; if (x < 440) { ell(x, 262 + (n % 2) * 5, 2.8, 1.6); fill(`rgba(${GOLD},0.6)`); } } dust(330, 640, 200, 30, now, 0.4 * ramp(s, 3, 6), 30);
    },
    loot({ now, s }) {
      day(0.5); land(150); ptown(20, 176, 0.5, now, { lit: 0.8 }); road((q) => [lerp(-60, 460, q), 252], 44, 44); const o = lerp(190, 0, ramp(s, 0, 6)), w = s < 6 ? now * 5 : 0.6; for (const [x, k] of [[196, 0.82], [452, 0.82], [560, 0.82]]) camel(x + o, 226, k, w); for (const [x, k] of [[288, 0.72], [356, 0.72], [520, 0.72]]) at(x + o, 232, 0, () => { g.scale(-1, 1); ox(0, 0, k, w + x); }); for (let n = 0; n < 7; n++) { const x = 148 + n * 34 + o; at(x, 266 + (n % 2) * 5, 0, () => { g.scale(-1, 1); sheep(0, 0, 0.8, now, 0); }); } donkey(116 + o, 238, 0.8, -1, now, { walk: s < 6 ? 1 : 0 }); // 驴背上搭着一件件衣服
      for (const [d, c] of [[-10, '#6e3a5a'], [0, '#3f62a4'], [10, '#8a6a34']]) { shape([[112 + o + d, 196], [106 + o + d, 204, 107 + o + d, 218], [119 + o + d, 219], [120 + o + d, 204, 118 + o + d, 196]]); g.closePath(); fill(c); ink('240,214,170', 1, 1.1); } david(62 + o * 0.7, 236, 12, now); for (const x of [250, 332, 404]) folk(x + o, 208, 5.4);
    },
    claims({ now, s }) {
      court(now, { x0: -30, x1: 384 }); seat(70, 250, 1.4); achish(70, 196, 14, now); david(182, 228, 12, now); say(70, 196, 0.24, now, ACHISH, 1 - ramp(s, 1, 1.8), 60, 20); say(182, 228, Math.PI, now, GOLD, ramp(s, 1.4, 2.2), 60, 20); // 上面三处是他嘴里说的；身后真正去过的地方只有空帐棚
      for (let n = 0; n < 3; n++) { const a = ramp(s, 1.6 + n * 1, 2.6 + n * 1), x = 132 + n * 94, y = 92 - (n === 1 ? 12 : 0); dots(curve([190, 212], [200, 180], [x, 176], [x, y + 46]), a, GOLD, 9, 1.4); oval(x, y, 43, 40, a, () => { box(x - 50, y + 12, 100, 40, '#1d2a50', PALE, 0.8, 1.1); village(x, y + 20, 0.22 + (n === 0 ? 0.04 : 0), 0.95, now, n * 0.3); olive(x - 28, y + 28, 0.42, now); olive(x + 27, y + 28, 0.38, now); }); } const u = ramp(s, 4.6, 6.4); fade(u, () => { oval(312, 244, 76, 34, 1, () => { box(230, 226, 170, 70, '#33293a', EARTH, 0.7, 1); for (const [x, y, k] of [[282, 246, 0.8], [328, 240, 0.7], [354, 256, 0.8]]) bare(x, y, k, 0); dust(256, 370, 268, 12, now, 0.6, 16); }); prints((q) => [lerp(236, 196, q), lerp(248, 240, q)], 1, GOLD, 1.1, 0.24); });
    },
    silent({ now, s }) {
      sky(1); g.fillStyle = '#2c2436'; g.fillRect(L, 116, R - L, 700); K.hills(118, L - 200, R + 200, 0.8); for (let n = 1; n < 11; n++) { g.beginPath(); for (let x = L; x <= R; x += 16) { const y = 118 + n * (7 + n) + Math.sin(x * 0.02 + n * 1.6) * 4; x === L ? g.moveTo(x, y) : g.lineTo(x, y); } ink(EARTH, 0.2, 0.9); } ptown(80, 134, 0.44, now, { lit: 0.8 }); achish(80, 142, 5.6, now); for (const [x, y, k] of [[250, 202, 1.3], [322, 196, 1.2], [380, 210, 1.35], [286, 256, 1.8], [370, 262, 1.8]]) bare(x, y, k, 0); const P = curve([252, 246], [190, 262], [120, 220], [84, 150]); // 会把真话带到迦特的那条路：走到一半就断了
      for (let n = 0; n <= 17; n++) { const q = n / 17, [x, y] = P(q), a = q < 0.38 ? ramp(s, 0.3 + q * 3, 1 + q * 3) * (1 - ramp(s, 3 + (0.4 - q) * 5, 4.6 + (0.4 - q) * 5)) : 0; ring(x, y, 3.4, LAMP, 0.16 + a, 1.1); } const u = ramp(s, 1.6, 6.4), G = curve([340, 280], [230, 236], [180, 150], [98, 142]); prints(G, u, GOLD, 1.2, 0.045); const [a, b] = G(u); david(a, b - 6, lerp(11, 5.6, u), now); dust(230, 420, 268, 22, now, 0.7, 34);
    },
    trust({ now, s }) {
      court(now, { x0: 20, x1: 380 }); seat(130, 254, 1.5); achish(130, 196, 16, now); david(226, 230, 13, now); const t = ramp(s, 0.6, 2), u = ramp(s, 2, 4.6), v = ramp(s, 4.6, 6.6); wisp(150, 186, 196, 140, t, ACHISH); vision(238, 88, 116, 56, t, () => { box(100, 108, 280, 60, '#1d2a50', PALE, 0.8, 1.1); village(330, 114, 0.2, 0.8, now, 0.4); david(168, 116, 9, now); for (let n = 0; n < 30; n++) { const x = lerp(184 + RND[n] * 70, 258 + RND[n] * 88, u); folk(x, 108 + RND[n + 40] * 28, 3.8); if (u > 0.1 && n % 3 === 0) seg(x - 6, 108 + RND[n + 40] * 28, x - 16, 109 + RND[n + 40] * 28, LAMP, 0.5 * (1 - ramp(s, 4.6, 5.4)), 1); } ring(168, 116, 16, '150,130,120', u, 1.2); }); // 亚吉以为：同胞都离开了他
      for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(226, 230, 28 + n * 7, Math.PI * (1 - 0.98 * v), Math.PI * (1 + 0.98 * v)); ink(ACHISH, v * (0.95 - n * 0.28), 2 - n * 0.4); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
