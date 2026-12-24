// 《瑜伽经》第 1 章（三昧品）的画面。整本书的说法：心 = 一汪水，念头 = 蓝白的波纹，烦恼 = 红；
// 看的人（观者、原人）= 水上面一点不动的金光，水晃的时候碎的只是它的影子；修行的人 = 蓝白光加一张草垫。三德：明净 白，躁动 橙，沉重 灰紫。
// 第 2 到 4 章共用的布景也在这里（yoga）：湖面、草垫、剖开看的水底、三股绳、水晶。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, ORA, PINK, RED, RND, STRAW, curve, mod, part, shelf } from './dhammapada-2.js';

export const STRAND = ['236,242,255', '238,142,70', '150,134,186'];
const cloudy = '178,192,226';

/** 整本书共用的布景 */
export function yoga(K) {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const S = shelf(K), { dim, glow, shape, tuft, mind } = S;
  /** 观者：一点不动的金光，只有光晕，不加圈 */
  const seer = (x, y, r, a = 1) => { glow(x, y, r * 9, r * 9, GOLD, 0.5 * a); light(x, y, r, GOLD, a); };
  /** 金光落在水里的影子：w 水有多晃，0 是完整的一轮，越晃碎得越开 */
  const mirror = (x, y, r, w, now, a = 1) => { glow(x, y, r * (5 + w * 5), r * 3.4, GOLD, 0.34 * a); if (w < 0.05) { ell(x, y, r * 0.96, r); fill(`rgba(255,226,158,${a * 0.92})`); for (let n = -2; n < 3; n++) seg(x - r * 0.7, y + n * r * 0.34, x + r * 0.7, y + n * r * 0.34, '196,150,80', a * 0.45, 0.9); return; } for (let d = -r; d <= r; d += r / 5) { const h = Math.sqrt(Math.max(0, r * r - d * d)) * (1 - w * 0.35 + w * 0.4 * Math.sin(d * 3 + now * 3)), X = x + Math.sin(d * 1.9 + now * 3.1) * r * 1.7 * w; seg(X - h, y + d * (1 + w * 1.7), X + h, y + d * (1 + w * 1.7), '255,226,158', a * (1 - w * 0.25), (r / 5) * 1.25); } };
  /** 一湖水：从 y 到底。w 波纹多大（0 平，1 乱），red 掺进多少烦恼 */
  const lake = (y, now, w, { red = 0, top = '#1b3866', deep = '#0b1732', m = 12, gap = 5 } = {}) => {
    const q = g.createLinearGradient(0, y, 0, y + 130); q.addColorStop(0, top); q.addColorStop(1, deep); g.fillStyle = q; g.fillRect(L, y, R - L, 600);
    for (let n = 0; n < m; n++) { const Y = y + n * gap + n * n * 0.62, A = (1.4 + n * 0.95) * w, pts = []; for (let x = L; x <= R; x += 8) pts.push([x, Y + A * (Math.sin(x * 0.052 + now * 2.1 + n * 1.3) + 0.6 * Math.sin(x * 0.023 - now * 1.5 + n * 2.1))]); path(pts); ink(red && n % 3 === 1 ? RED : n % 3 ? PALE : LAMP, (n ? 0.2 + 0.42 * w : 0.75) * (n % 3 ? 0.8 : 1.1), n % 3 ? 0.9 : 1.3); }
  };
  const land = (y, bend = 0, c = '#15203b') => { const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, y + Math.sin(x * 0.013 + 1) * 3 + bend * ((x - 200) / 200) ** 2]); path([...pts, [R, 700], [L, 700]]); g.closePath(); fill(c); path(pts); ink(PALE, 0.85, 1.3); for (let n = 1; n < 4; n++) { path(pts.map(([x, Y]) => [x, Y + n * n * 3.4])); ink(PALE, 0.17, 0.6); } };
  const reeds = (y, m = 24) => { for (let n = 0; n < m; n++) { const [q, w] = RND[n + 150], x = L + ((n + q) / m) * (R - L); tuft(x, y + w * 8, 0.7 + w * 0.6); } };
  /** 草编的坐垫，中点 (x, y) */
  const mat = (x, y, k = 1, a = 1) => at(x, y, 0, () => dim(a, () => { g.scale(k, k); path([[-25, -6], [25, -6], [32, 6], [-32, 6]]); g.closePath(); fill('#5d4d2e'); ink(STRAW, 1, 1.4); for (let n = 1; n < 5; n++) { const u = n / 5; seg(lerp(-25, -32, u), -6 + 12 * u, lerp(25, 32, u), -6 + 12 * u, STRAW, 0.6, 0.8); } for (let n = -6; n <= 6; n++) seg(n * 3.9, -6, n * 4.9, 6, STRAW, 0.32, 0.7); for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { const u = n / 3, px = e * lerp(25, 32, u), py = -6 + 12 * u; seg(px, py, px + e * 4.5, py + 1.5, STRAW, 0.9, 1); } }));
  /** 修行的人：蓝白光，坐在垫上 */
  const sit = (x, y, now, { k = 1, a = 1, gold = 0, red = 0, m = 1 } = {}) => { mat(x, y, k, m); glow(x, y - 15 * k, 46 * k, 38 * k, gold > 0.5 ? GOLD : LAMP, 0.4 * a); mind(x, y - 15 * k, 7.6 * k, now, { a, gold, red }); };
  /** 剖开看的水：水面在 y，沙底在 b。w 水面多晃；mark 沙底的纹路（印记）多清楚 */
  const cut = (y, b, now, w, mark = 1, { sand = '#3a3040' } = {}) => {
    const top = []; for (let x = L; x <= R; x += 7) top.push([x, y + w * 11 * (Math.sin(x * 0.05 + now * 2.2) + 0.5 * Math.sin(x * 0.021 - now * 1.6))]);
    path([...top, [R, 700], [L, 700]]); g.closePath(); const q = g.createLinearGradient(0, y, 0, b); q.addColorStop(0, '#234a80'); q.addColorStop(1, '#12264a'); g.fillStyle = q; g.fill();
    for (let n = 0; n < 4; n++) { path(top.map(([x, Y]) => [x, lerp(Y, y, n * 0.24) + n * 7])); ink(n ? PALE : LAMP, n ? (0.35 - n * 0.08) * (0.25 + w) : 1, n ? 0.8 : 1.8); }
    const f = (x) => b + Math.sin(x * 0.02) * 4 + mark * 5.5 * (Math.abs(Math.sin(x * 0.095 + Math.sin(x * 0.03))) - 0.5), pts = []; for (let x = L; x <= R; x += 4) pts.push([x, f(x)]);
    path([...pts, [R, 700], [L, 700]]); g.closePath(); fill(sand); path(pts); ink(STRAW, 0.95, 1.5); for (let n = 1; n < 6; n++) { path(pts.map(([x, Y]) => [x + n * 3, b + (Y - b) * (1 - n * 0.13) + n * 7])); ink(STRAW, 0.34 - n * 0.045, 0.8); } for (let n = 0; n < 60; n++) { const [u, v] = RND[n + 10]; ell(L + u * (R - L), b + 10 + v * 40, 1, 0.8); fill(`rgba(${STRAW},0.5)`); }
    return f;
  };
  /** 三德：三股绳绞成一根，从 (x0,y0) 到 (x1,y1)。open 散开多少 */
  const braid = (x0, y0, x1, y1, open = 0, now = 0, w = 7, a = 1) => { const len = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / len, uy = (y1 - y0) / len, m = Math.round(len / 5); const P = (i, n) => { const d = (n / m) * len, o = Math.sin(d * 0.12 + (i * TAU) / 3) * w * 0.72 * (1 - open) + (i - 1) * open * w * 3.6 * Math.sin((n / m) * Math.PI) + Math.sin(d * 0.02 + now + i) * open * 5; return [x0 + ux * d - uy * o, y0 + uy * d + ux * o]; }; for (let n = 0; n < m; n++) for (const i of [0, 1, 2].sort((A, B) => Math.cos((n / m) * len * 0.12 + (A * TAU) / 3) - Math.cos((n / m) * len * 0.12 + (B * TAU) / 3))) { const p = P(i, n), q = P(i, n + 1.25); seg(...p, ...q, '14,20,38', a, w * 1.25); seg(...p, ...q, STRAND[i], a, w * 0.92); } };
  /** 一块天然水晶，底在 (x, y)，染成颜色 c（浓淡 t） */
  const crystal = (x, y, k, c, t = 1) => at(x, y, 0, () => { g.scale(k, k); const W = '240,246,255', one = (O, m) => { path(O); g.closePath(); fill('rgba(120,146,200,0.55)'); fill(`rgba(${c},${0.6 * t})`); ink(W, 0.95, 1.5); path(m); ink(W, 0.6, 1); }; one([[8, 0], [15, -36], [27, -46], [34, -32], [25, 0]], [[15, -36], [24, -31], [34, -32]]); one([[-9, 0], [-31, -25], [-31, -37], [-20, -36], [4, 0]], [[-31, -25], [-22, -27], [-20, -36]]); one([[-13, 0], [-18, -47], [-10, -66], [1, -71], [12, -50], [14, 0]], [[-18, -47], [-5, -52], [12, -50]]); path([[-5, -52], [-10, -66]]); ink(W, 0.6, 1); path([[-5, -52], [-3, -4]]); ink(W, 0.5, 1); seg(-12, -12, -14, -38, '255,255,255', 0.7, 1.8); path([[-34, 4], [-28, -8], [-15, -6], [-4, -12], [10, -7], [24, -10], [38, 3], [22, 8], [-20, 8]]); g.closePath(); fill('#4a4458'); ink(PALE, 0.95, 1.3); for (const [a, b] of [[-20, 0], [-4, -3], [12, 1], [26, -2]]) seg(a, b, a + 6, b + 4, PALE, 0.6, 1); });
  /** 飘着的细粒：在 (x, y) 周围 rx × ry，k 出来几成 */
  const dust = (x, y, rx, ry, k, now, c = LAMP, m = 70, r = 1.3, o = 0) => { if (k <= 0.01) return; for (let n = 0; n < m; n++) { const [u, v, w, z] = RND[(n + o) % 400], t = u * TAU, d = Math.sqrt(v); ell(x + Math.cos(t) * d * rx + Math.sin(now * 0.7 + z * 9) * 3, y + Math.sin(t) * d * ry + Math.cos(now * 0.6 + w * 9) * 3, r * (0.6 + w), r * (0.6 + w)); fill(`rgba(${c},${k * (0.45 + 0.5 * z)})`); } };
  /** 一串话：小光点沿着弯线走过去 */
  const words = (x0, y0, x1, y1, k, now, c = LAMP, lift = 40, m = 13) => { for (let n = 0; n < m; n++) { const u = n / (m - 1); if (u > k) break; const v = 1 - u, cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - lift; ell(v * v * x0 + 2 * v * u * cx + u * u * x1, v * v * y0 + 2 * v * u * cy + u * u * y1 + Math.sin(now * 3 + n * 1.1) * 2.6, 1.8 + 0.7 * Math.sin(now * 4 + n), 1.8 + 0.7 * Math.sin(now * 4 + n)); fill(`rgba(${c},0.95)`); } };
  const dash = (f, d = [4, 5]) => { g.save(); g.setLineDash(d); f(); g.restore(); };
  /** 山：一座，山脚在 y */
  const peak = (x, y, w, h, c = '#22305a') => { const P = [[x - w, y], [x - w * 0.62, y - h * 0.34], [x - w * 0.4, y - h * 0.46], [x - w * 0.16, y - h * 0.84], [x, y - h], [x + w * 0.14, y - h * 0.8], [x + w * 0.36, y - h * 0.52], [x + w * 0.6, y - h * 0.3], [x + w, y]]; path(P); g.closePath(); fill(c); path(P); ink(PALE, 0.95, 1.5); for (const [a, b, d] of [[0, -1, 0.3], [-0.16, -0.84, 0.4], [0.14, -0.8, 0.36], [0.36, -0.52, 0.26], [-0.4, -0.46, 0.24]]) for (let n = 0; n < 4; n++) seg(x + a * w + n * w * 0.035, y + b * h + n * h * 0.05 + 3, x + (a + (a < 0 ? -0.09 : 0.09)) * w + n * w * 0.035, y + (b + d) * h + n * h * 0.03, PALE, 0.3 - n * 0.05, 0.8); };
  /** 一堆果子（芒果）装在矮陶盘里 */
  const mangoes = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const [dx, dy, r] of [[-15, -13, 0.3], [0, -14, -0.2], [15, -13, 0.4], [-8, -24, 0.1], [8, -24, -0.4]]) { ell(dx, dy, 9.5, 7.6, r); fill('#d99a48'); ink('255,226,158', 1, 1.1); seg(dx + 5, dy - 6, dx + 8, dy - 10, LEAF, 1, 1.4); } shape([[-31, -10], [-24, 1, -10, 1], [10, 1], [24, 1, 31, -10]]); g.closePath(); fill('#5a3a2c'); ink(ORA, 1, 1.4); });
  /** 种子，和它发出来的芽 */
  const seed = (x, y, k, sprout = 0, c = STRAW, now = 0) => { if (sprout > 0.02) { const h = 34 * sprout * k, w = Math.sin(now + x) * 1.5; g.beginPath(); g.moveTo(x, y - 3 * k); g.quadraticCurveTo(x - 5 * k, y - h * 0.5, x + w, y - h); ink(LEAF, 1, 2 * k); for (const e of [-1, 1]) { ell(x + w + e * 6 * k * sprout, y - h - 2 * k, 6.5 * k * sprout, 2.8 * k * sprout, -e * 0.45); fill('#3b7a66'); ink(LEAF, 1, 1); } for (const e of [-0.6, 0.2, 0.8]) { g.beginPath(); g.moveTo(x, y + 3 * k); g.quadraticCurveTo(x + e * 4 * k, y + 9 * k * sprout, x + e * 11 * k * sprout, y + 17 * k * sprout); ink(STRAW, 0.8, 1); } } ell(x, y, 6.2 * k, 4.4 * k, 0.5); fill(c === STRAW ? '#8f6c3c' : '#1c1820'); ink(c, 1, 1.4); seg(x - 3 * k, y - 1.6 * k, x + 2 * k, y + 1.6 * k, c, 0.7, 0.9); };
  /** 湖边的夜：天、远山、湖 */
  const shore = (y, now, w, o = {}) => { sky(o.clear ?? 1); hills(y, L, R, o.far ?? 0.8); lake(y, now, w, o); };
  return { ...S, bank: land, braid, crystal, cut, dash, dust, lake, mangoes, mat, mirror, peak, reeds, seed, seer, shore, sit, words };
}

