// 《道德经》第 48 章的画面：架子上一天多一卷的竹简；一路往下放东西的车；绑着绳子往上拉的苗，绳子一根根解开，苗自己长高、结穗；树下坐着不动、大家自己走过来的人；一道道命令飞出去，人都走光了的高台。没有情节，只画经文说的关系。
// 和第 1 到 29 章同一套说法：照着道做事的人 = 金光点，别人 = 蓝白光点；王 = 紫光，在高台上（第 17、19、23、25 章）；硬来 = 橙色的绳子（第 29 章）；命令 = 木牌、竹片（第 14、23 章）。
// 这一章自己的说法：增加 = 往上堆，减少 = 往下放；欲望和非做不可的事 = 车上的东西。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { taoFolk } from './tao-te-ching-1.js';

// ── 第 48 到 53 章共用的布景（画法和第 20、22、26、28、29 章的一样）──
export const LAND = '#111a33', LEAF = '150,206,186', BARK = '196,170,160', CLAY = '226,182,140', WARM = '255,226,158', HOT = '240,150,90', RED = '236,104,84', RICE = '246,232,204', BRONZE = '150,204,180', GRAIN = '226,196,130', KING = '204,160,246', GREY = '150,162,196', STRAW = '222,190,120', WET = '#3f6ba6', JADE = '150,214,190';
const TIER = [[128, 36], [96, 36]];
const PEAKS = [[-84, -12, 40, 24], [-50, -20, 66, 30], [-8, -25, 50, 27], [34, -22, 78, 33], [78, -14, 46, 26]];
const VILLAGE = [[-72, 12, 0.42], [-40, 22, 0.5], [-52, 2, 0.36], [54, 8, 0.4], [74, 18, 0.46], [36, 26, 0.5], [92, 4, 0.36]];
const WOODS = [[-94, 4, 0.3], [-22, 6, 0.28], [-20, 30, 0.34], [62, 30, 0.34], [100, 14, 0.28], [22, 4, 0.26]];
const TUFTS = (() => { const q = seeded(2901); return Array.from({ length: 170 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
export const TREE = (() => { const q = seeded(2917), limbs = [], leaves = []; const grow = (x, y, t, len, w, d) => { const x1 = x + Math.sin(t) * len, y1 = y - Math.cos(t) * len; limbs.push([x, y, x1, y1, w]); if (d < 3) for (let n = 0; n < 5 - d; n++) { const k = 0.35 + 0.65 * ((n + q()) / (5 - d)); if (d) leaves.push([lerp(x, x1, k) + (q() - 0.5) * 13, lerp(y, y1, k) + (q() - 0.5) * 11, q() * 3, q()]); } if (d === 0) { for (const e of [-0.5, 0.4]) leaves.push([x1 + e * 7, y1 - 1 + e * 4, t + e, q()]); return; } for (const e of [-1, 1]) grow(x1, y1, t + e * (0.34 + q() * 0.3), len * (0.72 + q() * 0.1), w * 0.62, d - 1); }; grow(0, 0, 0.02, 31, 6.5, 4); return { limbs, leaves }; })();

export const props = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, jar } = K;
  const { cottage, thatch, rammed } = taoFolk(K);
  const haze = (x, y, r, a, c = GOLD, wide = 1) => { if (a <= 0.01 || r <= 0.5) return; g.save(); g.translate(x, y); g.scale(wide, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c === GOLD ? WARM : c},${cl(0.8 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.34 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  const ground = (y, a = 0.8, c = LAND) => { g.fillStyle = c; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  const dashed = (f, d = [4, 5]) => { g.save(); g.setLineDash(d); f(); g.restore(); };
  const man = (x, y, r = 5, a = 1, c = LAMP) => light(x, y, r, c, a);
  const sage = (x, y, r, now, a = 1) => { haze(x, y, r * 5, 0.55 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, 1); };
  const shape = (pts, f, c, a = 1, w = 1.4) => { path(pts); g.closePath(); fill(f); ink(c, a, w); };
  const house = (x, y, z, lit = 1) => at(x, y, 0, () => { g.scale(z, z); cottage(lit); });


  const tree = (x, y, z, now, sway = 1.6) => at(x, y, 0, () => { g.scale(z, z); const w = Math.sin(now * 0.9 + x) * sway; for (const [x0, y0, x1, y1, d] of TREE.limbs) seg(x0 + (w * -y0) / 90, y0, x1 + (w * -y1) / 90, y1, BARK, 1, d); for (const [lx, ly, t, o] of TREE.leaves) { ell(lx + (w * -ly) / 90, ly, 6.4, 3.8, t + Math.sin(now + o * 20) * 0.1); fill(`rgba(${LEAF},${0.5 + 0.45 * o})`); } });
  const bush = (x, y, z) => tree(x, y, z * 0.72, 0, 0);
  const sides = (y, z = 1.2) => { for (const [x, n] of [[-330, 0], [-210, 1], [-90, 0], [492, 0], [610, 1], [735, 0]]) (n ? house : bush)(x, y, z); };
  const gaze = (x, y, rot, len, a, c = LAMP, wide = 0.24) => { if (a <= 0.01) return; at(x, y, rot, () => { const q = g.createLinearGradient(0, 0, len, 0); q.addColorStop(0, `rgba(${c},${0.5 * a})`); q.addColorStop(1, `rgba(${c},0)`); path([[4, 0], [len, -len * wide], [len, len * wide]]); g.closePath(); g.fillStyle = q; g.fill(); }); };
  const flame = (x, y, h, w, now, a = 1) => { if (h < 1) return; haze(x, y - h * 0.4, h * 1.05 + 8, 0.6 * a, HOT); for (const [k, c, o] of [[1, '#d9743c', 0], [0.68, '#f2ab55', 1.3], [0.36, '#ffe6a6', 2.4]]) { const t = Math.sin(now * 5 + o + x) * w * 0.14, hh = h * k * (1 + 0.05 * Math.sin(now * 8 + o)); g.beginPath(); g.moveTo(x - w * k * 0.42, y); g.bezierCurveTo(x - w * k * 0.85, y - hh * 0.42, x - w * k * 0.12 + t * 0.4, y - hh * 0.55, x + t, y - hh); g.bezierCurveTo(x + w * k * 0.22 + t * 0.4, y - hh * 0.6, x + w * k * 0.85, y - hh * 0.4, x + w * k * 0.42, y); g.closePath(); fill(c); } };
  const calm = (y, now, half) => { const q = g.createLinearGradient(0, y, 0, y + 150); q.addColorStop(0, '#16274c'); q.addColorStop(1, '#0d1730'); g.fillStyle = q; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, 0.6, 1); for (let n = 1; n < 15; n++) { const yy = y + n * 7 + n * n * 0.35; for (let m = 0; m < 16; m++) { const x = L + ((m * 80 + n * 47 + now * (4 + n * 0.5)) % (R - L)); if (Math.abs(x - 200) < half + 40) seg(x, yy, x + 22 + n * 1.6, yy, PALE, 0.26, 0.8); } } };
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
  const sack = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-9, 0); g.bezierCurveTo(-15, -6, -12, -18, -4, -20); g.lineTo(-7, -26); g.lineTo(7, -26); g.lineTo(4, -20); g.bezierCurveTo(12, -18, 15, -6, 9, 0); g.closePath(); fill('#6a5636'); ink(GRAIN, 1, 1.4); seg(-5, -20, 5, -20, GOLD, 1, 2); for (const e of [-4, 1, 5]) seg(e, -15, e - 1.4, -4, GRAIN, 0.4, 0.8); });
  const ox = (x, y, k, step) => at(x, y, 0, () => {
    g.scale(k, k); const C = '#5b4a4c', E = CLAY;
    for (const [lx, ph] of [[-30, 0], [-22, 2.2], [16, 1.1], [24, 3.3]]) { const w = Math.sin(step + ph) * 7; for (const [c, d, e] of [[E, 5.4, 0], ['91,74,76', 3, 2]]) { g.beginPath(); g.moveTo(lx, -27); g.quadraticCurveTo(lx + w * 0.3 - 2, -13, lx + w, -e); ink(c, 1, d); } }
    g.beginPath(); g.moveTo(-38, -46); g.quadraticCurveTo(-20, -54, 4, -52); g.quadraticCurveTo(14, -62, 26, -54); g.quadraticCurveTo(38, -56, 45, -62); g.quadraticCurveTo(55, -66, 60, -56); g.lineTo(65, -44); g.quadraticCurveTo(61, -38, 54, -41); g.quadraticCurveTo(46, -42, 42, -36); g.quadraticCurveTo(36, -21, 20, -22); g.quadraticCurveTo(-8, -16, -30, -24); g.quadraticCurveTo(-42, -30, -38, -46); g.closePath(); fill(C); ink(E, 1, 1.7);
    for (let n = 0; n < 8; n++) { g.beginPath(); g.moveTo(-31 + n * 7, -45); g.quadraticCurveTo(-27 + n * 7, -34, -32 + n * 7, -26); ink(E, 0.28, 0.8); }
    g.beginPath(); g.moveTo(47, -62); g.quadraticCurveTo(42, -76, 53, -80); ink(LAMP, 1, 2.4); g.beginPath(); g.moveTo(52, -63); g.quadraticCurveTo(54, -76, 63, -76); ink(LAMP, 1, 2.4); ell(45, -57, 5.4, 2.4, 2.6); fill(C); ink(E, 1, 1.1); ell(55, -54, 1.4, 1.4); fill(`rgba(${LAMP},1)`);
    g.beginPath(); g.moveTo(-38, -44); g.quadraticCurveTo(-48, -32, -43 + Math.sin(step) * 2, -16); ink(E, 1, 1.5); ell(-43 + Math.sin(step) * 2, -13, 2.2, 4); fill(`rgb(${E})`);
  });
  /** 高台上的宫室：夯土台，上面一层层木柱敞屋，平直的草顶。floors 几层 */
  const tower = (x, y, z, floors, lit, now, wob = 0) => at(x, y, 0, () => {
    g.scale(z, z); let Y = 0; for (let f = 0; f < floors; f++) { const w = 46 - f * 5, h = 26 - f * 1.6, d = wob * Math.sin(now * 5 + f * 1.4 + x) * (3 + f * 2.4);
      if (f === 0) rammed(d, 0, -h - 9, w * 2 + 26, w * 2 + 16); else { g.beginPath(); g.rect(d - w, Y - h, w * 2, h); fill('#2b2030'); g.fillStyle = `rgba(255,204,124,${0.06 + 0.72 * lit})`; g.fillRect(d - w, Y - h, w * 2, h); for (let n = 0; n < 6; n++) { const px = d - w + (n * w * 2) / 5; seg(px, Y, px, Y - h, '170,92,76', 1, 3.2); } seg(d - w, Y - 7, d + w, Y - 7, '170,92,76', 0.8, 1.2); }
      Y -= h; if (f === 0) { Y -= 9; continue; } thatch(d - w - 14, d + w + 14, d - w + 8, d + w - 8, Y + 4, Y - 11, { u: 0.8 }); Y -= 9; }
  });
  const daylight = (a) => { if (a <= 0.01) return; const q = g.createLinearGradient(0, -100, 0, 220); q.addColorStop(0, `rgba(58,92,150,${0.85 * a})`); q.addColorStop(1, `rgba(128,164,204,${0.75 * a})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); };
  const sun = (x, y, r, a = 1) => { haze(x, y, r * 6, 0.75 * a, HOT); haze(x, y, r * 3, 0.7 * a); ell(x, y, r, r); fill(`rgba(255,216,140,${a})`); ink(WARM, a, 1.4); };
  const ding = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); for (const d of [-22, 0, 22]) { path([[d - 4, -26], [d - 3, 0], [d + 3, 0], [d + 4, -26]]); g.closePath(); fill('#2c5a50'); ink(BRONZE, 1, 1.3); }
    for (const d of [-22, 22]) { g.beginPath(); g.roundRect(d - 5, -64, 10, 15, 3); ink(BRONZE, 1, 3); }
    ell(0, -50, 33, 7); fill('#8a5a3c'); for (let n = 0; n < 7; n++) { ell(-20 + n * 6.6, -51 - (n % 3) * 1.8, 5.4, 3.4, n); fill(n % 2 ? '#c98a5c' : '#e0a878'); }
    g.beginPath(); g.moveTo(-34, -50); g.bezierCurveTo(-34, -20, -20, -16, 0, -16); g.bezierCurveTo(20, -16, 34, -20, 34, -50); g.quadraticCurveTo(0, -38, -34, -50); g.closePath(); fill('#356a5e'); ink('206,244,226', 1, 1.6);
    for (const h of [-38, -30]) { g.beginPath(); g.moveTo(-32, h - 3); g.quadraticCurveTo(0, h + 7, 32, h - 3); ink(BRONZE, 0.8, 1); } for (let n = -4; n <= 4; n++) ring(n * 6.6, -30.5 - Math.abs(n) * 0.7, 2, BRONZE, 0.9, 1); });
  const lamp = (x, y, z, now, glow = 1, a = 1) => {
    if (a <= 0.01) return; haze(x, y - 6 * z, 58 * z * (1 + 0.04 * Math.sin(now * 5)), glow * a);
    at(x, y, 0, () => { g.scale(z, z); g.globalAlpha = cl(a);
      g.beginPath(); g.moveTo(-10, -1); g.quadraticCurveTo(-7, 6, 0, 6); g.quadraticCurveTo(7, 6, 10, -1); g.closePath(); fill('#3a3350'); ink(GOLD, 1, 1.3); seg(0, 6, 0, 10, GOLD, 1, 2); seg(-5, 10.5, 5, 10.5, GOLD, 1, 1.4);
      const w = Math.sin(now * 7) * 0.9 + Math.sin(now * 11) * 0.5; g.beginPath(); g.moveTo(-3.4, -2); g.bezierCurveTo(-5, -8, w - 1, -11, w, -17); g.bezierCurveTo(w + 1.5, -11, 5, -8, 3.4, -2); g.closePath(); fill('rgba(255,206,112,1)'); ell(0, -4.6, 1.7, 3); fill('rgba(255,250,226,1)'); g.globalAlpha = 1; });
  };
  const grain = (x, y, t, a = 1) => { ell(x, y, 2.6, 1.5, t); fill(`rgba(${RICE},${a})`); };
  const jarShape = () => { g.beginPath(); g.moveTo(-7, -30); g.bezierCurveTo(-6, -25, -15, -22, -15, -13); g.bezierCurveTo(-15, -5, -10, -1, -8, 0); g.lineTo(8, 0); g.bezierCurveTo(10, -1, 15, -5, 15, -13); g.bezierCurveTo(15, -22, 6, -25, 7, -30); g.closePath(); };
  const pot = (x, y, z, { full = 0, cut = 0 } = {}) => at(x, y, 0, () => { g.scale(z, z);
    if (full > 0.02) { g.beginPath(); g.moveTo(-10, -28); g.quadraticCurveTo(0, -30 - 24 * full, 10, -28); g.closePath(); fill('#b09a72'); for (let n = 0; n < 12; n++) { const k = ((n * 0.618) % 1) * 2 - 1; grain(k * 7.5, -30 - (1 - k * k) * 9.5 * full * ((n * 0.37) % 1), n, full); } }
    jarShape(); fill(cut ? '#070c1a' : '#2a3a66'); ink(LAMP, 1, 1.5);
    if (cut) { g.save(); g.beginPath(); g.rect(-20, -31, 40, 6 + 26 * (1 - cut)); g.clip(); jarShape(); fill('#2a3a66'); g.restore(); jarShape(); ink(LAMP, 1, 2.6 / Math.sqrt(z)); } else seg(-13.5, -18, 13.5, -18, PALE, 0.6, 1); seg(-8, -30, 8, -30, LAMP, 1, 2); });
  const bowl = (x, y, z, a = 1, full = 0) => at(x, y, 0, () => { g.scale(z, z); g.globalAlpha = cl(a); if (full) { ell(0, -9, 10, 6, 0, Math.PI, TAU); fill(`rgba(${RICE},1)`); } g.beginPath(); g.moveTo(-12, -9); g.quadraticCurveTo(-10, 0, -4, 0); g.lineTo(4, 0); g.quadraticCurveTo(10, 0, 12, -9); g.closePath(); fill('#6b4a3c'); ink('226,182,140', 1, 1.5); g.globalAlpha = 1; });
  const steam = (x, y, h, now, a = 0.6) => { for (const d of [-7, 0, 7]) { path(Array.from({ length: 10 }, (_, m) => [x + d + Math.sin(m * 0.8 + now * 1.8 + d + x) * (1 + m * 0.35), y - (m * h) / 9])); ink(LAMP, a, 1.2); } };
  const mound = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); let h = 0; for (const [w, d] of TIER) { path([[-w, -h], [-w + 4, -h - d], [w - 4, -h - d], [w, -h]]); g.closePath(); fill('#4d3d40'); ink('226,196,190', 0.95, 1.5); for (let m = 1; m < 5; m++) seg(-w + m, -h - (d * m) / 5, w - m, -h - (d * m) / 5, BARK, 0.35, 0.8); h += d; }
    path([[-28, 0], [-20, -h], [20, -h], [28, 0]]); g.closePath(); fill('#4d4468'); ink('240,214,206', 0.95, 1.4); for (let m = 1; m < 11; m++) { const k = m / 11, w = lerp(28, 20, k); seg(-w, -h * k, w, -h * k, '240,214,206', 0.6, 0.9); }
    for (const e of [-52, -26, 26, 52]) seg(e, -h, e, -h - 40, RED, 1, 3.4); thatch(-76, 76, -40, 40, -h - 40, -h - 66); });
  const bird = (x, y, z, flap, dir) => at(x, y, 0, () => { g.scale(z * dir, z); const w = 0.62 + 0.38 * Math.sin(flap); const wing = (dx, c) => { g.beginPath(); g.moveTo(-9 + dx, -2); g.quadraticCurveTo(-16 + dx, -16 * w, -20 + dx, -30 * w); g.quadraticCurveTo(-2 + dx, -24 * w, 7 + dx, -3); g.closePath(); fill(c); ink(LAMP, 1, 1.5); }; wing(7, '#1b2748'); g.beginPath(); g.moveTo(-34, 4); g.lineTo(-31, -3); g.quadraticCurveTo(-8, -7, 8, -5); g.quadraticCurveTo(16, -11, 23, -5); g.lineTo(31, -3); g.lineTo(23, -1); g.quadraticCurveTo(10, 10, -12, 5); g.closePath(); fill('#33406c'); ink(LAMP, 1, 1.5); wing(0, '#46568a'); ell(19, -5, 1, 1); fill(`rgba(${LAMP},1)`); });
  const foot = (x, y, z, rot, a = 1) => at(x, y, rot, () => { for (const [dx, rx, ry] of [[2, 4 * z, 2.1 * z], [-4.6 * z, 2.1 * z, 1.7 * z]]) { ell(dx, 0, rx, ry); fill(`rgba(8,11,26,${a})`); ink(CLAY, 0.85 * a, 0.9); } });
  const hen = (x, y, z, now, warm) => at(x, y, 0, () => {
    g.scale(z, z); const b = Math.sin(now * 1.4) * 0.8; ell(0, 0, 54, 7); fill('rgba(4,8,20,0.55)');
    ell(0, -14, 48, 11); fill('#4a3b2c'); ink(STRAW, 0.9, 1.3);
    g.beginPath(); g.moveTo(20, -58 - b); g.quadraticCurveTo(29, -61 - b, 32, -53 - b); g.quadraticCurveTo(32, -46, 29, -42); g.bezierCurveTo(40, -28, 34, -8, 12, -8); g.lineTo(-18, -8); g.bezierCurveTo(-34, -10, -38, -28, -46, -46); g.bezierCurveTo(-32, -44, -20, -40 - b, -6, -40 - b); g.bezierCurveTo(6, -40, 12, -56, 20, -58 - b); g.closePath(); fill('#6d5560'); ink('240,214,200', 1, 1.6);
    g.beginPath(); g.moveTo(12, -31); g.bezierCurveTo(-2, -38, -20, -34, -30, -24); g.bezierCurveTo(-16, -12, 6, -14, 12, -31); g.closePath(); fill('#59454f'); ink('240,214,200', 0.9, 1.1); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(6 - n * 5, -30 + n); g.quadraticCurveTo(-6 - n * 4, -22, -20 - n * 2, -23 + n); ink('240,214,200', 0.55, 0.8); }
    g.beginPath(); g.moveTo(20, -58 - b); for (const [cx, cy] of [[20, -63], [23, -60], [26, -64], [28, -58]]) g.lineTo(cx, cy - b); g.closePath(); fill(`rgb(${RED})`); shape([[31, -54 - b], [39, -51 - b], [31, -48 - b]], '#e8c46c', WARM, 1, 0.8); ell(26, -53 - b, 1.5, 1.5); fill('#10131f');
    haze(0, -12, 60, 0.75 * warm, GOLD, 1.1); for (const ex of [-22, -2, 18]) { ell(ex, -11, 8.6, 6.6, 0.1); fill('#f3e6cc'); ink(WARM, 1, 1.1); }
    g.beginPath(); g.moveTo(-50, -14); g.quadraticCurveTo(-44, 0, -26, 1); g.lineTo(26, 1); g.quadraticCurveTo(44, 0, 50, -14); g.quadraticCurveTo(0, -1, -50, -14); g.closePath(); fill('#5b482f'); ink(STRAW, 1, 1.3);
    for (let n = 0; n < 15; n++) { const sx = -46 + n * 6.4; g.beginPath(); g.moveTo(sx, -10 + 7 * (1 - (sx / 50) ** 2)); g.quadraticCurveTo(sx + 7, -3, sx + (n % 2 ? 13 : 5), 1 - (n % 3) * 2); ink(STRAW, 0.75, 1); } for (const [a, c] of [[-50, -9], [-47, -5], [50, 9], [47, 5]]) seg(a, -13, a + c, -19 + Math.abs(c) * 0.5, STRAW, 0.9, 1.1);
  });
  /** 一卷收好的竹简，横放着：竹条顺着躺，两道绳捆住，右头看得见一圈圈卷着。中心在 (x, y)，长 w，粗 2r */
  const roll = (x, y, w = 44, r = 9) => { g.beginPath(); g.moveTo(x - w / 2, y - r); g.lineTo(x + w / 2, y - r); g.lineTo(x + w / 2, y + r); g.lineTo(x - w / 2, y + r); g.ellipse(x - w / 2, y, r * 0.45, r, 0, Math.PI / 2, Math.PI * 1.5); g.closePath(); fill('#8a7347'); ink(STRAW, 1, 1.2); for (const u of [-0.62, -0.25, 0.12, 0.48, 0.78]) seg(x - w / 2, y + r * u, x + w / 2, y + r * u, '58,44,34', 0.85, 0.9); for (const d of [-0.26, 0.2]) seg(x + w * d, y - r, x + w * d, y + r, RED, 1, 2); ell(x + w / 2, y, r * 0.45, r); fill('#4a3b2c'); ink(STRAW, 1, 1.1); ell(x + w / 2, y, r * 0.24, r * 0.55); ink(STRAW, 0.9, 0.9); };
  /** 摊开的竹简：n 根竹条，两道编绳，上面一行行墨点（不是字） */
  const slips = (x, y, z, n = 9, rot = 0, a = 1) => at(x, y, rot, () => { g.scale(z, z); g.globalAlpha *= cl(a); for (let m = 0; m < n; m++) { const sx = (m - (n - 1) / 2) * 6.4; g.beginPath(); g.rect(sx - 2.7, -22, 5.4, 44); fill('#8a7347'); ink(STRAW, 1, 0.8); for (let q = 0; q < 7; q++) if ((m * 5 + q * 3) % 7) seg(sx - 1, -13 + q * 4.6, sx + 1, -13 + q * 4.6, '40,30,30', 0.9, 1.5); } for (const h of [-17, 17]) seg(-n * 3.2, h, n * 3.2, h, RED, 0.9, 1.2); });
  /** 一株谷子（粟），根在 (x, y)。细叶，沉甸甸垂下来的长穗。h 高，ripe 穗子长多大，lean 往哪边歪 */
  const millet = (x, y, h, ripe, now, lean = 0) => { const w = Math.sin(now * 1.1 + x) * h * 0.03 + lean, tx = x + w, ty = y - h, e = Math.round(x) % 2 ? 1 : -1; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, tx, ty); ink(LEAF, 1, 0.9 + h * 0.008); for (const [u, d] of [[0.05, 1], [0.12, -1], [0.3, 1], [0.44, -1]]) { const bx = lerp(x, tx, u * u), by = y - h * u, l = h * 0.26 + 4; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + d * l * 0.2, by - l * 0.75, bx + d * l * 0.72, by - l * 0.8); ink(LEAF, 0.9, 0.8 + h * 0.004); }
    if (ripe > 0.02) { const q = (u) => [tx + e * h * 0.36 * Math.sin(u * 1.75) * ripe, ty - h * 0.09 * Math.sin(u * Math.PI) + u * u * h * 0.34 * ripe]; const pts = []; for (let u = 0; u <= 1.001; u += 0.1) pts.push(q(u)); path(pts); ink(GRAIN, 1, 1); for (let n = 3; n < 24; n++) { const u = n / 23, [ex, ey] = q(u), r = h * 0.015 * Math.sin(Math.PI * Math.min(1, u * 0.8 + 0.14)) * ripe + 0.45; for (const d of [-1, 1]) { ell(ex + (n % 2) * 0.6, ey + d * r * 1.1, r, r * 0.85); fill(`rgba(${n % 3 ? GRAIN : WARM},1)`); } } } };
  /** 剖开的土：地面以上是夜色，以下看得见石子 */
  const soil = (y, half) => { g.fillStyle = '#2d2830'; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, CLAY, 0.95, 1.6); for (const [x, v, h] of TUFTS) if (Math.abs(x - 200) < half + 10) { ell(x, y + 10 + v * 90, h * 0.7, h * 0.4); ink(CLAY, 0.32, 0.8); } };
  /** 命令：一片竹片，中间一道绳 */
  const order = (x, y, rot, a = 1) => at(x, y, rot, () => { g.globalAlpha *= cl(a); g.beginPath(); g.rect(-13, -4, 26, 8); fill('#8a5a34'); ink(HOT, 1, 1.4); seg(-7, -4, -7, 4, RED, 1, 1.6); seg(-2, 0, 9, 0, '40,26,26', 0.9, 1.4); g.globalAlpha = 1; });
  const shadow = (x, y, w, h = 7) => { ell(x, y, w, h); fill('rgba(4,8,20,0.5)'); };
  return { haze, ground, tufts, dashed, man, sage, shape, house, bush, sides, tree, gaze, flame, calm, land, sack, ox, tower, daylight, sun, ding, lamp, grain, jarShape, pot, bowl, steam, mound, bird, foot, hen, roll, slips, millet, soil, order, shadow };
};

export const BEATS = [
  { at: '求学问', set: 'shelf', dur: 7.5, p: {} },
  { at: '求道（万物的根本）', set: 'cart', dur: 8, p: {} },
  { at: '减少了再减少', set: 'tie', dur: 7.5, p: {} },
  { at: '却没有什么做不成', set: 'tie', dur: 8, p: { next: 1 } },
  { at: '总是靠不生事', set: 'come', dur: 8, p: {} },
  { at: '等到生出事来', set: 'stir', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

// 矮木架上的竹简堆：从下往上，一层比一层少一卷。[x, y]
const ROLLS = [5, 5, 4, 4, 3, 3, 2, 1].flatMap((c, m) => Array.from({ length: c }, (_, n) => [138 + (n - (c - 1) / 2) * 45 + (m % 2 && c === 5 ? 4 : 0), 217 - m * 17.4]));
// 走过来的人：[从哪边, 停在哪 x, y, 先后]
const COME = (() => { const q = seeded(4811); return Array.from({ length: 26 }, (_, n) => { const t = (n / 26) * TAU + 0.2, r = n % 2 ? 1 : 1.35; return [Math.cos(t) < 0 ? -1 : 1, 200 + Math.cos(t) * 92 * r, 236 + Math.sin(t) * 24 * r, q()]; }); })();
const HOMES = [[36, 196, 0.62], [84, 188, 0.5], [318, 188, 0.5], [364, 196, 0.62], [-60, 200, 0.9], [-170, 196, 0.8], [-300, 202, 0.95], [462, 200, 0.9], [580, 196, 0.8], [710, 202, 0.95]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, moon, path, ring, seg, sky, spokes } = K;
  const { bird, bush, calm, daylight, ding, foot, gaze, ground, haze, house, jarShape, lamp, man, millet, mound, order, pot, roll, sack, sage, shadow, shape, sides, slips, soil, sun, tree, tufts } = props(K);

  return {
    // 读书的人：一天添一卷，天亮一次、天黑一次，架上越堆越高
    shelf({ s, now, half }) {
      const day = 0.5 - 0.5 * Math.cos(cl(s / 6.6) * TAU * 3); sky(); daylight(0.34 * day); hills(214, L, R, 0.8); ground(214); tufts(232, 288, half); sides(222); shadow(138, 243, 124, 7);
      for (const x of [36, 240]) seg(x, 232, x, 242, CLAY, 1, 6); g.beginPath(); g.rect(18, 227, 240, 8); fill('#75594a'); ink(CLAY, 1, 1.4);
      const full = lerp(3, ROLLS.length + 1.8, cl(s / 6.6)); ROLLS.forEach(([x, y], n) => { const k = ramp(full, n - 0.2, n + 1.8); if (k <= 0) return; roll(lerp(300, x, k), lerp(170, y, k) - Math.sin(Math.PI * k) * 30); });
      // 矮桌，桌上摊开的一卷，读书的人
      shadow(322, 240, 50, 6); for (const x of [288, 356]) seg(x, 214, x, 238, CLAY, 1, 4); g.beginPath(); g.rect(278, 208, 88, 6); fill('#75594a'); ink(CLAY, 1, 1.3); slips(322, 192, 0.86, 10); lamp(368, 198, 0.8, now, 0.7); gaze(322, 142, Math.PI / 2, 40, 0.6, LAMP, 0.6); man(322, 142, 7.5);
    },
    // 求道的人：拉着一车东西上路，走一段放下一样
    cart({ s, now, half }) {
      sky(); hills(196, L, R, 0.9); ground(196); tufts(262, 290, half, 0.4); sides(202, 1.1); g.fillStyle = '#28294a'; g.fillRect(L, 206, R - L, 46); for (const y of [206, 252]) seg(L, y, R, y, CLAY, 0.75, 1.2); for (const y of [240, 247]) seg(L, y, R, y, CLAY, 0.28, 0.9);
      const X = lerp(96, 330, cl(s / 7.2)), z = 1.25;
      // 五样东西：[车上的位置 x, 高, 放下的地方 x, 画法]
      const LOAD = [[-34, 0, 34, () => ding(0, 0, 0.62)], [32, 0, 84, () => pot(0, 0, 1.15, { full: 1 })], [-34, 41, 134, () => slips(0, -13, 0.6, 9)], [2, 0, 180, () => sack(0, 0, 1.25)], [24, 34, 226, () => lamp(0, -11, 1, now, 0.7)]];
      const order2 = [4, 2, 0, 1, 3];
      const put = LOAD.map(([lx, ly, dx], n) => { const i = order2.indexOf(n), f = ramp(s, 0.9 + i * 1.15, 1.7 + i * 1.15), gx = [30, 72, 116, 158, 198][i]; return [lerp(X + (lx - 36) * 1.0, gx, f), lerp(212 - ly, 232 + (i % 2) * 8, f) - Math.sin(Math.PI * f) * 16, f]; });
      LOAD.forEach((it, n) => { if (put[n][2] >= 1) at(put[n][0], put[n][1], 0, it[3]); });
      const cx = X - 36, left = 1 - put.reduce((a, p) => a + p[2], 0) / 5; shadow(cx, 246, 66, 6);
      LOAD.forEach((it, n) => { if (put[n][2] < 1) at(put[n][0], put[n][1], 0, it[3]); });
      g.beginPath(); g.rect(cx - 58, 212, 112, 7); fill('#75594a'); ink(CLAY, 1, 1.5); seg(cx + 54, 215, X + 48, 205, CLAY, 1, 3); spokes(cx - 2, 226, 19, X / 19, CLAY, 1);
      sage(X + 54, 203 - Math.abs(Math.sin(X * 0.09)) * 2.5, lerp(6, 9, 1 - left), now);
    },
    // 绳子往上拉着的苗；一根根解开，苗落回土里站稳；next：什么也不拉，苗自己长高、结穗
    tie({ s, now, B, half }) {
      const nx = B.p.next, t = nx ? s : 0, H = 206, grow = nx ? ramp(t, 0.8, 6.6) : 0, N = 7; sky(); if (nx) { daylight(0.42 * ramp(t, 0.6, 5)); sun(lerp(30, 104, ramp(t, 0.3, 6.4)), lerp(190, 58, ramp(t, 0.3, 6.4)), 13, ramp(t, 0.2, 1)); } hills(H, L, R, 0.9); soil(H, half);
      { const a = nx ? 0 : 1 - ramp(s, 6, 7); if (a > 0.01) { g.globalAlpha = a; for (const x of [44, 356]) seg(x, H + 4, x, 52, CLAY, a, 4.5); seg(30, 58, 370, 58, CLAY, a, 5); g.globalAlpha = 1; } }
      for (let n = 0; n < N; n++) { const x = 80 + n * 40, free = nx ? 1 : ramp(s, 0.7 + n * 0.72, 1.5 + n * 0.72), up = (1 - free) * 17 + (1 - free) * Math.sin(now * 5 + n) * 0.8, h = lerp(lerp(48, 38, free), 118 + (n % 3) * 9, grow), y = H - up;
        for (const [a, l] of [[-0.8, 15], [-0.25, 23], [0.3, 21], [0.85, 14]]) { const k = 1 + grow * 1.1; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + a * 5 * k, y + l * 0.6 * k, x + a * 15 * k, y + l * k); ink(up > 6 ? '236,206,180' : BARK, 1, 1.4 + grow * 0.6); }
        if (up > 2) {  } millet(x, y, h, ramp(grow, 0.6, 1), now, 0);
        if (!nx) { if (free < 1) { const len = (1 - free); seg(x, 58, x + free * 14, lerp(150, y - h * 0.72, len), HOT, 1, 2.4); for (const d of [0, 3]) seg(x - 4, y - h * 0.62 - d, x + 4, y - h * 0.62 - d, HOT, len, 1.8); } if (free > 0) { const yy = lerp(120, H - 1, free), sp = lerp(3, 13, free); path(Array.from({ length: 14 }, (_, q) => [x + 7 + q * sp * 0.13, yy - (1 - free) * q * 4 - Math.abs(Math.sin(q * 1.1)) * 3.4])); ink(HOT, free, 2); } } }
      const at0 = nx ? N : cl((s - 0.7) / 0.72, 0, N), sx = nx ? lerp(362, 372, ramp(t, 0, 1.5)) : 80 + Math.min(N, at0) * 40 + 18; sage(Math.min(372, sx), nx ? 190 : lerp(138, 190, ramp(s, 5.6, 7)), 7.5, now);
    },
    // 他坐在树下没有动，四面的人自己走过来，灯一盏盏亮起来
    come({ s, now, half }) {
      const H = 178; sky(); hills(H, L, R, 0.9); ground(H); tufts(H + 12, 288, half, 0.4); for (const [n, [x, y, z]] of HOMES.entries()) { const lit = ramp(s, 1.4 + (n % 5) * 0.8, 2.6 + (n % 5) * 0.8); house(x, y, z, lit); haze(x + 3, y - 10 * z, 34 * z, 0.5 * lit); }
      haze(200, 190, 150, 0.28 + 0.3 * ramp(s, 2, 7), GOLD, 1.3); shadow(200, 216, 46, 6); tree(200, 214, 1.7, now, 0.9);
      const all = COME.map(([e, x, y, d]) => { const k = ramp(s, d * 3.2, 3.4 + d * 3.6); return [lerp(200 + e * (300 + d * 170), x, k), lerp(lerp(212, 256, d), y, k) - Math.abs(Math.sin(k * 22)) * 2.4 * (1 - k), y]; }).sort((a, b) => a[2] - b[2]);
      let done = false; for (const [x, y, y1] of all) { if (!done && y1 > 236) { sage(200, 230, 10, now); done = true; } man(x, y, 5.2); }
    },
    // 高台上的人：命令一道接一道，家家的人被支使得团团转，灯灭了，人走光了
    stir({ s, now, half }) {
      const H = 190, dead = ramp(s, 3.6, 7), gone = ramp(s, 4.2, 8); sky(lerp(1, 0.6, dead)); hills(H, L, R, 0.9); ground(H); tufts(H + 14, 288, half, 0.4);
      for (const [n, [x, y, z]] of HOMES.entries()) { house(x, y, z, 1 - ramp(s, 3.4 + (n % 4) * 0.6, 4.6 + (n % 4) * 0.6)); }
      shadow(200, 232, 128, 8); mound(200, 230, 0.92); haze(200, 142, 60, 0.6, KING); K.light(200, 146, 8, KING, 1);
      // 盖了一半的台子：抬来的木头堆在两边
      for (const e of [-1, 1]) for (let n = 0; n < 6; n++) { const k = ramp(s, 1.4 + n * 0.4, 2.2 + n * 0.4); if (k > 0) { const lx = 200 + e * (112 + (n % 3) * 17), ly = 268 - Math.floor(n / 3) * 11 - (1 - k) * 16; g.beginPath(); g.roundRect(lx - 14, ly - 5, 28, 10, 4); g.globalAlpha = k; fill('#4b3831'); g.globalAlpha = 1; ink(CLAY, k, 1.2); } }
      for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, d = n * 0.38, k = cl((s - d) / 1.7); if (k <= 0 || k >= 1) continue; order(200 + e * lerp(20, 158 + (n % 3) * 20, k), 142 - Math.sin(Math.PI * k) * 62 + k * 74, e * lerp(-0.5, 0.9, k)); }
      for (let n = 0; n < 5; n++) { const e = n % 2 ? 1 : -1; const f = ramp(s, 2 + n * 0.5, 3 + n * 0.5); if (f > 0) order(200 + e * (72 + n * 19), 246 + (n % 3) * 8, 0.2 * e + n, f); }
      for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1, d = (n * 0.618) % 1, busy = ramp(s, 0.8 + d, 2 + d), spin = now * (2.4 + d) + n, x0 = 200 + e * (118 + d * 62) + Math.cos(spin) * 20 * busy, y0 = 226 + d * 30 + Math.sin(spin) * 7 * busy, k = ramp(s, 4 + d * 1.6, 6.8 + d * 1.6), x = lerp(x0, 200 + e * (n < 4 ? 196 : 270 + d * 330), k), y = lerp(y0, 214 + d * 40, k); if (k > 0.05 && Math.abs(x - 200) > 150) gaze(x, y, e > 0 ? 0 : Math.PI, 40, 0.6 * k); K.light(x, y, 5.2, busy > 0.5 && k < 0.5 ? HOT : LAMP, 1); }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
