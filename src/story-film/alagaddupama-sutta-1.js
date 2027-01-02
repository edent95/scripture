// 《蛇喻经》全经的画面。开头有一点情节（阿梨吒的坏见解、比丘们劝、佛叫他来），后面只画经文自己打的比方：抓蛇、筏子、攻破的城、林子里的草木。
// 从头到尾同一套说法（画笔照《吉祥经》）：佛 = 带一圈光芒的金光（不画样子）；比丘 = 蓝白光；阿梨吒 = 暗红的光加一道红圈；
// 比方里的「那个人」= 稍大的蓝白光，做对了外面多一圈金环；抓着不放 = 红线；苦 = 缠住光的红绳；天神 = 白光。
// 五小堆 = 身体、感受、认知、意志活动、意识（巴利文的「蕴」本来就是「堆」），正文括号里有说明。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, ramp, seeded, makeFilm } from './kit.js';
import { DARK, LEAF, ORA, PINK, RED, SAGE, WHITE, brushes } from './mangala-sutta-kit.js';

const FOOL = '196,112,98', TEAL = '130,214,220', WOOD = '206,168,120', BONE = '236,228,206';
const b = (at, set, dur, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('住在舍卫城的祇陀林', 'grove', 6.5),
  b('出家前是捕秃鹫的', 'grove', 6.5, { ari: 1 }),
  b('追问他、盘问他', 'grove', 7, { ari: 1, ask: 1 }),
  b('像一根骨头', 'ten', 8),
  b('把这件事从头到尾', 'hall', 6.5),
  b('阿梨吒来了', 'hall', 6.5, { come: 1 }),
  b('垂着肩膀', 'hall', 6.5, { come: 1, low: 1 }),
  b('到处走着寻蛇', 'snake', 7, { walk: 1 }),
  b('盘着的身子或者尾巴', 'snake', 6.5, { walk: 1, near: 1 }),
  b('那条蛇回过头来', 'snake', 7, { walk: 1, near: 1, bite: 1 }),
  b('顶端分叉的棍子', 'fork', 7, { pin: 1 }),
  b('用身子缠住', 'fork', 7, { pin: 1, wrap: 1 }),
  b('他看见一大片水', 'river', 7),
  b('扎了一个筏子', 'river', 7, { raft: 1 }),
  b('手脚并用地划', 'river', 8, { raft: 1, cross: 1 }),
  b('顶在头上', 'carry', 7.5, { go: 1 }),
  b('拖上岸放好', 'leave', 7.5, { go: 1 }),
  b('这是我的，我就是这个', 'mine', 7.5, { tie: 1 }),
  b('对不存在的东西就不会焦虑不安', 'mine', 7.5, { tie: 0, free: 1 }),
  b('我本来有的，现在没有了', 'lost', 7, { gone: 1 }),
  b('我要断灭了', 'pillar', 7.5, { hear: 1 }),
  b('你们尽可以去拥有它', 'change', 8, { t: 1 }),
  b('贪染就褪去', 'flux', 8, { wear: 1, free: 1 }),
  b('抬掉了横木的人', 'city', 7, { near: 1 }),
  b('横木是无明', 'city', 8, { near: 1, open: 1 }),
  b('天神们就算连同', 'search', 8),
  b('辱骂如来', 'both', 7.5, { hit: 1 }),
  b('要是有人拿走', 'burn', 8, { take: 1 }),
  b('入流者', 'road', 8, { on: 1 }),
  b('心里欢喜', 'end', 8, { joy: 1 }),
];
const START = { grove: { ari: 0, ask: 0 }, ten: {}, hall: { come: 0, low: 0 }, snake: { walk: 0, near: 0, bite: 0 }, fork: { pin: 0, wrap: 0 }, river: { raft: 0, cross: 0 }, carry: { go: 0 }, leave: { go: 0 }, mine: { tie: 0, free: 0 }, lost: { gone: 0 }, pillar: { hear: 0 }, change: { t: 0 }, flux: { wear: 0, free: 0 }, city: { open: 0, near: 0 }, search: {}, both: { hit: 0 }, burn: { take: 0 }, road: { on: 0 }, end: { joy: 0 } };

const TREES = (() => { const r = seeded(57), out = []; for (let x = L + 30; x < R; x += 84 + r() * 40) { const k = 0.8 + r() * 0.45; if (Math.abs(x - 200) > 70) out.push([x, k, Math.floor(r() * 9)]); } return out; })();
const MONKS = (() => { const r = seeded(12); return Array.from({ length: 11 }, (_, n) => { const t = Math.PI * (0.04 + (0.92 * (n + r() * 0.6)) / 11.4); return [200 + Math.cos(t) * (104 + r() * 34), 213 + Math.sin(t) * 22 + r() * 5]; }); })();
const SIDE = (() => { const r = seeded(29); return Array.from({ length: 8 }, (_, n) => [246 + (n % 4) * 27 + r() * 12, 211 + Math.floor(n / 4) * 15 + r() * 6]); })();
const GRAINS = (() => { const r = seeded(63); return Array.from({ length: 90 }, () => [r(), r(), r()]); })();
/** 五小堆：[x, 宽, 高, 颜色] */
const HEAPS = [[62, 26, 26, ORA], [128, 21, 19, PINK], [196, 29, 31, SAGE], [268, 22, 21, LEAF], [336, 27, 27, TEAL]];

