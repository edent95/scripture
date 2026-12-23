// 《道德经》第 12 章的画面：五色、五音、五味、打猎、难得的玉，各自把人弄糊涂；圣人守着一碗饭。没有情节，只画经文说的关系。
// 和第 1 到 11 章同一套说法：圣人是金光，别人是蓝白光；被搅动的心 = 橙色和缠着的乱线（第 3 章），心 = 一个圆圈（第 3 章），玉画成玉璧（第 9 章）。
// 这一章自己的说法：第一刻那棵树 = 本来看得清的东西。颜色一多它就被遮住，最后一刻它又清清楚楚。五色五味用同一组五个颜色（酸青、苦红、甜黄、辣白、咸黑，古人就是这样配的）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '先说眼睛', set: 'silk', dur: 6, p: { on: 1 } },
  { at: '缤纷的颜色', set: 'silk', dur: 7, p: { on: 1, many: 1 } },
  { at: '再说耳朵', set: 'bells', dur: 7, p: { ring: 1 } },
  { at: '繁杂的音乐', set: 'bells', dur: 7, p: { ring: 1, mess: 1 } },
  { at: '丰盛的口味', set: 'taste', dur: 8, p: {} },
  { at: '骑马奔驰打猎', set: 'hunt', dur: 6.5, p: { go: 1 } },
  { at: '让人心里发狂', set: 'heart', dur: 7.5, p: { mad: 1 } },
  { at: '难得的财物让人行为走样', set: 'stray', dur: 8, p: {} },
  { at: '只求填饱肚子', set: 'sage', dur: 7, p: { rice: 1 } },
  { at: '不求满足眼睛', set: 'sage', dur: 7, p: { rice: 1, lure: 1 } },
  { at: '因此舍弃那个', set: 'sage', dur: 7, p: { rice: 1, lure: 1, off: 1 } },
  { at: '选取这个', set: 'sage', dur: 7.5, p: { rice: 1, lure: 0, off: 1, clear: 1 } },
];
const START = { silk: { on: 0, many: 0 }, bells: { ring: 0, mess: 0 }, taste: { x: 0 }, hunt: { go: 0.3 }, heart: { mad: 0 }, stray: { x: 0 }, sage: { rice: 0, lure: 0, off: 0, clear: 0 } };

const BODY = '#18233f', LAND = '#111a33', LEAF = '150,206,186', WARM = '240,168,112', FAIR = '255,240,212', GRAIN = '222,196,132', JADE = '150,214,190', BRONZE = '214,176,112', MURK = '150,146,150';
// 五色：青、红、黄、白、黑。[布的底色, 线的颜色]
const FIVE = [['#2f8a86', '132,220,206'], ['#b5473d', '248,150,128'], ['#c99a3c', '255,224,140'], ['#d5dcea', '255,255,255'], ['#0a0e19', '122,134,164']];

const COAT = ['#2b3b66', LAMP, '24,36,68']; // 马具用暗色，头上的羽毛不抢眼，不然像羊角

