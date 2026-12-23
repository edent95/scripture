// 《道德经》第 29 章的画面：海中间的一块地，被人抛绳子去拉、照自己的虚线去改，绳子断了，地还是老样子；装着天下的大碗，硬拉就裂，捆紧了里面的光全走掉；前面游的鸭子和后面跟的小鸭；轻轻呵气和用力吹气的两堆火；粗树和细树；断了的枝和塌了的墙；抽掉几根柴的火，分出去的灯，放掉多余的水。没有情节，只画经文说的关系。
// 和第 1 到 28 章同一套说法：天下 = 海中间的一块地（第 13 章）；照着道做事的人（和说话的「我」）= 金光点，别人 = 蓝白光点；硬加上去的、硬来的人 = 橙色（第 10、19、28 章）；往哪里看 = 从光点照出去的一小片光（第 17 章）；神圣 = 东西里面的金光（第 21 章）。
// 这一章自己的说法：天下是器物 = 那块地装在一只大碗里；摆弄 = 橙色的绳子；他想要的样子 = 橙色虚线。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '想要夺取天下', set: 'isle', dur: 6.5, p: { rope: 1 } },
  { at: '去摆弄它', set: 'isle', dur: 7, p: { rope: 1, plan: 1, pull: 1 } },
  { at: '我看他是做不到的', set: 'isle', dur: 7, p: { rope: 1, snap: 1 } },
  { at: '天下是神圣的器物', set: 'vessel', dur: 6.5, p: { glow: 1 } },
  { at: '会把它弄坏', set: 'vessel', dur: 8, p: { glow: 1, tug: 1 } },
  { at: '抓住不放的', set: 'grasp', dur: 8, p: {} },
  { at: '有的在前面走', set: 'ducks', dur: 7, p: {} },
  { at: '有的轻轻呵气', set: 'breath', dur: 6.5, p: {} },
  { at: '有的强壮', set: 'trees', dur: 6.5, p: {} },
  { at: '有的受挫', set: 'broken', dur: 7, p: {} },
  { at: '圣人去掉过分的', set: 'fire', dur: 7.5, p: {} },
  { at: '去掉奢侈的', set: 'lamps', dur: 7.5, p: {} },
  { at: '去掉过度的', set: 'paddy', dur: 8, p: {} },
];
const NONE = { next: 0 };
const START = { isle: { rope: 0, plan: 0, pull: 0, snap: 0 }, vessel: { glow: 0, tug: 0 }, grasp: NONE, ducks: NONE, breath: NONE, trees: NONE, broken: NONE, fire: NONE, lamps: NONE, paddy: NONE };

const LAND = '#111a33', LEAF = '150,206,186', BARK = '196,170,160', CLAY = '226,182,140', WARM = '255,226,158', HOT = '240,150,90', STRAW = '222,190,120', BLUE = '120,164,226';