const sets = (K0) => {
  const K = brushes(K0);
  const { g, at, along, buddha, curve, dash, deva, dim, ell, fill, flame, flower, glow, grass, ground, hills, ink, jar, light, part, path, ring, road, say, sea, seat, seg, shape, sky, smoke, steps, tangle, thorns, tree, water } = K;
  const land = (gy, clear = 0.85, c) => { sky(clear); hills(gy - 2, 0.6); ground(gy, c); };
  const monk = (x, y, a = 1, r = 4) => light(x, y, r, LAMP, a);
  /** 阿梨吒：暗红的光加一道红圈。low 垂下去多少 */
  const ari = (x, y, a = 1, low = 0) => { light(x, y + low * 7, 4.8, FOOL, a * (1 - 0.5 * low)); ring(x, y + low * 7, 10 - low * 2, RED, 0.8 * a * (1 - 0.6 * low), 1.1); };
  /** 比方里的那个人。good：做对了多少，外面的金环就有多亮 */
  const me = (x, y, now, good = 0, k = 1, a = 1) => dim(a, () => { glow(x, y, 46 * k, 40 * k, GOLD, 0.3 * good); light(x, y, 5.6 * k * (1 + 0.04 * Math.sin(now * 2.2)), LAMP, 1); ring(x, y, 11 * k, LAMP, 0.75 * (1 - good), 1); ring(x, y, 12.5 * k, GOLD, good, 1.6); });
  /** 祇陀林：一片树，中间一棵大的 */
  const grove = (now, big = 200) => { land(206); for (const [x, k, m] of TREES) tree(x + (big - 200) * 0.2, 206 + (m % 3) * 3, k, now, 0.55, m); tree(big, 208, 1.5, now, 1, 2); grass(210, 262, 70); };

  /** 蛇：沿着一串点画身子，最后一点是头，dir 头朝哪边 */
  const snake = (pts, dir, now, k = 1, mouth = 0) => {
    const n = Math.max(2, Math.floor(pts.length * 0.16));
    path(pts.slice(0, n + 1)); ink('24,48,52', 1, 5 * k); path(pts.slice(n)); ink('24,48,52', 1, 8.6 * k);
    path(pts.slice(0, n + 1)); ink(LEAF, 0.95, 3 * k); path(pts.slice(n)); ink(LEAF, 0.95, 6.4 * k);
    path(pts.slice(n)); ink('28,58,62', 1, 3.6 * k); dash(() => { path(pts.slice(n)); ink(GOLD, 0.85, 1.3 * k); }, [2.5 * k, 5 * k]);
    const [hx, hy] = pts.at(-1);
    at(hx, hy, dir, () => { g.scale(k, k); const fl = Math.sin(now * 9) > 0.2 || mouth > 0.3 ? 1 : 0.35; seg(8, 0, 8 + 8 * fl, -2.4, RED, 1, 1); seg(8, 0, 8 + 8 * fl, 2.4, RED, 1, 1); shape([[-5, -4.6], [3, -7.4, 10, -2.6 - mouth * 2], [11.5, 0, 10, 2.6 + mouth * 2], [3, 7.4, -5, 4.6]]); g.closePath(); fill('#28504e'); ink(LEAF, 1, 1.3); ell(4.5, -2.6, 1.1, 1.1); fill(`rgba(${GOLD},1)`); });
  };
  /** 盘着的蛇：尾巴拖在左边，头抬到 (hx, hy) */
  const coiled = (cx, cy, hx, hy, now, mouth = 0) => {
    const pts = []; for (let n = 0; n <= 12; n++) { const q = n / 12; pts.push([lerp(cx - 92, cx - 37, q), cy + 5 - q * 4 + Math.sin(q * 5 + now * 1.3) * 2.4 * (1 - q)]); }
    for (let n = 1; n <= 78; n++) { const q = n / 78, t = Math.PI + q * 2.7 * TAU, r = lerp(37, 9, q); pts.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r * 0.36 - q * 15]); }
    const [ex, ey] = pts.at(-1), neck = curve(ex, ey, lerp(ex, hx, 0.3), Math.min(ey, hy) - 22, hx, hy, 16); pts.push(...neck.slice(1));
    const [px, py] = neck.at(-3); snake(pts, Math.atan2(hy - py, hx - px), now, 1, mouth);
  };
  /** 筏子：草、木头、树枝扎成的，中心在 (x, y)。built 扎好了多少 */
  const raft = (x, y, built = 1, k = 1, tilt = 0) => at(x, y, tilt, () => {
    g.scale(k, k);
    for (let n = 0; n < 6; n++) { const q = ramp(built * 7, n, n + 1.2); if (q <= 0.01) continue; const yy = 5 - n * 2.5, x0 = -27 + n * 2.2 + (n % 2) * 3, sl = (1 - q) * 46; g.globalAlpha = q; seg(x0 - sl, yy, x0 + 50 - sl, yy, '70,52,40', 1, 3.6); seg(x0 - sl, yy, x0 + 50 - sl, yy, WOOD, 1, 2.2); ell(x0 + 50 - sl, yy, 1.5, 1.8); fill('#5a4636'); ink(WOOD, 1, 0.7); g.globalAlpha = 1; }
    const tie = ramp(built, 0.8, 1); if (tie > 0.01) { for (const q of [-13, 15]) { seg(q - 3, 7, q + 9, -9, GOLD, tie, 1.5); seg(q - 0.5, 7, q + 11.5, -9, GOLD, 0.6 * tie, 0.8); } for (const [lx, d] of [[-24, -1], [-18, -1.4], [32, 1], [26, 1.5]]) { shape([[lx, -2], [lx + d * 5, -9, lx + d * 9, -8]]); ink(LEAF, 0.9 * tie, 1); ell(lx + d * 9, -8, 2.6, 1.4, d); ink(LEAF, 0.9 * tie, 0.9); } }
  });
  /** 一小堆。k 剩下多少 */
  const heap = (x, y, w, h, c, k = 1, m = 0) => { const W = w * (0.72 + 0.28 * k), H = h * k; if (H < 0.6) return; g.beginPath(); g.moveTo(x - W, y); g.bezierCurveTo(x - W * 0.5, y - H * 1.32, x + W * 0.4, y - H * 1.36, x + W, y); g.closePath(); fill('#1c2744'); g.save(); g.clip(); for (let n = 0; n < 16; n++) { const [a, d] = GRAINS[(n + m * 16) % 90]; ell(x + (a - 0.5) * W * 1.7, y - 1.5 - d * H * 0.92, 1.5, 1.2); fill(`rgba(${c},0.8)`); } g.restore(); g.beginPath(); g.moveTo(x - W, y); g.bezierCurveTo(x - W * 0.5, y - H * 1.32, x + W * 0.4, y - H * 1.36, x + W, y); ink(c, 0.95, 1.3); };
  /** 粗石柱：底宽顶窄，有棱角。a 实的程度，剩下的只是虚线 */
  const pillar = (x, y, h, a) => { const pts = [[x - 17, y], [x - 13, y - h * 0.55], [x - 9, y - h * 0.97], [x + 3, y - h], [x + 11, y - h * 0.9], [x + 13, y - h * 0.4], [x + 18, y]]; if (a > 0.01) { g.globalAlpha = a; path(pts); g.closePath(); fill('#2a3558'); g.globalAlpha = 1; path(pts); ink(PALE, 0.9 * a, 1.4); for (let n = 1; n < 7; n++) seg(x - 11 + (n % 3) * 3, y - (h * n) / 7.4, x + 9 - (n % 2) * 5, y - (h * n) / 7.4 - 2, PALE, 0.3 * a, 0.6); } if (a < 0.99) dash(() => { path(pts); ink(PALE, 0.75 * (1 - a), 1); }, [3, 5]); };
  /** 一捆柴 */
  const bundle = (x, y, k = 1, r = 0) => at(x, y, r, () => { g.scale(k, k); for (let n = 0; n < 5; n++) { const yy = -2 - n * 2.4; seg(-15 + (n % 2) * 3, yy, 15 - (n % 3) * 2, yy + (n % 2 ? 1 : -1), '70,52,40', 1, 3); seg(-15 + (n % 2) * 3, yy, 15 - (n % 3) * 2, yy + (n % 2 ? 1 : -1), WOOD, 1, 1.7); } seg(-4, 0, -3, -13, GOLD, 0.9, 1.2); seg(6, 0, 7, -13, GOLD, 0.9, 1.2); });
  /** 岸：从 x0 起往右都是地，左边是水 */
  const shore = (now) => { sky(0.85); hills(204, 0.6); water(0, 5, 0.05, 208); path([[18, 320], [34, 214], [52, 206], [R, 206], [R, 320]]); g.closePath(); fill('#111a33'); path([[34, 214], [52, 206], [R, 206]]); ink(PALE, 0.7, 1.1); for (let n = 1; n < 5; n++) seg(56 + n * 5, 206 + n * n * 2.6, R, 206 + n * n * 2.6, PALE, 0.2 - n * 0.03, 0.6); tree(346, 208, 0.95, now, 0.9, 1); tree(-140, 208, 0.8, now, 0.5, 4); tree(560, 208, 1.05, now, 0.6, 3); grass(210, 258, 46); };

  /** 祇陀林里：佛在大树下，比丘围着坐 */
  const sangha = (now, joy = 0, bx = 200) => { seat(bx, 199, 30); buddha(bx, 162, now); MONKS.forEach(([x, y], n) => { if (joy > 0.01) glow(x, y, 26, 22, GOLD, 0.34 * joy); monk(x + bx - 200, y); if (joy > 0.01) ring(x + bx - 200, y, 8.5, GOLD, 0.8 * joy, 1); }); };

  return {
    grove({ now, p }) {
      grove(now); seat(200, 199, 30); buddha(200, 162, now);
      // 五个比丘从坐的地方走到阿梨吒身边，围着他说
      const A = [356, 236];
      MONKS.forEach(([x, y], n) => { const k = n < 5 ? ease(p.ask) : 0, t = 2.05 + n * 0.5, tx = A[0] + Math.cos(t) * 38, ty = A[1] - 2 + Math.sin(t) * 22; const mx = lerp(x, tx, k), my = lerp(y, ty, k); monk(mx, my); if (k > 0.9) seg(lerp(mx, A[0], 0.25), lerp(my, A[1], 0.25), lerp(mx, A[0], 0.62), lerp(my, A[1], 0.62), LAMP, 0.5 * (k - 0.9) * 10 * (0.6 + 0.4 * Math.sin(now * 3 + n)), 0.9); });
      if (p.ari > 0.01) { ari(A[0], A[1], p.ari); for (let n = 0; n < 3; n++) { const q = (now * 0.25 + n / 3) % 1; ring(A[0], A[1], 12 + q * 16, RED, 0.5 * p.ari * (1 - q) * (1 - 0.6 * p.ask), 0.9); } }
    },
    ten({ s, now }) {
      sky(0.6); ground(226, '#10182f'); g.translate(200, 226); g.scale(1.12, 1.12); g.translate(-203, -216); const show = (n) => ramp(s, 0.2 + n * 0.55, 1 + n * 0.55);
      // 骨头
      dim(show(0), () => at(48, 204, -0.45, () => { seg(-13, 0, 13, 0, BONE, 1, 4.2); for (const [x, y] of [[-14, -2.6], [-14, 2.6], [14, -2.6], [14, 2.6]]) { ell(x, y, 3.3, 3.3); fill(`rgba(${BONE},1)`); } seg(-12, 0, 12, 0, '150,140,120', 0.7, 0.7); }));
      // 草扎的火把：迎着风拿，火往回烧
      dim(show(1), () => { for (let n = -1; n <= 1; n++) seg(96 + n * 1.6, 226, 106 + n * 2.4, 176, WOOD, 0.95, 1.2); for (const q of [0.3, 0.6, 0.85]) seg(lerp(96, 106, q) - 3, lerp(226, 176, q), lerp(96, 106, q) + 3, lerp(226, 176, q) - 1, GOLD, 0.9, 1); glow(102, 160, 40, 40, ORA, 0.4); at(106, 177, -0.5, () => flame(0, 0, 34, now, 1)); });
      // 炭火坑
      dim(show(2), () => { glow(160, 228, 60, 38, RED, 0.5); ell(160, 232, 34, 9); fill('#2a1212'); ink(RED, 0.95, 1.3); for (let n = 0; n < 14; n++) { const [a, d, e] = GRAINS[n]; ell(134 + a * 52, 229 + d * 6, 2.4, 1.6); fill(`rgba(${n % 2 ? ORA : RED},${0.6 + 0.4 * Math.sin(now * 3 + e * 9)})`); } for (let n = 0; n < 4; n++) flame(140 + n * 13, 230, 9 + (n % 2) * 4, now, n); });
      // 树上的果子
      dim(show(3), () => { tree(218, 216, 0.72, now, 1, 1); for (const [x, y] of [[202, 172], [228, 166], [216, 152], [236, 178], [208, 160]]) { ell(x, y, 3, 3); fill(`rgba(${ORA},1)`); ink(GOLD, 1, 0.7); } });
      // 屠刀和砧板
      dim(show(4), () => { g.beginPath(); g.rect(258, 208, 36, 20); fill('#3a2c2a'); ink(WOOD, 0.95, 1.2); for (let n = 1; n < 4; n++) seg(261, 208 + n * 5, 291, 208 + n * 5, WOOD, 0.3, 0.6); ell(276, 208, 18, 4); fill('#46362f'); ink(WOOD, 0.95, 1); at(278, 206, -0.5, () => { shape([[-2, 0], [-4, -24], [14, -27], [16, -3]]); g.closePath(); fill('#8f9ab4'); ink(LAMP, 1, 1.1); seg(5, -26, 7, -40, WOOD, 1, 3.4); }); });
      // 刀尖枪尖
      dim(show(5), () => { for (const [x, d, h] of [[314, -0.1, 66], [327, 0.12, 54]]) at(x, 230, d, () => { seg(0, 0, 0, -h, WOOD, 0.95, 1.6); shape([[0, -h - 17], [5, -h - 6, 0, -h], [-5, -h - 6, 0, -h - 17]]); g.closePath(); fill('#8f9ab4'); ink(LAMP, 1, 1); }); });
      // 蛇头
      dim(show(6), () => { const pts = curve(342, 236, 372, 226, 356, 208, 12).concat(curve(356, 208, 340, 192, 354, 180, 10).slice(1)); snake(pts, -0.35, now, 0.8); });
    },
    hall({ now, p }) {
      grove(now, 130); seat(130, 199, 30); buddha(130, 162, now);
      SIDE.forEach(([x, y]) => monk(x, y));
      // 比丘们对着佛说；阿梨吒来了以后，轮到佛问他
      const talk = 1 - ease(p.come); if (talk > 0.02) { g.save(); g.setLineDash([3, 6]); g.lineDashOffset = now * 14; path(curve(244, 214, 200, 176, 152, 176)); ink(LAMP, 0.7 * talk, 1.1); g.restore(); }
      const ax = lerp(470, 198, ease(p.come)), ay = 216; if (p.come > 0.01) { ari(ax, ay, cl(p.come * 3), p.low); }
    },
    snake({ now, p }) {
      land(214, 0.8); tree(46, 216, 1.25, now, 0.45, 1); tree(372, 216, 1.1, now, 0.45, 4); grass(216, 262, 90); g.translate(200, 214); g.scale(1.38, 1.38); g.translate(-200, -214); const cx = 236, cy = 222;
      const tail = [cx - 96, cy - 3], wx = lerp(-40, 92, ease(p.walk)), mx = lerp(wx, tail[0], ease(p.near)), my = lerp(198, tail[1] - 4, ease(p.near));
      steps(curve(-90, 232, 10, 226, mx - 8, my + 16), 1, PALE, 0.5);
      const hx = lerp(cx + 10, cx - 84, ease(p.bite)), hy = lerp(cy - 50, cy - 19, ease(p.bite)); coiled(cx, cy, hx, hy, now, p.bite);
      // 被咬了：光暗下去，红的痛绕着它
      if (p.bite > 0.3) { const q = cl((p.bite - 0.3) / 0.7); glow(mx, my, 34, 30, RED, 0.6 * q); for (let n = 0; n < 3; n++) { const v = (now * 0.5 + n / 3) % 1; ring(mx, my, 8 + v * 20, RED, 0.8 * q * (1 - v), 1.1); } }
      me(mx, my, now, 0, 1, 1 - 0.62 * cl((p.bite - 0.3) / 0.7));
    },
    fork({ now, p }) {
      land(214, 0.8); tree(40, 216, 1.25, now, 0.45, 1); grass(216, 262, 90); g.translate(200, 214); g.scale(1.38, 1.38); g.translate(-200, -214);
      // 棍子从上面按下来，叉口卡住蛇的脖子；身子本来摊在地上，后来缠到棍子上
      const k = ease(p.pin), fx = 232, fy = lerp(160, 219, k), tx = fx + 50, ty = fy - 92, wrap = ease(p.wrap);
      const N = 46, pts = []; for (let n = N; n >= 0; n--) { const u = n / N, gx = fx - 6 - u * 118, gy = 222 + Math.sin(u * 10 + now * 1.5 * (1 - k * 0.6)) * 7 * u - (1 - k) * 0, d = 0.06 + u * 0.72, hx = fx + (tx - fx) * d + Math.sin(u * 4.5 * Math.PI) * 10, hy = fy + (ty - fy) * d + Math.cos(u * 4.5 * Math.PI) * 4; pts.push([lerp(gx, hx, wrap), lerp(gy, hy, wrap)]); }
      const up = 1 - k; pts.push([fx + 6, 222 - up * 26], [fx + 14, 221 - up * 34]);
      snake(pts, -0.1 - up * 0.5, now, 1);
      seg(tx, ty, fx + 3, fy - 8, '70,52,40', 1, 4.6); seg(tx, ty, fx + 3, fy - 8, WOOD, 1, 2.8); for (const d of [-1, 1]) { shape([[fx + 3, fy - 8], [fx + 3 + d * 8, fy - 6, fx + 4 + d * 7, fy + 3]]); ink('70,52,40', 1, 4.2); shape([[fx + 3, fy - 8], [fx + 3 + d * 8, fy - 6, fx + 4 + d * 7, fy + 3]]); ink(WOOD, 1, 2.4); }
      me(tx + 3, ty - 10, now, k);
    },
    river({ s, now, p }) {
      sky(0.85); hills(160, 0.6); water(0, 6, 0.07, 170);
      // 这边的岸：荆棘和红光；对面的岸：亮着的树和花
      path([[L, 320], [L, 156], [112, 156], [132, 170], [120, 320]]); g.closePath(); fill('#141427'); path([[L, 156], [112, 156], [132, 170]]); ink(PALE, 0.7, 1.1);
      glow(40, 146, 130, 60, RED, 0.34); for (const [x, m] of [[4, 0], [42, 1], [-60, 2], [-150, 3], [-250, 1]]) { thorns(curve(x, 156, x + 14 + m * 3, 120 - m * 5, x + 34, 150 - m * 7, 8), RED, 0.9, 0.9); thorns(curve(x + 8, 156, x - 6, 132, x - 22, 140, 6), RED, 0.7, 0.8); }
      path([[R, 320], [R, 156], [316, 156], [296, 170], [306, 320]]); g.closePath(); fill('#14213c'); path([[R, 156], [316, 156], [296, 170]]); ink(GOLD, 0.7, 1.1);
      glow(380, 140, 150, 70, GOLD, 0.26); tree(372, 158, 0.9, now, 1, 2); tree(520, 158, 1, now, 0.8, 3); tree(660, 158, 0.85, now, 0.8, 5); for (const [x, c] of [[326, PINK], [344, SAGE], [402, PINK], [430, WHITE]]) { seg(x, 156, x, 145, LEAF, 0.8, 0.8); for (let n = 0; n < 5; n++) { ell(x + Math.cos(n * 1.257 - 1.57) * 3.4, 142 + Math.sin(n * 1.257 - 1.57) * 3.4, 2.1, 2.1); fill(`rgba(${c},0.95)`); } ell(x, 142, 1.3, 1.3); fill(`rgba(${GOLD},1)`); }
      const c = ease(p.cross), rx = lerp(166, 272, c), ry = sea(rx, 1, 0.07, 170) + 6;
      if (p.raft > 0.01) raft(rx, ry, p.raft, 1.3, Math.sin(now * 1.6) * 0.04);
      // 手脚并用地划：筏子两边溅起的水
      const row = Math.sin(Math.PI * cl(p.cross)); if (row > 0.05) for (let n = 0; n < 8; n++) { const q = (now * 1.2 + n / 8) % 1, d = n % 2 ? 1 : -1; ell(rx + d * (30 + q * 14) - 8 * q, ry + 2 - Math.sin(Math.PI * q) * 9, 1.4, 1.4); fill(`rgba(${LAMP},${0.9 * row * (1 - q)})`); }
      { const on = ease(cl(p.cross * 8)); me(lerp(92, rx, on), lerp(143, ry - 19, on), now, 0, 1.1); }
    },
    carry({ now, p }) {
      shore(now); const x = lerp(92, 236, ease(p.go)), y = 190 + Math.abs(Math.sin(now * 2.6)) * 1.6;
      steps([[70, 210], [x - 6, 210]], 1, PALE, 0.55);
      me(x, y, now, 0, 1.15); raft(x - 2, y - 21 + Math.sin(now * 2.6) * 1.2, 1, 1.35, -0.05);
      // 压着走：筏子上滴下来的水
      for (let n = 0; n < 4; n++) { const q = (now * 0.7 + n / 4) % 1; ell(x - 30 + n * 19, y - 12 + q * 28, 1, 1.6); fill(`rgba(${LAMP},${0.6 * (1 - q)})`); }
    },
    leave({ now, p }) {
      shore(now); const rd = road(380, 206, 190, 290, 2, 38, { bend: -30 });
      raft(98, 205, 1, 1.35, 0.03); for (let n = 0; n < 3; n++) seg(62 + n * 9, 212 + n, 72 + n * 9, 212 + n, PALE, 0.4, 0.8);
      const u = lerp(0.72, 0.1, ease(p.go)), [x, y] = rd(u), k = lerp(0.55, 1, u);
      const tr = []; for (let q = 0.72; q >= u; q -= 0.02) { const [tx, ty] = rd(q); tr.push([tx, ty - 2]); } if (tr.length > 1) steps(tr, 1, GOLD, 0.7, 9);
      me(x, y - 12 * k, now, ease(p.go), k * 1.15);
    },
    mine({ now, p }) {
      sky(0.7); ground(222, '#10182f'); const tie = p.tie, free = ease(p.free), mx = 200, my = lerp(120, 100, free);
      HEAPS.forEach(([x, w, h, c], n) => {
        heap(x, 224 + (n % 2) * 5, w, h, c, 1, n);
        // 红线：从光抓到每一堆；放开以后落在地上
        const top = 224 + (n % 2) * 5 - h * 0.98, line = curve(mx, my, lerp(mx, x, 0.5), lerp(my, top, 0.2) + 24 * (1 - tie), x, top, 24);
        if (tie > 0.02) { path(part(line.slice().reverse(), ease(tie))); ink(RED, 0.9, 1.5); if (tie > 0.9) { ell(x, top, 3, 3); ink(RED, 0.95, 1.3); } }
      });
      if (tie > 0.5) glow(mx, my, 44, 40, RED, 0.3 * (tie - 0.5) * 2);
      me(mx, my, now, free, 1.15);
    },
    lost({ now, p }) {
      land(216, 0.75); g.translate(215, 216); g.scale(1.35, 1.35); g.translate(-232, -216); const gone = ease(p.gone), x = 132, y = 190;
      // 本来有的：罐子、柴、一堆粮；没有了以后只剩虚线
      dim(1 - gone, () => { jar(226, 216, 40, 0.9); bundle(282, 216, 1.2); heap(338, 216, 24, 22, SAGE, 1, 2); });
      if (gone > 0.02) dash(() => { g.beginPath(); g.moveTo(218, 216); g.bezierCurveTo(200, 196, 214, 184, 222, 178); g.lineTo(230, 178); g.bezierCurveTo(238, 184, 252, 196, 234, 216); ink(PALE, 0.7 * gone, 1); g.beginPath(); g.rect(264, 202, 36, 14); ink(PALE, 0.7 * gone, 1); g.beginPath(); g.moveTo(314, 216); g.bezierCurveTo(326, 186, 348, 186, 362, 216); ink(PALE, 0.7 * gone, 1); }, [3, 5]);
      tangle(x, y, 26, gone, now); me(x + Math.sin(now * 9) * 1.3 * gone, y, now, 0, 1, 1 - 0.3 * gone);
    },
    pillar({ now, p }) {
      land(216, 0.75); const hear = ease(p.hear), x = 262, y = 188;
      // 讲法的声音从左边来；石柱（他认定的那个永远不变的自己）只剩虚线
      buddha(52, 150, now, 0.8); say(64, 154, 0.12, 0.75 * hear, 150, GOLD, now, 0.36);
      pillar(312, 216, 124, 1 - hear);
      path(curve(x, y, 290, 150, 306, 164, 14)); ink(RED, 0.9, 1.5); for (const q of [0, 14, 28]) { ell(311, 164 + q - 14, 13.5 - q * 0.1, 3.4); ink(RED, 0.85 * (1 - 0.6 * hear), 1.3); }
      tangle(x, y, 26, cl(hear * 1.4 - 0.4), now); me(x + Math.sin(now * 9) * 1.3 * hear, y, now, 0, 1, 1 - 0.3 * hear);
    },
    change({ now, p }) {
      land(216, 0.8); const t = p.t;
      // 罐子裂了、碎了
      const br = ramp(t, 0.15, 0.6); dim(1 - ramp(t, 0.5, 0.75), () => { jar(84, 216, 52, 0.95); if (br > 0.02) { path(part([[80, 166], [86, 180], [78, 192], [88, 204], [83, 216]], br)); ink(RED, 0.95, 1.2); } });
      dim(ramp(t, 0.5, 0.8), () => { for (const [x, r, w] of [[60, 0.5, 13], [82, -0.2, 16], [104, 0.9, 11], [72, 2.2, 9], [96, 2.8, 12]]) at(x, 213, r, () => { shape([[-w / 2, 2], [-w / 3, -7, w / 2, -5], [w / 3, 2, -w / 2, 2]]); fill('#1a2747'); ink(GOLD, 0.9, 0.9); }); });
      // 树：叶子掉光
      const bare = ramp(t, 0.2, 0.9); at(204, 216, 0, () => { shape([[-7, 0], [-3, -22, -4, -60], [4, -60], [3, -22, 8, 0]]); g.closePath(); fill(DARK); ink(PALE, 0.85, 1.2); for (const [bx, by] of [[-36, -96], [30, -104], [-8, -128], [12, -84], [-24, -70]]) { shape([[0, -58], [bx * 0.4, by * 0.8, bx, by]]); ink(PALE, 0.75, 1.1); shape([[bx * 0.6, lerp(-58, by, 0.7)], [bx * 0.9, by + 2, bx * 1.3, by + 8]]); ink(PALE, 0.5, 0.8); } for (const [bx, by, rx, ry] of [[-34, -96, 26, 19], [32, -102, 26, 19], [-6, -126, 28, 20], [4, -88, 26, 17]]) dim(1 - bare, () => { ell(bx, by, rx, ry); fill('#1c3340'); ink(LEAF, 0.8, 1); for (let n = 0; n < 9; n++) { const q = Math.sqrt((n + 0.4) / 9) * 0.82; g.beginPath(); g.arc(bx + Math.cos(n * 2.4) * rx * q, by + Math.sin(n * 2.4) * ry * q, 3.4, 0.5 + n, 3.4 + n); ink(LEAF, 0.6, 0.8); } }); });
      if (bare > 0.02) for (let n = 0; n < 22; n++) { const [a, d, e] = GRAINS[n + 30], land0 = ramp(t, 0.25 + e * 0.3, 0.7 + e * 0.3), fx = 204 - 56 + a * 112 + Math.sin(land0 * 7 + n) * 6, fy = lerp(216 - 70 - d * 60, 214 + (n % 3) * 3, land0); ell(fx, fy, 3, 1.5, n + land0 * 5); fill(`rgba(${n % 3 ? LEAF : ORA},${0.9 * cl(bare * 3)})`); }
      // 灯：火灭了，只剩一缕烟
      const out = ramp(t, 0.45, 0.85); glow(316, 196, 50, 44, GOLD, 0.3 * (1 - out)); g.beginPath(); g.rect(304, 208, 24, 8); fill('#22304f'); ink(PALE, 0.7, 0.9); shape([[302, 200], [306, 208, 316, 208], [326, 208, 332, 199]]); g.closePath(); fill('#1a2747'); ink(GOLD, 0.95, 1.1); flame(329, 201, 22 * (1 - out), now, 3, 1, ORA, GOLD); smoke(329, 199, out, now, 1, 60); smoke(331, 199, out * 0.7, now, 4, 44);
    },
    flux({ now, p }) {
      sky(0.75); ground(222, '#10182f'); const wear = p.wear, free = ease(p.free), mx = 200, my = lerp(128, 92, free);
      HEAPS.forEach(([x, w, h, c], n) => {
        const k = 1 - 0.55 * ramp(wear, n * 0.08, 0.6 + n * 0.08), y = 224 + (n % 2) * 5; heap(x, y, w, h, c, k, n);
        // 一直在变：风把每一堆一点点吹走
        for (let m = 0; m < 9; m++) { const [a, d, e] = GRAINS[(m + n * 11) % 90], q = (now * (0.16 + e * 0.1) + a) % 1; ell(x + q * (70 + d * 50) - 6, y - h * k * (0.4 + 0.6 * d) - Math.sin(q * Math.PI) * 10, 1.3, 1.1); fill(`rgba(${c},${0.85 * (1 - q) * cl(wear * 3)})`); }
        // 红线松了，褪了
        const top = y - h * k * 0.98; path(curve(mx, my, lerp(mx, x, 0.5), lerp(my, top, 0.2) + 26 * free, x, top, 20)); ink(RED, 0.85 * (1 - free), 1.4);
      });
      me(mx, my, now, free, 1.2);
    },
    city({ now, p }) {
      sky(0.8); g.translate(200, 120); g.scale(1.2, 1.2); g.translate(-200, -120); const o = ease(p.open), gy = 196;
      // 城墙：平顶的土墙，方柱加横梁的城门
      g.beginPath(); g.rect(L, 104, R - L, gy - 104); fill('#111b34'); seg(L, 104, R, 104, GOLD, 0.8, 1.2); for (let y = 114, m = 0; y < gy; y += 10, m++) { seg(L, y, R, y, GOLD, 0.16, 0.5); for (let x = -40 + (m % 2) * 13; x < 440; x += 26) seg(x, y, x, y + 10, GOLD, 0.13, 0.5); }
      g.fillStyle = '#10182f'; g.fillRect(L, gy, R - L, 400); seg(L, gy, R, gy, PALE, 0.7, 1.1);
      // 门洞里的光
      g.beginPath(); g.rect(172, 100, 56, gy - 100); fill('#060a16'); if (o > 0.01) { const q = g.createLinearGradient(0, 100, 0, gy); q.addColorStop(0, `rgba(255,226,158,${0.85 * o})`); q.addColorStop(1, `rgba(${GOLD},${0.55 * o})`); g.fillStyle = q; g.fillRect(172, 100, 56, gy - 100); glow(200, 150, 110, 90, GOLD, 0.3 * o); path([[172, gy], [228, gy], [262, 262], [138, 262]]); g.closePath(); const q2 = g.createLinearGradient(0, gy, 0, 262); q2.addColorStop(0, `rgba(${GOLD},${0.42 * o})`); q2.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q2; g.fill(); }
      // 两扇门：开了就收到两边
      for (const d of [-1, 1]) { const w = lerp(28, 5, o), x = d < 0 ? 172 : 228 - w; g.beginPath(); g.rect(x, 100, w, gy - 100); fill('#1b2748'); ink(GOLD, 0.8, 1); for (let n = 1; n < 4; n++) if (w > 12) seg(x + (w * n) / 4, 104, x + (w * n) / 4, gy - 3, GOLD, 0.25, 0.6); }
      for (const x of [160, 228]) { g.beginPath(); g.rect(x, 84, 12, gy - 84); fill('#1d2a4c'); ink(GOLD, 0.95, 1.2); }
      g.beginPath(); g.rect(157, 78, 86, 12); fill('#1d2a4c'); ink(GOLD, 0.95, 1.2); for (let x = 164; x < 240; x += 9) seg(x, 81, x, 87, GOLD, 0.4, 0.7);
      // 壕沟：填平了
      dim(1 - o, () => { g.beginPath(); g.rect(L, 204, R - L, 15); fill('#04070f'); seg(L, 204, R, 204, PALE, 0.8, 1.1); seg(L, 219, R, 219, PALE, 0.6, 1); for (let n = 0; n < 40; n++) { const x = L + n * 31 + Math.sin(now * 0.8 + n) * 5; seg(x, 208 + (n % 3) * 3.5, x + 13, 208 + (n % 3) * 3.5, LAMP, 0.4, 0.7); } });
      dim(o, () => { for (let n = 0; n < 26; n++) { const [a, d] = GRAINS[n]; seg(96 + a * 210, 206 + d * 12, 101 + a * 210, 205 + d * 12, PALE, 0.3, 0.7); } });
      // 门栓：卸下来落在门边
      at(lerp(200, 150, o), lerp(166, gy + 6, o), o * 0.4, () => { g.beginPath(); g.rect(-13, -3, 26, 6); fill('#6a5236'); ink(GOLD, 1, 1); seg(-6, -3, -6, 3, GOLD, 0.8, 0.8); seg(6, -3, 6, 3, GOLD, 0.8, 0.8); });
      // 横木：抬下来靠在墙边
      { const ax = lerp(150, 258, o), ay = lerp(138, gy + 4, o), bx = lerp(250, 356, o), by = lerp(138, gy - 14, o); seg(ax, ay, bx, by, '60,44,30', 1, 9.5); seg(ax, ay, bx, by, WOOD, 1, 7); seg(ax, ay, bx, by, '106,82,54', 1, 4.6); }
      // 柱子：拔出来放倒
      at(lerp(200, 126, o), lerp(203, gy + 9, o), -o * 1.42, () => { g.beginPath(); g.rect(-5, -32, 10, 32 + (1 - o) * 0); fill('#2c3a60'); ink(PALE, 0.95, 1.2); seg(-5, -24, 5, -24, PALE, 0.5, 0.7); if (o > 0.5) { g.beginPath(); g.rect(-5, 0, 10, 9); fill('#1b2440'); ink(PALE, 0.6 * o, 0.8); } });
      me(lerp(lerp(-10, 112, ease(p.near)), 200, o), lerp(229, 184, o), now, o, 1.0);
    },
    search({ s, now }) {
      land(214, 0.95);
      // 脚印走到这里就没有了
      steps(curve(-140, 246, 40, 240, 168, 224), 1, GOLD, 0.85, 12);
      [[86, 96, 0], [262, 62, 2.1], [338, 132, 4.2]].forEach(([x, y, ph], n) => {
        const k = ramp(s, n * 0.5, 1.6 + n * 0.5), dx = x + Math.sin(now * 0.33 + ph) * 16, dy = lerp(y - 90, y, k) + Math.cos(now * 0.4 + ph) * 5, sx = 228 + n * 30 + Math.sin(now * 0.52 + ph) * 74, sy = 228 + n * 5;
        path([[dx, dy], [sx - 22, sy], [sx + 22, sy]]); g.closePath(); fill(`rgba(${WHITE},${0.09 * k})`); seg(dx, dy, sx - 22, sy, WHITE, 0.3 * k, 0.7); seg(dx, dy, sx + 22, sy, WHITE, 0.3 * k, 0.7); ell(sx, sy, 22, 5); ink(WHITE, 0.6 * k, 0.9);
        deva(dx, dy, now, [0.9, 1.1, 0.8][n], k);
      });
    },
    both({ s, now, p }) {
      land(210, 0.85); tree(250, 212, 1.4, now, 1, 2); seat(250, 203, 30); buddha(250, 166, now);
      const hit = p.hit; [[34, 206], [62, 226], [14, 236]].forEach(([x, y], n) => { light(x, y, 4.6, FOOL, 1); ring(x, y, 9.6, RED, 0.8, 1); });
      // 骂人的话像带刺的短枝，飞过来，落在地上，够不着
      for (let n = 0; n < 8; n++) { const [a, d, e] = GRAINS[n + 50], q = ramp(hit, n * 0.07, 0.5 + n * 0.07), x0 = 46 + (n % 3) * 10, y0 = 212 + (n % 3) * 9, x1 = 118 + a * 78, y1 = 216 + d * 20, x = lerp(x0, x1, q), y = lerp(y0, y1, q) - Math.sin(Math.PI * q) * (38 + e * 30), r = lerp(-0.7, 0.5 + e, q); if (q > 0.01) at(x, y, r, () => thorns([[-9, 0], [-4, 0], [0, 0], [4, 0], [9, 0]], RED, 0.95, 0.8)); }
    },
    burn({ now, p }) {
      grove(now, 96); seat(96, 199, 30); buddha(96, 162, now); SIDE.slice(0, 6).forEach(([x, y], n) => monk(x - 126 + (n % 3) * 4, y + 6));
      // 右边一堆柴烧着，有人背着一捆走远；比丘们坐着不动
      const t = ease(p.take); glow(262, 214, 70, 60, ORA, 0.5 * cl(t * 2)); bundle(262, 238, 1.7); bundle(246, 236, 1.2, 0.2); for (let n = 0; n < 5; n++) flame(244 + n * 9, 227 - (n % 2) * 4, (26 + (n % 3) * 10) * cl(t * 2), now, n); smoke(260, 192, cl(t * 2 - 0.4), now, 2, 80); smoke(272, 196, cl(t * 2 - 0.6) * 0.7, now, 5, 56);
      const cx = lerp(296, 362, t), cy = 236; steps([[290, 244], [cx - 8, 244]], 1, PALE, 0.5); light(cx, cy, 4.6, SAGE, 1); bundle(cx + 2, cy - 10, 1.15, -0.1);
    },
    road({ now, p }) {
      sky(0.9); hills(150, 0.6); ground(152, '#111a33'); const on = ease(p.on);
      // 一道水流通到远处的光；进了这道水流的人有远有近
      glow(250, 146, 150, 70, GOLD, 0.2 + 0.3 * on); const rd = road(250, 152, 176, 292, 7, 92, { bend: -44, c: '#27477a', edge: LAMP, a: 0.8 });
      for (let n = 0; n < 26; n++) { const [a, d, e] = GRAINS[n], u = (((a - now * (0.03 + e * 0.02)) % 1) + 1) % 1, [x, y, w] = rd(u), [x2, y2] = rd(Math.max(0, u - 0.035)); seg(x + (d - 0.5) * 1.7 * w, y, x2 + (d - 0.5) * 1.7 * w * 0.9, y2, LAMP, 0.4 * Math.sin(Math.PI * u), 0.8); }
      [[0.1, 1, -0.1], [0.22, 0.75, 0.25], [0.36, 0.5, -0.3], [0.5, 0.3, 0.3], [0.64, 0.12, -0.15], [0.66, 0.12, 0.5], [0.82, 0, -0.4], [0.86, 0, 0.1], [0.84, 0, 0.55]].forEach(([u0, good, off], n) => { const u = u0 - 0.05 * on * (1 - u0), [x, y, w] = rd(u), k = lerp(0.42, 1, u); dim(cl(on * 3 - n * 0.15), () => me(x + off * w, y - 8 * k, now + n, good * on, k * 0.8)); });
    },
    end({ now, p }) {
      grove(now); sangha(now, ease(p.joy)); for (let n = 0; n < 3; n++) { const q = (now * 0.12 + n / 3) % 1; ring(200, 162, 34 + q * 90, GOLD, 0.34 * (1 - q) * p.joy, 1); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