const TUFTS = (() => { const q = seeded(1213); return Array.from({ length: 170 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
// 多出来的布：[x, 哪一色, 宽, 多长, 顶在哪, 摆动的相位, 第几条出来]
const CLOTHS = (() => { const q = seeded(127), out = []; for (let n = 0; n < 104; n++) out.push([L + q() * (R - L), Math.floor(q() * 5), 20 + q() * 16, 150 + q() * 62, 35, q() * TAU, q()]); return out; })();
const RUSH = (() => { const q = seeded(613); return Array.from({ length: 46 }, () => [q() * 1240, q(), 14 + q() * 34]); })();
const WOODS = (() => { const q = seeded(271); return Array.from({ length: 13 }, (_, n) => [n * 95 + q() * 50, 0.9 + q() * 0.6]); })();
// 田里的苗：往远处越来越小、越来越密
const FIELD = (() => { const q = seeded(359), out = []; for (let r = 0; r < 13; r++) { const k = r / 12, y = 132 + 160 * k ** 1.5, z = lerp(0.35, 1.25, k); for (let x = L; x < R; x += 15 * z + 2) out.push([x + (q() - 0.5) * 5 * z, y + (q() - 0.5) * 3, z, q() * 9]); } return out; })();
const ROWS = (() => { const q = seeded(83), out = []; for (let r = 0; r < 2; r++) for (let x = L; x < R; x += 8) out.push([x + (q() - 0.5) * 5, r, 0.85 + q() * 0.3, q() * 9]); return out; })();
const GRAINS = (() => { const q = seeded(41); return Array.from({ length: 60 }, () => [(q() - 0.5) * 2, q(), q() * 3]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, horse, ink, light, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.3 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 600); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  /** 一个人：hot 0 是蓝白，1 是橙；dull 越大越暗 */
  const folk = (x, y, hot = 0, r = 5.5, dull = 0) => { const a = 1 - dull * 0.55; light(x, y, r, LAMP, (1 - cl(hot)) * a); light(x, y, r, WARM, cl(hot) * a); };
  const tangle = (x, y, r, a, t, now, c = WARM, w = 1.1) => { if (a <= 0.01) return; g.beginPath(); for (let k = 0; k < 44; k++) { const q = k * 0.83 + t, rr = r * (0.22 + 0.78 * Math.abs(Math.sin(k * 1.31 + t * 2 + now * 0.7))); g.lineTo(x + Math.cos(q) * rr, y + Math.sin(q) * rr * 0.86); } ink(c, a, w); };
  const beam = (x, y, w, a) => { if (a <= 0.01) return; path([[x - 7, -190], [x + 7, -190], [x + w, y], [x - w, y]]); g.closePath(); const q = g.createLinearGradient(0, -150, 0, y); q.addColorStop(0, `rgba(${FAIR},0)`); q.addColorStop(1, `rgba(${FAIR},${0.34 * a})`); g.fillStyle = q; g.fill(); };
  const glint = (x, y, r, a, now, t = 0) => { if (a <= 0.01) return; const q = r * (0.8 + 0.2 * Math.sin(now * 2.2 + t)); seg(x - q, y, x + q, y, FAIR, a, 0.9); seg(x, y - q, x, y + q, FAIR, a, 0.9); };

  /** 树，根在原点，高约 48（和第 2 章同一棵） */
  const tree = (now, t = 0, leaf = 0.9) => { seg(0, 0, 0, -24, PALE, 0.9, 2.2); seg(0, -14, -7, -22, PALE, 0.8, 1.2); seg(0, -17, 7, -24, PALE, 0.8, 1.2); const w = Math.sin(now * 0.8 + t) * 0.7; for (const [x, y, r] of [[-9, -27, 9], [9, -28, 9], [0, -37, 12]]) { ell(x + w, y, r, r * 0.92); fill('#1f4250'); ink(LEAF, leaf, 1); for (const e of [0.72, 0.45]) { g.beginPath(); g.arc(x + w, y, r * e, 0.2, 1.9); ink(LEAF, leaf * 0.5, 0.6); } } };
  /** 一条布，从 (x, y) 垂下来 */
  const cloth = (x, y, w, h, c, now, t, sway = 1) => {
    const [bg, line] = FIVE[c], side = (e) => { const out = []; for (let k = 0; k <= 1.001; k += 0.1) out.push([x + e * w / 2 + Math.sin(k * 3.4 + now * 1.3 + t) * 7 * k * sway, y + h * k]); return out; };
    const a = side(-1), b = side(1); path([...a, ...b.slice().reverse()]); g.closePath(); fill(bg); ink(line, 0.9, 1.1);
    for (const e of [-0.5, 0, 0.5]) { path(side(e)); ink(line, 0.28, 0.7); }
    for (const v of [0.06, 0.94]) seg(lerp(a[0][0], a[10][0], v), y + h * v, lerp(b[0][0], b[10][0], v), y + h * v, line, 0.55, 0.8);
  };
  /** 铜钟，顶在原点，高 h */
  const bell = (h, a = 1) => {
    const w = h * 0.36; seg(0, -h * 0.2, 0, 0, `${BRONZE}`, a, 2.4); ring(0, -h * 0.14, h * 0.07, BRONZE, a, 1.2);
    g.beginPath(); g.moveTo(-w * 0.72, 0); g.lineTo(w * 0.72, 0); g.lineTo(w, h); g.quadraticCurveTo(0, h * 0.8, -w, h); g.closePath(); g.globalAlpha = a; fill('#4a3c2a'); g.globalAlpha = 1; ink(BRONZE, a, 1.4);
    for (const k of [0.12, 0.6]) seg(-w * lerp(0.72, 1, k), h * k, w * lerp(0.72, 1, k), h * k, BRONZE, a * 0.6, 0.8);
    for (let r = 0; r < 3; r++) for (const n of [-2, -1, 1, 2]) { ell(n * w * 0.31, h * (0.22 + r * 0.14), h * 0.026, h * 0.026); fill(`rgba(${BRONZE},${0.85 * a})`); }
  };
  /** 碗，碗口中心在原点，半宽 w。inside 画碗里的东西 */
  const bowl = (w, line = LAMP, inside = null) => {
    ell(0, 0, w, w * 0.2); fill('#0a1022'); ink(line, 0.7, 1); inside?.();
    g.beginPath(); g.moveTo(-w, 0); g.bezierCurveTo(-w, w * 0.6, -w * 0.52, w * 0.9, -w * 0.34, w * 0.9); g.lineTo(w * 0.34, w * 0.9); g.bezierCurveTo(w * 0.52, w * 0.9, w, w * 0.6, w, 0); g.ellipse(0, 0, w, w * 0.2, 0, 0, Math.PI); g.closePath(); fill('#1f3350'); ink(line, 0.95, 1.4);
    for (const k of [0.32, 0.55]) { g.beginPath(); g.ellipse(0, w * k * 0.55, w * (1 - k * 0.3), w * 0.24, 0, 0.5, Math.PI - 0.5); ink(line, 0.32, 0.7); }
    g.beginPath(); g.rect(-w * 0.34, w * 0.9, w * 0.68, w * 0.13); fill('#1f3350'); ink(line, 0.9, 1.1);
  };
  /** 玉璧 */
  const jade = (r, a = 1) => { g.globalAlpha = a; ell(0, 0, r, r); fill('#1f5650'); g.globalAlpha = 1; ring(0, 0, r, JADE, a, 1.8); ring(0, 0, r * 0.84, JADE, a * 0.5, 0.7); for (let m = 0; m < 2; m++) for (let n = 0; n < 12 + m * 5; n++) { const t = (n / (12 + m * 5)) * TAU; ell(Math.cos(t) * r * (0.5 + m * 0.2), Math.sin(t) * r * (0.5 + m * 0.2), r * 0.045, r * 0.045); fill(`rgba(${JADE},${0.8 * a})`); } ell(0, 0, r * 0.3, r * 0.3); fill('#080d1c'); ring(0, 0, r * 0.3, JADE, a, 1.2); };
  /** 奔跑的鹿，头朝右，蹄子在 y=0 */
  const deer = (x, y, k, t) => at(x, y - Math.abs(Math.sin(t)) * 5 * k, 0, () => {
    g.scale(k, k);
    for (const [lx, ph] of [[-17, 0], [-14, 0.6], [13, 2.8], [16, 3.4]]) { const w = Math.sin(t + ph); path([[lx, -26], [lx + w * 9, -14 - Math.max(0, w) * 3], [lx + w * 19, -Math.max(0, Math.cos(t + ph)) * 8]]); ink(FAIR, 0.95, 1.7); }
    g.beginPath(); g.moveTo(-22, -33); g.quadraticCurveTo(-6, -39, 10, -35); g.quadraticCurveTo(18, -40, 23, -54); g.quadraticCurveTo(27, -60, 32, -57); g.lineTo(41, -51); g.quadraticCurveTo(39, -47, 32, -48); g.quadraticCurveTo(28, -36, 20, -26); g.quadraticCurveTo(4, -21, -16, -23); g.quadraticCurveTo(-24, -26, -22, -33); g.closePath(); fill('#5a4636'); ink(FAIR, 0.95, 1.3);
    for (const [px, py] of [[-14, -31], [-7, -33], [0, -31], [7, -31], [-10, -27], [-2, -27]]) { ell(px, py, 1.1, 1.1); fill(`rgba(${FAIR},0.85)`); }
    path([[-22, -32], [-28, -37], [-24, -29]]); ink(FAIR, 0.95, 1.5); path([[25, -56], [19, -61], [23, -53]]); ink(FAIR, 0.9, 1.1);
    for (const e of [0, 4]) { g.beginPath(); g.moveTo(28 + e * 0.6, -58); g.quadraticCurveTo(20 + e, -68, 25 + e * 1.6, -80); ink(FAIR, 0.95, 1.4); seg(23.5 + e, -67, 15 + e, -72, FAIR, 0.9, 1.1); seg(23 + e * 1.2, -73, 31 + e, -78, FAIR, 0.9, 1.1); }
  });

  // 走歪的那条路：先顺着大路走，再斜着穿过田去够那块玉
  const WALK = [[200, 282], [200, 262], [201, 240], [210, 222], [232, 212], [256, 206], [280, 200]];
  const along = (t) => { const m = cl(t) * (WALK.length - 1), i = Math.min(WALK.length - 2, Math.floor(m)), u = m - i, P = (n) => WALK[Math.max(0, Math.min(WALK.length - 1, n))]; return [0, 1].map((d) => { const [a, b, c, e] = [P(i - 1)[d], P(i)[d], P(i + 1)[d], P(i + 2)[d]]; return b + 0.5 * u * (c - a + u * (2 * a - 5 * b + 4 * c - e + u * (3 * (b - c) + e - a))); }); };
  const TRACK = Array.from({ length: 41 }, (_, n) => along(n / 40));

  return {
    // 五条布，后面一棵树；布一多，树就被遮住了
    silk({ now, p, half }) {
      const H = 224, m = p.many; sky(0.9); hills(H, L, R, 0.8); ground(H); tufts(H + 14, 296, half);
      haze(200, H - 66, 80, 0.3 * p.on * (1 - m), LAMP); at(200, H, 0, () => { g.scale(1.95, 1.95); tree(now); });
      // 看过去的目光：被布挡住就断了
      if (m < 0.98) { path([[197, 252], [203, 252], [238, 168], [162, 168]]); g.closePath(); const q = g.createLinearGradient(0, 252, 0, 160); q.addColorStop(0, `rgba(${LAMP},${0.34 * (1 - m)})`); q.addColorStop(1, `rgba(${LAMP},0)`); g.fillStyle = q; g.fill(); }
      for (const [x, c, w, h, y, t, o] of CLOTHS) { const k = ease(m * 2.2 - o * 1.2); if (k > 0.01 && Math.abs(x - 200) < half + 40) cloth(x, y, w, h * k, c, now * 1.5, t, 1.5); }
      for (let n = 0; n < 5; n++) { const k = ease(p.on * 2.4 - n * 0.3); if (k > 0.01) cloth(200 + (n - 2) * 58, 36, 30, lerp(84, 196, m) * k, n, now * lerp(1, 1.5, m), n * 1.3, lerp(0.6, 1.5, m)); }
      seg(L, 34, R, 34, PALE, 0.9, 3); seg(L, 32.6, R, 32.6, LAMP, 0.5, 0.7);
      folk(200, 252, 0, 6, m); if (m > 0.02) tangle(200, 252, 15, m * 0.8, 1, now, WARM, 1);
    },
    // 五口钟，各响各的；一起乱响，声音就缠成一团
    bells({ now, p, half }) {
      const H = 262, m = p.mess; sky(0.9); hills(H - 4, L, R, 0.7); ground(H, 0.6);
      for (let j = -2; j <= 2; j++) {
        const X = 200 + j * 400; if (Math.abs(X - 200) > half + 175) continue;
        for (const e of [-1, 1]) { g.beginPath(); g.rect(X + e * 152 - 4, 34, 8, H - 34); fill('#26345a'); ink(PALE, 0.85, 1.1); g.beginPath(); g.rect(X + e * 152 - 14, H - 6, 28, 7); fill('#26345a'); ink(PALE, 0.85, 1.1); }
        g.beginPath(); g.rect(X - 164, 34, 328, 9); fill('#26345a'); ink(PALE, 0.95, 1.3); for (let n = -7; n < 8; n++) seg(X + n * 21, 36, X + n * 21 + 8, 41, PALE, 0.35, 0.7);
        const E = [X, 236];
        for (let n = 0; n < 5; n++) {
          const x = X + (n - 2) * 58, h = 62 - n * 7, turn = (now * 0.62) % 5, hit = lerp(Math.max(0, 1 - Math.abs(turn - n - 0.4) * 1.1), 1, m), y0 = 56 + h, c = FIVE[n][1], on = ramp(p.ring, n * 0.14, n * 0.14 + 0.4);
          // 这口钟的声音：一条自己的波，走到听的人那里
          const pts = []; for (let k = 0; k <= 1.001; k += 0.0125) { const bx = lerp(x, E[0], ease(k)), by = lerp(y0 + 4, E[1] - 8, k), env = Math.sin(Math.PI * cl(k, 0, 1)); pts.push([bx + Math.sin(k * (16 + n * 11) - now * 5) * (5 - n * 0.6) * env * (1 - m) + m * env * (Math.sin(k * 17 + now * 2.6 + n * 2) * 44 + Math.sin(k * 39 - now * 3.4 + n * 5) * 20), by + m * env * Math.sin(k * 27 + now * 2.1 + n * 3) * 22]); }
          path(pts); ink(c, on * lerp(0.75 + 0.25 * hit, 0.95, m), lerp(1.3 + hit * 0.7, 1.4, m));
          at(x, 56, Math.sin(now * lerp(3, 9, m) + n) * lerp(0.03 * hit, 0.17, m), () => { bell(h); }); seg(x, 43, x, 48, BRONZE, 1, 2);
          if (hit > 0.05) for (let q = 1; q < 3; q++) { g.beginPath(); g.arc(x, y0 - 4, h * 0.36 + q * 5, 0.35, Math.PI - 0.35); ink(c, on * hit * (0.75 - q * 0.25), 1); }
        }
        folk(E[0], E[1], m * 0.6, 6, m * 0.7); if (m > 0.02) tangle(E[0], E[1], 17, m * 0.9, j + 2, now, WARM, 1.1);
      }
    },
    // 五碗菜，五股味道；越上越多，混成灰的一团
    taste({ s, now, half }) {
      const T = 208, five = ramp(s, 0.2, 2.4), m = ramp(s, 3.2, 6.8), P = [200, 86]; sky(0.9); hills(252, L, R, 0.5); ground(254, 0.6);
      for (let j = -2; j <= 2; j++) {
        const X = 200 + j * 372; if (Math.abs(X - 200) > half + 190) continue;
        for (const e of [-1, 1]) { g.beginPath(); g.moveTo(X + e * 142, T + 10); g.quadraticCurveTo(X + e * 156, T + 34, X + e * 146, 262); g.lineTo(X + e * 136, 262); g.quadraticCurveTo(X + e * 142, T + 34, X + e * 126, T + 10); g.closePath(); fill('#26345a'); ink(PALE, 0.85, 1.1); }
        // 味道往上飘，飘到尝的人那里
        const flow = (x, y, c, t, a, w) => { if (a <= 0.01 || j) return; const pts = []; for (let k = 0; k <= 1.001; k += 0.04) pts.push([lerp(x, X, ease(k * 1.05)) + Math.sin(k * 7 - now * 2 + t) * (7 + 6 * m) * Math.sin(Math.PI * k), lerp(y, P[1] + 8, k)]); path(pts); ink(c, a * 0.22, w * 3.4); path(pts); ink(c, a * 0.95, w); };
        for (let n = 0; n < 6; n++) { const k = ramp(m, n * 0.1, n * 0.1 + 0.4), x = X + (n - 2.5) * 48; flow(x, T - 46, FIVE[(n * 2 + 1) % 5][1], n * 2.1, k * (1 - m * 0.45), 1.8); }
        for (let n = 0; n < 5; n++) flow(X + (n - 2) * 56, T - 26, FIVE[n][1], n, five * (1 - m * 0.45), 2.2);
        const food = (c, w) => () => { ell(0, -1, w * 0.84, w * 0.36, 0, Math.PI, TAU); g.ellipse(0, -1, w * 0.84, w * 0.13, 0, 0, Math.PI); fill(FIVE[c][0]); ink(FIVE[c][1], 0.95, 1); for (let q = 0; q < 5; q++) { ell((q - 2) * w * 0.26, -w * (0.16 - Math.abs(q - 2) * 0.04), 1.5, 1.1); fill(`rgba(${FIVE[c][1]},0.8)`); } };
        g.beginPath(); g.rect(X - 146, T - 19, 292, 19); fill('#1d2947'); ink(PALE, 0.8, 1.1);
        // 后来叠上去的菜，先画（在后面）
        for (let n = 0; n < 6; n++) { const k = ramp(m, n * 0.1, n * 0.1 + 0.4), x = X + (n - 2.5) * 48; if (k > 0.01) { g.globalAlpha = k; at(x, T - 38 - (1 - k) * 26, 0, () => bowl(19, LAMP, food((n * 2 + 1) % 5, 19))); g.globalAlpha = 1; } }
        for (let n = 0; n < 5; n++) at(X + (n - 2) * 56, T - 23, 0, () => bowl(22, LAMP, food(n, 22)));
        g.beginPath(); g.rect(X - 162, T, 324, 11); fill('#2a3a60'); ink(LAMP, 0.95, 1.4); for (let n = 0; n < 15; n++) seg(X - 152 + n * 21, T + 4, X - 138 + n * 21, T + 7, PALE, 0.3, 0.7);
        if (j) continue; // 旁边的桌子只摆着菜
        folk(X, P[1], 0, 7, m);
        if (m > 0.01) { for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + now * 0.25; haze(X + Math.cos(t) * 24, P[1] + Math.sin(t) * 14, 32, 0.62 * m, MURK); } for (let n = 0; n < 4; n++) { g.beginPath(); for (let q = 0; q <= TAU + 0.05; q += 0.16) { const r = 1 + 0.1 * Math.sin(q * 5 + n + now); g.lineTo(X + Math.cos(q) * (20 + n * 9) * r, P[1] + Math.sin(q) * (13 + n * 6) * r); } ink('196,192,194', m * (0.62 - n * 0.12), 1); } }
      }
    },
    // 追一头鹿
    hunt({ s, now, p, half }) {
      const H = 222, go = p.go, run = now * 430; sky(0.9); hills(H - 2, L, R, 0.9); ground(H);
      for (const [x0, z] of WOODS) { const x = L + ((((x0 - run * 0.42) % 1240) + 1240) % 1240); if (Math.abs(x - 200) < half + 40) at(x, H + 1, 0, () => { g.scale(z, z); g.globalAlpha = 0.32; tree(now, x0, 0.8); g.globalAlpha = 1; }); }
      for (const [x0, v, l] of RUSH) { const x = L + ((((x0 - run * (0.8 + v * 0.5)) % 1240) + 1240) % 1240); if (Math.abs(x - 200) < half + 50) seg(x, H + 6 + v * 56, x + l * (0.8 + v), H + 6 + v * 56, PALE, 0.5 * go, 1 + v); }
      const lead = 306 + Math.sin(now * 1.1) * 9, X = 122 + Math.sin(now * 0.8) * 5, t = now * 11;
      deer(lead, H + 5, 1.15, t + 1.4);
      horse(X, H + 9, 1.45, t, 1, COAT);
      const rx = X - 4, ry = H + 9 - Math.abs(Math.sin(t)) * 4 - 68, hot = 0.75 * ramp(s, 1.5, 5);
      for (let n = 1; n < 9; n++) { const w = 13 + n * 12; seg(rx - w, ry + Math.sin(now * 9 + n) * 2 + (n % 3 - 1) * 4, rx - w - 13, ry + (n % 3 - 1) * 4, WARM, 0.75 - n * 0.08, 1.3); }
      folk(rx, ry, hot, 7.5);
    },
    // 心里：马和鹿跑了进去，一圈一圈
    heart({ s, now, p, half }) {
      const H = 246, m = p.mad, X = 200, Y = 126, Q = 98; sky(1); hills(H - 2, L, R, 0.7); ground(H); tufts(H + 12, 298, half);
      for (let n = 0; n < 3; n++) { ell(X, Y + Q + 7 + n * 8, 1.7, 1.7); fill(`rgba(${LAMP},0.6)`); }
      ell(X, Y, Q, Q); fill('#0a1022'); haze(X, Y, Q, 0.42 * m, WARM);
      g.save(); ell(X, Y, Q - 1, Q - 1); g.clip();
      for (let n = 0; n < 5; n++) { const a0 = -now * 1.7 * (n % 2 ? 1 : 1.2) + n * 1.9; g.beginPath(); g.arc(X, Y, 50 - n * 5, a0, a0 + 1.5 + n * 0.3); ink(WARM, 0.45 * m, 1); }
      for (let n = 0; n < 6; n++) { const k = ramp(m, n * 0.1, n * 0.1 + 0.45); if (k <= 0.01) continue; const a = (n / 6) * TAU - now * 0.75; at(X + Math.cos(a) * 93, Y + Math.sin(a) * 93, a - Math.PI / 2, () => { g.globalAlpha = k; if (n % 2) deer(0, 0, 0.62, now * 12 + n); else horse(0, 0, 0.72, now * 12 + n, k, COAT); g.globalAlpha = 1; }); }
      g.restore();
      tangle(X, Y, 24, 0.95 * m, 3, now * 3, WARM, 1.3); haze(X, Y, 34, 0.8 * m, WARM);
      const jit = Math.sin(now * 17) * 1.6 * m; ring(X + jit, Y, Q, WARM, m, 2); ring(X, Y, Q, PALE, 1 - m, 1.6); ring(X - jit, Y, Q + 5, WARM, 0.35 * m, 0.9);
      folk(X + jit, Y + Q + 34, m, 6);
    },
    // 好好走着的路，和路外面的一块玉
    stray({ s, now, half }) {
      const dear = ramp(s, 1.2, 3), go = lerp(0, 0.38, ramp(s, 0, 2.6)) + 0.62 * ramp(s, 2.8, 7.2), hot = ramp(s, 2.6, 5), V = 128; sky(0.85); hills(V, L, R, 0.8); ground(V);
      const wide = (y) => lerp(5, 34, (y - V) / 150);
      path([[200 - wide(V), V], [200 + wide(V), V], [200 + wide(330), 330], [200 - wide(330), 330]]); g.closePath(); fill('#2a3654'); for (const e of [-1, 1]) seg(200 + e * wide(V), V, 200 + e * wide(330), 330, LAMP, 0.85, 1.3);
      for (let n = 0; n < 9; n++) { const a = V + 4 + 170 * (n / 9) ** 1.5, b = a + 3 + n * 1.4; seg(200, a, 200, b, LAMP, 0.4, 1); }
      const J = [308, 154];
      beam(J[0], 196, 32, dear);
      const last = Math.round(go * 40);
      for (const [x, y, z, t] of FIELD) {
        if (Math.abs(x - 200) < wide(y) + 6 * z || Math.abs(x - 200) > half + 12 || (Math.abs(x - J[0]) < 17 && y > 184 && y < 206)) continue;
        let flat = false; for (let n = 12; n <= last; n++) if (Math.hypot((TRACK[n][0] - x) * 0.8, TRACK[n][1] - y) < 9) { flat = true; break; }
        const h = 12 * z, w = Math.sin(now * 1.1 + t) * 1.2 * z;
        for (const e of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, y); if (flat) g.lineTo(x + (8 + e * 2) * z, y - 1 + e * 1.6); else g.quadraticCurveTo(x + e * z, y - h * 0.6, x + e * 3 * z + w, y - h * (1 - Math.abs(e) * 0.2)); ink(flat ? '150,130,104' : LEAF, flat ? 0.75 : 0.35 + 0.4 * cl(z), 0.9); }
      }
      // 玉和供它的架子
      g.beginPath(); g.rect(J[0] - 5, 176, 10, 24); fill('#26345a'); ink(LAMP, 0.9, 1.1); g.beginPath(); g.rect(J[0] - 17, 173, 34, 5); fill('#26345a'); ink(LAMP, 0.95, 1.2); g.beginPath(); g.rect(J[0] - 13, 199, 26, 4); fill('#26345a'); ink(LAMP, 0.9, 1.1);
      haze(J[0], J[1], 58, 0.6 * dear, FAIR); at(J[0], J[1], 0, () => jade(19)); for (const [x, y, t] of [[-25, -18, 0], [25, -14, 2], [22, 14, 4]]) glint(J[0] + x, J[1] + y, 5.5, dear, now, t);
      for (let n = 0; n < last; n += 2) { const [x, y] = TRACK[n], [u, v] = TRACK[n + 1], q = Math.hypot(u - x, v - y) || 1, e = n % 4 ? 3 : -3; ell(x - ((v - y) / q) * e, y + ((u - x) / q) * e, 2.2, 1.7); fill(n > 14 ? `rgba(${WARM},0.95)` : `rgba(${LAMP},0.85)`); }
      const [x, y] = along(go); folk(x, y - 5, hot, 6.5); if (hot > 0.02) tangle(x, y - 5, 13, hot * 0.75, 2, now, WARM, 1);
    },
    // 圣人：一碗饭；五样东西围过来，又远了；树还在那里
    sage({ now, p, half }) {
      const H = 204, X = 200, { rice, lure, off, clear } = p; sky(1); hills(H - 2, L, R, 0.8); ground(H);
      for (const [x, r, z, t] of ROWS) { if (Math.abs(x - 200) > half + 10) continue; const y = H + 2 + r * 9, h = 19 * z * (1 + r * 0.15), w = Math.sin(now * 1.1 + t + x * 0.02) * 1.4, a = 0.35 + 0.55 * clear; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + w, y - h); ink(GRAIN, a, 1); for (let m = 0; m < 3; m++) { ell(x + w + 1 + m * 1.2, y - h + m * m * 0.9, 1.7, 1.1, 0.6); fill(`rgba(255,220,146,${a})`); } }
      if (clear > 0.01) { g.globalAlpha = clear; haze(78, H - 60, 78, 0.35 * clear, LAMP); at(78, H + 13, 0, () => { g.scale(1.95, 1.95); tree(now); }); g.globalAlpha = 1; }
      // 五样东西：围过来的时候亮、拉着他；放下以后退到天边，又小又暗
      const show = lure; if (show > 0.01) {
        const ITEMS = [
          [58, 122, 42, 92, () => { for (let n = 0; n < 5; n++) cloth(-30 + n * 15, -34, 13, 62, n, now, n, 0.6); seg(-40, -35, 40, -35, PALE, 0.95, 2.2); }],
          [112, 54, 118, 70, () => { at(0, -26, Math.sin(now * 4) * 0.08, () => { bell(50); }); for (const e of [-1, 1]) for (let n = 1; n < 3; n++) { g.beginPath(); g.arc(0, 6, 20 + n * 7, e > 0 ? -0.5 : Math.PI - 0.5, e > 0 ? 0.5 : Math.PI + 0.5); ink(BRONZE, 0.8 - n * 0.25, 1.1); } }],
          [200, 34, 200, 58, () => { bowl(27, LAMP, () => { ell(0, -1, 22, 11, 0, Math.PI, TAU); g.ellipse(0, -1, 22, 3.4, 0, 0, Math.PI); fill(FIVE[1][0]); ink(FIVE[1][1], 1, 1.1); }); for (let n = -1; n <= 1; n++) { g.beginPath(); for (let q = 0; q <= 20; q += 2) g.lineTo(n * 10 + Math.sin(q * 0.4 + now * 2 + n) * 2.4, -14 - q); ink(FIVE[(n + 6) % 5][1], 0.8, 1.2); } }],
          [290, 82, 282, 84, () => horse(-6, 26, 0.95, now * 9, 1, COAT)],
          [348, 132, 358, 100, () => { jade(25); glint(-28, -20, 6, 1, now, 1); glint(28, 18, 6, 1, now, 3); }],
        ];
        ITEMS.forEach(([x, y, fx, fy, draw], n) => {
          const k = ramp(show, n * 0.1, n * 0.1 + 0.55), z = lerp(1, 0.52, off), dx = lerp(x + (x - 200) * 0.7 * (1 - k), fx, off), dy = lerp(y - 30 * (1 - k), fy, off) + Math.sin(now * 1.2 + n) * 2.5;
          const a = k * lerp(1, 0.6, off); haze(dx, dy, 52 * z, 0.4 * k * (1 - off), FAIR);
          const pull = k * (1 - off); if (pull > 0.02) { // 从东西那边伸过来拉他的线，到他外面那一圈就被挡住
            const d = Math.hypot(dx - X, dy - 150), ux = (dx - X) / d, uy = (dy - 150) / d, P = (q) => [X + ux * q, 150 + uy * q], near = lerp(d - 40, 47 + Math.sin(now * 2 + n) * 1.5, ramp(show, 0.45, 1));
            path([P(d - 36), P(near)]); ink(WARM, pull * 0.85, 1.4); const [hx, hy] = P(near), [bx, by] = P(near + 8); path([[bx - uy * 4.5, by + ux * 4.5], [hx, hy], [bx + uy * 4.5, by - ux * 4.5]]); ink(WARM, pull, 1.6);
          }
          g.save(); g.globalAlpha = a; at(dx, dy, 0, () => { g.scale(z, z); draw(); }); g.restore();
        });
      }
      // 他和那碗饭
      ring(X, 150, 42, GOLD, 0.95 * lure * (1 - off), 2);
      haze(X, 160, 110, 0.35 + 0.3 * clear); light(X, 150, lerp(6.5, 9.5, rice) * (1 + 0.04 * Math.sin(now * 1.6)), GOLD, 1); ring(X, 150, 22 + Math.sin(now * 1.4) * 1.2, GOLD, 0.55 * rice, 1.1); ring(X, 150, 30 + Math.sin(now * 1.4) * 1.6, GOLD, 0.25 * rice, 0.9);
      ell(X, 252, 46, 6); fill('rgba(4,8,20,0.6)');
      at(X, 208, 0, () => { haze(0, 0, 72, 0.4 * rice); bowl(42, GOLD, () => { const h = rice * 22; if (h < 1) return; ell(0, 0, 38, h, 0, Math.PI, TAU); g.ellipse(0, 0, 38, 7, 0, 0, Math.PI); fill('#eadbb0'); ink('255,246,214', 1, 1); for (const [u, v, r] of GRAINS) { const gx = u * 34, gy = -v * h * 0.9 * Math.sqrt(cl(1 - u * u)); ell(gx, gy, 2.2, 1.1, r); fill('rgba(176,146,96,0.45)'); } }); });
      if (rice > 0.5) for (let n = -1; n <= 1; n++) { g.beginPath(); for (let q = 0; q <= 16; q += 2) g.lineTo(X + n * 13 + Math.sin(q * 0.4 + now * 1.8 + n) * 2, 182 - q); ink(FAIR, (rice - 0.5) * 0.9, 1); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
