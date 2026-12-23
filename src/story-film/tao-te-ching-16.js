// 《道德经》第 16 章的画面：空了的心，静下来的水，一起长出来又落回去的草木，各自的根，从大树退回种子，四季转成的圆，雪底下还活着的根，撒在雪里的种子；然后是包容、公正、周全、合乎天、合乎道、走得长久。没有情节，只画经文说的关系。
// 和第 1 到 15 章同一套说法：看得见的东西 = 蓝白线；照着道做事的人（和说话的「我」）是金光点，别人是蓝白光点；道 = 没有边的金光；心 = 一个圆圈，被搅动 = 橙色的乱线（第 3、12 章）；祸患 = 红色的尖刺（第 9、13 章）。
// 这一章自己的说法：草木的生命 = 一点金光，活着时在枝叶里，回去时沿着茎退到根里；四季都看同一种树：嫩绿、满树、橙黄、光枝加雪。开头那颗空了的心，讲包容时再出来装东西。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '让心空虚到极点', set: 'heart', dur: 7, p: {} },
  { at: '守住宁静到最深', set: 'water', dur: 7.5, p: {} },
  { at: '我从中看着它们回去', set: 'field', dur: 8, p: {} },
  { at: '最后各自回到它们的根', set: 'root', dur: 8, p: {} },
  { at: '回到根叫作', set: 'still', dur: 6, p: {} },
  { at: '这叫作回到生命的本来', set: 'origin', dur: 7.5, p: {} },
  { at: '不变的规律', set: 'year', dur: 8, p: {} },
  { at: '懂得常叫作', set: 'snow', dur: 7, p: {} },
  { at: '胡乱妄为', set: 'sow', dur: 8, p: {} },
  { at: '懂得常，就能包容', set: 'heart', dur: 7.5, p: {}, hold: 1 },
  { at: '能包容，就能公正', set: 'fair', dur: 8, p: {} },
  { at: '能公正，就能周全', set: 'whole', dur: 8, p: {} },
  { at: '能周全，就合乎天', set: 'sky', dur: 8, p: {} },
  { at: '合乎道，就能长久', set: 'road', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const LAND = '#111a33', SOIL = '#1d1a2a', LEAF = '150,206,186', FRESH = '176,226,150', AUT = '232,170,96', BARK = '196,178,176', MESS = '236,148,84', SNOW = '#c9d7f0', FROST = '150,176,216', RED = '236,104,84';
const mix = (a, b, k) => { const p = a.split(','), q = b.split(','); return p.map((v, n) => Math.round(lerp(+v, +q[n], cl(k)))).join(','); };

const TUFTS = (() => { const q = seeded(1601); return Array.from({ length: 150 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
const PEBBLES = (() => { const q = seeded(1607); return Array.from({ length: 170 }, () => [L + q() * (R - L), q(), 1.5 + q() * 3.5, q()]); })();
const FLAKES = (() => { const q = seeded(1609); return Array.from({ length: 190 }, () => [L + q() * (R - L), q(), 0.7 + q() * 1.1, q() * TAU]); })();
// 一棵树：根部在原点，高约 100。枝 [x0, y0, 弯的控制点, x1, y1, 粗细]，叶 [x, y, 落下的先后, 落到哪, 转角]
const TREE = (() => {
  const q = seeded(1613), limbs = [], leaves = [];
  const grow = (x, y, t, len, w, d) => {
    const x1 = x + Math.cos(t) * len, y1 = y + Math.sin(t) * len, b = (q() - 0.5) * len * 0.3;
    limbs.push([x, y, (x + x1) / 2 - Math.sin(t) * b, (y + y1) / 2 + Math.cos(t) * b, x1, y1, w]);
    if (d < 3) for (let n = 0; n < (d ? 1 : 3); n++) { const lx = x1 + (q() - 0.5) * 15, ly = y1 + (q() - 0.5) * 13; leaves.push([lx, ly, q(), lx + (q() - 0.5) * 46, q() * TAU]); }
    if (d) { grow(x1, y1, t - 0.3 - q() * 0.28, len * (0.7 + q() * 0.13), w * 0.66, d - 1); grow(x1, y1, t + 0.26 + q() * 0.3, len * (0.7 + q() * 0.13), w * 0.66, d - 1); }
  };
  grow(0, 0, -Math.PI / 2 + 0.03, 31, 4.6, 4);
  return { limbs, leaves };
})();
// 根：从原点往下散开。最后一位是第几层，金光按层往外走
const ROOT = (() => {
  const q = seeded(1621), out = [];
  const grow = (x, y, t, len, w, d) => { const x1 = x + Math.cos(t) * len, y1 = y + Math.sin(t) * len * 0.85, b = (q() - 0.5) * len * 0.5; out.push([x, y, (x + x1) / 2 - Math.sin(t) * b, (y + y1) / 2 + Math.cos(t) * b, x1, y1, w, 3 - d]); if (d) for (const e of [-0.38, 0.34]) grow(x1, y1, t + e * (0.7 + q() * 0.7), len * (0.62 + q() * 0.2), w * 0.6, d - 1); };
  for (const t of [0.32, 0.95, 1.55, 2.15, 2.82]) grow(0, 0, t, 19 + q() * 5, 3, 3);
  return out;
})();
// 心里的乱线：每条一团绕来绕去的线，散出去的方向各不相同
const KNOTS = (() => { const q = seeded(1627); return Array.from({ length: 9 }, (_, n) => { const t = n * 2.4 + q() * 0.5, r = n ? 26 + q() * 30 : 0, c = [Math.cos(t) * r, Math.sin(t) * r], f = [q() * TAU, q() * TAU, 2 + Math.floor(q() * 2), 3 + Math.floor(q() * 2)]; return { c, t, pts: Array.from({ length: 49 }, (_, k) => { const a = (k / 48) * TAU; return [(Math.sin(a * f[2] + f[0]) * 0.7 + Math.sin(a * f[3] + f[1]) * 0.5) * 22, (Math.cos(a * f[2] + f[1]) * 0.6 + Math.sin(a * (f[3] + 1) + f[0]) * 0.5) * 20]; }) }; }); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.32 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const wide = (x, y, r, a, w, c) => { g.save(); g.translate(x, y); g.scale(w, 1); haze(0, 0, r, a, c); g.restore(); };
  const shade = (y0, y1, a, b) => { const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  /** 切开的地：土和石子 */
  const soil = (y, half) => { shade(y, 290, '#2b2432', '#14131f'); g.fillRect(L, y, R - L, 700); seg(L, y, R, y, BARK, 0.9, 1.5); for (const [x, v, r, t] of PEBBLES) { if (Math.abs(x - 200) > half + 10) continue; ell(x, y + 10 + v * (290 - y), r * 1.4, r); fill('#352d3d'); ink(BARK, 0.25 + 0.2 * t, 0.7); } };
  const folk = (x, y, r = 6, a = 1) => light(x, y, r, LAMP, a);
  const sage = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.5 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, a); };
  const dashes = (pts, a, c = LAMP, w = 1.5) => { if (a <= 0.01) return; g.save(); g.setLineDash?.([5, 5]); path(pts); ink(c, a, w); g.restore(); };
  const flakes = (half, y1, a, now, wind = 0) => { for (const [x, v, r, t] of FLAKES) { const y = ((v + now * 0.045) % 1) * (y1 + 20) - 20, xx = L + ((((x - L + Math.sin(now * 0.7 + t) * 6 + wind * now * 60) % (R - L)) + (R - L)) % (R - L)); if (Math.abs(xx - 200) > half + 5) continue; ell(xx, y, r, r); fill(`rgba(236,243,255,${a})`); } };
  /** 树。leaf 叶子多大，hue 叶子的颜色，fall 落了多少，sway 被风推歪多少，lit 枝里的金光，snow 枝上的雪 */
  const tree = (x, y, z, { leaf = 1, hue = LEAF, fall = 0, sway = 0, now = 0, lit = 0, snow = 0, a = 1, t = 0, pile = 15 } = {}) => at(x, y, 0, () => {
    g.scale(z, z); g.globalAlpha = a;
    const bend = (px, py) => { const h = Math.max(0, -py) / 100; return px + (sway + Math.sin(now * 0.8 + t) * 1.2) * h ** 1.5; };
    const br = (l, c, al, w) => { g.beginPath(); g.moveTo(bend(l[0], l[1]), l[1]); g.quadraticCurveTo(bend(l[2], l[3]), l[3], bend(l[4], l[5]), l[5]); ink(c, al, w); };
    for (const l of TREE.limbs) br(l, mix(BARK, GOLD, lit), 0.95, l[6]);
    if (snow > 0.01) for (const l of TREE.limbs) if (l[6] < 4 && Math.abs(l[4] - l[0]) > Math.abs(l[5] - l[1]) * 0.35) { g.save(); g.translate(0, -l[6] * 0.7); br(l, '236,243,255', 0.9 * snow, 1.5); g.restore(); }
    if (leaf > 0.02) TREE.leaves.forEach(([lx, ly, o, gx, r]) => {
      const k = cl(fall * 1.7 - o * 0.7), e = k * k * (3 - 2 * k), px = lerp(bend(lx, ly), gx, e) + Math.sin(k * 9 + r) * 6 * Math.sin(Math.PI * k), py = lerp(ly, 1 + ((o * 7) % 1) * pile - (pile < 5 ? 3 : 0), e);
      ell(px, py, 5.2 * leaf, 3 * leaf, r + k * 5); fill(`rgba(${hue},${0.5 + 0.4 * o})`);
    });
    g.globalAlpha = 1;
  });
  /** 根。lit 0 到 1：金光一层层走进去 */
  const root = (x, y, z, lit = 0, a = 1) => at(x, y, 0, () => { g.scale(z, z); for (const [x0, y0, cx, cy, x1, y1, w, d] of ROOT) { const k = cl(lit * 2.2 - d * 0.35); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); if (k > 0.02) { ink(GOLD, 0.12 * k * a, w + 5); } g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); ink(mix(BARK, '255,220,146', k), (0.7 + 0.3 * k) * a, w); } });
  /** 花：高约 34。wilt 谢了多少 */
  const flower = (x, y, z, { up = 1, wilt = 0, now = 0, t = 0, c = '226,196,232', dry = AUT } = {}) => at(x, y, 0, () => {
    if (up <= 0.02) return; g.scale(z * up, z * up); const w = Math.sin(now + t) * 1.4;
    for (const [fx, h] of [[-9, 25], [0, 36], [9, 28]]) {
      const hx = fx + w + wilt * (fx < 0 ? -7 : 7), hy = -h + wilt * h * 0.45; g.beginPath(); g.moveTo(fx * 0.2, 0); g.quadraticCurveTo(fx * 0.3, -h * (0.7 + 0.35 * wilt), hx, hy); ink(mix(LEAF, dry, wilt), 0.9, 1.4);
      ell(fx * 0.35 + 3, -h * 0.4, 4.5, 1.8, -0.5); fill(`rgba(${mix(LEAF, dry, wilt)},0.75)`);
      for (let n = 0; n < 6; n++) { const a = (n / 6) * TAU + t, k = cl(wilt * 1.6 - ((n * 5 + fx + 9) % 6) * 0.1), px = hx + Math.cos(a) * 4.2 + Math.sin(k * 6 + n) * 5 * k, py = lerp(hy + Math.sin(a) * 4.2, ((n * 3 + fx + 9) % 5) * 1.6 - (dry === BARK ? 5 : 0), k * k); ell(px, py, 3.2, 2.3, a); fill(`rgba(${mix(c, dry, wilt * 0.7)},0.92)`); }
      ell(hx, hy, 2.3, 2.3); fill(`rgba(${GOLD},1)`);
    }
  });
  /** 一丛长草。wilt 黄了、伏下去多少 */
  const grass = (x, y, z, { up = 1, wilt = 0, now = 0, t = 0, dry = AUT } = {}) => at(x, y, 0, () => { if (up <= 0.02) return; g.scale(z * up, z * up); for (let n = -4; n <= 4; n++) { const h = 30 - Math.abs(n) * 2.2 + ((n * 7 + 40) % 5), d = n * 3.2 + Math.sin(now * 1.1 + t + n) * 1.6; g.beginPath(); g.moveTo(n * 1.1, 0); g.quadraticCurveTo(n * 1.4, -h * 0.65, d + wilt * (n < 0 ? -12 : 12), -h * (1 - 0.62 * wilt)); ink(mix(LEAF, dry, wilt), 0.9, 1.4); } });
  const sprout = (x, y, z, now = 0, a = 1) => at(x, y, 0, () => { g.globalAlpha = a; g.scale(z, z); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-1.5, -10, 0, -19); ink(FRESH, 1, 2); const w = Math.sin(now * 1.2) * 0.06; for (const e of [-1, 1]) { g.beginPath(); g.moveTo(0, -18); g.quadraticCurveTo(e * 5, -29, e * 15, -26 + w * 20); g.quadraticCurveTo(e * 10, -17, 0, -18); fill(`rgba(${FRESH},0.8)`); ink(FRESH, 1, 0.9); } g.globalAlpha = 1; });
  const seed = (x, y, z, c = '236,206,150', a = 1, rot = 0.5) => at(x, y, rot, () => { g.globalAlpha = a; g.scale(z, z); g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(-3, -6.5, 8, 0); g.quadraticCurveTo(-3, 6.5, -8, 0); g.closePath(); fill(`rgb(${mix(c, '30,34,54', 0.35)})`); ink(c, 1, 1.4); g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(0, -1.5, 6, 0); ink(c, 0.7, 0.8); g.globalAlpha = 1; });
  const house = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.rect(-22, -28, 44, 28); fill('#26335a'); ink(PALE, 0.95, 1.3); for (const h of [-21, -14, -7]) seg(-21, h, 21, h, PALE, 0.2, 0.5); path([[-31, -27], [-17, -47], [17, -47], [31, -27]]); g.closePath(); fill('#17223f'); ink(PALE, 1, 1.4); for (let n = -5; n <= 5; n++) seg(n * 3.2, -46, n * 5.6, -28, PALE, 0.35, 0.6); for (const [wx, w, h, b] of [[-10, 10, 9, -20], [9, 11, 20, -20]]) { g.beginPath(); g.rect(wx - w / 2, b, w, h); fill('rgba(255,220,146,0.85)'); ink(GOLD, 0.9, 0.9); } });
  const stone = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-17, 0); g.quadraticCurveTo(-19, -12, -8, -16); g.quadraticCurveTo(4, -22, 13, -12); g.quadraticCurveTo(20, -5, 17, 0); g.closePath(); fill('#2b385e'); ink(PALE, 0.95, 1.3); for (const k of [0, 1, 2]) { g.beginPath(); g.moveTo(4 + k * 3.5, -14 + k * 3); g.quadraticCurveTo(10 + k * 2, -8, 9 + k * 2.5, -1); ink(PALE, 0.35, 0.7); } });
  /** 剖开看的罐子，底在原点，高 62。inside 画里面装的东西；lid 盖着盖子 */
  const pot = (inside, lid = 0) => {
    const body = () => { g.beginPath(); g.moveTo(-15, -62); g.bezierCurveTo(-13, -52, -32, -46, -31, -28); g.bezierCurveTo(-30, -10, -20, -3, -16, 0); g.lineTo(16, 0); g.bezierCurveTo(20, -3, 30, -10, 31, -28); g.bezierCurveTo(32, -46, 13, -52, 15, -62); g.closePath(); };
    body(); fill('#1a2747'); g.save(); g.clip(); inside?.(); g.restore(); body(); ink(GOLD, 1, 2);
    if (lid) { path([[-19, -62], [-14, -69], [14, -69], [19, -62]]); g.closePath(); fill('#4d3d38'); ink(GOLD, 1, 1.4); } else { ell(0, -62, 16, 3.6); fill('#0a1122'); ink(GOLD, 1, 1.8); }
  };
  /** 雪地：起伏的雪面，y 是大约的高度 */
  const drift = (y) => (x) => y + Math.sin(x * 0.021) * 4 + Math.sin(x * 0.047 + 1) * 1.8;
  const snowfield = (y, half) => { const f = drift(y), top = []; for (let x = L; x <= R; x += 10) top.push([x, f(x)]); return { f, top }; };

  let spun = 0; // 四季转完第一圈的时刻，之后接着转
  return {
    // 心：乱线一条条散出去，圆圈空了（hold：空了的心，把各样东西都放进来）
    heart({ s, now, half, B }) {
      const C = [200, 138]; sky(1); hills(262, L, R, 0.7); ground(262, 0.4);
      if (!B.hold) {
        const r = 92, e = ramp(s, 0.4, 6); haze(...C, 190, 0.25 + 0.4 * e);
        ell(...C, r, r); fill('#0d1631'); haze(...C, r, 0.15 + 0.95 * e);
        ring(...C, r, LAMP, 1, 2.4); ring(...C, r + 5, PALE, 0.45, 0.8); ring(...C, r - 4.5, PALE, 0.4, 0.7);
        KNOTS.forEach(({ c, t, pts }, n) => { const k = ramp(s, 0.3 + (8 - n) * 0.52, 2.3 + (8 - n) * 0.52), a = 1 - ramp(k, 0.55, 1); if (a <= 0.01) return; const x = C[0] + c[0] + Math.cos(t) * k * 170, y = C[1] + c[1] + Math.sin(t) * k * 130; at(x, y, now * 0.18 * (n % 2 ? 1 : -1), () => { g.scale(1 + k * 0.5, 1 + k * 0.5); path(pts.map(([a0, b0], m) => [a0 + Math.sin(now * 3 + m) * 0.8, b0 + Math.cos(now * 2.6 + m) * 0.8])); ink(MESS, 0.9 * a, 1.4); }); });
        return;
      }
      const o = ramp(s, 0.3, 4), r = lerp(62, 116, o), H = 196; haze(...C, 200, 0.5);
      ell(...C, r, r); fill('#0d1631'); haze(...C, r, 0.8);
      g.save(); ell(...C, r, r); g.clip(); g.globalAlpha = o; g.fillStyle = '#16213f'; g.fillRect(60, H, 280, 100); seg(60, H, 340, H, PALE, 0.9, 1.2); for (let n = 1; n < 6; n++) seg(60, H + n * n * 2.4, 340, H + n * n * 2.4, PALE, 0.2, 0.6); g.globalAlpha = 1; g.restore();
      // [先后, 画在哪, 从哪边来, 怎么画]
      const IN = [[0, 150, -1, (x) => tree(x, H, 0.98, { now })], [1, 262, 1, (x) => house(x, H, 0.95)], [2, 216, 1, (x) => at(x, H, 0, () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-14, -12, 16, -22, 1, -38); g.bezierCurveTo(-7, -46, -14, -48, -19, -45); ink(BARK, 1, 3.4); for (const [a, b, q] of [[-20, -48, 9], [-8, -54, 10], [4, -45, 8]]) { ell(a, b, q, q * 0.75); fill('rgba(70,124,122,0.95)'); ink(LEAF, 0.95, 1.1); } })], [3, 124, -1, (x) => stone(x, H + 9, 0.85)], [4, 184, -1, (x) => flower(x, H + 14, 0.75, { now })], [5, 246, 1, (x) => jar(x, H + 33, 25, 1)], [6, 156, -1, (x) => folk(x, H + 24, 7)], [7, 206, 1, (x) => folk(x, H + 30, 4)]];
      for (const [n, x, d, draw] of IN) { const k = ramp(s, 0.6 + n * 0.45, 2.7 + n * 0.45); if (k > 0.01) { g.globalAlpha = 1; draw(x + d * (1 - k) * (half + 60)); } }
      ring(...C, r, LAMP, 1, 2.4); ring(...C, r + 5, GOLD, 0.6, 0.9); ring(...C, r - 4.5, PALE, 0.35, 0.7);
    },
    // 水：四处的波纹平下去，最后照得出满天的星
    water({ s, now, half }) {
      const H = 124, calm = ramp(s, 0.2, 6.2), rough = 1 - calm; sky(1); hills(H, L, R, 1); shade(H, 290, '#24406f', '#0a1126'); g.fillRect(L, H, R - L, 600);
      // 倒影：山和星，水越静越清楚
      g.save(); g.beginPath(); g.rect(L, H, R - L, 400); g.clip(); g.save(); g.translate(0, H * 2); g.scale(1, -1); g.globalAlpha = 1; hills(H, L, R, 0.6 * calm); g.restore();
      for (const [x, v, r, t] of FLAKES) { if (Math.abs(x - 200) > half + 5) continue; const y = H + 30 + v * 140, wob = Math.sin(now * 3 + t) * 7 * rough; ell(x + wob, y, r * (1 + rough), r); fill(`rgba(226,236,255,${(0.35 + 0.55 * calm) * (0.25 + 0.75 * calm)})`); if (r > 1.5) { const q = r * 3 * calm; seg(x - q, y, x + q, y, LAMP, 0.6 * calm, 0.6); seg(x, y - q, x, y + q, LAMP, 0.6 * calm, 0.6); } }
      wide(200, 190, 70, 0.7 * calm, 1); light(200, 178, 7, GOLD, 0.75 * calm); g.restore();
      for (let n = 0; n < 9; n++) { const y = H + 4 + n * n * 2.1; path(Array.from({ length: 156 }, (_, k) => { const x = L + k * 8; return [x, y + (Math.sin(x * 0.06 + now * 2.4 + n * 1.7) * 3.4 + Math.sin(x * 0.023 - now * 1.6 + n) * 3) * rough * (0.4 + n * 0.12)]; })); ink(LAMP, 0.12 + 0.55 * rough, 0.9); }
      if (rough > 0.02) for (const [x, y, o] of [[110, 178, 0], [282, 196, 0.4], [205, 236, 0.7], [-80, 200, 0.2], [470, 180, 0.6], [620, 226, 0.1], [-240, 214, 0.5]]) for (let n = 0; n < 4; n++) { const t = (now * 0.3 + n / 4 + o) % 1; ell(x, y, 6 + t * 62, 2 + t * 16); ink(LAMP, 0.9 * (1 - t) * rough, 1.4); }
      sage(200, H - 14, 8.5, now);
    },
    // 万物一起长起来，又一起落回去
    field({ s, now, half }) {
      const H = 206, up = ramp(s, 0, 3.6), back = ramp(s, 4.2, 8), hue = mix(LEAF, AUT, ramp(s, 3.7, 5.2)); sky(1); hills(H, L, R, 1); ground(H); tufts(H + 6, 288, half, 0.3);
      for (const [x, y, z, t] of [[74, H + 2, 1.12, 0], [322, H + 3, 1.22, 2], [-44, H + 2, 1.05, 4], [446, H + 2, 1, 1], [-170, H + 3, 1.25, 3], [560, H + 2, 1.15, 5], [-300, H + 2, 1, 2], [680, H + 2, 1.2, 0]]) if (Math.abs(x - 200) < half + 70) tree(x, y, z * lerp(0.12, 1, up), { leaf: up, hue, fall: back, now, t });
      [[136, 222, 1], [262, 224, 1.1], [40, 242, 1.15], [360, 246, 1.1], [168, 246, 0.95], [-90, 236, 1.1], [500, 240, 1.1], [-230, 240, 1], [620, 240, 1.1]].forEach(([x, y, z], n) => { if (Math.abs(x - 200) < half + 30) flower(x, y, z, { up, wilt: back, now, t: n * 1.3, dry: '216,150,150', c: n % 2 ? '246,206,190' : '222,196,240' }); });
      [[108, 240, 1], [294, 246, 1.1], [236, 252, 0.9], [8, 226, 1], [396, 226, 1], [-130, 250, 1.1], [540, 250, 1.1], [-20, 250, 1], [440, 250, 1.1], [700, 246, 1.1], [-340, 246, 1.1]].forEach(([x, y, z], n) => { if (Math.abs(x - 200) < half + 30) grass(x, y, z, { up, wilt: back, now, t: n, dry: '198,186,128' }); });
      sage(200, 200, 8.5, now);
    },
    // 把地切开看：那点金光从枝叶里沿着茎退下去，各回各的根
    root({ s, now, half }) {
      const H = 134, fall = ramp(s, 0.3, 4), go = ramp(s, 2, 5.4), lit = ramp(s, 4.8, 7.6), hue = AUT; sky(1); hills(H, L, R, 0.7); soil(H, half);
      const glow = (x, top, down, r) => { const y = lerp(top, H + down, go); haze(x, y, r * lerp(2.6, 3.4, lit), 0.75); light(x, y, 5.5, GOLD, 1); if (go > 0.03) seg(x, top, x, y, GOLD, 0.45 * go * (1 - lit), 1.4); };
      const T = [[200, 0.98], [-110, 0.9], [510, 0.95], [-330, 0.9], [730, 0.9]], F = [[78, 1.45], [420, 1.4], [-210, 1.4], [620, 1.4]], G = [[322, 1.35], [-20, 1.4], [-270, 1.4], [680, 1.3]];
      for (const [x, z] of T) if (Math.abs(x - 200) < half + 60) { root(x, H, z * 1.25, lit); tree(x, H, z, { leaf: 1, hue, fall, now, pile: 3, lit: 0.3 * (1 - go) }); glow(x, H - 70 * z, 16, 13); }
      for (const [x, z] of F) if (Math.abs(x - 200) < half + 40) { root(x, H, 0.95, lit); flower(x, H, z, { wilt: fall, now, dry: BARK }); glow(x, H - 48, 20, 8); }
      for (const [x, z] of G) if (Math.abs(x - 200) < half + 40) { root(x, H, 0.8, lit); grass(x, H, z, { wilt: fall, now, dry: BARK }); glow(x, H - 34, 18, 8); }
    },
    // 上面刮大风，底下的根一动不动
    still({ s, now, half }) {
      const H = 108, blow = ramp(s, 0, 1.6), gust = (18 + Math.sin(now * 3.1) * 9 + Math.sin(now * 7.3) * 4) * blow; sky(0.6); hills(H, L, R, 0.8); soil(H, half);
      const lit = ramp(s, 0.8, 5); haze(200, H + 58, 140, 0.9 * lit); root(200, H, 2.15, lit); light(200, H + 20, 8, GOLD, 1); haze(200, H + 20, 60, 0.6);
      for (const [x, z] of [[-60, 0.8], [460, 0.85], [-230, 0.9], [630, 0.85]]) if (Math.abs(x - 200) < half + 60) { root(x, H, 1.5, lit * 0.8); tree(x, H, z, { leaf: 0, sway: gust * 1.4, now: 0 }); }
      tree(200, H, 0.98, { leaf: 0, sway: gust * 1.7, now: 0 });
      for (let n = 0; n < 26; n++) { const t = (now * (0.35 + (n % 5) * 0.06) + n * 0.381) % 1, x = L + t * (R - L + 200) - 100, y = 8 + ((n * 37) % 88), w = 60 + (n % 4) * 24; if (Math.abs(x - 200) > half + 90) continue; g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 0.6, y - 7, x - w * 0.3, y + 7, x, y); if (n % 3 === 0) g.arc(x, y - 5, 5, Math.PI / 2, -Math.PI * 0.8, true); ink(LAMP, 0.7 * blow, n % 2 ? 1 : 1.6); }
    },
    // 从大树一步步退回种子
    origin({ s, now, half }) {
      const H = 184; sky(1); hills(H, L, R, 0.8); soil(H, half);
      const X = [316, 212, 136, 66], hop = [0.8, 2.6, 4.4], k = hop.map((h) => ramp(s, h, h + 1.5)), gone = (n) => 1 - 0.62 * k[n], Y = [H - 78, H - 40, H - 22, H + 26];
      const arc = (n, u) => [lerp(X[n], X[n + 1], u), lerp(Y[n], Y[n + 1], u) - Math.sin(Math.PI * u) * [34, 34, 26][n]];
      root(X[0], H, 1.05, 0, gone(0)); tree(X[0], H, 1.04, { now, a: gone(0) }); root(X[1], H, 0.6, 0, gone(1)); tree(X[1], H, 0.54, { now, t: 2, a: gone(1), hue: mix(LEAF, FRESH, 0.5) }); root(X[2], H, 0.32, 0, gone(2)); sprout(X[2], H, 1.05, now, gone(2));
      haze(X[3], Y[3], 60, 0.25 + 0.95 * k[2]); seed(X[3], Y[3], 1.55, '250,220,160', 1, 0.3); if (k[2] > 0.6) for (let n = 0; n < 2; n++) { const t = (now * 0.3 + n / 2) % 1; ring(X[3], Y[3], 16 + t * 24, GOLD, 0.7 * (1 - t) * ramp(k[2], 0.6, 1), 1.1); }
      for (let n = 0; n < 3; n++) if (k[n] > 0.02) { path(Array.from({ length: 25 }, (_, m) => arc(n, (m / 24) * k[n]))); ink(GOLD, 0.85, 1.7); if (k[n] > 0.97 && n < 2) { const [x, y] = arc(n, 0.55), [x1, y1] = arc(n, 0.5), t = Math.atan2(y - y1, x - x1); at(x, y, t, () => { path([[-6, -5], [2, 0], [-6, 5]]); ink(GOLD, 1, 1.7); }); } }
      const n = s < hop[1] ? 0 : s < hop[2] ? 1 : 2; sage(...arc(n, k[n]), 7, now);
    },
    // 四季转成一个圆，一圈又一圈
    year({ s, now }) {
      const C = [200, 138], RR = 82, RX = 108, r = 36; sky(1); hills(262, L, R, 0.7); ground(262, 0.4); haze(...C, 170, 0.35);
      if (s < 8) spun = now; const turn = (s / 8) * TAU + (now - spun) * 0.78, go = Math.min(TAU, turn), pos = -Math.PI / 2 + turn; for (const [d, a, w] of [[0, 0.9, 2], [5, 0.3, 0.8], [-5, 0.3, 0.8]]) { ell(...C, RX + d, RR + d); ink(PALE, a * 0.35, w * 0.6); ell(...C, RX + d, RR + d, 0, -Math.PI / 2, -Math.PI / 2 + go); ink(GOLD, a, w); }
      for (let n = 0; n < 4; n++) if (go > ((n + 0.5) / 4) * TAU) { const t = -Math.PI / 4 + (n * Math.PI) / 2; at(C[0] + Math.cos(t) * RX, C[1] + Math.sin(t) * RR, Math.atan2(Math.cos(t) * RR, -Math.sin(t) * RX), () => { path([[-6, -7], [4, 0], [-6, 7]]); ink(GOLD, 1, 2.2); }); }
      for (let n = 0; n < 4; n++) { // 上春、右夏、下秋、左冬
        const t = -Math.PI / 2 + (n * Math.PI) / 2, x = C[0] + Math.cos(t) * RX, y = C[1] + Math.sin(t) * RR, k = ramp(s, n * 2 - 0.5, n * 2 + 1), near = Math.max(0, Math.cos(pos - t)) ** 6;
        g.save(); g.globalAlpha = 1; ell(x, y, r, r); fill('#0e1833'); g.clip();
        const gy = y + 19; g.fillStyle = ['#1c3440', '#1b3a40', '#3a2c30', SNOW][n]; g.fillRect(x - r, gy, r * 2, r); seg(x - r, gy, x + r, gy, [FRESH, LEAF, AUT, '240,246,255'][n], 0.9, 1);
        g.globalAlpha = 1; if (n === 0) tree(x, gy, 0.42, { leaf: 0.55 * k, hue: FRESH, now }); if (n === 1) tree(x, gy, 0.46, { leaf: 1.35 * k, now }); if (n === 2) tree(x, gy, 0.44, { leaf: 1.1, hue: AUT, fall: 0.62 * k, now }); if (n === 3) { tree(x, gy, 0.43, { leaf: 0, snow: 1.4, now }); for (let m = 0; m < 12; m++) { ell(x - 30 + ((m * 23) % 60), y - 34 + ((m * 0.37 + now * 0.12) % 1) * 52, 1.2, 1.2); fill('rgba(236,243,255,0.9)'); } }
        if (k < 1) { g.fillStyle = `rgba(10,16,34,${0.9 * (1 - k)})`; g.fillRect(x - r, y - r, r * 2, r * 2); } g.restore(); ring(x, y, r, mix(PALE, GOLD, near), 0.95, 1.6 + near * 1.6); if (near > 0.05) haze(x, y, r * 1.9, 0.4 * near);
      }
      light(C[0] + Math.cos(pos) * RX, C[1] + Math.sin(pos) * RR, 6.5, GOLD, 1);
    },
    // 雪底下的根还活着，他看得见
    snow({ s, now, half }) {
      const Y = 146, see = ramp(s, 1, 5); sky(0.8); hills(Y, L, R, 0.9); const { f, top } = snowfield(Y, half);
      for (const [x, z] of [[118, 1.02], [-60, 0.85], [452, 0.9], [-220, 1], [610, 1]]) if (Math.abs(x - 200) < half + 60) tree(x, f(x) + 3, z, { leaf: 0, snow: 1, now: 0 });
      path([...top, [R, 700], [L, 700]]); g.closePath(); fill('#1a1b2c');
      const sn = [...top, ...top.map(([x, y]) => [x, y + 25 + Math.sin(x * 0.03) * 4]).reverse()]; path(sn); g.closePath(); fill(SNOW); path(top); ink('244,249,255', 1, 1.6);
      for (const [x, v, r, t] of PEBBLES) if (Math.abs(x - 200) < half + 10 && v > 0.12) { ell(x, Y + 26 + v * 120, r * 1.3, r); ink(BARK, 0.22, 0.7); }
      // 他看得见：雪底下的根是活的，种子冒着芽
      const C = [128, 196]; if (see > 0.01) {
        path([[166, f(166) - 14], [70, 262], [236, 262]]); g.closePath(); shade(Y - 14, 262, `rgba(${GOLD},${0.34 * see})`, `rgba(${GOLD},0)`); g.fill(); wide(...C, 100, 0.85 * see, 1.2);
      }
      root(118, Y + 14, 1.5, see, 0.25 + 0.75 * see);
      for (const [x, y] of [[190, 206], [214, 228], [186, 244]]) { seed(x, y, 0.95, '250,220,160', 0.15 + 0.85 * see, 0.4); const h = 15 * see; g.beginPath(); g.moveTo(x + 2, y - 3); g.quadraticCurveTo(x + 7, y - 3 - h * 0.6, x + 3, y - 3 - h); ink(FRESH, see, 2); if (see > 0.6) { ell(x + 6, y - 3 - h, 3.6, 1.8, -0.4); fill(`rgba(${FRESH},${see})`); } }
      // 收好的种子：盖着盖子，罐底埋在雪里
      at(284, f(284) + 11, 0, () => pot(() => { haze(0, -20, 38, 0.7); for (let m = 0; m < 5; m++) for (let n = 0; n < 6; n++) seed(-26 + n * 10.4 + (m % 2) * 5, -4 - m * 6.2, 0.68, '250,220,160', 1, ((n * 5 + m * 3) % 7) * 0.12 - 0.35); }, 1));
      path([[250, f(250) + 8], [262, f(262) + 5], [284, f(284) + 8], [306, f(306) + 5], [318, f(318) + 8], [312, f(312) + 14], [256, f(256) + 14]]); g.closePath(); fill(SNOW); sage(166, f(166) - 15, 8.5, now); flakes(half, Y, 0.8, now);
    },
    // 不管时节，把种子撒进大雪里，全冻坏了
    sow({ s, now, half }) {
      const Y = 172; sky(0.4); hills(Y, L, R, 0.9); const { f, top } = snowfield(Y, half);
      for (const [x, z] of [[360, 0.9], [-70, 0.95], [480, 1.05], [-230, 1], [620, 0.9]]) if (Math.abs(x - 200) < half + 60) tree(x, f(x) + 3, z, { leaf: 0, snow: 1, now: 0, sway: 10 + Math.sin(now * 3) * 5 });
      path([...top, [R, 700], [L, 700]]); g.closePath(); shade(Y, 290, SNOW, '#7f97c4'); g.fill(); path(top); ink('244,249,255', 1, 1.6); for (let n = 1; n < 6; n++) { path(top.map(([x, y]) => [x, y + n * n * 3.6 + Math.sin(x * 0.03 + n) * 2])); ink('104,128,178', 0.4, 0.9); }
      const q = seeded(1637), px = 132, py = f(132) - 18;
      for (let n = 0; n < 12; n++) { const x1 = 160 + q() * 184, y1 = 192 + q() * 56, o = 0.6 + n * 0.23, k = cl((s - o) / 1.1), z = 1.4 + q() * 0.4, rot = q() * 3, cold = ramp(s, 3.4 + q() * 1.2, 5.2 + q() * 1.2); if (k <= 0) continue; const x = lerp(px, x1, k), y = lerp(py, y1, k) - Math.sin(Math.PI * k) * 62;
        if (k >= 1) { ell(x1, y1 + 4, 14, 5); fill('rgba(92,116,168,0.75)'); }
        seed(x, y, z, k < 1 ? '255,214,130' : mix('150,92,26', '78,84,116', cold), 1, rot + k * 4);
        if (cold > 0.2) for (let m = 0; m < 2; m++) { const t = 0.8 + (m / 2) * Math.PI + rot; const w = 6 * cold; seg(x1 - Math.cos(t) * w, y1 - Math.sin(t) * w, x1 + Math.cos(t) * w, y1 + Math.sin(t) * w, '250,253,255', 0.95 * cold, 1.2); } }
      // 倒空了的罐子
      at(38, f(38) + 26, lerp(0, 1.42, ramp(s, 0.8, 2.6)), () => { g.scale(0.92, 0.92); pot(); });
      const bad = ramp(s, 5, 7); if (bad > 0.02) { haze(px, py, 60, 0.6 * bad, RED); for (let n = 0; n < 11; n++) { const t = (n / 11) * TAU + 0.15, w = 0.07, r0 = lerp(48, 15, bad), r1 = r0 + 24; path([[px + Math.cos(t - w) * r1, py + Math.sin(t - w) * r1], [px + Math.cos(t) * r0, py + Math.sin(t) * r0], [px + Math.cos(t + w) * r1, py + Math.sin(t + w) * r1]]); g.closePath(); fill(`rgba(${RED},${0.9 * bad})`); } }
      folk(px, py, 8); flakes(half, 280, 0.9, now, 1);
    },
    // 分水：来的人有大有小，碗里的水一样高
    fair({ s, now, half }) {
      const H = 214, X = [56, 128, 200, 272, 344], SZ = [9, 4.5, 7, 3.6, 10.5]; sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 14, 288, half, 0.3);
      const one = 1.3, i = Math.min(4, Math.floor(Math.max(0, s - 0.4) / one)), u = cl((s - 0.4 - i * one) / one), end = ramp(s, 6.9, 7.8), jx = lerp(i ? lerp(X[i - 1], X[i], ramp(u, 0, 0.28)) : X[0], 200, end), pour = s > 0.4 && s < 6.9 ? ramp(u, 0.26, 0.34) * (1 - ramp(u, 0.9, 1)) : 0;
      X.forEach((x, n) => {
        const lv = n < i ? 1 : n === i ? ramp(u, 0.3, 0.95) : 0, by = H - 4;
        const bowl = () => { g.beginPath(); g.moveTo(x - 27, by - 34); g.quadraticCurveTo(x - 25, by - 4, x - 10, by - 3); g.lineTo(x + 10, by - 3); g.quadraticCurveTo(x + 25, by - 4, x + 27, by - 34); g.closePath(); };
        bowl(); fill('#17223f'); g.save(); g.clip(); if (lv > 0.01) { const y = lerp(by - 3, by - 25, lv); g.fillStyle = '#4a86c8'; g.fillRect(x - 30, y, 60, 40); seg(x - 30, y, x + 30, y, '226,240,255', 1, 1.6); for (let m = 1; m < 4; m++) seg(x - 16 + m * 3, y + m * 5, x + 10 - m * 2, y + m * 5, LAMP, 0.4, 0.7); } g.restore(); bowl(); ink(LAMP, 1, 1.7); seg(x - 11, by, x + 11, by, LAMP, 1, 2.6);
        folk(x, H + 28, SZ[n]);
      });
      const line = ramp(s, 6.6, 7.8); if (line > 0.02) dashes([[200 - 180 * line, H - 29], [200 + 180 * line, H - 29]], 1, GOLD, 1.7);
      if (pour > 0.02) { seg(jx, 117, jx, H - 8, '150,196,240', pour, 3.4); seg(jx - 0.8, 117, jx - 0.8, H - 8, '232,244,255', pour, 1); }
      // 罐子斜过来，口正对着碗
      const tilt = -1.95 * pour; at(jx + 21 * pour, 112 - 14 * pour, tilt, () => { g.translate(0, 22); g.scale(0.82, 0.82); pot(() => { g.save(); g.translate(0, -30); g.rotate(-tilt); g.fillStyle = '#4a86c8'; g.fillRect(-60, pour * 2 + i * 3, 120, 90); g.restore(); }); }); sage(jx + 36 * pour, 72 - 10 * pour, 8, now);
    },
    // 一个也不漏：金线把大家连起来，最远的那个也接回来
    whole({ s, now, half }) {
      const H = 112, C = [200, 186], RX = 142, RY = 56, N = 12; sky(1); hills(H, L, R, 1); shade(H, 290, '#182443', '#0d1530'); g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.6, 1); tufts(H + 10, 288, half, 0.28);
      const LAST = 8, back = ramp(s, 4.1, 5.8), P = Array.from({ length: N }, (_, n) => { const t = Math.PI / 2 + (n / N) * TAU; return [C[0] + Math.cos(t) * RX, C[1] + Math.sin(t) * RY]; }), home = P[LAST], far = [326, 66];
      // 远处的小山头，那个人站在上面
