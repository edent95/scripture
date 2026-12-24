// 《般若心经》全经的画面。没有情节：只画经文自己说的东西，不加人、不加事。
// 从头到尾同一套说法：观自在、菩萨、佛 = 金光（不画样子），舍利弗 = 蓝白光（和《法华经》一样），
// 「智慧的圆满」= 一个中间空着的金色光环；五蕴 = 五堆石子（蕴 = 堆），东西实在的样子 = 蓝白线、实心，
// 看穿了（空）= 实心褪掉、只剩一圈点、里面透出金光；害怕、痛苦、烦恼 = 红色的火苗（涅槃 = 熄灭）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, ramp, seeded, makeFilm } from './kit.js';

const RED = '226,104,80';
export const BEATS = [
  { at: '先行一个礼', set: 'bow', dur: 5, p: { om: 1 } },
  { at: '仔细往下看', set: 'look', dur: 5.5, p: { beam: 1, heaps: 1 } },
  { at: '固定不变的本质', set: 'look', dur: 5.5, p: { beam: 1, heaps: 1, see: 1 } },
  { at: '物质（比如身体）就是空的', set: 'look', dur: 6, p: { beam: 0.6, heaps: 1, see: 1, zoom: 1, sari: 1, flip: 1 } },
  { at: '空不在物质之外', set: 'look', dur: 5.5, p: { beam: 0.6, heaps: 1, see: 1, zoom: 1, sari: 1, both: 1, near: 1 }, split: 1 },
  { at: '另外四类', set: 'look', dur: 5.5, p: { beam: 1, heaps: 1, see: 1, sari: 1, both: 1 } },
  { at: '没有生出来', set: 'mark', dur: 5.5, p: { a: 1 } },
  { at: '没有污垢', set: 'mark', dur: 5.5, p: { b: 1 } },
  { at: '没有缺少', set: 'mark', dur: 5.5, p: { c: 1 } },
  { at: '没有物质，没有感受', set: 'none', dur: 6, p: {}, kind: 'heaps' },
  { at: '没有眼睛、耳朵', set: 'none', dur: 7, p: {}, kind: 'six' },
  { at: '一环扣着一环', set: 'none', dur: 7, p: {}, kind: 'chain' },
  { at: '没有智慧', set: 'none', dur: 5, p: { clear: 1 }, kind: 'clear' },
  { at: '安住下来', set: 'heart', dur: 5.5, p: { open: 1 } },
  { at: '所以不害怕', set: 'heart', dur: 6, p: { open: 1, out: 1 } },
  { at: '过去、现在、未来', set: 'three', dur: 6, p: { on: 1 } },
  { at: '是伟大的咒语', set: 'spell', dur: 6, p: { ring: 1 } },
  { at: '平息一切痛苦', set: 'spell', dur: 5.5, p: { ring: 1, calm: 1 } },
  { at: '咒语是这样的', set: 'shore', dur: 4.5, p: {} },
  { at: '嗡，去了，去了', set: 'shore', dur: 6.5, p: { go: 1 } },
  { at: '全都到对岸去了', set: 'shore', dur: 6.5, p: { go: 1, all: 1 } },
  { at: '觉悟！愿它成就', set: 'shore', dur: 5.5, p: { go: 1, all: 1, dawn: 1 } },
  { at: '到这里结束', set: 'bow', dur: 5, p: { core: 1 } },
];
const START = {
  bow: { om: 0, core: 0 }, look: { beam: 0, heaps: 0, see: 0, zoom: 0, sari: 0, flip: 0, both: 0, near: 0 }, mark: { a: 0, b: 0, c: 0 },
  none: { clear: 0 }, heart: { open: 0, out: 0 }, three: { on: 0 }, spell: { ring: 0, calm: 0 }, shore: { go: 0, all: 0, dawn: 0 },
};

