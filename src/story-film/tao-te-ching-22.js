// 《道德经》第 22 章的画面：大风里弯腰的竹子和断了的树；绕过石头再长直的嫩芽；水流进来的低坑；落光旧叶才长新叶的树；只拿一只罐子的人，样样都想要的人；守着一根金线的圣人，别人照着接上自己的线；四个「不」；不去抓的那根绳子；风停了又站直的竹子；河、鸟、人都往低处的金光来。没有情节，只画经文说的关系。
// 和第 1 到 21 章同一套说法：看得见的东西 = 蓝白线；道 = 没有边的金光；圣人（照着道做事的人）= 金光点，别人 = 蓝白光点；乱了的心、骄傲 = 橙色（第 3、9、12 章）；草木 = 青绿。
// 这一章自己的说法：守住一 = 一根从自己通到道的金线；争 = 两头拉紧的绳子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '硬挺着的树断了', set: 'bend', dur: 7, p: {} },
  { at: '委屈反而能伸直', set: 'sprout', dur: 7.5, p: {} },
  { at: '低洼反而能充满', set: 'hollow', dur: 7, p: {} },
  { at: '破旧反而能更新', set: 'renew', dur: 8, p: {} },
  { at: '少取反而能得到', set: 'one', dur: 7, p: {} },
  { at: '多取反而会迷惑', set: 'many', dur: 7, p: {} },
  { at: '所以圣人守住一', set: 'hold', dur: 7, p: {} },
  { at: '作为天下的榜样', set: 'hold', dur: 7, p: { all: 1 } },
  { at: '不自我表现', set: 'show', dur: 7, p: {} },
  { at: '不自以为是', set: 'listen', dur: 7.5, p: {} },
  { at: '不自我夸耀', set: 'well', dur: 8, p: {} },
  { at: '不自高自大', set: 'tower', dur: 8, p: {} },
  { at: '正因为不争', set: 'tug', dur: 6, p: {} },
  { at: '所以天下没有谁能和他争', set: 'slack', dur: 8, p: {} },
  { at: '难道是空话吗', set: 'rise', dur: 7, p: {} },
  { at: '确实能保全', set: 'home', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, b.set === 'hold' ? { all: 0 } : { x: 0 }]));

const LAND = '#111a33', LEAF = '150,206,186', OLD = '206,150,92', CLAY = '226,182,140', WARM = '255,226,158', HOT = '236,150,92', WET = '#3f6ba6';

