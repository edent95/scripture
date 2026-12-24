// 《路加福音》第 8 章故事版的画面：撒种的比喻、湖上的风暴、住在坟地里的人、睚鲁的女儿。
// 光的说法照第 15 章：耶稣 = 金，门徒 = 稍大的蓝白，彼得与约翰 = 橙，众人 = 蓝白，耶稣的母亲 = 淡粉。
// 这一章里：跟随的妇女与患血漏病的女人 = 浅桃，睚鲁 = 青，睚鲁的女儿 = 一点小的暖白，坟地里的那个人 = 淡黄绿，撒种的人 = 土黄；鬼只画成红黑的影。
// 经文没写的不画：风暴没有闪电和雨；流血只用一根红线带过，死了只剩一圈空的光。
// gospel(K) 是这一章和第 9 章共用的布景（房子、路、船、屋里……），第 9 章从这里 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props } from './genesis-kit.js';

export const SEEK = '236,158,96', TEAL = '150,206,196', PINK = '246,190,206', PEACH = '244,204,170', GRAIN = '222,190,112', RED = '226,120,92', MAN = '206,224,150', CHILD = '255,244,220', EARTH = '206,170,110', LEAF = '150,206,146';

export const BEATS = [
  { at: '走遍各城各村', set: 'roads', dur: 7, p: {} },
  { at: '曾有七个鬼', set: 'seven', dur: 6.5, p: {} },
  { at: '还有苏撒拿', set: 'gifts', dur: 5, p: { all: 1 } },
  { at: '拿自己的财物', set: 'gifts', dur: 6, p: { all: 1, give: 1 } },
  { at: '有一大群人聚拢来', set: 'crowd', dur: 6.5, p: { near: 1 } },
  { at: '有一个撒种的人', set: 'sow', dur: 7, p: {} },
  { at: '有的种子落在路边', set: 'path', dur: 7, p: {} },
  { at: '有的落在岩石上', set: 'rock', dur: 7, p: {} },
  { at: '有的落在荆棘丛', set: 'thorn', dur: 7, p: {} },
  { at: '还有的落在好土里', set: 'good', dur: 7, p: {} },
  { at: '有耳朵可听的', set: 'crowd', dur: 6, p: { near: 1, call: 1 } },
  { at: '上帝的国的奥秘', set: 'husk', dur: 6.5, p: {} },
  { at: '种子就是上帝的话', set: 'word', dur: 6.5, p: {} },
  { at: '落在路边的，是', set: 'steal', dur: 6.5, p: {} },
  { at: '落在岩石上的，听', set: 'shallow', dur: 7, p: {} },
  { at: '落在荆棘里的，听', set: 'choke', dur: 7, p: {} },
  { at: '落在好土里的，是', set: 'hold', dur: 7, p: {} },
  { at: '他又说到灯', set: 'lamp', dur: 8, p: {} },
  { at: '藏起来的东西', set: 'hidden', dur: 7, p: {} },
  { at: '你们要留心自己', set: 'measure', dur: 7, p: {} },
  { at: '耶稣的母亲和兄弟来找他', set: 'kin', dur: 6, p: {} },
  { at: '听了上帝的话又去做', set: 'family', dur: 7, p: {} },
  { at: '我们渡到湖对岸去', set: 'lake', dur: 6.5, p: { x: 190, near: 0 } },
  { at: '耶稣睡着了', set: 'lake', dur: 5.5, p: { x: 200, near: 1, sleep: 1 } },
  { at: '一阵大风暴', set: 'lake', dur: 6.5, p: { x: 200, near: 0.4, sleep: 1, storm: 1 } },
  { at: '我们要没命了', set: 'lake', dur: 5.5, p: { x: 200, near: 1, sleep: 0.4, storm: 0.8, wake: 1 } },
  { at: '斥责风和翻腾的水', set: 'lake', dur: 7, p: { x: 200, near: 0.35, calm: 1 }, hush: 1 },
  { at: '他连风和水都能命令', set: 'lake', dur: 6.5, p: { x: 200, near: 1, calm: 1, awe: 1 } },
  { at: '船到了格拉森人的地方', set: 'shore', dur: 6, p: { boat: 1 } },
  { at: '只住在坟地里', set: 'tombs', dur: 6.5, p: {} },
  { at: '他却挣断锁链', set: 'chains', dur: 7, p: {} },
  { at: '至高上帝的儿子耶稣', set: 'meet', dur: 6, p: {} },
  { at: '他说：「军团', set: 'meet', dur: 7, p: { many: 1 } },
  { at: '不要吩咐它们到无底坑', set: 'pit', dur: 6.5, p: {} },
  { at: '一大群猪在吃食', set: 'shore', dur: 6.5, p: { boat: 1, land: 1, pigs: 1 }, enter: 1 },
  { at: '那群猪冲下山崖', set: 'shore', dur: 7.5, p: { boat: 1, land: 1, pigs: 1 }, run: 1 },
  { at: '放猪的人看见', set: 'flee', dur: 6.5, p: {} },
  { at: '穿着衣服，神志清醒', set: 'clothed', dur: 6.5, p: {} },
  { at: '都求耶稣离开他们', set: 'shore', dur: 7, p: { boat: 1, crowd: 1 }, leave: 1 },
  { at: '回家去吧', set: 'home', dur: 7, p: {} },
  { at: '在全城宣讲', set: 'tell', dur: 6.5, p: {} },
  { at: '人群欢迎他', set: 'greet', dur: 6.5, p: {} },
  { at: '名叫睚鲁', set: 'jairus', dur: 6, p: {} },
  { at: '他有一个独生女儿', set: 'bed', dur: 6.5, p: {} },
  { at: '患血漏病已经十二年', set: 'spent', dur: 7, p: {} },
  { at: '摸了耶稣衣服的穗子', set: 'fringe', dur: 7, p: {} },
  { at: '谁摸了我', set: 'press', dur: 6, p: { stop: 1 } },
  { at: '有能力从我身上出去', set: 'press', dur: 6, p: { stop: 1, line: 1 } },
  { at: '那女人见瞒不住了', set: 'press', dur: 6.5, p: { stop: 1, open: 1 } },
  { at: '平平安安地去吧', set: 'peace', dur: 7, p: {} },
  { at: '你女儿死了', set: 'news', dur: 6.5, p: {} },
  { at: '不要怕，只要信', set: 'news', dur: 6, p: { trust: 1 } },
  { at: '只带了彼得', set: 'enter', dur: 6.5, p: {} },
  { at: '大家都在为她哭泣', set: 'mourn', dur: 6, p: {} },
  { at: '他们就嘲笑他', set: 'mourn', dur: 5.5, p: { laugh: 1 } },
  { at: '孩子，起来', set: 'rise', dur: 7, p: { hand: 1 } },
  { at: '她立刻站了起来', set: 'rise', dur: 6.5, p: { hand: 1, up: 1 } },
  { at: '不要把发生的事告诉', set: 'shut', dur: 6.5, p: {} },
];
const START = { roads: {}, seven: {}, gifts: { all: 0, give: 0 }, crowd: { near: 0, call: 0 }, sow: {}, path: {}, rock: {}, thorn: {}, good: {}, husk: {}, word: {}, steal: {}, shallow: {}, choke: {}, hold: {}, lamp: {}, hidden: {}, measure: {}, kin: {}, family: {}, lake: { x: 60, near: 0, sleep: 0, storm: 0.07, wake: 0, calm: 0, awe: 0 }, shore: { boat: 0, land: 0, pigs: 0, crowd: 0 }, tombs: {}, chains: {}, meet: { many: 0 }, pit: {}, flee: {}, clothed: {}, home: {}, tell: {}, greet: {}, jairus: {}, bed: {}, spent: {}, fringe: {}, press: { stop: 0, line: 0, open: 0 }, peace: {}, news: { trust: 0 }, enter: {}, mourn: { laugh: 0 }, rise: { hand: 0, up: 0 }, shut: {} };

export const RND = (() => { const r = seeded(1507); return Array.from({ length: 220 }, () => [r(), r(), r(), r()]); })();
/** 单位圆里撒开的点，彼此不挤 */
export const DISC = (() => { const r = seeded(812), out = []; for (let n = 0; n < 150; n++) { let best, far = -1; for (let m = 0; m < 12; m++) { const a = r() * TAU, q = Math.sqrt(r()), c = [Math.cos(a) * q, Math.sin(a) * q], d = Math.min(9, ...out.map((o) => Math.hypot(o[0] - c[0], o[1] - c[1]))); if (d > far) { far = d; best = c; } } out.push([...best, r()]); } return out; })();