g.save(); g.translate(-26, 0); g.beginPath(); g.moveTo(286, H + 1); g.quadraticCurveTo(326, 76, 352, 73); g.quadraticCurveTo(382, 76, 424, H + 1); g.closePath(); fill('#1d2a4e'); ink(PALE, 0.9, 1.3); for (let n = 1; n < 4; n++) { g.beginPath(); g.moveTo(300 + n * 9, H); g.quadraticCurveTo(330 + n * 5, 78 + n * 9, 352, 76 + n * 9); g.quadraticCurveTo(376 - n * 4, 79 + n * 9, 408 - n * 8, H); ink(PALE, 0.25, 0.7); } g.restore();
      P[LAST] = [lerp(far[0], home[0], back), lerp(far[1], home[1], back)];
      wide(...C, 78, 0.95 * ramp(s, 6, 7.8), 2);
      const go = s < 4.1 ? cl((s - 0.4) / 3.5) * LAST : lerp(LAST, N, ramp(s, 5.6, 7.4)); const pts = [P[0]]; // 金线走到第几个人
      for (let n = 0; n < N; n++) for (let m = 1; m <= 10; m++) { const v = n + m / 10; if (v > go) break; const t = Math.PI / 2 + (v / N) * TAU, on = [C[0] + Math.cos(t) * RX, C[1] + Math.sin(t) * RY], pull = Math.max(0, 1 - Math.abs(v - LAST)); pts.push([on[0] + (P[LAST][0] - home[0]) * pull, on[1] + (P[LAST][1] - home[1]) * pull]); }
      if (pts.length > 1) { path(pts); ink(GOLD, 0.25, 6); path(pts); ink(GOLD, 1, 2); }
      P.map((v, n) => [v, n]).sort((a, b) => a[0][1] - b[0][1]).forEach(([[x, y], n]) => { if (n) { if (go >= n) ring(x, y, 11, GOLD, 0.9, 1.3); folk(x, y, 5 + ((n * 5) % 4) * 0.8); } }); sage(...P[0], 8.5, now);
    },
    // 地上的圆升上去，和天上的圆合成一个；圆的边化开，只剩一片金光
    sky({ s, now, half }) {
      const H = 212, up = ramp(s, 0.5, 3.8), melt = ramp(s, 4.4, 7.6), T = [200, 84]; sky(1);
      // 天上的圆：星星绕着转
      const q = seeded(1657); for (let n = 0; n < 46; n++) { const rr = [104, 74, 44][n % 3] + (q() - 0.5) * 7, t = q() * TAU + now * 0.07, len = 0.12 + q() * 0.2; g.beginPath(); g.ellipse(...T, rr * 1.35, rr * 0.62, 0, t - len, t); ink(LAMP, 0.45 * (1 - 0.6 * melt), 0.9); ell(T[0] + Math.cos(t) * rr * 1.35, T[1] + Math.sin(t) * rr * 0.62, 1.7, 1.7); fill('rgba(236,243,255,0.95)'); }
      ell(...T, 140, 64); ink(LAMP, 0.95 * (1 - melt), 1.8);
      if (melt > 0.01) { wide(200, 130, 210, 1.05 * melt, 1.9); wide(200, 130, 420, 0.5 * melt, 1.7); }
      hills(H, L, R, 1); g.fillStyle = `rgb(${mix('17,26,51', '66,58,58', melt)})`; g.fillRect(L, H, R - L, 700); seg(L, H, R, H, mix(PALE, GOLD, melt), 0.9, 1.3); tufts(H + 6, 288, half, 0.35);
      const put = [[40, 0.62], [362, 0.68], [-90, 0.8], [500, 0.75], [-260, 0.8], [660, 0.8]]; for (const [x, z] of put) if (Math.abs(x - 200) < half + 50) tree(x, H + 2, z, { now, t: x, hue: mix(LEAF, '244,222,150', melt * 0.7) });
      for (const [x, z] of [[96, 0.72], [300, 0.66], [-20, 0.7], [430, 0.7], [-180, 0.8], [580, 0.75]]) if (Math.abs(x - 200) < half + 40) house(x, H + 3, z);
      const cy = lerp(240, T[1], ease(up)), rx = lerp(104, 140, up), ry = lerp(20, 64, up), a = 1 - 0.45 * melt;
      if (up < 0.99) for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU; seg(200 + Math.cos(t) * 104, 240 + Math.sin(t) * 20, 200 + Math.cos(t) * rx, cy + Math.sin(t) * ry, GOLD, 0.6 * Math.sin(Math.PI * up), 1.1); }
      if (a > 0.01) { for (const w of [8, 16, 26]) { ell(200, cy, rx, ry); ink('255,226,158', w === 8 ? 0.25 : 0.16 * melt, w); } ell(200, cy, rx, ry); ink(mix(GOLD, '255,236,190', melt), a, 2.6); }
      for (let n = 1; n < 12; n++) { const t = Math.PI / 2 + (n / 12) * TAU; folk(200 + Math.cos(t) * 104, 240 + Math.sin(t) * 20, 4); } sage(200, 260 - 2, 7.5, now);
    },
    // 一辈子的路：春、夏、秋、冬，又到春天，一步一步都安稳
    road({ s, now, half }) {
      const H = 190, W = 82; sky(1); hills(H, L, R, 1);
      const way = (x) => 232 + Math.sin(x * 0.024) * 9, COL = ['#24464a', '#1a3a42', '#43332f', '#8ea2cc']; // 春 夏 秋 冬
      g.fillStyle = LAND; g.fillRect(L, H, R - L, 700);
      const x0 = 200 - W * 2.5; for (let n = -6; n < 11; n++) { const x = x0 + n * W, c = ((n % 4) + 4) % 4; if (x > 200 + half + 5 || x + W < 200 - half - 5) continue; const q = g.createLinearGradient(x - W * 0.4, 0, x + W * 0.4, 0); q.addColorStop(0, COL[(c + 3) % 4]); q.addColorStop(1, COL[c]); g.fillStyle = q; g.fillRect(x - W * 0.4, H, W + 1, 700); }
      { const q = g.createLinearGradient(0, H + 14, 0, 262); q.addColorStop(0, 'rgba(17,26,51,0)'); q.addColorStop(1, 'rgba(17,26,51,1)'); g.fillStyle = q; g.fillRect(L, H + 14, R - L, 700); } seg(L, H, R, H, PALE, 0.8, 1.2);
      for (let n = -6; n < 11; n++) { const x = x0 + (n + 0.5) * W, c = ((n % 4) + 4) % 4; if (Math.abs(x - 200) > half + 60) continue; tree(x, H + 4, 0.86, { leaf: [0.65, 1.15, 0.9, 0][c], hue: [FRESH, LEAF, AUT, LEAF][c], fall: c === 2 ? 0.5 + 0.06 * Math.sin(now * 0.6) : 0, snow: c === 3 ? 1 : 0, now, t: n });
        if (c === 0) for (const d of [-26, 22]) flower(x + d, H + 16, 0.55, { now, t: d }); if (c === 1) for (const d of [-28, 26]) grass(x + d, H + 16, 0.7, { now, t: d });
        if (c === 3) for (let m = 0; m < 26; m++) { const [, a, b] = PEBBLES[m]; ell(x - W * 0.45 + a * W * 0.9, 50 + ((b * 0.7 + now * 0.07) % 1) * 160, 1.3, 1.3); fill('rgba(240,246,255,0.95)'); } }
      // 路
      const edge = (d) => { const p = []; for (let x = L; x <= R; x += 10) p.push([x, way(x) + d]); return p; }; path([...edge(-9), ...edge(11).reverse()]); g.closePath(); fill('#8d86a0'); for (const d of [-9, 11]) { path(edge(d)); ink('232,226,240', 0.95, 1.3); } path(edge(1)); ink('66,60,88', 0.35, 0.8);
      const x = lerp(14, 356, ramp(s, 0.2, 7.6)); for (let m = 14, n = 0; m < x - 8; m += 13, n++) { ell(m, way(m) + (n % 2 ? 4 : -2), 3.4, 1.9); fill('rgba(255,214,120,1)'); }
      haze(x, way(x) - 6, 56, 0.8); ring(x, way(x) - 7, 17, GOLD, 0.8, 1.2); sage(x, way(x) - 7, 8.5, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
