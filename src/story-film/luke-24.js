// 《路加福音》第 24 章故事版的画面：滚开的石头、去以马忤斯的路、掰开的饼、一块烤鱼、伯大尼。
// 光的说法照全书：耶稣 金，门徒 稍大的蓝白，众人 蓝白，彼得（西门）橙，祭司长 淡紫，官长 紫，兵丁 红，天使 一团暖白的光。
// 这一章另加：去墓地的妇女 很浅的粉（比马利亚淡）。去以马忤斯的两个人是门徒，也是蓝白。
// 「眼睛被蒙住了」画成一幅垂下来的布：布的这一面，他只是一点灰白的光；掰饼以后布落在地上。
// 经文没写的不画：石头怎么滚开、他怎么走出来都没有写，画面从石头已经在一边开始。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, HOLY, JOHN, KING, STONE, WOOD, lukeProps } from './luke-1.js';

const PETER = JOHN, WOMAN = '250,208,216', PRIEST = '192,166,232', LINEN = '238,232,216', LEAF = '150,206,186', DULL = '150,158,180', ROCK = '#2b3350', DARK = '#070b17';

export const BEATS = [
  { at: '天刚蒙蒙亮', set: 'garden', dur: 7, p: {} },
  { at: '从墓门口滚开了', set: 'stone', dur: 6, p: {} },
  { at: '她们进去，却找不到', set: 'cave', dur: 6.5, p: {}, look: 1 },
  { at: '忽然有两个人站在', set: 'cave', dur: 6, p: { two: 1 } },
  { at: '你们为什么在死人中间', set: 'alive', dur: 7, p: {} },
  { at: '必须被交到罪人手里', set: 'three', dur: 8, p: {} },
  { at: '想起他的话来', set: 'tell', dur: 6.5, p: { come: 1 } },
  { at: '抹大拉的马利亚', set: 'names', dur: 6.5, p: {} },
  { at: '这些话像是胡说', set: 'scoff', dur: 6.5, p: { come: 1, no: 1 } },
  { at: '彼得却起来', set: 'run', dur: 5.5, p: {} },
  { at: '只看见细麻布', set: 'cave', dur: 6.5, p: { peep: 1 }, peter: 1 },
  { at: '往一个叫以马忤斯', set: 'land', dur: 7, p: {} },
  { at: '两个人一路走', set: 'road', dur: 6, p: {}, walk: 1 },
  { at: '耶稣自己走近了', set: 'road', dur: 6.5, p: { near: 1 }, walk: 1 },
  { at: '眼睛被蒙住了', set: 'veil', dur: 6, p: { down: 1 } },
  { at: '满脸愁容', set: 'halt', dur: 6, p: { near: 1, sad: 1 } },
  { at: '难道只有你一个不知道', set: 'gossip', dur: 6.5, p: {} },
  { at: '他是一位先知', set: 'prophet', dur: 7, p: {} },
  { at: '我们的祭司长和官长', set: 'cross', dur: 7.5, p: {} },
  { at: '要救赎以色列的就是他', set: 'chain', dur: 7.5, p: {} },
  { at: '已经是第三天了', set: 'third', dur: 8, p: {} },
  { at: '把我们吓了一跳', set: 'news', dur: 7, p: {} },
  { at: '只是没有看见他', set: 'unseen', dur: 7, p: {} },
  { at: '信得太慢了', set: 'slow', dur: 7, p: {} },
  { at: '进入他的荣耀', set: 'glory', dur: 8, p: {} },
  { at: '从摩西和所有先知的书', set: 'books', dur: 8, p: {} },
  { at: '装作还要往前走', set: 'edge', dur: 6.5, p: { on: 1 } },
  { at: '太阳已经偏西了', set: 'edge', dur: 6.5, p: { on: 1, low: 1, ask: 1 } },
  { at: '他就进去', set: 'door', dur: 6, p: {} },
  { at: '他拿起饼来', set: 'table', dur: 6, p: { up: 1 } },
  { at: '他把饼掰开', set: 'table', dur: 7, p: { up: 1, br: 1 } },
  { at: '他们的眼睛开了', set: 'unveil', dur: 7, p: { down: 1, fall: 1 } },
  { at: '从他们眼前不见了', set: 'vanish', dur: 6, p: { br: 1, gone: 1 } },
  { at: '在里面火热着吗', set: 'burn', dur: 7, p: {} },
  { at: '他们立刻起身', set: 'land', dur: 7, p: {}, back: 1 },
  { at: '已经向西门显现了', set: 'simon', dur: 7, p: {} },
  { at: '把路上的事', set: 'retell', dur: 7.5, p: {} },
  { at: '站在了他们中间', set: 'midst', dur: 6, p: { here: 1 } },
  { at: '以为看见的是鬼魂', set: 'midst', dur: 5.5, p: { here: 1, fear: 1 } },
  { at: '看我的手、我的脚', set: 'marks', dur: 7, p: {} },
  { at: '摸摸我，看一看', set: 'touch', dur: 7, p: {} },
  { at: '你们这里有什么吃的吗', set: 'fire', dur: 6.5, p: {} },
  { at: '他们给了他一块烤鱼', set: 'fish', dur: 8, p: {} },
  { at: '先知的书和诗篇', set: 'law', dur: 8, p: {} },
  { at: '于是他开了他们的心窍', set: 'minds', dur: 7.5, p: {} },
  { at: '向所有的民族', set: 'nations', dur: 8, p: {} },
  { at: '这些事的见证人', set: 'witness', dur: 7, p: {} },
  { at: '从高处来的能力', set: 'power', dur: 7.5, p: {} },
  { at: '耶稣领他们出去', set: 'lead', dur: 7, p: {} },
  { at: '他举起手来', set: 'bless', dur: 6, p: { up: 0 } },
  { at: '被带到天上去了', set: 'bless', dur: 8, p: { up: 1 } },
  { at: '满心欢喜地回', set: 'home', dur: 7, p: {} },
  { at: '常常在圣殿里', set: 'praise', dur: 7.5, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), cave: { two: 0, peep: 0 }, tell: { come: 0, no: 0 }, road: { near: 0, sad: 0 }, veil: { down: 0, fall: 0 }, edge: { on: 0, low: 0, ask: 0 }, table: { up: 0, br: 0, gone: 0 }, // 中间隔了别的布景再回来：从上一次停住的样子接着演，不重走一遍
  halt: { near: 1, sad: 0 }, scoff: { come: 1, no: 0 }, unveil: { down: 1, fall: 0 }, vanish: { up: 0, br: 1, gone: 0 }, midst: { here: 0, fear: 0 }, bless: { up: 0 } };

