// 《路加福音》第 15 章故事版的画面：三个「丢了又找着了」的故事。
// 光的说法：耶稣 = 金，来听他的税吏和罪人 = 蓝白，法利赛人和文士 = 淡紫。
// 故事里：丢了的那一个（羊、银币、小儿子）= 金；去找的那一个（牧人、女人、父亲）= 橙；大儿子 = 青；仆人、邻居、朋友 = 蓝白。
// 上帝与天使只画成光，没有样子。经文没写的不写：大儿子最后进没进屋，画面停在门口的光照到他脚边。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props } from './genesis-kit.js';

const SEEK = '236,158,96', ELDER = '150,206,196', PHAR = '192,166,232', GRAIN = '222,190,112', RED = '226,120,92';

export const BEATS = [
  { at: '都挨近耶稣', set: 'talk', dur: 5, p: { near: 1 } },
  { at: '纷纷埋怨', set: 'talk', dur: 5.5, p: { near: 1, table: 1, ph: 1 } },
  { at: '你们当中谁有一百只羊', set: 'flock', dur: 7.5, p: {} },
  { at: '把羊扛在肩上', set: 'carry', dur: 6, p: {} },
  { at: '丢了的那只羊找着了', set: 'home', dur: 6, p: {} },
  { at: '天上为他的欢喜', set: 'heaven', dur: 7, p: {} },
  { at: '哪个女人有十个银币', set: 'room', dur: 7.5, p: { found: 0 }, sweep: 1 },
  { at: '我丢的那个银币找着了', set: 'room', dur: 6, p: { found: 1 } },
  { at: '上帝的天使面前', set: 'angels', dur: 6, p: {} },
  { at: '有一个人有两个儿子', set: 'share', dur: 6.5, p: { split: 1 } },
  { at: '出门到很远的地方去了', set: 'leave', dur: 6.5, p: {} },
  { at: '把财产挥霍掉了', set: 'city', dur: 7, p: {} },
  { at: '又闹起大饥荒', set: 'famine', dur: 6, p: {} },
  { at: '自己的田里去放猪', set: 'pigs', dur: 6, p: { near: 0 }, hire: 1 },
  { at: '拿猪吃的豆荚来填肚子', set: 'pigs', dur: 6.5, p: { near: 1, z: 1 }, pass: 1 },
  { at: '我父亲有多少雇工', set: 'pigs', dur: 7, p: { near: 1, mem: 1 } },
  { at: '于是他起来', set: 'way', dur: 6.5, p: {} },
  { at: '父亲就看见了他', set: 'back', dur: 6, p: { see: 1 } },
  { at: '父亲跑过去抱住', set: 'back', dur: 6, p: { see: 1, run: 1 } },
  { at: '儿子对他说', set: 'close', dur: 6, p: {} },
  { at: '把最好的袍子拿出来', set: 'gifts', dur: 7, p: {} },
  { at: '那头养肥的小牛牵来', set: 'calf', dur: 7, p: {} },
  { at: '他们就庆祝起来', set: 'feast', dur: 6, p: {} },
  { at: '那时大儿子正在田里', set: 'yard', dur: 7, p: { come: 1 }, ask: 1 },
  { at: '大儿子就生气', set: 'yard', dur: 5, p: { come: 1, mad: 1 } },
  { at: '他父亲出来劝他', set: 'yard', dur: 5.5, p: { come: 1, mad: 0.35, dad: 1 } },
  { at: '我像奴仆一样服事你', set: 'years', dur: 8, p: {} },
  { at: '跟妓女一起把你的产业吃光了', set: 'versus', dur: 7, p: {} },
  { at: '我所有的都是你的', set: 'all', dur: 7, p: {} },
  { at: '可是我们应该庆祝', set: 'door', dur: 8, p: {} },
];
const START = { talk: { near: 0, table: 0, ph: 0 }, flock: {}, carry: {}, home: {}, heaven: {}, room: { found: 0 }, angels: {}, share: { split: 0 }, leave: {}, city: {}, famine: {}, pigs: { z: 0, near: 0, mem: 0 }, way: {}, back: { see: 0, run: 0 }, close: {}, gifts: {}, calf: {}, feast: {}, yard: { come: 0, mad: 0, dad: 0 }, years: {}, versus: {}, all: {}, door: {} };

const RND = (() => { const r = seeded(1507); return Array.from({ length: 220 }, () => [r(), r(), r(), r()]); })();
// 九十九只羊：一只一只撒开，挤了就换个地方；远的先画
const FLOCK = (() => { const r = seeded(99), out = []; for (let gap = 1; out.length < 99; gap *= 0.9985) { const a = r() * TAU, q = Math.sqrt(r()), x = 98 + Math.cos(a) * q * 150, y = 216 + Math.sin(a) * q * 44; if (!out.some((o) => Math.hypot((o[0] - x) / 21, (o[1] - y) / 11) < gap)) out.push([x, y, r() < 0.45 ? -1 : 1, r()]); } return out.sort((a, b) => a[1] - b[1]); })();

