// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约翰福音》第 19 章故事版的画面：荆棘冠和紫袍、铺石地的审判席、髑髅地、没有缝的里衣、「我渴了」、两道细光、园子里的新墓。
// 布景和光色照第 18 章的 trialProps。受难不画身体：十字架上只有一点金光，天暗下来；断气以后只剩一圈淡淡的细线。
// 血和水只画两道细光。细麻布条平摊着，香料放在旁边。凯撒画成一顶月桂枝编的冠。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { HOLY, MARY, NICO, PHAR, RND, STONE, WINE, WOOD } from './john-1.js';
import { FOE, trialProps } from './john-18.js';

export const WOMAN = '250,208,216', JOSEPHA = '178,216,112', LINEN = '236,230,214', LEAF = '150,206,150';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('带去鞭打了', 'flog', 6.5),
  b('用荆棘编了一顶冠冕', 'thorns', 7),
  b('披上一件紫袍', 'robe', 6.5, { on: 1 }),
  b('犹太人的王万岁', 'robe', 6.5, { on: 1, hail: 1 }),
  b('我把他带出来给你们', 'front', 6, { out: 1 }),
  b('看，这个人', 'front', 6.5, { out: 1, man: 1 }),
  b('钉十字架！钉十字架', 'front', 6, { out: 1, roar: 1 }),
  b('按那律法他是该死的', 'front', 6.5, { out: 1, law: 1 }),
  b('更加害怕', 'ask', 6.5, { fear: 1 }),
  b('你不知道我有权释放你', 'ask', 7, { fear: 1, power: 1 }),
  b('从上面赐给你的', 'ask', 7, { fear: 1, above: 1 }),
  b('就不是凯撒的朋友', 'caesar', 7),
  b('坐上了审判席', 'seat', 7, { sit: 1 }),
  b('看，你们的王', 'seat', 6, { sit: 1, king: 1 }),
  b('除掉他！除掉他', 'seat', 6, { sit: 1, king: 1, roar: 1, z: 1 }),
  b('除了凯撒，我们没有王', 'seat', 6.5, { sit: 1, king: 1, wreath: 1 }),
  b('他们就把耶稣带走了', 'taken', 6.5),
  b('自己背着十字架', 'carry', 7.5),
  b('一边一个，耶稣在中间', 'skull', 7.5, { up: 1 }),
  b('写了一块牌子', 'board', 6.5, { put: 1 }),
  b('许多犹太人都读了', 'board', 6.5, { put: 1, read: 1 }),
  b('不要写『犹太人的王』', 'write', 6.5, { ask: 1 }),
  b('我写了的，就写了', 'write', 6, { ask: 1, stay: 1 }),
  b('分成四份', 'share', 6.5),
  b('从上到下整片织成', 'tunic', 7),
  b('抽签看归谁吧', 'lots', 6.5),
  b('站在耶稣十字架旁边的', 'near', 7),
  b('妇人，看，你的儿子', 'near', 6.5, { son: 1, z: 1 }),
  b('看，你的母亲', 'near', 6, { son: 1, mother: 1 }),
  b('接到了自己家里', 'home', 7),
  b('我渴了', 'thirst', 6.5),
  b('蘸满酸酒的海绵', 'sponge', 7),
  b('尝了那酸酒，说', 'done', 7, { full: 1 }),
  b('交出了灵', 'done', 7, { full: 1, gone: 1 }),
  b('第二天就是安息日', 'eve', 7),
  b('就没有打断他的腿', 'spare', 6.5),
  b('立刻有血和水流出来', 'pierce', 7),
  b('他的见证是真的', 'tell', 7),
  b('一根也不会被折断', 'lamb', 6.5),
  b('他们要看着自己所刺的那一位', 'gaze', 6.5),
  b('要把耶稣的身体领走', 'joseph', 7),
  b('约有一百罗马磅', 'spices', 7),
  b('用细麻布条加上香料', 'linen', 7.5),
  b('园子里有一座新墓', 'tomb', 8),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { robe: { on: 0, hail: 0 }, front: { out: 0, man: 0, roar: 0, law: 0 }, ask: { fear: 0, power: 0, above: 0 }, seat: { sit: 0, king: 0, roar: 0, wreath: 0, z: 0 }, skull: { up: 0 }, board: { put: 0, read: 0 }, write: { ask: 0, stay: 0 }, near: { son: 0, mother: 0, z: 0 }, done: { full: 0, gone: 0 } });

