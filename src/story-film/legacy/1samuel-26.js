// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《撒母耳记上》第 26 章故事版的画面：大卫夜里进扫罗的营，拿走矛和水壶。
// 光：大卫 = 金，扫罗 = 紫加王冠，押尼珥 = 青，亚比筛 = 嫩绿，亚希米勒 = 陶土色，以色列人 = 蓝白。上帝不画样子，只有从上面来的金光。
// 方位：扫罗的营在右边的山上，大卫在左边（西）的山上。睡着的人 = 席子、盖着的布，和头那一端暗下来的一点光。
// 第 27 到 29 章共用的布景也在这里：camp(K) 给出大卫、睡着的人、王的矛、水壶、旷野……从这一章 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FOE } from './1samuel-1.js';
import { SAUL, king } from './1samuel-10.js';

export const ABNER = '150,200,190', ABISHAI = '186,226,124', HITTITE = '222,164,120', EARTH = '214,176,130';
const WOOD = '196,150,100', STONE = '222,204,170', CLAY = '240,190,140', IRON = '186,198,222';
const RND = (() => { const r = seeded(2603); return Array.from({ length: 1400 }, () => r()); })();

export function camp(K) {
  const { g, at, ell, fill, ink, path, ring, seg, sky } = K;
  const S = king(K), { box, fade, folk, haze, one, shape } = S;
  /** 大卫：金光，外面一圈；st 带不带那根牧人的杖 */
  const david = (x, y, r = 8, now = 0, { a = 1, st = 0 } = {}) => { const k = r / 5; if (st) fade(a, () => at(x + 8 * k, y + 5 * k, 0.05, () => { g.beginPath(); g.moveTo(0, 6 * k); g.lineTo(0, -16 * k); g.bezierCurveTo(0, -23 * k, 7 * k, -23 * k, 6.4 * k, -16 * k); ink(GOLD, 1, 1.5 * k); })); one(x, y, GOLD, r, a, now); ring(x, y, r * 1.7, GOLD, 0.5 * a, 1); };
  /** 王的矛：长杆，三道金箍，叶子形的铁矛头。底在 (x, y)，尖朝上，长 h */
  const kingSpear = (x, y, h, rot = 0, a = 1) => fade(a, () => at(x, y, rot, () => { const w = Math.max(2.6, h * 0.034), q = w * 1.9, l = h * 0.2; box(-w / 2, -h + l * 0.8, w, h - l * 0.8, '#7a5634', '236,186,124', 1, 1.1); for (const v of [0.24, 0.5, 0.76]) box(-w * 0.75, -h * v, w * 1.5, w * 0.9, '#c99a44', '255,232,170', 1, 0.8); shape([[0, -h - l * 0.25], [q * 1.25, -h + l * 0.25, q * 0.45, -h + l * 0.86], [-q * 0.45, -h + l * 0.86], [-q * 1.25, -h + l * 0.25, 0, -h - l * 0.25]]); g.closePath(); fill('#5b688a'); ink('226,234,250', 1, 1.3); seg(0, -h - l * 0.1, 0, -h + l * 0.8, '240,246,255', 0.8, 0.9); }));
  /** 水壶：当时行路用的扁圆陶壶，短颈、两只小耳，壶身一圈圈的纹。底在 (x, y)，高约 40k */
  const flask = (x, y, k = 1, rot = 0, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); ell(0, -16, 16, 16); fill('#7c5236'); ink(CLAY, 1, 1.7); for (const q of [11.5, 7.4, 3.2]) { ell(0, -16, q, q); ink(CLAY, 0.7, 1); } shape([[-5, -30], [-3.6, -36, -6, -41], [6, -41], [3.6, -36, 5, -30]]); g.closePath(); fill('#8e6040'); ink(CLAY, 1, 1.4); for (const e of [-1, 1]) { shape([[e * 4.6, -37], [e * 14, -38, e * 11.4, -27]]); ink(CLAY, 1, 2); } ell(-5, -22, 3, 5, 0.6); fill('rgba(255,224,180,0.35)'); }));
  /** 睡着的人：一张铺平的草垫，上面摊开一件外袍，中间一点暗下去的光，慢慢一明一暗。垫子从 x - 9k 到 x + 44k；dir 往哪边铺 */
  const sleeper = (x, y, k, c, now, { dir = 1, a = 0.75, cloth = '#33406a', line = PALE, r = 4.6 } = {}) => { const Q = (P) => { path(P); g.closePath(); }; at(x, y, 0, () => { g.scale(k * dir, k); Q([[-4, -4.4], [44, -4.4], [39, 6], [-9, 6]]); fill('#5a4a38'); ink('210,176,124', 0.9, 0.9); for (let n = 1; n < 12; n++) seg(-4 + n * 4, -4.2, -9 + n * 4, 5.8, '210,176,124', 0.28, 0.6); Q([[3, -3], [36, -3], [32.4, 4.4], [-0.6, 4.4]]); fill(cloth); ink(line, 0.7, 0.8); }); one(x + 17.5 * k * dir, y + 0.6 * k, c, r * 0.86 * k, a * (0.68 + 0.22 * Math.sin(now * 1.1 + x)), now * 0.4); };
  /** 旷野的山：一道道干的土坡 */
  const wild = (gy, n = 34, c = '#262a48') => { K.hills(gy, L - 200, R + 200, 1); g.fillStyle = c; g.fillRect(L, gy, R - L, 600); seg(L, gy, R, gy, EARTH, 0.6, 1.1); for (let m = 1; m < 8; m++) { g.beginPath(); for (let x = L; x <= R; x += 20) { const y = gy + m * (6 + m) + Math.sin(x * 0.021 + m * 1.9) * 3; x === L ? g.moveTo(x, y) : g.lineTo(x, y); } ink(EARTH, 0.17, 0.8); } for (let m = 0; m < n; m++) { const x = L + RND[m] * (R - L), y = gy + 10 + RND[m + 60] * 92, r = 3 + RND[m + 120] * 5; ell(x, y, r, r * 0.6); fill('#39395a'); ink(EARTH, 0.5, 0.8); } };
  /** 高坡：顶平，(x, top) 是顶的中间 */
  const mount = (x, top, w, y, c = '#2b2c4c', line = EARTH) => { const P = () => { g.beginPath(); const h = y - top; g.moveTo(x - w, y); g.bezierCurveTo(x - w * 0.86, y - h * 0.2, x - w * 0.8, y - h * 0.52, x - w * 0.62, y - h * 0.62); g.bezierCurveTo(x - w * 0.5, y - h * 0.7, x - w * 0.5, top + 3, x - w * 0.34, top + 1); g.quadraticCurveTo(x, top - 4, x + w * 0.34, top + 1); g.bezierCurveTo(x + w * 0.52, top + 4, x + w * 0.5, y - h * 0.6, x + w * 0.66, y - h * 0.5); g.bezierCurveTo(x + w * 0.82, y - h * 0.4, x + w * 0.8, y - h * 0.12, x + w, y); g.closePath(); }; P(); fill(c); ink(line, 0.95, 1.5); g.save(); P(); g.clip(); for (let n = 0; n < 16; n++) { const a = x - w * 0.95 + (n / 15) * w * 1.9, q = (a - x) / w; g.beginPath(); g.moveTo(x + q * w * 0.4, top); g.bezierCurveTo(x + q * w * 0.5, lerp(top, y, 0.3), x + q * w * 0.78 + Math.sin(n * 2.3) * 7, lerp(top, y, 0.55), a, y); ink(line, 0.1 + 0.16 * RND[n], 0.9); } g.restore(); };
  /** 空出来的矛眼和壶印 */
  const marks = (x, y, fx, fy, k, a) => fade(a, () => { ell(x, y, 5 * k, 2.4 * k); fill('#050814'); ink(EARTH, 1, 1.3); ell(fx, fy, 13 * k, 4.4 * k); fill('rgba(6,9,22,0.75)'); ink(EARTH, 1, 1.3); });
  /** 一大群人的小光点，沿着 P 走；lead 走到哪 */
  const host = (P, lead, n, now, { c = LAMP, wide = 26, tail = 0.5, r = 2.2, spears = 9, k = 0.6 } = {}) => { for (let m = 0; m < n; m++) { const q = lead - RND[m] * tail; if (q < 0 || q > 1.05) continue; const [x, y] = P(q), z = lerp(k, 1, q), u = x + (RND[m + 400] - 0.5) * 18, v = y + (RND[m + 700] - 0.5) * wide * z; if (spears && m % spears === 0) seg(u + 3 * z, v + 3 * z, u + 4 * z, v - 17 * z, '206,150,96', 0.95, 1.1); K.light(u, v, r * z, c, 0.95); } };
  const out = S.out;
  return { ...S, david, flask, host, kingSpear, marks, mount, out, sleeper, wild, sky, path, folk };
}

