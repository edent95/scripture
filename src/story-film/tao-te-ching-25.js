// 《道德经》第 25 章的画面：还没有天地时的一团金光；星星和地后来才有；会叫的鸟、有边的罐子和没有声音没有边的光；磨平了的高山和没有变的光；绕着天地走的光；母亲和万物；刻不出字的木牌；光铺成的大路；一直往后退也望不到边的大；流远了又绕回来的河；一个套一个的四样大；跟着地弯的田埂；跟着天变绿变白的地；绕着光转的星星；从人接到道的金线。没有情节，只画经文说的关系。
// 和第 1 到 24 章同一套说法：看得见的东西 = 蓝白线；道 = 没有边的金光；说话的「我」= 金光点（第 16、20、21 章），别人 = 蓝白光点；王 = 紫光，站在高台上（第 17、19、23 章）；母亲 = 一层层的金圈（第 6、20 章）；名字 = 木牌（第 14 章）；虚线 = 还没有的、已经没有的（第 14、15 章）。
// 这一章自己的说法：没有天地 = 全黑，一颗星也没有；效法 = 前一样先动，后一样跟着动。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '有一样东西浑然而成', set: 'whole', dur: 7, p: {} },
  { at: '在天地之前就产生了', set: 'before', dur: 7.5, p: {} },
  { at: '它没有声音', set: 'silent', dur: 7, p: {} },
  { at: '独自存在而永不改变', set: 'alone', dur: 8, p: {} },
  { at: '循环运行而永不停息', set: 'around', dur: 8, p: {} },
  { at: '的母亲。', set: 'mother', dur: 8, p: {} },
  { at: '我不知道它的名字', set: 'name', dur: 7, p: {} },
  { at: '给它取个称呼', set: 'road', dur: 7, p: {} },
  { at: '勉强给它起个名字', set: 'great', dur: 8, p: {} },
  { at: '大就会流逝', set: 'flow', dur: 8, p: {} },
  { at: '远去就会返回', set: 'flow', dur: 7.5, p: { back: 1 } },
  { at: '所以道大', set: 'nest', dur: 8, p: {} },
  { at: '宇宙之间有四样大的', set: 'nest', dur: 6.5, p: { near: 1 } },
  { at: '人效法地', set: 'field', dur: 8, p: {} },
  { at: '地效法天', set: 'season', dur: 8, p: {} },
  { at: '天效法道', set: 'stars', dur: 8, p: {} },
  { at: '道效法自然', set: 'self', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), flow: { back: 0 }, nest: { near: 0 } };

const LAND = '#111a33', LEAF = '150,206,186', FRESH = '178,226,150', BARK = '196,170,160', WARM = '255,226,158', KING = '190,150,240', WOOD = '#5a4236', SNOW = '236,243,255';

