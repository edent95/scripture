// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 14 章故事版的画面：东边四个王和平原五个王、沥青坑、罗得被抓走、亚伯兰夜里追上去、麦基洗德的饼和酒、一根线也不拿。
// 光的颜色照第 12、13 章：亚伯兰 金带光圈，罗得 青，亚伯兰家的人 淡金白。王都戴一道宽的金箍（没有尖角）：东边四个王 红（EAST），平原五个王 紫（PLAINK，所多玛王也是），
// 撒冷王麦基洗德 淡紫，外面多一圈白金光（SALEM）。三个盟友亚乃、以实各、幔利是亚摩利人，用迦南人的陶橙，大一点。被带走的百姓 蓝白。
// 打仗只画矛、营火、尘土、灭了的灯和被带走的东西，不画人、不画血。东在右，西在左，北在上。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { WOODC } from '../genesis-kit.js';
import { RND, SHEM } from './genesis-9.js';
import { BRICK } from '../genesis-10.js';
import { CANAAN, LOT } from './genesis-12.js';
import { GREEN, RED as EAST, SANDC, camp13 } from './genesis-13.js';

export const PLAINK = '178,124,236', SALEM = '222,204,255';
const WINE = '#7a2f4c', WOMEN = '248,204,222';

export const BEATS = [
  { at: '东边有四个王', set: 'four', dur: 7.5, p: { on: 1 } },
  { at: '他们同五个王打仗', set: 'five', dur: 8, p: { on: 1 } },
  { at: '第十三年背叛了', set: 'tribute', dur: 8.5, p: { on: 1 } },
  { at: '第十四年', set: 'march', dur: 8, p: { on: 1 } },
  { at: '西珥山地', set: 'seir', dur: 7.5, p: { on: 1 } },
  { at: '他们掉头回来', set: 'back', dur: 8, p: { on: 1 } },
  { at: '摆开阵势', set: 'lines', dur: 7.5, p: { on: 1 } },
  { at: '到处是沥青坑', set: 'pits', dur: 8, p: { on: 1 } },
  { at: '全部财物和全部粮食', set: 'loot', dur: 8, p: { on: 1 } },
  { at: '他们还抓走了', set: 'taken', dur: 7.5, p: { on: 1 } },
  { at: '有一个逃出来的人', set: 'news', dur: 7.5, p: { on: 1 } },
  { at: '三百一十八个', set: 'muster', dur: 8, p: { on: 1 } },
  { at: '他一直追到', set: 'north', dur: 8.5, p: { on: 1 } },
  { at: '分成几队攻打他们', set: 'raid', dur: 8.5, p: { on: 1 } },
  { at: '大马士革北边的何把', set: 'chase', dur: 7.5, p: { on: 1 } },
  { at: '他把全部财物都夺了回来', set: 'home', dur: 8, p: { on: 1 } },
  { at: '到沙微谷迎接他', set: 'vale', dur: 7.5, p: { on: 1 } },
  { at: '拿出饼和酒来', set: 'bread', dur: 8.5, p: { on: 1 } },
  { at: '他给亚伯兰祝福', set: 'bless', dur: 8, p: { on: 1 } },
  { at: '交在了你手里', set: 'bless', dur: 7.5, p: { on: 1, foe: 1, zoom: 1.6, zx: 232, zy: 212 } },
  { at: '十分之一给了他', set: 'tenth', dur: 7.5, p: { on: 1 } },
  { at: '人给我，财物你自己拿去', set: 'offer', dur: 7.5, p: { on: 1 } },
  { at: '举手起誓', set: 'oath', dur: 7.5, p: { on: 1 } },
  { at: '哪怕一根线、一根鞋带', set: 'thread', dur: 8, p: { on: 1 } },
  { at: '让他们拿他们的那一份', set: 'share', dur: 8, p: { on: 1 } },
];
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.bless = { on: 0, foe: 0, ...FULL };

