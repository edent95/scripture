// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 12 章故事版的画面：上帝叫亚伯兰离开、动身、在迦南一站一站地走、饥荒下埃及、撒莱进了法老的宫、送走。
// 光的颜色（第 12 章起，后面的章从这里拿）：亚伯兰 / 亚伯拉罕 金，带一圈光圈（ABRAM）；撒莱 / 撒拉 淡粉（SARAI）；罗得 青（LOT）；
// 法老 紫，戴埃及王的条纹头巾（PHARAOH）；埃及人 暗一点的青（EGYPT），和罗得分得开；迦南人 陶橙（CANAAN，同第 9、10 章的含）。
// 方向：迦南和埃及在左边（西南），哈兰在右边；去埃及往左走，离开埃及往右走。上帝只画一团没有边的金光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { HAM as CANAAN, JAPH, RND, SHEM } from './genesis-9.js';
import { BRICK, tongues } from '../genesis-10.js';

export const ABRAM = GOLD, SARAI = '250,206,218', LOT = '112,214,214', PHARAOH = '178,124,236', EGYPT = '52,142,160';
export { CANAAN };
const RED = '232,92,82', SANDC = '226,196,140', STONE = '206,196,190';

/** 亚伯兰一家用的画法：各种光、骆驼、石坛、大橡树、行走的队伍。后面的章可以直接拿 */
/**
 * 埃及的建筑，第 12、39–50 章共用：中王国前后的样子。P 是带 box、quad、fade、glow 的那一套。
 * column 平顶的纸草束柱（几根茎捆成一束，花苞收着口，上面一块方板）；hall 大殿；pylon 没有刻字的门墙；crown 红白双冠，(x, y) 是冠底正中；cresset 矮陶灯
 */
export const egyptian = (K, { box, fade, glow, quad, tongue }) => {
  const { g, at, ell, fill, ink, path, seg } = K, G = GOLD, TEALC = '110,190,190';
  const column = (x, y, h, w, a = 1) => fade(a, () => { const t = y - h, c = h * 0.2, n0 = t + c + 13, S = () => { g.beginPath(); g.moveTo(x - w * 0.36, y); g.bezierCurveTo(x - w * 0.56, y - h * 0.12, x - w * 0.46, n0 + h * 0.2, x - w * 0.36, t + c); g.lineTo(x + w * 0.36, t + c); g.bezierCurveTo(x + w * 0.46, n0 + h * 0.2, x + w * 0.56, y - h * 0.12, x + w * 0.36, y); g.closePath(); }; S(); fill('#2b3154'); ink(G, 0.95, 1.3); for (const n of [-0.2, 0, 0.2]) seg(x + n * w * 1.1, y - 3, x + n * w * 0.9, t + c, G, 0.42, 0.9);
    const C = () => { g.beginPath(); g.moveTo(x - w * 0.37, t + c); g.bezierCurveTo(x - w * 0.62, t + c * 0.72, x - w * 0.5, t + c * 0.4, x - w * 0.36, t + 4); g.lineTo(x + w * 0.36, t + 4); g.bezierCurveTo(x + w * 0.5, t + c * 0.4, x + w * 0.62, t + c * 0.72, x + w * 0.37, t + c); g.closePath(); }; C(); fill('#2a4a5a'); ink(G, 1, 1.3); for (const n of [-0.2, 0, 0.2]) seg(x + n * w * 1.25, t + c, x + n * w * 0.9, t + 5, '150,214,204', 0.65, 0.9);
    for (let n = 0; n < 4; n++) seg(x - w * 0.38, t + c + 1 + n * 3, x + w * 0.38, t + c + 1 + n * 3, n % 2 ? TEALC : G, 0.9, 1.4); box(x - w * 0.48, t - 4, w * 0.96, 8, '#33385c', G, 1, 1.1); box(x - w * 0.62, y - 2, w * 1.24, 4, '#33385c', G, 0.95, 1.1); });
  const hall = (now, { base = 204, top = 40, w = 30, shift = 0, lit = 1 } = {}) => {
    g.fillStyle = '#10152c'; g.fillRect(L - 300, -400, R - L + 600, 1100); glow(200, base - 60, 300, 0.22 * lit); for (let r = 0; r < 5; r++) { seg(L, 74 + r * 26, R, 74 + r * 26, GOLD, 0.13, 0.8); for (let x = L + (r % 2) * 32; x < R; x += 64) seg(x, 74 + r * 26, x, Math.min(base - 4, 100 + r * 26), GOLD, 0.1, 0.8); }
    g.fillStyle = '#25223a'; g.fillRect(L - 300, base - 4, R - L + 600, 700); seg(L, base - 4, R, base - 4, GOLD, 0.7, 1.2); for (let n = 1; n < 7; n++) seg(L, base - 4 + n * n * 3.2, R, base - 4 + n * n * 3.2, GOLD, 0.2, 0.7); for (let n = -20; n <= 20; n++) seg(200 + n * 26, base - 4, 200 + n * 60, base + 120, GOLD, 0.17, 0.7);
    for (let n = -8; n < 8; n++) column(242 + n * 84 + shift, base, base - top, w); box(L - 300, top - 20, R - L + 600, 17, '#33385c', GOLD, 0.95, 1.3); for (let x = L; x < R; x += 9) seg(x, top - 18, x, top - 5, (Math.round((x - L) / 9) % 3) ? GOLD : TEALC, 0.5, 1.6); g.fillStyle = '#0a0e1e'; g.fillRect(L - 300, -400, R - L + 600, top + 380);
  };
  /** 门墙：两座素面的斜墙，只看得出一层层的石缝，中间一个门洞。原点在门槛；door 0 只有洞，1 关着，2 开着 */
  const pylon = (x, y, k, door = 0) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { const c = e * 78; quad([[c - 50, 0], [c - 40, -142], [c + 40, -142], [c + 50, 0]], '#262c4c', GOLD, 1, 1.6); quad([[c - 45, -142], [c - 48, -152], [c + 48, -152], [c + 45, -142]], '#33385c', GOLD, 1, 1.3); for (let r = 1; r < 10; r++) { const v = -142 + r * 14.2, w = 40 + r; seg(c - w, v, c + w, v, GOLD, 0.26, 0.7); for (let q = -w + 10 + (r % 2) * 12; q < w - 4; q += 24) seg(c + q, v, c + q, v + 14.2, GOLD, 0.17, 0.7); } }
    box(-25, -106, 50, 106, '#080c18', GOLD, 1, 1.5); box(-31, -115, 62, 9, '#33385c', GOLD, 1, 1.2);
    if (door) for (const e of [-1, 1]) { const w = 25 * lerp(1, 0.2, door - 1); quad([[e * 25, -106], [e * (25 - w), -106 + (25 - w) * 0.25], [e * (25 - w), (25 - w) * 0.25], [e * 25, 0]], '#4a3626', GOLD, 1, 1.2); for (let n = 1; n < 4; n++) seg(e * (25 - (w * n) / 4), -104, e * (25 - (w * n) / 4), 0, GOLD, 0.4, 0.7); } });
  const crown = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k * 0.88, k * 0.88); g.beginPath(); g.moveTo(-6, -9); g.bezierCurveTo(-6.4, -15, -2.8, -17, -2.6, -20.4); g.bezierCurveTo(-2.4, -23.4, 2, -23.4, 2.2, -20.4); g.bezierCurveTo(2.4, -17, 5.6, -15, 5.2, -9); g.closePath(); fill('#e6e2d4'); ink('255,252,240', 1, 0.9); path([[-8, 0], [-10.4, -11], [6.8, -10], [8.6, -21], [11.6, -21], [8.4, 0]]); g.closePath(); fill('#a63a30'); ink('255,206,150', 1, 1); seg(-8.3, -1.4, 8.6, -1.4, GOLD, 1, 1.5); });
  /** 矮陶灯：一只粗陶碗，底下一个矮圈，搁在地上、桌上都行。(x, y) 是底 */
  const cresset = (x, y, k, now, a = 1) => at(x, y, 0, () => { g.scale(k, k); if (a > 0.02) glow(0, -20, 64, 0.55 * a, GOLD); path([[-7, 0], [-5, -6], [5, -6], [7, 0]]); g.closePath(); fill('#6a4630'); ink('214,170,126', 1, 1.1); path([[-14, -15]]); g.quadraticCurveTo(-11, -5, 0, -5); g.quadraticCurveTo(11, -5, 14, -15); g.closePath(); fill('#7d5238'); ink('230,186,140', 1, 1.2); ell(0, -15, 14, 2.8); fill('#2a1a16'); ink('230,186,140', 1, 0.9); if (a > 0.02) tongue(5, -15, (15 + Math.sin(now * 8)) * cl(a, 0.25), 5, now * 4, 1); });
  return { column, crown, cresset, hall, pylon };
};

