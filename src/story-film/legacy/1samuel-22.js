// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《撒母耳记上》第 22 章故事版的画面：亚杜兰的洞、柽柳树下的审问、挪伯的祭司城。
// 光：大卫 = 金，扫罗 = 紫加王冠，约拿单 = 青绿，耶西 = 橙，大卫的母亲 = 浅桃，祭司 = 近白（每人一盏油灯，亚希米勒大一点），亚比亚他 = 天蓝，
// 多益 = 酒红，先知迦得 = 草绿加杖，摩押王 = 靛蓝加冠，跟着大卫的人与扫罗的臣仆 = 蓝白。
// 祭司被杀只画灯一盏盏灭、以弗得落在地上、烟升起来，不画人、不画血。
// 第 23 到 25 章共用的布景也在这里：outlaw(K) 给出大卫、岩山、洞口、以弗得、柽柳、树林、小葡萄架……从这一章 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { JON, king } from './1samuel-10.js';

export const JESSE = '236,158,96', PRIEST = '244,244,250', ABIATHAR = '120,190,255', EARTH = '214,176,130', STONE = '222,204,170', WOOD = '196,150,100', IRON = '196,208,232', SAULC = '190,166,232', LEAF = '150,206,176';
const DOEG = '206,72,112', MOTHER = '250,206,176', GAD = '178,214,120', MOAB = '126,146,250', LINEN = '226,232,246';
const RND = (() => { const r = seeded(2207); return Array.from({ length: 1700 }, () => r()); })();

