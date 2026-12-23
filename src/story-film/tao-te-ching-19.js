// 《道德经》第 19 章的画面：弯来弯去的水渠拆直了，一棵庄稼变成一百棵；高台撤了，提灯的人回家；宝贝收走了，墙外的人也散了；三块划掉的木牌，大家东张西望，再围到金光旁边；没染的白绸，绸子后面没雕的原木；圈在身边的罐子分出去；虚线的念头一个个淡掉。没有情节，只画经文说的「放下什么，回来什么」。
// 和第 1 到 18 章同一套说法：看得见的东西 = 蓝白线，百姓 = 蓝白光点，管事的人 = 紫光（第 17 章），硬加上去的、动歪脑筋的 = 橙色（第 10、18 章），被捧起来 = 从上面照下来的一束暖白光（第 3 章），仁义孝慈 = 手里的小油灯（第 18 章），虚线 = 只在心里、没有去做的（第 14、15、17 章），道 = 金光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '第一样是聪明', set: 'field', dur: 7, p: { knot: 1 } },
  { at: '抛开聪明', set: 'field', dur: 7, p: { knot: 0 } },
  { at: '百姓能得到百倍的好处', set: 'field', dur: 7, p: { knot: 0, grow: 1 } },
  { at: '抛开仁', set: 'stage', dur: 7, p: { down: 1 } },
  { at: '百姓会重新孝顺慈爱', set: 'stage', dur: 7, p: { down: 1, home: 1 } },
  { at: '抛开技巧', set: 'shop', dur: 7, p: { plain: 1 } },
  { at: '盗贼就没有了', set: 'shop', dur: 7, p: { plain: 1, calm: 1 } },
  { at: '这三条拿来作为条文还不够', set: 'rule', dur: 7, p: {} },
  { at: '所以要让人有所归依', set: 'rule', dur: 7, p: { home: 1 } },
  { at: '外表显出素', set: 'silk', dur: 8, p: {} },
  { at: '内里守住朴', set: 'silk', dur: 7, p: { open: 1 } },
  { at: '少一点私心', set: 'self', dur: 7, p: {} },
  { at: '少一点欲望', set: 'want', dur: 8, p: {} },
];
const START = { field: { knot: 0, grow: 0 }, stage: { down: 0, home: 0 }, shop: { plain: 0, calm: 0 }, rule: { home: 0 }, silk: { open: 0 }, self: { x: 0 }, want: { x: 0 } };

