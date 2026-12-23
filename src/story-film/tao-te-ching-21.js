// 《道德经》第 21 章的画面：道落到每样东西身上，草跟着金光弯；大雾里先有影子，再有一座真的山；最深最暗的土里有一颗亮着的种子，切开看，再看它发芽；从今天的屋子一路看回远古；树、鸟、河各自找回开头；最后空圈亮了，就是道。没有情节，只画经文说的关系。
// 和第 1 到 20 章同一套说法：看得见的东西 = 蓝白线，道 = 没有边的金光，说话的「我」= 金光点（第 16、20 章），找不到东西的地方 = 虚线的空圈（第 4、14 章），虚线 = 已经没有的（第 14、15 章），幽深 = 越往里越暗的紫圈（第 1、6 章）。
// 这一章自己的说法：德 = 东西里面亮起来的金光；精气 = 种子里的那点金光；道的名字 = 一根从今天通到远古、没有断过的金线。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '它落到每一样东西身上', set: 'gift', dur: 7, p: {} },
  { at: '完全跟随着道', set: 'follow', dur: 8, p: {} },
  { at: '恍恍惚惚，若有若无', set: 'mist', dur: 6.5, p: {} },
  { at: '其中却有形象', set: 'mist', dur: 7, p: { img: 1 } },
  { at: '其中却有实物', set: 'mist', dur: 7, p: { img: 1, real: 1 } },
  { at: '幽深昏暗啊', set: 'seed', dur: 7, p: { down: 1 } },
  { at: '这精气非常真实', set: 'seed', dur: 7, p: { down: 1, open: 1 } },
  { at: '其中有可以验证的东西', set: 'sprout', dur: 8, p: {} },
  { at: '从现在上推到远古', set: 'ages', dur: 8, p: {} },
  { at: '凭它可以看清万物的开端', set: 'begin', dur: 8, p: {} },
  { at: '我凭什么知道', set: 'this', dur: 7, p: {} },
  { at: '就凭这个', set: 'this', dur: 8, p: { lit: 1 } },
];
const START = { gift: { x: 0 }, follow: { x: 0 }, mist: { img: 0, real: 0 }, seed: { down: 0, open: 0 }, sprout: { x: 0 }, ages: { x: 0 }, begin: { x: 0 }, this: { lit: 0 } };

const LAND = '#111a33', LEAF = '150,206,186', DEEP = '132,126,208', SHELL = '226,182,140', WARM = '255,226,158', BODY = '#18233f';