const RND = (() => { const r = seeded(2407); return Array.from({ length: 260 }, () => [r(), r(), r(), r()]); })();
// 十一个人：围着坐，不排成正圆；第 0 个是彼得
const ELEVEN = [[142, 230], [108, 216], [84, 236], [104, 258], [140, 270], [180, 274], [222, 272], [260, 268], [294, 254], [310, 232], [278, 216]];

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const P0 = lukeProps(K), { angel, box, curve, day, fade, far, ground, haze, house, jerusalem, lamp, mat, olive, one, prints, quad, rings, road, room, say, scroll, shape, temple, tufts, village, colonnade } = P0;
  const gold = (x, y, now, r = 7, a = 1) => one(x, y, GOLD, r, a, now), dis = (x, y, now, a = 1, r = 4.9) => one(x, y, LAMP, r, a, now), wom = (x, y, now, a = 1, r = 5) => one(x, y, WOMAN, r, a, now), folk = (x, y, a = 1, r = 3) => light(x, y, r, LAMP, a);
  const zoom = (k, x, y, z, f) => { const q = lerp(1, z, k); g.save(); g.translate(lerp(0, 200 - x * q, k), lerp(0, 150 - y * q, k)); g.scale(q, q); f(); g.restore(); };
  const line = (P, t0, t1, c, a, w) => { const pts = []; for (let q = t0; q <= t1 + 0.001; q += Math.max(0.01, (t1 - t0) / 40)) pts.push(P(q)); if (pts.length > 1) { path(pts); ink(c, a, w); } };
  /** 装香料的小罐，跟在妇女的光旁边 */
  const spice = (x, y, k = 1) => { jar(x, y, 20 * k, 1); for (const e of [-3, 0, 3]) { ell(x + e * k, y - 20.5 * k, 2.2 * k, 1.8 * k); fill('#a8743c'); } };
  const women = (x, y, now, k = 1, jars = 1) => [[0, 0], [-26, 9], [-22, -9], [-50, 2], [-46, 17]].forEach(([a, b], n) => { wom(x + a * k, y + b * k, now, 1, (n < 3 ? 5.2 : 4.2) * k); if (jars && n < 3) spice(x + a * k + 11 * k, y + b * k + 10 * k, 0.72 * k); });
  /** 圆石头：凿平的一大块，侧立着 */
  const disc = (x, y, r, roll = 0) => { ell(x + r * 0.13, y, r, r); fill('#3a4058'); ink(STONE, 0.7, 1); ell(x, y, r, r); fill('#56597030'.slice(0, 7)); ink(STONE, 1, 1.6); ell(x, y, r * 0.9, r * 0.9); ink(STONE, 0.3, 0.8); for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n], t = a * TAU + roll, q = Math.sqrt(b) * r * 0.82, px = x + Math.cos(t) * q, py = y + Math.sin(t) * q; seg(px, py, px + 3 + c * 5, py - 2 - c * 2, STONE, 0.42, 0.8); } };
  /** 石壁上凿出来的墓：方口在 (x, y)（门槛中间），k=1 时口高 44。open 0 石头挡着，1 滚在左边 */
  const tomb = (x, y, k, now, { open = 1, glow = 0, inside } = {}) => at(x, y, 0, () => {
    g.scale(k, k); shape([[-150, 3], [-142, -44, -106, -62], [-92, -92, -48, -94], [-10, -112, 36, -98], [86, -96, 104, -62], [142, -44, 152, 3]]); g.closePath(); fill(ROCK); ink(STONE, 0.95, 1.5);
    for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 60], px = -128 + a * 256, py = -8 - b * (88 - Math.abs(px) * 0.45); if (Math.abs(px) < 34 && py > -60) continue; path([[px, py], [px + 6 + c * 8, py - 4 - c * 4], [px + 16 + c * 8, py + 1]]); ink(STONE, 0.3, 0.8); }
    for (const [e, h] of [[-118, 12], [-96, 9], [112, 12], [92, 8]]) for (const d of [-1, 0, 1]) seg(e, -1, e + d * 5, -h, LEAF, 0.8, 1);
    box(-27, -50, 54, 50, '#363d5c', STONE, 0.9, 1.3); box(-19, -43, 38, 43, DARK, STONE, 1, 1.4); if (glow) { haze(0, -20, 60, 46, glow, HOLY); g.fillStyle = `rgba(${HOLY},${0.5 * glow})`; g.fillRect(-18, -42, 36, 42); } inside?.();
    quad([[-92, 0], [40, 0], [40, 6], [-92, 6]], '#1b2240', STONE, 0.75, 1); disc(lerp(1, -58, open), -23, 26, -open * 2.2);
  });
  /** 细麻布：松松地堆着，右边一幅从石台边搭下来；中间的石台空着 */
  const linen = (x, y, k = 1) => at(x, y, 0, () => {
    g.scale(k, k); const F = '104,102,116', fold = (...P) => { shape(P); ink(F, 1, 1.2); };
    haze(-62, 0, 40, 24, 0.5, LINEN); haze(58, 6, 48, 32, 0.6, LINEN);
    shape([[-86, 6], [-84, -4, -72, -5], [-64, -14, -54, -6], [-42, -7, -38, 6], [-60, 9, -86, 6]]); g.closePath(); fill('#bdb8aa'); ink(LINEN, 1, 1.4); fold([-78, 4], [-70, -3, -62, 3]); fold([-66, -5], [-58, -1, -52, 5]); fold([-52, -4], [-47, 0, -44, 4]);
    shape([[28, 6], [30, -6, 44, -5], [54, -13, 66, -6], [82, -6, 84, 6], [84, 22, 86, 33], [78, 38, 70, 34], [62, 31, 54, 36], [50, 20, 50, 6], [40, 8, 28, 6]]); g.closePath(); fill('#cbc6b6'); ink(LINEN, 1, 1.4); fold([34, 3], [44, -3, 52, 3]); fold([50, -5], [60, 0, 68, 4]); fold([66, -5], [74, -1, 78, 4]); seg(51, 7, 83, 7, F, 0.6, 1); for (const e of [58, 67, 76]) fold([e, 9], [e + 3, 20, e, 32]);
  });
  /** 墓里面：凿出来的石室，靠墙一条石台；门在右边，外面是天光 */
  const cave = (now, lit = 1) => {
    g.fillStyle = '#161d36'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 90; n++) { const [a, b, c, d] = RND[n + 100], x = L + a * (R - L), y = -80 + b * 280; path([[x, y], [x + 8 + c * 14, y - 5 - d * 5], [x + 24 + c * 14, y + 1]]); ink(STONE, 0.17, 0.8); }
    shape([[L, 44], [0, 26, 200, 34], [420, 24, R, 46]]); ink(STONE, 0.6, 1.4); g.fillStyle = '#232a45'; g.fillRect(L, 212, R - L, 500); seg(L, 212, R, 212, STONE, 0.75, 1.2); for (let n = 1; n < 7; n++) seg(L, 212 + n * (6 + n), R, 212 + n * (6 + n), STONE, 0.13, 0.7);
    { const q = g.createLinearGradient(0, 112, 0, 212); q.addColorStop(0, `rgba(176,140,112,${0.85 * lit})`); q.addColorStop(1, `rgba(250,216,150,${lit})`); box(318, 122, 60, 90, DARK); box(318, 122, 60, 90, q, STONE, 1, 2.2); quad([[318, 212], [378, 212], [352, 262], [250, 262]], `rgba(250,216,150,${0.13 * lit})`); }
    box(40, 108, 206, 60, '#0d1328', STONE, 0.8, 1.5); quad([[30, 168], [256, 168], [264, 180], [22, 180]], '#4a5070', STONE, 1, 1.4); box(26, 180, 234, 32, '#343b58', STONE, 0.85, 1.2); for (let n = 0; n < 15; n++) seg(36 + n * 15, 186 + (n % 3) * 3, 42 + n * 15, 204, STONE, 0.22, 0.8);
  };
  /** 木头的十字架：一根竖木、一根横木 */
  const cross = (x, y, h, a = 1) => fade(a, () => { box(x - h * 0.035, y - h, h * 0.07, h, '#4a3828', WOOD, 1, 1.3); box(x - h * 0.29, y - h * 0.83, h * 0.58, h * 0.07, '#5a4430', WOOD, 1, 1.3); for (const e of [-1, 0, 1]) seg(x + e * h * 0.02, y - h * 0.72, x + e * h * 0.02, y - 3, '30,24,24', 0.6, 0.7); path([[x - h * 0.05, y - h * 0.86], [x + h * 0.05, y - h * 0.73]]); ink(LINEN, 0.8, 1.5); path([[x + h * 0.05, y - h * 0.86], [x - h * 0.05, y - h * 0.73]]); ink(LINEN, 0.8, 1.5); });
  /** 太阳：不画圈，只画圆面和短光芒 */
  const sun = (x, y, r, a = 1) => fade(a, () => { haze(x, y, r * 6, r * 5, 0.9); ell(x, y, r, r); fill('#ffe09a'); ink('255,244,214', 1, 1.2); for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU, q = n % 2 ? 1.55 : 1.9; seg(x + Math.cos(t) * r * 1.25, y + Math.sin(t) * r * 1.25, x + Math.cos(t) * r * q, y + Math.sin(t) * r * q, GOLD, 0.9, 1.2); } });
  /** 垂下来的一幅布：从 y0 垂到 y1，宽 w */
  const cloth = (x, y0, y1, w, now, a = 1) => { if (y1 - y0 < 2) return; fade(a, () => { const hem = []; for (let n = 0; n <= 12; n++) { const q = n / 12; hem.push([x - w / 2 + w * q + Math.sin(now * 0.8 + q * 9) * 1.4, y1 + Math.sin(q * 19) * 3.4]); } const top = Array.from({ length: 9 }, (_, n) => [x + w / 2 - (w * n) / 8, y0 + Math.sin((n / 8) * Math.PI) * 17]); path([...hem, ...top]); g.closePath(); fill('rgba(74,82,116,0.93)'); ink(LINEN, 0.9, 1.4); hem.slice(1, -1).forEach(([hx, hy], n) => { g.beginPath(); const e = n < 5.5 ? -1 : 1; g.moveTo(x + e * w * 0.48, y0 + 3); g.quadraticCurveTo(x + e * w * (0.42 - Math.abs(Math.abs(n - 5) - 5) * 0.03), (y0 * 2 + y1) / 3, hx, hy); ink(LINEN, n % 2 ? 0.2 : 0.45, 1); }); for (const e of [-1, 1]) { ell(x + e * w * 0.5, y0, 4, 5); fill('#5a628a'); ink(LINEN, 1, 1.2); } }); };
  /** 小油灯放在地上：fl 火多高 */
  const wick = (x, y, k, fl, now) => at(x, y, 0, () => { g.scale(k, k); if (fl > 0.05) haze(8, -8 - fl * 8, 26 + fl * 44, 22 + fl * 42, 0.4 + fl * 0.6); shape([[-17, -4], [-13, 9, 0, 9], [15, 8, 20, -4], [9, -8, -17, -4]]); g.closePath(); fill('#7a5634'); ink(GOLD, 1, 1.3); ell(-3, -5.4, 6, 2.2); fill('#2a1c16'); ink(GOLD, 0.8, 0.9); const h = 5 + fl * 30 + Math.sin(now * 8 + x) * fl * 2.4; if (fl > 0.05) { shape([[17, -6], [25 + fl * 3, -10 - h * 0.3, 17, -6 - h], [9 - fl * 3, -10 - h * 0.3, 17, -6]]); fill('rgba(255,204,110,0.98)'); shape([[17, -6], [20, -8 - h * 0.2, 17, -6 - h * 0.6], [14, -8 - h * 0.2, 17, -6]]); fill('rgba(255,246,220,0.98)'); } else seg(17, -5, 18, -10, '170,150,130', 1, 1.6); });
  /** 圆的薄饼 */
  const bread = (x, y, w) => { ell(x, y + 2, w, w * 0.34); fill('#7a5830'); ell(x, y, w, w * 0.34); fill('#c79a5c'); ink('250,222,168', 1, 1.4); for (const [a, b, c] of [[-0.55, -0.02, 3], [-0.2, 0.14, 2.4], [0.1, -0.14, 3], [0.42, 0.08, 2.6], [0.66, -0.05, 2], [-0.3, -0.16, 2]]) { ell(x + a * w, y + b * w, c, c * 0.5); fill('rgba(112,70,36,0.85)'); } };
  /** 半块掰开的饼：断口朝 e */
  const half = (x, y, w, e, a = 1) => fade(a, () => { shape([[x - e * w * 0.02, y - w * 0.34], [x - e * w, y - w * 0.36, x - e * w, y], [x - e * w, y + w * 0.36, x - e * w * 0.02, y + w * 0.34], [x + e * w * 0.1, y + w * 0.22], [x - e * w * 0.04, y + w * 0.08], [x + e * w * 0.12, y - w * 0.1], [x - e * w * 0.02, y - w * 0.22]]); g.closePath(); fill('#c79a5c'); ink('250,222,168', 1, 1.4); path([[x - e * w * 0.02, y - w * 0.34], [x - e * w * 0.02, y - w * 0.22], [x + e * w * 0.12, y - w * 0.1], [x - e * w * 0.04, y + w * 0.08], [x + e * w * 0.1, y + w * 0.22], [x - e * w * 0.02, y + w * 0.34]]); ink('244,216,164', 1, 1.6); for (const [d, b] of [[0.3, -0.12], [0.5, 0.12], [0.72, -0.04]]) { ell(x - e * w * d, y + b * w, 2.4, 1.3); fill('rgba(112,70,36,0.85)'); } });
  /** 烤鱼：头朝左。eat 从尾巴那边吃掉多少，吃过的地方只剩骨头 */
  const fish = (x, y, k, eat = 0) => at(x, y, 0, () => {
    g.scale(k, k); const F = '244,206,146', cut = lerp(48, -24, eat); 
    if (eat > 0.01) { seg(-24, 0, 50, 0, LINEN, 1, 2); for (let e = -16; e < 46; e += 7) { const h = 10 * (1 - Math.abs(e) / 62); if (e > cut - 2) { seg(e, 0, e + 4, -h, LINEN, 1, 1.4); seg(e, 0, e + 4, h, LINEN, 1, 1.4); } } }
    const B = () => { shape([[-46, 1], [-34, -17, -4, -17], [26, -16, 44, -3], [60, -14], [56, 0], [60, 14], [44, 4], [26, 16, -4, 16], [-34, 16, -46, 1]]); g.closePath(); };
    g.save(); g.beginPath(); const J = [[-80, -40], [cut, -40]]; if (eat > 0.01) for (let n = 0; n <= 8; n++) J.push([cut + (n % 2 ? -5 : 1), -20 + n * 5]); else J.push([90, -40], [90, 40]); J.push([eat > 0.01 ? cut : 90, 40], [-80, 40]); J.forEach(([a, b], n) => (n ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.clip();
    B(); fill('#7a5230'); ink(F, 1, 1.8); g.beginPath(); g.arc(-40, 0, 17, -0.9, 0.9); ink(F, 1, 1.4); for (const e of [-10, 2, 14, 26]) seg(e, -11, e - 5, 10, '44,26,20', 1, 2.4); ell(-35, -4, 2, 2); fill('#1a1420'); ink(F, 1, 1); shape([[-8, -16], [4, -25, 18, -15]]); ink(F, 1, 1.4); g.restore();
  });
  const dish = (x, y, w) => { ell(x, y + w * 0.05, w, w * 0.3); fill('#4a3426'); ink(WOOD, 1, 1); ell(x, y, w, w * 0.29); fill('#6e4c34'); ink('232,190,140', 1, 1.6); ell(x, y, w * 0.8, w * 0.22); ink('232,190,140', 0.5, 0.9); };
  /** 饭桌：矮矮的木桌 */
  const board = (x, y, w) => { for (const e of [-0.72, 0.72]) box(x + e * w - 3, y + 4, 6, w * 0.24, '#4a3826', WOOD, 0.9, 1); ell(x, y + 4, w, w * 0.24); fill('#2c2230'); ell(x, y, w, w * 0.24); fill('#4a382e'); ink(WOOD, 1, 1.6); ell(x, y, w * 0.9, w * 0.2); ink(WOOD, 0.4, 0.8); };
  /** 坐着的门徒们：back 往外退多少；mood(n) 换颜色 */
  const eleven = (now, { back = 0, color, bob = 0, r = 4.9 } = {}) => ELEVEN.forEach(([a, b], n) => { const x = 198 + (a - 198) * (1 + back * 0.55), y = 244 + (b - 244) * (1 + back * 0.45) - Math.abs(Math.sin(now * 3 + n * 1.3)) * 5 * bob; one(x, y, color?.(n) ?? (n ? LAMP : PETER), r, 1, now); });
  const upper = (now, open = 0.25) => { room(now, { FY: 196, door: 348, open, win: 60 }); lamp(200, 118, now, 1, 1); box(178, 124, 46, 5, '#5a4430', WOOD, 1, 1.1); jar(20, 206, 34, 0.9); };
  const smoke = (x, y, now, a, c = '186,200,232', h = 60) => { for (let n = 0; n < 7; n++) { const pts = []; for (let q = 0; q <= 1.01; q += 0.08) pts.push([x - 18 + n * 6 + Math.sin(q * 5 + now * 1.3 + n) * (4 + q * 9), y + 16 - q * h]); path(pts); ink(c, a * (n % 2 ? 0.75 : 0.45), 1.5); } };
  const beams = (x, y, k, r0 = 16, r1 = 40, n = 20, c = GOLD) => { for (let m = 0; m < n; m++) { const t = (m / n) * TAU, q = (m % 2 ? 0.7 : 1) * (r1 - r0) * k; seg(x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * (r0 + q), y + Math.sin(t) * (r0 + q), c, 0.85 * k, 1.4); } };
  /** 路加的「城门外」：山坡、远处的城 */
  const slope = (y) => { g.fillStyle = '#1a2340'; g.fillRect(L, y, R - L, 600); };

  const S = {
    garden({ s, now }) {
      const k = ramp(s, 0, 7); sky(1 - 0.6 * k); dawn(0.12 + 0.55 * k); far(150, 0.9); jerusalem(56, 160, 0.3, now, { lit: 0.5 }); slope(168); seg(L, 168, R, 168, PALE, 0.6, 1); tufts(180, 90, now);
      tomb(318, 204, 0.72, now); for (const [x, y, q] of [[214, 188, 0.8], [386, 236, 1.1], [18, 214, 1]]) olive(x, y, q, now);
      const P = curve([-30, 268], [70, 292], [160, 262], [262, 236]), t = ramp(s, 0, 6.8) * 0.78; road(P, 26, 14); const [x, y] = P(t); prints(P, t - 0.02, WOMAN, 0.9); women(x, y - 8, now, 0.95);
    },
    stone({ s, now }) {
      const k = ramp(s, 0, 5.5); day(0.6); far(140, 0.8); slope(206); seg(L, 206, R, 206, PALE, 0.6, 1); zoom(k * 0.4, 230, 160, 1.4, () => { tomb(218, 218, 1.62, now); for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 200]; ell(20 + a * 380, 236 + b * 30, 3 + b * 4, 2 + a * 2); fill('#3a4058'); ink(STONE, 0.6, 0.8); } women(lerp(-20, 250, k), 252, now, 1.15); rings(lerp(-20, 250, k), 252, ramp(s, 4, 5.4) * 0.8, WOMAN, 2, 12, now); });
    },
    cave({ s, now, p, B }) {
      const st = ramp(s, 0.4, 5.4); cave(now, 1 - p.peep * 0.2); linen(146, 166, 1.1);
      if (B.peter) { const x = 330, y = lerp(150, 196, ramp(s, 0.6, 3)); one(x + 8, y, PETER, 7.4, 1, now); for (let n = 0; n < 12; n++) { const q = (n + 0.5 + ((now * 0.6) % 1)) / 12, a = lerp(x - 6, 222, q), b = lerp(y, 164, q); ell(a, b, 1.5, 1.5); fill(`rgba(${PETER},${ramp(s, 2.6, 4.4) * 0.9})`); } rings(x + 8, y, ramp(s, 4, 6), PETER, 2, 13, now); return; }
      if (B.look) { const x = lerp(330, 92, st); haze(x, 170, 90, 66, 0.75); lamp(x, 156, now, 1, 1); women(x + 26, 236, now, 1.1, 0); prints((q) => [lerp(366, x + 50, q), 252], 1, WOMAN, 1, 0.08); g.setLineDash([4, 4]); g.beginPath(); g.roundRect(68, 146, 150, 20, 9); ink(WOMAN, 0.9 * ramp(s, 4.6, 6.2), 1.4); g.setLineDash([]); return; }
      const k = p.two; angel(72, 226, now, k, 1.1); angel(290, 192, now, k, 0.9); [[158, 0], [182, 8], [206, 0], [134, 8], [230, 8]].forEach(([x, d], n) => { const y = lerp(232, 256, k) + d; wom(x, y, now, lerp(1, 0.75, k), 5); g.beginPath(); g.arc(x, y + 4, 9, Math.PI * 1.1, Math.PI * 1.9); ink(WOMAN, 0.8 * k, 1.4); });
    },
    alive({ s, now }) {
      const k = ramp(s, 0.8, 6); day(0.6); far(140, 0.8); slope(198); seg(L, 198, R, 198, PALE, 0.5, 1);
      // 左边是一座座关着的墓；开着的那一座，脚印往外走
      for (const x of [-250, -170, -90, -8, 72]) fade(0.62, () => tomb(x, 204, 0.5, now, { open: 0 })); tomb(196, 214, 0.86, now, { open: 1 });
      olive(384, 190, 1.2, now); olive(330, 184, 0.8, now); const P = curve([197, 222], [212, 268], [290, 268], [340, 232]); prints(P, k, GOLD, 1.5, 0.07); const [x, y] = P(k); haze(x, y - 8, 120, 90, 0.9 * k + 0.1); gold(x, y - 10, now, 8); beams(x, y - 10, ramp(s, 4, 6.6), 15, 34, 20);
      for (let n = 0; n < 15; n++) { const [a, b, c] = RND[n + 30], q = ramp(s, 2.4 + a * 2, 4 + a * 2.4), fx = 232 + a * 170, fy = 250 + b * 34; seg(fx, fy, fx, fy - 12 * q, LEAF, 0.9, 1.1); if (q > 0.1) for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU + c; ell(fx + Math.cos(t) * 2.4 * q, fy - 13 * q + Math.sin(t) * 2.4 * q, 1.7 * q, 1.7 * q); fill('rgba(240,150,130,0.95)'); } }
    },
    three({ s, now }) {
      const a = ramp(s, 0.2, 2), b = ramp(s, 2.6, 4.4), c = ramp(s, 5, 7.4); sky(1); haze(340, 176, 190, 150, 1.3 * c, '236,166,96');
      hills(196, L, R, 0.8); g.fillStyle = '#141c36'; g.fillRect(L, 195, R - L, 500); seg(L, 196, R, 196, PALE, 0.5, 1);
      // 一：被抓住；二：木头的十字架；三：第三天的日出
      for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + 0.3, r = lerp(90, 24, a); one(72 + Math.cos(t) * r * 1.15, 216 + Math.sin(t) * r * 0.75, FOE, 4.4, a, now); } gold(72, 216, now, 6.6, lerp(1, 0.35, b));
      shape([[140, 230], [170, 178, 200, 178], [232, 178, 262, 230]]); g.closePath(); fill('#1e2744'); ink(STONE, 0.7 * b, 1.2); cross(200, 184, 104, b); fade(b, () => { haze(200, 126, 90, 80, 0.35, FOE); gold(200, 200, now, 5, 0.45); });
      fade(ramp(s, 4.4, 5.6), () => tomb(338, 214, 0.52, now, { open: 1, glow: c * 0.8 })); if (c > 0.01) { const y = lerp(206, 230, c); gold(338, y, now, 8.4, c); beams(338, y, c, 15, 30, 16); } for (const [x, q] of [[116, b], [272, c]]) prints((u) => [lerp(x, x + 30, u), 250], q, GOLD, 1.3, 0.24);
    },
    tell({ s, now, p, B }) {
      upper(now, 0.55); eleven(now, { back: p.no * 0.22 }); for (let n = 0; n < 8; n++) folk(12 + RND[n + 9][0] * 50, 212 + n * 5.5, 0.8);
      const x = lerp(384, 222, p.come); women(x, 240, now, 0.9, 0); for (const d of [Math.PI, Math.PI * 1.35, 0.5]) say(x - 20, 240, d, now + d, WOMAN, p.come * (1 - p.no * 0.6), 52, 20, 0.4);
      if (p.no > 0.01) for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n], t = (now * 0.2 + a) % 1, T = b * TAU, r = 30 + Math.min(t, 0.5) * 70, px = 200 + Math.cos(T) * r * 1.15, py = 238 + Math.sin(T) * r * 0.42 - 14 + Math.max(0, t - 0.5) * 44; ell(px, py, 1.9 - c * 0.6, 1.5); fill(`rgba(${t < 0.5 ? WOMAN : DULL},${p.no * Math.sin(Math.PI * t)})`); }
      if (p.no > 0.01) ELEVEN.forEach(([a, b], n) => { const u = 198 + (a - 198) * (1 + p.no * 0.12), v = 244 + (b - 244) * (1 + p.no * 0.1), T = Math.atan2(244 - v, 198 - u); g.beginPath(); g.arc(u, v, 11, T - 0.9, T + 0.9); ink(n ? PALE : PETER, 0.95 * p.no * ramp(s, 1, 3), 2.2); }); // 挡在前面，听不进去
    },
    names({ s, now }) {
      room(now, { FY: 196, win: 60 }); haze(200, 190, 240, 110, 0.6, WOMAN); for (let n = 0; n < 8; n++) { const [a, b] = RND[n + 5]; wom(60 + n * 40, 184 + b * 10, now, 0.55, 3.6); }
      [[70, 0], [184, 1.5], [298, 3]].forEach(([x, d]) => { const k = ramp(s, d + 0.2, d + 2.2), y = lerp(190, 222, k); wom(x, y, now, 0.4 + 0.6 * k, lerp(4, 12, k)); ell(x + 14, 251, 40, 7); fill(`rgba(8,10,24,${0.5 * k})`); spice(x + 42, lerp(214, 252, k), lerp(0.6, 1.8, k)); smoke(x + 48, lerp(200, 206, k), now, 0.45 * k, '240,206,160', 44); });
    },
    run({ s, now }) {
      day(0.6); far(144, 0.8); slope(168); seg(L, 168, R, 168, PALE, 0.6, 1); tufts(182, 90, now); tomb(322, 206, 0.86, now); olive(196, 184, 0.8, now); house(16, 206, 0.9, now); const P = curve([26, 214], [60, 290], [190, 268], [300, 226]); road(P, 26, 16); const t = ramp(s, 0.2, 5) * 0.9, [x, y] = P(t); prints(P, t - 0.03, PETER, 1.2, 0.08);
      for (let n = 1; n < 7; n++) { const [a, b] = P(Math.max(0, t - n * 0.028)); light(a, b - 8, 5 - n * 0.5, PETER, 0.4 - n * 0.055); } for (let n = 0; n < 9; n++) { const [a, b] = P(Math.max(0, t - 0.04 - n * 0.02)); ell(a, b + 2 - (n % 3) * 3, 3 + n * 0.5, 2); fill(`rgba(${STONE},${0.35 - n * 0.035})`); } one(x, y - 8 - Math.abs(Math.sin(s * 7)) * 4, PETER, 7.2, 1, now);
    },
    land({ s, now, B }) {
      const N = B.back ? 1 : 0, t = ramp(s, 0, 7); if (N) sky(1); else day(0.42); if (N) moon(262, 34, 1); far(136, 0.9); hills(158, L - 80, R + 80, 1); slope(157); seg(L, 158, R, 158, PALE, 0.45, 1); jerusalem(322, 176, 0.46, now, { lit: N ? 1 : 0.6 }); village(52, 184, 0.44, N ? 0.9 : 0.4, now, 0.3); tufts(190, 90, now); olive(152, 196, 0.8, now); olive(222, 206, 0.9, now); olive(20, 262, 1.2, now);
      const P = curve([318, 184], [330, 268], [130, 278], [66, 196]); road(P, 12, 12); const q = N ? lerp(1, 0.1, t) : lerp(0.03, 0.7, t), [x, y] = P(q), [u, v] = P(cl(q + (N ? 0.05 : -0.05))); prints((z) => P(N ? 1 - z * (1 - q) : z * q), 0.98, LAMP, 1, 0.05); dis(x, y - 7, now, 1, 5.4); dis(u, v - 7, now, 1, 5.4); if (N) for (const [a, b] of [[x, y], [u, v]]) { haze(a, b - 7, 34, 26, 0.7); light(a, b - 7, 2.6, GOLD, 1); }
    },
    road({ s, now, p, B }) {
      const m = B.walk ? s * 16 : 0; day(0.45); far(150, 0.9); slope(172); seg(L, 172, R, 172, PALE, 0.5, 1); const X = (x, v = 1) => ((((x + m * v + 420) % 1240) + 1240) % 1240) - 420; for (let n = 0; n < 9; n++) olive(X(n * 138 - 380, 0.8), 190 + (n % 3) * 7, 0.8 + (n % 2) * 0.25, now); for (const [a, b, c] of RND.slice(0, 60)) { const x = X(a * 1240), y = 274 + b * 22; for (const d of [-1, 0, 1]) seg(x, y, x + d * 3, y - 6 - c * 4, LEAF, 0.6, 0.9); }
      quad([[L, 222], [R, 222], [R, 262], [L, 262]], 'rgba(84,76,92,0.85)', GOLD, 0.6, 1); for (const [a, b, c] of RND.slice(70, 130)) { ell(X(a * 1240), 227 + b * 30, 1.6 + c * 2, 1.2); fill(`rgba(${STONE},0.4)`); }
      const x = lerp(150, 126, p.near), S = p.sad, y = 236 + Math.sin(s * 5) * (B.walk ? 1.4 : 0), q = lerp(500, 236, p.near); for (let n = 1; n < 12; n++) { ell(x + 40 + n * 13, 250 + (n % 2) * 4, 2.8, 1.5); fill(`rgba(${LAMP},${(0.7 - n * 0.05) * (1 - p.near * 0.4)})`); } dis(x, y + S * 4, now, lerp(1, 0.55, S), 7); dis(x + 32, y + 8 + S * 4, now, lerp(1, 0.55, S), 7);
      if (p.near < 0.98) fade((1 - p.near) * ramp(s, 0.6, 3), () => { haze(142, 122, 110, 62, 0.8, LAMP); shape([[64, 152], [92, 126, 122, 152]]); g.closePath(); fill('#26304e'); ink(STONE, 0.8, 1.2); cross(93, 141, 62); tomb(182, 152, 0.42, now); });
      if (S < 0.5) { say(x, y, -0.4, now, LAMP, 1 - S, 26, 11, 0.6); say(x + 32, y + 8, Math.PI + 0.4, now + 1.6, LAMP, 1 - S, 26, 11, 0.6); }
      if (p.near > 0.01) { for (let n = 1; n < 12; n++) { ell(q + 8 + n * 13, 250 + (n % 2) * 4, 3, 1.6); fill(`rgba(${GOLD},${0.85 - n * 0.06})`); } gold(q, y, now, 8.4); }
      if (S > 0.01) { say(q, y, Math.PI, now, GOLD, S, 48, 14, 0.45); for (const [a, b] of [[x, y + 4], [x + 32, y + 12]]) for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(a, b + 22 + n * 5, 15 + n * 4, Math.PI * 1.22, Math.PI * 1.78); ink(LAMP, S * (0.8 - n * 0.3), 1.5); } }
    },
    veil({ s, now, p }) {
      const f = p.fall; if (f > 0.01) room(now, { FY: 206 }); else { day(0.4); far(170, 0.8); slope(206); seg(L, 206, R, 206, PALE, 0.5, 1); } const x = 284, y = 178;
      haze(x, y, lerp(70, 230, f), lerp(60, 170, f), 0.7 + 0.3 * f); gold(x, y, now, lerp(12, 16, f)); beams(x, y, f, 26, 66, 28); for (let n = 0; n < 2; n++) ring(x, y, 24 + n * 9, GOLD, 0.6 - n * 0.2, 1.3);
      const y1 = 30 + 206 * p.down; if (f < 0.01) { cloth(194, 30, y1, 96, now); } else { const drop = f * f * 200; if (f < 0.93) cloth(194, 30 + drop, 236 + f * 14, 96 + f * 34, now); g.save(); g.globalAlpha = cl((f - 0.55) * 2.4); shape([[128, 256], [134, 236, 156, 242], [172, 226, 194, 238], [216, 226, 234, 242], [256, 238, 262, 256], [196, 266, 128, 256]]); g.closePath(); fill('#5a628a'); ink(LINEN, 1, 1.5); for (const e of [156, 180, 206, 232]) { g.beginPath(); g.moveTo(e, 240); g.quadraticCurveTo(e + 7, 248, e + 1, 257); ink(LINEN, 0.6, 1); } g.restore(); }
      // 布的这一面，他只是一点灰白的光
      if (f < 0.3) { const a = p.down * ramp(s, 2, 4) * (1 - f * 3.3); ell(194, y, 9, 9); fill(`rgba(${DULL},${0.75 * a})`); ring(194, y, 15, DULL, 0.5 * a, 1.2); }
      for (const [a, b] of [[72, 170], [104, 206]]) { one(a, b, LAMP, 10.5, lerp(0.8, 1, f), now); if (f > 0.4) { light(a, b, 5.4, GOLD, (f - 0.4) * 1.6); beams(a, b, (f - 0.4) * 1.6, 15, 24, 14, LAMP); } } if (f < 0.5) for (let n = 0; n < 3; n++) { const q = 122 + n * 10; seg(q, 187 - n, q + 5, 186.6 - n, LAMP, 0.8 * p.down, 1.6); }
      for (const q of [0.24, 0.48, 0.72]) if (f > 0.7) { ell(lerp(112, 262, q), lerp(194, 180, q), 2.6, 2.6); fill(`rgba(${GOLD},${(f - 0.7) * 3})`); }
    },
    gossip({ s, now }) {
      day(0.35); far(120, 0.6); jerusalem(200, 206, 0.9, now); slope(208); tufts(218, 60, now, 40); const k = ramp(s, 0.2, 3); for (let n = 0; n < 11; n++) { const [a, b] = RND[n + 14], x = 32 + n * 34, y = 168 - b * 26; if (Math.abs(x - 200) < 26) continue; say(x, y, -Math.PI / 2 + (a - 0.5), now + a * 9, n % 2 ? LAMP : GOLD, k, 26, 5, 0.7); } for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 40]; folk(20 + n * 14.6, 213 + b * 10, k, 2.7); }
      dis(120, 254, now, 1, 7.4); dis(152, 266, now, 1, 7.4); say(120, 254, 0, now, LAMP, ramp(s, 2.4, 4), 60, 48, 0.3); gold(262, 256, now, 8.6); ring(262, 256, 17, DULL, 0.85, 1.4);
    },
    prophet({ s, now }) {
      day(0.5); far(150, 0.9); slope(170); seg(L, 170, R, 170, PALE, 0.5, 1); tufts(182, 90, now, 50); const x = 200, y = 212, w = ramp(s, 0.8, 6.4) * 260; haze(x, y, 150, 80, 0.8);
      for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n + 20], t = a * TAU, r = 42 + Math.sqrt(b) * 190, px = x + Math.cos(t) * r * 1.3, py = y + 14 + Math.sin(t) * r * 0.3, on = cl((w - r) / 24); if (py < 178) continue; if (on > 0.02) light(px, py - on * 2, 2.6 + on * 0.9, LAMP, 0.35 + 0.65 * on); if (on < 0.98) { ell(px, py, 2.6, 2.6); fill(`rgba(${DULL},${0.6 * (1 - on)})`); } }
      for (let n = 0; n < 4; n++) { const r = w - n * 26; if (r > 14) { ell(x, y + 8, r * 1.3, r * 0.32); ink(GOLD, 0.85 * (1 - n * 0.22) * cl((300 - w) / 60 + 0.35), 1.5); } } gold(x, y, now, 10); beams(x, y, 1, 17, 30, 18);
    },
    cross({ s, now }) {
      sky(0.7); { const q = g.createLinearGradient(0, -60, 0, 200); q.addColorStop(0, 'rgba(60,24,40,0.2)'); q.addColorStop(1, 'rgba(150,64,54,0.55)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } far(176, 0.7); shape([[150, 260], [220, 176, 286, 170], [352, 170, 430, 260]]); g.closePath(); fill('#241c30'); ink(STONE, 0.8, 1.4); g.fillStyle = '#1b1a2e'; g.fillRect(L, 236, R - L, 400); seg(L, 236, R, 236, PALE, 0.4, 1);
      const k = ramp(s, 0.6, 5.4), P = curve([84, 218], [150, 244], [210, 214], [284, 184]), [x, y] = P(k); cross(300, 176, 128, 0.35 + 0.65 * ramp(s, 1.6, 4.6)); [[26, 208, PRIEST], [50, 224, PRIEST], [28, 240, PRIEST], [58, 198, KING], [70, 244, KING]].forEach(([a, b, c], n) => one(a + Math.min(k, 0.35) * 70, b, c, 6.4, 1, now)); for (let n = 0; n < 3; n++) { const q = (now * 0.4 + n / 3) % 1, X = 112 + q * 40; path([[X, 210], [X + 9, 219], [X, 228]]); ink(PRIEST, (1 - k) * Math.sin(Math.PI * q), 1.8); }
      for (const [a, b] of [[-20, -10], [-18, 12], [20, -8], [22, 12]]) one(x + a, y + b, FOE, 5.4, ramp(s, 0.4, 1.8), now); prints(P, k, GOLD, 1.1, 0.07); gold(x, y, now, 7.6, lerp(1, 0.5, ramp(s, 5, 7))); 
    },
    chain({ s, now }) {
      const up = ramp(s, 0.6, 3), out = ramp(s, 4.6, 7); sky(1 - 0.2 * up); far(170, 0.6); ground(188, '#161e38'); haze(200, 96, 210, 130, (0.3 + 0.7 * up) * (1 - out)); 
      for (let n = 0; n < 48; n++) { const [a, b] = RND[n + 110]; folk(66 + (n % 24) * 11.4 + a * 6, 226 + b * 38, lerp(0.75 + 0.25 * up, 0.5, out), 3.2); }
      // 围住众人的锁链：盼望的时候从中间断开，后来又合上了
      const op = up * (1 - out); for (let n = 0; n < 40; n++) { const T0 = (n / 40) * TAU - Math.PI / 2, near = Math.max(0, 1 - Math.abs(Math.atan2(Math.sin(T0 + Math.PI / 2), Math.cos(T0 + Math.PI / 2))) / 1.15), x = 200 + Math.cos(T0) * (166 + op * 14) + Math.sign(Math.cos(T0) || 1) * near * op * 50, yy = 246 + Math.sin(T0) * 40 + near * op * 14 * Math.sin(n * 5); const u = Math.atan2(Math.cos(T0) * 40, -Math.sin(T0) * 166); at(x, yy, u, () => { ell(0, 0, 15.5, n % 2 ? 6.6 : 2.6); ink('24,28,44', 1, 6); ell(0, 0, 15.5, n % 2 ? 6.6 : 2.6); ink('190,176,166', 1, 2.8); }); }
      if (out < 0.98) { gold(200, 96, now, 12, 1 - out); beams(200, 96, op, 20, 46, 22); } g.setLineDash([3, 4]); ring(200, 96, 12, DULL, out * 0.9, 1.4); g.setLineDash([]);
    },
    third({ s, now }) {
      const T = cl(s / 7) * 2.82, d = Math.floor(T), q = T - d, h = Math.sin(Math.PI * cl(q)); sky(1 - 0.75 * h); dawn(h * 0.75); sun(lerp(400, 0, q), 176 - h * 124, 12, 1); far(166, 0.95); slope(200); seg(L, 200, R, 200, PALE, 0.6, 1); tomb(210, 220, 1.2, now, { open: 0 }); olive(30, 232, 1.1, now); olive(384, 240, 1.2, now);
      for (let n = 0; n < 3; n++) { const k = n <= d ? ramp(T, n + 0.08, n + 0.4) : 0, x = 296 + n * 13; if (k > 0) seg(x, 152, x - 2, 152 + 24 * k, '255,240,204', 1, 3); } // 石壁上刻的日子
      dis(110, 262, now, 0.8, 6.6); dis(140, 268, now, 0.8, 6.6);
    },
    news({ s, now }) {
      day(0.55); far(140, 0.8); slope(176); seg(L, 176, R, 176, PALE, 0.5, 1); tufts(190, 80, now, 50); tomb(318, 204, 0.84, now, { glow: 1 }); const k = ramp(s, 0.2, 4.6), x = lerp(292, 176, k), y = lerp(226, 246, k), z = ramp(s, 3.6, 5.6); prints((q) => [lerp(312, x + 12, q), lerp(226, y + 8, q)], 1, WOMAN, 1.1, 0.07); women(x + 24, y - Math.abs(Math.sin(s * 6)) * 3 * (1 - z), now, 0.95, 0); for (const e of [-0.2, 0.2]) say(x - 20, y, Math.PI + e, now + e * 4, WOMAN, z, 40, 10, 0.4);
      [[92, 226], [70, 246], [96, 262], [44, 230], [50, 264], [118, 246]].forEach(([a, b], n) => { const u = a - z * 20; dis(u, b, now, 1, 5.2); for (let m = 0; m < 8; m++) { const t = (m / 8) * TAU; seg(u + Math.cos(t) * 9, b + Math.sin(t) * 9, u + Math.cos(t) * (9 + 6 * z), b + Math.sin(t) * (9 + 6 * z), LAMP, z * 0.9, 1.3); } });
      if (z > 0) { haze(108, 118, 74, 48, 0.55 * z); fade(z, () => { box(76, 112, 66, 20, '#343b58', STONE, 1, 1.2); linen(109, 111, 0.36); angel(58, 122, now, 1, 0.42); angel(160, 98, now, 1, 0.42); }); }
    },
    unseen({ s, now }) {
      day(0.5); far(132, 0.8); slope(172); seg(L, 172, R, 172, PALE, 0.5, 1); const k = ramp(s, 0.2, 3.4); tomb(186, 194, 1.2, now, { inside: () => at(0, -10, 0, () => { box(-17, 0, 34, 4, '#4a5070', STONE, 1, 0.9); linen(0, -2, 0.24); }) }); [[238, 206], [256, 196], [274, 210]].forEach(([a, b], n) => dis(lerp(430, a, ramp(s, n * 0.3, 3 + n * 0.3)), b, now, 1, 5)); g.setLineDash([3, 3]); ring(186, 164, 15, GOLD, ramp(s, 3.2, 4.6) * 0.95, 1.6); g.setLineDash([]);
      // 说这话的两个人，和就站在他们旁边的他
      g.fillStyle = 'rgba(16,22,42,0.8)'; g.fillRect(L, 230, R - L, 400); seg(L, 230, R, 230, GOLD, 0.6, 1.1); dis(96, 256, now, 1, 8); dis(130, 264, now, 1, 8); say(96, 250, -0.9, now, LAMP, k, 36, 12, 0.4); const z = ramp(s, 4, 6.4); haze(210, 258, 90, 50, 0.4 + 0.6 * z); gold(lerp(240, 200, z), 258, now, 9.4); ring(lerp(240, 200, z), 258, 18, DULL, 0.9, 1.5);
    },
    slow({ s, now }) {
      day(0.35); far(150, 0.7); slope(186); seg(L, 186, R, 186, PALE, 0.5, 1); scroll(200, 96, 250, 74, 1, 1, 5); haze(200, 96, 190, 80, 0.4); const k = ramp(s, 0.5, 6.5); 
      for (const x of [108, 268]) { for (let n = 0; n < 22; n++) { const [a, b] = RND[n + (x > 200 ? 30 : 0)], q = (now * 0.13 + a) % 1, px = lerp(200 + (b - 0.5) * 220, x + 16, q), py = lerp(140, 232, q * q); seg(px, py, px + 5, py, GOLD, Math.sin(Math.PI * q) * 0.95, 1.7); } wick(x, 252, 1.35, 0.02 + 0.12 * k, now); for (let n = 0; n < 2; n++) { const pts = []; for (let q = 0; q <= 1.01; q += 0.1) pts.push([x + 24 + n * 4 + Math.sin(q * 5 + now + n) * 5 * q, 236 - q * 30]); path(pts); ink(DULL, 0.6 * (1 - 0.6 * k), 1.2); } dis(x - 38, 250, now, 0.8, 7.4); }
    },
    glory({ s, now }) {
      const k = ramp(s, 0.2, 7.4), z = ramp(s, 5, 7.8); sky(1); haze(356, 40, 260 * (0.6 + 0.4 * z), 180 * (0.6 + 0.4 * z), 0.5 + 0.5 * z); haze(356, 40, 90, 70, z, HOLY); for (let n = 0; n < 22; n++) { const t = Math.PI * (0.45 + (n / 21) * 0.85), q = n % 2 ? 60 : 88; seg(356 + Math.cos(t) * 26, 40 + Math.sin(t) * 26, 356 + Math.cos(t) * q * (0.5 + 0.5 * z), 40 + Math.sin(t) * q * (0.5 + 0.5 * z), HOLY, 0.3 + 0.55 * z, 1.3); }
      shape([[L, 120], [-60, 130, 20, 128], [80, 132, 110, 196], [150, 250, 200, 246], [250, 240, 280, 180], [306, 118, 352, 100], [500, 60, R, 40], [R, 700], [L, 700], [L, 120]]); g.closePath(); fill('#1a2340'); ink(STONE, 0.9, 1.6); shape([[82, 140], [112, 200], [150, 252, 200, 248], [250, 242, 280, 184], [266, 260, 200, 268], [130, 268, 82, 140]]); g.closePath(); fill('rgba(110,40,44,0.45)');
      cross(152, 236, 66, 1); at(226, 246, 0, () => { g.scale(0.34, 0.34); box(-34, -56, 68, 56, '#363d5c', STONE, 1, 3); box(-20, -44, 40, 44, DARK, STONE, 1, 3); disc(-62, -22, 26); });
      const H = (q) => (q < 0.3 ? [lerp(20, 96, q / 0.3), lerp(122, 152, (q / 0.3) ** 3)] : q < 0.62 ? [lerp(96, 238, (q - 0.3) / 0.32), 152 + Math.sin(Math.min(1, ((q - 0.3) / 0.32) * 0.62) * Math.PI) * 0 + lerp(0, 82, Math.sin((Math.PI * (q - 0.3)) / 0.32 / 1.6))] : [lerp(238, 352, (q - 0.62) / 0.38), lerp(227, 86, Math.sin((Math.PI / 2) * ((q - 0.62) / 0.38)))]); for (let q = 0; q < k - 0.02; q += 0.03) { const [a, b] = H(q); ell(a, b, 2.3, 1.7); fill(`rgba(${GOLD},0.85)`); } const [x, y] = H(k); gold(x, y, now, lerp(7, 12, z)); beams(x, y, z, 18, 40, 20);
    },
    books({ s, now }) {
      sky(1); ground(206, '#161e38'); const x = 200, y = 226, S = [[52, 128, 60, 48], [112, 78, 60, 48], [200, 56, 76, 54], [288, 78, 60, 48], [348, 128, 60, 48]]; haze(x, y, 170, 80, 0.8);
      S.forEach(([a, b, w, h], n) => { const k = ramp(s, 0.2 + n * 1.2, 1.7 + n * 1.2); haze(a, b, 70, 50, 0.6 * k); if (n === 0) { fade(0.35 + 0.65 * k, () => scroll(a, b, w, h, k, 1, 2)); } else fade(0.35 + 0.65 * k, () => scroll(a, b, w * lerp(0.3, 1, k), h, k, 1, 2)); const P = curve([a, b + h / 2 + 4], [a, b + 80], [x + (a - x) * 0.4, y - 40], [x + (a - x) * 0.06, y - 12]); if (k > 0.3) { line(P, 0, cl((k - 0.3) / 0.7), GOLD, 0.95, 1.6); for (let m = 0; m < 3; m++) { const [u, v] = P((now * 0.25 + m / 3) % 1); if (k > 0.95) { ell(u, v, 2.4, 2.4); fill(`rgb(${GOLD})`); } } } });
      gold(x, y, now, lerp(8, 13, ramp(s, 2, 7.4))); dis(118, 258, now, 1, 7.6); dis(282, 258, now, 1, 7.6);
    },
    edge({ s, now, p }) {
      const w = p.low; sky(0.5); dawn(0.5 + 0.35 * w); { haze(48, 132, 260, 130, 0.5 + 0.5 * w, '240,150,86'); } sun(48, lerp(82, 138, w), 14); far(160, 1); slope(174); seg(L, 174, R, 174, PALE, 0.6, 1); tufts(190, 90, now, 60); house(322, 218, 1.25, now, { lit: 0.25 + 0.6 * w }); house(396, 200, 0.8, now, { lit: 0.5, stair: 0 }); olive(188, 192, 0.8, now); const P = (q) => [lerp(420, -60, q), 250 - Math.sin(q * Math.PI) * 4 - cl(q - 0.5) * 50]; road(P, 30, 12);
      const [x, y] = P(lerp(0.36, 0.7, p.on)); prints(P, lerp(0.36, 0.7, p.on), GOLD, 1.2, 0.03); gold(lerp(x, x + 34, p.ask), y - 6, now, 8.4); const A = [lerp(272, 58, p.ask), 246], C = [lerp(300, 132, p.ask), lerp(254, 262, p.ask)]; 
      if (p.ask > 0.01) for (const [a, b] of [A, C]) { prints((q) => [lerp(286, a + 10, q), lerp(262, b + 9, q)], p.ask, LAMP, 1, 0.09); say(a, b, Math.atan2(y - 6 - b, x + 34 - a), now, LAMP, p.ask, 26, 11, 0.6); } dis(...A, now, 1, 6.6); dis(...C, now, 1, 6.6);
    },
    door({ s, now }) {
      const k = ramp(s, 0.2, 4.4), d = ramp(s, 1, 5); sky(0.8); dawn(0.4 - 0.25 * d); far(170, 0.9); slope(204); seg(L, 204, R, 204, PALE, 0.5, 1); house(200, 226, 2.2, now, { lit: 0.35 + 0.65 * d, up: 1 }); haze(200, 214, 130, 70, 0.4 + 0.6 * d); quad([[178, 226], [222, 226], [270, 290], [130, 290]], `rgba(246,206,128,${0.22 * d})`);
      [[GOLD, 60, 256, 8.4, 0], [LAMP, 24, 262, 6.6, 1], [LAMP, -6, 254, 6.6, 1.6]].forEach(([c, a, b, r, w], n) => { const t = ramp(s, w * 0.5, 4 + w * 0.7), Q = [200, 206, 193][n], x = lerp(a, Q, t), y = lerp(b, [186, 212, 214][n], ramp(s, w * 0.5 + 1.8, 4 + w * 0.7)); prints((q) => [lerp(a, x, q), lerp(b, Math.max(226, y), q) + 8], t, c, 1.1, 0.09); one(x, y, c, r, 1, now); });
    },
    table({ s, now, p, B }) {
      const G = p.gone, b = p.br; room(now, { FY: 190, win: 60, view: () => { const q = g.createLinearGradient(0, 76, 0, 122); q.addColorStop(0, '#24304e'); q.addColorStop(1, '#a86a48'); g.fillStyle = q; g.fillRect(30, 70, 70, 60); } }); lamp(330, 116, now, 1, 1.1); box(306, 122, 48, 5, '#5a4430', WOOD, 1, 1.1); haze(200, 190, 200, 110, 0.8 - 0.4 * G); mat(200, 200, 34); gold(200, 182, now, 10.5, 1 - G); board(200, 240, 116); for (const [x, y] of [[140, 236], [262, 236]]) { shape([[x - 7, y - 13], [x - 7, y, x, y], [x + 7, y, x + 7, y - 13]]); g.closePath(); fill('#7a4a34'); ink('232,170,120', 1, 1.3); } jar(312, 212, 40, 0.95);
      const ly = lerp(236, 132, p.up * (1 - G)); if (G < 0.02) haze(200, ly, 90, 60, 0.9 * p.up); if (b < 0.02) { bread(200, ly, 29); if (p.up > 0.6) beams(200, ly, (p.up - 0.6) * 2.5, 34, 50, 18, HOLY); } else { const go = B.p.gone ? 1 : ramp(s, 3.4, 6.4), op = lerp(3, 30, cl(b * 1.6)); for (const e of [-1, 1]) half(lerp(200 - e * -op, 200 + e * 84, go), lerp(ly, 218, go), 25, -e); if (go < 0.9) beams(200, ly, cl(b * 1.4) * (1 - go), 6, 34, 16, HOLY); for (let n = 0; n < 9; n++) { const [a, c] = RND[n]; ell(180 + a * 40, lerp(ly, 238 + c * 6, ramp(s, 0.8, 2.6 + a)), 1.7, 1.3); fill('rgba(250,222,168,0.95)'); } }
      if (G > 0.01) { g.setLineDash([4, 4]); ring(200, 182, 12 + G * 5, GOLD, 0.85 * G, 1.6); g.setLineDash([]); for (let n = 0; n < 26; n++) { const t = (n / 26) * TAU, q = ramp(s, 0, 4), r = 16 + q * (34 + RND[n][0] * 46); ell(200 + Math.cos(t) * r, 182 + Math.sin(t) * r * 0.8, 1.8 * (1 - q * 0.4), 1.8 * (1 - q * 0.4)); fill(`rgba(${GOLD},${G * (1 - q) * 0.95})`); } }
      for (const x of [70, 330]) { dis(x, 226, now, 1, 8.2); if (G > 0.01) light(x, 226, 4.4, GOLD, G); }
    },
    burn({ s, now }) {
      sky(1); const k = ramp(s, 0.6, 5); far(150, 0.5); ground(210, '#1a1c36'); haze(200, 210, 260, 120, k); 
      // 两盏灯，就是路上那两盏；这一次烧旺了
      { const P = (q) => [lerp(R, L, q), 236]; quad([[L, 226], [R, 226], [R, 250], [L, 250]], 'rgba(84,76,92,0.6)', GOLD, 0.5, 1); } fade(0.9, () => scroll(200, 74, 190, 58, 1, 1, 4)); haze(200, 74, 150, 66, 0.6); for (const x of [122, 262]) { for (let n = 0; n < 18; n++) { const [a, b] = RND[n + (x > 200 ? 50 : 20)], q = (now * 0.22 + a) % 1; seg(lerp(200 + (b - 0.5) * 160, x + 28, q), lerp(110, 190, q), lerp(200 + (b - 0.5) * 160, x + 28, q) + 5, lerp(110, 190, q), GOLD, Math.sin(Math.PI * q), 1.8); } wick(x, 244, 1.7, 0.14 + 0.86 * k, now); dis(x - 48, 240, now, 1, 9); light(x - 48, 240, 5.4 * k, '255,186,96', k); }
    },
    simon({ s, now }) {
      upper(now, 0.12); const k = ramp(s, 0.2, 2.6), z = ramp(s, 2, 4.4); eleven(now, { bob: 0.5 }); for (let n = 0; n < 6; n++) folk(12 + RND[n + 9][0] * 50, 214 + n * 7, 0.9);
      one(142, 230, PETER, 8, 1, now); for (const d of [-0.9, 0.2, 2.4]) say(142, 230, d, now + d, PETER, z, 40, 13, 0.4); haze(142, 168, 60, 44, z); for (let n = 0; n < 3; n++) { ell(142 + 2 - n * 2, 214 - n * 8, 1.6 + n * 0.5, 1.6 + n * 0.5); fill(`rgba(${GOLD},${z})`); } one(130, 172, PETER, 4.6, z, now); gold(156, 168, now, 7.4, z); beams(156, 168, z, 12, 22, 14);
      for (const [d, a, b] of [[0, 236, 236], [0.4, 262, 244]]) { const x = lerp(400, a, ramp(s, d, 2.6 + d)); dis(x, b, now, 1, 6.4); light(x, b, 3, GOLD, 1); } 
    },
    retell({ s, now }) {
      room(now, { FY: 196 }); jar(20, 206, 34, 0.9); eleven(now); const a = ramp(s, 0.4, 2.6), b = ramp(s, 3.2, 5.4); for (const x of [188, 216]) { dis(x, 242, now, 1, 7); light(x, 242, 3.2, GOLD, 1); } say(188, 238, -2.2, now, LAMP, a, 40, 13, 0.4); say(216, 238, -0.9, now, LAMP, b, 40, 13, 0.4);
      fade(a, () => { haze(104, 118, 96, 58, 0.9); const P = curve([176, 108], [140, 158], [90, 92], [30, 132]); road(P, 9, 16); olive(150, 100, 0.5, now); olive(62, 98, 0.5, now); const q = 0.25 + 0.45 * ramp(s, 1, 4.6); [[0, GOLD, 5], [0.12, LAMP, 4], [0.2, LAMP, 4]].forEach(([d, c, r]) => { const [x, y] = P(q + d - 0.1); one(x, y - 5, c, r, 1, now); }); });
      fade(b, () => { haze(300, 116, 80, 58, 1); const o = 4 + 13 * ramp(s, 4.6, 6.6); half(300 - o, 114, 27, 1); half(300 + o, 114, 27, -1); beams(300, 114, 1, 40, 56, 18, HOLY); });
    },
    midst({ s, now, p }) {
      upper(now, 0.12); const f = p.fear, h = p.here; eleven(now, { back: f * 0.75 }); for (const x of [30, 372]) { dis(x, 232, now, 1, 6); } haze(198, 236, 170, 84, h); gold(198, 236, now, lerp(4, 11, h), h * (1 - f * 0.75)); if (f > 0.01) { haze(198, 220, 70, 64, f, '170,190,236'); light(198, 236, 11, '196,210,244', f * 0.55); } for (let n = 0; n < 3; n++) { const q = ramp(s, 0.8 + n * 0.6, 3 + n * 0.6) * (1 - f); ell(198, 240, 22 + n * 22 * q, 9 + n * 8 * q); ink(GOLD, h * (0.9 - n * 0.22) * (1 - f), 1.5); }
      if (f > 0.01) { for (let n = 0; n < 5; n++) { const e = (n - 2) * 13, X = 198 + e + Math.sin(now * 0.8 + n) * 4, top = 150 + Math.abs(n - 2) * 15, B = () => { shape([[X - 10, 236], [X - 16 + Math.sin(now + n) * 5, 206, X - 2, 188], [X + 8, 172, X + Math.sin(now * 1.2 + n) * 9, top], [X + 14, 176, X + 8, 198], [X + 4 + Math.sin(now + n * 2) * 5, 214, X + 10, 236]]); g.closePath(); }; B(); fill(`rgba(190,206,244,${0.2 * f})`); ink('200,214,244', 0.5 * f, 1); } ELEVEN.forEach(([a, b], n) => { const x = 198 + (a - 198) * (1 + f * 0.75 * 0.55), y = 244 + (b - 244) * (1 + f * 0.75 * 0.45); for (let m = 1; m < 5; m++) { const u = m * 0.05 * f; ell(lerp(x, 198, u * 1.6), lerp(y, 244, u * 1.6), 2.6 - m * 0.4, 2 - m * 0.3); fill(`rgba(${n ? LAMP : PETER},${f * (0.8 - m * 0.15)})`); } }); }
    },
    marks({ s, now }) {
      // 一团金光里有四处小缺口（上面两处、下面两处），更亮的白金光从缺口透出来；旁边地上四枚方头铁钉
      room(now, { FY: 196 }); const x = 200, y = 134, k = ramp(s, 0.4, 5.4); haze(x, y, 210, 150, 1); haze(x, y, 128, 108, 1); { const q = g.createRadialGradient(x, y, 10, x, y, 84); q.addColorStop(0, `rgba(${GOLD},0.85)`); q.addColorStop(0.75, `rgba(${GOLD},0.5)`); q.addColorStop(1, `rgba(${GOLD},0)`); ell(x, y, 84, 84); fill(q); } gold(x, y, now, 13);
      [[-52, -36, 0.5, 0], [50, -40, -0.4, 0.7], [-46, 42, -0.3, 1.4], [54, 36, 0.4, 2.1]].forEach(([a, b, r, d]) => { const q = ramp(s, 0.5 + d, 2 + d), T = Math.atan2(b, a); if (q < 0.01) return; haze(x + a * 1.12, y + b * 1.12, 46, 42, q, HOLY); haze(x + a, y + b, 22, 22, q, '255,255,250');
        for (let n = 0; n < 9; n++) { const [c, d1] = RND[n + Math.round(d * 20)], z = (now * 0.22 + c) % 1, u = T + (d1 - 0.5) * 1.1; ell(x + a + Math.cos(u) * (8 + z * 58), y + b + Math.sin(u) * (8 + z * 46), 1.8, 1.8); fill(`rgba(255,250,232,${q * Math.sin(Math.PI * z)})`); }
        at(x + a, y + b, r, () => { shape([[0, -9 * q], [4.5, -3, 3, 1], [4, 5, 0, 9 * q], [-4.5, 4, -3, -1], [-4, -5, 0, -9 * q]]); g.closePath(); fill('#fffaf0'); ink('150,104,44', 0.9, 1.3); }); });
      // 门徒一点点靠近来看，身后的影子跟着变亮
      [[30, 232, 96, 222], [4, 262, 72, 250], [62, 280, 116, 268], [370, 232, 304, 222], [398, 262, 330, 250], [340, 280, 286, 268]].forEach(([a, b, c, d], n) => { const q = ramp(s, 1 + n * 0.25, 5 + n * 0.25), u = lerp(a, c, q), v = lerp(b, d, q), e = u < x ? -1 : 1; ell(u + e * 8, v + 11, 20, 4.4); fill(`rgba(${[8, 10, 22].map((m, i) => Math.round(lerp(m, [214, 176, 104][i], q))).join()},${lerp(0.75, 0.6, q)})`); one(u, v, n ? LAMP : PETER, 7, lerp(0.7, 1, q), now); light(u, v, 3.4, GOLD, q); });
      [[146, 264, 0.12], [182, 272, -0.16], [214, 262, 0.2], [250, 272, -0.08]].forEach(([a, b, r]) => at(a, b, r, () => { ell(2, 4, 13, 2.4); fill('rgba(6,8,18,0.6)'); path([[-7, -2.2], [15, 0], [-7, 2.2]]); g.closePath(); fill('#7d8396'); ink('214,218,232', 1, 1); box(-11, -5, 4.6, 10, '#8f95a8', '232,236,246', 1, 1.1); }));
    },
    touch({ s, now }) {
      upper(now, 0.12); const x = 200, y = 226; haze(x, y, 200, 100, 1); { const q = ramp(s, 0, 2); if (q < 0.98) smoke(x, y, now, 1 - q, '200,214,244', 96); } ell(x, y + 30, 44, 8); fill('rgba(5,8,18,0.75)'); gold(x, y, now, 19); ring(x, y, 27, GOLD, 0.9, 2);
      const T = [[-2.75, 0.8], [-0.3, 1.6], [2.5, 2.4], [0.6, 3.2]]; T.forEach(([t, d], n) => { const k = ramp(s, d, d + 2.2), r = lerp(150, 50, k), a = x + Math.cos(t) * r, b = y + Math.sin(t) * r * lerp(0.45, 0.85, k); one(a, b, n ? LAMP : PETER, 7.4, 1, now); if (k > 0.9) { light(a, b, 4, GOLD, (k - 0.9) * 10); for (let m = 0; m < 5; m++) { const u = t + Math.PI + (m - 2) * 0.5; seg(a - Math.cos(t) * 2 + Math.cos(u + Math.PI) * 11, b + Math.sin(u + Math.PI) * 11, a + Math.cos(u + Math.PI) * 16, b + Math.sin(u + Math.PI) * 16, GOLD, (k - 0.9) * 9, 1.4); } } }); [[40, 226], [62, 252], [96, 268], [304, 268], [340, 250], [366, 226], [330, 214]].forEach(([a, b]) => dis(a, b, now, 0.85, 4.8));
    },
    fire({ s, now }) {
      room(now, { FY: 196, win: 60 }); lamp(170, 118, now, 1, 1); box(148, 124, 46, 5, '#5a4430', WOOD, 1, 1.1); jar(20, 206, 34, 0.9); eleven(now, { bob: 1 }); [30, 372].forEach((x) => dis(x, 240, now, 1, 6)); const k = ramp(s, 1, 4); gold(198, 230, now, 10.5); haze(198, 230, 130, 70, 0.8); say(198, 230, -0.75, now, GOLD, 1, 56, 16, 0.4);
      // 墙边的小炭火，上面烤着鱼
      const x = 292, y = 192; haze(x, y - 18, 80, 60, 0.5 + 0.5 * k, '240,140,80'); quad([[x - 36, y], [x - 28, y - 20], [x + 28, y - 20], [x + 36, y]], '#4a3a3a', STONE, 1, 1.4); for (let n = 0; n < 9; n++) { ell(x - 22 + n * 5.6, y - 21, 3.6, 2.6); fill(n % 2 ? '#e0703c' : '#8a3a2c'); } for (let n = 0; n < 5; n++) { const h = 6 + 4 * Math.sin(now * 7 + n * 2); shape([[x - 20 + n * 10, y - 22], [x - 16 + n * 10, y - 26, x - 20 + n * 10, y - 22 - h], [x - 24 + n * 10, y - 26, x - 20 + n * 10, y - 22]]); fill('rgba(255,190,96,0.95)'); } for (const e of [-32, 32]) { shape([[x + e - 11, y - 18], [x + e - 11, y - 33, x + e, y - 34], [x + e + 11, y - 33, x + e + 11, y - 18]]); g.closePath(); fill('#565a70'); ink(STONE, 1, 1.2); } quad([[x - 40, y - 34], [x + 40, y - 34], [x + 38, y - 39], [x - 38, y - 39]], '#6a6e84', STONE, 1, 1.1); fish(x, y - 48, 0.56); fade(k, () => smoke(x, y - 68, now, 0.7, '224,214,200', 44));
    },
    fish({ s, now }) {
      room(now, { FY: 150 }); const k = ramp(s, 0.2, 2.6), e = ramp(s, 3.4, 7.6); board(200, 226, 168); haze(200, 150, 220, 110, 0.8); gold(200, 130, now, 14); beams(200, 130, e, 23, 38, 18); const x = lerp(330, 200, k), y = lerp(250, 216, k); dish(x, y, 92); fish(x - 4, y - 5, 1.2, e); [[36, 200], [62, 246], [372, 200], [330, 262], [110, 276], [276, 280]].forEach(([a, b], n) => { dis(a, b, now, 1, 7); if (n === 3) return; }); one(lerp(364, 330, k), 262, LAMP, 7.6, 1, now);
    },
    law({ s, now }) {
      sky(1); ground(212, '#161e38'); const x = 200, y = 240; haze(x, y, 150, 70, 0.9); const K3 = [0, 1, 2].map((n) => ramp(s, 0.2 + n * 2.1, 2 + n * 2.1)); [70, 200, 330].forEach((a, n) => { const k = K3[n]; haze(a, 118, 80, 80, 0.7 * k); const P = curve([a, 176], [a, 206], [lerp(a, x, 0.6), 210], [x + (a - x) * 0.09, y - 10]); line(P, 0, k, GOLD, 0.95, 1.8); });
      // 律法：西奈山和两块石版；先知的书：一卷；诗篇：琴和一卷
      fade(0.4 + 0.6 * K3[0], () => { path([[6, 176], [40, 84], [58, 98], [78, 54], [100, 92], [112, 82], [134, 176]]); g.closePath(); fill('#26304e'); ink(STONE, 0.9, 1.4); for (const [a, q] of [[46, -0.07], [84, 0.07]]) at(a, 170, q, () => { g.beginPath(); g.rect(-15, -56, 30, 56); fill('#8a8a96'); ink('255,240,204', 1, 1.6); for (let n = 0; n < 6; n++) seg(-10, -48 + n * 8, 10 - (n % 3) * 3, -48 + n * 8, '48,48,66', 1, 2); }); });
      fade(0.4 + 0.6 * K3[1], () => scroll(200, 122, 92, 84, 0.2 + 0.8 * K3[1], 1, 2));
      fade(0.4 + 0.6 * K3[2], () => { scroll(330, 148, 84, 44, 1, 1, 2); at(330, 116, 0, () => { shape([[-22, 0], [-40, -30, -24, -58]]); ink(GOLD, 1, 4); shape([[22, 0], [40, -30, 24, -58]]); ink(GOLD, 1, 4); seg(-30, -54, 30, -54, GOLD, 1, 3.4); shape([[-24, -2], [0, 12, 24, -2], [22, -14, 0, -12], [-22, -14, -24, -2]]); g.closePath(); fill('#6a4a2c'); ink(GOLD, 1, 1.6); for (let n = -3; n <= 3; n++) { const w = K3[2] * Math.sin(now * 14 + n) * 0.9; g.beginPath(); g.moveTo(n * 6, -53); g.quadraticCurveTo(n * 5.4 + w, -32, n * 4, -10); ink('255,240,204', 1, 1.1); } }); });
      gold(x, y, now, 9 + 5 * K3[2]); beams(x, y, K3[2], 20, 34, 18); [[40, 252], [86, 266], [130, 254], [270, 254], [314, 266], [360, 252]].forEach(([a, b]) => dis(a, b, now, 1, 5.6));
    },
    minds({ s, now }) {
      // 一扇扇关着的窗，一扇扇开了；光照进来，书卷上的字看清楚了
      const k = ramp(s, 0.6, 6); g.fillStyle = '#1a2342'; g.fillRect(L, -400, R - L, 1100); for (let y = -89, m = 0; y < 196; y += 15, m++) { seg(L, y, R, y, STONE, 0.13, 0.6); for (let x = L + (m % 2) * 20; x < R; x += 40) seg(x, y, x, Math.min(196, y + 15), STONE, 0.1, 0.6); } ground(196, '#242840'); 
      for (let n = -3; n < 6; n++) { const x = 90 + n * 118, o = ramp(s, 0.5 + Math.abs(n) * 1.2, 2.5 + Math.abs(n) * 1.2), w = 28; haze(x, 92, 60, 64, o); box(x - w, 56, w * 2, 72, `rgb(${Math.round(lerp(10, 255, o))},${Math.round(lerp(16, 226, o))},${Math.round(lerp(34, 158, o))})`, STONE, 1, 2.2); quad([[x - w, 128], [x + w, 128], [lerp(x, 200, 0.2) + 40, 262], [lerp(x, 200, 0.2) - 40, 262]], `rgba(255,226,158,${0.1 * o})`); { const X = lerp(x + w, x - w - 18, o), sk = Math.sin(o * Math.PI) * 8 + o * 5; quad([[x - w, 56], [X, 56 - sk], [X, 128 + sk], [x - w, 128]], '#5a4430', WOOD, 1, 1.6); for (let m = 1; m < 4; m++) { const u = lerp(x - w, X, m / 4), v = (sk * m) / 4; seg(u, 57 - v, u, 127 + v, WOOD, 0.65, 1.1); } for (const u of [70, 114]) seg(x - w, u, X, u + (u < 90 ? -sk : sk) * 0.6, WOOD, 0.9, 2.4); } seg(x - w - 4, 130, x + w + 4, 130, STONE, 1, 3); }
      haze(200, 236, 170, 60, 0.4 + 0.6 * k); scroll(200, 236, 170, 48, k, 1, 4); [[26, 224], [52, 250], [84, 226], [92, 270], [316, 226], [348, 250], [374, 224], [308, 270], [146, 280], [200, 282], [254, 280]].forEach(([a, b], n) => { const q = ramp(s, 1.4 + (n % 5) * 0.8, 3.2 + (n % 5) * 0.8); one(a, b, n ? LAMP : PETER, 6.6, 0.7 + 0.3 * q, now); light(a, b, 4 * q, GOLD, q); });
    },
    nations({ s, now }) {
      // 从高处看下去：中间是耶路撒冷，路往四面八方去
      sky(1); g.fillStyle = '#18213d'; g.fillRect(L, 60, R - L, 700); hills(62, L, R, 0.9); tufts(80, 200, now, 60); const T = [[44, 112, 0.24], [124, 84, 0.18], [300, 88, 0.19], [368, 128, 0.25], [30, 214, 0.32], [372, 224, 0.33], [116, 276, 0.4], [300, 282, 0.4], [-120, 130, 0.27], [-150, 240, 0.4], [520, 120, 0.27], [560, 246, 0.4]];
      T.forEach(([x, y, k], n) => { const q = ramp(s, 0.6 + n * 0.12, 3.8 + n * 0.32), P = curve([200, 186], [lerp(200, x, 0.3), 186 + (y > 180 ? 34 : -20)], [lerp(200, x, 0.7), y + (n % 2 ? 14 : -4)], [x, y]); line(P, 0, 1, STONE, 0.35, 3); line(P, 0, q, GOLD, 1, 2); const [a, b] = P(q); light(a, b, 4, LAMP, 1); light(a, b, 2, GOLD, 1); village(x, y, k, ramp(s, 3.4 + n * 0.3, 4.6 + n * 0.3), now, n * 0.07); }); haze(200, 176, 100, 60, 1); jerusalem(200, 196, 0.42, now);
    },
    witness({ s, now }) {
      sky(1); ground(210, '#1a1e38'); haze(200, 110, 170, 100, 1); gold(200, 104, now, 14); beams(200, 104, 1, 23, 42, 22); for (let n = 0; n < 11; n++) { const e = n - 5, x = 200 + e * 34, y = 236 - Math.abs(e) * Math.abs(e) * 0.7 + (n % 2) * 16, d = 0.4 + Math.abs(e) * 0.75, k = ramp(s, d, d + 1.4), P = curve([200, 118], [200 + e * 8, 160], [x + 6, 170], [x + 12, y - 16]); if (k > 0 && k < 1) { const [a, b] = P(k); light(a, b, 3.4, GOLD, 1); } one(x - 2, y + 18, n === 5 ? PETER : LAMP, 6.4, 1, now); wick(x + 1, y, 0.72, k > 0.95 ? 0.75 : 0, now); }
    },
    power({ s, now }) {
      const k = ramp(s, 1, 6); sky(1); haze(200, -30, 280, 190, 0.6 + 0.4 * k); fade(0.75, () => { jerusalem(70, 206, 0.62, now, { lit: 0.7, gate: 0 }); }); for (const [x, q] of [[-190, 0.9], [330, 0.7], [440, 0.9], [560, 0.8]]) house(x, 214, q, now, { lit: 0.6, stair: 0 }); ground(214, '#161e38');
      // 城里的一间屋子，墙剖开来看得见里面：他们留在这里。光从高处落下来，披在每个人身上
      box(100, 150, 200, 104, '#26324f', STONE, 1, 2); for (let y = 158, m = 0; y < 254; y += 9, m++) for (let x = 100 + (m % 2) * 10; x < 300; x += 20) seg(x, y, x, Math.min(254, y + 9), STONE, 0.14, 0.6); seg(92, 150, 308, 150, STONE, 1, 4); for (let n = 0; n < 6; n++) box(300, 254 - 17 * (n + 1), 6 + (5 - n) * 9, 17, '#2a3856', PALE, 0.8, 0.9); box(114, 166, 172, 88, '#141b33', WOOD, 1, 1.6); haze(200, 218, 110, 50, 0.4 + 0.6 * k); seg(114, 184, 286, 184, WOOD, 0.7, 2); lamp(142, 201, now, 0.7, 0.6); box(130, 204, 24, 3, '#5a4430', WOOD, 1, 0.9); box(236, 192, 16, 14, '#0a1022', STONE, 1, 1.4); jar(272, 220, 17, 0.9);
      for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 60], q = (now * (0.16 + c * 0.08) + b) % 1, x = 200 + (a - 0.5) * lerp(80, 190, q), y = lerp(-50, 236, q); seg(x, y, x + (x - 200) * 0.03, y + 13, n % 2 ? GOLD : HOLY, k * Math.sin(Math.PI * q) * 0.95, 1.7); }
      for (let n = 0; n < 11; n++) { const x = 128 + n * 14.4, y = 222 + (n % 2) * 18, z = ramp(s, 3 + n * 0.16, 5 + n * 0.16); one(x, y, n === 5 ? PETER : LAMP, 4.6, 1, now); for (let m = 0; m < 2; m++) { g.beginPath(); g.arc(x, y + 1, 8 + m * 3.2, Math.PI * (1.5 - 0.62 * z), Math.PI * (1.5 + 0.62 * z)); ink(m ? GOLD : HOLY, z * (1 - m * 0.3), 1.6); } }
    },
    lead({ s, now }) {
      day(0.55); far(136, 0.8); shape([[L, 210], [-60, 204, 60, 196], [160, 186, 230, 150], [290, 122, 350, 150], [460, 190, R, 196], [R, 700], [L, 700], [L, 210]]); g.closePath(); fill('#1c2542'); ink(PALE, 0.7, 1.2); jerusalem(48, 204, 0.5, now); village(368, 168, 0.36, 0.7, now, 0.2); tufts(216, 70, now, 60); for (const [x, y, k] of [[176, 188, 0.7], [214, 168, 0.6], [262, 152, 0.55], [300, 252, 1.2], [130, 270, 1.2]]) olive(x, y, k, now); const P = curve([52, 206], [90, 268], [250, 246], [330, 172]); road(P, 18, 9); const t = 0.2 + ramp(s, 0, 6.8) * 0.72; prints(P, t, GOLD, 1, 0.04); for (let n = 11; n > 0; n--) { const q = t - 0.05 - n * 0.032; if (q < 0) continue; const [a, b] = P(q); one(a, b - 6 + (n % 2) * 6, n === 1 ? PETER : LAMP, 4.5, 1, now); } const [x, y] = P(t); gold(x, y - 7, now, 8); haze(x, y - 7, 60, 44, 0.7);
    },
    bless({ s, now, p, B }) {
      const u = p.up, k = B.p.up ? 1 : ramp(s, 0.4, 4.4); day(0.55); far(164, 0.8); shape([[L, 236], [40, 226, 200, 206], [360, 226, R, 236], [R, 700], [L, 700], [L, 236]]); g.closePath(); fill('#1c2542'); ink(PALE, 0.7, 1.2); olive(26, 236, 1.3, now); olive(374, 238, 1.4, now); village(-80, 234, 0.5, 0.6, now); tufts(244, 50, now, 60);
      const y = lerp(182, 40, u); if (u > 0.01) { haze(200, 0, 220, 130, u); { const q = g.createLinearGradient(0, y, 0, 206); q.addColorStop(0, `rgba(${GOLD},${0.4 * u})`); q.addColorStop(1, `rgba(${GOLD},0)`); quad([[190, y], [210, y], [222, 206], [178, 206]], q); } for (let n = 0; n < 34; n++) { const [a, b] = RND[n], q = (now * 0.12 + a) % 1; ell(200 + (b - 0.5) * lerp(46, 16, q), lerp(204, y + 18, q), 1.9, 1.9); fill(`rgba(${GOLD},${u * Math.sin(Math.PI * q)})`); } }
      haze(200, y, 150, 100, 0.9); gold(200, y, now, 13); beams(200, y, 0.6 + 0.4 * u, 21, 34, 18);
      // 祝福：一层一层的弧往下铺开，光落到每一个人身上
      for (let n = 0; n < 4; n++) { const q = (now * 0.16 + n / 4) % 1, r = 26 + q * 78; g.beginPath(); g.ellipse(200, y + 2, r * 1.9, r * 0.78, 0, Math.PI * 0.08, Math.PI * 0.92); ink(n % 2 ? GOLD : HOLY, k * (1 - u) * Math.sin(Math.PI * q) * 0.95, 1.8); } for (let n = 0; n < 44; n++) { const [a, b, c] = RND[n + 90], q = (now * 0.2 + a) % 1, e = b - 0.5; ell(200 + e * lerp(40, 300, q), lerp(y + 6, 248, q), 1.6 + c * 0.7, 1.6 + c * 0.7); fill(`rgba(${GOLD},${k * (1 - u) * Math.sin(Math.PI * q)})`); }
      for (let n = 0; n < 11; n++) { const e = n - 5, x = 200 + e * 27, yy = 246 + (n % 2) * 16; one(x, yy, n === 4 ? PETER : LAMP, 6, 1, now); light(x, yy, 3 * k, GOLD, k * ramp(s, 1.5, 4) + (B.p.up ? 0.5 : 0)); }
    },
    home({ s, now }) {
      day(0.6); far(136, 0.8); slope(176); seg(L, 176, R, 176, PALE, 0.5, 1); jerusalem(118, 200, 0.74, now); olive(316, 194, 0.9, now); olive(372, 206, 1.1, now); tufts(212, 70, now, 60); const P = curve([440, 236], [300, 296], [150, 276], [118, 208]); road(P, 28, 12); const t = 0.36 + ramp(s, 0, 6.8) * 0.56; for (let n = 0; n < 11; n++) { const q = t - n * 0.036, [a, b] = P(q), z = 1 - q * 0.25; for (let m = 0; m < 2; m++) { ell(a + 10 + m * 7, b + (m ? 4 : 0), 2.2, 1.3); fill(`rgba(${GOLD},0.7)`); } const yy = b - 8 - Math.abs(Math.sin(s * 4 + n * 1.4)) * 8; one(a, yy + (n % 2) * 6, n ? LAMP : PETER, 6 * z, 1, now); light(a, yy + (n % 2) * 6, 3 * z, GOLD, 1); } haze(P(t - 0.18)[0], P(t - 0.18)[1] - 8, 110, 50, 0.7);
    },
    praise({ s, now }) {
      const k = ramp(s, 0.4, 5); day(0.45); far(140, 0.5); ground(190, '#22294a'); colonnade(L, 74, 194, 62); colonnade(326, R, 194, 62); temple(200, 212, 1.04, now, { door: 0.35, glow: 0.6 + 0.4 * k }); for (let n = 0; n < 34; n++) { const [a, b] = RND[n + 70]; folk(L + 20 + n * 36, 226 + b * 10, 0.8, 2.8); }
      for (let n = 0; n < 11; n++) { const e = n - 5, x = 200 + e * 30, y = 256 + (5 - Math.abs(e)) * 3.4, z = ramp(s, Math.abs(e) * 0.4, 1.6 + Math.abs(e) * 0.4); one(x, lerp(y + 26, y, z), n === 4 ? PETER : LAMP, 6.2, 1, now); light(x, lerp(y + 26, y, z), 3.2, GOLD, z); }
      for (let n = 0; n < 11; n += 2) { const e = n - 5; say(200 + e * 30, 252 + (5 - Math.abs(e)) * 3.4, -Math.PI / 2 + e * 0.05, now + n * 1.3, n % 4 ? HOLY : GOLD, k, 34, 13, 0.62); } haze(200, 130, 150, 120, 0.5 * k);
    },
  };
  return { ...S, halt: S.road, scoff: S.tell, unveil: S.veil, vanish: S.table };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