export function outlaw(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K;
  const S = king(K), { box, curve, fade, haze, one, quad, shape } = S;
  const david = (x, y, r = 9, now = 0, a = 1) => { haze(x, y, r * 7, r * 6, 0.55 * a); one(x, y, GOLD, r, a, now); };
  /** 岩山：给一圈外形，里面自动加竖的裂纹 */
  const rock = (P, { c = '#2a2b45', line = EARTH, a = 0.95, n = 16, seed = 0 } = {}) => {
    path(P); g.closePath(); fill(c); ink(line, a, 1.5); g.save(); path(P); g.closePath(); g.clip();
    const X = P.map((p) => p[0]), Y = P.map((p) => p[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y);
    for (let m = 0; m < n; m++) { const u = x0 + ((m + RND[m + seed]) / n) * (x1 - x0), v = y0 + RND[m + seed + 50] * (y1 - y0) * 0.6, h = (0.2 + RND[m + seed + 100] * 0.3) * (y1 - y0), d = (RND[m + seed + 150] - 0.5) * 16; path([[u, v], [u + d, v + h * 0.4], [u + d * 0.4, v + h * 0.7], [u + d * 1.3, v + h]]); ink(line, a * 0.32, 1); if (m % 3 === 0) { path([[u - 14, v + h * 0.5], [u, v + h * 0.46], [u + 16, v + h * 0.54]]); ink(line, a * 0.25, 1); } } g.restore();
  };
  /** 洞口，底边中间在 (x, y)；lit 里面有火光 */
  const mouth = (x, y, w, h, lit = 0, a = 1) => fade(a, () => { const P = () => { path([[-1, 0], [-0.9, -0.3], [-0.98, -0.46], [-0.66, -0.72], [-0.5, -0.94], [-0.16, -0.9], [0.1, -1.06], [0.34, -0.84], [0.62, -0.8], [0.72, -0.5], [0.94, -0.36], [0.86, -0.16], [1.02, 0]].map(([u, v]) => [x + u * w, y + v * h])); g.closePath(); }; P(); fill('#070a16'); if (lit > 0.01) { g.save(); P(); g.clip(); haze(x, y - h * 0.2, w * 1.3, h * 1.1, 1.3 * lit, '255,190,110'); g.restore(); } P(); ink(EARTH, 1, 1.6); });
  /** 以弗得：前面一幅织布，两条肩带，腰上一条带子，下边一排穗子。rich = 大祭司那件，织着蓝、紫、朱红。领口中间在 (x, y) */
  const ephod = (x, y, k, rot = 0, rich = 0, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); const c = rich ? '255,226,158' : LINEN, B = [[-18, 12], [18, 12], [20, 44], [-20, 44]]; for (const e of [-1, 1]) quad([[e * 5, 13], [e * 8, -4], [e * 15, -4], [e * 16, 13]], rich ? '#7d6840' : '#7f89a8', c, 1, 1.2); quad(B, rich ? '#8d7648' : '#8d97b4', c, 1, 1.4); for (let n = -6; n <= 6; n++) seg(n * 2.7, 14, n * 3, 43, c, 0.25, 0.7); if (rich) for (const [q, d] of [[14, '#4c64b8'], [18, '#7a4aa0'], [22, '#b0463e'], [35, '#4c64b8'], [39, '#b0463e']]) box(-18.4, q, 36.8, 2.8, d); for (let n = -7; n <= 7; n++) seg(n * 2.7, 44, n * 2.8, 49, c, 0.9, 1); quad([[-21, 26], [21, 26], [21, 32], [-21, 32]], rich ? '#7a4aa0' : '#5f6a8c', c, 1, 1.1); for (const [u, v] of [[-3, 44], [2, 41]]) seg(u * 0.4, 31, u, v, c, 1, 2); }));
  /** 柽柳：几根扭着的树干，细枝垂下来，开粉色的小花穗 */
  const tamarisk = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k);
    for (const [a, b, c, w] of [[-4, -16, -34, 7], [3, 8, 10, 8], [8, 26, 38, 6]]) { shape([[a, 0], [a - 8, -28, b * 0.6, -48], [b, -62, c, -84]]); ink(WOOD, 1, w); shape([[a, 0], [a - 8, -28, b * 0.6, -48], [b, -62, c, -84]]); ink('78,60,50', 1, w - 2.4); }
    for (const [a, b, r] of [[-44, -92, 26], [40, -94, 26], [0, -112, 30], [-22, -108, 22], [24, -112, 22]]) { ell(a, b, r, r * 0.66); fill('rgba(38,74,70,0.92)'); }
    for (let n = 0; n < 62; n++) { const u = RND[n + 200] * 2 - 1, a = u * 60, b = -128 + u * u * 26 + RND[n + 270] * 34, l = 10 + RND[n + 340] * 20, w = Math.sin(now * 0.9 + n) * 2, e = a < 0 ? -1 : 1; shape([[a, b], [a + e * 9, b + l * 0.3, a + e * 10 + w, b + l]]); ink(n % 3 ? '140,190,160' : '176,216,184', 0.9, 1.1); if (n % 4 === 0) for (let m = 0; m < 5; m++) { ell(a + e * (5 + m) + w * 0.6, b + l * (0.3 + m * 0.13), 1.5, 1.8); fill('rgba(232,170,196,0.95)'); } } });
  /** 树林里的一棵：直一点的干，一团团叶子 */
  const tree = (x, y, k, now, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); shape([[-5, 0], [-2, -22, -4, -46], [4, -46], [3, -22, 7, 0]]); g.closePath(); fill('#43352f'); ink(WOOD, 0.95, 1.1); shape([[0, -30], [9, -38, 14, -46]]); ink(WOOD, 0.95, 1.8); for (const [u, v, r] of [[-16, -50, 14], [15, -52, 14], [-8, -68, 15], [10, -70, 14], [0, -84, 12], [0, -56, 14]]) { ell(u + Math.sin(now * 0.7 + u + x) * 0.8, v, r, r * 0.8); fill('#1f423e'); ink(LEAF, 0.8, 1); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(u - 6 + n * 4, v - 2 + (n % 2) * 5, 2.6, Math.PI, TAU); ink('178,222,186', 0.5, 0.8); } } }));
  /** 葡萄：两根木桩架着藤，挂几串 */
  const vine = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-24, 24]) seg(e, 0, e, -27, WOOD, 1, 2.4); shape([[-28, -26], [0, -32, 28, -26]]); ink('150,120,90', 1, 2); for (const [a, b] of [[-20, -30], [-10, -33], [0, -33], [10, -33], [20, -30]]) { ell(a, b + Math.sin(now + a) * 0.6, 6.4, 4.8, a); fill('#2c4a4a'); ink('168,206,178', 0.95, 1); } for (const a of [-14, 0, 14]) for (const [p, q] of [[-2.6, 0], [2.6, 0], [0, 0], [-1.3, 4], [1.3, 4], [0, 7.8]]) { ell(a + p, -24 + q, 2.2, 2.2); fill('rgba(176,120,200,1)'); } });
  /** 一小块麦田 */
  const field = (x, y, w, now) => { quad([[x - w, y], [x - w * 0.8, y - w * 0.4], [x + w * 0.8, y - w * 0.4], [x + w, y]], '#4a4030', EARTH, 0.9, 1); for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) { const q = w * (0.8 + r * 0.09), u = x - q + ((n + 0.5) * q * 2) / 9, v = y - w * 0.3 + r * w * 0.14, d = Math.sin(now * 1.2 + n + r) * 1.2; seg(u, v, u + d, v - 10, '222,190,112', 1, 1.1); ell(u + d, v - 11, 1.6, 3); fill('rgba(240,206,124,1)'); } };
  /** 剑：叶子形的刃，没有横出来的护手，柄是木头包的，照当时的样子。尖朝上 */
  const blade = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[-3.4, 2], [-3, -10, -3.2, -16], [-7, -34, 0, -56], [7, -34, 3.2, -16], [3, -10, 3.4, 2]]); g.closePath(); fill('#6f7d9e'); ink(IRON, 1, 1.3); seg(0, -2, 0, -46, '240,246,255', 0.8, 0.8); shape([[-3.6, 0], [-5, 3, -2.6, 6], [-2.4, 16], [-6, 20, 0, 21], [6, 20, 2.4, 16], [2.6, 6], [5, 3, 3.6, 0]]); g.closePath(); fill('#7a5232'); ink(WOOD, 1, 1.1); });
  /** 歌利亚的剑：和第 17、21 章同一把，直刃，短握柄缠皮条，没有横护手和圆柄头 */
  const sword = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); g.beginPath(); g.roundRect(-2.5, -2, 5, 14, 1.4); fill('#5c4028'); ink('236,190,130', 1, 1); for (const v of [2, 5, 8]) seg(-2.5, v + 0.8, 2.5, v - 0.8, '236,190,130', 0.8, 0.8); g.beginPath(); for (const [a, b] of [[-3.5, 0], [-3.6, -52], [0, -62], [3.6, -52], [3.5, 0], [2.2, 3], [-2.2, 3]]) g.lineTo(a, b); g.closePath(); fill('#46536f'); ink(IRON, 1, 1.3); seg(0, -2, 0, -55, IRON, 0.7, 0.8); for (const e of [-1, 1]) { ell(e * 1.5, -0.5, 0.6, 0.6); fill(`rgba(236,190,130,1)`); } });
  /** 熄了的油灯：空的灯碗，一缕细烟 */
  const deadLamp = (x, y, k, now, smoke = 1) => { at(x, y, 0, () => { g.scale(k, k); shape([[-13, -3], [-11, 7, 0, 7], [11, 6, 15, -4], [6, -5, -13, -3]]); g.closePath(); fill('#5a4636'); ink('214,170,120', 0.95, 1.1 / Math.max(0.5, k)); ell(-1, -3.4, 8, 1.8); fill('#120f18'); }); if (smoke > 0.02) { const P = []; for (let q = 0; q <= 1.001; q += 0.1) P.push([x + 8 * k + Math.sin(q * 6 - now * 1.2 + x) * (2 + q * 9) * k, y - 10 * k - q * 62 * k]); for (let m = 0; m < 10; m++) seg(...P[m], ...P[m + 1], '206,214,236', 0.6 * smoke * (1 - m / 10), 1.2); } };
  /** 亚杜兰一带的山坡，洞在 (264, 176) */
  const adullam = (now, lit = 0) => { S.land(178); rock([[96, 262], [118, 206], [160, 176], [176, 124], [214, 92], [262, 76], [316, 88], [352, 122], [402, 142], [470, 190], [R, 206], [R, 300], [96, 300]], { n: 22 }); mouth(268, 196, 42, 58, lit); };
  return { ...S, adullam, blade, david, deadLamp, ephod, field, mouth, rock, sword, tamarisk, tree, vine };
}