// 五堆：[x, 半宽, 高]
const HEAPS = [[80, 25, 32], [140, 21, 24], [200, 27, 38], [260, 22, 27], [320, 20, 22]];
const PEBBLES = (() => { const r = seeded(31); return Array.from({ length: 16 }, () => [r() * 2 - 1, r(), 0.07 + r() * 0.05]); })();
const MOTES = (() => { const r = seeded(53); return Array.from({ length: 44 }, () => [r() * 2 - 1, r(), r(), r()]); })();
const BLOTS = [[-0.35, 0.3, 0.2], [0.25, 0.45, 0.24], [0.02, 0.72, 0.17], [0.42, 0.17, 0.15], [-0.14, 0.14, 0.13]];

const sets = (K) => {
  const { g, dawn, ell, fill, hills, ink, light, path, rage, ring, seg, shout, sky, water } = K;
  const ground = (y) => { g.fillStyle = '#111a33'; g.fillRect(L, y, R - L, 500); seg(L, y, R, y, PALE, 0.75, 1.2); for (let n = 1; n < 6; n++) seg(L, y + n * n * 2.6, R, y + n * n * 2.6, PALE, 0.2 - n * 0.025, 0.6); };
  /** 空：一团金光，慢慢呼吸 */
  const air = (x, y, rx, ry, a, now) => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(rx, ry); const k = a * (0.86 + 0.14 * Math.sin(now * 1.6)), q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(255,226,158,${0.85 * k})`); q.addColorStop(0.6, `rgba(${GOLD},${0.45 * k})`); q.addColorStop(1, `rgba(${GOLD},${0.1 * k})`); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); };
  /** 一团没有边的柔光 */
  const glow = (x, y, rx, ry, a) => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${GOLD},${a})`); q.addColorStop(0.45, `rgba(${GOLD},${0.3 * a})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  const avalo = (x, y, a = 1, now = 0) => { light(x, y, 5 * (1 + 0.05 * Math.sin(now * 2.2)), GOLD, a); for (let n = 0; n < 2; n++) ring(x, y, 11 + n * 6, GOLD, a * (0.6 - n * 0.25), 0.9); };
  const sari = (x, y, a = 1) => light(x, y, 4.6, LAMP, a);
  /** 「智慧的圆满」：中间空着的金色光环，只是光 */
  const wisdom = (x, y, k, a, now) => {
    if (a <= 0.01) return;
    const q = g.createRadialGradient(x, y, 9 * k, x, y, 62 * k); q.addColorStop(0, `rgba(${GOLD},0)`); q.addColorStop(0.2, `rgba(${GOLD},${0.3 * a})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(x - 62 * k, y - 62 * k, 124 * k, 124 * k);
    ring(x, y, 16 * k, '255,226,158', a, 2.2); ring(x, y, 20 * k, GOLD, 0.6 * a, 0.9); ring(x, y, 24.5 * k, GOLD, 0.35 * a, 0.7);
    for (let n = 0; n < 36; n++) { const t = (n / 36) * TAU + now * 0.02, r0 = 28 * k, r1 = r0 + (n % 2 ? 4 : 9) * k; seg(x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * r1, y + Math.sin(t) * r1, GOLD, 0.5 * a, 0.8); }
  };
  const mound = (x, y, w, h) => { const pts = []; for (let n = 0; n <= 24; n++) { const u = n / 12 - 1; pts.push([x + u * w, y - h * Math.cos((u * Math.PI) / 2) ** 1.3]); } return pts; };
  /** 一堆：底边中点在 (x, y)。solid 实心的样子，av 里面透出的金光，gold 金线的轮廓，d 把「东西」和「空」左右拉开多远 */
  const heap = (x, y, w, h, { solid = 1, av = 0, gold = 0, d = 0, a = 1, now = 0 } = {}) => {
    if (a <= 0.01 || w < 0.5 || h < 0.5) return;
    const was = g.globalAlpha; g.globalAlpha = was * cl(a);
    const A = mound(x + d, y, w, h), M = mound(x - d, y, w, h);
    if (av > 0.01) { g.save(); path(A); g.closePath(); g.clip(); air(x + d, y - h * 0.42, w * 1.05, h * 0.8, av, now); g.restore(); }
    if (gold > 0.01) { path(A); ink(GOLD, gold * (0.75 + 0.25 * Math.sin(now * 2)), 1.3); }
    if (solid > 0.01) { path(M); g.closePath(); g.globalAlpha = was * cl(a) * solid; fill('#263761'); g.globalAlpha = was * cl(a); path(M); ink(PALE, solid, 1.5); }
    for (const [u, v, q] of PEBBLES) { const hh = h * Math.cos((u * 0.7 * Math.PI) / 2) ** 1.3; ring(x - d + u * 0.62 * w, y - 2 - q * w - v * Math.max(0, hh - h * 0.34), q * w, PALE, lerp(0.34, 0.85, solid), 0.8); }
    for (let n = 0; n < M.length; n++) { ell(M[n][0], M[n][1], 0.95, 0.95); fill(`rgba(${LAMP},${lerp(0.9, 0.3, solid)})`); }
    g.globalAlpha = was;
  };
  /** 散开的小点：gone 越大越多，一直往上飘 */
  const motes = (x, y, w, h, gone, now, c = LAMP) => { if (gone <= 0.02) return; for (const [u, v, q, f] of MOTES) { const t = (now * (0.1 + q * 0.08) + f) % 1; ell(x + u * w + Math.sin(now + f * 9) * 3, y - v * h - t * 60, 0.9, 0.9); fill(`rgba(${c},${0.75 * gone * Math.sin(Math.PI * t)})`); } };
  const flame = (x, y, h, now, n, a = 1) => { if (h < 1 || a <= 0.02) return; const sw = Math.sin(now * 5 + n * 2.1) * h * 0.14; for (const k of [1, 0.55]) { g.beginPath(); g.moveTo(x - h * 0.3 * k, y); g.quadraticCurveTo(x - h * 0.4 * k, y - h * 0.5 * k, x + sw * k, y - h * k); g.quadraticCurveTo(x + h * 0.4 * k, y - h * 0.5 * k, x + h * 0.3 * k, y); g.closePath(); fill(`rgba(${RED},${0.22 * a})`); ink(k < 1 ? '250,180,120' : RED, a, 1.1); } };
  /** 火熄了以后的一缕烟 */
  const smoke = (x, y, a, now, n) => { if (a <= 0.02) return; const pts = []; for (let q = 0; q <= 26; q += 2) pts.push([x + Math.sin(q * 0.3 + now * 1.2 + n) * (1 + q * 0.14), y - q]); path(pts); ink(PALE, 0.45 * a, 0.8); };
  const lotus = (x, y, w, a = 1) => { for (let n = -2; n <= 2; n++) { g.beginPath(); g.moveTo(x + n * w * 0.2, y); g.quadraticCurveTo(x + n * w * 0.42 - w * 0.1, y - w * 0.36, x + n * w * 0.46, y - w * 0.42 + Math.abs(n) * w * 0.08); g.quadraticCurveTo(x + n * w * 0.42 + w * 0.1, y - w * 0.16, x + n * w * 0.2, y); ink(GOLD, 0.7 * a, 0.8); } };

  return {
    // 开头的礼、最后的收束：只有那个光环
    bow({ now, p }) {
      sky(1); hills(248, L, R, 0.7); ground(250);
      const k = lerp(1.9, 0.62, ease(p.core)), y = lerp(128, 140, p.core);
      if (p.om > 0.01) { shout(200, y, p.om, 150); for (let n = 0; n < 4; n++) ring(200, y, 62 + n * 22, GOLD, p.om * (0.42 - n * 0.09), 0.8); }
      wisdom(200, y, k, 1, now);
      // 收束：一圈圈往中间合拢，剩下最里面的一点（「心」= 核心）
      if (p.core > 0.01) { for (let n = 0; n < 4; n++) { const t = 1 - ((now * 0.2 + n / 4) % 1); ring(200, y, 14 + t * 110, GOLD, 0.5 * p.core * Math.sin(Math.PI * t), 1); } light(200, y, 4.4 * p.core, GOLD, p.core); }
    },
    // 观自在往下看：五堆，实心 → 看穿；拉近第一堆；再回到五堆
    look({ s, now, p, B }) {
      const e = ease(p.zoom), S = lerp(1, 2.5, e) * (1 + 0.8 * p.near * (B.split ? ramp(s, 2.2, 4.6) : 1)), px = lerp(80, 200, e), py = lerp(232, 244, e);
      sky(0.9); hills(py - 2, L, R, 0.7); ground(py);
      // 往下看：他的光低下来，周围一圈柔光，地平线上也跟着亮
      const ay = lerp(52, 92, p.beam * (1 - e)); glow(200, ay, 84, 84, 0.42 * p.beam); glow(200, py, lerp(230, 170, e), 34, 0.5 * p.beam);
      const sep = B.split ? ramp(s, 0, 0.35) * (1 - ramp(s, 1.1, 3.6)) : 0;
      HEAPS.forEach(([x, w, h], n) => {
        const up = ramp(p.heaps * 5, n * 0.75, n * 0.75 + 1.6), see0 = ramp(p.see * 5, n * 0.75, n * 0.75 + 1.6);
        const a = up * (n ? (1 - e) ** 3 : 1), see = n ? see0 : lerp(see0, 0.5 - 0.5 * Math.cos(now * 1.15), p.flip * (1 - sep));
        heap(px + (x - 80) * S, py, w * S, h * S, { solid: n || !B.split ? 1 - see : Math.max(0.55 * sep, 0.24 * ramp(s, 3, 4.6)), av: see, gold: Math.max(n ? 0 : sep, p.both * see), d: n ? 0 : sep * 21 * S, a, now });
      });
      if (p.both > 0.01 && e < 0.5) HEAPS.forEach(([x, w, h], n) => { if (n) { const t = (now * 0.35 + n * 0.25) % 1; ring(x, py - h * 0.45, w * (0.9 + t * 0.9), GOLD, p.both * (1 - e * 2) * 0.8 * Math.sin(Math.PI * t), 1); } });
      avalo(200, ay, 1, now);
      sari(lerp(40, 92, p.sari), py + 26, p.sari);
    },
    // 三对「没有」：中间那一堆不动，两边淡淡地演「如果有」会是什么样
    mark({ now, p }) {
      sky(0.9); hills(234, L, R, 0.7); ground(236);
      const t = (now * 0.3) % 1, fade = 0.4 + 0.6 * Math.sin(Math.PI * t) ** 0.6, xl = 64, xr = 336, w = 42, h = 58;
      if (p.a > 0.01) { const q = 0.3 + 0.7 * ease(t); heap(xl, 236, w * q, h * q, { solid: 1, a: p.a * fade, now }); heap(xr, 236, w * (1.3 - q), h * (1.3 - q), { solid: 1, a: p.a * fade, now }); }
      if (p.b > 0.01) for (const [x, k] of [[xl, ease(t)], [xr, 1 - ease(t)]]) { heap(x, 236, w, h, { solid: 1, a: p.b, now }); for (const [u, v, q] of BLOTS) { ell(x + u * w, 236 - v * h - (x === xr ? (1 - k) * 9 : 0), q * w, q * w * 0.8); fill(`rgba(5,7,15,${0.92 * k * p.b})`); ink('150,96,84', 0.8 * k * p.b, 0.8); } }
      if (p.c > 0.01) for (const [x, k] of [[xl, lerp(0.85, 0.12, ease(t))], [xr, lerp(0.12, 1, ease(t))]]) { const M = mound(x, 236, w, h); g.save(); path(M); g.closePath(); g.clip(); g.fillStyle = `rgba(${PALE},${0.38 * p.c})`; g.fillRect(x - w, 236 - h * k, w * 2, h * k); seg(x - w, 236 - h * k, x + w, 236 - h * k, LAMP, 0.9 * p.c, 1.1); for (let q = 4; q < h * k; q += 5) seg(x - w, 236 - q, x + w, 236 - q, LAMP, 0.3 * p.c, 0.6); g.restore(); path(M); ink(LAMP, p.c, 1.6); }
      heap(200, 236, 52, 80, { solid: 0, av: 1, gold: 1, now });
      for (let n = 0; n < 2; n++) ring(200, 190, 76 + n * 10 + Math.sin(now * 1.2 + n) * 1.5, GOLD, 0.2 - n * 0.07, 0.8);
      avalo(200, 40, 1, now); sari(118, 264, 1);
    },
    // 「在空里面，没有……」：一样样摆出来，再散成点
    none({ s, now, p, B }) {
      sky(lerp(0.75, 1, p.clear)); hills(232, L, R, 0.7); ground(234);
      const show = ramp(s, 0, 1), gone = ramp(s, 2.3, B.dur - 0.4), a = show * lerp(1, 0.6, gone), dash = () => g.setLineDash(gone > 0.45 ? [1.4, 3.6] : []);
      const was = g.globalAlpha;
      if (B.kind === 'heaps') { HEAPS.forEach(([x, w, h], n) => heap(x, 234 - gone * 5, w * 1.15, h * 1.3, { solid: 0, av: 1 - gone * 0.85, gold: 1 - gone, a: lerp(1, 0.6, gone), now })); motes(200, 226, 150, 40, gone, now); }
      if (B.kind === 'six') {
        g.globalAlpha = a; dash();
        for (let n = 0; n < 6; n++) { const x = 62 + n * 55.2, y0 = 104 - gone * 6, y1 = 202 - gone * 6;
          seg(x, y0 + 12, x, y1 - 12, PALE, 0.6, 0.9); ring(x, y0, 11, LAMP, 0.95, 1.5); ring(x, y0, 4, LAMP, 0.7, 0.9);
          path([[x, y1 - 11], [x + 11, y1], [x, y1 + 11], [x - 11, y1]]); g.closePath(); ink(LAMP, 0.95, 1.5);
          ring(x, (y0 + y1) / 2, 4.6, GOLD, 0.95, 1.2); }
        g.setLineDash([]); g.globalAlpha = was; motes(200, 200, 160, 110, gone, now);
      }
      if (B.kind === 'chain') {
        g.globalAlpha = a; dash();
        for (let n = 0; n < 12; n++) { const k = n / 11, x = 46 + k * 308, y = 150 + Math.sin(k * Math.PI) * 26 - gone * 6, end = n === 0 || n === 11, gap = gone * 1.1;
          g.beginPath(); g.ellipse(x, y, end ? 20 : 17, end ? 12 : 9.5, n % 2 ? 0.5 : -0.5, gap, TAU - gap * 0.4); ink(end ? '255,226,158' : LAMP, 0.95, end ? 2.2 : 1.5); }
        g.setLineDash([]); g.globalAlpha = was; motes(200, 180, 170, 60, gone, now);
      }
      if (p.clear > 0.01) for (let n = 0; n < 3; n++) ring(200, 56, 24 + n * 14 + Math.sin(now * 1.1 + n) * 2, GOLD, p.clear * (0.4 - n * 0.11), 0.8);
      avalo(200, 56, 1, now); sari(118, 262, 1);
    },
    // 菩萨的心：外面挡着的壳打开；四周的火熄灭
    heart({ now, p }) {
      sky(0.9); hills(236, L, R, 0.7); ground(238);
      const x = 200, y = 160, o = ease(p.open), out = p.out;
      sari(92, 264, 1); wisdom(200, 42, 0.95, 1, now); seg(200, 70, 200, y - 52, GOLD, 0.22 + 0.2 * o, 0.8);
      // 火：害怕和烦恼
      for (let n = -6; n <= 6; n++) { if (!n) continue; const fx = 200 + Math.sign(n) * (2 + Math.abs(n) * 44), k = ramp(out * 4, Math.abs(n) * 0.35, Math.abs(n) * 0.35 + 1.5); flame(fx, 238, 30 * (1 - k) * (0.85 + 0.15 * Math.sin(now * 3 + n)), now, n, 1 - k); smoke(fx, 236, k * (1 - 0.6 * ramp(out, 0.8, 1)), now, n); }
      if (out < 0.98) rage(x, y, (1 - out) * (0.5 + 0.4 * o));
      // 光往外照
      for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU + now * 0.04, r0 = 13, r1 = r0 + o * (n % 2 ? 26 : 44) * (0.9 + 0.1 * Math.sin(now * 1.4 + n)); if (o > 0.02) seg(x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * r1, y + Math.sin(t) * r1, GOLD, 0.6 * o, 0.9); }
      for (let n = 0; n < 3; n++) ring(x, y, 62 + n * 13 + Math.sin(now + n) * 1.5, GOLD, out * (0.45 - n * 0.12), 0.9);
      light(x, y, lerp(4.2, 6.6, o), GOLD, lerp(0.6, 1, o));
      // 挡着的东西：三层暗的壳，往外转开、淡掉
      if (o < 0.99) { const a = 1 - o; ell(x, y, 30, 30); fill(`rgba(8,12,26,${0.62 * a})`); for (let n = 0; n < 3; n++) { const r = 20 + n * 9 + o * (26 + n * 16), rot = now * (n % 2 ? -0.25 : 0.2) + n * 1.3; for (let q = 0; q < 3; q++) { const t0 = rot + (q / 3) * TAU; g.beginPath(); g.arc(x, y, r, t0, t0 + TAU / 3 - 0.24 - o * 0.9); ink('104,120,160', 0.95 * a, 3.4 - n * 0.5); g.beginPath(); g.arc(x, y, r, t0, t0 + TAU / 3 - 0.24 - o * 0.9); ink('18,26,50', a, 1.6 - n * 0.3); } } }
    },
    // 过去、现在、未来的佛：一排金光，都连到同一个光环
    three({ now, p }) {
      sky(1); hills(226, L, R, 0.6); ground(228);
      wisdom(200, 62, 1.25, 1, now);
      for (let n = -16; n <= 16; n++) {
        const m = Math.abs(n), x = 200 + n * 31 + Math.sign(n) * (m > 2 ? 26 : 0), mid = m <= 2, y = mid ? 204 : 212, k = ramp(p.on * 7, m * 0.42, m * 0.42 + 1.4), a = k * (mid ? 1 : 0.78);
        if (a <= 0.01) continue;
        glow(x, y, 30, 30, 0.45 * a);
        lotus(x, y + 12, mid ? 17 : 13, a); light(x, y, (mid ? 3.6 : 2.7) * (1 + 0.06 * Math.sin(now * 2 + n)), GOLD, a); ring(x, y, mid ? 8.5 : 6.5, GOLD, 0.55 * a, 0.8);
      }
    },
    // 咒语：四圈声音一圈比一圈大；地上的火平息
    spell({ now, p }) {
      sky(0.95); hills(236, L, R, 0.6); ground(238);
      const y = 104, c = ease(p.calm);
      for (let n = 0; n < 4; n++) { const k = ramp(p.ring * 4, n * 0.8, n * 0.8 + 1.2), r = 44 + n * 20; ring(200, y, r * lerp(0.7, 1, k) + Math.sin(now * 1.6 + n) * 1.2, GOLD, k * (0.9 - n * 0.12), 2 - n * 0.3); }
      if (p.ring > 0.3) shout(200, y, 0.55 * p.ring, 190);
      wisdom(200, y, 1.3, 1, now);
      // 痛苦：一排火和一条乱跳的红线，平息成一条平的金线
      const pts = []; for (let x = L; x <= R; x += 6) pts.push([x, 226 + (1 - c) * (Math.sin(x * 0.21 + now * 6) * 5 + Math.sin(x * 0.083 - now * 4) * 4) * ((x / 6) % 2 ? 1 : -0.6)]);
      path(pts); ink(c > 0.5 ? GOLD : RED, lerp(0.85, 0.7, c), 1.2);
      for (let n = -7; n <= 7; n++) { const fx = 200 + (n < 0 ? -1 : 1) * (22 + (n < 0 ? -n - 1 : n) * 42), k = ramp(c * 3.4, Math.abs(n + 0.5) * 0.3, Math.abs(n + 0.5) * 0.3 + 1.3); flame(fx, 238, 26 * (1 - k) * (0.85 + 0.15 * Math.sin(now * 3 + n)), now, n, 1 - k); smoke(fx, 236, k * (1 - 0.7 * ramp(c, 0.85, 1)), now, n); }
    },
    // 到对岸去：这边的岸、水、对岸；光一点点过去，最后对岸亮起来
    shore({ now, p }) {
      sky(1); dawn(p.dawn * 0.5);
      hills(166, L, R, 0.95);
      const d = ease(p.dawn);
      if (d > 0.01) { const q = g.createRadialGradient(200, 160, 0, 200, 160, 190); q.addColorStop(0, `rgba(255,226,158,${0.6 * d})`); q.addColorStop(1, 'rgba(255,226,158,0)'); g.fillStyle = q; g.fillRect(10, -30, 380, 200); for (let n = 0; n < 5; n++) { const t = (now * 0.13 + n / 5) % 1; g.beginPath(); g.arc(200, 162, 18 + t * 150, Math.PI, TAU); ink(GOLD, 0.6 * d * Math.sin(Math.PI * t), 1); } }
      water(0, 6, 0.03, 168);
      // 这边的岸
      const bank = []; for (let x = L; x <= R; x += 10) bank.push([x, 247 + Math.sin(x * 0.012 + 1) * 5]);
      path([...bank, [R, 400], [L, 400]]); g.closePath(); fill('#111a33'); path(bank); ink(PALE, 0.8, 1.3); for (let n = 1; n < 4; n++) { path(bank.map(([x, y]) => [x, y + n * n * 3])); ink(PALE, 0.2, 0.6); }
      for (let n = 0; n < 9; n++) {
        const first = n % 3 === 1, k0 = first ? ramp(p.go * 3, (n / 9) * 1.2, (n / 9) * 1.2 + 1.7) : ramp(p.all * 3.2, (n / 9) * 1.3, (n / 9) * 1.3 + 1.8), k = ease(k0);
        const nx = 62 + n * 34.5, ny = 260 + (n % 2) * 9, fx = lerp(128 + n * 18, 200, d * 0.8), fy = 164 - (n % 2) * 2.5;
        const x = lerp(nx, fx, k) + Math.sin(k * Math.PI) * (n % 2 ? 9 : -9), y = lerp(ny, fy, k), r = lerp(3.5, 2.1, k);
        if (k > 0.04 && k < 0.97) { for (let q = 0; q < 3; q++) { const t = (now * 0.5 + q / 3) % 1; ell(x, y + 3, (4 + t * 13) * lerp(1, 0.5, k), (1.4 + t * 3.6) * lerp(1, 0.5, k)); ink(GOLD, 0.6 * (1 - t), 0.8); } for (let q = 1; q < 5; q++) { const w = (3.4 - q * 0.6) * (0.7 + 0.3 * Math.sin(now * 2 + q + n)); seg(x - w, y + 3 + q * 3.4, x + w, y + 3 + q * 3.4, GOLD, 0.5 - q * 0.09, 0.9); } }
        light(x, y, r * (1 + 0.06 * Math.sin(now * 2.2 + n)), GOLD, lerp(1, 1 - d * 0.5, k));
      }
      if (d > 0.01) { light(200, 160, 8 * d, GOLD, d); for (let n = 0; n < 3; n++) ring(200, 160, 14 + n * 8, GOLD, d * (0.7 - n * 0.2), 1); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
