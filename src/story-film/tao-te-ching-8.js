// 《道德经》第 8 章的画面：水，和照着做的七件事。没有情节，只画经文说的关系。
// 和第 1、11 章同一套说法：水和看得见的东西 = 蓝白线，道 = 金光。后半章做事的那个人也是金光，别人是蓝白光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '最好的品性像水', set: 'river', dur: 5.5, p: { run: 1 } },
  { at: '给万物好处', set: 'river', dur: 6.5, p: { run: 1, grow: 1 } },
  { at: '却不跟谁争', set: 'rock', dur: 6.5, p: { run: 1 } },
  { at: '大家都嫌弃的地方', set: 'low', dur: 8, p: { away: 1 } },
  { at: '要善于选地方', set: 'live', dur: 7, p: {} },
  { at: '要善于沉静', set: 'calm', dur: 6.5, p: { still: 1 } },
  { at: '要善于仁爱', set: 'kind', dur: 6.5, p: { give: 1 } },
  { at: '要善于守信', set: 'word', dur: 8, p: {} },
  { at: '把事理顺', set: 'rule', dur: 7, p: { comb: 1 } },
  { at: '发挥所长', set: 'able', dur: 6.5, p: { go: 1 } },
  { at: '看准时机', set: 'time', dur: 8, p: {} },
  { at: '正因为不争', set: 'pass', dur: 7, p: { run: 1, go: 1 } },
];
const START = { river: { run: 0, grow: 0 }, pass: { run: 1, go: 0 }, rock: { run: 0 }, low: { away: 0 }, live: { x: 0 }, calm: { still: 0 }, kind: { give: 0 }, word: { x: 0 }, rule: { comb: 0 }, able: { go: 0 }, time: { x: 0 } };

const BODY = '#18233f', LAND = '#111a33', LEAF = '150,206,186';

// ── 第一幕的河：从山里出来，弯弯地流到眼前。u 从远 0 到近 1 ──
const riverX = (u) => 200 + Math.sin(u * 6) * (8 + 44 * u), riverY = (u) => 124 + 172 * u ** 1.25, riverW = (u) => 3 + 44 * u ** 1.25;
const PLANTS = (() => {
  const q = seeded(823), out = [];
  while (out.length < 120) {
    const u = 0.06 + q() * 0.92, x = L + q() * (R - L), z = 0.34 + 0.95 * u, off = Math.abs(x - riverX(u)) - riverW(u);
    const kind = ['tree', 'grass', 'flower', 'grass', 'tree', 'flower'][Math.floor(q() * 6)];
    if (off < 15 * z) continue;
    // 树冠不要盖住后面的河
    if (kind === 'tree' && [0.06, 0.12, 0.18, 0.24].some((d) => u > d && Math.abs(x - riverX(u - d)) - riverW(u - d) < 20 * z)) continue;
    if (out.some((o) => Math.hypot((o.x - x) / 2, o.y - riverY(u)) < (kind === 'tree' ? 21 : 12) * z)) continue;
    out.push({ u, x, y: riverY(u), z, off, kind, t: q() * 9 });
  }
  return out.sort((a, b) => a.u - b.u);
})();

const STONE = 0.68; // 河心那块石头在哪
const part = (v, u) => v + (v < 0 ? -1 : 1) * 0.42 * Math.exp(-(((u - STONE) / 0.085) ** 2)) * (1 - Math.abs(v));

// ── 绕过石头的水线（理想流体绕圆柱），只算一次 ──
const ROCKS = [[246, -6, 48], [96, 50, 27], [-70, -46, 34], [452, 52, 40], [640, -40, 34], [-280, 40, 44]];
const around = (x, y0, r) => { // 流函数 y(1 - r²/(x²+y²)) = y0，求 y
  const sgn = y0 < 0 ? -1 : 1, t = Math.abs(y0); let a = Math.sqrt(Math.max(0, r * r - x * x)), b = t + r + 1;
  for (let n = 0; n < 24; n++) { const m = (a + b) / 2; if (m * (1 - (r * r) / (x * x + m * m)) < t) a = m; else b = m; }
  return sgn * (a + b) / 2;
};
const CURRENT = Array.from({ length: 25 }, (_, n) => { const y0 = -118 + n * 10; const pts = []; for (let x = L; x <= R; x += 7) { let y = y0; for (const [rx, ry, r] of ROCKS) y += around(x - rx, y0 - ry || 0.01, r) - (y0 - ry); pts.push([x, 182 + y * 0.56]); } return pts; });