export const BEATS = [
  { at: '现在，开始讲授瑜伽', set: 'open', dur: 6 },
  { at: '让心的波动停下来。', set: 'calm', dur: 7 },
  { at: '安住在自己本来的样子里', set: 'rest', dur: 6.5 },
  { at: '观者看起来就和那些波动一个样', set: 'alike', dur: 6.5 },
  { at: '心的波动有五类', set: 'five', dur: 7 },
  { at: '第一类是正确的认知', set: 'valid', dur: 7.5 },
  { at: '第二类是错误的认知', set: 'error', dur: 6.5 },
  { at: '第三类是想象', set: 'fancy', dur: 7 },
  { at: '第四类是睡眠', set: 'sleep', dur: 6 },
  { at: '第五类是记忆', set: 'memory', dur: 6.5 },
  { at: '怎样才停得下来', set: 'practice', dur: 8 },
  { at: '这样的修习要做很久', set: 'years', dur: 7.5 },
  { at: '经典里听来的天上的好处', set: 'letgo', dur: 7 },
  { at: '还有更高的一层', set: 'strands', dur: 7 },
  { at: '心定下来，叫作三昧', set: 'finer', dur: 8 },
  { at: '另一种三昧', set: 'marks', dur: 7 },
  { at: '其他人要一步一步来', set: 'stones', dur: 7.5 },
  { at: '意愿强烈的人', set: 'near', dur: 7 },
  { at: '虔诚敬奉自在天', set: 'lord', dur: 7 },
  { at: '无所不知的种子', set: 'grown', dur: 7 },
  { at: '他不受时间限制', set: 'teachers', dur: 7.5 },
  { at: '代表他的声音', set: 'om', dur: 7 },
  { at: '心就转向里面', set: 'inward', dur: 7 },
  { at: '障碍有九样', set: 'nine', dur: 7.5 },
  { at: '心一散乱', set: 'shake', dur: 6 },
  { at: '要对治它们', set: 'single', dur: 7 },
  { at: '第一种办法是换一颗心待人', set: 'four', dur: 8 },
  { at: '把气慢慢呼出去', set: 'breath', dur: 7 },
  { at: '让细微的感受把心系住', set: 'scent', dur: 7 },
  { at: '没有忧愁、充满光明', set: 'inner', dur: 6.5 },
  { at: '离开贪欲的人的心', set: 'dream', dur: 7.5 },
  { at: '选自己喜欢的任何一样', set: 'choose', dur: 7 },
  { at: '小到最细的微粒', set: 'size', dur: 7 },
  { at: '心就像一块纯净的水晶', set: 'gem', dur: 8 },
  { at: '名称、东西、对它的认识', set: 'cow', dur: 6.5, p: { one: 0 } },
  { at: '等记忆净化了', set: 'cow', dur: 6.5, p: { one: 1 } },
  { at: '更细微的东西也是这样', set: 'subtle', dur: 7 },
  { at: '到这里为止', set: 'seeds', dur: 7 },
  { at: '里面就澄明起来', set: 'clear', dur: 6.5 },
  { at: '它和听来的、推想来的都不同', set: 'seen', dur: 7 },
  { at: '这种智慧也留下一道印记', set: 'block', dur: 7 },
  { at: '连这一道印记也止息', set: 'end', dur: 7.5 },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.cow = { one: 0 };

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const Y = yoga(K), { bank, bird, bowl, braid, cloth, cloud, crystal, cut, dash, dim, dust, flame, fire, flower, glow, ground, gust, hall, hoard, hut, lake, lamp, lotus, mangoes, mat, mind, mirror, night, orb, ox, pad, peak, pot, prints, reeds, rope, seed, seer, shore, sit, smoke, snake, stem, swan, tree, tufts, words } = Y;

  return {
    // 湖边一张草垫，人走过来坐下；水上有一点光一直看着
    open({ s, now }) {
      shore(150, now, 0.5); seer(284, 62, 8); mirror(284, 192, 9, 0.6, now, 0.8); bank(226); reeds(232); const k = ramp(s, 0.2, 4.4), x = lerp(-10, 120, k), y = lerp(262, 235, k) - Math.abs(Math.sin(k * 16)) * 3 * (1 - ramp(k, 0.96, 1));
      prints(Array.from({ length: Math.floor(k * 7) }, (_, n) => [-6 + n * 17, 268 - n * 3.6]), LAMP, 0.55, 0.8); mat(120, 250, 1.25); glow(x, y - 4, 54, 44, LAMP, 0.45); mind(x, y - 4, 9, now); tree(-60, 236, 1.2, now); tree(420, 236, 1.1, now);
    },
    // 乱糟糟的水面，从远处到近处一道一道平下来
    calm({ s, now }) {
      sky(1); hills(104, L, R, 0.8); const k = ramp(s, 0.8, 6.2); lake(104, now, 1.5 * (1 - k) + 0.02, { m: 15, gap: 6 }); const a = 1 - k;
      for (let n = 0; n < 9; n++) { const [q, w] = RND[n + 5], x = 20 + n * 46 + q * 20, y = 130 + w * 84, t = mod(now * 0.6 + q, 1); ell(x, y, 5 + t * 32, 1.6 + t * 9); ink(LAMP, 0.9 * a * (1 - t), 1.5); } bank(238); reeds(243); sit(200, 254, now, { k: 1.2 });
    },
    // 水平了，水里的影子圆圆满满，和上面的一样
    rest({ s, now }) {
      const k = ramp(s, 0.4, 4.6); shore(146, now, 0.35 * (1 - k) + 0.015); for (let n = 0; n < 6; n++) seg(200 - 8, 166 + n * 5, 200 + 8, 166 + n * 5, GOLD, 0.25 * k, 1.2); seer(200, 78, lerp(9, 15, k)); mirror(200, 214, lerp(10, 15, k), 0.9 * (1 - k), now, 0.6 + 0.4 * k);
    },
    // 起了风：上面没动，影子碎了；岸上的人盯着的是影子
    alike({ s, now }) {
      const k = ramp(s, 0.3, 3.6); shore(136, now, 0.05 + 1.15 * k); gust(now, 0.8 * k, { y0: 84, y1: 168, m: 16 }); seer(240, 60, 13); mirror(240, 196, 14, 1.25 * k, now); bank(236); reeds(241); const x = lerp(96, 176, ramp(s, 2, 5)); mat(96, 256, 1.1); glow(x, 236, 50, 40, LAMP, 0.4); mind(x, 238, 8.6, now); const t = ramp(s, 3, 5.4); dash(() => { path([[x + 8, 232], [lerp(x + 8, 228, t), lerp(232, 206, t)]]); ink(LAMP, 0.95, 1.6); }, [3, 5]);
    },
    // 五样东西先后落进水里，激起五处波纹；有的发红
    five({ s, now }) {
      shore(112, now, 0.12); seer(200, 46, 8); [[62, 150, 0], [150, 206, 1], [214, 146, 0], [300, 212, 1], [344, 156, 0]].forEach(([x, y, red], n) => { const t = s - 0.4 - n * 1.05, c = red ? RED : LAMP; if (t < 0) return; if (t < 0.7) { const u = t / 0.7, d = lerp(20, y, u * u); seg(x, d - 16, x, d, c, 0.6, 1.4); ell(x, d, 3.6, 5); fill(`rgb(${c})`); } else { const u = t - 0.7; for (let m = 0; m < 4; m++) { const q = Math.min(1, u * 0.7) * (14 + m * 14) + Math.sin(now * 2 - m) * 1.5; const [z, v] = RND[n * 5 + m]; for (const [f, e] of [[z * 6, 2.1], [z * 6 + 2.7 + v * 0.5, 1.5 + v]]) { g.beginPath(); g.ellipse(x + (v - 0.5) * 9, y, q + 6 + z * 7, (q + 6 + z * 7) * 0.3, 0, f, f + e); ink(c, 0.95 - m * 0.16, 1.7); } } if (u < 0.5) for (const e of [-1, 0, 1]) seg(x + e * 5, y - 3, x + e * 10, y - 16 * Math.sin(u * 6), c, 0.9, 1.4); } });
    },
    // 三个来处：眼前的火；山后的烟；树下听人讲
    valid({ s, now }) {
      sky(0.9); hills(150, L, R, 0.5); ground(212, '#16213d'); const b = ramp(s, 2, 3.6), c = ramp(s, 4.2, 6.6);
      fire(62, 238, 26, 48, now); mind(22, 226, 7.5, now); glow(62, 224, 60, 40, ORA, 0.35);
      dim(0.25 + 0.75 * b, () => { glow(212, 128, 60, 50, RED, 0.5 * b); smoke(212, 128, 92, now, b * 1.6); smoke(218, 126, 84, now + 2, b * 1.6); peak(200, 213, 78, 92); mind(170, 236, 7.5, now); dash(() => { path(curve(172, 228, 160, 150, 206, 92)); ink(LAMP, 0.9 * b, 1.4); }, [3, 5]); });
      dim(0.25 + 0.75 * c, () => { tree(330, 214, 0.95, now); mat(306, 246, 0.8); mat(370, 246, 0.8); light(306, 234, 7.5, ORA, 1); mind(370, 235, 7, now); words(314, 230, 362, 230, c, now, ORA, 22, 9); });
    },
    // 天黑，地上一条绳，先看成一条蛇；灯拿近了，原来是绳
    error({ s, now }) {
      sky(0.45); ground(170, '#121a30'); const k = ramp(s, 1.8, 5), x = lerp(-20, 128, k); g.fillStyle = `rgba(4,7,16,${0.45 * (1 - k)})`; g.fillRect(L, -400, R - L, 1200); glow(x + 26, 200, 60 + 190 * k, 50 + 90 * k, ORA, 0.55); const P = Array.from({ length: 46 }, (_, n) => [150 + n * 4, 222 + Math.sin(n * 0.3) * 9]);
      if (k > 0.02) { dim(k, () => { rope(P, '206,170,116', 1, 9); for (let n = 1; n < 45; n += 2) seg(P[n][0] - 3, P[n][1] - 4, P[n][0] + 3, P[n][1] + 4, '92,66,40', 0.9, 1.3); for (const e of [-1, 0, 1]) seg(330, P[45][1], 344, P[45][1] + e * 7, '206,170,116', 1, 2); }); }
      dim(1 - k, () => { snake(150, 330, 222, 0, 1); rope(P, RED, 0, 1); seg(345, 214, 356, 210, RED, 1, 1.6); seg(345, 214, 356, 217, RED, 1, 1.6); }); lamp(x + 16, 206, 1.7, now, 1); mind(x - 4, 190, 8.6, now);
    },
    // 一串话飘上天，拼成一朵花；伸手去摘，手里什么也没有
    fancy({ s, now }) {
      night(224, { clear: 1 }); tufts(232, 262, 22); const k = ramp(s, 0.2, 2.8), h = ramp(s, 3.2, 5.6), x = lerp(92, 232, h), y = lerp(212, 92, h); mat(92, 240, 1.1); words(100, 208, 236, 118, k, now, LAMP, 60, 18);
      dim(k * 0.95, () => dash(() => { for (let n = 0; n < 7; n++) at(238, 92, (n / 7) * TAU + 0.2, () => { g.beginPath(); g.moveTo(0, -10); g.bezierCurveTo(-22, -26, -17, -54, 0, -66); g.bezierCurveTo(17, -54, 22, -26, 0, -10); ink(PINK, 1, 1.7); }); path(curve(238, 104, 232, 160, 240, 196)); ink(LEAF, 0.9, 1.6); }, [3, 5])); glow(x, y, 50, 44, LAMP, 0.45); mind(x, y, 8.8, now);
    },
    // 屋里的灯灭了，什么都没有；水面还有一道慢慢的波
    sleep({ s, now }) {
      const k = ramp(s, 0.6, 3); shore(166, now * 0.2, 0.03); bank(228); hut(110, 236, 1.7, now, 1 - k); tree(26, 236, 1.1, now * 0.3); g.fillStyle = `rgba(3,5,14,${0.72 * k})`; g.fillRect(L, -400, R - L, 1200); mind(110, 226, 6, now * 0.4, { a: 1 - 0.55 * k }); const pts = []; for (let x = L; x <= R; x += 7) pts.push([x, 196 + 11 * Math.sin(x * 0.022 - now * 0.5)]); path(pts); ink(LAMP, 0.35 + 0.6 * k, 2.2);
    },
    // 岸边那朵莲花谢了、不见了；水里的影子还在
    memory({ s, now }) {
      shore(164, now, 0.06); const k = ramp(s, 1.2, 4.6); for (let n = 0; n < 5; n++) { const [q, w] = RND[n + 31], t = ramp(s, 1 + n * 0.5, 3.4 + n * 0.5); ell(200 + (q - 0.5) * 60 + t * 40, lerp(110, 168, t), 7, 3, n + t * 3); fill(`rgba(${PINK},${0.9 * (t > 0.02 ? 1 : 0) * (1 - ramp(t, 0.85, 1))})`); }
      dim(1 - k, () => lotus(200, 160, 2.9)); g.save(); g.translate(0, 330); g.scale(1, -1); dim(0.9, () => lotus(200 + Math.sin(now) * 1.2, 160, 2.9, { body: '#8a4f6e' })); g.restore(); for (let n = 0; n < 6; n++) seg(150, 184 + n * 11, 250, 184 + n * 11, '16,34,70', 0.55, 2); bank(250); sit(82, 258, now);
    },
    // 坐在垫上，心跑开了，又带回来，一次又一次，跑得一次比一次近
    practice({ s, now }) {
      shore(140, now, 0.7 * (1 - ramp(s, 2, 7)) + 0.04); bank(214); reeds(219); const F = [[-146, -52], [142, -46], [-104, -34], [78, -20], [-30, -8]], q = Math.min(4.999, s * 0.72), n = Math.floor(q), u = q - n, end = ramp(s, 6, 7.4); dim(1 - 0.6 * end, () => { mangoes(44, 196, 0.95); stem(352, 226, 56, 19, PINK, now, 1, 7); }); mat(200, 246, 1.5);
      const [dx, dy] = F[n], o = Math.sin(Math.PI * ease(u)), pos = (o) => [200 + dx * o, 224 + dy * o - Math.sin(Math.PI * o) * 26], [x, y] = s < 6.95 ? pos(o) : [200, 224]; if (s < 6.95) { path(Array.from({ length: 14 }, (_, m) => pos((o * m) / 13))); dash(() => ink(LAMP, 0.8, 1.6), [3, 5]); } glow(200, 224, 90, 66, GOLD, 0.6 * end); glow(x, y, 56, 46, LAMP, 0.5); mind(x, y, 9.6, now, { gold: 0.5 * end });
    },
    // 一天一天坐着，身边的小树长成大树，根扎进土里
    years({ s, now }) {
      sky(0.9); dawn(0.35 + 0.35 * Math.sin(s * 2.4) * (1 - ramp(s, 5.6, 7))); const q = mod(s * 0.62, 1), k = ramp(s, 0.3, 6.6); if (s < 6.4) orb(lerp(-30, 430, q), 120 - Math.sin(Math.PI * q) * 86, 9, 0.9); hills(178, L, R, 0.6); ground(182, '#33283a'); g.fillStyle = '#33283a'; g.fillRect(L, 184, R - L, 400); for (let n = 0; n < 60; n++) { const [u, v] = RND[n + 200]; ell(L + u * (R - L), 196 + v * 84, 1.6, 1.2); fill('rgba(206,150,108,0.5)'); }
      for (const [a, b, l] of [[-1.15, 74, 1], [-0.6, 58, 2], [-0.1, 78, 3], [0.45, 66, 2], [1.05, 80, 1]]) { const d = b * k; path(curve(276, 184, 276 + Math.sin(a) * d * 0.5, 184 + d * 0.55, 276 + Math.sin(a) * d * 1.25, 186 + Math.cos(a) * d * 0.95)); ink('206,160,116', 1, 1.2 + (4 - l) * 0.9 * k); } tree(276, 185, 0.18 + 1.18 * k, now); mat(120, 184, 1.35); glow(120, 164, 60, 50, GOLD, 0.5 * k); mind(120, 163, 9, now, { gold: k * 0.5 });
    },
    // 好吃的、财宝、好布，还有云上的天宫：牵着心的线一根根松了
    letgo({ s, now }) {
      sky(1); hills(214, L, R, 0.5); ground(222); cloud(308, 92, 150); dim(0.92, () => hall(308, 88, 92, 28, 2, { lit: 1, now })); cloud(300, 100, 130, 0.9); mangoes(52, 252, 1.05); hoard(154, 262, 56, 1, now); cloth(330, 254, 66); const X = 186, Z = 156; const T = [[56, 226], [152, 210], [326, 224], [276, 92]];
      T.forEach(([x, y], n) => { const t = ramp(s, 1 + n * 1.1, 2.4 + n * 1.1), ex = lerp(X, lerp(X, x, 0.62), t), ey = lerp(Z, y + 14, t); path(curve(x, y, (x + X) / 2, (y + Z) / 2 + 12 + t * 34, ex, ey)); ink(t > 0.5 ? cloudy : ORA, 1 - 0.55 * t, 2.2 - t); }); const f = ramp(s, 4.6, 6.6); glow(X, Z, 60 + 50 * f, 50 + 40 * f, GOLD, 0.55 * f); mind(X, Z, 10, now, { gold: f });
    },
    // 三股颜色的大绳织成了山水；光从绳上离开，朝金光去
    strands({ s, now }) {
      sky(1); const k = ramp(s, 1.2, 5.6); hills(238, L, R, 0.6); ground(246); braid(-60, 244, 300, 40, 0.5 * k, now, 11, 1 - 0.35 * k); braid(300, 40, 520, -80, 0, now, 11, 1 - 0.35 * k); const x = lerp(128, 256, k), y = lerp(118, 176, k) - Math.sin(Math.PI * k) * 26; seer(330, 184, lerp(9, 14, k)); glow(x, y, 56, 46, LAMP, 0.5); mind(x, y, 9.4, now, { gold: 0.6 * k });
    },
    // 陶罐 → 化成细粒 → 一片喜悦的光 → 只剩一点「我在」
    finer({ s, now }) {
      shore(150, now, 0.05); g.fillStyle = '#26304e'; path([[L, 208], [R, 208], [R, 226], [L, 226]]); g.closePath(); g.fill(); seg(L, 208, R, 208, LAMP, 0.9, 1.5); bank(226, 0, '#10182e'); const T = (n) => ramp(s, 0.2 + n * 1.8, 1.4 + n * 1.8);
      dim(T(0), () => pot(56, 208, 62)); dust(152, 178, 30, 32, T(1), now, ORA, 90, 1.5); dim(T(2), () => { glow(250, 178, 62, 60, GOLD, 0.9); lotus(250, 206, 1.7); }); light(346, 180, 6, LAMP, T(3)); const q = ramp(s, 0.4, 7) * 3, xs = [56, 152, 250, 346], i = Math.min(2, Math.floor(q)); const x = lerp(xs[i], xs[i + 1], ease(q - i)); glow(x, 112, 46, 40, LAMP, 0.5); mind(x, 112, 9 * (1 - 0.3 * T(3)), now); for (let n = 0; n < 5; n++) ell(x, 126 + n * 6, 1.2, 1.2), fill(`rgba(${LAMP},0.8)`);
    },
    // 水面平了，才看见水底沙上留着一道道纹路
    marks({ s, now }) {
      sky(1); hills(92, L, R, 0.7); const k = ramp(s, 0.4, 4.4); cut(96, 218, now, 1.1 * (1 - k), k); g.fillStyle = `rgba(16,34,68,${0.7 * (1 - k)})`; g.fillRect(L, 150, R - L, 400); for (let n = 0; n < 4; n++) { const x = 60 + n * 94; path([[x - 16, 102], [x + 16, 102], [x + 40, 214], [x - 8, 214]]); g.closePath(); fill(`rgba(${LAMP},${0.07 * k})`); } seer(200, 40, 9);
    },
    // 五块踏脚石，一块一块走过去；上面飘着几点生来就在雾里的光
    stones({ s, now }) {
      shore(118, now, 0.14); seer(352, 82, 10); for (let n = 0; n < 6; n++) { const [q, w] = RND[n + 77], x = 30 + n * 40 + q * 20, y = 46 + w * 32 + Math.sin(now * 0.7 + n) * 4; glow(x, y, 26, 14, LAMP, 0.4); light(x, y, 3, LAMP, 0.65); } const P = [[34, 246], [96, 228], [160, 206], [220, 186], [276, 168], [326, 152]]; bank(252);
      P.slice(1).forEach(([x, y], n) => { const w = 27 - n * 3; ell(x, y + 5, w * 1.12, w * 0.3); ink(LAMP, 0.5, 1); path([[x - w, y + 2], [x - w * 0.8, y - 5], [x - w * 0.2, y - 8], [x + w * 0.6, y - 7], [x + w, y], [x + w * 0.5, y + 6], [x - w * 0.6, y + 6]]); g.closePath(); const on = s > 0.8 + n * 1.15; fill(on ? '#7a6438' : '#33416a'); ink(on ? GOLD : PALE, 1, 1.5); }); const q = Math.min(5, Math.max(0, s - 0.3) / 1.15), i = Math.min(4, Math.floor(q)), u = ease(cl((q - i) * 1.5)), x = lerp(P[i][0], P[i + 1][0], u), y = lerp(P[i][1], P[i + 1][1], u) - 16 - Math.sin(Math.PI * u) * 14; glow(x, y, 50, 42, LAMP, 0.5); mind(x, y, 8.6, now, { gold: q / 6 });
    },
    // 三个人往水边走，心意的强弱不同，快慢也不同
    near({ s, now }) {
      shore(112, now, 0.08, { m: 8 }); path([[L, 156], [286, 156], [330, 184], [352, 226], [380, 290], [380, 700], [L, 700]]); g.closePath(); fill('#17223e'); path([[L, 156], [286, 156], [330, 184], [352, 226], [380, 290]]); ink(LAMP, 0.9, 1.6); seer(340, 60, 9); mirror(356, 146, 7, 0.1, now); [[176, 0.32, 0.45, 226], [206, 0.6, 0.7, 262], [240, 1, 1, 316]].forEach(([y, v, a], n) => { const x = 18 + 304 * v * ramp(s, 0.2, 6.6); prints(Array.from({ length: Math.floor((x - 10) / 24) }, (_, m) => [14 + m * 24, y + 10]), n === 2 ? GOLD : LAMP, 0.35 + 0.4 * a, 0.9); for (let m = 0; m < 3; m++) seg(x - 16 - m * 9 * v, y - 8 + m * 6, x - 26 - m * 9 * v - 26 * v, y - 8 + m * 6, n === 2 ? GOLD : LAMP, 0.8 * a, 1.4); glow(x, y - 4, 30 + 40 * a, 26 + 28 * a, n === 2 ? GOLD : LAMP, 0.55 * a); mind(x, y - 4, 6.5 + 3.5 * a, now, { gold: n === 2 ? 0.7 : 0 }); });
    },
    // 红尘大风吹过来：别的光都沾上了，这一点金光一粒也沾不上
    lord({ s, now }) {
      const k = ramp(s, 0.2, 4.6), X = 214, Z = 112; shore(214, now, 0.1); const P = [[52, 170], [84, 66], [346, 182], [350, 60]]; for (const [x, y] of P) { glow(x, y, 46, 38, LAMP, 0.45 * (1 - k)); mind(x, y, 9, now, { red: 0.3 * k }); }
      for (let n = 0; n < 46; n++) { const [q, w, e] = RND[n + 90], x = lerp(-520, 0, 1 - k) + mod(q * 1300 + now * (14 + w * 20), 1300) - 60, y = -20 + e * 250, d = Math.hypot(x - X, (y - Z) * 1.1), a = k * ramp(d, 62, 130); glow(x, y, 88, 34 + w * 22, n % 3 ? '150,58,46' : '96,34,34', 0.62 * a); } for (let n = 0; n < 130; n++) { const [q, w, e] = RND[n + 40], x = mod(q * 1240 + now * (30 + w * 34), 1240) - 420, y = -20 + e * 250; ell(x, y, 1.9, 1.5); fill(`rgba(236,140,112,${0.75 * k * ramp(Math.hypot(x - X, y - Z), 62, 110)})`); } seer(X, Z, 17);
    },
    // 一粒种子长成顶天的大树，再没有比它高的
    grown({ s, now }) {
      sky(1); hills(222, L, R, 0.6); ground(230); const k = ramp(s, 0.6, 6); for (const [x, z] of [[40, 0.5], [104, 0.38], [316, 0.42], [370, 0.52], [-70, 0.5], [470, 0.46]]) tree(x, 232, z, now); glow(200, lerp(214, 70, k), 60 + 130 * k, 50 + 100 * k, GOLD, 0.7); if (k < 0.12) seed(200, 226, 1.6, k * 7, STRAW, now); else tree(200, 234, 0.2 + 1.72 * ramp(k, 0.1, 1), now, { c: '#3c5a3c', line: GOLD }); seed(200, 240, 1.1, 0);
    },
    // 一代一代的老师往远处排开；太阳月亮换了多少回，照着他们的是同一点金光
    teachers({ s, now }) {
      sky(1); hills(168, L, R, 0.7); ground(172, '#16213d'); const P = [[66, 250, 1.35], [128, 224, 1.02], [176, 206, 0.78], [214, 193, 0.6], [244, 184, 0.46], [268, 178, 0.36]]; seer(304, 62, 14); P.forEach(([x, y, k], n) => { const t = ramp(s, 0.3 + (5 - n) * 1, 1.4 + (5 - n) * 1); mat(x, y, k); if (n < 5) dash(() => { path(curve(P[n + 1][0], P[n + 1][1] - 16 * P[n + 1][2], (x + P[n + 1][0]) / 2, y - 60 * k, x, y - 16 * k)); ink(ORA, 0.9 * t, 1.5); }, [3, 4]); glow(x, y - 15 * k, 52 * k, 42 * k, ORA, 0.6 * t); light(x, y - 15 * k, 8.4 * k, ORA, 0.18 + 0.82 * t); }); path(curve(268, 170, 296, 140, 303, 82)); ink(GOLD, 0.6 * ramp(s, 0, 0.8), 1.4);
    },
    // 一声一声的「唵」从人这里出去，一波接一波到金光那里
    om({ s, now }) {
      shore(196, now, 0.08); bank(236); seer(312, 66, 12 + 4 * ramp(s, 3, 6.6)); sit(76, 254, now, { k: 1.25 }); const k = ramp(s, 0.2, 5); for (let n = 0; n < 7; n++) { const t = mod(now * 0.16 + n / 7, 1); if (t > k) continue; const cx = lerp(88, 296, t), cy = lerp(226, 78, t), a = -0.62, r = 20 + 26 * Math.sin(Math.PI * t); const pts = []; for (let m = 0; m < 24; m++) { const [u, v, w] = RND[n * 24 + m], d = (u - 0.5) * 34, h = (v - 0.5) * 1.5 * r * (0.5 + 0.5 * w); pts.push([cx + Math.cos(a) * d - Math.sin(a) * h, cy + Math.sin(a) * d + Math.cos(a) * h]); } for (let m = 0; m < pts.length; m++) { const [x, y] = pts[m]; ell(x + Math.sin(now * 5 + m) * 1.4, y + Math.cos(now * 5 + m * 2) * 1.4, 1.4 + RND[m][3] * 1.8, 1.4 + RND[m][3] * 1.8); fill(`rgba(${GOLD},${Math.sin(Math.PI * t) * 0.95 + 0.05})`); } }
    },
    // 挡在路上的石头一块块化掉，人走到水边，看见水里的光
    inward({ s, now }) {
      shore(134, now, 0.05); seer(306, 52, 9); const u = ramp(s, 0.4, 6), x = lerp(34, 270, u); mirror(306, 178, lerp(8, 14, u), 0.15, now); path([[L, 178], [150, 184], [250, 206], [300, 236], [340, 300], [340, 700], [L, 700]]); g.closePath(); fill('#17223e'); path([[L, 178], [150, 184], [250, 206], [300, 236], [340, 300]]); ink(LAMP, 0.9, 1.5); tufts(262, 284, 18);
      [[84, 226, 22], [140, 238, 27], [196, 232, 23], [244, 246, 20]].forEach(([a, b, r], n) => { const t = ramp(x, a - 46, a - 8); dust(a, b - r * 0.5, r * 1.3, r, t * (1 - ramp(x, a, a + 60)), now, cloudy, 36, 1.6, n * 40); if (t < 0.99) dim(1 - t, () => { path([[a - r, b + 8], [a - r * 0.9, b - r * 0.7], [a - r * 0.2, b - r * 1.15], [a + r * 0.7, b - r * 0.8], [a + r * 1.05, b + 8]]); g.closePath(); fill('#3a4568'); ink(PALE, 1, 1.5); path([[a - r * 0.2, b - r * 1.15], [a, b - r * 0.4], [a + r * 0.5, b]]); ink(PALE, 0.6, 1); }); }); glow(x, 236, 54, 44, GOLD, 0.45 * u); mind(x, 238, 9, now, { gold: u * 0.7 });
    },
    // 九片红叶子落进水里，到处是波纹，影子碎了
    nine({ s, now }) {
      const k = ramp(s, 0.6, 6.4); shore(120, now, 0.06 + 0.8 * k, { red: k > 0.3 }); seer(200, 50, 9); mirror(200, 176, 12, 1.2 * k, now); const P = [[46, 160], [330, 150], [120, 206], [262, 196], [80, 236], [372, 210], [184, 148], [218, 236], [316, 240]];
      P.forEach(([x, y], n) => { const t = cl((s - 0.2 - n * 0.6) / 1.4); if (!t) return; const X = x + Math.sin(t * 9 + n) * 16 * (1 - t), Z = lerp(-20, y, t); if (t >= 1) for (let m = 0; m < 2; m++) { const q = mod(now * 0.5 + m / 2 + n * 0.2, 1); ell(x, y + 2, 12 + q * 28, 4 + q * 9); ink(RED, 0.85 * (1 - q), 1.4); } at(X, Z, n * 1.3 + (1 - t) * 5 + Math.sin(now + n) * 0.1, () => { g.beginPath(); g.moveTo(-15, 0); g.quadraticCurveTo(-3, -10, 15, 0); g.quadraticCurveTo(-3, 10, -15, 0); fill('#8a3a30'); ink(RED, 1, 1.4); seg(-19, 0, 12, 0, '255,190,160', 0.9, 1); for (const e of [-6, 0, 6]) { seg(e, 0, e + 4, -4, '255,190,160', 0.7, 0.8); seg(e, 0, e + 4, 4, '255,190,160', 0.7, 0.8); } }); });
    },
    // 坐不稳：光在抖，灯在晃，呼出来的气一长一短
    shake({ s, now }) {
      const k = ramp(s, 0.8, 4.6); shore(130, now, 0.05 + 1.3 * k, { red: k > 0.3 }); gust(now, 0.6 * k, { y0: 20, y1: 130, m: 14 }); bank(214); tree(352, 222, 1.15, now); lamp(286, 246, 1.7, now, lerp(1, 0.2 + 0.25 * Math.abs(Math.sin(now * 9)), k)); const j = () => k * 3.4, x = 134 + Math.sin(now * 31) * j(), y = 222 + Math.cos(now * 27) * j() * 0.7; mat(134, 246, 1.6); for (const [e, f] of [[-7, 0.35], [8, 0.3], [-13, 0.2]]) mind(x + e * k, y, 9.5, now, { a: f * k }); glow(x, y, 60, 50, RED, 0.35 * k); mind(x, y, 10.5, now, { red: 0.35 * k });
      for (let n = 0; n < 6; n++) { const len = [34, 9, 24, 6, 40, 12][n], X = x + 22 + n * 15, pts = []; for (let q = 0; q <= len; q += 3) pts.push([X + Math.sin(q * 0.4 + now * 5 + n) * 3, y - 12 - q]); path(pts); ink(cloudy, 0.75 * k, 1.8); }
    },
    // 许多东西在四周转，他只看着一盏灯；别的一样样暗下去，水也平了
    single({ s, now }) {
      const k = ramp(s, 1, 5.4); shore(150, now, 0.7 * (1 - k) + 0.02); bank(228); const w = (n, x, y) => [x + Math.sin(now * 1.2 + n * 2) * 13 * (1 - k), y + Math.cos(now * 1.4 + n) * 9 * (1 - k)]; dim(1 - 0.86 * k, () => { flower(...w(0, 44, 70), 19); bird(...w(1, 116, 38), 1.3, now * 6); pot(...w(2, 330, 100), 40); mangoes(...w(3, 64, 160), 0.8); snake(278, 350, 176, now); flower(...w(4, 272, 44), 15, ORA); });
      glow(222, 206, 60 + 100 * k, 50 + 80 * k, ORA, 0.35 + 0.4 * k); for (const [a, b] of [[186, 238], [218, 238]]) { g.beginPath(); g.rect(a, b, 32, 14); fill('#4a3028'); ink(ORA, 0.9, 1.2); } lamp(214, 238, 2.1, now * (1 - 0.8 * k), 1); sit(112, 258, now, { k: 1.2, gold: 0.6 * k }); dash(() => { path([[122, 238], [lerp(122, 226, k), lerp(238, 214, k)]]); ink(GOLD, 0.95, 1.7); }, [3, 5]);
    },
    // 一路走过去，遇见四个人：快乐的、受苦的、有德的、无德的
    four({ s, now }) {
      shore(132, now, 0.5 * (1 - ramp(s, 1, 7)) + 0.02); bank(196); const X = [60, 154, 248, 342], q = lerp(0, 400, ramp(s, 0.2, 7.6)), T = (n) => ramp(q, X[n] - 10, X[n] + 34); 
      tree(154, 206, 0.95, now, { bare: 1 }); hut(-60, 204, 1.2, now); flower(38, 194, 10, PINK); flower(60, 180, 11, ORA); flower(83, 194, 10, PINK); light(60, 212, 8, LAMP, 1); light(154, 214, 6, LAMP, 0.4 + 0.5 * T(1)); pot(178, 224, 26 * T(1) + 0.1, T(1)); lamp(222, 218, 1.3, now, 1); light(250, 212, 8, LAMP, 1); for (let n = 0; n < 7; n++) { const [a, b] = RND[n + 60]; flower(232 + a * 40, lerp(150, 230, mod(b + now * 0.12, 1)), 4.5, PINK, 5, n, T(2) * 0.95); } light(342, 212, 8, RED, 1); glow(342, 212, 44, 36, RED, 0.35); seg(352, 222, 374, 186, '176,120,80', 1, 4.5); seg(371, 191, 379, 178, '176,120,80', 1, 8);
      X.forEach((x, n) => { if (n < 3) glow(x, 212, 54, 44, GOLD, 0.55 * T(n)); else { path(curve(x - 34, 236, x, 246, x + 34, 236)); ink(LAMP, 0.8 * T(n), 2); } }); prints(Array.from({ length: Math.floor(Math.min(q, 386) / 22) }, (_, n) => [6 + n * 22, 260]), LAMP, 0.6, 0.8); const x = Math.min(q, 386); glow(x, 246, 46, 38, LAMP, 0.45); mind(x, 247, 9, now, { gold: ramp(s, 1, 7) * 0.6 });
    },
    // 一口长长的气慢慢呼出去，停住；水面跟着平了
    breath({ s, now }) {
      const k = ramp(s, 0.3, 5), hold = ramp(s, 5, 6.6); shore(168, now * (1 - hold), 0.65 * (1 - k) + 0.01); bank(232); sit(70, 252, now, { k: 1.4 }); const end = lerp(84, 372, k); for (let n = 0; n < 7; n++) { const pts = []; for (let x = 84; x <= end; x += 6) { const u = (x - 84) / 290; pts.push([x, 226 - 74 * u - 30 * Math.sin(u * 2.4) + (n - 3) * (3 + u * 13) + Math.sin(x * 0.035 - now * 1.6 * (1 - hold) + n) * 3 * (1 - hold * 0.8)]); } if (pts.length > 1) { path(pts); ink(n % 2 ? cloudy : LAMP, 0.8 - Math.abs(n - 3) * 0.13, 2.4 - Math.abs(n - 3) * 0.35); } } dust(end, 126, 26, 34, 0.7 * (1 - hold), now, LAMP, 30, 1.4);
    },
    // 光本来到处乱转；一缕花香飘过来，它顺着香停到花旁边
    scent({ s, now }) {
      night(214); tufts(224, 266, 22); stem(300, 252, 112, 30, PINK, now, 0, 7); stem(330, 254, 62, 13, PINK, now, 2, 6); const k = ramp(s, 1.6, 6), P = curve(276, 134, 190, 40, 96, 178, 40).map(([x, y], n) => [x, y + Math.sin(n * 0.5 - now * 1.6) * 5]); for (const d of [-7, 0, 7]) { path(part(P.map(([x, y], n) => [x, y + d * (1 + n * 0.02)]), 0.15 + 0.85 * ramp(s, 0, 2))); ink(PINK, 0.75 - Math.abs(d) * 0.04, 1.6); } const a = (1 - k) * 7, i = Math.round((1 - k) * 40), [px, py] = P[i], r = 34 * (1 - k); const x = px + Math.cos(a * 1.4 + now * 1.5 * (1 - k)) * r, y = py + Math.sin(a * 1.4 + now * 1.5 * (1 - k)) * r; mat(92, 246, 1.2); glow(x, y, 52, 44, LAMP, 0.5); mind(x - 14 * k, y, 9, now, { gold: 0.4 * k });
    },
    // 水中央一朵莲花慢慢打开，里面全是光
    inner({ s, now }) {
      shore(170, now, 0.03); const k = ramp(s, 0.4, 5); glow(200, 146, 60 + 190 * k, 40 + 130 * k, GOLD, 0.3 + 0.6 * k); for (let n = 0; n < 15; n++) { const t = Math.PI * (1.04 + (n / 14) * 0.92), r = 88 + (n % 2) * 22; seg(200 + Math.cos(t) * 74, 172 + Math.sin(t) * 74, 200 + Math.cos(t) * r * (0.85 + 0.5 * k), 172 + Math.sin(t) * r * (0.85 + 0.5 * k), GOLD, 0.65 * k, 1.5); } pad(118, 214, 34); pad(286, 220, 40); lotus(200, 206, 3.5, { open: k }); dim(k, () => light(200, 118, 9, GOLD, 1)); sit(60, 262, now, { k: 0.9 });
    },
    // 左边：坐着的老师，果子和钱放在面前动也不动；右边：睡着的人，梦里的天鹅和莲花
    dream({ s, now }) {
      shore(140, now, 0.05); bank(204); const a = ramp(s, 0.2, 1.6), k = ramp(s, 3, 6); glow(82, 206, 90, 70, ORA, 0.4 * a); tree(24, 214, 1.05, now); mat(88, 228, 1.3); light(88, 208, 9, ORA, 1); mangoes(54, 266, 0.7); hoard(124, 268, 34, 1, now); 
      dim(0.25 + 0.75 * ramp(s, 2.4, 3.6), () => { mat(316, 250, 1.6); mind(316, 238, 8, now * 0.4, { a: 0.75 }); }); for (let n = 0; n < 6; n++) glow(316 + Math.sin(n * 2.1 + now * 0.3) * 40, 116 + Math.cos(n * 1.7) * 26, 66, 40, cloudy, 0.24 * k); dim(0.78 * k, () => { swan(292, 122, 1.05, now); lotus(350, 124, 1.15); });
    },
    // 岸上摆着几样，他走过去，在自己喜欢的那一样跟前坐下
    choose({ s, now }) {
      const k = ramp(s, 2.6, 5.6); shore(150, now, 0.6 * (1 - ramp(s, 4, 6.6)) + 0.02); moon(330, 56, 1); bank(206); lamp(48, 222, 1.7, now, 1); stem(136, 226, 52, 18, PINK, now, 1, 7); crystal(222, 224, 0.72, '206,222,255', 0.5); swan(320, 226, 0.95, now); const q = ramp(s, 0.2, 2.6), x = s < 2.6 ? lerp(20, 340, q) : lerp(340, 136, k), y = 246 - Math.abs(Math.sin(x * 0.12)) * 3; mat(136, 262, 1.15, 0.2 + 0.8 * k); glow(136, 190, 90, 70, GOLD, 0.55 * ramp(s, 5, 6.8)); glow(x, y, 48, 40, LAMP, 0.45); mind(x, y, 9, now);
    },
    // 一粒灰尘；镜头拉远，变成一座大山，心也停在山顶上
    size({ s, now }) {
      sky(1); const k = ramp(s, 1.6, 5.6); hills(238, L, R, 0.5); ground(244); const z = 1 - ramp(k, 0, 0.5); if (z > 0.01) dim(z, () => { const r = 24 * (0.3 + 0.7 * z); g.fillStyle = `rgba(20,28,52,${z})`; g.fillRect(L, -400, R - L, 1200); dust(200, 150, 190, 120, 1, now, STRAW, 46, 1.1); path([[200 - r, 154], [200 - r * 0.6, 154 - r * 0.8], [200 + r * 0.3, 154 - r * 0.9], [200 + r, 154 - r * 0.1], [200 + r * 0.5, 154 + r * 0.7], [200 - r * 0.5, 154 + r * 0.6]]); g.closePath(); fill('#8f7648'); ink(STRAW, 1, 1.8); }); const m = ramp(k, 0.35, 1); if (m > 0.01) { peak(60, 246, 120 * m, 96 * m, '#1c2a50'); peak(340, 246, 130 * m, 110 * m, '#1c2a50'); peak(200, 246, 210 * m, 178 * m); } const y = k < 0.4 ? 116 : lerp(116, 56, m); glow(200, y, 60, 50, GOLD, 0.45); mind(200, y, lerp(7, 9, k), now, { gold: 0.5 });
    },
    // 水晶旁边放红花就变红，放蓝宝石一样的水就变蓝，放灯就变金
    gem({ s, now }) {
      shore(150, now, 0.02); bank(210); const C = ['238,110,120', '96,160,240', '250,196,100'], q = Math.min(2, Math.max(0, s - 0.6) / 2.6), i = Math.min(1, Math.floor(q)), u = ease(cl((q - i - 0.55) * 2.6)), mix = C[i].split(',').map((v, n) => Math.round(lerp(+v, +C[i + 1].split(',')[n], u))).join(','); const pos = (n) => 296 + (n - i - u) * 150, on = (x) => 1 - cl(Math.abs(x - 296) / 90); [[0, (x) => { stem(x, 232, 46, 25, '238,110,120', now, 0, 7); }], [1, (x) => { glow(x, 218, 50, 40, '96,160,240', 0.6); bowl(x, 236, 62, 1, '#4a3428'); ell(x, 211, 28, 5.2); fill('rgb(74,140,228)'); ink(LAMP, 1, 1.2); }], [2, (x) => { lamp(x - 14, 234, 2.1, now, 1); }]].forEach(([n, f]) => { const x = pos(n); if (on(x) > 0.02) dim(on(x), () => f(x)); });
      glow(158, 176, 110, 90, mix, 0.5 * ramp(s, 0, 1)); crystal(158, 236, 1.75, mix, 0.25 + 0.75 * ramp(s, 0, 1)); path([[262, 206], [198, 190], [198, 214]]); g.closePath(); fill(`rgba(${mix},0.22)`);
    },
    // 一声「牛」、那头牛、心里的牛，三个叠在一起；然后只剩那头牛自己
    cow({ s, now, p }) {
      const o = ease(p.one), j = (1 - o); shore(120, now, 0.4 * j + 0.02); bank(196); tufts(226, 266, 18); if (o > 0.01) glow(232, 208, 170, 90, GOLD, 0.6 * o); ox(232, 250, 1.75, 0.6);
      if (j > 0.02) { const t = ramp(s, 0.3, 3); for (const [dx, dy, a] of [[-26, -44, 0.42], [20, -66, 0.3]]) dim(a * j * t, () => ox(232 + dx + Math.sin(now * 1.6 + dx) * 5, 250 + dy, 1.75, 0.6)); dim(j, () => { words(64, 214, 250, 150, t, now, ORA, 70, 20); words(64, 220, 260, 206, t, now, ORA, 40, 20); }); } mat(48, 250, 1.1); mind(48, 232, 8.6, now, { a: 1 - 0.72 * o });
    },
    // 罐子散成细粒，越散越细，最后什么样子也没有
    subtle({ s, now }) {
      sky(0.35); const k = ramp(s, 0.4, 6.2); ground(238, '#0e152b'); pot(66, 238, 92); for (let n = 0; n < 300; n++) { const [q, w, e, z] = RND[n], t = Math.max(0, q), x = lerp(98, 420, t), lim = lerp(98, 420, k * 1.05); if (x > lim) continue; const sp = lerp(30, 92, t), r = lerp(3.4, 0.5, t); ell(x + Math.sin(now * 0.7 + z * 9) * 4, lerp(190, 128, t) + (w - 0.5) * sp * 1.6 + Math.cos(now * 0.6 + e * 9) * 3, r, r); fill(`rgba(${t < 0.3 ? ORA : LAMP},${lerp(1, 0.25, t)})`); } const x = lerp(110, 356, k), y = lerp(136, 74, k); glow(x, y, 54, 44, LAMP, 0.45); mind(x, y, lerp(9, 5.5, k), now);
    },
    // 埋在土里的种子，下过雨又发芽了
    seeds({ s, now }) {
      sky(0.8); const k = ramp(s, 1.6, 5.8), rain = ramp(s, 0.2, 1.2) * (1 - ramp(s, 5, 6.4)); cloud(110, 44, 170); cloud(300, 36, 190); g.fillStyle = '#3a2a30'; g.fillRect(L, 170, R - L, 600); seg(L, 170, R, 170, STRAW, 1, 1.8); for (let n = 0; n < 90; n++) { const [u, v] = RND[n + 220]; ell(L + u * (R - L), 182 + v * 90, 1.8, 1.3); fill('rgba(206,150,108,0.5)'); } if (rain > 0.02) for (let n = 0; n < 110; n++) { const [u, v] = RND[n + 100], x = L + u * (R - L), y = lerp(56, 170, mod(v + now * 1.3, 1)); seg(x, y, x - 1.5, y + 10, LAMP, 0.75 * rain, 1.2); } for (let n = -4; n < 12; n++) { const [u, v] = RND[n + 24], x = 36 + n * 46 + u * 14, t = [1, 0.2, 0.9, 0, 0.6][mod(n, 5)]; seed(x, 200 + v * 22, 1.35, Math.max(0, k * t * 2.1), STRAW, now); }
    },
    // 水完全平了：山、树、满天的星，倒影一样不差
    clear({ s, now }) {
      sky(1); const k = ramp(s, 0.4, 5), Z = 156; const scene = () => { peak(118, Z, 128, 104); peak(292, Z, 96, 66, '#1c2a50'); tree(330, Z, 0.75, 0); tree(36, Z, 0.62, 0); }; scene(); lake(Z, now, 0.55 * (1 - k)); g.save(); g.beginPath(); g.rect(L, Z, R - L, 500); g.clip(); g.translate(0, Z * 2); g.scale(1, -1); dim(k * 0.85, () => { scene(); for (let n = 0; n < 46; n++) { const [u, v] = RND[n + 180]; ell(L + u * (R - L), 10 + v * 70, 1.3, 1.3); fill(`rgba(${LAMP},0.9)`); } }); g.restore(); seer(206, 40, 12); mirror(206, 272 - 14, 11, 0.7 * (1 - k), now, k); seg(L, Z, R, Z, LAMP, 0.9, 1.4);
    },
    // 不再看着烟猜，翻过山，走到了火跟前
    seen({ s, now }) {
      sky(0.8); hills(196, L, R, 0.5); ground(230); const k = ramp(s, 0.4, 6); smoke(290, 160, 120, now, 1.5); smoke(298, 158, 110, now + 3, 1.5); glow(292, 210, 60 + 110 * k, 50 + 80 * k, ORA, 0.65); peak(150, 232, 118, 118); fire(306, 248, 46, lerp(56, 92, k), now); const P = [[14, 226], [70, 186], [118, 136], [150, 100], [188, 142], [224, 192], [250, 232]], q = k * 6, i = Math.min(5, Math.floor(q)), x = lerp(P[i][0], P[i + 1][0], q - i), y = lerp(P[i][1], P[i + 1][1], q - i); prints(Array.from({ length: Math.floor(q * 2) }, (_, n) => { const a = n / 2, m = Math.min(5, Math.floor(a)); return [lerp(P[m][0], P[m + 1][0], a - m), lerp(P[m][1], P[m + 1][1], a - m) + 2]; }), LAMP, 0.7, 0.7); glow(x, y - 9, 50, 42, GOLD, 0.45); mind(x, y - 9, 9, now, { gold: k });
    },
    // 水底的旧印记往上冒泡；一片金色的沙铺开，把它们都盖住
    block({ s, now }) {
      sky(1); hills(70, L, R, 0.6); const k = ramp(s, 1.4, 5.8), w = 30 + 460 * k, f = cut(74, 212, now, 0.12, 1 - 0.55 * k); for (let n = 0; n < 34; n++) { const [u, v, e] = RND[n + 50], x = L + u * (R - L), hid = Math.abs(x - 200) < w; if (hid && k > 0.05) continue; const t = mod(now * (0.16 + v * 0.1) + e, 1); ring(x + Math.sin(now * 2 + n) * 4, lerp(210, 84, t), 3 + v * 3.4, v > 0.5 ? RED : LAMP, 0.95 * Math.sin(Math.PI * t), 1.5); }
      const pts = []; for (let x = Math.max(L, 200 - w); x <= Math.min(R, 200 + w); x += 5) pts.push([x, f(x) - 9 * Math.sqrt(Math.max(0, 1 - ((x - 200) / w) ** 2))]); path([...pts, [pts.at(-1)[0], 224], [pts[0][0], 224]]); g.closePath(); fill('#a9803a'); path(pts); ink('255,226,158', 1, 2.4); glow(200, 208, Math.min(260, w), 40, GOLD, 0.7); seer(200, 34, 9);
    },
    // 金色的印记也淡了：水没有波，底没有纹，只有那点光和它的影子
    end({ s, now }) {
      sky(1); hills(130, L, R, 0.8); const k = ramp(s, 0.6, 5.4); lake(130, now, 0.1 * (1 - k)); g.fillStyle = `rgba(14,30,62,${0.75 * k})`; g.fillRect(L, 131, R - L, 500); seg(L, 130, R, 130, LAMP, 0.9, 1.3); dim(1 - k, () => { const pts = []; for (let x = L; x <= R; x += 6) pts.push([x, 238 + Math.sin(x * 0.02) * 4]); path(pts); ink(GOLD, 1, 5); glow(200, 238, 260, 34, GOLD, 0.6); }); seer(200, 64, lerp(10, 19, k)); mirror(200, 196, lerp(9, 19, k), 0.12 * (1 - k), now, 0.4 + 0.6 * k);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS.map((b) => ({ p: {}, ...b })), start: START, sets }, opt);