const TUFTS = (() => { const q = seeded(2101); return Array.from({ length: 150 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
// 会跟着金光弯的草：[x, 根的 y, 高, 晃的相位]
const REEDS = (() => { const q = seeded(2111), out = []; for (let x = L; x < R; x += 9 + q() * 7) out.push([x, 226 + q() * 62, 46 + q() * 40, q() * TAU]); return out.sort((a, b) => a[1] - b[1]); })();
const PUFFS = (() => { const q = seeded(2113); return Array.from({ length: 30 }, (_, n) => [L + ((n + q()) / 30) * (R - L), 70 + ((n * 0.382) % 1) * 170, 46 + q() * 34, q() * TAU]); })();
const PEBBLES = (() => { const q = seeded(2129); return Array.from({ length: 260 }, () => [L + q() * (R - L), q(), 1.4 + q() * 3.4, q() * 3]); })();
// 山的轮廓，原点在山脚中间
const MOUNT = [[-164, 0], [-122, -46], [-102, -62], [-76, -108], [-60, -120], [-32, -168], [-16, -148], [-2, -128], [14, -136], [36, -100], [56, -114], [82, -80], [102, -64], [130, -30], [164, 0]];
const along = (pts, n) => { const d = [0]; for (let k = 1; k < pts.length; k++) d.push(d[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1])); return Array.from({ length: n }, (_, i) => { const t = (i / (n - 1)) * d.at(-1); let k = 1; while (k < d.length - 1 && d[k] < t) k++; const f = (t - d[k - 1]) / (d[k] - d[k - 1]); return [lerp(pts[k - 1][0], pts[k][0], f), lerp(pts[k - 1][1], pts[k][1], f)]; }); };
const EDGE = along(MOUNT, 200);
const DOTS = (() => { const q = seeded(2131); return Array.from({ length: 200 }, () => [(q() - 0.5) * 300, (q() - 0.5) * 150, q() * TAU, q()]); })();
const mountY = (x) => { for (let k = 1; k < MOUNT.length; k++) if (x <= MOUNT[k][0]) { const [a, b] = [MOUNT[k - 1], MOUNT[k]]; return lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return 0; };
const PINES = (() => { const q = seeded(2137), out = []; for (let n = 0; n < 34; n++) { const x = -128 + n * 7.8 + q() * 6, top = mountY(x), y = lerp(top * 0.55, -4, q()); out.push([x, y, 0.75 + q() * 0.45]); } return out.sort((a, b) => a[1] - b[1]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD, wide = 1) => { if (a <= 0.01 || r <= 0.5) return; g.save(); g.translate(x, y); g.scale(wide, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c === GOLD ? WARM : c},${cl(0.8 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.34 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  /** 一条弯线从 a 到 b，画到 k 成；返回走到哪了 */
  const curve = (a, c, b, k, col, al, w, dash) => { const pts = []; for (let n = 0; n <= 28; n++) { const t = (n / 28) * cl(k), u = 1 - t; pts.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]); } if (k > 0.01) { if (dash) g.setLineDash(dash); path(pts); ink(col, al, w); if (dash) g.setLineDash([]); } return pts.at(-1); };

  const SHAPES = {
    hill: () => { path([[-46, 0], [-26, -26], [-17, -20], [0, -50], [15, -27], [25, -33], [46, 0]]); g.closePath(); },
    tree: () => { g.beginPath(); g.moveTo(-3, 0); g.lineTo(-2.4, -22); g.bezierCurveTo(-24, -20, -26, -42, -14, -46); g.bezierCurveTo(-14, -64, 14, -64, 14, -46); g.bezierCurveTo(26, -42, 24, -20, 2.4, -22); g.lineTo(3, 0); g.closePath(); },
    house: () => { path([[-22, 0], [-22, -24], [-31, -24], [-17, -44], [17, -44], [31, -24], [22, -24], [22, 0]]); g.closePath(); },
    jar: () => { g.beginPath(); g.moveTo(-7, -40); g.lineTo(7, -40); g.lineTo(5, -33); g.bezierCurveTo(21, -27, 16, -8, 6, 0); g.lineTo(-6, 0); g.bezierCurveTo(-16, -8, -21, -27, -5, -33); g.closePath(); },
    bird: () => { g.beginPath(); g.moveTo(-32, 5); g.quadraticCurveTo(-12, 11, 6, 8); g.quadraticCurveTo(20, 5, 23, -1); g.lineTo(31, -2); g.lineTo(23, -6); g.quadraticCurveTo(15, -11, 6, -4); g.quadraticCurveTo(-2, -28, -20, -34); g.quadraticCurveTo(-16, -16, -10, -2); g.quadraticCurveTo(-20, 0, -32, 5); g.closePath(); },
  };
  const DETAIL = {
    hill: () => { for (let n = 0; n < 4; n++) seg(-3 - n * 6, -42 + n * 10, -9 - n * 6, -32 + n * 10, PALE, 0.4, 0.7); },
    tree: () => { for (const [x, y, r] of [[-9, -36, 8], [9, -36, 8], [0, -49, 8]]) { g.beginPath(); g.arc(x, y, r, 0.3, 2.4); ink(LEAF, 0.6, 0.8); } },
    house: () => { seg(-31, -24, 31, -24, LAMP, 0.7, 0.9); for (let n = -4; n <= 4; n++) seg(n * 3.6, -43, n * 6.4, -25, PALE, 0.35, 0.6); g.beginPath(); g.rect(-5, -16, 10, 16); ink(LAMP, 0.7, 0.9); },
    jar: () => { seg(-13, -24, 13, -24, PALE, 0.5, 0.7); seg(-14, -20, 14, -20, PALE, 0.5, 0.7); },
    bird: () => { g.beginPath(); g.moveTo(-14, -26); g.quadraticCurveTo(-7, -18, 0, -5); ink(PALE, 0.5, 0.7); ell(21, -4, 0.9, 0.9); fill(`rgba(${LAMP},1)`); },
  };
  const MID = { hill: -20, tree: -38, house: -20, jar: -18, bird: -5 };
  /** 一样东西：inner 里面的金光（德）有多亮 */
  const thing = (kind, x, y, z, inner = 0, now = 0) => at(x, y, 0, () => {
    g.scale(z, z); const k = inner * (0.9 + 0.1 * Math.sin(now * 1.6 + x));
    haze(0, MID[kind], 48, 0.55 * k); SHAPES[kind](); fill(kind === 'tree' ? '#1c3a4a' : BODY);
    if (k > 0.01) { g.save(); SHAPES[kind](); g.clip(); haze(0, MID[kind], 36, 1.25 * k); g.restore(); }
    SHAPES[kind](); ink(kind === 'tree' ? LEAF : LAMP, 0.95, 1.4); DETAIL[kind]();
  });
  /** 种子，中心在原点，高约 60。open 切开了多少，glow 里面多亮 */
  const seedAt = (x, y, z, open, glow, now) => at(x, y, 0, () => {
    g.scale(z, z); const beat = 0.9 + 0.1 * Math.sin(now * 2);
    const shape = () => { g.beginPath(); g.moveTo(0, -31); g.bezierCurveTo(10, -22, 23, -8, 21, 9); g.bezierCurveTo(19, 25, 8, 30, 0, 30); g.bezierCurveTo(-8, 30, -19, 25, -21, 9); g.bezierCurveTo(-23, -8, -10, -22, 0, -31); g.closePath(); };
    haze(0, 2, 62, 0.6 * glow * beat); shape(); fill('#4d382e');
    for (const q of [0.72, 0.4]) { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(0, -30); g.bezierCurveTo(e * 14 * q, -18, e * 24 * q, 4, 0, 30); ink(SHELL, 0.4 * (1 - open), 0.8); } }
    g.save(); shape(); g.clip(); haze(0, 4, 25, glow * beat * (1 - 0.6 * open)); g.restore();
    if (open > 0.01) {
      g.globalAlpha = open; g.save(); g.scale(0.84, 0.86); shape(); fill('#221d2c'); ink(SHELL, 0.7, 0.8); g.restore(); haze(0, 2, 24, 0.75 * beat);
      // 里面已经有的小根和两片小芽叶
      g.beginPath(); g.moveTo(0, 1); g.bezierCurveTo(1, 8, -3, 13, 1, 22); ink(WARM, 1, 1.7); for (const [y, e] of [[10, 1], [14, -1]]) { g.beginPath(); g.moveTo(-0.6, y); g.quadraticCurveTo(e * 4, y + 1, e * 6, y + 5); ink(WARM, 0.9, 0.9); }
      for (const e of [-1, 1]) { g.beginPath(); g.moveTo(0, 1); g.bezierCurveTo(e * 3, -9, e * 7, -14, e * 11, -12); g.bezierCurveTo(e * 14, -5, e * 9, 1, 0, 1); g.closePath(); fill('#28555a'); ink(LEAF, 1, 1.2); g.beginPath(); g.moveTo(0, 1); g.quadraticCurveTo(e * 5, -3, e * 9, -9); ink(LEAF, 0.7, 0.6); }
      g.globalAlpha = 1;
    }
    shape(); ink(SHELL, 1, 1.8);
  });
  const none = (x, y, r, a, now) => { if (a <= 0.01) return; for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU + now * 0.1; g.beginPath(); g.ellipse(x, y, r * 1.5, r, 0, t, t + 0.2); ink(LAMP, a, 1.8); } };

  /** 一座山：dx 移多少，z 大小，flip 左右反 */
  const mount = (x, y, z, flip, img, real, now, far) => at(x, y, 0, () => {
    g.scale(flip ? -z : z, z);
    if (img > 0.01) { path(MOUNT); g.closePath(); fill(`rgba(150,166,206,${0.16 * img * (1 - real)})`); }
    if (real > 0.01) {
      g.globalAlpha = real; path(MOUNT); g.closePath(); fill(far ? '#141f3c' : '#1a2747');
      g.save(); path(MOUNT); g.closePath(); g.clip();
      for (const [px, py] of [[-32, -168], [-60, -120], [14, -136], [56, -114], [82, -80], [-102, -62]]) { path([[px, py], [px + 7, py + 26], [px - 1, py + 44], [px + 12, py + 78], [px + 5, py + 120]]); ink(LAMP, 0.55, 1); for (let n = 0; n < 12; n++) seg(px + 7 + n * 0.4, py + 10 + n * 8, px + 19 + n * 1.6, py + 21 + n * 8, PALE, 0.3, 0.7); }
      g.restore(); path(MOUNT); ink(LAMP, 1, 1.8);
      for (const [px, py, k] of PINES) { const s = k * 1.1; for (let n = 0; n < 3; n++) { const w = (4 + n * 2) * s, top = py - (20 - n * 5) * s; path([[px, top], [px + w, top + 8 * s], [px - w, top + 8 * s]]); g.closePath(); fill('#1c3a4a'); ink(LEAF, 0.8, 0.7); } seg(px, py - 2 * s, px, py + 2, LEAF, 0.7, 1); }
      g.globalAlpha = 1;
    }
    if (img > 0.01) EDGE.forEach(([ex, ey], n) => { const [a, b, t, w] = DOTS[n], q = ease(cl(img * 1.3 - w * 0.3)), j = 3 * (1 - real), X = lerp(a, ex, q) + Math.sin(now * 0.9 + t) * j, Y = lerp(-90 + b, ey, q) + Math.cos(now * 0.8 + t) * j, r = 1.1 + w; ell(X, Y, r, r); fill(`rgba(${WARM},${cl(img * 2) * (0.85 - 0.55 * real) * (far ? 0.45 : 1)})`); });
  });

  /** 屋子和它留下来的样子：age 0 今天，1 断墙，2 几块石头 */
  const home = (x, y, z, age, now) => at(x, y, 0, () => {
    g.scale(z, z);
    const out = [[-28, 0], [-28, -34], [-40, -34], [-23, -60], [23, -60], [40, -34], [28, -34], [28, 0]];
    if (age === 0) {
      path(out); g.closePath(); fill('#222d4a'); path([[-40, -34], [-23, -60], [23, -60], [40, -34]]); g.closePath(); fill('#17223f'); ink(LAMP, 1, 1.5); for (let n = -6; n <= 6; n++) seg(n * 3.6, -59, n * 6, -35, PALE, 0.4, 0.7); path([[-28, -34], [-28, 0], [28, 0], [28, -34]]); ink(LAMP, 1, 1.5);
      for (const [wx, w, h, b] of [[-14, 14, 13, -25], [11, 13, 26, -26]]) { haze(wx, b + h / 2, 22, 0.35); g.beginPath(); g.rect(wx - w / 2, b, w, h); fill(`rgba(255,220,146,${0.85 + 0.08 * Math.sin(now * 2)})`); ink(GOLD, 1, 1); seg(wx, b, wx, b + h, '23,34,63', 0.8, 0.9); }
      return;
    }
    g.setLineDash([3, 4]); path(out); ink(LAMP, 0.6, 1.1); g.setLineDash([]);
    if (age === 1) {
      const w1 = [[-28, 0], [-28, -30], [-22, -27], [-18, -31], [-13, -19], [-6, -16], [-2, -7], [3, 0]], w2 = [[13, 0], [16, -11], [21, -14], [23, -24], [28, -21], [28, 0]];
      for (const w of [w1, w2]) { path(w); g.closePath(); fill('#26325a'); g.save(); path(w); g.closePath(); g.clip(); for (let n = 1; n < 6; n++) { seg(-30, -n * 6, 30, -n * 6, PALE, 0.4, 0.6); for (let m = 0; m < 7; m++) seg(-28 + m * 9 + (n % 2) * 4, -n * 6, -28 + m * 9 + (n % 2) * 4, -n * 6 + 6, PALE, 0.4, 0.6); } g.restore(); path(w); g.closePath(); ink(LAMP, 0.95, 1.4); }
      seg(-10, -1, 18, -20, SHELL, 0.7, 2.2);
    } else for (const [sx, w, h, r] of [[-25, 11, 8, 0.1], [-7, 8, 5, -0.1], [9, 12, 9, 0.05], [27, 9, 6, -0.12]]) at(sx, 1, r, () => { path([[-w / 2, 0], [-w / 2 + 1, -h * 0.8], [-w * 0.1, -h], [w * 0.4, -h * 0.75], [w / 2, 0]]); g.closePath(); fill('#26325a'); ink(LAMP, 0.9, 1.2); });
    for (const gx of age === 1 ? [-33, 6, 33] : [-34, -16, 1, 19, 36]) for (const d of [-1, 0, 1]) seg(gx, 1, gx + d * 4 + Math.sin(now + gx) * 0.6, -9 - (d ? 0 : 4), LEAF, 0.8, 0.9);
  });

  return {
    // 没有边的金光往下流到每样东西身上，里面亮了
    gift({ s, now, half }) {
      const H = 232; sky(0.7); haze(200, -6, 150, 0.8 + 0.06 * Math.sin(now * 1.3), GOLD, 3.2); hills(H, L, R, 0.4); ground(H); tufts(H + 8, 296, half);
      const LIST = [['tree', 66, H + 6, 1.45, 0.4], ['house', 162, H + 4, 1.3, 1], ['jar', 252, H + 8, 1.25, 1.5], ['hill', 336, H + 2, 1.2, 2], ['bird', 262, 122, 0.95, 2.4], ['tree', -62, H + 4, 1.3, 1.4], ['hill', -178, H + 2, 1.5, 1.8], ['house', -300, H + 4, 1.3, 2.2], ['jar', 432, H + 8, 1.2, 1.2], ['tree', 510, H + 6, 1.45, 1.7], ['house', 624, H + 4, 1.3, 2.1], ['bird', -120, 116, 0.9, 2.3], ['tree', 740, H + 6, 1.4, 2.4]];
      for (const [kind, x, y, z, t] of LIST) {
        const k = ramp(s, t, t + 2), sx = lerp(200, x, 0.6), top = y + MID[kind] * z;
        for (const d of [-1, 0, 1]) curve([sx + d * 9, 4], [lerp(sx, x, 0.3) + d * 12, lerp(4, top, 0.5)], [x + d * 2, top], k, d ? GOLD : WARM, d ? 0.35 : 0.75, d ? 0.9 : 1.6);
        for (let n = 0; n < 3; n++) { const u = (now * 0.3 + n / 3) % 1; if (u < k) { const v = 1 - u, cx = lerp(sx, x, 0.3), X = v * v * sx + 2 * v * u * cx + u * u * x, Y = v * v * 4 + 2 * v * u * lerp(4, top, 0.5) + u * u * top; ell(X, Y, 1.9, 1.9); fill(`rgba(${WARM},${0.9 * Math.sin(Math.PI * u)})`); } }
        thing(kind, x, y, z, ramp(s, t + 1.6, t + 3), now);
      }
    },
    // 金光流到哪里，草就弯向哪里
    follow({ s, now, half }) {
      const X = (t) => lerp(40, 306, ramp(t, 2.2, 6.6)), Y = (x) => 92 + 26 * Math.sin(x * 0.021 + 0.6);
      sky(0.75); hills(222, L, R, 0.6); ground(222, 0.5);
      const hx = X(s);
      for (let n = -4; n <= 4; n++) { const pts = []; for (let x = hx; x > Math.max(L, 200 - half - 20); x -= 6) { const u = (hx - x) / 260; pts.push([x, Y(x) + n * 5.5 * Math.sin(Math.min(1, u * 3) * Math.PI / 2) + Math.sin(x * 0.045 - now * 1.8 + n) * 3 * Math.min(1, u * 3)]); } if (pts.length > 1) { path(pts); ink(n % 2 ? GOLD : WARM, 0.5 - Math.abs(n) * 0.08, n ? 1.1 : 2); } }
      haze(hx, Y(hx), 95, 1); haze(hx, Y(hx), 190, 0.4);
      for (const [x, y, h, t] of REEDS) {
        if (Math.abs(x - 200) > half + 40) continue;
        const d = X(s - Math.abs(x - hx) * 0.0022) - x, lean = 0.85 * Math.tanh(d / 170) + Math.sin(now * 1.3 + t) * 0.04, near = Math.max(0, 1 - Math.abs(hx - x) / 210), tx = x + Math.sin(lean) * h, ty = y - Math.cos(lean * 0.8) * h;
        g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, tx, ty); ink(LEAF, 0.55 + 0.4 * near, 1.3);
        g.beginPath(); g.moveTo(x, y - h * 0.18); g.quadraticCurveTo(x + lean * 10 + 2, y - h * 0.5, x + lean * 26 + (t > 3 ? 5 : -5), y - h * 0.5); ink(LEAF, 0.4 + 0.3 * near, 1);
        for (let n = 0; n < 4; n++) { const u = n * 3.6, ux = tx - Math.sin(lean * 1.2) * u, uy = ty + Math.cos(lean * 1.2) * u; ell(ux, uy, 1.9, 2.8, lean); fill(`rgba(${near > 0.02 ? WARM : PALE},${0.45 + 0.5 * near})`); }
      }
    },
    // 雾里一团光，若有若无；光点聚成山的影子；雾沉下去，真的有一座山
    mist({ now, p, half }) {
      const { img, real } = p, H = 246; sky(0.5 + 0.4 * real);
      const f = 0.45 + 0.55 * Math.sin(now * 0.75 + 0.9) ** 2; haze(200 + Math.cos(now * 0.62 + 0.5) * -84 * (1 - img), 134 + Math.sin(now * 0.8) * 16 * (1 - img), 104, lerp(f * 0.85, 0.65, img), GOLD, 1.3); haze(200, 140, 210, 0.25, GOLD, 2);
      mount(-62, H, 0.82, true, img, real, now, 1); mount(462, H, 0.86, false, img, real, now, 1); mount(-290, H, 0.9, false, img, real, now, 1); mount(690, H, 0.9, true, img, real, now, 1);
      mount(200, H, 1.06, false, img, real, now);
      if (real > 0.01) { g.globalAlpha = real; ground(H, 0.6); g.globalAlpha = 1; }
      for (const [x, y, r, t] of PUFFS) { const X = x + Math.sin(now * 0.2 + t) * 26, Y = lerp(y, 236 + (y - 150) * 0.22, real); if (Math.abs(X - 200) > half + r * 2.4) continue; haze(X, Y, r * lerp(1, 0.62, real), lerp(0.36, 0.2, Math.max(img * 0.8, real)), '170,186,222', 2.3); }
      for (let m = 0; m < 12; m++) { const y = lerp(52 + m * 17, 226 + m * 6, real), pts = [], o = now * (m % 2 ? 7 : -6); for (let x = Math.max(L, 200 - half - 12); x <= Math.min(R, 200 + half + 12); x += 8) pts.push([x, y + Math.sin((x + o) * 0.021 + m * 1.9) * 7 * (1 - 0.6 * real) + Math.sin((x - o) * 0.043 + m) * 3]); path(pts); ink(PALE, lerp(0.34, 0.2, img), 1); }
    },
    // 往土里去，越深越暗；最暗的地方有一颗亮着的种子；再切开看
    seed({ s, now, p, half }) {
      const top = lerp(lerp(188, 22, p.down), -120, p.open), cy = lerp(lerp(330, 178, p.down), 146, p.open), z = lerp(0.85, 2.7, p.open); sky(0.8);
      { const q = g.createLinearGradient(0, top, 0, top + 230); q.addColorStop(0, '#3a2f38'); q.addColorStop(0.4, '#1f1a2b'); q.addColorStop(1, '#0a0a18'); g.fillStyle = q; g.fillRect(L, top, R - L, 900); }
      seg(L, top, R, top, PALE, 0.9, 1.5);
      for (const [x, v, h] of TUFTS) for (const d of [-0.5, 0, 0.5]) seg(x, top, x + d * h * 1.6, top - h * 1.8 * (1 - Math.abs(d) * 0.4), LEAF, 0.75, 0.9);
      for (let n = 1; n < 9; n++) { const pts = []; for (let x = Math.max(L, 200 - half - 12); x <= Math.min(R, 200 + half + 12); x += 10) pts.push([x, top + n * 17 + n * n * 1.1 + Math.sin(x * 0.02 + n * 2) * 4]); path(pts); ink(SHELL, 0.3 - n * 0.03, 0.8); }
      for (const [x, v, r, t] of PEBBLES) { const y = top + 8 + v * 330; if (Math.abs(x - 200) > half + 10 || Math.hypot(x - 200, y - cy) < 34 * z) continue; ell(x, y, r * 1.4, r, t); ink(PALE, 0.5 * (1 - v * 0.75), 0.8); }
      for (let n = 6; n >= 0; n--) { ell(200, cy, (44 + n * 27) * lerp(1, 1.5, p.open), (36 + n * 19) * lerp(1, 1.5, p.open)); fill(`rgba(5,6,18,${0.16 * p.down})`); ink(DEEP, (0.6 - n * 0.075) * p.down, 1.1); }
      seedAt(200, cy, z, p.open, p.open > 0 ? 1 : ramp(s, 3.4, 5.6), now);
      if (p.open > 0.5) for (let n = 0; n < 3; n++) { const t = (now * 0.22 + n / 3) % 1; ring(200, cy, 78 + t * 70, GOLD, 0.45 * (p.open - 0.5) * 2 * Math.sin(Math.PI * t), 1.2); }
    },
    // 一排种子，一颗接一颗扎根、冒芽
    sprout({ s, now, half }) {
      const H = 158; sky(0.9); hills(H, L, R, 0.55);
      { const q = g.createLinearGradient(0, H, 0, H + 150); q.addColorStop(0, '#3a2f38'); q.addColorStop(1, '#15121f'); g.fillStyle = q; g.fillRect(L, H, R - L, 700); } seg(L, H, R, H, PALE, 0.9, 1.4);
      for (const [x, v, r, t] of PEBBLES) { const y = H + 12 + v * 160; if (Math.abs(x - 200) > half + 10) continue; const u = ((x - 200) / 74) % 1, dx = Math.abs(u - Math.round(u)) * 74; if (dx < 20 && y < H + 100) continue; ell(x, y, r * 1.4, r, t); ink(PALE, 0.4, 0.8); }
      for (let n = -8; n <= 8; n++) {
        const x = 200 + n * 74, order = [1, 3, 0, 2, 4][(((n + 2) % 5) + 5) % 5], t = 0.7 + order * 0.75, r = ramp(s, t, t + 1.6), u = ramp(s, t + 0.9, t + 3.1), h = [82, 66, 94, 74, 86][(((n + 2) % 5) + 5) % 5], y = H + 42; if (Math.abs(x - 200) > half + 60) continue;
        // 根
        for (const [a, b, q] of [[0, 46, 1], [-17, 30, 0.8], [16, 34, 0.8]]) { const pts = []; for (let m = 0; m <= 12; m++) { const v = (m / 12) * cl(r * 1.2 - (1 - q)); pts.push([x + a * v * v + Math.sin(v * 7 + n) * 1.8, y + 12 + b * v]); } if (r > 0.02) { path(pts); ink(SHELL, 0.95, a ? 1.1 : 1.8); } }
        // 茎和两片叶
        if (u > 0.01) { const len = (42 + h) * u, sway = Math.sin(now * 1.1 + n) * 2 * u, tx = x + sway, ty = y - 12 - len; g.beginPath(); g.moveTo(x, y - 12); g.quadraticCurveTo(x - 4, y - 12 - len * 0.5, tx, ty); ink(LEAF, 1, 2.2); const w = ramp(u, 0.45, 1); for (const [v, q] of [[1, 1], [0.72, 0.8]]) for (const e of [-1, 1]) at(lerp(x - 2, tx, v), lerp(y - 12, ty, v), 0, () => { const a = 21 * w * q; if (v < 1 && u < 0.8) return; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(e * a * 0.4, -a * 0.85, e * a, -a * 0.55); g.quadraticCurveTo(e * a * 0.7, a * 0.12, 0, 0); g.closePath(); fill('#28555a'); ink(LEAF, 1, 1.2); seg(0, 0, e * a * 0.8, -a * 0.42, LEAF, 0.5, 0.6); }); haze(tx, ty - 4, 26, 0.75 * w); }
        seedAt(x, y, 0.46, 0, 1, now);
      }
    },
    // 右边是今天，左边是远古；屋子换了又换，上面的金线没有断
    ages({ s, now, half }) {
      const H = 232, head = lerp(400, -40, ramp(s, 0.6, 5.6)) - ramp(s, 4.8, 6.8) * 400, Y = (x) => 92 + 9 * Math.sin(x * 0.017 + 1);
      sky(0.8); hills(H, L, R, 0.7); ground(H); tufts(H + 10, 296, half);
      for (const [x, z, age] of [[330, 1.25, 0], [200, 1.2, 1], [72, 1.15, 2], [-62, 1.1, 2], [-196, 1.1, 2], [-330, 1.1, 2], [452, 1.2, 0], [576, 1.25, 0], [700, 1.2, 0]]) { g.globalAlpha = age ? ramp(head, x + 70, x - 10) : 1; if (g.globalAlpha > 0.01) home(x, H + 4, z, age, now); g.globalAlpha = 1; }
      const x0 = Math.max(L, head), x1 = Math.min(R, 200 + half + 12), pts = []; for (let x = x1; x >= x0; x -= 5) pts.push([x, Y(x)]); pts.push([x0, Y(x0)]);
      path(pts); ink(GOLD, 0.12, 26); path(pts); ink(GOLD, 0.25, 11); path(pts); ink(WARM, 1, 3.2);
      for (let n = 0; n < 9; n++) { const x = R - ((now * 34 + n * 138) % (R - L)); if (x > x0) { haze(x, Y(x), 15, 0.8); } }
      if (head > L + 5) haze(head, Y(head), 34, 1);
    },
    // 大树、飞鸟、河流，各自往回找到开头，再往回都到同一片光里
    begin({ s, now, half }) {
      sky(0.85); const w = ramp(s, 4.2, 7); haze(200, 282, 120, 0.25 + 0.75 * w, GOLD, 4.6);
      const COL = [[-280, 1], [-160, 2], [-40, 0], [78, 0], [200, 1], [322, 2], [440, 0], [560, 1], [680, 2]];
      COL.forEach(([x, kind], n) => {
        if (Math.abs(x - 200) > half + 60) return; const t = 0.8 + (n % 3) * 0.5, k = ramp(s, t, t + 1.6), b = ramp(s, t + 1.4, t + 2.2), d = ramp(s, t + 2.6, t + 4.4), sy = 192;
        curve([x, 122], [x, 140], [x, sy - 22], k, WARM, 0.95, 1.7, [4, 5]); curve([x, sy + 22], [x, 236], [x, 276], d, WARM, 1, 2.2);
        if (d > 0.98) { const u = (now * 0.35 + n * 0.3) % 1; ell(x, lerp(sy + 22, 276, u), 2.4, 2.4); fill(`rgba(${WARM},${Math.sin(Math.PI * u)})`); }
        if (kind === 0) thing('tree', x, 114, 1.7, 0, now);
        else if (kind === 1) at(x - 4, 78 + Math.sin(now * 1.2 + n) * 3, 0, () => thing('bird', 0, 0, 1.45, 0, now));
        else {
          path([[-54 + x, 114], [x - 32, 74], [x - 20, 82], [x, 28], [x + 17, 64], [x + 28, 54], [x + 54, 114]]); g.closePath(); fill(BODY); ink(LAMP, 0.95, 1.5); for (let m = 0; m < 4; m++) seg(x - 6 - m * 6, 50 + m * 12, x - 13 - m * 6, 62 + m * 12, PALE, 0.4, 0.8);
          const E = [[0, 46, 1.2], [6, 60, 2.2], [-4, 76, 3.6], [8, 94, 5.6], [-2, 114, 9]].map(([a, y, r]) => [x + a, y, r]); path([...E.map(([a, y, r]) => [a - r, y]), ...E.map(([a, y, r]) => [a + r, y]).reverse()]); g.closePath(); fill('#4f7cb8'); ink(LAMP, 1, 1); for (let m = 0; m < 5; m++) { const u = (now * 0.25 + m / 5) % 1, y = lerp(50, 112, u); seg(x + Math.sin(y * 0.14) * 4 - 2, y, x + Math.sin(y * 0.14 + 0.5) * 4, y + 6, '236,244,255', 0.9, 1); }
        }
        if (b > 0.01) at(x, sy, 0, () => {
          g.globalAlpha = b; haze(0, 0, 38, 0.55);
          if (kind === 0) seedAt(0, 0, 0.6, 0, 0.8, now);
          else if (kind === 1) { g.beginPath(); g.moveTo(0, -18); g.bezierCurveTo(10, -18, 14, -2, 14, 4); g.bezierCurveTo(14, 13, 7, 17, 0, 17); g.bezierCurveTo(-7, 17, -14, 13, -14, 4); g.bezierCurveTo(-14, -2, -10, -18, 0, -18); g.closePath(); fill('#c9d2e8'); ink(LAMP, 1, 1.4); for (const [a, c] of [[-5, -4], [4, -8], [6, 4], [-3, 7], [-8, 3], [1, 0]]) { ell(a, c, 1.1, 0.9); fill('#6f7ea6'); } } else { g.beginPath(); g.moveTo(0, -19); g.bezierCurveTo(4, -8, 12, -1, 12, 6); g.arc(0, 6, 12, 0, Math.PI); g.bezierCurveTo(-12, -1, -4, -8, 0, -19); g.closePath(); fill('#4f7cb8'); ink(LAMP, 1, 1.5); g.beginPath(); g.arc(0, 6, 7.5, 1.9, 3); ink('236,244,255', 1, 1.5); }
          g.globalAlpha = 1;
        });
      });
    },
    // 都通到一个看不见的空圈；空圈亮了，就是道
    this({ s, now, p, half }) {
      const H = 236, O = [200, 34], q = p.lit; sky(lerp(0.7, 0.55, q)); hills(H, L, R, 0.4); ground(H); tufts(H + 10, 296, half);
      haze(O[0], O[1], lerp(20, 130, q), q * (0.95 + 0.05 * Math.sin(now * 1.4)), GOLD, 1.5); haze(O[0], O[1], 240, 0.4 * q, GOLD, 2.6);
      const LIST = [['tree', 48, H + 4, 1.35], ['house', 126, H + 4, 1.05], ['hill', 344, H + 2, 1.1], ['bird', 330, 111, 0.6], ['jar', 268, H + 6, 1.05], ['hill', -70, H + 2, 1.3], ['tree', -170, H + 4, 1.4], ['house', -290, H + 4, 1.3], ['tree', 446, H + 4, 1.4], ['house', 540, H + 4, 1.25], ['jar', 620, H + 6, 1.2], ['tree', 710, H + 4, 1.4]];
      LIST.forEach(([kind, x, y, z], n) => {
        const topY = y + ({ hill: -50, tree: -60, house: -45, jar: -41, bird: -30 })[kind] * z - 6, X = kind === 'bird' ? x - 12 : x, e = Math.atan2((topY - O[1]) / 26, (X - O[0]) / 39), end = [O[0] + Math.cos(e) * 41, O[1] + Math.sin(e) * 28], mid = [lerp(X, O[0], 0.25), lerp(topY, O[1], 0.62)], k = q > 0 ? 1 : ramp(s, 0.5 + (n % 5) * 0.4, 3 + (n % 5) * 0.5), a = cl(q * 1.5 - (n % 5) * 0.12);
        curve([X, topY], mid, end, k, LAMP, 0.75 * (1 - a), 1.4, [4, 5]); if (a > 0.01) curve(O, mid, [X, topY], a, WARM, 0.9, 1.9);
        thing(kind, x, y, z, a, now);
      });
      none(O[0], O[1], 27, (1 - q) * ramp(s + q * 9, 2, 3.6), now);
      const S = [200, 214]; if (q > 0.01) curve(O, [200, 130], [200, 204], q, WARM, 0.9, 2);
      haze(S[0], S[1], 30, 0.6 + 0.3 * q); light(S[0], S[1], 6.5 * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
