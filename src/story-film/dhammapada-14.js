// 《法句经》第 14 章（佛陀品）十八首偈的画面。说法和第 1 章一样：一点光 = 一个人的心，未定蓝白，恶与贪 红，清净 金。
// 佛不画样子：只是一团带细芒的金光；天神白光。下面的 dp 是第 14–18 章共用的小件。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { brushes } from './mangala-sutta-kit.js';
import { props } from './genesis-kit.js';

export const RED = '226,104,80', ORA = '244,164,96', WHITE = '246,248,255', LEAF = '142,200,170', FOOD = '226,206,150', WALL = '#17233f', LAND = '#111a33';
export const mod = (a, m) => ((a % m) + m) % m;
export const RND = (() => { const r = seeded(211); return Array.from({ length: 400 }, () => [r(), r(), r(), r()]); })();

/** 第 14–18 章共用的小件：在《吉祥经》那套画笔上再搭一层 */
export function dp(K) {
  const B = brushes(K), { g, at, dim, ell, fill, glow, grass, ground, hills, ink, light, path, ring, seg, shape, sky } = B;
  const mote = (x, y, r, c, a = 1) => { if (a <= 0.01 || r <= 0.05) return; ell(x, y, r, r); fill(`rgba(${c},${cl(a)})`); };
  /** 一颗心：蓝白打底，red 有多红，gold 有多金 */
  const mind = (x, y, r, now, { red = 0, gold = 0, a = 1 } = {}) => { const q = r * (1 + 0.05 * Math.sin(now * 2.2 + x)); light(x, y, q, LAMP, a * (1 - Math.max(red, gold))); light(x, y, q, RED, a * red); light(x, y, q, GOLD, a * gold); };
  /** 怒气：一圈往外窜的火舌 */
  const flames = (x, y, r, len, a, now, c = RED, m = 14) => { if (a <= 0.01) return; for (let n = 0; n < m; n++) { const t = (n / m) * TAU, k = len * (0.6 + 0.4 * Math.sin(now * 4 + n * 2.3)), b = 0.18; g.beginPath(); g.moveTo(x + Math.cos(t - b) * r, y + Math.sin(t - b) * r); g.quadraticCurveTo(x + Math.cos(t - 0.05) * (r + k * 0.6), y + Math.sin(t - 0.05) * (r + k * 0.6), x + Math.cos(t + 0.12) * (r + k), y + Math.sin(t + 0.12) * (r + k)); g.quadraticCurveTo(x + Math.cos(t + 0.16) * (r + k * 0.4), y + Math.sin(t + 0.16) * (r + k * 0.4), x + Math.cos(t + b) * r, y + Math.sin(t + b) * r); fill(`rgba(${c},${0.28 * a})`); ink(c, 0.9 * a, 1); } };
  /** 从左往右的大风 */
  const gust = (now, a, y0 = -30, y1 = 216) => { if (a <= 0.01) return; for (let n = 0; n < 34; n++) { const [q, w, e] = RND[n], y = lerp(y0, y1, n / 34), x = L - 160 + mod(q * 1400 + now * (150 + w * 90), 1400), len = 90 + e * 120, pts = []; for (let d = 0; d <= len; d += 8) pts.push([x + d, y + Math.sin((x + d) * 0.02 + n) * 5]); path(pts); ink(n % 4 ? PALE : LAMP, a * (0.35 + 0.35 * w), n % 3 ? 0.8 : 1.4); if (n % 3 === 0) { const [ex, ey] = pts.at(-1); g.beginPath(); for (let t = 0; t < 5; t += 0.3) g.lineTo(ex + Math.sin(t) * (8 - t * 1.3), ey - 8 + Math.cos(t) * (8 - t * 1.3)); ink(PALE, a * 0.6, 0.9); } } };
  /** 夜里的一片平地 */
  const field = (y, { clear = 1, far = 0.8, tufts = 60 } = {}) => { sky(clear); hills(y, far); ground(y); if (tufts) grass(y + 10, y + 70, tufts); };
  /** 一条土路，横着穿过去 */
  const lane = (y, h = 26) => { g.fillStyle = 'rgba(74,66,56,0.6)'; g.fillRect(L, y, R - L, h); seg(L, y, R, y, GOLD, 0.5, 1); seg(L, y + h, R, y + h, GOLD, 0.5, 1); };
  /** 黑影：一团团翻着的暗云，边上一点红 */
  const murk = (x, y, w, h, a, now, m = 16) => { if (a <= 0.01) return; for (let n = 0; n < m; n++) { const [q, e, z] = RND[n + 40], cx = x + (q - 0.5) * w + Math.sin(now * 0.7 + n) * 5, cy = y + (e - 0.5) * h + Math.cos(now * 0.6 + n * 2) * 4, r = (0.16 + z * 0.14) * Math.min(w, h * 1.6); glow(cx, cy, r * 1.5, r * 1.1, '3,4,10', 0.9 * a); } for (let n = 0; n < m; n++) { const [q, e, z] = RND[n + 40], cx = x + (q - 0.5) * w + Math.sin(now * 0.7 + n) * 5, cy = y + (e - 0.5) * h + Math.cos(now * 0.6 + n * 2) * 4, r = (0.13 + z * 0.12) * Math.min(w, h * 1.6), t = now * 0.3 + n * 1.7; g.beginPath(); for (let i = 0; i <= 22; i++) { const u = i / 22, k = r * (1 - u * 0.8); g.lineTo(cx + Math.cos(t + u * 6.5) * k, cy + Math.sin(t + u * 6.5) * k * 0.7); } ink('176,84,84', 0.5 * a, 1.1); } };
  /** 布包袱：底在 (x, y) */
  const sack = (x, y, k = 1, c = GOLD, f = '#2a2f4c') => at(x, y, 0, () => { g.scale(k, k); shape([[-3, -17], [-15, -13, -13, -2], [-8, 1, 0, 1], [8, 1, 13, -2], [15, -13, 3, -17]]); g.closePath(); fill(f); ink(c, 1, 1.2); shape([[-3, -17], [-8, -24, -2, -22], [1, -26, 3, -17]]); ink(c, 1, 1.2); seg(-4, -17, 4, -17, c, 1, 1.8); shape([[-6, -13], [-9, -7, -6, -3]]); ink(c, 0.5, 0.8); shape([[5, -13], [8, -7, 6, -3]]); ink(c, 0.5, 0.8); });
  /** 绳编的矮床：床面中点在 (x, y) */
  const cot = (x, y, w = 60, c = PALE) => { for (const e of [-1, 1]) { seg(x + e * w * 0.44, y - 3, x + e * w * 0.44, y + 15, c, 0.95, 2.6); seg(x + e * w * 0.38, y + 2, x + e * w * 0.38, y + 11, c, 0.5, 1.6); } path([[x - w * 0.5, y + 2], [x - w * 0.42, y - 5], [x + w * 0.5, y - 5], [x + w * 0.42, y + 2]]); g.closePath(); fill('#26345a'); ink(c, 0.95, 1.2); for (let n = 1; n < 9; n++) { const u = n / 9; seg(x - w * 0.5 + u * w * 0.92, y + 2, x - w * 0.42 + u * w * 0.92, y - 5, c, 0.4, 0.6); } };
  /** 树下有石栏杆的小祠：底边中点在 (x, y) */
  const shrine = (x, y, k, now) => { B.tree(x, y - 8 * k, k * 0.95, now, 1); at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.rect(-34, -9, 68, 9); fill('#22304f'); ink(PALE, 0.9, 1); for (let n = -3; n <= 3; n++) { g.beginPath(); g.rect(n * 10 - 2.4, -26, 4.8, 17); fill('#2c3a60'); ink(PALE, 0.9, 0.8); mote(n * 10, -19, 1.4, GOLD, 0.9); } for (const e of [-22, -16]) seg(-33, e, 33, e, PALE, 0.9, 1.6); }); };
  /** 天上的楼：筒形的圆顶，顶上一排小尖 */
  const mansion = (x, y, k, a, now) => dim(a, () => { glow(x, y - 30 * k, 110 * k, 70 * k, WHITE, 0.3); at(x, y, 0, () => { g.scale(k, k); for (const [w, y0, h] of [[104, 0, 24], [84, -30, 18]]) { g.beginPath(); g.rect(-w / 2, y0 - h, w, h); fill('#2a3966'); ink(WHITE, 0.95, 1.1); const m = w > 90 ? 7 : 6; for (let n = 0; n <= m; n++) seg(-w / 2 + 4 + (n * (w - 8)) / m, y0 - h, -w / 2 + 4 + (n * (w - 8)) / m, y0, WHITE, 0.8, 1.6); for (let n = 0; n < m; n++) mote(-w / 2 + 4 + ((n + 0.5) * (w - 8)) / m, y0 - h * 0.45, 2, GOLD, 0.8 + 0.2 * Math.sin(now * 2 + n)); if (w > 90) { g.beginPath(); g.rect(-w / 2 - 2, y0 - h - 6, w + 4, 6); fill('#34426f'); ink(WHITE, 0.9, 1); for (let n = 0; n <= 14; n++) seg(-w / 2 + (n * w) / 14, y0 - h - 6, -w / 2 + (n * w) / 14, y0 - h, WHITE, 0.6, 0.8); } else { const top = (u) => y0 - h - 18 * Math.sqrt(Math.max(0, 1 - (2 * u - 1) ** 6)); g.beginPath(); for (let n = 0; n <= 40; n++) g.lineTo(-w / 2 + (w * n) / 40, top(n / 40)); g.closePath(); fill('#3a4878'); ink(WHITE, 1, 1.3); for (let n = 1; n < 10; n++) seg(-w / 2 + (w * n) / 10, y0 - h, -w / 2 + (w * n) / 10, top(n / 10), WHITE, 0.35, 0.7); for (const u of [-26, 0, 26]) { g.beginPath(); g.moveTo(u - 5, y0 - h); g.bezierCurveTo(u - 10, y0 - h - 6, u - 5, y0 - h - 11, u, y0 - h - 12); g.bezierCurveTo(u + 5, y0 - h - 11, u + 10, y0 - h - 6, u + 5, y0 - h); g.closePath(); fill('#5a4a34'); ink(GOLD, 0.95, 1.1); } for (let n = 1; n < 6; n++) { const fx = -w / 2 + (w * n) / 6; seg(fx, y0 - h - 17, fx, y0 - h - 24, GOLD, 1, 1.4); mote(fx, y0 - h - 21, 1.9, GOLD, 1); } } } }); });
  /** 打了戳记的金币：不圆整 */
  const coin = (x, y, r, turn = 1, a = 1, rot = 0) => at(x, y, rot, () => { const w = Math.max(0.14, Math.abs(turn)); path([[-r * w, -r * 0.55], [-r * 0.4 * w, -r], [r * 0.6 * w, -r * 0.9], [r * w, -r * 0.2], [r * 0.85 * w, r * 0.7], [0, r], [-r * 0.85 * w, r * 0.6]]); g.closePath(); fill(`rgba(168,120,52,${a})`); ink('255,226,158', a, r > 8 ? 1.6 : 0.9); if (w > 0.4) for (const [cx, cy] of [[-0.3, -0.3], [0.35, -0.1], [-0.1, 0.4]]) mote(cx * r * w, cy * r, r * 0.14, '255,236,186', a * 0.95); });
  /** 一根绳/线，画到 q */
  const cord = (x0, y0, cx, cy, x1, y1, q, c = RED, a = 0.95, w = 1.7) => { if (q <= 0.01 || a <= 0.01) return; path(B.part(B.curve(x0, y0, cx, cy, x1, y1), q)); ink(c, a, w); };
  /** 立在地上的一根旗杆，布条往右飘。down 倒下去多少 */
  const flag = (x, y, h, c, now, down = 0) => at(x, y, 1.5 * down, () => { seg(0, 0, 0, -h, GOLD, 1, 2.2); const top = [], bot = []; for (let n = 0; n <= 14; n++) { const u = n / 14, w = Math.sin(now * 3 - u * 5) * 4 * u * (1 - down); top.push([u * h * 0.55, -h + 2 + w]); bot.push([u * h * 0.5, -h + 2 + h * 0.24 * (1 - u * 0.35) + w]); if (down) { top[n][0] *= 1 - down * 0.2; bot[n][0] *= 1 - down * 0.1; } } path([...top, ...bot.reverse()]); g.closePath(); fill(`rgba(${c},0.35)`); ink(c, 1, 1.3); });
  /** 坐着的一块草垫 */
  const mat = (x, y, w = 18, c = LEAF) => { ell(x, y, w, w * 0.24); fill('#22382f'); ink(c, 0.7, 0.9); };
  /** 贪、恨那类的一小团：带刺的暗红 */
  const burr = (x, y, r, a, now, n = 0) => dim(a, () => { ell(x, y, r, r * 0.9); fill('#4a1c22'); ink(RED, 1, 1.2); for (let m = 0; m < 8; m++) { const t = (m / 8) * TAU + n + Math.sin(now * 0.8 + n) * 0.1; seg(x + Math.cos(t) * r, y + Math.sin(t) * r * 0.9, x + Math.cos(t) * r * 1.7, y + Math.sin(t) * r * 1.6, RED, 0.9, 1.1); } });
  return { ...B, burr, coin, cord, cot, field, flag, flames, gust, lane, mansion, mat, mind, mote, murk, sack, shrine };
}

