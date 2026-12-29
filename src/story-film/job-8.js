// 《约伯记》第 8 章的画面：比勒达第一次说话。灰堆那一场只在开头；其余画他自己打的比方：狂风、没有水的纸莎草、蜘蛛的房子、缠着石堆又被拔掉的植物。
// 谁是哪种光见 job-kit.js：约伯 = 金，比勒达 = 青，不敬上帝的人 = 红，别的人 = 蓝白，古人 = 橙；上帝只是上面来的光。
// art() 是第 8–12 章共用的几样画法（曲线形、平原、泥砖平顶屋、羊、草、鹰、石头），别的章从这里拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ELIPHAZ, HOLY, RED, jobProps } from './job-kit.js';

export const RND = (() => { const r = seeded(808); return Array.from({ length: 400 }, () => [r(), r(), r(), r()]); })();
export const mod = (a, m) => ((a % m) + m) % m;
export const GREEN = '140,206,160', STRAW = '206,176,112', CLAY = '214,164,120', WATER = '120,170,226';

export function art(K) {
  const { g, at, ell, fill, hills, ink, light, path, seg, sky } = K, J = jobProps(K), { dim, ground, glow } = J;
  /** 曲线形：第一点起，之后每段 [控制点, 终点]，只有两个数就是直线 */
  const shape = (P) => { g.beginPath(); P.forEach((p, n) => (n === 0 ? g.moveTo(p[0], p[1]) : p.length === 4 ? g.quadraticCurveTo(...p) : g.lineTo(p[0], p[1]))); };
  const body = (P, c, l = PALE, a = 1, w = 1.2) => { shape(P); g.closePath(); fill(c); ink(l, a, w); };
  const plain = (F, now, { clear = 0.95, far = 0.85 } = {}) => { sky(clear); hills(F, L, R, far); ground(F); };
  /** 俯看的地面：从 H 一直铺到底 */
  const field = (H, c = '#111a33') => { hills(H, L, R, 0.9); g.fillStyle = c; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.6, 1); for (let n = 1; n < 10; n++) seg(L, H + n * n * 2.3, R, H + n * n * 2.3, PALE, 0.11, 0.6); };
  /** 泥砖平顶屋：底边中点 (x, y)，宽 64·k；up 砌到多高（0–1），lit 里面的灯 */
  const house = (x, y, k, lit = 1, up = 1, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => {
    const H = 44 * up; g.save(); g.beginPath(); g.rect(-60, -H - (up > 0.98 ? 12 : 0), 120, H + 12); g.clip();
    body([[-33, 0], [-31, -44], [31, -44], [33, 0]], '#33304a', CLAY, 0.95, 1.3);
    for (let r = 0; r < 7; r++) { const q = -6.3 * r; seg(-33, q, 33, q, CLAY, 0.24, 0.6); for (let n = 0; n < 7; n++) seg(-30 + n * 10 + (r % 2) * 5, q, -30 + n * 10 + (r % 2) * 5, q - 6.3, CLAY, 0.2, 0.6); }
    g.beginPath(); g.rect(-36, -49, 72, 6); fill('#3f3a52'); ink(CLAY, 1, 1.1); for (let n = -3; n <= 3; n++) { ell(n * 10, -42, 1.8, 1.8); fill('#6a4c38'); ink(CLAY, 0.8, 0.7); }
    for (const [u, v, w, h] of [[-7, -24, 14, 24], [16, -33, 8, 8]]) { g.beginPath(); g.rect(u, v, w, h); fill(lit > 0.02 ? `rgba(255,206,124,${0.15 + 0.8 * cl(lit)})` : '#070b18'); ink(CLAY, 0.8, 0.9); }
    g.restore(); if (lit > 0.02) glow(0, -14, 60, 40, ELIPHAZ, 0.3 * lit); }); });
  const sheep = (x, y, k, now, f = 1, c = '#b9bfd6') => at(x, y, 0, () => { g.scale(k * f, k); for (const u of [-9, -5, 5, 9]) seg(u, -7, u + Math.sin(now * 1.6 + u) * 0.8, 0, '150,156,184', 1, 1.8); for (const [u, v, r] of [[-9, -12, 6], [-3, -15, 6.4], [4, -14, 6.2], [9, -12, 5.4], [0, -10, 7]]) { ell(u, v, r, r * 0.86); fill(c); } for (let n = 0; n < 5; n++) { g.beginPath(); g.arc(-8 + n * 4, -13 + (n % 2) * 3, 2.2, 0.4, 3.4); ink('110,120,160', 0.7, 0.7); } const q = Math.sin(now * 0.9 + x) * 1.5 + 2; body([[11, -16], [15, -20, 19, -15 + q], [21, -10 + q, 17, -9 + q], [12, -9, 11, -16]], '#5d6078', '200,206,230', 0.9, 0.8); });
  /** 一把草，底在 (x, y) */
  const tuft = (x, y, h, now, c = GREEN, a = 0.9, dry = 0) => { for (let n = -2; n <= 2; n++) { const w = Math.sin(now * 1.1 + x + n) * 1.2; shape([[x + n * 1.5, y], [x + n * 2.4, y - h * 0.6, x + n * (3.6 + dry * 3) + w, y - h * (1 - Math.abs(n) * 0.13 - dry * 0.45)]]); ink(c, a, 1.2); } };
  /** 有棱角的粗石，底边中点 (x, y) */
  const rock = (x, y, w, h, c = PALE, f = '#2b3654') => { body([[x - w, y], [x - w * 0.9, y - h * 0.55], [x - w * 0.36, y - h], [x + w * 0.45, y - h * 0.88], [x + w * 0.96, y - h * 0.42], [x + w, y]], f, c, 0.95, 1.2); path([[x - w * 0.36, y - h], [x - w * 0.1, y - h * 0.5], [x - w * 0.28, y]]); ink(c, 0.35, 0.7); path([[x - w * 0.1, y - h * 0.5], [x + w * 0.96, y - h * 0.42]]); ink(c, 0.35, 0.7); };
  /** 张开翅膀的鹰，身子中点 (x, y) */
  const eagle = (x, y, k, now, rot = 0) => at(x, y, rot, () => { g.scale(k, k); const f = Math.sin(now * 1.7) * 4; for (const e of [-1, 1]) { body([[e * 4, -7], [e * 22, -24 + f, e * 46, -16 + f], [e * 63, -8 + f], [e * 56, -4 + f], [e * 59, 1 + f], [e * 50, 2 + f], [e * 51, 7 + f], [e * 42, 6 + f], [e * 24, 6, e * 5, 10]], '#4e3d30', GOLD, 0.95, 1.2); for (let n = 1; n < 7; n++) seg(e * (6 + n * 6), 5, e * (10 + n * 7), -9 + f * 0.6, GOLD, 0.4, 0.8); } body([[-5, -6], [0, -13, 5, -6], [7, 8, 3, 15], [9, 27], [0, 24], [-9, 27], [-3, 15], [-7, 8, -5, -6]], '#5f4a38', GOLD, 0.95, 1.2); ell(0, -11, 4, 4.6); fill('#d8c8a4'); body([[-1.6, -14.6], [1.6, -14.6], [0, -20]], '#e0a860', GOLD, 1, 0.7); });
  /** 风：一束束横着的弯线，从左往右 */
  const gust = (y0, y1, now, a, c = PALE, n = 22) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const [u, v, w] = RND[m], t = mod(now * (0.28 + w * 0.16) + u, 1), x = lerp(L - 60, R, t), y = lerp(y0, y1, v), P = Array.from({ length: 16 }, (_, q) => [x + q * 7, y + Math.sin(q * 0.42 + m + now) * 5]); path(P); ink(c, a * 0.75 * Math.sin(Math.PI * t), m % 3 ? 0.9 : 1.6); if (m % 3 === 0) { const [ex, ey] = P.at(-1); g.beginPath(); for (let q = 0; q < 5.2; q += 0.3) g.lineTo(ex + Math.sin(q) * (8 - q * 1.3), ey - 8 + Math.cos(q) * (8 - q * 1.3)); ink(c, a * 0.75 * Math.sin(Math.PI * t), 1.2); } } };
  return { ...J, shape, body, plain, field, house, sheep, tuft, rock, eagle, gust };
}