// 海中间那块地：[x, y, 高, 半宽]，原点在地的中间；山本来就高高低低
const PEAKS = [[-84, -12, 40, 24], [-50, -20, 66, 30], [-8, -25, 50, 27], [34, -22, 78, 33], [78, -14, 46, 26]];
const VILLAGE = [[-72, 12, 0.42], [-40, 22, 0.5], [-52, 2, 0.36], [54, 8, 0.4], [74, 18, 0.46], [36, 26, 0.5], [92, 4, 0.36]];
const WOODS = [[-94, 4, 0.3], [-22, 6, 0.28], [-20, 30, 0.34], [62, 30, 0.34], [100, 14, 0.28], [22, 4, 0.26]];
// 抛过去的绳子：钩住哪里 [x, y]，先后
const ROPES = [[-50, -84, 0], [34, -98, 0.12], [-40, 6, 0.26], [6, 8, 0.4]];
const TUFTS = (() => { const q = seeded(2901); return Array.from({ length: 170 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
// 一棵树：高约 100，原点在地面。枝 [x0,y0,x1,y1,粗]，叶 [x,y,角度,深浅]
const TREE = (() => { const q = seeded(2917), limbs = [], leaves = []; const grow = (x, y, t, len, w, d) => { const x1 = x + Math.sin(t) * len, y1 = y - Math.cos(t) * len; limbs.push([x, y, x1, y1, w]); if (d < 3) for (let n = 0; n < 5 - d; n++) { const k = 0.35 + 0.65 * ((n + q()) / (5 - d)); if (d) leaves.push([lerp(x, x1, k) + (q() - 0.5) * 13, lerp(y, y1, k) + (q() - 0.5) * 11, q() * 3, q()]); } if (d === 0) { for (const e of [-0.5, 0.4]) leaves.push([x1 + e * 7, y1 - 1 + e * 4, t + e, q()]); return; } for (const e of [-1, 1]) grow(x1, y1, t + e * (0.34 + q() * 0.3), len * (0.72 + q() * 0.1), w * 0.62, d - 1); }; grow(0, 0, 0.02, 31, 6.5, 4); return { limbs, leaves }; })();
// 从碗里走掉的光：[从哪出来 x, 先后, 停在哪 x, y, 弧多高]
const GONE = (() => { const q = seeded(2923); return Array.from({ length: 34 }, (_, n) => { const e = n % 2 ? 1 : -1, near = n < 18; return [e * q() * 78, q(), near ? 200 + e * (150 + q() * 38) : 200 + e * (215 + q() * 380), 212 + q() * 34, 60 + q() * 70]; }); })();
const REEDS = (() => { const q = seeded(2929); return Array.from({ length: 74 }, (_, n) => { const near = n < 22, e = n % 2 ? 1 : -1; return [near ? 200 + e * (150 + q() * 60) : 200 + e * (215 + q() * 400), 142 + q() * 12, 34 + q() * 34, q() * TAU, q() < 0.4]; }); })();
// 前面的小鸭 → 后面的小鸭：[离母鸭多远, 上下, 大小, 相位]
const CHICKS = [[72, 7, 0.44, 0.4], [112, 1, 0.42, 2.1], [146, 10, 0.44, 3.6], [190, 5, 0.38, 5]];
// 塌墙的砖：第几行（从下往上）、第几块；掉不掉、掉到哪
const BRICKS = (() => { const q = seeded(2939), out = []; for (let r = 0; r < 10; r++) for (let n = 0; n < 8; n++) { const x = 238 + n * 18 + (r % 2) * 9, keep = r < 9.4 - Math.abs(n - 0.4) * 1.15 - (n > 4 ? 1.6 : 0) + (n % 3) * 0.4; out.push([x, 236 - r * 10, keep, 270 + q() * 120, 238 + q() * 14, (q() - 0.5) * 2.4, q()]); } return out; })();
// 屋子里的灯：[x, y] → 送去哪一家 [x, y, 大小]。第一盏留下
const HALL = [[104, 176], [48, 138], [66, 148], [86, 140], [122, 141], [142, 148], [160, 138], [46, 168], [70, 176], [138, 176], [162, 168], [58, 194], [150, 194]];
const DARK = [null, [-60, 218, 0.8], [-150, 226, 0.86], [236, 196, 0.56], [282, 206, 0.62], [326, 194, 0.55], [366, 208, 0.62], [-250, 218, 0.8], [258, 234, 0.78], [342, 238, 0.82], [450, 214, 0.72], [540, 226, 0.84], [650, 216, 0.78]];
const RICE = (() => { const q = seeded(2953), out = []; for (let x = L; x < 276; x += 16) out.push([x + q() * 5, 46 + q() * 14, q() * TAU, q() - 0.5]); return out; })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, seg, sky, dawn } = K;
  const haze = (x, y, r, a, c = GOLD, wide = 1) => { if (a <= 0.01 || r <= 0.5) return; g.save(); g.translate(x, y); g.scale(wide, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c === GOLD ? WARM : c},${cl(0.8 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.34 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  const ground = (y, a = 0.8, c = LAND) => { g.fillStyle = c; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  const dashed = (f, d = [4, 5]) => { g.save(); g.setLineDash(d); f(); g.restore(); };
  const man = (x, y, r = 5, a = 1, c = LAMP) => light(x, y, r, c, a);
  const sage = (x, y, r, now, a = 1) => { haze(x, y, r * 5, 0.55 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, 1); };
  const shape = (pts, f, c, a = 1, w = 1.4) => { path(pts); g.closePath(); fill(f); ink(c, a, w); };
  const house = (x, y, z, lit = 1) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.rect(-22, -28, 44, 28); fill('#26335a'); ink(PALE, 0.95, 1.3); shape([[-31, -27], [-17, -47], [17, -47], [31, -27]], '#17223f', PALE); for (let n = -5; n <= 5; n++) seg(n * 3.2, -46, n * 5.6, -28, PALE, 0.35, 0.6); for (const [wx, w, h, b] of [[-10, 10, 9, -20], [9, 11, 20, -20]]) { g.beginPath(); g.rect(wx - w / 2, b, w, h); fill(`rgba(255,220,146,${0.06 + 0.8 * lit})`); ink(GOLD, 0.35 + 0.55 * lit, 0.9); } });
  const bush = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); seg(0, 0, 0, -26, LEAF, 0.9, 3); for (const [cx, cy, r] of [[-11, -34, 13], [11, -34, 13], [0, -48, 14]]) { ell(cx, cy, r, r * 0.9); fill('#1c3a4a'); ink(LEAF, 0.9, 1.1); } });
  const sides = (y, z = 1.2) => { for (const [x, n] of [[-330, 0], [-210, 1], [-90, 0], [492, 0], [610, 1], [735, 0]]) (n ? house : bush)(x, y, z); };
  const tree = (x, y, z, now, sway = 1.6) => at(x, y, 0, () => { g.scale(z, z); const w = Math.sin(now * 0.9 + x) * sway; for (const [x0, y0, x1, y1, d] of TREE.limbs) seg(x0 + (w * -y0) / 90, y0, x1 + (w * -y1) / 90, y1, BARK, 1, d); for (const [lx, ly, t, o] of TREE.leaves) { ell(lx + (w * -ly) / 90, ly, 6.4, 3.8, t + Math.sin(now + o * 20) * 0.1); fill(`rgba(${LEAF},${0.5 + 0.45 * o})`); } });
  /** 往哪里看：从光点照出去的一小片光 */
  const gaze = (x, y, rot, len, a, c = LAMP, wide = 0.24) => { if (a <= 0.01) return; at(x, y, rot, () => { const q = g.createLinearGradient(0, 0, len, 0); q.addColorStop(0, `rgba(${c},${0.5 * a})`); q.addColorStop(1, `rgba(${c},0)`); path([[4, 0], [len, -len * wide], [len, len * wide]]); g.closePath(); g.fillStyle = q; g.fill(); }); };
  /** 拉着的绳子：sag 垂多少，k 画到多长 */
  const rope = (x0, y0, x1, y1, sag, k = 1, a = 1, w = 2) => { if (k <= 0.01) return; const pts = []; for (let u = 0; u <= 1.001; u += 0.05) pts.push([lerp(x0, x1, u * k), lerp(y0, y1, u * k) + sag * 4 * u * k * (1 - u * k)]); path(pts); ink(HOT, a, w); return pts.at(-1); };
  /** 平平的海，横线随水轻动 */
  const calm = (y, now, half) => { const q = g.createLinearGradient(0, y, 0, y + 150); q.addColorStop(0, '#16274c'); q.addColorStop(1, '#0d1730'); g.fillStyle = q; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, 0.6, 1); for (let n = 1; n < 15; n++) { const yy = y + n * 7 + n * n * 0.35; for (let m = 0; m < 16; m++) { const x = L + ((m * 80 + n * 47 + now * (4 + n * 0.5)) % (R - L)); if (Math.abs(x - 200) < half + 40) seg(x, yy, x + 22 + n * 1.6, yy, PALE, 0.26, 0.8); } } };
  /** 火苗：底在 (x, y)，高 h，宽 w */
  const flame = (x, y, h, w, now, a = 1) => { if (h < 1) return; haze(x, y - h * 0.4, h * 1.05 + 8, 0.6 * a, HOT); for (const [k, c, o] of [[1, '#d9743c', 0], [0.68, '#f2ab55', 1.3], [0.36, '#ffe6a6', 2.4]]) { const t = Math.sin(now * 5 + o + x) * w * 0.14, hh = h * k * (1 + 0.05 * Math.sin(now * 8 + o)); g.beginPath(); g.moveTo(x - w * k * 0.42, y); g.bezierCurveTo(x - w * k * 0.85, y - hh * 0.42, x - w * k * 0.12 + t * 0.4, y - hh * 0.55, x + t, y - hh); g.bezierCurveTo(x + w * k * 0.22 + t * 0.4, y - hh * 0.6, x + w * k * 0.85, y - hh * 0.4, x + w * k * 0.42, y); g.closePath(); fill(c); } };
  const wood = (x, y, rot, len = 62) => at(x, y, rot, () => { g.beginPath(); g.roundRect(-len / 2, -5, len, 10, 4); fill('#4b3831'); ink(CLAY, 0.95, 1.2); for (const d of [-2, 1.6]) seg(-len / 2 + 6, d, len / 2 - 9, d + 0.6, CLAY, 0.45, 0.7); ell(len / 2 - 2, 0, 2.6, 4.6); fill('#a2806a'); ink(CLAY, 1, 0.8); });

  /** 海中间的那块地，原点在地的中间。ry 压扁多少，lit 灯亮不亮，pull 被拉得变了多少（可以是负的：弹回来） */
  const land = ({ ry = 44, lit = 1, pull = 0, a = 1 }) => {
    const Y = (y) => (y * ry) / 44; g.save(); g.globalAlpha = a;
    const rim = (e) => { g.beginPath(); for (let n = 0; n <= 60; n++) { const t = (n / 60) * TAU, r = 1 + 0.045 * Math.sin(t * 3 + 1) + 0.03 * Math.sin(t * 7); g.lineTo(Math.cos(t) * (124 + e) * r, Math.sin(t) * (ry + e * 0.5) * r); } g.closePath(); };
    rim(7); ink(LAMP, 0.4 * a, 0.9); rim(0); fill('#22395a'); ink(LAMP, 0.95 * a, 1.5); g.save(); rim(0); g.clip(); for (let n = 0; n < 8; n++) { const y = -ry + n * (ry / 4) + 4; seg(-130, y, 130, y + 3, LEAF, 0.13 * a, 0.8); }
    // 弯弯的河
    const mid = (u) => [2 + Math.sin(u * 8.2) * 24 * (1 - 0.8 * pull) * (0.45 + u * 0.7) + u * 8, Y(lerp(-22, 50, u))], l = [], r = []; for (let u = 0; u <= 1.001; u += 0.05) { const [x, y] = mid(u), w = 2 + u * 7; l.push([x - w, y]); r.unshift([x + w, y]); } path([...l, ...r]); g.closePath(); fill('#5b8fd0'); path(l); ink(LAMP, 0.9 * a, 1); path([...r]); ink(LAMP, 0.9 * a, 1); g.restore();
    PEAKS.forEach(([x, y, h, w], n) => { const px = lerp(x, -84 + n * 42, 0.62 * pull), ph = h + (56 - h) * 0.6 * pull, b = Y(y), tip = [px + 3 - 13 * pull, b - ph], side = [[px - w, b], [px - w * 0.55, b - ph * 0.5], tip, [px + w * 0.5, b - ph * 0.56], [px + w, b]]; path(side); g.closePath(); fill(n % 2 ? '#2c3e6a' : '#243459'); ink(LAMP, 0.95 * a, 1.4); for (let m = 1; m < 6; m++) seg(tip[0] + m * w * 0.12, b - ph * (1 - m * 0.13), tip[0] + m * w * 0.17 - 3, b - ph * (1 - m * 0.13) + ph * 0.3, PALE, 0.4 * a, 0.8); });
    for (const [x, y, z] of WOODS) bush(x, Y(y), z); for (const [x, y, z] of VILLAGE) { house(x, Y(y), z, lit); if (lit > 0.05) haze(x, Y(y) - 5, 15, 0.42 * lit); }
    g.restore();
  };
  const plan = (a) => { if (a <= 0.01) return; dashed(() => { for (let n = 0; n < 5; n++) { const x = -84 + n * 42; path([[x - 20, -18], [x, -74], [x + 20, -18]]); ink(HOT, a, 1.7); } for (const e of [-9, 9]) seg(6 + e * 0.6, -16, 6 + e, 42, HOT, a, 1.7); }, [5, 4]); };

  /** 装着天下的大碗，原点在碗口中间，口宽 250，高 100 */
  const RY = 34;
  const bowlSide = () => { g.beginPath(); g.moveTo(-125, 0); g.bezierCurveTo(-120, 52, -78, 84, -46, 90); g.lineTo(46, 90); g.bezierCurveTo(78, 84, 120, 52, 125, 0); g.ellipse(0, 0, 125, RY, 0, 0, Math.PI); g.closePath(); };
  const bowl = ({ now = 0, glow = 1, lit = 1, a = 1, sink = 0, drop = 0 }) => {
    shape([[-46, 88], [-54, 104], [54, 104], [46, 88]], '#1b2748', GOLD, 0.95, 1.5);
    g.beginPath(); g.moveTo(-125, 0); g.bezierCurveTo(-120, 52, -78, 84, -46, 90); g.lineTo(46, 90); g.bezierCurveTo(78, 84, 120, 52, 125, 0); g.closePath(); { const q = g.createLinearGradient(-125, 0, 125, 60); q.addColorStop(0, '#22315a'); q.addColorStop(0.45, '#33487c'); q.addColorStop(1, '#18233f'); g.fillStyle = q; g.fill(); } ink(GOLD, 1, 1.8);
    g.save(); bowlSide(); g.clip(); // 碗身上的几道纹
    for (const [y, rx, w] of [[11, 122, 1.2], [18, 119, 0.8], [44, 98, 0.8], [51, 92, 1.2]]) { ell(0, y, rx, RY, 0, 0, Math.PI); ink(GOLD, 0.75, w); } for (let n = -9; n <= 9; n++) { const t = Math.PI / 2 - n * 0.155, x = Math.cos(t) * 110, y = 31 + Math.sin(t) * RY; g.beginPath(); for (let k = 0; k < 5.6; k += 0.35) g.lineTo(x + Math.cos(k) * (6.4 - k), y + Math.sin(k) * (6.4 - k)); ink(GOLD, 0.7, 1); } g.restore();
    ell(0, 0, 125, RY); fill('#0c1630'); g.save(); ell(0, 0, 124, RY - 1); g.clip(); if (a > 0.01) { ell(0, 3 + sink * 14, 124, RY); fill(`rgba(38,72,124,${a * (1 - 0.7 * sink)})`); for (let n = 0; n < 6; n++) { const y = -24 + n * 11; seg(-118 + ((now * 5 + n * 31) % 40), y, -84 + ((now * 5 + n * 31) % 40), y, LAMP, 0.4 * a, 0.8); seg(78 + ((now * 4 + n * 17) % 30), y, 104 + ((now * 4 + n * 17) % 30), y, LAMP, 0.4 * a, 0.8); } } g.restore();
    ell(0, 0, 125, RY, 0, Math.PI, TAU); ink(GOLD, 1, 2);
    if (a > 0.01) { haze(0, -26, 120, 0.42 * glow * a, GOLD, 1.25); at(0, 1 + sink * 9 - 74 * drop, -0.05 * sink, () => { g.scale(0.76, 0.76); land({ ry: 27, lit: lit * (0.85 + 0.15 * Math.sin(now * 1.4)), a }); }); }
    ell(0, 0, 125, RY, 0, 0, Math.PI); ink(WARM, 1, 2.6);
  };
  const lug = (x, e) => { ell(x, 20, 8, 12); ink(GOLD, 1, 3.4); ell(x, 20, 8, 12); ink('90,66,34', 0.8, 1); ell(x - e * 5, 9, 4, 4); fill(`rgb(${GOLD})`); };
  // 裂下来的那一块
  const CRACK = [[58, 27], [52, 37], [69, 46], [59, 57], [80, 64], [102, 76]], CHIP = [...CRACK, [150, 80], [150, -8], [127, -4], [112, 11], [90, 20]];
  const cut = (hole) => { g.beginPath(); if (hole) g.rect(-420, -420, 840, 840); CHIP.forEach(([x, y], n) => (n ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip('evenodd'); };

  /** 游水的鸭子，头朝右，水面在 y=0 */
  const duck = (x, y, z, now, body, line, ph = 0) => at(x, y + Math.sin(now * 1.8 + ph) * 1.2, Math.sin(now * 1.8 + ph) * 0.02, () => {
    g.scale(z, z); g.beginPath(); g.moveTo(-46, -26); g.quadraticCurveTo(-34, -18, -20, -23); g.bezierCurveTo(-4, -28, 10, -26, 15, -34); g.bezierCurveTo(18, -42, 11, -48, 14, -57); g.bezierCurveTo(18, -68, 36, -67, 38, -54); g.bezierCurveTo(39, -45, 33, -41, 34, -33); g.bezierCurveTo(42, -18, 36, 1, 14, 3); g.lineTo(-20, 3); g.bezierCurveTo(-38, 2, -44, -12, -46, -26); g.closePath(); fill(body); ink(line, 1, 1.8 / Math.sqrt(z));
    g.beginPath(); g.moveTo(12, -18); g.bezierCurveTo(-2, -26, -24, -20, -38, -18); g.bezierCurveTo(-26, -4, 4, -2, 12, -18); g.closePath(); fill('rgba(8,14,32,0.28)'); ink(line, 0.9, 1.1 / Math.sqrt(z)); if (z > 0.6) for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(4 - n * 7, -17 + n); g.quadraticCurveTo(-8 - n * 5, -9, -21 - n * 4, -13 + n); ink(line, 0.6, 0.9); }
    shape([[37, -57], [53, -51], [37, -48]], '#e6a653', WARM, 1, 1); ell(29, -57, 2, 2); fill('#0b1020');
    for (let n = 0; n < 4; n++) seg(-34 + n * 7 + Math.sin(now * 2 + n) * 3, 7 + n * 5, 28 - n * 7, 7 + n * 5, line, 0.4 - n * 0.08, 1);
  });

  return {
    isle: ({ s, now, p, half }) => {
      sky(); calm(118, now, half); const cx = 218, cy = 188, wob = p.snap > 0 && p.snap < 1 ? Math.sin(p.snap * 9) * 0.5 * (1 - p.snap) : 0, pull = p.pull * (1 + 0.05 * Math.sin(now * 5)) - wob;
      at(cx, cy, 0, () => { land({ pull }); plan(p.plan * 0.95); });
      // 左边的高崖，站着想要夺取天下的人
      shape([[L, 500], [L, 96], [-150, 92], [-20, 104], [40, 98], [66, 104], [60, 140], [72, 178], [62, 214], [78, 262], [74, 500]], '#1a2546', PALE, 0.95, 1.5); for (let n = 0; n < 26; n++) { const x = 52 - n * 18; seg(x, 112 + (n % 3) * 9, x - 8, 148 + (n % 4) * 14, PALE, 0.28, 0.8); seg(x + 4, 178 + (n % 4) * 8, x - 5, 224 + (n % 3) * 11, PALE, 0.22, 0.8); }
      const mx = 48 - 12 * p.pull * (1 + 0.1 * Math.sin(now * 5)) - 10 * p.snap, my = 89 + 5 * p.snap; gaze(mx, my, 0.42, 210, (0.55 - 0.3 * p.plan) * (1 - p.snap), HOT, 0.32);
      for (const [n, [x, y, d]] of ROPES.entries()) { const k = ramp(p.rope, d, d + 0.55), ex = cx + x - (n < 2 ? 13 * p.pull : 0), ey = cy + y + (n === 1 ? 15 : n ? 0 : 5) * p.pull; if (p.snap < 0.04) { const e = rope(mx, my, ex, ey, lerp(-9, 1, p.pull), k, 1, 2.2); if (e && k > 0.98) { ell(ex, ey, 5, 3.4); ink(HOT, 1, 2); } } else { const f = p.snap; { const pts = [], tx = lerp(ex, 50 + d * 28, f), ty = lerp(ey, 150 + d * 90, f); for (let u = 0; u <= 1.001; u += 0.08) pts.push([lerp(mx, tx, 0.5 * u + 0.5 * u * f), lerp(my, ty, 0.5 * u + 0.5 * u * f) + Math.sin(u * 9 + d * 9) * 4 * f * u]); path(pts); ink(HOT, 1, 2.2); } { const pts = []; for (let u = 0; u <= 1.001; u += 0.1) pts.push([lerp(ex, lerp(lerp(mx, ex, 0.5), ex - 20 + d * 14, f), u), lerp(ey, lerp(lerp(my, ey, 0.5), ey + 30, f), u) + Math.sin(u * 7) * 3 * f]); path(pts); ink(HOT, 0.85 * (1 - f * 0.4), 2); } } }
      light(mx, my, 6.5, HOT, 1);
      // 「我」：在右边看着
      shape([[352, 262], [346, 222], [358, 204], [392, 200], [430, 208], [446, 262]], '#1a2546', PALE, 0.9, 1.3); for (let n = 0; n < 5; n++) seg(362 + n * 15, 210, 356 + n * 16, 232 + (n % 2) * 8, PALE, 0.28, 0.8); for (let n = 0; n < 4; n++) { const y = 254 + n * 5, e = 6 + n * 8 + Math.sin(now * 1.3 + n) * 2; seg(350 - e, y, 448 + e, y, n ? PALE : LAMP, 0.7 - n * 0.14, 1.2); } g.fillStyle = '#0f1b38'; g.fillRect(348, 255, 102, 9); const w = 0.45 + 0.55 * p.snap; sage(376, 190, 5.5, now, w); gaze(376, 190, Math.PI + 0.12, 100, 0.75 * p.snap, GOLD, 0.24);
    },
    vessel: ({ s, now, p, half }) => {
      sky(); hills(206, L, R, 0.7); ground(206); tufts(222, 290, half); sides(214); const t = p.tug > 0 ? s : 0, gone = p.tug > 0 ? ramp(s, 3, 5.4) : 0, strain = p.tug * (1 - gone) * (0.5 + 0.5 * Math.sin(now * 9)), bx = 190 + strain * 1.6, by = 138, lit = 1 - 0.92 * gone;
      ell(bx, 243, 96, 8); fill('rgba(4,8,20,0.55)'); haze(bx, by - 10, 210, 0.42 * p.glow * (1 - gone), GOLD, 1.2);
      if (gone > 0) { ell(bx + 78, 250, 74 * gone, 9 * gone); fill('rgba(62,104,164,0.75)'); ink(LAMP, 0.8, 1); }
      at(bx, by, 0, () => { lug(-128, -1);
        if (gone > 0) { g.beginPath(); g.moveTo(40, 30); g.bezierCurveTo(60, 90, 116, 58, 125, 0); g.lineTo(40, 0); g.closePath(); fill('#0c1630'); ink(GOLD, 0.6, 1.2); }
        g.save(); if (gone > 0) cut(true); bowl({ now, glow: p.glow * lit, lit: lit * p.glow, sink: gone, drop: 1 - p.glow }); g.restore(); if (gone > 0) { g.save(); bowlSide(); g.clip(); path(CRACK); ink('8,12,26', 1, 5); path(CRACK); ink(WARM, 0.9, 1.1); g.restore(); }
        // 裂缝先爬开，再掉
        const c = p.tug > 0 ? ramp(t, 1.4, 3) : 0; if (c > 0) { g.save(); bowlSide(); g.clip(); for (const line of [CRACK, [[52, 37], [30, 44], [18, 40], [-6, 60], [-14, 90]], [[30, 44], [26, 62], [34, 84]], [[-6, 60], [-34, 56], [-52, 70]]]) { const m = Math.max(2, Math.ceil(line.length * c)); path(line.slice(0, m)); ink('6,10,24', 1, 3.6); path(line.slice(0, m)); ink(WARM, 0.85, 0.9); } g.restore(); }
        if (gone > 0) for (let n = 0; n < 7; n++) { const x = 60 + n * 5, w = Math.sin(now * 3 + n) * 1.5; g.beginPath(); g.moveTo(x, 40 + n * 3); g.quadraticCurveTo(x + 12 + w, 62, x + 14 + w, 40 + 72 * gone); ink(n % 2 ? LAMP : BLUE, 0.75 * gone * (1 - 0.25 * ramp(t, 6, 8)), 2); }
      });
      const rot = gone * 0.5, k = lerp(1, 0.66, gone), ox = lerp(bx, 326, gone), oy = lerp(by, 226, gone * gone), u = (128 - 96 * gone) * k, v = (20 - 20 * gone) * k; // 掉下来的那一块；绳子一直连着它的耳朵
      const hx = ox + u * Math.cos(rot) - v * Math.sin(rot), hy = oy + u * Math.sin(rot) + v * Math.cos(rot);
      if (gone > 0) at(ox, oy, rot, () => { g.translate(-96 * gone * k, -20 * gone * k); g.scale(k, k); g.save(); cut(false); bowl({ now, glow: 0, lit: 0, a: 0 }); g.restore(); path(CRACK); ink(WARM, 0.9, 1.3); lug(128, 1); }); else at(bx, by, 0, () => lug(128, 1));
      if (p.tug > 0.01) { const mx = lerp(410, 370, p.tug) + gone * 8 + strain, my = 214; dashed(() => { g.beginPath(); g.rect(76, 104, 228, 128); ink(HOT, 0.95 * p.tug * (1 - gone), 1.8); }, [6, 5]); rope(mx, my, hx, hy + 8 * k, gone * 7, 1, p.tug * (1 - 0.2 * gone), 2.4); gaze(mx, my, Math.PI + 0.35, 90, 0.4 * p.tug, HOT); light(mx, my, 6.5, HOT, p.tug); }
    },
    grasp: ({ s, now, half }) => {
      sky(); hills(200, L, R, 0.7); ground(200); tufts(222, 290, half); const wrap = ramp(s, 0.2, 4.6), out = ramp(s, 2.4, 7.4), t = -2.6 + wrap * (TAU * 2.5 + 2.6 - 0.52), z = 0.86;
      const mx = 200 + Math.cos(t) * 150, my = 208 + Math.sin(t) * 26, front = Math.sin(t) > 0; const me = () => { light(mx, my, 6.5, HOT, 1); rope(mx, my, 200 + Math.cos(t) * 88, 176 + Math.sin(t) * 14, 2, 1, 1, 2.2); };
      for (const [x, z] of [[-300, 1], [-130, 1], [22, 0.62], [58, 0.5], [346, 0.52], [380, 0.62], [520, 1], [670, 1]]) house(x, z < 1 ? 208 : 224, z, ramp(s, 5, 7.6)); ell(200, 246, 96, 8); fill('rgba(4,8,20,0.55)'); if (!front) me(); haze(200, 140, 200, 0.4 * (1 - out), GOLD, 1.2);
      at(200, 152, 0, () => { g.scale(z, z); lug(-128, -1); lug(128, 1); bowl({ now, glow: 1 - out, lit: 1 - out, a: 1 - 0.97 * out });
        g.save(); g.beginPath(); g.moveTo(-132, 0); g.bezierCurveTo(-124, 54, -82, 88, -50, 92); g.lineTo(50, 92); g.bezierCurveTo(82, 88, 124, 54, 132, 0); g.ellipse(0, 0, 130, RY, 0, 0, Math.PI); g.closePath(); g.clip(); for (let n = 0; n < 9; n++) { const k = ramp(wrap * 9, n, n + 1), y = 8 + n * 6.6, e = n % 2 ? 7 : -7; if (k <= 0) continue; g.beginPath(); for (let u = 0; u <= k + 0.001; u += 0.04) g.lineTo(-130 + 260 * u, y + e * (u - 0.5) * 2 + RY * Math.sin(Math.PI * u)); ink('70,34,20', 0.9, 5); g.beginPath(); for (let u = 0; u <= k + 0.001; u += 0.04) g.lineTo(-130 + 260 * u, y + e * (u - 0.5) * 2 + RY * Math.sin(Math.PI * u)); ink(HOT, 1, 3); } g.restore(); });
      for (const [x, d, tx, ty, h] of GONE) { const k = ramp(s, 2 + d * 2.6, 4.4 + d * 2.8); if (k <= 0) continue; const y0 = 148; light(lerp(200 + x, tx, k), lerp(y0, ty, k) - Math.sin(Math.PI * k) * h, 2.6 + 0.8 * k, d > 0.45 ? LAMP : GOLD, cl(k * 6)); }
      if (front) me();
    },
    ducks: ({ s, now, half }) => {
      sky(); moon(318, 26, 1); hills(140, L, R, 0.8); calm(140, now, half); for (let n = 0; n < 10; n++) { const w = (6 + n * 1.7) * (0.6 + 0.4 * Math.sin(now * 1.7 + n * 1.9)); seg(318 - w, 145 + n * 5, 318 + w, 145 + n * 5, GOLD, 0.42 - n * 0.03, 1); }
      for (const [x, y, h, t, cat] of REEDS) { if (Math.abs(x - 200) > half + 20) continue; const w = Math.sin(now * 0.9 + t) * 3; for (const d of [-7, 0, 6]) { g.beginPath(); g.moveTo(x + d * 0.3, y); g.quadraticCurveTo(x + d * 0.5, y - h * 0.6, x + d + w, y - h * (1 - Math.abs(d) * 0.03)); ink(LEAF, 0.75, 1.3); } if (cat) { ell(x + w, y - h, 2.4, 7, w * 0.03); fill('#8a6048'); } }
      const go = lerp(-120, 0, ease(s / 6)), mx = 296 + go, y = 206; for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(mx + 36, y + 2); g.quadraticCurveTo(mx - 40, y + e * (8 + n * 9), mx - 190 - n * 40, y + e * (22 + n * 13)); ink(LAMP, 0.42 - n * 0.1, 1.1); }
      duck(mx, y, 1.02, now, '#48608f', LAMP); CHICKS.forEach(([d, dy, z, ph], n) => { const lag = Math.sin(now * 1.1 + ph) * 4 - (n === 3 ? (1 - ramp(s, 2, 6)) * 26 : 0); duck(mx - d - 8 + lag, y + dy, z, now * 1.4, '#c79d56', WARM, ph); });
    },
    breath: ({ s, now, half }) => {
      sky(); hills(212, L, R, 0.7); ground(212); tufts(238, 290, half); sides(222); const k = ramp(s, 0.6, 4.6);
      // 左：一小撮干草里的火星，轻轻呵气
      ell(142, 230, 34, 6); fill('rgba(4,8,20,0.5)'); flame(142, 226, 5 + 25 * k + Math.sin(now * 2) * 1.5, 12 + 9 * k, now, 0.8); for (let n = 0; n < 19; n++) { const x = -28 + n * 3.1; g.beginPath(); g.moveTo(142 + x, 232); g.quadraticCurveTo(142 + x * 0.7, 224, 142 + x * 1.1 + (n % 3) * 4 - 4, 213 + Math.abs(x) * 0.25 + (n % 2) * 4); ink(STRAW, 0.95, 1.3); }
      haze(52, 212, 26, 0.4, LAMP); man(52, 212, 6); for (let n = 0; n < 3; n++) { const t = (now * 0.28 + n / 3) % 1, x = 63 + t * 24; g.beginPath(); for (let u = 0; u <= 1; u += 0.1) g.lineTo(x + u * 28, 212 + (n - 1) * 9 + Math.sin(u * 6 + now) * 2.6); ink(LAMP, 0.4 + 0.55 * Math.sin(Math.PI * t), 1.9); }
      // 右：灶里的大火，用力吹气
      ell(336, 236, 50, 7); fill('rgba(4,8,20,0.5)'); flame(336, 166, 34 + 62 * k, 40 + 12 * k, now); g.beginPath(); g.moveTo(296, 234); g.lineTo(302, 164); g.lineTo(370, 164); g.lineTo(376, 234); g.closePath(); fill('#4a3830'); ink(CLAY, 1, 1.8); for (let r = 0; r < 6; r++) { const y = 174 + r * 11; seg(301 - r * 0.9, y, 371 + r * 0.9, y, CLAY, 0.4, 0.8); for (let n = 0; n < 5; n++) seg(306 + n * 15 + (r % 2) * 7, y, 306 + n * 15 + (r % 2) * 7, Math.min(y + 11, 233), CLAY, 0.35, 0.8); } ell(336, 164, 34, 6); ink(WARM, 0.9, 1.4);
      g.beginPath(); g.moveTo(312, 234); g.lineTo(312, 214); g.arc(330, 214, 18, Math.PI, TAU); g.lineTo(348, 234); g.closePath(); fill('#2a1512'); ink(CLAY, 1, 1.4); flame(330, 233, 16 + 12 * k, 22, now * 1.2, 0.8);
      haze(222, 214, 28, 0.45, LAMP); man(222, 214, 7.5); for (let n = 0; n < 9; n++) { const t = (now * 1.25 + n * 0.37) % 1, y = 214 + (n - 4) * 3.4, x = 234 + t * 46, len = 24; seg(x, y + (n - 4) * t * 0.5, Math.min(314, x + len), y + (n - 4) * t * 0.7, LAMP, 0.95 * Math.sin(Math.PI * t), 1.7); }
    },
    trees: ({ s, now, half }) => {
      sky(); hills(224, L, R, 0.8); ground(224); tufts(240, 290, half); sides(228); const k = ease(s / 4.6);
      ell(138, 238, 74, 9); fill('rgba(4,8,20,0.5)'); for (const [d, l] of [[-1, 34], [-0.5, 22], [0.6, 26], [1, 38]]) { g.beginPath(); g.moveTo(138 + d * 6, 228); g.quadraticCurveTo(138 + d * l * 0.6, 234, 138 + d * l, 242); ink(BARK, 1, 5); } { const z = lerp(1.05, 1.78, k); g.beginPath(); g.moveTo(138 - 12 * z, 240); g.quadraticCurveTo(138 - 5 * z, 236 - 8 * z, 138 - 4.4 * z, 238 - 30 * z); g.lineTo(138 + 5.4 * z, 238 - 30 * z); g.quadraticCurveTo(138 + 5 * z, 236 - 8 * z, 138 + 12 * z, 240); g.closePath(); fill(`rgb(${BARK})`); tree(138, 238, z, now, 0.6); }
      // 细树：一根细干，几片叶
      ell(314, 240, 16, 3.4); fill('rgba(4,8,20,0.5)'); const w = Math.sin(now * 1.3) * 7, h = lerp(48, 84, k), q = (u) => [314 + 4 * Math.sin(u * 3) + w * u * u, 240 - h * u]; { const pts = []; for (let u = 0; u <= 1.001; u += 0.1) pts.push(q(u)); path(pts); ink(BARK, 1, 2.4); } for (const [u, e] of [[0.42, 1], [0.56, -1], [0.7, 1], [0.82, -1], [0.93, 1], [1, -0.3]]) { const [x, y] = q(u); seg(x, y, x + e * 11, y - 7, BARK, 1, 1.2); at(x + e * 15, y - 9, e > 0 ? -0.5 : 0.5, () => { ell(0, 0, 7, 3.4); fill(`rgba(${LEAF},0.9)`); }); }
    },
    broken: ({ s, now, half }) => {
      sky(); hills(224, L, R, 0.8); ground(224); tufts(244, 290, half); sides(228); const k = ramp(s, 0.7, 2.6), d = k * k;
      ell(112, 238, 50, 7); fill('rgba(4,8,20,0.5)'); tree(104, 238, 1.42, now, 0.8);
      // 右边那根大枝：断了，掉在地上
      const bx = 107, by = 178; seg(bx, by, bx + 22, by - 13, BARK, 1, 9); if (k > 0) shape([[bx + 18, by - 18], [bx + 30, by - 21], [bx + 24, by - 15], [bx + 32, by - 12], [bx + 23, by - 8]], '#e8c9a0', WARM, 1, 1);
      at(lerp(bx + 22, 128, d), lerp(by - 13, 240, d), lerp(1.0, 1.52, d), () => { g.scale(0.66 * lerp(1, 0.42, d), 0.66 * lerp(1, 1.1, d)); for (const [x0, y0, x1, y1, w] of TREE.limbs) seg(x0, y0, x1, y1, BARK, 1, w * 1.15); for (const [lx, ly, t, o] of TREE.leaves) { ell(lx, ly, 6.4, 3.8, t); fill(`rgba(${LEAF},${0.45 + 0.4 * o})`); } });
      // 塌掉的墙
      ell(316, 240, 84, 8); fill('rgba(4,8,20,0.5)'); for (const [x, y, keep, tx, ty, r, o] of BRICKS) { const f = keep ? 0 : ramp(s, 1.8 + o * 1.6, 3 + o * 1.8); at(lerp(x, tx, f), lerp(y, ty, f * f), r * f, () => { g.beginPath(); g.rect(-8.5, -9.5, 17, 9.5); fill('#4a3a3c'); ink(CLAY, 0.95, 1); }); } { const u = ramp(s, 2.4, 3.4) * (1 - ramp(s, 4.6, 7)); for (let n = 0; n < 6; n++) haze(264 + n * 24, 236 - (n % 2) * 8, 26, 0.3 * u, CLAY); }
    },
    fire: ({ s, now, half }) => {
      sky(); hills(218, L, R, 0.7); ground(218); tufts(252, 290, half); sides(226); const k = ramp(s, 1.6, 5.4), over = 1 - ramp(s, 2.6, 5), cx = 236;
      ell(cx, 246, 82, 8); fill('rgba(4,8,20,0.5)'); haze(cx, 190, 150, 0.45 * (1 - 0.7 * k), HOT);
      for (const [dx, w, m, n] of [[-52, 44, 0.05, 1], [-28, 50, 0.6, 2], [0, 54, 1, 3], [28, 50, 0.6, 4], [52, 44, 0.05, 5]]) flame(cx + dx * (1 - 0.35 * k), 240, lerp(138 - Math.abs(dx) * 0.5, 38 * m, k), lerp(w, 22, k), now + n, 1 - 0.4 * k);
      // 三只脚的锅：火太大时，火苗舔到锅口，汤扑出来
      for (const [x, e] of [[-42, -1], [42, 1], [0, 0]]) { path([[cx + x - 6, 186], [cx + x + 6, 186], [cx + x + e * 6 + 4, 244], [cx + x + e * 6 - 4, 244]]); g.closePath(); fill('#26335a'); ink(GOLD, 1, 1.4); }
      g.beginPath(); g.moveTo(cx - 62, 136); g.bezierCurveTo(cx - 70, 184, cx - 44, 204, cx, 204); g.bezierCurveTo(cx + 44, 204, cx + 70, 184, cx + 62, 136); g.closePath(); fill('#2a385f'); ink(GOLD, 1, 1.9); for (const y of [152, 159]) { ell(cx, y - 8, 64, 13, 0, 0.1, Math.PI - 0.1); ink(GOLD, 0.7, 1); } for (const e of [-1, 1]) { g.beginPath(); g.rect(cx + e * 52 - 7, 112, 14, 22); ink(GOLD, 1, 3.4); }
      ell(cx, 136, 62, 12); fill('#7d6a4c'); ink(WARM, 1, 1.9); for (let n = 0; n < 11; n++) { const t = (now * (0.35 + over) + n * 0.23) % 1, x = cx - 48 + n * 9.6; ell(x, 136 - over * 7 * Math.sin(Math.PI * t) + (n % 3) * 3 - 3, (2 + 5 * over) * Math.sin(Math.PI * t) + 0.5, (1.4 + 4 * over) * Math.sin(Math.PI * t) + 0.4); fill('rgba(255,240,206,0.85)'); }
      for (let n = 0; n < 8; n++) { if (over < 0.04) break; const e = n % 2 ? 1 : -1, x = cx + e * (30 + (n >> 1) * 9), t = (now * 0.7 + n * 0.29) % 1; g.beginPath(); g.moveTo(x, 142); g.quadraticCurveTo(x + e * 5, 156, x + e * 2, 146 + 44 * over); ink('250,232,196', over, 4); ell(x + e * 3, 148 + t * 60, 2.4, 3.6); fill(`rgba(250,232,196,${over * (1 - t)})`); }
      for (let n = 0; n < 4; n++) { const pts = []; for (let u = 0; u <= 1.001; u += 0.1) pts.push([cx - 27 + n * 18 + Math.sin(u * 6 - now * 1.4 + n) * 5, 124 - u * 46]); path(pts); ink(LAMP, 0.22 + 0.25 * k, 1.5); }
      // 柴：七根，抽走五根
      for (let n = 0; n < 7; n++) { const f = n < 5 ? ramp(s, 1 + n * 0.75, 2.2 + n * 0.75) : 0, x0 = cx - 44 + n * 15, r0 = (n % 2 ? 1 : -1) * 0.13; wood(lerp(x0, [62, 100, 72, 108, 88][n] ?? 0, f), lerp(244 - (n % 2) * 5, [246, 248, 236, 238, 227][n] ?? 0, f) - Math.sin(Math.PI * f) * 10, lerp(r0, [0.03, -0.04, 0.05, -0.02, 0.02][n] ?? 0, f)); }
      const act = s > 1 && s < 5.2 ? (s - 1) % 0.75 / 0.75 : 0; sage(lerp(140, 84, s < 1 ? 0 : act || 1), 208, 6, now);
    },
    lamps: ({ s, now, half }) => {
      sky(); hills(196, L, R, 0.8); ground(196); tufts(216, 290, half); const F = (n) => (n ? ramp(s, 1 + n * 0.22, 3.4 + n * 0.24) : 0);
      for (const n of [3, 5, 4, 6, 10, 12, 1, 7, 11, 2, 8, 9]) { const [x, y, z] = DARK[n], lit = ramp(s, 3.2 + n * 0.24, 3.9 + n * 0.24); house(x, y, z, lit); haze(x + 2, y - 12 * z, 34 * z, 0.6 * lit); }
      // 左边的大屋子，正面敞开
      const left = 1 - ramp(s, 1.2, 5.6); haze(104, 166, 150, 0.12 + 0.55 * left, GOLD, 1.1); g.beginPath(); g.rect(30, 128, 148, 100); fill('#1d2a4e'); g.fillStyle = `rgba(255,214,140,${0.06 + 0.3 * left})`; g.fillRect(30, 128, 148, 100); shape([[8, 128], [36, 88], [172, 88], [200, 128]], '#202d54', GOLD, 1, 1.8); for (let n = -8; n <= 8; n++) seg(104 + n * 8, 89, 104 + n * 11.2, 127, PALE, 0.4, 0.8); for (const x of [30, 178]) { g.beginPath(); g.rect(x - 4, 128, 8, 100); fill('#3a2f3f'); ink(GOLD, 0.95, 1.2); } g.beginPath(); g.rect(18, 228, 172, 9); fill('#2a3760'); ink(PALE, 0.9, 1.2);
      man(88, 218, 5.5); HALL.forEach(([x, y], n) => { const f = F(n), to = DARK[n], lx = to ? lerp(x, to[0] + 9 * to[2], f) : x, ly = (to ? lerp(y, to[1] - 14 * to[2], f) : y) - Math.sin(Math.PI * f) * 56; if (f < 0.02) seg(x, 128, x, y - 8, GOLD, 0.45, 0.8); if (f > 0.995) return; haze(lx, ly, 17, 0.7); g.beginPath(); g.roundRect(lx - 4.5, ly - 7, 9, 13, 3); fill('#ffdf98'); ink(HOT, 1, 1.2); seg(lx - 3.4, ly - 8, lx + 3.4, ly - 8, GOLD, 1, 1.6); });
      sage(lerp(196, 214, ease(s / 2)), 214, 6, now);
    },
    paddy: ({ s, now, half }) => {
      sky(); const k = ramp(s, 1.6, 6.6), open = ramp(s, 0.5, 1.8); dawn(0.5 * k); hills(128, L, R, 0.9); const top = lerp(140, 198, k), soil = 214;
      // 远处的田，和这块田的泥
      g.fillStyle = '#14203d'; g.fillRect(L, 128, R - L, 600); for (let n = 0; n < 5; n++) seg(L, 128 + n * n * 1.4, R, 128 + n * n * 1.4, PALE, 0.3, 0.8);
      g.fillStyle = '#2d2830'; g.fillRect(L, soil, 720, 500); seg(L, soil, 296, soil, CLAY, 0.9, 1.6); for (const [x, v, h] of TUFTS) if (x < 290) ell(x, soil + 8 + v * 50, h * 0.6, h * 0.35), ink(CLAY, 0.35, 0.8);
      // 水沟：水往右边流走
      g.fillStyle = '#2d2830'; g.fillRect(296, 246, 600, 400); const dy = lerp(240, 226, open * (1 - 0.35 * ramp(s, 6, 8))); g.fillStyle = '#2f5488'; g.fillRect(320, dy, 520, 252 - dy); seg(320, dy, R, dy, LAMP, 0.95, 1.4); for (let n = 0; n < 16; n++) { const x = 330 + ((n * 61 + now * (12 + 46 * open)) % 490); seg(x, dy + 5 + (n % 3) * 5, x + 18, dy + 5 + (n % 3) * 5, LAMP, 0.5, 1); }
      // 苗：淹着的时候弯着、发暗，水退了就站直
      for (const [x, h, t, e] of RICE) { if (Math.abs(x - 200) > half + 20) continue; const up = cl((top - (soil - h)) / 30 + 0.05), w = Math.sin(now * 1.2 + t) * lerp(5, 2, up); for (const d of [-1, -0.4, 0.3, 1]) { const bend = d * 9 + (1 - up) * (15 + e * 10) + w; g.beginPath(); g.moveTo(x, soil); g.quadraticCurveTo(x + d * 3, soil - h * 0.6, x + bend, soil - h * (1 - Math.abs(d) * 0.22) * lerp(0.82, 1, up)); ink(up > 0.5 ? '164,222,170' : '104,150,150', 0.6 + 0.4 * up, 2); } }
      { const pts = []; const end = 298; for (let x = L; x <= end; x += 6) pts.push([x, top + Math.sin(x * 0.07 + now * 1.6) * 1.1 + ramp(x, 250, 298) * 5 * open * (1 - k)]); path([...pts, [end, soil], [L, soil]]); g.closePath(); fill('rgba(70,120,190,0.5)'); path(pts); ink(LAMP, 1, 1.8); for (let n = 1; n < 5; n++) { const y = top + n * 13; if (y < soil - 3) for (let m = 0; m < 18; m++) { const x = L + ((m * 41 + n * 19 + now * (5 + 24 * open)) % 700); seg(x, y, x + 15, y, LAMP, 0.28, 0.9); } } }
      // 田埂和小水门
      shape([[298, 250], [298, 206], [330, 206], [338, 250]], '#4a3b3a', CLAY, 1, 1.5); for (let n = 0; n < 5; n++) seg(303 + n * 7, 214, 301 + n * 7, 240, CLAY, 0.4, 0.8); const flow = open * (1 - 0.75 * ramp(s, 6, 8)); if (flow > 0.02) for (let n = 0; n < 8; n++) { const y = lerp(205, Math.min(200, top + 6), 1 - n / 8), w = Math.sin(now * 6 + n) * 1.2; g.beginPath(); g.moveTo(296, y); g.lineTo(322, y + 3); g.quadraticCurveTo(342 + n * 1.5, y + 8, 348 + n * 2 + w, dy + 2); ink(n % 2 ? LAMP : BLUE, 0.9 * flow, 2.4); }
      for (const x of [300, 322]) { g.beginPath(); g.rect(x - 3, 116, 6, 92); fill('#4b3831'); ink(CLAY, 1, 1.3); } seg(294, 116, 328, 116, CLAY, 1, 4); const gy = lerp(136, 84, open); g.beginPath(); g.rect(304, gy, 14, 68); fill('#75594a'); ink(WARM, 1, 1.4); for (const d of [4.6, 9.4]) seg(304 + d, gy + 3, 304 + d, gy + 65, '70,48,38', 0.9, 0.9);
      sage(352, lerp(150, 118, open), 6.5, now); seg(346, lerp(150, 118, open), 318, gy + 10, GOLD, 0.85, 1.4);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
