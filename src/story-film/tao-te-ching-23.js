// 《道德经》第 23 章的画面：月亮和花都不开口，只有一颗珠子落进池子；没刮完一个早上的狂风；没下完一天的暴雨；天和地中间的大风雨；风雨停了，喊的人也没了力气；朝金光走去的人，把东西一样样照亮的人，一路掉光点的人；金光、东西里的光、空圈，各自来接他；空心的珠子掉了一地，大家走开。没有情节，只画经文说的关系。
// 和第 1 到 22 章同一套说法：看得见的东西 = 蓝白线；道 = 没有边的金光；德 = 东西里面亮起来的金光（第 21 章）；照着道做事的人 = 金光点，别人 = 蓝白光点；管事的人 = 紫光（第 17、19 章）；话 = 金色的珠子（第 17 章）；喊出来的声音 = 橙色的圈（第 22 章）；虚线 = 还没有的、已经没有的（第 14、15 章）。
// 这一章自己的说法：长不长久 = 太阳在虚线上走了多远；失 = 只剩一圈的空圈。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '少说话才合乎自然', set: 'quiet', dur: 7.5, p: {} },
  { at: '狂风刮不了一整个早上', set: 'gale', dur: 8, p: {} },
  { at: '暴雨下不了一整天', set: 'rain', dur: 8, p: {} },
  { at: '是谁造成这些的', set: 'storm', dur: 7, p: {} },
  { at: '何况是人呢', set: 'storm', dur: 8, p: { calm: 1 } },
  { at: '就和道相合', set: 'way', dur: 7.5, p: {} },
  { at: '就和德相合', set: 'virtue', dur: 8, p: {} },
  { at: '就和失相合', set: 'loss', dur: 8, p: {} },
  { at: '道也乐意得到他', set: 'way', dur: 7, p: { glad: 1 } },
  { at: '德也乐意得到他', set: 'virtue', dur: 7, p: { glad: 1 } },
  { at: '失也乐意得到他', set: 'loss', dur: 7, p: { glad: 1 } },
  { at: '他的诚信不够', set: 'words', dur: 8, p: {} },
  { at: '就有百姓不相信他', set: 'words', dur: 8, p: { gone: 1 } },
];
const START = { quiet: { x: 0 }, gale: { x: 0 }, rain: { x: 0 }, storm: { calm: 0 }, way: { glad: 0 }, virtue: { glad: 0 }, loss: { glad: 0 }, words: { gone: 0 } };