export const BEATS = [
  { at: '现在轮到第二个朋友', set: 'sit', dur: 6, p: {} },
  { at: '你口里的话是一阵狂风', set: 'wind', dur: 7, p: {} },
  { at: '上帝难道会歪曲公道', set: 'level', dur: 7, p: {} },
  { at: '你的儿女若是得罪了他', set: 'children', dur: 8, p: {} },
  { at: '向全能者恳求', set: 'seek', dur: 7, p: {} },
  { at: '使你正直的家恢复完好', set: 'rebuild', dur: 8, p: {} },
  { at: '你的开头虽然微小', set: 'grow', dur: 8, p: {} },
  { at: '问问从前的世代', set: 'fathers', dur: 8, p: {} },
  { at: '我们在地上的日子只是影子', set: 'shadow', dur: 8, p: {} },
  { at: '从心里说出话来', set: 'teach', dur: 7, p: {} },
  { at: '没有泥沼', set: 'marsh', dur: 6, p: { wet: 1 } },
  { at: '就比别的草都先枯干', set: 'marsh', dur: 8, p: { wet: 0 } },
  { at: '他们的路都是这样', set: 'road', dur: 8, p: {} },
  { at: '他依靠的是蜘蛛的房子', set: 'web', dur: 7, p: { lean: 0 } },
  { at: '他抓紧房子', set: 'web', dur: 7, p: { lean: 1 } },
  { at: '在太阳底下青翠多汁', set: 'garden', dur: 7, p: {} },
  { at: '他的根缠绕着石堆', set: 'roots', dur: 7.5, p: {} },
  { at: '我没有见过你', set: 'gone', dur: 7, p: { out: 1 } },
  { at: '又有别的从尘土里长出来', set: 'gone', dur: 7, p: { out: 1, next: 1 } },
  { at: '上帝不会丢弃纯全的人', set: 'hand', dur: 8, p: {} },
  { at: '用笑声充满你的口', set: 'joy', dur: 7, p: {} },
  { at: '恶人的帐篷要化为乌有', set: 'vanish', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), marsh: { wet: 1 }, web: { lean: 0 }, gone: { out: 0, next: 0 } };

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K;
  const { above, along, bez, below, body, circle, dim, field, glow, ground, gust, heap, house, part, plain, rock, scale, shape, sheep, soul, tent, tree, tuft } = art(K);
  const line = (P, k, c, a, w = 1.4) => { if (k > 0.01) { path(part(P, k)); ink(c, a, w); } };
  const sun = (x, y, r) => { glow(x, y, r * 6, r * 6, GOLD, 0.7); ell(x, y, r, r); fill('#f4d58c'); ink(GOLD, 1, 1.2); };
  const day = (a, F = 214) => { const q = g.createLinearGradient(0, -80, 0, F); q.addColorStop(0, `rgba(40,64,112,${0.8 * a})`); q.addColorStop(1, `rgba(150,130,112,${0.72 * a})`); g.fillStyle = q; g.fillRect(L, -420, R - L, 420 + F); };
  /** 纸莎草：三棱的高秆，顶上一团散开的细丝。dry 枯了多少，枯了秆就从中间折下来 */
  const papyrus = (x, y, h, now, dry = 0, n = 0) => { const w = Math.sin(now * 0.8 + x) * 3 * (1 - dry), c = dry > 0.55 ? STRAW : GREEN, bend = dry * (n % 2 ? 1 : -1) * h * 0.42, kx = x + w * 0.5 + bend * 0.12, ky = y - h * (0.62 - dry * 0.1), tx = kx + w + bend, ty = ky - h * 0.38 * (1 - dry * 1.5); shape([[x, y], [x, y - h * 0.4, kx, ky], [kx + bend * 0.3, ky - h * 0.24 * (1 - dry * 0.6), tx, ty]]); ink(c, 1, 2.2); for (let m = 0; m < 17; m++) { const t = Math.PI * (1.04 + m / 17 * 0.92) + bend * 0.02, q = h * (0.2 - dry * 0.07) * (0.84 + RND[m][0] * 0.3); shape([[tx, ty], [tx + Math.cos(t) * q * 0.6, ty + Math.sin(t) * q * 0.9, tx + Math.cos(t) * q * 1.12, ty + Math.sin(t) * q * (0.75 - dry * 0.9) + q * 0.18]]); ink(c, 0.9, 0.9); } for (const e of [-1, 1]) { shape([[tx, ty], [tx + e * 5, ty + 2, tx + e * 9, ty - 4 + dry * 9]]); ink(c, 1, 1.5); } };
  /** 藤：主茎沿 P 长到 k，两边出叶 */
  const vine = (P, k, now, c = GREEN, f = '#2c6650', size = 7, every = 3) => { if (k <= 0.02) return; path(part(P, k)); ink(c, 1, 2); const n = Math.floor(k * (P.length - 1)); for (let m = 1; m <= n; m += every) { const [x, y] = P[m], [u, v] = P[m - 1], t = Math.atan2(y - v, x - u), z = size * cl((k * (P.length - 1) - m) / 5); for (const e of [-1, 1]) at(x, y, t + e * 1.05 + Math.sin(now + m) * 0.06, () => { shape([[0, 0], [z * 0.7, -z * 0.55, z * 1.7, 0], [z * 0.7, z * 0.55, 0, 0]]); fill(f); ink(c, 0.95, 0.9); seg(z * 0.3, 0, z * 1.3, 0, c, 0.5, 0.6); }); } };
  const spider = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { const q = (n - 1.5) * 0.55, w = Math.sin(now * 2 + n * 1.7 + e) * 0.8; path([[e * 4, q * 5], [e * 13, q * 14 - 7 + w], [e * 19, q * 23 + 3 + w]]); ink('236,206,166', 1, 1.5); } ell(0, 8, 7, 9); fill('#4a3438'); ink('236,206,166', 1, 1.2); for (const q of [5, 9]) seg(-3, q, 3, q, '236,206,166', 0.6, 0.8); ell(0, -3, 4.6, 4.4); fill('#5a4044'); ink('236,206,166', 1, 1.1); });
  /** 荆棘枯枝：从 (x, y) 往上斜 */
  const branch = (P, w) => { path(P); ink('128,98,84', 1, w + 1.6); path(P); ink('74,56,56', 1, w); };
  return {
    sit({ s, now }) { plain(214, now); circle(now, { who: s > 1.6 ? 3 : 0, talk: ramp(s, 1.6, 3) }); },

    wind({ s, now }) {
      // 约伯的话变成一阵风，从灰堆上刮出去，灰和草都往右倒
      const F = 214, k = ramp(s, 0.4, 2.6); plain(F, now, { clear: 0.8 }); heap(92, 187, 78, 27); soul(92, 177, 6, GOLD, now, { talk: 1 });
      for (let n = 0; n < 30; n++) { const [u, v, w] = RND[n + 40], t = mod(now * (0.3 + w * 0.15) + u, 1), sp = (v - 0.5) * 2, X = 104 + t * 420, Y = 176 + sp * (8 + t * 92) - t * 30, len = 9; const P = Array.from({ length: len }, (_, q) => [X + q * 7, Y + Math.sin(q * 0.55 + n + now * 1.4) * 5 + sp * q * 1.2]); path(P); ink(n % 4 ? PALE : GOLD, k * 0.9 * Math.sin(Math.PI * t), n % 3 ? 1.1 : 2); if (n % 3 === 0) { const [ex, ey] = P.at(-1); g.beginPath(); for (let q = 0; q < 5.4; q += 0.3) g.lineTo(ex + Math.sin(q) * (11 - q * 1.8), ey - 11 + Math.cos(q) * (11 - q * 1.8)); ink(PALE, k * 0.9 * Math.sin(Math.PI * t), 1.4); } }
      for (let n = 0; n < 50; n++) { const [u, v] = RND[n + 90], t = mod(now * 0.4 + u, 1); ell(110 + t * 420, 190 - v * 90 * t + Math.sin(now * 3 + n) * 3, 1.3, 1); fill(`rgba(196,196,206,${k * 0.8 * Math.sin(Math.PI * t)})`); }
      for (let x = -400; x < 810; x += 24) if (x < 10 || x > 180) { const b = k * (x > 90 ? 1 : 0) * 13; for (let n = -2; n <= 2; n++) { shape([[x + n * 2, F + 8], [x + n * 2 + b * 0.3, F - 2, x + n * 3.4 + b + Math.sin(now * 7 + x + n) * k * 1.8, F - 7 + b * 0.45]]); ink(GREEN, 0.75, 1.2); } }
    },

    level({ s, now }) {
      // 一杆天平：有红光压上去想把它压歪，它摆几下，又回到平的
      const F = 214, on = ramp(s, 0.8, 2), off = ramp(s, 3.4, 4.6); plain(F, now); above(0.8, 200, F);
      const t = 0.3 * on * (1 - off) + Math.sin(Math.max(0, s - 4.2) * 4) * 0.09 * off * (1 - ramp(s, 4.6, 6.8)); const P = scale(200, 92, 92, t);
      for (const [n, [x, y]] of P.entries()) for (const [u, v] of [[-9, -5], [0, -5], [9, -5], [-4, -12], [5, -12]]) { ell(x + u, y + v, 5, 4); fill('#8a7440'); ink(GOLD, 1, 1); }
      const X = lerp(P[1][0], 372, off), Y = lerp(P[1][1] - 26, F - 8, off); light(X, Y - (1 - on) * 60, 7, RED, on * (1 - 0.55 * off));
    },

    children({ s, now }) {
      // 十点光（七个儿子三个女儿）走过去，身后的脚印是红的；脚印聚到四周，长成一道带刺的红篱笆把他们围死，光就暗了
      const F = 116, go = ramp(s, 0, 3.4), wrap = ramp(s, 3.4, 5.6), out = ramp(s, 5.2, 7.2); sky(0.9); field(F);
      for (let n = 0; n < 10; n++) { const [ex, y] = [[128, 146], [196, 138], [268, 148], [338, 142], [92, 180], [166, 186], [236, 178], [306, 190], [130, 224], [262, 226]][n], x = lerp(ex - 190, ex, go), c = LAMP;
        for (let m = 0; m < 13; m++) { const fx = lerp(ex - 190, ex - 14, m / 12); if (fx > x - 6) continue; const t = cl(wrap * 1.7 - (12 - m) * 0.05), a = ((n * 13 + m) / 130) * TAU, tx = 210 + Math.cos(a) * 166 + Math.sin(m * 5 + n) * 6, ty = 186 + Math.sin(a) * 62 + Math.cos(m * 3) * 4; ell(lerp(fx, tx, t), lerp(y + 6 + (m % 2 ? 2 : -2), ty, t), 2.6, 1.6); fill(`rgba(${RED},0.9)`); }
        light(x, y, 5, c, 1 - 0.68 * out); }
      const h = ramp(s, 5, 7.4); if (h > 0.02) for (let n = 0; n < 104; n++) { const a = (n / 104) * TAU, [u, v] = RND[n + 30], x = 210 + Math.cos(a) * 166, y = 186 + Math.sin(a) * 62, q = (9 + v * 9) * h; shape([[x - 6, y + 4], [x + (u - 0.5) * 12, y - q * 0.6, x + (u - 0.5) * 22, y - q]]); ink(RED, 0.85, 1.4); seg(x + (u - 0.5) * 11, y - q * 0.5, x + (u - 0.5) * 11 + (n % 2 ? 6 : -6) * h, y - q * 0.75, RED, 0.8, 1); path([[x - 7, y + 3], [x, y - q * 0.3], [x + 8, y + 2]]); ink(RED, 0.6, 1.1); }
    },

    seek({ s, now }) {
      // 灰堆上的一点金光，一条细线往上求；上面的光慢慢落下来
      const F = 222, up = ramp(s, 0.6, 3.6), down = ramp(s, 3.4, 6); plain(F, now); above(down * 0.95, 200, F); heap(200, 194, 74, 28); soul(200, 184, 6.4, GOLD, now);
      const P = Array.from({ length: 40 }, (_, n) => [200 + Math.sin(n * 0.32 + now * 0.7) * 5 * (n / 40), 176 - n * 5.6]); line(P, up, GOLD, 0.95, 1.8); for (let m = 0; m < 4; m++) { const t = mod(now * 0.2 + m / 4, 1); if (t < up) light(...along(P, t), 2.2, GOLD, 0.9); }
    },

    rebuild({ s, now }) {
      // 塌了的家：碎砖回到墙上，一层层砌高，灯亮起来
      const F = 212, k = ramp(s, 0.6, 5), lit = ramp(s, 5, 6.6); plain(F, now); above(0.35 + 0.6 * k, 200, F);
      house(200, F + 4, 2.1, lit, 0.16 + 0.84 * k);
      for (let n = 0; n < 34; n++) { const [u, v, w, q] = RND[n + 10], t = cl(k * 1.5 - v * 0.5), x0 = 200 + (u - 0.5) * 250, y0 = F + 8 + w * 24, x1 = 200 + (q - 0.5) * 118, y1 = F - 10 - v * 72; if (t >= 1) continue; at(lerp(x0, x1, t), lerp(y0, y1, t) - Math.sin(Math.PI * t) * 24, q * 6 * (1 - t), () => { g.beginPath(); g.rect(-8, -4, 16, 8); fill('#4a3d48'); ink(CLAY, 1, 1); }); }
      soul(96, F - 2, 6, GOLD, now); light(96, F - 2, 6, HOLY, 0.3 * k);
    },

    grow({ s, now }) {
      // 一顶小帐篷、一只羊；后来满地是帐篷和羊群
      const F = 128, k = ramp(s, 1.6, 6.6); sky(0.95); field(F);
      const T = [[96, 168, 20], [300, 160, 22], [356, 196, 24], [36, 208, 24], [150, 150, 16], [246, 148, 15], [-60, 172, 24], [-170, 200, 28], [-290, 176, 25], [450, 170, 24], [560, 202, 28], [690, 178, 25]];
      T.forEach(([x, y, w], n) => { const a = cl(k * 1.9 - Math.abs(x - 200) / 420 - 0.1); if (a > 0.02) tent(x, y, w * lerp(0.6, 1, a), a, a); });
      for (let n = 0; n < 46; n++) { const [u, v, w] = RND[n + 60], x = u < 0.62 ? 20 + (u / 0.62) * 360 : -400 + (u - 0.62) / 0.38 * 1200, y = 206 + v * 44, a = cl(k * 2 - w * 0.9); if (a > 0.05 && Math.abs(x - 200) > 46) dim(a, () => sheep(x, y, 0.62 + v * 0.2, now, n % 2 ? 1 : -1)); }
      tent(200, 204, 34, 1); sheep(256, 214, 0.9, now); soul(162, 210, 6, GOLD, now);
    },

    fathers({ s, now }) {
      // 一代一代的人从远处排到眼前，最远的那点火一手一手传过来
      const F = 104, k = ramp(s, 0.8, 6.4); sky(1); field(F); const P = Array.from({ length: 41 }, (_, n) => { const u = n / 40, z = u ** 1.7; return [200 + Math.sin(u * 7.5) * (12 + z * 92), lerp(F + 5, 222, z)]; });
      path(P); ink(PALE, 0.35, 1.2); line(P, k, ELIPHAZ, 0.9, 2);
      for (let n = 0; n < 13; n++) { const u = n / 13, [x, y] = along(P, u), r = lerp(1.7, 6, u ** 1.4), on = cl((k - u) * 9); for (const e of [-1, 1, 0]) { const q = e ? 0.72 : 1, X = x + e * r * 4.4, Y = y - r + (e ? r * 0.9 * (e + (n % 2)) : 0); light(X, Y, r * q, LAMP, 0.75); light(X, Y, r * q, ELIPHAZ, on * (e ? 0.7 : 1)); } if (n % 4 === 1 && u > 0.05) tent(x + (n % 8 === 1 ? -1 : 1) * r * 17, y, r * 5, 0.3 + 0.7 * on); }
      const [ex, ey] = along(P, 1); soul(ex, ey - 6, 7, GOLD, now); if (k < 0.99) light(...along(P, k), 3.6, HOLY, 1);
    },

    shadow({ s, now }) {
      // 太阳走过去，树的影子跟着转、拉长、淡掉
      const F = 156, k = cl(s / 7), sx = lerp(60, 350, k), sy = 96 - Math.sin(Math.PI * lerp(0.1, 0.94, k)) * 62; sky(0.5); day(1 - 0.62 * ramp(s, 4.6, 7.6), F); sun(sx, sy + 24, 11); K.hills(F, L, R, 0.9); g.fillStyle = `rgb(${lerp(92, 30, k)},${lerp(84, 34, k)},${lerp(84, 58, k)})`; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, PALE, 0.6, 1);
      const dx = -(sx - 200) * 1.05, dy = 44 + Math.abs(sx - 200) * 0.14, a = 0.72 * (1 - 0.55 * ramp(s, 5, 7.6)); dim(a, () => { g.fillStyle = '#070b18'; path([[196, 178], [204, 178], [202 + dx * 0.7, 178 + dy * 0.7], [196 + dx * 0.7, 178 + dy * 0.7]]); g.closePath(); g.fill(); for (const [u, v, r] of [[-22, 0.72, 19], [22, 0.76, 20], [0, 1, 26]]) { ell(200 + dx * v + u, 178 + dy * v, r, r * 0.46); g.fillStyle = '#070b18'; g.fill(); } });
      tree(200, 179, 2.1, now); for (const [n, x] of [[0, 250], [1, 270], [2, 288]]) { const y = 186 + n * 9; ell(x + dx * 0.16, y + 8, 12 + Math.abs(dx) * 0.05, 2.4); fill(`rgba(7,11,24,${a})`); soul(x, y, 4.6, n ? LAMP : GOLD, now); }
    },

    teach({ s, now }) {
      // 夜里的一堆火：上一辈坐在一边，话从他们心里出来，到年轻人那里亮起来
      const F = 200, k = ramp(s, 0.8, 5.6); plain(F, now); tent(66, F + 2, 44, 0.8); glow(200, F + 6, 150, 80, ELIPHAZ, 0.5);
      for (const [a, b] of [[-15, 1], [15, -1]]) seg(200 + a, F + 22, 200 - a * 0.8, F + 14, '150,110,84', 1, 4); for (let n = -2; n <= 2; n++) { const h = (34 - Math.abs(n) * 8) * (0.8 + 0.2 * Math.sin(now * 5 + n * 2)); body([[200 + n * 6 - 5, F + 16], [200 + n * 6 - 6, F + 16 - h * 0.5, 200 + n * 5 + Math.sin(now * 3 + n) * 3, F + 16 - h], [200 + n * 6 + 6, F + 16 - h * 0.4, 200 + n * 6 + 5, F + 16]], `rgba(${ELIPHAZ},0.5)`, GOLD, 0.9, 1); }
      const A = [[102, 206], [122, 226], [148, 238]], B = [[298, 206], [280, 226], [254, 238]];
      A.forEach(([x, y], n) => { soul(x, y, 7, ELIPHAZ, now); for (let m = 0; m < 2; m++) { const [u, v] = B[(n + m) % 3], P = bez(x, y - 4, 200, y - 110 - n * 14 - m * 10, u, v - 6); line(P, cl(k * 1.4 - n * 0.14), ELIPHAZ, 0.75, 1.3); for (let q = 0; q < 3; q++) { const t = mod(now * 0.22 + q / 3 + n * 0.1, 1); if (t < k) light(...along(P, t), 2, GOLD, 0.9); } } });
      B.forEach(([x, y], n) => { soul(x, y, 5.4, LAMP, now); light(x, y, 5.4, GOLD, cl(k * 1.6 - 0.7 - n * 0.1)); });
    },

    marsh({ s, now, p }) {
      // 有水，纸莎草又高又密；水一退，它先枯了折下来，旁边矮的草还是绿的
      const F = 206, w = cl(p.wet), dry = cl((1 - w) * 1.25 - 0.1); plain(F, now, { far: 0.7 }); g.fillStyle = '#2c2a34'; g.fillRect(L, F, R - L, 300);
      if (w > 0.02) { const y = lerp(F + 40, F, w); g.fillStyle = `rgba(29,58,99,${0.4 + 0.6 * w})`; g.fillRect(L, y, R - L, 300); for (let r = 0; r < 5; r++) for (let x = L + mod(now * 9 + r * 31, 66) - 66; x < R; x += 66) { shape([[x, y + 5 + r * 9], [x + 11, y + 2 + r * 9, x + 22, y + 5 + r * 9]]); ink(WATER, 0.7 * w, 1.1); } }
      if (dry > 0.02) dim(dry, () => { for (let n = 0; n < 40; n++) { const [u, v, q] = RND[n + 150], x = L + u * (R - L), y = F + 6 + v * 60; path([[x, y], [x + 12 + q * 10, y + 4], [x + 18, y + 13], [x + 34, y + 15]]); ink('120,108,112', 0.9, 1.1); path([[x + 18, y + 13], [x + 8, y + 20]]); ink('120,108,112', 0.9, 1); } });
      for (let n = 0; n < 60; n++) { const [u, v] = RND[n + 200], x = L + u * (R - L); tuft(x, F + 3 + v * 6, 12 + v * 5, now, GREEN, 0.95); }
      for (let n = 0; n < 24; n++) { const [u, v] = RND[n + 260]; papyrus(-390 + n * 52 + u * 22, F + 5 + v * 8, 100 + v * 48, now, dry, n); }
    },

    road({ s, now }) {
      // 一条路走着走着进了干地；两边的草从绿变枯，走路的光越来越暗，前面的一点盼望也灭了
      const F = 110, k = ramp(s, 0.2, 5.6), out = ramp(s, 5, 7); sky(0.8); field(F, '#191c30'); const P = Array.from({ length: 41 }, (_, n) => { const u = n / 40; return [200 + Math.sin(u * 6) * 74 * (1 - u) ** 0.9, lerp(300, F, u ** 0.62)]; });
      const wd = (u) => lerp(58, 3, u ** 0.7), A = P.map(([x, y], n) => [x - wd(n / 40), y]), B = P.map(([x, y], n) => [x + wd(n / 40), y]).reverse(); path([...A, ...B]); g.closePath(); fill('#2b2c44'); path(A); ink(PALE, 0.7, 1.1); path(B); ink(PALE, 0.7, 1.1);
      for (let n = 0; n < 90; n++) { const [u, v] = RND[n + 100], y = F + 8 + v * v * 160, x = L + u * (R - L), q = 1 - cl((y - F) / 110), near = P.reduce((a, b) => (Math.abs(b[1] - y) < Math.abs(a[1] - y) ? b : a)); if (Math.abs(x - near[0]) < 16 + (y - F) * 0.42) continue; tuft(x, y, 5 + (y - F) * 0.11, now, q > 0.45 ? STRAW : GREEN, 0.85, q > 0.45 ? 0.8 : 0); }
      light(200, F - 20, 5, GOLD, 1 - out); ring(200, F - 20, 5, GOLD, out * 0.7, 1.1); const [x, y] = along(P, 0.22 + k * 0.42); light(x, y - 6, lerp(9, 5, k), RED, lerp(1, 0.6, out));
    },

    web({ s, now, p }) {
      // 两根枯枝中间一张网。那点光先挨近；一靠上去，网就从一边裂开，塌下来
      const F = 226, q = cl(p.lean), tear = q > 0.02 ? ramp(q, 0.3, 1) : 0; plain(F, now);
      branch([[70, 300], [78, 200], [66, 130], [84, 60], [76, 10]], 7); branch([[78, 200], [52, 170], [34, 150]], 4); branch([[84, 60], [130, 26], [210, 16], [300, 32]], 4.5); branch([[338, 300], [326, 210], [336, 130], [316, 54], [300, 32]], 7); branch([[336, 130], [362, 104], [370, 78]], 4); branch([[300, 32], [326, 6]], 3.5);
      const c = [204, 118], N = 14, sag = (n, u) => { const a = (n / N) * TAU + 0.12, r = [118, 124, 112, 100, 98, 106, 122, 122, 112, 98, 92, 90, 98, 110][n % N] * u, x = c[0] + Math.cos(a) * r, y = c[1] + Math.sin(a) * r * 0.86; const right = cl((x - c[0] + 40) / 130), fall = tear * right; return [x - fall * 90 + Math.sin(now * 1.4 + n) * (0.5 + fall * 2), y + fall * (74 + 24 * u) + tear * 5]; };
      for (let n = 0; n < N; n++) { const cut = tear > 0.35 && (n < 4 || n > 11); path([sag(n, 0), sag(n, 0.5), sag(n, cut ? 0.9 : 1)]); ink(LAMP, 0.85, 1); }
      for (let m = 1; m < 12; m++) for (let n = 0; n < N; n++) { if (tear > 0.3 && (n === 0 || n === 13 || (n + m * 3) % 7 === 0)) continue; const a = sag(n, m / 12.6), b = sag((n + 1) % N, m / 12.6), mx = (a[0] + b[0]) / 2 + (c[0] - (a[0] + b[0]) / 2) * 0.05, my = (a[1] + b[1]) / 2 + (c[1] - (a[1] + b[1]) / 2) * 0.05 + 1; shape([a, [mx, my, ...b]]); ink(LAMP, 0.6, 0.8); if ((n * 5 + m * 3) % 11 === 0) { ell(a[0], a[1], 1.4, 1.6); fill(`rgba(${LAMP},0.95)`); } }
      const [sx, sy] = sag(9, 0.42); spider(sx, sy + 4, 0.85, now);
      const x = q > 0.02 ? lerp(290, 226, ramp(q, 0, 0.6)) : lerp(370, 290, ramp(s, 1, 4)), y = lerp(150, F - 6, ramp(q, 0.4, 1)); light(x, y, 8, RED, 1);
      if (tear > 0.4) for (let n = 0; n < 7; n++) { const [u, v] = RND[n + 30]; shape([[x - 16 + u * 32, y - 22 - v * 40], [x - 20 + v * 30, y - 10, x - 12 + u * 26, y + 5]]); ink(LAMP, 0.8 * tear, 0.9); }
    },

    garden({ s, now }) {
      // 太阳底下，嫩枝从一处长出来，爬满矮石墙围着的园子
      const F = 168, k = ramp(s, 0.3, 5.8); sky(0.4); day(0.95, F); sun(316, 62, 14); K.hills(F, L, R, 0.9); g.fillStyle = '#2b3038'; g.fillRect(L, F, R - L, 400); seg(L, F, R, F, PALE, 0.5, 1);
      for (let r = 0; r < 2; r++) for (let x = L + (r % 2) * 11; x < R; x += 23) rock(x, F + 10 - r * 10, 12, 11, PALE, '#4a4c60');
      for (let e = -5; e <= 5; e++) { const V = Array.from({ length: 34 }, (_, n) => { const u = n / 33; return [200 + e * u * 105 + Math.sin(u * 8 + e) * 9, lerp(226, 214 + (Math.abs(e) % 3) * 17 - (Math.abs(e) % 2) * 24, u) + Math.sin(u * 9 + e * 2) * 7]; }); vine(V, cl(k * 1.15 - Math.abs(e % 3) * 0.04), now, GREEN, e % 2 ? '#2f7358' : '#286048', 7.5, 2); }
      vine(bez(200, 230, 176, 150, 224, 92, 24), k, now, '178,230,160', '#3f8a62', 9, 2); vine(bez(200, 230, 226, 170, 160, 118, 24), k, now, '178,230,160', '#3f8a62', 8, 2);
      light(200, 228, 6, RED, 0.9);
    },

    roots({ s, now }) {
      // 地底下切开看：根一条条绕过石头，把石堆抱住
      const F = 92, k = ramp(s, 0.6, 6); plain(F, now); g.fillStyle = '#1b1722'; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, CLAY, 0.9, 1.4); for (let n = 0; n < 130; n++) { const [u, v] = RND[n + 60]; ell(L + u * (R - L), F + 8 + v * 180, 1.2, 0.8); fill(`rgba(${CLAY},0.35)`); }
      const S = [[200, 176, 34, 40], [138, 188, 27, 30], [262, 190, 28, 32], [168, 228, 34, 34], [234, 230, 34, 33], [102, 230, 26, 30], [300, 232, 28, 30]]; for (const [x, y, w, h] of S) rock(x, y, w, h, PALE, '#39415e'); for (const [x, y] of [[-40, 170], [-130, 220], [-250, 180], [-340, 228], [430, 180], [520, 226], [640, 176], [740, 220]]) rock(x, y, 24, 24, PALE, '#2a3048');
      const Q = [[[200, F], [196, 116], [172, 138], [164, 164], [168, 188], [140, 194], [122, 206], [131, 236]], [[200, F], [206, 118], [232, 140], [236, 166], [230, 190], [262, 196], [280, 208], [270, 238]], [[200, F], [184, 108], [128, 126], [104, 158], [108, 190], [82, 204], [70, 236]], [[200, F], [220, 110], [278, 128], [296, 160], [292, 194], [322, 206], [332, 238]], [[200, F], [201, 128], [214, 146], [204, 182], [202, 212], [200, 244]]];
      Q.forEach((c, n) => { const P = []; for (let m = 0; m < c.length - 1; m++) { const a = c[Math.max(0, m - 1)], b = c[m], d = c[m + 1], e = c[Math.min(c.length - 1, m + 2)]; for (let q = 0; q < 8; q++) { const t = q / 8, f = (i) => 0.5 * (2 * b[i] + (d[i] - a[i]) * t + (2 * a[i] - 5 * b[i] + 4 * d[i] - e[i]) * t * t + (3 * b[i] - a[i] - 3 * d[i] + e[i]) * t * t * t); P.push([f(0), f(1)]); } } const kk = cl(k * 1.2 - n * 0.04); line(P, kk, STRAW, 1, 3.4); P.forEach(([x, y], m) => { if (m % 5 === 2 && m / P.length < kk - 0.05) { const e = m % 2 ? 1 : -1; shape([[x, y], [x + e * 7, y + 3, x + e * 11, y + 10]]); ink(STRAW, 0.8, 1.1); } }); });
      for (const e of [-1, 0, 1]) vine(bez(200, F, 200 + e * 26, F - 30, 200 + e * 52, F - 40 - (e ? 0 : 22), 18), 1, now, GREEN, '#2f7358', 7.5, 3); light(200, F - 3, 5.4, RED, 0.9);
    },

    gone({ s, now, p }) {
      // 植物连根被拔起来，石头中间只剩一个空坑；后来别的芽从土里冒出来
      const F = 178, o = cl(p.out), n1 = cl(p.next), y = F - o * 210; plain(F, now); for (const [x, w, h] of [[138, 26, 24], [266, 28, 26], [104, 18, 16], [304, 19, 18], [-60, 24, 20], [-210, 28, 24], [460, 26, 22], [640, 26, 24]]) rock(x, F + 14, w, h);
      if (o > 0.05) { ell(200, F + 13, 36 * cl(o * 3), 9 * cl(o * 3)); fill('#05070f'); ink(CLAY, 0.95, 1.4); for (let n = 0; n < 16; n++) { const [u, v] = RND[n + 20]; ell(200 + (u - 0.5) * 106, F + 22 + v * 12, 2.6, 1.8); fill('#5a4640'); } }
      if (o < 0.98) dim(1 - ramp(o, 0.75, 0.98), () => { for (const e of [-2, -1, 0, 1, 2]) { vine(bez(200, y + 8, 200 + e * 20, y - 34, 200 + e * 38, y - 44 - (2 - Math.abs(e)) * 16, 18), 1, now, GREEN, '#2f7358', 7.5, 3); if (o > 0.03) { shape([[200, y + 8], [200 + e * 8, y + 28, 200 + e * 15 + Math.sin(now * 2 + e) * 2, y + 44]]); ink(STRAW, 1, 2); } } light(200, y + 4, 5.4, RED, 0.9); });
      const lie = ramp(o, 0.8, 1); dim(lie, () => at(292, F + 62, 1.35, () => { for (const e of [-2, -1, 0, 1, 2]) { vine(bez(0, 0, e * 14, -34, e * 24, -46 - (2 - Math.abs(e)) * 10, 18), 1, 0, STRAW, '#5a4a34', 6, 3); shape([[0, 0], [e * 7, 16, e * 13, 32]]); ink(STRAW, 0.9, 1.6); } })); light(292, F + 60, 4.6, RED, 0.35 * lie);
      for (let n = 0; n < 40; n++) { const [u, v] = RND[n + 70], a = cl(n1 * 2.2 - v * 1.1), x = L + u * (R - L), q = F + 10 + (n % 5) * 10; if (a > 0.03) { shape([[x, q], [x - 1, q - 9 * a, x, q - 17 * a]]); ink(GREEN, 1, 1.5); for (const e of [-1, 1]) { shape([[x, q - 15 * a], [x + e * 8 * a, q - 25 * a, x + e * 11 * a, q - 16 * a], [x + e * 5 * a, q - 12 * a, x, q - 15 * a]]); fill('#3f8a62'); ink('178,230,160', 1, 0.8); } } }
      for (const x of [186, 200, 215]) if (n1 > 0.05) { const h = (30 + (x === 200 ? 12 : 0)) * n1; shape([[x, F + 13], [x - 2, F + 13 - h * 0.5, x, F + 13 - h]]); ink(GREEN, 1, 1.8); for (const e of [-1, 1]) { shape([[x, F + 15 - h], [x + e * 9, F + 2 - h, x + e * 13, F + 13 - h], [x + e * 6, F + 18 - h, x, F + 15 - h]]); fill('#3f8a62'); ink('178,230,160', 1, 0.9); } }
    },

    hand({ s, now }) {
      // 左边高处的金光有上面的光罩着；右边那点红光往坡下滑，没有东西拉住它
      const F = 150, k = ramp(s, 1.4, 6); sky(0.95); K.hills(246, L, R, 0.9); above(0.95, 110, F + 2); g.fillStyle = '#0d142a'; g.fillRect(L, 246, R - L, 300); seg(L, 246, R, 246, PALE, 0.6, 1.1); body([[L, 400], [L, F], [196, F], [238, F + 6, 258, F + 30], [306, 400]], '#1b2747', PALE, 0.9, 1.4); for (let n = 1; n < 6; n++) seg(L, F + n * 15, 205 + n * 9, F + n * 15, PALE, 0.13, 0.7);
      soul(110, F - 8, 8, GOLD, now); ring(110, F - 8, 14, HOLY, 0.7, 1.2);
      const P = [[196, F - 7], [220, F - 5], [242, F + 6], [258, F + 24], [268, F + 48], [280, F + 78]], [x, y] = along(P, k); for (let n = 0; n < 12; n++) { const t = n / 12 * k; const [u, v] = along(P, t); ell(u - 3, v + 6, 1.8, 1.2); fill(`rgba(${RED},0.7)`); } light(x + 4, y, 7, RED, lerp(1, 0.65, k)); if (k > 0.1) for (let n = 0; n < 6; n++) { const t = mod(now * 0.7 + n / 6, 1); ell(x + 8 + n * 3, y + 6 + t * 40, 1.8, 1.5); fill(`rgba(${PALE},${0.8 * (1 - t)})`); }
    },

    joy({ s, now }) {
      // 笑声从约伯这里一圈圈出去，一顶顶帐篷跟着亮
      const F = 196, k = ramp(s, 0.4, 5); plain(F, now); for (const [n, [x, y, w]] of [[74, 200, 34], [326, 200, 36], [6, 224, 38], [398, 222, 36], [-110, 204, 36], [-240, 220, 40], [500, 204, 36], [640, 222, 40]].entries()) tent(x, y, w, cl(k * 2.2 - Math.abs(x - 200) / 240));
      glow(200, F - 6, 150 * k, 100 * k, GOLD, 0.6); for (let n = 0; n < 6; n++) { const t = mod(now * 0.2 + n / 6, 1); g.beginPath(); g.arc(200, F - 6, 14 + t * 150 * k, Math.PI * 1.04, Math.PI * 1.96); ink(GOLD, 0.8 * (1 - t) * k, 1.6); }
      for (let n = 0; n < 34; n++) { const [u, v, w] = RND[n + 80], t = mod(now * (0.14 + w * 0.1) + u, 1), a = Math.PI * (1.08 + v * 0.84), d = 18 + t * 150; light(200 + Math.cos(a) * d, F - 6 + Math.sin(a) * d * 0.9, 1.7 + w, n % 3 ? GOLD : HOLY, k * Math.sin(Math.PI * t)); }
      soul(200, F - 6, 9, GOLD, now); [[150, 214], [176, 226], [232, 226], [256, 213]].forEach(([x, y], n) => { soul(x, y, 5, LAMP, now, { a: cl(k * 2 - n * 0.2) }); });
    },

    vanish({ s, now }) {
      // 红的帐篷被风吹成灰，只剩几根木桩；旁边恨人的光罩上一层暗布一样的影子
      const F = 206, k = ramp(s, 1.4, 6.6); plain(F, now); gust(70, 200, now, 0.75 * ramp(s, 0.6, 2));
      const X = 170; g.save(); g.beginPath(); g.rect(lerp(X - 130, X + 130, k), -100, 700, 420); g.clip(); tent(X, F + 4, 76, 1 - k); glow(X, F - 20, 70, 50, RED, 0.5 * (1 - k)); g.restore();
      for (const e of [-1, 1]) { seg(X + e * 94, F + 8, X + e * 88, F - 10, GOLD, 0.9, 3); path([[X + e * 91, F - 2], [X + e * 70, F + 6], [X + e * 56, F + 3], [X + e * 44, F + 9]]); ink(PALE, 0.7 * k, 1.1); } seg(X, F + 5, X, F - 30, '150,120,100', k, 3.6); path([[X, F - 30], [X + 4, F - 36], [X + 1, F - 41]]); ink('150,120,100', k, 2);
      if (k > 0.02) for (let n = 0; n < 90; n++) { const [u, v, w] = RND[n + 5], t = mod(now * (0.25 + w * 0.2) + u, 1), x0 = lerp(X - 70, X + 70, Math.min(k, u * 0.3 + k * 0.7)); ell(x0 + t * 230, F - 4 - v * 54 - t * 40 + Math.sin(now * 3 + n) * 4, 1.7, 1.2); fill(`rgba(${w > 0.5 ? RED : '180,176,186'},${0.9 * Math.sin(Math.PI * t) * (k < 0.97 ? 1 : 0.55)})`); }
      for (const [n, [x, y]] of [[296, 212], [324, 224], [350, 210]].entries()) { light(x, y, 6, RED, lerp(1, 0.38, k)); }
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