export const BEATS = [
  { at: '不会再被夺回', set: 'win', dur: 7, p: {} },
  { at: '没有足迹可循', set: 'sand', dur: 7.5, p: {} },
  { at: '像一张缠人的网', set: 'net', dur: 7, p: {} },
  { at: '连天神都羡慕他们', set: 'grove', dur: 6.5, p: {} },
  { at: '生而为人很难', set: 'born', dur: 7, p: {} },
  { at: '凡人的性命活下去很难', set: 'frail', dur: 7, p: {} },
  { at: '诸佛出世很难', set: 'rise', dur: 7.5, p: {} },
  { at: '一切恶都不做', set: 'good', dur: 8, p: {} },
  { at: '把自己的心洗干净', set: 'wash', dur: 7, p: {} },
  { at: '是最高的苦行', set: 'patient', dur: 7, p: {} },
  { at: '算不上沙门', set: 'harass', dur: 6.5, p: {} },
  { at: '吃饭知道分量', set: 'meal', dur: 6.5, p: {} },
  { at: '住在偏僻的地方', set: 'lonely', dur: 7, p: {} },
  { at: '天上下金币雨', set: 'coins', dur: 7.5, p: {} },
  { at: '就连天上的欲乐', set: 'heaven', dur: 7.5, p: {} },
  { at: '人被恐惧追赶时', set: 'flee', dur: 6.5, p: { come: 0.45 } },
  { at: '这样的依靠并不安稳', set: 'flee', dur: 6.5, p: { come: 1 } },
  { at: '另一个人皈依了', set: 'refuge', dur: 7, p: {} },
  { at: '四条真理', set: 'truths', dur: 8, p: {} },
  { at: '这样的依靠才安稳', set: 'refuge', dur: 7, p: { safe: 1 } },
  { at: '良种的骏马', set: 'horse', dur: 6.5, p: {} },
  { at: '那一家就兴旺安乐', set: 'home', dur: 7, p: {} },
  { at: '僧团和合是快乐的', set: 'joy', dur: 7.5, p: {} },
  { at: '渡过了忧愁和悲叹', set: 'give', dur: 7.5, p: {} },
  { at: '没有人能算得出有多少', set: 'merit', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { flee: { come: 0 }, refuge: { safe: 0 } });

const sets = (K) => {
  const D = dp(K), { g, along, at, bird, bowl, buddha, burr, coin, cord, cot, curve, deer, deva, dim, ell, field, fill, flame, flames, flower, glow, grass, ground, gust, hills, hooks, hut, ink, jar, lane, light, mansion, mat, mind, mote, murk, part, path, pool, ring, road, sack, say, seat, seg, shape, shrine, sky, smoke, steps, tangle, tree, dawn, horse } = D;
  const { fish, ox } = props(K);

  return {
    win({ s, now }) {
      field(232, { tufts: 40 });
      const H = (x) => 240 - 100 * Math.max(0, 1 - (Math.abs(x - 200) / 150) ** 1.25) - Math.max(0, 1 - Math.abs(x - 200) / 160) * (7 * Math.sin(x * 0.13) + 5 * Math.sin(x * 0.29 + 1)), pts = []; for (let x = -60; x <= 460; x += 6) pts.push([x, H(x)]);
      path(pts); g.lineTo(460, 260); g.lineTo(-60, 260); g.closePath(); fill('#1c2947'); path(pts); ink(LAMP, 0.95, 1.5);
      for (let n = 1; n < 7; n++) { path(pts.filter(([x]) => Math.abs(x - 200) < 150 - n * 6).map(([x, y]) => [x, y + n * 7 + n * n * 0.8])); ink(PALE, 0.3 - n * 0.03, 0.7); } for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 100], x = 76 + a * 248, y = lerp(H(x) + 8, 244, b); path([[x - 7 - c * 6, y + 4], [x - 4, y - 3 - c * 3], [x + 4, y - 4], [x + 8 + c * 5, y + 4]]); ink(PALE, 0.55, 1); }
      // 红的从两边冲上来，冲到一半都滑下去，熄了
      for (let n = 0; n < 14; n++) { const e = n % 2 ? 1 : -1, [q, w] = RND[n], up = ramp(s, 0.1 + q * 0.7, 2.4 + q * 0.5), dn = ramp(s, 2.9 + w * 0.7, 5 + w * 0.9), t = lerp(lerp(0, 0.72, up), 0.02, dn), x = 200 + e * lerp(142 + q * 40, 28, t), y = H(x) - 6, a = lerp(1, 0.5, dn); for (let m = 1; m < 6; m++) { const px = x + e * m * 7 * (dn > 0.02 ? -1 : 1); if (up > 0.05 && dn < 0.9) seg(px, H(px) - 5, px + e * 4, H(px + e * 4) - 5, RED, 0.6 * (1 - m / 6), 1.4); } flames(x, y, 4, 8 * (1 - dn), a, now + n, RED, 9); light(x, y, 4, RED, a); }
      tree(206, 148, 0.95, now, 1); const won = ramp(s, 3, 5.6); glow(200, 124, 90 + 60 * won, 70 + 40 * won, GOLD, 0.35 + 0.15 * won); buddha(200, 122, now, 1 + 0.35 * won);
    },
    sand({ s, now }) {
      sky(1); hills(120, 0.9); g.fillStyle = '#2b2a3a'; g.fillRect(L, 120, R - L, 500); seg(L, 120, R, 120, PALE, 0.7, 1.1);
      for (let n = 0; n < 16; n++) { const y = 130 + n * n * 0.62 + n * 3, pts = []; for (let x = L; x <= R; x += 12) pts.push([x, y + Math.sin(x * 0.022 + n * 1.4) * (2 + n * 0.25)]); path(pts); ink('206,190,170', 0.2, 0.8); }
      // 三个魔女在沙上找，到处是她们自己的脚印
      const T = [curve(-10, 250, 90, 150, 126, 214, 40), curve(-20, 176, 70, 260, 156, 168, 40), curve(60, 290, 210, 280, 176, 232, 40)], q = ramp(s, 0.2, 4.6);
      T.forEach((t, n) => { steps(t, q, RED, 0.9, 12); const [x, y] = along(t, q), w = s > 4.6 ? Math.sin(now * 1.6 + n * 2) * 9 : 0; mind(x + w, y - 8, 5.2, now + n, { red: 1 }); });
      // 金光走过去，沙上什么也没留下
      const x = lerp(150, 322, ramp(s, 0.4, 5)), y = lerp(196, 146, ramp(s, 0.4, 5)); ell(x, y + 25, 16, 4); fill('rgba(255,226,158,0.22)'); buddha(x, y, now, 1.15);
    },
    net({ s, now }) {
      field(236);
      const fallIn = ramp(s, 0, 1.9), open = ramp(s, 2.5, 5.2), W = 13, H = 9, X = lerp(170, 292, ramp(s, 3, 6.4)), Y = 158, P = [];
      for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) { const [q, w] = RND[r * W + c], u = c / (W - 1) - 0.5, v = r / (H - 1), side = u < 0 ? -1 : 1; let x = 200 + u * 250, y = lerp(-150 + v * 120, 76 + v * 156 - (1 - 4 * u * u) * 22, fallIn) + Math.sin(now * 1.5 + c + r) * 2; x = lerp(x, 200 + side * (70 + Math.abs(u) * 170 + q * 20), open); y = lerp(y, 252 - (1 - v) * 30 * (1 - (2 * Math.abs(u) - 0.5) ** 2 * 2.4) + w * 5, open ** 1.5); P.push([x, y]); }
      const T = (a, b) => { const [x0, y0] = P[a], [x1, y1] = P[b]; if (open > 0.05 && Math.hypot(x1 - x0, y1 - y0) > 52) return; seg(x0, y0, x1, y1, RED, 0.9, 1.4); };
      glow(X, Y, 100, 80, GOLD, 0.25 + 0.25 * open);
      for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) { const i = r * W + c; if ((r + c) % 2) continue; if (r < H - 1 && c < W - 1) T(i, i + W + 1); if (r < H - 1 && c > 0) T(i, i + W - 1); mote(P[i][0], P[i][1], 1.8, '255,150,120', 1); }
      buddha(X, Y, now, 1.1 + 0.2 * open);
    },
    grove({ s, now }) {
      field(196); for (const [x, k, m] of [[-330, 1.2, 1], [-210, 1.35, 0], [-95, 1.15, 1], [500, 1.3, 1], [630, 1.2, 0], [745, 1.3, 1]]) tree(x, 208, k, now, 1, m);
      for (const [x, k, m, y] of [[52, 1.05, 0, 208], [350, 1.1, 1, 208], [200, 1.28, 0, 200]]) tree(x, y, k, now + m, 1, m);
      for (const [x, y] of [[98, 232], [200, 226], [302, 232], [-150, 232], [560, 232]]) { mat(x, y + 9, 20); glow(x, y, 60, 46, GOLD, 0.35); mind(x, y - 3, 7.5, now, { gold: 1 }); ring(x, y - 3, 13, GOLD, 0.6, 1); }
      // 天神从高处靠近来看
      const q = ramp(s, 0.4, 5); for (const [x, y, n] of [[70, 62, 0], [142, 34, 1], [266, 36, 2], [336, 66, 3], [-120, 60, 4], [530, 58, 5]]) deva(lerp(x + (x < 200 ? -36 : 36), x, q), lerp(-46, y, q) + Math.sin(now + n) * 2, now + n, 0.85);
    },
    born({ s, now }) {
      field(190); g.beginPath(); g.moveTo(L, 200); g.lineTo(120, 200); g.quadraticCurveTo(200, 214, 176, 290); g.lineTo(L, 700); g.closePath(); fill('#1d3660'); for (let n = 0; n < 9; n++) { const pts = []; for (let x = L; x <= 150 + n * 3; x += 9) pts.push([x, 206 + n * 11 + Math.sin(x * 0.05 + now + n) * 1.4]); path(pts); ink(LAMP, 0.35, 0.8); }
      // 别的生命多得数不清：鱼、鸟、鹿，每一个里面也有一点微光
      for (const [x, y, k] of [[40, 226, 0.62], [104, 246, 0.7], [-50, 244, 0.7], [-160, 228, 0.6], [-280, 250, 0.8]]) { fish(x + Math.sin(now * 0.6 + x) * 7, y, k, now); }
      for (const [x, y, e] of [[60, 58, 1], [118, 84, 1], [92, 122, -1], [212, 50, 1], [-70, 70, 1], [470, 66, -1], [560, 100, 1], [-190, 104, 1]]) bird(x + Math.sin(now * 0.5 + y) * 8, y, 0.85, now + x, 1, e);
      deer(214, 216, 0.7, 0.4, 1); deer(268, 250, 0.8, 0.6, 0, -1); deer(520, 226, 0.8, 0.5, 1); deer(640, 214, 0.7, 0.3, 0);
      const q = ramp(s, 1.2, 5); for (let n = 0; n < 64; n++) { const [a, b, c, d] = RND[n + 80]; mote(-330 + a * 1060 + Math.sin(now * 0.4 + d * 9) * 12, 20 + b * 220, 0.9 + c, LAMP, 0.6); }
      // 只有一点，落进人家
      hut(338, 214, 78, 74, q > 0.9 ? 1 : 0.1, now); const [x, y] = along(curve(150, 60, 270, 40, 338, 196, 40), q); for (let n = 1; n < 12; n++) { const [px, py] = along(curve(150, 60, 270, 40, 338, 196, 40), Math.max(0, q - n * 0.035)); mote(px, py, 1.8 - n * 0.13, LAMP, (1 - n / 12) * (q < 0.98 ? 1 : 0.5)); } glow(x, y, 50, 40, LAMP, 0.4); mind(x, y, 6.5, now);
    },
    frail({ s, now }) {
      field(214, { clear: 0.6 }); gust(now, 0.9); const q = ramp(s, 0.3, 6);
      const L0 = [[70, 0.18], [142, 0.36], [322, 0.62], [262, 0.8], [-90, 0.3], [-210, 0.5], [500, 0.2], [610, 0.7]];
      for (const [x, t] of L0) { const out = ramp(q, t, t + 0.12), y = 214 + (Math.abs(x * 7) % 34); light(x, y, 5.4, LAMP, 1 - out); ring(x, y, 6, PALE, 0.8 * out, 1.1); if (out > 0) smoke(x + 3, y - 6, 0.7 * out, now, x, 30); }
      const x = lerp(176, 214, q), y = 212, k = lerp(1, 0.55, q) + 0.14 * Math.sin(now * 6); steps([[150, 238], [214, 238]], q, LAMP, 0.7, 10); for (let n = 0; n < 5; n++) seg(x + 6, y - 5 + n * 2.6, x + 16 + 9 * Math.abs(Math.sin(now * 7 + n)), y - 6 + n * 2, LAMP, 0.7, 1); glow(x, y, 46 * k, 36 * k, LAMP, 0.5); mind(x, y, 8 * k, now);
    },
    rise({ s, now }) {
      const q = ramp(s, 2.2, 6.6); sky(1 - q * 0.6); dawn(q * 0.55);
      if (q > 0.01) buddha(200, lerp(200, 112, q), now, 1.6 + 0.6 * q, cl(q * 2)); hills(178, 1); hills(192, 1); ground(192);
      // 长长一夜，满地睡着的人家；光出来了，醒来听见的也只有几家
      for (let n = 0; n < 22; n++) { const [a, b] = RND[n + 150], row = n % 3, x = L + 30 + (n + a * 0.6) * 56, y = 208 + row * 17; const wake = n === 9 || n === 12; hut(x, y, 34 + row * 7, 32 + row * 7, wake ? ramp(s, 4.2, 6) : 0.03, now, n); if (wake) { const k = ramp(s, 4.6, 6.6); cord(x, y - 34, (x + 200) / 2, 130, 200, 128, k, GOLD, 0.45, 1); mind(x + 24, y + 2, 4.6 * k, now, { gold: 1 }); } }
    },
    good({ s, now }) {
      field(206); lane(222, 30);
      // 路上的恶：别人的钱袋、一把刀，绕过去
      burr(108, 236, 8, 1, now); sack(134, 244, 0.85, '255,170,140'); path([[78, 243], [100, 234], [104, 238], [82, 247]]); g.closePath(); fill('#4a5a86'); ink(RED, 1, 1.1); seg(80, 245, 70, 249, ORA, 1, 3); glow(108, 238, 60, 26, RED, 0.35);
      const way = [...curve(20, 236, 40, 236, 60, 222, 10), ...curve(60, 222, 108, 176, 160, 224, 20), ...curve(160, 224, 180, 236, 330, 234, 20)], q = ramp(s, 0.2, 6.6), [x, y] = along(way, q), gave = ramp(x, 210, 236), lit = ramp(x, 292, 318);
      steps(way, q, GOLD, 0.9, 11);
      // 善事：给挨饿的一碗饭，给黑屋子送去灯火
      mat(240, 244, 14); mind(240, 233, lerp(3.4, 6, gave), now, { a: lerp(0.45, 1, gave), gold: gave * 0.7 }); bowl(262, 246, 0.9, gave); hut(352, 222, 74, 72, 0.03 + lit, now);
      glow(x, y - 8, 54, 44, GOLD, 0.35); mind(x, y - 8, 7.4, now, { gold: 1 });
    },
    wash({ s, now }) {
      field(168); for (const [x, m] of [[24, 0], [382, 1], [-160, 1], [560, 0]]) tree(x, 180, 1.05, now, 1, m);
      shape([[-150, 202], [-40, 178, 90, 188], [230, 196, 330, 180], [470, 172, 560, 206], [600, 232, 470, 240], [330, 236, 250, 250], [120, 262, 10, 248], [-140, 244, -150, 202]]); g.closePath(); fill('#1d3660'); ink(LAMP, 0.8, 1.2); for (let n = 0; n < 6; n++) { const pts = []; for (let x = -110 + n * 12; x <= 500 - n * 30; x += 9) pts.push([x, 200 + n * 7 + Math.sin(x * 0.05 + now + n) * 1.2]); path(pts); ink(LAMP, 0.22, 0.7); } for (const x of [-70, 30, 48, 338, 356, 470]) for (const e of [-6, 0, 5]) { shape([[x + e, 254], [x + e, 236, x + e * 2, 224 - Math.abs(e)]]); ink(LEAF, 0.9, 1.3); }
      const into = ramp(s, 0.2, 2.2), cln = ramp(s, 2.2, 5.6), x = lerp(76, 200, into), y = lerp(148, 200, into) - 10 * cln;
      for (let n = 0; n < 4; n++) { const t = mod(now * 0.22 + n / 4, 1); ell(200, 212, 14 + t * 110, 4 + t * 22); ink(cln > 0.5 ? GOLD : LAMP, 0.7 * (1 - t) * into, 1.1); }
      glow(x, y, 90, 70, GOLD, 0.5 * cln);
      mind(x, y, 8.6, now, { gold: cln });
      for (let n = 0; n < 14; n++) { const [a, b, c] = RND[n + 30], t = a * TAU + now * 0.2, go = ease(cln * 1.6 - c * 0.6), d = 6 + b * 10, e = a < 0.5 ? -1 : 1; ell(lerp(x + Math.cos(t) * d, 200 + e * (54 + b * 90), go), lerp(y + Math.sin(t) * d, 212 + (c - 0.5) * 38, go), 4 + c * 3, lerp(3.6, 1.8, go)); fill(`rgba(64,22,28,${lerp(0.96, 0.5, go)})`); ink('176,84,84', 0.7 * (1 - go), 0.8); }
    },
    patient({ s, now }) {
      field(214); tree(304, 226, 1.35, now, 1, 1); mat(274, 240, 26); const X = 274, Y = 224;
      // 骂声和土块一直飞过来；他坐着，不扔回去
      const calm = ramp(s, 4.4, 6.6); [[54, 196], [84, 226], [40, 236], [-60, 214]].forEach(([x, y], n) => { flames(x, y, 6, 14 * (1 - 0.75 * calm), 1, now + n); light(x, y, 6, RED, 1); say(x, y, 0, 0.9 * (1 - calm), 90, RED, now + n * 0.4, 0.35); });
      for (let n = 0; n < 16; n++) { const t = ramp(s, 0.1 + n * 0.27, 1.2 + n * 0.27), [a, b] = RND[n + 60], ex = 232 - (n % 6) * 10 - a * 6, ey = 243 - Math.floor(n / 6) * 7; if (t <= 0) continue; const x = lerp(76, ex, t), y = lerp(212, ey, t) - Math.sin(Math.PI * t) * (56 + b * 30); at(x, y, t < 1 ? now * 5 + n : n, () => { path([[-6, -2], [-2, -5], [5, -3], [6, 2], [0, 5], [-5, 3]]); g.closePath(); fill('#4c3f38'); ink('214,176,140', 1, 1); }); }
      glow(X, Y, 80 + 30 * calm, 62 + 20 * calm, GOLD, 0.4 + 0.15 * calm); mind(X, Y, 9, now, { gold: 1 }); ring(X, Y, 16, GOLD, 0.7, 1.1); ring(X, Y, 24, GOLD, 0.45 * calm, 1);
    },
    harass({ s, now }) {
      field(210); const run = ramp(s, 0.6, 5), off = ramp(s, 2.6, 4.8);
      tree(350, 222, 1.3, now, 1, 1); seg(228, 112, 228, 224, PALE, 0.95, 3); shape([[228, 116], [280, 124, 346, 116]]); ink(PALE, 0.95, 1.5);
      // 袈裟还挂在那里，可是穿它的人正拿着棍子赶鹿
      if (off < 0.5) dim(1 - off * 2, () => { const w = Math.sin(now * 1.2) * 2; for (const [x0, y0, h, c] of [[262, 121, 52, '#6e4a22'], [252, 121, 82, '#8a5f2b']]) { shape([[x0, y0], [x0 + 24, y0 + 5, x0 + 46, y0], [x0 + 43, y0 + h * 0.5, x0 + 50 + w, y0 + h - 5], [x0 + 36, y0 + h + 6, x0 + 24, y0 + h - 1], [x0 + 12, y0 + h + 7, x0 - 4 + w, y0 + h], [x0 + 4, y0 + h * 0.5, x0, y0]]); g.closePath(); fill(c); ink('244,196,112', 1, 1.4); for (const u of [10, 21, 33]) { shape([[x0 + u, y0 + 3], [x0 + u + 3, y0 + h * 0.5, x0 + u - 2 + w, y0 + h - 2]]); ink('48,30,14', 0.6, 2); } } }); dim(ramp(off, 0.4, 0.9), () => { shape([[234, 244], [244, 230, 262, 236], [276, 226, 290, 235], [308, 232, 318, 245], [280, 252, 234, 244]]); g.closePath(); fill('#5e4a2e'); ink('244,196,112', 0.75, 1.3); for (const x of [250, 268, 286, 300]) { shape([[x, 237], [x - 6, 241, x - 3, 246]]); ink('30,20,12', 0.8, 1.6); } });
      const x = lerp(232, 150, run), y = 220; flames(x, y, 7, 13, 1, now); mind(x, y, 7, now, { red: 1 }); at(x - 6, y - 6, 0.75 + 0.35 * Math.sin(now * 6), () => { seg(6, 0, -50, 0, ORA, 1, 3.4); });
      deer(lerp(150, 62, run), 238, 0.95, now * 9, 0, -1); deer(lerp(96, -40, run), 226, 0.75, now * 9 + 1, 0, -1); for (let n = 0; n < 4; n++) bird(lerp(150 - n * 24, 60 - n * 50, run), lerp(150, 60 + n * 18, run), 0.9, now + n, 1, -1);
    },
    meal({ s, now }) {
      field(232, { tufts: 0 }); const f = ramp(s, 0.6, 4), away = ramp(s, 4.2, 5.8), X = 206, Y = 146;
      mat(X, 238, 96, FOOD); const B0 = () => { shape([[X - 74, Y], [X - 78, Y + 66, X - 34, Y + 84], [X + 34, Y + 84], [X + 78, Y + 66, X + 74, Y]]); g.closePath(); };
      B0(); fill('#141f3b'); g.save(); B0(); g.clip(); const lv = Y + 86 - 48 * f; g.fillStyle = '#b9a874'; g.fillRect(X - 90, lv, 180, 90); for (let n = 0; n < 150; n++) { const [a, b, c] = RND[n + 100], y = lv + b * 80; ell(X - 80 + a * 160, y, 3.6, 1.9, c * 3); fill('rgba(246,234,196,0.95)'); ink('150,124,70', 0.6, 0.5); } g.restore();
      B0(); ink(GOLD, 1, 2); ell(X, Y, 74, 9); ink(GOLD, 1, 1.4); seg(X - 40, lv, X + 40, lv, '255,244,214', 0, 1);
      // 到一半就够了，勺子收回去
      const lx = lerp(X + 34, X + 112, away), ly = lerp(94, 70, away), tilt = lerp(-0.75, 0.15, away); if (f > 0.02 && f < 0.99) for (let n = 0; n < 26; n++) { const t = mod(now * 1.5 + RND[n][0], 1); ell(lx - 26 + (RND[n][1] - 0.5) * 12, lerp(ly + 12, lv, t), 3, 1.7, n); fill('rgba(246,234,196,0.95)'); }
      at(lx, ly, tilt, () => { seg(18, -2, 96, -14, '196,140,84', 1, 5); shape([[-22, -5], [-20, 14, 0, 14], [20, 14, 20, -5]]); g.closePath(); fill('#5a4030'); ink(ORA, 1, 1.5); if (away > 0.2) { shape([[-20, -5], [0, -14, 19, -5]]); g.closePath(); fill('#d9cfae'); } });
      glow(78, 196, 56, 48, GOLD, 0.35 + 0.2 * away); mind(78, 196, 8, now, { gold: 1 }); ring(78, 196, 15, GOLD, 0.7 * away, 1);
    },
    lonely({ s, now }) {
      const q = ramp(s, 0.8, 5.4), dx = -330 * q; sky(1); hills(200, 0.9); ground(200); grass(212, 268, 90);
      for (let n = 0; n < 8; n++) { const x = 40 + dx + (n - 4) * 66 + 60; if (x < L - 60) continue; hut(x, 214 + (n % 3) * 9, 62, 60, 1, now, n); }
      for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 20]; const x = -190 + a * 470 + dx; light(x, 240 + b * 12, 3.4, LAMP, 0.9); if (n % 3 === 0) say(x, 240, a > 0.5 ? 0 : Math.PI, 0.6, 30, LAMP, now + n, 0.5); }
      for (const [x, k, m] of [[430, 1.3, 0], [650, 1.5, 1], [760, 1.2, 0], [880, 1.35, 1], [1010, 1.2, 0]]) tree(x + dx, 214, k, now, 1, m);
      const X = 536 + dx; hut(X, 224, 74, 74, 0.8, now); const wx = lerp(250, X - 50, q), up = ramp(s, 4.4, 6.6); steps([[wx - 150, 250], [wx, 250]], 1, GOLD, 0.7, 12); glow(wx, 236, 60, 50, GOLD, 0.35 + 0.2 * up); mind(wx, 236, 7.6, now, { gold: 1 });
      // 心往高处走：一缕金光慢慢升上去
      if (up > 0) { const pts = []; for (let i = 0; i <= 40; i++) pts.push([wx + Math.sin(i * 0.2 + now * 0.5) * 4, 226 - i * 4.6]); path(part(pts, up)); ink(GOLD, 0.85, 1.6); for (let n = 0; n < 16; n++) { const t = mod(now * 0.07 + n / 16, 1); mote(wx + Math.sin(n * 2.2) * (6 + t * 16), 222 - t * 200 * up, 1.7, '255,226,158', up * (1 - t * 0.6)); } }
    },
    coins({ s, now }) {
      field(228, { tufts: 0 }); const q = ramp(s, 0.2, 6.6), X = 200, Y = lerp(206, 172, q), H = (x) => 246 - (8 + 66 * q) * Math.exp(-(((x - 200) / 118) ** 2));
      for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 200], x = -220 + a * 840, y = -60 + mod(b * 330 + now * 120, 330); if (y > H(x) - 4) continue; coin(x, y, 5 + c * 2.4, Math.cos(now * 5 + n), 1, c * 2); }
      hooks(X, Y, lerp(46, 92, q), 1, now, 13); const pts = []; for (let x = -200; x <= 600; x += 8) pts.push([x, H(x)]); path(pts); g.lineTo(600, 300); g.lineTo(-200, 300); g.closePath(); fill('#5c431f');
      for (let n = 0; n < 190; n++) { const [a, b, c] = RND[n], x = -30 + a * 460, y0 = H(x), y = y0 + b * (264 - y0); coin(x, y, 6.4 + c * 1.8, 0.75 + 0.25 * Math.sin(n), 1, c * 3); }
      mind(X, Y, 8, now, { red: 1 });
    },
    heaven({ s, now }) {
      const q = ramp(s, 0.2, 3), dull = ramp(s, 3.6, 5.6), out = ramp(s, 3, 5.4); field(232);
      dim(lerp(1, 0.42, dull), () => { const y = lerp(-70, 112, q); for (let n = -7; n <= 7; n++) { ell(200 + n * 40, y + 8 + (n % 2) * 4, 34, 11); fill('#26365f'); ink(WHITE, 0.75, 1); } mansion(200, y, 1.15, 1, now); mansion(82, y + 3, 0.72, 1, now + 1); mansion(318, y + 3, 0.72, 1, now + 2); mansion(-90, y + 3, 0.7, 1, now); mansion(490, y + 3, 0.7, 1, now); for (let n = 0; n < 20; n++) { const [a, b] = RND[n + 10], t = mod(now * 0.1 + b, 1); if (q > 0.6) flower(-60 + a * 520 + Math.sin(now + n) * 6, y + 20 + t * 66, 5, '255,214,226', 1 - t * 0.7); } });
      // 地上那一位没有抬头：身边那点渴爱的火自己熄了
      mat(200, 246, 24); flame(238, 246, 30 * (1 - out), now, 0, 1); if (out > 0.5) smoke(238, 242, out, now, 0, 44); ell(238, 247, 12, 3); fill('#1a2747'); ink(PALE, 0.8, 1);
      glow(200, 228, 90 + 50 * out, 60 + 20 * out, GOLD, 0.35 + 0.3 * out); mind(200, 228, 8.5, now, { gold: 1 }); ring(200, 228, 16, GOLD, 0.8 * out, 1.1);
    },
    flee({ s, now, p }) {
      sky(0.7); hills(196, 0.8); ground(198); grass(208, 262, 50);
      path([[-10, 212], [22, 168], [40, 130], [62, 96], [84, 122], [104, 150], [138, 212]]); g.closePath(); fill('#1f2c4d'); ink(LAMP, 0.95, 1.5); for (const pts of [[[62, 96], [56, 140], [70, 180], [60, 212]], [[84, 122], [80, 160], [96, 212]], [[40, 130], [36, 170], [24, 212]]]) { path(pts); ink(PALE, 0.6, 1); }
      for (const [x, k, m] of [[172, 0.95, 0], [214, 1.12, 1], [246, 0.9, 0]]) tree(x, 214, k, now, 1, m); shrine(338, 214, 1, now); tree(490, 214, 1.1, now, 1); tree(620, 214, 1.2, now, 1, 1); tree(-190, 214, 1.2, now, 1);
      const c = p.come, run = ramp(c, 0, 0.44), hid = ramp(c, 0.5, 1); [[62, 224], [92, 236], [200, 232], [228, 238], [172, 240], [312, 234], [352, 240], [336, 228]].forEach(([x, y], n) => { const sh = hid * Math.sin(now * 17 + n * 2) * 1.6, x0 = -150 + n * 34, X = lerp(x0, x, run) + sh; if (run < 1) for (let m = 1; m < 5; m++) seg(X - m * 7, y, X - m * 7 - 4, y, LAMP, 0.7 - m * 0.13, 1.4); light(X, y - 4, lerp(5.4, 4, hid), LAMP, lerp(1, 0.75, hid)); });
      murk(lerp(-330, 60, c), 150, lerp(300, 760, c), 210, 0.4, now, 34);
    },
    refuge({ s, now, p }) {
      const safe = p.safe, q = safe > 0 ? 1 : ramp(s, 0.6, 5.4); field(186); if (safe > 0.02) { const c = ramp(s, 0, 3.6); murk(lerp(-300, -34, c), 150, 330, 240, safe, now, 18); murk(lerp(700, 434, c), 150, 330, 240, safe, now + 3, 18); }
      const Rr = lerp(60, 156, safe > 0 ? 1 : q), on = safe > 0 ? 1 : ramp(s, 0, 1.4); glow(200, 176, Rr * 1.35, Rr, GOLD, 0.35 + 0.2 * safe);
      // 佛：树下的金光；法：从他那里弯弯地通到脚前的路；僧：路两边三三两两坐着的人
      tree(200, 190, 1.55, now, 1); const RD = road(200, 196, 150, 286, 9, 46, { bend: 44, c: '#6b5226', edge: GOLD, a: 0.95 }); seat(200, 192, 30); buddha(200, 164, now, 1.35, on);
      [[122, 200, 0], [278, 200, 0], [92, 218, 1], [152, 214, 1], [276, 226, 1], [318, 212, 2], [64, 240, 3], [118, 240, 3], [330, 242, 3], [278, 250, 4]].forEach(([x, y, n], m) => dim(safe > 0 ? 1 : ramp(s, 1.4 + n * 0.45, 2.4 + n * 0.45), () => { mat(x, y + 9, 13); mind(x, y, 5.4, now + m, { gold: 1 }); }));
      const [px, py] = RD(safe > 0 ? 0.3 : lerp(0.95, 0.42, q)); mind(px, py - 6, 7.5, now, { gold: cl(q * 1.1) }); if (safe > 0.3) for (let n = 0; n < 3; n++) { const t = mod(now * 0.12 + n / 3, 1); g.beginPath(); g.ellipse(200, 190, 60 + t * 130, 30 + t * 74, 0, 0, TAU); ink(GOLD, 0.7 * Math.sin(Math.PI * t) * safe, 1.2); }
    },
    truths({ s, now }) {
      field(224, { tufts: 40 }); lane(232, 24); const w = ramp(s, 0.2, 7), x = lerp(28, 356, w), on = (n) => ramp(x, 34 + n * 88, 78 + n * 88), Y = 144;
      dim(on(0), () => tangle(62, Y, 32, 1, now)); // 苦
      dim(on(1), () => { hooks(154, Y + 4, 42, 1, now, 9); mind(154, Y + 4, 6, now, { red: 1 }); cord(116, Y + 6, 108, Y, 96, Y, 1, RED, 0.9, 1.6); for (const e of [-4, 4]) seg(96, Y, 103, Y + e, RED, 0.9, 1.6); }); // 苦从哪里来：抓着要
      dim(on(2), () => { mind(244, Y - 12, 7.5, now, { gold: 1 }); glow(244, Y - 12, 46, 40, GOLD, 0.4); for (let n = 0; n < 5; n++) { shape([[208 + n * 9, 206 - n * 2], [214 + n * 10, 176 + n * 4, 232 + n * 8, 204], [240 + n * 6, 214, 252 + n * 6, 192 + n * 3]]); ink(RED, 0.75, 1.7); } }); // 绳子松了，落在地上
      dim(on(3), () => { for (let n = 0; n < 8; n++) { const u = n / 7, sx = 298 + u * 72 + Math.sin(u * 5) * 9, sy = 214 - u * 104, a = ramp(s, 5.2 + n * 0.2, 5.6 + n * 0.2); ell(sx, sy, 13 - u * 5, 4.6 - u * 1.6); fill(`rgba(120,92,44,${0.3 + 0.7 * a})`); ink(GOLD, 0.4 + 0.6 * a, 1.2); } buddha(372, 84, now, 0.9); }); // 八级石阶
      steps([[20, 246], [x, 246]], 1, GOLD, 0.7, 11); glow(x, 234, 44, 34, GOLD, 0.35); mind(x, 234, 6.5, now, { gold: w });
    },
    horse({ s, now }) {
      field(206); const q = ramp(s, 0.6, 4.6);
      for (const [x, y, k, t] of [[20, 196, 0.62, 0], [92, 200, 0.7, 1.4], [320, 197, 0.64, 2.2], [392, 202, 0.72, 3], [-80, 200, 0.7, 2], [-190, 197, 0.65, 1], [500, 200, 0.7, 0.4], [620, 197, 0.64, 1.9]]) horse(x, y + 6, k, t, 0.55, ['#1b2645', PALE, '120,134,170']);
      const x = lerp(-60, 196, q); for (let n = 0; n < 10; n++) { const t = mod(now * 0.8 + n / 10, 1); if (q < 0.98) mote(x - 40 - t * 60, 246 - t * 10 - (n % 3) * 4, 2.6 * (1 - t) + 0.6, FOOD, 0.6 * (1 - t)); }
      glow(x, 186, 150, 100, GOLD, 0.45); horse(x, 250, 1.75, q < 0.98 ? now * 9 : 0.5 + Math.sin(now * 1.3) * 0.12, 1, ['#b98a3e', '255,236,190', '255,226,158']);
    },
    home({ s, now }) {
      field(200); const land = ramp(s, 0.2, 2.6), q = ramp(s, 2.6, 6); for (const [x, w] of [[-90, 70], [-250, 80], [470, 74], [610, 80], [44, 56], [360, 56]]) hut(x, 212, w, w, 0.12, now, x);
      tree(292, 222, lerp(0.8, 1.35, q), now, 1, 1); hut(192, 232, 118, 116, 0.08 + 0.92 * land * (0.4 + 0.6 * q), now); glow(192, 196, 60 + 110 * q, 50 + 70 * q, GOLD, 0.2 + 0.35 * q);
      const [x, y] = along(curve(70, -10, 80, 120, 190, 208, 30), land); if (land < 1) { path(part(curve(70, -10, 80, 120, 190, 208, 30), land)); ink(GOLD, 0.7, 1.3); } mind(x, y, 7, now, { gold: 1 });
      // 这一家样样都好起来：粮罐、牛、树上开花、家里人
      for (let n = 0; n < 4; n++) { const a = ramp(q, n * 0.14, 0.3 + n * 0.14); dim(a, () => { jar(108 - n * 21, 246 + (n % 2) * 4, 26, 1); shape([[108 - n * 21 - 5, 220 + (n % 2) * 4], [108 - n * 21, 212 + (n % 2) * 4, 108 - n * 21 + 5, 220 + (n % 2) * 4]]); g.closePath(); fill('#d9c37e'); }); }
      dim(ramp(q, 0.3, 0.7), () => ox(300, 254, 0.72, 0.6)); for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 5]; flower(262 + a * 62, 92 + b * 58, 5 * ramp(q, 0.4 + a * 0.3, 0.8 + a * 0.2), '255,214,226', q); }
      for (const [x, n] of [[146, 0], [234, 1], [128, 2]]) mind(x, 240 - Math.abs(Math.sin(now * 2 + n)) * 4 * q, 4.6, now, { gold: 0.75 * q, a: 0.9 });
    },
    joy({ s, now }) {
      field(196); for (const [x, m] of [[16, 0], [388, 1], [-140, 1], [540, 0]]) tree(x, 206, 1.25, now, 1, m); const a = ramp(s, 0, 1.6), b = ramp(s, 1.4, 3.2), c = ramp(s, 2.8, 5), d = ramp(s, 4.6, 6.8);
      seat(200, 164, 30); buddha(200, 138, now, 1.35, a); for (let n = 0; n < 4; n++) { const t = mod(now * 0.25 + n / 4, 1); g.beginPath(); g.arc(200, 138, 34 + t * 92, 0.25, Math.PI - 0.25); ink(GOLD, 0.8 * b * Math.sin(Math.PI * t), 1.3); }
      const P = Array.from({ length: 11 }, (_, n) => { const t = Math.PI * lerp(-0.06, 1.06, n / 10); return [200 + Math.cos(t) * 142, 172 + Math.sin(t) * 66]; }); P.forEach(([x, y], n) => { if (n) cord(...P[n - 1], (x + P[n - 1][0]) / 2, (y + P[n - 1][1]) / 2 + 7, x, y, c, GOLD, 0.9, 1.6); });
      P.forEach(([x, y], n) => { const hop = d * Math.max(0, Math.sin(now * 1.8)) * 3; mat(x, y + 9, 12); glow(x, y, 40, 30, GOLD, 0.4 * d); mind(x, y - hop, 5.4 + d, now, { gold: ramp(c, n * 0.05, 0.4 + n * 0.05) }); });
    },
    give({ s, now }) {
      field(186); const q = ramp(s, 0.2, 3.8), off = ramp(s, 3.6, 6);
      shape([[-120, 188], [64, 188], [112, 206, 96, 226], [78, 250, 150, 300], [-280, 300]]); g.closePath(); fill('#1b3158'); ink(PALE, 0.8, 1.2); for (let n = 0; n < 8; n++) { const y = 196 + n * 11, pts = []; for (let x = -70 - n * 15; x <= 70 + 20 * Math.sin(n * 0.9); x += 6) pts.push([x, y - 4 * Math.abs(Math.sin(x * 0.055 + now * 1.3 + n * 1.3)) + 2]); path(pts); ink(n % 2 ? '120,140,196' : LAMP, 0.6, 1.1); }
      const [x, y] = along(curve(-20, 190, 70, 150, 216, 196, 40), q); glow(x, y, 80, 64, GOLD, 0.3); if (q > 0.02) { path(part(curve(-20, 190, 70, 150, 216, 196, 40), q)); ink(GOLD, 0.45, 1); } mat(216, 222, 24); buddha(x, y, now, 1.2);
      const gx = lerp(372, 292, off); mind(gx + 28, 222, 8, now, { gold: 0.5 * off }); bowl(gx - 8, 230, 1.6, 1); for (const e of [0, 1, 2]) flower(gx - 30 + e * 10, 244, 5, '255,214,226', off);
    },
    merit({ s, now }) {
      field(222); const q = ramp(s, 0.2, 5.6);
      for (let n = 0; n < 330; n++) { const [a, b, c, d] = RND[n], t = ramp(q, d * 0.6, d * 0.6 + 0.4); if (t <= 0) continue; const x = lerp(250, L + 20 + a * (R - L - 40), t), y = lerp(222, 6 + b * 196, t) - Math.sin(Math.PI * t) * 30; mote(x, y + Math.sin(now + n) * 1.4, 1.2 + c * 1.6, n % 5 ? '255,226,158' : WHITE, 0.95); }
      glow(250, 214, 130, 90, GOLD, 0.45); bowl(250, 240, 1.7, 1); mind(288, 230, 6.5, now, { gold: 1 });
      // 旁边有人拿小石子来数，数不过来
      mind(76, 226, 6.5, now); for (let n = 0; n < 9; n++) { const a = ramp(s, 0.6 + n * 0.45, 0.9 + n * 0.45); dim(a, () => { ell(98 + (n % 5) * 15 + RND[n][0] * 5, 243 + Math.floor(n / 5) * 10 + RND[n][1] * 4, 4 + RND[n][2] * 3, 3 + RND[n][3] * 2, RND[n][1] * 2); fill('#5a688e'); ink(LAMP, 1, 1.1); }); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