/** 第 20 章也用：荆棘圈、紫袍、三个木架、细麻布条、香料、园子里的墓 */
export function passionProps(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K;
  const T = trialProps(K), { box, cross, day, fade, far, ground, haze, one, quad, rope, shape, sun, tufts, bend } = T;
  /** 荆棘圈：几股带长刺的枝子绞在一起；k 编了几成 */
  const thorns = (x, y, w, k = 1, a = 1) => fade(a, () => at(x, y, 0, () => { const N = 60, z = w / 90; for (let m = 0; m < 3; m++) { const pts = []; for (let n = 0; n <= N * k; n++) { const t = -Math.PI / 2 + (n / N) * TAU, j = Math.sin(n * 0.63 + m * 2.1) * 6 * z; pts.push([Math.cos(t) * (w + j), Math.sin(t) * (w * 0.36 + j * 0.7)]); } if (pts.length < 2) continue; path(pts); ink('26,18,16', 1, 6.5 * z + 1); path(pts); ink(['126,96,62', '150,116,76', '104,82,56'][m], 1, 4 * z + 0.6); } for (let n = 0; n < 34 * k; n++) { const t = -Math.PI / 2 + ((n + 0.4) / 34) * TAU, e = n % 3 === 1 ? -0.6 : 1, X = Math.cos(t) * w, Y = Math.sin(t) * w * 0.36, u = t + (RND[n][0] - 0.5) * 1.1, q = (12 + RND[n][1] * 9) * z * e; path([[X - 2 * z, Y - 1.6 * z], [X + Math.cos(u) * q, Y + Math.sin(u) * q * 0.8], [X + 2 * z, Y + 1.6 * z]]); g.closePath(); fill('#c9ab7a'); ink('70,50,34', 0.8, 0.6 * z + 0.2); } }));
  /** 紫袍：两边提着，中间垂下来一大幅，褶子往下散；中心在 (x, y) */
  /** 披开的紫袍：领口弯弯一道，两边斜斜散下去，底下一圈金边 */
  // 紫袍平摊在地上（k 大小，u 摊开了多少）
  const robeFlat = (x, y, k = 1, u = 1) => at(x, y, 0, () => { g.scale(k * lerp(0.25, 1, u), k); path([[-56, -13], [-30, -15], [54, -14], [72, 10], [26, 14], [-18, 12], [-72, 14]]); g.closePath(); fill('#5b2f7c'); ink('214,170,246', 1, 1.6); for (const e of [-40, -15, 12, 38]) { seg(e, -12, e * 1.2, 11, '30,14,50', 0.6, 2.4); seg(e + 2, -12, e * 1.2 + 2, 11, '190,146,232', 0.5, 0.9); } path([[-70, 10], [-18, 8], [26, 10], [70, 6]]); ink(GOLD, 0.9, 1.6); });
  /** 叠好的一件衣服 */
  const folded = (x, y, k, c = '#b9ad90', line = '244,222,200') => at(x, y, 0, () => { g.scale(k, k); quad([[-34, -14], [34, -14], [42, 12], [-42, 12]], c, line, 1, 1.5); quad([[-42, 12], [42, 12], [42, 20], [-42, 20]], c, line, 1, 1.2); seg(-42, 16, 42, 16, '20,18,30', 0.5, 1.2); shape([[-13, -14], [0, -3, 13, -14]]); ink('20,18,30', 0.8, 2); for (const e of [-1, 1]) { shape([[e * 34, -14], [e * 17, -5, e * 20, 12]]); ink(line, 0.7, 1.1); } });
  const X3 = [[92, 196, 96], [200, 182, 118], [308, 196, 96]], P3 = X3.map(([x, y, h]) => [x, y + 3 - h * 0.76]);
  const hillH = (x) => 246 - 66 * Math.exp(-(((x - 200) / 170) ** 2));
  const hill = (c = '#1f2846') => { const pts = []; for (let x = L; x <= R; x += 6) pts.push([x, hillH(x) + Math.sin(x * 0.09) * 1.6]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); path(pts); ink(STONE, 0.85, 1.5); for (let n = 0; n < 50; n++) { const [a, d, e] = RND[n + 70], x = -60 + a * 520, y = hillH(x) + 8 + d * 60; path([[x, y], [x + 6 + e * 6, y - 4], [x + 15 + e * 8, y + 2]]); ink(STONE, 0.35, 0.8); } };
  /** 天色：0 白天，1 全暗 */
  const gloomy = (k) => { day(0.8 * (1 - k)); if (k > 0.01) { g.fillStyle = `rgba(3,5,14,${0.7 * k})`; g.fillRect(L * 3, -900, 4000, 2000); } };
  /** 三个架子；mid 当中那点金光还有几成，gone 交出灵以后的细圈，two 两边的光 */
  const three = (now, { mid = 1, gone = 0, two = 0.9, r = 8, board = 1 } = {}) => { X3.forEach(([x, y, h], n) => { cross(x, y + 3, h); if (n !== 1) light(...P3[n], 5, LAMP, two); }); if (board) plate(200, 74, 0.34); const [x, y] = P3[1]; if (mid > 0.02) { haze(x, y, 120 * mid, 90 * mid, mid); one(x, y, GOLD, r, mid, now); for (const q of [6, 13]) ring(x, y, r + q, GOLD, 0.6 * mid, 1.1); } if (gone > 0.02) ring(x, y, 11, GOLD, 0.7 * gone, 1.3); };
  /** 三种文字的牌子：三行笔画各不相同的短道，不成字 */
  const plate = (x, y, k, done = 1) => at(x, y, 0, () => { g.scale(k, k); box(-66, -32, 132, 64, '#d8c8a4', WOOD, 1, 1.8); for (const q of [-12, 8]) seg(-62, q + 1, 62, q + 0.4, '150,120,80', 0.35, 0.9); const row = (y0, f, m, d) => { for (let n = 0; n < m; n++) if (cl(done * 3 - d) * m > n) f((n - (m - 1) / 2) * (92 / m) + (Math.floor(n / 4) - 1) * 7, y0, RND[n + d * 13]); }; row(-19, (X, Y, [a, c]) => { seg(X + 4, Y - 5, X - 3 + a * 2, Y - 5, '60,36,24', 1, 2.6); seg(X + 3, Y - 5, X + 3 - c * 4, Y + 5, '60,36,24', 1, 1.8); if (a > 0.5) seg(X - 3, Y + 5, X + 3, Y + 5, '60,36,24', 1, 2.2); }, 11, 0); row(0, (X, Y, [a, c]) => { seg(X - 2.5, Y - 6, X - 2.5, Y + 6, '60,36,24', 1, 2); if (a > 0.35) seg(X - 2.5, Y - 6 + c * 4, X + 3, Y - 2 + a * 5, '60,36,24', 1, 1.5); if (a < 0.6) seg(X + 3, Y - 6, X + 3, Y + 6, '60,36,24', 1, 1.6); }, 12, 1); row(19, (X, Y, [a, c]) => { if (a < 0.4) { ell(X, Y, 2.8, 3.4 + c); ink('60,36,24', 1, 1.6); } else if (a < 0.7) { seg(X - 3, Y + 5, X, Y - 5, '60,36,24', 1, 1.7); seg(X, Y - 5, X + 3, Y + 5, '60,36,24', 1, 1.7); } else { shape([[X + 3, Y - 4], [X - 4, Y - 6, X - 3, Y], [X - 3, Y + 6, X + 3, Y + 4]]); ink('60,36,24', 1, 1.7); } }, 11, 2); for (const e of [-44, 44]) { seg(e, -36, e, -25, '40,28,20', 1, 4); seg(e, -36, e, -25, '196,166,120', 1, 2.4); } });
  /** 月桂冠：两枝叶子弯上来，顶上留个缺口，底下系带——罗马皇帝的 */
  const laurel = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, 0, 70, 60, 0.8, '232,196,110'); for (const e of [-1, 1]) { const P = (q) => { const t = Math.PI / 2 - e * (0.12 + q * 2.5); return [Math.cos(t) * 32, Math.sin(t) * 30]; }; path([...Array(20)].map((_, n) => P(n / 19))); ink('150,112,50', 1, 2.4); for (let n = 0; n < 11; n++) { const q = 0.06 + n * 0.09, [X, Y] = P(q), [U, V] = P(q + 0.05), d = Math.atan2(V - Y, U - X); for (const f of [-0.62, 0.62]) at(X, Y, d + f, () => { path([[0, 0], [5, -3], [12, 0], [5, 3]]); g.closePath(); fill('#c79a4e'); ink('255,232,170', 1, 0.8); }); } } for (const e of [-1, 1]) { shape([[0, 30], [e * 6, 36, e * 5, 46]]); ink('200,90,80', 1, 3); } ell(0, 31, 4, 3); fill('#a8483e'); }));
  /** 香料：陶罐和布袋，开着口，里面是黄褐的碎末 */
  const sack = (x, y, k, c = '#a8743c') => at(x, y, 0, () => { g.scale(k, k); if (c === '#c9a24a') { shape([[-8, -34], [-9, -29, -7, -27], [-22, -21, -18, -9], [-13, 1, 0, 1], [13, 1, 18, -9], [22, -21, 7, -27], [9, -29, 8, -34]]); g.closePath(); fill('#8a5236'); ink('240,186,136', 1, 1.4); for (const q of [-20, -16]) { shape([[-17, q], [0, q + 5, 17, q]]); ink('240,186,136', 0.6, 0.9); } ell(0, -34, 9, 3); fill(c); ink('240,186,136', 1, 1.3); return; } shape([[-12, 0], [-24, -7, -17, -20], [-13, -26, -16, -31], [-8, -28, -4, -32], [1, -28, 5, -32], [9, -28, 15, -31], [12, -25, 17, -19], [24, -6, 12, 0], [0, 3, -12, 0]]); g.closePath(); fill('#8a7452'); ink('232,204,158', 1, 1.4); for (const [a, d] of [[-9, -14], [-1, -3], [8, 13]]) { shape([[a, -25], [(a + d) / 2 + 2, -14, d, -4]]); ink('50,38,28', 0.6, 1); } ell(0, -30, 13, 4); fill(c); ink('232,204,158', 0.8, 1); for (let n = 0; n < 9; n++) { ell(-8 + n * 2, -31 - Math.sin((n / 8) * Math.PI) * 3 + (n % 2) * 1.6, 1.1, 1); fill('rgba(255,226,170,0.9)'); } });
  /** 一条细麻布：窄窄的，平平展开，k 展开几成，左头还卷着 */
  const strip = (x, y, w, k, sl = 0) => { const W = w * k; at(x, y, sl, () => { quad([[-w / 2, -5], [-w / 2 + W, -5], [-w / 2 + W + 3, 6], [-w / 2 + 2, 6]], '#d8d1bd', LINEN, 1, 1.1); for (let n = 1; n < 12; n++) if (n / 12 < k) seg(-w / 2 + (n / 12) * w, -4, -w / 2 + (n / 12) * w + 1, 5, '130,120,104', 0.35, 0.7); seg(-w / 2 + 4, 1, -w / 2 + W, 1, '130,120,104', 0.35, 0.7); if (k < 0.99) { ell(-w / 2 + W, 0, 7, 9); fill('#efe9d8'); ink(LINEN, 1, 1.2); ell(-w / 2 + W, 0, 3, 4.4); ink('130,120,104', 0.8, 1); } }); };
  /** 山壁上凿出来的墓：方口在 (x, y)（门槛中间），k=1 时口高 44。open 0 石头挡着，1 滚到左边 */
  const disc = (x, y, r, roll = 0) => { ell(x + r * 0.13, y, r, r); fill('#3a4058'); ink(STONE, 0.7, 1); ell(x, y, r, r); fill('#565970'); ink(STONE, 1, 1.6); ell(x, y, r * 0.9, r * 0.9); ink(STONE, 0.3, 0.8); for (let n = 0; n < 26; n++) { const [a, c, d] = RND[n], t = a * TAU + roll, q = Math.sqrt(c) * r * 0.82, px = x + Math.cos(t) * q, py = y + Math.sin(t) * q; seg(px, py, px + 3 + d * 5, py - 2 - d * 2, STONE, 0.42, 0.8); } };
  const tomb = (x, y, k, now, { open = 1, glow = 0, inside } = {}) => at(x, y, 0, () => { g.scale(k, k); shape([[-150, 3], [-142, -44, -106, -62], [-92, -92, -48, -94], [-10, -112, 36, -98], [86, -96, 104, -62], [142, -44, 152, 3]]); g.closePath(); fill('#2a3250'); ink(STONE, 0.95, 1.5); for (let n = 0; n < 34; n++) { const [a, c, d] = RND[n + 60], px = -128 + a * 256, py = -8 - c * (88 - Math.abs(px) * 0.45); if (Math.abs(px) < 34 && py > -60) continue; path([[px, py], [px + 6 + d * 8, py - 4 - d * 4], [px + 16 + d * 8, py + 1]]); ink(STONE, 0.3, 0.8); } for (const [e, h] of [[-118, 12], [-96, 9], [112, 12], [92, 8]]) for (const d of [-1, 0, 1]) seg(e, -1, e + d * 5, -h, LEAF, 0.8, 1); box(-27, -50, 54, 50, '#363d5c', STONE, 0.9, 1.3); box(-19, -43, 38, 43, '#070b17', STONE, 1, 1.4); if (glow) { haze(0, -20, 60, 46, glow, HOLY); g.fillStyle = `rgba(${HOLY},${0.45 * glow})`; g.fillRect(-18, -42, 36, 42); } inside?.(); quad([[-92, 0], [40, 0], [40, 6], [-92, 6]], '#1b2240', STONE, 0.75, 1); disc(lerp(1, -58, open), -23, 26, -open * 2.2); });
  const flowers = (x0, x1, y0, dy, now, a = 1, m = 40) => fade(a, () => { for (let n = 0; n < m; n++) { const [p, q, r] = RND[n + 30], x = x0 + p * (x1 - x0), y = y0 + q * dy, h = 8 + r * 6; seg(x, y, x + Math.sin(now + n), y - h, LEAF, 0.9, 1); for (let e = 0; e < 5; e++) { const t = (e / 5) * TAU + r; ell(x + Math.sin(now + n) + Math.cos(t) * 2.3, y - h + Math.sin(t) * 2.1, 1.6, 1.6); fill(n % 3 === 0 ? 'rgba(226,120,116,0.95)' : n % 3 === 1 ? 'rgba(244,236,214,0.95)' : 'rgba(178,150,226,0.95)'); } } });
  const wom = (x, y, now, a = 1, r = 5.4) => one(x, y, WOMAN, r, a, now);
  return { ...T, X3, P3, robeFlat, disc, folded, flowers, gloomy, hill, hillH, laurel, plate, sack, strip, thorns, three, tomb, wom };
}

