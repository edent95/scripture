// 《道德经》第 6 章的画面：空着的山谷、幽深的母体、一道门、天地的根、抽不断的丝、取不完的光。没有情节，只画经文举的东西。
// 和第 1、2、3、4、5、8、11 章同一套说法：看得见的东西 = 蓝白线，道和空着的地方 = 金光；「玄」= 越往里越暗的一圈圈（紫）。
// 这一章自己的说法：谷神是一团没有边的金光，不画成一个点（一个点 = 一个人）；母体只画成一层层的圆，不画身体。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '两边是高山', set: 'valley', dur: 5.5, p: { form: 1 } },
  { at: '永远不死', set: 'valley', dur: 7.5, p: { form: 1, god: 1 } },
  { at: '玄是幽深', set: 'valley', dur: 7, p: { form: 1, god: 1, womb: 1 } },
  { at: '要经过一道门', set: 'valley', dur: 7, p: { form: 1, god: 1, womb: 1, gate: 1 } },
  { at: '叫作天地的根', set: 'root', dur: 8, p: { grow: 1 } },
  { at: '抽出一根丝', set: 'silk', dur: 7, p: { pull: 1 } },
  { at: '好像一直存在着', set: 'silk', dur: 7.5, p: { pull: 1, faint: 1 } },
  { at: '用它也用不尽', set: 'use', dur: 8, p: { go: 1 } },
];
// 起始样子：root 换过布景，一开始门就开着；use 回到山谷，一开始山和光就在
const START = { valley: { form: 0, god: 0, womb: 0, gate: 0 }, root: { grow: 0 }, silk: { pull: 0, faint: 0 }, use: { go: 0 } };

const BODY = '#18233f', LAND = '#111a33', DEEP = '132,126,208', FLOOR = 238;

