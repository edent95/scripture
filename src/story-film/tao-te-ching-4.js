// 《道德经》第 4 章的画面：空的器皿、很深的水、四件事（磨掉锋芒、解开纠纷、调和光芒、混同尘土）、比天帝还早。没有情节，只画经文说的关系。
// 和第 1、2、3、8、11 章同一套说法：看得见的东西（万物）= 蓝白线，道和空着的地方 = 金光。
// 这一章自己的说法：天帝 = 高处一点白光，不画样子；找不到的东西 = 一条虚线，头上一个空圈。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '道是空虚的', set: 'vessel', dur: 5.5, p: { air: 1 } },
  { at: '总也用不满', set: 'vessel', dur: 7, p: { air: 1, pour: 1 } },
  { at: '它深得很啊', set: 'deep', dur: 7, p: { down: 1 } },
  { at: '好像是万物的祖宗', set: 'deep', dur: 8, p: { down: 1, born: 1 } },
  { at: '磨掉锋芒', set: 'blunt', dur: 7, p: { round: 1 } },
  { at: '解开纠纷', set: 'knot', dur: 7, p: { loose: 1 } },
  { at: '调和光芒', set: 'shine', dur: 6.5, p: { soft: 1 } },
  { at: '混同尘土', set: 'shine', dur: 7, p: { soft: 1, low: 1 } },
  { at: '好像存在着', set: 'pool', dur: 7, p: { clear: 1 } },
  { at: '是谁的孩子', set: 'child', dur: 7, p: { ask: 1 } },
  { at: '在天帝之前', set: 'child', dur: 8, p: { ask: 1, lord: 1 } },
];
// 起始样子：锋芒（round 0）、缠成一团的线（loose 0）、刺眼的光（soft 0）一开始都是有的，演的是它们没了；最后一幕万物已经都在
const START = { vessel: { air: 0, pour: 0 }, deep: { down: 0, born: 0 }, blunt: { round: 0 }, knot: { loose: 0 }, shine: { soft: 0, low: 0 }, pool: { clear: 0 }, child: { ask: 0, lord: 0 } };

const BODY = '#18233f', LAND = '#111a33', CLAY = '#5b4334', CLAYLINE = '224,178,142', DEEP = '124,120,200', HIGH = '244,246,255';
const SY = 112, GY = 204, BANK = 105; // 水面、深处那点光、水潭半宽