/** 王、矛队、一堆财物：第 14 章自己用，也可以拿去 */
export const war14 = (K) => {
  const { g, at, bale, ell, fill, ink, light, ring, seg } = K, C = camp13(K), { basket, haze, pot, see, shape, spear } = C;
  /** 王的额箍：一道金的宽箍，没有尖角。(x, y) 是箍的底边中间 */
  const cap = (x, y, k) => { ell(x, y - 5 * k, 8.4 * k, 2 * k); fill('#5a3f1c'); ink('255,226,158', 1, 1 * k); shape([[x - 8.4 * k, y - 5 * k], [x, y - 1.4 * k, x + 8.4 * k, y - 5 * k], [x + 8.4 * k, y], [x, y + 3.6 * k, x - 8.4 * k, y]]); g.closePath(); fill('#d9ae5c'); ink('255,240,204', 1, 1 * k); for (const e of [-4.4, 0, 4.4]) { ell(x + e * k, y - (Math.abs(e) > 1 ? 1.9 : 1) * k, 0.9 * k, 0.9 * k); fill('#7a5320'); } };
  /** 王：一点光，上面一道金箍 */
  const king = (x, y, c, now, k = 1, a = 1) => { light(x, y, 6 * k * (1 + 0.04 * Math.sin(now * 2 + x)), c, a); see(a, () => cap(x, y - 4.6 * k, k)); };
  const salem = (x, y, now, k = 1, a = 1) => { haze(x, y, 44 * k, 34 * k, 0.9 * a, '236,226,255'); ring(x, y, 15 * k + Math.sin(now * 1.3), '255,244,220', 0.8 * a, 1.3); ring(x, y, 20 * k + Math.sin(now * 1.3 + 1), SALEM, 0.45 * a, 1); king(x, y, SALEM, now, 1.15 * k, a); };
  /** 一队拿矛的光：N 个，中间 (x, y)，占 w 宽、三排 */
  const troop = (x, y, c, N, w, now, go = 0, lean = 0, z = 1, a = 1) => { for (let n = 0; n < N; n++) { const r = n % 3, px = x + ((Math.floor(n / 3) + 0.5) / Math.ceil(N / 3) - 0.5) * w + (r - 1) * 5 + (RND[n + 33] - 0.5) * 5, py = y + (r - 1) * 9 * z + (go ? Math.sin(now * 7 + n) : 0); spear(px + 5 * z, py + 6 * z, 26 * z, a, lean); light(px, py, 2.7 * z, c, a); } };
  const puffs = (x, y, w, now, a) => { if (a > 0.01) for (let n = 0; n < 9; n++) { const t = (now * 0.16 + n * 0.37) % 1; haze(x + (RND[n + 70] - 0.5) * w, y - t * 22, 20 + t * 22, 10 + t * 10, a * Math.sin(Math.PI * t), '196,164,122'); } };
  /** 一堆财物：陶罐、货包、筐 */
  const goods = (x, y, k, a = 1) => see(a, () => at(x, y, 0, () => { g.scale(k, k); bale(-13, 0, 22, 15, 1); bale(10, -2, 18, 12, 1); bale(-4, -14, 19, 12, 1); pot(24, 2, 22); pot(-29, 3, 18); basket(8, 6, 0.8, '#b98d3c'); }));
  /** 盐海：岸边一圈白盐 */
  const saltSea = (x, y, rx, ry, now) => { const S = (d) => { shape([[x - rx - d, y + ry * 0.2], [x - rx * 0.9 - d, y - ry - d * 0.5, x - rx * 0.3, y - ry * 0.8 - d * 0.5], [x + rx * 0.1, y - ry * 0.55 - d * 0.5, x + rx * 0.5, y - ry - d * 0.5], [x + rx + d, y - ry * 0.9 - d * 0.4, x + rx * 0.95 + d, y + ry * 0.3], [x + rx * 0.8, y + ry + d * 0.5, x + rx * 0.1, y + ry * 0.75 + d * 0.5], [x - rx * 0.6, y + ry * 1.2 + d * 0.5, x - rx - d, y + ry * 0.2]]); g.closePath(); }; S(6); fill('#b9bcc9'); S(0); fill('#24508a'); ink(LAMP, 0.7, 1); for (let n = 1; n < 5; n++) { const v = y - ry * 0.7 + n * ry * 0.3, w = rx * 0.62; seg(x - w + Math.sin(now + n) * 4, v, x + w * 0.8 + Math.sin(now + n) * 4, v, LAMP, 0.45, 0.8); } };
  return { ...C, cap, goods, king, puffs, salem, saltSea, troop };
};

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { g, at, ell, fill, hills, ink, light, moon, palm, path, ring, seg, sky } = K, C = war14(K);
  const { abram, along, arcs, bend, cap, citadel, day, donkey, earth, fire, glory, glow, gone, goods, grove, haze, king, longTent, lot, oak, ox, plant, pot, prints, puffs, quad, range, river, road, rock, salem, saltSea, see, shape, sheep, shrub, smoke, spear, tongue, town, trail, troop, village } = C;
  const HILLS = [[60, 260, 54], [350, 280, 62], [-190, 270, 50], [590, 280, 60]];

  return {
    four({ now, p }) {
      // 东边的大平原，两条大河。四座泥砖城一座座亮起来，每座城前面站着一个戴金箍的红光，身边立起一排矛
      const k = p.on; sky(1); hills(120, L, R, 0.5); earth(124, '#3a3338', BRICK, 0.6); river(bend([[150, 126, 1.5], [128, 156, 5], [160, 200, 10], [120, 250, 18], [150, 300, 28]], 14), now); river(bend([[262, 126, 1.5], [286, 156, 5], [256, 200, 10], [300, 250, 18], [270, 300, 28]], 14), now);
      [[62, 176, 0.5], [206, 166, 0.4], [348, 178, 0.5], [208, 242, 0.5], [-130, 180, 0.5], [540, 180, 0.5]].forEach(([x, y, z], n) => { const a = n > 3 ? 1 : ease(cl(k * 4 - n * 0.8)); town(x, y, z, 1, n > 3 ? 0.4 : 0.25 + 0.75 * a); if (n > 3) return; haze(x, y - 14, 80 * a, 46 * a, 0.7 * a, EAST); for (const e of [-34, -24, 24, 34]) spear(x + e, y + 24, 26 * a, a); king(x, lerp(y + 2, y + 18, a), EAST, now, 1.05, a); });
    },
    five({ now, p }) {
      // 盐海边的山谷。左边五座小城里各下来一个紫光；右边山口下来四个红光，后面跟着矛；两边都往谷里走
      const k = ease(p.on), go = k < 0.98 ? 1 : 0; day(0.3); range(150, HILLS, '#3d3a48', SANDC, 0.7); earth(152, '#4a4038', SANDC, 0.6); saltSea(214, 180, 74, 13, now); [[-18, 170, 0.36], [44, 162, 0.32], [102, 158, 0.28], [-4, 214, 0.42], [-90, 188, 0.4]].forEach(([x, y, z], n) => { citadel(x, y, z); const F = along([[x, y + 6], [lerp(x, 70 + n * 22, 0.6), y + 30], [58 + n * 26, 236 + (n % 2) * 16]]), [a, b] = F(k); trail(F, k, PLAINK, 0.6, 14, 1.2); king(a, b, PLAINK, now, 0.95); });
      for (let n = 0; n < 4; n++) { const F = along([[430 + n * 24, 130], [380 + n * 10, 180], [252 + n * 32, 236 + (n % 2) * 16]]), [a, b] = F(k); troop(a + 16, b - 22, EAST, 6, 26, now, go, 0, 0.8); trail(F, k, EAST, 0.5, 16, 1.2); king(a, b, EAST, now, 1); }
    },
    tribute({ now, p }) {
      // 上面一年画一道：十二年里，左边五个王一趟趟把货往右边红色的大王那里送；第十三道倒了、暗了，货停在半路，不送了
      const k = p.on, y12 = cl(k * 1.55), stop = ramp(k, 0.68, 0.9); day(0.45); hills(140, L, R, 0.7); earth(144, '#4a3f3a', SANDC, 0.7); citadel(20, 182, 0.62); town(372, 186, 0.62); road([[60, 226], [340, 226]], 16, 0.5); for (let n = 0; n < 12; n++) { const a = cl(y12 * 12 - n); if (a > 0) seg(112 + n * 14, 70, 112 + n * 14, 70 - 15 * a, GOLD, 1, 2.6); } if (stop > 0) seg(286, 70, lerp(286, 300, stop), lerp(55, 68, stop), PALE, 0.55 * stop, 2.2);
      for (let n = 0; n < 5; n++) king(-6 + n * 17, 246 + (n % 2) * 12, PLAINK, now, 0.85); king(362, 222, EAST, now, 1.4); haze(362, 222, 60, 40, 0.7, EAST); for (let n = 0; n < 3; n++) spear(338 + n * 24, 212, 30);
      goods(330, 262, 0.5 + 0.5 * y12, cl(y12 * 3)); see(1 - stop, () => { for (let n = 0; n < 4; n++) donkey(lerp(82, 312, (now * 0.12 + n / 4) % 1), 236, 0.46, now * 5, 1); }); see(stop, () => { donkey(112, 236, 0.46, 0, 1, -1); donkey(160, 236, 0.46, 0, 1, -1); });
    },
    march({ now, p }) {
      // 山地里三个村子原来亮着灯。红光和矛排成长长一队，从右往左过去；经过哪个村子，哪个村子的灯就灭，只剩烟
      const k = ease(p.on), X = lerp(470, 60, k), go = k < 0.98; sky(1); range(166, [...HILLS, [200, 180, 44]], '#29344a', LAMP, 0.7); earth(168, '#3a3436', SANDC, 0.6); [[322, 178], [204, 182], [86, 178], [-110, 180], [540, 178]].forEach(([x, y], n) => { const off = n === 3 ? 0 : ramp(x - X, -10, 50); village(x, y, 1, 5, n * 9 + 3, 1 - 0.55 * off); for (let m = 0; m < 5; m++) if (off > 0.5) gone(x - 28 + m * 14, y + 8, 2.6, off); else light(x - 28 + m * 14, y + 8, 2.8, CANAAN, 1 - off); for (const e of [-18, 8]) smoke(x + e, y - 12, 62, now + n, off, 9); });
      for (let n = 0; n < 4; n++) king(X + n * 26, 222 + (n % 2) * 10, EAST, now, 1.05); troop(X + 200, 226, EAST, 36, 190, now, go, -0.1); troop(X + 440, 226, EAST, 36, 230, now, go, -0.1); puffs(X + 160, 254, 330, now, 0.8);
    },
    seir({ now, p }) {
      // 一座座红褐色的大石山。红光和矛沿着山路翻过去，一直下到山脚外面的旷野边上：沙地、干草
      const k = ease(p.on); day(0.3); range(206, [[320, 260, 130], [180, 220, 108], [460, 260, 120], [620, 260, 104], [60, 170, 60]], '#5a3432', '236,160,120', 0.8); for (const [x, y, h] of [[180, 98, 40], [320, 76, 50], [460, 86, 46]]) for (const e of [-22, -6, 12, 26]) seg(x + e, y + 22 + Math.abs(e), x + e * 2, y + 22 + Math.abs(e) + h, '236,160,120', 0.28, 1); shape([[L - 60, 206], [80, 200, 200, 216], [330, 232, R + 60, 214], [R + 60, 700], [L - 60, 700]]); g.closePath(); fill('#6a5038'); ink(SANDC, 0.9, 1.3); for (let n = 0; n < 16; n++) { const x = L + n * 80 + RND[n] * 30, y = 226 + RND[n + 9] * 46; if (n % 4) shrub(x, y, 1); else rock(x, y, 18, 9); }
      const F = along([[470, 170], [400, 120], [344, 98], [290, 112], [236, 150], [196, 130], [150, 170], [110, 214], [40, 240]]); trail(F, 1, SANDC, 0.35, 60, 1.1); for (let n = 25; n >= 0; n--) { const u = k * 1.02 - n * 0.021; if (u < 0) continue; const [x, y] = F(u); if (n < 4) king(x, y - 2, EAST, now, 0.8); else { spear(x + 4, y + 4, 20); light(x, y - 2, 2.6, EAST, 1); } }
    },
    back({ now, p }) {
      // 旷野里一处泉水、几棵棕榈（加低斯）。队伍从右边来，绕着泉水转了个大弯，又往右回去；水边的帐篷一顶顶暗了
      const k = ease(p.on); day(0.35); hills(140, L, R, 0.7); earth(144, '#5e4a36', SANDC, 0.7); for (let n = 0; n < 12; n++) shrub(L + n * 106 + RND[n] * 30, 158 + RND[n + 40] * 20, 0.9); ell(176, 206, 44, 11); fill('#2a5a96'); ink(LAMP, 1, 1.2); for (let n = 1; n < 3; n++) { ell(176, 206, 44 - n * 13, 11 - n * 3.4); ink(LAMP, 0.45, 0.8); } for (const [x, h] of [[134, 44], [146, 34], [216, 42], [228, 32]]) palm(x, 208, h, 1);
      const F = along([[520, 172], [340, 168], [180, 164], [92, 178], [54, 206], [84, 240], [180, 256], [320, 252], [560, 240]]); [[300, 206, 0.3], [262, 220, 0.4], [16, 182, 0.55], [26, 246, 0.62], [-90, 200, 0.6], [346, 214, 0.25]].forEach(([x, y, d]) => { const off = ramp(k, d, d + 0.14); longTent(x, y, 0.62, 0.95 * (1 - off), 1 - 0.3 * off); if (off > 0.5) smoke(x, y - 14, 40, now + x, off, 6); }); trail(F, k, EAST, 0.45, 60, 1.1); for (let n = 34; n >= 0; n--) { const u = k * 0.93 - n * 0.0165 + 0.02; if (u < 0) continue; const [x, y] = F(u); if (n < 4) king(x, y, EAST, now, 0.9); else { spear(x + 5, y + 6, 22); light(x, y, 2.6, EAST, 1); } } puffs(120, 232, 200, now, 0.6);
    },
    lines({ now, p }) {
      // 山谷里两排人面对面：左边五个紫光，后面是矛；右边四个红光，矛更多。两边往中间压，尘土扬起来
      const k = ease(p.on), d = (1 - k) * 90, y = 220, go = k < 0.98; day(0.3); range(150, HILLS, '#3d3a48', SANDC, 0.7); earth(152, '#4a4038', SANDC, 0.6); saltSea(200, 170, 60, 8, now); troop(72 - d, 214, PLAINK, 24, 116, now, go, 0.2); troop(332 + d, 214, EAST, 39, 150, now, go, -0.2); troop(-116 - d, 214, PLAINK, 15, 150, now, go, 0.2); troop(540 + d, 214, EAST, 36, 210, now, go, -0.2);
      for (let n = 0; n < 5; n++) king(154 - d - (n % 2) * 14, 190 + n * 17, PLAINK, now, 1); for (let n = 0; n < 4; n++) king(240 + d + (n % 2) * 14, 194 + n * 20, EAST, now, 1.1); puffs(198, y + 34, 90 + 200 * (1 - k), now, 1); puffs(330 + d, y + 44, 160, now, 0.8); puffs(70 - d, y + 44, 140, now, 0.7);
    },
    pits({ now, p }) {
      // 谷底到处是冒泡的黑坑。两个紫光往左跑，跑进坑里沉下去，金箍掉在坑边；其余的紫光往山上跑
      const k = p.on, S = [[150, 226, 40, 11], [262, 244, 46, 13], [60, 252, 40, 11], [330, 208, 34, 8], [214, 200, 28, 7], [96, 204, 30, 7], [-70, 226, 46, 12], [440, 246, 50, 13], [560, 220, 40, 10], [-190, 250, 50, 13]]; sky(0.6); range(172, [[40, 260, 90], [350, 260, 74], [-200, 260, 80], [590, 280, 78]], '#3a3a4c', SANDC, 0.8); earth(174, '#54463a', SANDC, 0.6);
      for (const [x, y, a, b] of S) { ell(x, y, a + 4, b + 2); fill('#2a221e'); ell(x, y, a, b); fill('#07060a'); ink('150,132,120', 1, 1.3); ell(x - a * 0.2, y - b * 0.3, a * 0.5, b * 0.24, 0, Math.PI * 1.05, Math.PI * 1.8); ink('170,176,210', 0.8, 1.2); for (let n = 0; n < 3; n++) { const t = (now * 0.4 + n / 3 + Math.abs(x) * 0.01) % 1; ell(x + (n - 1) * a * 0.42, y + 1, 5 * t, 3 * t, 0, Math.PI, TAU); ink('190,180,180', 0.9 * (1 - t), 1.1); } }
      [[[372, 236], [300, 222], [262, 240]], [[330, 262], [210, 246], [150, 222]]].forEach((P, n) => { const F = along(P), t = ease(cl(k * 1.7 - n * 0.16)), sink = ramp(k, 0.62 + n * 0.06, 0.86 + n * 0.06), [x, y] = F(t); trail(F, t, PLAINK, 0.7, 16, 1.4); if (sink < 0.02) king(x, y, PLAINK, now, 1.1); else { g.save(); g.beginPath(); g.rect(x - 40, y - 60, 80, 62); g.clip(); light(x, y + 14 * sink, 6.4, PLAINK, 1 - sink * 0.85); g.restore(); const e = n ? -48 : 54; at(x + e, y + 8, n ? -0.5 : 0.5, () => cap(0, 0, 1.25)); for (let m = 1; m < 4; m++) { ell(x, y + 1, 9 * m, 2.6 * m); ink(PLAINK, 0.6 * sink * (1 - m * 0.2), 1); } } });
      for (let n = 0; n < 14; n++) { const t = ease(cl(k * 1.5 - RND[n] * 0.4)), x0 = 190 + n * 14, x1 = 6 + n * 7, y1 = 104 + Math.abs(n - 5) * 7; light(lerp(x0, x1, t), lerp(210 + (n % 3) * 9, y1 + 6, t), n < 3 ? 4.6 : 2.8, PLAINK, 1); }
    },
    loot({ now, p }) {
      // 所多玛的城门大开。罐子、货包、粮食筐、驮着东西的驴、牛羊，一长串从城门里出来往右走；红光押着；城里的灯一盏盏灭了
      const k = p.on, X = lerp(0, 330, ease(k)), go = k < 0.98 ? now * 5 : 0; sky(0.8); hills(150, L, R, 0.6); earth(154, '#4a3f38', SANDC, 0.6); citadel(76, 206, 0.98); { const a = ramp(k, 0.3, 0.95); g.fillStyle = `rgba(20,18,32,${0.72 * a})`; for (const [e, w, h] of [[-86, 18, 42], [-70, 30, 58], [-38, 28, 70], [-6, 34, 82], [30, 30, 72], [66, 32, 60], [82, 20, 44]]) g.fillRect(76 + (e - w / 2) * 0.98, 206 - h * 0.98, w * 0.98, (h - 33) * 0.98); } quad([[66, 180], [87, 180], [87, 206], [66, 206]], '#0a0c18', BRICK, 1, 1.3);
      const F = along([[76, 204], [96, 226], [170, 240], [900, 240]]), D = (d) => { const u = X - d; return u <= 0 ? null : F(cl(u / 880)); }; [[0, 'k'], [40, 'd'], [92, 'g'], [138, 's'], [156, 's'], [174, 's'], [212, 'o'], [262, 'd'], [306, 'g']].forEach(([d, t], n) => { const q = D(d); if (!q) return; const [x, y] = q, z = lerp(0.6, 1, cl((y - 204) / 30)), T = go && go + n; if (t === 'k') { king(x, y - 6, EAST, now, 1.1); return; } if (t === 'd') donkey(x, y + 10, 0.54 * z, T, 1); else if (t === 's') sheep(x, y + 10, 0.5 * z, T); else if (t === 'o') ox(x, y + 10, 0.48 * z, T); else goods(x, y + 10, 0.72 * z); });
      for (let n = 0; n < 9; n++) { const q = D(n * 36 + 18); if (q) { spear(q[0] + 6, q[1] - 16, 26, 1); light(q[0], q[1] - 22, 2.8, EAST, 1); } }
    },
    taken({ now, p }) {
      // 罗得在所多玛城外的帐篷空了、黑了，罐子倒在地上。他的青光被四支矛夹在中间，往右带走；他的驴和羊也跟着；左边留下一串青色的脚印
      const k = ease(p.on), go = k < 0.98 ? now * 5 : 0, X = lerp(120, 300, k); sky(1); hills(156, L, R, 0.6); earth(160, '#3f3836', SANDC, 0.6); citadel(-14, 190, 0.7); longTent(96, 218, 1.15, 0.95 * (1 - ramp(p.on, 0.1, 0.5))); at(66, 250, 1.4, () => pot(0, 8, 26)); at(128, 234, -1.5, () => pot(0, 8, 20)); prints((u) => [lerp(110, X, u), 248 + Math.sin(u * 5) * 2], 1, LOT, 1.2, 0.07);
      [[62, 0], [102, 1], [122, 1]].forEach(([d, f]) => { if (X - d > 150) (f ? sheep(X - d, 262, 0.5, go) : donkey(X - d, 262, 0.5, go, 1)); }); for (const [dx, dy] of [[-22, -14], [22, -14], [-24, 12], [24, 12]]) { spear(X + dx + 5, 238 + dy + 8, 38); light(X + dx, 238 + dy, 4, EAST, 1); } ell(X, 240, 13, 5); ink(WOODC, 1, 2); seg(X + 13, 240, X + 24, 249, WOODC, 1, 1.8); haze(X, 236, 40, 28, 0.8, LOT); lot(X, 236, now, 6); troop(X + 90, 230, EAST, 12, 60, now, k < 0.98, 0.08);
    },
    news({ now, p }) {
      // 幔利的橡树下，亚伯兰和三个盟友（陶橙）围着火。一点蓝白光从右边远处一路跑来，跑到跟前，一口气说出来；说话的弧线里带着青色
      const k = p.on, t = ease(cl(k * 1.5)), F = along([[470, 190], [390, 210], [346, 232], [300, 226], [262, 244]]), [x, y] = F(t); sky(1); range(166, HILLS, '#24394a', '140,190,190', 0.8); earth(168, '#2f4440', GREEN, 0.6); grove(now); longTent(168, 206, 0.95, 0.95); fire(160, 254, 1, now); for (const [a, b] of [[116, 244], [134, 266], [188, 268]]) { light(a, b, 5, CANAAN, 1); ring(a, b, 9, CANAAN, 0.5, 1); }
      prints(F, t, LAMP, 1.1, 0.05); light(x, y - 4, 4.6 + (t > 0.98 ? Math.sin(now * 5) * 0.7 : 0), LAMP, 1); arcs(x - 4, y - 4, now * 1.6, LOT, ramp(k, 0.68, 0.8), 40, Math.PI, 0.5); abram(204, lerp(250, 240, ramp(k, 0.7, 0.9)), now, 7);
    },
    muster({ now, p }) {
      // 三百一十八点光，一个不少，从一排帐篷里出来，在他面前排成一行行；每一行的两头立着矛
      const k = p.on; sky(1); hills(138, L, R, 0.6); earth(142, '#2b3a3a', GREEN, 0.6); for (let n = 0; n < 7; n++) longTent(20 + n * 60, 166, 0.62, 0.95); for (const x of [-60, -130, -200, 460, 530, 600]) longTent(x, 168, 0.66, 0.9); haze(200, 214, 230 * k, 60 * k, 0.6 * k);
      for (let n = 0; n < 318; n++) { const r = Math.floor(n / 53), c = n % 53, x1 = 200 + (c - 26) * (5.9 + r * 0.42), y1 = 186 + r * 9.4, a = ease(cl(k * 2.3 - r * 0.12 - RND[n] * 0.5)); if (a > 0.01) light(lerp(20 + (n % 7) * 60, x1, a), lerp(164, y1, a), 1.5 + r * 0.14, n % 4 ? SHEM : GOLD, cl(a * 3)); } for (let r = 0; r < 6; r++) for (const e of [-1, 1]) spear(200 + e * (26.8 * (5.9 + r * 0.42) + 6), 192 + r * 9.4, 24, ramp(k, 0.6, 0.85)); abram(200, 262, now, 7.4);
    },
    north({ now, p }) {
      // 从高处看：一条长路从近处一直弯到最北边雪山脚下。夜里，长长一串光跟着金光往上走，越走越远越小；山脚下是红的营火
      const k = ease(p.on), F = along([[96, 286], [150, 262], [250, 246], [290, 226], [220, 206], [140, 192], [132, 176], [200, 162], [246, 150], [222, 138]]), z = (y) => lerp(0.42, 1.15, cl((y - 130) / 140)); sky(1); moon(60, 40, 0.9); range(130, [[222, 330, 66], [140, 200, 44], [330, 220, 46], [-90, 260, 50], [560, 280, 54]], '#22305a', LAMP, 0.9); for (const [x, y, l] of [[222, 66, 20], [200, 72, 13], [244, 71, 14], [180, 80, 9], [264, 78, 10], [222, 78, 8]]) { shape([[x - l, y + 2], [x - l * 0.3, y - 4, x + l * 0.2, y - 2], [x + l, y + 1], [x + l * 0.3, y + 5, x - l, y + 2]]); g.closePath(); fill('rgba(232,240,255,0.92)'); }
      earth(130, '#26393a', GREEN, 0.5); range(196, [[330, 160, 26], [60, 170, 24], [-120, 200, 28], [520, 220, 30]], '#2e463f', GREEN, 0.7); range(250, [[380, 170, 30], [20, 130, 22], [-130, 200, 30], [560, 220, 32]], '#34503f', GREEN, 0.7); river([[318, 132, 1.4], [330, 158, 3], [318, 190, 6], [350, 230, 10], [330, 300, 18]], now); for (const [x, y] of [[90, 214], [220, 230], [170, 160], [282, 178], [404, 200]]) plant('round', x, y, z(y) * 0.6, now, x); trail(F, 1, SANDC, 0.4, 80, 1);
      for (const [x, y] of [[206, 134], [222, 131], [238, 134]]) { glow(x, y, 24, 0.8, EAST); tongue(x, y + 1, 7, 3, now * 4 + x, 1); } for (let n = 56; n > 0; n--) { const u = k * 0.94 - n * 0.0062; if (u < 0) continue; const [x, y] = F(u); light(x + (n % 2 ? 3 : -3) * z(y), y, 2.1 * z(y), n % 4 ? SHEM : GOLD, 1); } const [x, y] = F(k * 0.94); abram(x, y, now, 6 * z(y));
    },
    raid({ now, p }) {
      // 夜里的营地：帐篷、红的营火、抢来的货堆，罗得的青光在正中间。三队亮光从左、右、近处三面围上去；围到了，红光往后面逃散，营火灭了，青光亮起来
      const k = p.on, c = ease(cl(k * 1.55)), b = ramp(k, 0.6, 0.98); sky(1); hills(140, L, R, 0.6); earth(144, '#26293a', PALE, 0.5); for (const [x, y, z] of [[126, 178, 0.7], [270, 176, 0.7], [200, 166, 0.6]]) longTent(x, y, z, 0.75 * (1 - b)); goods(236, 218, 0.62); goods(164, 220, 0.56); for (const [x, y] of [[150, 196], [252, 196]]) { fire(x, y, 0.8, now, 1 - b); smoke(x, y, 40, now, b, 5); }
      for (let n = 0; n < 34; n++) { const t = (n / 34) * TAU, r0 = 0.7 + RND[n] * 0.5, x0 = 200 + Math.cos(t) * 62 * r0, y0 = 202 + Math.sin(t) * 26 * r0, u = ease(cl(b * 1.3 - RND[n + 20] * 0.3)); light(lerp(x0, 240 + 260 * RND[n + 60], u), lerp(y0, 148 + RND[n + 90] * 14, u), 3 - u, EAST, 1 - 0.4 * u); if (n % 3 === 0) { if (u < 0.1) spear(x0 + 5, y0 + 5, 22); else if (n % 2) spear(x0 + 8, y0 + 16, 22, 1, 1.45); } }
      [[-40, 206, 112, 208], [440, 214, 290, 210], [196, 300, 200, 250]].forEach(([x0, y0, x1, y1], w) => { const x = lerp(x0, x1, c), y = lerp(y0, y1, c); for (let n = 0; n < 24; n++) { const px = w === 2 ? x + ((n % 12) - 5.5) * 13 : x + (w ? 1 : -1) * Math.floor(n / 6) * 10, py = w === 2 ? y + Math.floor(n / 12) * 12 : y + ((n % 6) - 2.5) * 11; light(px, py, 2.8, SHEM, 1); if (n % 3 === 0) spear(px + 5, py + 5, 22, 1, w === 2 ? 0 : w ? -0.35 : 0.35); } haze(x, y, 70, 40, 0.5, SHEM); });
      haze(200, 204, 40 + 40 * b, 26 + 20 * b, 0.5 + 0.6 * b, LOT); lot(200, 204, now, 4.6 + 1.4 * b); abram(lerp(196, 200, c), lerp(284, 234, c), now, 6.4);
    },
    chase({ now, p }) {
      // 大马士革：绿洲里一座城，河和棕榈围着。红光从城外往右上逃，矛丢了一路；后面金光带着一串亮光追过城去
      const k = ease(p.on), F = along([[-60, 256], [70, 244], [180, 236], [290, 206], [370, 170], [470, 150]]); sky(1); hills(134, L, R, 0.8); earth(138, '#3a3834', SANDC, 0.6); ell(130, 184, 130, 30); fill('#2b4c3e'); ink(GREEN, 0.8, 1); citadel(124, 186, 0.8); river([[250, 140, 1.5], [230, 168, 4], [252, 196, 7], [140, 214, 7], [-10, 214, 9], [-160, 222, 14]], now); for (const [x, y, h] of [[20, 192, 34], [36, 200, 30], [222, 194, 34], [206, 202, 28], [-60, 200, 34]]) palm(x, y, h, 1);
      trail(F, 1, SANDC, 0.4, 60, 1.1); [0.36, 0.46, 0.56, 0.64, 0.72].forEach((u, n) => { const [x, y] = F(u); if (u < k * 0.62 + 0.3) spear(x + (n % 2 ? 8 : -6), y + 12, 26, 1, n % 2 ? 1.35 : 1.7); }); for (let n = 0; n < 20; n++) { const [x, y] = F(cl(k * 0.5 + 0.36 + n * 0.014 + RND[n] * 0.02)); light(x, y + (RND[n + 40] - 0.5) * 20, n < 4 ? 4.4 : 2.7, EAST, 0.95); } for (let n = 1; n < 30; n++) { const u = k * 0.54 + 0.12 - n * 0.0085; if (u < 0) continue; const [x, y] = F(u); light(x, y + (RND[n + 80] - 0.5) * 16, 2.7, n % 4 ? SHEM : GOLD, 1); if (n % 5 === 0) spear(x + 5, y + 5, 22, 1, 0.3); } const [x, y] = F(k * 0.54 + 0.12); abram(x, y, now, 6.6); puffs(x - 30, y + 20, 120, now, 0.6);
    },
    home({ now, p }) {
      // 天亮了。队伍往左（南）走回来：亚伯兰和罗得在前面，后面是一大群妇女和百姓（淡粉、蓝白）、驮着货的驴、牛羊、一堆堆财物
      const k = ease(p.on), go = k < 0.98 ? now * 5 : 0, X = lerp(330, 56, k), Q = (d, f) => { if (X + d < R) f(X + d); }; day(0.85); C.sun(330, 56, 13, now); range(158, HILLS, '#33505a', '150,200,190', 0.8); earth(160, '#4a4a3c', GREEN, 0.7); road([[-500, 238], [900, 238]], 30, 0.5); haze(X + 14, 234, 60, 34, 0.9);
      for (let n = 0; n < 46; n++) Q(62 + (n % 16) * 9.4 + RND[n] * 5, (x) => light(x, 204 + Math.floor(n / 16) * 14 + RND[n + 50] * 8, 2.5 + RND[n + 30], n % 3 === 0 ? WOMEN : LAMP, 1)); for (const d of [96, 236, 330, 440]) Q(d, (x) => donkey(x, 262, 0.52, go && go + d, 1, -1)); for (const d of [160, 284, 500]) Q(d, (x) => goods(x, 262, 0.7)); for (const d of [372, 388, 406]) Q(d, (x) => at(x, 262, 0, () => { g.scale(-1, 1); sheep(0, 0, 0.5, go); })); for (let n = 0; n < 9; n++) Q(70 + n * 38, (x) => { spear(x + 5, 202, 26); light(x, 196, 3, SHEM, 1); }); lot(X + 32, 238, now, 6); abram(X, 232, now, 7);
    },
    vale({ now, p }) {
      // 两座山中间的谷地，山上有座城（撒冷）。所多玛王的紫光从左边出来迎接，亚伯兰带着人和财物从右边过来，两边走到一起
      const k = ease(p.on), go = k < 0.98 ? now * 5 : 0; day(0.7); range(176, [[66, 280, 84], [338, 290, 92], [-190, 270, 70], [590, 280, 74]], '#33505a', '150,200,190', 0.9); citadel(334, 92, 0.42); earth(178, '#40543f', GREEN, 0.7); for (const [x, y, z] of [[30, 192, 0.6], [150, 188, 0.5], [250, 190, 0.5], [386, 196, 0.6]]) plant('round', x, y, z, now, x); road([[-500, 232], [900, 232]], 24, 0.5);
      const a = lerp(-10, 150, k), b = lerp(420, 206, k); trail((u) => [lerp(-20, a, u), 244], 1, PLAINK, 0.6, 16, 1.3); for (let n = 0; n < 5; n++) light(a - 22 - n * 9, 230 + (n % 2) * 9, 3, PLAINK, 0.9); king(a, 232, PLAINK, now, 1.25); arcs(a + 6, 228, now, PLAINK, ramp(p.on, 0.7, 0.85), 34, 0, 0.5); abram(b, 232, now, 7); lot(b + 30, 238, now, 5); for (let n = 0; n < 18; n++) light(b + 52 + (n % 9) * 9, 226 + Math.floor(n / 9) * 14, 2.7, n % 3 ? LAMP : SHEM, 1); donkey(b + 156, 250, 0.5, go, 1, -1); goods(b + 200, 250, 0.66);
    },
    bread({ now, p }) {
      // 近看：一块布上摆着一摞圆饼，一只陶酒壶斜过来，把红酒倒进一只陶碗里。左边是撒冷王麦基洗德的光，右边是亚伯兰
      const k = p.on, a = ease(cl(k * 2.4)), pour = ramp(k, 0.4, 0.55) * (1 - ramp(k, 0.9, 1)), full = ramp(k, 0.46, 0.95); day(0.5); range(130, HILLS, '#33505a', '150,200,190', 0.7); citadel(56, 78, 0.34); earth(132, '#40503f', GREEN, 0.5); haze(200, 214, 190, 80, 0.9);
      quad([[92, 178], [308, 178], [346, 262], [54, 262]], '#8d8064', '255,246,222', 1, 1.6); for (let n = 1; n < 12; n++) seg(lerp(92, 54, n / 12), lerp(178, 262, n / 12), lerp(308, 346, n / 12), lerp(178, 262, n / 12), '255,246,222', 0.16, 0.7);
      const loaf = (x, y, r) => { ell(x, y + 5, r, r * 0.36); fill('#8a5a2c'); ell(x, y, r, r * 0.36); fill('#d99e55'); ink('255,224,160', 1, 1.5); for (const [dx, dy] of [[-0.45, -0.05], [0.1, -0.16], [0.42, 0.05], [-0.1, 0.13]]) { ell(x + dx * r, y + dy * r, r * 0.13, r * 0.05); fill('rgba(150,92,48,0.55)'); } }, lift = (1 - a) * 40; see(a, () => { loaf(124, 238 - lift, 34); loaf(128, 229 - lift, 33); loaf(122, 220 - lift, 32); loaf(172, 250 - lift, 26); });
      // 碗：宽口浅底的陶碗，酒慢慢满起来
      const bx = 274, by = 228; shape([[bx - 38, by], [bx - 30, by + 26, bx - 11, by + 27], [bx + 11, by + 27], [bx + 30, by + 26, bx + 38, by]]); g.closePath(); fill('#9a5f42'); ink(BRICK, 1, 1.6); ell(bx, by, 38, 9.5); fill('#4a2c2a'); ink(BRICK, 1, 1.6); if (full > 0.02) { ell(bx, by + 5 * (1 - full), 34 * (0.55 + 0.45 * full), 8 * (0.55 + 0.45 * full)); fill(WINE); ink('240,150,180', 0.9, 1); }
      // 壶：先立着，抬起来往右斜，倒完放回去
      const up = ramp(k, 0.22, 0.42) * (1 - ramp(k, 0.9, 1)), tilt = 1.25 * up, jx = lerp(208, 214, up), jy = lerp(232, 190, up), mx = jx + Math.sin(tilt) * 58, my = jy - Math.cos(tilt) * 58;
      if (pour > 0.02) for (const [c, q, w] of [['150,50,86', 1, 4.4], ['250,170,196', 0.8, 1.2]]) { shape([[mx, my + 3], [bx + 1, my + 12, bx, by + 3]]); ink(c, q * pour, w); }
      at(jx, jy, tilt, () => { shape([[-9, -58], [9, -58], [8, -46], [26, -38, 25, -16], [20, 0, 8, 2], [-8, 2], [-20, 0, -25, -16], [-26, -38, -8, -46]]); g.closePath(); fill('#7d4a38'); ink(BRICK, 1, 1.6); shape([[-8, -54], [-26, -54, -22, -34]]); ink(BRICK, 1, 3); for (const v of [-34, -30]) seg(-22, v, 22, v, '206,140,96', 0.9, 1.4); ell(0, -58, 9, 2.6); fill('#3a2228'); ink(BRICK, 1, 1.2); });
      salem(78, 164, now, 1.25); arcs(90, 160, now, SALEM, 0.8, 40, -0.2, 0.4); abram(332, 168, now, 7.4);
    },
    bless({ now, p }) {
      // 撒冷王说祝福的话，满天的星和整片地都亮起来，金光落到亚伯兰身上。第二刻：亚伯兰脚边，敌人的矛一支支倒下，横在地上；感谢的弧线往天上去
      zoomIn(p);
      const k = p.on, f = p.foe; sky(1); glory(200, 24, 0.5 + 0.5 * k, now, 50); range(170, [[60, 270, 66], [344, 280, 74], [-190, 270, 60], [590, 280, 66]], '#2c4450', '150,200,190', 0.8); citadel(342, 104, 0.42); earth(172, '#34483c', GREEN, 0.6); for (let n = 0; n < 40; n++) plant(n % 3 ? 'grass' : 'flower', L + n * 31 + RND[n] * 14, 182 + RND[n + 90] * 90, 0.55 * ease(cl(k * 2 - RND[n + 10])), now, n); for (let n = 0; n < 46; n++) { const x = L + RND[n + 130] * (R - L), y = 6 + RND[n + 170] * 88, r = (2 + RND[n + 40] * 3) * ease(cl(k * 2 - RND[n + 300])); if (r < 0.05 || (Math.abs(x - 200) < 80 && y < 70)) continue; seg(x - r, y, x + r, y, LAMP, 0.9, 0.9); seg(x, y - r, x, y + r, LAMP, 0.9, 0.9); ell(x, y, 1.1, 1.1); fill(`rgba(${LAMP},${cl(r)})`); }
      haze(262, 226, 80 * k, 54 * k, 1.1 * k); for (let n = 0; n < 14; n++) { const u = (n / 14 + now * 0.07) % 1; ell(lerp(212, 262, u) + ((n % 3) - 1) * 7, lerp(70, 214, u), 1.7, 1.7); fill(`rgba(255,232,176,${k * Math.sin(Math.PI * u)})`); } arcs(148, 220, now, SALEM, k * (1 - f), 74, 0, 0.4); arcs(140, 214, now, SALEM, f, 130, -Math.PI / 2 + 0.3, 0.4); salem(136, 226, now, 1.15); abram(262, 226, now, 7.4);
      if (f > 0.01) for (let n = 0; n < 6; n++) { const x = 300 + n * 16, t = ramp(f, n * 0.09, 0.4 + n * 0.09); spear(x - 14 * t, 262 + (n % 3) * 6, 42, cl(f * 6), (n % 2 ? -1.42 : 1.42) * t + (1 - t) * 0.04); light(x - 6, 262 - 14 * (1 - t), 3.4, EAST, cl(f * 5) * (1 - t)); }
      g.restore();
    },
    tenth({ now, p }) {
      // 夺回来的东西分成十堆，一样大。其中一堆亮起来，从亚伯兰这边挪到撒冷王那边
      const k = p.on, m = ease(cl(k * 1.7 - 0.6)); day(0.5); hills(134, L, R, 0.7); earth(138, '#40503f', GREEN, 0.6); for (let n = 0; n < 9; n++) { const r = n < 5 ? 0 : 1; goods(r ? 210 + (n - 5) * 52 : 158 + n * 52, r ? 232 : 184, 0.62, ease(cl(k * 4 - n * 0.16))); } const x = lerp(158, 66, m), y = lerp(232, 226, m) - Math.sin(Math.PI * m) * 12; haze(x, y - 8, 46, 34, 0.5 + 0.8 * m); goods(x, y, 0.66, ease(cl(k * 4 - 1.2))); trail((u) => [lerp(152, x + 24, u), 244], m, GOLD, 0.8, 8, 1.6); salem(44, 190, now, 1.1); abram(250, 264, now, 7.2); lot(290, 266, now, 5);
    },
    offer({ now, p }) {
      // 所多玛王站在中间，左手边是百姓，右手边是财物。他把百姓往自己这边拢，把财物往亚伯兰那边推
      const k = ease(p.on); day(0.55); hills(144, L, R, 0.7); earth(148, '#454a3c', GREEN, 0.6); citadel(34, 172, 0.62); for (let n = 0; n < 40; n++) { const t = n * 2.4, r = Math.sqrt(n / 40) * 40; light(lerp(232 + Math.cos(t) * r * 1.4, 74 + Math.cos(t) * r * 1.2, k), lerp(206 + Math.sin(t) * r * 0.4, 226 + Math.sin(t) * r * 0.6, k), 2.8, n % 3 ? LAMP : WOMEN, 1); } king(148, 228, PLAINK, now, 1.4); arcs(158, 224, now, PLAINK, 1, 70, 0, 0.36);
      goods(lerp(204, 286, k), 258, 0.9); goods(lerp(214, 306, k), 228, 0.76); donkey(lerp(240, 372, k), 264, 0.5, k < 0.98 ? now * 5 : 0, 1); abram(338, 200, now, 7.2); lot(364, 214, now, 4.8);
    },
    oath({ now, p }) {
      // 夜空下，亚伯兰举手向上帝起誓：从他的光里升起一道金线，直到天上那团光。所多玛王的紫光在左边，财物堆在一旁
      const k = p.on, h = ramp(k, 0.1, 0.7), y = lerp(214, 66, h); sky(1); glory(200, 34, 0.5 + 0.5 * h, now, 58); hills(160, L, R, 0.8); earth(164, '#2d3a38', GREEN, 0.6); if (h > 0) for (const e of [-3, 0, 3]) { const pts = []; for (let u = 0; u <= 1.001; u += 0.05) pts.push([200 + e * (1 - u) + Math.sin(u * 5 + now * 0.7 + e) * 2.4, lerp(214, y, u)]); path(pts); ink('255,232,176', e ? 0.5 : 0.95, e ? 1 : 2); } for (let n = 0; n < 8; n++) { const u = (n / 8 + now * 0.1) % 1; ell(200, lerp(212, y, u), 2, 2); fill(`rgba(255,244,214,${h * Math.sin(Math.PI * u)})`); } haze(200, 222, 70, 44, 0.6 + 0.6 * h); abram(200, 222, now, 8); king(80, 232, PLAINK, now, 1.25); goods(322, 240, 0.9); goods(366, 224, 0.7);
    },
    thread({ now, p }) {
      // 近看：草席上摆着一个缠满线的纺锤，拖出一根线头，还有一只皮凉鞋，鞋带松着。亚伯兰的光退开；东西挪回紫光那边
      const k = p.on, m = ramp(k, 0.5, 0.95) * -34; day(0.35); hills(110, L, R, 0.6); earth(114, '#3c3f3a', GREEN, 0.4); quad([[76, 158], [330, 158], [366, 268], [40, 268]], '#5a4830', '226,194,130', 1, 1.4); for (let n = 1; n < 16; n++) seg(lerp(76, 40, n / 16), lerp(158, 268, n / 16), lerp(330, 366, n / 16), lerp(158, 268, n / 16), '226,194,130', 0.26, 0.8); haze(200, 212, 150, 60, 0.6);
      // 纺锤：竖着的木杆，底下一个圆的纺轮，杆上缠着一圈圈线，线头长长地拖在席子上
      at(136 + m, 254, 0.16, () => { seg(0, 6, 0, -84, '92,60,36', 1, 6); seg(0, 6, 0, -84, WOODC, 1, 3.6); shape([[-3, -72], [-16, -50, -17, -30], [-12, -14, 0, -12], [12, -14, 17, -30], [16, -50, 3, -72]]); g.closePath(); fill('#d8c8a2'); ink('255,246,222', 1, 1.4); for (let n = 0; n < 11; n++) { const y = -64 + n * 4.6, w = 16.5 * Math.sin(Math.PI * (0.16 + n * 0.066)); seg(-w, y, w, y + 3, '138,108,70', 0.8, 1.1); } ell(0, -7, 19, 6); fill('#8a5a42'); ink(BRICK, 1, 1.6); }); shape([[150 + m, 226], [182 + m, 262, 206 + m, 244], [226 + m, 226, 236 + m, 246], [240 + m, 262, 262 + m, 258 + Math.sin(now) * 1.5]]); ink('255,246,222', 1, 2.2);
      // 凉鞋：从上面看的一只皮鞋底，脚趾处一个人字带，脚跟一圈绑带，长长的鞋带松着
      at(286 + m, 212, 0.18, () => { const B = (d) => { shape([[-15 - d, 40], [-14 - d, 52 + d, 0, 52 + d], [14 + d, 52 + d, 15 + d, 38], [12 + d, 14, 19 + d, -10], [26 + d, -46 - d, 2, -48 - d], [-22 - d, -46 - d, -19 - d, -12], [-12 - d, 14, -15 - d, 40]]); g.closePath(); }; B(2.5); fill('#4a2c1c'); ink('236,190,130', 1, 1.6); B(-1.5); fill('#9a6840'); for (const y of [-34, -22, 30, 42]) seg(-10, y, 10, y, '236,190,130', 0.25, 0.9); const S = (P) => { for (const [c, w] of [['60,34,20', 6.4], ['246,206,150', 3.6]]) { shape(P); ink(c, 1, w); } }; S([[1, -34], [-4, -18, -18, -6]]); S([[1, -34], [8, -18, 18, -6]]); S([[-17, 26], [0, 12, 17, 26]]); S([[17, 26], [40, 22, 38, 2], [36, -16, 52, -22 + Math.sin(now * 1.1) * 2]]); S([[-17, 26], [-34, 30, -34, 44], [-34, 52, -44, 50]]); });
      king(34, 190, PLAINK, now, 1.3); const b = ramp(k, 0.35, 0.8), x = lerp(306, 356, b), y = lerp(150, 138, b); trail((u) => [lerp(306, x, u), lerp(156, y + 6, u)], b, GOLD, 0.7, 6, 1.5); abram(x, y, now, 7.4);
    },
    share({ now, p }) {
      // 三个盟友（陶橙）各带走自己那一份：一堆货、几只羊、一头驴。亚伯兰什么也没拿，一个人空着手往左走，回橡树下的帐篷
      const k = ease(p.on), go = k < 0.98 ? now * 5 : 0; day(0.6); hills(146, L, R, 0.7); earth(150, '#40503f', GREEN, 0.6); oak(24, 214, 0.86, now); oak(-90, 222, 0.9, now); longTent(84, 206, 0.8, 0.95);
      [[288, 196, 330], [276, 228, 316], [290, 262, 334]].forEach(([x0, y, x1], n) => { const x = lerp(x0 - 40, x1, k); trail((u) => [lerp(x0 - 60, x - 10, u), y + 2], 1, CANAAN, 0.5, 8, 1.2); light(x, y - 6, 5.6, CANAAN, 1); ring(x, y - 6, 10, CANAAN, 0.55, 1); if (n === 0) goods(x + 42, y + 6, 0.66); else if (n === 1) for (const [d, e] of [[28, 6], [48, 10], [66, 5]]) sheep(x + d, y + e, 0.5, go && go + d); else donkey(x + 40, y + 10, 0.52, go, 1); });
      const x = lerp(214, 122, k); prints((u) => [lerp(226, x, u), 240 + Math.sin(u * 4) * 3], 1, GOLD, 1.2, 0.08); haze(x, 236, 60, 40, 0.9); abram(x, 236, now, 7.4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