export const house12 = (K) => {
  const { g, at, bale, ell, fill, ink, light, path, ring, seg } = K, T = tongues(K), Y = egyptian(K, T), { box, donkey, haze, longTent, person, quad, see, shape, sheep, son, tongue } = T;
  const abram = (x, y, now, r = 5.8, a = 1) => person(x, y, now, a, r, 0.8), sarai = (x, y, now, r = 5, a = 1) => son(x, y, SARAI, now, r, a), lot = (x, y, now, r = 4.4, a = 1) => son(x, y, LOT, now, r, a);
  const egypt = (x, y, r = 3.4, a = 1) => { light(x, y, r, EGYPT, a); };
  /** 法老：紫光，上面一顶红白双冠 */
  const pharaoh = (x, y, k = 1, a = 1) => see(a, () => { light(x - 5 * k, y, 6.4 * k, PHARAOH, 1); Y.crown(x + 11 * k, y + 6 * k, k * 0.86); });
  /** 骆驼：朝右，dir -1 朝左 */
  const camel = (x, y, k, t, load = 1, dir = 1) => at(x, y, 0, () => { g.scale(k * dir, k); const E = '236,206,156'; for (const [lx, ph] of [[-20, 0], [-14, 2.4], [14, 3.4], [20, 0.9]]) { const w = t ? Math.sin(t + ph) * 5 : 0; path([[lx, -30], [lx + w * 0.4, -15], [lx + w, 0]]); ink(E, 1, 4); path([[lx, -30], [lx + w * 0.4, -15], [lx + w, -1]]); ink('106,82,56', 1, 2); } shape([[-28, -40], [-22, -46, -12, -46], [-6, -66, 0, -66], [7, -64, 11, -46], [20, -44, 25, -36], [32, -32, 36, -46], [38, -60, 44, -68], [50, -72, 60, -65], [62, -60, 56, -59], [48, -59, 46, -52], [45, -28, 28, -25], [0, -22, -20, -27], [-32, -30, -28, -40]]); g.closePath(); fill('#6a5238'); ink(E, 1, 1.4); seg(-28, -38, -33, -22, E, 1, 1.4); ell(51, -65, 1.2, 1.2); fill('#0a1022'); if (load) { bale(-8, -34, 17, 15, 1); bale(8, -32, 15, 14, 1); } });
  const SB = [[-34, 0, 24, 15], [-9, 0, 22, 14], [14, 0, 24, 16], [36, 0, 18, 13], [-28, -15, 22, 13], [-4, -14, 26, 14], [22, -15, 24, 13], [-18, -28, 26, 12], [10, -28, 26, 12]];
  /** 石坛：没有凿过的石头垒的矮台。k 垒了几成，fire 火；底边中间在 (x, y) */
  const altar = (x, y, z, k, now = 0, fire = 0) => at(x, y, 0, () => { g.scale(z, z); SB.forEach(([a, b, w, h], n) => { const e = ease(cl(k * SB.length - n)); if (e <= 0.01) return; see(cl(e * 2), () => { const q = b - (1 - e) * 34; shape([[a - w / 2, q], [a - w * 0.56, q - h * 0.6, a - w * 0.3, q - h], [a + w * 0.1, q - h * 1.12, a + w * 0.38, q - h * 0.9], [a + w * 0.58, q - h * 0.5, a + w / 2, q]]); g.closePath(); fill(['#4a4458', '#54495a', '#403d54'][n % 3]); ink(STONE, 1, 1.3); }); }); if (fire > 0.01) { for (const e of [-1, 0, 1]) seg(-20 + e * 3, -42 - e, 20 + e * 3, -41 + e, '150,110,70', fire, 3); for (const e of [-10, 0, 10]) tongue(e, -41, (26 - Math.abs(e) * 0.8) * fire, 9, now * 4 + e, fire); } });
  /** 往上走的烟 */
  const smoke = (x, y, h, now, a = 1, w = 12) => { if (a <= 0.01) return; for (let n = -1; n <= 1; n++) { const P = []; for (let q = 0; q <= 1.001; q += 0.06) P.push([x + n * 3 + Math.sin(q * 6 - now * 0.9 + n) * (1 + q * w), y - q * h]); path(P); ink(LAMP, 0.42 * a, 1.5); } };
  /** 大橡树：粗干、几大团树冠 */
  const oak = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); shape([[-15, 0], [-8, -14, -9, -44], [-26, -62], [-20, -66], [-4, -54], [0, -72], [6, -54], [24, -68], [29, -63], [10, -44], [8, -14, 17, 0]]); g.closePath(); fill('#5a4432'); ink('196,152,104', 1, 1.4); for (const e of [-3, 3]) seg(e, -4, e * 0.8, -42, '196,152,104', 0.5, 0.9); const C = [[-40, -70, 26, 17], [38, -72, 28, 18], [-20, -90, 27, 18], [20, -94, 28, 19], [0, -78, 28, 16], [-2, -108, 22, 14]]; for (const [a, b, u, v] of C) { const w = Math.sin(now * 0.6 + a) * 1.2; ell(a + w, b, u, v); fill('#24504a'); ink('118,190,150', 0.9, 1.2); } for (const [a, b, u, v] of C) for (let n = 0; n < 9; n++) { const t = n * 2.4; ell(a + Math.cos(t) * u * 0.62, b + Math.sin(t) * v * 0.6, 2, 1.2, t); fill('rgba(150,214,170,0.55)'); } });
  /** 一家人走路的队伍。领头在 (x, y)，d 走的方向（-1 往左），go 脚步，full 人口和牲口多少 */
  const caravan = (x, y, now, go, d = -1, { wife = 1, nephew = 1, z = 1, camels = 0, n = 12 } = {}) => { const b = -d; for (let i = 0; i < n; i++) light(x + b * z * (100 + i * 13 + RND[i] * 9), y + (RND[i + 20] - 0.3) * 20 * z, (1.9 + RND[i + 40]) * z, i % 3 ? SHEM : CANAAN, 0.95); donkey(x + b * 118 * z, y + 9 * z, 0.54 * z, go, 1, d); donkey(x + b * 164 * z, y + 12 * z, 0.5 * z, go && go + 1, 1, d); for (let i = 0; i < camels; i++) camel(x + b * (214 + i * 50) * z, y + 10 * z, 0.52 * z, go && go + i, 1, d); for (const [q, e] of [[camels ? 330 : 206, 4], [camels ? 350 : 226, 11], [camels ? 372 : 246, 2]]) at(x + b * q * z, y + (e + 4) * z, 0, () => { g.scale(d, 1); sheep(0, 0, 0.46 * z, go); }); if (nephew) lot(x + b * 72 * z, y + 4 * z, now, 4.6 * z); if (wife) sarai(x + b * 38 * z, y - 2 * z, now, 5.2 * z); abram(x, y, now, 6 * z); };
  return { ...T, ...Y, abram, altar, camel, caravan, egypt, lot, oak, pharaoh, sarai, smoke };
};