export const BEATS = [
  { at: '大卫不是藏在荒原对面的哈基拉山上吗', set: 'ziph', dur: 6.5, p: {} },
  { at: '带着三千个以色列的精兵', set: 'march', dur: 7, p: {} },
  { at: '就派出探子', set: 'spies', dur: 7.5, p: {} },
  { at: '看见了扫罗睡在哪里', set: 'over', dur: 6.5, p: {} },
  { at: '谁愿跟我下到扫罗的营里去', set: 'who', dur: 6.5, p: {} },
  { at: '从睡着的人中间穿过去', set: 'enter', dur: 7.5, p: {} },
  { at: '他的矛插在头旁的地上', set: 'bed', dur: 6, p: { z: 1 } },
  { at: '我不用刺第二下', set: 'bed', dur: 6.5, p: { z: 1, ab: 1 } },
  { at: '不要杀他', set: 'bed', dur: 6.5, p: { z: 1, ab: 0.3, oil: 1 } },
  { at: '一定是耶和华击打他', set: 'dies', dur: 8, p: {} },
  { at: '我们走吧', set: 'point', dur: 5.5, p: {} },
  { at: '拿了矛和水壶，他们就走了', set: 'take', dur: 7, p: {} },
  { at: '是耶和华使他们沉睡', set: 'deep', dur: 7.5, p: {} },
  { at: '站在远处的山顶上', set: 'hills', dur: 7, p: { go: 1 } },
  { at: '押尼珥啊，你不回答吗', set: 'hills', dur: 6.5, p: { go: 1, call: 1 } },
  { at: '有人进来，要杀你的主王', set: 'guard', dur: 7, p: {} },
  { at: '王头旁的矛和水壶在哪里', set: 'where', dur: 7, p: {} },
  { at: '是我的声音，我主我王', set: 'voice', dur: 6.5, p: {} },
  { at: '我主为什么追赶你的仆人', set: 'why', dur: 7, p: {} },
  { at: '愿耶和华闻一份供物', set: 'offer', dur: 6.5, p: {} },
  { at: '叫他去事奉别的神', set: 'driven', dur: 7, p: {} },
  { at: '是找一只跳蚤', set: 'hunt', dur: 8, p: {} },
  { at: '我有罪了', set: 'sorry', dur: 7, p: {} },
  { at: '请你派一个年轻人过来拿去', set: 'back', dur: 7, p: {} },
  { at: '愿耶和华也这样看他的性命为重', set: 'worth', dur: 7.5, p: {} },
  { at: '大卫就走他的路', set: 'part', dur: 7.5, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), bed: { z: 0, ab: 0, oil: 0 }, hills: { go: 0, call: 0 } };

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const S = camp(K), { circlet, above, bale, box, cam, crown, curve, david, day, dots, fade, flask, foe, folk, haze, host, idol, kingSpear, land, marks, mat, mount, one, out, prints, quad, rings, road, saul, say, shape, sleeper, smoke, spear, stoneAltar, tent, town, tufts, village, wheat, wild } = S;
  const abi = (x, y, r, now, a = 1) => one(x, y, ABISHAI, r, a, now), hit = (x, y, r, now, a = 1) => one(x, y, HITTITE, r, a, now);
  const abner = (x, y, r, now, a = 1, sp = 1) => { if (sp) spear(x + r * 1.8, y + r * 1.6, r * 5, a); one(x, y, ABNER, r, a, now); };
  /** 扫罗睡着：垫子大一点，摊开的紫袍镶金边，王冠放在垫子旁边的地上 */
  const saulSleeps = (x, y, k, now, a = 0.85) => { circlet(x + 27 * k, y - 5.4 * k, 0.55 * k); sleeper(x, y, k, SAUL, now, { cloth: '#4a3f78', line: SAUL, a, r: 5.4 }); seg(x + 0.4 * k, y + 3.3 * k, x + 32 * k, y + 3.3 * k, GOLD, 0.9, 1.3); };
  /** 近看王的铺位：垫子左端在 (182, 226)。矛在左，水壶在矛旁边 */
  const SX = 182, SY = 226, PX = 140, PY = 240, FX = 108, FY = 247;
  const bed = (now, { gear = 1, still = 1 } = {}) => {
    sky(0.9); K.hills(132, L - 200, R + 200, 0.6); g.fillStyle = '#1f2342'; g.fillRect(L, 132, R - L, 600); for (let n = 1; n < 9; n++) seg(L, 132 + n * (6 + n), R, 132 + n * (6 + n), EARTH, 0.13, 0.8);
    for (let n = 0; n < 11; n++) { const x = -130 + n * 52 + RND[n] * 12, y = 148 + RND[n + 20] * 5; if (n % 3 === 0) bale(x, y, 32, 18, 0.7); else if (n % 3 === 1) { S.sack(x - 8, y, 0.8); S.sack(x + 12, y + 2, 0.7); } else { S.skin(x, y, 0.8); K.jar(x + 24, y, 22, 0.8); } } // 营垒：行李围成的一圈
    if (still) { for (const [x, y, k, d] of [[-90, 196, 1.2, 1], [-30, 176, 1, 1], [46, 178, 1, 1], [116, 172, 0.95, 1], [340, 178, 1, 1], [420, 196, 1.2, 1], [-60, 246, 1.6, 1], [500, 236, 1.5, 1], [10, 212, 1.3, 1]]) sleeper(x, y, k, LAMP, now, { dir: d, a: 0.6 }); sleeper(258, 184, 1.25, ABNER, now, { cloth: '#2f5058', line: ABNER, a: 0.8 }); spear(246, 196, 48, 1); }
    saulSleeps(SX, SY, 2.5, now); if (gear) { ell(PX, PY, 6, 2.6); fill('#0a0e20'); kingSpear(PX, PY, 128); flask(FX, FY, 0.98); } else marks(PX, PY, FX, FY, 1, 1);
  };
  /** 两座山隔着深谷：左边大卫，右边扫罗的营 */
  const gulf = (now, dawn = 0) => { if (dawn) day(dawn); else sky(1); K.hills(158, L - 200, R + 200, 0.8); g.fillStyle = '#171c38'; g.fillRect(L, 158, R - L, 600); for (let n = 1; n < 9; n++) seg(L, 158 + n * (6 + n), R, 158 + n * (6 + n), EARTH, 0.12, 0.8); mount(52, 96, 150, 290); mount(-330, 130, 200, 290, '#222542'); mount(356, 108, 170, 290); mount(720, 136, 180, 290, '#222542'); };
  const smallCamp = (now, wake = 0) => { for (const [x, y] of [[306, 112], [404, 112], [428, 116]]) tent(x, y, 0.8, 0.3); for (let n = 0; n < 12; n++) { const x = 306 + n * 10.6, y = 116 + (n % 3) * 8; if (wake < 0.5) sleeper(x, y, 0.42, LAMP, now, { a: 0.7 }); else folk(x + 7, y - 4 * wake, 2.6); } };
  return {
    ziph({ now, s }) {
      day(0.5); land(160); mount(18, 86, 92, 176, '#262a48'); david(26, 80, 4, now, { a: 0.95 }); for (const [a, b] of [[8, 87], [42, 86], [46, 92]]) { ell(a, b, 8, 5); fill('#3f3f60'); ink(EARTH, 0.9, 1); } town(316, 190, 0.86, now, 0.7); saul(292, 226, 12, now); const t = ramp(s, 0.2, 2.8); for (const [d, q] of [[0, 0], [-22, 10], [-40, -4]]) { const x = lerp(-10, 214, t) + d; one(x, 232 + q, LAMP, 6.4, 1, now); } prints((q) => [lerp(-60, lerp(-50, 170, t), q), 246], 1, LAMP, 1, 0.07); const u = ramp(s, 2.8, 4.8); say(222, 230, 0, now, LAMP, u, 40, 14); dots(curve([206, 216], [170, 130], [100, 70], [40, 74]), u, GOLD, 20, 1.7); ring(26, 80, 13, GOLD, u, 1.4);
    },
    march({ now, s }) {
      day(0.45); wild(150); const P = curve([400, 154], [340, 176], [90, 176], [70, 246]); road(curve([520, 150], [340, 178], [90, 176], [40, 300]), 8, 46, 0.7); const t = ramp(s, 0, 6.8); town(372, 156, 0.34, now, 0.7); host(P, lerp(0.3, 1.02, t), 300, now, { wide: 34, tail: 0.95, r: 3, k: 0.55 }); const [x, y] = P(lerp(0.3, 1, t)); saul(x - 4, y - 6, 12, now); abner(x + 32, y - 14, 7.5, now);
    },
    spies({ now, s }) {
      sky(1); moon(214, 34, 0.9, 0); mount(306, 118, 190, 236, '#2b2c4c'); g.fillStyle = '#1b2040'; g.fillRect(L, 234, R - L, 400); seg(L, 234, R, 234, EARTH, 0.7, 1.2); road((q) => [lerp(-60, 460, q), 252 + Math.sin(q * 5) * 5], 18, 18, 0.9); for (const [x, y, k] of [[236, 128, 0.9], [270, 120, 1], [348, 120, 1], [382, 128, 0.9]]) tent(x, y, k, 0.6); tent(308, 118, 1.35, 0.8, SAUL); for (let n = 0; n < 34; n++) folk(222 + RND[n] * 174, 134 + RND[n + 40] * 40, 2.6); saul(308, 128, 7, now); mount(-10, 146, 110, 236, '#20284a'); david(14, 142, 8, now);
      const go = ramp(s, 0.6, 3.4), bk = ramp(s, 4.4, 7), P = curve([34, 150], [90, 236], [150, 226], [206, 176]), q = bk > 0 ? 1 - bk : go; dots(P, go, LAMP, 26, 1.3); for (const d of [0, 0.06]) { const [x, y] = P(cl(q - d)); one(x, y - 4 + d * 60, LAMP, 5, 1, now); } for (const [a, b] of [[210, 190], [196, 196]]) { ell(a, b, 11, 7); fill('#3f3f60'); ink(EARTH, 1, 1.1); } rings(14, 142, ramp(s, 6.4, 7.4), GOLD, 2, 16, now); say(196, 170, -0.4, now, GOLD, go * (1 - ramp(s, 4.2, 4.8)), 26, 10);
    },
    over({ now, s }) {
      // 从坡上往下看：最中间是王，一圈行李，外面一圈圈睡着的人
      sky(0.8); g.fillStyle = '#1d2142'; g.fillRect(L, 46, R - L, 700); K.hills(48, L - 200, R + 200, 0.7); haze(226, 130, 220, 110, 0.35, SAUL); for (let n = 0; n < 58; n++) { const m = n < 22 ? 0 : 1, N = m ? 36 : 22, a = ((n - (m ? 22 : 0)) / N) * TAU + m * 0.08, x = 226 + Math.cos(a) * (118 + m * 62) + RND[n] * 6, y = 128 + Math.sin(a) * (46 + m * 28) + RND[n + 60] * 4; sleeper(x - 8, y, 0.62, LAMP, now, { a: 0.75 }); } for (let n = 0; n < 22; n++) { const a = (n / 22) * TAU; bale(226 + Math.cos(a) * 82, 134 + Math.sin(a) * 31, 17, 10, 0.95); } saulSleeps(206, 128, 1.15, now); kingSpear(194, 132, 42); flask(182, 136, 0.42); sleeper(240, 146, 0.8, ABNER, now, { cloth: '#2f5058', line: ABNER });
      const t = ramp(s, 0.4, 3); shape([[L, 250], [-20, 236, 40, 214], [90, 206, 130, 244], [170, 262, 220, 300]]); g.lineTo(L, 300); g.closePath(); fill('#0f1430'); ink(EARTH, 1, 1.5); david(lerp(10, 60, t), lerp(232, 204, t), 9, now); abi(lerp(-20, 28, t), lerp(240, 214, t), 6, now); hit(lerp(-44, 4, t), lerp(246, 224, t), 6, now); dots(curve([72, 194], [100, 150], [150, 126], [186, 120]), ramp(s, 2.8, 5), GOLD, 16, 1.6); ring(226, 128, 27, GOLD, ramp(s, 4.6, 6), 1.3);
    },
    who({ now, s }) {
      sky(1); K.hills(150, L - 200, R + 200, 0.7); g.fillStyle = '#1b2040'; g.fillRect(L, 150, R - L, 600); mount(330, 150, 110, 214, '#242848'); haze(330, 150, 90, 40, 0.8, SAUL); for (let n = 0; n < 16; n++) light(278 + RND[n] * 104, 156 + RND[n + 30] * 20, 1.8, LAMP, 0.8); one(330, 152, SAUL, 3.6, 1, now); crown(330, 147, 0.42); shape([[L, 236], [40, 222, 160, 224], [250, 226, 300, 300]]); g.lineTo(L, 300); g.closePath(); fill('#232748'); ink(EARTH, 1, 1.5); const t = ramp(s, 2.6, 5); david(168, 196, 14, now); say(168, 196, Math.PI, now, GOLD, 1 - t, 50, 24); hit(62, 204, 9, now); abi(lerp(96, 214, t), lerp(208, 210, t) + Math.sin(Math.PI * t) * 26, 9.5, now); prints((q) => [lerp(96, lerp(96, 206, t), q), 226 + Math.sin(Math.PI * q) * 20], t, ABISHAI, 1.1, 0.1); rings(214, 210, ramp(s, 4.8, 6), ABISHAI, 2, 17, now); dots(curve([232, 206], [270, 214], [300, 190], [322, 164]), ramp(s, 4.8, 6.3), GOLD, 13, 1.6);
    },
    enter({ now, s }) {
      sky(0.9); K.hills(66, L - 200, R + 200, 0.7); g.fillStyle = '#1d2142'; g.fillRect(L, 66, R - L, 700); const P = curve([-40, 266], [150, 252], [60, 170], [246, 128]); for (let r = 0; r < 6; r++) { const y = 98 + r * 32, k = 0.8 + r * 0.17; for (let n = -6; n < 14; n++) { const x = n * 52 * k + (r % 2) * 26 + RND[n + 10 + r * 20] * 8 - 60; let near = 0; for (let q = 0; q <= 1; q += 0.04) { const [a, b] = P(q); if (Math.abs(b + 5 - y) < 17 && a > x - 16 && a < x + 44 * k + 14) near = 1; } if (near || (Math.abs(x - 270) < 62 && r < 2)) continue; sleeper(x, y, k, LAMP, now, { a: 0.62 }); if ((n + r) % 3 === 0) spear(x - 8, y + 6, 26 * k, 0.9); } }
      haze(276, 124, 90, 50, 0.7, SAUL); saulSleeps(262, 126, 1.2, now); kingSpear(250, 130, 46); flask(240, 132, 0.42); const t = ramp(s, 0, 7), [x, y] = P(lerp(0.12, 0.9, t)), [a, b] = P(lerp(0.0, 0.78, t)); prints(P, lerp(0.05, 0.8, t), GOLD, 1.1, 0.045); david(x, y - 6, lerp(9.5, 7.5, t), now); abi(a, b - 4, lerp(8, 6.4, t), now);
    },
    bed({ now, s, p, B }) {
      cam(lerp(0.86, 1.06, p.z), lerp(230, 190, p.z), 210, lerp(214, 206, p.z), () => { bed(now); const a = p.ab, o = p.oil; if (a > 0.02 || o > 0.02) {
        abi(lerp(20, 78, a), lerp(170, 124, a), 10, now, Math.max(a, o)); david(lerp(-20, o > 0.02 ? lerp(40, 268, o) : 34, Math.max(a * 1.4 > 1 ? 1 : a, o)), lerp(206, 160, o), 12, now, { a: Math.max(a, o) });
        // 他想刺的那一下：一支虚的矛，尖朝下对着睡着的王
        const g0 = a * (1 - o); if (g0 > 0.02) { const dy = Math.sin(now * 2) * 3; fade(g0, () => { haze(222, 150, 60, 70, 0.7, FOE); at(226, 82 + dy, Math.PI, () => { path([[-2.4, 30], [-2.4, -76], [-7, -80], [0, -106], [7, -80], [2.4, -76], [2.4, 30]]); g.closePath(); fill('rgba(226,104,80,0.28)'); ink('255,170,140', 1, 1.5); }); for (let n = 0; n < 4; n++) seg(226, 192 + n * 6, 226, 195 + n * 6, '255,170,140', 1, 1.6); }); dots(curve([88, 116], [120, 70], [180, 58], [220, 72]), g0, ABISHAI, 12, 1.6); }
        if (o > 0.02) { haze(SX + 20, SY - 10, 130, 70, 0.8 * o); for (let n = 0; n < 4; n++) { ell(SX + 38, SY + 10, 84 + n * 9, 66 + n * 9, 0, Math.PI * (1.5 - 0.46 * o), Math.PI * (1.5 + 0.46 * o)); ink(n ? GOLD : '255,240,200', (0.95 - n * 0.22), n ? 1.2 : 2.2); } for (let n = 0; n < 9; n++) { const q = Math.PI * (1.1 + n * 0.1); ell(SX + 44 + Math.cos(q) * 20, SY - 4 + Math.sin(q) * 20 + Math.sin(now + n) * 0.8, 2, 3); fill(`rgba(255,220,130,${o})`); } } } }); // 油的金光罩着他：耶和华的受膏者
    },
    dies({ now, s }) {
      sky(0.8); land(196); const A = (n) => ramp(s, 0.2 + n * 2.3, 1.2 + n * 2.3), D = (n) => ramp(s, 1.4 + n * 2.3, 2.8 + n * 2.3); const oval = (x, a, f) => fade(a, () => { g.save(); ell(x, 96, 62, 74); fill('#101834'); g.clip(); f(); g.restore(); ell(x, 96, 62, 74); ink(STONE, 0.95, 1.5); });
      const fall = (x, y, d) => { if (d < 1) { one(x, y, SAUL, 10, 1 - d, now); crown(x, y - 11, 1.1, 1 - d * 0.6); } if (d > 0) { ring(x, y, 10, SAUL, d, 1.5); ring(x, y, 16, SAUL, 0.4 * d, 1); at(x + 18 * d, y + 12 * d - 11 * (1 - d), 0.2 * d, () => circlet(0, 0, 1.1, d)); } };
      oval(66, A(0), () => { box(0, 134, 140, 60, '#262a48', EARTH, 0.8, 1.1); const q = D(0); haze(66, 60, 50, 90, 1.2 * q); S.motes(66, -8, 24, 118, Math.PI * 0.28, Math.PI * 0.72, now, q, { n: 26, flow: 0.16 }); fall(66, 122, D(0)); });
      oval(200, A(1), () => { const q = D(1); const y = lerp(74, 134, q); haze(200, y, 80, 60, 1.1); ell(200, y, 15, 15); fill('#ffd98c'); ink('255,240,200', 1, 1.3); shape([[130, 122], [170, 108, 205, 118], [240, 126, 270, 112]]); g.lineTo(270, 190); g.lineTo(130, 190); g.closePath(); fill('#262a48'); ink(EARTH, 1, 1.3); mat(200, 158, 44); fall(200, 142, q); });
      oval(334, A(2), () => { haze(300, 120, 60, 60, 0.8, FOE); box(260, 134, 140, 60, '#2a2338', EARTH, 0.8, 1.1); for (let n = 0; n < 11; n++) { const x = 276 + (n % 6) * 7 + (n > 5 ? 3 : 0), y = 118 + Math.floor(n / 6) * 20; spear(x + 4, y + 10, 34, 1, 0.35); foe(x, y, 3.8); } for (let n = 0; n < 6; n++) folk(364 + (n % 3) * 9, 128 + Math.floor(n / 3) * 14, 3.4, 0.9); fall(336, 124, D(2)); });
      david(200, 236, 12, now); for (let n = 0; n < 3; n++) dots(curve([200, 222], [200, 200], [66 + n * 134, 206], [66 + n * 134, 176]), A(n), GOLD, 11, 1.4); kingSpear(250, 262, 62); ring(200, 236, 27, GOLD, 0.7, 1.2); // 矛插在那里，他不碰
    },
    point({ now, s }) {
      cam(1.5, 136, 200, 184, () => { bed(now); david(56, 196, 11, now); abi(28, 214, 8, now); const t = ramp(s, 0.4, 3.4); dots(curve([70, 188], [90, 160], [110, 160], [134, 176]), t, GOLD, 9, 1.5); dots(curve([68, 204], [78, 214], [84, 220], [92, 226]), t, GOLD, 5, 1.5); haze(140, 170, 34, 80, 0.9 * t); haze(108, 232, 36, 30, 1 * t); for (const [x, y, r, q] of [[140, 170, 14, 74], [108, 228, 26, 26]]) { ell(x, y, r, q); ink('255,240,200', t * (0.7 + 0.3 * Math.sin(now * 2.6)), 1.6); } });
    },
    take({ now, s }) {
      const up = ramp(s, 0.4, 2.4), go = ramp(s, 2.6, 6.6); bed(now, { gear: up > 0.03 ? 0 : 1 }); const dx = lerp(92, -4, go) + 0, dy = lerp(196, 214, go); if (up > 0.03) { kingSpear(lerp(PX, dx + 26, Math.max(up * 0.5, go)), lerp(PY, dy + 30, Math.max(up, go)) - Math.sin(Math.PI * Math.min(1, up)) * 8, 128, lerp(0, 0.16, up)); flask(lerp(FX, dx - 26, up), lerp(FY, dy + 30, up), 0.98); } david(dx, dy, 13, now); abi(lerp(60, -46, go), lerp(168, 194, go), 9.5, now); prints((q) => [lerp(104, dx + 12, q), 262], go, GOLD, 1.3, 0.12); if (up > 0.9) { ring(PX, PY, 13, '255,240,200', 0.8 * go, 1.3); ring(FX, FY, 20, '255,240,200', 0.8 * go, 1.3); }
    },
    deep({ now, s }) {
      // 沉沉的睡：从上面来的一点点金光慢慢落在整个营上，没有一个人动
      sky(0.9); K.hills(92, L - 200, R + 200, 0.7); g.fillStyle = '#1d2142'; g.fillRect(L, 92, R - L, 700); const t = ramp(s, 0.2, 4); above(236, t, now, -100); for (let r = 0; r < 4; r++) { const k = 0.85 + r * 0.22; for (let n = -4; n < 10; n++) { const x = 90 + n * 56 * k + (r % 2) * 26, y = 122 + r * 36; if (x < 78 || (r === 1 && Math.abs(x - 228) < 60)) continue; sleeper(x, y, k, LAMP, now, { a: 0.55 }); } } for (let n = 0; n < 9; n++) sleeper(-400 + n * 52, 128 + (n % 3) * 40, 1.1, LAMP, now, { a: 0.55 }); saulSleeps(212, 156, 1.5, now); marks(194, 162, 180, 166, 0.6, 1);
      for (let n = 0; n < 70; n++) { const q = (now * 0.07 + RND[n]) % 1, x = -120 + RND[n + 80] * 640 + Math.sin(q * 5 + n) * 8, y = lerp(6, 128 + RND[n + 160] * 118, q); ell(x, y, 1.7, 1.7); fill(`rgba(255,232,176,${t * Math.sin(Math.PI * q)})`); } haze(240, 160, 230, 90, 0.6 * t);
      const u = ramp(s, 0, 7), x = lerp(120, 26, u), y = lerp(226, 206, u); prints((q) => [lerp(168, x + 6, q), lerp(236, y + 14, q)], 1, GOLD, 1.1, 0.1); kingSpear(x + 12, y + 18, 62, 0.12); flask(x - 15, y + 16, 0.5); david(x, y, 8.5, now); abi(x - 34, y - 8, 7, now);
    },
    hills({ now, s, p }) {
      gulf(now); const c = p.call; smallCamp(now, c); saul(356, 106 + 4 * c, 7, now, { a: 0.8 }); if (c > 0.02) { abner(300, 100, lerp(3, 8.5, c), now, 1); say(300, 98, Math.PI, now, ABNER, ramp(s, 3.2, 4.6) * c, 60, 14, 0.36); say(62, 82, 0, now, GOLD, c, 170, 18, 0.34); } else sleeper(286, 122, 0.6, ABNER, now, { cloth: '#2f5058', line: ABNER });
      const P = curve([300, 118], [240, 320], [150, 320], [62, 90]), [x, y] = P(p.go), [a, b] = P(cl(p.go - 0.06)); prints(P, p.go, GOLD, 1.1, 0.035); kingSpear(x + 13, y + 9, 54); flask(x - 15, y + 8, 0.46); abi(p.go > 0.94 ? lerp(a, 24, (p.go - 0.94) / 0.06) : a, p.go > 0.94 ? lerp(b, 96, (p.go - 0.94) / 0.06) : b, 6, now); david(x, y - 6, 9, now);
    },
    guard({ now, s }) {
      bed(now, { gear: 0, still: 0 }); const w = ramp(s, 0.2, 1.4); for (const [x, y] of [[-70, 178], [-24, 168], [30, 172], [100, 166], [340, 176], [386, 184], [440, 190]]) { mat(x, y + 14, 22); folk(x, y - 8 * w + Math.sin(now * 11 + x) * 0.8, 6); } abner(262, lerp(190, 172, w), 13, now); rings(262, 172, 0.6 + 0.4 * Math.sin(now * 5), ABNER, 2, 21, now);
      // 进来过的脚印：从他身边走到王的头旁，又走了出去
      const P = curve([410, 252], [330, 196], [230, 188], [150, 214]), Q = curve([134, 252], [96, 268], [40, 252], [-70, 262]), t = ramp(s, 1.2, 4), u = ramp(s, 4, 6.4); prints(P, t, GOLD, 1.5, 0.055); prints((q) => { const [a, b] = P(q); return [a + 10, b + 11]; }, t, ABISHAI, 1.3, 0.06); prints(Q, u, GOLD, 1.5, 0.07); prints((q) => { const [a, b] = Q(q); return [a - 6, b - 11]; }, u, ABISHAI, 1.3, 0.08); say(-30, 90, 0.4, now, GOLD, 1, 200, 30, 0.3);
    },
    where({ now, s }) {
      sky(1); K.hills(150, L - 200, R + 200, 0.7); mount(78, 78, 140, 190, '#262a48'); g.fillStyle = '#1f2342'; g.fillRect(L, 184, R - L, 600); seg(L, 184, R, 184, EARTH, 0.9, 1.3); const t = ramp(s, 0.6, 3), k = 0.7 + 0.3 * Math.sin(now * 2.4); haze(80, 40, 90, 60, 0.8 * t); david(74, 62, 12, now); abi(34, 72, 6.6, now); kingSpear(102, 80, lerp(66, 78, t)); flask(130, 80, lerp(0.7, 0.86, t)); ring(102, 40, 0, GOLD, 0, 1);
      saul(330, 214, 13, now); quad([[318, 250], [326, 234], [430, 234], [436, 250]], '#5a4a38', '210,176,124', 1, 1.1); path([[334, 237], [420, 237], [424, 247], [330, 247]]); g.closePath(); fill('#4a3f78'); ink(SAUL, 1, 1.3); abner(266, 208, 9, now, 1); marks(228, 252, 184, 254, 1.3, 1); // 只剩一个洞、一个圆印
      fade(t * (0.45 + 0.35 * k), () => { g.save(); g.setLineDash([5, 5]); path([[226, 250], [226, 176], [220, 172], [228, 152], [236, 172], [230, 176], [230, 250]]); ink('255,240,200', 1, 1.5); ell(184, 232, 19, 19); ink('255,240,200', 1, 1.5); path([[178, 214], [178, 202], [190, 202], [190, 214]]); ink('255,240,200', 1, 1.5); g.restore(); }); dots(curve([228, 148], [224, 90], [170, 34], [112, 34]), ramp(s, 3, 5), GOLD, 20, 1.6); dots(curve([184, 198], [180, 150], [166, 100], [146, 74]), ramp(s, 3.4, 5.4), GOLD, 15, 1.6);
    },
    voice({ now, s }) {
      gulf(now, 0.18); const t = ramp(s, 0.6, 3.6); for (const [x, y] of [[404, 112], [428, 116]]) tent(x, y, 0.8, 0.3); for (let n = 0; n < 12; n++) folk(350 + n * 9, 114 + (n % 3) * 7, 3); abner(370, 98, 6, now); kingSpear(84, 98, 54); flask(24, 97, 0.46); david(54, 84, 10, now); say(54, 84, 0.02, now, GOLD, 1, 230, 18, 0.3); const x = lerp(362, 304, t); saul(x, 92, lerp(9, 14, t), now); prints((q) => [lerp(362, x + 14, q), 112], t, SAUL, 1.2, 0.16); say(x, 92, Math.PI, now, SAUL, ramp(s, 3.2, 4.6), 90, 22, 0.36);
    },
    why({ now, s }) {
      // 他一个人站着，手边只有要还的矛和水壶；追他的脚印绕着山一圈又一圈
      day(0.3); wild(136); mount(118, 134, 120, 226, '#2b2c4c'); david(118, 116, 13, now); kingSpear(150, 138, 58); flask(84, 138, 0.5); const C = (q) => { const a = 0.5 + q * TAU * 1.42, k = 1.16 - q * 0.26; return [118 + Math.cos(a) * 170 * k, 200 + Math.sin(a) * 56 * k]; }, t = ramp(s, 0.2, 6); const near = (q) => Math.sin(0.5 + q * TAU * 1.42) > -0.35; for (let q = 0, n = 0; q < t; q += 0.012, n++) if (near(q)) { const [x, y] = C(q); ell(x, y + (n % 2 ? 3 : -2), 2.8, 1.7); fill(`rgba(${SAUL},0.95)`); } for (let n = 16; n > 0; n--) { const q = t - 0.02 - n * 0.011; if (q > 0 && near(q)) { const [x, y] = C(q); folk(x + (n % 3) * 4, y - 6 + (n % 2) * 9, 3.8); if (n % 4 === 0) spear(x + 4, y + 4, 24); } } if (near(t)) { const [x, y] = C(t); saul(x, y - 8, 11, now); } say(118, 116, 0.3, now, GOLD, 0.8, 60, 24);
    },
    offer({ now, s }) {
      const t = ramp(s, 0.6, 5); day(0.25); wild(176); above(200, 0.25 + 0.75 * t, now, -80); stoneAltar(200, 246, 1.25, now, { fire: 1, smoke: 1 }); for (let n = 0; n < 3; n++) smoke(188 + n * 12, 176, lerp(20, 150, t), now + n, 0.9, 0.8); david(96, 222, 11, now); saul(312, 220, 12, now); fade(1 - t, () => K.rage(312, 220, 1)); fade(1 - t, () => haze(312, 214, 60, 50, 0.9, FOE)); haze(312, 216, 60, 50, 0.6 * t);
    },
    driven({ now, s }) {
      // 右边是自己的地，有房子有麦田；左边是黑的，立着别人的神像石
      day(0.3); land(150); g.fillStyle = '#0c1022'; path([[L, 150], [150, 150], [96, 300], [L, 300]]); g.closePath(); g.fill(); haze(320, 170, 170, 80, 0.7); village(344, 172, 0.5, 0.9, now, 0.4); for (let n = 0; n < 40; n++) { const x = 214 + (n % 10) * 20 + RND[n] * 8, y = 196 + Math.floor(n / 10) * 16; for (const d of [-4, 0, 4]) { const w = Math.sin(now + x + d) * 1.2 + d * 0.8; seg(x + d * 0.4, y + 6, x + w, y - 5, '206,176,104', 0.8, 0.9); ell(x + w, y - 7, 1.4, 2.8, d * 0.06); fill('rgba(240,206,130,0.95)'); } } path([[150, 150], [124, 224], [96, 300]]); ink(GOLD, 0.95, 1.8); for (const [x, y, h] of [[-60, 196, 40], [8, 186, 34], [38, 200, 62], [78, 190, 26]]) { const e = h > 42 ? 1 : -1; path([[-16, 0], [-13, -0.3], [-8, -0.4], [-7, -0.78], [-2, -1.04], [3, -0.84], [5, -0.55], [11, -0.42], [16, 0]].map(([u, v]) => [x + u * e, y + v * h])); /* 粗石：底宽顶窄，有棱角 */ g.closePath(); fill('#2a2c44'); ink('150,140,160', 0.95, 1.3); }
      const t = ramp(s, 0.4, 6), x = lerp(222, 78, t); prints((q) => [lerp(240, x + 14, q), 246], 1, GOLD, 1.2, 0.09); david(x, 232, 11, now); for (const [a, b] of [[36, -12], [50, 8], [64, -8], [74, 14]]) one(x + a + 14, 230 + b, '206,120,110', 7, 1, now); say(x + 46, 230, Math.PI, now, '226,120,92', 1, 26, 10, 0.6);
    },
    hunt({ now, s }) {
      day(0.45); wild(140); const t = ramp(s, 2.8, 4), run = ramp(s, 3.6, 7.8); mount(60, 92, 150, 250, '#2f2d4c'); const G = lerp(0, -46, run); host(curve([460, 170], [400, 180], [330, 206], [250, 226]), 1.02, 150, now, { wide: 66, tail: 1, r: 3.6, spears: 5, k: 0.8 }); saul(238 + G, 206, 14, now); abner(276 + G * 0.6, 196, 8, now); // 整支军队出来，追的只是这么小的一只
      if (t < 1) fade(1 - t, () => { const q = (now * 0.9) % 1, n = Math.floor(now * 0.9) % 4, x = 176 - n * 26 - q * 26, y = 250 - Math.sin(Math.PI * q) * 40; ring(166 - 26, 236, 0, GOLD, 0, 1); for (let m = 0; m < 4; m++) { g.beginPath(); g.arc(163 - m * 26, 250, 13, Math.PI, TAU); ink(PALE, 0.55, 1); } haze(x, y, 26, 22, 0.8, '255,206,160'); ell(x, y, 5.4, 3.8, 0.4); fill('#7a4a34'); ink('255,206,160', 1, 1.4); for (const d of [0, 3]) path([[x + d, y + 2], [x + 5 + d, y - 1], [x + 7 + d, y + 6]]), ink('255,206,160', 1, 1.2); });
      if (t > 0) fade(t, () => { const x = lerp(140, 64, run), y = lerp(196, 92, run), st = run < 1 ? now * 14 : 0.6; for (let q = 0; q < run; q += 0.07) { const a = lerp(140, 64, q), b = lerp(196, 92, q); for (const d of [-3, 0, 3]) seg(a, b, a + d - 2, b - 4, EARTH, 0.9, 1); } at(x, y, 0.16 * (run < 1 ? 1 : 0), () => { g.scale(-1, 1); for (const e of [0, 1]) { const w = Math.sin(st + e * Math.PI) * 7; path([[2, -9], [2 + w * 0.5, -4], [2 + w, 0], [6 + w, 0]]); ink('236,110,84', 1, 1.8); } shape([[-22, -20], [-12, -30, 4, -28], [14, -28, 17, -37], [20, -45, 28, -41], [33, -38, 27, -32], [25, -10, 6, -7], [-12, -6, -22, -20]]); g.closePath(); fill('#8c7a78'); ink('240,220,206', 1, 1.4); shape([[29, -40], [36, -37], [29, -36]]); g.closePath(); fill('#e07050'); for (let n = 0; n < 5; n++) { shape([[-8 + n * 5, -21], [-5 + n * 5, -15, -8 + n * 5, -9]]); ink('60,40,48', 1, 1.8); } shape([[22, -42], [20, -30, 26, -27]]); ink('40,28,36', 1, 2); ell(26, -39.5, 1, 1); fill('#140c10'); }); });
    },
    sorry({ now, s }) {
      day(0.3); wild(150); const t = ramp(s, 0.8, 4.6); for (let n = 0; n < 44; n++) { const x = L + 200 + (n / 44) * 860 + RND[n] * 16, y = 172 + RND[n + 90] * 70; if (Math.abs(x - 220) < 46 && y > 180) continue; folk(x, y, lerp(3.6, 5.6, (y - 172) / 70)); spear(x - 14 * ramp(t, RND[n + 30] * 0.4, 0.6 + RND[n + 30] * 0.4) + 8, y + 11, 40, 1, lerp(0.03, 1.55 + RND[n + 60] * 0.06, ramp(t, RND[n + 30] * 0.4, 0.6 + RND[n + 30] * 0.4))); } abner(290, 188, 9, now, 1, 0); const y = lerp(196, 236, t); haze(220, y, 90, 60, 0.7, SAUL); one(220, y, SAUL, 16, 1, now); at(220 - 12 * t, y - 18 + 6 * t, -0.2 * t, () => crown(0, 0, 1.9)); say(200, y, Math.PI, now, SAUL, 1, 110, 26, 0.3); haze(-20, 200, 120, 90, 0.8); // 兵的矛一支支放倒在地上，王低下头
    },
    back({ now, s }) {
      gulf(now, 0.3); smallCamp(now, 1); saul(330, 98, 11, now); abner(388, 98, 6, now); const t = ramp(s, 0.2, 1.8); haze(100, 60, 60, 80, 0.8 * t); kingSpear(108, 98 - 6 * (1 - t), 84); david(56, 82, 12, now); abi(18, 96, 6, now); flask(84, 99, 0.5); say(56, 82, 0.05, now, GOLD, 1 - ramp(s, 3, 4), 120, 20, 0.34); const P = curve([318, 114], [250, 330], [160, 330], [116, 104]), u = ramp(s, 2, 6.6), [x, y] = P(u); dots(P, 1, LAMP, 40, 1.2); one(x, y - 5, LAMP, 7, 1, now); prints(P, u, LAMP, 1.1, 0.04);
    },
    worth({ now, s }) {
      const t = ramp(s, 0.4, 2.6), u = ramp(s, 3.4, 6.2); sky(0.9); land(212); above(112, u, now, -60); david(112, 188, 15, now); saul(296, 188, 13, now); const cup = (x, y, r, k, c) => { for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(x, y, r + n * 6, Math.PI * (0.5 - 0.42 * k), Math.PI * (0.5 + 0.42 * k)); ink(n ? c : '255,244,214', k * (0.95 - n * 0.22), n ? 1.4 : 2.6); } haze(x, y, r * 2.6, r * 2.4, 0.8 * k); }; cup(296, 186, 27, t, GOLD); dots(curve([134, 196], [180, 246], [230, 244], [270, 218]), t, GOLD, 18, 1.7); cup(112, 186, 32, u, GOLD); for (let n = 0; n < 16; n++) { const q = (now * 0.18 + RND[n]) % 1; ell(112 + (RND[n + 20] - 0.5) * 70 * (1 - q * 0.5), lerp(16, 164, q), 1.9, 1.9); fill(`rgba(255,240,200,${u * Math.sin(Math.PI * q)})`); } kingSpear(204, 226, 100, Math.PI * 0 + 0); // 他怎样捧着别人的命，就求上帝怎样捧着他的
    },
    part({ now, s }) {
      gulf(now, 0.5); const t = ramp(s, 0.4, 7), P = curve([40, 92], [-6, 112], [-50, 200], [-10, 270]), Q = (q) => [lerp(296, 362, q), lerp(104, 112, q)]; tent(404, 112, 0.8, 0.2); say(302, 96, Math.PI, now, SAUL, 1 - ramp(s, 2, 3), 120, 20, 0.34); for (let n = 0; n < 22; n++) folk(lerp(312, 366, t) + RND[n + 200] * 130, 114 + RND[n] * 20 + t * 4, 3); const [a, b] = Q(t); prints(Q, t, SAUL, 1.3, 0.09); saul(a, b - 12, 11, now); kingSpear(a + 16, b + 6, 48); const D = curve([60, 94], [118, 128], [140, 220], [30, 256]), [x, y] = D(t); prints(D, t, GOLD, 1.2, 0.05); david(x, y - 6, 11, now); { const [c, d] = D(cl(t - 0.1)); abi(c, d - 4, 6.6, now); } { const [c, d] = D(cl(t - 0.18)); hit(c, d - 4, 6.4, now); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
