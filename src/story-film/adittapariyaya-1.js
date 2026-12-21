// 《燃烧经》全经的画面。没有情节：只画经文自己说的火、六样感官碰到的东西、火熄下去，不加人、不加事。
// 从头到尾同一套说法：佛 = 山顶的金光（不画样子）；比丘、听的人 = 蓝白光；在燃烧 = 红色的火；
// 感官 = 光外面的一圈细环（不画五官），它碰到的东西 = 右边的实物（花树、鼓、花香、芒果、布、想起来的影子）；
// 贪恋 = 红线。解脱了 = 火和红线都没有了，蓝白光变成金光；东西都还在，只是不再烧。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, ramp, seeded, makeFilm } from './kit.js';

const RED = '226,104,80', ORANGE = '244,164,96', DARK = '#17233f';
export const BEATS = [
  { at: '有一次，世尊', set: 'hill', dur: 5, p: {} },
  { at: '身边有一千位比丘', set: 'hill', dur: 6, p: { come: 1 } },
  { at: '一切都在燃烧。」', set: 'hill', dur: 6, p: { come: 1, burn: 1 } },
  { at: '先说眼睛', set: 'eye', dur: 6, p: { a: 1 } },
  { at: '知道自己看见了的那一下', set: 'eye', dur: 6, p: { a: 1, b: 1 } },
  { at: '因为这一碰，人就有了感受', set: 'eye', dur: 6, p: { a: 1, b: 1, c: 1 } },
  { at: '是三把火', set: 'three', dur: 6.5, p: { up: 1 } },
  { at: '被忧愁、哭号', set: 'life', dur: 7, p: { go: 1 } },
  { at: '耳朵和听到的声音', set: 'earnose', dur: 6, p: { a: 1 } },
  { at: '尝到的味道在燃烧', set: 'tongue', dur: 6, p: { a: 1 } },
  { at: '身体和摸到的东西', set: 'touch', dur: 6, p: { a: 1 } },
  { at: '心里想到的种种东西', set: 'mind', dur: 6.5, p: { a: 1 } },
  { at: '六样都说完了', set: 'six', dur: 6.5, p: { on: 1 } },
  { at: '就对眼睛不再着迷', set: 'eye', dur: 6.5, p: { a: 0, b: 1, c: 1, cool: 1 }, was: { a: 1, b: 1, c: 1, cool: 0 } },
  { at: '对靠眼睛起的知觉', set: 'eye', dur: 6.5, p: { a: 0, b: 0, c: 0, cool: 2 } },
  { at: '一直到心', set: 'six', dur: 7, p: { on: 1, out: 1 }, was: { on: 1, out: 0 } },
  { at: '贪恋就褪掉了', set: 'free', dur: 6, p: { fade: 1 } },
  { at: '心就解脱了', set: 'free', dur: 6.5, p: { fade: 1, loose: 1 } },
  { at: '再投生的事到此为止', set: 'lives', dur: 7, p: { go: 1 } },
  { at: '比丘们很高兴', set: 'hill', dur: 5, p: { come: 1, burn: 0.45, glad: 1 }, was: { come: 1, burn: 1, glad: 0, free: 0 } },
  { at: '那一千位比丘不再抓着', set: 'hill', dur: 7.5, p: { come: 1, burn: 0, glad: 1, free: 1 } },
];
const START = {
  hill: { come: 0, burn: 0, glad: 0, free: 0 }, eye: { a: 0, b: 0, c: 0, cool: 0 }, three: { up: 0 }, life: { go: 0 },
  earnose: { a: 0 }, tongue: { a: 0 }, touch: { a: 0 }, mind: { a: 0 }, six: { on: 0, out: 0 }, free: { fade: 0, loose: 0 }, lives: { go: 0 },
};

/** 伽耶山的山脊 */
const ridge = (x) => 104 + 126 * (1 - Math.exp(-(((x - 200) / 116) ** 2))) + 3.2 * Math.sin(x * 0.09) + 1.8 * Math.sin(x * 0.23 + 1);
/** 正好一千位比丘：[x, y, 半径, 随机数]，散在山坡和山脚 */
const MONKS = (() => {
  const r = seeded(101), out = [];
  while (out.length < 1000) {
    const x = 200 + (r() + r() + r() - 1.5) * 330, v = r(), y = lerp(ridge(x) + 8, 292, v);
    if (Math.hypot(x - 200, (y - 104) * 1.1) < 40) continue;
    out.push([x, y, lerp(0.75, 1.9, cl((y - 130) / 160)), r()]);
  }
  return out.sort((a, b) => a[1] - b[1]);
})();
/** 花树的花：[x, y, 大小]，树根在原点 */
const BLOOM = (() => { const r = seeded(23), out = []; for (let n = 0; n < 900 && out.length < 46; n++) { const t = r() * TAU, q = Math.sqrt(r()), x = Math.cos(t) * q * 52, y = -98 + Math.sin(t) * q * 36; if (out.every(([a, b]) => Math.hypot(a - x, b - y) > 9)) out.push([x, y, 2.4 + r() * 1.6]); } return out; })();