const TUFTS = (() => { const q = seeded(2501); return Array.from({ length: 160 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
const FLAKES = (() => { const q = seeded(2503); return Array.from({ length: 170 }, () => [q(), q(), 0.8 + q() * 1.3, q() * TAU]); })();
// 绕着转的星：[离中心多远, 从哪个方向, 走多长, 大小]
const ORBS = (() => { const q = seeded(2521); return Array.from({ length: 230 }, (_, n) => [40 + (n / 230) ** 0.95 * 580 + q() * 6, q() * TAU, 0.35 + q() * 0.5, 0.8 + q() * 1.1]); })();
const SPECKS = (() => { const q = seeded(2531); return Array.from({ length: 130 }, () => [q() ** 0.7, q() * TAU, 0.5 + q() * 0.9, q()]); })();
// 一棵树：高约 100，原点在根。枝 [x0,y0,x1,y1,粗]，叶 [x,y,角度,先后]
const TREE = (() => { const q = seeded(2543), limbs = [], leaves = []; const grow = (x, y, t, len, w, d) => { const x1 = x + Math.sin(t) * len, y1 = y - Math.cos(t) * len; limbs.push([x, y, x1, y1, w]); if (d < 3) for (let n = 0; n < 5 - d; n++) { const k = 0.35 + 0.65 * ((n + q()) / (5 - d)); if (d) leaves.push([lerp(x, x1, k) + (q() - 0.5) * 13, lerp(y, y1, k) + (q() - 0.5) * 11, q() * 3, q()]); } if (d === 0) return; for (const e of [-1, 1]) grow(x1, y1, t + e * (0.34 + q() * 0.3), len * (0.72 + q() * 0.1), w * 0.62, d - 1); }; grow(0, 0, 0.02, 31, 5, 4); return { limbs, leaves }; })();
// 高山的轮廓，原点在山脚中间；后来磨成矮坡
const PEAK = [[-150, 0], [-118, -34], [-96, -52], [-74, -96], [-56, -108], [-30, -152], [-14, -136], [2, -118], [20, -124], [44, -86], [66, -92], [92, -52], [118, -34], [150, 0]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD, wide = 1) => { if (a <= 0.01 || r <= 0.5) return; g.save(); g.translate(x, y); g.scale(wide, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c === GOLD ? WARM : c},${cl(0.8 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.34 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  /** 道：没有边的金光。外面几层很淡很大，里面有慢慢流动的细线 */
  const dao = (x, y, r, a, now) => { haze(x, y, r * 2.6, 0.3 * a, GOLD, 1.5); haze(x, y, r * 1.5, 0.5 * a, GOLD, 1.25); haze(x, y, r, 0.85 * a * (0.95 + 0.05 * Math.sin(now * 1.4))); };
  const night = () => { g.fillStyle = '#04060d'; g.fillRect(L, -400, R - L, 1100); };
  const ground = (y, a = 0.8, c = LAND) => { g.fillStyle = c; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35, c = PALE) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), c, a, 0.7); } };
  const dashed = (f, d = [4, 5]) => { g.save(); g.setLineDash(d); f(); g.restore(); };
  const man = (x, y, r = 5.5, a = 1) => light(x, y, r, LAMP, a);
  const sage = (x, y, r, now) => { haze(x, y, r * 5, 0.5); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, 1); };
  const shape = (pts, f, c, a = 1, w = 1.4) => { path(pts); g.closePath(); fill(f); ink(c, a, w); };
  /** 穿过这些点的圆滑曲线，每段切成 m 份 */
  const smooth = (P, m = 12) => { const out = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let n = 0; n < m; n++) { const t = n / m, f = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3); out.push(b.map((_, k) => f(k))); } } out.push(P.at(-1)); return out; };

  const tree = (x, y, z, { leaf = 1, hue = LEAF, snow = 0, now = 0, a = 1 } = {}) => at(x, y, 0, () => {
    g.scale(z, z); g.globalAlpha *= a; const b = (px, py) => px + Math.sin(now * 0.8 + x) * 1.4 * (Math.max(0, -py) / 100) ** 1.5;
    for (const [x0, y0, x1, y1, w] of TREE.limbs) seg(b(x0, y0), y0, b(x1, y1), y1, BARK, 0.95, w);
    if (snow > 0.01) for (const [x0, y0, x1, y1, w] of TREE.limbs) if (w < 4) seg(b(x0, y0), y0 - w * 0.6 - 0.6, b(x1, y1), y1 - w * 0.6 - 0.6, SNOW, snow, 1.7);
    if (leaf > 0.02) for (const [lx, ly, t, o] of TREE.leaves) { const k = ease(leaf * 1.5 - o * 0.5); ell(b(lx, ly), ly, 6.2 * k, 3.8 * k, t); fill(`rgba(${hue},${0.5 + 0.4 * o})`); }
  });
  const house = (x, y, z, lit = 1) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.rect(-22, -28, 44, 28); fill('#26335a'); ink(PALE, 0.95, 1.3); for (const h of [-21, -14, -7]) seg(-21, h, 21, h, PALE, 0.2, 0.5); shape([[-31, -27], [-17, -47], [17, -47], [31, -27]], '#17223f', PALE); for (let n = -5; n <= 5; n++) seg(n * 3.2, -46, n * 5.6, -28, PALE, 0.35, 0.6); for (const [wx, w, h, b] of [[-10, 10, 9, -20], [9, 11, 20, -20]]) { g.beginPath(); g.rect(wx - w / 2, b, w, h); fill(`rgba(255,220,146,${0.85 * lit})`); ink(GOLD, 0.9, 0.9); } });
  const mount = (x, y, z, c = '#1a2747', lit = 1) => at(x, y, 0, () => { g.scale(z, z); shape([[-62, 0], [-38, -34], [-28, -28], [-4, -68], [10, -46], [22, -54], [62, 0]], c, LAMP, 0.95 * lit); for (let n = 0; n < 6; n++) { seg(-6 - n * 5.4, -58 + n * 9, -13 - n * 5.4, -46 + n * 9, PALE, 0.45, 0.8); seg(20 + n * 5, -44 + n * 7, 14 + n * 5, -34 + n * 7, PALE, 0.3, 0.8); } });
  const flower = (x, y, z, up = 1, now = 0, c = '236,200,226') => at(x, y, 0, () => { if (up <= 0.02) return; g.scale(z * up, z * up); const w = Math.sin(now + x) * 1.4; for (const [fx, h] of [[-9, 24], [0, 35], [9, 27]]) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(fx * 0.3, -h * 0.7, fx + w, -h); ink(LEAF, 0.95, 1.4); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU; ell(fx + w + Math.cos(t) * 4.2, -h + Math.sin(t) * 4.2, 3.2, 2.3, t); fill(`rgba(${c},0.95)`); } ell(fx + w, -h, 2.3, 2.3); fill(`rgba(${GOLD},1)`); } });
  /** 飞着的鸟，头朝右 */
  const bird = (x, y, z, now = 0) => at(x, y + Math.sin(now * 1.3 + x) * 2, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-32, 5); g.quadraticCurveTo(-12, 11, 6, 8); g.quadraticCurveTo(20, 5, 23, -1); g.lineTo(31, -2); g.lineTo(23, -6); g.quadraticCurveTo(15, -11, 6, -4); g.quadraticCurveTo(-2, -28, -20, -34); g.quadraticCurveTo(-16, -16, -10, -2); g.quadraticCurveTo(-20, 0, -32, 5); g.closePath(); fill('#1c294b'); ink(LAMP, 1, 1.5); for (const k of [0, 1, 2]) { g.beginPath(); g.moveTo(-15 + k * 4, -27 + k * 5); g.quadraticCurveTo(-9 + k * 3, -18 + k * 3, -3 + k * 2, -4); ink(PALE, 0.55, 0.7); } ell(20, -4, 1, 1); fill(`rgba(${LAMP},1)`); });
  const fish = (x, y, z, now = 0) => at(x, y, 0, () => { g.scale(z, z); const w = Math.sin(now * 3 + x) * 3; g.beginPath(); g.moveTo(-28, 0); g.quadraticCurveTo(-8, -17, 16, -3); g.lineTo(31, -13 + w); g.quadraticCurveTo(25, 0, 31, 13 + w); g.lineTo(16, 3); g.quadraticCurveTo(-8, 17, -28, 0); g.closePath(); fill('#1c294b'); ink(LAMP, 1, 1.5); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(-12 + n * 7, 0, 6.5, -1, 1); ink(PALE, 0.6, 0.8); } ell(-20, -2, 1.3, 1.3); fill(`rgba(${LAMP},1)`); });
  /** 木牌：draw 牌上刻的东西，k 刻了多少 */
  const tag = (x, y, z, draw, k = 1, c = GOLD) => at(x, y, 0, () => { g.scale(z, z); seg(0, -34, 0, -20, BARK, 0.9, 1.2); g.beginPath(); g.roundRect(-14, -20, 28, 40, 3); fill(WOOD); ink(c, 1, 1.5); for (const v of [-9, 8]) { g.beginPath(); g.moveTo(v, -18); g.quadraticCurveTo(v + 2, 0, v - 1, 18); ink(BARK, 0.25, 0.7); } ring(0, -15, 1.8, c, 1, 1); if (draw && k > 0.01) { g.save(); g.beginPath(); g.rect(-14, -12, 28, 30 * k); g.clip(); draw(); g.restore(); } });
  /** 金光的长流：沿 pts 画到 k；点里第三个数是粗细 */
  const stream = (pts, k, now, a = 1, speed = 0.12) => {
    const N = Math.floor((pts.length - 1) * cl(k)); if (N < 2) return; const A = [], B = [];
    for (let n = 0; n <= N; n++) { const [x, y, w] = pts[n], [x1, y1] = pts[Math.min(pts.length - 1, n + 1)], [x0, y0] = pts[Math.max(0, n - 1)], t = Math.atan2(y1 - y0, x1 - x0); A.push([x - Math.sin(t) * w, y + Math.cos(t) * w]); B.unshift([x + Math.sin(t) * w, y - Math.cos(t) * w]); }
    path([...A, ...B]); g.closePath(); ink(GOLD, 0.14 * a, 10); fill(`rgba(214,168,88,${0.62 * a})`); path(A); ink(WARM, 0.95 * a, 1.2); path(B); ink(WARM, 0.95 * a, 1.2);
    for (const e of [-0.45, 0, 0.45]) { path(A.map(([x, y], n) => { const [bx, by] = B[N - n], u = 0.5 + e * 0.8 * Math.sin(n * 0.22 - now * 2 + e * 5); return [lerp(x, bx, u), lerp(y, by, u)]; })); ink(WARM, 0.6 * a, 0.8); }
    for (let m = 0; m < 9; m++) { const u = (now * speed + m / 9) % 1, n = Math.floor(u * (pts.length - 1)); if (n > N) continue; const [x, y, w] = pts[n]; ell(x, y, 0.8 + w * 0.2, 0.8 + w * 0.2); fill(`rgba(255,244,214,${a})`); }
  };

  const RIVER = smooth([[96, 226, 13], [170, 243, 12.5], [252, 236, 11], [298, 220, 8.6], [300, 199, 7.2], [256, 187, 6.2], [190, 180, 5.4], [140, 166, 4.2], [176, 152, 3.2], [240, 145, 2.5], [286, 137, 2], [306, 122, 1.6]], 14);
  const HOME = smooth([[306, 122, 1.6], [330, 92, 2], [326, 54, 2.8], [276, 26, 3.6], [204, 18, 4.4], [130, 30, 5.4], [78, 66, 6.6], [54, 122, 8], [62, 182, 10], [96, 226, 13]], 14);

  return {
    // 没有天，没有地，只有一团分不开的金光
    whole({ s, now }) {
      night(); const k = ramp(s, 0, 5.5), C = [200, 142]; dao(...C, lerp(46, 104, k), lerp(0.55, 1.1, k), now);
      for (let n = 0; n < 9; n++) { const pts = []; for (let m = 0; m <= 72; m++) { const t = (m / 72) * TAU, r = lerp(16, 26 + n * 11.5, k) * (1 + 0.12 * Math.sin(t * 2 + n * 0.9 + now * 0.35) + 0.07 * Math.sin(t * 3 - n * 1.3 - now * 0.5)); pts.push([C[0] + Math.cos(t + n * 0.3) * r * 1.12, C[1] + Math.sin(t + n * 0.3) * r * 0.92]); } path(pts); ink(WARM, (0.42 - n * 0.043) * k, 1); }
      for (const [d, t, r, o] of SPECKS) { const D = lerp(24, 118, k) * d, a = t + now * (0.1 + 0.12 * (1 - d)); ell(C[0] + Math.cos(a) * D * 1.12, C[1] + Math.sin(a) * D * 0.94, r, r); fill(`rgba(255,240,204,${(1 - d * 0.85) * (0.4 + 0.5 * o)})`); }
    },
    // 光先在；后来星星亮了，地也有了
    before({ s, now, half }) {
      const H = 226, a = ramp(s, 2.6, 5), b = ramp(s, 4, 6.4), dash = ramp(s, 0.3, 1.4); night();
      if (a > 0.01) { g.save(); g.globalAlpha = a; sky(1); g.restore(); }
      if (b > 0.01) { const w = (half + 30) * b; g.save(); g.beginPath(); g.rect(200 - w, -100, w * 2, 900); g.clip(); hills(H, L, R, 1); ground(H); tufts(H + 8, 296, half); tree(66, H + 5, 0.62, { now }); tree(346, H + 6, 0.7, { now }); mount(126, H, 0.62); mount(290, H, 0.44); mount(-100, H, 1.1); tree(-210, H + 6, 0.8, { now }); mount(500, H, 1.2); tree(620, H + 6, 0.75, { now }); g.restore(); }
      dashed(() => { g.beginPath(); g.ellipse(200, H, 178, 176, 0, Math.PI, TAU); ink(LAMP, 0.95 * dash * (1 - a), 1.6); seg(L, H, R, H, LAMP, 0.95 * dash * (1 - b), 1.6); }, [6, 7]);
      dao(200, 124, 66, 1, now);
    },
    // 鸟有声音，罐子有边；上面的光两样都没有
    silent({ s, now, half }) {
      const H = 234; sky(0.7); dao(200, 54, 78, 0.35 + 0.75 * ramp(s, 2.6, 5), now); for (let n = 0; n < 3; n++) dashed(() => { const a = ramp(s, 3 + n * 0.8, 4 + n * 0.8), v = Math.sin(now * 0.9 + n * 2.1); ell(200 + v * 7, 56 - v * 4, (36 + n * 25) * (1 + v * 0.1), (28 + n * 17) * (1 - v * 0.08), n * 0.5 - 0.4); ink(LAMP, a * (0.75 - n * 0.12), 1.3); }, [5, 7]); hills(H, L, R, 0.6); ground(H); tufts(H + 8, 296, half);
      tree(-90, H + 4, 0.95, { now }); tree(-250, H + 4, 1.05, { now }); tree(500, H + 4, 1, { now }); mount(660, H, 1.2);
      // 树桩上的鸟，张着嘴叫
      const on = ramp(s, 0.2, 1.2); shape([[66, H + 8], [72, H - 34], [104, H - 36], [112, H + 8]], '#3b3040', BARK, 1, 1.6); ell(88, H - 35, 16, 4.5); fill('#544250'); ink(BARK, 1, 1.3); ell(88, H - 35, 9, 2.4); ink(BARK, 0.6, 0.8);
      at(88, H - 39, 0, () => { g.scale(-1, 1); const o = 1.6 + 1.6 * Math.abs(Math.sin(now * 4)) * on; for (const e of [-4, 3]) seg(e, 0, e, -9, GOLD, 1, 1.4); g.beginPath(); g.moveTo(-38, 2); g.lineTo(-18, -15); g.quadraticCurveTo(-12, -32, 4, -36); g.quadraticCurveTo(7, -50, 18, -48); g.quadraticCurveTo(26, -46, 26, -39); g.quadraticCurveTo(26, -20, 14, -11); g.quadraticCurveTo(0, -3, -14, -8); g.closePath(); fill('#22315a'); ink(LAMP, 1, 1.7); path([[25, -44], [36, -46 - o], [26, -40]]); ink(GOLD, 1, 1.5); path([[26, -40], [35, -39 + o], [25, -37]]); ink(GOLD, 1, 1.5); ell(18, -42, 1.4, 1.4); fill(`rgba(${LAMP},1)`); g.beginPath(); g.moveTo(-16, -14); g.quadraticCurveTo(-8, -30, 10, -26); g.quadraticCurveTo(4, -12, -16, -14); ink(PALE, 0.9, 1); });
      for (let n = 0; n < 4; n++) { const t = (now * 0.35 + n / 4) % 1; g.beginPath(); g.arc(54, H - 80, 8 + t * 52, Math.PI - 0.6, Math.PI + 0.75); ink(LAMP, on * 0.95 * (1 - t), 1.8); }
      // 罐子：一道亮光沿着它的边走一圈
      at(302, H + 10, 0, () => { jar(0, 0, 92, 1); const h = 92, e = ramp(s, 1.4, 3.4); g.save(); g.beginPath(); g.rect(-60, -h * e - 4, 120, h * e + 8); g.clip(); g.beginPath(); g.moveTo(-h * 0.16, -h); g.lineTo(h * 0.16, -h); g.lineTo(h * 0.12, -h * 0.82); g.bezierCurveTo(h * 0.5, -h * 0.66, h * 0.36, -h * 0.2, h * 0.1, 0); g.lineTo(-h * 0.1, 0); g.bezierCurveTo(-h * 0.36, -h * 0.2, -h * 0.5, -h * 0.66, -h * 0.12, -h * 0.82); g.closePath(); ink(LAMP, 1, 2.4); g.restore(); });
    },
    // 高山磨成矮坡，光一点没变
    alone({ s, now, half }) {
      const H = 236, k = ramp(s, 0.8, 6.6), rain = ramp(s, 0.4, 1.4) * (1 - ramp(s, 6, 7.2)); sky(0.9 - 0.3 * rain); dao(292, 62, 58, 1.05, now); hills(H, L, R, 0.6); ground(H); tufts(H + 8, 296, half);
      const now_ = (z) => PEAK.map(([x, y]) => { const lo = -30 * Math.cos((x / 150) * (Math.PI / 2)) ** 1.2; return [x * z, lerp(y, lo, k) * z]; });
      for (const [x, z] of [[158, 1], [-130, 0.9], [560, 1.05], [-370, 1]]) at(x, H, 0, () => {
        const P = smooth(now_(z), 6); path(P); g.closePath(); fill('#1c2a4d'); g.save(); path(P); g.closePath(); g.clip(); for (let n = 1; n < 9; n++) { path(P.map(([a, b]) => [a + n * 2, b + n * lerp(11, 5, k)])); ink(PALE, 0.34 - n * 0.03, 0.8); } g.restore(); path(P); ink(LAMP, 1, 1.8);
        dashed(() => { path(PEAK.map(([a, b]) => [a * z, b * z])); ink(LAMP, 0.75 * ramp(k, 0.1, 0.4), 1.3); });
        for (let n = 0; n < 12; n++) { const o = (now * 0.45 + n * 0.29) % 1, e = n % 2 ? 1 : -1, a = rain * Math.sin(Math.PI * o); if (a > 0.02) { ell(e * (24 + o * 96) * z, lerp(-120 * (1 - k) - 20, -6, o) * z, 1.9, 1.5); fill(`rgba(${LAMP},${a})`); } }
      });
      for (const [u, v, r] of FLAKES) { const x = L + u * (R - L), y = -60 + ((v + now * 0.9) % 1) * 290; if (Math.abs(x - 200) > half + 10 || rain < 0.02) continue; seg(x, y, x - 3.5, y + 11, PALE, 0.5 * rain, 0.8); }
      tree(24, H + 22, 0.001 + 0.42 * k, { now }); tree(330, H + 24, 0.001 + 0.46 * k, { now });
    },
    // 光绕着天和地走，一圈又一圈
    around({ s, now }) {
      const C = [200, 142], RX = 138, RY = 104; sky(0.75); haze(...C, 190, 0.22, GOLD, 1.3);
      // 一块地：上面有山有树有屋子，底下是土
      at(200, 160, 0, () => {
        const soil = smooth([[-86, 0], [-66, 20], [-38, 34], [-8, 46], [22, 40], [54, 24], [86, 0]], 8); path(soil); g.closePath(); fill('#2b2432'); g.save(); path(soil); g.closePath(); g.clip(); for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(-90, n * 8); g.quadraticCurveTo(0, n * 8 + 6, 90, n * 8 - 2); ink(BARK, 0.35, 0.8); } g.restore(); path(soil); ink(BARK, 0.95, 1.4);
        mount(-34, 0, 0.72); ell(0, 0, 86, 9); fill('#1b2c4a'); ink(LAMP, 0.95, 1.3); house(16, 3, 0.62); tree(52, 3, 0.46, { now }); tree(-66, 2, 0.3, { now }); man(-8, 1, 3);
      });
      for (const [x, y] of [[150, 74], [188, 62], [226, 78], [262, 92], [130, 100], [214, 94]]) { seg(x - 4, y, x + 4, y, LAMP, 0.7, 0.7); seg(x, y - 4, x, y + 4, LAMP, 0.7, 0.7); ell(x, y, 1.3, 1.3); fill(`rgba(${LAMP},1)`); }
      const go = ramp(s, 0.2, 6) * TAU, T = -Math.PI * 0.75, P = (t, d = 0) => [C[0] + Math.cos(t) * (RX + d), C[1] + Math.sin(t) * (RY + d)];
      for (let n = -3; n <= 3; n++) { const pts = []; for (let t = 0; t <= go; t += 0.05) pts.push(P(T + t, n * 3.4 * Math.sin(t * 3.5 - now * 1.3 + n * 0.5) + n * 1.6)); if (pts.length > 1) { path(pts); ink(n % 2 ? GOLD : WARM, n ? 0.6 : 1, n ? 1 : 2.4); if (!n) { path(pts); ink(GOLD, 0.16, 16); } } }
      const turn = s < 6 ? [go] : [0, 1, 2].map((m) => now * 0.7 + (m / 3) * TAU); for (const t of turn) { const [x, y] = P(T + t); haze(x, y, 30, 1); ell(x, y, 3.6, 3.6); fill('rgba(255,244,214,1)'); }
      if (go > 5) for (const m of [0, 1, 2, 3]) { const t = Math.PI / 4 + (m * Math.PI) / 2, [x, y] = P(t); at(x, y, Math.atan2(Math.cos(t) * RY, -Math.sin(t) * RX), () => { path([[-8, -9], [4, 0], [-8, 9]]); ink(WARM, ramp(go, 5, TAU), 2.2); }); }
    },
    // 一层层的金圈是母亲，万物从里面出来
    mother({ s, now, half }) {
      const C = [200, 142]; sky(0.65); dao(...C, 62, 1, now);
      for (let n = 0; n < 12; n++) { const r = 24 + n * 19 + Math.sin(now * 0.9 - n * 0.6) * 1.8, a = ramp(s, n * 0.2, 1 + n * 0.2); ell(C[0], C[1], r * 1.16, r * 0.92); ink(n % 2 ? GOLD : WARM, a * Math.max(0.1, 0.8 - n * 0.075), n % 2 ? 0.9 : 1.5); }
      const LIST = [[88, 118, 0.9, (z) => mount(0, 22, 0.72 * z)], [300, 84, 1.3, (z) => bird(0, 6, 0.95 * z, now)], [306, 192, 1.7, (z) => fish(0, 0, 0.95 * z, now)], [106, 222, 2.1, (z) => tree(0, 26, 0.62 * z, { now })], [208, 238, 2.5, (z) => flower(0, 16, 1.15 * z, 1, now)], [190, 54, 2.9, (z) => { man(-9, 0, 5.5 * z); man(9, 4, 4 * z); }], [-70, 90, 1.6, (z) => bird(0, 6, 1.1 * z, now)], [-84, 210, 2.2, (z) => mount(0, 26, 0.95 * z)], [472, 120, 2, (z) => tree(0, 40, 0.9 * z, { now })], [480, 228, 2.6, (z) => fish(0, 0, 1.1 * z, now)], [-230, 150, 2.6, (z) => tree(0, 40, 0.9 * z, { now })], [630, 170, 2.6, (z) => mount(0, 26, z)]];
      for (const [x, y, t, draw] of LIST) { if (Math.abs(x - 200) > half + 60) continue; const k = ramp(s, t, t + 2.8); if (k < 0.01) continue; const mx = lerp(C[0], x, 0.5) + (y - C[1]) * 0.18, my = lerp(C[1], y, 0.5) - (x - C[0]) * 0.18, q = (u) => { const v = 1 - u; return [v * v * C[0] + 2 * v * u * mx + u * u * x, v * v * C[1] + 2 * v * u * my + u * u * y]; }; path(Array.from({ length: 21 }, (_, m) => q((m / 20) * k * (1 - 19 / Math.hypot(x - C[0], y - C[1]))))); ink(WARM, 0.8, 1.5); const [X, Y] = q(k); haze(X, Y, 30, 0.45); at(X, Y, 0, () => draw(lerp(0.15, 1, k))); }
      light(...C, 7, GOLD, 1);
    },
    // 树有名牌，罐子有名牌；给那片光的木牌刻不出东西
    name({ s, now, half }) {
      const H = 236; sky(0.7); dao(200, 44, 72, 1, now); hills(H, L, R, 0.7); ground(H); tufts(H + 8, 296, half);
      tree(62, H + 4, 1.12, { now }); jar(343, H + 8, 84, 1); house(-110, H + 4, 1.4); tree(-250, H + 4, 1.1, { now }); mount(520, H, 1.2); tree(660, H + 4, 1.1, { now });
      tag(96, 186, 0.9, () => { seg(0, 14, 0, 1, GOLD, 1, 1.8); for (const [a, b] of [[-4, -2], [4, -2], [0, -7]]) ring(a, b, 4.2, GOLD, 1, 1.2); }, ramp(s, 0.4, 2));
      tag(287, 192, 0.88, () => { g.beginPath(); g.moveTo(-4, -8); g.lineTo(4, -8); g.bezierCurveTo(2, -3, 11, 1, 4, 13); g.lineTo(-4, 13); g.bezierCurveTo(-11, 1, -2, -3, -4, -8); ink(GOLD, 1, 1.5); }, ramp(s, 1.2, 2.8));
      const k = ramp(s, 2.6, 5), y = lerp(204, 142, k); haze(200, y, 70, 0.3 * k); tag(200, y, lerp(0.7, 1.3, k), null, 0, WARM); if (k > 0.9) { const w = 0.5 + 0.5 * Math.sin(now * 2); dashed(() => ring(200, y + 3, 12, GOLD, ramp(k, 0.9, 1) * (0.45 + 0.3 * w), 1.2), [2.5, 3.5]); } sage(200, H - 14, 8, now);
    },
    // 道这个字本来是路：光铺成一条大路
    road({ s, now, half }) {
      const H = 126, k = ramp(s, 0.4, 5); sky(0.8); dao(200, H - 14, 62, 1.05, now); hills(H, L, R, 0.7); ground(H, 0.6); tufts(H + 14, 296, half);
      const P = (v) => { const w = v ** 1.9; return [200 + Math.sin(v * 5.2) * 58 * v * (1.25 - v * 0.75), H + 176 * w, 1.6 + 60 * w]; };
      mount(66, H + 14, 0.62); mount(-90, H + 10, 1); mount(330, H + 10, 0.55); mount(520, H + 12, 1.1); tree(108, H + 36, 0.42, { now }); house(322, H + 50, 0.72); tree(362, H + 62, 0.62, { now }); house(66, H + 78, 0.95); tree(26, H + 96, 0.9, { now }); tree(-120, H + 80, 1, { now }); house(-250, H + 90, 1.2); house(500, H + 80, 1.1); tree(610, H + 96, 1.1, { now });
      const A = [], B = []; for (let n = 0; n <= 60; n++) { const v = (n / 60) * k, [x, y, w] = P(v); A.push([x - w, y]); B.unshift([x + w, y]); }
      path([...A, ...B]); g.closePath(); { const q = g.createLinearGradient(0, H, 0, 300); q.addColorStop(0, 'rgba(255,226,158,1)'); q.addColorStop(0.4, 'rgba(206,162,88,0.95)'); q.addColorStop(1, 'rgba(120,94,66,0.95)'); fill(q); } path(A); ink(WARM, 1, 1.7); path(B); ink(WARM, 1, 1.7); if (k < 0.99) { const [x, y, w] = P(k); g.save(); g.translate(x, y); g.scale(1, 0.4); g.beginPath(); g.arc(0, 0, w, 0, Math.PI); fill('rgba(170,130,78,1)'); ink(WARM, 1, 1.7); g.restore(); haze(x, y, w * 1.6 + 14, 0.8); }
      for (const e of [-0.5, 0, 0.5]) { path(Array.from({ length: 61 }, (_, n) => { const [x, y, w] = P((n / 60) * k); return [x + e * w, y]; })); ink('255,240,204', 0.35, 0.8); }
      for (let n = 0; n < 6; n++) { const v = 0.36 + ((n * 0.105 + 0.62 - now * 0.012 + 9) % 0.62), [x, y, w] = P(v); if (v < k) man(x + (n % 2 ? 0.42 : -0.36) * w, y - 3, 2 + 5 * v * v, Math.min(1, (v - 0.36) * 14, (0.98 - v) * 14)); }
    },
    // 一直往后退：屋子、山、整片地都小了，光还是没有边
    great({ s, now, half }) {
      const k = ramp(s, 0.5, 6.8), z = 3.1 * (0.098 ** k), C = [200, 148]; sky(1 - 0.75 * k);
      { const q = g.createLinearGradient(0, -120, 0, 320); q.addColorStop(0, `rgba(150,112,58,${0.6 * k})`); q.addColorStop(0.5, `rgba(206,160,84,${0.62 * k})`); q.addColorStop(1, `rgba(150,112,58,${0.6 * k})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } haze(...C, 250, 0.9 * k, GOLD, 1.5);
      for (let n = 0; n < 13; n++) { const pts = []; for (let x = Math.max(L, 200 - half - 10); x <= Math.min(R, 200 + half + 10); x += 10) { const d = (x - 200) / 170; pts.push([x, C[1] + (n - 6) * 27 + Math.sign(n - 5.99) * 26 * Math.exp(-d * d) * Math.exp(-Math.abs(n - 6) * 0.35) + Math.sin(x * 0.016 + n * 0.8 - now * 0.5) * 7]); } path(pts); ink(WARM, 0.42 * k, 1.1); }
      at(C[0], C[1] + 40 * (1 - k), 0, () => {
        g.scale(z, z); const top = smooth([[-330, 0], [-250, 7], [-120, 11], [40, 12], [190, 9], [330, 0]], 8), low = smooth([[330, 0], [230, 40], [90, 78], [-40, 88], [-190, 60], [-330, 0]], 8);
        haze(0, -20, 420, 0.35 * k, '20,30,62', 1.1); path([...top, ...low]); g.closePath(); fill('#2b2432'); ink(BARK, 1, 2.2 / Math.sqrt(z)); path([[-330, 0], ...smooth([[-330, 0], [-150, -9], [60, -9], [330, 0]], 8), ...top.slice().reverse()]); g.closePath(); fill('#1b2c4a'); path([...top]); ink(LAMP, 0.9, 1.6 / Math.sqrt(z));
        for (const [x, m] of [[-215, 1.5], [170, 1.9], [-120, 1.15], [258, 1]]) mount(x, 0, m); for (const [x, m] of [[-60, 0.6], [62, 0.7], [96, 0.5], [-165, 0.6], [225, 0.6], [-270, 0.5]]) tree(x, 6, m, { now }); house(0, 6, 1); house(-34, 7, 0.7); house(130, 7, 0.8); sageDot(18, 5, now);
      });
    },
    // 光像河一样流出去，绕到山后面；再从天上绕回来
    flow({ s, now, p, half }) {
      const H = 134, k = p.back > 0 ? 1 : ramp(s, 0.4, 6.6), b = p.back > 0 ? ramp(s, 0.4, 5.6) : 0; sky(0.85); hills(H, L, R, 0.8); ground(H, 0.6); tufts(H + 12, 296, half);
      stream(HOME, b, now, 1, 0.1);
      // 河流到山后面去了
      ground2(H); tufts(H + 12, 296, half); stream(RIVER, k, now); mount(322, H + 6, 0.92); mount(258, H + 2, 0.4); mount(-110, H + 4, 1); mount(520, H + 6, 1.1); mount(680, H + 4, 0.9); tree(368, H + 60, 0.62, { now }); tree(28, H + 34, 0.36, { now }); house(232, H + 34, 0.4); tree(-90, H + 70, 1, { now }); house(-240, H + 70, 1.2); tree(540, H + 76, 1, { now }); house(660, H + 80, 1.2);
      dao(96, 226, 36, 1, now); haze(94, 224, 34, 1.2); ell(94, 224, 17 + Math.sin(now * 1.8) * 0.6, 17 + Math.sin(now * 1.8) * 0.6); fill('rgba(255,226,158,1)'); const tip = p.back > 0 ? HOME[Math.floor((HOME.length - 1) * b)] : RIVER[Math.floor((RIVER.length - 1) * k)]; if ((p.back > 0 ? b : k) < 0.99) haze(tip[0], tip[1], 26, 1);
      if (b > 0.95) for (const n of [28, 62, 98]) { const [x, y] = HOME[n], [x1, y1] = HOME[n + 1]; at(x, y, Math.atan2(y1 - y, x1 - x), () => { path([[-9, -10], [4, 0], [-9, 10]]); ink(WARM, ramp(b, 0.95, 1), 2.2); }); }
    },
    // 道里面有天，天底下有地，地上有王
    nest({ s, now, p }) {
      const near = p.near, t = (a, b) => (near > 0 ? 1 : ramp(s, a, b)), C = [200, 142], RR = 122; night();
      const o = t(0, 1.8), h = t(1.7, 3.4), d = t(3.4, 5), w = t(5, 6.6);
      { g.fillStyle = `rgba(150,112,58,${0.62 * o})`; g.fillRect(L, -400, R - L, 1100); haze(...C, 260, 0.95 * o, GOLD, 1.5); }
      for (let n = 0; n < 9; n++) { const r = 138 + n * 24 + Math.sin(now * 0.8 - n * 0.7) * 2.5; ell(...C, r * 1.05, r); ink(WARM, o * (0.5 - n * 0.04), 1); }
      at(C[0], lerp(C[1], 146, near), 0, () => {
        const z = lerp(1, 1.36, near); g.scale(z, z); g.translate(0, -14 * near);
        if (h > 0.01) {
          g.save(); g.globalAlpha = h; ell(0, 0, RR * lerp(0.6, 1, h), RR * lerp(0.6, 1, h)); { const q = g.createLinearGradient(0, -RR, 0, RR); q.addColorStop(0, '#0a1128'); q.addColorStop(1, '#223764'); fill(q); } ink(LAMP, 1, 2.2); ring(0, 0, (RR - 5) * lerp(0.6, 1, h), PALE, 0.45, 0.8); g.restore();
          SPECKS.forEach(([q, a, r, v], n) => { if (n > 74) return; const D = 12 + q * 98, x = Math.cos(a) * D, y = -Math.abs(Math.sin(a)) * D * 0.98 + 26; if (Math.hypot(x, y) > RR - 9) return; ell(x, y, r, r); fill(`rgba(226,236,255,${h * (0.5 + 0.5 * v)})`); if (r > 1.15) { seg(x - 4, y, x + 4, y, LAMP, 0.6 * h, 0.6); seg(x, y - 4, x, y + 4, LAMP, 0.6 * h, 0.6); } });
        }
        if (d > 0.01) at(0, 44 + 30 * (1 - d), 0, () => {
          g.globalAlpha = d; const soil = smooth([[-104, 0], [-78, 26], [-40, 46], [0, 54], [40, 46], [78, 26], [104, 0]], 8); path(soil); g.closePath(); fill('#2f2734'); for (let n = 1; n < 5; n++) { g.beginPath(); g.ellipse(0, 0, 104 - n * 13, 54 - n * 9, 0, 0.15, Math.PI - 0.15); ink(BARK, 0.35, 0.8); } path(soil); ink(BARK, 1, 1.5);
          mount(-66, -4, 0.62); mount(70, -4, 0.55); ell(0, 0, 104, 15); fill('#1f3352'); ink(LAMP, 1, 1.5); tree(-40, 0, 0.32, { now }); tree(92, 2, 0.26, { now }); house(-80, 5, 0.42); house(44, 1, 0.42); g.globalAlpha = 1;
        });
        if (w > 0.01) at(0, 47, 0, () => {
          g.globalAlpha = w; for (let n = 0; n < 3; n++) { const q = 24 - n * 6; g.beginPath(); g.rect(-q, -6 - n * 6, q * 2, 6); fill('#33416c'); ink(LAMP, 1, 1); } g.globalAlpha = 1; seg(9, -24, 9, -50, LAMP, w, 1.4); g.beginPath(); g.moveTo(-15, -44); g.quadraticCurveTo(0, -62, 15, -44); g.closePath(); g.globalAlpha = w; fill('#4a3a72'); g.globalAlpha = 1; ink(KING, w, 1.5); for (let n = -2; n <= 2; n++) seg(n * 6.4, -44, n * 6.4, -40, KING, w, 1); light(0, -31, 5.4, KING, w);
          if (near > 0.01) for (const [x, y, r] of [[-34, 4, 2.6], [-22, 8, 3], [-8, 10, 2.5], [6, 9, 3.1], [20, 8, 2.6], [33, 4, 2.9], [-52, 5, 2.4], [54, 6, 2.4]]) { const u = ramp(s, 1 + Math.abs(x) * 0.02, 4 + Math.abs(x) * 0.03); man(lerp(x < 0 ? -92 : 92, x, u), lerp(1, y, u) - Math.abs(Math.sin(u * 14)) * 1.2, r, cl(near * 4)); }
        });
      });
    },
    // 地怎样弯，田埂就怎样弯，苗也跟着
    field({ s, now, half }) {
      const H = 100; sky(0.9); mount(330, H + 2, 0.7); mount(-60, H + 2, 1); mount(480, H + 2, 1.1); hills(H, L, R, 0.9); ground(H, 0.6, '#14243c'); house(62, H + 14, 0.62); tree(26, H + 16, 0.42, { now }); tree(-130, H + 20, 0.7, { now }); house(560, H + 20, 0.8);
      const G = (x, c, w) => Math.exp(-(((x - c) / w) ** 2)), Y = (n, x) => { const v = n / 6; return H + 24 + 176 * v ** 1.25 - (34 * G(x, 128, 62) - 25 * G(x, 268, 52) + 24 * G(x, 392, 60) + 30 * G(x, -70, 80) - 24 * G(x, -230, 80) - 26 * G(x, 540, 70) + 28 * G(x, 680, 70)) * Math.sin(Math.PI * cl(0.22 + v * 0.66)); };
      const X0 = Math.max(L, 200 - half - 12), X1 = Math.min(R, 200 + half + 12), wide = X1 - X0;
      // 地的起伏：细线
      for (let n = 0; n <= 6; n += 0.25) { const pts = []; for (let x = X0; x <= X1; x += 8) pts.push([x, Y(n, x)]); path(pts); ink(PALE, 0.22, 0.7); }
      for (let n = 0; n <= 6; n++) {
        const t = n * 0.4, k = ramp(s, t, t + 3.4), dir = n % 2 ? -1 : 1, z = 0.5 + n * 0.12, head = dir > 0 ? X0 + wide * k : X1 - wide * k, on = (x) => (dir > 0 ? x <= head : x >= head), pts = []; for (let x = X0; x <= X1; x += 6) if (on(x)) pts.push([x, Y(n, x)]);
        if (pts.length > 1) { path(pts.map(([x, y]) => [x, y + 2.5])); ink('92,72,70', 1, 5 + n * 0.8); path(pts); ink(BARK, 0.95, 1.5); }
        const gap = 11 + n * 2; for (let x = Math.ceil(X0 / gap) * gap; x < X1; x += gap) if (on(x)) { const y = Y(n, x), u = ramp(Math.abs(head - x), 0, 60) || (k >= 1 ? 1 : 0), q = 11 * z * (k >= 1 ? 1 : u), w = Math.sin(now * 1.4 + x) * 0.8; for (const e of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e, y - q * 0.7, x + e * 4.6 * z + w, y - q * (e ? 0.9 : 1.35)); ink(FRESH, 0.95, 1.5 * z + 0.3); } }
        if (n % 2 === 0 && k > 0.01) { const mx = k >= 1 ? [0, 0, 118, 0, 268, 0, 170][n] || 330 : cl(head, X0 + 8, X1 - 8); man(mx, Y(n, mx) - 9 * z - 3, 4 + n * 0.45); }
      }
    },
    // 左边天暖了，地就绿；右边天冷下雪，地就白。每一边都是天先变
    season({ s, now, half }) {
      const H = 206, a = ramp(s, 0.3, 2.6), b = ramp(s, 2.8, 6.4), mixX = (c1, c2, k) => { const q = g.createLinearGradient(130, 0, 270, 0); q.addColorStop(0, `rgba(${c1},${k})`); q.addColorStop(1, `rgba(${c2},${k})`); return q; }; sky(0.6 - 0.45 * a);
      g.fillStyle = mixX('58,104,150', '40,46,74', 0.75 * a); g.fillRect(L, -400, R - L, 1100); haze(92, 46, 120, 0.7 * a); if (a > 0.01) { ell(92, 46, 17, 17); fill(`rgba(255,232,170,${a})`); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.08; seg(92 + Math.cos(t) * 24, 46 + Math.sin(t) * 24, 92 + Math.cos(t) * 33, 46 + Math.sin(t) * 33, WARM, a, 1.6); } }
      // 雪云
      for (const [x, y, z, o] of [[264, 40, 1, 0], [330, 24, 1.05, 1], [470, 42, 1.3, 2], [580, 24, 1.3, 3], [706, 44, 1.3, 4]]) at(x + (1 - a) * 90 + Math.sin(now * 0.3 + o) * 4, y, 0, () => { g.scale(z, z); g.globalAlpha = a; for (const [u, v, r] of [[-28, 5, 16], [26, 6, 15], [0, -2, 23]]) { ell(u, v, r, r * 0.68); fill('#56648c'); g.beginPath(); g.ellipse(u, v, r, r * 0.68, 0, Math.PI * 1.02, TAU * 0.98); ink(SNOW, 0.9, 1.3); } g.globalAlpha = 1; });
      hills(H, L, R, 0.8); ground(H, 0.7);
      { const q = g.createLinearGradient(150, 0, 250, 0); q.addColorStop(0, `rgba(48,104,84,${b})`); q.addColorStop(1, `rgba(196,212,240,${b})`); g.fillStyle = q; g.fillRect(L, H, R - L, 700); const e = g.createLinearGradient(150, 0, 250, 0); e.addColorStop(0, `rgba(${FRESH},${b})`); e.addColorStop(1, `rgba(${SNOW},${b})`); g.beginPath(); g.moveTo(L, H); g.lineTo(R, H); g.strokeStyle = e; g.lineWidth = 2; g.stroke(); }
      for (const [x, v, h] of TUFTS) if (x < 196 && Math.abs(x - 200) < half + 10) { const y = lerp(H + 6, 292, v); for (const d of [-0.6, 0, 0.6]) seg(x, y, x + d * h * 1.3, y - h * 1.5 * (0.4 + 0.6 * b), b > 0.3 ? FRESH : PALE, 0.35 + 0.5 * b, 0.9); }
      for (let n = 0; n < 5; n++) { const y = H + 14 + n * 15; g.beginPath(); g.moveTo(238 + n * 6, y); g.bezierCurveTo(360, y - 7, 520, y + 7, R, y); ink('110,132,180', 0.5 * b, 1); }
      for (const [x, z] of [[98, 1.12], [-60, 1], [-200, 1.15], [-340, 1]]) tree(x, H + 6, z, { leaf: b, hue: FRESH, now }); for (const [x, z] of [[304, 1.12], [460, 1], [600, 1.15], [740, 1]]) tree(x, H + 6, z, { leaf: 0, snow: b, now: now * 0.3 });
      for (const [x, y, z] of [[44, 236, 0.9], [146, 238, 0.95], [94, 254, 1], [-20, 246, 1], [-120, 240, 1], [-270, 246, 1.1]]) flower(x, y, z, ramp(s, 4.4, 6.8), now);
      for (const [u, v, r, t] of FLAKES) { const x = 214 + u * (R - 214), y = 40 + ((v + now * 0.06) % 1) * 250; if (Math.abs(x - 200) > half + 5) continue; ell(x + Math.sin(now * 0.8 + t) * 5, y, r, r); fill(`rgba(250,253,255,${0.95 * a})`); }
    },
    // 星星都绕着那片金光转
    stars({ s, now, half }) {
      const C = [200, 112], H = 240, k = ramp(s, 0.6, 6); sky(0); dao(...C, 44, 0.7 + 0.4 * k, now);
      for (const [r, t, len, z] of ORBS) { if (r > half + 260) continue; const e = t + now * 0.05 + k * 0.5, l = len * k; g.beginPath(); g.arc(...C, r, e - l, e); ink(r < 130 ? WARM : LAMP, 0.4 + 0.45 * k, z + 0.2); ell(C[0] + Math.cos(e) * r, C[1] + Math.sin(e) * r, z + 0.7, z + 0.7); fill('rgba(240,246,255,1)'); }
      for (const r of [52, 96, 150]) ring(...C, r, GOLD, 0.16 * k, 1);
      hills(H, L, R, 1); ground(H); tufts(H + 6, 296, half); tree(40, H + 4, 0.62, { now }); house(92, H + 4, 0.7); tree(356, H + 4, 0.74, { now }); man(312, H + 2, 4.5); mount(-90, H, 1); tree(-220, H + 4, 0.9, { now }); house(500, H + 4, 1); mount(640, H, 1.1);
    },
    // 金线从人接到地，从地接到天，从天接到道；再往上没有了
    self({ s, now, half }) {
      const D = [200, 48], H = 214, a = ramp(s, 0.4, 1.8), b = ramp(s, 1.8, 3.4), c = ramp(s, 3.4, 5), e = ramp(s, 5, 7.4); sky(0.5 + 0.2 * c); dao(...D, lerp(34, 64, e), 0.6 + 0.65 * e, now);
      // 天：绕着道的几圈星星
      for (let n = 0; n < 4; n++) { const r = 34 + n * 15; ring(...D, r, c > 0 ? WARM : LAMP, 0.3 + 0.4 * c, 1); const N = 6 + n * 3; for (let m = 0; m < N; m++) { const t = (m / N) * TAU + n * 0.8 + Math.sin(m * 5 + n) * 0.16 + now * 0.06, x = D[0] + Math.cos(t) * r, y = D[1] + Math.sin(t) * r; seg(x - 3, y, x + 3, y, LAMP, 0.8, 0.6); seg(x, y - 3, x, y + 3, LAMP, 0.8, 0.6); ell(x, y, 1.5, 1.5); fill('rgba(240,246,255,1)'); } }
      hills(H, L, R, 0.9); ground(H, 0.8, '#14243c');
      for (const [x, z] of [[92, 0.62], [310, 0.66], [-110, 1], [520, 1.05], [690, 0.9], [-300, 1]]) mount(x, H, z); haze(200, H - 30, 60, 0.5 * b); mount(200, H, 0.92); tree(38, H + 6, 0.56, { now }); house(352, H + 6, 0.72); tree(-200, H + 6, 0.9, { now }); house(600, H + 6, 1.1);
      for (let n = 0; n < 5; n++) { const y = H + 14 + n * 14; const pts = []; for (let x = Math.max(L, 200 - half - 10); x <= Math.min(R, 200 + half + 10); x += 9) pts.push([x, y + Math.sin(x * 0.03 + n * 0.5) * 3.5]); path(pts); ink(BARK, 0.5, 1); for (const [x, yy] of pts) if (Math.abs(x - 200) > 17 || n > 2) for (const d of [-1, 0, 1]) seg(x, yy, x + d * 3, yy - 6 + Math.abs(d) * 1.5, FRESH, 0.8, 0.9); }
      const NODE = [[200, 240], [200, H - 62], [200, 127], D]; [[0, a], [1, b], [2, c]].forEach(([n, k]) => { if (k < 0.01) return; const [x, y] = NODE[n], y1 = lerp(y, NODE[n + 1][1], k); seg(x, y, x, y1, GOLD, 0.22, 9); seg(x, y, x, y1, WARM, 1, 2.4); if (k >= 1) { const u = (now * 0.5 + n * 0.3) % 1; ell(x, lerp(y, y1, u), 2.8, 2.8); fill('rgba(255,248,224,1)'); } });
      if (a >= 1) { haze(200, H - 62, 26, 1); ell(200, H - 62, 4, 4); fill(`rgba(${WARM},1)`); } if (b >= 1) { haze(200, 127, 26, 1); ell(200, 127, 4, 4); fill(`rgba(${WARM},1)`); } man(200, 240, 7);
      if (e > 0.01) for (let n = 0; n < 5; n++) { const t = (now * 0.12 + n / 5) % 1; ring(...D, 14 + t * 210, WARM, 0.5 * e * (1 - t), 1.3); }
    },
  };
  function sageDot(x, y, now) { light(x, y, 2.2 + 0.1 * Math.sin(now * 2), GOLD, 1); }
  function ground2(y) { g.fillStyle = LAND; g.fillRect(320, y, R - 320, 60); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