const sets = (K) => {
  const { g, at, bale, dawn, ell, fill, hills, ink, jar, light, palm, path, rage, ring, seg, sky } = K;
  const { ground, haze, ox, shape } = props(K);
  const gold = (x, y, a = 1, r = 5) => light(x, y, r, GOLD, a), seek = (x, y, a = 1, r = 5.4) => light(x, y, r, SEEK, a), elder = (x, y, a = 1, r = 5) => light(x, y, r, ELDER, a), folk = (x, y, a = 1, r = 2.8) => light(x, y, r, LAMP, a);
  const rings = (x, y, a = 1, c = GOLD, n = 3, r0 = 11, now = 0) => { for (let m = 0; m < n; m++) ring(x, y, r0 + m * 7 + Math.sin(now * 1.4 + m), c, a * (0.7 - m * (0.55 / n)), 1.1); };
  const day = (k) => { sky(1 - k * 0.8); dawn(k); };
  /** 远山，山脚下往下填实 */
  const far = (y, a = 0.8) => { hills(y, L - 200, R + 200, a); g.fillStyle = '#121c38'; g.fillRect(L, y - 0.5, R - L, 80); };
  const prints = (P, t, c, k = 1, gap = 0.045) => { for (let q = 0, n = 0; q < t - 0.03; q += gap, n++) { const [x, y] = P(q); ell(x, y + (n % 2 ? 2.6 : -1) * k, 2.4 * k, 1.4 * k); fill(`rgba(${c},${lerp(0.3, 0.85, q / Math.max(0.05, t))})`); } };
  const curve = (a, b, c, d) => (t) => { const u = 1 - t, f = (n) => u * u * u * a[n] + 3 * u * u * t * b[n] + 3 * u * t * t * c[n] + t * t * t * d[n]; return [f(0), f(1)]; };
  const tuft = (x, y, h, now, c = '150,206,186', a = 0.6) => { for (const d of [-1, 0, 1]) seg(x, y, x + d * h * 0.45 + Math.sin(now + x) * 0.8, y - h, c, a, 0.8); };
  const grass = (y0, deep, now, c, a) => { for (let n = 0; n < 90; n++) { const [p, q, r] = RND[n]; tuft(L + p * (R - L), y0 + q * deep, 4 + r * 5, now, c, a); } };

  /** 绵羊，头朝 dir，蹄在 y=0。画得省：身子一笔 */
  const lamb = (x, y, k, dir = 1, lost = 0) => at(x, y, 0, () => {
    g.scale(k * dir, k); g.beginPath(); for (const lx of [-11, -6, 7, 12]) { g.moveTo(lx, -12); g.lineTo(lx, 0); } ink(lost ? GOLD : LAMP, 1, 2.6);
    g.beginPath(); for (let n = 0; n < 9; n++) { const a = (n / 9) * TAU, cx = Math.cos(a) * 13, cy = -20 + Math.sin(a) * 7.5; g.moveTo(cx + 6, cy); g.arc(cx, cy, 6, 0, TAU); } ink(lost ? '255,226,158' : '236,242,255', 1, 2.4); fill(lost ? '#e6cf98' : '#a9b8dc'); ell(0, -20, 13, 8); fill(lost ? '#e6cf98' : '#a9b8dc');
    ell(18, -24, 7, 5, 0.35); fill('#33456f'); ink(lost ? GOLD : LAMP, 1, 1.1); ell(12.5, -28, 4.4, 1.9, 2.7); fill('#33456f'); ink(lost ? GOLD : LAMP, 1, 0.9);
    if (k > 0.55) for (const [cx, cy] of [[-9, -23], [-1, -25], [6, -21], [-4, -17], [3, -15]]) { g.beginPath(); g.arc(cx, cy, 3, 0.2, 3.6); ink('90,108,156', 0.7, 0.9); }
  });
  /** 趴在肩上的羊：身子横着往两边微微垂下，四条腿折起来收在肚子底下，不着地。(x, y) 是肚子底下的中间，头朝右 */
  const draped = (x, y, now) => at(x, y, 0, () => {
    const br = Math.sin(now * 1.6) * 0.5, E = '255,226,158', B = []; for (let n = 0; n < 15; n++) { const a = (n / 15) * TAU, u = Math.cos(a) * 36; B.push([u, -13 + Math.sin(a) * (8 + br) + u * u * 0.0065]); } g.beginPath(); for (const [u, v] of B) { g.moveTo(u + 8, v); g.arc(u, v, 8, 0, TAU); } ink('255,240,200', 1, 2.6); fill('#e6cf98'); ell(0, -12, 36, 10); fill('#e6cf98');
    for (const [u, v] of [[-30, -10], [-18, -16], [-5, -12], [8, -18], [21, -12], [-22, -3], [12, -5]]) { g.beginPath(); g.arc(u, v, 4, 0.2, 3.6); ink('120,98,72', 0.7, 1.1); }
    for (const [a, b, c, d] of [[-18, -1, -38, 5], [22, 0, 44, 5]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2, d + 3, c, d); ink('120,98,72', 1, 7.4); g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2, d + 3, c, d); ink(E, 1, 5); seg(c - Math.sign(c), d, c + Math.sign(c) * 3, d - 0.6, '51,69,111', 1, 5.4); } // 收起来的腿
    at(43, -17, 0.28 + br * 0.04, () => { ell(6, 0, 12, 7.6); fill('#33456f'); ink(E, 1, 1.5); ell(-4, -5, 7, 3, 2.6); fill('#33456f'); ink(E, 1, 1.2); ell(9, -2, 1.5, 1.5); fill(`rgb(${GOLD})`); });
  });
  /** 猪，头朝 dir，蹄在 y=0 */
  const pig = (x, y, k, dir, now, eat = 0) => at(x, y, 0, () => {
    g.scale(k * dir, k); const P = '232,176,176'; for (const lx of [-20, -13, 11, 18]) { path([[lx, -12], [lx, 0]]); ink(P, 1, 4.4); path([[lx, -12], [lx, -1.5]]); ink('92,66,84', 1, 2.2); }
    g.beginPath(); for (let q = 0; q < 9; q += 0.4) g.lineTo(-31 - q * 1.1, -24 + Math.sin(q * 1.5) * 3); ink(P, 1, 1.4);
    shape([[-30, -22], [-30, -38, -8, -38], [12, -39, 22, -32], [30, -22, 22, -13], [6, -7, -18, -10], [-30, -12, -30, -22]]); g.closePath(); fill('#5e4558'); ink(P, 1, 1.5); for (let n = 0; n < 7; n++) { const q = -22 + n * 6; seg(q, -36 + Math.abs(n - 3) * 0.6, q - 2, -31, P, 0.4, 0.7); }
    at(19, -25, 0.12 + eat * (0.5 + 0.06 * Math.sin(now * 5)), () => { shape([[-6, -9], [8, -12, 15, -4], [23, -3], [24, 5], [15, 6], [8, 12, -5, 9]]); g.closePath(); fill('#6d5064'); ink(P, 1, 1.4); ell(23.4, 1, 2.2, 4.2); fill('#8a6476'); ink(P, 1, 1); shape([[0, -8], [6, -18, 10, -5]]); g.closePath(); fill('#5e4558'); ink(P, 1, 1.1); ell(12, -2, 1.1, 1.1); fill(`rgba(${GOLD},1)`); });
  });
  /** 小牛：圆肚子，短脸，头朝右 */
  const calf = (x, y, k, now, a = 1, dash = 0) => at(x, y, 0, () => {
    g.scale(k, k); g.globalAlpha = a; for (const lx of [-20, -13, 13, 20]) { path([[lx, -16], [lx + 0.5, 0]]); ink('244,222,176', 1, 5); path([[lx, -16], [lx + 0.5, -2]]); ink('110,82,48', 1, 2.6); }
    g.beginPath(); g.moveTo(-28, -34); g.quadraticCurveTo(-37, -24, -34 + Math.sin(now * 1.6) * 2, -10); ink('244,222,176', 1, 1.6); ell(-34 + Math.sin(now * 1.6) * 2, -8, 2, 3.6); fill('#e3c78e');
    shape([[-28, -34], [-16, -42, 6, -39], [20, -44, 27, -52], [34, -58, 41, -52], [50, -44], [48, -37, 41, -38], [34, -36, 30, -28], [26, -12, 8, -12], [-12, -8, -24, -15], [-33, -22, -28, -34]]); g.closePath(); fill('#8f6c3e'); ink('244,222,176', 1, 1.6);
    for (const [cx, cy, rx, ry] of [[-14, -31, 7, 4.5], [5, -22, 8, 5], [-18, -19, 4, 3]]) { ell(cx, cy, rx, ry, 0.3); fill('rgba(244,222,176,0.55)'); } ell(29, -50, 6, 2.6, 0.5); fill('#8f6c3e'); ink('244,222,176', 1, 1.1); for (const e of [0, 5]) { ell(35 + e, -56, 1.6, 1.4); fill('#e3c78e'); } ell(41, -48, 1.3, 1.3); fill('#1a2442'); ell(48, -41, 1, 0.8); fill('#1a2442');
    g.globalAlpha = 1;
  });
  /** 小山羊：d 从实的到只剩虚线 */
  const kid = (x, y, k, d) => at(x, y, 0, () => {
    g.scale(k, k); const body = () => { shape([[-20, -30], [-6, -35, 10, -31], [15, -40, 19, -46], [27, -50, 34, -40], [33, -36, 27, -36], [22, -30, 18, -22], [12, -15, -4, -17], [-18, -15, -21, -22], [-23, -27, -20, -30]]); g.closePath(); }, legs = () => { g.beginPath(); for (const lx of [-16, -11, 9, 14]) { g.moveTo(lx, -17); g.lineTo(lx, 0); } }, bits = () => { g.beginPath(); g.moveTo(20, -46); g.quadraticCurveTo(17, -55, 11, -56); g.moveTo(24, -47); g.quadraticCurveTo(23, -57, 17, -60); g.moveTo(30, -36); g.lineTo(28, -29); g.moveTo(-20, -30); g.quadraticCurveTo(-26, -34, -25, -39); };
    if (d < 0.99) { g.globalAlpha = 1 - d; legs(); ink(LAMP, 1, 3); body(); fill('#c9d5f2'); ink('240,245,255', 1, 1.5); bits(); ink(GOLD, 1, 1.8); ell(26, -42, 1.2, 1.2); fill('#1a2442'); g.globalAlpha = 1; }
    if (d > 0.02) { g.setLineDash([3, 3.4]); body(); ink(PALE, d, 1.3); legs(); ink(PALE, d * 0.9, 1.2); bits(); ink(PALE, d * 0.9, 1.2); g.setLineDash([]); }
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
    const D = () => { g.beginPath(); g.moveTo(-13, 0); g.lineTo(-13, -28); g.arc(0, -28, 13, Math.PI, TAU); g.lineTo(13, 0); g.closePath(); }; D(); const q = g.createLinearGradient(0, -42, 0, 0); q.addColorStop(0, `rgba(196,140,76,${open})`); q.addColorStop(1, `rgba(246,206,128,${open})`); fill('#070b17'); D(); fill(q); if (dance) for (const [q, m] of [[-8, 5], [1, 9], [7, 4], [-3, 15], [9, 13]]) light(q, -m - Math.abs(Math.sin(now * 3.2 + m)) * 5, 1.9, LAMP, 1); D(); ink(GOLD, 1, 1.6);
  });
  const loaf = (x, y, w = 8) => { ell(x, y + w * 0.12, w, w * 0.48); fill('#7a5430'); ell(x, y, w, w * 0.46); fill('#bf9050'); ink('250,222,168', 1, 1); for (const [u, v, r] of [[-0.45, -0.04, 0.14], [0.08, -0.2, 0.11], [0.42, 0.07, 0.15], [-0.06, 0.17, 0.12]]) { ell(x + u * w, y + v * w, w * r, w * r * 0.55); fill('rgba(112,68,34,0.8)'); } };
  const cup = (x, y, k = 1) => { shape([[x - 4 * k, y - 7 * k], [x - 4 * k, y, x, y], [x + 4 * k, y, x + 4 * k, y - 7 * k]]); g.closePath(); fill('#26345a'); ink(GOLD, 1, 1); };
  /** 矮桌：圆的，上面有饼和杯 */
  const table = (x, y, w, a = 1, food = 1) => { g.save(); g.globalAlpha *= a; for (const e of [-0.7, 0.7]) seg(x + e * w, y, x + e * w, y + w * 0.26, PALE, 0.9, 2); ell(x, y + 3, w, w * 0.27); fill('#141d38'); ell(x, y, w, w * 0.27); fill('#2b3558'); ink(GOLD, 1, 1.4); ell(x, y, w * 0.86, w * 0.21); ink(GOLD, 0.35, 0.7); if (food) { for (const [dx, dy] of [[-0.5, -0.05], [-0.28, 0.06], [0.14, 0.08], [0.46, 0.01], [0.02, -0.09]]) loaf(x + dx * w, y + dy * w, w * 0.13); cup(x + w * 0.3, y - w * 0.05, w / 60); cup(x - w * 0.14, y - w * 0.06, w / 60); } g.restore(); };
  /** 粮袋 */
  const sack = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-9, 0], [-13, -14, -4, -20], [-7, -26], [7, -26], [4, -20], [13, -14, 9, 0], [0, 2, -9, 0]]); g.closePath(); fill('#5a4a30'); ink(GRAIN, 1, 1.2); seg(-5, -20, 5, -20, GOLD, 1, 1.8); for (const e of [-4, 1, 5]) seg(e, -15, e - 1.4, -4, GRAIN, 0.4, 0.7); });
  /** 一叠钱 */
  const stack = (x, y, n, r = 8) => { for (let m = 0; m < n; m++) coin(x, y - m * r * 0.36, r, 0.36, 1, GOLD); };
  /** 钱袋：full 1 鼓着，0 瘪了 */
  const purse = (x, y, k, full) => at(x, y, 0, () => { g.scale(k, k); const h = lerp(7, 22, full), w = lerp(15, 13, full); shape([[-w, 0], [-w * 1.1, -h * 0.7, -4, -h], [-7, -h - 6], [7, -h - 6], [4, -h], [w * 1.1, -h * 0.7, w, 0], [0, 3, -w, 0]]); g.closePath(); fill('#5a4028'); ink('226,176,120', 1, 1.4); seg(-5, -h, 5, -h, GOLD, 1, 1.6); g.beginPath(); g.moveTo(5, -h); g.quadraticCurveTo(14, -h, 15, -h + 9); ink(GOLD, 1, 1.1); });
  /** 路：从近处的 (x0, y0) 到远处的 (x1, y1)，宽到窄 */
  const road = (P, w0, w1, a = 1) => { const A = [], B = []; for (let t = 0; t <= 1.001; t += 0.05) { const [x, y] = P(t), w = lerp(w0, w1, t); A.push([x, y - w * 0.4]); B.push([x, y + w * 0.4]); } path([...A, ...B.reverse()]); g.closePath(); fill(`rgba(70,66,84,${0.75 * a})`); path(A); ink(GOLD, 0.45 * a, 0.9); path(B); ink(GOLD, 0.6 * a, 1); };
  /** 远处的一座城：平地上一排排房子 */
  const town = (x, y, k, lit, now) => at(x, y, 0, () => { g.scale(k, k); for (let row = 2; row >= 0; row--) for (let n = 0; n < 11 - row * 2; n++) { const [a, b, c, d] = RND[row * 13 + n + 20], w = 15 + a * 10, h = 15 + b * 16 + row * 13, q = -96 + row * 17 + n * 17.5; g.beginPath(); g.rect(q, -h, w, h); fill(row ? '#17233f' : '#1b2748'); ink(PALE, 0.8, 1); seg(q - 1, -h, q + w + 1, -h, PALE, 0.95, 1.5); for (const e of [4, 11]) if (e < w - 4) { g.beginPath(); g.rect(q + e, -h + 5, 3.6, 5); fill(lit > 0.02 ? `rgba(${GOLD},${lit * (0.65 + 0.25 * Math.sin(now * 1.4 + c * 20 + e))})` : '#0a1022'); } } });
  /** 一片麦子 */
  const wheat = (x0, x1, y, rows, now, c = GRAIN, a = 0.9) => { g.beginPath(); for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * 4; x < x1; x += 8) { const h = 15 + r * 2, w = Math.sin(now * 1.1 + x * 0.08) * 2, by = y + r * 8; g.moveTo(x, by); g.lineTo(x + w, by - h); for (let n = 0; n < 3; n++) { const q = by - h + n * 3; g.moveTo(x + w - 2.6, q - 2); g.lineTo(x + w, q + 1); g.lineTo(x + w + 2.6, q - 2); } } ink(c, a, 0.95); };

  /** 推近：k 从 0 到 1，把 (x, y) 推到画面的 (X, Y)，放大到 z 倍（paint 收尾时会还原） */
  const near = (k, x, y, z, X = 200, Y = 165) => { const m = lerp(1, z, k); g.translate(lerp(x, X, k), lerp(y, Y, k)); g.scale(m, m); g.translate(-x, -y); };
  return {
    talk({ s, now, p }) {
      day(0.45); far(166); ground(172, '#17203c'); grass(182, 90, now);
      palm(38, 178, 58, 0.9); palm(56, 180, 42, 0.8);
      const x = 188, y = 196; if (p.table > 0.02) table(x, y + 24, 56, p.table);
      for (let n = 0; n < 18; n++) { const [a, b, c, d] = RND[n], t = -0.12 * Math.PI + (n / 17) * Math.PI * 1.24, r = lerp(2.6 + b, 1, cl(p.near * 1.3 - c * 0.3)), fx = x + Math.cos(t) * (74 + a * 16) * r, fy = y + 14 + Math.sin(t) * (30 + b * 8) * lerp(1.15, 1, p.near); folk(fx, fy, 0.95, 2.6 + d); }
      gold(x, y, 1, 6.4); rings(x, y, 1, GOLD, 4, 13, now);
      // 法利赛人和文士：站在一边，几个人凑着嘀咕；话朝着耶稣去
      if (p.ph > 0.01) { const P = [[318, 188], [336, 178], [342, 200], [360, 188], [354, 212]]; P.forEach(([a, b], n) => light(lerp(a + 120, a, p.ph), b, 4, PHAR, p.ph)); for (let n = 0; n < 4; n++) { const q = (now * 0.32 + n / 4) % 1, cx = 308 - q * 34, pts = []; for (let m = -1; m <= 1.01; m += 0.1) pts.push([cx - Math.cos(m * 1.2) * 9 + Math.sin(m * 9) * 1.8, 193 + m * (10 + q * 12)]); path(pts); ink(PHAR, 0.95 * p.ph * Math.sin(Math.PI * q), 1.5); } }
    },
    flock({ s, now }) {
      day(0.42); far(150); ground(156, '#18213c'); for (const [a, b, c] of RND.slice(90, 130)) tuft(L + a * (R - L), 172 + b * 90, 4 + c * 5, now);
      // 荒野：东边一片高低不平的石坡
      const C = [[246, 300], [262, 232], [292, 214], [288, 176], [310, 158], [302, 130], [352, 122], [384, 138], [402, 96], [452, 78], [520, 104], [600, 70], [720, 98], [R + 40, 74], [R + 40, 300]]; path(C); g.closePath(); fill('#222c4a'); ink(GOLD, 0.9, 1.5); g.save(); path(C); g.closePath(); g.clip(); for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n + 60], x = 250 + a * 560, y = 92 + b * 190; path([[x, y], [x + 8 + c * 10, y - 6 - c * 7], [x + 24 + c * 12, y + 2]]); ink(PALE, 0.4, 0.8); } g.restore();
      const go = ramp(s, 0.6, 3), find = ramp(s, 3.4, 7), P = curve([236, 222], [288, 242], [262, 168], [322, 131]);
      for (const [a, b] of [[356, 126], [372, 134]]) for (let n = 0; n < 7; n++) { const t = Math.PI + (n / 6) * Math.PI; seg(a, b, a + Math.cos(t) * 11, b + Math.sin(t) * 13, '150,206,186', 0.8, 1); } // 荆棘
      for (const [x, y, d, u] of FLOCK) lamb(x, y, 0.3 + (y - 172) * 0.0011, d);
      prints(P, go, PALE, 0.7); const [lx, ly] = P(go); haze(lx + 4, ly - 8, 26, 22, 0.8); lamb(lx + 4, ly, 0.62, 1, 1);
      const t = find * 0.86, [sx, sy] = P(t); prints(P, t, SEEK, 1.1); seek(lerp(206, sx, cl(find * 6)), lerp(232, sy - 7, cl(find * 6)), 1, 5.8); if (find > 0.96) rings(sx, sy - 7, (find - 0.96) * 25, SEEK, 2, 10, now);
    },
    carry({ s, now }) {
      day(0.5); const m = s * 13; g.save(); g.translate(-((m * 0.25) % 40) - 0, 0); far(168); g.restore(); ground(174, '#18213c');
      for (const [a, b, c] of RND.slice(0, 80)) { const x = L + ((a * 1240 + 1240 * 3 - m * (0.8 + b * 0.8)) % 1240); tuft(x, 186 + b * 80, 5 + c * 6, now); }
      const near = ramp(s, 0, 6); house(lerp(420, 352, near), 178, lerp(0.3, 0.42, near), now); // 往家走
      const bob = Math.sin(s * 5.4) * 2, x = 186, y = 190 + bob; for (let n = 0; n < 16; n++) { ell(x - 16 - n * 13, 238 + (n % 2) * 5, 3.4, 1.8); fill(`rgba(${SEEK},${0.9 - n * 0.05})`); }
      ell(x, 238, 34, 4.5); fill('rgba(4,7,16,0.5)'); seg(x + 78, 112 + bob, x + 72, 238, GRAIN, 1, 2.8); g.beginPath(); g.arc(x + 71, 112 + bob, 7, Math.PI, TAU); ink(GRAIN, 1, 2.8); // 杖
      haze(x, y - 30, 120, 90, 0.7); for (let n = 0; n < 3; n++) ring(x, y - 18, 88 + n * 14 + Math.sin(now * 1.6 - n) * 2, n % 2 ? GOLD : SEEK, ramp(s, 1.4 + n * 0.5, 3 + n * 0.5) * (0.5 - n * 0.13), 1.1);
      light(x, y, 18, SEEK, 1); at(x, y - 17, 0, () => { g.scale(1.12, 1.12); draped(0, 0, now); });
    },
    home({ s, now }) {
      day(0.3); far(176); ground(182, '#17203c'); house(200, 190, 1.45, now); const t = ramp(s, 0, 2.4), x = lerp(60, 184, t), y = 222; seek(x, y, 1, 6.2); haze(x + 32, y - 6, 30, 24, 0.9); lamb(x + 32, y + 9, 0.92, 1, 1);
      for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n + 30], k = ramp(s, 1.6 + c * 1.6, 3.4 + c * 1.6), w = Math.PI * (0.02 + (n / 15) * 0.96), e = Math.cos(w) > 0 ? 1 : -1; folk(lerp(200 + e * 300, 200 + Math.cos(w) * (106 + a * 12), k), lerp(230, 224 + Math.sin(w) * 30, k) - Math.abs(Math.sin(now * 3 + n)) * 4 * k, 1, 3); }
      for (let n = 0; n < 4; n++) { const q = (now * 0.3 + n / 4) % 1; ell(x + 14, y, 24 + q * 105, 9 + q * 32); ink(GOLD, 0.7 * (1 - q) * ramp(s, 3, 4.4), 1.2); }
    },
    heaven({ s, now }) {
      sky(1); const k = ramp(s, 2.6, 6), x = 262, y = 216; ground(222, '#121c38');
      // 九十九个，和回头的一个；天为那一个亮得更多
      { const q = ramp(s, 0.6, 2.2); for (let n = 0; n < 11; n++) { const t = Math.PI + (n / 10) * Math.PI; seg(78 + Math.cos(t) * 92, 224 + Math.sin(t) * 32, 78 + Math.cos(t) * (92 + 15 * q), 224 + Math.sin(t) * (32 + 15 * q), LAMP, 0.55 * q, 1.1); } }
      for (let n = 0; n < 99; n++) { const a = RND[n][0] * TAU, q = Math.sqrt(RND[n][1]); light(78 + Math.cos(a) * q * 82, 232 + Math.sin(a) * q * 22, 1.8, LAMP, 0.9); }
      const P = curve([276, 246], [440, 268], [400, 200], [x, y]), t = ramp(s, 0, 2.8); prints(P, t, GOLD, 1); const [ax, ay] = P(t);
      if (k > 0.01) { haze(x, y - 90, 190 * k, 170 * k, 0.95); for (let n = 0; n < 30; n++) { const a = Math.PI * (1.04 + (n / 29) * 0.92), h = (n % 2 ? 140 : 190) * k * (0.92 + 0.08 * Math.sin(now * 1.6 + n * 1.3)), x1 = x + Math.cos(a) * h, y1 = y + Math.sin(a) * h; seg(x + Math.cos(a) * 24, y + Math.sin(a) * 24, x1, y1, GOLD, 0.75 * k, 1.3); light(x1, y1, n % 2 ? 2 : 3, n % 2 ? LAMP : GOLD, k); } }
      gold(ax, ay, 1, 5.6); if (k > 0.1) rings(ax, ay, k, GOLD, 2, 11, now);
    },
    room({ s, now, p, B }) {
      const f = p.found, FY = 204; g.fillStyle = '#141d38'; g.fillRect(L, -400, R - L, 1100); for (let y = -90, m = 0; y < FY; y += 14, m++) { seg(L, y, R, y, PALE, 0.2, 0.6); for (let x = L + (m % 2) * 18; x < R; x += 36) seg(x, y, x, y + 14, PALE, 0.17, 0.6); }
      g.fillStyle = '#1d2746'; g.fillRect(L, FY, R - L, 500); seg(L, FY, R, FY, PALE, 0.9, 1.3); for (let n = 1; n < 8; n++) seg(L, FY + n * (5 + n), R, FY + n * (5 + n), PALE, 0.24, 0.7); for (let n = -14; n < 20; n++) seg(200 + n * 34, FY, 200 + n * 62, 300, PALE, 0.22, 0.7);
      seg(L, 40, R, 40, GOLD, 0.7, 2); for (let n = -6; n < 14; n++) { g.beginPath(); g.rect(n * 58, 40, 12, 10); fill('#22304f'); ink(GOLD, 0.6, 0.8); }
      // 门，朋友邻居从这里进来
      g.beginPath(); g.moveTo(176, FY); g.lineTo(176, 122); g.arc(200, 122, 24, Math.PI, TAU); g.lineTo(224, FY); g.closePath(); fill(`rgb(${lerp(9, 120, f)},${lerp(14, 98, f)},${lerp(30, 88, f)})`); ink(GOLD, 0.9, 1.6);
      // 柜子上九个银币，第十个的位子空着
      g.beginPath(); g.rect(26, 158, 118, 46); fill('#2b3252'); ink(PALE, 0.95, 1.3); for (const y of [173, 188]) seg(26, y, 144, y, PALE, 0.35, 0.8); seg(22, 158, 148, 158, GOLD, 1, 2.4); for (let n = 0; n < 10; n++) { const x = 35 + n * 11.1; if (n < 9) coin(x, 151, 5.2, 1); else { g.setLineDash([2.4, 2.4]); ell(x, 151, 5.2, 5.2); ink(f > 0.9 ? PALE : GOLD, 0.95, 1.2); g.setLineDash([]); } }
      jar(300, 212, 50, 0.95); jar(330, 208, 38, 0.9); jar(352, 214, 28, 0.9);
      const t = B.sweep ? ramp(s, 1.2, 7) : 1, hx = B.sweep ? lerp(150, 262, t) + Math.sin(s * 3.4) * 9 : lerp(262, 214, f), hy = lerp(184, 176, f), on = B.sweep ? ramp(s, 0.3, 1.4) : 1;
      // 扫帚
      { const w = B.sweep ? Math.sin(s * 5) * 0.35 : 0.1, bx = lerp(hx + 18, 268, f), by = lerp(192, 200, f); at(bx, by, w - 0.12, () => { seg(0, -58, 0, 22, GRAIN, 1, 2.4); g.beginPath(); for (let n = -5; n <= 5; n++) { g.moveTo(n * 0.5, 20); g.lineTo(n * 2.6, 42); } ink(GRAIN, 1, 1.4); seg(-4, 27, 4, 27, GOLD, 1, 1.6); }); if (B.sweep) for (let n = 0; n < 12; n++) { const q = (s * 0.8 + n / 12) % 1; ell(bx + 14 + q * 34 + (n % 3) * 5, 234 - Math.sin(q * Math.PI) * (6 + (n % 4) * 4), 1.6, 1.3); fill(`rgba(${GRAIN},${0.8 * (1 - q) * on * (1 - ramp(s, 6.5, 7.4))})`); } }
      // 灯照得到的地方才看得见
      { const rr = lerp(40, 215, on) + f * 190, q = g.createRadialGradient(hx, hy, 10, hx, hy, rr); q.addColorStop(0, `rgba(${GOLD},0.2)`); q.addColorStop(0.5, 'rgba(8,11,24,0.1)'); q.addColorStop(1, `rgba(5,8,18,${lerp(0.74, 0.3, f)})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); }
      const LX = 312, LY = 226, cx = lerp(LX, 214, f), cy = lerp(LY, 146, f), see = B.sweep ? ramp(s, 5, 7) : 1; haze(cx, cy, lerp(24, 74, f), lerp(20, 66, f), 0.25 + 0.75 * see); coin(cx, cy, lerp(8, 22, f), lerp(0.42, 1, f), 0.55 + 0.45 * see, GOLD); if (B.sweep) { const q = see * (9 + Math.sin(now * 5) * 2); seg(cx + 5, cy - 3 - q, cx + 5, cy - 3 + q * 0.6, '255,248,226', see, 1.6); seg(cx + 5 - q * 0.8, cy - 3, cx + 5 + q * 0.8, cy - 3, '255,248,226', see, 1.6); }
      if (f > 0.02) for (let n = 0; n < 20; n++) { const a = (n / 20) * TAU; seg(cx + Math.cos(a) * 28, cy + Math.sin(a) * 28, cx + Math.cos(a) * (n % 2 ? 37 : 46), cy + Math.sin(a) * (n % 2 ? 37 : 46), GOLD, f * 0.9, 1.3); }
      const w = [hx - 20, hy + lerp(6, 14, f)]; seek(hx, hy + lerp(10, 22, f), 1, 6); shape([[w[0] - 9, w[1]], [w[0], w[1] + 9, w[0] + 11, w[1] + 1]]); g.closePath(); fill('#5a4028'); ink(GOLD, 1, 1.3); { const fl = on * (11 + Math.sin(now * 8)); shape([[w[0] + 10, w[1]], [w[0] + 15, w[1] - 5, w[0] + 10, w[1] - fl], [w[0] + 5, w[1] - 5, w[0] + 10, w[1]]]); fill('rgba(255,226,158,0.98)'); light(w[0] + 10, w[1] - 5, 2.6, GOLD, on); }
      if (f > 0.02 && !B.sweep) for (let n = 0; n < 11; n++) { const k = ramp(s, 1 + n * 0.22, 2.8 + n * 0.22), a = Math.PI * (0.04 + (n / 10) * 0.92); folk(lerp(200, 206 + Math.cos(a) * 116, k), lerp(200, 216 + Math.sin(a) * 26, k), k, 3.1); }
    },
    angels({ s, now }) {
      sky(1); const y = 238, x = 200; ground(246, '#121c38'); haze(x, -40, 330, 210, ramp(s, 0, 2)); haze(x, y - 20, 90, 60, 0.7);
      // 一排排的光，只画光点；欢喜从下面那一点起，一圈圈传上去
      for (let r = 0; r < 6; r++) { const rad = 66 + r * 34, m = 9 + r * 4, k = ramp(s, 1 + r * 0.55, 2.2 + r * 0.55); g.beginPath(); g.arc(x, y, rad, Math.PI * 1.06, Math.PI * 1.94); ink(GOLD, 0.35 * k, 1); for (let n = 0; n < m; n++) { const a = Math.PI * (1.07 + (n / (m - 1)) * 0.86), w = 0.5 + 0.5 * Math.sin(now * 2.6 - r * 1.1), px = x + Math.cos(a) * (rad + w * 4 * k), py = y + Math.sin(a) * (rad + w * 4 * k); light(px, py, lerp(1.2, 2.5 + w * 1.1, k), k > 0.5 && w > 0.55 ? GOLD : LAMP, 0.35 + 0.65 * k); } }
      gold(x, y, 1, 6.4); rings(x, y, 1, GOLD, 3, 12, now);
    },
    share({ s, now, p }) {
      day(0.4); far(150); ground(156, '#1a2340'); house(200, 166, 1.05, now); const t = p.split, q = (a, b) => lerp(a, b, t);
      // 产业：牲畜、粮食、钱。左边归小儿子，右边是大儿子的
      ell(74, 250, 92 * t, 24 * t); fill('rgba(231,191,106,0.13)'); ink(GOLD, 0.8 * t, 1.1); ell(320, 250, 98 * t, 27 * t); fill('rgba(150,206,196,0.12)'); ink(ELDER, 0.8 * t, 1.1);
      ox(q(250, 318), q(226, 234), 0.5, 0.8); ox(q(290, 358), q(240, 250), 0.5, 2); sack(q(168, 262), q(228, 242), 0.9); sack(q(190, 282), q(230, 248), 0.9); lamb(q(232, 270), q(248, 266), 0.6); lamb(q(262, 300), q(256, 268), 0.6); jar(q(212, 246), q(236, 254), 24, 0.95);
      lamb(q(138, 40), q(240, 250), 0.6, -1); lamb(q(114, 22), q(252, 262), 0.6, -1); sack(q(152, 66), q(232, 246), 0.9); stack(q(176, 92), q(248, 252), 5, 9); stack(q(196, 112), q(252, 258), 4, 9); purse(q(132, 132), q(250, 252), 0.8, 1);
      seek(200, 188, 1, 6.4); rings(200, 188, 0.8, SEEK, 2, 12, now); gold(q(178, 84), q(200, 216)); elder(q(222, 284), q(200, 212));
    },
    leave({ s, now }) {
      day(0.55); far(140, 0.9); hills(156, L, R, 0.9); ground(160, '#1a2340'); grass(190, 80, now); const P = curve([44, 228], [190, 268], [208, 184], [396, 164]); road(P, 26, 5); town(410, 160, 0.3, 1, now);
      house(26, 214, 1.1, now, {}); seek(30, 226, 0.9, 5.4); const t = ramp(s, 0.2, 6.5) * 0.66, [x, y] = P(t), k = lerp(1, 0.72, t); prints(P, t, GOLD, 1);
      // 所有的东西都收拾起来：大包小包
      at(x, y - 6, Math.sin(s * 6) * 0.04, () => { g.scale(k * 1.15, k * 1.15); bale(-14, 4, 22, 17, 1); bale(-13, -13, 17, 12, 1); bale(13, 5, 17, 14, 1); jar(14, -9, 17, 1); purse(0, 14, 0.5, 1); }); gold(x, y - 7, 1, 5.6);
    },
    city({ s, now }) {
      sky(0.9); town(60, 176, 1.25, 1, now); town(300, 178, 1.25, 1, now + 3); town(-190, 176, 1.25, 1, now); town(560, 176, 1.25, 1, now); ground(178, '#1b2342'); const x = 200, y = 204;
      { const Y = (q) => 58 + 24 * Math.abs(Math.sin(((q - 200) / 124) * Math.PI)); g.beginPath(); for (let q = L; q <= R; q += 6) g.lineTo(q, Y(q)); ink(GOLD, 0.75, 1); for (let n = -20; n <= 20; n++) { const q = 200 + n * 31; if (n % 4 === 0) continue; for (const e of [-1, 1]) { ell(q + e * 4, Y(q) + 5, 6, 2.6, e * 0.8); fill('#3f6f52'); ink('150,206,160', 0.9, 0.9); } if (n % 2) { ell(q, Y(q) + 3, 2.6, 2.6); fill(['#b4683e', '#8a6fae'][(n + 61) % 4 ? 1 : 0]); ink(GOLD, 0.9, 0.8); } } } // 挂起来的花叶
      haze(x, y, 190, 80, 0.8); table(x, y + 24, 78, 1, 1); for (const [a, b] of [[-64, 18], [60, 16]]) jar(x + a, y + b, 27, 1);
      const T = [[62, 208], [88, 244], [132, 264], [270, 264], [314, 244], [340, 208], [112, 186], [292, 186]]; T.forEach(([a, b], n) => { light(a, b + Math.sin(now * 3 + n * 1.7) * 3, 4, [LAMP, '226,160,190', LAMP, '180,160,226'][n % 4], 1); });
      // 三十枚钱，一枚一枚散到别人那里去；最后两枚还在半空
      const N = 30; for (let n = 0; n < N; n++) { const late = n > N - 3, t = late ? cl((s - 6.2) / 1.6) : cl((s - 0.4 - n * 0.17) / 1.1), [a, b] = T[n % 8], sx = 176 + (n % 5) * 12, sy = 222 - (5 - Math.floor(n / 5)) * 3.2, m = Math.floor(n / 8), tx = a + (a < 200 ? -1 : 1) * 13, ty = b + 6 - m * 3; if (t <= 0) coin(sx, sy, 6, 0.4, 1, GOLD); else coin(lerp(sx, tx, t), lerp(sy, ty, t) - Math.sin(Math.PI * t) * 58, 6, t < 1 ? 0.75 : 0.4, 1, GOLD); }
      gold(x, y - 4, lerp(1, 0.8, ramp(s, 3, 7)), 6.4); purse(x + 26, y + 8, 0.8, 1 - ramp(s, 0.4, 5.6));
    },
    famine({ s, now }) {
      g.fillStyle = '#1b1a26'; g.fillRect(L, -400, R - L, 1100); { const q = g.createLinearGradient(0, -80, 0, 190); q.addColorStop(0, '#1a2038'); q.addColorStop(1, '#5a4438'); g.fillStyle = q; g.fillRect(L, -400, R - L, 590); } town(300, 176, 0.85, 1 - ramp(s, 0.2, 2.4), now); hills(178, L, R, 0.5); g.fillStyle = '#2a2430'; g.fillRect(L, 177, R - L, 500);
      // 空了的田：枯秆倒的倒、断的断
      const dry = ramp(s, 0.4, 3.4); for (let n = 0; n < 170; n++) { const [a, b, c, d] = RND[n], x = L + a * (R - L), y = 190 + b * 84, h = 17 + c * 12, w = lerp(0.06, d > 0.75 ? 1.3 : 0.12 + d * 0.5, dry) * (n % 2 ? 1 : -1); if (x > 110 && x < 340 && y > 188 && y < 262) continue; const tx = x + Math.sin(w) * h, ty = y - Math.cos(w) * h; seg(x, y, tx, ty, '170,140,100', 0.85, 1.1); const e = n % 2 ? 1 : -1; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + e * 5, ty - 3 + dry * 2, tx + e * 7, ty - 4 + dry * 11); ink(dry < 0.6 ? GRAIN : '170,140,100', 0.9, 2.2); }
      for (const [x, y, k, br] of [[268, 238, 1.1, 0], [306, 246, 0.85, 1]]) at(x, y, 0, () => { g.scale(k, k); shape([[-9, 0], [-30, -14, -17, -36], [17, -36], [30, -14, 9, 0], [0, 3, -9, 0]]); g.closePath(); fill('#3a2c30'); ink('214,160,112', 1, 1.6); ell(0, -36, 17, 5.4); fill('#0a0c16'); ink('214,160,112', 1, 1.6); ell(0, -34, 11, 2.6, 0, 0.2, 2.9); ink('214,160,112', 0.4, 0.8); if (br) { path([[10, -34], [5, -26], [11, -20], [6, -12]]); ink('10,12,22', 1, 2); } }); // 见底的粮缸
      purse(140, 236, 1.25, 0); for (let n = 0; n < 8; n++) { const q = (now * 0.12 + RND[n][0]) % 1; seg(L + q * 1240, 190 + RND[n][1] * 60, L + q * 1240 + 26, 188 + RND[n][1] * 60, '200,170,130', 0.35 * Math.sin(q * Math.PI), 1); } // 风卷起的土
      const k = ramp(s, 1, 4.6); gold(200, 214, lerp(1, 0.5, k), lerp(6, 4, k)); for (let n = 0; n < 3; n++) { const q = 1 - ((now * 0.25 + n / 3) % 1); ring(200, 214, 6 + q * 30, GOLD, 0.6 * (1 - q) * k, 1); } // 往里收的圈：饿
    },
    pigs({ s, now, p, B }) {
      near(p.z, 205, 210, 1.6);
      day(p.mem > 0.3 ? 0.18 : 0.3); town(-40, 164, 0.6, 0.5, now); town(470, 164, 0.6, 0.5, now); far(168, 0.7); ground(172, '#262235');
      seg(L, 178, R, 178, GRAIN, 0.9, 1.8); seg(L, 189, R, 189, GRAIN, 0.8, 1.5); for (let x = L; x < R; x += 34) { path([[x, 199], [x, 170]]); ink('120,96,66', 1, 4.4); path([[x, 199], [x, 170]]); ink(GRAIN, 0.8, 1); } for (let n = 0; n < 26; n++) { ell(L + RND[n][0] * 1240, 208 + RND[n][1] * 62, 14 + RND[n][2] * 20, 3); fill('rgba(12,14,28,0.5)'); }
      // 食槽和豆荚
      pig(-60, 236, 0.95, 1, now, 0.6); pig(470, 238, 1, -1, now, 0.4); pig(98, 232, 1.05, 1, now, 0.9); pig(310, 230, 1, -1, now + 1, 0.9);
      path([[142, 226], [150, 244], [254, 244], [262, 226]]); g.closePath(); fill('#4a3828'); ink(GRAIN, 1, 1.6); for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n + 40]; at(152 + (n / 15) * 100, 225 - b * 5, (a - 0.5) * 2.2, () => { shape([[-11, 0], [0, 7, 11, -1], [12, 2], [0, 12, -12, 4]]); g.closePath(); fill('#7a4a30'); ink('232,170,110', 1, 1); }); } seg(140, 227, 264, 227, GRAIN, 1, 1.8);
      pig(66, 268, 1.2, 1, now + 2, 0.3); pig(352, 268, 1.15, -1, now + 3, 0.3);
      if (B.hire) { const t = ramp(s, 1.2, 4), k = ramp(s, 4, 6); light(lerp(lerp(330, 240, ramp(s, 0, 1.2)), 318, k), lerp(206, 157, k), lerp(5, 3.8, k), LAMP, 1); gold(lerp(80, 184, ramp(s, 0, 3)), 208, 0.75, 4.6); for (let n = 0; n < 3; n++) { const q = (now * 0.4 + n / 3) % 1; g.beginPath(); g.arc(236, 206, 8 + q * 30, Math.PI * 0.8, Math.PI * 1.2); ink(LAMP, 0.7 * (1 - q) * t * (1 - k), 1.2); } }
      else { const x = 196, y = lerp(208, 203, p.near); gold(x, y, lerp(0.75, 1, p.mem), lerp(4.6, 5.4, p.mem)); if (p.mem < 0.5) for (let n = 0; n < 3; n++) { const q = 1 - ((now * 0.3 + n / 3) % 1); ring(x, y, 5 + q * 24, GOLD, 0.75 * (1 - q) * (1 - p.mem * 2), 1.1); } }
      // 路过的人，没有停下来的
      if (B.pass) for (let n = 0; n < 5; n++) { const e = n % 2 ? 1 : -1, q = ((now * 0.055 + n * 0.21) % 1), x = 200 + e * lerp(-260, 260, q); light(x, 158 + (n % 3) * 3, 3.4, LAMP, 0.9); for (let m = 1; m < 5; m++) { ell(x - e * m * 9, 164 + (n % 3) * 3, 2, 1.1); fill(`rgba(${LAMP},${0.5 - m * 0.1})`); } }
      if (p.mem > 0.01) { const a = p.mem; haze(200, 84, 200, 96, 0.95 * a); g.globalAlpha = a; at(200, 0, 0, () => { house(-78, 112, 0.74, now); table(44, 96, 58, 1); for (let n = 0; n < 9; n++) loaf(6 + (n % 5) * 18 + Math.floor(n / 5) * 9, 86 - Math.floor(n / 5) * 7, 8); }); for (let n = 0; n < 9; n++) { const t = Math.PI * (0.02 + (n / 8) * 0.96); folk(244 + Math.cos(t) * 74, 100 + Math.sin(t) * 24, a, 2.8); } g.globalAlpha = 1; }
    },
    way({ s, now }) {
      day(0.62); far(142, 0.9); ground(146, '#1c2542'); const P = curve([352, 240], [250, 262], [210, 178], [62, 162]); grass(166, 100, now); road(P, 30, 6); house(44, 158, 0.42, now);
      { path([[330, 206], [440, 214]]); ink(GRAIN, 0.9, 1.6); path([[330, 214], [440, 223]]); ink(GRAIN, 0.8, 1.4); for (let x = 332; x < 440; x += 24) seg(x, 200 + (x - 330) * 0.08, x, 222 + (x - 330) * 0.08, GRAIN, 0.95, 2.4); } pig(388, 216, 0.5, -1, now, 0.5);
      const t = ramp(s, 0, 6.5) * 0.6, [x, y] = P(t); prints(P, t, GOLD, 1.05); gold(x, y - 5, 1, lerp(5.6, 4.6, t)); rings(x, y - 5, 0.8, GOLD, 2, 10, now);
    },
    back({ s, now, p }) {
      const P = curve([96, 236], [190, 254], [214, 176], [330, 158]), r = p.run, z = lerp(1, 2.3, r), [sx, sy] = P(0.93); day(0.66);
      g.save(); g.translate(lerp(0, 200 - sx * z, r), lerp(0, 190 - sy * z, r)); g.scale(z, z); far(142, 0.9); ground(146, '#1c2542'); for (const [a, b, c] of RND.slice(0, 80)) tuft(L + a * (R - L), 162 + b * 100, 3 + c * 4, now); road(P, 30, 6); road((q) => [lerp(329, 520, q), 158 - Math.sin(q * Math.PI * 0.5) * 9], 6, 2.4); house(58, 226, 1.15, now);
      const see = p.see, gx = sx, gy = sy - 3; { const [ax, ay] = P(0.02); if (see > 0.02 && r < 0.6) for (let n = 0; n < 20; n++) { const q = cl(see * 1.5 - n / 40), [hx, hy] = P(n / 21); if (q > 0) haze(hx, hy, lerp(26, 9, n / 20), lerp(13, 5, n / 20), 0.55 * q * (1 - r), SEEK); } }
      const t = lerp(0, 0.905, r), [fx, fy] = P(t); if (r > 0.02) prints(P, t, SEEK, lerp(1, 0.5, t), 0.03);
      gold(gx, gy, 1, 2.6); if (r < 0.5) ring(gx, gy, 6, GOLD, 0.7, 0.8); seek(fx, fy - lerp(7, 3, r), 1, lerp(5.6, 2.9, r) * (1 + 0.14 * see * Math.sin(now * 3))); if (r < 0.3) rings(fx, fy - 7, see * (1 - r * 3), SEEK, 4, 11, now);
      if (r > 0.85) { const k = (r - 0.85) / 0.15; for (let n = 0; n < 5; n++) { ell(lerp(fx, gx, 0.5), gy, 8 + n * 3.6 + Math.sin(now * 1.6 + n) * 0.5, 6.4 + n * 3, 0, Math.PI * 0.6 - k * 0.1, Math.PI * (0.6 + 1.86 * k)); ink(n % 2 ? GOLD : SEEK, k * (0.95 - n * 0.16), 0.8); } } g.restore();
    },
    close({ s, now }) {
      day(0.6); far(176); ground(182, '#1c2542'); grass(196, 70, now); const k = ramp(s, 0.6, 3.6), gx = 214, gy = lerp(170, 222, k), fx = 180, fy = lerp(166, 208, ramp(s, 1.6, 5)); haze(196, gy - 6, 130, 70, 0.8, SEEK);
      gold(gx, gy, lerp(1, 0.62, k), lerp(9, 5.6, k)); for (let n = 0; n < 4; n++) { const q = (now * 0.3 + n / 4) % 1; g.beginPath(); g.arc(gx, gy, 10 + q * 26, -0.7, 0.7); ink(GOLD, 0.6 * (1 - q), 1.1); }
      seek(fx, fy, 1, 10); for (let n = 0; n < 6; n++) { ell(lerp(fx, gx, 0.55), lerp(fy, gy, 0.6), 38 + n * 10 + Math.sin(now * 1.3 + n), 27 + n * 7.4, 0.2, Math.PI * 0.72, Math.PI * 2.18); ink(SEEK, 0.95 - n * 0.14, 1.7); } // 抱着没有松开
    },
    gifts({ s, now }) {
      day(0.35); far(176, 0.7); ground(182, '#1a2340'); haze(200, 130, 230, 130, 0.6); const y = (n, a) => lerp(178, a, ramp(s, 0.3 + n * 1.5, 1.8 + n * 1.5)), x = (n, a) => lerp(200, a, ramp(s, 0.3 + n * 1.5, 1.8 + n * 1.5)), al = (n) => ramp(s, 0.2 + n * 1.5, 1 + n * 1.5);
      // 袍子：两边垂下来，前面镶边
      if (al(0) > 0) at(x(0, 88), y(0, 116), 0, () => { const k = lerp(0.3, 1.1, al(0)); g.scale(k, k); g.globalAlpha = al(0); seg(-62, -30, 62, -30, GRAIN, 1, 2.4); shape([[-14, -34], [0, -26, 14, -34], [58, -26], [56, 2], [27, -4], [34, 74], [0, 82, -34, 74], [-27, -4], [-56, 2], [-58, -26]]); g.closePath(); fill('#7a3444'); ink(GOLD, 1, 1.8); seg(-2, -29, -4, 78, GOLD, 1, 1.4); seg(5, -30, 7, 78, GOLD, 1, 1.4); for (let n = 0; n < 11; n++) { ell(1.6, -20 + n * 9, 1.6, 1.6); fill('rgba(255,236,190,1)'); } for (const e of [-1, 1]) { for (const m of [14, 22]) seg(e * m, 0, e * (m + 4), 72, '236,170,170', 0.4, 0.9); seg(e * 51, -27, e * 50, 1, GOLD, 1, 1.2); } for (let n = -5; n <= 5; n++) { ell(n * 5.6, 72 - Math.abs(n) * 0.4, 1.4, 1.4); fill(`rgba(${GOLD},1)`); } g.globalAlpha = 1; });
      if (al(1) > 0) at(x(1, 212), y(1, 92), 0, () => { const k = lerp(0.3, 1, al(1)); g.scale(k, k); g.globalAlpha = al(1); ell(0, 12, 21, 21); ink(GOLD, 1, 6); ell(0, 12, 21, 21); ink('120,86,40', 1, 2.4); ell(0, -9, 14, 8.5); fill('#a87a34'); ink('255,226,158', 1, 1.8); ell(0, -9, 10, 5.4); ink('120,86,40', 1, 1); seg(0, -13, 0, -5, '120,86,40', 1, 1.3); for (const e of [-1, 1]) seg(0, -9, e * 6, -12, '120,86,40', 1, 1.2); g.globalAlpha = 1; });
      if (al(2) > 0) for (const [e, dy] of [[-1, 0], [1, 9]]) at(x(2, 312) + e * 17, y(2, 118) + dy, e * 0.1, () => { const k = lerp(0.3, 1.12, al(2)); g.scale(k, k); g.globalAlpha = al(2); shape([[0, -34], [13, -34, 12, -14], [8, 4, 11, 20], [10, 34, 0, 34], [-10, 34, -11, 20], [-8, 4, -12, -14], [-13, -34, 0, -34]]); g.closePath(); fill('#6a4a2c'); ink(GOLD, 1, 1.6); for (const [a, b, c, d] of [[-12, -14, 0, -26], [12, -14, 0, -26], [-10, 6, 10, -4], [10, 6, -10, -4], [-11, 22, 11, 22]]) seg(a, b, c, d, '240,196,136', 1, 2.6); g.globalAlpha = 1; });
      [[0, 66], [1, 212], [2, 318]].forEach(([n, a]) => { for (const e of [-9, 9]) folk(x(n, a) + e, 214 + (e > 0 ? 3 : 0), al(n), 2.9); });
      seek(182, 240, 1, 6.4); gold(208, 241, 1, lerp(4.6, 6.4, ramp(s, 1, 6))); rings(208, 241, ramp(s, 1, 6), GOLD, 3, 12, now);
    },
    calf({ s, now }) {
      day(0.35); far(168, 0.7); ground(174, '#1a2340'); house(330, 184, 1.1, now); // 牛栏
      for (let x = L; x < 70; x += 26) seg(x, 200, x, 164, GRAIN, 0.95, 2.6); seg(L, 172, 58, 172, GRAIN, 0.9, 1.8); seg(L, 186, 58, 186, GRAIN, 0.9, 1.8);
      const t = ramp(s, 0, 3), x = lerp(10, 96, t); ell(x, 236, 40, 4); fill('rgba(4,7,16,0.5)'); calf(x, 234 - Math.abs(Math.sin(s * 5)) * 1.5 * (1 - t), 1.35, now); folk(x + 78, 206, 1, 3.4); g.beginPath(); g.moveTo(x + 76, 207); g.quadraticCurveTo(x + 62, 206, x + 50, 184); ink(PALE, 0.9, 1.2);
      // 死了又活过来：只剩一圈的光，又亮了起来
      const k = ramp(s, 2.8, 5.6), gx = 272, gy = 214; ring(gx, gy, 9, PALE, 0.9 * (1 - k) + 0.1, 1.5); ring(gx, gy, 15, PALE, 0.4 * (1 - k), 1); if (k > 0) { haze(gx, gy, 90 * k, 70 * k, k); gold(gx, gy, k, 9 * k); for (let n = 0; n < 18; n++) { const a = (n / 18) * TAU; seg(gx + Math.cos(a) * 16, gy + Math.sin(a) * 16, gx + Math.cos(a) * lerp(16, n % 2 ? 25 : 33, k), gy + Math.sin(a) * lerp(16, n % 2 ? 25 : 33, k), GOLD, k, 1.4); } } seek(236, 222, 1, 7);
    },
    feast({ s, now }) {
      sky(0.9); ground(170, '#1c2342'); house(70, 186, 1.35, now, { dance: 1 }); for (let n = 0; n < 9; n++) { const x = 130 + n * 34, y = 84 + Math.sin((n / 8) * Math.PI) * 20; if (n) seg(x - 34, 84 + Math.sin(((n - 1) / 8) * Math.PI) * 20, x, y, GOLD, 0.6, 0.9); for (const [d, e] of [[-17, -1], [-11, 1], [-5, -1], [1, 1]]) { ell(x + d, y + 4, 5.4, 2.3, e * 0.8); fill('#3f6f52'); ink('150,206,160', 0.9, 0.9); } } seg(402, 84, 402, 200, PALE, 0.9, 2.4);
      const cx = 218, cy = 224; haze(cx, cy, 230, 90, 1); table(cx, cy - 4, 62, 1); seek(cx - 13, cy - 30, 1, 6.4); gold(cx + 13, cy - 30, 1, 6.4); rings(cx + 13, cy - 30, 0.9, GOLD, 2, 11, now);
      for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU + now * 0.32, w = 1 + 0.06 * Math.sin(now * 2 + n), h = Math.abs(Math.sin(now * 3.2 + n * 0.8)) * 9; if (Math.sin(a) < -0.55 && Math.abs(Math.cos(a)) < 0.4) continue; light(cx + Math.cos(a) * 138 * w, cy + 2 + Math.sin(a) * 36 * w - h, n % 3 ? 3.2 : 3.8, n % 3 ? LAMP : '246,206,128', 1); }
      // 琴和手鼓
      at(66, 246, -0.12, () => { g.beginPath(); g.moveTo(-13, -34); g.bezierCurveTo(-20, -16, -14, 0, 0, 2); g.bezierCurveTo(14, 0, 20, -16, 13, -34); ink(GOLD, 1, 3); seg(-16, -31, 16, -31, GOLD, 1, 2.4); for (let n = -3; n <= 3; n++) seg(n * 3, -31, n * 2, -2 - Math.abs(n), '255,244,214', 0.9, 0.8); }); at(352, 244, 0.15, () => { ell(0, -12, 16, 16); fill('#5a4028'); ink(GOLD, 1, 2.2); ell(0, -12, 11, 11); ink(GOLD, 0.5, 0.8); for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU; ell(Math.cos(a) * 16, -12 + Math.sin(a) * 16, 2, 2); fill('rgba(255,236,190,1)'); } });
      for (const [x, y] of [[66, 210], [352, 214]]) for (let n = 0; n < 3; n++) { const q = (now * 0.4 + n / 3) % 1; g.beginPath(); g.arc(x, y, 8 + q * 30, Math.PI * 1.25, Math.PI * 1.75); ink(GOLD, 0.8 * (1 - q), 1.3); }
    },
    yard({ s, now, p, B }) {
      sky(0.75); dawn(0.28 * (1 - p.mad * 0.4) * (B.ask ? 1 : 0.6)); far(170, 0.8); ground(176, '#161f3a');
      // 田：一道道犁沟
      for (let n = 0; n < 15; n++) seg(-30 - n * 28, 182, -110 - n * 62, 300, GRAIN, 0.55, 1.1); for (let n = 0; n < 5; n++) seg(-2 + n * 14, 182 + n * 2, -40 + n * 22, 300, GRAIN, 0.5, 1.1);
      house(296, 206, 1.62, now, { dance: 1 }); const dx = 296, dy = 206;
      // 门里的光铺到地上，到他那里就没有了
      { const q = g.createLinearGradient(dx, 0, 128, 0); q.addColorStop(0, 'rgba(246,206,128,0.6)'); q.addColorStop(1, 'rgba(246,206,128,0)'); path([[dx - 21, dy], [dx + 21, dy], [214, 270], [118, 248]]); g.closePath(); fill(q); }
      for (let n = 0; n < 5; n++) { const q = (now * 0.24 + n / 5) % 1; g.beginPath(); g.arc(dx - 8, dy - 50, 38 + q * 135, Math.PI * 0.86, Math.PI * 1.3); ink(GOLD, 0.8 * Math.sin(Math.PI * q), 1.5); }
      const mad = p.mad, x = lerp(lerp(-30, 112, p.come), 84, mad), y = lerp(246, 226, p.come); if (B.ask) for (let n = 0; n < 11; n++) { const q = -24 + n * 12.5; if (q < x - 8) { ell(q, lerp(258, 236, n / 11) + (n % 2) * 4, 2.6, 1.5); fill(`rgba(${ELDER},0.7)`); } }
      seg(x - 15, y + 16, x - 8, y - 30, GRAIN, 1, 2.2); path([[x - 8, y - 30], [x + 4, y - 27], [x + 3, y - 22]]); ink(PALE, 1, 2.8); // 锄头
      elder(x, y, 1, 6); if (mad > 0.02) { rage(x, y, mad); ring(x, y, 24, RED, mad * 0.55, 1.2); }
      if (B.ask) { const k = ramp(s, 3.4, 5.4), hx = lerp(dx, 152, k); folk(hx, lerp(200, 224, k), k, 3.8); if (k > 0.9) for (let n = 0; n < 3; n++) { const q = (now * 0.4 + n / 3) % 1; g.beginPath(); g.arc(152, 224, 6 + q * 22, Math.PI * 0.75, Math.PI * 1.25); ink(LAMP, 0.9 * (1 - q), 1.2); } }
      if (p.dad > 0.01) { const k = p.dad, hx = lerp(dx, 126, k), hy = lerp(200, 228, k); for (let q = dx - 6, n = 0; q > hx + 8; q -= 12, n++) { ell(q, lerp(228, 210, (q - 126) / 170) + (n % 2) * 5 + 6, 2.6, 1.5); fill(`rgba(${SEEK},0.8)`); } haze(hx, hy, 60, 40, 0.8 * k, SEEK); seek(hx, hy, k, 7); for (let n = 0; n < 3; n++) { const q = (now * 0.3 + n / 3) % 1; g.beginPath(); g.arc(hx, hy, 9 + q * 26, Math.PI * 0.72, Math.PI * 1.28); ink(SEEK, 0.9 * (1 - q) * k, 1.4); } }
    },
    years({ s, now }) {
      day(0.5); far(150); ground(156, '#231f2c'); const N = 9, t = ramp(s, 0, 5.4) * 8.66, k = Math.min(N - 1, Math.floor(t)), Y = (n) => 176 + n * 9 + n * n * 0.55, W = (n) => 140 + n * 5;
      // 一年一道沟，来来回回
      let ex = 0, ey = 0; for (let n = 0; n <= k; n++) { const q = cl(t - n), d = n % 2 ? -1 : 1, x0 = 200 - d * W(n), x1 = lerp(x0, 200 + d * W(n), q), pts = []; for (let m = 0; m <= 20; m++) { const x = lerp(x0, x1, m / 20); pts.push([x, Y(n) + Math.sin(x * 0.2 + n) * 1.2]); } path(pts.map(([x, y]) => [x, y + 2.5])); ink('20,16,26', 0.9, 4); path(pts); ink(GRAIN, 0.8, 1.6); for (let m = 0; m < 16; m++) { const x = 200 - W(n) + ((m + 0.5) / 16) * W(n) * 2; if (d > 0 ? x < x1 - 6 : x > x1 + 6) seg(x, Y(n) - 1, x + 1, Y(n) - 7, '150,206,186', 0.85, 1.3); } ex = x1; ey = Y(n); } elder(ex, ey - 7, 1, 6); rings(ex, ey - 7, 0.6, ELDER, 2, 11, now);
      // 连一只小山羊也没有：先像是有，再只剩虚线；朋友们围着空的
      const d = ramp(s, 4.6, 7); haze(200, 104, 120, 60, 0.5 * (1 - d * 0.6)); if (s > 0) kid(196, 138, 1.5, d); for (let n = 0; n < 10; n++) { const a = (n / 10) * TAU + 0.3; if (Math.sin(a) < -0.6) continue; folk(200 + Math.cos(a) * 92, 118 + Math.sin(a) * 26, 0.95 - 0.35 * d, 3); }
    },
    versus({ s, now }) {
      day(0.35); far(166, 0.6); ground(172, '#1a2340'); town(44, 170, 0.72, 1, now); house(330, 180, 0.95, now, { dance: 1 }); const k = ramp(s, 0.2, 3.4);
      // 左：父亲的钱一叠叠没了，只剩一个瘪了的袋子。右：为他牵出来的肥牛
      const N = 24; for (let n = 0; n < N; n++) { const t = cl(k * 1.7 - (N - 1 - n) / N * 0.7), sx = 46 + (n % 4) * 20, sy = 226 - Math.floor(n / 4) * 4; if (t < 1) coin(lerp(sx, 44 + (RND[n][0] - 0.5) * 130, t), lerp(sy, 164, t) - Math.sin(Math.PI * t) * 24, lerp(9, 3, t), 0.4, 1 - t * t, GOLD); } if (k > 0.5) for (let n = 0; n < 4; n++) { g.setLineDash([3, 3]); ell(46 + n * 20, 226, 9, 3.6); ink(PALE, (k - 0.5) * 1.6, 1.1); g.setLineDash([]); } purse(76, 250, 1.2, 1 - k);
      const c = ramp(s, 2.6, 5); if (c > 0) { haze(302, 206, 120 * c, 70 * c, c); calf(lerp(400, 296, c), 236, 1.35, now, c); for (let n = 0; n < 5; n++) { ell(lerp(400, 296, c) + 32 + n * 2.6, 193 + n * 5 - n * n * 0.2, 3, 3); fill(['#e6cf98', '#b4683e', '#c9d5f2'][n % 3]); } }
      const x = 186, y = 212; elder(x, y, 1, 6.4); rage(x, y, 0.55 + 0.45 * ramp(s, 3.6, 6)); for (let n = 0; n < 4; n++) { const q = (now * 0.4 + n / 4) % 1; ring(x, y, 12 + q * 38, RED, 0.7 * (1 - q), 1.2); }
    },
    all({ s, now }) {
      day(0.55); far(146, 0.9); ground(152, '#1b2542'); const w = (x, y) => ramp(s, 1 + Math.hypot(x - 206, (y - 226) * 1.6) / 75, 2 + Math.hypot(x - 206, (y - 226) * 1.6) / 75), lit = (x, y, rx, ry) => haze(x, y, rx, ry, 1.25 * w(x, y), ELDER);
      // 父亲的产业，一样一样亮成大儿子的颜色
      lit(200, 130, 130, 70); lit(60, 184, 110, 40); lit(340, 200, 90, 50); lit(80, 236, 90, 40); lit(330, 250, 90, 34);
      house(200, 164, 1.1, now); wheat(-420, 118, 180, 3, now, w(60, 184) > 0.5 ? '190,220,170' : GRAIN); wheat(300, 800, 176, 2, now, w(340, 180) > 0.5 ? '190,220,170' : GRAIN); ox(306, 218, 0.6, 0.8); ox(356, 228, 0.6, 2); lamb(46, 238, 0.72); lamb(78, 246, 0.72, -1); lamb(104, 234, 0.68); lamb(28, 258, 0.76); sack(286, 252, 1); sack(308, 256, 1); jar(334, 258, 28, 1); jar(354, 258, 22, 1); stack(120, 262, 5, 9);
      for (let n = 0; n < 3; n++) { const q = ramp(s, 0.8 + n * 0.5, 5 + n * 0.5); ell(206, 226, 20 + q * 260, 9 + q * 96); ink(ELDER, 0.8 * (1 - q * 0.8) * (q > 0 ? 1 : 0), 1.4); }
      seek(192, 224, 1, 7); elder(216, 225, 1, 6.6); for (let n = 0; n < 4; n++) { ell(204, 225, 25 + n * 7 + Math.sin(now * 1.3 + n), 14 + n * 4.6); ink(n % 2 ? ELDER : SEEK, 0.85 - n * 0.17, 1.2); }
    },
    door({ s, now }) {
      sky(0.8); ground(200, '#121a34'); // 屋子的墙占了右边，门开着
      g.fillStyle = '#1b2748'; g.fillRect(196, 24, 700, 178); for (let y = 34, m = 0; y < 200; y += 14, m++) { seg(196, y, R, y, PALE, 0.18, 0.6); for (let x = 196 + (m % 2) * 16; x < R; x += 32) seg(x, y, x, y + 14, PALE, 0.15, 0.6); } seg(188, 24, R, 24, GOLD, 1, 2.6); seg(196, 24, 196, 202, PALE, 1, 1.6);
      for (const x of [420, 520, 620]) { g.beginPath(); g.rect(x, 84, 34, 42); fill('rgba(246,206,128,0.85)'); ink(GOLD, 1, 1.6); seg(x + 17, 84, x + 17, 126, '40,40,60', 0.9, 2); }
      const D = () => { g.beginPath(); g.moveTo(236, 201); g.lineTo(236, 106); g.arc(292, 106, 56, Math.PI, TAU); g.lineTo(348, 201); g.closePath(); }; D(); { const q = g.createLinearGradient(0, 50, 0, 201); q.addColorStop(0, '#7a5638'); q.addColorStop(1, '#e8b970'); fill(q); } g.save(); D(); g.clip();
      for (let n = 0; n < 7; n++) { const x = 244 + n * 16; seg(x - 8, 74 + (n % 2) * 6, x + 8, 74 + ((n + 1) % 2) * 6, GOLD, 0.7, 0.9); light(x, 82 + (n % 2) * 6, 2.6, GOLD, 1); } table(292, 160, 44, 1); for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU + now * 0.4; light(292 + Math.cos(a) * 50, 154 + Math.sin(a) * 13 - Math.abs(Math.sin(now * 3 + n)) * 6, 2.8, LAMP, 1); } g.restore(); D(); ink(GOLD, 1, 2.6); for (let n = 0; n <= 10; n++) { const a = Math.PI * (1 + n / 10); seg(292 + Math.cos(a) * 58, 106 + Math.sin(a) * 58, 292 + Math.cos(a) * 68, 106 + Math.sin(a) * 68, GOLD, 0.7, 1.1); }
      // 门里那一个：先是空的一圈，再亮起来。门外的光一直铺到大儿子脚边
      const k = ramp(s, 0.6, 3), t = ramp(s, 3, 7.4), gx = 292, gy = 196; ring(gx, gy, 9, '60,40,40', 0.95 * (1 - k), 1.8); if (k > 0) { gold(gx, gy, k, 8.4 * k); for (let n = 0; n < 14; n++) { const a = Math.PI + (n / 13) * Math.PI; seg(gx + Math.cos(a) * 14, gy + Math.sin(a) * 14, gx + Math.cos(a) * lerp(14, 24, k), gy + Math.sin(a) * lerp(14, 24, k), '255,244,214', k, 1.4); } }
      { const x1 = lerp(236, 78, t), y1 = lerp(206, 250, t), x2 = lerp(340, 148, t), y2 = lerp(206, 278, t), q = g.createLinearGradient(290, 0, 78, 0); q.addColorStop(0, 'rgba(246,206,128,0.75)'); q.addColorStop(1, 'rgba(246,206,128,0.28)'); path([[238, 201], [346, 201], [x2, y2], [x1, y1]]); g.closePath(); fill(q); }
      seek(150, 226, 1, 7.4); rings(150, 226, 0.8, SEEK, 2, 14, now); elder(96, 240, lerp(0.75, 1, t), 6.4); ring(96, 240, 13, ELDER, 0.4 + 0.5 * t, 1.2);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