export const BEATS = [
  { at: '逃到亚杜兰的洞里', set: 'flee', dur: 7, p: {} },
  { at: '他父亲的全家听见了', set: 'kin', dur: 7, p: {} },
  { at: '所有困苦的人、欠债的人', set: 'four', dur: 8, p: {} },
  { at: '请让我的父亲和母亲出来', set: 'moab', dur: 8, p: {} },
  { at: '进了哈列的树林', set: 'wood', dur: 7, p: {} },
  { at: '坐在基比亚的柽柳树下', set: 'tamar', dur: 7, p: {} },
  { at: '会把田地和葡萄园给你们每一个人', set: 'grant', dur: 7.5, p: {} },
  { at: '立约的时候，没有人告诉我', set: 'pact', dur: 7.5, p: {} },
  { at: '多益站在扫罗的臣仆旁边', set: 'doeg', dur: 7, p: {} },
  { at: '又给了他食物', set: 'gave', dur: 7.5, p: {} },
  { at: '王就派人去召亚希米勒', set: 'come', dur: 7.5, p: {} },
  { at: '你给了他饼和剑', set: 'blame', dur: 7, p: {} },
  { at: '有谁像大卫这样忠心', set: 'loyal', dur: 7.5, p: {} },
  { at: '我今天才开始为他求问上帝吗', set: 'often', dur: 7.5, p: {} },
  { at: '你一定要死，你和你父亲的全家', set: 'doom', dur: 6.5, p: {} },
  { at: '不肯伸手去杀', set: 'refuse', dur: 7, p: {} },
  { at: '杀死了八十五个', set: 'out', dur: 9, p: {} },
  { at: '杀了祭司的城挪伯', set: 'nob', dur: 8, p: {} },
  { at: '名叫亚比亚他', set: 'escape', dur: 7, p: {} },
  { at: '就知道他一定会告诉扫罗', set: 'tell', dur: 7.5, p: {} },
  { at: '丧命，都是因为我', set: 'mine', dur: 7, p: {} },
  { at: '你在我这里是安全的', set: 'safe', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, rage, ring, seg, sky } = K;
  const S = outlaw(K), { above, adullam, blade, box, cam, crown, curve, david, day, deadLamp, ephod, fade, field, fire, folk, haze, hill, house, lamp, land, loaf, one, prints, quad, road, rock, saul, say, seat, shape, smoke, spear, sword, tamarisk, tree, village, vine } = S;
  const priest = (x, y, r, now, a = 1) => { one(x, y, PRIEST, r, a, now); lamp(x + r * 1.9, y + r * 1.5, now, a, r / 13); };
  const ahim = (x, y, now, r = 11, a = 1) => { haze(x, y, r * 6, r * 5, 0.5 * a, PRIEST); one(x, y, PRIEST, r, a, now); };
  const doeg = (x, y, r, now, a = 1) => { haze(x, y, r * 6, r * 5, 0.6 * a, DOEG); one(x, y, DOEG, r, a, now); };
  const jon = (x, y, r, now, a = 1) => one(x, y, JON, r, a, now);
  /** 扫罗坐在柽柳树下，手里拿着矛 */
  const throne = (x, y, k, now) => { tamarisk(x + 22 * k, y, k, now); seat(x, y + 6 * k, 0.95 * k); saul(x, y - 34 * k, 11 * k, now); spear(x - 24 * k, y + 8 * k, 78 * k, 1); };
  /** 祭司们的灯：八十五盏，散开站着 */
  const EIGHTY = (() => { const out = []; for (let n = 0; n < 85; n++) { const r = Math.floor(n / 17), c = n % 17; out.push([104 + c * 17.6 + (r % 2) * 8 + (RND[n + 500] - 0.5) * 7, 168 + r * 19 + (RND[n + 600] - 0.5) * 6]); } return out; })();
  return {
    flee({ now, s }) {
      sky(0.9); moon(70, 44, 1, 0); const t = ramp(s, 0.3, 6), P = curve([-60, 236], [60, 250], [170, 232], [266, 186]); adullam(now, 0); road((q) => P(q * 0.97), 26, 15, 0.8); prints(P, t, GOLD, 1.1, 0.05); const [x, y] = P(t); david(x, y - 5, lerp(10, 8, t), now); for (let n = 0; n < 5; n++) ell(-40 + n * 26, 216 + (n % 2) * 9, 9, 4), fill('#2c3050'), ink(EARTH, 0.7, 1);
    },
    kin({ now, s }) {
      sky(0.8); const t = ramp(s, 0.2, 6); cam(1.22, 262, 190, 196, () => { adullam(now, 0.4 + 0.5 * t); const P = curve([470, 150], [410, 150], [380, 236], [276, 200]); prints(P, t, JESSE, 0.9, 0.05); david(262, 182, 8, now); for (let n = 8; n >= 0; n--) { const q = cl(t * 1.42 - n * 0.055), [x, y] = P(q * (1 - n * 0.045)); const e = q * (n % 2 ? 1 : -1) * 5; if (n < 2) one(x, y - 4 + e, n ? MOTHER : JESSE, n ? 6.4 : 7.4, 1, now); else one(x, y - 3 + e, LAMP, 5, 1, now); } }); // 橙是父亲，浅桃是母亲，后面七个兄弟
    },
    four({ now, s }) {
      sky(0.85); const t = ramp(s, 0.2, 7); land(150); rock([[210, 178], [236, 118], [268, 92], [318, 82], [366, 104], [420, 118], [R, 136], [R, 190], [210, 190]], { n: 16 }); S.mouth(300, 180, 28, 42, 0.8); g.fillStyle = '#1a2342'; g.fillRect(L, 180, R - L, 200); for (let n = 0; n < 7; n++) seg(L, 186 + n * 12, R, 186 + n * 12, PALE, 0.12, 0.7);
      for (let n = 0; n < 400; n++) { const a = RND[n] * TAU, d = Math.sqrt(RND[n + 400]), c = n % 5, x1 = [70, 128, 196, 268, 338][c] + Math.cos(a) * 58 * d, y1 = [226, 214, 238, 226, 212][c] + Math.sin(a) * 22 * d, from = n % 3, k = ramp(s, RND[n + 800] * 3.6, 3 + RND[n + 800] * 4), x0 = from === 0 ? -140 - RND[n + 1200] * 200 : from === 1 ? 480 + RND[n + 1200] * 200 : 60 + RND[n + 1200] * 300, y0 = from === 2 ? 320 : 190 + RND[n + 1200] * 50; ell(lerp(x0, x1, k), lerp(y0, y1, k), 2.3, 2.3); fill(`rgba(${LAMP},0.95)`); } haze(200, 222, 210, 44, 0.5 * t, LAMP); david(lerp(298, 214, t), lerp(172, 178, t), 11, now);
    },
    moab({ now, s }) {
      const t = ramp(s, 0.4, 5), b = ramp(s, 5.2, 7.8); day(0.45); land(134, 1); g.fillStyle = '#23304f'; g.fillRect(L, 134, R - L, 300); // 左边是犹大的山寨，中间是死海，右边是摩押的高地
      path([[150, 184], [176, 178], [196, 186], [190, 202], [214, 218], [206, 236], [236, 262], [244, 310], [96, 310], [106, 268], [92, 246], [118, 226], [112, 206], [138, 200]]); g.closePath(); fill('#24527c'); ink(LAMP, 0.95, 1.4); for (let n = 0; n < 9; n++) { const y = 194 + n * 9, h = 26 + n * 4.4; seg(158 - h + Math.sin(now + n) * 3 + 6, y, 158 + h * 0.8 + Math.sin(now + n) * 3, y, LAMP, 0.35, 1); }
      rock([[-150, 262], [-120, 170], [-70, 120], [-20, 96], [30, 112], [58, 150], [76, 200], [84, 262]], { n: 12 }); rock([[256, 214], [276, 158], [310, 132], [360, 122], [430, 110], [R, 104], [R, 300], [262, 300]], { n: 16, seed: 20, c: '#33294a' }); house(350, 176, 0.8, now, { stair: 1 }); one(306, 164, MOAB, 9, 1, now); crown(306, 153, 1); const P = curve([44, 216], [100, 128], [210, 132], [286, 192]); prints(P, t, JESSE, 1, 0.05);
      const [x, y] = P(t), [u, v] = P(cl(t - 0.09)), [w, z] = P(cl(t - 0.17)), k = ramp(b, 0, 0.35); one(lerp(x, 330, k), lerp(y - 4, 184, k), JESSE, 7.5, 1, now); one(lerp(u, 346, k), lerp(v - 4, 190, k), MOTHER, 6.6, 1, now); if (b > 0) { const [p, q] = P(lerp(cl(t - 0.17), 0.06, b)); david(p, q - 4, 9, now); } else david(w, z - 4, 9, now);
    },
    wood({ now, s }) {
      sky(0.8); land(168); const t = ramp(s, 1.6, 6.4); rock([[-200, 250], [-150, 130], [-90, 88], [-20, 78], [34, 104], [58, 160], [84, 204], [96, 250]], { n: 14 }); for (let n = 0; n < 9; n++) tree(214 + n * 48, 196 + (n % 2) * 6, 0.86 + RND[n] * 0.2, now, 0.75); for (let n = 0; n < 44; n++) { const q = cl(t * 1.25 - RND[n + 40] * 0.28), x = lerp(20 + RND[n] * 80, 226 + RND[n + 90] * 176, q), y = lerp(226 + RND[n + 140] * 30, 206 + RND[n + 190] * 40, q); folk(x, y, 3.6); }
      const x = lerp(112, 286, t); david(x, 222, 10, now); prints((q) => [lerp(112, x - 8, q), 240], t, GOLD, 1.1, 0.08); one(64, 206, GAD, 9, 1, now); S.fade(1, () => { shape([[82, 226], [84, 200, 81, 184]]); ink(WOOD, 1, 2.4); }); say(64, 206, 0.15, now, GAD, 1 - ramp(s, 3, 4.4), 46, 20, 0.4); for (let n = 0; n < 6; n++) tree(232 + n * 62, 262 + (n % 2) * 5, 1.12, now, 1);
    },
    tamar({ now, s }) {
      day(0.3); land(170); hill(190, 176, 260, 236, '#1e2a4e'); throne(196, 216, 1.12, now); for (let n = 0; n < 14; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2), x = 196 + e * (62 + m * 21) + (e > 0 ? 6 : 0) + e * 190 * (1 - ramp(s, m * 0.12, 1.8 + m * 0.25)), y = 226 + (m % 3) * 11; folk(x, y, 5.6); spear(x + 9, y + 8, 38, 0.9); } const t = ramp(s, 2, 4.8), x = lerp(460, 262, t); prints((q) => [lerp(460, x + 8, q), 254], t, LAMP, 1, 0.07); one(x, 246, LAMP, 6.5, 1, now); say(x, 246, Math.PI + 0.5, now, LAMP, ramp(s, 3.4, 4.4), 42, 12, 0.4); if (s > 5) rage(196, 178, ramp(s, 5, 6.4)); // 有人跑来报信
    },
    grant({ now, s }) {
      day(0.25); land(166); const X = [112, 184, 256, 328]; saul(42, 196, 12, now); spear(20, 236, 82, 1); say(42, 196, 0.05, now, SAULC, 1, 50, 22, 0.35); const u = ramp(s, 4.6, 6.8); X.forEach((x, n) => { const a = ramp(s, 0.6 + n * 0.7, 1.7 + n * 0.7) * (1 - 0.82 * u); fade(a, () => { haze(x, 118, 46, 46, 0.7); field(x, 134, 31, now); vine(x, 104, 1.05, now); }); for (let q = 0; q < 3; q++) { ell(x, 158 + q * 14, 2 - q * 0.3, 2 - q * 0.3); fill(`rgba(${GOLD},${0.7 * a})`); } folk(x, 222, 8, 1); folk(x + 26, 238, 6, 0.9); }); // 田地和葡萄园只是他嘴里说的：亮了一下又暗掉
    },
    pact({ now, s }) {
      const u = ramp(s, 3.6, 6.4); sky(0.7); land(172); haze(122, 122, 130, 84, 0.8); hill(120, 140, 150, 176, '#20305a'); jon(lerp(90, 74, u), 128, 10, now); david(lerp(152, 194, u), lerp(128, 146, u), 10, now); fade((1 - u) * ramp(s, 0.4, 2), () => { shape([[96, 122], [121, 104, 146, 122]]); ink(GOLD, 1, 2.6); shape([[96, 134], [121, 150, 146, 134]]); ink(JON, 1, 2.6); }); // 两个人立了约；他以为大卫埋伏在石头后面
      fade(u, () => { rock([[206, 176], [212, 142], [232, 126], [254, 136], [264, 176]], { n: 5 }); blade(218, 142, 0.62, 0.9); }); saul(336, 212, 14, now); rage(336, 212, 0.9); spear(362, 248, 92, 1, 0.1); for (let n = 0; n < 9; n++) { const x = 60 + n * 26, y = 232 + (n % 2) * 13; folk(x - ramp(s, 1, 4) * 8, y, 6, 0.62); } say(336, 212, Math.PI, now, SAULC, 1, 80, 26, 0.3);
    },
    doeg({ now, s }) {
      day(0.2); land(178); const t = ramp(s, 0.4, 2.6), k = ramp(s, 2.6, 5); throne(70, 226, 0.92, now); for (let n = 0; n < 9; n++) { const x = 232 + (n % 5) * 34 + (n > 4 ? 14 : 0), y = 206 + Math.floor(n / 5) * 20; if (n !== 2) folk(x, y, 6, 0.8); } const x = lerp(300, 176, t), y = lerp(206, 236, t); prints((q) => [lerp(300, x + 10, q), lerp(222, 250, q)], t, DOEG, 1.1, 0.1); doeg(x, y, 11, now); say(x, y, Math.PI + 0.25, now, DOEG, t, 40, 20, 0.4);
      fade(k, () => { haze(270, 96, 130, 76, 0.75); village(306, 134, 0.52, 0.9, now, 3); const q = ramp(s, 3.8, 6.6), dx = lerp(168, 236, q); prints((v) => [lerp(168, dx - 6, v), 132], 1, GOLD, 0.9, 0.12); david(dx, 122, 8, now); ahim(262, 122, now, 7.5); }); // 他说的：大卫走进挪伯
    },
    gave({ now, s }) {
      S.room(now, { FY: 214 }); const t = ramp(s, 0.6, 3), k = ramp(s, 3, 6); lamp(196, 74, now, 1, 1.4); ephod(334, 92, 1.2, 0, 1); seg(300, 88, 368, 88, WOOD, 1, 3.4); ahim(264, 176, now, 13); david(96, 176, 13, now); // 祭司站在以弗得前面
      for (let n = 0; n < 5; n++) { const q = ramp(t, n * 0.12, 0.5 + n * 0.12), x = lerp(250, 78 + (n % 3) * 26 + (n > 2 ? 13 : 0), q), y = lerp(196, 240 - (n > 2 ? 11 : 0), q) - Math.sin(Math.PI * q) * 40; loaf(x, y, 15); } const x = lerp(300, 150, k), y = lerp(214, 226, k) - Math.sin(Math.PI * k) * 30; at(x, y, lerp(0.35, -0.42, k), () => sword(0, 0, 2)); above(200, 0.5 + 0.3 * Math.sin(now), now, -110);
    },
    come({ now, s }) {
      sky(0.85); land(150); village(376, 158, 0.44, 0.9, now, 5); const P = curve([370, 172], [330, 230], [230, 206], [146, 236]); road((q) => P(q), 10, 34, 0.9); throne(56, 232, 0.92, now); const t = ramp(s, 0.2, 7); for (let n = 34; n >= 0; n--) { const q = t * 1.16 - n * 0.031; if (q < 0.01) continue; const c = cl(q), [x, y] = P(c * (1 - n * 0.006)); const k = lerp(0.42, 1, c); if (n) priest(x + (RND[n] - 0.5) * 30 * k, y - 6 + (RND[n + 30] - 0.5) * 24 * k, 5.2 * k, now); } const [ax, ay] = P(cl(t * 1.16)); ahim(ax - 6, ay - 8, now, lerp(5, 10, cl(t * 1.16))); // 一长串灯从挪伯过来
    },
    blame({ now, s }) {
      sky(0.6); land(186); saul(62, 206, 14, now); rage(62, 206, 0.8); at(92, 226, ramp(s, 0.2, 1.4) * 1.36, () => spear(0, 0, 92, 1)); ahim(318, 208, now, 13); for (let n = 0; n < 10; n++) priest(350 + (n % 4) * 22, 214 + Math.floor(n / 4) * 15, 5, now, 0.85); const A = (n) => ramp(s, 1.2 + n * 1.4, 2.4 + n * 1.4); // 三样罪名，一样一样摆出来
      fade(A(0), () => { haze(104, 100, 54, 44, 0.7); for (let n = 0; n < 5; n++) loaf(86 + (n % 3) * 20 + (n > 2 ? 10 : 0), 112 - (n > 2 ? 11 : 0), 12); }); fade(A(1), () => { haze(200, 98, 54, 50, 0.7, IRON); sword(200, 118, 1.3, 0.5); }); fade(A(2), () => { haze(300, 92, 54, 50, 0.9); ephod(300, 68, 1.05, 0, 1); });
    },
    loyal({ now, s }) {
      day(0.4); land(168); house(98, 214, 1.4, now, { stair: -1, up: 1 }); saul(98, 186, 9, now, {}); const P = (q) => [190 + Math.sin(q * Math.PI) * 190, 208 + Math.sin(q * TAU) * 18], t = ramp(s, 0.2, 5.6); road((q) => [lerp(176, 420, q), 216], 34, 26, 0.7); const [x, y] = P(t); for (let n = 1; n < 13; n++) { const [u, v] = P(cl(t - n * 0.022)); folk(u + (RND[n] - 0.5) * 16, v + 8 + (RND[n + 20] - 0.5) * 16, 4.4); } david(x, y, 11, now); prints(P, t, GOLD, 1.1, 0.04); const k = ramp(s, 5, 7); fade(k, () => { one(164, 200, '248,190,206', 7, 1, now); haze(180, 204, 60, 44, 0.8); }); // 出去打仗又回来，回到王家里；旁边是他的妻子，王的女儿
    },
    often({ now, s }) {
      day(0.2); land(160); const hx = 268; house(hx, 210, 1.5, now, { stair: 1 }); ahim(hx, 196, now, 9); above(hx, 0.8, now, -80); for (let n = 0; n < 4; n++) { const a = ramp(s, 0.2 + n * 1.5, 1.7 + n * 1.5), y = 216 + n * 14; if (a <= 0) continue; const x = lerp(-10, 214 - n * 26, a); prints((q) => [lerp(-30, x - 9, q), y + 8], 1, GOLD, 1, 0.055); david(x, y, 7 + n, now, n === 3 || a < 1 ? 1 : 0.62); } // 一次又一次，都是从这条路来求问
    },
    doom({ now, s }) {
      sky(0.45); land(180); const t = ramp(s, 0.6, 3), k = ramp(s, 2.4, 6); for (let n = 0; n < 26; n++) { const x = 262 + (n % 7) * 24 + RND[n] * 9, y = 196 + Math.floor(n / 7) * 17; priest(x, y, 5, now, 1 - 0.5 * k); } quad([[78, 236], [120, 190], [120 + 420 * k, 176], [120 + 420 * k, 290]], `rgba(4,6,16,${0.62 * k})`); tamarisk(40, 226, 1, now); saul(74, 196, 15, now); rage(74, 196, 1); ahim(226, 206, now, 12, 1 - 0.35 * k); at(98, 214, lerp(-0.25, 1.52, t), () => spear(0, 0, 96, 1)); // 矛放平了，影子盖到所有的灯上
    },
    refuse({ now, s }) {
      sky(0.6); land(166); const t = ramp(s, 1, 3.6), u = ramp(s, 3.4, 6.4); for (let n = 0; n < 24; n++) priest(286 + (n % 6) * 24 + RND[n] * 8, 184 + Math.floor(n / 6) * 18, 5, now); ahim(262, 212, now, 11); saul(28, 194, 13, now); say(28, 194, 0.1, now, SAULC, 1 - t, 60, 22, 0.4); for (let n = 0; n < 8; n++) { const x = 176 - (n % 2) * 26 - u * (26 + (n % 3) * 7), y = 176 + n * 10.4; at(lerp(x + 11, 176 + (n % 3) * 9, t), lerp(y + 10, 186 + n * 9.6, t), lerp(0.2, [1.4, -1.75, 1.9, -1.3, 1.62, -1.62, 1.2, -1.95][n], t), () => spear(0, n % 2 ? 0 : 20 * t, 50, 1)); one(x, y, LAMP, 7, 1, now); if (u > 0.05) for (const d of [12, 21]) { ell(x + d, y + 11, 2.2, 1.3); fill(`rgba(${LAMP},${0.6 * u})`); } } // 矛都放倒在地上，人往后退
    },
    out({ now, s }) {
      sky(0.4); land(150); const T = ramp(s, 0.8, 8) * 88, dx = lerp(60, 420, cl(T / 88)); EIGHTY.map((p, n) => [p, n]).forEach(([[x, y], n]) => { const at0 = ((x - 90) / 310) * 78 + RND[n + 700] * 8, d = cl((T - at0) / 6); if (d < 1) { light(x, y - 5, 3.6, PRIEST, 1 - d); lamp(x, y + 2, now, 1 - d, 0.42); } if (d > 0) { deadLamp(x, y + 2, 0.5, now, n % 6 === 2 ? d : 0); if ([3, 9, 14, 35, 40, 46, 71, 77, 83].includes(n)) ephod(x - 4, lerp(y - 38, y - 18, d), 0.66, 0.2 + d * (n % 2 ? 1 : -1.1), 0, d); } }); if (T < 87) doeg(dx, 206 + Math.sin(T * 0.25) * 34, 10, now, 1 - cl((T - 80) / 7)); // 灯一盏盏灭，以弗得落在地上
    },
    nob({ now, s }) {
      sky(0.4); land(170); const t = ramp(s, 0.6, 6.4); cam(1, 200, 210, 210, () => { village(200, 212, 1.05, 0.95 * (1 - t), now, 0.37); for (const [x, y, n] of [[88, 190, 0], [146, 156, 1], [208, 126, 2], [266, 168, 3], [318, 196, 4]]) smoke(x, y, 130, now + n, 0.95 * ramp(s, 1 + n * 0.8, 3 + n * 0.8), 1.3); }); for (const e of [-1, 1]) for (let r = 0; r < 2; r++) for (let n = 0; n < 9 - r; n++) { const x = 200 + e * (92 + r * 5 + n * 11 + RND[n + r * 9] * 4), y = 246 - r * 7; ell(x, y, 6.4, 4.2, RND[n] - 0.5); fill('#46506c'); ink(STONE, 0.85, 1); } haze(200, 150, 230, 110, 0.5 * t, '120,96,110'); // 羊圈空了
    },
    escape({ now, s }) {
      sky(1); moon(326, 48, 1, 0); land(158); village(44, 170, 0.4, 0, now, 5); for (const [x, y] of [[16, 150], [44, 136], [74, 154]]) smoke(x, y, 90, now + x, 0.9, 1); const P = curve([60, 178], [130, 250], [220, 176], [336, 240]), t = ramp(s, 0.2, 6.4); for (const [x, y, k] of [[150, 186, 0.5], [250, 180, 0.5], [386, 206, 0.8]]) tree(x, y, k, now); road(P, 8, 22, 0.7); prints(P, t, ABIATHAR, 1.1, 0.04); const [x, y] = P(t), k = lerp(0.5, 1, t); ephod(x + 24 * k, y - 38 * k, 1.05 * k, 0.12, 1); haze(x, y - 8, 60 * k, 50 * k, 0.7, ABIATHAR); one(x, y - 9 * k, ABIATHAR, 10 * k, 1, now); // 手里抱着大祭司的以弗得
    },
    tell({ now, s }) {
      sky(0.9); land(176); for (const [x, k] of [[-60, 1], [14, 1.15], [392, 1.15], [450, 1]]) tree(x, 214, k, now); const t = ramp(s, 0.2, 2.4), k = ramp(s, 2.8, 5.4); fire(200, 246, 0.9, now); david(256, 214, 12, now); const x = lerp(-10, 138, t); prints((q) => [lerp(-20, x - 10, q), 232], 1, ABIATHAR, 1, 0.1); one(x, 214, ABIATHAR, 10.5, 1, now); ephod(x - 30, 196, 0.95, -0.12, 1); say(x, 214, 0, now, ABIATHAR, t * (1 - k), 50, 18, 0.4);
      fade(k, () => { haze(200, 96, 130, 74, 0.75); house(206, 128, 1.05, now, { stair: 0 }); david(152, 120, 6.5, now); ahim(180, 120, now, 6.5); doeg(lerp(300, 276, k), 118, 9, now); for (let n = 0; n < 7; n++) { ell(262 - n * 11, 118 - Math.sin((n / 6) * Math.PI) * 5, 1.4, 1.4); fill(`rgba(${DOEG},0.8)`); } }); // 他想起那一天：多益就在旁边看着
    },
    mine({ now, s }) {
      sky(0.5); land(160); const t = ramp(s, 0.4, 5); for (let n = 0; n < 85; n++) { const r = Math.floor(n / 17), c = n % 17, x = 28 + c * 21.6 + (r % 2) * 10 + (RND[n + 500] - 0.5) * 8, y = 176 + r * 13 + (RND[n + 600] - 0.5) * 4, a = ramp(s, 0.2 + (n % 17) * 0.13, 1.4 + (n % 17) * 0.13); if (Math.hypot(x - 200, (y - 224) * 1.6) < 46) continue; fade(a, () => deadLamp(x, y, 0.56, now, n % 9 === 4 ? 0.9 : 0)); } david(200, lerp(200, 228, t), 12, now, lerp(1, 0.62, t)); for (let n = 0; n < 4; n++) { const q = (now * 0.3 + n / 4) % 1; ell(200 + (n % 2 ? 7 : -7), lerp(232, 252, q), 1.8, 2.5); fill(`rgba(${LAMP},${0.9 * t * Math.sin(Math.PI * q)})`); }
    },
    safe({ now, s }) {
      sky(0.9); const t = ramp(s, 0.4, 3), k = ramp(s, 2.4, 6); land(156); rock([[104, 196], [126, 130], [168, 96], [222, 84], [276, 104], [306, 150], [320, 196]], { n: 10 }); S.mouth(206, 196, 50, 66, 0.9); g.fillStyle = '#1a2342'; g.fillRect(L, 196, R - L, 200); david(222, 196, 13, now); one(lerp(60, 182, t), lerp(226, 198, t), ABIATHAR, 11, 1, now); prints((q) => [lerp(40, lerp(60, 172, t), q), lerp(244, 216, q * t)], 1, ABIATHAR, 1, 0.1); for (let n = 0; n < 34; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2), up = m < 5, x1 = up ? 210 + e * (18 + m * 23) : 200 + e * (10 + (m - 5) * 14.5 + RND[n] * 6), y1 = up ? 84 + [2, 6, 22, 62, 100][m] : 226 + RND[n + 20] * 24, x = lerp(x1 + e * 190, x1, k); folk(x, y1, 5); if (m % 2 || up) spear(x + e * 7, y1 + 8, 36, 0.95, e * 0.12); } haze(-40, 150, 110, 60, 0.8, SAULC); // 大卫的人围成一圈，矛朝外
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