const sets = (K) => {
  /** 推近：k 从 0 到 1，(x, y) 挪到画面中间，放大到 z 倍 */
  const push = (k, x, y, z) => { const q = lerp(1, z, k); K.g.translate(lerp(0, 200 - x * q, k), lerp(0, 148 - y * q, k)); K.g.scale(q, q); };
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K;
  const T = passionProps(K), { P3, bend, bound, box, robeFlat, club, court, cross, crown, curve, day, fade, far, flowers, foe, folded, gloomy, ground, haze, hill, hillH, house, jerusalem, jesus, lamb, lamp, laurel, loved, olive, one, palace, plate, priest, prints, quad, road, robe, room, rope, ruler, sack, say, scroll, shape, spear, steps, stool, stone, strip, sun, thorns, three, tomb, tufts, wall, wom } = T;
  const gold = (x, y, now, r = 9, a = 1) => { haze(x, y, r * 8, r * 6, a); one(x, y, GOLD, r, a, now); for (const q of [6, 13]) ring(x, y, r + q, GOLD, 0.55 * a, 1.1); };
  const mary = (x, y, now, a = 1, r = 6) => one(x, y, MARY, r, a, now);
  /** 戴着荆棘圈、背后是紫袍的耶稣 */
  // 光上什么也不加：紫袍平摊在一边，荆棘圈平放在另一边。fy = 地面离光多远
  const mocked = (x, y, k, now, fy = 40) => { robeFlat(x - 84 * k, y + fy, k * 0.72); thorns(x + 76 * k, y + fy, 32 * k, 1); gold(x, y, now, 10.5 * k); };
  const crowd = (now, r, y0 = 218, n = 84, tx = 160, ty = 140) => { for (let m = 0; m < n; m++) { const [a, c, d] = RND[m + 20], x = L + ((a * 1240 + m * 97) % 1240), y = y0 + c * 46 - r * 5 * Math.max(0, Math.sin(now * 5 + m)); if (m % 3) priest(x, y, 1, 4.6); else foe(x, y, 1, 4.2); if (r > 0.1 && m % 4 === 0) say(x, y, Math.atan2(ty - y, tx - x), now * 1.4 + m, FOE, r, 48, 8, 0.4); } };
  /** 近看十字架：竖木从下面上来，横木横过去；光在交叉的地方 */
  const near = (x, y, foot = 400) => { box(x - 9, y - 70, 18, foot - y + 70, '#4c382a', WOOD, 1, 1.6); box(x - 84, y - 9, 168, 18, '#5a4230', WOOD, 1, 1.6); for (const d of [-4, 3]) { seg(x + d, y + 12, x + d, Math.min(300, foot - 2), WOOD, 0.4, 0.9); seg(x - 80, y + d, x + 80, y + d, WOOD, 0.4, 0.9); } plate(x, y - 48, 0.62); };

  return {
    flog({ s, now }) {
      // 院子里的石柱；鞭子落下来，光暗一暗。只画鞭梢划过的弧
      court(); box(188, 60, 24, 146, '#4a5170', STONE, 1, 1.7); box(180, 50, 40, 12, '#59607c', STONE, 1, 1.4); box(178, 204, 44, 12, '#59607c', STONE, 1, 1.4); ell(200, 128, 15, 5); ink('150,118,78', 1, 4); const hit = (n) => { const q = (s - 0.8 - n * 1.5) / 1.5; return q > 0 && q < 1 ? Math.sin(Math.PI * q) : 0; }, h = [0, 1, 2, 3].map(hit), sum = Math.max(...h), x = 200, y = 184; rope(bend([214, 130], [252, 160], [226, 206]), 3.4); haze(x, y, 110, 80, 1 - sum * 0.6); bound(x, y, now, lerp(14, 12, ramp(s, 0, 6)), 1, 0); ring(x, y, 28, GOLD, 0.5, 1.1);
      for (const e of [-1, 1]) { const m = e < 0 ? 0 : 1, q = Math.max(h[m], h[m + 2]), X = x + e * 118, Y = 206; foe(X, Y, 1, 8); at(X - e * 8, Y - 14, 0, () => { g.scale(e, 1); g.rotate(lerp(-0.9, 0.1, q)); seg(0, 0, -20, -14, '120,88,56', 1, 5); for (let n = 0; n < 3; n++) { shape([[-20, -14], [-44, -46 + n * 12 + q * 12, -72 - q * 8, -26 + n * 13 + q * 10]]); ink('60,44,34', 1, 3.2); shape([[-20, -14], [-44, -46 + n * 12 + q * 12, -72 - q * 8, -26 + n * 13 + q * 10]]); ink('196,160,116', 1, 1.6); } }); if (q > 0.05) for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(x + e * 18, y - 4, 26 + n * 7, e > 0 ? -1.1 : Math.PI + 0.1, e > 0 ? -0.1 : Math.PI + 1.1); ink('255,176,150', q * (0.9 - n * 0.2), 2.2); } }
    },
    thorns({ s, now }) {
      g.fillStyle = '#1a1c36'; g.fillRect(L, -400, R - L, 1100); wall(L, -120, 1240, 340, '#1f2745', 22); haze(200, 140, 210, 130, 0.7, COALY); const k = ramp(s, -0.6, 6); for (const e of [-1, 1]) at(200 + e * 106, 262, 0, () => { g.scale(e, 1); for (const [d, h] of [[0, 14], [-9, 5]]) { shape([[-14, d], [40, d - h, 104, d - 4]]); ink('126,96,62', 1, 3.4); for (let m = 0; m < 9; m++) seg(-6 + m * 12, d - 2 - Math.sin((m / 9) * Math.PI) * h * 0.5, -1 + m * 12, d - 12 - Math.sin((m / 9) * Math.PI) * h * 0.5, '201,171,122', 1, 1.5); } });
      thorns(200, 134, 92, Math.max(0.05, k)); const t = -Math.PI / 2 + k * TAU; foe(200 + Math.cos(t) * 112, 134 + Math.sin(t) * 48 + 4, 1, 8); foe(84, 206, 1, 7); foe(320, 206, 1, 7); gold(200, 234, now, 10);
    },
    robe({ s, now, p, B }) {
      // 光在中间，什么也没加；紫袍摊在左边地上，荆棘圈平放在右边
      court(); const h = p.hail, k = B.p.hail ? 1 : ramp(s, 0.4, 3.6), x = 200, y = 168, X = lerp(-20, 88, k); for (const e of [-1, 1]) spear(x + e * 176, 214, 92, 0); thorns(314, 222, 38, 1); robeFlat(X, 222, 1.06, B.p.hail ? 1 : ramp(s, 2, 5)); gold(x, y, now, 14); if (h < 0.99) for (const e of [-1, 1]) foe(X + e * lerp(26, 88, ramp(s, 2, 5)), 214 + h * 20, 1 - h, 7);
      for (let n = 0; n < 9; n++) { const q = B.p.hail ? ramp(s, 0.3 + n * 0.4, 2 + n * 0.4) : 0, a = -1 + n / 4, Q = x + lerp(a * 60 + (a < 0 ? -190 : 190), a * 128, q), Y = 256 - (1 - Math.abs(a)) * 14 + q * 5 * Math.max(0, Math.sin(now * 3 + n)); foe(Q, Y, 1, 6); if (h > 0.02) say(Q, Y, Math.atan2(y - Y, x - Q), now + n, FOE, h, 40, 10, 0.4); } if (h > 0.02) { const q = Math.max(0, Math.sin(now * 1.6)); for (const w of [40, 47]) { g.beginPath(); g.arc(x, y, w, -0.7, 0.35); ink('255,176,150', h * (0.45 + 0.5 * q), 2.6); } }
    },
    front({ s, now, p, B }) {
      const z = 1 + p.man * 0.55; g.save(); g.translate(200 - 200 * z, 150 - 136 * z); g.scale(z, z); g.translate(0, p.man * 6); day(0.7); far(130); ground(142, '#1e2744'); palace(200, 156, 0.95); wall(-40, 156, 480, 42, '#39425f', 12); box(-48, 149, 496, 9, '#4a5170', STONE, 1, 1.3); const o = B.p.man || B.p.roar || B.p.law ? 1 : ramp(s, 0.4, 5); ruler(lerp(190, 118, o), lerp(124, 138, o), 8); mocked(236, lerp(112, 120, o), lerp(0.5, 0.72, o), now, lerp(34, 25, o)); if (p.roar < 0.02 && p.law < 0.02) say(118, 138, 0.9, now, '205,162,250', o, 60, 14, 0.4); if (p.man > 0.02) for (let n = 0; n < 6; n++) { const q = (now * 0.4 + n / 6) % 1; ell(lerp(132, 220, q), 128 - Math.sin(q * Math.PI) * 8, 2, 2); fill(`rgba(205,162,250,${p.man * Math.sin(Math.PI * q)})`); }
      crowd(now, p.roar, 214, 84, 214, 120); if (p.law > 0.02) { const q = ramp(s, 0.2, 4); fade(p.law, () => { haze(330, 96, 80, 60, 1, PHAR); scroll(330, lerp(170, 92, q), 92, 48, 1, 1, 3); for (let n = 0; n < 8; n++) { const u = (now * 0.2 + n / 8) % 1; ell(lerp(282, 240, u), lerp(96, 118, u), 2, 2); fill(`rgba(${PHAR},${Math.sin(Math.PI * u) * q})`); } }); } g.restore();
    },
    ask({ s, now, p, B }) {
      court(); steps(54, 160, 122); const w0 = B.p.power || B.p.above ? 1 : ramp(s, 0.2, 4), f = p.fear * ramp(w0, 0.5, 1), sh = f * Math.sin(now * 13) * 1.3, x = 284, y = 176; stool(90, 160, 1.6); ruler(lerp(-40, 150, w0) + sh, lerp(206, 146, ramp(w0, 0.7, 1)), lerp(9.6, 6.6, f)); if (w0 < 1) prints((q) => [lerp(-80, lerp(-40, 142, w0), q), 218], 1, '205,162,250', 1, 0.12); for (let n = 0; n < 3; n++) { const q = (now * 0.35 + n / 3) % 1; ring(150, 146, 12 + q * 30, '205,162,250', f * (1 - q) * 0.6 * (1 - p.above), 1.2); } mocked(x, y, 0.92, now, 48); if (!B.p.above && w0 > 0.95) say(150, 146, Math.atan2(y - 146, x - 150), now, '205,162,250', 1 - p.above, 84, 16, 0.34);
      if (p.power > 0.02) fade(p.power * (1 - p.above), () => { const q = ramp(s, 0.4, 2.6), w = ramp(s, 2.6, 5); fade(q, () => { haze(184, 58, 56, 40, 0.9); { const gq = g.createLinearGradient(0, 22, 0, 92); gq.addColorStop(0, '#6d86b8'); gq.addColorStop(1, '#ffe6b0'); box(166, 24, 38, 68, '#0b1020', WOOD, 1, 1.4); box(168, 26, 34, 66, gq); } quad([[204, 24], [226, 16], [226, 102], [204, 92]], '#5a4430', WOOD, 1, 1.5); box(160, 16, 50, 9, '#7a5c3c', WOOD, 1, 1.2); }); fade(w, () => { haze(330, 60, 60, 56, 0.8, FOE); cross(330, 104, 86); }); });
      if (p.above > 0.02) { const q = ramp(s, 0.4, 5); quad([[114, -300], [186, -300], [172, lerp(-300, 142, q)], [128, lerp(-300, 142, q)]], `rgba(${HOLY},${0.13 * p.above})`); haze(150, -10, 170, 90, p.above); for (let n = 0; n < 22; n++) { const [a] = RND[n], u = (now * 0.16 + n / 22) % 1, yy = lerp(-40, 134, u); if (u < q) { ell(150 + (a - 0.5) * lerp(60, 14, u), yy, 2.1, 2.4); fill(`rgba(${HOLY},${p.above * Math.sin(Math.PI * u)})`); } } haze(150, 146, 40, 34, q, HOLY); say(x, y, -2.4, now, GOLD, p.above, 50, 26, 0.4); }
    },
    caesar({ s, now }) {
      // 首领们抬出凯撒：一顶月桂冠压在总督头上
      const k = ramp(s, 0.6, 5.6); day(0.6); far(136); ground(142, '#1e2744'); palace(120, 158, 0.85); wall(-120, 158, 380, 40, '#39425f', 12); box(-128, 151, 396, 9, '#4a5170', STONE, 1, 1.3); g.fillStyle = `rgba(6,6,18,${0.35 * k})`; g.fillRect(L, -300, R - L, 1000); laurel(300, lerp(170, 70, k), lerp(0.5, 1.55, k), ramp(s, 0.2, 2)); for (let n = 0; n < 9; n++) { const u = (now * 0.18 + n / 9) % 1; ell(lerp(256, 146, u), lerp(84, 134, u), 2.2, 2.2); fill(`rgba(232,196,110,${k * Math.sin(Math.PI * u)})`); } ruler(136 + Math.sin(now * 13) * 0.8 * k, 138, lerp(8.6, 6.4, k)); bound(66, 127, now, 8.6, 1, 1); crowd(now, 0.9, 216, 84, 300, 110);
    },
    seat({ s, now, p, B }) {
      push(p.z, 238, 202, 1.5); const o = B.p.king ? 1 : ramp(s, 0.6, 4.6); day(1); sun(204, 30, 13, now, p.king); palace(66, 150, 0.72); far(130, 0.6); g.fillStyle = '#3a4160'; g.fillRect(L, 150, R - L, 500); seg(L, 150, R, 150, STONE, 0.9, 1.3); // 铺石地：大块的石板
      for (let r = 0; r < 7; r++) { const y0 = 150 + r * r * 2.4 + r * 6, y1 = 150 + (r + 1) ** 2 * 2.4 + (r + 1) * 6; seg(L, y1, R, y1, STONE, 0.4, 1); const z = 1 + r * 0.4; for (let n = -16; n < 17; n++) { const x = 200 + (n + (r % 2) * 0.5) * 40 * z; seg(x, y0, 200 + (x - 200) * 1.07, y1, STONE, 0.4, 1); } } steps(66, 172, 118); stool(102, 172, 1.8); const V = curve([34, 172], [40, 226], [150, 226], [160, 157]); prints(V, o, '205,162,250', 1, 0.2);
      { const [vx, vy] = V(o); ruler(vx, vy, 8.6); } const jx = lerp(250, 284, o), jy = 164; if (p.king > 0.02) haze(jx, jy, 150, 90, p.king * (1 - p.wreath * 0.6)); mocked(jx, jy - 6, 0.8, now, 46); if (p.king > 0.02 && p.roar < 0.02 && p.wreath < 0.02) say(160, 157, 0.1, now, '205,162,250', p.king, 76, 15, 0.4); { const pr = p.roar * (B.p.wreath ? 1 - p.wreath : ramp(s, 0.4, 5)); if (pr > 0.02) haze(jx, jy, 110, 80, pr, FOE); crowd(now, p.roar * (1 - p.wreath), 226 - pr * 18, 84, 250, 168); } if (p.wreath > 0.02) { const q = ramp(s, 0.2, 4); laurel(344, lerp(150, 78, q), 1.25, p.wreath); for (let n = 0; n < 12; n++) { const u = (now * 0.2 + n / 12) % 1, a = 200 + (n % 4) * 56; ell(lerp(a, 344, u), lerp(222, 118, u), 2, 2); fill(`rgba(${PHAR},${p.wreath * Math.sin(Math.PI * u)})`); } }
    },
    taken({ s, now }) {
      day(0.9); far(140); ground(148, '#1e2744'); palace(56, 186, 0.86); ruler(84, 178, 7.4); shape([[284, 152], [330, 112, 366, 110], [420, 114, 500, 152]]); g.closePath(); fill('#19203c'); ink(PALE, 0.7, 1.1); for (const [x, h] of [[338, 24], [362, 32], [386, 24]]) cross(x, 114, h); const P = curve([90, 200], [170, 262], [270, 244], [362, 128]), t = ramp(s, 0, 6.2) * 0.62, [x, y] = P(t); road(P, 24, 6); prints(P, t, GOLD, 1.1); for (const [a, c] of [[-22, 5], [20, 8], [-18, -15], [20, -12]]) { foe(x + a, y - 4 + c, 1, 5); spear(x + a + 5, y + 8 + c, 48, 0.03); } rope(bend([x + 16, y + 16], [x + 24, y + 16], [x + 20, y + 5]), 2); bound(x, y - 4, now, 8.6, 1, 1); for (let n = 0; n < 12; n++) priest(x - 60 - (n % 4) * 17 + RND[n][1] * 12, y - 6 + Math.floor(n / 4) * 13 + RND[n][0] * 11, 1, 4.6);
    },
    carry({ s, now }) {
      // 他自己背着：架子压在光上，一步一步上山
      day(0.85); far(190, 0.7); jerusalem(-40, 236, 0.72, now, { lit: 0.6 }); hill(); const t = ramp(s, 0, 7), x = lerp(40, 178, t), G = (u) => hillH(Math.min(200, u)), y = G(x) - 11; for (let n = 1; n < 12; n++) { const u = x - n * 12; if (u > -10) { ell(u, G(u) + 8 + (n % 2) * 4, 2.8, 1.6); fill(`rgba(${GOLD},${0.85 - n * 0.06})`); } } cross(x - 62, G(x - 56) + 8, 112, 1, 0.98); gold(x, y, now, 10); // 横木在肩头，柱脚拖在地上
      for (const [d, c] of [[44, 2], [64, 8], [-92, 14]]) { foe(x + d, G(x + d) - 5 + c, 1, 5.4); spear(x + d + 7, G(x + d) + 9 + c, 54, 0.04); } for (let n = 0; n < 24; n++) { const [a, c] = RND[n + 50], u = 210 + a * 220; light(u, Math.max(232, G(u) + 12) + c * 26, 3.6, LAMP, 0.9); }
    },
    skull({ s, now }) {
      const k = (a) => ramp(s, a, a + 2.6), d = ramp(s, 4, 7.4) * 0.45; gloomy(d); far(206, 0.6); hill(d > 0.2 ? '#19213c' : '#1f2846'); T.X3.forEach(([x, y, h], n) => { const q = k([1.4, 0.1, 2.2][n]); cross(x, y + 3, h, 1, lerp(1.35, 0, q)); if (n !== 1) light(...P3[n], 5.4, LAMP, cl(q * 4 - 3) * 0.9); }); { const a = cl(k(0.1) * 4 - 3), [x, y] = P3[1]; haze(x, y, 150 * a, 110 * a, 1.1 * a); if (a > 0.01) gold(x, y, now, 9, a); } for (const [x, y] of [[140, 214], [166, 222], [236, 222], [262, 214]]) { foe(x, y, 1, 5); spear(x + 6, y + 12, 50, 0); } for (let n = 0; n < 40; n++) { const [a, c] = RND[n + 100], x = -80 + a * 560; if (Math.abs(x - 200) > 84) light(x, 234 + c * 28, 3.4, LAMP, 0.85); }
    },
    board({ s, now, p, B }) {
      // 凑近看：架子顶上钉着一块牌子，三行，三种字
      const k = B.p.read ? 1 : ramp(s, 0.2, 2.4), w = B.p.read ? 1 : ramp(s, 2, 6), r = p.read; gloomy(0.35); jerusalem(-60, 250, 0.8, now, { lit: 0.7 }); ground(250, '#161e38'); box(190, 60, 20, 400, '#4c382a', WOOD, 1, 1.6); box(92, 178, 216, 18, '#5a4230', WOOD, 1, 1.6); for (const d of [-4, 4]) { seg(200 + d, 200, 200 + d, 300, WOOD, 0.4, 0.9); seg(98, 187 + d, 302, 187 + d, WOOD, 0.4, 0.9); } haze(200, 92, 150, 80, 0.8); plate(200, lerp(20, 92, k), 1.55, w); gold(200, 187, now, 12); for (let n = 0; n < 26; n++) { const [a, c, d] = RND[n + 60], e = n % 2 ? 1 : -1, X = 200 + e * (46 + a * 190), x = lerp(200 + e * 420, X, B.p.read ? ramp(s, a * 1.6, 3 + a * 2) : 0), y = 234 + c * 30; if (r > 0.01) { light(x, y, 4 + d, LAMP, r); if (n % 4 === 0) for (let m = 1; m < 7; m++) { const u = m / 8; ell(lerp(x, 200 + e * 70, u), lerp(y, 128, u), 1.4, 1.4); fill(`rgba(${LAMP},${ramp(s, 3, 5) * 0.75})`); } } }
    },
    write({ s, now, p }) {
      court(); steps(50, 160, 124); stool(88, 160, 1.7); const st = p.stay, q = ramp(s, 0.4, 4); ruler(148, 146, 9); for (let n = 0; n < 9; n++) { const [a, c] = RND[n + 14], X = 268 + (n % 3) * 26 + a * 14 + st * q * 74, Y = 194 + Math.floor(n / 3) * 18 + c * 10; priest(X, Y, 1, 6); if (n % 3 === 0) say(X, Y, Math.PI + 0.5, now + n, PHAR, p.ask * (1 - st), 96, 11, 0.35); } haze(218, 78, 130, 66, 0.7 + 0.5 * st, st > 0.5 ? '205,162,250' : GOLD); plate(218, 78, 1.15); // 牌子就在那儿，一笔也没改；笔搁下了
      at(lerp(150, 214, st), lerp(112, 206, st * ramp(s, 0.2, 2.6)), lerp(-0.35, 0.04, st * ramp(s, 0.2, 2.6)), () => { seg(-20, 0, 20, 0, '40,30,24', 1, 5); seg(-20, 0, 18, 0, '212,180,130', 1, 3); path([[18, -1.6], [28, 0], [18, 1.6]]); g.closePath(); fill('#5a3a26'); }); if (st > 0.02) say(148, 146, 0.35, now, '205,162,250', st, 70, 17, 0.42);
    },
    share({ s, now }) {
      const k = ramp(s, 0.8, 5.4); day(0.55); ground(90, '#1f2846'); for (const [x, w] of [[108, 9], [200, 14], [292, 9]]) { box(x - w / 2, -300, w, 394, '#4c382a', WOOD, 1, 1.4); shape([[x - 16, 96], [x - 8, 84, x, 86], [x + 10, 84, x + 16, 96]]); g.closePath(); fill('#39425f'); ink(STONE, 1, 1.1); } haze(200, 0, 190, 100, 0.9); [['#7a4a52', 60, 166], ['#8a7a5a', 154, 190], ['#46587e', 246, 190], ['#5a6a4a', 340, 166]].forEach(([c, X, Y], n) => { const x = lerp(200, X, k), y = lerp(160 - n * 7, Y, k); folded(x, y, 0.95, c); foe(X + (X < 200 ? -30 : 30), Y + 40, 1, 7); });
    },
    tunic({ s, now }) {
      // 里衣：一根线从上织到下，整片的，没有一道缝
      const k = ramp(s, -0.4, 6.4); g.fillStyle = '#171d38'; g.fillRect(L, -400, R - L, 1100); haze(200, 140, 260, 170, 0.9); const Y0 = 22, Y1 = 266, yk = lerp(Y0, Y1, k), S = () => path([[90, 22], [310, 22], [312, 84], [264, 86], [272, 266], [128, 266], [136, 86], [88, 84]]); S(); g.closePath(); ink(LINEN, 0.35, 1.2); g.save(); S(); g.closePath(); g.clip(); g.beginPath(); g.rect(60, 10, 280, yk - 10); g.clip(); g.fillStyle = '#b9ad90'; g.fillRect(60, 10, 280, 270); for (let y = Y0 - 4; y < Y1; y += 4) for (let x = 80 + ((y / 4) % 2) * 4; x < 322; x += 8) seg(x, y, x + 4.4, y, '104,92,72', 0.55, 1.2); for (const x of [160, 240]) { seg(x, 20, x, 268, '122,58,64', 1, 6); seg(x, 20, x, 268, '176,100,98', 0.7, 1.2); } for (const [a, c] of [[148, 142], [178, 174], [200, 201], [222, 227], [252, 258]]) seg(a, 96, c, 264, '92,80,62', 0.55, 1.6); g.restore(); if (k > 0.05) { g.save(); g.beginPath(); g.rect(60, 10, 280, yk - 10); g.clip(); S(); g.closePath(); ink('255,248,226', 1, 2); seg(170, 25, 230, 25, '40,32,26', 1, 5); seg(170, 29, 230, 29, '255,248,226', 0.9, 1.2); g.restore(); if (k > 0.98) for (let n = 0; n < 29; n++) seg(131 + n * 4.9, 266, 131 + n * 4.9, 273, LINEN, 1, 1.2); }
      if (k < 0.99) { const x = 200 + Math.sin(now * 3) * 42; seg(132, yk, 268, yk, '255,240,206', 1, 2); path([[x - 13, yk], [x, yk - 4], [x + 13, yk], [x, yk + 4]]); g.closePath(); fill('#8a6040'); ink(GOLD, 1, 1.2); } for (const [x, y] of [[40, 214], [72, 240], [328, 240], [360, 214]]) foe(x, y, 1, 7);
    },
    lots({ s, now }) {
      day(0.5); ground(80, '#1f2846'); box(193, -300, 14, 384, '#4c382a', WOOD, 1, 1.5); haze(200, -10, 190, 100, 0.8); // 里衣叠好了放着；签在碗里摇，掷出来
      folded(200, 126, 1.25, '#b9ad90', LINEN); ell(200, 214, 74, 20); fill('#141b34'); ink(STONE, 0.8, 1.2); const u = ramp(s, 1.4, 2.4); at(lerp(200, 132, u), lerp(190 + (s < 1.4 ? Math.sin(now * 14) * 2 : 0), 204, u), lerp(0, 1.15, u), () => { shape([[-20, -10], [-18, 8, 0, 9], [18, 8, 20, -10]]); g.closePath(); fill('#7a5236'); ink('236,176,120', 1, 1.4); ell(0, -10, 20, 5); fill('#2a1a14'); ink('236,176,120', 1, 1.3); }); ['#dfe7fb', '#c99a6a', '#8fa2cc', '#e6cf98'].forEach((c, n) => { const q = cl((s - 1.8 - n * 0.3) / 1.8); if (q <= 0) return; const x = lerp(146, 178 + n * 22, q), y = lerp(200, 210 + (n % 2) * 10, q) - Math.abs(Math.sin(q * Math.PI * 2)) * 30 * (1 - q); path([[x - 6, y + 1], [x - 3, y - 5], [x + 4, y - 4], [x + 6, y + 2], [x, y + 5]]); g.closePath(); fill(c); ink('30,30,50', 1, 1); }); [[70, 186], [96, 236], [304, 236], [330, 186]].forEach(([x, y], n) => { const w = n === 3 ? ramp(s, 4.4, 6.2) : 0; if (w) haze(x, y, 50, 40, w, FOE); foe(x, y - 4 * Math.max(0, Math.sin(now * 3 + n)), 1, 7.4 + w * 2); });
    },
    near({ s, now, p, B }) {
      push(p.z, 198, 142, 1.2); const x = 200, y = 92, go = B.p.son ? 1 : 0; gloomy(0.5); far(200, 0.5); ground(206, '#19203c'); near(x, y, 212); shape([[166, 214], [180, 196, 200, 198], [222, 196, 236, 214]]); g.closePath(); fill('#39425f'); ink(STONE, 1, 1.3); haze(x, y, 190, 130, 1); gold(x, y, now, 13); const W = [[122, 206, 0], [94, 218, 1], [70, 208, 2], [48, 222, 3]]; W.forEach(([a, c, n]) => { const q = go ? 1 : ramp(s, 0.2 + n * 0.7, 2.6 + n * 0.7), X = lerp(a - 150, a, q), Y = c + 8; n ? wom(X, Y, now, 1, 6.4) : mary(lerp(X, 178, B.p.mother ? ramp(s, 1.4, 5.2) : 0), Y + (B.p.mother ? ramp(s, 1.4, 5.2) * 24 : 0), now, 1, 8); if (q < 1) prints((u) => [lerp(X - 60, X - 8, u), Y + 10], 1, n ? WOMAN : MARY, 0.9, 0.18); }); const lk = go ? 1 : ramp(s, 3.4, 5.6), mo = B.p.mother ? ramp(s, 1.4, 5.2) : 0, mx = lerp(122, 178, mo), lx = lerp(lerp(330, 270, lk), 222, mo); loved(lx, 216 + mo * 22, now, lk, 7);
      const beam = (tx, ty, k) => { haze(tx, ty, 50 * k, 40 * k, k); for (let n = 0; n < 11; n++) { const u = (n + ((now * 0.5) % 1)) / 11, e = tx < x ? -1 : 1; if (u < k) { ell(lerp(x + e * 14, tx, u) + e * Math.sin(u * Math.PI) * 26, lerp(y + 12, ty - 10, u), 2.4, 2.4); fill(`rgba(${GOLD},${0.95 * Math.sin(Math.PI * cl(u * 0.9 + 0.08))})`); } } }; if (p.son > 0.02) { beam(mx, 214 + mo * 20, B.p.mother ? 1 - mo * 0.4 : ramp(s, 0.2, 2.2)); beam(lx, 216 + mo * 20, B.p.mother ? 1 - mo * 0.4 : ramp(s, 2.2, 4.6)); } if (mo > 0.02) { haze(200, 238, 90 * mo, 46 * mo, mo); prints((u) => [lerp(118, 170, u), lerp(224, 250, u)], mo, MARY, 1, 0.16); prints((u) => [lerp(276, 232, u), lerp(228, 250, u)], mo, LAMP, 1, 0.16); }
    },
    home({ s, now }) {
      const k = ramp(s, 0.2, 6); sky(0.8); K.dawn(0.35); far(140, 0.8); shape([[-60, 156], [-10, 122, 20, 120], [60, 124, 104, 156]]); g.closePath(); fill('#19203c'); ink(PALE, 0.6, 1.1); for (const [x, h] of [[0, 18], [20, 25], [40, 18]]) cross(x, 123, h); ground(154, '#1a2240'); house(284, 214, 2.1, now, { stair: 1, lit: 0.4 + 0.6 * k, up: 1 }); const P = curve([40, 172], [70, 250], [180, 252], [264, 224]); road(P, 10, 24); const [x, y] = P(k), [x2, y2] = P(Math.max(0, k - 0.1)); prints(P, Math.max(0, k - 0.12), LAMP, 1); haze(x, y, 60, 40, 0.7, MARY); loved(x, y - 7, now, 1, 6.6); mary(x2 - 4, y2 - 5, now, 1, 7.4);
    },
    thirst({ s, now }) {
      // 「我渴了」：光弱下去；底下的地干得裂开
      const x = 200, y = 104, k = ramp(s, 0.4, 4.6); gloomy(0.55); far(176, 0.5); g.fillStyle = '#2c2a38'; g.fillRect(L, 190, R - L, 500); seg(L, 190, R, 190, STONE, 0.8, 1.2); near(x, y); haze(x, y, lerp(190, 90, k), lerp(130, 66, k), lerp(1, 0.75, k)); gold(x, y, now, lerp(14, 10, k), lerp(1, 0.75, k)); for (let n = 0; n < 62; n++) { const [a, c, d] = RND[n + 40], [e, h, m] = RND[n + 120], X = L + ((a * 1240 + n * 61) % 1240), Y = 196 + c * 78, q = ramp(s, 0.4 + d * 2.4, 2.4 + d * 2.8), z = 0.7 + (Y - 190) / 90, f = e < 0.5 ? -1 : 1; path([[X, Y], [X + f * 11 * q * z, Y + (3 + h * 6) * q], [X + f * 24 * q * z, Y + (h - 0.4) * 9 * q], [X + f * (36 + m * 18) * q * z, Y + (4 + m * 7) * q]]); ink('8,8,16', 1, 1.4 + z); if (m > 0.4) { path([[X + f * 24 * q * z, Y + (h - 0.4) * 9 * q], [X + f * (20 + e * 12) * q * z, Y + 13 * q * z]]); ink('8,8,16', 1, 1 + z * 0.7); } } at(286, 240, 0.5, () => { shape([[-22, -10], [-20, 9, 0, 10], [20, 9, 22, -10]]); g.closePath(); fill('#6e4c34'); ink('236,176,120', 1, 1.5); ell(0, -10, 22, 7); fill('#1c1210'); ink('236,176,120', 1, 1.4); }); say(x, y, Math.PI / 2, now, GOLD, k * 0.8, 60, 18, 0.5);
    },
    sponge({ s, now }) {
      const k = ramp(s, 2.2, 6), dip = ramp(s, 0.2, 1.8), x = 200, y = 92; gloomy(0.6); far(200, 0.5); ground(206, '#19203c'); near(x, y); haze(x, y, 110, 80, 0.8); gold(x, y, now, 10.5, 0.8); // 牛膝草的枝子挑着海绵，从盛酸酒的罐子里举上来
      at(310, 262, 0, () => { shape([[-15, -58], [-36, -44, -31, -20], [-26, 0, -14, 2], [14, 2], [26, 0, 31, -20], [36, -44, 15, -58]]); g.closePath(); fill('#7a5236'); ink('236,176,120', 1, 1.8); for (const q of [-40, -34]) { shape([[-30, q], [0, q + 7, 30, q]]); ink('236,176,120', 0.7, 1.1); } ell(0, -58, 17, 5.6); fill(`rgb(${WINE})`); ink('236,176,120', 1, 1.8); }); foe(268, 238, 1, 7.4); foe(246, 250, 1, 6); const hx = lerp(310, 222, k), hy = lerp(lerp(170, 196, dip), 104, k), bx = 268, by = 232; shape([[bx, by], [(bx + hx) / 2 + 12, (by + hy) / 2, hx, hy]]); ink('110,130,84', 1, 4); for (let n = 1; n < 10; n++) { const u = n / 10, X = lerp(bx, hx, u) + Math.sin(u * Math.PI) * 6, Y = lerp(by, hy, u); for (const e of [-1, 1]) { ell(X + e * 5, Y - 3, 4, 1.8); fill('#6f9a68'); } } for (let n = 0; n < 5; n++) { ell(hx + 9 + n * 2, hy - 8 + n * 5, 2, 2); fill('rgba(160,150,230,0.95)'); } shape([[hx - 13, hy + 6], [hx - 16, hy - 8, hx - 3, hy - 11], [hx + 12, hy - 12, hx + 13, hy + 1], [hx + 10, hy + 11, hx - 3, hy + 10], [hx - 11, hy + 11, hx - 13, hy + 6]]); g.closePath(); fill(dip > 0.6 ? '#a8705a' : '#c8a864'); ink('250,222,170', 1, 1.3); for (let n = 0; n < 22; n++) { ell(hx - 11 + RND[n][0] * 20, hy - 8 + RND[n][1] * 15, 0.8, 0.7); fill('rgba(90,56,40,0.6)'); } if (k > 0.1) for (let n = 0; n < 3; n++) { const q = (now * 0.8 + n / 3) % 1; ell(hx - 2 + n * 4, hy + 12 + q * 24, 1.4, 2.2); fill(`rgba(${WINE},${1 - q})`); }
    },
    done({ s, now, p, B }) {
      const f = B.p.gone ? 1 : ramp(s, 0.2, 5), q = B.p.gone ? ramp(s, 0.6, 5.6) : 0; gloomy(lerp(0.55, 0.95, q)); far(206, 0.5); hill('#121830'); const m = f * (1 - q), [x, y] = P3[1]; haze(x, y, 330 * m, 220 * m, 1.1 * m); T.glow(x, y, 0.75 * m, now, 170); three(now, { mid: 1 - q, gone: q, two: 0.6, r: 9 + m * 4 }); if (q > 0.01) { haze(200, -30, 300 * (1 - q * 0.4), 110, Math.sin(Math.PI * cl(q * 0.9 + 0.1))); const Y = lerp(y, -46, q); light(x, Y, 10 * (1 - q * 0.3), GOLD, 1 - ramp(q, 0.8, 1)); for (let n = 0; n < 14; n++) { const u = n / 14, a = (1 - u) * Math.sin(Math.PI * q); ell(x + Math.sin(n * 2 + now) * 3, Y + 12 + u * 74, 2.2, 2.6); fill(`rgba(${GOLD},${a})`); } } for (const [a, c, k] of [[128, 226, 0], [106, 232, 1], [86, 224, 1], [66, 234, 1]]) k ? wom(a, c, now, 0.9, 5) : mary(a, c, now, 0.9, 6); loved(150, 234, now, 0.9, 5); for (const [a, c] of [[250, 222], [272, 230], [296, 224]]) { foe(a, c, 0.9, 4.6); spear(a + 6, c + 10, 44, 0, 0.9); }
    },
    eve({ s, now }) {
      // 太阳快落了，安息日要到了：首领赶着来求总督
      const k = ramp(s, 0.2, 6.4); sky(lerp(0.3, 0.7, k)); K.dawn(lerp(1, 0.6, k)); sun(238, lerp(84, 150, k), 13, now, 1); g.save(); shape([[250, 156], [300, 122, 332, 120], [380, 124, 440, 156]]); g.closePath(); fill('#141a33'); ink(PALE, 0.7, 1.2); g.restore(); for (const [x, h] of [[308, 26], [332, 34], [356, 26]]) cross(x, 124, h); g.fillStyle = '#1a2240'; g.fillRect(L, 154, R - L, 500); seg(L, 154, R, 154, PALE, 0.7, 1.2); palace(70, 196, 0.94); ruler(98, 186, 8); for (let n = 0; n < 9; n++) { const x = lerp(300 + (n % 3) * 20, 160 + (n % 3) * 22, ramp(s, 0.2, 4)), y = 196 + Math.floor(n / 3) * 17 + RND[n + 4][0] * 13; if (n === 0) house(330, 252, 0.95, now, { lit: ramp(s, 3, 5), stair: 1 }); priest(x + RND[n][1] * 12, y, 1, 5.6); if (n % 3 === 0) say(x, y, Math.PI + 0.2, now + n, PHAR, ramp(s, 3.4, 5), 44, 10, 0.4); } house(420, 246, 1, now, { lit: ramp(s, 4, 6), stair: -1 });
    },
    spare({ s, now }) {
      // 两边的光都灭了；拿棍的兵走到当中那一架前面，把棍放下
      gloomy(0.75); far(206, 0.5); hill('#151b34'); const a = 1 - ramp(s, 0.2, 1.4), c = 1 - ramp(s, 1.6, 2.8); three(now, { mid: 0, gone: 1, two: 0 }); light(...P3[0], 5, LAMP, 0.8 * a); light(...P3[2], 5, LAMP, 0.8 * c); for (const n of [0, 2]) ring(...P3[n], 8, LAMP, 0.4 * (1 - (n ? c : a)), 1); const x = s < 1.6 ? lerp(60, 118, ramp(s, 0, 1)) : s < 3 ? lerp(118, 282, ramp(s, 1.4, 2.4)) : lerp(282, 236, ramp(s, 3, 4.2)), y = Math.max(hillH(x), 200) + 14, d = ramp(s, 4.4, 5.8); foe(x, y, 1, 7); club(x + 12, y + lerp(6, 18, d), lerp(0.5, 1.25, d), 1.35); for (const [u, v] of [[318, 230], [340, 238], [130, 232]]) { foe(u, v, 1, 5); spear(u + 6, v + 12, 50, 0); } haze(...P3[1], 60 * d, 46 * d, d * 0.8);
    },
    pierce({ s, now }) {
      // 长矛；只有两道细光流下来，一道红，一道清
      const x = 200, y = 88, t = ramp(s, 0.4, 1.9), k = ramp(s, 2, 5.4), out = ramp(s, 2.4, 4); gloomy(0.8); far(210, 0.45); ground(214, '#151b34'); near(x, y); ring(x, y, 17, GOLD, 0.7, 1.6); haze(x, y, 80, 60, 0.45); const tx = lerp(290, 219, t) + out * 40, ty = lerp(166, 112, t) + out * 30; at(tx, ty, -2.52, () => { seg(-124, 0, -12, 0, '40,28,22', 1, 5.4); seg(-124, 0, -12, 0, '150,112,72', 1, 3.6); path([[-14, -5], [6, 0], [-14, 5], [-18, 0]]); g.closePath(); fill('#aab4d0'); ink('240,245,255', 1, 1.1); }); foe(tx + 68, ty + 58, 1, 8); for (const [d, c, w] of [[0, '226,84,84', 2.4], [7, '170,214,255', 2.4]]) { const P = (u) => [x + 17 + d + Math.sin(u * 5 + d) * 2.4 + u * 4, lerp(104, 236, u)], pts = []; for (let u = 0; u <= k + 0.001; u += 0.05) pts.push(P(u)); if (pts.length > 1) { path(pts); ink(c, 0.28, 8); path(pts); ink(c, 0.55, 1.2); for (let n = 0; n < 18; n++) { const q = (n / 18 + now * 0.16) % 1; if (q < k) { const [a, e] = P(q); ell(a, e, w * 0.75, w * 1.25); fill(`rgba(${c},1)`); } } const [u, v] = P(k); light(u, v, 3, c, 1); } } loved(96, 226, now, 1, 6.6); mary(70, 236, now, 0.9, 6);
    },
    tell({ s, now }) {
      // 亲眼看见的那个人说出来：一个传一个，传到读的人
      const k = ramp(s, 0.4, 5.8); sky(0.9); K.dawn(0.25); far(156, 0.6); shape([[-30, 164], [30, 118, 60, 116], [96, 118, 150, 164]]); g.closePath(); fill('#19203c'); ink(PALE, 0.7, 1.2); for (const [x, h] of [[36, 24], [60, 33], [84, 24]]) cross(x, 119, h); ground(162, '#1a2240'); loved(120, 206, now, 1, 9); haze(120, 206, 110, 70, 1); say(120, 206, 0, now, LAMP, ramp(s, 0.2, 2), 70, 18, 0.5); for (let n = 0; n < 34; n++) { const [a, c, d] = RND[n + 40], x = 196 + a * 210, y = 178 + c * 78, q = ramp(k, (x - 196) / 300, (x - 196) / 300 + 0.25); light(x, y, 4 + d, LAMP, 0.55 * (1 - q)); light(x, y, 4.6 + d, '255,222,150', q); } seg(96, 226, 120, 132, LAMP, 0, 1); for (let n = 1; n < 9; n++) { const u = n / 9; ell(lerp(112, 64, u), lerp(196, 100, u), 1.6, 1.6); fill(`rgba(${LAMP},0.7)`); }
    },
    lamb({ s, now }) {
      // 逾越节的羊羔：骨头一根也不可以折断。经卷上写着，羊好好地站着
      const k = ramp(s, 0.4, 5.4); room(now, { FY: 190 }); lamp(60, 120, now, 1, 1); seg(42, 127, 80, 127, WOOD, 1, 3); lamb(116, 226, 1.35, now); haze(280, 120, 130, 90, 0.4 + 0.8 * k); scroll(280, 120, 170, 88, k, 1, 4); { const y = 186; for (let n = 0; n < 12; n++) { const u = n / 12; if (u < k) { ell(lerp(252, 166, u), lerp(174, 196, u), 2, 2); fill(`rgba(${GOLD},0.85)`); } } }
    },
    gaze({ s, now }) {
      gloomy(0.45); K.dawn(0.2); far(206, 0.5); hill('#1a213e'); const k = ramp(s, 0.4, 5.4), [gx, gy] = P3[1]; haze(gx, gy, 200 * k, 150 * k, 0.9 * k); three(now, { mid: 0, gone: 1, two: 0 }); for (let n = 0; n < 60; n++) { const [a, c, d] = RND[n + 90], x = -110 + ((a * 620 + n * 53) % 620), y = Math.max(hillH(x) + 24, 226) + c * 34, q = ramp(s, d * 2, 2 + d * 2.6); if (Math.abs(x - 200) < 26) continue; light(x, y, 4, n % 4 === 1 ? FOE : LAMP, 1); if (n % 3 === 0 && x > -20 && x < 420) for (let m = 1; m < 8; m++) { const u = m / 9; if (u < q) { ell(lerp(x, gx, u), lerp(y, gy + 10, u), 1.4, 1.4); fill(`rgba(${n % 4 === 1 ? FOE : LAMP},0.7)`); } } }
    },
    joseph({ s, now }) {
      const t = ramp(s, 0.2, 3.6), y1 = ramp(s, 4.2, 6); room(now, { FY: 190, win: 312, view: () => { sky(0.5); K.dawn(0.9); far(124, 1); } }); steps(52, 166, 124); stool(90, 166, 1.7); ruler(150, 152, 9); const x = lerp(400, 226, t); prints((q) => [lerp(430, x + 12, q), 234], 1, JOSEPHA, 1.1, 0.07); haze(x, 218, 70, 50, 0.9, JOSEPHA); one(x, 218, JOSEPHA, 9.4, 1, now); say(x, 218, Math.atan2(152 - 218, 150 - x), now, JOSEPHA, t * (1 - y1), 56, 14, 0.4); say(150, 152, 0.7, now, '205,162,250', y1, 62, 14, 0.4); at(x + 62, 240, 0, () => { for (const q of [0, 1, 2]) quad([[-26, 6 - q * 6], [26, 6 - q * 6], [30, 12 - q * 6], [-30, 12 - q * 6]], '#d8d1bd', LINEN, 1, 1.1); }); // 他带来的一叠细麻布
    },
    spices({ s, now }) {
      // 尼哥底母从前是夜里来的；这回带着一大堆香料，天还没黑就来了
      const t = ramp(s, 0.2, 5.6); sky(0.5); K.dawn(0.7); far(150, 0.8); g.save(); shape([[270, 158], [316, 122, 344, 120], [384, 124, 430, 158]]); g.closePath(); fill('#19203c'); ink(PALE, 0.7, 1.2); g.restore(); for (const [x, h] of [[322, 24], [344, 32], [366, 24]]) cross(x, 124, h); ground(156, '#1a2240'); const X = lerp(-10, 150, t); road((u) => [lerp(-80, 420, u), 232 - u * 10], 20, 16); one(X + 88, 206, NICO, 9.6, 1, now); haze(X + 88, 206, 70, 50, 0.9, NICO); prints((u) => [lerp(X - 120, X + 76, u), 222], 1, NICO, 1.1, 0.07); [[0, 244, 1.5, '#a8743c'], [42, 252, 1.35, '#c9a24a'], [-42, 250, 1.4, '#8a4a3a'], [-20, 222, 1.15, '#c9a24a'], [24, 222, 1.15, '#8a4a3a'], [-78, 256, 1.2, '#a8743c'], [80, 258, 1.15, '#a8743c']].sort((a, c) => a[1] - c[1]).forEach(([a, y, k, c]) => sack(X + a, y, k, c)); for (let n = 0; n < 5; n++) { const pts = []; for (let v = 0; v <= 1.001; v += 0.08) pts.push([X + (n - 2) * 34 + Math.sin(v * 6 + now + n) * (2 + v * 7), 200 - v * 60]); path(pts); ink('240,206,160', 0.5, 1.5); } one(300, 214, JOSEPHA, 8, 1, now);
    },
    linen({ s, now }) {
      // 石台上平摊一整幅细麻布，撒上香料；两个人在两边
      const F = 126; sky(0.4); K.dawn(0.5); far(F - 6, 0.6); ground(F, '#1c2440'); quad([[70, 150], [330, 150], [362, 230], [38, 230]], '#454c68', STONE, 1, 1.7); quad([[38, 230], [362, 230], [362, 244], [38, 244]], '#343b58', STONE, 1, 1.3); for (let n = 0; n < 12; n++) { const [a, c] = RND[n + 9]; seg(80 + a * 240, 156 + c * 66, 88 + a * 240, 154 + c * 66, STONE, 0.35, 0.8); } const q = ramp(s, 0.3, 4.4), A = lerp(118, 326, q), C = lerp(108, 348, q); quad([[82, 158], [A, 158], [C, 222], [56, 222]], '#d8d1bd', LINEN, 1, 1.5); for (let n = 1; n < 9; n++) { const u = n / 9, a = lerp(82, 326, u), c = lerp(56, 348, u); if (a < A - 4) seg(a, 159, c, 221, '130,120,104', 0.45, 0.9); } for (const v of [0.33, 0.67]) seg(lerp(82, 56, v) + 2, lerp(158, 222, v), lerp(A, C, v) - 2, lerp(158, 222, v), '130,120,104', 0.4, 0.8); if (q < 0.98) quad([[A - 22, 156], [A, 156], [C, 220], [C - 26, 220]], '#efe9d8', LINEN, 1, 1.2); // 一整幅平摊开
      const w = ramp(s, 3.6, 6.2); for (let m = 0; m < 46; m++) { const [a, c] = RND[m + 12]; if (m / 46 < w) { const v = 0.08 + c * 0.84; ell(lerp(lerp(82, 56, v), lerp(326, 348, v), 0.04 + a * 0.92), lerp(158, 222, v), 1.8, 1.3); fill(['#a8743c', '#8a4a3a', '#c9a24a'][m % 3]); } }
      sack(36, 272, 1.3, '#c9a24a'); sack(364, 274, 1.3, '#8a4a3a'); one(30, 186, NICO, 8.6, 1, now); one(370, 186, JOSEPHA, 8.6, 1, now); { const o = 1 - ramp(s, 3.4, 6); if (o > 0.01) gold(200, 84, now, 11, o); ring(200, 84, 11, GOLD, 0.75, 1.5); } // 光熄了，留下一个空圈
    },
    tomb({ s, now }) {
      const k = ramp(s, 0.4, 5.6), d = ramp(s, 4.6, 8); sky(lerp(0.45, 0.85, d)); K.dawn(lerp(0.7, 0.35, d)); far(150, 0.8); shape([[-70, 160], [-20, 118, 14, 116], [54, 120, 104, 160]]); g.closePath(); fill('#19203c'); ink(PALE, 0.7, 1.1); for (const [x, h] of [[-8, 24], [14, 32], [36, 24]]) cross(x, 119, h); ground(158, '#1b2a40'); tomb(262, 216, 1.2, now, { open: 1, glow: 0.15 + 0.5 * ramp(s, 5, 7) }); olive(72, 214, 1.4, now); olive(392, 240, 1.6, now); olive(20, 250, 1.3, now); flowers(-120, 420, 232, 30, now, 1, 46); // 光被送进墓里
      const P = curve([20, 176], [60, 250], [170, 262], [262, 208]), [x, y] = P(k); prints(P, k, GOLD, 1.1); const v = 1 - ramp(k, 0.86, 1); if (v > 0) { haze(x, y - 6, 80, 50, v); ring(x, y - 6, 13, GOLD, 0.8 * v, 1.5); } const [a, c] = P(Math.min(0.8, k * 0.9)); one(a - 24, c - 14, NICO, 6.8, 1, now); one(a - 14, c + 12, JOSEPHA, 6.8, 1, now); haze(262, 190, 50, 40, ramp(s, 5, 7) * 0.8);
    },
  };
};
const COALY = '240,140,80';

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
