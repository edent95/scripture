// 《法句经》第 1 章（双品）二十首偈的画面。没有情节：只画偈里自己举的东西（牛车、影子、弱树、石头山、袈裟、树心、漏雨的屋顶、数牛的人）。
// 从头到尾同一套说法：一点光 = 一个人的心。还没说好坏时蓝白；怀着恶意、怨恨、贪欲 = 红；清净、放开、做到了 = 金。
// 偈是一对一对的，画面也一对一对：同一个布景，先红后金。中间那道竖线 = 这一世和死后的分界。佛陀不画。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props } from './genesis-kit.js';

const RED = '226,104,80', ORA = '244,164,96', LEAF = '142,200,170', WALL = '#17233f', LAND = '#111a33';
export const BEATS = [
  { at: '一切事都由心带头', set: 'lead', dur: 6.5, p: {} },
  { at: '就像车轮跟着拉车牛的脚印', set: 'cart', dur: 6, p: {} },
  { at: '就像影子从不离身', set: 'shadow', dur: 6, p: {} },
  { at: '他骂我，他打我', set: 'grudge', dur: 6, p: { hear: 1 } },
  { at: '谁把这种念头抱着不放', set: 'grudge', dur: 6, p: { hear: 1, wrap: 1 } },
  { at: '同样受了这些气', set: 'grudge', dur: 6.5, p: { hear: 0, wrap: 1, free: 1 } },
  { at: '怨恨从来不会靠怨恨平息', set: 'feud', dur: 7, p: { war: 1 } },
  { at: '只有不怨恨', set: 'feud', dur: 7.5, p: { war: 1, calm: 1 } },
  { at: '我们在这里终究都要死', set: 'mortal', dur: 7, p: { end: 0.56 } },
  { at: '争吵就此平息', set: 'mortal', dur: 6, p: { end: 0.56, quiet: 1 } },
  { at: '他只盯着美好可爱的一面', set: 'sense', dur: 7, p: { pull: 1 } },
  { at: '就像大风吹倒一棵弱树', set: 'tree', dur: 6.5, p: {} },
  { at: '他观照不美好的一面过日子', set: 'sense', dur: 6.5, p: { hold: 1 } },
  { at: '就像风吹不动石头山', set: 'rock', dur: 6, p: {} },
  { at: '有的人心里的污浊还没吐掉', set: 'robe', dur: 7, p: { in: 1 } },
  { at: '谁把心里的污浊吐干净了', set: 'robe', dur: 7, p: { in: 1, clean: 1 } },
  { at: '有的人把不重要的当成精华', set: 'heart', dur: 7, p: { on: 1 } },
  { at: '有的人知道精华是精华', set: 'heart', dur: 7, p: { on: 1, into: 1 } },
  { at: '就像屋顶没盖好', set: 'roof', dur: 6, p: { wet: 1 } },
  { at: '没有修练过的心', set: 'roof', dur: 6.5, p: { wet: 1, lust: 1 } },
  { at: '屋顶盖得好', set: 'roof', dur: 6.5, p: { wet: 0, lust: 0, seal: 1 } },
  { at: '两头都忧愁', set: 'grieve', dur: 7.5, p: {} },
  { at: '两头都欢喜', set: 'joy', dur: 7.5, p: {} },
  { at: '作恶的人两头都受煎熬', set: 'burn', dur: 7.5, p: {} },
  { at: '行善的人两头都快乐', set: 'glad', dur: 7.5, p: {} },
  { at: '有的人经文背得很多', set: 'recite', dur: 7, p: {} },
  { at: '像替别人数牛的放牛人', set: 'cows', dur: 8, p: {} },
  { at: '另一个人经文只背得一点', set: 'walk', dur: 7.5, p: {} },
  { at: '他看得正确', set: 'free', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, {
  grudge: { hear: 0, wrap: 0, free: 0 }, feud: { war: 0, calm: 0 }, mortal: { end: 0, quiet: 0 }, sense: { pull: 0, hold: 0 },
  robe: { in: 0, clean: 0 }, heart: { on: 0, into: 0 }, roof: { wet: 0, lust: 0, seal: 0 },
});

const RND = (() => { const r = seeded(97); return Array.from({ length: 300 }, () => [r(), r(), r(), r()]); })();
/** 站在地上的一群人：[x, y, 半径, 先后]，中间留给吵架的两个 */
const CROWD = (() => { const r = seeded(53), out = []; for (let t = 0; t < 6000 && out.length < 110; t++) { const y = 136 + r() * 112, x = L + r() * (R - L), k = (y - 136) / 112; if (Math.abs(x - 200) < 92 && y > 150) continue; if (out.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.6) > 24)) out.push([x, y, lerp(1.8, 3.6, k), r()]); } return out.sort((a, b) => a[1] - b[1]); })();
/** 弱树：细枝和稀稀的叶子，根在原点，高 135 */
const TWIGS = [[-52, -30, -24], [-66, 28, -30], [-82, -26, -30], [-96, 24, -26], [-110, -14, -22], [-118, 13, -20], [-128, -9, -20], [-134, 4, -16]];
const mod = (a, m) => ((a % m) + m) % m;