/** 换布景回来的那几刻：先是烧着的样子（was），再变到这一刻 */
const since = (B, p, s) => { if (!B.was) return p; const k = ramp(s, 0.7, Math.min(4.2, B.dur - 1)), o = {}; for (const key of Object.keys(p)) o[key] = lerp(B.was[key] ?? 0, B.p[key] ?? 0, k); return o; };

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, palm, path, rage, ring, seg, shout, sky } = K;
  const ground = (y) => { g.fillStyle = '#111a33'; g.fillRect(L, y, R - L, 500); seg(L, y, R, y, PALE, 0.7, 1.1); for (let n = 1; n < 6; n++) seg(L, y + n * n * 2.6, R, y + n * n * 2.6, PALE, 0.2 - n * 0.025, 0.6); };
  const glow = (x, y, rx, ry, c, a) => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };

  /** 一条火舌：底在 (x, y)，高 h */
  const tongue = (x, y, w, h, sw) => { g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - w * 1.15, y - h * 0.06, x - w * 0.95, y - h * 0.42, x - w * 0.2 + sw * 0.4, y - h * 0.62); g.quadraticCurveTo(x + sw * 0.5, y - h * 0.8, x + sw, y - h); g.bezierCurveTo(x + w * 0.35 + sw * 0.6, y - h * 0.66, x + w * 1.2, y - h * 0.42, x + w * 0.85, y - h * 0.16); g.quadraticCurveTo(x + w * 0.5, y, x, y); g.closePath(); };
  /** 火：外红、中橙、里金，大火多两条旁边的火舌 */
  const flame = (x, y, h, now, n = 0, a = 1, c = RED, c2 = ORANGE) => {
    if (h < 1.5 || a <= 0.02) return;
    const H = h * (0.93 + 0.07 * Math.sin(now * 4.3 + n * 1.9)), sw = Math.sin(now * 3.4 + n * 2.1) * h * 0.09;
    if (h > 26) for (const d of [-1, 1]) { tongue(x + d * h * 0.17, y, h * 0.13, H * (0.56 + 0.09 * Math.sin(now * 5 + n + d * 2)), sw * 0.7 + d * h * 0.07); fill(`rgba(${c},${0.26 * a})`); ink(c, 0.8 * a, 1); }
    tongue(x, y, h * 0.24, H, sw); fill(`rgba(${c},${0.3 * a})`); ink(c, a, h > 26 ? 1.3 : 0.9);
    if (h > 9) { tongue(x, y, h * 0.16, H * 0.66, sw * 0.6); fill(`rgba(${c2},${0.32 * a})`); ink(c2, 0.85 * a, 0.8); }
    if (h > 26) { tongue(x, y, h * 0.08, H * 0.36, sw * 0.3); fill(`rgba(255,226,158,${0.6 * a})`); }
  };
  /** 火熄了以后的一缕烟 */
  const smoke = (x, y, a, now, n, h = 34) => { if (a <= 0.02) return; const pts = []; for (let q = 0; q <= h; q += 2) pts.push([x + Math.sin(q * 0.2 + now * 1.2 + n) * (1 + q * 0.12), y - q]); path(pts); ink(PALE, 0.42 * a, 0.9); };
  /** 听的人：一点光，外面那圈细环是感官。f 火多大，gold 变成金光多少 */
  const self = (x, y, now, { f = 0, gold = 0, k = 1 } = {}) => {
    glow(x, y - 12 * k, 60 * k, 60 * k, RED, 0.3 * f); flame(x, y + 19 * k, 74 * k * f, now, x);
    light(x, y, 6.2 * k, LAMP, 1 - gold); light(x, y, 6.6 * k, GOLD, gold);
    ring(x, y, 15 * k, gold > 0.5 ? GOLD : LAMP, 0.95, 1.5);
  };

  // ── 六样感官碰到的东西，原点在底边中间，高约 130 ──
  const things = {
    // 看见的：一棵开花的树
    eye(now) {
      g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(-3, -26, -5, -62); g.lineTo(5, -62); g.quadraticCurveTo(4, -26, 10, 0); g.closePath(); fill(DARK); ink(PALE, 0.9, 1.3); for (let n = 0; n < 5; n++) seg(-3 + n * 1.5, -8 - n * 9, -2 + n * 1.2, -20 - n * 8, PALE, 0.4, 0.6);
      for (const [x, y, rx, ry] of [[-30, -84, 27, 21], [30, -86, 27, 21], [0, -76, 28, 18], [-15, -112, 28, 22], [17, -113, 27, 21]]) { ell(x, y, rx, ry); fill('#1d2b4c'); ink(PALE, 0.5, 0.9); }
      for (const [x, y] of [[-32, -92], [30, -94], [-10, -112], [13, -114]]) { g.beginPath(); g.moveTo(0, -60); g.quadraticCurveTo(x * 0.3, y * 0.85, x, y); ink(PALE, 0.55, 1); }
      BLOOM.forEach(([x, y, q], n) => { for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU + n; ell(x + Math.cos(t) * q, y + Math.sin(t) * q, q * 0.62, q * 0.62); fill('rgba(236,204,220,0.9)'); } ell(x, y, q * 0.45, q * 0.45); fill(`rgba(${GOLD},1)`); });
    },
    // 听到的：一面两头蒙皮的鼓，声音一圈圈出来
    ear(now) {
      for (let n = 0; n < 4; n++) { const t = (now * 0.35 + n / 4) % 1; for (const d of [-1, 1]) { g.beginPath(); g.arc(d * 44, -46, 14 + t * 34, d > 0 ? -0.75 : Math.PI - 0.75, d > 0 ? 0.75 : Math.PI + 0.75); ink(LAMP, 0.85 * Math.sin(Math.PI * t), 1.2); } }
      for (const d of [-1, 1]) { seg(d * 24, -16, d * 32, 0, PALE, 0.9, 2); seg(d * 24, -16, d * 14, 0, PALE, 0.9, 2); }
      g.beginPath(); g.moveTo(-42, -66); g.quadraticCurveTo(0, -88, 42, -66); g.lineTo(42, -26); g.quadraticCurveTo(0, -4, -42, -26); g.closePath(); fill(DARK); ink(PALE, 0.95, 1.5);
      for (let n = 0; n < 9; n++) { const x = -36 + n * 8, b = (1 - (x / 42) ** 2) * 10; seg(x, -67 - b, x + 8, -25 + b, GOLD, 0.6, 0.8); seg(x + 8, -67 - b, x, -25 + b, GOLD, 0.35, 0.7); }
      for (const d of [-1, 1]) { ell(d * 42, -46, 8, 21); fill('#2b3a5e'); ink(GOLD, 0.95, 1.4); ell(d * 42, -46, 3.4, 9); ink(GOLD, 0.6, 0.8); }
    },
    // 闻到的：一枝花，香气飘出来
    nose(now) {
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-7, -26, 0, -52); ink(PALE, 0.95, 1.8);
      for (const d of [-1, 1]) { g.beginPath(); g.moveTo(-3, -18); g.quadraticCurveTo(d * 16, -38, d * 30, -28); g.quadraticCurveTo(d * 16, -16, -3, -18); fill('#1d2b4c'); ink(PALE, 0.8, 1); seg(-3, -18, d * 24, -28, PALE, 0.4, 0.6); }
      for (let n = 0; n < 5; n++) { const t = -Math.PI / 2 + (n - 2) * 0.62; at(0, -54, t + Math.PI / 2, () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-12, -12, -8, -30, 0, -36); g.bezierCurveTo(8, -30, 12, -12, 0, 0); fill('#4b3f5e'); ink('236,204,220', 1, 1.3); seg(0, -4, 0, -26, '236,204,220', 0.45, 0.6); }); }
      ell(0, -55, 5, 4); fill(`rgba(${GOLD},1)`);
      for (let n = -1; n <= 1; n++) { const pts = []; for (let q = 0; q <= 44; q += 2) pts.push([n * 17 + Math.sin(q * 0.17 - now * 1.6 + n) * (2 + q * 0.12), -94 - q]); path(pts); ink('236,204,220', 0.7, 1.1); }
    },
    // 尝到的：一碗芒果
    tongue() {
      for (const [x, y, t] of [[-19, -45, -0.4], [19, -45, 0.4], [0, -60, 0.1]]) at(x, y, t, () => { g.beginPath(); g.moveTo(0, -19); g.bezierCurveTo(16, -20, 22, 4, 9, 17); g.bezierCurveTo(-4, 24, -19, 12, -16, -3); g.bezierCurveTo(-14, -14, -8, -18, 0, -19); fill('#7c5a34'); ink(GOLD, 1, 1.4); seg(0, -19, 2, -26, PALE, 0.9, 1.4); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(-2, 0, 12 - n * 2.4, 1.9, 3.5); ink('255,226,158', 0.4, 0.7); } });
      g.beginPath(); g.moveTo(-48, -36); g.bezierCurveTo(-44, -8, -22, -4, -16, 0); g.lineTo(16, 0); g.bezierCurveTo(22, -4, 44, -8, 48, -36); g.closePath(); fill(DARK); ink(PALE, 0.95, 1.6); for (let n = 1; n < 5; n++) { const k = n / 5; g.beginPath(); g.moveTo(-47 + k * 20, -36 + k * 30); g.quadraticCurveTo(0, -30 + k * 32, 47 - k * 20, -36 + k * 30); ink(PALE, 0.35, 0.7); }
    },
    // 摸到的：一匹挂着的布
    body(now) {
      seg(-58, 0, -58, -124, PALE, 0.95, 2.4); seg(58, 0, 58, -124, PALE, 0.95, 2.4); seg(-64, -120, 64, -120, PALE, 0.95, 2);
      const edge = (q) => Math.sin(q * 0.055 + now * 1.5) * q * 0.07, P = [], Q = []; for (let q = 0; q <= 98; q += 4) { P.push([-48 - (q / 98) ** 2 * 36 + edge(q) * 0.6, -120 + q]); Q.push([46 + edge(q) * 0.7, -120 + q]); }
      path([...P, ...Q.slice().reverse()]); g.closePath(); fill('#2a3459'); ink(LAMP, 0.95, 1.4);
      for (let n = 1; n < 9; n++) { path(P.map(([x, y], m) => [lerp(x, Q[m][0], n / 9), y])); ink(PALE, n % 2 ? 0.5 : 0.25, 0.7); }
      for (const m of [20, 22]) seg(P[m][0], P[m][1], Q[m][0], Q[m][1], GOLD, 0.9, 1.1);
    },
  };
  const thing = (kind, x, y, k, now, a = 1) => { const was = g.globalAlpha; g.globalAlpha = was * a; at(x, y, 0, () => { g.scale(k, k); things[kind](now); }); g.globalAlpha = was; };
  /** 东西着火：底边一排火，中间高 */
  const fire = (x, y, w, h, f, now, n0 = 0) => { if (f <= 0.02) return; glow(x, y - h * 0.4, w * 1.3, h * 1.1, RED, 0.28 * f); for (let n = -2; n <= 2; n++) flame(x + n * w * 0.24, y + 2, h * (1 - Math.abs(n) * 0.2) * f * (n % 2 ? 0.8 : 1), now, n + n0, 0.9); };
  /** 想起来的东西：前面四样的影子，点线 */
  const thoughts = (x, y, k, now, a = 1, few = 0) => [['eye', -92, -34, 0.44], ['ear', 92, -42, 0.5], ['tongue', -84, 60, 0.5], ['nose', 88, 62, 0.46]].filter((_, n) => !few || n === 0 || n === 3).forEach(([kind, dx, dy, z], n) => {
    const X = x + dx * k, Y = y + (dy + Math.sin(now * 0.9 + n * 1.7) * 3) * k; g.save(); g.setLineDash([2.5, 3]); ell(X, Y - 28 * k, 43 * k * (few ? 1.15 : 1), 36 * k * (few ? 1.25 : 1)); ink(LAMP, 0.6 * a, 1); g.setLineDash([]); g.restore(); thing(kind, X, Y, z * k * (few ? 1.25 : 1), now, 0.72 * a);
    for (let q = 1; q < 4; q++) ring(lerp(x, X, 0.1 + q * 0.13), lerp(y, Y - 28 * k, 0.1 + q * 0.13), (0.8 + q * 0.7) * k, LAMP, 0.7 * a, 0.9);
  });

  /** 感官和它碰到的东西，一左一右，全都在烧 */
  const pair = (kind, x, k, w, h) => ({ now, p }) => {
    sky(0.85); hills(232, L, R, 0.7); ground(234);
    for (let n = 0; n < 5; n++) { const y = 150 + n * 9; seg(118, 172, x - w * 0.6, y - 6, LAMP, 0.3, 0.7); }
    thing(kind, x, 236, k, now); fire(x, 238, w, h, p.a, now, 3);
    self(92, 172, now, { f: p.a, k: 1.2 });
    spark(182, 168, p.a, now);
  };
  /** 碰在一起的那一下 */
  const spark = (x, y, a, now) => { if (a <= 0.02) return; flame(x, y + 20, 64 * a, now, 5); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU, q = (n % 2 ? 18 : 28) * (0.9 + 0.1 * Math.sin(now * 5 + n)); seg(x + Math.cos(t) * 7, y + Math.sin(t) * 7, x + Math.cos(t) * q, y + Math.sin(t) * q, '255,226,158', 0.9 * a, 1.2); } light(x, y, 4.4 * a, GOLD, a); };

  return {
    hill({ s, now, p: p0, B }) {
      const p = since(B, p0, s);
      sky(1); glow(200, 230, 520, 190, RED, 0.34 * p.burn); hills(226, L, R, 0.9); ground(228);
      // 山下的伽耶城：平顶的房子，窗里有灯
      for (const [x, w, h] of [[-34, 20, 27], [-14, 17, 37], [4, 18, 33], [23, 15, 47], [39, 17, 36], [-56, 19, 22]]) { g.beginPath(); g.rect(x, 230 - h, w, h); fill(DARK); ink(PALE, 0.75, 0.9); seg(x - 1.5, 230 - h, x + w + 1.5, 230 - h, PALE, 0.9, 1.4); for (let q = 0; q < 2; q++) { g.beginPath(); g.rect(x + 4 + q * 7, 230 - h + 5, 3, 4); fill(`rgba(${GOLD},${0.85 * Math.max(cl(p.come * 3), ramp(s, 0.5 + ((x + 60) % 7) * 0.4, 1.2 + ((x + 60) % 7) * 0.4))})`); } }
      palm(-70, 230, 30); palm(346, 232, 52); palm(372, 233, 42, 0.7);
      const top = []; for (let x = L; x <= R; x += 5) top.push([x, ridge(x)]);
      path(top); g.lineTo(R, 500); g.lineTo(L, 500); g.closePath(); fill('#141f3c'); path(top); ink(PALE, 0.9, 1.4);
      // 山石的纹路
      for (let n = 1; n < 8; n++) { path(top.filter(([x]) => Math.abs(x - 200) < 120 + n * 26).map(([x, y]) => [x, y + n * 13 + 3 * Math.sin(x * 0.07 + n * 2)])); ink(PALE, 0.16, 0.6); }
      for (let n = 0; n < 26; n++) { const x = 70 + n * 10.4, y = ridge(x); seg(x, y + 3, x - Math.sign(x - 200) * -5, y + 13 + (n % 3) * 4, PALE, 0.35, 0.7); }
      if (p.burn > 0.02) for (let n = 0; n < 34; n++) { const x = -130 + n * 20; if (Math.abs(x - 200) > 26) flame(x, ridge(x) + 2, (17 + (n * 7) % 13) * p.burn, now, n, 0.85); }
      // 一千点光
      const show = p.come * 1.25;
      for (let n = 0; n < MONKS.length; n++) {
        const [x, y, r, q] = MONKS[n], k = cl((show - q) * 4); if (k <= 0) continue;
        const f = cl((p.free * 1.35 - Math.hypot(x - 200, y - 104) / 330) * 5), X = x + (1 - k) * (x < 200 ? -26 : 26), big = n % 8 === 0;
        if (p.burn > 0.02 && n % 5 === 0) flame(X, y + r * 2, r * 11 * p.burn, now, n, 0.85 * k);
        if (big && f < 1) light(X, y, r * 1.25, LAMP, k * (1 - f)); if (big && f > 0) light(X, y, r * 1.4, GOLD, k * f);
        if (!big) { ell(X, y, r, r); fill(f > 0.5 ? `rgba(255,226,158,${k})` : `rgba(${LAMP},${k * (0.7 + 0.25 * p.glad)})`); }
      }
      // 佛：山顶的金光；说话时一圈圈往外
      const up = Math.max(cl(p.come * 3), ramp(s, 0.2, 3.4)); glow(200, 88, 120, 100, GOLD, 0.22 * up);
      for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU + now * 0.03, q = 19 + up * (n % 2 ? 8 : 15); seg(200 + Math.cos(t) * 19, 88 + Math.sin(t) * 19, 200 + Math.cos(t) * q, 88 + Math.sin(t) * q, GOLD, 0.55, 0.9); }
      if (p.come > 0.5) shout(200, 88, 0.8 * p.come, 170);
      ring(200, 88, 15, GOLD, 0.8, 1.1); light(200, 88, lerp(3, 7.2, up) * (1 + 0.05 * Math.sin(now * 2.2)), GOLD, 1);
      if (p.free > 0.01) glow(200, 200, 330, 130, GOLD, 0.2 * p.free);
    },

    // 眼睛这一样，一层一层说：眼睛与看见的东西 a，知觉与碰 b，感受 c；cool 一层层熄下去
    eye({ s, now, p: p0, B }) {
      const p = since(B, p0, s), out = cl(p.cool), all = cl(p.cool - 1);
      sky(0.9); hills(232, L, R, 0.7); ground(234);
      for (let n = 0; n < 7; n++) { const y = 96 + n * 11; seg(110, 172, 309 - 62 * Math.sqrt(1 - ((y - 129) / 50) ** 2), y, LAMP, lerp(0.34, 0.2, all), 0.7); }
      thing('eye', 308, 236, 1.12, now); fire(308, 238, 104, 92, p.a, now, 2);
      if (out > 0.02) for (let n = -1; n <= 1; n++) smoke(308 + n * 34, 230, out * (1 - all * 0.7), now, n);
      // 知觉：光外面再亮起一圈，圈上着火
      if (p.b > 0.02) { ring(88, 172, 31, ORANGE, p.b, 1.5); for (let n = 0; n < 12; n++) at(88, 172, (n / 12) * TAU, () => flame(0, -31, 17 * p.b, now, n, 0.95)); }
      self(88, 172, now, { f: p.a, k: 1.2 });
      if (out > 0.02) smoke(88, 150, out * (1 - all * 0.7) * (1 - p.b), now, 4);
      if (all > 0.02) for (let n = 0; n < 3; n++) ring(88, 172, 30 + n * 11 + Math.sin(now * 1.3 + n) * 1.2, LAMP, all * (0.5 - n * 0.13), 0.9);
      spark(186, 162, p.b, now); if (all > 0.02) { ring(186, 162, 5, PALE, 0.7 * all, 1); smoke(186, 156, all * 0.8, now, 7); }
      // 三种感受：顺的、刺的、平的
      if (p.c > 0.02 || all > 0.02) {
        const a = Math.max(p.c, all * 0.75), grow = Math.max(p.c, all);
        [[116, GOLD, (q) => Math.sin(q * 11 - now * 1.6) * 5], [186, RED, (q, m) => (m % 2 ? 7 : -7)], [250, LAMP, () => 0]].forEach(([x, c, f], n) => {
          const pts = []; for (let m = 0; m <= 14; m++) { const q = (m / 14) * grow; pts.push([lerp(186, x, ease(q * 1.3)) + f(q, m) * cl(q * 3), 157 - q * 81]); }
          path(pts); ink(c, a, 1.9); const [ex, ey] = pts.at(-1); ell(ex, ey, 3, 3); fill(`rgba(${c},${a})`); flame(ex, ey + 4, 44 * p.c, now, n + 8); smoke(ex, ey - 5, all * 0.8, now, n, 24);
        });
      }
    },

    // 三把火：贪欲往里抓，怨恨往外刺，愚痴被烟蒙住
    three({ s, now, p }) {
      sky(0.7); glow(200, 220, 330, 170, RED, 0.3 * p.up); hills(236, L, R, 0.6); ground(238);
      const U = [0, 1, 2].map((n) => ramp(p.up * 3, n * 0.75, n * 0.75 + 1.4));
      // 贪欲：一根根弯钩似的线伸出去，把小东西往火里拉
      for (let n = 0; n < 9; n++) { const t = Math.PI + 0.12 + (n / 8) * (Math.PI - 0.24), x1 = 70 + Math.cos(t) * 52, y1 = 176 + Math.sin(t) * 84, pts = []; for (let m = 0; m <= 10; m++) { const q = m / 10; pts.push([lerp(70, x1, q) + Math.sin(q * 5 + now * 1.4 + n) * 4 * q, lerp(190, y1, q)]); } path(pts); ink(ORANGE, 0.75 * U[0], 1.2); const [ex, ey] = pts.at(-1); g.beginPath(); g.arc(ex, ey - 4, 4, 0.4, 4.4); ink(ORANGE, 0.9 * U[0], 1.2); const v = 1 - ((now * 0.25 + n * 0.29) % 1); ell(lerp(70, x1, v), lerp(190, y1, v), 2, 2); fill(`rgba(255,226,158,${U[0]})`); }
      flame(70, 240, 112 * U[0], now, 1, 1, '238,136,70', GOLD);
      // 怨恨：尖刺往外
      for (let n = 0; n < 15; n++) { const t = Math.PI + (n / 14) * Math.PI, q = (n % 2 ? 62 : 84) + 5 * Math.sin(now * 6 + n * 1.7); path([[200 + Math.cos(t - 0.05) * 38, 186 + Math.sin(t - 0.05) * 46], [200 + Math.cos(t) * q * 0.72, 186 + Math.sin(t) * q * 1.12], [200 + Math.cos(t + 0.05) * 38, 186 + Math.sin(t + 0.05) * 46]]); fill(`rgba(${RED},${0.5 * U[1]})`); ink('255,120,96', U[1], 1.1); }
      flame(200, 240, 112 * U[1], now, 2, 1, '232,72,60', RED);
      // 愚痴：火发暗，浓烟一团团盖着，里面的光看不清
      flame(322, 240, 118 * U[2], now, 3, 1, '150,120,170', '112,96,140'); light(322, 196, 3.4, LAMP, 0.6 * U[2]);
      for (let n = 0; n < 5; n++) { const x = 322 + (n % 2 ? 1 : -1) * (20 - n * 3) + Math.sin(now * 0.5 + n) * 4, y = 196 - n * 21, r = 27 - n * 2.5; g.globalAlpha = U[2] * 0.74; ell(x, y, r, r * 0.66); fill('#2a3048'); g.globalAlpha = 1; for (let m = 0; m < 3; m++) { ell(x, y + m * 2, r * (1 - m * 0.24), r * 0.66 * (1 - m * 0.24), 0, 2.9, 6.1); ink(PALE, (0.6 - m * 0.16) * U[2], 0.9); } }
    },

    // 一个人的一生：生、老、死；旁边的光在哭。脚下一路是火
    life({ s, now, p, half }) {
      sky(0.75); glow(200, 240, 430, 120, RED, 0.34); hills(228, L, R, 0.6); ground(230);
      for (let n = 0; n < 63; n++) { const x = L + n * 20; if (Math.abs(x - 200) < half + 20) flame(x, 252, 46 + (n * 13) % 22, now, n, 0.9); }
      const k = (n) => ramp(p.go * 5, n * 0.5, n * 0.5 + 1.1), y = 128;
      g.save(); g.setLineDash([2, 4]); seg(48, y, 48 + 120 * k(2), y, PALE, 0.6, 1); g.restore();
      for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU; seg(48 + Math.cos(t) * 17, y + Math.sin(t) * 17, 48 + Math.cos(t) * 28, y + Math.sin(t) * 28, LAMP, k(0), 1.1); } light(48, y, 9, LAMP, k(0));
      light(108, y, 6.5, LAMP, 0.45 * k(1) * (0.85 + 0.15 * Math.sin(now * 5))); ring(108, y, 14, PALE, 0.5 * k(1), 0.8);
      ring(168, y, 11, PALE, k(2), 2); smoke(168, y - 14, k(2), now, 1, 60);
      // 死了的那一点旁边，五点光都在发抖、掉泪
      [[238, 104], [282, 90], [326, 104], [260, 152], [306, 152]].forEach(([x, y0], n) => {
        const a = k(n * 0.5 + 3), X = x + Math.sin(now * 9 + n * 2) * 1.1;
        for (let m = 0; m < 4; m++) { const v = (now * 0.4 + m / 4 + n * 0.17) % 1, d = m % 2 ? 5 : -5, Y = y0 + 11 + v * 34; g.beginPath(); g.moveTo(X + d, Y - 5); g.quadraticCurveTo(X + d + 4, Y + 1, X + d, Y + 2.5); g.quadraticCurveTo(X + d - 4, Y + 1, X + d, Y - 5); fill(`rgba(${LAMP},${a * Math.sin(Math.PI * v)})`); }
        light(X, y0, 6, LAMP, a * 0.9);
      });
    },

    earnose({ now, p }) {
      sky(0.85); hills(232, L, R, 0.7); ground(234);
      thing('ear', 92, 236, 0.92, now); thing('nose', 316, 236, 1.12, now);
      fire(92, 238, 78, 76, p.a, now, 1); fire(316, 238, 80, 76, p.a, now, 6);
      for (let n = 0; n < 4; n++) { const t = (now * 0.4 + n / 4) % 1, x = lerp(136, 176, t); g.beginPath(); g.arc(x - 16, 156, 20, -0.6, 0.6); ink(LAMP, 0.8 * Math.sin(Math.PI * t), 1.2); }
      for (let n = -1; n <= 1; n++) { const pts = []; for (let q = 0; q <= 1.001; q += 0.05) pts.push([lerp(292, 226, q), 152 + n * 9 * (1 - q) + Math.sin(q * 9 + now * 2 + n) * 4]); path(pts); ink('236,204,220', 0.7, 1.1); }
      self(200, 156, now, { f: p.a, k: 1.2 });
    },
    tongue: pair('tongue', 300, 1.15, 92, 82),
    // 布飘过来，碰着那一点光
    touch({ now, p }) {
      sky(0.85); hills(232, L, R, 0.7); ground(234);
      thing('body', 266, 236, 1.2, now); fire(272, 238, 112, 84, p.a, now, 3);
      self(150, 190, now, { f: p.a, k: 1.2 }); for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(150, 190, 25 + n * 7, -0.8, 0.8); ink(LAMP, 0.85 - n * 0.22, 1.2); }
    },
    mind({ now, p }) {
      sky(0.85); hills(246, L, R, 0.6); ground(248);
      const X = 200, Y = 146; thoughts(X, Y, 1.28, now);
      [[-92, -34], [92, -42], [-84, 60], [88, 62]].forEach(([dx, dy], n) => { for (let m = -1; m <= 1; m++) flame(X + dx * 1.28 + m * 17, Y + dy * 1.28 + 7, (m ? 36 : 50) * p.a, now, n * 3 + m, 0.85); });
      self(X, Y, now, { f: p.a, k: 1.25 });
    },

    // 六样并排：眼、耳、鼻 / 舌、身、心
    six({ s, now, p: p0, B }) {
      const p = since(B, p0, s);
      sky(lerp(0.8, 1, p.out)); hills(276, L, R, 0.6);
      ['eye', 'ear', 'nose', 'tongue', 'body', 'mind'].forEach((kind, n) => {
        const x = 74 + (n % 3) * 126, y = n < 3 ? 78 : 198, a = ramp(p.on * 6, n * 0.7, n * 0.7 + 1.5), o = ramp(p.out * 6, n * 0.8, n * 0.8 + 1.6), f = a * (1 - o);
        glow(x, y, 74, 70, RED, 0.36 * f);
        ell(x, y, 50, 50); fill('#101a34');
        for (let m = -2; m <= 2; m++) flame(x + m * 17, y + 40 - Math.abs(m) * 5, (70 - Math.abs(m) * 13) * f, now, n * 5 + m, 0.7);
        if (kind === 'mind') { thoughts(x, y + 2, 0.36, now, 1, 1); light(x, y + 2, 2.6, LAMP, 1); } else thing(kind, x, y + 30, kind === 'eye' ? 0.54 : kind === 'body' ? 0.5 : kind === 'nose' ? 0.52 : 0.62, now);
        for (let m = -1; m <= 1; m++) flame(x + m * 24, y + 42 - Math.abs(m) * 6, 28 * f, now, n * 7 + m, 0.95);
        ring(x, y, 50, o > 0.5 ? LAMP : RED, 0.95, 1.6); if (o > 0.02) { ring(x, y, 54, LAMP, 0.4 * o, 0.8); smoke(x + 22, y - 18, 0.8 * o, now, n, 26); }
        light(x, y - 50, 3.4, LAMP, 1);
      });
    },

    // 贪恋的红线：颜色褪掉，再松开；六样东西都还在
    free({ now, p }) {
      const X = 200, Y = 146, o = ease(p.loose), f = p.fade;
      sky(1); hills(266, L, R, 0.7);
      if (o > 0.01) { glow(X, Y, 150, 130, GOLD, 0.34 * o); for (let n = 0; n < 32; n++) { const t = (n / 32) * TAU + now * 0.03, q = 24 + o * (n % 2 ? 24 : 40) * (0.94 + 0.06 * Math.sin(now * 1.4 + n)); seg(X + Math.cos(t) * 22, Y + Math.sin(t) * 22, X + Math.cos(t) * q, Y + Math.sin(t) * q, GOLD, 0.75 * o, 1); } }
      const c = [226, 104, 80].map((v, n) => Math.round(lerp(v, [112, 124, 156][n], f))).join(',');
      ['eye', 'ear', 'nose', 'tongue', 'body', 'mind'].forEach((kind, n) => {
        const t = -Math.PI / 2 + ((n + 0.5) / 6) * TAU, x = X + Math.cos(t) * 142, y = Y + Math.sin(t) * 92;
        // 线：从那样东西拉到光上；松开时从光这一头缩回去、垂下来
        for (const d of [-1, 0, 1]) { const pts = []; for (let m = 0; m <= 16; m++) { const q = (m / 16) * (1 - o * 0.82); pts.push([lerp(x, X, q) + d * Math.sin(q * Math.PI) * 7, lerp(y, Y, q) + Math.sin(q * 9 + now * 1.6 + n + d) * 2 + o * q * q * 150]); } path(pts); ink(c, lerp(0.95, 0.72, f) * (1 - o * 0.7), lerp(1.8, 1.1, f)); }
        ell(x, y, 34, 34); fill('#101a34'); ring(x, y, 34, LAMP, 0.85, 1.3);
        if (kind === 'mind') { thoughts(x, y + 1, 0.245, now, 1, 1); light(x, y + 1, 2, LAMP, 1); } else thing(kind, x, y + 21, kind === 'eye' || kind === 'body' ? 0.35 : kind === 'nose' ? 0.36 : 0.42, now);
      });
      // 缠在光外面的几圈
      if (o < 0.98) for (let n = 0; n < 5; n++) { ell(X, Y, 21 + o * 26, 8 + n * 1.4 + o * 9, n * 0.63 + 0.2); ink(c, lerp(0.95, 0.55, f) * (1 - o), lerp(1.8, 1, f)); }
      light(X, Y, 7, LAMP, 1 - o); light(X, Y, 10, GOLD, o); ring(X, Y, 18, GOLD, o, 1.3);
    },

    // 一生接着一生：每一道弧是一回；最后一道落下来，后面不再有
    lives({ s, now, p }) {
      sky(1); hills(214, L, R, 0.7); ground(216);
      const w = 92, end = 268, H = 78, arc = (n) => end - (n + 1) * w, go = ease(p.go);
      for (let n = 0; n < 8; n++) {
        const x = arc(n), k = n ? 1 : go, a = n ? Math.max(0.35, 0.85 - n * 0.1) : 1, c = n ? PALE : GOLD;
        for (const d of [0, 5]) { g.beginPath(); g.ellipse(x + w / 2, 214, w / 2 - d, H - d, 0, Math.PI, Math.PI + Math.PI * k); ink(c, a * (d ? 0.35 : 0.95), d ? 0.7 : 1.7); }
        light(x, 214, 3.2, LAMP, a); ring(x, 214, 8, PALE, a * 0.8, 1); flame(x + w / 2, 214, 34 * (n ? 1 : 1 - go), now, n, 0.75 * a);
      }
      // 本来还会有的下一回：点线，散掉
      const next = 1 - ramp(s, 3.4, 5.8); if (next > 0.01) { g.save(); g.setLineDash([2, 5]); for (let n = 0; n < 5; n++) { g.beginPath(); g.ellipse(end + w * (n + 0.5), 214, w / 2, H, 0, Math.PI, TAU); ink(PALE, 0.6 * next, 1.1); } g.restore(); }
      const t = Math.PI + Math.PI * go, x = arc(0) + w / 2 + (Math.cos(t) * w) / 2, y = 214 + Math.sin(t) * H, still = ramp(s, 3.2, 5.5);
      glow(end, 206, 130, 100, GOLD, 0.42 * still); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(end, 214, 26 + n * 15 + Math.sin(now * 1.1 + n), Math.PI, TAU); ink(GOLD, still * (0.7 - n * 0.15), 1); }
      seg(end, 216, R, 216, GOLD, 0.8 * still, 1.4); light(x, y - 2, lerp(4.4, 7.5, still), GOLD, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