export function gospel(K) {
  const { g, at, bale, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const { haze, shape, ground } = props(K);
  const gold = (x, y, a = 1, r = 5.6) => light(x, y, r, GOLD, a), folk = (x, y, a = 1, r = 2.8, c = LAMP) => light(x, y, r, c, a);
  const rings = (x, y, a = 1, c = GOLD, n = 3, r0 = 11, now = 0) => { for (let m = 0; m < n; m++) ring(x, y, r0 + m * 7 + Math.sin(now * 1.4 + m), c, a * (0.7 - m * (0.55 / n)), 1.1); };
  const day = (k) => { sky(1 - k * 0.8); dawn(k); };
  /** 远山，山脚下往下填实 */
  const far = (y, a = 0.8) => { hills(y, L - 200, R + 200, a); g.fillStyle = '#121c38'; g.fillRect(L, y - 0.5, R - L, 80); };
  const prints = (P, t, c, k = 1, gap = 0.045) => { for (let q = 0, n = 0; q < t - 0.03; q += gap, n++) { const [x, y] = P(q); ell(x, y + (n % 2 ? 2.6 : -1) * k, 2.4 * k, 1.4 * k); fill(`rgba(${c},${lerp(0.3, 0.85, q / Math.max(0.05, t))})`); } };
  const curve = (a, b, c, d) => (t) => { const u = 1 - t, f = (n) => u * u * u * a[n] + 3 * u * u * t * b[n] + 3 * u * t * t * c[n] + t * t * t * d[n]; return [f(0), f(1)]; };
  const tuft = (x, y, h, now, c = '150,206,186', a = 0.6) => { for (const d of [-1, 0, 1]) seg(x, y, x + d * h * 0.45 + Math.sin(now + x) * 0.8, y - h, c, a, 0.8); };
  const grass = (y0, deep, now, c, a) => { for (let n = 0; n < 90; n++) { const [p, q, r] = RND[n]; tuft(L + p * (R - L), y0 + q * deep, 4 + r * 5, now, c, a); } };
  /** 猪，头朝 dir，蹄在 y=0 */
  const pig = (x, y, k, dir, now, eat = 0) => at(x, y, 0, () => {
    g.scale(k * dir, k); const P = '232,176,176'; for (const lx of [-20, -13, 11, 18]) { path([[lx, -12], [lx, 0]]); ink(P, 1, 4.4); path([[lx, -12], [lx, -1.5]]); ink('92,66,84', 1, 2.2); }
    g.beginPath(); for (let q = 0; q < 9; q += 0.4) g.lineTo(-31 - q * 1.1, -24 + Math.sin(q * 1.5) * 3); ink(P, 1, 1.4);
    shape([[-30, -22], [-30, -38, -8, -38], [12, -39, 22, -32], [30, -22, 22, -13], [6, -7, -18, -10], [-30, -12, -30, -22]]); g.closePath(); fill('#5e4558'); ink(P, 1, 1.5); for (let n = 0; n < 7; n++) { const q = -22 + n * 6; seg(q, -36 + Math.abs(n - 3) * 0.6, q - 2, -31, P, 0.4, 0.7); }
    at(19, -25, 0.12 + eat * (0.5 + 0.06 * Math.sin(now * 5)), () => { shape([[-6, -9], [8, -12, 15, -4], [23, -3], [24, 5], [15, 6], [8, 12, -5, 9]]); g.closePath(); fill('#6d5064'); ink(P, 1, 1.4); ell(23.4, 1, 2.2, 4.2); fill('#8a6476'); ink(P, 1, 1); shape([[0, -8], [6, -18, 10, -5]]); g.closePath(); fill('#5e4558'); ink(P, 1, 1.1); ell(12, -2, 1.1, 1.1); fill(`rgba(${GOLD},1)`); });
  });
  /** 银币：侧着看，边上一圈小点，中间一穗麦子 */
  const coin = (x, y, r, sq = 1, a = 1, c = LAMP) => { if (a <= 0.01) return; at(x, y, 0, () => { const was = g.globalAlpha; g.globalAlpha = was * a; if (sq < 0.7) { ell(0, r * 0.18, r, r * sq); fill('#5d6a8c'); } ell(0, 0, r, r * sq); fill(c === GOLD ? '#b98f46' : '#8493ba'); ink(c === GOLD ? '255,226,158' : '236,242,255', 1, Math.max(0.8, r * 0.09)); if (r > 6) { for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU; ell(Math.cos(t) * r * 0.8, Math.sin(t) * r * 0.8 * sq, r * 0.045, r * 0.045); fill('rgba(255,250,236,0.9)'); } g.scale(1, sq); seg(0, r * 0.5, 0, -r * 0.5, '255,250,236', 0.95, r * 0.07); for (let n = 0; n < 4; n++) for (const e of [-1, 1]) { ell(e * r * 0.17, -r * 0.36 + n * r * 0.2, r * 0.07, r * 0.15, e * 0.6); fill('rgba(255,250,236,0.95)'); } } g.globalAlpha = was; }); };
  /** 一块平顶石头房子，底边中间在 (x, y)。门开着，里面有灯；open 门洞多亮 */
  const house = (x, y, k, now, { lit = 1, open = 1, dance = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); g.beginPath(); g.rect(-64, -58, 128, 58); fill('#1b2748'); ink(PALE, 0.95, 1.4); for (let q = -50, m = 0; q < 0; q += 8, m++) { seg(-64, q, 64, q, PALE, 0.17, 0.5); for (let e = -64 + (m % 2) * 9; e < 64; e += 18) seg(e, q, e, Math.min(0, q + 8), PALE, 0.13, 0.5); }
    g.beginPath(); g.rect(-14, -88, 60, 30); fill('#17223f'); ink(PALE, 0.9, 1.2); for (let q = -80; q < -60; q += 8) seg(-14, q, 46, q, PALE, 0.15, 0.5); for (const e of [0, 22]) { g.beginPath(); g.rect(e - 2, -80, 9, 11); fill(`rgba(${GOLD},${lit * (0.75 + 0.12 * Math.sin(now * 1.7 + e))})`); ink(GOLD, 0.9, 0.9); }
    seg(-68, -58, 68, -58, GOLD, 0.95, 2.2); seg(-18, -88, 50, -88, GOLD, 0.95, 2); for (let e = -60; e < 64; e += 12) { g.beginPath(); g.rect(e, -56, 4, 3.4); fill(`rgba(${GOLD},0.5)`); }
    for (let n = 0; n < 7; n++) { g.beginPath(); g.rect(-64 - 5 * (6 - n) - 4, -8.2 * (n + 1), 5 * (6 - n) + 4, 8.2); fill('#22304f'); ink(PALE, 0.7, 0.8); } // 屋外的石阶，通到屋顶
    for (const e of [-44, 36]) { g.beginPath(); g.rect(e, -38, 13, 15); fill(`rgba(${GOLD},${lit * 0.8})`); ink(GOLD, 0.95, 1); seg(e + 6.5, -38, e + 6.5, -23, '40,40,60', 0.9, 1.2); if (dance) { const q = Math.sin(now * 3 + e) * 4; light(e + 6 + q, -28, 1.7, LAMP, 1); } }
    const D = () => { g.beginPath(); g.rect(-12, -38, 24, 38); }; D(); const q = g.createLinearGradient(0, -42, 0, 0); q.addColorStop(0, `rgba(196,140,76,${open})`); q.addColorStop(1, `rgba(246,206,128,${open})`); fill('#070b17'); D(); fill(q); if (dance) for (const [q, m] of [[-8, 5], [1, 9], [7, 4], [-3, 15], [9, 13]]) light(q, -m - Math.abs(Math.sin(now * 3.2 + m)) * 5, 1.9, LAMP, 1); D(); ink(GOLD, 1, 1.6);
  });
  const loaf = (x, y, w = 8) => { ell(x, y, w, w * 0.48); fill('#b98a4c'); ink('250,222,168', 1, 1); for (const d of [-0.4, 0, 0.4]) seg(x + d * w - 1.4, y - w * 0.28, x + d * w + 1.4, y + w * 0.2, '250,222,168', 0.7, 0.8); };
  const cup = (x, y, k = 1) => { shape([[x - 4 * k, y - 7 * k], [x - 4 * k, y, x, y], [x + 4 * k, y, x + 4 * k, y - 7 * k]]); g.closePath(); fill('#26345a'); ink(GOLD, 1, 1); };
  /** 矮桌：圆的，上面有饼和杯 */
  const table = (x, y, w, a = 1, food = 1) => { g.save(); g.globalAlpha *= a; for (const e of [-0.7, 0.7]) seg(x + e * w, y, x + e * w, y + w * 0.26, PALE, 0.9, 2); ell(x, y + 3, w, w * 0.27); fill('#141d38'); ell(x, y, w, w * 0.27); fill('#2b3558'); ink(GOLD, 1, 1.4); ell(x, y, w * 0.86, w * 0.21); ink(GOLD, 0.35, 0.7); if (food) { for (const [dx, dy] of [[-0.5, -0.05], [-0.28, 0.06], [0.14, 0.08], [0.46, 0.01], [0.02, -0.09]]) loaf(x + dx * w, y + dy * w, w * 0.13); cup(x + w * 0.3, y - w * 0.05, w / 60); cup(x - w * 0.14, y - w * 0.06, w / 60); } g.restore(); };
  /** 粮袋 */
  const sack = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-9, 0], [-13, -14, -4, -20], [-7, -26], [7, -26], [4, -20], [13, -14, 9, 0], [0, 2, -9, 0]]); g.closePath(); fill('#5a4a30'); ink(GRAIN, 1, 1.2); seg(-5, -20, 5, -20, GOLD, 1, 1.8); for (const e of [-4, 1, 5]) seg(e, -15, e - 1.4, -4, GRAIN, 0.4, 0.7); });
  /** 钱袋：full 1 鼓着，0 瘪了 */
  const purse = (x, y, k, full) => at(x, y, 0, () => { g.scale(k, k); const h = lerp(7, 22, full), w = lerp(15, 13, full); shape([[-w, 0], [-w * 1.1, -h * 0.7, -4, -h], [-7, -h - 6], [7, -h - 6], [4, -h], [w * 1.1, -h * 0.7, w, 0], [0, 3, -w, 0]]); g.closePath(); fill('#5a4028'); ink('226,176,120', 1, 1.4); seg(-5, -h, 5, -h, GOLD, 1, 1.6); g.beginPath(); g.moveTo(5, -h); g.quadraticCurveTo(14, -h, 15, -h + 9); ink(GOLD, 1, 1.1); });
  /** 路：从近处的 (x0, y0) 到远处的 (x1, y1)，宽到窄 */
  const road = (P, w0, w1, a = 1) => { const A = [], B = []; for (let t = 0; t <= 1.001; t += 0.05) { const [x, y] = P(t), w = lerp(w0, w1, t); A.push([x, y - w * 0.4]); B.push([x, y + w * 0.4]); } path([...A, ...B.reverse()]); g.closePath(); fill(`rgba(70,66,84,${0.75 * a})`); path(A); ink(GOLD, 0.45 * a, 0.9); path(B); ink(GOLD, 0.6 * a, 1); };
  /** 远处的一座城：平地上一排排房子 */
  const town = (x, y, k, lit, now) => at(x, y, 0, () => { g.scale(k, k); for (let row = 2; row >= 0; row--) for (let n = 0; n < 11 - row * 2; n++) { const [a, b, c, d] = RND[row * 13 + n + 20], w = 15 + a * 10, h = 15 + b * 16 + row * 13, q = -96 + row * 17 + n * 17.5; g.beginPath(); g.rect(q, -h, w, h); fill(row ? '#17233f' : '#1b2748'); ink(PALE, 0.8, 1); seg(q - 1, -h, q + w + 1, -h, PALE, 0.95, 1.5); for (const e of [4, 11]) if (e < w - 4) { g.beginPath(); g.rect(q + e, -h + 5, 3.6, 5); fill(lit > 0.02 ? `rgba(${GOLD},${lit * (0.65 + 0.25 * Math.sin(now * 1.4 + c * 20 + e))})` : '#0a1022'); } } });
  /** 十二个门徒围着 (x, y)：稍大的蓝白光，其中两个橙的是彼得和约翰 */
  const twelve = (x, y, rx, ry, a = 1, r = 3.8, t0 = 0, span = TAU) => { for (let n = 0; n < 12; n++) { const t = t0 + ((n + 0.5) / 12) * span, q = 0.88 + RND[n + 7][0] * 0.24; light(x + Math.cos(t) * rx * q, y + Math.sin(t) * ry * q, r, n === 3 || n === 7 ? SEEK : LAMP, a); } };
  /** 撒开的一群人 */
  const crowd = (x, y, rx, ry, n, now = 0, { a = 0.95, r = 2.7, c = LAMP, off = 0, skip } = {}) => { for (let m = 0; m < n; m++) { const [u, v, w] = DISC[(m + off) % 150], fx = x + u * rx, fy = y + v * ry + Math.sin(now * 1.6 + m) * 0.7; if (skip?.(fx, fy)) continue; light(fx, fy, r * (0.85 + w * 0.4), c, a); } };
  /** 鬼：红黑的影，一团往上冒的烟，没有脸 */
  const shade = (x, y, r, a, now, t = 0) => { if (a <= 0.02 || r <= 0.5) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); haze(x, y - r * 0.4, r * 2.7, r * 2.7, 0.9, '176,44,38'); const sw = (q) => Math.sin(q * 4.2 + now * 1.8 + t) * r * 0.42 * q, W = (q) => r * (q < 0.28 ? Math.sin((q / 0.28) * Math.PI * 0.5) : Math.pow(Math.max(0, 1 - (q - 0.28) / 0.72), 1.25)) * (1 + 0.12 * Math.sin(q * 13 - now * 3 + t)); g.beginPath(); for (let q = 0; q <= 1.001; q += 0.0625) g.lineTo(x + sw(q) - W(q), y + r * 0.8 - q * r * 3.1); for (let q = 1; q >= -0.001; q -= 0.0625) g.lineTo(x + sw(q) + W(q), y + r * 0.8 - q * r * 3.1); g.closePath(); fill('#17060d'); ink(RED, 0.85, 1.1); for (const e of [-0.45, 0.1, 0.55]) { g.beginPath(); for (let q = 0.16; q <= 0.72; q += 0.07) g.lineTo(x + sw(q) + W(q) * e, y + r * 0.8 - q * r * 3.1); ink(RED, 0.32, 0.8); } for (let n = 0; n < 3; n++) { const q = (now * 0.35 + n / 3 + t * 0.13) % 1; ell(x + sw(1) + Math.sin(q * 6 + t + n) * r * 0.5, y - r * (2.1 + q * 1.5), r * 0.3 * (1 - q * 0.6), r * 0.2 * (1 - q * 0.6)); fill(`rgba(70,18,24,${0.95 * (1 - q)})`); } g.globalAlpha = was; };
  /** 油灯：捏出嘴的陶碗，火在嘴上。(x, y) 是碗底 */
  const oil = (x, y, k, now, a = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-11, -6], [-9, 2, 0, 2], [9, 2, 13, -7], [2, -3, -11, -6]]); g.closePath(); fill('#6a4a2e'); ink(GOLD, 1, 1.2); if (a > 0.02) { const h = (12 + Math.sin(now * 7) * 1.2) * a; haze(12, -11, 40, 34, 0.8 * a); shape([[12, -6], [17, -11, 12.5, -7 - h], [7, -11, 12, -6]]); g.closePath(); fill('rgba(255,232,170,0.98)'); } });
  /** 屋里：石墙、地面、方门。door 是 [左, 右, 顶, 门外多亮]；bright 屋里多亮 */
  const room = (FY, { door, bright = 1, top = 34 } = {}) => {
    g.fillStyle = '#141d38'; g.fillRect(L, -400, R - L, 1100); for (let y = top - 126, m = 0; y < FY; y += 14, m++) { seg(L, y, R, y, PALE, 0.17 * bright, 0.6); for (let x = L + (m % 2) * 18; x < R; x += 36) seg(x, y, x, y + 14, PALE, 0.13 * bright, 0.6); }
    g.fillStyle = '#1d2746'; g.fillRect(L, FY, R - L, 500); seg(L, FY, R, FY, PALE, 0.9, 1.3); for (let n = 1; n < 8; n++) seg(L, FY + n * (5 + n), R, FY + n * (5 + n), PALE, 0.2, 0.7);
    seg(L, top, R, top, EARTH, 0.7, 5); seg(L, top - 3, R, top - 3, GOLD, 0.7, 0.9); for (let n = -7; n < 15; n++) { ell(n * 58 + 8, top + 7, 6, 6); fill('#3a2f28'); ink(EARTH, 0.8, 1); }
    if (door) { const [a, b, t, lit = 0] = door; g.beginPath(); g.rect(a, t, b - a, FY - t); fill(`rgb(${lerp(9, 126, lit)},${lerp(14, 100, lit)},${lerp(30, 88, lit)})`); ink(GOLD, 0.9, 1.6); seg(a - 8, t, b + 8, t, EARTH, 1, 4); }
  };
  /** 矮床：木框绷绳，铺一条垫子 */
  const cot = (x, y, w, c = '#4a3f5e') => { for (const e of [-1, 1]) { seg(x + e * w * 0.94, y - 4, x + e * w * 0.94, y + 11, EARTH, 1, 5); } g.beginPath(); g.roundRect(x - w, y - 4, w * 2, 7, 2); fill('#4a3626'); ink(EARTH, 1, 1.2); g.beginPath(); g.roundRect(x - w * 0.95, y - 13, w * 1.9, 10, 4); fill(c); ink(PALE, 0.95, 1.1); for (let n = 1; n < 9; n++) seg(x - w * 0.95 + n * w * 0.21, y - 12, x - w * 0.95 + n * w * 0.21 - 3, y - 4, PALE, 0.35, 0.7); g.beginPath(); g.roundRect(x - w * 0.9, y - 20, w * 0.36, 9, 4); fill('#6d6488'); ink(PALE, 0.95, 1); };
  /** 加利利湖上的渔船，原点在吃水线中间。people(前) 画坐在船里的人 */
  const boat = (x, y, k, tilt, { sail = 1, people, wet = 0 } = {}) => at(x, y, tilt, () => {
    g.scale(k, k); seg(6, -10, 6, -74, EARTH, 1, 3); seg(6, -74, -70, -24, PALE, 0.4, 0.7); seg(6, -74, 72, -26, PALE, 0.4, 0.7);
    if (sail > 0.25) { shape([[-32, -67], [44, -67], [50 + sail * 8, -47, 40, -28], [6, -20, -28, -28], [-24 + sail * 8, -47, -32, -67]]); g.closePath(); fill('#33416c'); ink(LAMP, 0.9, 1.2); for (let n = 1; n < 5; n++) { g.beginPath(); g.moveTo(-32 + n * 15, -67); g.quadraticCurveTo(-26 + n * 15 + sail * 6, -47, -28 + n * 14, -25); ink(PALE, 0.3, 0.7); } } else for (let n = -3; n <= 3; n++) { ell(6 + n * 10, -64, 5.4, 4); fill('#33416c'); ink(LAMP, 0.8, 0.9); }
    seg(-36, -68, 48, -68, EARTH, 1, 2.6); people?.();
    const H = () => { shape([[-86, -20], [-66, 12, -38, 16], [42, 16], [68, 12, 88, -23], [50, -13, 2, -12], [-46, -12, -80, -27]]); g.closePath(); }; H(); fill('#3a2b24'); ink(GOLD, 1, 1.6); g.save(); H(); g.clip(); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(-67, -17 + n * 8); g.quadraticCurveTo(0, 2 + n * 8, 86, -20 + n * 8); ink(EARTH, 0.6, 0.9); } for (let n = 0; n < 14; n++) seg(-64 + n * 10, -10 + Math.abs(n - 7) * -0.8, -64 + n * 10, 14, EARTH, 0.2, 0.7); g.restore();
    seg(-60, -26, -88, 20, EARTH, 1, 2.2); shape([[-67, 10], [-96, 22, -90, 27], [-82, 22, -80, 13]]); g.closePath(); fill('#3a2b24'); ink(EARTH, 1, 1.1);
  });
  /** 一根麦子：grow 长到几成，bend 往一边倒多少，c 颜色，ear 穗有多大 */
  const stalk = (x, y, h, { grow = 1, bend = 0, c = GRAIN, ear = 1, now = 0, w = 1.6 } = {}) => {
    if (grow <= 0.02) return; const hh = h * grow, b = bend + Math.sin(now * 1.1 + x) * 0.02, P = (t) => { const a = b * t * t; return [x + Math.sin(a) * hh * t, y - Math.cos(a) * hh * t]; }; g.beginPath(); for (let t = 0; t <= 1.001; t += 0.1) g.lineTo(...P(t)); ink(c, 1, w);
    for (const [t, e] of [[0.3, 1], [0.48, -1], [0.62, 1]]) if (grow > t) { const [lx, ly] = P(t); g.beginPath(); g.moveTo(lx, ly); g.quadraticCurveTo(lx + e * h * 0.12, ly - h * 0.12, lx + e * h * 0.2, ly - h * 0.02 + Math.abs(b) * h * 0.08); ink(c, 0.9, w * 0.8); }
    if (ear > 0.05 && grow > 0.7) { const q = ear * cl((grow - 0.7) / 0.3); for (let n = 0; n < 7; n++) { const [ex, ey] = P(1 - n * 0.045 * q), z = h * 0.03 * q; for (const e of [-1, 1]) { ell(ex + e * z, ey, z * 0.75, z * 1.35, b + e * 0.5); fill(`rgba(${c === GRAIN ? '250,216,140' : c},1)`); } } const [ex, ey] = P(1); for (const e of [-0.5, 0, 0.5]) seg(ex, ey, ex + Math.sin(b + e) * h * 0.13 * q, ey - Math.cos(b + e) * h * 0.13 * q, c, 0.8, 0.8); }
  };
  const grain = (x, y, r = 3, a = 1, rot = 0.5) => { ell(x, y, r, r * 0.55, rot); fill(`rgba(250,216,140,${a})`); };
  /** 带刺的枝条：沿一串点画，刺两边交错 */
  const thorny = (pts, c = '134,150,104', w = 2) => { path(pts); ink('24,26,30', 0.8, w + 1.6); path(pts); ink(c, 1, w); for (let n = 2; n < pts.length - 1; n += 2) { const [x, y] = pts[n], [u, v] = pts[n + 1], q = Math.atan2(v - y, u - x) + (n % 4 ? 1.2 : -1.2); seg(x, y, x + Math.cos(q) * w * 3.6, y + Math.sin(q) * w * 3.6, c, 1, w * 0.6); } };
  /** 一条链子，从 a 到 b，中间垂下 sag */
  const chain = (x0, y0, x1, y1, sag, n, k = 1) => { for (let m = 0; m <= n; m++) { const t = m / n, x = lerp(x0, x1, t), y = lerp(y0, y1, t) + Math.sin(Math.PI * t) * sag, a = Math.atan2(y1 - y0 + Math.cos(Math.PI * t) * sag * Math.PI, x1 - x0); if (m % 2) { ell(x, y, 6 * k, 1.8 * k, a); ink('190,200,224', 1, 2 * k); } else { ell(x, y, 6.4 * k, 4 * k, a); ink('150,162,196', 1, 2 * k); } } };
  const cityline = (x0, x1, y, k, lit, now) => { for (let x = x0; x < x1; x += 190 * k) town(x, y, k, lit, now); };
  /** 一波一波往外的声音，扁的 */
  const waves = (x, y, now, a = 1, far0 = 120, c = GOLD, n = 4) => { for (let m = 0; m < n; m++) { const q = (now * 0.26 + m / n) % 1; ell(x, y, 12 + q * far0, 7 + q * far0 * 0.42); ink(c, a * 0.8 * (1 - q), 1.3); } };
  /** 朝一个方向说的话：几道弧 */
  const say = (x, y, dir, now, a = 1, c = GOLD, far0 = 40) => { for (let m = 0; m < 3; m++) { const q = (now * 0.36 + m / 3) % 1; g.beginPath(); g.arc(x, y, 9 + q * far0, dir - 0.62, dir + 0.62); ink(c, a * 0.95 * (1 - q), 1.4); } };
  const drop = (x, y, r = 1.6, a = 1) => { shape([[x, y - r * 2.4], [x + r * 1.6, y + r * 0.4, x, y + r], [x - r * 1.6, y + r * 0.4, x, y - r * 2.4]]); g.closePath(); fill(`rgba(190,216,255,${a})`); };
  return { boat, chain, cityline, coin, cot, crowd, cup, curve, day, drop, far, folk, gold, grain, grass, ground, haze, house, loaf, oil, pig, prints, purse, rings, road, room, sack, say, shade, shape, stalk, table, thorny, town, tuft, twelve, waves };
}

