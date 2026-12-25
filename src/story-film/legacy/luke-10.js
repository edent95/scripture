// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《路加福音》第 10 章故事版的画面：七十二个人出去又回来、撒玛利亚人、马大和马利亚。
// 光的说法照第 15 章：耶稣 = 金，门徒（连同这七十二个）= 稍大的蓝白，众人 = 蓝白，律法专家 = 淡紫，马利亚 = 淡粉，邪灵 = 红黑的影。
// 比喻里也照第 15 章：等人来救的那一个 = 金，去救他的（撒玛利亚人）= 橙，走开的（祭司、利未人）= 青，强盗 = 红。
// 本书共用的布景在 stock()，第 11 章从这里 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { props } from '../genesis-kit.js';

export const SEEK = '236,158,96', ASIDE = '150,206,196', PHAR = '192,166,232', PINK = '244,186,200', GRAIN = '222,190,112', RED = '226,120,92';

export const BEATS = [
  { at: '另外七十二个人', set: 'send', dur: 6.5, p: { go: 1 } },
  { at: '要收的庄稼多', set: 'harvest', dur: 6, p: {} },
  { at: '羊羔进到狼群当中', set: 'wolves', dur: 6.5, p: {} },
  { at: '不要带钱袋', set: 'nothing', dur: 6, p: {} },
  { at: '愿这一家平安', set: 'peace', dur: 7, p: {} },
  { at: '不要从这家搬到那家', set: 'stay', dur: 6.5, p: {} },
  { at: '要医治那城里的病人', set: 'heal', dur: 6.5, p: {} },
  { at: '粘在我们脚上的尘土', set: 'dust', dur: 6.5, p: {} },
  { at: '所多玛所受的', set: 'sodom', dur: 6.5, p: {} },
  { at: '哥拉汛啊，你有祸了', set: 'lake', dur: 7, p: {} },
  { at: '要是行在推罗和西顿', set: 'tyre', dur: 7, p: {} },
  { at: '你要被推下阴间', set: 'caper', dur: 7.5, p: {} },
  { at: '听你们的，就是听我', set: 'chain', dur: 7, p: {} },
  { at: '高高兴兴地回来了', set: 'send', dur: 6.5, p: { go: 1, back: 1 } },
  { at: '像闪电一样从天上坠落', set: 'fall', dur: 5, p: {} },
  { at: '可以踩踏蛇和蝎子', set: 'tread', dur: 6.5, p: {} },
  { at: '名字记在天上', set: 'names', dur: 7, p: {} },
  { at: '却向小孩子显明出来', set: 'veil', dur: 7, p: {} },
  { at: '父把一切都交给了他', set: 'given', dur: 7, p: {} },
  { at: '那眼睛有福了', set: 'seen', dur: 7, p: {} },
  { at: '有一个律法专家站起来', set: 'law', dur: 5.5, p: { up: 1 } },
  { at: '律法上写的是什么', set: 'law', dur: 6, p: { up: 1, roll: 1 } },
  { at: '你要用全部的心', set: 'love', dur: 7.5, p: {} },
  { at: '你这样去做，就会活着', set: 'live', dur: 6, p: {} },
  { at: '那么谁是我的邻人呢', set: 'who', dur: 7, p: {} },
  { at: '从耶路撒冷下耶利哥去', set: 'down', dur: 7, p: {} },
  { at: '他们剥了他的衣服', set: 'robbed', dur: 6.5, p: {} },
  { at: '碰巧有一个祭司', set: 'pass', dur: 7, p: {}, n: 1 },
  { at: '有一个利未人来到那地方', set: 'pass', dur: 7, p: {}, n: 2 },
  { at: '就动了怜悯的心', set: 'pass', dur: 7, p: {}, n: 3 },
  { at: '把油和酒倒在他的伤口上', set: 'bind', dur: 7.5, p: {} },
  { at: '扶他骑上自己的牲口', set: 'inn', dur: 7, p: {} },
  { at: '他拿出两个银币', set: 'coins', dur: 7, p: {} },
  { at: '这三个人当中', set: 'three', dur: 7, p: {} },
  { at: '是那个怜悯他的人', set: 'three', dur: 5.5, p: { one: 1 } },
  { at: '你去，也照样做吧', set: 'go', dur: 7, p: {} },
  { at: '进了一个村子', set: 'village', dur: 6.5, p: {} },
  { at: '坐在耶稣脚边', set: 'room', dur: 5.5, p: { sit: 1 } },
  { at: '许多伺候的事', set: 'room', dur: 8, p: { sit: 1, busy: 1 } },
  { at: '丢下我一个人伺候', set: 'room', dur: 6, p: { sit: 1, busy: 1, ask: 1, z: 1 } },
  { at: '其实只有一样', set: 'room', dur: 7, p: { sit: 1, busy: 1, ask: 1, one: 1 } },
];
const START = { send: { go: 0, back: 0 }, harvest: {}, wolves: {}, nothing: {}, peace: {}, stay: {}, heal: {}, dust: {}, sodom: {}, lake: {}, tyre: {}, caper: {}, chain: {}, fall: {}, tread: {}, names: {}, veil: {}, given: {}, seen: {}, law: { up: 0, roll: 0 }, love: {}, live: {}, who: {}, down: {}, robbed: {}, pass: {}, bind: {}, inn: {}, coins: {}, three: { one: 0 }, go: {}, village: {}, room: { z: 0, sit: 0, busy: 0, ask: 0, one: 0 } };

export const RND = (() => { const r = seeded(1011); return Array.from({ length: 260 }, () => [r(), r(), r(), r()]); })();