const sets = (K) => {
  const { g, at, bale, ell, fill, hills, ink, light, moon, path, ring, seg, sky, spokes } = K;
  const { ox } = props(K);
  const ground = (y) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 500); seg(L, y, R, y, PALE, 0.7, 1.1); for (let n = 1; n < 6; n++) seg(L, y + n * n * 2.6, R, y + n * n * 2.6, PALE, 0.2 - n * 0.025, 0.6); };
  const glow = (x, y, rx, ry, c, a) => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  const dim = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  /** 一颗心：蓝白打底，red 有多红，gold 有多金 */
  const mind = (x, y, r, now, { red = 0, gold = 0, a = 1 } = {}) => { const q = r * (1 + 0.05 * Math.sin(now * 2.2)); light(x, y, q, LAMP, a * (1 - Math.max(red, gold))); light(x, y, q, RED, a * red); light(x, y, q, GOLD, a * gold); };
  const curve = (x0, y0, cx, cy, x1, y1, n = 24) => Array.from({ length: n + 1 }, (_, m) => { const t = m / n, u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; });
  const part = (pts, q) => pts.slice(0, Math.max(2, Math.round(cl(q) * pts.length)));
  /** 怒气：一圈往外窜的火舌 */
  const flames = (x, y, r, len, a, now, c = RED) => { if (a <= 0.01) return; for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU, k = len * (0.6 + 0.4 * Math.sin(now * 4 + n * 2.3)), b = 0.16; g.beginPath(); g.moveTo(x + Math.cos(t - b) * r, y + Math.sin(t - b) * r); g.quadraticCurveTo(x + Math.cos(t - 0.05) * (r + k * 0.6), y + Math.sin(t - 0.05) * (r + k * 0.6), x + Math.cos(t + 0.12) * (r + k), y + Math.sin(t + 0.12) * (r + k)); g.quadraticCurveTo(x + Math.cos(t + 0.16) * (r + k * 0.4), y + Math.sin(t + 0.16) * (r + k * 0.4), x + Math.cos(t + b) * r, y + Math.sin(t + b) * r); fill(`rgba(${c},${0.28 * a})`); ink(c, 0.9 * a, 1.1); } };
  /** 从左往右的大风。lift(x, y) 让风绕着东西走 */
  const gust = (now, a, lift = (x, y) => y) => { for (let n = 0; n < 34; n++) { const [q, w, e] = RND[n], y = -30 + (n / 34) * 246, x = L - 160 + mod(q * 1400 + now * (150 + w * 90), 1400), len = 90 + e * 120, pts = []; for (let d = 0; d <= len; d += 8) pts.push([x + d, lift(x + d, y + Math.sin((x + d) * 0.02 + n) * 5)]); path(pts); ink(n % 4 ? PALE : LAMP, a * (0.35 + 0.35 * w), n % 3 ? 0.8 : 1.4); if (n % 3 === 0) { const [ex, ey] = pts.at(-1); g.beginPath(); for (let t = 0; t < 5; t += 0.3) g.lineTo(ex + Math.sin(t) * (8 - t * 1.3), ey - 8 + Math.cos(t) * (8 - t * 1.3)); ink(PALE, a * 0.6, 0.9); } } };
  /** 草顶的小屋，底边中点在原点 */
  const hut = (x, y, k, c, now) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.rect(-26, -30, 52, 30); fill(WALL); ink(PALE, 0.8, 1.1); g.beginPath(); g.moveTo(-36, -27); g.quadraticCurveTo(-20, -54, 0, -57); g.quadraticCurveTo(20, -54, 36, -27); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.9, 1.2); for (let n = -5; n <= 5; n++) seg(n * 2.4, -55, n * 6.2, -28, PALE, 0.3, 0.6); g.beginPath(); g.rect(-6, -21, 12, 21); fill(`rgba(${c},${0.75 + 0.1 * Math.sin(now * 1.7)})`); ink(c, 0.9, 1); });
  const tuft = (x, y, k) => { for (const e of [-1, -0.4, 0.3, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 2 * k, y - 6 * k, x + e * 6 * k, y - 10 * k); ink(LEAF, 0.7, 0.9); } };

  // ── 四句「两头」共用：中间一道分界，左边这一世，右边死后 ──
  const divide = (now) => { for (let n = 0; n < 34; n++) seg(200, -60 + n * 10, 200, -55 + n * 10, LAMP, 0.35 + 0.25 * Math.sin(now * 1.2 - n * 0.5), 1.1); glow(200, 130, 26, 190, LAMP, 0.16); };
  const halves = (now, { good, far }) => {
    sky(0.9);
    // 右边：另一处，天色不同
    { const q = g.createLinearGradient(200, 0, 420, 0), c = good ? '96,82,60' : '84,34,44'; q.addColorStop(0, `rgba(${c},0.35)`); q.addColorStop(1, `rgba(${c},${far ? 0.85 : 0.6})`); g.fillStyle = q; g.fillRect(200, -400, R - 200, 1100); }
    // 左边：这一世的地面和房子
    hills(196, L, 200, 0.8); g.fillStyle = LAND; g.fillRect(L, 196, 200 - L, 500); for (let n = 1; n < 6; n++) seg(L, 196 + n * n * 3, 200, 196 + n * n * 3, PALE, 0.2 - n * 0.025, 0.6);
    hut(46, 196, 0.8, ORA, now); for (const [x, k] of [[-60, 0.7], [-170, 0.9], [-280, 0.6]]) hut(x, 196, k, ORA, now + x); for (let n = 0; n < 16; n++) tuft(L + 8 + n * 38 + RND[n][0] * 16, 214 + RND[n][1] * 46, 0.6 + RND[n][2] * 0.5);
  };
  const both = ({ good, far }) => ({ s, now }) => {
    halves(now, { good, far });
    const slope = far ? (good ? -86 : 46) : 0, Y = (x) => 196 + slope * ease((x - 200) / 150), c = good ? GOLD : RED;
    const pts = []; for (let x = 200; x <= R; x += 8) pts.push([x, Y(x)]); path(pts); g.lineTo(R, 700); g.lineTo(200, 700); g.closePath(); fill(good ? 'rgba(52,46,40,0.9)' : 'rgba(40,18,30,0.92)'); path(pts); ink(c, 0.85, 1.3); for (let n = 1; n < 5; n++) { path(pts.map(([x, y]) => [x, y + n * n * 3.4])); ink(c, 0.22 - n * 0.04, 0.6); }
    seg(L, 196, 200, 196, PALE, 0.7, 1.1); divide(now);
    const x = lerp(86, 318, ease(s / 5.2)), over = ramp(x, 200, 300), hop = good ? Math.abs(Math.sin(now * 3)) * 6 : 0, y = Y(x) - (good ? 28 : 17) - hop;
    if (far) glow(x, Y(x) - 10, 120, 90, c, 0.45 * over);
    // 他做过的事留在身后的路上：脏的是一摊摊污迹，清净的是一朵朵小亮光；他回头看得见
    for (let n = 0; n < 9; n++) { const px = 76 + n * 27; if (px > x - 16) break; const py = Y(px) + 7, on = ramp(x, px + 14, px + 40); if (Math.abs(px - 200) < 6) continue;
      seg(x, y, px, py, c, 0.2 * on, 0.7);
      if (good) { for (let m = 0; m < 6; m++) { const t = (m / 6) * TAU; ell(px + Math.cos(t) * 4.4, py + Math.sin(t) * 2.2, 2.6, 1.5); fill(`rgba(255,232,176,${0.75 * on})`); } light(px, py, 1.7, GOLD, on); } else { for (let m = 0; m < 5; m++) { const [a, b, e] = RND[n * 5 + m]; ell(px + (a - 0.5) * 17, py + (b - 0.5) * 7, 3 + e * 5, 1.6 + e * 2); fill(`rgba(150,56,50,${0.85 * on})`); } ell(px, py, 9, 3.4); ink(RED, 0.7 * on, 0.9); } }
    if (x > 206) ring(200, 196 - (good ? 28 : 17), 8, LAMP, 0.8, 1.2); // 死的时候留下的一圈
    if (!good && far) flames(x, y, 7, lerp(11, 25, over), 1, now);
    if (!good && !far) for (let n = 0; n < 5; n++) { const q = mod(now * 0.35 + n / 5, 1); seg(x - 8 + n * 4, y + 6 + q * 12, x - 8 + n * 4, y + 10 + q * 12, LAMP, 0.7 * (1 - q), 1); } // 往下坠
    if (good) { const m = far ? lerp(16, 38, over) : 18; for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + now * 0.1; seg(x + Math.cos(t) * 11, y + Math.sin(t) * 11, x + Math.cos(t) * (m + (n % 2) * 5), y + Math.sin(t) * (m + (n % 2) * 5), GOLD, 0.75, 1); } }
    mind(x, y, good ? lerp(6, far ? 9 : 6.5, over) : lerp(5.4, 4.6, over), now, good ? { gold: 1 } : { red: far ? 0.9 : 0.45, a: far ? 1 : 0.8 });
  };

  /** 背出来的经文：从 (x, y) 往上飘的一行行短线，不写字 */
  const verses = (x, y, rows, s, now, c) => { for (let n = 0; n < rows; n++) { const on = ramp(s, 0.2 + n * 0.32, 1.3 + n * 0.32), yy = y - 34 - n * 15, w = 150 - (n % 3) * 16; if (on <= 0) continue; for (let m = 0, q = -w; q < w; m++) { const d = 7 + RND[(n * 17 + m) % 300][0] * 17; if ((q + w) / (2 * w) < on) seg(x + q, yy + Math.sin(q * 0.03 + now * 1.1 + n) * 2, x + Math.min(w, q + d), yy + Math.sin((q + d) * 0.03 + now * 1.1 + n) * 2, c, 0.85 - n * 0.035, 1.7); q += d + 6; } } };

  return {
    lead({ s, now }) {
      sky(1); hills(262, L, R, 0.5); ground(264);
      const Y = (d) => 138 + Math.sin(now * 0.9 - d * 0.017) * 20, X = 282, D = 20 + 700 * ramp(s, 0.2, 5.4);
      glow(X, Y(0), 110, 90, LAMP, 0.3);
      for (let k = -5; k <= 5; k++) { const pts = []; for (let d = 0; d <= D; d += 9) pts.push([X - d, Y(d) + k * 17 * (1 - Math.exp(-d / 95))]); path(pts); ink(k ? PALE : LAMP, k ? 0.42 : 0.8, k ? 0.8 : 1.3); }
      // 从这点光里出来的一件件事，都跟在后面
      for (let n = 0; n < 90; n++) { const [q, w] = RND[n], k = (n % 11) - 5, d = 22 + q * 690; if (d > D) continue; light(X - d, Y(d) + k * 17 * (1 - Math.exp(-d / 95)), 1.5 + w * 1.9, LAMP, 0.85); }
      mind(X, Y(0), 10, now); ring(X, Y(0), 17 + Math.sin(now * 1.6), LAMP, 0.7, 1);
    },
    cart({ now }) {
      const v = 30, y = 216, w = 108, r = 42;
      sky(0.8); hills(y - 2, L, R, 0.9); ground(y);
      for (let n = 0; n < 24; n++) tuft(L + mod(n * 54 + RND[n][0] * 30 - now * v, R - L), y + 30 + RND[n][1] * 26, 0.8 + RND[n][2] * 0.5);
      // 牛的脚印一直排到车轮底下；轮子压过去，只剩一条红的车辙
      const X0 = L + mod(-now * v, 26); for (let x = X0; x < 300; x += 26) { const m = Math.round((x + now * v) / 26) % 2; for (const e of [-2.4, 2.4]) { ell(x + e, y + 9 + m * 5, 2, 3.4, 0.25 * Math.sign(e)); fill(`rgba(${LAMP},${x < w ? 0.25 : 1})`); } }
      g.beginPath(); g.rect(L, y + 5, w - L, 12); fill(`rgba(${RED},0.32)`); seg(L, y + 5, w, y + 5, RED, 0.9, 1.3); seg(L, y + 17, w, y + 17, RED, 0.9, 1.3);
      seg(66, y - 58, 312, y - 62, GOLD, 0.95, 2.6); ox(262, y + 6, 1.18, now * 3); seg(296, y - 66, 316, y - 44, GOLD, 1, 3);
      g.beginPath(); g.rect(44, y - 66, 128, 12); fill('#22304f'); ink(PALE, 0.95, 1.3); for (let n = 0; n < 7; n++) seg(50 + n * 19.3, y - 66, 48 + n * 20, y - 92, PALE, 0.9, 1.5); seg(46, y - 92, 170, y - 92, PALE, 0.95, 1.8); seg(47, y - 79, 170, y - 79, PALE, 0.6, 1);
      glow(w, y - r + 14, 72, 72, RED, 0.4); ell(w, y - r + 14, r, r); fill('rgba(18,26,50,0.75)'); spokes(w, y - r + 14, r, (now * v) / r, RED, 1);
    },
    shadow({ now }) {
      const v = 24, y = 196, x = 226, b = Math.abs(Math.sin(now * 2.4)) * 3;
      sky(1); moon(338, 52, 1); hills(y, L, R, 0.8); ground(y);
      for (let n = 0; n < 40; n++) { const u = RND[n][1], yy = y + 8 + u * 74; tuft(L + mod(RND[n][0] * 1240 - now * v * (0.6 + u), R - L), yy, 0.5 + u * 0.8); }
      // 影子：从脚下往后拖，人动它也动
      const cy = 206 - b, foot = 221;
      glow(x, cy, 95, 80, GOLD, 0.32);
      // 从脚下拖出去的长影子，跟着一起动
      at(x, foot, 2.86, () => { g.beginPath(); g.moveTo(-6, -4); g.bezierCurveTo(30, -15, 84, -15, 118 - b * 2, -8); g.bezierCurveTo(132 - b * 2, -4, 132 - b * 2, 6, 118 - b * 2, 9); g.bezierCurveTo(84, 14, 30, 11, -6, 5); g.closePath(); const q = g.createLinearGradient(0, 0, 130, 0); q.addColorStop(0, 'rgba(3,5,12,0.98)'); q.addColorStop(1, 'rgba(3,5,12,0.75)'); g.fillStyle = q; g.fill(); ink(GOLD, 0.35, 0.8); });
      mind(x, cy, 14, now, { gold: 1 }); ring(x, cy, 21, GOLD, 0.5, 1);
    },

    grudge({ s, now, p }) {
      sky(0.8); hills(250, L, R, 0.5); ground(252);
      const X = 200, Y = 142, held = p.wrap * (1 - p.free), hear = p.hear;
      // 四个角：骂、打、打败、抢
      const four = [[70, 66], [330, 66], [66, 210], [334, 210]];
      four.forEach(([x, y], n) => dim(cl(hear * 4 - n * 0.75) * (1 - p.free), () => {
        g.save(); g.translate(x, y); g.scale(1.4, 1.4); g.translate(-x, -y);
        const e = x < 200 ? 1 : -1, a = Math.atan2(Y - y, X - x);
        if (n === 0) for (let m = 0; m < 9; m++) { const t = mod(now * 0.35 + m / 9, 1), q = 11 + t * 30, b = a + (RND[m][0] - 0.5) * 1.1, u = x + Math.cos(b) * q, v = y + Math.sin(b) * q, r = b + (RND[m][1] - 0.5) * 1.6; path([[u, v], [u + Math.cos(r) * (3 + 4 * RND[m][2]), v + Math.sin(r) * (3 + 4 * RND[m][2])]]); ink(RED, 0.4 + 0.6 * Math.sin(Math.PI * t), 1.7); } // 骂出来的碎话
        if (n === 1) for (let m = -1; m <= 1; m++) { const q = 14 + 7 * Math.abs(Math.sin(now * 4)); path([[x + Math.cos(a + m * 0.5) * q, y + Math.sin(a + m * 0.5) * q], [x + Math.cos(a + m * 0.32) * (q + 20), y + Math.sin(a + m * 0.32) * (q + 20)]]); ink(RED, 1, 2.4); }
        if (n === 2) { ell(x + 4, y + 22, 13, 4); ink(LAMP, 0.8, 1.2); light(x + 4, y + 18, 3, LAMP, 0.7); for (const m of [-6, 4, 14]) seg(x + m, y + 3, x + m, y + 11, RED, 0.9, 1.6); }
        if (n === 3) { bale(x + 22, y + 12, 22, 18, 1); seg(x + 4, y, x + 14, y - 1, RED, 1, 1.8); for (const m of [0, 6]) seg(x - 26 - m, y - 4 + m, x - 12 - m, y - 4 + m, LAMP, 0.5, 1); }
        light(x, y, 5, RED, 1); g.restore();
        const q = curve(x + Math.cos(a) * 9, y + Math.sin(a) * 9, (x + X) / 2, (y + Y) / 2 - e * 18, X - Math.cos(a) * 14, Y - Math.sin(a) * 14); path(part(q, ramp(hear, 0.1, 1))); ink(RED, 0.8, 1.6);
      }));
      // 一圈一圈捆在自己身上
      if (p.wrap > 0.01) { glow(X, Y, 80, 80, RED, 0.4 * held); for (let n = 0; n < 15; n++) { const on = cl(p.wrap * 15 - n); if (on <= 0) continue; const f = ease(p.free * 1.5 - RND[n][0] * 0.45), r = lerp(17 + n * 1.5, 18 + n, f), x = lerp(X, 130 + RND[n][3] * 140, f), y = lerp(Y, 264 + RND[n][1] * 12, f * f); const ry = lerp(r * (0.75 + 0.3 * RND[n][1]), 4, f), a0 = RND[n][2] * TAU, W = 1 - f, V = []; for (let q = 0; q <= 40; q++) { const o = a0 + (q / 40) * TAU * lerp(on, 0.86, f), z = 1 + W * (0.34 * Math.sin(o * 2 + n * 1.7) + 0.3 * Math.sin(o * 3 - n * 2.3) + 0.16 * Math.sin(o * 5 + n)); V.push([x + Math.cos(o) * r * z + W * (RND[n][0] - 0.5) * 14, y + Math.sin(o) * ry * z + W * (RND[n][3] - 0.5) * 12]); } path(V); ink(RED, lerp(0.95, 0.6, f), lerp(1.9, 1.5, f)); } }
      if (p.free > 0.3) for (let n = 0; n < 4; n++) { const q = mod(now * 0.12 + n / 4, 1); ring(X, Y, 20 + q * 90, GOLD, 0.6 * Math.sin(Math.PI * q) * p.free, 1.1); }
      glow(X, Y, 120, 100, GOLD, 0.35 * p.free); mind(X, Y, lerp(8, 10.5, p.free), now, { red: 0.35 * hear * (1 - p.free) + 0.55 * held, gold: p.free });
    },

    feud({ s, now, p }) {
      sky(0.8); hills(238, L, R, 0.7); ground(240);
      const y = 140, A = [104, y], B = [296, y], turn = ramp(p.calm, 0, 0.4), rest = p.calm * ramp(s, 3.4, 6.4), war = p.war * (p.calm > 0 ? 1 : ramp(s, 0, 6.5) * 0.7 + 0.3);
      const hot = [war * (1 - rest), war * (1 - turn)];
      [A, B].forEach(([x], n) => { glow(x, y, 100, 96, RED, 0.55 * hot[n]); flames(x, y, 13, 10 + 34 * hot[n], hot[n], now + n); });
      // 你来我往：扔过去一团，对面的火就大一圈
      for (let n = 0; n < 16; n++) { const d = n % 2, t = mod(now * 0.42 + n / 16, 1), stop = d ? 1 : lerp(1, 0.78, turn), q = Math.min(t, stop), [x0, x1] = d ? [B[0], A[0]] : [A[0], B[0]], a = hot[d] * Math.sin(Math.PI * cl(t / stop)); if (a <= 0.02) continue; const x = lerp(x0, x1, q), yy = y - (d ? -1 : 1) * Math.sin(Math.PI * q) * (34 + (n % 4) * 9); light(x, yy, 3, RED, a); const dx = d ? 1 : -1; for (let m = 1; m < 4; m++) seg(x + dx * m * 6, yy, x + dx * (m * 6 + 4), yy, RED, a * (0.8 - m * 0.2), 1.6); }
      // 不还手的那一个：一圈圈金光往外，碰到的火都灭了
      if (turn > 0) { glow(B[0], y, 130, 110, GOLD, 0.35 * turn); for (let n = 0; n < 6; n++) { const q = mod(now * 0.13 + n / 6, 1); ring(B[0], y, 16 + q * lerp(50, 200, p.calm * ramp(s, 1, 6)), GOLD, 0.75 * Math.sin(Math.PI * q) * turn, 1.2); } }
      if (rest > 0) glow(A[0], y, 110, 100, GOLD, 0.3 * rest);
      mind(...A, 8.5, now, { red: 1 - rest, gold: rest }); mind(...B, 8.5, now, { red: 1 - turn, gold: turn });
    },

    mortal({ now, p }) {
      sky(1); hills(130, L, R, 0.8); ground(132);
      // 周围的人一个一个熄掉，只剩一圈
      for (const [x, y, r, t] of CROWD) { const out = ramp(p.end * 1.25 - t, 0, 0.22); ell(x, y + r + 5, r * 2.1, r * 0.6); fill('rgba(4,7,16,0.8)'); ink(PALE, 0.3, 0.6); light(x, y, r * 1.35, LAMP, 1 - out); ring(x, y, r + 1.4, PALE, 0.6 * out, 0.9); if (out > 0.02 && out < 0.98) for (let m = 1; m < 5; m++) { ell(x + Math.sin(now * 2 + m) * 2, y - m * 6 * out, 1, 1); fill(`rgba(${LAMP},${1 - out})`); } }
      const q = 1 - p.quiet, dx = lerp(30, 44, q), e = [[200 - dx, 203, 9.6], [200 + dx * 0.8, 184, 6.2]], y = 194;
      glow(200, y, 110, 66, RED, 0.5 * q); glow(200, y, 110, 66, GOLD, 0.45 * p.quiet);
      e.forEach(([x, y, r], n) => { const d = n ? -1 : 1; for (let m = 0; m < 3; m++) { const k = mod(now * 0.9 + m / 3 + n * 0.17, 1); const b = (d > 0 ? 0 : Math.PI) - 0.28 + (m - 1) * 0.5, u = x + Math.cos(b) * (16 + k * 16), v = y + Math.sin(b) * (16 + k * 16); seg(u, v, u + Math.cos(b) * 6, v + Math.sin(b) * 6, '255,150,120', q * (1 - k * 0.7), 2); } flames(x, y, r + 3, 13, q, now + n); mind(x, y, r, now, { red: q * 0.8, gold: p.quiet }); });
    },

    sense({ s, now, p }) {
      sky(0.8); hills(262, L, R, 0.5); ground(264);
      const X = 200, Y = 152, bad = p.pull, good = p.hold, tw = bad * Math.sin(now * 1.7) * 7;
      // 四样可爱的东西：花、鼓声、堆满的食物、软布
      const spot = [[78, 84], [322, 84], [78, 222], [322, 222]], see = lerp(1, 0.6, good);
      for (const [x, y] of spot) glow(x, y - 10, 60, 50, ORA, 0.3 * bad);
      spot.forEach(([x, y], n) => { if (bad <= 0.01) return; const k = ramp(s, n * 0.5, n * 0.5 + 1.6) * bad, w = Math.sin(now * 2 + n) * 9; path(part(curve(X + tw, Y, (X + x) / 2 + w, (Y + y) / 2 + w, x + (x < 200 ? 26 : -26), y - 6), k)); ink(RED, 0.95, 2); });
      dim(see, () => {
        at(...spot[0], 0, () => { seg(0, 4, 0, 36, LEAF, 0.9, 1.6); for (let r = 0; r < 2; r++) for (let n = 0; n < 9; n++) at(0, 0, (n / 9) * TAU + r * 0.35, () => { ell(0, r ? -8 : -14, r ? 4 : 5.4, r ? 8 : 12); fill(r ? '#8a5a58' : '#5b3f52'); ink('255,190,160', 0.95, 1); }); ell(0, 0, 4.6, 4.6); fill(`rgba(${GOLD},1)`); });
        at(...spot[1], 0, () => { g.beginPath(); g.moveTo(-22, -13); g.quadraticCurveTo(0, -24, 22, -13); g.lineTo(22, 13); g.quadraticCurveTo(0, 24, -22, 13); g.closePath(); fill('#5a3a34'); ink(ORA, 1, 1.3); for (const e of [-1, 1]) { ell(e * 22, 0, 6, 13); fill('#c9b48c'); ink(GOLD, 1, 1.2); } for (let n = -3; n < 3; n++) path([[n * 6, -18], [n * 6 + 3, 18], [n * 6 + 6, -18]]), ink(GOLD, 0.7, 0.9); for (let n = 0; n < 3; n++) { const t = mod(now * 0.6 + n / 3, 1); for (const e of [-1, 1]) { g.beginPath(); g.arc(e * 22, 0, 12 + t * 18, e > 0 ? -0.7 : Math.PI - 0.7, e > 0 ? 0.7 : Math.PI + 0.7); ink(ORA, 0.8 * (1 - t) * (1 - good * 0.6), 1.2); } } });
        at(...spot[2], 0, () => { const rows = good > 0.5 ? 1 : 4; for (let r = 0; r < rows; r++) for (let n = 0; n < 5 - r; n++) { ell((n - (4 - r) / 2) * 11, -11 - r * 9, 6, 5.6); fill(['#b8743c', '#a34f3a', '#c79a4a'][(n + r) % 3]); ink('255,214,160', 0.95, 0.9); } g.beginPath(); g.moveTo(-33, -8); g.quadraticCurveTo(-24, 15, 0, 15); g.quadraticCurveTo(24, 15, 33, -8); g.closePath(); fill('#22304f'); ink(GOLD, 1, 1.4); seg(-33, -8, 33, -8, GOLD, 1, 1.4); });
        at(...spot[3], 0, () => { for (let r = 0; r < 3; r++) { const y = 10 - r * 11; g.beginPath(); g.moveTo(-28 + r * 2, y - 5); g.quadraticCurveTo(0, y - 9, 28 - r * 2, y - 5); g.quadraticCurveTo(33 - r * 2, y, 28 - r * 2, y + 5); g.quadraticCurveTo(0, y + 2, -28 + r * 2, y + 5); g.closePath(); fill(['#6b3b4d', '#7d4b3b', '#5a4574'][r]); ink('255,200,180', 0.95, 1.1); for (let n = -3; n <= 3; n++) { ell(n * 7, y - 1.5, 1.2, 1.2); fill(`rgba(${GOLD},0.9)`); } } });
      });
      glow(X, Y, 90, 80, GOLD, 0.45 * good); for (const [n, r] of [18, 26, 34].entries()) ring(X, Y, r, GOLD, 0.8 * ramp(good, n * 0.2, 0.5 + n * 0.2), 1.6 - n * 0.3);
      mind(X + tw, Y + Math.cos(now * 1.3) * 4 * bad, lerp(8, 5.5, bad) + good * 2, now, { red: 0.5 * bad, gold: good });
    },
    tree({ s, now }) {
      sky(0.6); hills(224, L, R, 0.7); ground(226); gust(now, 1);
      const fall = ramp(s, 1.6, 4.4), a = 0.12 + 0.05 * Math.sin(now * 5) * (1 - fall) + 1.3 * fall * fall, X = 142, Y = 227;
      ell(X, Y + 3, 24, 6); fill('#0a1022'); ink(PALE, 0.6, 1);
      at(X, Y - 2 * fall, a, () => {
        for (const [x, c] of [[-17, 9], [-8, 14], [6, 15], [15, 10]]) { g.beginPath(); g.moveTo(0, -4); g.quadraticCurveTo(x * 0.3, c * 0.8, x, c); ink(ORA, 0.85, 1.5); }
        g.beginPath(); g.moveTo(-3.4, 0); g.quadraticCurveTo(-5, -70, 6, -142); g.quadraticCurveTo(1, -70, 3.4, 0); g.closePath(); fill('#33426b'); ink(LAMP, 1, 1.3);
        TWIGS.forEach(([y, x, up], n) => { const bx = -2 + (-y / 135) * 6; g.beginPath(); g.moveTo(bx, y); g.quadraticCurveTo(x * 0.5 + 4, y + up * 0.3, x + 6, y + up); ink(LAMP, 0.95, 1.3); for (let m = 0; m < 5; m++) { const k = 0.4 + m * 0.15; at(lerp(bx, x + 6, k), y + up * k * k, m * 1.4 + Math.sin(now * 6 + n + m) * 0.3, () => { ell(5, 0, 6, 2.6); fill('#3f6a62'); ink(LEAF, 1, 0.9); }); } });
      });
      for (let n = 0; n < 16; n++) { const t = mod(now * 0.32 + n / 16, 1), [q] = RND[n + 40]; at(170 + t * 520, 110 + q * 90 + Math.sin(t * 9 + n) * 14, now * 4 + n, () => { ell(0, 0, 5, 2.2); fill('#3f6a62'); ink(LEAF, 0.9, 0.8); }); }
    },
    rock({ now }) {
      const ridge = [[18, 232], [48, 176], [74, 160], [98, 112], [126, 104], [160, 62], [192, 46], [214, 58], [238, 92], [268, 104], [296, 146], [330, 172], [384, 232]];
      const H = (x) => { for (let n = 1; n < ridge.length; n++) if (x <= ridge[n][0] && x >= ridge[n - 1][0]) return lerp(ridge[n - 1][1], ridge[n][1], (x - ridge[n - 1][0]) / (ridge[n][0] - ridge[n - 1][0])); return 232; };
      const smooth = (x) => (H(x - 24) + H(x - 12) + H(x) + H(x + 12) + H(x + 24)) / 5; // 风绕着山走，不穿过去
      sky(0.6); hills(230, L, R, 0.6); ground(232);
      path(ridge); g.closePath(); fill('#1d2947'); path(ridge); ink(LAMP, 1, 1.8);
      g.save(); path(ridge); g.closePath(); g.clip();
      const face = [[[192, 46], [176, 110], [196, 168], [180, 232]], [[126, 104], [134, 150], [112, 190], [118, 232]], [[238, 92], [230, 140], [252, 184], [244, 232]], [[296, 146], [288, 186], [306, 232]], [[74, 160], [82, 196], [70, 232]]];
      path([[192, 46], [176, 110], [196, 168], [180, 232], [400, 232], [400, 40]]); g.closePath(); fill('rgba(9,14,30,0.5)');
      for (let n = 0; n < 60; n++) { const [q, w, e] = RND[n + 60], x = 30 + q * 340, y = 60 + w * 170; path([[x, y], [x + 9 + e * 14, y + 5 + e * 5], [x + 13 + e * 16, y + 13]]); ink(PALE, 0.32, 0.8); }
      for (const f of face) { path(f); ink(PALE, 0.8, 1.2); for (let n = 1; n < f.length; n++) for (let m = 0; m < 8; m++) { const k = m / 8, x = lerp(f[n - 1][0], f[n][0], k), y = lerp(f[n - 1][1], f[n][1], k); seg(x, y, x + 13, y + 9, PALE, 0.32, 0.7); } }
      g.restore();
      gust(now, 1, (x, y) => { const top = smooth(x) - 9; return y > top ? top - (y - top) * 0.09 : y; });
      glow(200, 214, 80, 50, GOLD, 0.45); mind(200, 214, 7.5, now, { gold: 1 }); for (const r of [14, 20]) ring(200, 214, r, GOLD, 0.6, 1);
    },

    robe({ s, now, p }) {
      sky(0.9); hills(252, L, R, 0.6); ground(254);
      const x0 = 104, x1 = 296, top = 58, bot = 226, X = lerp(44, 200, p.in), Y = 146, inn = ramp(p.in, 0.55, 1), sway = (k, x) => Math.sin(now * 1.1 + x * 0.02) * 4 * k, dirt = 1 - p.clean;
      for (const x of [40, 360]) seg(x, top - 14, x, 256, PALE, 0.9, 3); g.beginPath(); g.moveTo(40, top - 8); g.quadraticCurveTo(200, top + 8, 360, top - 8); ink(PALE, 0.9, 1.4);
      const clots = (a) => { for (let n = 0; n < 13; n++) { const [q, w, e] = RND[n + 130], t = q * TAU + now * 0.25, d = 11 + w * 17, go = ease(p.clean * 1.6 - e * 0.6), x = X + Math.cos(t) * d + go * (q - 0.5) * 130, y = lerp(Y + Math.sin(t) * d, 262 + w * 16, go); ell(x, y, 4 + e * 4.5, 3.4 + q * 3.4, q * 3); fill(`rgba(112,34,36,${0.95 * lerp(a, 0.9, go)})`); glow(x, y, 13, 11, '70,14,18', 0.8 * lerp(a, 0.7, go)); } };
      const me = () => { glow(X, Y, 70, 70, RED, 0.45 * dirt); mind(X, Y, 8.5, now, { red: 0.6 * dirt, gold: p.clean }); };
      if (inn < 0.5) { me(); clots(1); }
      const edge = []; for (let x = x0; x <= x1; x += 6) edge.push([x + sway(1, x), bot + Math.sin(x * 0.07 + now * 1.2) * 3]);
      path([[x0, top - 3], [200, top + 1], [x1, top - 3], ...edge.reverse()]); g.closePath(); fill('#8a5f2b'); ink('244,196,112', 1, 1.8);
      g.save(); g.clip();
      for (let n = 1; n < 7; n++) { const x = x0 + (n * (x1 - x0)) / 7; seg(x, top - 6, x + sway(1, x), bot + 6, '250,206,128', 0.75, 1.2); seg(x + 3, top - 6, x + 3 + sway(1, x), bot + 6, '60,38,16', 0.6, 0.8); for (const m of [0.3, 0.66]) { const y = lerp(top, bot, m + (n % 2) * 0.09); seg(x - 27, y, x, y, '250,206,128', 0.7, 1.1); } }
      seg(x0, bot - 9, x1, bot - 9, '250,206,128', 0.7, 1.1);
      for (let n = 0; n < 12; n++) { const x = x0 + 8 + n * 16; g.beginPath(); g.moveTo(x, top); g.quadraticCurveTo(x + 5, 140, x + sway(1, x), bot); ink('48,30,14', 0.35, 2.4); }
      // 里面是什么，隔着衣服照样透出来
      glow(X, Y, 100, 100, '96,20,24', 0.95 * inn * dirt); glow(X, Y, 190, 160, GOLD, 0.85 * inn * p.clean);
      g.restore();
      if (inn >= 0.5) { me(); clots(0.55); } if (p.clean > 0.4) for (const r of [18, 27]) ring(X, Y, r, '255,236,190', 0.8 * p.clean, 1.2);
    },

    heart({ s, now, p }) {
      sky(0.9); hills(246, L, R, 0.7); ground(248);
      const X = 188, Y = 142, RR = 102, near = p.into;
      // 一段锯开的树干：断面朝着我们
      path([[X - 2, Y - RR + 1], [R, Y - RR + 9], [R, Y + RR - 3], [X + 4, Y + RR - 1]]); g.closePath(); fill('#1c2644'); ink(PALE, 0.7, 1.2); for (let n = 0; n < 13; n++) { const y = Y - RR + 14 + n * 14.6; g.beginPath(); g.moveTo(X + 60, y); g.bezierCurveTo(X + 220, y + 7, X + 420, y - 6, R, y + 3); ink(PALE, 0.3, 0.9); }
      const wob = (r, k) => { g.beginPath(); for (let n = 0; n <= 72; n++) { const t = (n / 72) * TAU; g.lineTo(X + Math.cos(t) * (r + Math.sin(t * 3 + 1) * k + Math.sin(t * 7) * k * 0.6), Y + Math.sin(t) * (r + Math.sin(t * 3 + 1) * k + Math.sin(t * 7) * k * 0.6)); } g.closePath(); };
      wob(RR, 2.6); fill('#2a2028'); ink('198,150,116', 1, 2); for (let n = 0; n < 60; n++) { const t = (n / 60) * TAU; seg(X + Math.cos(t) * 92, Y + Math.sin(t) * 92, X + Math.cos(t + 0.04) * 100, Y + Math.sin(t + 0.04) * 100, '198,150,116', 0.6, 1.2); }
      wob(90, 2.2); fill('#4b4a5e'); ink(PALE, 0.9, 1.3); for (const r of [82, 73, 65, 56, 48, 41]) { wob(r, r * 0.022); ink(PALE, 0.4, 0.9); }
      wob(33, 1); fill('#6d5128'); ink(GOLD, 0.65 + 0.35 * near, 2); for (const r of [25, 17, 9]) { wob(r, 0.5); ink(GOLD, 0.5 + 0.4 * near, 1); } for (let n = 0; n < 5; n++) { const t = n * 1.32 + 0.4; seg(X + Math.cos(t) * 40, Y + Math.sin(t) * 40, X + Math.cos(t) * 84, Y + Math.sin(t) * 84, PALE, 0.3, 0.8); }
      glow(X, Y, 120, 120, GOLD, 0.65 * ramp(near, 0.5, 1)); if (near > 0.6) for (let n = 0; n < 3; n++) { const q = mod(now * 0.14 + n / 3, 1); ring(X, Y, 34 + q * 60, GOLD, 0.7 * Math.sin(Math.PI * q) * near, 1.2); }
      // 外面那点光抱着一堆剥下来的树皮，绕着树转，就是不往中间去
      const t = 2.5 + Math.sin(now * 0.35) * 0.35, ox0 = X + Math.cos(t) * 128, oy = Y + Math.sin(t) * 118 - 20, x = lerp(ox0, X, ease(near)), y = lerp(oy, Y, ease(near));
      for (let n = 0; n < 11; n++) { const [q, w, e] = RND[n + 200], on = cl(p.on * 11 - n), drop = ease(near * 1.7 - w * 0.4), a = (n / 11) * TAU + now * 0.3, d = lerp(74, 17 + e * 7, on), cx = lerp(ox0 + Math.cos(a) * d, 20 + n * 15 + q * 14, drop), cy = lerp(oy + Math.sin(a) * d, 256 + w * 18, drop); dim(on, () => { if (drop < 0.3) seg(ox0, oy, cx, cy, RED, 0.6 * (1 - drop * 3), 1); at(cx, cy, a * (1 - drop) + q, () => { path([[-8, -3], [-2, -4.6], [8, -2.4], [7, 3], [-3, 4], [-8, 2]]); g.closePath(); fill('#4a332c'); ink('218,166,128', 1, 1.1); seg(-5, 0, 5, 0.4, '218,166,128', 0.7, 0.8); }); }); }
      mind(x, y, lerp(7, 10, near), now, { red: 0.35 * p.on * (1 - near), gold: near });
    },

    roof({ now, p }) {
      const eave = 146, apex = 58, half = 122, floor = 232, top = (x) => (Math.abs(x - 200) < half ? apex + (Math.abs(x - 200) / half) * (eave - apex) : null);
      sky(0.4); hills(230, L, R, 0.7); ground(floor);
      const HOLES = [[132, 13], [186, 10], [252, 14]], open = 1 - p.seal, inHole = (x) => HOLES.some(([h, w]) => Math.abs(x - h) < w * open);
      const drop = (x, y, len, c, a, w) => seg(x, y, x - len * 0.05, y + len, c, a, w);
      // 外面的雨
      for (let n = 0; n < 230; n++) { const [q, w, e] = RND[n], x = L + ((n + q) / 230) * (R - L), end = top(x) === null ? floor + 30 * e : top(x) - 8, y = -90 + mod(w * 340 + now * 260, 350); if (y + 16 < end) drop(x, y, 15, LAMP, 0.6, 1); }
      // 屋里（剖开看）
      path([[94, 164], [200, 84], [306, 164], [306, floor], [94, floor]]); g.closePath(); fill('#0f1830'); const wet = p.wet * open;
      const X = 200, Y = 198; glow(X, Y, 120, 80, RED, 0.6 * p.lust); glow(X, Y, 130, 90, GOLD, 0.55 * p.seal);
      for (const [h, w] of HOLES) { const y0 = top(h); for (let n = 0; n < 9; n++) { const x = h + ((n - 4) / 4.5) * w * open, y = y0 + mod(RND[Math.round(h) + n][0] * 170 + now * 190, floor - y0 - 10); if (wet > 0.02) { drop(x, y, 13, LAMP, wet * (1 - p.lust), 1.7); drop(x, y, 15, RED, wet * p.lust, 2.2); } }
        ell(h, floor - 1, 24 * wet, 4.4 * wet); fill(`rgba(${p.lust > 0.5 ? '150,56,50' : '70,104,160'},${0.9 * wet})`); ink(p.lust > 0.5 ? RED : LAMP, 0.95 * wet, 1.1); for (let n = 0; n < 2; n++) { const t = mod(now * 0.9 + n / 2, 1); ell(h, floor - 1, 24 * t * wet, 4.4 * t * wet); ink(p.lust > 0.5 ? RED : LAMP, wet * (1 - t), 0.9); } }
      for (const x of [94, 306]) { g.beginPath(); g.rect(x - 5, 156, 10, floor - 156); fill('#2a3658'); ink(PALE, 0.95, 1.2); for (let y = 164; y < floor; y += 9) seg(x - 5, y, x + 5, y, PALE, 0.4, 0.7); } seg(94, 164, 306, 164, PALE, 0.55, 2);
      for (const e of [-1, 1]) { seg(200, apex + 4, 200 + e * half, eave + 4, PALE, 0.85, 1.8); seg(200, apex + 13, 200 + e * half, eave + 13, PALE, 0.55, 1.2); for (let n = 1; n < 13; n++) { const x = 200 + e * (n / 13) * half, y = top(x); seg(x, y + 2, x, y + 14, PALE, 0.6, 1); } }
      // 草顶：一捆一捆的草，缺的地方看得见天
      for (const e of [-1, 1]) for (let n = 0; n < 31; n++) { const x = 200 + e * (n / 30) * half, y = top(x) ?? eave, gone = HOLES.some(([h, w]) => Math.abs(x - h) < w); const k = gone ? p.seal : 1; if (k <= 0.02) continue; dim(k, () => { path([[x - 4, y - 6 - (1 - k) * 16], [x + 4, y - 6 - (1 - k) * 16], [x + 4 + e * 3, y + 15 - (1 - k) * 16], [x - 4 + e * 3, y + 15 - (1 - k) * 16]]); g.closePath(); fill(gone ? '#7a5e30' : '#4a432f'); ink('226,196,130', gone ? 1 : 0.7, 1); seg(x, y - 5 - (1 - k) * 16, x + e * 3, y + 14 - (1 - k) * 16, '226,196,130', 0.5, 0.7); }); }
      ell(200, apex - 5, 11, 5); fill('#5d5236'); ink('226,196,130', 1, 1.2);
      // 盖好了：雨顺着草顶流到檐外
      if (p.seal > 0.3) for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const t = mod(now * 0.5 + n / 9, 1), x = 200 + e * t * half, y = apex + t * (eave - apex) - 9; seg(x, y, x + e * 9, y + 6.5, LAMP, p.seal, 1.6); const q = mod(now * 0.9 + n / 9, 1); drop(200 + e * (half + 5 + (n % 3) * 3), eave + 12 + q * (floor - eave - 16), 10, LAMP, 0.9 * p.seal, 1.5); }
      mind(X, Y, 9, now, { red: p.lust, gold: p.seal }); if (p.seal > 0.4) for (const r of [16, 23]) ring(X, Y, r, GOLD, 0.6 * p.seal, 1);
    },

    grieve: both({ good: false, far: false }), joy: both({ good: true, far: false }), burn: both({ good: false, far: true }), glad: both({ good: true, far: true }),

    recite({ s, now }) {
      sky(0.9); hills(224, L, R, 0.7); ground(226); verses(200, 196, 11, s, now, LAMP);
      // 面前有一条路，一个脚印也没有
      path([[214, 236], [R, 236], [R, 262], [214, 262]]); g.closePath(); fill('rgba(74,66,56,0.6)'); seg(214, 236, R, 236, GOLD, 0.6, 1); seg(214, 262, R, 262, GOLD, 0.6, 1);
      for (let n = 0; n < 3; n++) { const t = mod(now * 0.5 + n / 3, 1); g.beginPath(); g.arc(200, 214, 14 + t * 26, -Math.PI * 0.8, -Math.PI * 0.2); ink(LAMP, 0.8 * (1 - t), 1.2); } ell(200, 246, 20, 6); ink(PALE, 0.6, 1); mind(200, 236, 8, now);
    },
    cows({ s, now }) {
      sky(1); moon(92, 66, 1); hills(168, L, R, 0.8); ground(170);
      const go = ramp(s, 3.6, 7.6), step = go > 0 && go < 1 ? now * 5 : 0.8;
      // 别人家：房子、栅栏，牛都回到那里
      hut(352, 172, 1.05, ORA, now); hut(470, 172, 0.9, ORA, now + 2); light(306, 160, 5, ORA, 1);
      for (let x = 262; x < R; x += 17) { seg(x, 176, x, 196, PALE, 0.8, 1.8); } seg(262, 181, R, 181, PALE, 0.8, 1.2); seg(262, 190, R, 190, PALE, 0.8, 1.2);
      for (let n = 0; n < 5; n++) ox(10 + n * 52 + go * 272, 220 - (n % 2) * 6, 0.54, step + n);
      for (let x = 262; x < R; x += 17) seg(x, 222, x, 246, LAMP, 0.95, 2.2); seg(262, 228, R, 228, LAMP, 0.95, 1.4); seg(262, 238, R, 238, LAMP, 0.95, 1.4);
      // 数一头，摆一颗小石子；数完了，手里只有石子
      for (let n = 0; n < 5; n++) { const on = ramp(s, 0.4 + n * 0.55, 0.8 + n * 0.55); dim(on, () => { ell(122 + n * 17, 258, 5.6, 4); fill('#5a688e'); ink(LAMP, 1, 1.2); { g.save(); g.setLineDash([2, 4]); seg(122 + n * 17, 252, 10 + n * 52 + go * 272, 222, LAMP, lerp(0.7, 0.45, go), 1); g.restore(); } }); }
      glow(92, 246, 46, 34, LAMP, 0.2); mind(92, 246, lerp(7.5, 6, go), now, { a: lerp(1, 0.75, go) });
    },
    walk({ s, now }) {
      sky(1); hills(182, L, R, 0.9); ground(184);
      const x = lerp(66, 306, ramp(s, 0.6, 6.4)), y = 184; path([[L, y + 12], [R, y + 12], [R, y + 44], [L, y + 44]]); g.closePath(); fill('rgba(74,66,56,0.6)'); seg(L, y + 12, R, y + 12, GOLD, 0.6, 1); seg(L, y + 44, R, y + 44, GOLD, 0.6, 1);
      // 走一步是一步：金色的脚印
      for (let px = -400, n = 0; px < x - 8; px += 21, n++) { ell(px, y + 23 + (n % 2) * 9, 6, 2.8); fill(`rgba(${GOLD},${px < 60 ? 0.5 : 0.95})`); }
      verses(Math.min(x, 240), y - 14, 1, s + 1, now, GOLD);
      // 贪、嗔、痴：三团红的，一团一团放在路上
      for (let n = 0; n < 3; n++) { const at0 = 118 + n * 62, k = ramp(x, at0, at0 + 34), a = -2.4 + n * 0.85, cx = lerp(x + Math.cos(a) * 25, at0 - 6, k), cy = lerp(y - 2 + Math.sin(a) * 25, y - 8, k * k); if (k < 0.5) seg(x, y - 2, cx, cy, RED, 0.8 * (1 - k * 2), 1.4); dim(lerp(1, 0.85, k), () => { ell(cx, cy, 8, 7.4); fill('#6a2a2c'); ink(RED, 1, 1.6); flames(cx, cy, 5, 8, 0.9, now + n * 2); }); }
      const g0 = ramp(x, 120, 290); glow(x, y - 2, 90, 80, GOLD, 0.25 + 0.25 * g0); mind(x, y - 2, lerp(6.5, 9.5, g0), now, { gold: 0.55 + 0.45 * g0 });
    },
    free({ s, now }) {
      sky(1); hills(214, L, R, 0.7); ground(216); divide(now);
      const X = 200, Y = 132, cut = ramp(s, 1.2, 2.2), k = ramp(s, 1.8, 6.6);
      // 一头系着这一世，一头系着来世；两根都松开，光往两边一起亮
      glow(X, Y, 60 + 380 * k, 60 + 130 * k, GOLD, 0.3 + 0.35 * k);
      for (const e of [-1, 1]) { const x1 = X + e * 150; g.beginPath(); g.rect(x1 - 3, 170, 6, 48); fill('#33426b'); ink(LAMP, 0.95, 1.2); ring(x1, 176, 5, LAMP, 0.9, 1.3); const f = ease(cut), ex = lerp(X + e * 12, x1 - e * 44, f), ey = lerp(Y, 226, f); path(curve(x1, 176, lerp((X + x1) / 2, x1 - e * 6, f), lerp(168, 232, f), ex, ey)); ink(RED, 1, 2.8); }
      for (let n = 0; n < 5; n++) { const q = mod(now * 0.09 + n / 5, 1); g.beginPath(); g.ellipse(X, Y, 24 + q * 330, 24 + q * 110, 0, 0, TAU); ink(GOLD, 0.6 * Math.sin(Math.PI * q) * k, 1.2); }
      for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU + now * 0.05; seg(X + Math.cos(t) * 19, Y + Math.sin(t) * 19, X + Math.cos(t) * (28 + 22 * k + (n % 2) * 8), Y + Math.sin(t) * (28 + 22 * k + (n % 2) * 8), GOLD, 0.8 * k, 1.1); }
      mind(X, Y, 8 + 5 * k, now, { gold: 1 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