const sets = (K) => {
  const { g, at, bale, clouds, ell, fill, foam, hills, ink, jar, light, path, ring, sea, seg, sky, water, wind } = K;
  const { bird, pool } = props(K);
  const { boat, chain, cityline, coin, cot, crowd, cup, curve, day, drop, far, folk, gold, grain, grass, ground, haze, house, loaf, oil, pig, prints, purse, rings, road, room, sack, say, shade, shape, stalk, table, thorny, town, tuft, twelve, waves } = gospel(K);
  /** 剖开的土：y 以上是空气，以下是土，里面有石子 */
  const soil = (y, c = '#3a2a24', dots = 60) => { g.fillStyle = c; g.fillRect(L, y, R - L, 600); seg(L, y, R, y, EARTH, 1, 1.6); for (let n = 0; n < dots; n++) { const [a, b, q] = RND[n + 30]; ell(L + a * (R - L), y + 8 + b * 96, 1.4 + q * 2, 1 + q); fill('rgba(206,170,110,0.3)'); } };
  const roots = (x, y, k, n = 7, c = EARTH) => { if (k <= 0.02) return; for (let m = 0; m < n; m++) { const e = (m / (n - 1)) * 2 - 1, d = (1 - Math.abs(e) * 0.45) * 46 * k; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + e * 9 * k, y + d * 0.3, x + e * 30 * k + Math.sin(m * 3) * 4, y + d * 0.6, x + e * 34 * k, y + d); ink(c, 0.95, 1.3); } };
  // 格拉森那边的岸：左边是能靠船的滩，中间是湖，右边是山崖
  const CLIFF = [[244, 700], [250, 216], [268, 186], [262, 158], [284, 130], [276, 106], [320, 96], [400, 98], [540, 86], [R, 90], [R, 700]];
  const cliff = () => { path(CLIFF); g.closePath(); fill('#2a2c44'); ink(GOLD, 0.9, 1.6); g.save(); path(CLIFF); g.closePath(); g.clip(); for (let n = 0; n < 80; n++) { const [a, b, c] = RND[n + 40], x = 214 + a * 600, y = 108 + b * 180; path([[x, y], [x + 7 + c * 12, y - 5 - c * 8], [x + 22 + c * 14, y + 3]]); ink(PALE, 0.32, 0.8); } for (const [x, y] of [[318, 174], [364, 152], [416, 184], [482, 158]]) { path([[x - 11, y], [x - 12, y - 11], [x - 6, y - 21], [x + 3, y - 23], [x + 10, y - 14], [x + 11, y]]); g.closePath(); fill('#05070f'); ink(PALE, 0.9, 1.3); ell(x + 15, y - 6, 8, 8.6); fill('#454a68'); ink(PALE, 0.9, 1.1); } g.restore(); };
  const herd = (n) => [306 + ((n * 5) % 12) * 25 - Math.floor(((n * 5) % 12) / 5) * 0 + RND[n][0] * 6, 99 + (n % 2) * 4];

  return {
    roads({ s, now }) {
      day(0.55); far(146, 0.9); ground(152, '#1a2340'); grass(172, 96, now); const P = curve([20, 262], [180, 270], [230, 190], [372, 172]); road((q) => [lerp(L - 20, 22, q), lerp(250, 262, q)], 28, 28); road(P, 28, 7); road((q) => [lerp(208, 40, q), lerp(222, 172, q) + Math.sin(q * 3) * 5], 13, 4, 0.8);
      town(58, 172, 0.42, 1, now); town(214, 166, 0.36, 1, now + 2); town(362, 172, 0.42, 1, now + 4);
      const t = lerp(0.24, 0.66, ramp(s, 0, 7)); for (let n = 0; n < 12; n++) { const q = Math.max(0, t - 0.055 - n * 0.019), [x, y] = P(q); light(x + (RND[n][0] - 0.5) * 8, y - 5 + (n % 3 - 1) * 6, 3.6, n === 2 || n === 5 ? SEEK : LAMP, 1); } const [x, y] = P(t); prints(P, Math.max(0, t - 0.3), PALE, 0.8); gold(x, y - 5, 1, 6.2); waves(x, y - 5, now, 0.9, 78);
    },
    seven({ s, now }) {
      day(0.25); far(196, 0.7); ground(202, '#161f3a'); const x = 214, y = 206, k = ramp(s, 1, 5.4); gold(96, 210, 1, 7); rings(96, 210, 0.9, GOLD, 3, 14, now); say(96, 210, -0.05, now, 1 - k * 0.6, GOLD, 70);
      haze(x, y, 80, 60, k, PEACH); light(x, y, lerp(5, 8.4, k), PEACH, lerp(0.45, 1, k)); if (k > 0.5) rings(x, y, k, PEACH, 2, 15, now);
      for (let n = 0; n < 7; n++) { const q = ramp(s, 0.8 + n * 0.42, 3.4 + n * 0.5), a = Math.PI * (1.12 + n * 0.13), a1 = Math.PI * (1.2 + n * 0.117), d = lerp(17, 118 + (n % 2) * 34, q); shade(x + Math.cos(lerp(a, a1, q)) * d * 1.15, y + Math.sin(lerp(a, a1, q)) * d * 0.95, lerp(8, 10, q), lerp(1, 0.8, q), now, n * 2); }
    },
    gifts({ s, now, p }) {
      day(0.45); far(160, 0.8); ground(166, '#1a2340'); grass(176, 30, now); house(330, 178, 0.6, now); gold(92, 194, 1, 6.6); rings(92, 194, 0.8, GOLD, 3, 13, now); twelve(92, 200, 62, 27, 1);
      const W = [[208, 196], [240, 186], [274, 192], [306, 204], [336, 216], [226, 214], [260, 212], [292, 226]]; W.forEach(([a, b], n) => light(lerp(a + 210, a, cl(p.all * 1.5 - n * 0.06)), b, n < 3 ? 5.4 : 3.6, PEACH, 1));
      // 她们拿出来的：饼、油、粮、衣料、钱
      const G = p.give, y = (n) => lerp(208, 250, cl(G * 1.8 - n * 0.13)), v = (n) => cl(G * 2.4 - n * 0.2); if (G > 0.01) { const was = g.globalAlpha; ell(196, 252, 108 * G, 13 * G); fill('rgba(120,80,96,0.6)'); ink(PEACH, 0.8 * G, 1.1); const put = (n, f) => { g.globalAlpha = was * v(n); f(y(n)); g.globalAlpha = was; }; put(0, (q) => { loaf(116, q, 9); loaf(132, q + 4, 9); loaf(125, q - 6, 9); }); put(1, (q) => { jar(160, q + 6, 32, 1); jar(178, q + 8, 24, 1); }); put(2, (q) => { sack(206, q + 6, 1.05); }); put(3, (q) => { for (let m = 0; m < 4; m++) { g.beginPath(); g.roundRect(226, q + 1 - m * 6, 34, 6, 3); fill(['#7a4452', '#3f5f7a', '#6a5a34', '#5a4a72'][m]); ink(PALE, 0.95, 0.9); } }); put(4, (q) => { for (let m = 0; m < 5; m++) coin(276 + (m % 3) * 8, q + 5 - m * 2, 6, 0.42, 1, GOLD); }); }
    },
    crowd({ s, now, p }) {
      day(0.5); far(148, 0.9); ground(154, '#1a2340'); town(30, 162, 0.4, 1, now); town(370, 162, 0.4, 1, now + 2); town(200, 158, 0.3, 1, now + 4); town(-190, 162, 0.4, 1, now); town(590, 162, 0.4, 1, now);
      const x = 200, y = 206, c = p.call; for (let n = 0; n < 84; n++) { const [u, v, w] = DISC[n], fx = x + u * 172, fy = y + 14 + v * 42; if (Math.hypot((fx - x) / 1.6, fy - y) < 17) continue; const T = [[30, 168], [200, 164], [370, 168], [-190, 168], [590, 168]][n % 7 < 5 ? n % 5 : n % 3], q = cl(p.near * 1.7 - w * 0.7), hear = c > 0.05 && RND[n][3] < 0.42 ? ramp(s, 0.6 + Math.hypot(u, v) * 2.4, 1.5 + Math.hypot(u, v) * 2.4) : 0; light(lerp(T[0], fx, q), lerp(T[1], fy, q), 2.7 + hear * 1.3, hear > 0.5 ? GOLD : LAMP, 0.95 - (c > 0.05 && !hear ? 0.35 * c : 0)); if (hear > 0.5) ring(fx, fy, 7, GOLD, 0.7, 0.9); }
      gold(x, y, 1, 7); rings(x, y, 1 - c, GOLD, 3, 13, now); if (c > 0.01) waves(x, y, now, c, 220, GOLD, 5);
    },
    sow({ s, now }) {
      day(0.62); far(144, 0.9); g.fillStyle = '#33262a'; g.fillRect(L, 150, R - L, 600); seg(L, 150, R, 150, EARTH, 0.9, 1.4); for (let n = 0; n < 12; n++) { const y = 158 + n * 8 + n * n * 0.35, pts = []; for (let x = L; x <= R; x += 12) pts.push([x, y + Math.sin(x * 0.06 + n) * 1.2]); path(pts); ink(EARTH, 0.42, 1.2); }
      road((q) => [lerp(-60, 100, q), lerp(290, 152, q)], 34, 9); path([[318, 238], [338, 214], [372, 206], [410, 220], [430, 244]]); g.closePath(); fill('#3c4364'); ink(PALE, 0.9, 1.4); for (const [a, b] of [[352, 172], [376, 168], [398, 176]]) for (let m = 0; m < 4; m++) { const e = m * 0.9 - 1.3, P = []; for (let q = 0; q <= 8; q++) P.push([a + Math.sin(e) * q * 3, b - Math.sin((q / 8) * 2) * 15]); thorny(P, '134,150,104', 1.1); }
      const x = lerp(70, 262, ramp(s, 0, 7)), y = 204 - Math.abs(Math.sin(s * 4)) * 2; for (let q = 40; q < x - 8; q += 11) { ell(q, 226 + ((q / 11) % 2) * 4, 2.6, 1.4); fill(`rgba(${EARTH},0.85)`); } light(x, y, 7, EARTH, 1); sack(x - 15, y + 20, 0.85);
      for (let n = 0; n < 34; n++) { const [a, b] = RND[n + 9], q = (now * 0.55 + n / 34) % 1, e = lerp(18, 92, a); grain(x + e * q, y - 6 - Math.sin(Math.PI * Math.min(1, q * 0.9 + 0.12)) * (26 + b * 22) + q * (30 + b * 26), 2.6, 1, q * 6); } for (let n = 0; n < 70; n++) { const [a, b] = RND[n + 80], gx = 50 + a * 300; if (gx < x + 20) grain(gx, 188 + b * 70, 2.2, 0.95, a * 3); }
    },
    path({ s, now }) {
      day(0.6); far(130, 0.8); ground(136, '#2a2632'); grass(142, 34, now); g.fillStyle = '#4a4048'; g.fillRect(L, 176, R - L, 74); seg(L, 176, R, 176, EARTH, 0.9, 1.3); seg(L, 250, R, 250, EARTH, 0.9, 1.3); for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 50]; ell(L + a * 1240, 182 + b * 62, 6 + c * 10, 1.6); fill('rgba(20,16,26,0.35)'); } for (let n = 0; n < 60; n++) { const [a, b] = RND[n + 100]; tuft(L + a * 1240, 262 + b * 24, 8, now); }
      // 路上的人走过去，踩在种子上
      const w = lerp(-60, 520, cl(s / 4.4)); for (let n = 0; n < 24; n++) { const fx = -40 + n * 24, fy = 214 + (n % 2) * 13; if (fx < w) at(fx, fy, 1.5, () => { ell(0, 0, 4, 9); fill('rgba(16,12,22,0.75)'); ink(EARTH, 0.7, 0.9); }); } folk(w, 188, 1, 4.6); folk(w - 34, 196, 1, 4.6);
      const S = [[96, 206], [132, 226], [164, 202], [188, 232], [222, 210], [250, 228], [284, 204], [312, 224], [146, 238], [206, 194], [268, 238], [112, 192]]; const B = [[104, 214, 1], [172, 210, 1], [236, 222, -1], [300, 214, -1]]; S.forEach(([a, b], n) => { if (n % 3 !== 0 || s < 5.2 + n * 0.1) grain(a, b, n % 3 ? 3 : 3.6, n % 3 && s > 5.6 ? 0.4 : 1, n); });
      B.forEach(([a, b, d], n) => { const q = ramp(s, 2.6 + n * 0.4, 4.8 + n * 0.4), x = lerp(a - d * 170, a, q), y = lerp(20 + n * 14, b, q); at(x, y, 0, () => { g.scale(d, 1); if (q < 0.96) bird(0, 0, 1.6, now * 9 + n); else at(0, 0, 0.22 + Math.max(0, Math.sin(now * 5 + n * 2)) * 0.18, () => { g.scale(1.5, 1.5); path([[-10, -9], [-25, -13], [-24, -8], [-10, -5]]); g.closePath(); fill('#5a4c48'); ink(EARTH, 1, 1.1); ell(-1, -8, 11, 6.4, 0.18); fill('#6e5d54'); ink(EARTH, 1, 1.2); shape([[-10, -10], [-2, -13, 5, -7], [-2, -3, -13, -8]]); g.closePath(); fill('#4c3f3c'); ink(EARTH, 0.9, 0.9); ell(11, -10, 4.6, 4.3); fill('#6e5d54'); ink(EARTH, 1, 1.2); path([[14.6, -10], [20, -5.6], [13.4, -6.6]]); g.closePath(); fill(`rgb(${GOLD})`); ell(12, -11, 0.9, 0.9); fill('#0a1022'); }); }); if (q >= 0.96) { seg(x - 2, y, x - 3, y + 7, GOLD, 1, 1.1); seg(x + 3, y, x + 4, y + 7, GOLD, 1, 1.1); } });
    },
    rock({ s, now }) {
      day(0.72); far(150, 0.8); const T = 178, k = ramp(s, 0.4, 2.8), d = ramp(s, 3.4, 6.6); g.fillStyle = '#343a5a'; g.fillRect(L, T, R - L, 500); // 底下整块是岩石，上面只有薄薄一层土
      for (let n = 0; n < 36; n++) { const [a, b, c] = RND[n + 20], x = L + a * 1240, y = 196 + b * 90; path([[x, y], [x + 18 + c * 20, y - 8], [x + 44 + c * 26, y + 5], [x + 36, y + 18]]); ink(PALE, 0.5, 1.1); } for (let n = 0; n < 9; n++) { const x = 30 + n * 44; path([[x, T + 8], [x + 6, T + 22], [x - 2, T + 34], [x + 8, T + 52]]); ink('14,18,36', 0.9, 2); }
      g.beginPath(); g.moveTo(L, T); for (let x = L; x <= R; x += 14) g.lineTo(x, T - 3 - Math.sin(x * 0.05) * 2.4); g.lineTo(R, T + 7); g.lineTo(L, T + 7); g.closePath(); fill('#5a4030'); ink(EARTH, 1, 1.3);
      [[70, 58], [116, 74], [160, 62], [206, 80], [250, 66], [296, 76], [340, 58], [-40, 64], [-110, 70], [430, 66], [500, 74]].forEach(([x, h], n) => { const e = n % 2 ? 1 : -1; stalk(x, T - 3, h, { grow: k, bend: e * d * 1.42, c: d > 0.5 ? '176,140,92' : d > 0.2 ? '190,190,110' : LEAF, ear: 0, now, w: 2 }); for (const q of [-1, 0, 1]) seg(x, T, x + q * 6 * k, T + 6 * k, d > 0.4 ? '176,140,92' : LEAF, 0.9, 1); grain(x, T - 1, 3); });
    },
    thorn({ s, now }) {
      day(0.5); far(150, 0.8); soil(204); const k = ramp(s, 0.2, 6.2), X = [104, 156, 206, 256, 304]; X.forEach((x, n) => { stalk(x, 204, 92, { grow: Math.min(k * 1.5, 0.98), bend: (n % 2 ? 1 : -1) * ramp(s, 3.4, 6.6) * 0.9, c: k > 0.8 ? '226,222,150' : '176,226,150', ear: 0.6, now, w: 2.6 }); roots(x, 204, 0.5 * k, 5); });
      for (let n = -7; n < 21; n++) { const x0 = 20 + n * 26, e = n % 2 ? 1 : -1, P = [], N = 22, m = Math.floor(N * cl(k * 1.15)); for (let q = 0; q <= m; q++) { const t = q / N; P.push([x0 + e * Math.sin(t * 5 + n) * 20 * (0.3 + t) + e * t * 16, 204 - Math.sin(t * 2.1) * (112 + (n % 3) * 16)]); } if (P.length > 2) thorny(P, n % 3 ? '146,132,108' : '134,150,104', 2.2); }
    },
    good({ s, now }) {
      day(0.7); far(160, 0.8); const k = ramp(s, 0.6, 5.4), T = 200; haze(200, 130, 260, 110, k); for (let x = L + 8; x < R; x += 15) if (x < 58 || x > 342) stalk(x, T, 86 + RND[Math.abs(Math.round(x)) % 200][0] * 18, { grow: k, now, w: 1.4 }); soil(T, '#4a3224'); [82, 122, 162, 202, 242, 282, 322].forEach((x, n) => { const q = ramp(s, 0.3 + n * 0.12, 4.6 + n * 0.14); roots(x, T + 9, q, 7); grain(x, T + 8, 4.4); stalk(x, T + 6, 136 + (n % 3) * 10, { grow: q, c: q < 0.55 ? LEAF : GRAIN, ear: 1.5, now, bend: 0.12 * (n % 2 ? 1 : -1) * q, w: 2.2 }); });
    },
    husk({ s, now }) {
      sky(1); ground(224, '#141d38'); const k = ramp(s, 0.6, 3.6), x = 200, y = 134, H = () => { shape([[x, y - 88], [x + 62, y - 40, x + 54, y + 24], [x + 40, y + 74, x, y + 82], [x - 40, y + 74, x - 54, y + 24], [x - 62, y - 40, x, y - 88]]); g.closePath(); };
      // 同一粒种子：左边看得见里面活着的，右边只看见一层壳
      haze(x - 60, y, 170, 120, k); H(); fill('#5a4028'); g.save(); H(); g.clip(); g.fillStyle = `rgba(250,212,130,${0.92 * k})`; g.beginPath(); g.moveTo(x - 90, y - 100); g.lineTo(x, y - 100); for (let q = 0; q <= 10; q++) g.lineTo(x + (q % 2 ? 7 : -5), y - 88 + q * 17); g.lineTo(x - 90, y + 100); g.closePath(); g.fill(); g.restore();
      if (k > 0.05) { g.save(); H(); g.clip(); g.globalAlpha = k; g.beginPath(); g.moveTo(x - 26, y + 62); g.quadraticCurveTo(x - 30, y, x - 24, y - 50); ink('92,112,62', 1, 3); for (const [q, e] of [[34, -1], [14, 1], [-6, -1], [-26, 1], [-44, -1]]) { shape([[x - 27, y + q], [x - 27 + e * 10, y + q - 16, x - 27 + e * 17, y + q - 9], [x - 27 + e * 10, y + q + 3, x - 27, y + q]]); g.closePath(); fill('#5f7c42'); } for (const e of [-1, 0, 1]) { g.beginPath(); g.moveTo(x - 26, y + 60); g.quadraticCurveTo(x - 26 + e * 8, y + 68, x - 26 + e * 15, y + 76); ink('120,84,46', 1, 2); } g.globalAlpha = 1; g.restore(); }
      for (const q of [16, 30, 42]) { g.beginPath(); g.moveTo(x + q * 0.4, y - 74 + q * 0.5); g.quadraticCurveTo(x + q * 1.4, y, x + q * 0.5, y + 74 - q * 0.4); ink('150,112,70', 0.9, 1.2); } H(); ink(GOLD, 1, 2);
      twelve(74, 226, 44, 16, 1, 4); gold(24, 212, 1, 6.6); crowd(326, 228, 66, 18, 24, now, { a: 0.85 }); for (let n = 0; n < 5; n++) { const a = 60 + n * 14, q = ramp(s, 2 + n * 0.3, 4 + n * 0.3); seg(a, 214 - n * 2, lerp(a, 158, q), lerp(214, 150 - n * 14, q), GOLD, 0.7 * q, 1.1); const b = 344 - n * 13; g.setLineDash([3, 4]); seg(b, 214, lerp(b, 258, q), lerp(214, 152 - n * 14, q), LAMP, 0.75 * q, 1.1); g.setLineDash([]); }
    },
    word({ s, now }) {
      day(0.4); far(170, 0.8); soil(206, '#4a3224'); gold(70, 176, 1, 8); rings(70, 176, 0.8, GOLD, 2, 16, now); say(70, 176, -0.25, now, 1, GOLD, 84);
      // 说出来的话，落到地上是一粒一粒的种子
      for (let n = 0; n < 11; n++) { const t = cl((s - 0.3 - n * 0.32) / 2.2), x1 = 134 + n * 23, h = 74 + (n % 3) * 16, x = lerp(82, x1, t), y = lerp(172, 216, t) - Math.sin(Math.PI * t) * h; if (t <= 0) continue; for (let m = 1; m < 7; m++) { const q = t - m * 0.035; if (q > 0 && t < 1) light(lerp(82, x1, q), lerp(172, 216, q) - Math.sin(Math.PI * q) * h, 1.4, GOLD, 0.7 - m * 0.1); } if (t > 0.98) haze(x, y, 18, 14, 0.9); at(x, y, 0.5 + n, () => { ell(0, 0, 6.4, 3.8); fill('#ffe29e'); ink('150,100,44', 1, 1); seg(-5, 0, 5, 0, '150,100,44', 0.9, 0.9); }); }
      const q = (now * 0.2) % 1; for (let n = 0; n < 3; n++) { const t = (q + n / 3) % 1, e = 150 + n * 80; at(lerp(84, e, t), lerp(170, 214, t) - Math.sin(Math.PI * t) * 96, t * 5, () => { ell(0, 0, 5.4, 3.2); fill('#ffe29e'); }); }
    },
    steal({ s, now }) {
      day(0.28); far(176, 0.8); ground(182, '#241f2e'); road((q) => [lerp(-440, 840, q), 226 + Math.sin(q * 6) * 5], 52, 52); for (let n = 0; n < 22; n++) { ell(-90 + n * 28, 214 + (n % 2) * 14, 7, 3); fill('rgba(12,10,20,0.55)'); }
      const k = ramp(s, 2.6, 5.8), x = 160, y = 214, sx = lerp(330, x + 18, ramp(s, 0.6, 2.4)), sy = lerp(64, 176, ramp(s, 0.6, 2.4)), hx = lerp(sx, 304, k), hy = lerp(sy, 92, k); light(x, y, 13, LAMP, lerp(1, 0.5, k)); ring(x, y, 20, LAMP, 0.6 - 0.3 * k, 1.2);
      const gx = k > 0.01 ? hx - 4 : x, gy = k > 0.01 ? hy + 24 : y - 22; if (k > 0.2) { g.setLineDash([3, 3]); ell(x, y - 22, 9, 5.4, 0.4); ink(PALE, 0.9 * k, 1.2); g.setLineDash([]); for (let n = 0; n < 9; n++) { const q = n / 9; ell(lerp(x, hx, q), lerp(y - 28, hy + 26, q) - Math.sin(q * 3.1) * 12, 1.5, 1.5); fill(`rgba(${RED},${0.8 * k})`); } }
      shade(hx, hy, 24, 1, now, 1); haze(gx, gy, 34, 26, 0.9); at(gx, gy, 0.4, () => { ell(0, 0, 9, 5.4); fill('#ffe29e'); ink('150,100,44', 1, 1.2); });
      if (k > 0.05) for (const e of [-1, 0, 1]) { g.beginPath(); g.moveTo(hx + e * 11, hy + 12); g.quadraticCurveTo(hx + e * 15, hy + 26, gx + e * 6, gy + 3); ink('30,8,14', 1, 3.4); g.beginPath(); g.moveTo(hx + e * 11, hy + 12); g.quadraticCurveTo(hx + e * 15, hy + 26, gx + e * 6, gy + 3); ink(RED, 0.7, 0.9); }
    },
    shallow({ s, now }) {
      day(0.5); far(178, 0.8); const T = 202; g.fillStyle = '#343a5a'; g.fillRect(L, T, R - L, 500); for (let n = 0; n < 24; n++) { const [a, b, c] = RND[n + 20], x = L + a * 1240, y = 222 + b * 60; path([[x, y], [x + 18 + c * 20, y - 8], [x + 44 + c * 26, y + 5]]); ink(PALE, 0.5, 1.1); } g.fillStyle = '#5a4030'; g.fillRect(L, T - 5, R - L, 9); seg(L, T - 5, R, T - 5, EARTH, 1, 1.3);
      // 先是高兴地接过来，一下就长高；风一来，没有根，连根翻倒
      const joy = ramp(s, 0.2, 1.8), fall = ramp(s, 3.4, 6), x = 196, y = T - 16; light(x, y, 12, LAMP, lerp(1, 0.55, fall)); for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU, q = joy * (1 - fall); seg(x + Math.cos(a) * 18, y + Math.sin(a) * 18, x + Math.cos(a) * (18 + 13 * q), y + Math.sin(a) * (18 + 13 * q), GOLD, q, 1.5); }
      const bx = lerp(x, x + 34, fall), by = lerp(y - 12, T - 8, fall); at(bx, by, fall * 1.38, () => { stalk(0, 0, 88, { grow: joy, c: fall > 0.6 ? '186,176,110' : LEAF, ear: 0.3, now, w: 2.4 }); for (const e of [-1, -0.3, 0.4, 1]) seg(0, 0, e * 7, 6, EARTH, 1, 1.5); });
      if (s > 2.4) for (let n = 0; n < 12; n++) { const q = (now * 0.5 + n * 0.29) % 1, wy = 84 + n * 9, x0 = lerp(-60, 330, q), pts = []; for (let m = 0; m <= 12; m++) pts.push([x0 + m * 7, wy + Math.sin(m * 0.5 + n) * 4]); path(pts); ink(PALE, 0.85 * Math.sin(Math.PI * q) * ramp(s, 2.4, 3.2), 1.2); }
    },
    choke({ s, now }) {
      day(0.4); far(170, 0.8); ground(178, '#221f30'); road((q) => [lerp(-440, 840, q), 240], 34, 34); const x = lerp(150, 200, ramp(s, 0, 4)), y = 232, k = ramp(s, 0.6, 5.6); prints((q) => [lerp(-60, x, q), 246], 1, PALE, 0.9);
      stalk(x, y - 8, 92, { grow: 0.96, c: '170,176,130', ear: 0.42, now, bend: 0.5 * k, w: 2.2 }); light(x, y, 11, LAMP, lerp(1, 0.75, k));
      for (let n = 0; n < 4; n++) { const e = n % 2 ? 1 : -1, P = [], N = 34; for (let q = 0; q <= N * k; q++) { const t = q / N; P.push([x + e * lerp(74 - n * 9, 12, Math.min(1, t * 1.3)) * Math.cos(t * 7), 252 - t * (118 - n * 10) + Math.sin(t * 7) * 6]); } if (P.length > 3) thorny(P, '146,132,108', 2.4); }
      // 挂在荆棘上的：钱、酒杯、好衣料、要操心的门户
      const hang = (hx, hy, t, f) => { const q = ramp(s, t, t + 1.4); if (q < 0.03) return; const was = g.globalAlpha; g.globalAlpha = was * q; const P = []; for (let m = 0; m <= 8; m++) P.push([lerp(x, hx, m / 8), lerp(188, hy - 20, m / 8) - Math.sin((m / 8) * 3.1) * 22]); thorny(P, '146,132,108', 1.7); f(hx, hy); g.globalAlpha = was; };
      hang(84, 150, 1.6, (a, b) => { purse(a, b + 18, 1.2, 1); coin(a - 22, b + 16, 8, 1, 1, GOLD); coin(a + 24, b + 14, 8, 1, 1, GOLD); }); hang(318, 146, 2.6, (a, b) => { cup(a - 10, b + 14, 2.6); cup(a + 16, b + 18, 2.6); }); hang(300, 212, 3.6, (a, b) => jar(a + 16, b + 14, 38, 1)); hang(92, 218, 4.2, (a, b) => { bale(a - 12, b + 14, 30, 20, 1); bale(a - 10, b - 6, 22, 14, 1); });
    },
    hold({ s, now }) {
      day(0.72); far(166, 0.8); const T = 196, k = ramp(s, 0.4, 5.6), x = 200; haze(x, 120, 200, 120, k); for (let q = L; q < R; q += 22) if (Math.abs(q - x) > 54) tuft(q, T, 9, now); soil(T, '#4a3224'); roots(x, T + 24, k * 1.35, 9); light(x, T + 14, 13, GOLD, 1); ring(x, T + 14, 20, LAMP, 0.9, 1.4); at(x, T + 14, 0.4, () => { ell(0, 0, 7, 4.2); fill('#a8712c'); });
      for (const [e, h] of [[0, 142], [-0.3, 126], [0.3, 126], [-0.58, 104], [0.58, 104]]) stalk(x + e * 26, T, h, { grow: ramp(s, 0.6 + Math.abs(e), 5 + Math.abs(e)), bend: e * 1.1, c: k < 0.5 ? LEAF : GRAIN, ear: 1.5, now, w: 2.6 });
    },
    lamp({ s, now }) {
      const c = ramp(s, 4.2, 6), bed = ramp(s, 1.9, 3) * (1 - ramp(s, 3.8, 4.6)), pot = 1 - ramp(s, 1.4, 2.2); room(206, { door: [40, 88, 112, 0.05], bright: 0.4 + 0.9 * c }); cot(300, 212, 62); g.fillStyle = `rgba(5,8,18,${0.6 * (1 - c)})`; g.fillRect(L, -400, R - L, 1100);
      // 灯台：一根陶柱
      shape([[184, 226], [192, 214, 193, 200], [193, 128], [180, 122], [222, 122], [209, 128], [209, 200], [210, 214, 218, 226]]); g.closePath(); fill('#5a4230'); ink(GOLD, lerp(0.4, 1, c), 1.5); for (const y of [140, 198]) seg(193, y, 209, y, GOLD, lerp(0.3, 0.8, c), 1.2);
      const lx = c > 0 ? lerp(300, 198, c) : lerp(130, 300, ramp(s, 1.8, 2.8)), ly = c > 0 ? lerp(230, 121, c) : lerp(238, 236, ramp(s, 1.8, 2.8)); if (c > 0.02) { haze(lx, ly - 14, 330 * c, 200 * c, 0.95 * c); for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU; seg(lx + 14 + Math.cos(a) * 24, ly - 14 + Math.sin(a) * 24, lx + 14 + Math.cos(a) * (n % 2 ? 40 : 54), ly - 14 + Math.sin(a) * (n % 2 ? 40 : 54), GOLD, 0.85 * c, 1.3); } } if (bed > 0.1) haze(300, 232, 62, 16, bed); oil(lx, ly, 1.15, now, 1);
      { const y = lerp(238, 150, ramp(s, 1.2, 1.9)), a = s < 1.9 ? 1 : 0; const px = a ? 130 : 128, py = a ? y : 244; g.beginPath(); g.moveTo(px - 26, py); g.lineTo(px - 17, py - 40); g.lineTo(px + 17, py - 40); g.lineTo(px + 26, py); g.closePath(); fill('#5a4230'); ink(EARTH, 1, 1.6); seg(px - 24, py - 9, px + 24, py - 9, EARTH, 0.7, 1); seg(px - 20, py - 28, px + 20, py - 28, EARTH, 0.7, 1); if (a && pot > 0.9) seg(px - 24, py + 2, px + 24, py + 2, '255,226,158', 0.9, 2); }
      for (let n = 0; n < 4; n++) { const q = ramp(s, 5.4 + n * 0.35, 7.2 + n * 0.3); folk(lerp(62, 28 + n * 17, q), lerp(196, 222 + (n % 2) * 9, q), q, 3.8); }
    },
    hidden({ s, now }) {
      room(176, { bright: 0.8 }); const k = ramp(s, 0.8, 5.6), lx = 74, ly = 160, see = (x, y) => cl((k * 420 - Math.hypot(x - lx, y - ly)) / 60); g.fillStyle = '#33262a'; g.fillRect(L, 214, R - L, 400); seg(L, 214, R, 214, EARTH, 1, 1.6); for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n]; ell(L + a * 1240, 222 + b * 60, 2 + c * 2, 1.4); fill('rgba(206,170,110,0.3)'); }
      // 墙洞里的卷轴、地底下的罐子、罐子后面的匣子
      g.beginPath(); g.rect(156, 82, 62, 40); fill('#060a16'); ink(PALE, 0.8, 1.3); jar(284, 200, 60, 0.9); jar(322, 206, 50, 0.9); g.fillStyle = 'rgba(5,8,18,0.72)'; if (k < 1) { const q = g.createRadialGradient(lx, ly, k * 330, lx, ly, k * 420 + 70); q.addColorStop(0, 'rgba(5,8,18,0.1)'); q.addColorStop(1, 'rgba(5,8,18,0.86)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); }
      const show = (x, y, f) => { const a = see(x, y); if (a < 0.02) return; const was = g.globalAlpha; haze(x, y, 58, 40, a); g.globalAlpha = was * a; f(); g.globalAlpha = was; }; show(187, 106, () => { for (const [a, b] of [[176, 112], [198, 112], [187, 101]]) { g.beginPath(); g.roundRect(a - 20 + 9, b - 5, 24, 10, 4); fill('#d9c08a'); ink('110,76,40', 1, 1); ell(a + 13, b, 3, 5); fill('#a8834c'); } });
      show(180, 250, () => { g.beginPath(); g.ellipse(180, 250, 34, 25, 0, 0, TAU); fill('#17101a'); ink(GOLD, 0.8, 1.1); jar(180, 268, 34, 1); for (let n = 0; n < 6; n++) coin(163 + n * 7, 266 - (n % 2) * 3, 5.4, 0.5, 1, GOLD); }); show(360, 192, () => { g.beginPath(); g.rect(338, 178, 46, 28); fill('#6a4a2e'); ink(GOLD, 1, 1.6); seg(338, 188, 384, 188, GOLD, 1, 1.3); g.beginPath(); g.rect(357, 185, 8, 8); fill(`rgb(${GOLD})`); });
      seg(lx, 172, lx, 202, EARTH, 1, 5); seg(lx - 14, 203, lx + 14, 203, EARTH, 1, 4); seg(lx - 12, 171, lx + 12, 171, EARTH, 1, 3); haze(lx, ly, 120, 90, 0.8); oil(lx, 168, 1.3, now); folk(lx + 40, 200, 1, 4.4); folk(lx + 58, 206, 1, 4.4);
    },
    measure({ s, now }) {
      day(0.35); far(178, 0.7); ground(184, '#1a2340'); const k = ramp(s, 0.6, 5), bowl = (x, y, w, h) => { shape([[x - w, y - h], [x - w * 0.95, y, x - w * 0.4, y], [x + w * 0.4, y], [x + w * 0.95, y, x + w, y - h]]); g.closePath(); fill('#5a4230'); ink(GOLD, 1, 1.7); for (const q of [0.35, 0.6]) seg(x - w * (0.72 + q * 0.3), y - h * q, x + w * (0.72 + q * 0.3), y - h * q, EARTH, 0.6, 1); }, X = 120, Y = 240, x2 = 296;
      // 有的：还要再添，堆成尖、溢出来
      haze(X, 180, 100, 80, k); for (let n = 0; n < 46; n++) { const q = (now * 0.5 + n / 46) % 1; grain(X + (RND[n][0] - 0.5) * 26 * (0.4 + q), lerp(30, Y - 62 - 24 * k, q), 2.8, k > 0.05 ? 1 : 0, n); } { const h = lerp(4, 42, k); shape([[X - 48, Y - 46], [X - 22, Y - 50 - h, X, Y - 54 - h], [X + 22, Y - 50 - h, X + 48, Y - 46]]); g.closePath(); fill('#c99a48'); ink('255,226,158', 1, 1.3); for (let n = 0; n < 60; n++) { const [a, b] = RND[n + 60], u = a * 2 - 1; grain(X + u * 42 * (1 - b * 0.8), Y - 49 - h * b * 0.92, 2.6, 1, n); } } bowl(X, Y, 50, 46); for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 11]; if (k > a * 0.8 + 0.2) grain(X + (n % 2 ? 1 : -1) * (54 + a * 28), Y - 1 + b * 8, 2.8, 1, n); } light(X - 78, 206, 6.4, LAMP, 1); ring(X - 78, 206, 12, GOLD, k, 1.2);
      // 没有的：连以为有的几粒也没了，只剩空碗
      bowl(x2, Y, 50, 46); ell(x2, Y - 46, 50, 9); fill('#0d1020'); ink(GOLD, 1, 1.4); for (let n = 0; n < 6; n++) { const q = ramp(s, 1.4 + n * 0.4, 3.6 + n * 0.4), gx = x2 - 22 + n * 9, gy = Y - 46 + (n % 2) * 3; g.setLineDash([2, 2]); ell(gx, gy, 4, 2.4, n); ink(PALE, q * 0.9, 1); g.setLineDash([]); grain(gx + q * 34, gy - q * 90, 3.6, 1 - q, n); } light(x2 + 78, 206, lerp(6.4, 5, k), LAMP, lerp(1, 0.55, k));
    },
    kin({ s, now }) {
      day(0.42); far(150, 0.8); ground(156, '#1a2340'); house(256, 192, 1.55, now); const near = ramp(s, 0, 2.6), k = ramp(s, 2.6, 4.6); gold(256, 178, 1, 6.6); rings(256, 178, 0.8, GOLD, 2, 12, now); crowd(262, 220, 122, 26, 74, now, { r: 2.9 });
      // 母亲和兄弟在外面，进不去
      const x = lerp(-10, 84, near) - Math.sin(k * Math.PI) * 6 + Math.max(0, Math.sin(now * 2)) * 2 * k; light(x, 216, 6.4, PINK, 1); ring(x, 216, 12, PINK, 0.8, 1.2); for (const [a, b] of [[-22, -8], [-26, 10], [-44, 0], [-10, 20]]) light(x + a, 216 + b, 4.6, '186,204,240', 1); if (k > 0.05) { g.beginPath(); for (let q = 0; q <= 1.001; q += 0.05) g.lineTo(lerp(x + 16, 128, q), 216 - Math.sin(q * 3.1) * 7); ink(PINK, 0.8 * k, 1.2); say(x + 6, 214, -0.1, now, k, PINK, 34); }
    },
    family({ s, now }) {
      sky(1); ground(188, '#161f3a'); const x = 200, y = 196, N = 9; haze(x, y, 220, 90, 0.8); gold(x, y, 1, 8); rings(x, y, 0.9, GOLD, 2, 16, now); const P = (n) => { const a = -Math.PI / 2 + ((n + 0.5) / N) * TAU; return [x + Math.cos(a) * 136, y + 8 + Math.sin(a) * 50]; }, k = (n) => ramp(s, 1 + n * 0.4, 2.2 + n * 0.4);
      for (let n = 0; n < N; n++) { const [a, b] = P(n), [c, d] = P((n + 1) % N), q = k(n); if (q > 0) { seg(a, b, lerp(a, c, q), lerp(b, d, q), GOLD, 0.9, 1.6); seg(lerp(x, a, 0.2), lerp(y, b, 0.2), lerp(x, a, 0.2 + 0.68 * q), lerp(y, b, 0.2 + 0.68 * q), GOLD, 0.35, 0.9); } }
      // 听了又去做：各人手里有一件事，倒水、分饼、点灯、扛粮
      for (let n = 0; n < N; n++) { const [a, b] = P(n), q = k(n), e = a < x ? -1 : 1; light(a, b, lerp(3.4, 5.6, q), n === 0 ? PINK : q > 0.6 ? '255,214,170' : LAMP, 1); if (q > 0.1) { const was = g.globalAlpha; g.globalAlpha = was * q; const ox = a + e * 22, oy = b + 6; [() => { loaf(ox, oy, 8); loaf(ox + 7, oy + 5, 8); }, () => jar(ox, oy + 8, 27, 1), () => oil(ox - 4, oy + 4, 0.9, now), () => sack(ox, oy + 9, 0.85), () => { jar(ox, oy + 2, 22, 1); cup(ox + e * 13, oy + 9, 1.3); }, () => { loaf(ox, oy, 8); cup(ox + e * 15, oy + 4, 1.3); }, () => bale(ox, oy + 8, 22, 16, 1), () => oil(ox - 4, oy + 4, 0.9, now), () => sack(ox, oy + 9, 0.85)][n](); g.globalAlpha = was; } }
    },
    lake({ s, now, p, B }) {
      const st = p.storm, z = lerp(1, 1.55, p.near), T = B.hush ? 1 - ramp(s, 1.2, 4) : 1; sky(1 - st * 0.8); if (p.calm < 0.5) { const q = K.dawn; q(0.3 * (1 - st)); } clouds(st * 0.9); g.save(); g.translate(200 - 200 * z, 212 - 200 * z); g.scale(z, z); if (st < 0.5) { hills(186, L, R, 0.8 * (1 - st * 2)); }; if (st > 0.2) wind(st * T); water(0, 2, st, 184); foam(1, st);
      const x = p.x, y = sea(x, 2, st, 184) - 1 + st * 1, tilt = Math.sin(now * 0.8) * 0.02 + st * (0.1 * Math.sin(now * 1.7) - 0.1), sl = p.sleep;
      if (p.calm > 0.05) { haze(x, 214, 130, 26, 0.5 * p.calm); }
      boat(x, y, 1, tilt, { sail: cl(1 - st * 2 - p.calm * 0.8), people: () => {
        for (let n = 0; n < 12; n++) { const a = -46 + n * 8.6 + (n > 5 ? 6 : 0), hop = st * Math.abs(Math.sin(now * 5 + n * 1.9)) * 3, near = p.wake, awe = p.awe; light(lerp(lerp(a, -44 + (n % 6) * 11, near), 4 + n * 4.8, awe), -21 - (n % 2) * 8 - hop - (near > 0.5 ? (n % 3) * 5 : 0), 3.4, n === 3 || n === 7 ? SEEK : LAMP, 1 - 0.25 * st); }
        const gx = lerp(-58, 58, p.calm * (1 - p.awe)) + p.awe * 0, up = p.calm; { const ax = lerp(gx, -52, p.awe), ay = lerp(lerp(-27, -23, sl), -42, up); if (sl > 0.3) { g.beginPath(); g.roundRect(ax - 13, ay + 3, 26, 7, 3); fill('#7a4452'); ink(PEACH, 1, 1); } gold(ax, ay, 1 - sl * 0.25, 6.2); if (sl > 0.5) for (let m = 0; m < 3; m++) { const q = (now * 0.13 + m / 3) % 1; ring(ax, ay, 7 + q * 14, GOLD, 0.7 * (1 - q) * sl, 1); } if (up > 0.5) rings(ax, ay, up, GOLD, 3, 12, now); if (B.hush) waves(ax, ay, now, up, 260, GOLD, 5); if (p.wake > 0.3) for (let m = 0; m < 3; m++) { const q = (now * 0.6 + m / 3) % 1; g.beginPath(); g.arc(ax + 14, ay - 2, 5 + q * 26, -0.9, 0.9); ink(LAMP, p.wake * (1 - q), 1.3); } } } });
      if (st > 0.3) for (let n = 0; n < 16; n++) { const q = (now * 0.7 + n / 16) % 1, e = n % 2 ? 74 : -72; ell(x + e + (n % 2 ? -1 : 1) * q * 70, y - 26 - Math.sin(Math.PI * q) * (26 + (n % 4) * 7) + q * 8, 2.2, 2.2); fill(`rgba(${LAMP},${0.95 * st * (1 - q * 0.6)})`); } // 灌进船里的水
      water(3, 9, st, 184); foam(4, st); if (p.calm > 0.3) for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 3], q = p.calm * (B.hush ? ramp(s, 3, 6) : 1); ell(L + a * 1240, 226 + b * 50, 1, 2.4); fill(`rgba(${LAMP},${0.75 * q})`); } if (p.calm > 0.05) for (let n = 0; n < 7; n++) { const w = 16 + n * 3; seg(x - 52 - w, 218 + n * 6, x - 52 + w, 218 + n * 6, GOLD, p.awe * (0.6 - n * 0.07), 1.3); } g.restore();
    },
    shore({ s, now, p, B }) {
      day(0.42); hills(196, L, R, 0.6); pool(196, now, '#1d3660', 0.42); cliff(); const go = B.leave ? ramp(s, 1.6, 7) : 0, bx = lerp(lerp(60, 162, p.boat), 46, go), by = lerp(236, 206, go);
      const BEACH = [[L, 214], [40, 218], [96, 232], [128, 254], [140, 700], [L, 700]]; if (!B.leave) { path(BEACH); g.closePath(); fill('#3a3238'); ink(EARTH, 1, 1.5); for (let n = 0; n < 30; n++) { const [a, b, c] = RND[n + 70]; ell(-300 + a * 400, 240 + b * 40, 2 + c * 2, 1.2); fill('rgba(206,170,110,0.4)'); } }
      if (B.leave) { crowd(362, 84, 74, 9, 40, now, { r: 2.6, off: 9 }); for (let n = 0; n < 5; n++) say(290 - n * 3, 90 + n * 2, Math.PI * 0.86, now + n * 0.3, 0.35, LAMP, 46); }
      if (p.land < 0.5 || B.leave) boat(bx, by, lerp(0.72, 0.42, go), Math.sin(now * 0.9) * 0.02, { sail: B.leave ? 1 : 1 - p.boat * 0.6, people: () => { for (let n = 0; n < 12; n++) light(-40 + n * 8.6, -21 - (n % 2) * 8, 3.6, n === 3 || n === 7 ? SEEK : LAMP, 1); gold(-54, -32, 1, 7); } });
      const gx = 60, gy = 230; if (p.land > 0.5 && !B.leave) { boat(152, 226, 0.4, 0.02, { sail: 0 }); gold(gx, gy, 1, 6.6); rings(gx, gy, 0.8, GOLD, 2, 12, now); twelve(18, 238, 26, 14, 1, 3.2); light(96, 244, 5, MAN, B.run ? 1 : 0.7); }
      if (p.pigs > 0.02) for (let n = 0; n < 12; n++) { const [hx, hy] = herd(n);
        if (B.run) { const t = cl((s - 0.4 - ((hx - 300) / 290) * 4.9) / 2.6), ed = 274; if (t <= 0) pig(hx, hy, 0.62, -1, now, 0); else if (t < 0.42) { const q = t / 0.42; pig(lerp(hx, ed, q), hy - Math.abs(Math.sin(now * 12 + n)) * 2, 0.62, -1, now * 3, 0.2); } else if (t < 1) { const q = (t - 0.42) / 0.58; at(lerp(ed, 208 + (n % 5) * 6, q), lerp(98, 226 + (n % 4) * 5, q * q), -q * 2.4, () => pig(0, 0, 0.62, -1, now, 0)); } else { const wx = 200 + (n * 37) % 36, wy = 222 + (n * 23) % 40; ell(wx, wy, 9 + (now * 5 + n * 3) % 10, 3 + ((now * 5 + n * 3) % 10) * 0.3); ink(LAMP, 0.7, 1.1); if (n % 3 === 0) { g.save(); g.beginPath(); g.rect(wx - 40, wy - 50, 80, 50); g.clip(); at(wx, wy + 10, -0.5, () => pig(0, 0, 0.62, -1, now, 0)); g.restore(); } } }
        else { const q = B.enter ? ramp(s, 1.6 + n * 0.12, 3.8 + n * 0.12) : 1; pig(hx, hy, 0.62, n % 2 ? -1 : 1, now + n, 0.7 * (1 - (q > 0.95 ? 0.7 : 0))); if (q > 0.02 && q < 0.98) shade(lerp(100, hx, q), lerp(228, hy - 9, q) - Math.sin(Math.PI * q) * 60, 6, 0.95, now, n); if (q >= 0.98) { haze(hx, hy - 8, 15, 12, 0.9, '196,50,40'); if (n % 3 === 0) shade(hx, hy - 28, 6, 0.95, now, n); } } }
      if (B.run) for (let n = 0; n < 14; n++) { const q = (now * 0.9 + n / 14) % 1; ell(216 + (n - 7) * 4 * q, 224 - Math.sin(Math.PI * q) * (18 + (n % 4) * 7), 1.8, 1.8); fill(`rgba(${LAMP},${0.9 * (1 - q)})`); }
    },
    tombs({ s, now }) {
      sky(0.75); hills(150, L, R, 0.5); path([[L, 116], [-120, 92], [-20, 100], [60, 70], [170, 58], [260, 74], [340, 60], [470, 88], [640, 72], [R, 98], [R, 700], [L, 700]]); g.closePath(); fill('#2a2c44'); ink(PALE, 0.9, 1.6); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 40], x = L + a * 1240, y = 110 + b * 96; path([[x, y], [x + 7 + c * 12, y - 5 - c * 8], [x + 22 + c * 14, y + 3]]); ink(PALE, 0.28, 0.8); }
      ground(212, '#231f2e'); for (const x of [-190, -60, 66, 200, 334, 470, 600]) { path([[x - 25, 213], [x - 27, 190], [x - 22, 172], [x - 12, 161], [x + 3, 158], [x + 17, 165], [x + 23, 180], [x + 26, 213]]); g.closePath(); fill('#04060d'); ink(PALE, 1, 1.8); for (const [a, b] of [[-33, 176], [-20, 156], [6, 150], [27, 164]]) seg(x + a, b, x + a + 7, b - 5, PALE, 0.7, 1); path([[x + 24, 214], [x + 19, 198], [x + 25, 181], [x + 40, 175], [x + 53, 184], [x + 57, 201], [x + 50, 214]]); g.closePath(); fill('#454a68'); ink(PALE, 0.95, 1.4); path([[x + 30, 194], [x + 38, 187], [x + 45, 192]]); ink(PALE, 0.5, 0.9); }
      // 丢在地上的衣服
      shape([[276, 250], [292, 236, 312, 240], [336, 234, 346, 248], [330, 256, 310, 252], [292, 260, 276, 250]]); g.closePath(); fill('#5a4a5e'); ink(PALE, 0.9, 1.2); for (const q of [292, 308, 324]) seg(q, 241, q - 4, 253, PALE, 0.5, 0.8);
      const t = ramp(s, 0.4, 5.6), x = lerp(200, 164, t) + Math.sin(s * 2.2) * 5, y = lerp(196, 234, t); prints((q) => [lerp(200, x, q), lerp(214, y + 8, q)], 1, MAN, 0.8, 0.14); for (let n = 0; n < 5; n++) { const a = now * 0.6 + (n / 5) * TAU; shade(x + Math.cos(a) * 27, y - 6 + Math.sin(a) * 13, 8.4, 0.95, now, n * 2); } light(x, y, 6.4, MAN, 0.85);
    },
    chains({ s, now }) {
      sky(0.7); hills(170, L, R, 0.7); g.fillStyle = '#33292e'; g.fillRect(L, 176, R - L, 500); seg(L, 176, R, 176, EARTH, 0.9, 1.3); for (let n = 0; n < 50; n++) { const [a, b, c] = RND[n + 90], x = L + a * 1240, y = 190 + b * 90; path([[x, y], [x + 6, y - 5 - c * 5], [x + 14 + c * 6, y]]); ink(PALE, 0.35, 0.9); } town(16, 178, 0.42, 1, now);
      const k = ramp(s, 1.6, 2.6), go = ramp(s, 2.8, 6.8), x0 = 150, y0 = 218, shake = (1 - k) * Math.sin(now * 16) * 3; for (const e of [-1, 1]) { const px = x0 + e * 74; seg(px, 180, px, 232, EARTH, 1, 8); seg(px - 4, 186, px + 4, 186, GOLD, 0.9, 1.4); ell(px, 198, 6, 6); ink('190,200,224', 1, 2.4); if (k < 0.5) chain(px - e * 6, 200, x0 + e * 12 + shake, y0, 9, 7); else { chain(px - e * 4, 203, px - e * 12, 246, 0, 5); chain(x0 + e * 34, 250, x0 + e * 8, 246 + e * 5, 3, 3); } }
      if (k >= 0.5) for (const e of [-1, 1]) at(x0 + e * 16, 256, e * 0.3, () => { g.beginPath(); g.arc(0, 0, 9, 0.5, 5.4); ink('190,200,224', 1, 3.4); }); if (k > 0 && k < 1) for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU; seg(x0 + Math.cos(a) * 16, y0 + Math.sin(a) * 16, x0 + Math.cos(a) * (16 + 28 * k), y0 + Math.sin(a) * (16 + 28 * k), RED, 1 - k, 1.8); }
      const x = lerp(x0 + shake, 330, go), y = lerp(y0, 200, go) - Math.abs(Math.sin(s * 7)) * 5 * (go > 0 && go < 1 ? 1 : 0); prints((q) => [lerp(x0, x, q), lerp(y0 + 14, y + 10, q)], go, MAN, 1, 0.08); for (let n = 0; n < 5; n++) shade(x + 0 - 16 - n * 13 * go - (1 - go) * Math.cos(n * 1.3) * 26, y - 9 + Math.sin(n * 2.2 + now) * 9, 10, 0.95, now, n); light(x, y, 7, MAN, 0.9);
    },
    meet({ s, now, p }) {
      day(0.32); hills(176, L, R, 0.7); g.fillStyle = '#33292e'; g.fillRect(L, 184, R - L, 500); seg(L, 184, R, 184, EARTH, 0.9, 1.3); const m = p.many, x = 214, y = 238; gold(92, 216, 1, 9); rings(92, 216, 1, GOLD, 4, 18, now); haze(92, 216, 90, 60, 0.7);
      light(x, y, 6.6, MAN, 0.85); if (m < 0.5) { for (let n = 0; n < 4; n++) { const q = (now * 0.45 + n / 4) % 1; g.beginPath(); for (let a = -1; a <= 1.01; a += 0.125) { const r = 14 + q * 74 + (Math.round((a + 1) * 8) % 2 ? 4 : -4); g.lineTo(x + Math.cos(Math.PI + a) * r, y + Math.sin(Math.PI + a) * r); } ink(RED, (1 - q) * (1 - m * 2), 1.5); } }
      // 先是一团影，再散开，一排一排，像军队那么多
      for (let r = 5; r >= 0; r--) for (let n = 0; n < 13; n++) { const id = r * 13 + n, q = ramp(m * 5, r * 0.5 + RND[id][0] * 0.6, r * 0.5 + 1.2 + RND[id][0] * 0.6), tx = 132 + n * 23 + (r % 2) * 11, ty = 176 - r * 25; if (m < 0.02 ? id < 7 : q > 0.01 || id < 7) shade(lerp(x + 12 + (id % 3) * 13, tx, q), lerp(y - 26 - (id % 7) * 7, ty, q), lerp(13, 8.6 - r * 0.5, q), 0.95, now, id); }
    },
    pit({ s, now }) {
      day(0.25); hills(136, L, R, 0.7); g.fillStyle = '#33292e'; g.fillRect(L, 142, R - L, 500); seg(L, 142, R, 142, EARTH, 0.9, 1.3); const x = 214, y = 222; for (let n = 0; n < 9; n++) { const q = 1 - n * 0.095; ell(x, y + n * 5, 142 * q, 46 * q); fill(`rgb(${lerp(52, 2, n / 8)},${lerp(24, 2, n / 8)},${lerp(30, 5, n / 8)})`); ink(n ? RED : EARTH, n ? 0.6 - n * 0.06 : 1, n ? 1 : 2); } for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU; seg(x + Math.cos(a) * 142, y + Math.sin(a) * 46, x + Math.cos(a) * 78, y + 26 + Math.sin(a) * 24, '20,8,14', 0.8, 1.4); }
      gold(42, 172, 1, 8); rings(42, 172, 1, GOLD, 3, 16, now); const k = ramp(s, 0.4, 4); // 一群影挤在坑边，往外退，朝着他央求
      for (let n = 0; n < 17; n++) { const a = Math.PI * (1.13 + (n / 16) * 0.86), q = 1.12 + k * 0.16 + (n % 3) * 0.09, sx = x + Math.cos(a) * 142 * q, sy = y - 8 + Math.sin(a) * 46 * q * 1.12; shade(sx, sy, 10, 0.95, now, n); } for (let n = 0; n < 3; n++) say(96 + n * 6, 176 + n * 8, Math.PI + 0.1, now + n * 0.4, 0.8 * k, RED, 28);
    },
    flee({ s, now }) {
      day(0.4); far(150, 0.9); ground(156, '#1a2340'); grass(178, 88, now); town(346, 166, 0.52, 1, now); house(44, 174, 0.5, now); house(-70, 180, 0.5, now); shape([[106, 158], [140, 150, 152, 122], [160, 100, 184, 98], [208, 92, 224, 104], [240, 128, 256, 136], [272, 150, 290, 158]]); g.closePath(); fill('#2a2c44'); ink(GOLD, 0.8, 1.3); for (let n = 0; n < 14; n++) { const [a, b, c] = RND[n + 40]; seg(150 + a * 90, 118 + b * 36, 158 + a * 90 + c * 8, 114 + b * 36, PALE, 0.4, 0.9); } const A = curve([204, 262], [214, 206], [290, 226], [342, 170]), C = curve([194, 262], [186, 210], [120, 230], [52, 180]); road(A, 20, 6); road(C, 20, 6);
      for (let n = 0; n < 3; n++) { const t = ramp(s, 0.2 + n * 0.4, 6 + n * 0.4) * (0.86 - n * 0.13), [x, y] = A(t); if (!n) prints(A, t, LAMP, 0.9); folk(x, y - 4 - Math.abs(Math.sin(s * 8 + n)) * 3, 1, 4.2); if (n < 1) say(x, y - 4, -0.5, now, 1, LAMP, 30); const [u, v] = C(t); if (!n) prints(C, t, LAMP, 0.9); if (n < 2) folk(u, v - 4 - Math.abs(Math.sin(s * 8 + n + 1)) * 3, 1, 4.2); if (n < 1) say(u, v - 4, Math.PI + 0.5, now, 1, LAMP, 30); }
      for (const [a, b, r] of [[176, 254, 0.5], [230, 258, -0.7]]) at(a, b, r, () => { seg(0, 14, 0, -20, GRAIN, 1, 2.2); g.beginPath(); g.arc(5, -20, 5, Math.PI, TAU); ink(GRAIN, 1, 2.2); }); // 丢下的赶猪杖
    },
    clothed({ s, now }) {
      day(0.55); hills(166, L, R, 0.8); g.fillStyle = '#33292e'; g.fillRect(L, 174, R - L, 500); seg(L, 174, R, 174, EARTH, 0.9, 1.3); const k = ramp(s, 0.4, 3), x = 172, y = 220; gold(110, 198, 1, 9); rings(110, 198, 1, GOLD, 3, 17, now); haze(140, 212, 130, 60, 0.8);
      // 他坐着，长布盖在身上，光是稳的；断了的链子扔在一边
      light(x, y - 4, 8, MAN, 1); ring(x, y - 4, 15, MAN, 0.8, 1.2); shape([[x - 42, y + 30], [x - 40, y + 14, x - 14, y + 12], [x - 6, y + 2, x + 6, y + 9], [x + 22, y + 8, x + 34, y + 18], [x + 52, y + 20, x + 60, y + 31], [x + 10, y + 38, x - 42, y + 30]]); g.closePath(); const was = g.globalAlpha; g.globalAlpha = was * k; fill('#6d6488'); ink(LAMP, 1, 1.5); for (const [a, b, c, d, e, f] of [[-30, 20, -10, 14, 2, 26], [-10, 13, 14, 16, 22, 30], [8, 10, 30, 18, 44, 28], [-38, 27, -14, 24, -4, 32]]) { g.beginPath(); g.moveTo(x + a, y + b); g.quadraticCurveTo(x + c, y + d, x + e, y + f); ink(LAMP, 0.5, 1); }; g.globalAlpha = was; chain(56, 258, 104, 262, 5, 6, 0.9); at(116, 262, 0.4, () => { g.beginPath(); g.arc(0, 0, 7, 0.5, 5.4); ink('190,200,224', 1, 3); });
      const b = ramp(s, 2.4, 5); for (let n = 0; n < 30; n++) { const [u, v, w] = DISC[n], q = Math.sin(now * 7 + n) * 0.8 * b; folk(316 + u * 52 + b * 14 + q, 214 + v * 36, 0.95, 3 + w); } for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(330, 214, 74 + n * 7, Math.PI * 0.86, Math.PI * 1.14); ink(LAMP, 0.6 * b * (1 - n * 0.28), 1.2); }
    },
    home({ s, now }) {
      day(0.6); far(146, 0.9); ground(152, '#1c2542'); grass(166, 60, now); pool(238, now, '#1d3660', 0.4); { path([[L, 238], [R, 238]]); ink(EARTH, 1, 2); } const P = curve([152, 230], [210, 226], [230, 176], [328, 172]); road(P, 18, 7); house(344, 176, 0.72, now); for (const x of [276, 402]) house(x, 166, 0.36, now); boat(70, 252, 0.72, Math.sin(now * 0.9) * 0.02, { sail: 0, people: () => { twelve(-4, -24, 48, 7, 1, 3.4); gold(-52, -36, 1, 7.6); } });
      const [bx, by] = [32, 226], t = ramp(s, 2, 7) * 0.66, [x, y] = P(t); for (let n = 0; n < 20; n++) { const q = n / 19, [a, b] = P(q); if (q < ramp(s, 0.8, 3.4)) haze(a, b, lerp(24, 10, q), 8, 0.8); } say(bx + 10, by, -0.25, now, 1, GOLD, 66); prints(P, t, MAN, 1); light(x, y - 6, 6.4, MAN, 1); rings(x, y - 6, 0.7, MAN, 2, 12, now);
    },
    tell({ s, now }) {
      day(0.35); ground(182, '#1b2342'); const w = ramp(s, 0.4, 5.6); [[-250, 0.8], [-90, 0.95], [40, 0.8], [150, 0.62], [262, 0.66], [372, 0.85], [520, 0.95], [680, 0.8]].forEach(([x, k]) => { const q = lerp(0.1, 1, cl(w * 2 - Math.abs(x - 200) / 300)); house(x, 186, k, now, { lit: q, open: q }); }); road((q) => [lerp(-440, 840, q), 226], 50, 50); const x = lerp(120, 200, ramp(s, 0, 3)), y = 216; light(x, y, 8, MAN, 1); waves(x, y, now, 1, 230, MAN, 5); ring(x, y, 14, GOLD, 0.9, 1.3); for (let n = 0; n < 32; n++) { const [u, v, q] = DISC[n], fx = 200 + u * 190, fy = 222 + v * 30; if (Math.hypot(fx - x, (fy - y) * 1.5) < 30) continue; const h = ramp(s, 1 + Math.abs(u) * 3, 2 + Math.abs(u) * 3); folk(lerp(fx, lerp(fx, x, 0.14), h), fy, 0.6 + 0.4 * h, 2.6 + h * 1.2, h > 0.6 && q > 0.45 ? GOLD : LAMP); }
    },
    greet({ s, now }) {
      day(0.6); hills(168, L, R, 0.8); pool(172, now, '#1d3660', 0.45); const k = ramp(s, 0, 3.6), x = lerp(330, 236, k); boat(x, 210, 0.95, Math.sin(now) * 0.02, { sail: 1 - k * 0.8, people: () => { twelve(10, -23, 42, 8, 1, 3.4); gold(-54, -34, 1, 8); rings(-54, -34, 0.8, GOLD, 2, 14, now); } });
      path([[L, 206], [10, 210], [80, 224], [130, 246], [230, 258], [400, 262], [R, 256], [R, 700], [L, 700]]); g.closePath(); fill('#3a3238'); ink(EARTH, 1, 1.5); house(-14, 214, 0.8, now); for (let n = 0; n < 62; n++) { const [a, b, c] = RND[n + 20], u = n / 61, sx = lerp(-60, 400, u), sy = (sx < 130 ? lerp(218, 248, cl((sx + 20) / 150)) : 262) + 6 + b * 17; folk(sx, sy - Math.abs(Math.sin(now * 3.4 + n * 1.7)) * 6 * k, 1, 2.6 + c); } waves(150, 256, now, 0.7 * k, 90, LAMP, 3);
    },
    jairus({ s, now }) {
      day(0.5); far(166, 0.8); ground(172, '#1a2340'); // 会堂：一间平顶的石头大屋，前面四根石柱
      g.beginPath(); g.rect(212, 82, 330, 96); fill('#1b2748'); ink(PALE, 0.95, 1.5); for (let y = 92, m = 0; y < 178; y += 10, m++) { seg(212, y, 542, y, PALE, 0.17, 0.6); for (let x = 212 + (m % 2) * 13; x < 542; x += 26) seg(x, y, x, y + 10, PALE, 0.13, 0.6); } seg(204, 80, 550, 80, GOLD, 1, 4); g.beginPath(); g.rect(262, 112, 40, 66); fill('rgba(240,196,118,0.85)'); ink(GOLD, 1, 1.6); seg(254, 111, 310, 111, EARTH, 1, 4); for (const x of [230, 328, 380, 432, 484]) { g.beginPath(); g.rect(x - 6, 94, 12, 84); fill('#2c3a62'); ink(LAMP, 0.95, 1.2); seg(x - 10, 93, x + 10, 93, LAMP, 1, 4); seg(x - 9, 178, x + 9, 178, LAMP, 1, 4); }
      const k = ramp(s, 0, 2.6), d = ramp(s, 2.4, 3.8), x = lerp(280, 170, k), y = lerp(lerp(186, 212, k), 236, d); crowd(150, 222, 146, 34, 56, now, { a: 0.8, skip: (a, b) => Math.hypot((a - 144) / 1.5, b - 222) < 32 || (a > 160 && Math.abs(b - lerp(236, 190, (a - 170) / 110)) < 8) }); gold(128, 214, 1, 8); rings(128, 214, 0.9, GOLD, 3, 15, now); haze(x, y, 40, 26, 0.9, TEAL); light(x, y, 6.8, TEAL, 1); if (d > 0.5) { say(x - 4, y - 4, Math.PI * 1.12, now, d, TEAL, 32); ell(x, y + 8, 17, 4); ink(TEAL, 0.8, 1.2); }
    },
    bed({ s, now }) {
      room(196, { door: [46, 92, 104, 0.15] }); g.fillStyle = 'rgba(5,8,18,0.4)'; g.fillRect(L, -400, R - L, 1100); cot(214, 214, 66); const k = ramp(s, 1, 6), b = lerp(0.95, 0.3, k) * (0.82 + 0.18 * Math.sin(now * 6) * Math.sin(now * 2.3)); haze(206, 194, 90 * b, 60 * b, 0.9, CHILD); light(206, 194, lerp(6, 4, k), CHILD, b); for (let n = 0; n < 3; n++) { const q = 1 - ((now * 0.2 + n / 3) % 1); ring(206, 194, 6 + q * 22, CHILD, 0.6 * (1 - q) * k, 1); }
      light(292, 224, 6.4, PEACH, 1); g.beginPath(); g.moveTo(286, 221); g.quadraticCurveTo(262, 196, 220, 194); ink(PEACH, 0.8, 1.4); light(120, 226, 4, LAMP, 0.7); seg(334, 180, 334, 222, EARTH, 1, 5); seg(320, 180, 348, 180, EARTH, 1, 3); seg(322, 223, 346, 223, EARTH, 1, 4); oil(332, 178, 1.3, now, lerp(0.9, 0.35, k)); jar(368, 222, 34, 0.9);
    },
    spent({ s, now }) {
      room(190, { bright: 0.8 }); g.fillStyle = 'rgba(5,8,18,0.3)'; g.fillRect(L, -400, R - L, 1100); // 墙上刻的十二道：十二年
      for (let n = 0; n < 12; n++) { const q = ramp(s, 0.2 + n * 0.22, 0.6 + n * 0.22), x = 76 + n * 15 + Math.floor(n / 4) * 14; seg(x, 72, x + 2, 72 + 34 * q, LAMP, q, 2.6); } const k = ramp(s, 1.4, 6), x = 110, y = 208;
      // 一根止不住的红线
      { g.beginPath(); g.moveTo(x, y + 6); for (let t = 0; t <= 1.001; t += 0.02) g.lineTo(x + Math.sin(t * 14) * 15 * t - t * 66 * k, y + 8 + t * 44); ink('214,70,70', 1, 2); } light(x, y, 6.6, PEACH, lerp(1, 0.6, k)); purse(150, 250, 1.1, 1 - k * 0.96); const T = [[244, 214], [296, 226], [350, 214]]; T.forEach(([a, b], n) => { light(a, b - 14, 4.8, LAMP, 1); g.beginPath(); g.rect(a - 21, b + 8, 42, 4); fill('#5a4230'); ink(EARTH, 1, 1.1); seg(a - 17, b + 12, a - 17, b + 26, EARTH, 1, 2); seg(a + 17, b + 12, a + 17, b + 26, EARTH, 1, 2); jar(a - 12, b + 8, 19, 1); cup(a + 3, b + 7, 1.2); for (let m = 0; m < 3; m++) { g.beginPath(); g.moveTo(a + 14, b + 7); g.quadraticCurveTo(a + 14 + (m - 1) * 3, b, a + 14 + (m - 1) * 7, b - 6); ink(LEAF, 1, 1.4); } });
      for (let n = 0; n < 15; n++) { const t = cl((s - 1.2 - n * 0.24) / 1.6), [a, b] = T[n % 3], tx = a - 20 + (Math.floor(n / 3) % 5) * 10, ty = b + 34 + (Math.floor(n / 3) % 2) * 3; if (t > 0) coin(lerp(154, tx, t), lerp(236, ty, t) - Math.sin(Math.PI * t) * 48, 5.4, 0.5, 1, GOLD); }
    },
    fringe({ s, now }) {
      day(0.35); ground(226, '#1a2340'); crowd(40, 212, 80, 30, 26, now, { a: 0.6 }); crowd(390, 196, 74, 40, 26, now, { a: 0.6, off: 40 }); haze(176, 10, 230, 230, 0.9);
      // 衣服的下摆，占了大半个画面；角上垂着穗子
      const w = Math.sin(now * 0.8) * 2, C = () => { shape([[84, -90], [70, 60, 56 + w, 176], [92, 188, 128, 178], [168, 172, 200, 186], [232, 194, 264 + w, 178], [258, 60, 240, -90]]); g.closePath(); }; C(); fill('#8a7a5c'); ink('255,232,180', 1, 2); g.save(); C(); g.clip(); for (const [a, b] of [[100, 86], [128, 118], [160, 158], [190, 196], [216, 232]]) { g.beginPath(); g.moveTo(a + 12, -90); g.quadraticCurveTo(a, 60, b, 190); ink('70,56,40', 0.8, 2); g.beginPath(); g.moveTo(a + 16, -90); g.quadraticCurveTo(a + 5, 60, b + 6, 190); ink('255,240,200', 0.35, 1); } for (const [d, c, q] of [[18, '138,78,58', 5], [28, '255,226,158', 1.6]]) { shape([[50 + w, 176 - d], [92, 188 - d, 128, 178 - d], [168, 172 - d, 200, 186 - d], [232, 194 - d, 268 + w, 178 - d]]); ink(c, 1, q); } g.restore();
      const k = ramp(s, 0.6, 2.8), f = ramp(s, 3, 5.4), tx = 262 + w; for (let n = -3; n <= 3; n++) seg(57 + w, 178, 57 + w + n * 2.2, 222, '240,232,214', 0.9, 1.7); for (let n = 0; n < 4; n++) seg(53 + w, 182 + n * 5, 61 + w, 182 + n * 5, '240,232,214', 1, 3); for (const [c, e] of [['240,232,214', -7], ['240,232,214', -2.5], ['92,126,206', 2], ['240,232,214', 6.5]]) { g.beginPath(); g.moveTo(tx, 178); g.lineTo(tx, 200); g.quadraticCurveTo(tx + e * 0.8, 212, tx + e + Math.sin(now * 1.1 + e) * 1.2, 230); ink(c, 1, 2.2); } for (let n = 0; n < 4; n++) seg(tx - 3.4, 182 + n * 5, tx + 3.4, 182 + n * 5, '240,232,214', 1, 3);
      const x = lerp(392, tx + 19, k), y = lerp(256, 230, k); // 红线到这里断了
      { g.beginPath(); g.moveTo(x + 5 + f * 26, y + 7 + f * 9); for (let t = f * 0.4; t <= 1.001; t += 0.04) g.lineTo(x + 6 + t * 80, y + 6 + t * 26 + Math.sin(t * 11) * 4); ink('214,70,70', 1 - f * 0.6, 2); } haze(tx + 8, 216, 80 * f, 60 * f, f); for (let n = 0; n < 12; n++) { const q = (now * 0.5 + n / 12) % 1; light(tx + Math.sin(q * 8 + n) * 5 + q * q * 17, lerp(90, y, q), 1.9, GOLD, f * Math.sin(Math.PI * Math.min(1, q + 0.1))); } light(x, y, lerp(6, 8.6, f), PEACH, 1); if (f > 0.05) for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU; seg(x + Math.cos(a) * 14, y + Math.sin(a) * 14, x + Math.cos(a) * (14 + 12 * f), y + Math.sin(a) * (14 + 12 * f), GOLD, f, 1.5); }
    },
    press({ s, now, p }) {
      day(0.45); for (const e of [-1, 1]) for (let n = 0; n < 5; n++) house(200 + e * (150 + n * 128), 168 + n * 7, 0.92 + n * 0.12, now); ground(178, '#1b2342'); const x = 196, y = 214, o = p.open; if (o < 0.01 || o > 0) for (let n = 0; n < 118; n++) { const [u, v, w] = DISC[n]; let fx = x + u * 176, fy = y + 6 + v * 46; const d = Math.hypot((fx - x) / 1.5, fy - y), min = lerp(11, 21, p.stop) + o * 21; if (d < min) { const q = min / Math.max(3, d); fx = x + (fx - x) * q; fy = y + (fy - y) * q; } folk(fx, fy, 0.95 - 0.25 * p.stop, 2.9 + w * 0.8); }
      gold(x, y, 1, 7.4); light(x - 38, y - 4, 4.8, SEEK, 1); light(x + 6, y - 32, 5.4, TEAL, 1); rings(x, y, 1, GOLD, 2, 12, now); if (p.line < 0.5 && o < 0.5) waves(x, y, now, p.stop, 190, GOLD, 4);
      const wx = lerp(300, x + 26, o) + (o > 0.5 ? Math.sin(now * 17) * 1.2 : 0), wy = lerp(238, y + 18, o); if (p.line > 0.01 && o < 0.9) { g.globalAlpha = 1 - o; g.beginPath(); for (let q = 0; q <= p.line; q += 0.02) g.lineTo(lerp(x + 8, wx, q), lerp(y, wy, q) - Math.sin(q * 3.1) * 16); ink('90,60,30', 0.9, 6); g.beginPath(); for (let q = 0; q <= p.line; q += 0.02) g.lineTo(lerp(x + 8, wx, q), lerp(y, wy, q) - Math.sin(q * 3.1) * 16); ink('255,226,158', 1, 2.8); for (let n = 0; n < 5; n++) { const q = (now * 0.35 + n / 5) % 1; if (q < p.line) light(lerp(x + 8, wx, q), lerp(y, wy, q) - Math.sin(q * 3.1) * 16, 2.6, GOLD, 1); } g.globalAlpha = 1; }
      if (p.line > 0.3 || o > 0) { const a = Math.max(ramp(p.line, 0.6, 1), o); haze(wx, wy, 34, 26, a, PEACH); light(wx, wy, 6.6, PEACH, a); if (o < 0.5) rings(wx, wy, a, PEACH, 2, 12, now); else { ell(wx, wy + 8, 16, 4); ink(PEACH, 0.9, 1.3); for (let n = 0; n < 2; n++) ring(wx, wy, 11 + n * 4 + Math.sin(now * 15 + n) * 1.2, PEACH, 0.7, 1); } }
    },
    peace({ s, now }) {
      day(0.8); far(150, 0.9); ground(156, '#1e2744'); grass(176, 80, now); const P = curve([96, 236], [210, 262], [240, 186], [376, 164]); road(P, 30, 6); town(-120, 168, 0.6, 1, now); house(382, 166, 0.5, now); crowd(24, 218, 66, 34, 34, now, { a: 0.8 }); gold(96, 214, 1, 8); rings(96, 214, 0.9, GOLD, 3, 15, now); say(96, 214, 0, now, 1, GOLD, 60);
      const t = ramp(s, 0.4, 7) * 0.6, [x, y] = P(t); prints(P, t, PEACH, 1); haze(x, y - 8, 90, 60, 1, PEACH); light(x, y - 8, 8, PEACH, 1); rings(x, y - 8, 1, GOLD, 3, 15, now); { const pts = []; for (let q = 0; q < 1.01; q += 0.1) pts.push([128 + q * 34, 262 + Math.sin(q * 9) * 4]); path(pts); ink('150,60,64', 0.8, 1.8); } // 断了的红线留在后头
    },
    news({ s, now, p }) {
      day(0.32); far(148, 0.9); ground(154, '#182040'); const P = curve([92, 238], [200, 262], [220, 186], [322, 172]); road(P, 28, 9); const t = p.trust; g.save(); house(330, 178, 0.95, now, { lit: t > 0.01 ? 0.12 : 1 - 0.88 * ramp(s, 0.6, 1.6), open: t > 0.01 ? 0.12 : 1 - 0.88 * ramp(s, 0.6, 1.6) }); g.restore(); crowd(16, 226, 62, 30, 26, now, { a: 0.6 }); gold(84, 212, 1, 8); rings(84, 212, 0.9, GOLD, 3, 15, now);
      const k = ramp(s, 1.2, 4.4), q0 = t > 0.01 ? 1 : k, [mx, my] = P(lerp(0.96, 0.17, q0)); ring(345, 108, 6.4, CHILD, t > 0.01 ? 0.7 : ramp(s, 1.4, 2.4) * 0.9, 1.4); // 窗里的灯灭了，只剩一圈
      if (t < 0.6) { prints((q) => P(lerp(0.96, 0.17, q)), q0, PALE, 0.8, 0.05); } folk(mx + 14, my - 6, 1 - t * 0.5, 4.6); if (q0 > 0.95 && t < 0.3) say(mx + 12, my - 6, Math.PI, now, 1, LAMP, 26);
      const tx = 116, ty = 222; light(tx, ty, 6.6, TEAL, t > 0.01 ? lerp(0.45, 1, t) : 1 - 0.55 * ramp(s, 4.4, 6)); if (t > 0.01) { for (let n = 0; n < 26; n++) { const q = n / 25, [a, b] = P(lerp(0.08, 0.98, q)); if (q < ramp(s, 0.6, 4.4)) { haze(a, b, lerp(30, 12, q), lerp(13, 6, q), 0.9); if (n % 2) light(a, b, 1.6, GOLD, 0.9); } } say(84, 212, 0.25, now, t, GOLD, 34); ring(tx, ty, 13, GOLD, t, 1.4); }
    },
    enter({ s, now }) {
      sky(0.8); ground(206, '#141c36'); const X = 176; g.fillStyle = '#1b2748'; g.fillRect(X, 26, 800, 182); for (let y = 38, m = 0; y < 206; y += 14, m++) { seg(X, y, R, y, PALE, 0.18, 0.6); for (let x = X + (m % 2) * 16; x < R; x += 32) seg(x, y, x, y + 14, PALE, 0.15, 0.6); } seg(X - 8, 26, R, 26, GOLD, 1, 3); seg(X, 26, X, 208, PALE, 1, 1.6); g.beginPath(); g.rect(226, 76, 116, 131); { const q = g.createLinearGradient(0, 76, 0, 207); q.addColorStop(0, '#4a3a34'); q.addColorStop(1, '#a87c4c'); fill(q); } ink(GOLD, 1, 2.4); seg(214, 75, 354, 75, EARTH, 1, 7);
      const k = (n) => ramp(s, 0.4 + n * 0.55, 3 + n * 0.55), T = [[284, 158, GOLD, 8], [254, 172, SEEK, 5.4], [272, 184, SEEK, 5.4], [262, 196, LAMP, 5.4], [304, 178, TEAL, 6.2], [322, 184, PEACH, 5.8]]; T.forEach(([a, b, c, r], n) => light(lerp(96 + (n % 3) * 14, a, k(n)), lerp(232 + (n % 2) * 12, b, k(n)), r, c, 1)); rings(T[0][0] * k(0) + 96 * (1 - k(0)), lerp(232, 158, k(0)), 0.9, GOLD, 2, 14, now);
      const b = ramp(s, 3, 5.6); crowd(76, 240, 92, 24, 40, now, { a: 1 - 0.35 * b }); seg(214, 214, 354, 214, GOLD, b, 2.4); for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(284, 158, 92 + n * 6, Math.PI * 0.62, Math.PI * 0.86); ink(GOLD, 0.6 * b * (1 - n * 0.3), 1.3); }
    },
    mourn({ s, now, p }) {
      room(190, { door: [38, 88, 92, 0.12] }); g.fillStyle = 'rgba(5,8,18,0.34)'; g.fillRect(L, -400, R - L, 1100); cot(222, 206, 62); ring(214, 186, 7, CHILD, 0.95, 1.6); ring(214, 186, 13, CHILD, 0.35, 1); const l = p.laugh, k = ramp(s, 0, 2.4); const M = [[142, 200], [158, 224], [186, 240], [222, 246], [258, 242], [288, 226], [306, 204], [334, 216], [326, 238], [120, 230]]; M.forEach(([a, b], n) => { const q = Math.abs(Math.sin(now * (l > 0.5 ? 7 : 2.4) + n)) * (l > 0.5 ? 4 : 2); light(a, b - q, 4.4, LAMP, 0.95); if (l < 0.6) for (let m = 0; m < 3; m++) { const e = (now * 0.5 + m / 3 + n * 0.17) % 1; drop(a + (m - 1) * 6, b + 6 + e * 17, 1.8, (1 - e) * (1 - l)); } if (l < 0.5) for (let m = 0; m < 2; m++) { g.beginPath(); g.arc(a, b, 8 + m * 4 + q, Math.PI * 1.2, Math.PI * 1.8); ink(PALE, 0.6 * (1 - l * 2), 1.1); } });
      const gx = l > 0.01 ? 96 : lerp(60, 96, k), gy = 208; gold(gx, gy, 1, 8); haze(gx, gy, 80, 60, 0.7); rings(gx, gy, 0.9, GOLD, 2, 15, now); if (l > 0.02) M.forEach(([a, b], n) => { if (n % 2) return; const t = Math.atan2(gy - b, gx - a), q0 = (now * 0.5 + n * 0.13) % 1; for (const q of [q0, (q0 + 0.5) % 1]) { const cx = lerp(a, gx + 22, q), cy = lerp(b, gy, q); g.beginPath(); for (let e = -4; e <= 4; e++) g.lineTo(cx - Math.sin(t) * e * 2.4 + (e % 2 ? 4 : -2) * Math.cos(t), cy + Math.cos(t) * e * 2.4 + (e % 2 ? 4 : -2) * Math.sin(t)); ink(RED, l * Math.sin(Math.PI * q), 1.5); } });
    },
    rise({ s, now, p }) {
      const u = p.up, k = u > 0.01 ? 1 : ramp(s, 1.8, 5); room(190, { door: [38, 88, 92, 0.1], bright: 1 + k * 0.6 }); g.fillStyle = `rgba(5,8,18,${0.3 * (1 - k)})`; g.fillRect(L, -400, R - L, 1100); cot(222, 206, 62); const cx = lerp(214, 262, u), cy = lerp(186, 220, u) - Math.sin(Math.PI * u) * 34, gx = 172, gy = 196; haze(cx, cy, 130 * k, 90 * k, k); if (u < 0.5) { for (let n = 0; n < 2; n++) { g.beginPath(); g.moveTo(gx + 4, gy - n * 3); g.quadraticCurveTo(lerp(gx, cx, 0.5), gy - 24 - n * 5, cx - 4, cy - n * 3); ink(GOLD, (1 - u * 2) * (0.95 - n * 0.35), 2); } say(gx, gy, -0.25, now, 1 - k, GOLD, 34); }
      ring(cx, cy, 9, CHILD, 1 - k * 0.6, 1.5); light(cx, cy, 8 * Math.max(0.05, k), CHILD, k); if (k > 0.05) for (let n = 0; n < 14; n++) { const a = (n / 14) * TAU; seg(cx + Math.cos(a) * 14, cy + Math.sin(a) * 14, cx + Math.cos(a) * lerp(14, n % 2 ? 23 : 31, k), cy + Math.sin(a) * lerp(14, n % 2 ? 23 : 31, k), CHILD, k, 1.5); } gold(gx, gy, 1, 8.4); rings(gx, gy, 0.9, GOLD, 2, 15, now);
      light(306, 200, 6.4, TEAL, 1); light(330, 212, 6, PEACH, 1); for (const [a, b, c] of [[120, 214, SEEK], [134, 230, SEEK], [106, 232, LAMP]]) light(a, b, 5, c, 1); if (u > 0.05) { const was = g.globalAlpha, q = ramp(s, 1.8, 4); g.globalAlpha = was * q; table(232, 252, 40, 1, 0); for (const [a, b] of [[214, 250], [232, 253], [224, 246]]) loaf(a, b, 9); cup(252, 254, 1.7); g.globalAlpha = was; }
    },
    shut({ s, now }) {
      sky(1); ground(206, '#141c36'); const k = ramp(s, 0.6, 3.4); g.fillStyle = '#1b2748'; g.fillRect(72, 62, 270, 146); for (let n = 0; n < 60; n++) { const [p, q, c] = RND[n + 60], x = 78 + p * 238, y = 72 + q * 126; g.beginPath(); g.roundRect(x, y, 14 + c * 10, 9, 3.5); ink(PALE, 0.26, 0.8); } g.beginPath(); g.rect(72, 62, 270, 146); ink(PALE, 1, 1.6); seg(62, 62, 352, 62, EARTH, 1, 6); for (let n = 0; n < 9; n++) { ell(88 + n * 30, 69, 4.5, 4.5); fill('#3a2f28'); ink(EARTH, 1, 1); } house(-60, 206, 0.9, now, { lit: 0.3, open: 0.1 }); house(480, 206, 0.9, now, { lit: 0.3, open: 0.1 });
      const a = 164, b = 250; haze(207, 150, 120, 90, 0.9); g.beginPath(); g.rect(a, 92, b - a, 115); fill('#f0c47a'); for (const [x, y, c, r] of [[186, 172, CHILD, 6], [204, 160, GOLD, 7], [222, 176, TEAL, 6], [236, 170, PEACH, 5.6]]) light(x, y, r, c, 1); // 门合上，里面的光只剩一道缝
      const w = (b - a) * lerp(0.06, 0.95, k); g.beginPath(); g.rect(a, 92, w, 115); fill('#4a3626'); ink(EARTH, 1, 1.4); for (let n = 1; n < 5; n++) seg(a + (w * n) / 5, 93, a + (w * n) / 5, 206, EARTH, 0.5, 0.9); for (const y of [112, 186]) seg(a, y, a + w, y, EARTH, 0.9, 3); g.beginPath(); g.rect(a, 92, b - a, 115); ink(GOLD, 1, 2.2); seg(a - 10, 91, b + 10, 91, EARTH, 1, 6);
      crowd(60, 238, 70, 20, 20, now, { a: 0.8 }); crowd(346, 238, 70, 20, 20, now, { a: 0.8, off: 60 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