const TUFTS = (() => { const q = seeded(2201); return Array.from({ length: 150 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
const PEBBLES = (() => { const q = seeded(2203); return Array.from({ length: 220 }, () => [L + q() * (R - L), q(), 1.4 + q() * 3, q() * 3]); })();
// 竹子：[x, 根的 y, 高, 晃的相位]
const CANES = (() => { const q = seeded(2207), out = [[222, 236, 170, 1], [252, 246, 184, 2.4], [280, 236, 158, 4]]; for (let x = 420; x < R; x += 30 + q() * 34) out.push([x, 232 + q() * 14, 150 + q() * 44, q() * TAU]); for (let x = -40; x > L - 80; x -= 32 + q() * 36) out.push([x - 90, 232 + q() * 14, 150 + q() * 44, q() * TAU]); return out; })();
const STREAKS = (() => { const q = seeded(2211); return Array.from({ length: 34 }, () => [q(), 26 + q() * 180, 60 + q() * 90, 0.7 + q() * 0.6]); })();
// 一棵树的枝：[x1, y1, x2, y2, 粗]，和枝头 [x, y, 方向]
const TREE = (() => { const q = seeded(2213), segs = [], tips = []; const grow = (x, y, a, len, w, d) => { const X = x + Math.cos(a) * len, Y = y + Math.sin(a) * len; segs.push([x, y, X, Y, w]); if (d < 4) tips.push([lerp(x, X, 0.6), lerp(y, Y, 0.6), a + (q() - 0.5) * 2.4]); if (!d) { tips.push([X, Y, a]); return; } for (const e of d > 3 ? [-0.62, 0.02, 0.6] : [-0.42, 0.44]) grow(X, Y, a + e + (q() - 0.5) * 0.28, len * (0.7 + q() * 0.14), w * 0.64, d - 1); }; grow(0, 0, -Math.PI / 2, 52, 8, 4); return { segs, tips: tips.map((t) => [...t, q(), q()]) }; })();
const TANGLE = (() => { const q = seeded(2217), f = Array.from({ length: 6 }, () => q() * TAU); return Array.from({ length: 150 }, (_, n) => { const t = n * 0.16; return [Math.sin(t * 1.7 + f[0]) * 20 + Math.sin(t * 3.1 + f[1]) * 13, Math.cos(t * 2.3 + f[2]) * 13 + Math.sin(t * 1.1 + f[3]) * 10]; }); })();

const sets = (K) => {
  const { g, at, bale, coil, dawn, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const { cottage, shrub } = taoFolk(K);
  const haze = (x, y, r, a, c = GOLD, wide = 1) => { if (a <= 0.01 || r <= 0.5) return; g.save(); g.translate(x, y); g.scale(wide, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c === GOLD ? WARM : c},${cl(0.8 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.34 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  const field = (H, half, clear = 0.8) => { sky(clear); hills(H, L, R, 0.6); ground(H); tufts(H + 10, 298, half); };
  const sage = (x, y, now, r = 6.5) => { haze(x, y, 34, 0.6); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, 1); };
  const man = (x, y, a = 1, r = 4.6) => light(x, y, r, LAMP, a);
  /** 走路时一点点起伏 */
  const hop = (k, x) => (k > 0 && k < 1 ? Math.abs(Math.sin(x * 0.16)) * 3 : 0);
  /** 平滑地穿过各点，画到 k 成；返回走到哪 */
  const flow = (P, k) => { const out = []; const N = P.length - 1, end = cl(k) * N, pt = (t) => { const i = Math.min(N - 1, Math.floor(t)), u = t - i, p = [P[Math.max(0, i - 1)], P[i], P[i + 1], P[Math.min(N, i + 2)]]; return [0, 1].map((d) => 0.5 * (2 * p[1][d] + (p[2][d] - p[0][d]) * u + (2 * p[0][d] - 5 * p[1][d] + 4 * p[2][d] - p[3][d]) * u * u + (3 * p[1][d] - p[0][d] - 3 * p[2][d] + p[3][d]) * u ** 3)); }; for (let t = 0; t < end; t += 0.08) out.push(pt(t)); out.push(pt(end)); return out; };
  const leaf = (x, y, a, len, k = 1, c = LEAF, body = '#28555a') => { if (k <= 0.02) return; at(x, y, a, () => { const l = len * k, w = l * 0.3; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.45, -w, l, 0); g.quadraticCurveTo(l * 0.45, w, 0, 0); g.closePath(); fill(body); ink(c, 1, 0.9); seg(0, 0, l * 0.8, 0, c, 0.5, 0.5); }); };

  const house = (x, y, z, lit = 1) => at(x, y, 0, () => { g.scale(z * 1.17, z * 1.17); if (lit > 0.02) haze(8, -9, 20, 0.35 * lit); cottage(lit); });
  const bush = (x, y, z, a = 1) => at(x, y, 0, () => { g.scale(z, z); g.globalAlpha = a; shrub(x / 7); g.globalAlpha = 1; });
  const bowl = (x, y, w) => { g.beginPath(); g.moveTo(x - w / 2, y - w * 0.42); g.quadraticCurveTo(x - w * 0.36, y, x, y); g.quadraticCurveTo(x + w * 0.36, y, x + w / 2, y - w * 0.42); g.closePath(); fill('#26325a'); ink(CLAY, 0.95, 1.1); ell(x, y - w * 0.42, w / 2, w * 0.12); fill('#101a33'); ink(CLAY, 0.95, 1); };
  const cloth = (x, y, w) => { g.beginPath(); g.roundRect(x - w / 2, y - w * 0.36, w, w * 0.36, w * 0.17); fill('#33406c'); ink(LAMP, 0.9, 1); ell(x + w / 2 - w * 0.17, y - w * 0.18, w * 0.17, w * 0.17); ink(LAMP, 0.9, 0.9); ell(x + w / 2 - w * 0.17, y - w * 0.18, w * 0.08, w * 0.08); ink(LAMP, 0.7, 0.7); };
  const jade = (x, y, r) => { ell(x, y - r, r, r); fill('#24504e'); ink(LEAF, 0.95, 1.2); ell(x, y - r, r * 0.36, r * 0.36); fill(LAND); ink(LEAF, 0.9, 0.9); };
  const thing = (kind, x, y, z = 1) => [() => jar(x, y, 32 * z, 0.95), () => bale(x, y, 28 * z, 20 * z, 0.95), () => bowl(x, y, 28 * z), () => cloth(x, y, 34 * z), () => jade(x, y, 12 * z), () => coil(x, y - 3, 14 * z, 0.9)][kind]();

  /** 一根竹子：lean 弯多少 */
  const cane = (x, y, h, t, lean, now) => {
    const N = 11, pts = [[x, y]], ang = [0]; let a = 0;
    for (let n = 1; n <= N; n++) { a = lean * 1.75 * (n / N) ** 1.15 + Math.sin(now * (1.2 + lean * 2.6) + t + n * 0.2) * (0.012 + 0.035 * lean) * (n / N) * 2; const [px, py] = pts.at(-1); pts.push([px + Math.sin(a) * (h / N), py - Math.cos(a) * (h / N)]); ang.push(a); }
    path(pts); ink(LEAF, 0.95, 5.4); path(pts); ink('28,72,74', 1, 3.2);
    pts.forEach(([px, py], n) => { if (!n || n === N) return; const c = Math.cos(ang[n]) * 3.4, s = Math.sin(ang[n]) * 3.4; seg(px - c, py - s, px + c, py + s, LEAF, 1, 1.4); if (n > 4) for (const e of n % 2 ? [-1, -0.45] : [1, 0.45]) leaf(px, py, lerp(-Math.PI / 2 + e * 1.9, ang[n] * 0.45 + e * 0.35, cl(lean * 1.2)) + Math.sin(now * 2 + n + t) * 0.06, 21); });
    leaf(...pts[N], ang[N] - Math.PI / 2, 18);
  };
  /** 硬挺着的树：fall 折下来多少 */
  const stiff = (x, y, z, fall, shake) => at(x, y, 0, () => {
    g.scale(z, z); path([[-9, 0], [-7, -46], [-3, -54], [0, -45], [4, -56], [7, -46], [9, 0]]); g.closePath(); fill('#2b3354'); ink(CLAY, 1, 1.5); for (const d of [-4, 0, 4]) seg(d, -4, d * 0.8, -40, CLAY, 0.4, 0.7);
    at(5, -47, fall * 1.72 + shake, () => {
      path([[-12, 0], [-9, -8], [-5, 1], [-1, -7], [2, 0], [0, -88], [-8, -88]]); g.closePath(); fill('#2b3354'); ink(CLAY, 1, 1.4);
      for (const [y0, dx, dy] of [[-32, -34, -26], [-44, 32, -24], [-60, -30, -24], [-72, 25, -24], [-86, -13, -26], [-86, 8, -27]]) { seg(-4, y0, dx, y0 + dy, CLAY, 1, 2.2); for (const v of [0.5, 0.78, 1]) for (const e of [-0.8, 0.8]) leaf(lerp(-4, dx, v), y0 + dy * v, Math.atan2(dy, dx) + e, 14); }
    });
  });
  const grove = (now, half, lean, fall) => {
    sky(0.75); hills(232, L, R, 0.7); ground(232); tufts(240, 298, half);
    const gust = cl(lean * 1.2);
    if (gust > 0.02) for (const [v, y, len, sp] of STREAKS) { const x = L + ((v * 1240 + now * 330 * sp) % 1240), pts = []; for (let n = 0; n <= 8; n++) pts.push([x + (n / 8) * len, y + Math.sin(n * 0.7 + v * 9) * 4]); path(pts); ink(LAMP, 0.4 * gust, 1.1); }
    for (const X of [44, -260, 640]) if (Math.abs(X - 200) < half + 160) stiff(X, 240, 1.06, fall, fall > 0 ? 0 : 0.05 * lean * (1 + Math.sin(now * 9) * 0.5));
    for (const [x, y, h, t] of CANES) if (Math.abs(x - 200) < half + 180 && Math.abs(x + 230) > 60 && Math.abs(x - 660) > 60) cane(x, y, h, t, lean, now);
  };
  /** 井：石圈、木架、吊着的水桶 */
  const well = (x, y, up, now) => {
    haze(x, y - 34, 50, 0.4); for (const e of [-1, 1]) seg(x + e * 36, y - 6, x + e * 30, y - 98, CLAY, 1, 3.4); seg(x - 38, y - 98, x + 38, y - 98, CLAY, 1, 4); ring(x, y - 98, 6, CLAY, 1, 2);
    ell(x, y - 34, 40, 11); fill('#0a1124'); const by = y - 34 - up * 40; seg(x, y - 92, x, by - 14, LAMP, 0.9, 1.3); if (up > 0.12) { path([[x - 9, by - 13], [x + 9, by - 13], [x + 7, by + 4], [x - 7, by + 4]]); g.closePath(); fill('#33406c'); ink(LAMP, 1, 1.2); ell(x, by - 13, 9, 2.6); fill(WET); ink(WARM, 0.9, 1); }
    g.beginPath(); g.moveTo(x - 40, y - 34); g.lineTo(x - 38, y); g.quadraticCurveTo(x, y + 14, x + 38, y); g.lineTo(x + 40, y - 34); g.ellipse(x, y - 34, 40, 11, 0, 0, Math.PI); g.closePath(); fill('#222d4a'); ink(LAMP, 0.95, 1.4);
    for (const q of [10, 21]) { g.beginPath(); g.ellipse(x, y - 34 + q, 39, 11, 0, 0.05, Math.PI - 0.05); ink(PALE, 0.55, 0.9); } for (let n = -3; n <= 3; n++) { const c = Math.sqrt(1 - (n / 4) ** 2) * 11; for (const m of [0, 1, 2]) seg(x + n * 10 + (m % 2) * 5, y - 34 + m * 11 + c, x + n * 10 + (m % 2) * 5, y - 23 + m * 11 + c, PALE, 0.4, 0.8); }
    ell(x, y - 34, 40, 11); ink(LAMP, 1, 1.5);
  };
  /** 一根绳子，带斜纹 */
  const rope = (pts) => { path(pts); ink(CLAY, 1, 4); path(pts); ink('96,68,52', 1, 1.6); };
  const bird = (x, y, z, flap, dir) => at(x, y, 0, () => { g.scale(z * dir, z); const w = 0.62 + 0.38 * Math.sin(flap); const wing = (dx, c) => { g.beginPath(); g.moveTo(-9 + dx, -2); g.quadraticCurveTo(-16 + dx, -16 * w, -20 + dx, -30 * w); g.quadraticCurveTo(-2 + dx, -24 * w, 7 + dx, -3); g.closePath(); fill(c); ink(LAMP, 1, 1.5); }; wing(7, '#1b2748'); g.beginPath(); g.moveTo(-34, 4); g.lineTo(-31, -3); g.quadraticCurveTo(-8, -7, 8, -5); g.quadraticCurveTo(16, -11, 23, -5); g.lineTo(31, -3); g.lineTo(23, -1); g.quadraticCurveTo(10, 10, -12, 5); g.closePath(); fill('#33406c'); ink(LAMP, 1, 1.5); wing(0, '#46568a'); ell(19, -5, 1, 1); fill(`rgba(${LAMP},1)`); });

  return {
    // 风来了：硬挺着的树断了，竹子弯下腰
    bend({ s, now, half }) { grove(now, half, ramp(s, 0.4, 2.8) * 0.94, ramp(s, 3, 4.3)); },
    // 风停了：竹子又站直
    rise({ s, now, half }) { const k = ramp(s, 1, 3.6), back = s > 2.8 ? Math.sin((s - 2.8) * 3.4) * Math.exp(-(s - 2.8) * 1.1) * -0.14 : 0; grove(now, half, Math.max(-0.12, 0.94 * (1 - k) + back), 1); const q = ramp(s, 3.4, 6); for (const [x, y, h] of CANES) if (Math.abs(x - 200) < half) haze(x, y - h * 0.62, 78, 0.3 * q); },
    // 嫩芽被石头压着，绕出来，再长直
    sprout({ s, half }) {
      const H = 182; sky(0.9); hills(H, L, R, 0.6);
      { const q = g.createLinearGradient(0, H, 0, H + 120); q.addColorStop(0, '#3a2f38'); q.addColorStop(1, '#15121f'); g.fillStyle = q; g.fillRect(L, H, R - L, 700); } seg(L, H, R, H, PALE, 0.9, 1.4);
      for (const [x, v, r, t] of PEBBLES) { if (Math.abs(x - 200) > half + 10) continue; ell(x, H + 10 + v * 130, r * 1.4, r, t); ink(PALE, 0.32, 0.8); }
      for (const [X, z, late] of [[186, 1, 0], [-92, 0.9, 0.5], [470, 0.95, 0.8], [-330, 1, 0.2], [720, 0.9, 0.4]]) at(X, H, 0, () => {
        if (Math.abs(X - 200) > half + 130) return; g.scale(z, z);
        const k = ramp(s, 0.3 + late, 5 + late), P = [[-6, 58], [-7, 42], [8, 34], [40, 33], [66, 22], [77, 0], [78, -24], [78, -60], [78, -96], [78, -132]], pts = flow(P, k);
        ell(-6, 60, 9, 6.5, 0.2); fill('#4d382e'); ink(CLAY, 1, 1.4); for (const e of [-5, 0, 5]) { g.beginPath(); g.moveTo(-6 + e * 0.6, 65); g.quadraticCurveTo(-6 + e * 1.6, 74, -6 + e * 2, 84); ink(CLAY, 0.7, 1); }
        path(pts); ink(LEAF, 1, 5); path(pts); ink('28,84,80', 1, 2.4);
        const shape = () => { g.beginPath(); g.moveTo(-64, 12); g.bezierCurveTo(-70, -18, -44, -48, -12, -50); g.bezierCurveTo(20, -54, 52, -34, 58, -4); g.bezierCurveTo(58, 18, 30, 26, 0, 25); g.bezierCurveTo(-30, 26, -58, 24, -64, 12); g.closePath(); };
        shape(); fill('#2b3657'); g.save(); shape(); g.clip(); for (let n = 0; n < 15; n++) seg(-10 + n * 6, 30, 26 + n * 5, -26 + n * 4, PALE, 0.3, 0.9); path([[-34, -42], [-24, -24], [-32, -8], [-18, 8]]); ink(PALE, 0.7, 1.1); path([[-24, -24], [-6, -18]]); ink(PALE, 0.6, 1); g.restore(); shape(); ink(LAMP, 1, 1.8);
        for (const [y, e, t] of [[-34, 1, 0.74], [-58, -1, 0.82], [-82, 1, 0.9]]) leaf(78, y, e > 0 ? -0.5 : Math.PI + 0.5, 32, ramp(k, t, t + 0.12));
        const tip = pts.at(-1); if (k > 0.96) for (const e of [-1, 1]) leaf(tip[0], tip[1] + 2, -Math.PI / 2 + e * 0.75, 28, ramp(k, 0.96, 1)); haze(...tip, 26, 0.7);
      });
      if (s > 5.5) { const q = ramp(s, 5.5, 7); haze(264, 90, 90, 0.35 * q); }
    },
    // 水从高处流下来，坑满了
    hollow({ s, now, half }) {
      const Y = (x) => { const d = Math.abs(x - 200); return (d < 165 ? 178 + 52 * Math.cos((d / 330) * TAU) : 126 - (d - 165) * 0.05) + 3 * Math.sin(x * 0.07) * cl(1.3 - d / 165); }, lv = lerp(236, 160, ramp(s, 1.2, 6.4));
      sky(0.95); hills(190, L, R, 0.6);
      const x0 = Math.max(L, 200 - half - 12), x1 = Math.min(R, 200 + half + 12), P = []; for (let x = x0; x <= x1; x += 5) P.push([x, Y(x)]);
      g.fillStyle = WET; g.fillRect(L, lv, R - L, 100); for (let n = 0; n < 7; n++) { const pts = []; for (let x = x0; x <= x1; x += 8) pts.push([x, lv + n * 10 + Math.sin(x * 0.06 + now * 1.5 + n * 2) * 1.4]); path(pts); ink(LAMP, n ? 0.35 - n * 0.035 : 1, n ? 0.8 : 1.6); }
      path(P); g.lineTo(x1, 700); g.lineTo(x0, 700); g.closePath(); fill('#241f30'); path(P); ink(CLAY, 1, 1.8);
      for (let n = 1; n < 9; n++) { path(P.map(([x, y]) => [x, y + n * 9 + n * n * 0.6])); ink(CLAY, 0.3 - n * 0.03, 0.8); }
      const k = ramp(s, 0.2, 1.6);
      for (const e of [-1, 1]) {
        const pts = [], far = Math.min(620, half + 20); for (let d = far; d >= far - (far - 4) * k; d -= 4) { const x = 200 + e * d, y = Y(x) - 2; if (y > lv) break; pts.push([x, y]); }
        path(pts); ink('110,160,220', 0.95, 4.5); path(pts); ink('236,244,255', 0.6, 1.1); for (let n = 0; n < 14; n++) { const u = (now * 0.12 + n / 14) % 1, q = pts[Math.floor(u * (pts.length - 1))]; ell(q[0], q[1] - 1, 2.6, 2); fill('rgba(236,244,255,0.95)'); }
      }
      const g1 = ramp(s, 4.6, 6.6); for (const [x, , h] of TUFTS) { const y = Y(x); if (Math.abs(x - 200) > half + 10) continue; if (y > lv - 26 && y < lv) for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h * 2.2, y - h * 3.2 * g1 * (1 - Math.abs(d) * 0.4), LEAF, 0.95 * g1, 1.2); else if (y <= lv - 26) seg(x, y - 3, x + 3, y - 4 - h * 0.9, OLD, 0.8, 0.9); }
      haze(200, lv + 14, 100, 0.35 * g1, GOLD, 1.3);
    },
    // 旧叶子落光了，新叶子长出来
    renew({ s, now, half }) {
      const H = 240; field(H, half, 0.9);
      for (const [X, z, o] of [[200, 1.12, 0], [-92, 0.95, 0.2], [496, 1, 0.35], [-330, 1.05, 0.1], [748, 0.95, 0.3]]) at(X, H + 6, 0, () => {
        if (Math.abs(X - 200) > half + 120) return; g.scale(z, z); const e = ramp(s, 5, 7.4); haze(0, -112, 110, 0.4 * e);
        for (const [a, b, c, d, w] of TREE.segs) { seg(a, b, c, d, CLAY, 1, w + 1.2); seg(a, b, c, d, '43,51,84', 1, Math.max(0.3, w - 0.8)); }
        for (const [x, y, a, u, v] of TREE.tips) {
          const t0 = 0.4 + o + u * 2.4, f = cl((s - t0) / 1.8), gy = -y - 2 + v * 14, X1 = x + Math.sin(f * 7 + v * 9) * 12 * Math.sin(f * Math.PI) + f * (v - 0.5) * 40;
          leaf(X1, y + f * f * gy, f > 0 ? a + f * (3 + v * 3) : a + Math.sin(now * 2 + v * 9) * 0.1, 13, 1, OLD, '#4a3428'); if (f < 0.4) { ell(X1 + Math.cos(a) * 6, y + f * f * gy + Math.sin(a) * 6, 1.6, 1.3); fill('#0d1530'); }
          leaf(x, y, a + (v - 0.5) * 0.7 + Math.sin(now * 1.3 + v * 9) * 0.05, 15, ramp(s, 4.1 + o + v * 1.2, 5.6 + o + v * 1.2), '176,232,190', '#2d6a5c');
        }
      });
    },
    // 只挑一只罐子，带回家
    one({ s, half }) {
      const H = 212; field(H, half); house(-290, H + 4, 1.4, 0.4); house(560, H + 4, 1.5, 0.4); bush(-130, H + 6, 1.3); bush(690, H + 6, 1.4); house(86, H + 6, 1.55, 0.55 + 0.45 * ramp(s, 4.8, 6));
      for (const [k, x, y, z] of [[1, 262, 222, 1], [2, 318, 224, 1], [4, 366, 222, 1.1], [3, 236, 256, 1], [5, 342, 258, 1], [1, 440, 262, 1], [0, 430, 232, 1.1], [2, 500, 250, 1]]) thing(k, x, y, z);
      const go = ramp(s, 0.4, 2.2), back = ramp(s, 2.9, 5.2), x = lerp(lerp(136, 262, go), 88, back), y = lerp(250, 242, back), jx = lerp(290, 118, back), jy = lerp(258, 246, back) - (back > 0 && back < 1 ? 7 : 0);
      const hold = ramp(s, 5, 6.4); haze(jx, jy - 16, 58, 1.1 * hold); jar(jx, jy, 36, 1); if (s > 2.2) seg(x + 3, y - 2, jx - 10, jy - 20, LAMP, 0.8, 1.3);
      man(x, y - hop(go, x) - hop(back, x), 1, 5.6);
    },
    // 样样都想要，哪一样也没拿到
    many({ s, now, half }) {
      const H = 128; sky(0.75); hills(H, L, R, 0.6); ground(H, 0.6); tufts(H + 12, 298, half);
      const C = [200, 196], N = 11; let px = C[0], py = C[1]; const seek = 1 - ramp(s, 4.6, 6);
      const LIST = Array.from({ length: N }, (_, n) => { const t = (n / N) * TAU + 0.25; return [n * 5 % 6, C[0] + Math.cos(t) * 160, C[1] + 8 + Math.sin(t) * 64]; });
      const turn = Math.min(s, 6) * 1.7, i = Math.floor(turn) * 5 % N, j = (Math.floor(turn) + 1) * 5 % N, u = ease(turn % 1); px += (lerp(LIST[i][1], LIST[j][1], u) - C[0]) * 0.5 * seek; py += (lerp(LIST[i][2], LIST[j][2], u) - C[1]) * 0.5 * seek;
      LIST.forEach(([, x, y], n) => { const k = ramp(s, 0.4 + n * 0.28, 1.4 + n * 0.28); if (k <= 0) return; const m = [lerp(px, x, 0.5) + Math.sin(n * 2.4 + now * 0.8) * 26, lerp(py, y, 0.5) + Math.cos(n * 1.9 + now * 0.7) * 22], pts = []; for (let q = 0; q <= 20; q++) { const t = (q / 20) * k, v = 1 - t; pts.push([v * v * px + 2 * v * t * m[0] + t * t * x, v * v * py + 2 * v * t * m[1] + t * t * (y - 12)]); } path(pts); ink(HOT, 0.75, 1.3); });
      for (const [k, x, y] of [...LIST].sort((a, b) => a[2] - b[2])) thing(k, x, y, 1);
      for (const [k, x, y] of [[0, -20, 190], [3, -70, 236], [1, 420, 186], [2, 470, 240], [4, 540, 200], [5, -140, 200], [0, 620, 236], [1, -230, 240], [3, 700, 200], [2, -310, 196]]) thing(k, x, y, 1);
      const w = ramp(s, 2.4, 5.6), pts = TANGLE.slice(0, Math.max(2, Math.floor(TANGLE.length * w))).map(([x, y], n) => [px + x * 0.95 + Math.sin(now * 1.6 + n * 0.2) * 1.5, py + y * 0.95 + Math.cos(now * 1.4 + n * 0.17) * 1.5]); if (w > 0.02) { path(pts); ink(HOT, 1, 1.5); }
      man(px, py, 1, 5.6);
    },
    // 东西转来转去，他只握着一根线；别人照着接上
    hold({ s, now, p, B, half }) {
      const H = 214; sky(0.6); haze(200, -8, 150, 0.85 + 0.05 * Math.sin(now * 1.3), GOLD, 3.4); haze(200, 0, 70, 0.4 + 0.6 * p.all, GOLD, 1.8); hills(H, L, R, 0.4); ground(H); tufts(H + 10, 298, half);
      const S = [200, 232], k = B.p.all ? 1 : ramp(s, 1.6, 4), q = 1 - p.all;
      const cord = (x, y, X, v, w) => { const pts = []; for (let n = 0; n <= 20; n++) { const t = (n / 20) * v; pts.push([lerp(x, X, t), lerp(y, -36, t)]); } if (v > 0.01) { path(pts); ink(GOLD, 0.22, w * 5); path(pts); ink(WARM, 1, w); const u = (now * 0.4 + x * 0.013) % 1; if (u < v) { const m = 1 - u; if (m < v) { ell(lerp(x, X, m), lerp(y, -36, m), w + 1, w + 1); fill(`rgba(${WARM},1)`); } } } };
      const spin = Array.from({ length: 8 }, (_, n) => { const t = (n / 8) * TAU + now * 0.42; return [n % 6, 200 + Math.cos(t) * 128, 146 + Math.sin(t) * 36, Math.sin(t)]; }).sort((a, b) => a[3] - b[3]);
      const orbit = (front) => { if (q <= 0.02) return; g.globalAlpha = q; for (const [kind, x, y, d] of spin) if (d > 0 === front) thing(kind, x, y + 12, 0.9 + d * 0.18); g.globalAlpha = 1; };
      if (q > 0.02) { ell(200, 146, 128, 36); ink(PALE, 0.3 * q, 0.9); } orbit(false); cord(...S, 200, k, 3); orbit(true);
      const near = [[142, 246], [258, 246], [92, 230], [310, 231], [48, 248], [356, 249]], far = [-20, 420, -84, 486, -150, 552, -220, 620, -290, 690, -360, 760].map((x, n) => [x, 230 + (n * 7) % 20]);
      [...near, ...far].forEach(([x, y], n) => { const t = B.p.all ? ramp(s, 0.8 + Math.min(n, 9) * 0.42, 2.2 + Math.min(n, 9) * 0.42) : 0; cord(x, y, lerp(x, 200, 0.94), t, 1.6); haze(x, y, 24, 0.5 * t); man(x, y, 1, 4.6); });
      haze(200, -30, 78, 1.3 * p.all, WARM, 1.7); sage(...S, now, 7.5);
    },
    // 左边把灯都照在自己身上，刺眼；右边照着四周
    show({ s, now, half }) {
      const H = 214; field(H, half, 0.55); const a = ramp(s, 0.4, 2.8), b = ramp(s, 2.6, 5.6);
      bush(-70, H + 4, 1.4, 0.45); bush(-250, H + 4, 1.6, 0.45); bush(520, H + 4, 1.4, 0.55); bush(700, H + 4, 1.5, 0.45);
      const M = [84, 186]; path([[42, 246], [50, 222], [118, 222], [128, 246]]); g.closePath(); fill('#2c3558'); ink(PALE, 0.9, 1.3); seg(47, 234, 122, 234, PALE, 0.35, 0.8); // 他站在土台上，把灯都围在自己脚边
      for (const [x, y, z] of [[28, 236, 1.1], [52, 214, 0.9], [74, 218, 0.8], [98, 218, 1], [120, 213, 0.9], [142, 238, 1.1]]) { haze(x, y - 8, 34, 0.9 * a, '255,240,206'); g.beginPath(); g.moveTo(x - 9 * z, y); g.quadraticCurveTo(x, y + 11 * z, x + 9 * z, y); g.closePath(); fill('#4a3b52'); ink(CLAY, 1, 1.2); g.beginPath(); g.moveTo(x - 3.4 * z, y - 1); g.quadraticCurveTo(x - 4 * z, y - 7 * z, x + Math.sin(now * 6 + x) * 1.2, y - 15 * z * (0.4 + 0.6 * a)); g.quadraticCurveTo(x + 4 * z, y - 7 * z, x + 3.4 * z, y - 1); g.closePath(); fill('#fff1c4'); }
      haze(...M, 80, 1.1 * a, '236,242,255'); haze(...M, 38, 1.4 * a, '255,255,255'); for (let n = 0; n < 22; n++) { const t = (n / 22) * TAU, r = 40 + 16 * Math.sin(now * 5 + n * 2.1); seg(M[0] + Math.cos(t) * 22, M[1] + Math.sin(t) * 22, M[0] + Math.cos(t) * r, M[1] + Math.sin(t) * r, '255,255,255', 0.75 * a, 1.2); } if (a < 0.9) man(...M, 1 - a);
      haze(288, 206, 128, 0.55 * b, GOLD, 1.15); g.globalAlpha = 0.16 + 0.84 * b; path([[262, 300], [336, 300], [312, H], [300, H]]); g.closePath(); fill('#3a3a4e'); ink(CLAY, 0.8, 1); house(346, H + 4, 1.15, b); bush(230, H + 5, 1.35); jar(334, 250, 26, 1); g.globalAlpha = 1;
      for (const [x, y] of [[238, 246], [262, 262], [352, 258]]) man(x, y, 0.3 + 0.7 * b, 4.4); sage(290, 228, now, 7);
    },
    // 左边只顾自己说，人都走开；右边先听，人都围过来
    listen({ s, now, half }) {
      const H = 176; field(H, half, 0.75); const a = ramp(s, 1, 4.6), b = ramp(s, 2.4, 5.6), M = [96, 218], S = [298, 216];
      g.save(); g.beginPath(); g.rect(L, -400, 196 - L, 1200); g.clip(); for (let n = 0; n < 8; n++) { const t = (now * 0.3 + n * 0.382) % 1; const w = n * 2.45 - 1.3, d = 17 + t * 38; ring(M[0] + Math.cos(w) * d, M[1] + Math.sin(w) * d * 0.8, 3 + t * 11, HOT, 0.95 * (1 - t) + 0.05, 2.2); } g.restore(); man(...M, 1, 5.6);
      for (const [x, y, X, Y] of [[66, 196, 16, 186], [58, 234, 12, 246], [92, 252, 66, 284], [128, 240, 186, 274]]) { const e = [lerp(x, X, a), lerp(y, Y, a)]; g.setLineDash([2, 5]); seg(x, y, ...e, LAMP, 0.6 * a, 1.2); g.setLineDash([]); man(...e, 1 - 0.55 * a, 4.4); }
      haze(...S, 74, 0.75 * b); [[258, 188], [336, 190], [250, 228], [346, 230], [272, 256], [322, 257]].forEach(([x, y], n) => {
        const X = S[0] + (x - S[0]) * lerp(1.65, 1, b), Yy = S[1] + (y - S[1]) * lerp(1.25, 1, b), d = Math.atan2(S[1] - Yy, S[0] - X), len = Math.hypot(S[0] - X, S[1] - Yy);
        for (let m = 0; m < 3; m++) { const t = (now * 0.4 + m / 3 + n * 0.17) % 1, r = 7 + t * (len - 20) * 0.8; g.beginPath(); g.arc(X, Yy, r, d - 0.42 + t * 0.2, d + 0.42 - t * 0.2); ink(LAMP, 0.95 * Math.sin(Math.PI * t), 1.5); } man(X, Yy, 1, 4.6); });
      bush(-120, H + 5, 1.2); bush(-290, H + 5, 1.4); bush(500, H + 5, 1.3); house(640, H + 5, 1.3, 0.8); sage(...S, now, 7);
    },
    // 井挖好了，他退到一边；大家来打水，每一罐里都有一点金光
    well({ s, now, half }) {
      const H = 192; field(H, half, 0.9); house(-120, H + 4, 1.3); house(350, H + 4, 1.15); house(560, H + 4, 1.4); bush(-270, H + 4, 1.4); bush(690, H + 4, 1.4); bush(60, H + 4, 1.1);
      const X = 206, Y = 242, mound = [[108, 236], [120, 224], [134, 219], [150, 226], [160, 238]]; path(mound); g.closePath(); fill('#3a2f38'); ink(CLAY, 0.9, 1.2); for (const [x, y] of [[126, 230], [138, 226], [146, 232]]) { ell(x, y, 2, 1.5); ink(CLAY, 0.7, 0.8); }
      well(X, Y, s < 2.6 ? 0 : 0.5 - 0.5 * Math.cos((s - 2.6) * 2.33), now);
      const w = ramp(s, 0.5, 2.6), sx = lerp(152, 52, w); sage(sx, 246 - hop(w, sx), now, 7);
      [[262, 248, 2, 440], [308, 244, 2.7, 470], [354, 250, 3.4, 500], [284, 276, 4, 530], [330, 276, 4.6, 560], [92, 270, 4.2, -90], [430, 246, 4, 640], [500, 250, 4.4, 720], [580, 244, 4.8, 780]].forEach(([x, y, t, from]) => { const k = ramp(s, t - 1.6, t + 0.6), px = lerp(from, x, k), lit = ramp(s, t + 0.6, t + 1.8); man(px, y - hop(k, px), 1, 4.8); haze(px + 15, y - 6, 22, 1.1 * lit); jar(px + 15, y + 8, 24, 1); if (lit > 0.02) { ell(px + 15, y - 4, 3.4 * lit, 3.4 * lit); fill(`rgba(${WARM},1)`); } });
    },
    // 左边把石头垫得越来越高，塌了；右边待在平地上，月落天亮，他还在
    tower({ s, now, half }) {
      const H = 226, d = ramp(s, 5.4, 7.6); sky(0.95 - 0.5 * d); dawn(d * 0.85); moon(lerp(150, 440, cl(s / 6.4)), 96 - Math.sin(cl(s / 6.4) * Math.PI) * 62, 1 - ramp(s, 4.8, 6)); hills(H, L, R, 0.7); ground(H); tufts(H + 10, 298, half);
      bush(-90, H + 4, 1.5); bush(-280, H + 4, 1.4); house(520, H + 4, 1.4, 1 - d); bush(700, H + 4, 1.4);
      const N = 8, f = cl((s - 4.3) / 1.1), sway = 0.5 * cl((s - 2) / 2.3) * Math.sin(now * 2.4); let top = [104, H + 8], n0 = 0;
      for (let n = 0; n < N; n++) {
        const t = 0.2 + n * 0.43, k = ramp(s, t, t + 0.4); if (k <= 0) continue; n0 = n + 1;
        const w = [58, 48, 52, 42, 46, 38, 42, 34][n], h = 19, x = 104 + sway * n * n * 0.36 + (n % 2 ? 3 : -3), y = H + 10 - n * h, e = [-0.5, 0.35, -0.9, 0.7, -0.25, 1, -0.7, 0.2][n], row = [0, 0, 0, 1, 0, 0, 1, 1][n];
        const X = lerp(x, 104 + e * 92, f), Yb = lerp(y, H + 14 + (n % 3) * 9 - row * 6, f * f) , rot = f * e * 2.2;
        at(X, Yb - h / 2 - (1 - k) * 14, n ? rot : 0, () => { g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 5); fill('#2b3657'); g.globalAlpha = k; ink(LAMP, 1, 1.5); seg(-w * 0.3, -h * 0.15, -w * 0.08, h * 0.2, PALE, 0.6, 0.9); seg(w * 0.12, -h * 0.25, w * 0.28, h * 0.1, PALE, 0.5, 0.9); g.globalAlpha = 1; });
        if (k > 0.5) top = [x, y - h];
      }
      const mx = lerp(top[0], 176, f), my = lerp(top[1] - 7, 266, f * f); haze(mx, my, 34, 0.75 * (1 - f) * cl(n0 / 4), HOT); man(mx, my, 1 - 0.15 * f, 6);
      if (f > 0 && f < 1) for (let n = 0; n < 12; n++) { const t = n * 2.4; ell(104 + Math.cos(t) * f * 90, H + 6 - Math.abs(Math.sin(t)) * 44 * Math.sin(f * Math.PI), 3, 2.2); fill(`rgba(${PALE},${1 - f})`); }
      sage(300, H + 14, now, 7.5); haze(300, H + 14, 80, 0.35 * d);
    },
    // 两边拉紧一根绳子；他没有去抓
    tug({ s, now, half }) {
      const H = 178; field(H, half, 0.8); bush(-110, H + 4, 1.4); house(-280, H + 4, 1.4); bush(520, H + 4, 1.4); house(690, H + 4, 1.4);
      const k = ramp(s, 1.3, 2.8), pull = Math.sin(now * 1.5) * 14 * k, y = 214, pts = []; for (let n = 0; n <= 40; n++) { const v = n / 40; pts.push([lerp(lerp(60, 22, k), lerp(236, 270, k), v) + pull, y + Math.sin(v * Math.PI) * 42 * (1 - k) + Math.sin(v * 40 + now * 26) * 0.9 * k]); } rope(pts);
      const m = pts[20]; path([[m[0] - 5, m[1]], [m[0] + 5, m[1]], [m[0] + 3, m[1] + 18], [m[0] - 3, m[1] + 18]]); g.closePath(); fill('#a34f3a'); ink(HOT, 1, 1); seg(146, 236, 146, 250, PALE, 0.8, 2);
      for (const [v, e] of [[0.03, -1], [0.14, -1], [0.25, -1], [0.75, 1], [0.86, 1], [0.97, 1]]) { const q = pts[Math.round(v * 40)], x = q[0] + e * 3 * Math.abs(Math.sin(now * 3 + v * 9)) * k; haze(x, q[1], 26, 0.5 * k, HOT); man(x, q[1] - 1, 1, 7); for (const d of [-4, 4]) seg(x + d * 0.4, q[1] + 6, x - e * 7 + d, q[1] + 20, LAMP, 0.5 * k, 1); }
      sage(346, 236, now, 9);
    },
    // 绳子抛过来，他不抓；另一头没有人，绳子软在地上
    slack({ s, now, half }) {
      const H = 178; field(H, half, 0.8); bush(-110, H + 4, 1.4); house(-280, H + 4, 1.4); bush(520, H + 4, 1.4); house(690, H + 4, 1.4);
      const fly = ramp(s, 0.6, 2.4), drop = ramp(s, 2.1, 3.2), drag = ramp(s, 4.2, 6.6), A = [lerp(76, 52, drag), 220], E = [lerp(lerp(96, 298, fly), 236, drag), lerp(220 - Math.sin(fly * Math.PI) * 60, 238, drop)], pts = [];
      for (let n = 0; n <= 50; n++) { const v = n / 50, air = Math.sin(v * Math.PI) * 52 * fly * (1 - drop), limp = drop * Math.min(1, v * 5); pts.push([lerp(A[0], E[0], v) + Math.sin(v * 19) * 6 * limp, lerp(A[1], E[1], v) - air + limp * (Math.sin(v * 25 + 1) * 8 + (1 - v) * 14 * Math.min(1, v * 5))]); } rope(pts); const q = pts.at(-1); ring(q[0], q[1], 4, CLAY, 1, 2.4);
      const tug = drag > 0 && drag < 1 ? Math.sin(now * 9) * 2 : 0; haze(A[0], A[1], 28, 0.55 * (1 - ramp(s, 6.4, 7.8)), HOT); man(A[0] + tug, A[1], 1, 7);
      for (const [x, y] of [[14, 200], [30, 246], [108, 196], [-40, 226]]) man(x, y, 0.75, 4.4);
      sage(326, 226, now, 9); haze(326, 226, 80, 0.35 * ramp(s, 5, 7.5));
    },
    // 河、鸟、人，从四面八方到最低处的金光这里来
    home({ s, now, half }) {
      const H = 122, C = [200, 204]; sky(0.95); hills(H, L, R, 1); ground(H, 0.6); tufts(H + 14, 298, half, 0.3); const f = ramp(s, 2.6, 6.4);
      const RIV = [[[-60, H], [30, 140], [70, 168], [140, 186], [180, 200]], [[128, H], [152, 140], [138, 160], [176, 182], [192, 200]], [[262, H], [240, 142], [262, 162], [226, 182], [208, 200]], [[470, H], [372, 142], [330, 170], [262, 186], [220, 200]], [[-420, 210], [-200, 236], [-20, 222], [90, 236], [170, 212]], [[820, 206], [610, 232], [430, 222], [310, 238], [232, 212]]];
      RIV.forEach((P, n) => { const pts = flow(P, ramp(s, 0.2 + n * 0.12, 3.2 + n * 0.12)); for (let m = 1; m < pts.length; m++) { const w = lerp(0.6, 11, cl((pts[m][1] - H) / 80)); seg(...pts[m - 1], ...pts[m], LAMP, 0.9, w + Math.min(2, w * 0.6)); } for (let m = 1; m < pts.length; m++) { const w = lerp(0.6, 11, cl((pts[m][1] - H) / 80)); seg(...pts[m - 1], ...pts[m], '63,107,166', 1, w); } for (let m = 0; m < 7; m++) { const i = Math.floor(((now * 0.1 + m / 7) % 1) * (pts.length - 5)), e = m % 2 ? 1 : -1; if (i >= 0 && pts[i + 4]) { const o = 3.4 * e * cl((pts[i][1] - H) / 80); path([0, 1, 2, 3, 4].map((d) => [pts[i + d][0], pts[i + d][1] + o])); ink(LAMP, 0.5, 0.9); } } }); // 贴着岸的细水纹
      const r = lerp(0.45, 1, f); g.beginPath(); for (let n = 0; n <= 48; n++) { const t = (n / 48) * TAU, w = r * (1 + 0.13 * Math.sin(t * 2 + 0.6) + 0.09 * Math.sin(t * 3 + 2.2) + 0.05 * Math.sin(t * 5)); g.lineTo(C[0] + Math.cos(t) * 82 * w, C[1] + 2 + Math.sin(t) * 31 * w); } g.closePath(); fill(WET); ink(LAMP, 1, 1.6); for (const [x, y, w] of [[-48, -8, 26], [-20, 12, 34], [22, -12, 24], [-56, 6, 16], [34, 2, 20]]) seg(C[0] + x * r + Math.sin(now + y) * 2, C[1] + y * r, C[0] + (x + w) * r + Math.sin(now + y) * 2, C[1] + y * r, LAMP, 0.55, 1);
      haze(C[0] + 30, C[1] + 14, 78, 0.6 + 0.3 * f, GOLD, 1.2);
      [[96, 196, -80, 176], [112, 224, -40, 262], [150, 242, 70, 292], [206, 248, 214, 310], [256, 240, 340, 296], [294, 220, 450, 262], [306, 194, 480, 178], [20, 206, -190, 190], [-50, 252, -260, 262], [386, 206, 590, 190], [450, 254, 660, 262], [-130, 214, -330, 210], [540, 216, 760, 212]].forEach(([x, y, X, Yy], n) => { const k = ramp(s, 1 + (n % 5) * 0.35, 5 + (n % 5) * 0.45), px = lerp(X, x, k), py = lerp(Yy, y, k); haze(px, py, 20, 0.45 * k); man(px, py - hop(k, px), 1, 4.6); });
      [[128, 76, -120, 20, 1], [92, 104, -170, 60, 1], [164, 46, -60, -30, 1], [278, 70, 520, 10, -1], [316, 98, 580, 56, -1], [-60, 66, -330, 20, 1], [470, 60, 740, 16, -1]].forEach(([x, y, X, Yy, d], n) => { const k = ramp(s, 0.8 + (n % 3) * 0.5, 5.6 + (n % 3) * 0.5); bird(lerp(X, x, k) + Math.sin(now * 0.7 + n) * 4, lerp(Yy, y, k) + Math.sin(now * 1.1 + n * 2) * 4, 0.68, now * 5 + n * 1.7, d); });
      sage(C[0] + 30, C[1] + 14, now, 8.5);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