const LAND = '#111a33', LEAF = '150,206,186', BARK = '196,178,176', SLY = '246,150,84', RICE = '246,232,204', RULER = '198,160,246', WATER = '96,160,232', WHITE = '255,244,220', GRAINWOOD = '222,178,136';
const mix = (a, b, k) => { const p = a.split(','), q = b.split(','); return p.map((v, n) => Math.round(lerp(+v, +q[n], cl(k)))).join(','); };
const TUFTS = (() => { const q = seeded(1801); return Array.from({ length: 190 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
const TREE = (() => {
  const q = seeded(1721), limbs = [], leaves = [];
  const grow = (x, y, t, len, w, d) => {
    const x1 = x + Math.cos(t) * len, y1 = y + Math.sin(t) * len, b = (q() - 0.5) * len * 0.3;
    limbs.push([x, y, (x + x1) / 2 - Math.sin(t) * b, (y + y1) / 2 + Math.cos(t) * b, x1, y1, w]);
    if (d < 3) for (let n = 0; n < (d ? 2 : 4); n++) leaves.push([x1 + (q() - 0.5) * 17, y1 + (q() - 0.5) * 14, q(), q() * TAU]);
    if (d) { grow(x1, y1, t - 0.3 - q() * 0.3, len * (0.7 + q() * 0.13), w * 0.66, d - 1); grow(x1, y1, t + 0.28 + q() * 0.3, len * (0.7 + q() * 0.13), w * 0.66, d - 1); }
  };
  grow(0, 0, -Math.PI / 2 + 0.03, 31, 4.6, 4);
  return { limbs, leaves };
})();
// 水渠：弯来弯去时走的点，拆直以后全在中间那条线上
const BENDS = [[200, 118], [200, 131], [292, 131], [292, 146], [108, 146], [108, 161], [292, 161], [292, 176], [108, 176], [108, 191], [200, 191], [200, 217]];
const STALKS = (() => { const q = seeded(1907), out = []; for (let r = 0; r < 5; r++) for (let n = 0; n < 20; n++) out.push([64 + n * 14.3 + (r % 2) * 5 + (q() - 0.5) * 5, 221 + r * 12.5 + (q() - 0.5) * 3, 0.85 + q() * 0.3, q()]); return out; })();
const LOST = (() => { const q = seeded(1913); return Array.from({ length: 34 }, (_, n) => [L + 20 + ((n * 0.618) % 1) * (R - L - 40), 176 + q() * 84, q() * TAU, 0.7 + q() * 0.6, q()]); })();
const LOSTMID = (() => { const q = seeded(1931); const ang = ([x, y]) => (Math.atan2((y - 214) * 2.4, x - 200) + TAU) % TAU; return Array.from({ length: 13 }, (_, n) => [28 + n * 28.5 + (q() - 0.5) * 16, 178 + ((n * 0.618) % 1) * 78, q() * TAU, q() < 0.5 ? -1 : 1]).sort((a, b) => ang(a) - ang(b)); })(); // 照方位排好，围过去时不会互相穿过

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.32 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const blade = (x, y, h, c, a) => { for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), c, a, 0.8); };
  const tufts = (y0, y1, half, a = 0.3) => { for (const [x, v, h] of TUFTS) if (Math.abs(x - 200) < half + 10) blade(x, lerp(y0, y1, v), h, PALE, a); };
  const folk = (x, y, r = 5, a = 1) => light(x, y, r, LAMP, a);
  const gaze = (x, y, t, len, a, c = LAMP) => { if (a <= 0.01) return; const q = g.createRadialGradient(x, y, 3, x, y, len); q.addColorStop(0, `rgba(${c},${0.75 * a})`); q.addColorStop(1, `rgba(${c},0)`); g.beginPath(); g.moveTo(x, y); g.arc(x, y, len, t - 0.28, t + 0.28); g.closePath(); g.fillStyle = q; g.fill(); };
  /** 一盏小油灯，灯碟在 (x, y)。glow 照出去多亮 */
  const lamp = (x, y, z, now, glow = 1, a = 1) => {
    if (a <= 0.01) return; haze(x, y - 6 * z, 58 * z * (1 + 0.04 * Math.sin(now * 5)), glow * a);
    at(x, y, 0, () => { g.scale(z, z); g.globalAlpha = cl(a);
      g.beginPath(); g.moveTo(-10, -1); g.quadraticCurveTo(-7, 6, 0, 6); g.quadraticCurveTo(7, 6, 10, -1); g.closePath(); fill('#3a3350'); ink(GOLD, 1, 1.3); seg(0, 6, 0, 10, GOLD, 1, 2); seg(-5, 10.5, 5, 10.5, GOLD, 1, 1.4);
      const w = Math.sin(now * 7) * 0.9 + Math.sin(now * 11) * 0.5; g.beginPath(); g.moveTo(-3.4, -2); g.bezierCurveTo(-5, -8, w - 1, -11, w, -17); g.bezierCurveTo(w + 1.5, -11, 5, -8, 3.4, -2); g.closePath(); fill('rgba(255,206,112,1)'); ell(0, -4.6, 1.7, 3); fill('rgba(255,250,226,1)'); g.globalAlpha = 1; });
  };
  const house = (x, y, z, lit = 1) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.rect(-24, -30, 48, 30); fill('#26335a'); ink(PALE, 0.95, 1.3); for (const h of [-23, -15, -7]) seg(-23, h, 23, h, PALE, 0.2, 0.5); path([[-33, -29], [-18, -50], [18, -50], [33, -29]]); g.closePath(); fill('#17223f'); ink(PALE, 1, 1.4); for (let n = -5; n <= 5; n++) seg(n * 3.4, -49, n * 6, -30, PALE, 0.35, 0.6);
    for (const [wx, w, h, b] of [[-11, 11, 9, -21], [10, 11, 21, -21]]) { g.beginPath(); g.rect(wx - w / 2, b, w, h); fill('#080e1e'); g.globalAlpha = cl(lit); fill('rgba(255,220,146,0.88)'); g.globalAlpha = 1; ink(lit > 0.3 ? GOLD : PALE, 0.8, 0.9); } });
  const tree = (x, y, z, now = 0, hue = LEAF) => at(x, y, 0, () => { g.scale(z, z); const b = (px, py) => px + Math.sin(now * 0.8 + x) * 1.5 * (Math.max(0, -py) / 100) ** 1.5; for (const l of TREE.limbs) { g.beginPath(); g.moveTo(b(l[0], l[1]), l[1]); g.quadraticCurveTo(b(l[2], l[3]), l[3], b(l[4], l[5]), l[5]); ink(BARK, 0.95, l[6]); } for (const [lx, ly, o, r] of TREE.leaves) { ell(b(lx, ly), ly, 5.4, 3, r); fill(`rgba(${hue},${0.45 + 0.4 * o})`); } });
  const dash = (f) => { g.setLineDash?.([4.5, 3.6]); f(); g.setLineDash?.([]); };
  /** 平常的罐子，底在原点，高约 30 */
  const jarp = (x, y, z, a = 1) => at(x, y, 0, () => { g.scale(z, z); g.globalAlpha = cl(a); g.beginPath(); g.moveTo(-7, -30); g.bezierCurveTo(-6, -25, -15, -22, -15, -13); g.bezierCurveTo(-15, -5, -10, -1, -8, 0); g.lineTo(8, 0); g.bezierCurveTo(10, -1, 15, -5, 15, -13); g.bezierCurveTo(15, -22, 6, -25, 7, -30); g.closePath(); fill('#2a3a66'); ink(LAMP, 1, 1.5); seg(-13.5, -18, 13.5, -18, PALE, 0.6, 1); seg(-8, -30, 8, -30, LAMP, 1, 2); g.globalAlpha = 1; });
  const bowl = (x, y, z, a = 1, full = 0) => at(x, y, 0, () => { g.scale(z, z); g.globalAlpha = cl(a); if (full) { ell(0, -9, 10, 6, 0, Math.PI, TAU); fill(`rgba(${RICE},1)`); } g.beginPath(); g.moveTo(-12, -9); g.quadraticCurveTo(-10, 0, -4, 0); g.lineTo(4, 0); g.quadraticCurveTo(10, 0, 12, -9); g.closePath(); fill('#2a3a66'); ink(LAMP, 1, 1.5); g.globalAlpha = 1; });
  /** 稀奇的宝贝：高脚杯、玉璧、一堆珠子；只有轮廓时给虚线用 */
  const cup = () => { g.beginPath(); g.moveTo(-12, -40); g.quadraticCurveTo(-11, -20, -2.5, -17); g.lineTo(-2.5, -6); g.lineTo(-9, 0); g.lineTo(9, 0); g.lineTo(2.5, -6); g.lineTo(2.5, -17); g.quadraticCurveTo(11, -20, 12, -40); g.closePath(); };
  const spark = (x, y, r, a) => { for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU, k = n % 2 ? 0.7 : 1; seg(x + Math.cos(t) * r * 0.72, y + Math.sin(t) * r * 0.72, x + Math.cos(t) * r * (0.75 + 0.32 * k), y + Math.sin(t) * r * (0.75 + 0.32 * k), WHITE, a, 1.2); } };
  const treasure = (k, x, y, z, a = 1) => { if (a <= 0.01) return; at(x, y, 0, () => { g.scale(z, z); g.globalAlpha = cl(a);
    if (k === 0) { cup(); fill('#c99a4c'); ink('255,232,170', 1, 1.5); for (const h of [-34, -28]) seg(-10.5, h, 10.5, h, '120,80,40', 0.8, 1); for (const d of [-6, 0, 6]) { ell(d, -31, 1.6, 1.6); fill('rgba(236,104,84,1)'); } }
    if (k === 1) { ell(0, -18, 17, 17); fill('#7fc0a4'); ink('222,255,240', 1, 1.5); for (const r of [13, 9.5]) { ell(0, -18, r, r); ink('40,92,80', 0.8, 0.9); } ell(0, -18, 5.5, 5.5); fill('#141d3a'); ink('222,255,240', 1, 1.2); }
    if (k === 2) for (const [px, py] of [[-13, -4.5], [-4.4, -4.5], [4.4, -4.5], [13, -4.5], [-8.7, -12], [0, -12], [8.7, -12], [-4.3, -19.5], [4.3, -19.5], [0, -27]]) { ell(px, py, 4.5, 4.5); fill('#ffe9b8'); ink('190,140,70', 1, 0.9); }
    g.globalAlpha = 1; }); };
  /** 剖开的小屋，底在原点，宽 88 */
  const room = (x, y, lit) => at(x, y, 0, () => { g.beginPath(); g.rect(-40, -58, 80, 58); fill('#141d3a'); if (lit > 0.01) haze(0, -14, 40, 0.8 * lit); ink(PALE, 0.95, 1.6); g.beginPath(); g.moveTo(-54, -56); g.quadraticCurveTo(-36, -64, -28, -86); g.lineTo(28, -86); g.quadraticCurveTo(36, -64, 54, -56); g.closePath(); fill('#17223f'); ink(PALE, 1, 1.5); for (let n = -6; n <= 6; n++) seg(n * 4.2, -85, n * 7.2, -58, PALE, 0.33, 0.7); seg(-31, -87, 31, -87, GOLD, 1, 2); });
  const near = (x, half, m = 60) => Math.abs(x - 200) < half + m;
  const wood = (x0, x1, y, r) => {
    const shape = () => { g.beginPath(); g.moveTo(x0, y - r); g.lineTo(x1, y - r); g.lineTo(x1, y + r); g.lineTo(x0, y + r); g.ellipse(x0, y, r * 0.4, r, 0, Math.PI / 2, Math.PI * 1.5); g.closePath(); };
    shape(); const q = g.createLinearGradient(0, y - r, 0, y + r); q.addColorStop(0, '#8a6a54'); q.addColorStop(1, '#3a2c2e'); g.fillStyle = q; g.fill(); g.save(); g.clip();
    for (let n = 0; n < 13; n++) { const yy = y + Math.sin((-1 + (n + 0.5) / 6.5) * 1.5) * r, pts = []; for (let x = x0 - r * 0.4; x <= x1; x += 5) pts.push([x, yy + Math.sin(x * 0.08 + n * 2.1) * r * 0.045]); path(pts); ink(GRAINWOOD, n % 3 ? 0.35 : 0.65, 0.9); }
    g.restore(); shape(); ink(GRAINWOOD, 1, 1.7); ell(x1, y, r * 0.46, r); fill('#ab8870'); ink('250,224,186', 1, 1.7); for (let n = 1; n < 6; n++) { ell(x1, y, r * 0.46 * (1 - n / 6), r * (1 - n / 6)); ink('90,62,48', 0.75, 1); }
  };
  /** 一卷没染的白绸，扎着两道绳 */
  const bolt = (x0, x1, y, r) => {
    g.beginPath(); g.moveTo(x0, y - r); g.lineTo(x1, y - r); g.lineTo(x1, y + r); g.lineTo(x0, y + r); g.ellipse(x0, y, r * 0.4, r, 0, Math.PI / 2, Math.PI * 1.5); g.closePath(); const q = g.createLinearGradient(0, y - r, 0, y + r); q.addColorStop(0, '#fbf9f2'); q.addColorStop(1, '#a9b2cd'); g.fillStyle = q; g.fill(); ink('255,255,250', 1, 1.5);
    for (const k of [-0.5, 0.05, 0.55]) seg(x0 - 3, y + r * k, x1 - 2, y + r * k, '130,140,172', 0.5, 0.9);
    for (const k of [0.2, 0.68]) { const bx = lerp(x0, x1, k); g.beginPath(); g.ellipse(bx, y, r * 0.4, r, 0, Math.PI / 2, Math.PI * 1.5); ink('176,132,92', 1, 3); }
    ell(x1, y, r * 0.46, r); fill('#d9dce8'); ink('255,255,250', 1, 1.5); path(Array.from({ length: 50 }, (_, n) => { const t = (n / 49) * TAU * 3, k = 1 - n / 52; return [x1 + Math.cos(t) * r * 0.46 * k, y + Math.sin(t) * r * k]; })); ink('110,120,156', 0.9, 1);
  };

  return {
    // 水渠：弯来弯去；拆直；一棵变一百棵
    field({ s, now, half, p, B }) {
      const { knot, grow } = p, H = 96; sky(1); hills(H, L, R, 0.9); ground(H, 0.6); tufts(H + 34, 200, half, 0.3);
      // 河：横过整个画面
      g.fillStyle = '#23508a'; g.fillRect(L, 104, R - L, 17); for (const y of [104, 121]) seg(L, y, R, y, LAMP, 0.8, 1.2); for (let n = 0; n < 60; n++) { const x = L + ((n * 137.5 + now * 14) % (R - L)); if (near(x, half, 20)) seg(x, 108 + (n % 4) * 3.2, x + 15, 108 + (n % 4) * 3.2, LAMP, 0.45, 0.9); }
      for (const [x, y, z] of [[-60, 176, 1], [470, 172, 1.05], [-300, 182, 1.1], [700, 180, 1]]) if (near(x, half)) tree(x, y, z, now);
      for (const [x, y, z] of [[-170, 180, 1.1], [580, 176, 1.1], [-390, 178, 1]]) if (near(x, half)) house(x, y, z);
      // 田：中间一块，两边还有别人的田
      const plot = (x0, x1, a, wet) => { g.beginPath(); g.rect(x0, 206, x1 - x0, 110); fill('#33283a'); g.globalAlpha = wet; fill('#234a74'); g.globalAlpha = 1; ink(BARK, a, 2.2); for (let y = 218; y < 300; y += 12.5) seg(x0 + 4, y + 5, x1 - 4, y + 5, BARK, 0.2, 0.8); };
      const wet = 0.65 * (1 - knot * 0.95) * (grow > 0.01 || knot > 0 ? 1 : 0.4); plot(48, 352, 0.95, wet); for (const [a, b] of [[-262, 26], [374, 662], [-430, -284], [684, 830]]) if (near((a + b) / 2, half, 150)) plot(a, b, 0.6, wet * 0.6);
      // 渠
      const pts = BENDS.map(([x, y], n) => [lerp(200, x, ramp(knot, 0.05 + Math.floor(n / 2) * 0.13, 0.4 + Math.floor(n / 2) * 0.13)), y]);
      g.lineJoin = 'round'; path(pts); ink(mix(PALE, SLY, knot * 1.4), 1, 13); path(pts); ink('16,22,42', 1, 10); for (let n = 1; n < pts.length; n++) seg(...pts[n - 1], ...pts[n], WATER, 0.95, Math.max(0.9, 8.5 * (1 - 0.95 * knot * (n / (pts.length - 1)))));
      const long = []; let sum = 0; for (let n = 1; n < pts.length; n++) { const d = Math.hypot(pts[n][0] - pts[n - 1][0], pts[n][1] - pts[n - 1][1]); long.push([sum, d]); sum += d; }
      const drops = Math.round(lerp(5, 26, knot)); for (let n = 0; n < drops; n++) { const u = ((n / drops + (now * 26) / sum) % 1) * sum, k = long.findIndex(([a, d]) => u >= a && u <= a + d); if (k < 0) continue; const f = (u - long[k][0]) / (long[k][1] || 1), r = 1.8 * (1 - 0.7 * knot * (u / sum)); ell(lerp(pts[k][0], pts[k + 1][0], f), lerp(pts[k][1], pts[k + 1][1], f), r, r); fill('rgba(232,244,255,0.95)'); }
      g.fillStyle = '#4684c4'; g.fillRect(195.5, 113, 9, 10); ell(200, 217, lerp(26, 3, knot), lerp(5, 1.2, knot)); fill(`rgba(${WATER},0.9)`); // 接上河，流进田
      // 拐弯处的挡板
      for (const n of [2, 4, 6, 8]) { const a = ramp(knot, 0.35 + n * 0.06, 0.55 + n * 0.06), [x, y] = pts[n], e = BENDS[n][0] > 200 ? 1 : -1; if (a > 0.01) { seg(x + e * 9, y - 5, x + e * 9, y + 20, SLY, a, 4); } }
      // 管事的人
      const M = [340, 160]; const busy = B.p.grow ? 0 : B.p.knot ? 1 : 1 - ramp(s, 3, 5); M[0] += 24 * (1 - busy); haze(...M, 44, 0.2 + 0.4 * busy, RULER); gaze(...M, Math.PI, 40, 0.8 * busy, RULER); light(...M, 8, RULER, 0.7 + 0.3 * busy);
      // 庄稼
      STALKS.forEach(([x, y, z, o], n) => { const one = n === 50, k = one ? 1 : ramp(grow, o * 0.45, 0.55 + o * 0.45); if (k < 0.02) return; const h = 24 * z * k * (one ? lerp(0.85, 1, grow) : 1), w = Math.sin(now * 1.1 + x * 0.05) * 1.6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + w + 3, y - h); ink(LEAF, 1, 1.4); seg(x, y - h * 0.3, x - 4.5, y - h * 0.58, LEAF, 0.9, 1.1); seg(x, y - h * 0.42, x + 4.5, y - h * 0.66, LEAF, 0.9, 1.1); for (let m = 0; m < 4; m++) { ell(x + w + 3 + (m % 2 ? 1.7 : -1.2), y - h + m * 2.7 - 2, 1.9, 2.5, 0.4); fill('rgba(255,216,128,1)'); } });
      if (grow > 0.01) for (const [x0, x1] of [[-256, 20], [380, 656], [-424, -290], [690, 820]]) for (let x = x0; x < x1; x += 13) if (near(x, half, 5)) for (const y of [224, 244, 264]) { const h = 22 * grow; seg(x + (y % 3) * 2, y, x + 2 + (y % 3) * 2, y - h, LEAF, 0.7, 1.1); ell(x + 2.5 + (y % 3) * 2, y - h, 2.2, 3.4); fill(`rgba(255,216,128,${0.8 * grow})`); }
      for (const [x, y] of [[36, 222], [364, 226], [30, 254], [370, 258]]) folk(x, y + Math.sin(now * 2 + x) * 1.2 * grow, 6.4, 0.75 + 0.25 * grow);
    },
    // 高台：提灯等人夸；台撤了；提灯回家
    stage({ s, now, half, p, B }) {
      const { home } = p, down = B.p.home ? 1 : ramp(s, 1.8, 4.8), H = 222, up = 1 - down, go = B.p.home ? ramp(s, 0.2, 4) : 0; sky(1 - 0.2 * up); hills(H - 34, L, R, 0.9); ground(H - 34, 0.5); tufts(H + 4, 288, half);
      const arrive = ramp(go, 0.7, 1);
      for (const [x, z] of [[158, 0.72], [200, 0.72], [242, 0.72]]) { g.globalAlpha = 1; house(x, H - 26, z, arrive); }
      for (const x of [-90, 490, -210, 610, -330, 730]) if (near(x, half)) { room(x, H, arrive); folk(x - 12, H - 9, 7, 0.55 + 0.45 * arrive); if (arrive > 0.01) { folk(x + 16, H - 9, 6, arrive); lamp(x + 2, H - 10, 0.7, now, 1, arrive); } }
      room(62, H, arrive); room(338, H, arrive);
      const top = H + 26 - 62 * up;
      // 光柱与台
      if (up > 0.01) { const q = g.createLinearGradient(0, -60, 0, top); q.addColorStop(0, `rgba(${WHITE},0)`); q.addColorStop(1, `rgba(${WHITE},${0.6 * up})`); path([[172, -80], [228, -80], [262, top], [138, top]]); g.closePath(); g.fillStyle = q; g.fill(); }
      if (up > 0.03) for (let n = 0; n < 3; n++) { const w = 62 + n * 9, h = (62 * up) / 3; g.beginPath(); g.rect(200 - w, top + n * h, w * 2, h); fill(['#3a4a7c', '#30406e', '#273560'][n]); ink(LAMP, 0.95, 1.3); for (let x = 200 - w + 13; x < 200 + w; x += 16) seg(x, top + n * h, x, top + (n + 1) * h, PALE, 0.25, 0.7); }
      // 屋里的老人和孩子
      gaze(46, H - 9, 0, 28, 0.5 + 0.4 * arrive); folk(46, H - 10, 9, 0.75 + 0.25 * arrive); gaze(356, H - 7, Math.PI, 28, 0.5 + 0.4 * arrive); folk(356, H - 8, 5.6, 0.75 + 0.25 * arrive);
      // 台上五个提灯的人
      const TO = [[78, H - 9, 7], [158, H - 22, 3.4], [200, H - 22, 3.4], [242, H - 22, 3.4], [330, H - 9, 7]];
      TO.forEach(([tx, ty, tr], n) => { const x0 = 152 + n * 24, y0 = top - 9, x = lerp(x0, tx, go), y = lerp(y0, ty, go) - Math.sin(Math.PI * go) * (n % 4 ? 0 : -16), r = lerp(7, tr, go), z = r / 7, lift = lerp(17, 1, down), dx = n === 4 ? 14 : n === 0 ? -12 : 0; haze(x, y - 5, 34, 0.45); gaze(x, y, -Math.PI / 2, 30, 0.8 * up); seg(x, y, x + dx * down, y - lift - 3, LAMP, 0.9, 1.3); folk(x, y, r); lamp(x + (n % 4 ? 0 : dx * down), y - lift - (n % 4 ? 9 * z * down : 0) - 5 * up, 0.62 * z, now, 1, 1); });
      // 台下围着看、拍手的人
      for (const [x, y, e] of [[116, 262, 1], [146, 272, 1], [254, 272, -1], [284, 262, -1]]) { const a = 1 - ramp(down, 0.3, 1); gaze(x - e * 60 * (1 - a), y, e > 0 ? -0.7 : Math.PI + 0.7, 32, 0.8 * a); folk(x - e * 60 * (1 - a), y, 6, a); }
    },
    // 架子上的宝贝；墙外的人
    shop({ s, now, half, p, B }) {
      const { calm } = p, plain = B.p.calm ? 1 : ramp(s, 1.6, 5), F = 232; sky(1); hills(F - 40, L, R, 0.9); ground(F - 40, 0.5); tufts(F + 4, 288, half);
      for (const [x, z] of [[-150, 1.1], [-290, 1.1], [620, 1.1], [745, 1]]) if (near(x, half)) tree(x, F, z, now);
      const HOMES = [[318, 196, 0.9], [374, 204, 1], [470, 214, 1.2]]; for (const [x, y, z] of HOMES) house(x, y, z, 0.12 + 0.88 * ramp(calm, 0.6, 1)); if (near(-70, half)) house(-70, F, 1.3);
      // 剖开的大屋
      const X0 = 34, X1 = 232; g.beginPath(); g.rect(X0, 104, X1 - X0, F - 104); fill('#141d3a'); haze(126, 158, 120, 0.75 * (1 - plain)); haze(126, 200, 90, 0.35 * plain); ink(PALE, 0.95, 1.6);
      g.beginPath(); g.moveTo(8, 108); g.quadraticCurveTo(48, 94, 70, 54); g.lineTo(196, 54); g.quadraticCurveTo(218, 94, 258, 108); g.closePath(); fill('#17223f'); ink(PALE, 1, 1.7); for (let n = -8; n <= 8; n++) seg(133 + n * 7.4, 56, 133 + n * 14, 105, PALE, 0.32, 0.8); seg(66, 53, 200, 53, GOLD, 1, 2.4);
      // 架子
      for (const y of [176, 206]) { g.beginPath(); g.rect(52, y, 148, 5); fill('#5a4650'); ink(BARK, 1, 1.1); } for (const x of [54, 198]) seg(x, 130, x, F, BARK, 1, 3);
      const glow = 1 - plain; [[0, 80], [1, 126], [2, 172]].forEach(([k, x], n) => { const up = 26 * ramp(plain, 0, 1); treasure(k, x, 176 - up, 1, 1 - ramp(plain, 0.15, 0.7)); if (glow > 0.3) spark(x, 156 - up, 27 + Math.sin(now * 2.4 + n * 2) * 2, (glow - 0.3) * 1.4); });
      const pl = ramp(plain, 0.5, 1); jarp(80, 176, 1.05, pl); bowl(126, 176, 1.2, pl); jarp(172, 176, 1.05, pl); bowl(80, 206, 0.9); bowl(126, 206, 0.9); bowl(172, 206, 0.9);
      // 门：上了闩；后来开着
      const op = ramp(calm, 0.3, 0.9); g.beginPath(); g.rect(X1 - 5, 152, 10, F - 152); fill('#070c1a'); ink(PALE, 1, 1.4); if (op < 0.98) { g.globalAlpha = 1 - op; g.beginPath(); g.rect(X1 - 6, 152, 12, F - 152); fill('#6a5044'); ink(BARK, 1, 1.4); for (const y of [168, 188, 208]) { seg(X1 - 13, y, X1 + 13, y, GOLD, 1, 4); } g.globalAlpha = 1; }
      if (op > 0.02) { g.globalAlpha = op; path([[X1 + 5, 152], [X1 + 30, 160], [X1 + 30, F + 8], [X1 + 5, F]]); g.closePath(); fill('#6a5044'); ink(BARK, 1, 1.4); seg(X1 + 13, 156, X1 + 13, F + 2, BARK, 0.5, 0.8); seg(X1 + 21, 158, X1 + 21, F + 5, BARK, 0.5, 0.8); haze(X1 + 4, 210, 40, 0.5); g.globalAlpha = 1; }
      // 主人：先守着门，后来坐下来
      const ox = lerp(214, 140, calm), oy = lerp(222, 223, calm); gaze(ox, oy, 0, 24, 0.8 * (1 - calm)); folk(ox, oy, 6.8);
      // 墙外的三个人
      const out = B.p.calm ? ramp(s, 1.2, 5.4) : 0; [[288, 236, 318, 192], [324, 222, 374, 200], [352, 240, 470, 210]].forEach(([x, y, hx, hy], n) => { const c = mix(SLY, LAMP, ramp(calm, 0.1, 0.55)), px = lerp(x + Math.sin(now * 1.3 + n * 2) * 3 * (1 - calm), hx - 12, out), py = lerp(y, hy + 5, out), t = Math.atan2(170 - y, 150 - x); haze(px, py, 38, 0.6 * (1 - calm), SLY); gaze(px, py, t, 52 - 14 * plain, 0.95 * (1 - ramp(calm, 0, 0.4)), SLY); light(px, py, lerp(7, 5, out), c, 1); });
    },
    // 三块划掉的木牌；东张西望；围到金光边
    rule({ s, now, half, p, B }) {
      const { home } = p, H = 160; sky(1); hills(H, L, R, 0.9); ground(H, 0.6); tufts(H + 8, 288, half); haze(200, 214, 220, 0.85 * home); haze(200, 214, 90, 0.7 * home);
      const show = B.p.home ? 1 : ramp(s, 0, 1.2); g.globalAlpha = 1; seg(L, 26 - 20 * home, R, 26 - 20 * home, BARK, 0.9 - 0.6 * home, 3);
      [82, 200, 318].forEach((x, n) => at(x, 26 - 20 * home, Math.sin(now * 0.8 + n * 1.7) * 0.02, () => { const a = show * (1 - 0.62 * home); g.globalAlpha = a; for (const e of [-26, 26]) seg(e, 0, e, 16, BARK, a, 1.4); g.beginPath(); g.roundRect(-44, 14, 88, 86, 4); fill('#4c3b46'); ink('236,210,190', 1, 2); for (let m = 0; m < 5; m++) seg(-41, 26 + m * 16, 41, 27 + m * 16, BARK, 0.16, 0.8); g.globalAlpha = a;
        if (n === 0) { path([[0, 22], [0, 30], [28, 30], [28, 42], [-28, 42], [-28, 54], [28, 54], [28, 66], [-28, 66], [-28, 78], [0, 78], [0, 90]]); ink(SLY, a, 5.5); path([[0, 22], [0, 30], [28, 30], [28, 42], [-28, 42], [-28, 54], [28, 54], [28, 66], [-28, 66], [-28, 78], [0, 78], [0, 90]]); ink('60,110,170', a, 2.4); }
        if (n === 1) { path([[-9, 18], [9, 18], [22, 68], [-22, 68]]); g.closePath(); fill(`rgba(${WHITE},${0.35 * a})`); for (let m = 0; m < 2; m++) { g.beginPath(); g.rect(-24 - m * 6, 68 + m * 11, 48 + m * 12, 11); fill('#3a4a7c'); ink(LAMP, a, 1.2); } lamp(0, 58, 1.1, now, 0.5 * a, a); }
        if (n === 2) { treasure(0, 0, 84, 1.25, a); spark(0, 58, 33, a); }
        const st = B.p.home ? 1 : ramp(s, 1.2 + n * 0.5, 1.9 + n * 0.5); g.globalAlpha = 1; if (st > 0.01) { seg(-38, 94, lerp(-38, 38, st), lerp(94, 20, st), '24,18,30', a, 8); seg(-38, 94, lerp(-38, 38, st), lerp(94, 20, st), '236,104,84', a, 4.4); } g.globalAlpha = 1; }));
      // 人：散着张望；再围过来
      const one = (x0, y0, t0, tx, ty, r, d) => { const x = lerp(x0 + Math.sin(now * 0.35 + t0) * 10, tx, home), y = lerp(y0 + Math.cos(now * 0.3 + t0 * 2) * 4, ty, home), look = t0 + Math.sin(now * 0.9 + t0 * 3) * 1.1 * d; gaze(x, y, look, 27, 0.8 * (1 - ramp(home, 0, 0.5))); gaze(x, y, Math.atan2(214 - y, 200 - x), 27, 0.75 * ramp(home, 0.5, 1), '255,226,160'); folk(x, y, r); };
      LOSTMID.forEach(([x, y, t, d], n) => { const a = (n / 13) * TAU + 0.12; one(x, y, t, 200 + Math.cos(a) * 118, 214 + Math.sin(a) * 42, 6, d); });
      LOST.forEach(([x, y, t, d, o]) => { if (Math.abs(x - 200) < 205 || !near(x, half, 30)) return; one(x, y, t, 200 + (x - 200) * 0.72 + Math.sign(x - 200) * 14, lerp(y, 214, 0.35), 6, o < 0.5 ? -d : d); });
      if (home > 0.02) { g.globalAlpha = ramp(home, 0.3, 1); haze(200, 212, 60, 0.6); bolt(122, 184, 211, 17); wood(220, 266, 211, 21); g.globalAlpha = 1; }
    },
    // 没染的白绸；拉开，里面是原木
    silk({ s, now, half, p, B }) {
      const op = p.open, H = 226; sky(1); hills(H - 26, L, R, 0.9); ground(H - 26, 0.6); tufts(H + 6, 288, half); const Y0 = 52, un = B.p.open ? 1 : ramp(s, 0, 2.2), bright = B.p.open ? 1 : ramp(s, 5.6, 7.4);
      for (const [x, z] of [[-120, 1.2], [520, 1.2], [-280, 1.1], [680, 1.15]]) if (near(x, half)) tree(x, H, z, now);
      haze(200, 140, 200, 0.4 * bright);
      // 绸子后面的原木
      if (op > 0.02) { haze(200, 168, 150, 0.95 * op); for (const x of [148, 246]) { path([[x - 12, 236], [x, 206], [x + 12, 236]]); ink(BARK, 1, 3); } ell(196, 238, 74, 6); fill('rgba(5,9,20,0.55)'); wood(140, 252, 168, 40); const pulse = 0.85 + 0.15 * Math.sin(now * 1.6); haze(194, 168, 62, 0.95 * op * pulse); light(194, 168, 7, GOLD, op * pulse); }
      // 架子
      for (const x of [62, 338]) { seg(x, Y0 - 12, x, 244, BARK, 1, 5); seg(x - 13, 244, x + 13, 244, BARK, 1, 4); }
      // 绸：左右两幅，合着时连成一匹
      const y1 = lerp(Y0 + 8, 224, un), W = lerp(118, 40, op);
      for (const e of [-1, 1]) { const inn = 200 + e * (118 - W), outx = 200 + e * 118, N = 12, wave = (k, y) => Math.sin(k * (5 + op * 16) + now * 0.9 + y * 0.012) * (1.5 + op * 2), low = []; for (let n = 0; n <= N; n++) { const k = n / N; low.push([lerp(inn, outx, k) + Math.sin(now * 0.8) * 1.6, y1 + wave(k * (e > 0 ? 1 : -1), y1) * 2]); }
        path([[inn, Y0], ...low, [outx, Y0]]); g.closePath(); const q = g.createLinearGradient(Math.min(inn, outx), 0, Math.max(inn, outx), 0); for (let n = 0; n <= 6; n++) q.addColorStop(n / 6, n % 2 ? '#c4cbe0' : '#f6f4ec'); g.fillStyle = q; g.fill(); path([[inn, Y0], ...low, [outx, Y0]]); if (op > 0.02) g.closePath(); ink('255,255,250', op > 0.02 ? 1 : 0.6, 1.4);
        for (let n = 1; n < 6; n++) { const x = lerp(inn, outx, n / 6); g.beginPath(); g.moveTo(x, Y0 + 2); g.quadraticCurveTo(x + Math.sin(now * 0.8 + n) * 3, (Y0 + y1) / 2, x + Math.sin(now * 0.8) * 1.6, y1 - 2); ink('120,132,170', 0.45, 0.9); } }
      seg(54, Y0, 346, Y0, '232,206,180', 1, 5);
      // 可以染上去、却没有染的花样
      const f = B.p.open ? 0 : Math.min(ramp(s, 2.2, 3.2), 1 - ramp(s, 5, 6.6)); if (f > 0.01) dash(() => { for (const [x, y] of [[130, 96], [200, 86], [270, 96], [152, 146], [248, 146], [200, 140], [130, 190], [270, 190], [200, 194]]) { g.beginPath(); for (let m = 0; m <= 50; m++) { const t = (m / 50) * TAU, r = 13 + 6 * Math.cos(t * 5); g.lineTo(x + Math.cos(t) * r, y + Math.sin(t) * r); } ink('176,72,96', f, 1.6); ell(x, y, 4, 4); ink('176,72,96', f, 1.3); } });
      // 染缸，没有用上
      const vat = (x, c) => { g.beginPath(); g.moveTo(x - 18, 226); g.quadraticCurveTo(x - 20, 250, x - 12, 258); g.lineTo(x + 12, 258); g.quadraticCurveTo(x + 20, 250, x + 18, 226); g.closePath(); fill('#26335a'); ink(LAMP, 1, 1.5); ell(x, 226, 18, 5.5); fill(`rgb(${c})`); ink(LAMP, 1, 1.4); }; for (const [x, c] of [[28, '176,58,74'], [372, '56,92,190'], [-24, '206,150,52'], [424, '126,70,164']]) vat(x, c);
      // 放在地上的凿子和斧头
      if (op > 0.02) { g.globalAlpha = op; at(150, 251, 0.06, () => { seg(-22, 0, 4, 0, '196,140,100', 1, 6); path([[4, -3.5], [24, -4], [30, 3.5], [4, 3.5]]); g.closePath(); fill('#9fb0d8'); ink(LAMP, 1, 1.2); }); at(250, 253, -0.05, () => { seg(-30, 0, 26, 0, '196,140,100', 1, 5); path([[14, -3], [10, -17], [30, -17], [26, -3]]); g.closePath(); fill('#9fb0d8'); ink(LAMP, 1, 1.2); }); g.globalAlpha = 1; }
    },
    // 圈在身边的罐子，分出去
    self({ s, now, half }) {
      const H = 104, k = ramp(s, 1.8, 5.6), C = [200, 190]; sky(1); hills(H, L, R, 0.9); ground(H, 0.6); tufts(H + 10, 288, half);
      for (const [x, y, z] of [[70, 124, 0.8], [200, 116, 0.75], [330, 124, 0.8], [-90, 160, 1.1], [490, 160, 1.1], [-240, 150, 1.1], [640, 150, 1.1], [-380, 160, 1.1], [770, 160, 1.1]]) if (near(x, half)) house(x, y, z);
      const ringA = 1 - ramp(s, 1.6, 3.6); haze(...C, 110, 0.55 * ringA, SLY); if (ringA > 0.01) { const grow = 1 + 0.25 * (1 - ringA); ell(C[0], C[1] + 4, 92 * grow, 46 * grow); fill(`rgba(${SLY},${0.12 * ringA})`); ink(SLY, ringA, 3.4); for (let n = 0; n < 30; n++) { const t = (n / 30) * TAU, x = C[0] + Math.cos(t) * 92 * grow, y = C[1] + 4 + Math.sin(t) * 46 * grow; seg(x, y + 2, x, y - 11, SLY, ringA, 2.4); } }
      // 旁边的人，每人面前本来是空的
      const FOLK = [[62, 166], [40, 214], [92, 254], [308, 254], [360, 214], [338, 166], [200, 254]], IN = [[142, 184], [136, 212], [166, 222], [234, 222], [264, 212], [258, 184], [200, 230]];
      FOLK.forEach(([x, y]) => { gaze(x, y - 4, Math.atan2(C[1] - y, C[0] - x), 26, 0.8 * (1 - k)); ell(x, y + 5, 9, 3); fill('rgba(5,9,20,0.5)'); folk(x, y - 4, 6.6, 0.7 + 0.3 * k); });
      const JARS = IN.map(([x, y], n) => { const [fx, fy] = FOLK[n], e = fx === 200 ? 1 : fx < 200 ? 1 : -1, q = ramp(s, 1.9 + n * 0.3, 3.7 + n * 0.3); return [lerp(x, fx + e * 21, q), lerp(y, fy + 5, q)]; }); JARS.push([176, 182], [224, 182]);
      const c = mix(SLY, LAMP, k); const all = JARS.map(([x, y]) => [y, () => jarp(x, y, 0.92)]); all.push([200, () => { haze(...C, 40, 0.6 * (1 - k), SLY); light(200, 192, 9, c, 1); }]); all.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f());
    },
    // 虚线的念头，一个个淡掉
    want({ s, now, half }) {
      const H = 212; sky(1); hills(H - 8, L, R, 0.9); ground(H - 8, 0.6); tufts(H + 4, 288, half); for (const [x, z] of [[-60, 1.2], [470, 1.25], [-220, 1.1], [620, 1.15], [-360, 1.1], [760, 1.1]]) if (near(x, half)) tree(x, H + 4, z, now);
      const M = [184, 232], calm = ramp(s, 5.4, 7.4), P = '255,206,160', th = (n) => 1 - ramp(s, 1.6 + n * 0.72, 2.6 + n * 0.72);
      const THINK = [[52, 160, () => { path([[-26, 22], [-26, -2], [26, -2], [26, 22]]); g.closePath(); ink(P, 1, 1.8); path([[-37, -2], [-20, -24], [20, -24], [37, -2]]); g.closePath(); ink(P, 1, 1.8); path([[-7, 22], [-7, 6], [7, 6], [7, 22]]); ink(P, 1, 1.6); }], [98, 78, () => { at(0, 25, 0, () => { g.scale(1.25, 1.25); cup(); ink(P, 1, 1.5); }); }], [200, 46, () => { for (const [x, y] of [[-20, 24], [0, 24], [20, 24], [-10, 3], [10, 3], [0, -18]]) { ell(x, y - 7, 8.6, 8.6); ink(P, 1, 1.6); } }], [302, 78, () => { ell(0, 0, 25, 25); ink(P, 1, 1.8); ell(0, 0, 8, 8); ink(P, 1, 1.6); }], [348, 160, () => { path([[-7, -34], [7, -34], [40, -26], [40, -4], [14, -10], [20, 32], [-20, 32], [-14, -10], [-40, -4], [-40, -26]]); g.closePath(); ink(P, 1, 1.8); path([[-7, -34], [9, -9]]); ink(P, 1, 1.6); path([[7, -34], [-13, -6]]); ink(P, 1, 1.6); seg(-15, -4, 15, -4, P, 1, 1.4); seg(-16, 2, 16, 2, P, 1, 1.4); }]];
      THINK.forEach(([x, y, f], n) => { const a = n ? th([4, 1, 3, 0, 2][n]) : 1; if (a <= 0.01) return; g.globalAlpha = a; haze(x, y, 58, 0.32, SLY); at(x, y + Math.sin(now + n * 2) * 3, 0, () => dash(f)); const dx = x - M[0], dy = y - M[1], d = Math.hypot(dx, dy); for (const [q, r] of [[24, 2.4], [40, 3.2], [58, 4.2]]) if (d > q + 40) ring(M[0] + (dx / d) * q, M[1] + (dy / d) * q, r, P, 0.95, 1.3); g.globalAlpha = 1; });
      haze(200, 232, 130, 0.75 * calm); ell(200, 246, 62, 11); fill('#4b4338'); ink('222,196,142', 1, 1.6); for (let n = 1; n < 4; n++) { ell(200, 246, 62 - n * 14, 11 - n * 2.6); ink('222,196,142', 0.5, 0.9); }
      bowl(226, 247, 1.35, 1, 1); if (calm > 0.01) for (const d of [-4, 4]) { path(Array.from({ length: 8 }, (_, m) => [226 + d + Math.sin(m * 0.9 + now * 2 + d) * 1.8, 228 - m * 3.4])); ink(LAMP, 0.7 * calm, 1.1); }
      haze(...M, 44, 0.6 * (1 - calm), SLY); light(...M, 9, mix(SLY, LAMP, calm), 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