// 山谷一边的山：[离中间多远, y]。左右两边差一点，不要对称
const SLOPE = [
  [[24, 238], [40, 216], [56, 200], [74, 162], [90, 150], [110, 106], [122, 96], [146, 56], [162, 80], [180, 74], [206, 112], [240, 86], [276, 124], [318, 92], [360, 130], [410, 84], [462, 122], [520, 94], [620, 128]],
  [[26, 238], [46, 210], [60, 204], [80, 168], [98, 138], [108, 134], [130, 84], [142, 70], [158, 44], [178, 78], [194, 88], [222, 70], [262, 118], [300, 104], [344, 74], [392, 126], [446, 90], [506, 124], [566, 84], [620, 116]],
];
const slopeY = (e, d) => { const S = SLOPE[e]; if (d <= S[0][0]) return FLOOR; for (let n = 1; n < S.length; n++) if (d <= S[n][0]) return lerp(S[n - 1][1], S[n][1], (d - S[n - 1][0]) / (S[n][0] - S[n - 1][0])); return S.at(-1)[1]; };
// 草木：[哪一边, 离中间多远, 往下站多少, 大小, 长到哪了]
const PLANTS = (() => { const q = seeded(613), out = []; for (const e of [0, 1]) for (let d = 48, n = 0; d < 610; d += 27 + q() * 18, n++) { const top = Math.max(slopeY(e, d - 15), slopeY(e, d), slopeY(e, d + 15)) + 36, y = top + q() * (FLOOR - 4 - top); if (top > FLOOR - 4) continue; out.push([e, d, y, 0.75 + q() * 0.4, (n * 0.382 + e * 0.2 + q() * 0.1) % 1]); } return out.sort((a, b) => a[2] - b[2]); })();
const MOTES = (() => { const q = seeded(271); return Array.from({ length: 46 }, () => [q() * 2 - 1, q(), 0.7 + q() * 1.1, q() * 9]); })();
// 天地的根：从门里长出来，伸到地面。[地面上的 x, 弯多少, 粗细, 晚多久]
const ROOTS = (() => { const q = seeded(439), out = []; for (const x of [-46, 24, 74, 122, 164, 206, 246, 288, 336, 388, 452]) out.push([x + (q() - 0.5) * 14, 0.5 + q() * 0.4, q()]); for (const x of [-390, -300, -210, -124, 534, 616, 706, 792]) out.push([x, 0.5 + q() * 0.4, q()]); return out; })();
const HAIRS = (() => { const q = seeded(97); return ROOTS.map(() => Array.from({ length: 7 }, () => [0.2 + q() * 0.72, (q() < 0.5 ? -1 : 1) * (0.5 + q() * 0.8), 7 + q() * 15])); })();
// 天上的星：线从地里一直接到它们
const HIGH = [[-330, 40], [-196, 74], [-90, 34], [30, 62], [88, 24], [142, 72], [200, 30], [254, 78], [368, 74], [470, 36], [572, 70], [690, 32], [780, 66]];
const FLOSS = (() => { const q = seeded(53); return Array.from({ length: 74 }, () => { const a = q() * TAU, r = Math.sqrt(q()); return [Math.cos(a) * r * 44, Math.sin(a) * r * 27, 9 + q() * 19, q() * TAU, 1.6 + q() * 2.6, 0.45 + q() * 0.4]; }); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  /** 没有边的光 */
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c === GOLD ? '255,226,158' : c},${cl(0.9 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.42 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const oval = (x, y, r, a, sx, sy) => { g.save(); g.translate(x, y); g.scale(sx, sy); haze(0, 0, r, a); g.restore(); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 600); for (let n = 0; n < 7; n++) seg(L, y + n * n * 2.4, R, y + n * n * 2.4, PALE, n ? 0.2 - n * 0.024 : a, n ? 0.6 : 1.2); };

  /** 一株草木，根在原点。t 从 0 发芽到 1 枯掉 */
  const plant = (x, y, z, t, now, a = 1) => {
    const up = ramp(t, 0, 0.3), dry = ramp(t, 0.58, 0.8), gone = ramp(t, 0.9, 1), k = a * (1 - gone); if (up <= 0.02 || k <= 0.02) return;
    at(x, y, 0, () => {
      g.scale(z, z); const h = 25 * up, bend = dry * 6 + Math.sin(now * 0.9 + x) * 0.8, c = dry > 0.5 ? PALE : LAMP;
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(0, -h * 0.6, bend, -h); ink(c, k * (0.95 - 0.35 * dry), 1.4);
      for (let n = 0; n < 6; n++) {
        const u = 0.34 + n * 0.12, e = n % 2 ? 1 : -1, bx = bend * u * u, by = -h * u, len = (12 - n * 1.2) * up, ex = bx + e * len, ey = by - len * lerp(0.55, -0.15, dry);
        seg(bx, by, ex, ey, c, k * (0.85 - 0.35 * dry), 0.9);
        // 叶子：枯了就掉到地上
        const f = ramp(t, 0.55 + n * 0.03, 0.78 + n * 0.03), lx = ex + Math.sin(f * 7 + n) * 4 * f, ly = lerp(ey, -1, f * f), r = 3.5 * up;
        ell(lx, ly, r, r * lerp(0.75, 0.35, f), e * 0.5); fill(f > 0.05 ? '#26304c' : '#2c4470'); ink(c, k * (0.9 - 0.45 * f), 0.8);
      }
    });
  };

  /** 两边的山。k 立起来多少，out 往两边让开多少 */
  const mountains = (k, out = 0) => {
    for (const e of [0, 1]) {
      const X = (d) => 200 + (e ? 1 : -1) * (d + out), pts = SLOPE[e].map(([d, y]) => [X(d), lerp(FLOOR, y, k)]), end = X(620);
      path(pts); g.lineTo(end, 700); g.lineTo(pts[0][0], 700); g.closePath(); fill(BODY);
      g.save(); path(pts); g.lineTo(end, FLOOR); g.lineTo(pts[0][0], FLOOR); g.closePath(); g.clip();
      for (let n = 1; n < 13; n++) { path(pts.map(([x, y]) => [x, y + n * 8 + n * n * 0.5])); ink(PALE, k * (0.36 - n * 0.022), 0.6); }
      // 山脊往下的折线
      SLOPE[e].forEach(([d, y], n) => { const S = SLOPE[e]; if (n && n < S.length - 1 && y < S[n - 1][1] && y < S[n + 1][1]) { const py = lerp(FLOOR, y, k); path([[X(d), py], [X(d - 7), py + 22], [X(d + 3), py + 44], [X(d - 9), py + 74], [X(d - 2), py + 110]]); ink(PALE, 0.5 * k, 0.8); } });
      g.restore();
      path(pts); ink(LAMP, 0.95, 1.6);
    }
  };
  /** 谷里那团光：没有边，慢慢呼吸，里面有细小的光往上浮 */
  const spirit = (a, now) => {
    if (a <= 0.01) return; const k = a * (0.88 + 0.12 * Math.sin(now * 1.3));
    oval(200, 160, 100, k, 1.05, 1.15);
    for (const [u, v, r, t] of MOTES) { const f = (v + now * 0.05) % 1, y = 232 - f * 165, x = 200 + u * (14 + f * 78) + Math.sin(now * 0.6 + t) * 4; ell(x, y, r, r); fill(`rgba(255,236,186,${a * 0.9 * Math.sin(Math.PI * f)})`); }
  };
  const valley = (now, { form = 1, god = 0, out = 0, plants = 0 }) => {
    hills(FLOOR - 1, L, R, 0.45 * form); spirit(god, now);
    g.fillStyle = LAND; g.fillRect(L, FLOOR, R - L, 600); mountains(form, out);
    g.fillStyle = LAND; g.fillRect(L, FLOOR, R - L, 600); for (let n = 0; n < 6; n++) seg(L, FLOOR + n * n * 2.4, R, FLOOR + n * n * 2.4, PALE, n ? 0.2 - n * 0.026 : 0.8, n ? 0.6 : 1.2);
    if (god > 0.01) { g.save(); g.beginPath(); g.rect(L, FLOOR, R - L, 80); g.clip(); oval(200, FLOOR, 60, 0.5 * god, 1.7, 0.35); g.restore(); }
    if (plants > 0.01) for (const [e, d, y, z, t] of PLANTS) plant(200 + (e ? 1 : -1) * (d + out), y, z, (t + now * 0.075) % 1, now, plants);
  };

  /** 蛋形的一圈：上面窄，下面宽 */
  const egg = (x, y, r) => { g.beginPath(); for (let n = 0; n <= 72; n++) { const t = (n / 72) * TAU, c = Math.cos(t); g.lineTo(x + Math.sin(t) * r * (1 - 0.15 * c), y - c * r * 1.08); } g.closePath(); };
  /** 玄：满屏一圈圈往里去，越往里越暗，慢慢往深处移。k 从外往里出来多少，z 走近多少 */
  const womb = (k, z, now, inner = 1) => {
    if (k <= 0.01) return;
    const N = 15, off = (now * 0.12) % 1;
    g.fillStyle = `rgba(30,36,78,${ramp(k, 0.05, 0.6)})`; g.fillRect(L, -400, R - L, 1100);
    for (let n = 0; n < N; n++) {
      const u = (n + off) / N, on = ramp(k, u * 0.5, u * 0.5 + 0.35); if (on <= 0.01) continue;
      const r = 24 * z + 560 * (1 - u) ** 2.1 * lerp(1.35, 1, on), y = 146 + u * 20, edge = cl(u * 6) * cl((1 - u) * 6);
      egg(200, y, r); g.globalAlpha = on * cl(u * 6); fill(`rgb(${Math.round(lerp(30, 5, u))},${Math.round(lerp(36, 8, u))},${Math.round(lerp(78, 20, u))})`); g.globalAlpha = 1;
      ink(DEEP, on * edge * lerp(0.85, 0.5, u), 1.2);
      for (let m = 1; m < 4; m++) { egg(200, y, r * (1 - m * 0.035)); ink(DEEP, on * edge * (0.3 - m * 0.07), 0.6); }
    }
    haze(200, 166, 64 * z, ramp(k, 0, 0.35) * inner * (0.9 + 0.1 * Math.sin(now * 1.3)));
  };

  /** 一道门，门槛中点在原点，高约 100。a 出来多少，open 开了多少 */
  const gate = (a, open, now) => {
    if (a <= 0.01) return; g.globalAlpha = a;
    if (open > 0.01) { path([[-30, 0], [30, 0], [66, 34], [-66, 34]]); g.closePath(); const v = g.createLinearGradient(0, 0, 0, 34); v.addColorStop(0, `rgba(${GOLD},${0.6 * open})`); v.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = v; g.fill(); }
    g.beginPath(); g.rect(-30, -90, 60, 90); fill('#060a18');
    g.save(); g.beginPath(); g.rect(-30, -90, 60, 90); g.clip(); g.fillStyle = `rgba(255,226,158,${0.82 * open})`; g.fillRect(-30, -90, 60, 90); oval(0, -30, 30, open, 1, 1.7); g.restore();
    // 从门里出来的光点，越近越大
    if (open > 0.01) for (let n = 0; n < 26; n++) { const t = (now * 0.14 + n * 0.382) % 1, u = Math.sin(n * 12.9) , x = u * (20 + t * 62), y = -52 + (n % 7) * 7 + t * 56; ell(x, y, 0.8 + t * 1.8, 0.8 + t * 1.8); fill(`rgba(255,246,214,${open * 0.95 * Math.sin(Math.PI * t)})`); }
    // 两扇门板，往外打开
    for (const e of [-1, 1]) {
      const w = lerp(30, 13, open), lean = 9 * open, dir = lerp(-1, 1, open); const x0 = e * 30, x1 = x0 + e * dir * w;
      path([[x0, -90], [x1, -90 - lean * 0.6], [x1, lean], [x0, 0]]); g.closePath(); fill('#22304f'); ink(LAMP, 0.95, 1.2);
      for (const k of [0.33, 0.66]) seg(lerp(x0, x1, k), -90 - lean * 0.6 * k, lerp(x0, x1, k), lean * k, PALE, 0.4, 0.7);
      ring(lerp(x0, x1, 0.8), -40, 2.4, GOLD, 0.9, 1);
    }
    for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 34 - 4, -90, 8, 90); fill(BODY); ink(LAMP, 1, 1.4); for (let y = -80; y < -6; y += 12) seg(e * 34 - 4, y, e * 34 + 4, y, PALE, 0.35, 0.6); }
    g.beginPath(); g.rect(-50, -101, 100, 11); fill(BODY); ink(LAMP, 1, 1.4); seg(-46, -95.5, 46, -95.5, PALE, 0.5, 0.7);
    if (open < 0.6) { g.beginPath(); g.rect(-42, 0, 84, 5); fill(BODY); ink(LAMP, 1 - open, 1.1); }
    g.globalAlpha = 1;
  };

  /** 丝：x 处有多高 */
  const silkY = (x, now) => 142 + Math.sin(x * 0.026 + now * 0.5) * 19 + Math.sin(x * 0.061 - now * 0.35) * 6;

  const JAR = (h) => { g.beginPath(); g.moveTo(-h * 0.18, -h); g.lineTo(h * 0.18, -h); g.lineTo(h * 0.13, -h * 0.82); g.bezierCurveTo(h * 0.54, -h * 0.66, h * 0.4, -h * 0.2, h * 0.14, 0); g.lineTo(-h * 0.14, 0); g.bezierCurveTo(-h * 0.4, -h * 0.2, -h * 0.54, -h * 0.66, -h * 0.13, -h * 0.82); g.closePath(); };

  return {
    // 山谷：两边的山立起来，中间空着；空处亮起一团光，山上的草木长了又枯，光一直在；再往里是一圈圈的幽深，最里面是一道门
    valley({ now, p }) {
      sky(1 - 0.35 * p.womb);
      valley(now, { form: ease(p.form), god: p.god * (1 - 0.8 * p.womb), out: 46 * ease(p.womb), plants: p.god * (1 - p.womb) });
      womb(p.womb, lerp(1, 1.75, ease(p.gate)), now, 1 - 0.55 * p.gate);
      const a = ramp(p.gate, 0.12, 0.45), open = ramp(p.gate, 0.5, 1);
      if (a > 0.01) { haze(200, 168, 120, 0.55 * open); at(200, 218, 0, () => { g.scale(1.25, 1.25); gate(a, open, now); }); }
    },
    // 天地的根：门在最底下，金线像根一样从门里长出来，先长出地，再长出天
    root({ now, p, half }) {
      const G = 126, D = 208, k = p.grow, land = ramp(k, 0.3, 0.62), high = ramp(k, 0.55, 1), seen = (x) => Math.abs(x - 200) < half + 160;
      sky(high); moon(318, 44, high);
      if (land < 1) { g.fillStyle = `rgba(6,9,20,${0.9 * (1 - land)})`; g.fillRect(L, -400, R - L, 1100); }
      // 接到天上的线
      for (const [n, [x, y]] of HIGH.entries()) { if (!seen(x)) continue; const f = ramp(high, (n % 4) * 0.08, 0.7 + (n % 4) * 0.08), x0 = ROOTS.reduce((m, [q]) => (Math.abs(q - x) < Math.abs(m - x) ? q : m), 9999); g.beginPath(); for (let t = 0; t <= f + 0.001; t += 0.05) { const u = 1 - t; g.lineTo(u * u * x0 + 2 * u * t * lerp(x0, x, 0.2) + t * t * x, u * u * G + 2 * u * t * lerp(G, y, 0.7) + t * t * y); } ink(GOLD, 0.9 * f, 1.3); if (f > 0.9) { const q = (f - 0.9) * 10; ell(x, y, 2, 2); fill(`rgba(${LAMP},${q})`); seg(x - 9, y, x + 9, y, LAMP, 0.9 * q, 0.8); seg(x, y - 9, x, y + 9, LAMP, 0.9 * q, 0.8); } }
      if (land > 0.01) { g.globalAlpha = land; hills(G, L, R, 1); g.globalAlpha = 1; g.fillStyle = `rgba(17,26,51,${land})`; g.fillRect(L, G, R - L, 600); seg(L, G, R, G, LAMP, 0.95 * land, 1.5); for (let n = 1; n < 9; n++) for (let x = L + (n % 2) * 17; x < R; x += 34) if (seen(x)) seg(x, G + n * 12, x + 13, G + n * 12, PALE, land * (0.26 - n * 0.02), 0.6); }
      if (land > 0.3) for (const [x, z, t] of [[42, 0.95, 0.4], [98, 0.7, 0.45], [286, 0.8, 0.42], [352, 1, 0.5], [-70, 1, 0.45], [-180, 0.9, 0.4], [-300, 1, 0.5], [470, 0.9, 0.42], [580, 1, 0.5], [720, 0.9, 0.45]]) plant(x, G, z, t * ramp(land, 0.3, 1), now, 1);
      haze(200, 230, 90, 0.7);
      // 根
      ROOTS.forEach(([x, bend, q], n) => {
        if (!seen(x) && Math.abs(x - 200) > half + 300) return;
        const f = ramp(k, q * 0.12, 0.42 + q * 0.14); if (f <= 0.01) return;
        const c1 = [lerp(200, x, 0.42), D - 6], c2 = [lerp(200, x, 0.5 + bend * 0.5), lerp(D, G, 0.25 + q * 0.35)], P = (t) => { const u = 1 - t; return [u ** 3 * 200 + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t ** 3 * x + Math.sin(t * 9 + n) * 2.4 * t * u * 4, u ** 3 * D + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t ** 3 * G]; };
        for (let m = 0; m < 16; m++) { const a = m / 16, b = (m + 1) / 16; if (a >= f) break; const A = P(a), C = P(Math.min(b, f)); seg(A[0], A[1], C[0], C[1], GOLD, 0.95, lerp(3.4, 1.1, a)); }
        for (const [t, dir, len] of HAIRS[n]) { const h = ramp(f, t, Math.min(1, t + 0.2)); if (h <= 0.01) continue; const [ax, ay] = P(t), e = x < 200 ? -1 : 1, by = ay + dir * len * 0.7 * h; if (by < G + 2) continue; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(ax + e * len * 0.5 * h, ay + dir * 1.5, ax + e * len * h, by); ink(GOLD, 0.6, 0.7); }
      });
      at(200, 258, 0, () => { g.scale(0.52, 0.52); gate(1, 1, now); });
    },
    // 绵绵：从一团丝绵里抽出一根丝，一直不断；然后暗下来，只看得见光走过的那一段，可是整根都在
    silk({ now, p, half }) {
      const faint = ease(p.faint), solid = 1 - faint, end = Math.min(R, 200 + half + 20), start = Math.max(L, 200 - half - 20); sky(1 - 0.3 * faint); hills(232, L, R, 0.7); ground(234);
      const bx = 104, tip = lerp(bx + 20, end, ease(p.pull)), from = lerp(bx + 26, start, faint);
      if (solid > 0.01) {
        const by = silkY(bx, now); g.globalAlpha = solid; oval(bx, by, 74, 0.5, 1.15, 0.85); ell(bx, by, 50, 32); fill('rgba(74,62,52,0.8)');
        for (const [x, y, r, a, len, o] of FLOSS) { g.beginPath(); g.arc(bx + x, by + y, r, a, a + len); ink(o > 0.66 ? '255,240,206' : GOLD, o + 0.15, 0.9); } g.globalAlpha = 1;
      }
      const pts = []; for (let x = from; x <= tip; x += 4) pts.push([x, lerp(silkY(bx, now), silkY(x, now), faint + solid * cl((x - bx) / 60))]);
      if (pts.length > 1) { path(pts); ink(GOLD, 0.2 * solid, 6); path(pts); ink('255,232,176', lerp(1, 0.46, faint), lerp(2, 1.3, faint)); }
      // 顺着丝走的光
      const glow = (x) => { let m = 0; for (let n = -3; n <= 5; n++) { const c = L + ((((n + 3) * 310 + now * 26) % 2790) - 300); m = Math.max(m, Math.exp(-(((x - c) / 62) ** 2))); } return m; };
      if (faint > 0.01) for (let n = 1; n < pts.length; n++) { const m = glow(pts[n][0]) * faint; if (m < 0.04) continue; seg(...pts[n - 1], ...pts[n], GOLD, 0.3 * m, 7); seg(...pts[n - 1], ...pts[n], '255,240,200', m, 2.2); }
      if (solid > 0.01) for (let x = bx + 60 + ((now * 34) % 90); x < tip; x += 90) light(x, silkY(x, now), 1.9, GOLD, 0.9 * solid);
    },
    // 用之不勤：罐子一只只走到谷口，装满光走了；谷里的光还是那么多
    use({ now, p }) {
      sky(1); valley(now, { god: 1 });
      const Y = 254, H = 44, step = 62, jars = Array.from({ length: 20 }, (_, n) => L + ((n * step + now * 13) % (R - L))), near = Math.min(...jars.map((x) => Math.abs(x - 200))), pour = p.go * (1 - ramp(near, 15, 25));
      seg(L, Y + 1, R, Y + 1, PALE, 0.5, 1);
      const to = jars.find((x) => Math.abs(x - 200) === near);
      if (pour > 0.01) { g.beginPath(); g.moveTo(176, 150); g.bezierCurveTo(192, 176, to - 6, 186, to - 6, Y - H + 2); g.lineTo(to + 6, Y - H + 2); g.bezierCurveTo(to + 6, 186, 208, 176, 224, 150); g.closePath(); const v = g.createLinearGradient(0, 150, 0, Y - H); v.addColorStop(0, `rgba(${GOLD},0)`); v.addColorStop(1, `rgba(255,232,176,${0.95 * pour})`); g.fillStyle = v; g.fill(); for (let n = 0; n < 12; n++) { const t = (now * 0.5 + n * 0.382) % 1, x = lerp(200, to, t) + Math.sin(n * 2.4) * lerp(18, 3, t); ell(x, lerp(152, Y - H, t), 1.4, 1.4); fill(`rgba(255,246,214,${pour * Math.sin(Math.PI * t)})`); } haze(to, Y - H, 20, 0.6 * pour); }
      for (const x of jars) {
        const full = p.go * ramp(x, 182, 220);
        haze(x, Y - H * 0.45, 40, 0.5 * full);
        at(x, Y, 0, () => { JAR(H); fill('#0d1530'); g.save(); JAR(H); g.clip(); if (full > 0.01) { const top = -H * 0.86 * full; g.fillStyle = 'rgba(246,208,128,0.95)'; g.fillRect(-H, top, H * 2, H); seg(-H, top, H, top, '255,246,214', 0.9, 1.4); } g.restore(); JAR(H); ink(LAMP, 0.95, 1.4); for (const q of [0.6, 0.5]) seg(-H * 0.35, -H * q, H * 0.35, -H * q, full > 0.6 ? '120,84,40' : PALE, 0.55, 0.7); seg(-H * 0.21, -H, H * 0.21, -H, LAMP, 0.95, 2); });
      }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