const LAND = '#111a33', LEAF = '150,206,186', CLAY = '226,182,140', WARM = '255,226,158', HOT = '240,150,90', KING = '204,160,246', GREY = '150,162,196';
const TUFTS = (() => { const q = seeded(2301); return Array.from({ length: 170 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
const DROPS = (() => { const q = seeded(2303); return Array.from({ length: 420 }, () => [L + q() * (R - L + 120), q(), 0.8 + q() * 0.5, 13 + q() * 12]); })();
const GUSTS = (() => { const q = seeded(2307); return Array.from({ length: 34 }, () => [q(), 40 + q() * 190, 80 + q() * 90, 0.7 + q() * 0.7, q() * TAU]); })();
const FALLEN = (() => { const q = seeded(2309); return Array.from({ length: 90 }, () => [L + q() * (R - L), q(), q() * TAU, q(), 60 + q() * 110]); })();
const FLOWERS = (() => { const q = seeded(2311), out = []; for (let x = L; x < R; x += 17 + q() * 20) out.push([x, 262 + q() * 30, 20 + q() * 16, q()]); return out; })();
// 一棵树：每一节记着自己的方向、长短、粗细，画的时候再按风弯
const TREE = (() => { const q = seeded(2313); const grow = (a, len, w, d) => ({ a, len, w, d, t: q() * TAU, leaves: d < 3 ? Array.from({ length: 4 }, () => [0.3 + q() * 0.8, (q() - 0.5) * 2.6, 10 + q() * 5]) : [], kids: d ? (d > 3 ? [-0.62, 0.04, 0.6] : [-0.42, 0.44]).map((e) => grow(a + e + (q() - 0.5) * 0.25, len * (0.68 + q() * 0.14), w * 0.64, d - 1)) : [] }); return grow(-Math.PI / 2, 38, 7, 4); })();
// 空圈：从四面靠过来 [方向, 起点多远, 停在第几层, 大小]
const EMPTY = [[78, 118, 13], [118, 82, 17], [166, 62, 12], [212, 50, 16], [258, 66, 13], [312, 70, 17], [368, 116, 12], [150, 112, 11], [222, 104, 11], [104, 232, 13], [148, 262, 11], [198, 270, 14], [250, 262, 11], [300, 236, 14]];
// 宽屏两边，还在路上的空圈
const FAR = (() => { const q = seeded(2319), out = []; for (let x = L; x < R; x += 34) if (Math.abs(x - 200) > 185) out.push([x + q() * 16, 10 + q() * 270, 8 + q() * 7, q()]); return out; })();

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD, wide = 1) => { if (a <= 0.01 || r <= 0.5) return; g.save(); g.translate(x, y); g.scale(wide, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c === GOLD ? WARM : c},${cl(0.8 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.34 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35, lean = 0) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + (d + lean) * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.8); } };
  const near = (x, half, m = 70) => Math.abs(x - 200) < half + m;
  const man = (x, y, a = 1, r = 6) => light(x, y, r, LAMP, a);
  const sage = (x, y, now, r = 7, a = 1) => { haze(x, y, 38, 0.6 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, a); };
  const dashed = (a, f) => { g.save(); g.setLineDash?.([5, 4.5]); f(); g.restore(); };
  const day = (a, warm = 0) => { if (a <= 0.01) return; const q = g.createLinearGradient(0, -100, 0, 230); q.addColorStop(0, `rgba(58,84,134,${0.85 * a})`); q.addColorStop(1, `rgba(${lerp(124, 190, warm)},${lerp(146, 142, warm)},${lerp(182, 110, warm)},${0.8 * a})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); };

  const leaf = (x, y, a, len, al = 1) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(len * 0.45, -len * 0.34, len, 0); g.quadraticCurveTo(len * 0.45, len * 0.34, 0, 0); g.closePath(); g.globalAlpha = al; fill('#2c625f'); g.globalAlpha = 1; ink(LEAF, 0.95 * al, 0.9); g.restore(); };
  /** 树：lean 被风吹弯多少，风从左边来 */
  const tree = (x, y, z, now, lean = 0, odd = 0) => at(x, y, 0, () => {
    g.scale(z, z); const tips = [];
    const go = (b, px, py) => { const f = Math.sin(b.t * 5) * odd * (b.d < 4) + Math.sin(now * (1 + lean * 7) + b.t) * (0.015 + 0.05 * lean) * (5 - b.d), a = lerp(b.a, 0.12, lean * [0.72, 0.62, 0.5, 0.36, 0.2][b.d]) + f, X = px + Math.cos(a) * b.len, Y = py + Math.sin(a) * b.len; seg(px, py, X, Y, CLAY, 1, b.w + 1.6); seg(px, py, X, Y, '58,48,66', 1, Math.max(0.4, b.w - 0.6)); for (const [u, e, len] of b.leaves) tips.push([lerp(px, X, u), lerp(py, Y, u), a + e * (1 - 0.7 * lean), len]); for (const k of b.kids) go(k, X, Y); };
    go(TREE, 0, 0); for (const t of tips) leaf(...t);
  });
  const house = (x, y, z, lit = 1) => at(x, y, 0, () => {
    g.scale(z, z); g.beginPath(); g.rect(-26, -32, 52, 32); fill('#222d4a'); ink(LAMP, 0.9, 1.3);
    path([[-37, -32], [-21, -56], [21, -56], [37, -32]]); g.closePath(); fill('#17223f'); ink(LAMP, 0.95, 1.4); for (let n = -6; n <= 6; n++) seg(n * 3.3, -55, n * 5.6, -33, PALE, 0.4, 0.7);
    for (const [wx, w, h, b] of [[-13, 13, 12, -23], [10, 12, 25, -25]]) { haze(wx, b + h / 2, 20, 0.3 * lit); g.beginPath(); g.rect(wx - w / 2, b, w, h); fill('#0b1226'); if (lit > 0.02) fill(`rgba(255,220,146,${0.85 * lit})`); ink(GOLD, 0.35 + 0.6 * lit, 1); seg(wx, b, wx, b + h, '23,34,63', 0.8, 0.8); }
  });
  /** 大罐子，底在原点，高 64 */
  const potLine = () => { g.beginPath(); g.moveTo(-13, -60); g.bezierCurveTo(-11, -50, -29, -44, -28, -26); g.bezierCurveTo(-27, -9, -18, -3, -14, 0); g.lineTo(14, 0); g.bezierCurveTo(18, -3, 27, -9, 28, -26); g.bezierCurveTo(29, -44, 11, -50, 13, -60); g.closePath(); };
  const pot = (x, y, z, lit = 0) => at(x, y, 0, () => { g.scale(z, z); potLine(); fill('#2a3154'); g.save(); potLine(); g.clip(); haze(0, -25, 40, 1.1 * lit); g.restore(); potLine(); ink(CLAY, 1, 1.5); for (const h of [-38, -33]) { g.beginPath(); g.moveTo(-26, h); g.quadraticCurveTo(0, h + 5, 26, h); ink(CLAY, 0.6, 0.9); } ell(0, -60, 13.5, 3.4); fill('#0d1428'); ink(CLAY, 1, 1.2); });
  /** 一枝花：open 开了多少 */
  const flower = (x, y, h, open, now, c = LAMP) => { const sway = Math.sin(now * 0.9 + x) * 1.6, X = x + sway, Y = y - h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.5, X, Y); ink(LEAF, 0.9, 1.3); leaf(x, y - h * 0.3, -0.6, h * 0.36); leaf(x, y - h * 0.42, Math.PI + 0.6, h * 0.36); const r = h * 0.3; for (let n = 0; n < 5; n++) { const a = -Math.PI / 2 + (n - 2) * lerp(0.12, 0.62, open); at(X, Y, a, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(r * 0.7, -r * 0.42, r * 1.25, 0); g.quadraticCurveTo(r * 0.7, r * 0.42, 0, 0); g.closePath(); fill('#414f82'); ink(c, 1, 0.9); }); } if (open > 0.3) { ell(X, Y - 1, 2 * open, 2 * open); fill(`rgba(${GOLD},1)`); } };

  /** 太阳走的路：t 从 0（左边地平线）到 1（右边地平线）；end 这条路到哪里为止 */
  const SUN = (t) => [200 - 152 * Math.cos(Math.PI * t), 212 - 158 * Math.sin(Math.PI * t)];
  const track = (t, end) => {
    const run = (a, b) => path(Array.from({ length: 41 }, (_, n) => SUN(lerp(a, b, n / 40))));
    dashed(1, () => { run(t, end); ink('255,238,200', 0.95, 1.7); ell(...SUN(end), 12, 12); ink('255,238,200', 0.95, 1.6); });
    run(0, t); ink(WARM, 0.95, 2.4);
  };
  const sun = (t, a = 1) => { const [x, y] = SUN(t); haze(x, y, 62, 0.9 * a); ell(x, y, 13, 13); fill(`rgba(255,232,168,${a})`); ink(WARM, a, 1.4); };
  /** 一团云 */
  const puff = (x, y, w, a, body = '#27345a') => { if (a <= 0.01) return; g.globalAlpha = a; for (const [dx, dy, k] of [[-w * 0.95, 7, 0.6], [w * 0.95, 8, 0.55], [-w * 0.35, -3, 0.75], [0.35 * w, 1, 0.86]]) { ell(x + dx, y + dy, w * k, w * k * 0.55); fill(body); for (let n = 0; n < 4; n++) { ell(x + dx, y + dy + n * 1.6, w * k * (1 - n * 0.19), w * k * 0.55 * (1 - n * 0.19), 0, Math.PI + 0.25, TAU - 0.25); ink(LAMP, n ? 0.24 : 0.75, n ? 0.7 : 1.2); } } g.globalAlpha = 1; };
  const pour = (now, half, y0, y1, a, slant = 0.22) => { if (a <= 0.01) return; g.beginPath(); for (const [x, v, sp, len] of DROPS) { if (!near(x, half, 60)) continue; const u = (v + now * 1.5 * sp) % 1, y = lerp(y0, y1, u), X = x - (y - y0) * slant; g.moveTo(X, y); g.lineTo(X - len * slant, Math.min(y1, y + len)); } ink(LAMP, 0.75 * a, 1.2); };
  /** 风：长线，头上卷一卷 */
  const blow = (now, half, a, rise = 0) => { if (a <= 0.01) return; for (const [o, y, len, v, t] of GUSTS) { const u = (now * 0.42 * v + o) % 1, x = L - 140 + u * (R - L + 280); if (!near(x, half, 200)) continue; const pts = Array.from({ length: 18 }, (_, m) => { const X = x - len + (m / 17) * len; return [X, y + Math.sin(X * 0.02 + t) * 8 - rise * m]; }), [ex, ey] = pts.at(-1); for (let q = 0; q < 4.6; q += 0.4) pts.push([ex + Math.sin(q) * (11 - q * 1.6), ey - (11 - q * 1.2) + Math.cos(q) * (11 - q * 1.6)]); path(pts); ink(LAMP, 0.75 * a, 1.5); } };
  /** 目光：朝 t 那边照出去的一小片光 */
  const gaze = (x, y, t, len, a) => { if (a <= 0.01) return; const q = g.createRadialGradient(x, y, 3, x, y, len); q.addColorStop(0, `rgba(${LAMP},${0.75 * a})`); q.addColorStop(1, `rgba(${LAMP},0)`); g.beginPath(); g.moveTo(x, y); g.arc(x, y, len, t - 0.26, t + 0.26); g.closePath(); g.fillStyle = q; g.fill(); };
  /** 丢了光的人：full 还剩多少光 */
  const shell = (x, y, full, r = 9) => { haze(x, y, 34, 0.55 * full); light(x, y, r * 0.75, GOLD, full); ring(x, y, r, LAMP, 1, 1.8); };
  /** 每样东西里面的金光 */
  const within = (x, y, r, k) => { haze(x, y, r, 0.95 * k); if (k > 0.02) { ell(x, y, 5 * k, 5 * k); fill('rgba(255,232,170,1)'); } };

  return {
    // 月亮升起来，花打开，只有一颗珠子落进池子
    quiet({ s, now, half }) {
      const H = 196; sky(1); moon(300, lerp(214, 62, ramp(s, 0, 6)), 1); hills(H, L, R, 1); ground(H); tufts(H + 8, 250, half);
      for (const [x, z] of [[-110, 1.1], [500, 1.1], [-270, 1.2], [670, 1.2]]) if (near(x, half)) tree(x, H + 14, z, now);
      tree(96, H + 22, 1.35, now);
      ell(246, 236, 104, 24); fill('#1f3a68'); ink(LAMP, 0.95, 1.5); for (let n = 0; n < 4; n++) { ell(246, 238, 92 - n * 14, 19 - n * 4, 0, 0.3, Math.PI - 0.3); ink(PALE, 0.28, 0.7); }
      const f = ramp(s, 1.6, 2.4), d = cl((s - 2.4) / 0.9), px = lerp(136, 246, d), py = lerp(208, 234, d) - Math.sin(Math.PI * d) * 52;
      g.save(); ell(246, 236, 104, 24); g.clip(); for (let n = 0; n < 4; n++) { const k = cl((s - 3.3 - n * 0.55) / 3.6); if (k > 0) { ell(246, 236, 96 * ease(k) * (1 - n * 0.2), 22 * ease(k) * (1 - n * 0.2)); ink(GOLD, 0.95 - 0.35 * k, 1.8); } } g.restore();
      if (d >= 1) haze(246, 236, 26, 0.8); if (f > 0) { haze(px, py, 18, 0.8 * f); ell(px, py, 5 * f, 5 * f); fill('rgba(255,226,150,1)'); }
      sage(124, 212, now, 8);
      for (const [x, y, h, t] of FLOWERS) if (near(x, half, 20)) flower(x, x > 130 && x < 362 ? y * 0.3 + 200 : y, h * (x > 130 && x < 362 ? 0.62 : 1) * lerp(0.55, 1, ramp(s, 0.4 + t, 4 + t)), ramp(s, 2 + t * 2, 4.8 + t * 2), now);
    },
    // 狂风：太阳才走到半路，风就停了
    gale({ s, now, half }) {
      const H = 212, w = ramp(s, 0, 0.7) * (1 - ramp(s, 3.6, 5.4)), t = lerp(0.04, 0.29, cl(s / 6.4)); sky(0.35); day(1, 0.8); track(t, 0.5); sun(t); hills(H, L, R, 1); ground(H); tufts(H + 8, 290, half, 0.45, w * 1.4);
      blow(now, half, w);
      if (near(-150, half)) house(-150, H + 14, 1.2); if (near(560, half)) house(560, H + 14, 1.2);
      for (const [x, y, z] of [[42, 24, 0.78], [214, 12, 0.7], [326, 30, 1.12], [-52, 16, 0.95], [462, 14, 0.85], [-262, 26, 1.1], [672, 24, 1.05], [-360, 14, 0.8]]) if (near(x, half, 90)) tree(x, H + y, z, now, w * 0.95, x === 214 || x === -52 || x === 672 ? 0.35 : 0);
      for (const [x, v, a, o, h] of FALLEN) { if (!near(x, half, 20)) continue; const k = cl((s - 0.6 - o * 3.4) / 1.9); if (k <= 0) continue; leaf(x - (1 - k) * 170, lerp(H + 20 - h, lerp(H + 12, 288, v), k * k) + Math.sin(k * 9 + a) * 9 * (1 - k), a + k * 7, 11); }
    },
    // 暴雨：天还没黑，雨就停了
    rain({ s, now, half }) {
      const H = 212, w = ramp(s, 0, 0.6) * (1 - ramp(s, 4, 5.6)), t = lerp(0.05, 0.7, cl(s / 7)), off = ramp(s, 4, 7.2); sky(0.3); day(lerp(0.5, 1, off), 0.35 * off); track(t, 1); sun(t, lerp(0.45, 1, off)); hills(H, L, R, 1); ground(H);
      for (const [x, y, w0] of [[20, 40, 48], [120, 22, 54], [230, 34, 56], [340, 24, 50], [-90, 28, 56], [460, 38, 54], [-210, 36, 52], [580, 26, 56], [-330, 28, 54], [700, 36, 56]]) puff(x + (x < 270 ? -1 : 1) * off * (x < 270 ? 150 : 190) + Math.sin(now * 0.3 + x) * 3, y - 14 * off, w0, 1 - 0.35 * off, off > 0.5 ? '#3d4f7c' : '#27345a');
      tufts(H + 10, 290, half, 0.45);
      const wet = ramp(s, 1, 4.6); for (const [x, y, r] of [[70, 262, 44], [212, 248, 56], [330, 268, 46], [-70, 256, 54], [-220, 264, 50], [470, 252, 52], [620, 264, 56]]) { if (!near(x, half)) continue; ell(x, y, r * wet, r * 0.24 * wet); fill('#4b74ae'); ink(LAMP, 0.95, 1.3); if (w > 0.1) for (let n = 0; n < 3; n++) { const u = (now * 1.6 + n / 3 + x) % 1; ell(x + (n - 1) * r * 0.5, y, 14 * u, 4 * u); ink(LAMP, w * (1 - u), 1.1); } else { seg(x - r * 0.5, y - 2, x + r * 0.2, y - 2, WARM, 0.9 * off, 1.4); seg(x - r * 0.2, y + 3, x + r * 0.5, y + 3, WARM, 0.7 * off, 1.2); } }
      for (const [x, z] of [[130, 1.25], [-140, 1.2], [540, 1.25], [-300, 1.2], [720, 1.2]]) if (near(x, half)) { house(x, H + 18, z); if (s > 1) for (let n = -2; n <= 2; n++) { const u = (now * 0.8 + n * 0.37 + 2) % 1; ell(x + n * 17 * z, lerp(H + 18 - 32 * z, H + 16, u * u), 1.5, 2.4); fill(`rgba(${LAMP},${1 - u * 0.5})`); } }
      for (const [x, z] of [[286, 1.1], [30, 0.9], [430, 1.1], [-230, 1.1], [640, 1.1]]) if (near(x, half)) tree(x, H + 18, z, now, 0.18 * w);
      pour(now, half, 40, 292, w);
    },
    // 天在上面，地在下面，中间是大风雨；calm：风雨停了，只剩一个人在喊
    storm({ s, now, half, p, B }) {
      const c = p.calm, H = 250, up = B.p.calm ? 1 : ramp(s, 0.2, 2.6), a = up * (1 - ramp(c, 0, 0.85)); sky(lerp(0.4, 1, c));
      g.beginPath(); g.moveTo(L, H + 6); for (let x = L; x <= R; x += 10) g.lineTo(x, H - 8 * Math.sin((x + 60) * 0.012) - 4 * Math.sin(x * 0.031)); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(LAND); ink(PALE, 1, 1.4);
      const G = (x) => H - 8 * Math.sin((x + 60) * 0.012) - 4 * Math.sin(x * 0.031);
      for (let n = 1; n < 5; n++) { const pts = []; for (let x = L; x <= R; x += 12) pts.push([x, G(x) + n * 9 + n * n]); path(pts); ink(PALE, 0.3 - n * 0.05, 0.8); }
      for (const [x, z] of [[70, 0.5], [112, 0.44], [330, 0.5], [-60, 0.36], [-88, 0.34], [-250, 0.36], [470, 0.36], [500, 0.32], [680, 0.36]]) if (near(x, half)) house(x, G(x) + 2, z);
      for (const [x, z] of [[38, 0.42], [92, 0.36], [298, 0.4], [364, 0.44], [-120, 0.34], [430, 0.34], [560, 0.34], [-300, 0.34], [740, 0.34]]) if (near(x, half)) tree(x, G(x) + 2, z, now, 0.85 * a);
      { const e = up * (1 - c); for (const [y, h] of [[-90, 160], [H - 44, 100]]) { const q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, `rgba(${GOLD},0)`); q.addColorStop(0.5, `rgba(${GOLD},${0.6 * e})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(L, y, R - L, h); } }
      pour(now, half, 30, H, a, 0.3);
      // 从地上卷起来的风：一圈一圈往上，越高越宽
      if (a > 0.02) for (const [X, z, o] of [[204, 1, 0], [-150, 0.9, 2], [590, 0.95, 4], [-360, 0.9, 1]]) { if (!near(X, half, 100)) continue; const tall = 176 * up; for (let q = 0; q < 2; q++) { const pts = []; for (let n = 0; n <= 260; n++) { const u = n / 260; if (u * 176 > tall) break; const r = (7 + 66 * u ** 1.5) * z, th = u * 44 + q * Math.PI - now * 5 + o; pts.push([X + Math.sin(u * 5 + now * 0.9 + o) * 9 * u + Math.cos(th) * r, G(X) - u * 176 + Math.sin(th) * r * 0.22]); } path(pts); ink(q ? PALE : LAMP, a, 1.9); } }
      for (let x = -400, n = 0; x < 820; x += 74, n++) if (near(x, half, 140)) puff(x + (x < 200 ? -1 : 1) * 60 * c + Math.sin(now * 0.4 + n) * 5, 20 + (n % 3) * 9 - 70 * c, 54, cl(up + 0.25) * (1 - c), '#1f2b4e');
      if (c > 0.02) {
        const X = 214, Y = G(X) - 12, k = B.p.calm ? ramp(s, 1.6, 7.4) : 1, far = lerp(150, 40, k), v = ramp(c, 0.4, 1);
        g.save(); g.beginPath(); g.rect(L, -400, R - L, 400 + G(X) + 4); g.clip(); dashed(1, () => { for (const [n, r] of [[0, 150], [1, 112], [2, 76]]) ring(X, Y, r, HOT, (0.95 - n * 0.12) * v * ramp(150 - far, 148 - r, 158 - r), 1.8); }); for (let n = 0; n < 3; n++) { const u = (now * 0.42 + n / 3) % 1; ring(X, Y, 9 + u * (far - 9), HOT, v * (1 - u * 0.7), lerp(2.4, 1.5, k)); } g.restore();
        haze(X, Y, 26, 0.6 * v, HOT); man(X, Y, v, 9);
      }
    },
    // 朝金光走过去的人；glad：金光顺着路流下来接他
    way({ s, now, half, p, B }) {
      const gl = p.glad, me = B.p.glad, H = 142, k = me ? ramp(s, 1.8, 4.6) : 0; sky(0.9);
      haze(200, H - 22, 200, me ? 1 : 0.95, GOLD, 1.5); hills(H, L, R, 0.45); g.fillStyle = LAND; g.fillRect(L, H, R - L, 700); g.save(); g.beginPath(); g.rect(L, H, R - L, 400); g.clip(); haze(200, H, 150, 0.5 + 0.3 * k, GOLD, 2); g.restore(); tufts(H + 14, 292, half, 0.45);
      // 路：近处宽，远处窄
      const W = (y) => lerp(9, 88, (y - H) / 160), C = (y) => 200 + Math.sin((y - H) * 0.022) * 12;
      const Y = []; for (let y = H; y <= 320; y += 6) Y.push(y); path([...Y.map((y) => [C(y) - W(y), y]), ...[...Y].reverse().map((y) => [C(y) + W(y), y])]); g.closePath(); fill('#2a365c'); for (const e of [-1, 1]) { path(Y.map((y) => [C(y) + e * W(y), y])); ink(WARM, 0.95, 1.5); }
      for (const [x, y, z] of [[60, 196, 0.8], [340, 192, 0.8], [-60, 214, 1.1], [470, 214, 1.1], [-230, 206, 1.1], [640, 210, 1.1]]) if (near(x, half)) tree(x, y, z, now);
      if (me) { // 金光往下流
        const f = ramp(s, 0.2, 3.2), end = lerp(H, 306, f), P = Y.filter((y) => y <= end); if (P.length > 1) { path([...P.map((y) => [C(y) - W(y) * 0.97, y]), ...[...P].reverse().map((y) => [C(y) + W(y) * 0.97, y])]); g.closePath(); const q = g.createLinearGradient(0, H, 0, end); q.addColorStop(0, 'rgba(255,232,170,0.95)'); q.addColorStop(0.55, `rgba(${GOLD},0.6)`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fill(); }
        for (let n = 0; n < 14; n++) { const u = (now * 0.2 + n / 14) % 1, y = lerp(H, end, u), e = Math.sin(n * 2.4) * 0.7; seg(C(y) + e * W(y), y, C(y + 9) + e * W(y + 9), y + 9, '255,244,210', Math.sin(Math.PI * u), 2); }
        const y = 226, x = C(y); haze(x, y, 74, 0.95 * k); for (let n = 0; n < 4; n++) { const r = lerp(70, 20 + n * 11, k); for (const e of [0, Math.PI]) { g.beginPath(); g.arc(x, y, r, e - 1.15 * k, e + 1.15 * k); ink('255,240,196', k * (1 - n * 0.18), 2); } } man(x, y, 1 - k, 9); light(x, y, 9.5, GOLD, k); ring(x, y, 11, LAMP, 1, 1.5);
      } else {
        const u = ramp(s, 0.3, 6.2), y = lerp(268, H + 2, u), x = C(y), r = lerp(10, 6.5, u); for (let n = 1; n < 9; n++) { const q = lerp(268, H + 10, u * (n / 9)); ell(C(q), q, lerp(4, 2, (268 - q) / 126), lerp(2, 1, (268 - q) / 126)); fill(`rgba(${GOLD},${0.85 * cl(u * 3)})`); } haze(x, y, lerp(30, 58, u), u); man(x, y, 1 - ramp(u, 0.3, 0.9), r); light(x, y, r, GOLD, ramp(u, 0.3, 0.9)); ring(x, y, r + 2, LAMP, 0.9, 1.3);
      }
    },
    // 东西里面一样样亮了，自己也亮了；glad：每样东西伸出一根金线
    virtue({ s, now, half, p, B }) {
      const me = B.p.glad, H = 206; sky(0.95); hills(H, L, R, 0.9); ground(H); tufts(H + 8, 292, half, 0.35);
      const x = me ? 206 : lerp(8, 206, ramp(s, 0.2, 6)), y = me ? 252 : 254 - Math.abs(Math.sin(x * 0.09)) * 3, on = (X) => (me ? 1 : ramp(x, X - 34, X + 8)), T = [];
      const put = (X, k, tx, ty, r) => { within(tx, ty, r, k); T.push([tx, ty]); };
      for (const [X, z] of [[-150, 1.2], [560, 1.2], [-310, 1.2], [720, 1.2]]) if (near(X, half)) { tree(X, H + 14, z, now); within(X, H - 62, 40, me ? 1 : 0.9); }
      for (const X of [-60, 460]) if (near(X, half)) { house(X, H + 14, 1.2, 1); }
      tree(66, H + 16, 1.25, now); put(66, on(66), 66, H - 58, 58);
      const k2 = on(142); for (const [dx, dy, h] of [[-15, 4, 34], [14, 6, 36], [0, 10, 46]]) flower(142 + dx, H + 18 + dy, h, 0.35 + 0.65 * k2, now); put(142, k2, 142, H - 18, 30);
      const kp = me ? 1 : ramp(s, 4.6, 5.8), kh = me ? 1 : ramp(s, 5.4, 6.6); pot(252, H + 24, 0.95, kp); put(252, kp, 252, H - 1, 28);
      house(338, H + 16, 1.35, kh); put(338, kh, 338, H - 6, 34);
      if (me) T.forEach(([tx, ty], n) => { const f = ramp(s, 0.3 + n * 0.6, 2.4 + n * 0.6), mx = lerp(tx, x, 0.5) + (tx < x ? -8 : 8), my = Math.max(ty, y) + 6, q = (u) => [lerp(lerp(tx, mx, u), lerp(mx, x, u), u), lerp(lerp(ty, my, u), lerp(my, y, u), u)]; path(Array.from({ length: 25 }, (_, m) => q((m / 24) * f))); ink('255,234,176', 1, 2.4); if (f >= 1) for (let m = 0; m < 3; m++) { const [bx, by] = q((now * 0.35 + m / 3) % 1); ell(bx, by, 3, 3); fill('rgba(255,246,214,1)'); } });
      const kk = me ? 1 : ramp(s, 5.6, 7.2), kg = me ? ramp(s, 2.6, 5) : 0; haze(x, y, 34 + 34 * kg, kk); if (kg) for (let n = 0; n < 2; n++) ring(x, y, 19 + n * 9 + Math.sin(now * 1.6 + n) * 1.2, GOLD, 0.8 * kg, 1.5); man(x, y, 1, 9.5); ell(x, y, 6 * kk, 6 * kk); fill('rgba(255,190,70,1)');
    },
    // 一路掉光点，只剩一个空圈；glad：空圈都围过来
    loss({ s, now, half, p, B }) {
      const H = 200;
      const hs = (X, Y, z) => { g.beginPath(); for (const P of [[[-26, 0], [-26, -32], [26, -32], [26, 0], [-26, 0]], [[-37, -32], [-21, -56], [21, -56], [37, -32]], [[4, 0], [4, -25], [16, -25], [16, 0]]]) P.forEach(([a, b], n) => (n ? g.lineTo(X + a * z, Y + b * z) : g.moveTo(X + a * z, Y + b * z))); };
      const tr = (X, Y, z) => { g.beginPath(); g.moveTo(X - 4 * z, Y); g.lineTo(X - 3 * z, Y - 44 * z); g.moveTo(X + 4 * z, Y); g.lineTo(X + 3 * z, Y - 44 * z); g.moveTo(X, Y - 44 * z); g.lineTo(X - 24 * z, Y - 72 * z); g.moveTo(X, Y - 44 * z); g.lineTo(X + 24 * z, Y - 72 * z); g.moveTo(X - 40 * z, Y - 50 * z); for (const [x1, y1, x2, y2] of [[-60, -62, -46, -78], [-48, -98, -24, -98], [-14, -118, 10, -108], [30, -112, 36, -92], [58, -86, 48, -66], [50, -48, 26, -52], [0, -40, -18, -50], [-30, -42, -40, -50]]) g.quadraticCurveTo(X + x1 * z, Y + y1 * z, X + x2 * z, Y + y2 * z); };
      const jr = (X, Y, z) => { g.save(); g.translate(X, Y); g.scale(z, z); potLine(); g.restore(); };
      if (B.p.glad) {
        sky(0.45); hills(H, L, R, 0.4); ground(H, 0.6); tufts(H + 10, 292, half, 0.2); const X = 200, Y = 186, k = ramp(s, 0.2, 5);
        for (const [x, y, r, t] of FAR) if (near(x, half, 20)) dashed(1, () => ring(x + Math.sin(now * 0.3 + t * 9) * 4 + (x < 200 ? 1 : -1) * 16 * k, y, r, GREY, 0.75, 1.5));
        EMPTY.forEach(([x, y, r], n) => { const q = ramp(s, (n % 5) * 0.3, 3.8 + (n % 5) * 0.3), far = 1 + 1.5 * (1 - q); dashed(1, () => ring(X + (x - X) * far + Math.sin(now * 0.8 + n) * 1.5, 160 + (y - 160) * far, r, GREY, 1, 1.9)); });
        const near2 = (x, from, draw) => dashed(1, () => { draw(lerp(from, x, k)); ink('186,198,228', 1, 1.9); });
        near2(110, -30, (x) => hs(x, 208, 1.15)); near2(292, 440, (x) => tr(x, 212, 1)); near2(171, 66, (x) => jr(x, 232, 0.72)); near2(233, 346, (x) => jr(x, 232, 0.72));
        shell(X, Y, 0, 12); return;
      }
      sky(0.55); hills(H, L, R, 0.4); ground(H, 0.6); tufts(H + 10, 292, half, 0.2); const u = ramp(s, 0.2, 6.6), x = lerp(26, 318, u), y = 250;
      // 身边的东西，走过去就只剩虚线
      const ghost = (X, solid, line) => { const k = 1 - ramp(x, X - 50, X + 20); if (k > 0.02) { g.globalAlpha = k; solid(); g.globalAlpha = 1; } if (k < 0.98) dashed(1, () => { line(); ink('186,198,228', 1 - k, 1.8); }); };
      for (const X of [-120, -310]) if (near(X, half)) dashed(1, () => { hs(X, H + 14, 1.3); ink(GREY, 0.9, 1.5); }); for (const X of [-210, 480, 700]) if (near(X, half)) dashed(1, () => { tr(X, H + 14, 1.1); ink(GREY, 0.9, 1.5); }); if (near(590, half)) dashed(1, () => { hs(590, H + 14, 1.3); ink(GREY, 0.9, 1.5); });
      ghost(80, () => house(80, H + 14, 1.35), () => hs(80, H + 14, 1.35)); ghost(196, () => tree(196, H + 12, 1.15, now), () => tr(196, H + 12, 1.1));
      ghost(300, () => pot(300, H + 16, 1), () => jr(300, H + 16, 1));
      for (let n = 0; n < 11; n++) { const at0 = 0.05 + n * 0.08; if (u < at0) continue; const k = cl((u - at0) * 9), X = lerp(26, 318, at0), out = lerp(0.95, 0.5, cl((u - at0) * 1.6)); haze(X, y + 14 * k * k + (n % 3) * 6, 13, 0.8 * out); ell(X, y + 14 * k * k + (n % 3) * 6, 2.8, 2.8); fill(`rgba(${GOLD},${out})`); }
      shell(x, y - Math.abs(Math.sin(u * 30)) * 3 * (1 - u), 1 - ramp(u, 0.05, 0.95), 10);
    },
    // 空心的珠子；gone：没有人再接
    words({ s, now, half, p, B }) {
      const go = p.gone, me = B.p.gone, H = 166; sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 10, 292, half);
      for (const [X, z] of [[250, 0.85], [336, 0.9], [-90, 1.1], [-220, 1.15], [470, 1.1], [600, 1.15], [740, 1.1]]) if (near(X, half)) house(X, H + 12, z); for (const X of [-150, 530, 680]) if (near(X, half)) tree(X, H + 16, 1, now);
      // 高台
      const X = 62, Y = 118; for (const [w, y0, h] of [[92, 212, 24], [68, 188, 24], [46, 164, 24]]) { g.beginPath(); g.rect(X - w / 2, y0, w, h); fill('#26325a'); ink(LAMP, 0.95, 1.3); for (let q = 8; q < w; q += 10) seg(X - w / 2 + q, y0 + 3, X - w / 2 + q, y0 + h - 3, PALE, 0.25, 0.7); }
      for (const e of [-1, 1]) seg(X + e * 19, 164, X + e * 19, 92, KING, 0.9, 2); path([[X - 34, 94], [X, 70], [X + 34, 94]]); g.closePath(); fill('#3a2f5c'); ink(KING, 1, 1.6); for (let n = -3; n <= 3; n++) seg(X + n * 3, 74, X + n * 9, 93, KING, 0.4, 0.7);
      const bead = (x, y, r = 9) => { haze(x, y, r * 2.4, 0.7); ell(x, y, r, r); fill('#f0c870'); ink('255,244,210', 1, 1.3); ell(x - r * 0.35, y - r * 0.35, r * 0.22, r * 0.22); fill('rgba(255,252,236,0.95)'); };
      /** 打开的珠子：两半金壳，里面是黑的 */
      const husk = (x, y, k, r = 14) => { for (const e of [-1, 1]) at(x + e * r * 0.95 * k, y, e * 0.5 * k, () => { g.beginPath(); g.arc(0, 0, r, e > 0 ? -Math.PI / 2 : Math.PI / 2, e > 0 ? Math.PI / 2 : Math.PI * 1.5); g.closePath(); fill('#c99a48'); ink('255,236,180', 1, 1.4); ell(0, 0, r * 0.44, r * 0.88); fill('#060a16'); ink('255,236,180', 0.9, 1); }); };
      for (let n = 0; n < 4; n++) { const t = (now * 0.35 + n / 4) % 1; g.beginPath(); g.arc(X, Y + 24, 14 + t * 44, -0.6, 0.6); ink(KING, 0.9 * (1 - t), 1.7); }
      haze(X, Y + 24, 44, 0.8, KING); light(X, Y + 24, 10, KING, 1);
      const F = [[156, 236], [222, 258], [282, 232], [348, 256]];
      F.forEach(([x, y], n) => {
        const t0 = 0.4 + n * 0.9, k = me ? 1 : cl((s - t0) / 1.3), op = me ? 1 : ramp(s, t0 + 1.9, t0 + 2.9), by = y - 26, out = me ? ramp(s, 0.5 + n * 0.3, 4.6 + n * 0.3) : 0, [gx, gy] = [[236, 204], [276, 213], [312, 202], [350, 218]][n], fx = lerp(x, gx, out), fy = lerp(y, gy, out);
        if (k > 0) { if (op < 0.02) bead(lerp(X + 12, x, k), lerp(Y + 24, by, k) - Math.sin(Math.PI * k) * 34); else husk(x, lerp(by, y + 8, me ? ramp(s, 0.2, 1.4) : 0), op); }
        gaze(fx, fy, lerp(-Math.PI / 2, 0, out), 36, 0.9); man(fx, fy, 1, 8);
      });
      for (const [x, y] of [[440, 250], [510, 262], [600, 254], [690, 264], [-60, 250], [-150, 262], [-250, 252], [-350, 262]]) if (near(x, half)) { const e = x < 200 ? Math.PI : 0; gaze(x + (e ? -1 : 1) * 40 * go, y, lerp(e ? 0 : Math.PI, e ? Math.PI : TAU, ramp(go, 0.2, 1)), 32, 0.8); man(x + (e ? -1 : 1) * 40 * go, y, 1, 7); }
      if (me) [[110, 264], [166, 273], [285, 271], [213, 238]].forEach(([x, y], n) => { const k = cl((s - 0.8 - n * 0.75) / 1.1); if (k <= 0) return; const by = lerp(Y + 24, y, k * k) - Math.sin(Math.PI * k) * 26; if (k < 1) bead(lerp(X + 12, x, k), by, 8); else husk(x, y, ramp(s, 1.9 + n * 0.75, 2.3 + n * 0.75), 11); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