/** 本书共用的件：光、路、平顶房子、镇子、牲口、器皿 */
export function stock(K) {
  const { g, at, dawn, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const { ground, haze, shape } = props(K);
  const gold = (x, y, a = 1, r = 5.6) => light(x, y, r, GOLD, a), folk = (x, y, a = 1, r = 2.8) => light(x, y, r, LAMP, a), disc = (x, y, a = 1, r = 3.8) => light(x, y, r, LAMP, a);
  const rings = (x, y, a, c, n, r0, now) => { for (let m = 0; m < n; m++) ring(x, y, r0 + m * 7 + Math.sin(now * 1.4 + m), c, a * (0.7 - m * (0.55 / n)), 1.1); };
  const day = (k) => { sky(1 - k * 0.8); dawn(k); };
  const far = (y, a = 0.8) => { hills(y, L - 200, R + 200, a); g.fillStyle = '#121c38'; g.fillRect(L, y - 0.5, R - L, 80); };
  const prints = (P, t, c, k = 1, gap = 0.045, a = 1) => { for (let q = 0, n = 0; q < t - 0.03; q += gap, n++) { const [x, y] = P(q); ell(x, y + (n % 2 ? 2.6 : -1) * k, 2.4 * k, 1.4 * k); fill(`rgba(${c},${a * lerp(0.35, 0.9, q / Math.max(0.05, t))})`); } };
  const curve = (a, b, c, d) => (t) => { const u = 1 - t, f = (n) => u * u * u * a[n] + 3 * u * u * t * b[n] + 3 * u * t * t * c[n] + t * t * t * d[n]; return [f(0), f(1)]; };
  const road = (P, w0, w1, a = 1) => { const A = [], B = []; for (let t = 0; t <= 1.001; t += 0.05) { const [x, y] = P(t), w = lerp(w0, w1, t); A.push([x, y - w * 0.4]); B.push([x, y + w * 0.4]); } path([...A, ...B.reverse()]); g.closePath(); fill(`rgba(76,70,84,${0.75 * a})`); path(A); ink(GOLD, 0.45 * a, 0.9); path(B); ink(GOLD, 0.6 * a, 1); };
  const tuft = (x, y, h, now, c = '150,206,186', a = 0.6) => { for (const d of [-1, 0, 1]) seg(x, y, x + d * h * 0.45 + Math.sin(now + x) * 0.8, y - h, c, a, 0.8); };
  const grass = (y0, deep, now, c, a) => { for (let n = 0; n < 90; n++) { const [p, q, r] = RND[n]; tuft(L + p * (R - L), y0 + q * deep, 4 + r * 5, now, c, a); } };
  /** 石头：一块有棱的，带两道面 */
  const rock = (x, y, k, c = '#26304e') => at(x, y, 0, () => { g.scale(k, k); path([[-24, 0], [-20, -14], [-8, -24], [9, -21], [20, -10], [25, 0]]); g.closePath(); fill(c); ink(PALE, 0.85, 1.2 / Math.max(0.5, k)); path([[-8, -24], [-3, -11], [-9, 0]]); ink(PALE, 0.4, 0.8); path([[-3, -11], [20, -10]]); ink(PALE, 0.4, 0.8); });
  /** 平顶的泥砖房子，门是横梁方门。底边中间在 (x, y)；open 门洞多亮（0 关着：画木板门） */
  const house = (x, y, k, now, { lit = 1, open = 1, shut = 0, top = 1 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); g.beginPath(); g.rect(-58, -54, 116, 54); fill('#1d2948'); ink(PALE, 0.95, 1.4); for (let q = -46, m = 0; q < 0; q += 8, m++) { seg(-58, q, 58, q, PALE, 0.16, 0.5); for (let e = -58 + (m % 2) * 9; e < 58; e += 18) seg(e, q, e, Math.min(0, q + 8), PALE, 0.12, 0.5); }
    if (top) { g.beginPath(); g.rect(-6, -82, 50, 28); fill('#18233f'); ink(PALE, 0.9, 1.2); seg(-10, -82, 48, -82, GOLD, 0.95, 2); g.beginPath(); g.rect(14, -74, 8, 10); fill(lit > 0.02 ? `rgba(${GOLD},${lit * 0.8})` : '#0a1022'); ink(GOLD, 0.8, 0.9); }
    seg(-62, -54, 62, -54, GOLD, 0.95, 2.2); for (let e = -52; e < 56; e += 13) { ell(e, -49, 2, 2); fill(`rgba(${GRAIN},0.75)`); } // 屋顶横梁的头
    for (const [e, h, w] of [[-42, -40, 7], [34, -34, 6]]) { g.beginPath(); g.rect(e, h, w, 8); fill(lit > 0.02 ? `rgba(${GOLD},${lit * (0.72 + 0.1 * Math.sin(now * 1.6 + e))})` : '#0a1022'); ink(GOLD, 0.8, 0.9); }
    g.beginPath(); g.rect(-13, -37, 26, 37); fill('#070b17'); if (open > 0.01) { const q = g.createLinearGradient(0, -37, 0, 0); q.addColorStop(0, `rgba(196,140,76,${open})`); q.addColorStop(1, `rgba(246,206,128,${open})`); g.beginPath(); g.rect(-13, -37, 26, 37); fill(q); } if (shut) { g.beginPath(); g.rect(-13, -37, 26, 37); fill('#5a4230'); for (const e of [-8, -3, 3, 8]) seg(e, -36, e, -1, '30,20,18', 0.7, 0.9); seg(-14, -19, 14, -19, '196,150,98', 1, 3.4); } g.beginPath(); g.rect(-13, -37, 26, 37); ink(GOLD, 1, 1.4); seg(-18, -38.5, 18, -38.5, GRAIN, 1, 3.4); // 横梁
  });
  /** 一座镇子：平顶房子前后叠着。原点在底边中间；lit 窗里多亮 */
  const town = (x, y, k, lit, now, { wall = 0, seed = 0, c = PALE } = {}) => at(x, y, 0, () => { g.scale(k, k); for (let row = 2; row >= 0; row--) for (let n = 0; n < 9 - row * 2; n++) { const [a, b, d] = RND[(row * 13 + n + 20 + seed) % 260], w = 15 + a * 10, h = 15 + b * 14 + row * 13, q = -80 + row * 17 + n * 17.5; g.beginPath(); g.rect(q, -h, w, h); fill(row ? '#17233f' : '#1d2948'); ink(c, 0.8, 1); seg(q - 1, -h, q + w + 1, -h, c, 0.95, 1.5); for (const e of [4, 11]) if (e < w - 4) { g.beginPath(); g.rect(q + e, -h + 5, 3.6, 5); fill(lit > 0.02 ? `rgba(${GOLD},${lit * (0.65 + 0.25 * Math.sin(now * 1.4 + d * 20 + e))})` : '#0a1022'); } }
    if (wall) { g.beginPath(); g.rect(-96, -16, 192, 16); fill('#141e39'); ink(GOLD, 0.95, 1.3); for (let q = -96; q < 92; q += 9) { g.beginPath(); g.rect(q, -20, 5, 4); fill('#141e39'); ink(GOLD, 0.8, 0.8); } for (const q of [-11, -5.5]) seg(-95, q, 95, q, GOLD, 0.25, 0.5); g.beginPath(); g.rect(-7, -13, 14, 13); fill('#070b17'); ink(GOLD, 1, 1.1); } });
  /** 绵羊，头朝 dir，蹄在 y=0 */
  const lamb = (x, y, k, dir = 1) => at(x, y, 0, () => {
    g.scale(k * dir, k); g.beginPath(); for (const lx of [-11, -6, 7, 12]) { g.moveTo(lx, -12); g.lineTo(lx, 0); } ink(LAMP, 1, 2.6);
    g.beginPath(); for (let n = 0; n < 9; n++) { const a = (n / 9) * TAU, cx = Math.cos(a) * 13, cy = -20 + Math.sin(a) * 7.5; g.moveTo(cx + 6, cy); g.arc(cx, cy, 6, 0, TAU); } ink('236,242,255', 1, 2.4); fill('#a9b8dc'); ell(0, -20, 13, 8); fill('#a9b8dc');
    ell(18, -24, 7, 5, 0.35); fill('#33456f'); ink(LAMP, 1, 1.1); ell(12.5, -28, 4.4, 1.9, 2.7); fill('#33456f'); ink(LAMP, 1, 0.9); for (const [cx, cy] of [[-9, -23], [-1, -25], [6, -21], [-4, -17], [3, -15]]) { g.beginPath(); g.arc(cx, cy, 3, 0.2, 3.6); ink('90,108,156', 0.7, 0.9); }
  });
  /** 驴：长耳朵、短鬃、尾巴尖有毛，头朝右，蹄在 y=0 */
  const donkey = (x, y, k, t, pack = 1) => at(x, y, 0, () => {
    g.scale(k, k); const B = '#4a4a62', E = '214,212,232'; for (const [lx, ph] of [[-21, 0], [-15, 2.4], [15, 3.3], [21, 0.9]]) { const w = Math.sin(t + ph) * 5; path([[lx, -26], [lx + w * 0.4, -13], [lx + w, 0]]); ink(E, 1, 4.8); path([[lx, -26], [lx + w * 0.4, -13], [lx + w, -1]]); ink('74,74,98', 1, 2.6); }
    g.beginPath(); g.moveTo(-27, -40); g.quadraticCurveTo(-36, -30, -33 + Math.sin(now2()) * 2, -14); ink(E, 1, 1.6); ell(-33 + Math.sin(now2()) * 2, -12, 2.2, 4.4); fill(`rgb(${E})`);
    shape([[-28, -40], [-14, -47, 6, -43], [18, -45, 27, -58], [32, -66, 39, -64], [47, -56, 53, -45], [54, -39, 47, -39], [39, -42, 35, -47], [31, -34, 26, -28], [6, -20, -18, -24], [-33, -26, -28, -40]]); g.closePath(); fill(B); ink(E, 1, 1.5);
    for (const [a, b] of [[30, 26], [35, 31]]) { shape([[a, -62], [b - 3, -74, b + 1, -84], [b + 8, -76, a + 5, -63]]); g.closePath(); fill(B); ink(E, 1, 1.3); } for (let n = 0; n < 7; n++) seg(12 + n * 2.4, -46 - n * 2.2, 9 + n * 2.4, -51 - n * 2.2, E, 0.9, 1.4); ell(41, -56, 1.4, 1.4); fill('#0a1022'); ell(50, -43, 1, 0.8); fill('#0a1022'); path([[38, -63], [42, -48], [30, -44], [18, -40]]); ink(GRAIN, 0.95, 1.2);
    if (pack) { shape([[-17, -46], [-1, -51, 14, -45], [16, -34, 13, -27], [-2, -24, -17, -29], [-20, -38, -17, -46]]); g.closePath(); fill('#6a3f34'); ink(GRAIN, 1, 1.3); for (let n = 0; n < 5; n++) seg(-14 + n * 6.4, -46, -14 + n * 6.4, -28, GRAIN, 0.5, 0.8); }
  });
  const scorpion = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); const E = '236,170,120', B = '#4a2c30', w = Math.sin(now * 1.3) * 2; for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { path([[-8 + n * 6, e * 4], [-13 + n * 8, e * 14], [-15 + n * 10, e * 20]]); ink(E, 1, 1.5); } for (const e of [-1, 1]) { path([[16, e * 4], [26, e * 13], [35, e * 11 + w * 0.4]]); ink(E, 1, 2.4); shape([[34, e * 6], [48, e * 5, 47, e * 13], [44, e * 10, 40, e * 12], [46, e * 16, 40, e * 19], [31, e * 16, 34, e * 6]]); g.closePath(); fill(B); ink(E, 1, 1.4); } for (let n = 0; n < 6; n++) { const q = n / 5; ell(-20 - Math.sin(q * 2.6) * 24, -q * 26 + w * q, 5 - q * 1.6, 4.4 - q * 1.2, -q * 1.4); fill(B); ink(E, 1, 1.2); } shape([[-28, -30 + w], [-20, -40 + w, -10, -34 + w], [-18, -33 + w, -23, -26 + w]]); g.closePath(); fill(`rgb(${E})`); ell(0, 0, 20, 9); fill(B); ink(E, 1, 1.5); for (let n = -2; n <= 2; n++) { g.beginPath(); g.arc(n * 6 - 6, 0, 9, -0.9, 0.9); ink(E, 0.6, 0.8); } });
  let T = 0; const now2 = () => T, tick = (now) => { T = now * 1.7; };
  const loaf = (x, y, w = 8) => { ell(x, y + w * 0.12, w, w * 0.48); fill('#7a5430'); ell(x, y, w, w * 0.46); fill('#bf9050'); ink('250,222,168', 1, 1); for (const [u, v, r] of [[-0.45, -0.04, 0.14], [0.08, -0.2, 0.11], [0.42, 0.07, 0.15], [-0.06, 0.17, 0.12]]) { ell(x + u * w, y + v * w, w * r, w * r * 0.55); fill('rgba(112,68,34,0.8)'); } };
  /** 陶碗。(x, y) 是口的中间 */
  const bowl = (x, y, w, c = '#3a3046', inside = '#141b30') => { g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.8, y + w * 0.72, x, y + w * 0.74); g.quadraticCurveTo(x + w * 0.8, y + w * 0.72, x + w, y); g.closePath(); fill(c); ink(GRAIN, 1, 1.2); ell(x, y, w, w * 0.26); fill(inside); ink(GRAIN, 1, 1.2); };
  /** 地上的矮桌（一块圆的皮垫、木盘），可以自己摆东西 */
  const board = (x, y, w) => { for (const e of [-0.7, 0.7]) seg(x + e * w, y, x + e * w, y + w * 0.24, PALE, 0.9, 2); ell(x, y + 3, w, w * 0.25); fill('#141d38'); ell(x, y, w, w * 0.25); fill('#2b3558'); ink(GOLD, 1, 1.4); };
  /** 陶油灯，(x, y) 是灯身中间；on 火多大 */
  const lamp = (x, y, k, now, on = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-13, -1], [-12, 8, 0, 8], [10, 8, 17, 0], [12, -5, 0, -5], [-11, -6, -13, -1]]); g.closePath(); fill('#5a4028'); ink(GOLD, 1, 1.3); ell(-3, -2.4, 4, 1.4); fill('#1a1420'); if (on > 0.02) { const f = on * (13 + Math.sin(now * 8) * 1.2); shape([[15, -1], [20.5, -5, 15.5, -f], [10.5, -5, 15, -1]]); fill('rgba(255,232,172,0.98)'); light(15.5, -5, 2.4, GOLD, on); } });
  /** 展开的羊皮卷：两头自己卷着，没有木轴；k 展开多少。写的字只是一道道短线 */
  const scroll = (x, y, w, h, k, rows, c = '#c9b488', lines = '92,70,46') => { const W = w * k; g.beginPath(); g.rect(x - W, y - h, W * 2, h * 2); fill(c); ink('250,232,190', 1, 1.2); if (rows) for (let r = 0; r < rows; r++) for (let q = x + W - 9, n = 0; q > x - W + 9; n++) { const u = 6 + RND[(r * 17 + n) % 260][0] * 12, e = Math.max(x - W + 7, q - u); seg(q, y - h + ((r + 0.8) * h * 2) / (rows + 0.6), e, y - h + ((r + 0.8) * h * 2) / (rows + 0.6), lines, 0.85, 1.6); q = e - 5; } for (const e of [-1, 1]) { g.beginPath(); g.roundRect(x + e * W - 4.5, y - h - 1.5, 9, h * 2 + 3, 4); fill('#a8946a'); ink('250,232,190', 1, 1.1); seg(x + e * W - 1, y - h + 2, x + e * W - 1, y + h - 2, '90,66,40', 0.6, 0.8); } };
  /** 邪灵：红黑的影，没有样子，边上像烟 */
  const shade = (x, y, r, now, a = 1, t = 0) => { if (a <= 0.01 || r <= 0.5) return; const w = r * 1.5, h = r * 1.3; haze(x, y, w * 2.1, h * 2.1, 1.5 * a, '150,34,40'); for (let n = 0; n < 5; n++) { const q = n * 1.26 + now * 0.25 + t; haze(x + Math.cos(q) * w * 0.55, y + Math.sin(q) * h * 0.45, w, h * 0.85, 1.5 * a, '10,4,10'); } for (let n = 0; n < 3; n++) { const q = (now * 0.13 + n / 3 + t * 0.13) % 1; haze(x + Math.sin(q * 5 + n * 2.3) * w * 0.5, y - h * (0.3 + q * 1.3), w * (0.6 - q * 0.2), h * 0.42, 1.5 * a * Math.sin(Math.PI * q), '22,7,13'); } haze(x, y, w * 0.85, h * 0.75, 1.8 * a, '8,3,8'); };
  const crown = (x, y, k = 1, c = '208,184,246') => at(x, y + 1.5 * k, 0, () => { g.scale(k * 0.8, k * 0.8); ell(0, -7, 10, 3.6); fill('#4a3a1e'); ink('176,136,66', 1, 1); g.beginPath(); g.ellipse(0, -7, 10, 3.6, 0, Math.PI, 0, true); g.lineTo(10, -3.4); g.ellipse(0, -3.4, 10, 3.6, 0, 0, Math.PI); g.closePath(); fill('#d9ae5c'); ink(c, 1, 0.9); ell(0, -1.5, 1.6, 1.5); fill('rgb(255,248,226)'); });
  const king = (x, y, a = 1, r = 4.4) => { light(x, y, r, '180,150,236', a); g.save(); g.globalAlpha *= a; crown(x, y - r - 2, r / 5); g.restore(); };
  /** 屋里：泥砖墙、地、屋顶的梁 */
  const inside = (FY = 204, top = 40) => { g.fillStyle = '#151e3a'; g.fillRect(L, -400, R - L, 1100); for (let y = top + 14, m = 0; y < FY; y += 14, m++) { seg(L, y, R, y, PALE, 0.17, 0.6); for (let x = L + (m % 2) * 18; x < R; x += 36) seg(x, y, x, y + 14, PALE, 0.13, 0.6); } g.fillStyle = '#1f2947'; g.fillRect(L, FY, R - L, 500); seg(L, FY, R, FY, PALE, 0.9, 1.3); for (let n = 1; n < 6; n++) seg(L, FY + n * (6 + n * 2), R, FY + n * (6 + n * 2), PALE, 0.18, 0.7); seg(L, top, R, top, GOLD, 0.7, 2); for (let n = -7; n < 15; n++) { ell(n * 58, top + 7, 5, 5); fill('#3a2f2c'); ink(GRAIN, 0.8, 0.9); } };
  /** 墙上挖出来的壁龛，放灯和罐子。(x, y) 是龛底中间 */
  const niche = (x, y, w, h) => { g.beginPath(); g.rect(x - w, y - h, w * 2, h); fill('#0b1126'); ink(PALE, 0.7, 1.1); seg(x - w - 3, y - h, x + w + 3, y - h, GRAIN, 0.8, 2.6); seg(x - w, y, x + w, y, GRAIN, 0.8, 1.4); };
  /** 地上的火：三块石头架着一口陶锅。(x, y) 是地面；b 烧得多旺 */
  const hearth = (x, y, now, b = 1) => { ell(x, y + 2, 34, 6); fill('#15121c'); for (const e of [-9, -3, 3, 9]) { const h = (13 + 4 * Math.sin(now * 7 + e)) * (0.55 + 0.45 * b); shape([[x + e - 3.4, y], [x + e - 4.6, y - 7, x + e, y - h], [x + e + 4.6, y - 7, x + e + 3.4, y]]); fill('rgba(246,180,90,0.95)'); } for (const [e, k] of [[-21, 0.5], [21, 0.54], [1, 0.3]]) rock(x + e, y + (e === 1 ? 6 : 3), k, '#3a3446'); shape([[x - 14, y - 44], [x - 29, y - 34, x - 24, y - 22], [x - 17, y - 10, x, y - 10], [x + 17, y - 10, x + 24, y - 22], [x + 29, y - 34, x + 14, y - 44]]); g.closePath(); fill('#4a332c'); ink(GRAIN, 1, 1.4); ell(x, y - 44, 15, 4.4); fill('#1a1420'); ink(GRAIN, 1, 1.4); for (let n = 0; n < 3; n++) { const pts = []; for (let q = 0; q < 1; q += 0.08) pts.push([x - 8 + n * 8 + Math.sin(q * 7 - now * 2 + n) * 4 * q, y - 50 - q * 38 * b]); path(pts); ink(LAMP, 0.6 * b, 1.2); } };
  /** 铺在地上的草席 */
  const mat = (x, y, w, h) => { path([[x - w + 8, y - h], [x + w + 8, y - h], [x + w - 8, y + h], [x - w - 8, y + h]]); g.closePath(); fill('#4c4232'); ink(GRAIN, 1, 1.2); for (let n = 1; n < 10; n++) { const q = lerp(-w, w, n / 10); seg(x + q + 8, y - h, x + q - 8, y + h, GRAIN, 0.4, 0.7); } seg(x - w, y, x + w, y, GRAIN, 0.4, 0.7); };
  return { bowl, board, crown, curve, day, disc, donkey, far, folk, gold, grass, ground, haze, house, inside, king, lamb, lamp, loaf, mat, niche, hearth, prints, rings, road, rock, scorpion, scroll, shade, shape, tick, town, tuft };
}

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, palm, path, ring, seg, sky } = K, { snake } = props(K);
  const S = stock(K), { bowl, board, curve, day, disc, donkey, far, folk, gold, grass, ground, haze, house, inside, king, lamb, lamp, loaf, mat, niche, hearth, prints, rings, road, rock, scorpion, scroll, shade, shape, tick, town, tuft } = S;
  const seek = (x, y, a = 1, r = 5.4) => light(x, y, r, SEEK, a), aside = (x, y, a = 1, r = 5) => light(x, y, r, ASIDE, a), phar = (x, y, a = 1, r = 4.6) => light(x, y, r, PHAR, a), rob = (x, y, a = 1, r = 4.6) => light(x, y, r, RED, a);
  /** 狼：低着头往前逼，头朝 dir */
  const wolf = (x, y, k, dir, now) => at(x, y, 0, () => {
    g.scale(k * dir, k); const E = '226,140,116', w = Math.sin(now * 1.6 + x) * 1.2; for (const [lx, q] of [[-22, -4], [-15, 2], [13, 5], [20, -1]]) { path([[lx, -22], [lx - 2 + q * 0.4, -11], [lx + q, 0]]); ink(E, 1, 4); path([[lx, -22], [lx - 2 + q * 0.4, -11], [lx + q, -1]]); ink('58,40,56', 1, 2); }
    shape([[-27, -30], [-40, -28, -48, -12 + w], [-38, -14, -26, -22]]); g.closePath(); fill('#3a2838'); ink(E, 1, 1.3);
    shape([[-28, -30], [-12, -36, 6, -34], [10, -42, 16, -36], [24, -38, 30, -36 + w]]); g.lineTo(31, -44 + w); g.lineTo(36, -36 + w); g.lineTo(50, -27 + w); g.lineTo(49, -23 + w); g.lineTo(37, -23 + w); g.quadraticCurveTo(29, -16, 22, -17); g.quadraticCurveTo(4, -16, -14, -20); g.quadraticCurveTo(-30, -20, -28, -30); g.closePath(); fill('#3a2838'); ink(E, 1, 1.5); path([[-4, -34], [0, -39], [3, -34], [7, -40], [10, -35]]); ink(E, 1, 1.2); path([[39, -23 + w], [41, -20 + w], [43, -23 + w], [45, -20.4 + w], [47, -23 + w]]); ink('255,240,226', 1, 1); ell(38, -31 + w, 1.8, 1.3); fill('rgb(255,214,120)');
  });
  const sandal = (x, y, r, k = 1) => at(x, y, r, () => { g.scale(k, k); shape([[0, -17], [8, -17, 7, -7], [5, 2, 6, 10], [6, 17, 0, 17], [-6, 17, -6, 10], [-5, 2, -7, -7], [-8, -17, 0, -17]]); g.closePath(); fill('#6a4a2c'); ink(GRAIN, 1, 1.3); path([[-7, -4], [0, -12], [7, -4]]); ink('244,214,160', 1, 1.8); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 6, 9); g.bezierCurveTo(e * 14, 6, e * 10, 20, e * 16, 22); ink('244,214,160', 1, 1.4); } seg(-6, 7, 6, 7, '244,214,160', 1, 1.8); });
  const purse = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-13, 0], [-15, -14, -4, -21], [-8, -28], [8, -28], [4, -21], [15, -14, 13, 0], [0, 4, -13, 0]]); g.closePath(); fill('#5a4028'); ink('236,190,130', 1, 1.4); seg(-5, -21, 5, -21, GOLD, 1, 2); g.beginPath(); g.moveTo(5, -21); g.quadraticCurveTo(15, -21, 16, -11); ink(GOLD, 1, 1.2); });
  const satchel = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(17, -19); g.bezierCurveTo(44, -26, 50, 2, 26, 6); g.bezierCurveTo(4, 12, -40, 12, -34, -4); g.quadraticCurveTo(-30, -16, -18, -19); ink(GRAIN, 1, 2); shape([[-19, -21], [0, -25, 19, -21], [23, -6, 18, 1], [0, 5, -18, 1], [-23, -6, -19, -21]]); g.closePath(); fill('#4c3a2e'); ink('236,190,130', 1, 1.5); shape([[-19, -21], [0, -4, 19, -21]]); ink('236,190,130', 1, 1.3); seg(-3, -13, 3, -8, GOLD, 1, 1.6); });
  const coin = (x, y, r, sq = 1) => at(x, y, 0, () => { if (sq < 0.7) { ell(0, r * 0.18, r, r * sq); fill('#5d6a8c'); } ell(0, 0, r, r * sq); fill('#93a2c8'); ink('240,245,255', 1, Math.max(0.9, r * 0.09)); g.scale(1, sq); ell(0, 0, r * 0.78, r * 0.78); ink('240,245,255', 0.7, 0.8); shape([[-r * 0.3, r * 0.45], [-r * 0.45, -r * 0.1, -r * 0.1, -r * 0.45], [r * 0.4, -r * 0.4, r * 0.26, 0], [r * 0.34, r * 0.2, r * 0.1, r * 0.45]]); g.closePath(); fill('rgba(240,245,255,0.8)'); });
  /** 一匹布 / 一件长布衣搭成一堆 */
  const cloth = (x, y, k, c = '#7a5a44') => at(x, y, 0, () => { g.scale(k, k); shape([[-20, 0], [-24, -12, -10, -14], [-2, -22, 9, -15], [24, -13, 20, 0], [0, 4, -20, 0]]); g.closePath(); fill(c); ink(GRAIN, 1, 1.3); for (const [a, b, m, n] of [[-12, -11, -6, 0], [-2, -16, 2, 1], [9, -13, 10, 0]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + m) / 2 + 4, (b + n) / 2, m, n); ink(GRAIN, 0.6, 0.9); } });
  /** 坐在灰里、披着粗麻布：地上一摊灰，灰上铺着一块粗麻布，一点暗下来的光坐在上面，身上落了灰 */
  const mourner = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-31, 1], [-24, -8, -8, -7], [10, -10, 24, -5], [34, 0, 26, 5], [6, 10, -14, 8], [-32, 7, -31, 1]]); g.closePath(); fill('#686878'); ink('200,200,214', 0.7, 0.9); const C = [[-17, -4], [-4, -5.5], [16, -4], [20, 1], [14, 5], [-2, 4], [-19, 5], [-21, 0]]; path(C); g.closePath(); fill('#5c4632'); ink('214,180,132', 1, 1); g.save(); path(C); g.closePath(); g.clip(); for (let n = -7; n < 8; n++) seg(n * 3.2 + 2, -6, n * 3.2 - 2, 6, '214,180,132', 0.45, 0.5); for (let n = -2; n < 3; n++) seg(-22, n * 2.2, 22, n * 2.2, '214,180,132', 0.45, 0.5); g.restore(); folk(0, -5, 0.95, 4.4); for (let n = 0; n < 22; n++) { const [a, b] = RND[n + 130]; ell(-26 + a * 52, -7 + b * 13, 1.2, 0.8); fill('rgba(226,226,236,0.85)'); } });
  const wheat = (x0, x1, y, rows, now, skip) => { g.beginPath(); for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * 5; x < x1; x += 10) { const by = y + r * 11, h = 15 + r * 2.4, w = Math.sin(now * 1.1 + x * 0.05 + r) * 2.4; if (skip?.(x, by)) continue; g.moveTo(x, by); g.lineTo(x + w, by - h); for (let n = 0; n < 3; n++) { const q = by - h + n * 3.4; g.moveTo(x + w - 3, q - 2.4); g.lineTo(x + w, q + 1); g.lineTo(x + w + 3, q - 2.4); } } ink(GRAIN, 0.9, 1.05); };
  const sheaf = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); for (let n = -5; n <= 5; n++) { g.moveTo(n * 2.2, 0); g.quadraticCurveTo(n * 0.6, -13, n * 2.6, -27 + Math.abs(n) * 0.7); } ink(GRAIN, 1, 1.5); for (let n = -5; n <= 5; n++) { ell(n * 2.7, -28 + Math.abs(n) * 0.7, 1.6, 3.4, n * 0.08); fill('rgb(240,208,130)'); } seg(-4.6, -13, 4.6, -13, '150,100,56', 1, 2.6); });
  /** 湖：一片水，y0 是对岸，y1 是这边 */
  const lakeWater = (y0, y1, now) => { g.fillStyle = '#1b3560'; g.fillRect(L, y0, R - L, y1 - y0); g.save(); g.beginPath(); g.rect(L, y0, R - L, y1 - y0); g.clip(); for (let n = 0; n < 9; n++) { const y = y0 + 3 + n * (4 + n * 0.8), pts = []; for (let x = L; x <= R; x += 9) pts.push([x, y + Math.sin(x * 0.05 + now + n * 1.7) * 1.2]); path(pts); ink(LAMP, 0.55 - n * 0.04, 0.8); } g.restore(); };
  /** 路边那一处：近看，从左上往右下的一条路 */
  const ROAD = curve([-60, 150], [90, 168], [230, 206], [470, 238]);
  const wayside = (now) => { day(0.42); far(140, 0.9); ground(146, '#262a44'); { const C = (x) => 96 + 22 * Math.sin(x * 0.013 + 1) + 13 * Math.sin(x * 0.037), pts = []; for (let x = L; x <= R; x += 14) pts.push([x, C(x) + ((x / 14) % 2 ? 6 : 0)]); path(pts); g.lineTo(R, 172); g.lineTo(L, 172); g.closePath(); fill('#222b4a'); ink(PALE, 0.8, 1.2); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n], x = L + a * (R - L), y = C(x) + 12 + b * 44; path([[x, y], [x + 8, y - 5 - c * 4], [x + 20, y + 2]]); ink(PALE, 0.32, 0.8); } } road((t) => [lerp(L, R, t), 178 + (lerp(L, R, t) - 200) * 0.06], 34, 34); for (const [x, y, k] of [[-120, 238, 1.2], [18, 252, 0.8], [376, 262, 0.9], [520, 250, 1.3]]) rock(x, y, k); for (let n = 0; n < 40; n++) { const [a, b] = RND[n + 70]; ell(L + a * (R - L), 212 + b * 66, 2.6, 1.3); fill(`rgba(${PALE},0.35)`); } };
  const hurt = (x, y, now, k = 1, a = 0.42) => { ell(x, y + 5 * k, 26 * k, 6 * k); fill('rgba(6,9,20,0.6)'); light(x, y, 5.4 * k, GOLD, a); ring(x, y, 9.5 * k, GOLD, 0.55 + 0.15 * Math.sin(now * 1.5), 1.1); };

  /** 推近：k 从 0 到 1，把 (x, y) 推到画面的 (X, Y)，放大到 z 倍（paint 收尾时会还原） */
  const near = (k, x, y, z, X = 200, Y = 165) => { const m = lerp(1, z, k); g.translate(lerp(x, X, k), lerp(y, Y, k)); g.scale(m, m); g.translate(-x, -y); };
  return {
    send({ s, now, p, B }) {
      const back = p.back, home = B.p.back; day(back > 0.5 ? 0.6 : 0.4); far(150, 0.9); ground(156, '#1a2442'); grass(176, 90, now);
      const T = [[-150, 168], [-40, 162], [56, 164], [152, 158], [252, 158], [348, 164], [440, 162], [560, 168]], P = T.map(([x, y], n) => curve([200, 238], [lerp(200, x, 0.3), 232 + (n % 3) * 6], [lerp(200, x, 0.8), 206 - (n % 2) * 12], [x, y + 3]));
      P.forEach((q) => road(q, 11, 3, 0.8)); T.forEach(([x, y], n) => town(x, y, 0.27, 1, now, { seed: n * 21 }));
      // 三十六对，一对一对走
      for (let n = 0; n < 36; n++) { const q = P[n % 8], slot = Math.floor(n / 8), far1 = 0.92 - slot * 0.155, t = home ? 0 : far1 * ramp(s, 0.2 + slot * 0.25, 5.6), a = (n / 36) * TAU, [c, d] = q(cl(t)); let x = c, y = d - 3; if (home) { const k = ramp(s, slot * 0.35, 3.4 + slot * 0.5), rr = 1 + (n % 2) * 0.42, u = q(far1 * (1 - k)), hop = Math.abs(Math.sin(now * 3.4 + n * 1.3)) * 7 * k; x = lerp(u[0], 200 + Math.cos(a) * 92 * rr, k); y = lerp(u[1] - 3, 226 + Math.sin(a) * 23 * rr, k) - hop; } const z = lerp(1, 0.6, home ? 0 : t); folk(x - 3.2 * z, y, 1, 2.7 * z); folk(x + 3.8 * z, y + 1.5 * z, 1, 2.7 * z); }
      // 鬼服了：红黑的影往天边逃散
      if (home) for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, k = ramp(s, 1.4, 6), x = 200 + e * lerp(60 + n * 14, 118 + n * 15, k); shade(x, lerp(150, 92 - n * 7, k), lerp(11, 6.5, k), now, 1 - 0.3 * k, n); }
      haze(200, 232, 70, 34, 0.7); gold(200, 232, 1, 7); rings(200, 232, 0.9, GOLD, back > 0.5 ? 4 : 3, 13, now);
    },
    harvest({ s, now, half }) {
      day(0.7); far(140, 0.9); ground(146, '#3a3140'); const cut = (x, y) => y > 212 && Math.hypot((x - 172) / 96, (y - 250) / 36) < 0.45 + 0.55 * ramp(s, 0.4, 5.6); wheat(200 - half - 20, 220 + half, 164, 11, now, cut);
      for (const [x, y, k] of [[118, 262, 1], [146, 250, 0.9], [222, 266, 1.05]]) sheaf(x, y, k); [[160, 232], [188, 244], [208, 236]].forEach(([x, y], n) => { const w = Math.sin(now * 2.2 + n * 2); folk(x + w * 2, y, 1, 3.8); at(x + 13 + w * 2, y + 3, 0.3 + w * 0.3, () => { seg(-6, 6, -1, 1, '170,120,70', 1, 2.6); g.beginPath(); g.arc(6, -4, 9, 2.6, 5.6); ink('226,234,250', 1, 1.9); }); });
      gold(292, 120, 1, 6.4); haze(292, 120, 70, 40, 0.5); rings(292, 120, 0.9, GOLD, 3, 12, now);
    },
    wolves({ s, now }) {
      sky(0.8); far(142, 0.8); ground(148, '#171f3a'); grass(160, 110, now); const k = ramp(s, 0.4, 5.5); const W = [[60, 172, 0.62, 1], [342, 174, 0.62, -1], [22, 214, 0.86, 1], [382, 214, 0.86, -1], [64, 262, 1.05, 1], [340, 264, 1.05, -1], [-90, 200, 0.8, 1], [490, 200, 0.8, -1], [-150, 250, 1, 1], [560, 254, 1, -1]];
      haze(200, 210, 120, 60, 0.55, LAMP); W.slice(0, 2).forEach(([x, y, z, d]) => wolf(x + d * 24 * k, y, z, d, now)); const F = [[176, 196], [216, 194], [158, 212], [196, 214], [236, 212], [176, 232], [218, 232]]; F.forEach(([x, y], n) => lamb(lerp(x, 198 + (x - 198) * 0.86, k), y, 0.82 + (y - 194) * 0.004, x < 198 ? -1 : 1)); W.slice(2).forEach(([x, y, z, d]) => wolf(x + d * 24 * k, y, z, d, now));
    },
    nothing({ s, now }) {
      day(0.5); far(146, 0.9); ground(152, '#1c2542'); grass(170, 100, now); const P = curve([150, 262], [270, 236], [196, 186], [300, 154]); road(P, 40, 5); town(318, 156, 0.32, 1, now);
      const t = ramp(s, 1.2, 6) * 0.62, [x, y] = P(0.12 + t); for (let q = 0.12, n = 0; q < 0.09 + t; q += 0.035, n++) { const [a, b] = P(q), z = lerp(1.3, 0.6, q), e = n % 2 ? 1 : -1; for (const o of [-6, 6]) { ell(a + o * z + e * 1.6 * z, b + e * z, 1.9 * z, 3 * z, 0.5); fill(`rgba(${LAMP},0.75)`); } }
      purse(56, 238, 1.15); satchel(104, 262, 1.1); sandal(34, 264, -0.35, 0.9); sandal(52, 268, -0.12, 0.9); haze(70, 246, 80, 40, 0.35); disc(x - 5, y - 6, 1, 4.4); disc(x + 6, y - 5, 1, 4.4);
    },
    peace({ s, now }) {
      sky(0.9); far(150, 0.8); ground(170, '#18213e'); const go = ramp(s, 0.4, 2.8), ret = ramp(s, 3.6, 6.4), gl = ramp(s, 2.6, 4); haze(82, 150, 120 * gl + 1, 86 * gl + 1, 0.95 * gl); house(82, 194, 0.98, now, { lit: lerp(0.35, 1.15, gl), open: lerp(0.3, 1, gl) }); house(322, 194, 0.98, now, { lit: 0, open: 0, shut: 1 });
      const Q = (e, t) => [200 + e * lerp(6, 108, t), lerp(222, 178, t) - Math.sin(Math.PI * t) * 14]; for (const e of [-1, 1]) { const t = e < 0 ? go : go * (1 - ret); for (let n = 0; n < 15; n++) { const u = (n / 14) * (e < 0 ? 1 : go), [a, b] = Q(e, u); if (u <= go) { ell(a, b, 1.5, 1.5); fill(`rgba(${GOLD},${e < 0 ? 0.6 : 0.6 * (1 - ret * 0.4)})`); } } const [x, y] = Q(e, t); if (e > 0 || go < 0.98) { haze(x, y, 22, 22, 0.9); light(x, y, 4, '255,226,158', 1); } } if (go > 0.9) light(82, 180, 4, '255,226,158', 1);
      disc(191, 244, 1, 4.6); disc(209, 246, 1, 4.6);
    },
    stay({ s, now }) {
      inside(204); for (const [x, l] of [[34, 0], [366, 1]]) { g.beginPath(); g.rect(x - 24, 92, 48, 34); fill('#0c1430'); ink(GOLD, 0.9, 1.3); seg(x - 28, 90, x + 28, 90, GRAIN, 1, 3); at(x, 124, 0, () => house(0, 0, 0.3, now, { top: 0 })); } // 窗外是别人家
      niche(200, 104, 26, 32); lamp(198, 94, 1.1, now); haze(212, 90, 190, 130, 0.45); mat(200, 244, 122, 22); board(200, 226, 62);
      const D = (n) => ramp(s, 0.5 + n * 0.9, 1.7 + n * 0.9), I = [[-34, -2, 0], [30, 2, 1], [-4, -6, 2], [4, 7, 3], [46, -5, 4]]; for (const [dx, dy, n] of I) { const k = D(n); if (k < 0.01) continue; const x = lerp(318, 200 + dx, k), y = lerp(214, 224 + dy, k) - Math.sin(Math.PI * k) * 16; g.globalAlpha = cl(k * 3); if (n === 0) { loaf(x, y, 9); loaf(x + 12, y + 3, 9); } else if (n === 1) bowl(x, y - 3, 10, '#4a3a4a', '#8a6a3a'); else if (n === 2) bowl(x, y - 3, 8, '#4a3a4a', '#5a7a4a'); else if (n === 3) loaf(x, y, 9); else jar(x, y + 3, 19, 1); g.globalAlpha = 1; }
      disc(122, 222, 1, 4.8); disc(140, 246, 1, 4.8); folk(286, 214, 1, 3.6); folk(272, 246, 1, 3.4); folk(296, 238, 1, 2.6); jar(330, 214, 40, 0.9); jar(352, 212, 28, 0.9);
    },
    heal({ s, now }) {
      const k = ramp(s, 1.8, 5.4); day(0.3 + 0.4 * k); haze(200, 150, 420, 90, 0.7 * k); for (const [x, z] of [[-130, 0.9], [30, 0.8], [372, 0.86], [520, 0.9]]) house(x, 178, z, now, { open: 0.6, lit: 0.6 }); ground(178, '#1e2846'); mat(196, 236, 52, 12);
      const y = lerp(228, 196, k); if (k < 0.4) { ell(190, 231, 34, 7); fill(`rgba(92,74,64,${1 - k * 2.5})`); } light(196, y, lerp(3.4, 5, k), LAMP, lerp(0.35, 1, k)); if (k > 0.05) for (let n = 0; n < 14; n++) { const a = (n / 14) * TAU; seg(196 + Math.cos(a) * 11, y + Math.sin(a) * 11, 196 + Math.cos(a) * lerp(11, n % 2 ? 18 : 24, k), y + Math.sin(a) * lerp(11, n % 2 ? 18 : 24, k), GOLD, k, 1.3); } if (k < 0.9) ring(196, y, 9, PALE, 0.7 * (1 - k), 1);
      const n1 = ramp(s, 0, 1.6); disc(lerp(90, 128, n1), 224, 1, 4.8); disc(lerp(310, 264, n1), 226, 1, 4.8); for (const [x, y2] of [[80, 246], [318, 248], [340, 232], [60, 230]]) folk(x, y2, 0.9, 2.8);
    },
    dust({ s, now }) {
      sky(0.7); for (const [x, z] of [[-190, 1.1], [-50, 1.15], [86, 1.12], [314, 1.12], [450, 1.15], [590, 1.1]]) house(x, 184, z, now, { lit: 0, open: 0, shut: 1 }); ground(184, '#3a3444', 0.9);
      const P = (t) => [lerp(200, 206, t), lerp(188, 246, t)], t = ramp(s, 0, 2.6), y = lerp(196, 226, t), off = ramp(s, 2.6, 5.8); for (let n = 0; n < 7; n++) { const q = lerp(192, 238, n / 6), z = 0.7 + n * 0.09; if (q > y + 8) continue; for (const e of [-13, 13]) { ell(200 + e * z + (n % 2 ? 4 : -4) * z, q, 3 * z, 4.6 * z); fill('rgba(190,166,136,0.55)'); } }
      // 脚上的土一点点落回这条街上
      for (let n = 0; n < 60; n++) { const [a, b, c, d] = RND[n + 40], k = cl(off * 1.7 - b * 0.7), e = n % 2 ? 1 : -1, x = 200 + e * 14 + (a - 0.5) * 16 + e * k * (10 + c * 46), yy = y + 7 + Math.sin(Math.PI * k) * -10 + k * (22 + d * 14); if (k > 0 || off < 0.02) { ell(x, k > 0 ? yy : y + 5 + d * 5, 1.9 + c, 1.3 + c * 0.6); fill('rgba(222,196,156,0.95)'); } } for (const e of [-1, 1]) { ell(200 + e * 40, y + 32, 34 * off, 6 * off); fill('rgba(200,174,138,0.35)'); }
      disc(186, y - 4, 1, 5.6); disc(214, y - 4, 1, 5.6);
    },
    sodom({ s, now }) {
      g.fillStyle = '#12131f'; g.fillRect(L, -400, R - L, 1100); { const q = g.createLinearGradient(0, -60, 0, 200); q.addColorStop(0, '#10142a'); q.addColorStop(1, '#4a2c30'); g.fillStyle = q; g.fillRect(L, -400, R - L, 600); } ground(194, '#221c2a');
      // 左：早已毁掉的所多玛，断墙和残烟
      for (const [x, h, w] of [[34, 34, 20], [58, 18, 16], [80, 46, 18], [104, 26, 22], [130, 14, 16]]) { path([[x, 194], [x, 194 - h], [x + w * 0.3, 194 - h + 7], [x + w * 0.55, 194 - h - 4], [x + w, 194 - h * 0.6], [x + w, 194]]); g.closePath(); fill('#241d2c'); ink('178,140,130', 0.95, 1.3); for (let q = 188; q > 194 - h * 0.55; q -= 7) seg(x + 2, q, x + w - 2, q, '178,140,130', 0.35, 0.6); } for (const [x, y, z] of [[24, 204, 0.4], [92, 206, 0.45], [146, 202, 0.36]]) rock(x, y, z, '#2c2432'); for (let n = 0; n < 3; n++) { const pts = []; for (let q = 0; q < 1; q += 0.06) pts.push([54 + n * 36 + Math.sin(q * 6 + now * 0.8 + n) * (3 + q * 9), 172 - q * 62]); path(pts); ink('170,150,160', 0.4, 2.6); }
      const k = ramp(s, 1, 5.6), wt = (x, y0, y1, w, m, a) => { haze(x, y1 - 10, w * 1.7, 70, a, RED); for (let n = 0; n < m; n++) { const q = (n + 0.5) / m * 2 - 1, d = RND[n + 9][1] * 34, u = (now * 0.35 + RND[n][2]) % 1, b = y1 - Math.abs(q) * 6 - RND[n + 5][0] * 16; seg(x + q * w, y0 + d, x + q * w, b, RED, a * 0.75, 2.2); seg(x + q * w, lerp(y0 + d, b, u * 0.75), x + q * w, lerp(y0 + d, b, u * 0.75 + 0.2), '255,190,160', a * 0.9, 2.2); } }; wt(88, 84, 150, 46, 5, 0.6 * ramp(s, 0.2, 1.4));
      town(296, 194, 0.78, lerp(0.8, 0.15, k), now, { wall: 1 }); wt(296, -40, lerp(-10, 156, k), 84, 26, k);
    },
    lake({ s, now }) {
      sky(0.9); far(132, 1); lakeWater(140, 186, now); ground(184, '#1a2442'); grass(206, 70, now); const T = [[88, 196], [312, 196]]; T.forEach(([x, y], n) => { const k = Math.sin(Math.PI * cl((s - 0.4 - n * 0.5) / 4.4)), z = 1 - ramp(s, 4, 6.4); if (k > 0.01) { haze(x, y - 26, 96, 76, 1.1 * k); for (let m = 0; m < 13; m++) { const a = Math.PI * (1.06 + (m / 12) * 0.88); seg(x + Math.cos(a) * 58, y - 8 + Math.sin(a) * 50, x + Math.cos(a) * (62 + 30 * k), y - 8 + Math.sin(a) * (54 + 30 * k), GOLD, k, 1.4); } } town(x, y, 0.86, 0.16 * z, now, { seed: n * 31, c: '132,146,186' }); const d = ramp(s, 4.4, 6.8); haze(x, y - 14, 110, 56, 0.55 * d, RED); });
      gold(200, 236, 1, 6.4); rings(200, 236, 0.9, GOLD, 3, 12, now); for (let n = 0; n < 9; n++) { const a = Math.PI * (0.05 + (n / 8) * 0.9); disc(200 + Math.cos(a) * 52, 238 + Math.sin(a) * 18, 0.95, 3.2); }
    },
    tyre({ s, now }) {
      day(0.35); lakeWater(128, 172, now); for (const x of [-190, 26, 356, 590]) { at(x, 146, 0, () => { g.scale(0.34, 0.34); K.ship({ sail: 1 }); }); } town(200, 170, 1.02, 0.5, now, { wall: 1, seed: 60 }); town(-210, 172, 0.9, 0.5, now, { seed: 90 }); town(610, 172, 0.9, 0.5, now, { seed: 9 }); ground(170, '#2a2c40');
      const M = [[74, 216], [200, 212], [326, 216], [132, 250], [268, 250], [-60, 226], [460, 226]]; M.forEach(([x, y], n) => { const k = ramp(s, n * 0.35, 2.6 + n * 0.35); if (k < 0.96) folk(lerp(200, x, k), lerp(168, y - 4, k), 1, 6); else mourner(x, y, 1.6); }); for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 100], q = (now * 0.06 + b) % 1; ell(L + a * (R - L) + Math.sin(now + n) * 5, 130 + q * 130, 1.2 + c * 0.6, 0.9); fill(`rgba(200,200,214,${0.7 * Math.sin(Math.PI * q)})`); }
    },
    caper({ s, now }) {
      sky(0.9); far(140, 0.9); lakeWater(146, 176, now); ground(174, '#1a2442'); const up = ramp(s, 0.2, 2.8), dn = ramp(s, 3.2, 6.6), y = lerp(lerp(182, 96, up), 262, dn);
      { path([[92, 176], [112, 192], [104, 222], [120, 300], [282, 300], [296, 224], [288, 192], [308, 176]]); g.closePath(); g.globalAlpha = ramp(s, 2.6, 4); const q = g.createLinearGradient(0, 176, 0, 290); q.addColorStop(0, '#0a0c18'); q.addColorStop(1, '#000003'); fill(q); path([[92, 176], [112, 192], [104, 222], [120, 300]]); ink(RED, 0.85, 1.4); path([[308, 176], [288, 192], [296, 224], [282, 300]]); ink(RED, 0.85, 1.4); g.globalAlpha = 1; }
      const h = up * (1 - ramp(s, 3, 4)); if (h > 0.01) { haze(200, y + 6, 120, 40, h); for (let n = -4; n <= 4; n++) seg(200 + n * 15, y + 8, 200 + n * 15, 172, GOLD, 0.45 * h, 1); } if (dn > 0.05) { g.setLineDash([3, 4]); path([[132, 96], [132, 82], [150, 82], [150, 66], [172, 66], [172, 56], [226, 56], [226, 70], [250, 70], [250, 84], [268, 84], [268, 96]]); g.closePath(); ink(GOLD, 0.65 * dn, 1.1); g.setLineDash([]); for (let n = 0; n < 7; n++) { const q = cl(dn * 1.4 - n * 0.05); seg(150 + n * 17, 104 + (n % 2) * 8, 150 + n * 17, 104 + (n % 2) * 8 + 42 * q, PALE, 0.4, 1); } }
      g.save(); if (dn > 0.02) { g.beginPath(); g.rect(L, -400, R - L, 576); g.rect(112, 176, 176, 200); g.clip(); } town(200, y, 0.92, 1 - dn * 0.85, now, { seed: 44 }); g.restore();
    },
    chain({ s, now }) {
      day(0.4); far(166, 0.8); ground(172, '#1a2442'); grass(186, 80, now); const A = [52, 34], G = [140, 122], D = [232, 178], F = [[312, 220], [330, 206], [334, 236], [352, 222], [298, 238], [318, 250], [362, 244]]; haze(A[0], A[1] - 20, 180, 110, 1); haze(A[0], A[1] - 10, 60, 44, 1, '255,240,206');
      const link = (a, b, k, c) => { const [vx, vy] = [b[0] - a[0], b[1] - a[1]], d = Math.hypot(vx, vy), an = Math.atan2(vy, vx); for (let n = 0; n < 5; n++) { const q = (now * 0.26 + n / 5) % 1; g.beginPath(); g.arc(a[0], a[1], 14 + q * (d - 26), an - 0.36, an + 0.36); ink(c, k * 0.95 * Math.sin(Math.PI * q) ** 0.6, 1.5); } }; link(A, G, ramp(s, 0, 1.2), GOLD); link(G, D, ramp(s, 1.4, 2.8), GOLD); link(D, [318, 224], ramp(s, 3, 4.4), LAMP);
      gold(...G, 1, 7); rings(...G, 0.8, GOLD, 2, 13, now); disc(D[0] - 6, D[1], 1, 4.8); disc(D[0] + 7, D[1] + 2, 1, 4.8); const w = ramp(s, 4, 6.4); F.forEach(([x, y]) => { haze(x, y, 20, 18, w); folk(x, y, lerp(0.6, 1, w), 3.2); });
    },
    fall({ s, now }) {
      const f = cl((s - 0.7) / 0.5), fl = Math.max(0, 1 - Math.abs(s - 1.35) / 0.5); sky(0.6); g.fillStyle = `rgba(190,206,255,${0.28 * fl})`; g.fillRect(L, -400, R - L, 1000); far(192, 0.9); ground(198, '#161e38'); const Z = [[246, -80], [222, -20], [252, 14], [206, 66], [232, 92], [184, 140], [206, 158], [180, 212]], n = Math.floor(f * 7), pts = Z.slice(0, n + 1); if (f > 0 && f < 1) { const q = f * 7 - n; pts.push([lerp(Z[n][0], Z[n + 1][0], q), lerp(Z[n][1], Z[n + 1][1], q)]); }
      const [x, y] = f > 0 ? pts.at(-1) : Z[0]; if (pts.length > 1) { const a = lerp(1, 0.72, ramp(s, 2, 4)); path(pts); ink('150,176,255', 0.35 * a, 12); path(pts); ink('206,220,255', 0.8 * a, 4.4); path(pts); ink('255,255,255', a, 1.8); for (const [m, dx, dy] of [[2, 44, 30], [4, 40, 26], [3, -38, 26]]) if (pts.length > m + 1) { path([Z[m], [Z[m][0] + dx * 0.5, Z[m][1] + dy * 0.4], [Z[m][0] + dx * 0.56, Z[m][1] + dy * 0.8], [Z[m][0] + dx, Z[m][1] + dy * 1.4]]); ink('206,220,255', 0.7 * a, 1.4); } }
      const hit = ramp(s, 1.2, 2); if (hit > 0) { ell(180, 220, 74 * hit, 13 * hit); fill('rgba(8,6,12,0.7)'); for (let m = 0; m < 9; m++) { const a = Math.PI * (0.02 + m * 0.12); path([[180, 218], [180 + Math.cos(a) * 36 * hit, 218 + Math.sin(a) * 12 * hit + (m % 2) * 3], [180 + Math.cos(a) * 82 * hit, 218 + Math.sin(a) * 26 * hit]]); ink(RED, 0.75, 1.1); } } g.save(); g.translate(x, y - hit * 2); g.scale(lerp(1.15, 1.5, hit), lerp(1.15, 0.55, hit)); shade(0, 0, 17, now); g.restore(); gold(318, 232, 1, 6); rings(318, 232, 0.8, GOLD, 2, 12, now);
    },
    tread({ s, now }) {
      sky(0.7); far(134, 0.8); ground(140, '#262a42'); for (const [x, y, k] of [[-60, 166, 0.8], [40, 158, 0.5], [366, 160, 0.6], [500, 172, 0.9]]) rock(x, y, k); for (let n = 0; n < 60; n++) { const [a, b] = RND[n]; ell(L + a * (R - L), 156 + b * 110, 2.2, 1.1); fill(`rgba(${PALE},0.3)`); }
      const P = (t) => [lerp(20, 330, t), lerp(252, 158, t)], t = ramp(s, 0.3, 6); at(112, 218, 0, () => { g.scale(1.5, 1.5); snake(-46, 34, 0, t > 0.32 ? 0 : now); }); scorpion(250, 192, 1.12, t > 0.7 ? 0 : now);
      for (let q = 0, n = 0; q < t; q += 0.06, n++) { const [x, y] = P(q), z = lerp(1.5, 1, q), e = n % 2 ? 1 : -1; at(x, y + e * 6 * z, 1.28, () => { ell(0, 0, 4.2 * z, 7.4 * z); fill('rgba(255,226,158,0.92)'); ell(0, 9.6 * z, 3.4 * z, 3.6 * z); fill('rgba(255,226,158,0.92)'); }); } const [x, y] = P(t); haze(x + 10, y - 12, 50, 40, 0.8); disc(x + 6, y - 14, 1, 5.4); disc(x + 22, y - 12, 1, 5.4); ring(x + 14, y - 13, 24, GOLD, 0.7, 1.2);
    },
    names({ s, now }) {
      sky(1); ground(236, '#121c38'); const k = ramp(s, 0, 2); haze(200, 100, 260 * k + 1, 150 * k + 1, 0.8); { g.globalAlpha = 0.9; scroll(200, 104, 148, 62, Math.max(0.08, k), 0, '#24305a'); g.globalAlpha = 1; }
      // 七十二个名字：天上的卷轴里，一行一行亮起来的星
      for (let n = 0; n < 72; n++) { const r = Math.floor(n / 12), c = n % 12, [ra, rb] = RND[n + 7], q = ramp(s, 1.6 + n * 0.05, 2.4 + n * 0.05), x = 326 - c * 21.4 - ra * 13, y = 58 + r * 18.4 + (rb - 0.5) * 6; if (q > 0.01) { haze(x, y, 11, 11, q * (0.7 + 0.3 * Math.sin(now * 2 + n))); light(x, y, 1.7 + rb * 1.3, GOLD, q); }  } for (let n = 0; n < 72; n++) { const [a, b, c] = RND[n + 80]; folk(200 + (a - 0.5) * 310, 246 + b * 26, 0.95, 2.4); }
    },
    veil({ s, now }) {
      sky(0.7); ground(214, '#18213c'); const k = ramp(s, 1.2, 4.6), GX = 214; // 右半边的幔子拉开，光只有小孩子看得见
      haze(306, 140, 130 * k + 1, 110 * k + 1, k); light(306, 138, 17 * k + 0.1, '255,232,176', k); for (let n = 0; n < 22; n++) { const a = (n / 22) * TAU + now * 0.03; seg(306 + Math.cos(a) * 28, 138 + Math.sin(a) * 28, 306 + Math.cos(a) * lerp(28, n % 2 ? 44 : 58, k), 138 + Math.sin(a) * lerp(28, n % 2 ? 44 : 58, k), GOLD, 0.9 * k, 1.4); }
      const fold = (x0, x1, m) => { for (let n = 0; n < m; n++) { const a = lerp(x0, x1, n / m), b = lerp(x0, x1, (n + 1) / m), w = Math.sin(now * 0.7 + n) * 1.4; g.beginPath(); g.moveTo(a, 52); g.lineTo(a + w, 214); g.quadraticCurveTo((a + b) / 2, 219, b + w, 214); g.lineTo(b, 52); g.closePath(); fill(n % 2 ? '#3f3038' : '#4c3a3e'); ink('206,172,140', 0.6, 0.9); for (const q of [84, 90, 178, 184]) seg(a + 1, q, b - 1, q, GRAIN, 0.6, 1.4); } }; fold(L, GX, 38); fold(lerp(GX, 372, k), 396, 11); fold(396, R, 26); for (const x of [-90, 62, 214, 396, 548]) { seg(x, 40, x, 220, '92,66,46', 1, 6); seg(x - 1, 40, x - 1, 220, GRAIN, 0.7, 1); } seg(L, 50, R, 50, '92,66,46', 1, 5); seg(L, 48, R, 48, GRAIN, 0.9, 1);
      // 左边：有智慧的人和一堆卷轴
      for (const [x, y] of [[42, 250], [66, 254], [54, 240]]) { g.beginPath(); g.roundRect(x - 22, y - 6, 44, 11, 4); fill('#a08858'); ink('250,232,190', 1, 1.1); ell(x + 22, y - 0.5, 3, 5.5); fill('#6a5636'); ink('250,232,190', 1, 1); } for (const [x, y] of [[100, 232], [122, 246], [142, 230], [92, 254]]) light(x, y, 4.8, LAMP, 0.65);
      for (let n = 0; n < 8; n++) { const x = 262 + (n % 4) * 26 + (n > 3 ? 12 : 0), y = 240 + Math.floor(n / 4) * 14 - Math.abs(Math.sin(now * 2.4 + n)) * 4 * k; haze(x, y, 15, 14, k); light(x, y, 2.4, k > 0.5 ? '255,236,186' : LAMP, lerp(0.6, 1, k)); }
    },
    given({ s, now }) {
      sky(1); ground(228, '#121c38'); const k = ramp(s, 0.2, 2.6), o = ramp(s, 3, 6.4), G = [200, 186]; haze(200, 8, 330, 130, 1); haze(200, 0, 130, 70, 1, '255,242,212'); for (let n = -6; n <= 6; n++) { const q = cl(k * 1.4 - Math.abs(n) * 0.05); seg(200 + n * 15, 44, lerp(200 + n * 15, 200 + n * 3, q), lerp(44, 168, q), GOLD, 0.55 * q, 1.2); }
      haze(...G, 90 * k + 1, 62 * k + 1, 0.9); gold(...G, 1, lerp(5.4, 9, k)); rings(...G, k, GOLD, 3, 16, now); for (let n = 0; n < 22; n++) { const a = Math.PI * (0.03 + ((n % 11) / 10) * 0.94), r = n < 11 ? 104 : 150, x = 200 + Math.cos(a) * r, y = 214 + Math.sin(a) * (n < 11 ? 26 : 46), on = [2, 5, 8, 13, 16, 19].includes(n), q = on ? cl(o * 2.2 - (n % 7) * 0.18) : 0; folk(x, y, on ? 1 : 0.5, 3); if (q > 0) { for (let m = 1; m < 12; m++) if (m / 12 < q) { ell(lerp(G[0], x, m / 12), lerp(G[1], y, m / 12), 1.2, 1.2); fill(`rgba(${GOLD},0.9)`); } if (q > 0.85) { haze(x, y, 20, 17, 1); light(x, y, 3.6, '255,226,158', 1); } } }
    },
    seen({ s, now }) {
      sky(0.9); // 后面一重重的山上，是从前的先知和君王，往这边望，望不到
      const M = [[104, '#141f3e'], [134, '#17244a']]; M.forEach(([y, c], m) => { const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, y + Math.sin(x * 0.02 + m * 2) * 9 + Math.sin(x * 0.051 + m) * 5]); path(pts); g.lineTo(R, 400); g.lineTo(L, 400); g.closePath(); fill(c); ink(PALE, 0.7, 1.1); }); ground(180, '#1b2546'); const G = [200, 226], Q = [[-70, 92, 1], [28, 96, 1], [92, 88, 0], [160, 100, 1], [238, 96, 0], [306, 88, 1], [368, 98, 0], [470, 90, 1], [60, 130, 0], [334, 132, 0]];
      Q.forEach(([x, y, kg], n) => { if (kg) king(x, y - 4, 0.8, 4.2); else { light(x, y - 4, 3.8, '226,214,186', 0.8); seg(x + 8, y - 16, x + 7, y + 6, GRAIN, 0.9, 1.6); } const k = ramp(s, 0.8 + n * 0.14, 3.6 + n * 0.14) * 0.42, d = 13; for (let m = 1; m < d; m++) { const q = m / d; if (q > k) continue; ell(lerp(x, G[0], q), lerp(y, G[1], q), 1.3, 1.3); fill(`rgba(${LAMP},${0.8 * (1 - q / 0.5)})`); } });
      haze(...G, 130, 52, 1); gold(...G, 1, 7.4); rings(...G, 1, GOLD, 4, 14, now); for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU, x = G[0] + Math.cos(a) * 74, y = G[1] + 4 + Math.sin(a) * 26, k = ramp(s, 3 + n * 0.1, 4.6 + n * 0.1); haze(x, y, 15, 13, k); disc(x, y, 1, 4.2); }
    },
    law({ s, now, p }) {
      day(0.4); far(160, 0.8); ground(166, '#1a2442'); grass(180, 90, now); palm(352, 176, 62, 0.85); palm(372, 178, 44, 0.75); const x = 128, y = lerp(238, 200, p.up), r = p.roll; for (let n = 0; n < 13; n++) { const a = Math.PI * (0.02 + (n / 12) * 0.96), q = 200 + Math.cos(a) * (n % 2 ? 130 : 108); if (Math.abs(q - 128) < 14) continue; folk(q, 226 + Math.sin(a) * 28, 0.8, 2.8); } gold(262, 206, 1, 6.6); rings(262, 206, 0.9, GOLD, 3, 13, now);
      if (r > 0.02) { haze(200, 98, 200 * r, 100 * r, 0.6 * r); scroll(200, 98, 92, 48, Math.max(0.1, r), 6); }
      phar(x, y, 1, 5.6); if (p.up > 0.3) { ring(x, y, 11, PHAR, 0.7 * p.up, 1.1); for (let n = 0; n < 4; n++) { const q = (now * 0.3 + n / 4) % 1; g.beginPath(); g.arc(x, y, 14 + q * 96, -0.32, 0.32); ink(PHAR, 0.95 * (1 - r) * Math.sin(Math.PI * q), 1.5); g.beginPath(); g.arc(262, 206, 14 + q * 96, Math.PI - 0.3, Math.PI + 0.3); ink(GOLD, 0.95 * r * Math.sin(Math.PI * q), 1.5); } }
    },
    love({ s, now }) {
      sky(1); ground(222, '#141e3a'); const X = 132, Y = 214, up = ramp(s, 0.2, 3.8), side = ramp(s, 4, 6.6); haze(X, 0, 260, 110, 0.5 + 0.6 * up); haze(X, 0, 90, 56, up, '255,242,212'); // 心、生命、力量、心思：四股合成一股往上
      [PHAR, '255,226,158', '255,226,158', PHAR].forEach((c, n) => { const pts = []; for (let q = 0; q <= up; q += 0.03) { const w = Math.sin(Math.PI * q ** 0.8) * (n - 1.5) * 15 + Math.sin(now * 0.9 + q * 5 + n) * 1.4; pts.push([X + w, Y - 6 - q * 196]); } if (pts.length > 1) { path(pts); ink(c, 0.28, 8); path(pts); ink(c, 1, 2.2); } });
      phar(X, Y, 1, 6.4); ring(X, Y, 13, PHAR, 0.9, 1.4); ring(X, Y, 20, PHAR, 0.5, 1.1); const NX = 286; folk(NX, Y, lerp(0.5, 1, side), lerp(3.4, 6.4, side)); ring(NX, Y, 13, PHAR, 0.9 * side, 1.4); ring(NX, Y, 20, PHAR, 0.5 * side, 1.1); for (let n = 1; n < 17; n++) { const q = n / 17; if (q > side) continue; ell(lerp(X + 24, NX - 24, q), Y - Math.sin(Math.PI * q) * 30, 2, 2); fill('rgba(255,226,158,0.95)'); } house(NX + 70, 224, 0.62, now, { top: 0 }); house(38, 224, 0.62, now, { top: 0 });
    },
    live({ s, now }) {
      const k = ramp(s, 0.6, 5.4); day(0.35 + 0.4 * k); far(150, 0.9); ground(156, '#1c2644'); const P = curve([116, 262], [230, 246], [170, 190], [276, 158]); grass(172, 96, now, LEAFY(k), 0.5 + 0.4 * k); road(P, 42, 5); haze(276, 150, 170 * k + 1, 70 * k + 1, k); const t = k * 0.6, [x, y] = P(0.1 + t); prints((q) => P(0.1 + q), t, PHAR, 1.4, 0.04); for (let n = 0; n < 18; n++) { const u = n / 17, [a, b] = P(u), z = lerp(1, 0.35, u), e = n % 2 ? 1 : -1; if (u > 0.12 + t * 1.15) continue; at(a + e * 28 * z, b + 2, 0, () => { g.scale(z, z); seg(0, 0, 0, -13, '150,206,186', 1, 1.4); for (let m = 0; m < 5; m++) { const q = (m / 5) * TAU + n; ell(Math.cos(q) * 3.2, -15 + Math.sin(q) * 3.2, 2.4, 2.4); fill('rgba(255,240,214,0.95)'); } ell(0, -15, 1.7, 1.7); fill(`rgb(${GOLD})`); }); }
      phar(x, y - 6, 1, lerp(5, 6, k)); rings(x, y - 6, k, PHAR, 2, 12, now); gold(76, 226, 1, 6.6); rings(76, 226, 0.9, GOLD, 3, 13, now);
    },
    who({ s, now }) {
      sky(0.95); far(136, 0.8); ground(142, '#18213e'); const C = [196, 224], w = ((s < 1 ? 0 : (s - 1) / 5.9) * 2.5) % 3, r = lerp(38, 172, 0.5 - 0.5 * Math.cos(cl((s - 0.6) / 6.2) * TAU * 1.25)); // 圈画到哪里为止？
      town(66, 152, 0.42, 1, now, { seed: 12 }); town(330, 152, 0.42, 1, now, { seed: 50 }); // 远处：外族人的帐篷和火
      for (const [x, y, k] of [[196, 160, 0.55], [222, 158, 0.45]]) at(x, y, 0, () => { g.scale(k, k); shape([[-35, 0], [-29, -10.2, -21.7, -20.5], [-10.5, -21, 0, -25], [10.5, -21, 21.7, -20.5], [29, -10.2, 35, 0]]); g.closePath(); fill('#3a2c34'); ink(GRAIN, 1, 1.8); path([[-5, 0], [0, -20], [6, 0]]); ink(GRAIN, 0.8, 1.2); for (const e of [-1, 1]) { seg(e * 24, -17, e * 45, 2, GRAIN, 0.8, 1.2); seg(e * 44.4, -2, e * 45.6, 4, GRAIN, 1, 2); } }); house(96, 206, 0.56, now, { top: 0 }); house(296, 206, 0.56, now, { top: 0 });
      const F = [[172, 232], [222, 238], [112, 216], [280, 216], [70, 232], [334, 232], [120, 252], [276, 256], [80, 160], [54, 158], [320, 160], [348, 158], [180, 166], [210, 166], [236, 164]]; const inn = (x, y) => Math.hypot(x - C[0], (y - C[1]) * 2.4) < r; F.forEach(([x, y]) => { const on = inn(x, y); if (on) ring(x, y, 7, PHAR, 0.9, 1); folk(x, y, on ? 1 : 0.55, 3); }); g.setLineDash([5, 5]); ell(C[0], C[1], r, r / 2.4); ink(PHAR, 1, 1.6); g.setLineDash([]); phar(...C, 1, 6);
    },
    down({ s, now }) {
      day(0.5); far(120, 0.8); const H = (x) => 118 + (x + 40) * 0.26 + 9 * Math.sin(x * 0.03) + 5 * Math.sin(x * 0.071); { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, x < -40 ? 118 : Math.min(H(x), 236)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#232a48'); ink(GOLD, 0.8, 1.4); for (let n = 1; n < 6; n++) { path(pts.map(([x, y]) => [x, y + n * n * 3 + 4])); ink(PALE, 0.26 - n * 0.03, 0.8); } }
      town(24, 134, 0.72, 1, now, { wall: 1, seed: 3 }); // 上面是耶路撒冷，底下平地上是耶利哥
      town(368, 226, 0.34, 1, now, { seed: 70 }); palm(334, 228, 26, 0.9); palm(396, 230, 30, 0.9); palm(410, 230, 22, 0.8); const P = curve([62, 142], [120, 216], [190, 150], [330, 236]); road(P, 10, 13); for (const [x, y, k] of [[214, 170, 0.85], [268, 196, 0.8], [196, 226, 0.95], [150, 210, 0.7]]) rock(x, y, k, '#2c3454'); for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 30], x = L + a * (R - L), y = 206 + b * 70; path([[x, y], [x + 7, y - 5], [x + 18, y + 1]]); ink(PALE, 0.35, 0.8); }
      const t = ramp(s, 0.2, 5.2) * 0.62, [x, y] = P(t); prints(P, t, GOLD, 0.9); gold(x, y - 5, 1, 5.6); ring(x, y - 5, 10, GOLD, 0.7, 1); [[214, 148, 0], [274, 176, 1], [198, 202, 2]].forEach(([a, b, n]) => { const k = ramp(s, 4 + n * 0.3, 6.2 + n * 0.3); rob(lerp(a, lerp(a, x, 0.32), k), lerp(b + 14, b, ramp(s, 3 + n * 0.2, 4)) , ramp(s, 2.8 + n * 0.2, 4), 4.8); });
    },
    robbed({ s, now }) {
      wayside(now); const x = 170, y = 226, k = ramp(s, 1, 2.6), go = ramp(s, 2.2, 6.2); hurt(x, y, now, lerp(1, 1.1, k), lerp(1, 0.4, k)); for (const e of [0, 1, 2]) { const a = [[186, 212], [152, 214], [172, 246]][e], b = [[330, 140], [366, 162], [290, 128]][e], u = lerp(a[0], b[0], go), v = lerp(a[1], b[1], go), z = lerp(1, 0.75, go); if (e === 0) cloth(u - 4, v + 10 * z, 0.95 * z, '#8a3f4a'); if (e === 1) at(u, v + 8 * z, 0, () => { g.scale(z, z); purse(0, 8, 0.8); }); if (e === 2) at(u, v, 0, () => { g.scale(z, z); satchel(-2, 18, 0.7); }); rob(u, v - 8 * z, 1, 5.4 * z); for (let m = 1; m < 7; m++) { const q = go - m * 0.07; if (q > 0) { ell(lerp(a[0], b[0], q), lerp(a[1], b[1], q) + 10, 2, 1.2); fill(`rgba(${RED},${0.75 - m * 0.09})`); } } }
      if (k < 1 && s > 0.6) for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU; seg(x + Math.cos(a) * 12, y + Math.sin(a) * 10, x + Math.cos(a) * 24, y + Math.sin(a) * 18, RED, Math.sin(Math.PI * k), 2); }
    },
    pass({ s, now, B }) {
      wayside(now); const n = B.n, X = 224, Y = 240, mk = (d) => curve([-70, 176], [70, 196], d ? [130, 256] : [150, 196], d ? [196, 212] : [214, 160]), A = [mk(0), mk(1)], out = [curve([214, 160], [280, 142], [330, 178], [470, 196]), curve([196, 212], [214, 158], [300, 158], [470, 194])];
      const walk = (m, t, c, a) => { const P = (q) => (q < 0.5 ? A[m](q * 2) : out[m](q * 2 - 1)); prints(P, t, c, 1.3, 0.028, a); return P(t); };
      if (n >= 2) walk(0, 1, ASIDE, n === 2 ? 0.5 : 0.35); if (n === 3) walk(1, 1, ASIDE, 0.35); hurt(X, Y, now, 1.15);
      if (n < 3) { const t = (m) => (m === 1 ? 0.8 * ramp(s, 0.2, 6.4) : lerp(0, 0.5, ramp(s, 0.2, 2.8)) + 0.32 * ramp(s, 3.8, 6.8)), [x, y] = walk(n - 1, t(n), ASIDE, 1); aside(x, y - 7, 1, 6); ring(x, y - 7, 11, ASIDE, 0.7, 1.1); if (n === 1) { path([[x + 9, y - 22], [x + 8, y + 3]]); ink(GRAIN, 0, 1.6); } }
      else { const k = ramp(s, 0.2, 3.4), P = curve([-70, 184], [40, 204], [110, 232], [150, 238]), [x, y] = P(k); prints(P, k, SEEK, 1.4, 0.05); donkey(x - 42, y + 2, 0.86, k < 1 ? s * 6 : 0); const m = ramp(s, 3.4, 5), sx = lerp(x + 12, 196, m), sy = lerp(y - 8, 226, m); haze(sx, sy, 60 * m + 1, 46 * m + 1, m, SEEK); seek(sx, sy, 1, 6.4); if (m > 0.1) for (let q = 0; q < 3; q++) { const u = (now * 0.35 + q / 3) % 1; ring(sx, sy, 10 + u * 44, SEEK, 0.85 * (1 - u) * m, 1.4); } }
    },
    bind({ s, now }) {
      sky(0.6); far(130, 0.7); ground(136, '#262a44'); rock(-60, 180, 1.4); rock(470, 190, 1.5); mat(200, 238, 104, 20); const x = 200, y = 214, k = ramp(s, 0.4, 3.6), w = ramp(s, 3.8, 6.8); haze(x, y, 130, 70, 0.5 + 0.3 * w, SEEK);
      light(x, y, 13, GOLD, lerp(0.45, 0.95, ramp(s, 1, 6.6))); // 油从小瓶、酒从陶罐，一起倒下来
      const pour = (ax, ay, dir, c, a) => { if (a <= 0.01) return; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(ax + dir * 24, ay + 6, x - dir * 5, y - 12); ink(c, a, 4); g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(ax + dir * 24, ay + 6, x - dir * 5, y - 12); ink('255,244,220', a * 0.6, 1); }; const tl = Math.min(k * 2.4, 1), a = 1 - ramp(s, 3.7, 4.4);
      pour(148, 138, 1, '246,204,96', tl * a); pour(252, 138, -1, '196,70,96', tl * a); at(130, 122, 1.05 * tl, () => { shape([[-6, -26], [6, -26], [5, -16], [14, -8, 13, 6], [11, 20, 0, 20], [-11, 20, -13, 6], [-14, -8, -5, -16], [-6, -26]]); g.closePath(); fill('#6a5530'); ink('250,222,150', 1, 1.6); for (const q of [2, 8]) seg(-12, q, 12, q, '250,222,150', 0.7, 1); }); at(270, 122, -1.05 * tl, () => jar(0, 26, 54, 1)); light(104, 134, 6, SEEK, 0);
      // 布条一条条摊开，平放在他旁边
      for (let n = 0; n < 3; n++) { const q = cl(w * 3 - n); if (q <= 0) continue; const yy = 222 + n * 9, x0 = 232 - n * 5, x1 = lerp(x0, x0 + 62, q); path([[x0, yy], [x1, yy], [x1 - 2, yy + 5.4], [x0 - 2, yy + 5.4]]); g.closePath(); fill('#ece6d8'); ink('120,104,88', 1, 1); if (q < 1) { ell(x1 + 3, yy + 1, 5, 5); fill('#d9d2c2'); ink('120,104,88', 1, 1); ell(x1 + 3, yy + 1, 2.2, 2.2); ink('120,104,88', 0.8, 0.9); } }
      seek(lerp(200, 262, w), lerp(164, 186, w), 1, 7.4); rings(lerp(200, 262, w), lerp(164, 186, w), 0.8, SEEK, 2, 13, now);
    },
    inn({ s, now }) {
      sky(0.9); far(150, 0.8); ground(164, '#1a2340'); tick(now); // 客店：院墙围着的大房子，灯亮着
      haze(306, 150, 170, 100, 0.8); house(300, 190, 1.35, now); g.beginPath(); g.rect(196, 168, 40, 26); fill('#22304f'); ink(PALE, 0.9, 1.2); g.beginPath(); g.rect(382, 168, R, 26); fill('#22304f'); ink(PALE, 0.9, 1.2); seg(192, 168, 240, 168, GOLD, 0.9, 1.8); seg(382, 168, R, 168, GOLD, 0.9, 1.8); jar(214, 212, 24, 0.9); folk(300, 184, 1, 3.8);
      const t = ramp(s, 0, 6.6), x = lerp(-40, 178, t), y = 244; prints((q) => [lerp(-70, 236, q), 250], (t * 218 + 90) / 306, SEEK, 1.2, 0.035); ell(x, y + 1, 42, 5); fill('rgba(4,7,16,0.55)'); donkey(x, y, 1.12, t < 0.99 ? s * 6 : 0); const b = Math.sin(s * 6) * (t < 0.99 ? 1.2 : 0); haze(x - 2, y - 62, 30, 26, 0.7); light(x - 2, y - 61 + b, 7, GOLD, 0.8); for (const q of [-3, 1.5]) seg(x - 8.6, y - 61 + b + q, x + 4.6, y - 62 + b + q, '230,222,206', 1, 2); g.beginPath(); g.moveTo(x + 58, y - 48); g.quadraticCurveTo(x + 68, y - 34, x + 78, y - 34); ink(GRAIN, 1, 1.4); seek(x + 80, y - 36, 1, 7); rings(x + 80, y - 36, 0.7, SEEK, 2, 12, now);
    },
    coins({ s, now }) {
      day(0.75); far(146, 0.8); ground(166, '#26304e'); // 第二天早上，客店门口
      house(96, 204, 1.6, now, { open: 0 }); { g.beginPath(); g.rect(76, 145, 40, 59); const q = g.createLinearGradient(0, 145, 0, 204); q.addColorStop(0, '#5a4030'); q.addColorStop(1, '#a87a48'); fill(q); ink(GOLD, 1, 1.6); mat(96, 197, 13, 4); light(96, 190, 4.2, GOLD, 0.8); seg(91, 189, 101, 188.4, '230,222,206', 1, 1.8); }
      const t = ramp(s, 0.6, 3), go = ramp(s, 4.6, 6.8); const P = curve([246, 236], [300, 246], [330, 200], [430, 186]); road((q) => [lerp(150, R, q), 232 - Math.sin(q * 1.4) * 40], 30, 14); const [sx, sy] = P(go * 0.4); prints(P, go * 0.4, SEEK, 1.2, 0.07); if (go > 0.02) donkey(sx + 40, sy + 10, 0.62, s * 6); else donkey(318, 246, 0.62, 0);
      folk(168, 226, 1, 5.4); seek(sx, sy - 6, 1, 6.6); haze(204, 128, 90, 60, 0.7 * t, LAMP); for (const e of [0, 1]) { const q = ramp(s, 0.6 + e * 0.5, 2.6 + e * 0.5), d = ramp(s, 3.4 + e * 0.3, 4.6 + e * 0.3); coin(lerp(lerp(240, 188 + e * 46, q), 154 + e * 30, d), lerp(lerp(226, 126, q), 254, d), lerp(lerp(5, 18, q), 13, d), lerp(1, 0.62, d)); }
      if (go > 0.3) for (let n = 0; n < 14; n++) { const q = n / 13; if (q > go) continue; ell(lerp(sx, 186, q), sy - 16 - Math.sin(Math.PI * q) * 34, 1.6, 1.6); fill(`rgba(${SEEK},0.9)`); } // 「我回来的时候还你」
    },
    three({ s, now, p }) {
      const o = p.one; day(0.35); ground(60, '#222843', 0.4); for (let n = 0; n < 70; n++) { const [a, b] = RND[n + 20], x = L + a * (R - L), y = 72 + b * 200; path([[x, y], [x + 6, y - 4], [x + 15, y + 1]]); ink(PALE, 0.28, 0.8); } road((q) => [lerp(L, R, q), 150], 96, 96, 0.9); for (const [x, y, k] of [[20, 86, 0.7], [352, 92, 0.6], [30, 262, 0.7], [380, 256, 0.8]]) rock(x, y, k); // 从上往下看同一段路：三个人的脚印
      const X = 214, Y = 196, A = curve([-60, 134], [80, 134], [150, 108], [380, 116]), C = curve([-60, 154], [120, 200], [160, 122], [390, 140]), D = curve([-60, 176], [40, 178], [110, 200], [188, 198]), t = (n) => ramp(s, 0.2 + n * 1.3, 2.8 + n * 1.3), tt = o > 0 ? [1, 1, 1] : [t(0), t(1), t(2)], dim = 1 - 0.72 * o; prints(A, tt[0] * 0.86, ASIDE, 1.6, 0.036, dim); prints(C, tt[1] * 0.9, ASIDE, 1.6, 0.036, dim); prints(D, tt[2], SEEK, 1.7, 0.055); const a = A(tt[0] * 0.86), c = C(tt[1] * 0.9), d = D(tt[2]);
      haze(X - 12, Y, 110 * o + 1, 74 * o + 1, o, SEEK); hurt(X, Y, now, 1.2, lerp(0.42, 1, o)); aside(a[0], a[1] - 2, dim, 6); aside(c[0], c[1] - 2, dim, 6); seek(d[0], d[1] - 2, 1, lerp(6.4, 8, o)); if (o > 0.02) { for (let n = 0; n < 4; n++) { ell(X - 13, Y, 30 + n * 9 + Math.sin(now * 1.5 + n), 20 + n * 7); ink(n % 2 ? GOLD : SEEK, o * (0.95 - n * 0.2), 1.6); } }
      phar(60, 244, 1, 5.4); gold(98, 250, 1, 6.2); rings(98, 250, 0.8, GOLD, 2, 11, now);
    },
    go({ s, now }) {
      day(0.6); far(140, 0.9); ground(146, '#1e2846'); grass(170, 100, now); const P = curve([96, 262], [220, 250], [150, 196], [300, 172]); road((q) => (q < 0.8 ? P(q / 0.8) : [lerp(300, 420, (q - 0.8) * 5), 172 - (q - 0.8) * 60]), 40, 8); town(414, 156, 0.4, 1, now); rock(352, 206, 0.6); const t = ramp(s, 0.6, 6.2) * 0.82, [x, y] = P(0.04 + t); prints((q) => P(0.04 + q), t, PHAR, 1.4, 0.045); const k = ramp(s, 4.6, 6.8); haze(300, 178, 60 * k + 1, 40 * k + 1, k, PHAR); ell(306, 186, 20, 5); fill('rgba(6,9,20,0.6)'); light(306, 181, 4.6, LAMP, lerp(0.4, 1, k)); ring(306, 181, 9, LAMP, 0.7, 1.1); phar(x, y - 7, 1, 6.4); rings(x, y - 7, 0.8, PHAR, 2, 12, now); gold(60, 232, 1, 7); rings(60, 232, 0.9, GOLD, 3, 14, now);
    },
    village({ s, now }) {
      day(0.55); far(144, 0.9); ground(158, '#1c2644'); grass(176, 90, now); for (const [x, y, k] of [[-150, 176, 0.8], [30, 170, 0.62], [120, 168, 0.56], [392, 172, 0.66], [540, 180, 0.8]]) house(x, y, k, now); palm(76, 178, 52, 0.85); palm(362, 184, 58, 0.85); house(262, 208, 1.35, now); const P = curve([20, 268], [120, 268], [170, 236], [244, 226]); road(P, 34, 16); const t = ramp(s, 0, 5), [x, y] = P(t * 0.86); for (let n = 0; n < 9; n++) { const q = t * 0.86 - 0.1 - Math.floor(n / 2) * 0.075; const [a, b] = P(Math.max(0, q)); disc(a - (q < 0 ? -q * 260 : 0), b + (n % 2 ? 7 : -7), 1, 3.6); } gold(x, y - 5, 1, 6.6); rings(x, y - 5, 0.8, GOLD, 3, 12, now);
      const m = ramp(s, 3.4, 5.4); haze(262, 210, 60 * m + 1, 40 * m + 1, m); folk(lerp(262, 268, m), lerp(196, 214, m), 1, 5);
    },
    room({ s, now, p, B }) {
      near(p.z, 158, 214, 1.8);
      inside(200); const o = p.one, dim = 1 - 0.8 * o, G = [104, 208]; haze(130, 190, 190, 120, 0.45 + 0.4 * o); // 左边听讲，右边厨房
      mat(118, 236, 84, 18);  niche(50, 130, 26, 34); lamp(48, 120, 1.1, now);
      const M = [lerp(208, 146, p.sit), lerp(214, 230, p.sit)]; for (let n = 0; n < 4; n++) { const q = (now * 0.24 + n / 4) % 1; g.beginPath(); g.arc(G[0], G[1], 14 + q * 34, 0.12, 0.98); ink(GOLD, p.sit * 0.95 * Math.sin(Math.PI * q), 1.5); }
      g.save(); g.globalAlpha = dim; { // 灶、锅、面饼、碗、水罐
        const b = p.busy; hearth(322, 214, now, b);
        niche(248, 124, 32, 34); niche(338, 124, 32, 34); for (const [x, w] of [[234, 11], [261, 10]]) { bowl(x, 114, w); bowl(x, 107, w * 0.9); } jar(322, 122, 26, 1); jar(340, 122, 20, 1); jar(357, 122, 24, 1); if (b > 0.02) { g.globalAlpha = dim * b; board(256, 236, 40); for (const [a, c] of [[-20, -2], [-4, 4], [12, -3], [24, 3]]) loaf(256 + a, 235 + c, 7.5); jar(352, 246, 34, 1); jar(376, 240, 26, 1); bowl(316, 240, 14, '#4a3a4a', '#5a7a4a'); } }
      g.restore(); // 马大在几样东西中间来回，后面拖着绕来绕去的线
      const W = (t) => { const S = [[262, 214], [326, 150], [352, 214], [290, 226], [246, 130], [316, 226], [372, 214]], u = ((t % 7) + 7) % 7, i = Math.floor(u), f = u - i, a = S[i], c = S[(i + 1) % 7], e = f * f * (3 - 2 * f); return [lerp(a[0], c[0], e), lerp(a[1], c[1], e) + Math.sin(Math.PI * f) * 10]; }, rest = p.ask, bt = now * 0.95, [mx, my] = W(bt), ax = lerp(mx, 196, rest), ay = lerp(my, 206, rest); if (p.busy > 0.05 && rest < 0.9) { const pts = []; for (let q = 0; q < 3.4; q += 0.06) pts.push(W(bt - q)); for (let n = 1; n < pts.length; n++) seg(...pts[n - 1], ...pts[n], LAMP, 0.75 * p.busy * (1 - rest) * (1 - n / pts.length), 1.6); }
      if (rest > 0.3 && o < 0.9) for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU, r = 13 + 3 * Math.sin(now * 6 + n * 2); seg(ax + Math.cos(a) * 9, ay + Math.sin(a) * 9, ax + Math.cos(a) * r, ay + Math.sin(a) * r, LAMP, (rest - 0.3) * (1 - o), 1.2); } disc(ax, ay, p.busy > 0.02 ? 1 : 0.9, 5); if (rest > 0.5 && o < 0.5) for (let n = 0; n < 3; n++) { const q = (now * 0.4 + n / 3) % 1; g.beginPath(); g.arc(ax, ay, 14 + q * 50, Math.PI - 0.35, Math.PI + 0.35); ink(LAMP, 0.9 * (1 - q) * (1 - o * 2), 1.4); }
      if (o > 0.01) { haze(126, 218, 120 * o, 70 * o, o); for (let n = 0; n < 3; n++) { ell(126, 219, 50 + n * 11 + Math.sin(now * 1.3 + n), 30 + n * 8); ink(n % 2 ? PINK : GOLD, o * (0.9 - n * 0.24), 1.5); } } gold(...G, 1, 7); rings(...G, 0.7, GOLD, 2, 12, now); light(...M, 5, PINK, 1); ring(...M, 9.5, PINK, 0.7, 1);
    },
  };
};
const LEAFY = (k) => (k > 0.5 ? '170,220,170' : '150,206,186');
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