export const BEATS = [
  { at: '你要离开你的本地', set: 'call', dur: 8, p: { on: 1 } },
  { at: '使你成为一个大国', set: 'nation', dur: 7.5, p: { on: 1 } },
  { at: '赐福给你的人', set: 'bless', dur: 7.5, p: { on: 1 } },
  { at: '地上所有的宗族', set: 'world', dur: 7, p: { on: 1 } },
  { at: '七十五岁', set: 'go', dur: 7.5, p: { on: 1 } },
  { at: '带着妻子撒莱和侄子罗得', set: 'kin', dur: 8, p: { on: 1 } },
  { at: '他们就到了迦南地', set: 'canaan', dur: 7, p: { on: 1 } },
  { at: '到了摩利橡树那里', set: 'oak', dur: 7.5, p: { on: 1 } },
  { at: '我要把这地给你的后代', set: 'give', dur: 7.5, p: { on: 1 } },
  { at: '亚伯兰就在那里给耶和华筑了', set: 'altar', dur: 7.5, p: { on: 1 } },
  { at: '西边是伯特利', set: 'ridge', dur: 7, p: { on: 1 } },
  { at: '呼求耶和华的名', set: 'ridge', dur: 7.5, p: { on: 1, call: 1 } },
  { at: '又一站一站地往南地迁移', set: 'stages', dur: 8, p: { on: 1 } },
  { at: '那地闹饥荒', set: 'famine', dur: 7.5, p: { on: 1 } },
  { at: '亚伯兰就下到埃及去', set: 'nile', dur: 8, p: { on: 1 } },
  { at: '就会杀了我', set: 'fear', dur: 8, p: { on: 1 } },
  { at: '请你说你是我的妹妹', set: 'sister', dur: 7.5, p: { on: 1 } },
  { at: '在法老面前夸她', set: 'praise', dur: 7.5, p: { on: 1 } },
  { at: '就被带进了法老的宫里', set: 'gate', dur: 7.5, p: { on: 1 } },
  { at: '厚待亚伯兰', set: 'gifts', dur: 8, p: { on: 1 } },
  { at: '降下大灾祸', set: 'plague', dur: 7.5, p: { on: 1 } },
  { at: '你对我做的这是什么事', set: 'ask', dur: 7.5, p: { on: 1 } },
  { at: '带上她走吧', set: 'ask', dur: 7.5, p: { on: 1, back: 1 } },
  { at: '都送走了', set: 'away', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.ridge = { on: 0, call: 0 }; START.ask = { on: 0, back: 0 };

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, moon, palm, path, ring, seg, sky } = K, H = house12(K);
  const { abram, altar, along, bend, box, camel, caravan, day, donkey, earth, egypt, field, glory, glow, gone, hall, haze, hut, longTent, lot, nile, oak, papyrus, pharaoh, plant, pot, pylon, pyramid, quad, reedBoat, reeds, river, room, sarai, see, shape, sheep, shrub, silo, smoke, son, sun, talk, tent, throne, tongue, trail, village } = H;
  const arcs = (x, y, now, c, a, reach, dir = -Math.PI / 2, wide = 0.7) => talk(x, y, 0, now, c, a, reach, dir, wide);
  /** 一道道山梁 */
  const range = (y, S, c, line = LAMP, a = 0.8) => { for (const [x, w, h] of S) { shape([[x - w / 2, y + 2], [x - w * 0.22, y - h * 0.94, x, y - h], [x + w * 0.24, y - h * 0.9, x + w / 2, y + 2]]); g.closePath(); fill(c); ink(line, a, 1.1); } };
  const road = (P, w = 8) => { for (const d of [-1, 1]) { shape(P.map(([x, y, u, v]) => (u === undefined ? [x, y + d * w] : [x, y + d * w, u, v + d * w]))); ink(BRICK, 0.6, 1.1); } };
  const spear = (x, y, h, a = 1) => see(a, () => { seg(x, y, x, y - h, '170,130,90', 1, 2.2); path([[x - 3.6, y - h], [x, y - h - 13], [x + 3.6, y - h]]); g.closePath(); fill('#c9864e'); ink('250,206,150', 1, 1); });

  return {
    call({ now, p }) {
      // 哈兰城外，父亲家的房子和帐篷在右边。上帝的光在上面；亚伯兰从门口走出几步，前面一条路一点点亮起来，通到左边看不清的天边
      const k = p.on; sky(1); hills(150, L, R, 1); earth(154, '#2d2b3a', BRICK, 0.55); village(330, 178, 1, 5, 60); village(500, 184, 1, 5, 90); H.home(320, 226, 0.92, { lit: 0.9 }); longTent(236, 200, 0.7, 0.9); haze(10, 156, 110 * k, 46 * k, k); glory(150, 46, ramp(k, 0, 0.3), now, 58); H.say(154, 84, 1.1, now, '255,232,176', 1, 100, 24, 0.4);
      const F = along([[256, 238], [180, 246], [96, 226], [70, 194], [14, 158]]); road([[262, 240], [180, 254], [110, 232], [70, 208], [20, 160]], 6); trail(F, ramp(k, 0.25, 1), GOLD, 1, 22, 1.7); const [x, y] = F(ease(k) * 0.18); for (const [a, b] of [[290, 240], [342, 240], [308, 248]]) light(a, b, 3.2, SHEM, 0.9); abram(x, y - 2, now, 6.6);
    },
    nation({ now, p }) {
      // 他身边一个孩子也没有，只有他和撒莱。上帝的话说到的是以后：从他这里一圈圈空心的小光往外排开，越来越多，排满了地
      const k = p.on, f = 24 + ease(k) * 420; sky(1); hills(134, L, R, 1); earth(136, '#28293c', PALE, 0.5); glory(200, 30, 1, now, 52); haze(200, 206, 60 + f * 0.5, 40 + f * 0.16, 0.7);
      for (let m = 1; m < 9; m++) for (let n = 0; n < m * 9; n++) { const t = (n / (m * 9)) * TAU + m * 0.4, d = 20 + m * 36, x = 200 + Math.cos(t) * d, y = 206 + Math.sin(t) * d * 0.34; if (y < 144 || y > 286) continue; const a = cl((f - d) / 34); if (a <= 0.01) continue; const r = lerp(1.6, 3.2, cl((y - 140) / 120)); ring(x, y, r + 1.4, GOLD, 0.95 * a, 1.2); light(x, y, r * 0.55, GOLD, 0.35 * a); if (n % 7 === 0) tent(x + 12, y + 3, 0.6 * a * (r / 2.4), 0.7); }
      sarai(222, 210, now, 5); abram(196, 206, now, 7.4);
    },
    bless({ now, p }) {
      // 左边的人向他摆出饼和水，上帝的光也落到他们身上，变亮；右边的人朝他扔石头，自己的火和光暗下去
      const k = p.on, a = ramp(k, 0.15, 0.8); sky(1); hills(150, L, R, 1); earth(154, '#2b2a3a', BRICK, 0.5); glory(200, 40, 1, now, 54); haze(84, 208, 100 * a, 70 * a, a); { const q = g.createLinearGradient(224, 0, 330, 0); q.addColorStop(0, 'rgba(4,6,16,0)'); q.addColorStop(1, `rgba(4,6,16,${0.7 * a})`); g.fillStyle = q; g.fillRect(224, 155, R + 300, 700); } longTent(70, 194, 0.94, 0.5 + 0.45 * a); longTent(338, 194, 0.94, 0.7 * (1 - a));
      for (const [x, y] of [[66, 226], [96, 216], [104, 238], [44, 214]]) { light(x, y, 4 + 2.6 * a, a > 0.5 ? GOLD : SHEM, 1); if (a > 0.3) ring(x, y, 11, GOLD, 0.6 * a, 1); } pot(136, 240, 25); pot(156, 243, 18); for (const e of [0, 13]) { ell(120 + e, 246, 7, 3); fill('#c99656'); ink('250,214,150', 1, 1); } arcs(110, 220, now, GOLD, 0.8, 50, -0.1, 0.4);
      for (const [x, y] of [[312, 218], [342, 228], [306, 240], [362, 214]]) { light(x, y, 5 - 2.4 * a, RED, 1 - 0.65 * a); } for (let n = 0; n < 3; n++) { const u = (now * 0.35 + n / 3) % 1, f = cl(u * 1.5), x = lerp(300, 236, f), y = lerp(228, 246, f) - Math.sin(Math.PI * f) * 40; ell(x, y, 4, 3); fill('#5a5468'); ink(STONE, (1 - ramp(u, 0.8, 1)), 1.1); } abram(200, 220, now, 7.4);
    },
    world({ now, p }) {
      // 从亚伯兰这一点，金光一圈圈漫到各处。各族的帐篷、房子、小城原来是暗的，光到了，门口的灯都亮，三家的颜色都有
      const k = p.on, f = ease(k) * k * 480; sky(1); hills(110, L, R, 1); earth(112, '#26273a', PALE, 0.55); river(bend([[300, 112, 1.5], [330, 138, 5], [290, 172, 10], [330, 214, 16], [300, 300, 26]], 8), now); for (let m = 0; m < 4; m++) { const q = f - m * 46; if (q > 10) { ell(200, 206, q, q * 0.36); ink(GOLD, 0.34 * (1 - q / 520), 1.6); } } haze(200, 206, 30 + f * 0.7, 20 + f * 0.24, 0.8);
      for (let m = 0; m < 6; m++) for (let n = 0; n < 11; n++) { const z = lerp(0.45, 1.05, m / 5), y = 128 + m * 26, x = 200 + (n - 5) * 62 * (0.8 + m * 0.09) + (m % 2) * 26 + (RND[m * 11 + n] - 0.5) * 20, d = Math.hypot(x - 200, (y - 206) * 2.6); if (d < 40 || Math.abs(x - 306) < 24) continue; const a = cl((f - d) / 36), c = [SHEM, CANAAN, JAPH][(m + n * 2) % 3]; if (n % 3) longTent(x, y, 0.5 * z, 0.02 + 0.93 * a, 0.4 + 0.6 * a); else village(x, y, 0.6 * z, 2, m * 11 + n, 0.3 + 0.7 * a); light(x - 26 * z, y + 4, (1.4 + a * 2.4) * z, c, 0.12 + 0.88 * a); }
      abram(200, 206, now, 7);
    },
    go({ now, p }) {
      // 天刚亮，亚伯兰离开哈兰城，沿路往左走；上面七十五道短线，一年一道
      const k = ease(p.on); sky(0.7 - 0.4 * k); dawn(0.4 + 0.6 * k); hills(160, L, R, 0.9); earth(164, '#38333c', BRICK, 0.6); village(344, 176, 0.9, 5, 70); village(330, 200, 1.3, 6, 60); village(500, 204, 1, 4, 33); road([[330, 222], [240, 232, 150, 236], [60, 240, -80, 262]], 9); for (const [x, y, z] of [[60, 190, 0.7], [140, 184, 0.55], [-60, 194, 0.8]]) plant('round', x, y, z, now, x);
      const F = (u) => [lerp(326, 128, u), 222 + u * 16]; trail(F, k, GOLD, 0.8, 18, 1.5); const [x, y] = F(k); haze(x, y, 60, 34, 0.8); abram(x, y, now, 7); const n = Math.round(75 * cl(p.on * 1.3)); g.beginPath(); for (let i = 0; i < n; i++) { const a = 96 + (i % 25) * 8.6, b = 60 + Math.floor(i / 25) * 16; g.moveTo(a, b); g.lineTo(a, b - (i % 5 ? 7 : 10)); } ink(GOLD, 0.95, 1.4);
    },
    kin({ now, p }) {
      // 镜头跟着队伍：亚伯兰领头，后面是撒莱（淡粉）、罗得（青）、一群仆人、驮满东西的驴、骆驼和羊，一个个走进来
      const c = ease(p.on), go = c < 0.985 ? now * 5 : 0; day(0.7); sun(330, 60, 13, now); g.save(); g.translate(c * 90, 0); hills(156, L - 140, R + 140, 0.8); g.restore(); earth(160, '#3a343c', BRICK, 0.6); for (const [x, y, z] of [[20, 176, 0.6], [150, 172, 0.5], [270, 178, 0.6], [-120, 178, 0.7]]) plant('round', x + c * 130, y, z, now, x); road([[-500, 238], [900, 238]], 26); caravan(lerp(300, 46, c), 236, now, go, -1, { camels: 2, n: 16 });
    },
    canaan({ now, p }) {
      // 队伍翻上山梁，前面是迦南：一层层绿的山、葡萄和橄榄、山上的小城，左边天边是海
      const k = ease(p.on); day(0.45 + 0.3 * k); { g.fillStyle = '#23508c'; g.fillRect(L - 300, 126, 400 - L, 26); seg(L, 126, 130, 126, LAMP, 1, 1.2); } range(152, [[190, 210, 34], [330, 240, 48], [520, 260, 44], [60, 130, 16]], '#26464a', '130,190,170'); range(182, [[60, 260, 34], [250, 240, 30], [440, 260, 40], [-140, 240, 30]], '#2c4f48', '140,200,160'); earth(180, '#31503f', '150,206,160', 0.7); for (const [x, y, z, n] of [[80, 154, 0.62, 3], [246, 158, 0.6, 3], [350, 148, 0.66, 4], [-140, 158, 0.7, 3], [520, 150, 0.7, 4]]) village(x, y, z, n, x + 300, 1); for (let n = 0; n < 26; n++) plant(n % 3 ? 'round' : 'fruit', L + n * 58 + RND[n] * 20, 186 + (n % 3) * 9, 0.44 + (n % 3) * 0.1, now, n);
      shape([[R + 40, 176], [320, 196, 260, 224], [200, 250, 120, 262], [40, 276, L - 40, 292], [L - 40, 700], [R + 40, 700]]); g.closePath(); fill('#39323a'); ink(BRICK, 1, 1.5); const e = lerp(330, 150, k), Y = (x) => (x > 260 ? lerp(224, 196, (x - 260) / 60) : lerp(262, 224, (x - 120) / 140)); const S = [[0, 0], [26, 1], [48, 2]], go = k < 0.98 ? now * 5 : 0; for (let n = 0; n < 8; n++) light(e + 76 + n * 12, Y(e + 76 + n * 12) + 4, 2.4, SHEM, 1); donkey(e + 92, Y(e + 92) + 8, 0.46, go, 1, -1); for (const [d, w] of S) (w === 0 ? abram : w === 1 ? sarai : lot)(e + d, Y(e + d) - 2, now, 6 - w * 0.8);
    },
    oak({ now, p }) {
      // 示剑，两座山中间。一棵很大的橡树；四处是迦南人的村子，灯都亮着；亚伯兰一队人走到树下，停住，支起帐篷
      const k = ease(p.on), a = ramp(p.on, 0.6, 1), go = k < 0.98 ? now * 5 : 0; sky(0.8); dawn(0.4); range(172, [[70, 280, 74], [336, 290, 82], [-170, 240, 56], [560, 240, 60]], '#24394a', '140,190,190'); earth(172, '#2f4440', '150,206,160', 0.6); for (const [x, y, z, n] of [[58, 160, 0.8, 5], [340, 158, 0.8, 5], [196, 176, 0.6, 4], [-160, 170, 0.8, 5], [540, 170, 0.8, 5]]) { village(x, y, z, n, x + 200, 1); for (let m = 0; m < 4; m++) light(x - 24 + m * 16, y + 8 + (m % 2) * 4, 2.4, CANAAN, 1); }
      oak(130, 246, 1.05, now); longTent(238, 226, 0.8 * a, 0.95); const s = (1 - k) * 170; donkey(300 + s, 258, 0.5, go, 1, -1); donkey(340 + s, 254, 0.46, go, 1, -1); lot(244 + s, 250, now, 4.4); sarai(212 + s, 246, now, 5); abram(180 + s, 248, now, 6.4);
    },
    give({ now, p }) {
      // 上帝的光显在橡树上面。金光顺着地铺出去，铺到哪里，哪里就有一个个空心的小光圈：还没有生的后代
      const k = p.on, f = ease(k) * 520; sky(1); range(150, [[70, 280, 50], [336, 290, 56], [-170, 240, 40], [560, 240, 44]], '#1f3344', '140,190,190'); earth(150, '#29403c', '150,206,160', 0.6); glory(206, 52, ramp(k, 0, 0.35), now, 66); g.save(); g.beginPath(); g.rect(L - 300, 151, R - L + 600, 600); g.clip(); haze(170, 220, f, f * 0.4, 0.8); g.restore(); oak(92, 236, 0.8, now); longTent(276, 218, 0.7, 0.9);
      for (let n = 0; n < 130; n++) { const x = L + RND[n] * (R - L), y = 162 + RND[n + 140] * 112, d = Math.hypot(x - 170, (y - 230) * 2), a = cl((f - d) / 40); if (d < 46 || (Math.abs(x - 276) < 44 && y < 226) || (x > 56 && x < 130 && y < 242)) continue; ring(x, y, 3 + (y - 160) * 0.018, GOLD, 0.95 * a, 1.2); light(x, y, 1.5, GOLD, 0.35 * a); if (n % 9 === 0) tent(x + 15, y + 3, 0.75 * a, 0.35); } sarai(196, 236, now, 5); abram(170, 232, now, 6.8);
    },
    altar({ now, p }) {
      // 近看：石头一块块垒成坛，火点起来，烟往上。亚伯兰的光在旁边低着
      const k = p.on, f = ramp(k, 0.62, 0.9); sky(1); range(176, [[70, 280, 56], [360, 290, 60]], '#1f3040', '140,190,190', 0.6); earth(178, '#2f3a3c', '150,196,160', 0.6); oak(338, 226, 0.8, now); glow(200, 190, 170 * f, 0.6 * f); smoke(200, 170, 190 * f, now, f, 16); altar(200, 250, 1.35, cl(k * 1.7), now, f); const u = (now * 0.5) % 1; if (k < 0.55) abram(lerp(90, 128, Math.sin(u * Math.PI)), 244, now, 6.4); else abram(110, lerp(244, 250, f), now, 6.6); sarai(64, 246, now, 4.8, 0.9); lot(300, 250, now, 4.2, 0.9);
    },
    ridge({ s, now, p }) {
      // 山脊上支起一顶帐篷：左边（西）山头是伯特利，右边（东）山头是艾，都是小城。第二刻：帐篷旁又有一座坛，火亮着，亚伯兰的弧线一圈圈往上，天上落下金光
      const c = p.call, k = c > 0.001 ? 1 : ramp(s, 0.6, 5.6); sky(1); moon(338, 40, 0.8); hills(150, L, R, 0.8); range(262, [[44, 230, 108], [366, 240, 112], [-190, 260, 90], [600, 260, 90]], '#263448', LAMP, 0.9); village(44, 158, 1, 6, 71); village(364, 154, 1, 6, 91); shape([[L - 60, 268], [40, 256, 110, 232], [200, 204, 290, 232], [360, 256, R + 60, 268], [R + 60, 800], [L - 60, 800]]); g.closePath(); fill('#33373f'); ink(BRICK, 1, 1.4); longTent(222, 222, 1.05 * ramp(k, 0.68, 0.95), 0.95);
      if (c > 0.01) { glow(150, 200, 110 * c, 0.5 * c); altar(150, 244, 0.72, cl(c * 2.2), now, ramp(c, 0.45, 0.7)); smoke(150, 206, 60, now, 0.7 * ramp(c, 0.5, 0.8), 6); haze(200, -10, 200 * c, 110 * c, 0.9 * c); } const x = lerp(350, 194, ease(k)); sarai(x + 66, 240, now, 4.8); lot(x + 92, 246, now, 4.2); abram(x, 246, now, 6.4); if (c > 0.3) arcs(x, 238, now, GOLD, ramp(c, 0.3, 0.6), 170, -Math.PI / 2, 0.4);
    },
    stages({ now, p }) {
      // 从高处看一条弯弯的路，一站一堆火、一顶帐篷；队伍往前，走过的火灭成烟；越往前，地从绿变成黄，草木越来越少
      const k = ease(p.on); sky(0.8); dawn(0.3); hills(118, L, R, 0.7); { const q = g.createLinearGradient(0, 120, 0, 290); q.addColorStop(0, '#2f4a42'); q.addColorStop(0.45, '#454238'); q.addColorStop(1, '#5a4636'); g.fillStyle = q; g.fillRect(L - 300, 120, R - L + 600, 700); seg(L, 120, R, 120, '150,206,160', 0.8, 1.2); } for (let n = 0; n < 40; n++) { const x = L + RND[n + 7] * (R - L), y = 128 + RND[n + 60] * 56; plant('round', x, y, 0.3 + (y - 128) * 0.003, now, n); } for (let n = 0; n < 22; n++) shrub(L + RND[n + 200] * (R - L), 212 + RND[n + 230] * 64, 0.8);
      const P = [[300, 132], [240, 144], [150, 156], [170, 178], [270, 192], [300, 214], [220, 230], [120, 248]], F = along(P), z = (y) => lerp(0.5, 1.15, cl((y - 130) / 120)); trail(F, 1, BRICK, 0.4, 40, 1); trail(F, k, GOLD, 0.95, 40, 1.7); for (const u of [0.04, 0.3, 0.56, 0.8]) { const [x, y] = F(u), a = cl((k - u) * 9), past = cl((k - u - 0.1) * 7); if (a <= 0.01) continue; tent(x + 26 * z(y), y + 2, z(y) * a * (1 - 0.4 * past), 0.9 * (1 - past)); if (past < 1) tongue(x - 14 * z(y), y + 2, 13 * z(y) * a * (1 - past), 5, now * 4 + u, 1 - past); smoke(x - 14 * z(y), y, 22 * z(y), now, past, 4); } const [x, y] = F(k), q = z(y); for (let n = 1; n < 6; n++) { const [a, b] = F(Math.max(0, k - 0.03 - n * 0.022)); light(a, b, 2.4 * q, n === 1 ? SARAI : n === 2 ? LOT : SHEM, 1); } abram(x, y, now, 5.4 * q);
    },
    famine({ now, p }) {
      // 地干得裂开一块块，麦子从青变枯、倒下；水井边的罐子倒着是空的；一家人的光也暗
      const k = p.on; sky(0.5); dawn(0.7); sun(206, 54, 17, now); haze(206, 60, 180, 80, 0.7 * k, '255,190,110'); hills(150, L, R, 0.6); earth(154, '#54402f', SANDC, 0.7);
      for (let r = 0; r < 6; r++) for (let n = -10; n < 21; n++) { const y = 176 + r * r * 3.6 + r * 6, w = 34 + r * 5, x = 200 + (n - 5) * w + (r % 2) * w * 0.5, j = (m) => (RND[(r * 31 + (n + 10) * 3 + m) % 900] - 0.5) * 9; path([[x + j(0), y], [x + w * 0.5 + j(1), y + 5 + j(2) * 0.4], [x + w + j(3), y]]); ink('34,20,16', 0.95 * k, 1.8); path([[x + w * 0.5 + j(1), y + 5 + j(2) * 0.4], [x + w * 0.5 + j(4), y + 12 + r * 2]]); ink('34,20,16', 0.95 * k, 1.6); }
      for (let n = 0; n < 44; n++) { const x = L + 20 + n * 34 + RND[n] * 10, y = 172 + (n % 3) * 10, d = ease(cl(k * 1.8 - RND[n + 50] * 0.6)), t = d * (RND[n + 90] > 0.5 ? 1 : -1) * 0.95; at(x, y, t, () => { const c = d > 0.5 ? '176,140,92' : '130,196,120'; seg(0, 0, 0, -26, c, 1, 1.5); for (let m = 0; m < 4; m++) for (const e of [-1, 1]) seg(0, -15 - m * 3, e * 4 * (1 - 0.5 * d), -19 - m * 3, c, 1, 1.3); }); }
      at(290, 256, 1.35, () => jar(0, 8, 38, 1)); longTent(96, 236, 1.05, 0.35); abram(150, 250, now, 5.6, 1 - 0.3 * k); sarai(176, 254, now, 4.6, 1 - 0.3 * k); lot(200, 250, now, 4, 1 - 0.3 * k);
    },
    nile({ now, p }) {
      // 黄沙从右边走到头，忽然一条大河：两岸是绿的麦田、棕榈、纸草、尖顶谷仓，远处有大金字塔。一家人从沙地走到河边
      const k = ease(p.on), go = k < 0.98 ? now * 5 : 0; day(0.8); pyramid(20, 142, 0.5); pyramid(92, 142, 0.34); pyramid(-120, 142, 0.6); hills(144, L, R, 0.4); earth(144, '#30503c', '150,206,150', 0.8); for (let r = 0; r < 3; r++) for (let n = 0; n < 30; n++) { const x = L + n * 32 + r * 11; if (x < 300) plant('wheat', x, 158 + r * 8, 0.44, now, n + r); } for (const [x, h] of [[-60, 40], [150, 40], [172, 32], [262, 38], [-180, 42]]) palm(x, 172, h, 1); for (const x of [206, 230, 252]) silo(x, 172, 0.42); nile(178, 214, now); reedBoat(110, 200, 0.7, now); reeds(L, 190, 218, 34, 30, now);
      shape([[R + 60, 150], [350, 158, 300, 190], [270, 222, 180, 224], [60, 228, L - 60, 232], [L - 60, 800], [R + 60, 800]]); g.closePath(); fill('#5e4a36'); ink(SANDC, 1, 1.4); for (const [x, y] of [[250, 262], [330, 214], [60, 270]]) { shape([[x - 50, y], [x, y - 7, x + 50, y]]); ink(SANDC, 0.4, 0.9); } caravan(lerp(330, 120, k), 246, now, go, -1, { z: 0.92 });
    },
    fear({ now, p }) {
      // 夜里，边界外的一小堆火，亚伯兰对撒莱说他怕什么。左上是他想到的：埃及人的暗青光拿着矛围上来，围住的那点金光灭成一圈，粉光还亮着
      const k = p.on, a = ramp(k, 0.1, 0.35), kill = ramp(k, 0.62, 0.88); sky(1); hills(190, L, R, 0.6); earth(214, '#2c2836', SANDC, 0.6); pylon(352, 214, 0.34, 1);
      see(a, () => { haze(150, 104, 170, 92, 0.75, '120,140,190'); for (let n = 0; n < 9; n++) { const t = Math.PI * (0.02 + n * 0.12), q = lerp(1.35, 1, ramp(k, 0.3, 0.62)), x = 128 - Math.cos(t) * 76 * q, y = 108 + Math.sin(t) * 34 * q - 14; spear(x + 7, y + 8, 34); egypt(x, y, 3.8); } abram(128, 98, now, 5.4, 1 - kill); if (kill > 0.01) gone(128, 98, 7, kill); sarai(238, 96, now, 5); }); for (const [x, y, r] of [[176, 176, 4], [186, 192, 3], [193, 206, 2.2]]) { ell(x, y, r * 1.7, r); ink(PALE, 0.7 * a, 1); }
      glow(236, 246, 90, 0.6); for (const e of [-6, 0, 6]) tongue(236 + e, 254, 22, 7, now * 4 + e, 1); for (const e of [-1, 1]) seg(236 - e * 13, 256, 236 + e * 13, 252, '150,110,70', 1, 3); abram(200, 246, now, 6.4); sarai(272, 246, now, 5.4); arcs(208, 242, now, GOLD, 1, 40, -0.1, 0.45);
    },
    sister({ now, p }) {
      // 同一条路上，两点光原来挨着、共一个光圈；说好了之后，光圈淡掉，两点光分开走，中间空出一段；前面是埃及的城门
      const k = ease(p.on), y = 240; day(0.35); hills(166, L, R, 0.5); earth(170, '#4a3c36', SANDC, 0.7); for (const [x, h] of [[-4, 44], [160, 40], [-60, 38], [186, 30]]) palm(x, 186, h, 1); pylon(72, 196, 0.5, 1.6); for (const x of [36, 108]) { spear(x + 7, 214, 34); egypt(x, 208, 4); } road([[72, 200], [90, 220, 180, 236], [280, 250, 560, 252]], 11);
      const ax = lerp(262, 178, k), sx = lerp(290, 306, k); haze(276, y, 70, 40, 1 - k); ell(276, y + 4, 42, 21); ink(GOLD, 1 - k, 1.6); ell(276, y + 4, 48, 25); ink(SARAI, 0.8 * (1 - k), 1.2); trail((u) => [lerp(268, ax, u), y + 14], k, GOLD, 0.6, 8, 1.3); abram(ax, y, now, 6.4); sarai(sx, y + 6, now, 5.6); donkey(346, 262, 0.5, 0, 1, -1); lot(372, 252, now, 4.2);
    },
    praise({ s, now }) {
      // 法老的大殿，莲花柱。法老（紫，戴头巾）在宝座上；大臣们（暗青）从两边走进来，对着他说话，弧线里都带着淡粉；殿外门口，远远站着一点淡粉的光
      const k = ramp(s, 2.6, 6), w = 1 - ramp(s, 0, 2.8); hall(now, { base: 206, top: 40, w: 26 }); glow(200, 130, 150, 0.4); throne(200, 214, 1.05); pharaoh(200, 172, 1.25); for (let n = 0; n < 8; n++) { const e = n < 4 ? -1 : 1, m = n % 4, x = 200 + e * (62 + m * 24 + w * 190), y = 226 + (m % 2) * 14; egypt(x, y, 4.8); const a = cl(k * 3 - m * 0.4 - (e > 0 ? 0.3 : 0)); talk(x, y - 4, 0, now + n * 0.3, SARAI, a, 46, e < 0 ? -0.55 : Math.PI + 0.55, 0.42); } box(338, 128, 42, 74, '#33466e', GOLD, 1, 1.5); box(332, 120, 54, 9, '#33385c', GOLD, 1, 1.2); haze(359, 176, 40 * k + 10, 34 * k + 8, 0.9, SARAI); sarai(359, 184, now, 5.6);
    },
    gate({ now, p }) {
      // 高大的宫门开着。淡粉的光被暗青的光前后围着，走进门里去，门合上；亚伯兰一个人留在外面
      const k = p.on, w = ease(cl(k * 1.35)), shut = ramp(k, 0.74, 1); day(0.25); hills(170, L, R, 0.5); earth(176, '#40363c', SANDC, 0.7); glow(200, 160, 90, 0.7 * (1 - shut)); pylon(200, 206, 1.05, lerp(1.9, 1, shut)); for (const x of [40, 360, -90, 490]) palm(x, 216, 54, 1); quad([[176, 206], [224, 206], [262, 300], [138, 300]], '#4e4042', SANDC, 0.7, 1); const x = 200, y = lerp(262, 190, w), z = lerp(1, 0.55, w), a = 1 - shut; for (const [e, d] of [[-24, 8], [24, 8], [-20, -14], [20, -14]]) { spear(x + e * z + 6, y + d * z + 6, 32 * z, a); egypt(x + e * z, y + d * z, 4 * z, a); } haze(x, y, 34 * z, 24 * z, a, SARAI); sarai(x, y, now, 6 * z, a); abram(298, 256, now, 6.6);
    },
    gifts({ now, p }) {
      // 一群群牲口送到亚伯兰的帐篷前：羊、牛、驴、骆驼，还有仆人的光。他得了这么多，帐篷里撒莱的位置是空的
      const k = p.on, E = (d) => (1 - ease(cl(k * 2.2 - d))) * 260, go = (d) => (E(d) > 3 ? now * 5 : 0); day(0.55); pylon(-20, 160, 0.4, 1); hills(158, L, R, 0.5); earth(162, '#4a3c36', SANDC, 0.7); for (const x of [40, 70]) palm(x, 172, 36, 1); longTent(290, 214, 1.15, 0.7); abram(236, 236, now, 6.8); quad([[262, 222], [318, 222], [328, 242], [252, 242]], '#5a4830', '226,194,130', 0.9, 1.2); for (let v = 1; v < 5; v++) seg(262 - v * 2, 222 + v * 4, 318 + v * 2, 222 + v * 4, '226,194,130', 0.35, 0.8); haze(290, 231, 30, 18, 0.5, SARAI); gone(290, 231, 8, 1);
      for (const [x, y] of [[24, 196], [48, 204], [70, 194], [96, 202], [120, 194], [-60, 200], [-90, 196]]) sheep(x - E(0), y, 0.52, go(0)); H.ox(60 - E(0.4), 236, 0.52, go(0.4)); H.ox(128 - E(0.4), 232, 0.5, go(0.4)); donkey(176 - E(0.7), 214, 0.52, go(0.7), 0); donkey(150 - E(0.7), 262, 0.54, go(0.7), 0); camel(36 - E(1.1), 272, 0.56, go(1.1), 0); camel(92 - E(1.1), 276, 0.56, go(1.1), 0); for (let n = 0; n < 9; n++) light(196 + (n % 3) * 15 - E(0.9), 258 + Math.floor(n / 3) * 9, 3.2, n % 2 ? EGYPT : SHEM, 1);
    },
    plague({ now, p }) {
      // 法老的宫里。灯火一盏盏灭掉，灰黑的暗从上面压下来，紫光和暗青的光都萎下去、趴低了；只有淡粉的光不受伤，外面护着一圈金光
      const k = p.on, d = ramp(k, 0.1, 0.8); hall(now, { base: 206, top: 40, w: 26, lit: 1 - d }); throne(140, 214, 1); for (const [x, n] of [[56, 0], [200, 1], [284, 2], [368, 3]]) { const a = 1 - ramp(k, 0.1 + n * 0.12, 0.25 + n * 0.12); H.cresset(x, 212, 1.05, now + n, a); if (a <= 0.01) smoke(x, 194, 40, now, 0.7, 4); }
      g.fillStyle = `rgba(6,6,14,${0.5 * d})`; g.fillRect(L - 300, -300, R - L + 600, 900); for (let n = 0; n < 14; n++) { const x = L + n * 60 + Math.sin(now * 0.3 + n) * 10, y = lerp(-60, 70 + (n % 3) * 22, d); haze(x, y, 70, 46, 0.9 * d, '70,62,84'); } pharaoh(lerp(140, 128, d), lerp(174, 226, d), 1.1, 1 - 0.4 * d); for (let n = 0; n < 9; n++) { const x = 34 + n * 24 + (n > 3 ? 14 : 0); egypt(x, lerp(232, 256, d) + (n % 2) * 8, lerp(4.6, 3, d), 1 - 0.55 * d); } glory(318, 226, d, now, 34); ring(318, 226, 26, '255,232,176', 0.8 * d, 1.3); sarai(318, 226, now, 6);
    },
    ask({ s, now, p }) {
      // 法老在宝座前，紫色的弧线冲着亚伯兰；亚伯兰一声不出，光缩小了。第二刻：暗青的光让开，淡粉的光从旁边走回亚伯兰身边，门口亮着，路通到外面
      const k = p.back > 0.001 ? 1 : ramp(s, 1.6, 6.4), b = ease(cl(p.back * 1.15)); hall(now, { base: 206, top: 40, w: 26, lit: 0.8 }); box(318, 124, 56, 80, b > 0.4 ? '#c9a45c' : '#33466e', GOLD, 1, 1.5); box(311, 116, 70, 9, '#33385c', GOLD, 1, 1.2); if (b > 0) haze(346, 170, 90 * b, 60 * b, b); throne(80, 214, 1); const x = lerp(80, 116, ease(k)); pharaoh(x, lerp(172, 222, ease(k)), 1.3); talk(x + 8, 220, 1, now, PHARAOH, k * (1 - b), 110, 0, 0.36); if (b > 0.01) talk(x + 8, 216, 0, now, PHARAOH, b, 90, -0.25, 0.3); for (let n = 0; n < 5; n++) egypt(24 + n * 13, 246 + (n % 2) * 9, 4.2); for (const e of [0, 1]) egypt(lerp(178, 160, b) + e * 16, lerp(262, 270, b), 4.2);
      trail((u) => [lerp(178, 252, u), lerp(196, 236, u)], b, SARAI, 0.8, 10, 1.5); haze(262, 238, 60 * b, 36 * b, b); sarai(lerp(178, 252, b), lerp(196, 238, b), now, 5.8); abram(278, lerp(232, 240, k), now, lerp(6.6, 5, k * (1 - b))); if (b > 0.6) { trail((u) => [lerp(290, 346, u), lerp(232, 206, u)], ramp(b, 0.6, 1), GOLD, 0.9, 7, 1.5); }
    },
    away({ now, p }) {
      // 埃及的城门留在左边；拿矛的暗青光一路跟到边上停住。亚伯兰和撒莱又走在一起，带着罗得、仆人和一大群牲口，往右走远
      const k = ease(p.on), go = k < 0.985 ? now * 5 : 0; day(0.7); sun(352, 70, 13, now); pyramid(-40, 160, 0.4); pylon(44, 184, 0.5, 1.5); for (const x of [-20, 106]) palm(x, 190, 42, 1); hills(162, L, R, 0.5); earth(166, '#54433a', SANDC, 0.7); road([[44, 188], [70, 216, 160, 236], [300, 250, 700, 250]], 16); for (let n = 0; n < 6; n++) { const x = lerp(10, 50, k) + (n % 3) * 17, y = 212 + Math.floor(n / 3) * 16; spear(x + 6, y + 7, 30); egypt(x, y, 4); } for (const [x, y] of [[230, 204], [300, 196], [360, 206], [180, 200]]) shrub(x, y, 1);
      const x = lerp(170, 350, k); haze(x - 16, 240, 60, 34, 0.9); abram(x, 240, now, 6.6); sarai(x - 26, 243, now, 5.6); lot(x - 54, 238, now, 4.6); for (let n = 0; n < 8; n++) light(x - 78 - n * 9, 236 + (n % 3) * 7, 2.8, n % 3 ? SHEM : EGYPT, x - 78 - n * 9 > 40 ? 1 : 0); const Q = (a, f) => { if (x - a > 96) f(x - a); }; Q(98, (q) => donkey(q, 256, 0.5, go, 1)); Q(146, (q) => camel(q, 258, 0.5, go, 1)); Q(196, (q) => camel(q, 262, 0.5, go, 1)); for (const a of [214, 232, 246]) Q(a, (q) => sheep(q, 266, 0.46, go));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