const sets = (K) => {
  const { g, at, bale, ell, fill, hills, horse, ink, jar, light, path, ring, sea, seg, sky, spokes, water } = K;
  const { cottage, shrub } = taoFolk(K);
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.3 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const wideHaze = (x, y, r, a, w, c) => { g.save(); g.translate(x, y); g.scale(w, 1); haze(0, 0, r, a, c); g.restore(); };
  /** 河心的石头：有棱有角，一边高一边低 */
  const crag = (x, y, w, h, e = 1) => { const P = [[-1, 0.06], [-0.86, -0.42], [-0.5, -0.62], [-0.24, -1], [0.16, -0.86], [0.44, -0.5], [0.8, -0.38], [1, 0.05], [0.6, 0.27], [-0.05, 0.36], [-0.66, 0.24]].map(([u, v]) => [x + u * w * e, y + v * h]); path(P); g.closePath(); fill('#25335a'); ink(PALE, 0.95, 1.5); path([P[3], [x - w * 0.1 * e, y - h * 0.34], [x - w * 0.3 * e, y + h * 0.28]]); ink(PALE, 0.5, 0.9); path([[x - w * 0.1 * e, y - h * 0.34], P[5], [x + w * 0.52 * e, y + h * 0.2]]); ink(PALE, 0.5, 0.9); for (let n = 0; n < 5; n++) seg(x + w * (0.05 + n * 0.08) * e, y - h * 0.24, x + w * (0.02 + n * 0.09) * e, y + h * 0.12, PALE, 0.3, 0.7); };
  /** 地：h(x) 是地面的高低，下面跟着几道排线 */
  const land = (h, c = LAND, a = 0.8) => { const pts = []; for (let x = L; x <= R; x += 5) pts.push([x, h(x)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); for (let n = 0; n < 6; n++) { path(pts.map(([x, y]) => [x, y + n * 5 + n * n])); ink(PALE, n ? 0.24 - n * 0.032 : a, n ? 0.6 : 1.2); } };
  /** 几个点之间平滑过去的高低 */
  const slope = (P) => (x) => { let n = 1; while (n < P.length - 1 && x > P[n][0]) n++; const [a, y] = P[n - 1], [b, z] = P[n]; return lerp(y, z, ease((x - a) / (b - a))); };
  /** 沿着一条线走的水：一段段往前流。pts 折线，k 流到几成 */
  const drift = (pts, k, a, w, seed, now, c = LAMP, speed = 9) => { const N = pts.length - 1, len = 11, gap = 21, off = (now * speed + seed * 7.3) % gap; g.beginPath(); for (let m = -gap + off; m < N * k; m += gap) { const i0 = Math.max(0, Math.ceil(m)), i1 = Math.min(Math.floor(N * k), Math.ceil(m) + len); for (let i = i0; i <= i1; i++) i === i0 ? g.moveTo(...pts[i]) : g.lineTo(...pts[i]); } ink(c, a, w); };
  const pebble = (x, y, w, h, c = '#25335a') => { g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 1.02, y - h * 0.7, x - w * 0.55, y - h, x - w * 0.05, y - h); g.bezierCurveTo(x + w * 0.6, y - h * 0.98, x + w * 1.05, y - h * 0.55, x + w, y); g.quadraticCurveTo(x, y + w * 0.42, x - w, y); g.closePath(); fill(c); };
  const rock = (x, y, w, h) => { pebble(x, y, w, h); g.save(); g.clip(); for (let n = 0; n < 12; n++) { g.beginPath(); g.moveTo(x + w * (0.1 + n * 0.09), y - h * 1.05); g.quadraticCurveTo(x + w * (0.32 + n * 0.07), y - h * 0.4, x + w * (0.02 + n * 0.1), y + w * 0.4); ink(PALE, 0.32, 0.7); } g.restore(); pebble(x, y, w, h, 'rgba(0,0,0,0)'); ink(PALE, 0.95, 1.5); g.beginPath(); g.moveTo(x - w * 0.45, y - h * 0.9); g.quadraticCurveTo(x - w * 0.2, y - h * 0.5, x - w * 0.4, y - h * 0.15); ink(PALE, 0.5, 0.9); };

  const PLANT = {
    tree: (now, t) => { g.save(); g.scale(0.79, 0.79); shrub(t, 1, Math.sin(now * 0.8 + t)); g.restore(); },
    grass: (now, t) => { for (let n = -3; n <= 3; n++) { const w = Math.sin(now * 1.2 + t + n * 0.4) * 1.5; g.beginPath(); g.moveTo(n * 1.4, 0); g.quadraticCurveTo(n * 2, -9, n * 4 + w, -17 + Math.abs(n) * 2.4); ink(LEAF, 0.85, 1.1); } },
    flower: (now, t) => { const w = Math.sin(now + t) * 1.2; for (const [x, h] of [[-6, 13], [0, 20], [7, 15]]) { g.beginPath(); g.moveTo(x * 0.3, 0); g.quadraticCurveTo(x * 0.4, -h * 0.6, x + w, -h); ink(LEAF, 0.8, 0.9); for (let n = 0; n < 5; n++) { const a = (n / 5) * TAU + t; ell(x + w + Math.cos(a) * 2.3, -h + Math.sin(a) * 2.3, 1.7, 1.7); fill('rgba(232,240,255,0.9)'); } } },
  };
  const house = (lit = 1, a = 1) => { g.save(); g.globalAlpha = a; g.scale(1.08, 1.08); cottage(lit); g.restore(); }; // 底在原点，宽约 60
  const LOWLAND = slope([[-420, 70], [-150, 84], [30, 96], [80, 104], [165, 226], [200, 236], [235, 226], [320, 104], [370, 94], [560, 82], [820, 66]]);
  const SITE = slope([[-420, 40], [-60, 60], [40, 84], [130, 200], [160, 206], [262, 206], [322, 300], [340, 420], [820, 430]]);
  const BANK = slope([[-420, 176], [96, 180], [128, 330], [272, 330], [304, 180], [820, 176]]);

  const current = ({ now, p }) => {
      sky(0.8); hills(112, L, R, 0.9);
      const q = g.createLinearGradient(0, 110, 0, 280); q.addColorStop(0, '#152444'); q.addColorStop(1, '#22406c'); g.fillStyle = q; g.fillRect(L, 112, R - L, 600); seg(L, 112, R, 112, PALE, 0.8, 1.2);
      // 水从左边来，碰到石头就分开，过去了又合起来
      CURRENT.forEach((pts, n) => { if (pts[0][1] < 117) return; const k = cl(lerp(0.2, 1.06, p.run) - 0.03 * Math.sin(n * 1.9)), m = Math.max(2, Math.floor(pts.length * k)), some = pts.slice(0, m); path(some); ink(LAMP, 0.42, 0.9); drift(some, 1, 0.95, 1.5, n * 1.7, now, LAMP, 10); });
      for (const [x, y, r] of [...ROCKS].sort((a, b) => a[1] - b[1])) crag(x, 186 + y * 0.56, r * 0.96, r * 0.8, x > 200 ? 1 : -1);
  };

  return {
    river({ now, p }) {
      sky(0.9);
      hills(126, L, R, 0.8);
      // 山，水从山里出来
      path([[96, 126], [138, 92], [156, 98], [188, 48], [204, 56], [236, 88], [250, 82], [304, 126]]); g.closePath(); fill('#1a2748'); ink(PALE, 0.8, 1.3); for (const [x, y, n] of [[188, 50, 7], [138, 94, 4], [250, 84, 5]]) for (let m = 0; m < n; m++) seg(x + m * 3, y + m * 8, x + 9 + m * 5, y + 13 + m * 8, PALE, 0.32, 0.7);
      g.fillStyle = LAND; g.fillRect(L, 126, R - L, 600); seg(L, 126, R, 126, PALE, 0.5, 1); for (let n = 1; n < 8; n++) seg(L, 126 + n * n * 3, R, 126 + n * n * 3, PALE, 0.13, 0.6);
      const fall = ramp(p.run, 0, 0.22), k = ramp(p.run, 0.12, 1) * 1.08;
      for (let n = -1; n <= 1; n++) { const pts = []; for (let t = 0; t <= fall + 0.001; t += 0.1) pts.push([200 + n * lerp(1, 2.8, t) - Math.sin((1 - t) * 5) * 4, 80 + t * 47]); if (pts.length > 1) { path(pts); ink(LAMP, 0.9, 1.3); } }
      if (k > 0.02) {
        const side = (e) => { const o = []; for (let u = 0; u <= k; u += 0.02) o.push([riverX(u) + e * riverW(u) * (1 - ramp(u, k - 0.1, k + 0.02) * (k < 1.05 ? 0.8 : 0)), riverY(u)]); return o; };
        const a = side(-1), b = side(1); path([...a, ...b.slice().reverse()]); g.closePath(); fill('#294a7a'); path(a); ink(LAMP, 0.95, 1.4); path(b); ink(LAMP, 0.95, 1.4);
        for (let n = 0; n < 9; n++) { const v = -0.84 + n * 0.21 + 0.01, pts = []; for (let u = 0; u <= k; u += 0.012) pts.push([riverX(u) + part(v, u) * riverW(u) + Math.sin(u * 22 + n * 2) * u * 0.6, riverY(u)]); drift(pts, 1, 0.9, 1.1, n, now, LAMP, 11); }
        const st = ramp(k, STONE - 0.05, STONE + 0.06); if (st > 0.01) { g.globalAlpha = st; rock(riverX(STONE), riverY(STONE) + 3, 12, 13); g.globalAlpha = 1; }
        if (p.run < 0.99) haze(riverX(k), Math.min(270, riverY(k)), 30, 0.8, LAMP);
      }
      // 水到了，两边一样一样长出来
      for (const o of PLANTS) { const q = ease(p.grow * 3.2 - Math.min(1, o.off / 260) * 1.5 - (o.t / 9) * 0.6); if (q > 0.01) at(o.x, o.y, 0, () => { g.scale(o.z * q, o.z * q); PLANT[o.kind](now, o.t); }); }
    },
    rock: current,
    // 一个人顺着水走：遇到石头让过去，哪里都没有撞上
    pass({ s, now, p }) {
      current({ now, p });
      const way = CURRENT[13], x = lerp(-10, 338, ramp(s, 0.3, 6.4)), spot = (x) => { const i = (x - L) / 7, a = Math.floor(i); return [x, lerp(way[a][1], way[a + 1][1], i - a)]; };
      const pts = []; for (let q = L; q <= x; q += 4) pts.push(spot(q)); path(pts); ink(GOLD, 0.3, 7); path(pts); ink(GOLD, 1, 2.4);
      const [lx, ly] = spot(x); haze(lx, ly, 60, 0.6); light(lx, ly, 8, GOLD, 1);
    },
    low({ s, now, p }) {
      const up = ramp(s, 1.8, 4.6), dao = ramp(s, 4.8, 7.6), top = lerp(237, 176, up); sky(1); hills(110, L, R, 0.5);
      land(LOWLAND);
      // 水顺着两边的坡下来，停在最低的地方
      const run = ramp(s, 0.4, 2.2);
      for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const pts = []; for (let t = 0; t <= 1.001; t += 0.02) { const x = 200 + e * lerp(122, 12, t); pts.push([x, Math.min(top, LOWLAND(x) - 1.5 - n * 2.6)]); } const m = Math.max(1, Math.floor(pts.length * run)); if (m > 2) drift(pts.slice(0, m), 1, 0.95, 1.5, n * 2, now, LAMP, 12); }
      if (up > 0.01) {
        const bed = [], face = []; for (let x = 100; x <= 300; x += 2) if (LOWLAND(x) > top) { bed.push([x, LOWLAND(x)]); face.push([x, top + Math.sin(x * 0.12 + now * 1.6) * 0.9]); }
        if (bed.length > 2) { path([...face, ...bed.reverse()]); g.closePath(); fill('#2a4c7e'); g.save(); g.clip(); for (let n = 1; n < 8; n++) seg(100, top + n * 8, 300, top + n * 8, LAMP, 0.26, 0.7); wideHaze(200, 208, 50, 1.25 * dao * (0.92 + 0.08 * Math.sin(now * 1.5)), 1.5); g.restore(); path(face); ink(LAMP, 1, 1.6); }
      }
      if (dao > 0.01) { wideHaze(200, 190, 92, 0.62 * dao, 1.15); light(200, 206, 6 * dao, GOLD, dao); for (let n = 0; n < 3; n++) ring(200, 206, 20 + n * 15 + Math.sin(now * 1.2 + n) * 2, GOLD, dao * (0.6 - n * 0.16), 0.9); }
      // 大家都往高处去
      for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, m = n >> 1, x = 200 + e * lerp(46 + m * 9, 134 + m * 15 + (n * 7) % 5, ramp(s, 0.5 + m * 0.35, 2.4 + m * 0.35)); light(x, LOWLAND(x) - 8, 3.8, LAMP, 1); }
    },
    live({ s, now }) {
      sky(1); hills(200, L, R, 0.5);
      // 右边是水，左边是陡坡，中间一块平地
      water(1, 5, 0.03, 205); land(SITE);
      for (const [x, k] of [[-20, 0.8], [18, 0.6], [-90, 1], [-190, 1.1], [-300, 0.9]]) at(x, SITE(x) + 1, 0, () => { g.scale(k, k); PLANT.tree(now, x); });
      const STOP = [[92, SITE(92) - 9], [282, SITE(282) - 9], [190, 197]], leg = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(Math.PI * t) * 46];
      const t1 = ramp(s, 1.1, 2.4), t2 = ramp(s, 3, 4.1), built = ramp(s, 4.2, 6);
      // 走过的路：陡坡站不稳，水边太湿，平地才停下
      for (const [a, b, t] of [[STOP[0], STOP[1], t1], [STOP[1], STOP[2], t2]]) for (let n = 0; n <= 16; n++) if (n / 16 <= t) { const [x, y] = leg(a, b, n / 16); ell(x, y, 1.2, 1.2); fill(`rgba(${GOLD},${0.55})`); }
      for (const [n, on] of [[0, ramp(s, 0.2, 0.8)], [1, ramp(s, 2.3, 2.9)]]) ring(...STOP[n], 9, PALE, 0.55 * on, 1);
      if (built > 0.01) { haze(190, 176, 95, 0.55 * built); at(190, 206, 0, () => { const z = 1.45 * lerp(0.3, 1, built); g.scale(z, z); house(ramp(s, 5, 6.2), built); }); }
      const [x, y] = t2 > 0 ? leg(STOP[1], STOP[2], t2) : leg(STOP[0], STOP[1], t1), shaky = s < 1.1 ? Math.sin(now * 14) * 1.5 : 0; light(x, y + shaky, 5, GOLD, 1 - 0.6 * ramp(s, 4.8, 5.8));
    },
    calm({ now, p }) {
      const k = p.still, rough = (1 - k) ** 1.3, H = 128; sky(1); hills(H, L, R, 0.7);
      const q = g.createLinearGradient(0, H, 0, 300); q.addColorStop(0, '#27477a'); q.addColorStop(0.5, '#12213f'); q.addColorStop(1, '#050914'); g.fillStyle = q; g.fillRect(L, H, R - L, 500);
      const w = (x, n) => rough * (6 + n * 0.8) * (Math.sin(x * 0.07 + now * 3.2 + n * 1.3) + 0.7 * Math.sin(x * 0.13 - now * 4.1 + n * 2.2));
      // 水面乱的时候，倒影是碎的；静下来，倒影是完整的，光一直照到深处
      path([[190, H], [210, H], [232, 290], [168, 290]]); g.closePath(); { const v = g.createLinearGradient(0, H, 0, 290); v.addColorStop(0, `rgba(${GOLD},${0.34 * k})`); v.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = v; g.fill(); }
      for (let n = 0; n < 13; n++) { const pts = []; for (let x = L; x <= R; x += 6) pts.push([x, H + 1 + n * 5 + n * n * 0.55 + w(x, n)]); path(pts); ink(LAMP, (n ? 0.5 : 0.95) - n * 0.032, n ? 0.8 : 1.4); }
      const whole = ramp(k, 0.75, 1); light(200, H + 44, 8, GOLD, whole);
      if (whole < 1) for (let n = 0; n < 9; n++) { const y = H + 14 + n * 8; seg(200 + w(200, n) * 2.4 - 9, y, 200 + w(200, n) * 2.4 + 9, y + w(230, n) * 0.3, GOLD, 0.85 * (1 - whole), 2.4); }
      light(200, H - 44, 8, GOLD, 1); for (let n = 0; n < 2; n++) { ring(200, H - 44, 20 + n * 11, GOLD, k * (0.5 - n * 0.2), 0.9); ring(200, H + 44, 20 + n * 11, GOLD, whole * (0.4 - n * 0.16), 0.9); }
    },
    kind({ s, now, p }) {
      const H = 128; sky(0.9); hills(H, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, H, R - L, 500); for (let n = 0; n < 8; n++) seg(L, H + n * n * 3, R, H + n * n * 3, PALE, n ? 0.14 : 0.7, 0.8);
      for (const [x, z] of [[62, 0.62], [128, 0.5], [286, 0.52], [346, 0.64], [-60, 0.6], [-170, 0.7], [470, 0.55], [580, 0.7]]) at(x, H + 6, 0, () => { g.scale(z, z); house(0.35 + 0.65 * ramp(p.give, 0.5, 1)); });
      // 光分给每一个人，自己没有变少
      const PEOPLE = [[86, 170], [62, 214], [122, 238], [150, 160], [246, 158], [318, 176], [344, 222], [272, 242], [198, 250], [-40, 196], [452, 200], [-130, 226], [548, 232]];
      wideHaze(200, 200, 90, 0.6, 1.9); PEOPLE.forEach(([x, y], n) => {
        const k = ramp(s, 0.6 + (n % 9) * 0.32, 2 + (n % 9) * 0.32), pt = (t) => [lerp(200, x, t), lerp(196, y, t) - Math.sin(Math.PI * t) * 20];
        if (k > 0.01) { const pts = []; for (let t = 0; t <= k + 0.001; t += 0.04) pts.push(pt(t)); path(pts); ink(GOLD, 0.7, 1.1); const [a, b] = pt((now * 0.35 + n * 0.31) % 1 * k); ell(a, b, 1.7, 1.7); fill('rgba(255,226,158,0.95)'); }
        const on = ramp(k, 0.8, 1); if (on > 0) haze(x, y, 30, 0.8 * on); light(x, y, lerp(2.6, 4.6, on), LAMP, lerp(0.4, 1, on)); ring(x, y, 9, GOLD, 0.8 * on, 1);
      });
      light(200, 196, 8.5, GOLD, 1);
    },
    word({ s, now }) {
      const H = 218; sky(0.9); hills(H, L, R, 0.8); g.fillStyle = LAND; g.fillRect(L, H, R - L, 500); for (let n = 0; n < 6; n++) seg(L, H + n * n * 3, R, H + n * n * 3, PALE, n ? 0.16 : 0.8, 0.9);
      // 先说出口的三样是虚线，后来一样一样真的送到，正好填满
      const said = ramp(s, 0.3, 1.8), OUT = (h) => { const o = []; const c = (a, b, d, e, m) => { for (let t = m; t <= 1; t += 0.1) { const u = 1 - t; o.push([0, 1].map((i) => u ** 3 * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * d[i] + t ** 3 * e[i])); } }; o.push([-h * 0.16, -h], [h * 0.16, -h]); c([h * 0.12, -h * 0.82], [h * 0.5, -h * 0.66], [h * 0.36, -h * 0.2], [h * 0.1, 0], 0); c([-h * 0.1, 0], [-h * 0.36, -h * 0.2], [-h * 0.5, -h * 0.66], [-h * 0.12, -h * 0.82], 0); o.push([-h * 0.16, -h]); return o; };
      const dashes = (pts, a) => { const out = []; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], m = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 1.5)); for (let n = 0; n < m; n++) out.push([lerp(x0, x1, n / m), lerp(y0, y1, n / m)]); } g.beginPath(); out.forEach(([x, y], n) => { if (n % 6 < 3) n % 6 ? g.lineTo(x, y) : g.moveTo(x, y); }); ink(LAMP, a, 1.3); };
      [148, 212, 276].forEach((x, n) => {
        const got = ramp(s, 2.6 + n * 1.5, 4 + n * 1.5), a = ramp(said, n * 0.25, 0.5 + n * 0.25);
        at(x, H + 6, 0, () => { g.scale(1.07, 1.07); g.translate(0, 2); dashes(OUT(74), 0.95 * a); });
        if (got > 0.01) { const jx = lerp(66, x, got), jy = -Math.sin(Math.PI * got) * 34; haze(x, H - 32, 52, 0.55 * ramp(got, 0.9, 1)); at(jx, H + 6 + jy, 0, () => { g.scale(lerp(0.4, 1, ramp(got, 0, 0.5)), lerp(0.4, 1, ramp(got, 0, 0.5))); jar(0, 0, 74, 1); }); }
      });
      const talk = 1 - ramp(s, 2, 2.8); if (talk > 0.02) for (let n = 0; n < 4; n++) { const t = (now * 0.5 + n / 4) % 1; g.beginPath(); g.arc(66, 186, 12 + t * 60, -0.75, 0.55); ink(GOLD, 0.85 * (1 - t) * talk, 1.4); }
      light(66, 186, 8, GOLD, 1); light(342, 186, 7, LAMP, 1); ring(342, 186, 14, GOLD, 0.8 * ramp(s, 6.8, 7.6), 1.1);
    },
    rule({ now, p }) {
      const edge = lerp(440, 176, p.comb), N = 9; sky(0.75);
      // 左边是乱成一团的线，光走过去，右边一条一条都理顺了
      const row = (n) => 72 + n * 20, pos = (n, x) => { const m = 1 - ramp(x, edge - 62, edge), ph = n * 2.4; return [x + m * 26 * Math.sin(x * 0.075 + ph * 1.7), row(n) + m * ((152 - row(n)) * 0.42 + 46 * Math.sin(x * 0.041 + ph) + 26 * Math.sin(x * 0.097 + ph * 2.3 + now * 0.25))]; };
      for (let n = 0; n < N; n++) { const pts = []; for (let x = L; x <= edge; x += 4) pts.push(pos(n, x)); path(pts); ink(PALE, 0.85, 1.3); seg(edge, row(n), R, row(n), GOLD, 0.95, 1.6); }
      for (let n = 0; n < N; n++) for (let m = 0; m < 8; m++) { const x = L + ((m * 155 + n * 61 * (n % 2 ? 1 : 0.6) + now * 14) % 1240), y = pos(n, x); light(y[0], y[1], 2.7, LAMP, 0.95); }
      wideHaze(edge, 152, 110, 0.5, 0.35); seg(edge, 62, edge, 242, GOLD, 0.55, 1.2); light(edge, 152, 8, GOLD, 1);
    },
    able({ now, p }) {
      const H = 212, go = p.go; sky(1); hills(H - 14, L, R, 0.8);
      water(1, 5, 0.04, H - 2);
      // 左边是路，右边是水：车走路，船走水
      path([[L, H], [204, H], [226, H + 22], [240, 330], [240, 700], [L, 700]]); g.closePath(); fill(LAND); path([[L, H], [204, H], [226, H + 22], [240, 330]]); ink(PALE, 0.9, 1.3); for (let n = 1; n < 6; n++) seg(L, H + n * n * 3, 206 + n * 4, H + n * n * 3, PALE, 0.2, 0.6);
      const x = lerp(4, 70, go), roll = x / 19;
      at(x, H, 0, () => { g.scale(0.9, 0.9); spokes(-6, -19, 19, roll, GOLD, 1); g.beginPath(); g.rect(-46, -44, 76, 8); fill('#22304f'); ink(PALE, 1, 1.3); bale(-28, -44, 26, 24); bale(2, -44, 26, 20); seg(28, -39, 92, -34, PALE, 0.95, 1.8); light(24, -56, 5, LAMP, 1); });
      horse(x + 86, H, 0.74, x * 0.13, 1);
      const bx = lerp(350, 302, go), by = sea(bx, 2, 0.04, H - 2) - 2, st = Math.sin(now * 2);
      at(bx, by, st * 0.02, () => { g.beginPath(); g.moveTo(-66, -14); g.quadraticCurveTo(-46, 10, -28, 11); g.lineTo(32, 11); g.quadraticCurveTo(50, 9, 68, -16); g.quadraticCurveTo(0, -5, -66, -14); g.closePath(); fill('#1b294a'); ink(GOLD, 1, 1.6); for (let n = 0; n < 2; n++) { g.beginPath(); g.moveTo(-54 + n * 8, -5 + n * 7); g.quadraticCurveTo(0, 2 + n * 6, 56 - n * 8, -7 + n * 7); ink(GOLD, 0.4, 0.8); }
        g.beginPath(); g.moveTo(-24, -9); g.quadraticCurveTo(-22, -40, 4, -40); g.quadraticCurveTo(30, -40, 32, -9); g.closePath(); fill('#22304f'); ink(PALE, 1, 1.3); for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(-24 + n * 9, -9); g.quadraticCurveTo(-20 + n * 8, -30, -8 + n * 5, -39); ink(PALE, 0.35, 0.7); }
        seg(48, -30, 70 + st * 7, 26, GOLD, 1, 1.8); seg(65 + st * 5.5, 14, 70 + st * 7, 26, GOLD, 1, 4); light(48, -30, 5, LAMP, 1); });
    },
    time({ s, now }) {
      const drop = ramp(s, 2.2, 4.2), hop = cl((s - 4.4) / 3), top = lerp(186, 226, drop), wild = 1 - drop; sky(1); hills(178, L, R, 0.7);
      const STONES = [[142, 15, 214], [184, 10, 219], [221, 18, 212], [260, 11, 217]]; // 踏脚石：扁的，大小高低都不一样
      g.fillStyle = '#0d1730'; g.fillRect(90, 180, 220, 200);
      STONES.forEach(([x, w, t], n) => { const e = n % 2 ? -1 : 1; path([[x - w * e, t + 5], [x - w * 0.66 * e, t + 1], [x + w * 0.3 * e, t], [x + w * 0.95 * e, t + 4], [x + w * 1.24 * e, t + 22], [x + w * 0.9 * e, 262], [x - w * 1.1 * e, 262], [x - w * 1.3 * e, t + 20]]); g.closePath(); fill('#2c3b64'); ink(PALE, 1, 1.4); path([[x - w * e, t + 5], [x + w * 0.1 * e, t + 7], [x + w * 0.95 * e, t + 4]]); ink(PALE, 0.55, 0.9); });
      // 水大的时候等着；水退了，石头露出来，才过去
      const line = (n) => { const o = []; for (let x = 92; x <= 308; x += 4) o.push([x, top + n * 8 - wild * 5 * (Math.sin(x * 0.09 - now * 5 + n) + 0.6 * Math.sin(x * 0.17 - now * 7 + n * 2)) + Math.sin(x * 0.1 + now * 1.4 + n) * 0.6]); return o; };
      path([...line(0), [308, 330], [92, 330]]); g.closePath(); fill('rgba(42,76,126,0.9)'); for (let n = 0; n < 8; n++) { path(line(n)); ink(LAMP, n ? 0.45 - n * 0.045 : 1, n ? 0.8 : 1.5); }
      const pts = []; for (let x = L; x <= R; x += 4) pts.push([x, BANK(x)]); for (const part of [pts.filter(([x]) => x <= 128), pts.filter(([x]) => x >= 272)]) { const a = part[0][0], b = part.at(-1)[0]; path(part); g.lineTo(b, 700); g.lineTo(a, 700); g.closePath(); fill(LAND); path(part); ink(PALE, 0.9, 1.3); }
      for (let n = 1; n < 6; n++) { seg(L, 180 + n * n * 3.4, 100 + n, 180 + n * n * 3.4, PALE, 0.18, 0.6); seg(300 - n, 180 + n * n * 3.4, R, 180 + n * n * 3.4, PALE, 0.18, 0.6); }
      for (const [x, k] of [[22, 1.1], [-60, 0.9], [-170, 1.2], [372, 1.15], [480, 0.9], [600, 1.2]]) at(x, 180, 0, () => { g.scale(k, k); PLANT.tree(now, x); });
      const P = [[78, 171], ...STONES.map(([x, , t]) => [x, t - 9]), [324, 171]], n6 = hop * (P.length - 1), spot = (t) => { const i = Math.min(P.length - 2, Math.floor(t)), f = t - i; return [lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f) - Math.sin(Math.PI * f) * 22]; };
      const tr = []; for (let t = 0; t <= n6; t += 0.05) tr.push(spot(t)); if (tr.length > 1) { path(tr); ink(GOLD, 0.95, 1.7); }
      const [x, y] = spot(n6); light(x, y, 7, GOLD, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