// 万物：[哪一种, x, 离地多高（0 = 站在岸上）, 大小]。中间几样一定看得见，两边的给宽屏
const THINGS = [
  ['hill', -72, 0, 1], ['hill', 474, 0, 1.05], ['tree', 38, 0, 0.9], ['jar', 78, 0, 0.8], ['house', 352, 0, 0.82], ['bird', 132, 50, 0.9], ['bird', 268, 60, 0.75],
  ['tree', -150, 0, 1], ['house', -214, 0, 0.9], ['hill', -318, 0, 1.2], ['jar', -262, 0, 0.8], ['tree', -392, 0, 0.9], ['bird', -120, 66, 0.9], ['bird', -300, 52, 0.7],
  ['tree', 556, 0, 0.95], ['jar', 600, 0, 0.8], ['hill', 690, 0, 1.2], ['house', 640, 0, 0.9], ['tree', 780, 0, 0.9], ['bird', 520, 62, 0.9], ['bird', 716, 54, 0.7],
].map((t, n) => [...t, n]);
const TUFTS = (() => { const q = seeded(91), out = []; for (let x = L; x < R; x += 9 + q() * 16) if (Math.abs(x - 200) > BANK + 4) out.push([x, 3 + q() * 4, q() * 9]); return out; })();
const MIRROR = (() => { const q = seeded(29); return Array.from({ length: 16 }, () => [112 + q() * 176, 10 + q() * 58, 0.5 + q() * 0.8, q() * 9]); })();
const TIPS = 11, SPIKE = (() => { const q = seeded(503); return Array.from({ length: TIPS }, () => 30 + q() * 16); })();
const ROCKS = [[200, 150, 1, 0], [-78, 187, 0.52, 3], [478, 187, 0.52, 6], [-262, 182, 0.6, 2], [662, 182, 0.6, 5]];
const THREADS = (() => { const q = seeded(67); return Array.from({ length: 6 }, (_, n) => [116 + n * 15, 0.8 + q() * 0.7, q() * 9, 0.8 + q() * 0.6, q() * 9]); })();
const RAYS = (() => { const q = seeded(811); return Array.from({ length: 28 }, (_, n) => [(n / 28) * TAU + (q() - 0.5) * 0.12, 62 + q() * 96, q() * 9]); })();
const MOTES = (() => { const q = seeded(347); return Array.from({ length: 300 }, () => { const h = q() * q() * 62; return [L + q() * (R - L), h, 0.9 + q() * 1.2, q() * 9]; }); })();
const HEAPS = (() => { const q = seeded(13), out = []; for (let x = L; x < R; x += 34 + q() * 50) out.push([x, 9 + q() * 13, 216 + q() * 30]); return out; })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  /** 没有边的光 */
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c === GOLD ? '255,226,158' : c},${cl(0.9 * a)})`); q.addColorStop(0.3, `rgba(${c},${cl(0.42 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const band = (x, y, r, a, wide = 4) => { g.save(); g.translate(x, y); g.scale(wide, 1); haze(0, 0, r, a); g.restore(); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 600); for (let n = 0; n < 7; n++) seg(L, y + n * n * 2.8, R, y + n * n * 2.8, PALE, n ? 0.2 - n * 0.024 : a, n ? 0.6 : 1.2); };

  const SHAPES = {
    hill: () => { path([[-62, 0], [-34, -30], [-22, -23], [0, -52], [20, -28], [32, -35], [62, 0]]); g.closePath(); },
    tree: () => { g.beginPath(); g.rect(-2.5, -17, 5, 17); g.moveTo(15, -32); g.arc(0, -32, 15, 0, TAU); },
    house: () => { path([[-22, 0], [-22, -22], [-29, -22], [0, -43], [29, -22], [22, -22], [22, 0]]); g.closePath(); },
    jar: () => { const h = 34; g.beginPath(); g.moveTo(-h * 0.16, -h); g.lineTo(h * 0.16, -h); g.lineTo(h * 0.12, -h * 0.82); g.bezierCurveTo(h * 0.5, -h * 0.66, h * 0.36, -h * 0.2, h * 0.1, 0); g.lineTo(-h * 0.1, 0); g.bezierCurveTo(-h * 0.36, -h * 0.2, -h * 0.5, -h * 0.66, -h * 0.12, -h * 0.82); g.closePath(); },
    bird: () => { g.beginPath(); g.moveTo(-13, 0); g.quadraticCurveTo(-6, -9, 0, -1); g.quadraticCurveTo(6, -9, 13, 0); g.quadraticCurveTo(6, -4, 0, 3); g.quadraticCurveTo(-6, -4, -13, 0); g.closePath(); },
  };
  const MID = { hill: -22, tree: -30, house: -18, jar: -17, bird: 0 };
  const DETAIL = {
    hill: () => { for (let n = 1; n < 5; n++) seg(-50 + n * 9, -n * 3, -8 + n * 3, -44 + n * 9, PALE, 0.25, 0.6); seg(0, -52, 8, -20, PALE, 0.3, 0.6); },
    tree: () => { for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(0, -32, 15 - n * 3.4, 0.5, 2.3); ink(PALE, 0.3, 0.6); } },
    house: () => { g.beginPath(); g.rect(-5, -14, 10, 14); ink(PALE, 0.6, 0.8); for (let n = 1; n < 4; n++) seg(-n * 7, -43 + n * 7, n * 7, -43 + n * 7, PALE, 0.25, 0.6); },
    jar: () => { for (const k of [0.62, 0.5]) seg(-10, -34 * k, 10, -34 * k, PALE, 0.4, 0.6); },
    bird: () => {},
  };
  const thing = (kind, x, y, z, a, now, n) => { if (a <= 0.01) return; at(x, y + (kind === 'bird' ? Math.sin(now * 1.3 + n) * 2 : 0), 0, () => { g.scale(z, z); g.globalAlpha = a; SHAPES[kind](); fill(BODY); ink(LAMP, 0.95, 1.4 / z); DETAIL[kind](); g.globalAlpha = 1; }); };
  /** 从深处那点光到一样东西的线：先从水里升上来，再弯过去。画到 k 成 */
  const thread = (x1, y1, k, a, sy, gy) => { if (k <= 0.01 || a <= 0.01) return; const cx = 200 + (x1 - 200) * 0.1, cy = sy - 58 - Math.abs(x1 - 200) * 0.05; g.beginPath(); for (let t = 0; t <= k + 0.001; t += 0.03) { const u = 1 - t; g.lineTo(u * u * 200 + 2 * u * t * cx + t * t * x1, u * u * gy + 2 * u * t * cy + t * t * y1); } ink(GOLD, a, 0.9); };

  /** 岸和一潭很深的水。sy 水面在哪，gy 深处那点光在哪，glow 它多亮，still 水面多平，mirror 水里映出多少星 */
  const wall = (y, sy) => lerp(BANK, 70, cl((y - sy) / 190));
  const basin = (sy) => { path([[200 - BANK, sy], [130, sy + 190], [130, sy + 600], [270, sy + 600], [270, sy + 190], [200 + BANK, sy]]); g.closePath(); };
  const pond = (sy, gy, { now, glow = 1, still = 1, mirror = 0, rings = 1, dashed = 0 }) => {
    g.fillStyle = LAND; g.fillRect(L, sy, R - L, 700);
    for (let n = 1; n < 9; n++) seg(L, sy + n * n * 2.4 + 3, R, sy + n * n * 2.4 + 3, PALE, 0.2 - n * 0.018, 0.6);
    basin(sy); { const q = g.createLinearGradient(0, sy, 0, sy + 170); q.addColorStop(0, '#182a52'); q.addColorStop(0.45, '#0b1430'); q.addColorStop(1, '#050914'); g.fillStyle = q; g.fill(); }
    g.save(); basin(sy); g.clip();
    // 水纹：越往下越稀、越暗
    for (let n = 0; n < 15; n++) { const y = sy + 6 + n ** 1.5 * 3.3, w = wall(y, sy) - 5, a = 0.4 - n * 0.024; if (a <= 0.02) break; g.beginPath(); for (let x = -w; x <= w; x += 6) { const yy = y + Math.sin(x * 0.09 + now * 0.9 + n * 1.7) * 1.1 * (1.2 - still); if ((Math.floor((x + w) / 6) + n * 3) % 7 < 5) g.lineTo(200 + x, yy); else g.moveTo(200 + x + 6, yy); } ink(PALE, a, 0.7); }
    for (const [x, d, r, t] of MIRROR) { ell(x, sy + d, r, r); fill(`rgba(214,224,248,${mirror * (0.4 + 0.3 * Math.sin(now * 1.3 + t))})`); }
    // 一圈圈往深处去
    for (let n = 0; n < 7; n++) { const t = n / 6, y = lerp(sy + 20, gy - 9, t), rx = lerp(wall(y, sy) - 14, 17, t ** 0.8); ell(200, y, rx, rx * 0.17); ink(DEEP, rings * (0.55 - t * 0.2), 0.9); }
    haze(200, gy, 78, glow); band(200, gy + 4, 30, 0.3 * glow, 3);
    g.restore();
    if (glow > 0.01) light(200, gy, 5.5, GOLD, cl(glow * 1.2));
    if (dashed > 0.01) { g.setLineDash?.([3, 4]); ring(200, gy, 15 + Math.sin(now * 1.2) * 1.2, GOLD, 0.75 * dashed, 1); g.setLineDash?.([]); }
    seg(200 - BANK, sy, 130, sy + 190, PALE, 0.6, 1); seg(200 + BANK, sy, 270, sy + 190, PALE, 0.6, 1);
    for (let n = 1; n < 12; n++) { const y = sy + n * 15, w = wall(y, sy); for (const e of [-1, 1]) seg(200 + e * w, y, 200 + e * (w + 9), y + 4, PALE, 0.28, 0.6); }
    seg(L, sy, 200 - BANK, sy, PALE, 0.85, 1.2); seg(200 + BANK, sy, R, sy, PALE, 0.85, 1.2);
    g.beginPath(); for (let x = -BANK; x <= BANK; x += 5) g.lineTo(200 + x, sy + Math.sin(x * 0.11 + now * 1.2) * 1.5 * (1.15 - still)); ink(LAMP, 0.95, 1.3);
    for (const [x, h, t] of TUFTS) for (const d of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, sy); g.quadraticCurveTo(x + d * 1.5, sy - h * 0.6, x + d * 3 + Math.sin(now + t) * 0.6, sy - h); ink(PALE, 0.5, 0.7); }
  };
  /** 万物和它们连到深处的线。born 生出来多少，a 多亮 */
  const world = (sy, gy, born, a, now, half) => {
    const live = THINGS.filter(([, x]) => Math.abs(x - 200) < half - 16);
    const k = ([, x, , , n]) => ramp(born, 0.04 + (n % 8) * 0.07, 0.42 + (n % 8) * 0.07);
    for (const T of live) { const [kind, x, up, z] = T; thread(x, sy - up + MID[kind] * z, k(T), (Math.abs(x - 200) > 210 ? 0.34 : 0.62) * a, sy, gy); }
    for (const T of live) { const [kind, x, up, z, n] = T; thing(kind, x, sy - up, z, a * ramp(k(T), 0.75, 1), now, n); }
  };

  /** 一只空的器皿，剖开看：底在原点，口在 -100 */
  const outer = () => { g.beginPath(); g.moveTo(-22, 0); g.lineTo(-17, -9); g.bezierCurveTo(-54, -16, -65, -60, -67, -100); g.lineTo(67, -100); g.bezierCurveTo(65, -60, 54, -16, 17, -9); g.lineTo(22, 0); g.closePath(); };
  const inner = () => { g.beginPath(); g.moveTo(-58, -101); g.bezierCurveTo(-56, -62, -46, -25, -12, -21); g.lineTo(12, -21); g.bezierCurveTo(46, -25, 56, -62, 58, -101); g.closePath(); };

  return {
    // 一只空的器皿：里面空着的地方亮起来。水一直倒进去，落到里面就不见了，怎么也不满
    vessel({ now, p }) {
      const H = 226, z = 1.3, air = p.air, pour = p.pour; sky(0.8); hills(H - 2, L, R, 0.6); ground(H);
      ell(200, H + 3, 60, 6); fill('rgba(4,8,20,0.55)');
      at(200, H, 0, () => {
        g.scale(z, z);
        outer(); fill(CLAY); ink(CLAYLINE, 0.95, 1.5);
        g.save(); outer(); g.clip(); for (let y = 5; y < 100; y += 6) { g.beginPath(); g.ellipse(0, -y, 74, 5, 0, 0, Math.PI); ink(CLAYLINE, 0.22, 0.6); } g.restore();
        inner(); fill('#0a1022');
        g.save(); inner(); g.clip();
        { const k = air * (0.88 + 0.12 * Math.sin(now * 1.6)); g.save(); g.translate(0, -58); g.scale(58, 52); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(255,226,158,${0.92 * k})`); q.addColorStop(0.55, `rgba(${GOLD},${0.55 * k})`); q.addColorStop(1, `rgba(${GOLD},${0.1 * k})`); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1.3, 0, TAU); g.fill(); g.restore(); }
        // 倒进来的水：越往下越淡，到底就没了
        if (pour > 0.01) {
          for (let n = -2; n <= 2; n++) for (let m = 0; m < 9; m++) { const y0 = -101 + m * 8.4, w = Math.sin(now * 9 + n + m) * 0.5; seg(n * 2.3 + w, y0, n * 2.3 * (1 + m * 0.05) + w, y0 + 8.4, '120,170,235', pour * (0.95 - m * 0.105), 1.5); }
          for (let n = 0; n < 12; n++) { const t = (now * 0.9 + n / 12) % 1, x = Math.sin(n * 2.4) * (4 + t * 16); ell(x, -88 + t * 60, 1.5 * (1 - t), 2.2 * (1 - t)); fill(`rgba(120,170,235,${pour * (1 - t)})`); }
          for (let n = 0; n < 3; n++) { const t = (now * 0.45 + n / 3) % 1; ell(0, -30, 5 + t * 30, (5 + t * 30) * 0.2); ink('255,236,180', pour * 0.8 * (1 - t), 0.9); }
        }
        g.restore();
        inner(); ink(GOLD, 0.45 + 0.5 * air, 1);
        seg(-67, -100, -58, -100, CLAYLINE, 0.95, 2); seg(58, -100, 67, -100, CLAYLINE, 0.95, 2);
      });
      if (pour > 0.01) for (let n = -2; n <= 2; n++) { g.beginPath(); g.moveTo(200 + n * 3.4, -140); g.lineTo(200 + n * 3 + Math.sin(now * 9 + n) * 0.7, H - 101 * z); ink(LAMP, 0.8 * pour, 1.8); }
    },
    // 渊：往下看，很深很深，最底下有一点光。万物一样一样从那里出来，每一样都有一条线连回去
    deep({ now, p, half }) {
      const d = ease(p.down), sy = lerp(206, SY, d), gy = lerp(352, GY, d); sky(1);
      pond(sy, gy, { now, glow: 1, still: 0.75, mirror: 0.6 * (1 - p.born), rings: d });
      world(sy, gy, p.born, 1, now, half);
    },
    // 挫其锐：一身尖刺，慢慢磨圆了，磨下来的碎片落在地上
    blunt({ now, p, half }) {
      const H = 226, k = ease(p.round); sky(0.9); hills(H - 4, L, R, 0.6); ground(H);
      haze(200, lerp(150, H - 37, k), 128, 0.2 + 0.34 * k);
      for (const [x, y, z, sd] of ROCKS) {
        if (Math.abs(x - 200) > half + 60) continue;
        const R0 = (n) => 25 + SPIKE[(n + sd) % TIPS], smooth = (th) => 39 + 3 * Math.sin(3 * th + sd);
        ell(x, H + 4, 42 * z, 5 * z); fill('rgba(4,8,20,0.5)');
        const yy = lerp(y, H - 37 * z, k); // 磨圆了就落在地上
        at(x, yy, 0, () => {
          g.scale(z, z); const pts = [];
          for (let i = 0; i < 264; i++) { const th = (i / 264) * TAU, u = (th / TAU) * TIPS, n = Math.floor(u) % TIPS, tri = 1 - Math.abs((u - Math.floor(u)) * 2 - 1), r = lerp(25 + SPIKE[(n + sd) % TIPS] * tri ** 1.3, smooth(th), k); pts.push([Math.sin(th) * r, -Math.cos(th) * r]); }
          path(pts); g.closePath(); fill(BODY); ink(LAMP, 0.95, 1.6);
          for (let n = 0; n < TIPS; n++) { const th = ((n + 0.5) / TIPS) * TAU, r = lerp(R0(n), smooth(th), k) - 3, v = ((n + 1) / TIPS) * TAU; seg(0, 0, Math.sin(th) * r, -Math.cos(th) * r, PALE, 0.5 * (1 - k), 0.7); seg(Math.sin(th) * r, -Math.cos(th) * r, Math.sin(v) * 22, -Math.cos(v) * 22, PALE, 0.3 * (1 - k), 0.6); }
          for (const r of [29, 19, 9]) { g.beginPath(); g.arc(0, 0, r, 0.6, 2.4); ink(PALE, 0.4 * k, 0.7); }
        });
        // 磨下来的尖：从刺尖落到地上
        for (let n = 0; n < TIPS; n++) { const th = ((n + 0.5) / TIPS) * TAU, r = R0(n) * z, x0 = x + Math.sin(th) * r, y0 = y - Math.cos(th) * r, f = ramp(k, 0.15 + (n % 4) * 0.08, 0.6 + (n % 4) * 0.1); if (f <= 0.01) continue; const cx = lerp(x0, x + Math.sin(th) * (r + 22 * z) + (n - 5) * 3 * z, f), cy = lerp(y0, H + 5 + (n % 3) * 5, f * f), q = 4.6 * z; at(cx, cy, th + f * 2.4, () => { path([[0, -q], [q * 0.55, q * 0.6], [-q * 0.55, q * 0.6]]); g.closePath(); fill(BODY); ink(LAMP, 0.85, 0.9); }); }
      }
    },
    // 解其纷：缠成一团的几条线，一条一条松开，各走各的
    knot({ now, p, half }) {
      const H = 236, k = ease(p.loose); sky(0.9); hills(H - 4, L, R, 0.5); ground(H);
      haze(200, 152, 120, 0.2 + 0.3 * k);
      const x0 = Math.max(L, 200 - half - 12), x1 = Math.min(R, 200 + half + 12);
      THREADS.forEach(([y, f1, a1, f2, a2], n) => {
        const pts = [];
        for (let x = x0; x <= x1; x += 1.6) { const e = Math.exp(-(((x - 200) / 74) ** 2)) * (1 - k), w = now * 0.5; pts.push([x + 66 * e * Math.sin((x - 200) * 0.085 * f1 + a1 + w), lerp(y, 150, e * 0.9) + 56 * e * Math.sin((x - 200) * 0.097 * f2 + a2 - w * 0.8) + Math.sin(x * 0.021 + n * 1.3 + now * 0.6) * 3.2]); }
        path(pts); ink(n % 2 ? PALE : LAMP, 0.9, 1.5);
      });
    },
    // 和其光：刺眼的光收起芒，变成柔和的一点。同其尘：它落到地上，待在尘土中间
    shine({ now, p, half }) {
      const H = 206, soft = p.soft, gl = 1 - soft, low = ease(p.low), x = 200, y = lerp(112, H - 7, low); sky(0.2 + 0.8 * soft); hills(H - 4, L, R, 0.6); ground(H, 0.6);
      for (const [hx, w, hy] of HEAPS) { g.beginPath(); g.ellipse(hx, hy, w, w * 0.2, 0, Math.PI, TAU); ink(PALE, 0.35, 0.7); }
      const shrink = lerp(1, 0.55, low);
      haze(x, y, lerp(170, 70, soft) * shrink, lerp(0.95, 0.8, soft) * gl, HIGH); haze(x, y, 70 * shrink, 0.85 * soft);
      for (const [t, len, ph] of RAYS) { const q = len * gl * (0.86 + 0.14 * Math.sin(now * 5 + ph)); if (q < 3) continue; seg(x + Math.cos(t) * 11, y + Math.sin(t) * 11, x + Math.cos(t) * (11 + q), y + Math.sin(t) * (11 + q), HIGH, 0.9 * gl, 1.1); seg(x + Math.cos(t) * 11, y + Math.sin(t) * 11, x + Math.cos(t) * (11 + q * 0.4), y + Math.sin(t) * (11 + q * 0.4), HIGH, 0.9 * gl, 2.4); }
      // 尘土：贴着地的多，飘起来的少
      for (const [mx, h, r, t] of MOTES) {
        if (Math.abs(mx - 200) > half + 8) continue;
        const dx = mx + Math.sin(now * 0.4 + t) * 5, dy = (h < 4 ? H + 4 + ((t * 31) % 40) : H - h) + Math.cos(now * 0.5 + t) * 1.6, near = low * cl(1 - Math.hypot(dx - x, (dy - y) * 1.4) / 96);
        ell(dx, dy, r, r); fill(`rgba(${PALE},${0.62 * (1 - near)})`); if (near > 0.01) { ell(dx, dy, r * 1.15, r * 1.15); fill(`rgba(255,226,158,${0.95 * near})`); }
      }
      light(x, y, lerp(9.5, 6.5, soft) * lerp(1, 0.6, low), HIGH, gl); light(x, y, 6.5 * lerp(1, 0.6, low), GOLD, soft);
      if (soft > 0.5) ring(x, y, (15 + Math.sin(now * 1.4)) * lerp(1, 0.62, low), GOLD, 0.5 * (soft - 0.5) * 2, 1);
      if (gl > 0.01) { g.fillStyle = `rgba(${HIGH},${0.09 * gl})`; g.fillRect(L, -400, R - L, 1100); }
    },
    // 湛兮似或存：水静下来，清得映出星星。很深的地方好像有一点光，又好像没有
    pool({ now, p }) {
      const c = p.clear; sky(1);
      pond(SY, GY, { now, glow: c * (0.46 + 0.22 * Math.sin(now * 0.9)), still: c, mirror: c, rings: 0.5 + 0.5 * c, dashed: c });
    },
    // 万物都连着深处那点光。它自己是从哪里来的，往下找，找不到。天帝的光亮起来之前，它已经在了
    child({ s, now, p, B, half }) {
      const on = B.p.lord ? 1 : 0, dark = on * ramp(s, 0.2, 1.1) * (1 - ramp(s, 4.2, 5.8)), lord = on ? ramp(s, 3, 4.6) : p.lord, a = 1 - 0.9 * dark; sky(1 - 0.85 * dark);
      // 天帝：高处的白光，不画样子
      if (lord > 0.01) { band(200, 96, 150, 0.2 * lord, 3.2); haze(200, 32, 60, 0.7 * lord, HIGH); light(200, 32, 8, HIGH, lord); for (let n = 0; n < 3; n++) ring(200, 32, 13 + n * 8 + Math.sin(now * 1.2 + n) * 1, HIGH, lord * (0.7 - n * 0.2), 1); }
      pond(SY, GY, { now, glow: 1, still: 0.85, mirror: 0, rings: 0.8 * a });
      world(SY, GY, 1, a, now, half);
      // 往下找它的来处：几条虚线，头上是空的
      if (p.ask > 0.01) { g.save(); basin(SY); g.clip(); band(200, GY + 6, 46, 0.3 * lord, 3); for (let n = -2; n <= 2; n++) { const t = Math.PI / 2 + n * 0.5, len = (n % 2 ? 50 : 58) * ease(p.ask), ex = 200 + Math.cos(t) * (12 + len), ey = GY + Math.sin(t) * (12 + len); g.setLineDash?.([2.5, 4]); seg(200 + Math.cos(t) * 12, GY + Math.sin(t) * 12, ex, ey, HIGH, 0.85 * p.ask, 1.1); g.setLineDash?.([]); ring(ex + Math.cos(t) * 5, ey + Math.sin(t) * 5, 4.2, HIGH, p.ask * (0.5 + 0.3 * Math.sin(now * 1.6 + n)), 0.9); } g.restore(); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
