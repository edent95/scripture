// 《创世记》第 1 章故事版的画面：六天。上帝不画样子，只用没有轮廓的金光；人 = 金色光点（照着他的形象造的，所以同一种颜色）。
// 次序照经文：第一天有光但没有太阳；星星、太阳、月亮到第四天才出现，在那之前的天是空的；第三天才有草木。
// 天照古人的想法画：一只倒扣的碗，顶的上面也有水。经文没说光从哪里来，所以第一天的光没有圆面。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FRUIT, LEAF, props } from './genesis-kit.js';

export const BEATS = [
  { at: '创造了天和地', set: 'first', dur: 6, p: { plan: 1 } },
  { at: '到处是很深的水', set: 'first', dur: 5.5, p: { plan: 0, deep: 1 } },
  { at: '在水面上盘旋', set: 'first', dur: 6, p: { deep: 0.75, hover: 1 } },
  { at: '「要有光。」', set: 'first', dur: 6, p: { deep: 0, hover: 0, lum: 1 } },
  { at: '把光和黑暗分开', set: 'first', dur: 6, p: { lum: 1, part: 1 } },
  { at: '把光叫作「白天」', set: 'turn', dur: 8, p: {} },
  { at: '要有一层穹苍', set: 'world', dur: 6, p: { vault: 0.42, day: 0.6 } },
  { at: '上帝就造了穹苍', set: 'world', dur: 6, p: { vault: 1, day: 0.8 } },
  { at: '要聚到一处', set: 'world', dur: 7, p: { vault: 1, day: 0.8, land: 1 } },
  { at: '地就长出了结种子的草', set: 'green', dur: 7, p: { grow: 1 } },
  { at: '果子里有自己的种子', set: 'seed', dur: 8, p: {} },
  { at: '头三天分好了地方', set: 'six', dur: 7, p: { top: 1 } },
  { at: '要有发光的东西', set: 'lamps', dur: 6.5, p: { vault: 1, day: 0.3, land: 1, green: 1, lamps: 1 } },
  { at: '管白天', set: 'sky', dur: 6, p: { day: 1 } },
  { at: '管夜晚', set: 'sky', dur: 7, p: { day: 0, night: 1 } },
  { at: '用来定节期', set: 'month', dur: 8, p: {} },
  { at: '水里要涌出成群的活物', set: 'sea', dur: 7, p: { fish: 0.5, birds: 0.35 } },
  { at: '大海兽', set: 'monster', dur: 7, p: {} },
  { at: '各种有翅膀的鸟', set: 'wings', dur: 6.5, p: {} },
  { at: '多生多养，住满海里的水', set: 'sea', dur: 8, p: { fish: 1, birds: 1 } },
  { at: '地要生出各种活物来', set: 'beasts', dur: 6, p: { out: 0.55 } },
  { at: '有野兽，有牲畜', set: 'beasts', dur: 6, p: { out: 1 } },
  { at: '贴着地面爬', set: 'creep', dur: 6.5, p: {} },
  { at: '照着我们的形象、按着', set: 'image', dur: 6.5, p: { come: 0.4 } },
  { at: '有男有女', set: 'image', dur: 6.5, p: { come: 1, two: 1, zoom: 1.7, zx: 200, zy: 196 } },
  { at: '住满这地', set: 'spread', dur: 8, p: {} },
  { at: '他要他们管', set: 'rule', dur: 7, p: { on: 1 } },
  { at: '都给了人作食物', set: 'food', dur: 7, p: { on: 1 } },
  { at: '吃的是青草绿叶', set: 'graze', dur: 7, p: { on: 1 } },
  { at: '都非常好', set: 'whole', dur: 7, p: { vault: 1, day: 1, land: 1, green: 1, split: 1, life: 1, good: 1 } },
  { at: '这是第六天', set: 'six', dur: 7, p: { top: 1, low: 1 } },
];
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = {
  first: { plan: 0, deep: 0, hover: 0, lum: 0, part: 0 }, turn: { x: 0 }, world: { vault: 0, day: 0.6, land: 0, green: 0, lamps: 0, split: 0, life: 0, good: 0 },
  lamps: { vault: 1, day: 0.8, land: 1, green: 1, lamps: 0, split: 0, life: 0, good: 0 }, whole: { vault: 1, day: 0.5, land: 1, green: 1, lamps: 0, split: 0, life: 0, good: 0 },
  green: { grow: 0 }, seed: { x: 0 }, six: { top: 0, low: 0 }, sky: { day: 0.15, night: 0 }, month: { x: 0 }, sea: { fish: 0, birds: 0 }, monster: { x: 0 }, wings: { x: 0 },
  beasts: { out: 0 }, creep: { x: 0 }, image: { come: 0, two: 0, ...FULL }, spread: { x: 0 }, rule: { on: 0 }, food: { on: 0 }, graze: { on: 0 },
};

// ── 世界的剖面：碗一样的天，底下是海和地 ──
const CX = 200, BASE = 208, RX = 182, RY = 184;
const COAST = (x) => { if (x < 172) return BASE + 9 + (172 - x) * 1.05 + 3 * Math.sin(x * 0.12); if (x > 352) return lerp(COAST(352), BASE + 10, ease((x - 352) / 20)) + Math.max(0, x - 366) * 1.5; const k = ease((x - 172) / 56); return BASE + 9 - k * (17 + 10 * Math.sin((x - 172) * 0.021) + 26 * Math.exp(-(((x - 318) / 34) ** 2)) + 5 * Math.sin(x * 0.09) * k); };
// 顶上的水纹：像水流绕过半圆，贴着顶的弯得多，远处慢慢变平。只在碗升高的时候重算
let flowAt = -1, flowPts = [];
const currents = (v) => {
  if (Math.abs(v - flowAt) < 1e-4) return flowPts;
  const k = Math.max(0.02, v), r = RY + 9; flowAt = v;
  flowPts = Array.from({ length: 30 }, (_, n) => { const h = ((1 - n / 29.5) * (BASE + 128)) / k, out = []; for (let x = L; x <= R; x += 6) { const X = x - CX; let a = Math.sqrt(Math.max(0, r * r - X * X)), b = h + r + 1; for (let m = 0; m < 18; m++) { const y = (a + b) / 2; if (y * (1 - (r * r) / (X * X + y * y)) < h) a = y; else b = y; } out.push(k * (a + b) / 2); } return out; });
  return flowPts;
};
const WOOD = [[212, 'grass', 0.5], [226, 'round', 0.5], [242, 'wheat', 0.5], [256, 'palm', 0.52], [272, 'round', 0.62], [288, 'grass', 0.6], [300, 'fruit', 0.52], [336, 'round', 0.46], [350, 'grass', 0.5]];
const SCHOOL = (() => { const q = seeded(515), out = []; for (let n = 0; n < 4000 && out.length < 120; n++) { const x = L + q() * (R - L), y = 132 + q() * 140, k = 0.5 + q() * 0.45; if (out.some((o) => Math.hypot(o.x - x, (o.y - y) * 1.9) < 43)) continue; out.push({ x, y, k, kind: Math.floor(q() * 6), d: q() < 0.5 ? -1 : 1, on: q(), t: q() * 9 }); } return out; })();
const FLOCK = (() => { const q = seeded(98), out = []; for (let n = 0; n < 3000 && out.length < 46; n++) { const x = L + q() * (R - L), y = -34 + q() * 116; if (out.some((o) => Math.hypot(o.x - x, (o.y - y) * 1.6) < 42)) continue; out.push({ x, y, k: 0.6 + q() * 0.4, on: q(), t: q() * 9 }); } return out; })();
// 人住满地：从中间往外一站接一站
const HOMES = (() => { const q = seeded(2718), out = [{ x: 192, u: 0.55, from: -1, d: 0 }, { x: 208, u: 0.55, from: -1, d: 0 }]; for (let n = 0; n < 6000 && out.length < 92; n++) { const u = q(), x = 200 + (q() - 0.5) * lerp(900, 760, u); if (Math.abs(x - 200) < 40 && Math.abs(u - 0.55) < 0.17) continue; if (out.some((o) => Math.hypot(o.x - x, (o.u - u) * 160) < 25)) continue; out.push({ x, u }); } const dist = (a, b) => Math.hypot(a.x - b.x, (a.u - b.u) * 160); const home = out[0]; out.sort((a, b) => dist(a, home) - dist(b, home)); out.forEach((o, i) => { if (o.from === -1) return; let best = 0; for (let j = 1; j < i; j++) if (dist(out[j], o) < dist(out[best], o)) best = j; o.from = best; o.d = dist(o, home); }); return out; })();

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky, water } = K;
  const { air, beetle, bird, deer, eagle, fish, garden, ground, haze, jelly, land, lion, lizard, ox, person, plant, pool, shape, sheep, slim, snake, stork, sun } = props(K);
  const veil = (c, a) => { if (a <= 0.01) return; g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(L - 300, -500, R - L + 600, 1300); };
  const see = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const flip = (x, d, f) => { g.save(); g.translate(x, 0); g.scale(d, 1); f(); g.restore(); };
  const swim = (o, x, y, now, k = 1) => flip(x, o.d, () => { if (o.kind < 2) fish(0, y, o.k * 0.72 * k, now + o.t); else if (o.kind < 5) slim(0, y, o.k * (o.kind === 4 ? 1.3 : 0.95) * k, now + o.t, o.kind === 3 ? '180,226,210' : LAMP); else jelly(0, y, o.k * 0.85 * k, now + o.t); });
  /** 没有圆面的光：一团亮，往外的光线 */
  const glow = (x, y, k, now, r = 230) => { if (k <= 0.01) return; haze(x, y, r * 2.3 * k, r * 1.7 * k, 1.5 * k); haze(x, y, r * 0.7 * k, r * 0.6 * k, 1.5 * k, '255,240,204'); for (let n = 0; n < 48; n++) { const t = (n / 48) * TAU + 0.03, a = 26 + 8 * Math.sin(now * 1.1 + n * 2.1), b = (n % 2 ? 0.62 : 1) * r * k * (0.92 + 0.08 * Math.sin(now * 0.8 + n)); if (b > a) for (let m = 0; m < 5; m++) seg(x + Math.cos(t) * lerp(a, b, m / 5), y + Math.sin(t) * lerp(a, b, m / 5), x + Math.cos(t) * lerp(a, b, (m + 1) / 5), y + Math.sin(t) * lerp(a, b, (m + 1) / 5), '255,232,176', (0.5 - m * 0.105) * k, 0.9); } };
  /** 月亮的样子：f 从 0 新月，0.5 满月，到 1 又看不见 */
  const phase = (x, y, r, f, a = 1) => { ell(x, y, r, r); fill('#141f3b'); ink(PALE, 0.55 * a, 0.9); const w = Math.cos(f * TAU), d = f < 0.5 ? 1 : -1; if (f < 0.02 || f > 0.98) return; g.beginPath(); for (let n = 0; n <= 20; n++) { const t = -Math.PI / 2 + (n / 20) * Math.PI; g.lineTo(x + d * Math.cos(t) * r, y + Math.sin(t) * r); } for (let n = 20; n >= 0; n--) { const t = -Math.PI / 2 + (n / 20) * Math.PI; g.lineTo(x + d * w * Math.cos(t) * r, y + Math.sin(t) * r); } g.closePath(); fill(`rgba(240,220,166,${a})`); };

  /** 整个世界的剖面，见上面的 CX、RX */
  const world = ({ s = 9, now, p, waves = true }) => {
    const v = p.vault;
    g.fillStyle = '#14264a'; g.fillRect(L - 300, -500, R - L + 600, 1300); { const q = g.createLinearGradient(0, -90, 0, 210); q.addColorStop(0, 'rgba(9,16,36,0.75)'); q.addColorStop(1, 'rgba(9,16,36,0)'); g.fillStyle = q; g.fillRect(L - 300, -500, R - L + 600, 760); }
    // 顶上面的水：一道道水纹被碗顶开
    const flow = waves && currents(v);
    if (waves) for (let n = 0; n < 30; n++) { const pts = []; for (let x = L; x <= R; x += 6) { const y = BASE - flow[n][(x - L) / 6]; pts.push([x, y + Math.sin(x * 0.05 + now * 0.9 + n * 1.3) * 1.3]); } path(pts); ink(LAMP, 0.42, 0.8); }
    // 碗里面的天
    if (v > 0.01) {
      g.save(); g.beginPath(); g.ellipse(CX, BASE, RX, RY * v, 0, Math.PI, TAU); g.closePath(); g.clip();
      air(p.day, 210);
      if (p.split > 0.01) { const q = g.createLinearGradient(170, 0, 250, 0); q.addColorStop(0, 'rgba(9,15,34,0)'); q.addColorStop(1, `rgba(9,15,34,${0.93 * p.split})`); g.fillStyle = q; g.fillRect(0, 0, 400, 260); }
      if (p.lamps > 0.01) { // 一盏盏光安到顶上，光落到地上
        const q = seeded(29); haze(CX, BASE, 200, 70, 1.1 * p.lamps); for (let n = 0; n < 26; n++) { const t = Math.PI * (1.07 + 0.86 * ((n + q() * 0.7) / 26)), m = 0.74 + q() * 0.2, k = cl(p.lamps * 2.4 - q() * 1.4), x = CX + Math.cos(t) * RX * m, y = BASE + Math.sin(t) * RY * m; if (k > 0) light(x, y, (n % 5 === 2 ? 4.2 : 1.6 + q()) * k, n % 3 ? LAMP : GOLD, k); }
        for (let n = 0; n < 11; n++) { const t = Math.PI * (1.12 + n * 0.076), x = CX + Math.cos(t) * RX * 0.66, y = BASE + Math.sin(t) * RY * 0.66; for (let m = 0; m < 4; m++) { const a = m / 4 + ((now * 0.12) % 0.25), b = a + 0.1; if (b < 0.95) seg(lerp(x, CX + (x - CX) * 0.8, a), lerp(y, BASE - 8, a), lerp(x, CX + (x - CX) * 0.8, b), lerp(y, BASE - 8, b), '255,232,176', 0.6 * p.lamps * Math.sin(Math.PI * a), 1); } }
      }
      if (p.split > 0.01) see(p.split, () => { sun(104, 112, 13, now); const q = seeded(12); for (let n = 0; n < 34; n++) { const x = 222 + q() * 150, y = 32 + q() * 110; if (Math.hypot(x - 296, y - 88) < 26) continue; ell(x, y, 0.7 + q() * 0.7, 0.7 + q() * 0.7); fill(`rgba(${LAMP},${0.6 + 0.35 * Math.sin(now * 1.4 + n)})`); } at(296, 88, 0, () => { g.scale(0.8, 0.8); moon(0, 0, 1); }); });
      if (p.life > 0.01) see(p.life, () => { for (const [x, y, k] of [[74, 146, 0.62], [118, 162, 0.55], [150, 138, 0.68], [178, 112, 0.6], [212, 140, 0.5]]) bird(x + Math.sin(now * 0.5 + x) * 5, y, k, now * 5 + x); });
      g.restore();
    }
    // 底下的水
    { const q = g.createLinearGradient(0, BASE, 0, 330); q.addColorStop(0, '#24457a'); q.addColorStop(1, '#12203f'); g.fillStyle = q; g.fillRect(L - 300, BASE, R - L + 600, 700); }
    for (let n = 0; n < 9; n++) { const pts = []; for (let x = L; x <= R; x += 7) pts.push([x, BASE + 1 + n * 11 + Math.sin(x * 0.05 + now * 0.9 + n * 1.6) * 1.3]); path(pts); ink(LAMP, n ? 0.4 - n * 0.025 : 0.95, n ? 0.8 : 1.4); }
    if (p.land > 0.01) {
      // 水往一处流，干的地升上来
      const up = (x) => COAST(x) + (1 - p.land) * 82;
      land(up, 60, 460, '#3a3430', '232,206,160');
      if (p.land < 0.98) for (let n = 0; n < 16; n++) { const x = 175 - ((now * 34 + n * 41) % 180), y = BASE + 7 + (n % 7) * 9; if (x > 6 && x + 26 < 172 - (y - BASE) + (1 - p.land) * 60) seg(x, y, x + 24, y, '232,240,255', 0.95 * Math.sin(Math.PI * cl((x - 6) / 160)), 1.6); }
      if (p.green > 0.01) WOOD.forEach(([x, kind, k], n) => plant(kind, x, up(x) + 1, k * ease(p.green * 1.8 - n * 0.08), now, n));
      if (p.life > 0.01) see(p.life, () => { deer(322, COAST(322) + 1, 0.3, 0.6); ox(278, COAST(278) + 13, 0.27, 0.8); sheep(306, COAST(306) + 12, 0.36, 0); for (const [x, y, d, k] of [[62, 234, 1, 0.42], [112, 246, -1, 0.5], [70, 264, 1, 0.36], [34, 252, 1, 0.42]]) flip(x + Math.sin(now * 0.6 + x) * 4, d, () => (x === 112 ? slim(0, y, 0.75, now) : fish(0, y, k, now + x))); for (const x of [238, 250]) light(x, COAST(x) + 6, 3.4, GOLD, 1); });
    }
    // 穹苍：一层硬顶，有厚度，有一块块接缝
    if (v > 0.03) { for (const [m, a, w] of [[0, 1, 2], [7, 0.9, 1.2]]) { g.beginPath(); g.ellipse(CX, BASE, RX + m, (RY + m) * v, 0, Math.PI, TAU); ink(GOLD, a, w); } for (let n = 1; n < 40; n++) { const t = Math.PI + (n / 40) * Math.PI; seg(CX + Math.cos(t) * RX, BASE + Math.sin(t) * RY * v, CX + Math.cos(t) * (RX + 7), BASE + Math.sin(t) * (RY + 7) * v, GOLD, 0.7, 0.8); } }
    if (p.good > 0.01) for (let n = 0; n < 5; n++) { g.beginPath(); g.ellipse(CX, BASE, RX + 15 + n * 10 + Math.sin(now + n) * 2, RY + 15 + n * 10 + Math.sin(now + n) * 2, 0, Math.PI, TAU); ink(GOLD, p.good * (0.75 - n * 0.14), 1.2); }
  };

  /** 地平线上的风景：左边海、右边陆地（草木已经长出来） */
  const shoreX = (u) => 150 - 60 * u + 12 * Math.sin(u * 7);
  const shore = (now, y0, day, skip) => {
    ground(y0, day > 0.5 ? '#26364f' : '#16233f'); g.save(); g.beginPath(); g.moveTo(L - 300, y0); for (let u = 0; u <= 1.001; u += 0.05) g.lineTo(shoreX(u), y0 + 120 * u); g.lineTo(L - 300, y0 + 120); g.closePath(); g.clip(); pool(y0, now, '#24457a'); g.restore();
    for (const d of [0, 5]) { const pts = []; for (let u = 0; u <= 1.001; u += 0.05) pts.push([shoreX(u) - d - Math.sin(now * 0.8) * d * 0.4, y0 + 120 * u]); path(pts); ink(LAMP, d ? 0.5 : 0.95, d ? 0.8 : 1.4); }
    garden(y0, 105, 1, now, (x, u) => x < shoreX(u) + 14 || skip?.(x, u));
  };
  /** 一条由近到远的光带连着两点 */
  const thread = (x0, y0, x1, y1, k, sag = -20) => { if (k <= 0.01) return; const pts = []; for (let n = 0; n <= 20 * k; n++) { const t = n / 20; pts.push([lerp(x0, x1, t), lerp(y0, y1, t) + Math.sin(Math.PI * t) * sag]); } if (pts.length > 1) { path(pts); ink(GOLD, 0.8, 1.2); } };

  // ── 六格小图：上排分好地方，下排放进东西 ──
  const W = 114, H = 104, col = (n) => 21 + n * 122;
  const mini = [
    (now) => { g.fillStyle = '#c9b183'; g.fillRect(0, 0, W / 2, H); g.fillStyle = '#0a1022'; g.fillRect(W / 2, 0, W / 2, H); haze(W * 0.25, H * 0.5, 52, 62, 1.6, '255,240,204'); seg(W / 2, 0, W / 2, H, GOLD, 1, 1.4); for (let n = 0; n < 7; n++) seg(W / 2 + 6, 12 + n * 14, W - 5, 12 + n * 14, PALE, 0.25, 0.7); },
    (now) => { g.fillStyle = '#1b3460'; g.fillRect(0, 0, W, H); for (let n = 0; n < 9; n++) { const pts = []; for (let x = 0; x <= W; x += 4) pts.push([x, 5 + n * 6 + Math.sin(x * 0.15 + now + n) * 1.2]); path(pts); ink(LAMP, 0.6, 0.8); } g.beginPath(); g.ellipse(W / 2, 80, 48, 58, 0, Math.PI, TAU); g.closePath(); fill('#5b7096'); ink(GOLD, 1, 2); g.fillStyle = '#24457a'; g.fillRect(0, 80, W, 30); for (let n = 0; n < 4; n++) seg(0, 80 + n * 7, W, 80 + n * 7, LAMP, n ? 0.45 : 1, n ? 0.8 : 1.3); },
    (now) => { g.fillStyle = '#4a6088'; g.fillRect(0, 0, W, H); g.fillStyle = '#24457a'; g.fillRect(0, 68, W, 40); for (let n = 0; n < 5; n++) seg(0, 68 + n * 8, W, 68 + n * 8, LAMP, n ? 0.45 : 1, n ? 0.8 : 1.3); land((x) => (x < 40 ? 77 + (40 - x) * 1.3 : 76 - 20 * ease((x - 40) / 28) - 4 * Math.sin(x * 0.08)), 4, W + 4, '#3a3430', '232,206,160'); },
  ];
  const plus = [
    (now) => { mini[0](now); sun(W * 0.25, H * 0.46, 11, now); at(W * 0.75, H * 0.4, 0, () => { g.scale(0.72, 0.72); moon(0, 0, 1); }); for (const [x, y] of [[66, 14], [100, 18], [104, 66], [70, 74], [88, 84], [64, 52], [108, 40]]) { ell(x, y, 1.4, 1.4); fill(`rgba(${LAMP},1)`); } },
    (now) => { mini[1](now); bird(44, 46, 0.62, now * 5); bird(70, 58, 0.62, now * 5 + 2); bird(62, 36, 0.5, now * 5 + 4); fish(30, 93, 0.42, now); slim(62, 95, 0.7, now); flip(92, -1, () => fish(0, 92, 0.42, now + 2)); },
    (now) => { mini[2](now); deer(78, 82, 0.38, 0.6); sheep(64, 99, 0.44, 0); for (const x of [90, 101]) light(x, 90, 3.2, GOLD, 1); },
  ];
  for (const n of [2]) { const base = mini[n]; mini[n] = (now) => { base(now); plant('fruit', 94, 56, 0.66, now); plant('palm', 58, 64, 0.62, now, 2); plant('wheat', 76, 60, 0.6, now, 3); plant('grass', 106, 66, 0.55, now, 1); }; }

  return {
    first({ s, now, p }) {
      const H0 = 176; air(0.02 + 0.93 * p.lum, 200);
      water(0, 9, 0.035, H0); veil('4,7,16', 0.16 * p.deep);
      if (p.lum > 0.01) { const x = lerp(200, 84, p.part), y = 104; glow(x, y, p.lum, now, 230); for (let n = 0; n < 13; n++) { const w = (10 + n * 5) * (0.75 + 0.25 * Math.sin(now * 1.4 + n * 1.9)) * p.lum; seg(x - w, H0 + 5 + n * 8.6, x + w, H0 + 5 + n * 8.6, '255,232,176', 0.75 - n * 0.045, 1.3); } }
      // 黑暗：压在水面上的一层层暗纹
      if (p.deep > 0.01) for (let n = 0; n < 15; n++) { const y = H0 - 12 - n * (11 + n * 0.5), pts = []; for (let x = L; x <= R; x += 10) pts.push([x, y + Math.sin(x * 0.014 + now * 0.35 + n * 0.8) * 7 + Math.sin(x * 0.04 - now * 0.2 + n) * 2]); path(pts); ink('112,134,196', Math.min(1, p.deep * 1.8) * (0.62 - n * 0.034), 1.2); }
      if (p.part > 0.01) { // 右边是黑暗，左边是光
        const e = lerp(860, 206, p.part), q = g.createLinearGradient(e - 26, 0, e + 26, 0); q.addColorStop(0, 'rgba(5,8,19,0)'); q.addColorStop(1, 'rgba(5,8,19,0.95)'); g.fillStyle = q; g.fillRect(e - 26, -500, 1500, 1300);
        for (let n = 0; n < 3; n++) { const pts = []; for (let y = -120; y <= 310; y += 8) pts.push([e - 8 + n * 7 + Math.sin(y * 0.03 + now * 0.8 + n) * 3, y]); path(pts); ink(GOLD, 0.9 - n * 0.28, 1.4 - n * 0.3); }
        for (let n = 0; n < 8; n++) { const pts = []; for (let x = e + 40; x <= R; x += 10) pts.push([x, H0 + n * 13 + Math.sin(x * 0.03 + now * 0.6 + n) * 1.6]); if (pts.length > 1) { path(pts); ink(PALE, 0.34 * p.part * (1 - n * 0.07), 0.8); } }
      }
      if (p.hover > 0.01) see(p.hover, () => { // 灵（也是风、气息）：在水面上一圈圈回旋的气流，没有形体
        haze(200, 100, 190, 74, 0.75);
        for (let n = 0; n < 15; n++) { const rx = 26 + n * 10, ry = 7 + n * 2.7, t0 = now * (0.9 - n * 0.02) + n * 2.45, pts = []; for (let q = 0; q <= 1.001; q += 0.04) { const t = t0 + q * 3.5; pts.push([200 + Math.cos(t) * rx * (1 + 0.06 * Math.sin(t * 2)), 106 - n * 1.6 + Math.sin(t) * ry]); } path(pts); ink(n % 3 ? '255,226,158' : LAMP, 0.85 - n * 0.035, n % 2 ? 1 : 1.7); }
        for (let n = 0; n < 5; n++) { const k = (now * 0.16 + n / 5) % 1; ell(200, H0 + 24, 20 + k * 180, 3 + k * 20); ink(GOLD, 0.6 * (1 - k), 1); }
      });
      if (p.plan > 0.01) see(p.plan, () => { // 上面是天，下面是地：先只有两样东西的轮廓
        const k = ramp(s, 0.3, 2.6), m = ramp(s, 1.6, 4.4); g.fillStyle = '#060a18'; g.fillRect(L - 300, -500, R - L + 600, 1300); haze(200, 176, 330, 60, 0.5 * k, LAMP);
        seg(200 - 640 * k, 176, 200 + 640 * k, 176, LAMP, 1, 1.8);
        for (let n = 0; n < 7; n++) { const t = Math.PI / 2 * cl(m * 1.4 - n * 0.06); if (t <= 0) continue; g.beginPath(); g.ellipse(200, 176, 60 + n * 24, 48 + n * 19.5, 0, Math.PI * 1.5 - t, Math.PI * 1.5 + t); ink(LAMP, 0.3 + n * 0.1, 0.9 + n * 0.1); }
        see(m, () => land((x) => 170 - m * (12 + 10 * Math.sin(x * 0.017 + 0.6) + 5 * Math.sin(x * 0.043)), L, R, '#3a3430', '232,206,160'));
      });
    },
    turn({ s, now }) {
      // 光从左边沉下去，全黑，再从右边亮起来：有晚上，有早晨。没有太阳，只有光
      const H0 = 176, a = 1 - ramp(s, 0.6, 3.2), b = ramp(s, 4.4, 7.8), day = Math.max(a, b * 0.62); air(day * 0.95, 200);
      const low = (x, y, k, warm) => { if (k <= 0.01) return; haze(x, y, 330 * k + 60, 200 * k + 30, 1.5 * k, warm > 0.4 ? '240,160,96' : '255,226,158'); glow(x, y, 0.95 * k, now, 230); };
      low(lerp(20, 84, a), lerp(196, 104, a), Math.sqrt(a), 1 - a); low(338, lerp(200, 156, b), b, 1 - b);
      water(0, 9, 0.035, H0); veil('4,7,16', 0.45 * (1 - day));
      if (b > 0.01) { const q = g.createLinearGradient(-40, 0, 250, 0); q.addColorStop(0, `rgba(5,8,19,${0.85 * b})`); q.addColorStop(1, 'rgba(5,8,19,0)'); g.fillStyle = q; g.fillRect(L - 300, -500, 550 - L, 1300); }
      for (const [x, k] of [[84, a], [338, b]]) for (let n = 0; n < 12; n++) { const w = (10 + n * 4.5) * (0.75 + 0.25 * Math.sin(now * 1.4 + n * 1.9)) * k; if (w > 1) seg(x - w, H0 + 5 + n * 8.8, x + w, H0 + 5 + n * 8.8, '255,220,160', (0.8 - n * 0.05) * k, 1.3); }
    },
    world, lamps: world, whole: world,
    green({ s, now, p }) {
      air(0.72, 190); hills(140, L, R, 0.8); ground(140, '#2b2f3c'); garden(140, 128, p.grow * 1.45, now, null);
      // 结果子的树，近处两棵
      for (const [x, y, k, d] of [[86, 246, 1.7, 0.25], [322, 250, 1.6, 0.4], [-120, 246, 1.6, 0.5], [520, 246, 1.7, 0.5]]) plant('fruit', x, y, k * ramp(p.grow, d, d + 0.5), now, x);
      plant('wheat', 196, 256, 1.8 * ramp(p.grow, 0.15, 0.7), now, 2); plant('wheat', 232, 262, 1.5 * ramp(p.grow, 0.3, 0.8), now, 4);
    },
    seed({ s, now }) {
      air(0.45, 200); hills(196, L, R, 0.7); ground(196, '#2b2a33');
      const open = ramp(s, 0.2, 1.8), fall = ramp(s, 2.2, 3.7), up = ramp(s, 3.9, 7);
      // 切开的石榴：外皮、隔膜、一粒粒带光的籽
      at(118, 120, 0, () => { haze(0, 0, 130, 120, 0.7 * open, FRUIT); for (const x of [-9, -3, 3, 9]) { shape([[x - 4, -58], [x * 1.7, -78, x * 1.9 + 1, -80], [x + 5, -70, x + 4, -58]]); g.closePath(); fill('#8a3f36'); ink(FRUIT, 1, 1.3); } ell(0, 0, 62, 60); fill('#8a3f36'); ink(FRUIT, 1, 2); ell(0, 0, 54, 52); fill(`rgba(236,214,170,${0.25 + 0.7 * open})`);
        for (let c = 0; c < 6; c++) at(0, 0, (c / 6) * TAU, () => { shape([[5, 0], [18, -23, 38, -22], [53, -12, 53, 0], [53, 12, 38, 22], [18, 23, 5, 0]]); g.closePath(); fill('#5e2430'); ink('240,214,176', 0.9, 1.2); for (const [x, y] of [[17, 0], [27, -8], [27, 8], [37, 0], [38, -14], [38, 14], [47, -7], [47, 7]]) { ell(x, y, 5.2, 4); fill('#d2574e'); ink('255,206,180', 0.9, 0.8); ell(x + 1, y, 1.7 + open, 1.1 + open * 0.5); fill('rgba(255,236,186,1)'); } }); });
      // 一粒种子落到地里，长成同一种树
      const sx = lerp(168, 296, fall), sy = lerp(120, 214, fall * fall) - Math.sin(Math.PI * fall) * 46; for (let n = 0; n <= 14; n++) if (n / 14 <= fall && s > 2.2) { const q = n / 14; ell(lerp(168, 296, q), lerp(120, 214, q * q) - Math.sin(Math.PI * q) * 46, 1.4, 1.4); fill('rgba(255,226,158,0.75)'); }
      ell(296, 217, 34, 7); fill('#4a3a30'); ink(GOLD, 0.6, 0.9); for (let n = -3; n <= 3; n++) { const k = ramp(s, 3.7, 5); g.beginPath(); g.moveTo(296, 218); g.quadraticCurveTo(296 + n * 5 * k, 230, 296 + n * 10 * k, 218 + 30 * k - Math.abs(n) * 3 * k); ink('214,186,138', 0.8 * k, 1.1); }
      plant('fruit', 296, 217, 2.35 * up, now, 1); if (s > 2.1) { haze(sx, sy, 26, 26, 1.1 * (1 - up)); ell(sx, sy, 4.4, 3.3); fill('#ffe29e'); }
    },
    six({ s, now, p }) {
      sky(1); if (p.low < 0.02) { air(0.1, 230); } haze(200, 135, 330, 210, 0.3 + 0.5 * p.low);
      for (let n = 0; n < 3; n++) {
        const a = p.low > 0.02 ? 1 : ramp(s, 0.2 + n * 1.4, 1.4 + n * 1.4), b = ramp(p.low, 0, 1) * ramp(s, 0.4 + n * 1.5, 1.8 + n * 1.5);
        for (const [y, on, f] of [[14, a, mini[n]], [150, b, plus[n]]]) at(col(n), y, 0, () => { const box = () => { g.beginPath(); g.roundRect(0, 0, W, H, 9); }; box(); fill('#0c142a'); if (on > 0.01) { g.save(); box(); g.clip(); see(on, () => f(now)); g.restore(); } box(); ink(on > 0.5 ? GOLD : PALE, on > 0.5 ? 1 : 0.45, on > 0.5 ? 1.8 : 1); });
        for (let m = 0; m < 4; m++) { ell(col(n) + W / 2, 124 + m * 6.5, 1.5, 1.5); fill(`rgba(${GOLD},${0.35 + 0.65 * b})`); }
      }
    },
    sky({ s, now, p }) {
      // 同一块地：太阳管白天，然后月亮和星星管夜晚
      sky(1); const d = p.day; see(d, () => air(1, 200)); const back = p.night > 0.01;
      const x = back ? lerp(200, 40, 1 - d) : lerp(110, 200, ramp(s, 0, 4.5)), y = back ? lerp(72, 230, 1 - d) : lerp(190, 72, ramp(s, 0, 4.5)); sun(x, y, 25, now, back ? cl(d * 3) : 1);
      if (p.night > 0.01) { const q = seeded(33); for (let n = 0; n < 130; n++) { const a = L + q() * (R - L), b = -90 + q() * 230, r = 0.8 + q() * 1.3, on = cl(p.night * 3.2 - q() * 1.6 - 0.6); if (Math.hypot(a - 262, b - 66) < 52) continue; if (r > 1.75) { seg(a - r * 4, b, a + r * 4, b, LAMP, 0.65 * on, 0.7); seg(a, b - r * 4, a, b + r * 4, LAMP, 0.65 * on, 0.7); } ell(a, b, r, r); fill(`rgba(226,234,252,${on * (0.75 + 0.25 * Math.sin(now * 1.5 + n))})`); } }
      hills(172, L, R, 0.9); at(262, lerp(150, 66, p.night), 0, () => { g.scale(1.45, 1.45); moon(0, 0, p.night); }); if (p.night < 0.999) hills(172, L, R, 0.9 * (1 - p.night)); shore(now, 172, d);
      if (d < 0.98) { g.fillStyle = `rgba(7,12,30,${0.34 * (1 - d)})`; g.fillRect(L - 300, 172, R - L + 600, 600); } if (d > 0.05) for (let n = 0; n < 9; n++) { const w = (8 + n * 3) * (0.8 + 0.2 * Math.sin(now * 1.6 + n * 2)); seg(66 - w - n * 2, 178 + n * 9, 66 + w - n * 2, 178 + n * 9, '255,232,176', 0.8 * d, 1.4); }
      if (p.night > 0.05) for (let n = 0; n < 9; n++) { const w = (6 + n * 2.4) * (0.75 + 0.25 * Math.sin(now * 1.6 + n * 2)); seg(66 - w - n * 2, 178 + n * 9, 66 + w - n * 2, 178 + n * 9, '240,220,166', 0.6 * p.night, 1.2); }
    },
    month({ s, now }) {
      // 月亮圆了又缺，下面一天一格；圆的那天是节
      sky(1); hills(206, L, R, 0.7); ground(206); const k = ramp(s, 0.2, 7) * 29, spot = (n) => { const t = Math.PI * (1.07 + 0.86 * (n / 28)); return [200 + Math.cos(t) * 168, 190 + Math.sin(t) * 142]; };
      g.beginPath(); g.ellipse(200, 190, 168, 142, 0, Math.PI * 1.07, Math.PI * 1.93); ink(PALE, 0.4, 0.8);
      for (let n = 0; n <= 28; n += 3.5) { const [x, y] = spot(n), on = cl(k - n + 0.6), full = n === 14; if (on <= 0) continue; if (full) { haze(x, y, 90, 90, 0.95 * on); for (let q = 0; q < 3; q++) ring(x, y, 28 + q * 7 + Math.sin(now * 1.2 + q), GOLD, on * (0.8 - q * 0.22), 1.1); } phase(x, y, full ? 21 : 14, cl(n / 28, 0.03, 0.97), on); }
      for (let n = 0; n < 29; n++) { const x = 60 + n * 10, on = n < k, big = n === 14; if (big && on) { for (let m = 0; m < 8; m++) seg(200, 92 + m * 10, 200, 97 + m * 10, GOLD, 0.8, 1.1); light(x, 184, 7.5, GOLD, 1); for (let q = 0; q < 2; q++) ring(x, 184, 13 + q * 6, GOLD, 0.7 - q * 0.25, 1); } else if (Math.abs(n - 14) > 1 || !on) { ell(x, 184, 3, 3); fill(on ? `rgba(${LAMP},0.95)` : '#1a2747'); ink(PALE, 0.7, 0.8); } }
      for (const [x, kind, z] of [[40, 'round', 1], [362, 'palm', 0.9], [84, 'wheat', 0.8], [320, 'grass', 0.9], [-70, 'fruit', 1], [470, 'round', 1.1], [-190, 'palm', 1], [590, 'fruit', 1]]) plant(kind, x, 236, z, now, x);
    },
    sea({ s, now, p, B }) {
      air(0.8, 130); hills(100, L, R, 0.45); g.fillStyle = '#5a6f95'; pool(100, now, '#1f3e6e', 0.35); { const q = g.createLinearGradient(0, 100, 0, 290); q.addColorStop(0, 'rgba(70,120,170,0.35)'); q.addColorStop(1, 'rgba(6,12,28,0.65)'); g.fillStyle = q; g.fillRect(L - 300, 101, R - L + 600, 700); }
      for (let n = 0; n < 9; n++) { const x = -300 + n * 130; path([[x, 102], [x + 26, 102], [x + 4, 300], [x - 60, 300]]); g.closePath(); fill('rgba(200,226,255,0.045)'); }
      const many = p.fish > 0.51 || B.p.fish === 1;
      SCHOOL.forEach((o) => { const near = Math.abs(o.x - 200) / 620; if (o.on < 0.5) { const k = many ? 1 : ease((p.fish / 0.5) * 2 - o.on * 1.2 - near * 0.4); if (k > 0.01) see(k, () => swim(o, o.x + Math.sin(now * 0.5 + o.t) * 6, lerp(330, o.y, k), now)); return; } const k = ease(((p.fish - 0.5) / 0.5) * 2.6 - o.on * 1.6); if (k <= 0.01) return; let a = null; for (const q of SCHOOL) if (q.on < 0.5 && (!a || Math.hypot(q.x - o.x, q.y - o.y) < Math.hypot(a.x - o.x, a.y - o.y))) a = q; see(k, () => swim(o, lerp(a.x, o.x, k) + Math.sin(now * 0.5 + o.t) * 6, lerp(a.y, o.y, k), now, 0.4 + 0.6 * k)); });
      FLOCK.forEach((o) => { const k = ease(p.birds * 3 - o.on * 2.4 + 0.02); if (k > 0.01) see(k, () => bird(o.x - (1 - k) * 60 + Math.sin(now * 0.4 + o.t) * 8, o.y + Math.sin(now * 0.7 + o.t) * 3, o.k, now * 5 + o.t)); });
    },
    monster({ s, now }) {
      air(0.35, 130); pool(92, now, '#182f58', 0.4); { const q = g.createLinearGradient(0, 92, 0, 290); q.addColorStop(0, 'rgba(20,40,80,0)'); q.addColorStop(1, 'rgba(4,8,20,0.75)'); g.fillStyle = q; g.fillRect(L - 300, 93, R - L + 600, 700); }
      const go = lerp(-330, 0, ramp(s, 0, 4.6)), N = 90, mid = [], wid = []; // 身子一起一伏，背有时露出水面
      for (let n = 0; n <= N; n++) { const q = n / N, x = -70 + q * 372; mid.push([x + go, 160 + Math.cos(q * 11.4 + 0.45 - now * 0.5) * lerp(46, 26, q) - 18 * ease((q - 0.86) / 0.14)]); wid.push(4 + 23 * Math.sin(Math.PI * cl(0.08 + q * 0.72)) ** 0.8); }
      const nor = mid.map((_, n) => { const a = mid[Math.max(0, n - 1)], b = mid[Math.min(N, n + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; }), edge = (e, m = 1) => mid.map(([x, y], n) => [x + nor[n][0] * wid[n] * e * m, y + nor[n][1] * wid[n] * e * m]), top = edge(-1), bot = edge(1);
      // 尾鳍
      { const [x, y] = mid[0]; shape([[x + 6, y], [x - 26, y - 12, x - 46, y - 40], [x - 36, y - 2, x - 50, y + 34], [x - 22, y + 14, x + 6, y]]); g.closePath(); fill('#234a5c'); ink(LEAF, 1, 1.5); for (let n = -2; n <= 2; n++) seg(x, y, x - 38, y + n * 13, LEAF, 0.45, 0.7); }
      for (let n = 6; n < N - 6; n += 4) { const [x, y] = top[n], [a, b] = nor[n]; path([[x - 5, y + 1], [x - a * 13 - 5, y - b * 13], [x + 5, y + 1]]); g.closePath(); fill('#2b5a66'); ink(LEAF, 1, 1); } // 背上的刺
      path([...top, ...bot.slice().reverse()]); g.closePath(); fill('#1c3d55'); ink(LEAF, 1, 1.9);
      for (let n = 3; n < N - 2; n += 2) for (const e of [-0.6, -0.15, 0.3]) { const w = wid[n] * e, x = mid[n][0] + nor[n][0] * w, y = mid[n][1] + nor[n][1] * w; g.beginPath(); g.arc(x, y, wid[n] * 0.22, -1.3, 1.3); ink(LEAF, 0.5, 0.8); } path(edge(1, 0.6)); ink(GOLD, 0.8, 1); for (let n = 2; n < N; n += 2) { const a = [mid[n][0] + nor[n][0] * wid[n] * 0.6, mid[n][1] + nor[n][1] * wid[n] * 0.6]; seg(...a, ...bot[n], GOLD, 0.5, 0.8); }
      // 头
      { const [x, y] = mid[N]; at(x - 6, y, 0.04 + Math.sin(now * 0.8) * 0.03, () => { shape([[-8, -20], [6, -30, 28, -23], [48, -17, 74, -9], [80, -4, 74, 0], [44, 3, 26, 6], [46, 10, 66, 13], [66, 19, 56, 20], [22, 24, -8, 20]]); g.closePath(); fill('#1c3d55'); ink(LEAF, 1, 1.9); shape([[74, 0], [44, 3, 26, 6], [46, 10, 66, 13]]); fill('#0a1424'); for (let n = 0; n < 6; n++) { path([[36 + n * 6.4, 4.4 - n * 0.7], [38.4 + n * 6.4, 9 - n * 0.5], [41 + n * 6.4, 3.8 - n * 0.7]]); g.closePath(); fill('#efe6cc'); } ell(24, -12, 5, 4.4); fill('#ffe29e'); ink('255,244,214', 1, 1); ell(25.5, -12, 1.5, 3.4); fill('#0a1022'); ell(70, -7, 1.2, 1); fill(`rgba(${LEAF},1)`); for (const [a, b] of [[-2, -44], [8, -46]]) { shape([[a, -25], [a - 4, b + 8, a - 16, b]]); ink(GOLD, 1, 2); } shape([[-6, 4], [-26, 12, -30, 32], [-12, 28, 4, 18]]); g.closePath(); fill('#2b5a66'); ink(LEAF, 1, 1.3); }); }
      for (const [x, y, d, k] of [[60, 262, 1, 0.62], [104, 272, 1, 0.5], [206, 262, -1, 0.6], [334, 252, -1, 0.62], [376, 226, -1, 0.5], [-120, 200, 1, 0.8], [-200, 160, 1, 0.7], [470, 190, -1, 0.8], [560, 230, -1, 0.7], [620, 150, -1, 0.7]]) flip(x + Math.sin(now * 0.6 + x) * 7, d, () => slim(0, y, k, now + x));
      { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, 92 + Math.sin(x * 0.045 + now * 0.9) * 1.6]); path(pts); ink(LAMP, 0.95, 1.4); }
    },
    wings({ s, now }) {
      air(0.72, 220); hills(226, L, R, 0.9); ground(226, '#22314b'); garden(226, 60, 1, now, null, 0.9); const k = ramp(s, 0, 3.2), m = 1 - k;
      eagle(196, 62 + m * 90, 1.35, now, 0.05 + Math.sin(now * 0.4) * 0.04); stork(92 - m * 260, 134, 1.25, now * 2.4); flip(322 + m * 240, -1, () => stork(0, 116, 1, now * 2.4 + 2));
      for (const [x, y, z] of [[214, 154, 1.15], [262, 176, 1], [170, 186, 1.05], [312, 172, 0.95], [66, 182, 0.95]]) bird(x - m * (180 + y), y + Math.sin(now * 0.8 + x) * 3, z, now * 6 + x, 1, x === 214 || x === 66 ? '255,206,150' : LAMP);
      for (let n = 0; n < 11; n++) { const e = n < 4 ? -1 : 1, i = n < 4 ? n : n - 4, x = 66 + e * i * 13 + Math.sin(now * 0.3) * 4 - m * 90, y = 14 + i * 8, w = 0; if (n < 8 && n !== 4) bird(x, y + w, 0.42, now * 5 + n); }
      for (const [x, y] of [[-90, 90], [-220, 130], [500, 100], [610, 140]]) stork(x, y, 1.1, now * 2.4 + x);
    },
    beasts({ s, now, p }) {
      air(0.55, 190); hills(150, L, R, 0.8); ground(150, '#232d42'); garden(150, 120, 1, now, (x, u, kind) => u > 0.32 && kind !== 'grass' && kind !== 'flower', 0.85);
      const up = p.out, rise = ease(up / 0.55), full = cl((up - 0.55) / 0.45);
const all = [ // [出来时在哪, 分开后在哪, 高低, 朝哪边, 画什么]
        [262, 50, 192, -1, () => lion(0, 0, 0.74, now)], [70, 166, 190, -1, () => deer(0, 0, 0.8, 0.6)], [160, 280, 194, 1, () => ox(0, 0, 0.76, 0.8)], [352, 356, 206, 1, () => ox(0, 0, 0.58, 2)],
        [310, 112, 262, -1, () => deer(0, 0, 0.74, 0.6)], [62, 238, 252, 1, () => sheep(0, 0, 1, 0)], [140, 298, 250, 1, () => sheep(0, 0, 0.95, 1, 1)], [226, 352, 254, 1, () => sheep(0, 0, 0.95, 0)],
        [-70, -70, 200, -1, () => deer(0, 0, 0.95, 0.6)], [-190, -190, 214, -1, () => lion(0, 0, 0.8, now)], [480, 480, 214, 1, () => ox(0, 0, 0.8, 0.8)], [580, 580, 244, 1, () => sheep(0, 0, 1.1, 0)]];
      const sort = ease(full);
      // 从地里出来：地上一圈圈亮，身子从地面往上长；然后野兽往左走，牲畜聚到右边
      for (const [a, b, y, d, f] of all) { const x = lerp(a, b, sort); haze(x, y, 62, 17, 1.5 * rise * (1 - full * 0.85)); if (rise > 0.02) see(0.45 + 0.55 * Math.max(full, rise * 0.7), () => { g.save(); g.beginPath(); g.rect(x - 95, y - 110, 190, 113); g.clip(); at(x, y + (1 - rise) * 78 - Math.abs(Math.sin(sort * 14)) * 2, 0, () => { g.scale(d, 1); f(); }); g.restore(); }); if (full < 0.98) for (let n = 0; n < 2; n++) { ell(x, y + 1, 30 + n * 12, 6 + n * 3); ink(GOLD, (0.8 - n * 0.3) * rise * (1 - full), 1.1); } }
    },
    creep({ s, now }) {
      air(0.45, 100); hills(82, L, R, 0.7); ground(82, '#2b2d38'); const k = ramp(s, 0, 4.5);
      for (const [x, y, kind, z] of [[28, 128, 'grass', 1.8], [372, 124, 'grass', 1.8], [198, 106, 'flower', 1.4], [312, 104, 'wheat', 1.6], [90, 104, 'wheat', 1.4], [-70, 170, 'grass', 2.2], [-180, 130, 'flower', 2], [480, 180, 'grass', 2.4], [590, 130, 'wheat', 2]]) plant(kind, x, y, z, now, x);
      // 蛇、趴在石头上的蜥蜴、甲虫、一行蚂蚁
      snake(lerp(-300, 44, k), lerp(-80, 262, k), 150, now);
      shape([[222, 232], [226, 196, 268, 194], [330, 186, 366, 204], [388, 226, 380, 236], [300, 246, 222, 232]]); g.closePath(); fill('#3a4668'); ink(PALE, 1, 1.4); for (let n = 0; n < 5; n++) { shape([[234 + n * 26, 234], [244 + n * 26, 224, 262 + n * 25, 214 + n]]); ink(PALE, 0.3, 0.8); } lizard(lerp(270, 306, k), 207, 1.02, now);
      beetle(lerp(20, 84, k), 212, 1.15, now, 0.15); beetle(lerp(60, 150, k), 236, 0.85, now, -0.2);
      for (let n = 0; n < 17; n++) { const x = 4 + n * 13 + ((now * 5) % 13), y = 262 + Math.sin(x * 0.05) * 5; for (const d of [-2.6, 0, 2.8]) { ell(x + d, y, d ? 1.7 : 1.2, d ? 1.4 : 1); fill('#ffe29e'); } }
      for (const [x, y] of [[-100, 214], [520, 236]]) beetle(x, y, 1.1, now);
    },
    image({ s, now, p }) {
      // 上面的光没有样子；地上多了一点和它同样颜色的光，再成了两点
      zoomIn(p);
      air(0.28, 210); hills(196, L, R, 0.8); ground(196, '#1d2840'); garden(196, 90, 1, now, (x, u) => Math.abs(x - 200) < 62 + u * 30, 0.75);
      const c = p.come, r = cl(c / 0.4), t = p.two; haze(200, 34, 270, 130, 1.5); haze(200, 34, 90, 60, 1.5, '255,240,204');
      for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU, q = 34 + 5 * Math.sin(now + n * 1.7), b = (n % 2 ? 78 : 104) + 5 * Math.sin(now * 0.8 + n); seg(200 + Math.cos(a) * q, 34 + Math.sin(a) * q * 0.8, 200 + Math.cos(a) * b, 34 + Math.sin(a) * b * 0.8, '255,232,176', 0.5, 0.9); }
      for (const e of t > 0.01 ? [-1, 1] : [0]) { const x = 200 + e * 30 * t, y = 214 + e * 9 * t, k = r * lerp(1, 0.86, t); haze(x, y, 58 * k, 46 * k, 1.1 * r); for (let n = 0; n < 20; n++) { const a = (n / 20) * TAU, b = (n % 2 ? 19 : 26) * k; seg(x + Math.cos(a) * 11 * k, y + Math.sin(a) * 9 * k, x + Math.cos(a) * b, y + Math.sin(a) * b * 0.8, '255,232,176', 0.85 * r, 0.9); } light(x, y, 6.4 * k, GOLD, r); }
      g.restore();
    },
    spread({ s, now }) {
      air(0.3, 150); hills(120, L, R, 0.9); ground(120, '#1c2942'); garden(120, 150, 1, now, (x, u) => HOMES.some((o) => Math.hypot(o.x - x, (o.u - u ** 1.2) * 150) < 15), 0.6);
      const k = ramp(s, 0.4, 7.2) * 1.12 * 470, Y = (o) => 130 + o.u * 135; for (const o of HOMES) { const a = HOMES[o.from]; if (!a) continue; const t = cl((k - o.d + 40) / 40); if (t > 0) { const dim = 1 - ease((k - o.d - 30) / 110); for (let n = 1; n < 6; n++) if (n / 6 < t) { ell(lerp(a.x, o.x, n / 6), lerp(Y(a), Y(o), n / 6) + 3, 1.5, 0.9); fill(`rgba(${GOLD},${0.18 + 0.6 * dim})`); } if (t > 0.6) light(o.x, Y(o), (2.2 + o.u * 2) * t, GOLD, t); } } haze(200, Y(HOMES[0]), 60, 34, 0.7); for (const o of HOMES) if (o.from === -1) light(o.x, Y(o), 5, GOLD, 1);
    },
    rule({ s, now, p }) {
      air(0.5, 180); hills(166, L, R, 0.8); shore(now, 166, 0.4, (x, u) => x > 150 && u > 0.12 && x < 420);
      const A = [[188, 188], [208, 190]], C = [198, 186], k = (n) => ramp(s, 0.5 + n * 0.55, 2 + n * 0.55), fishes = [[40, 208, 1], [82, 236, 1], [26, 254, -1]], birds = [[92, 74], [164, 46], [254, 52], [326, 84]], land1 = [[292, 214, () => deer(0, 0, 0.72, 0.6)], [352, 246, () => ox(0, 0, 0.62, 0.8)], [262, 256, () => sheep(0, 0, 0.9, 0)]];
      birds.forEach(([x, y], n) => thread(...C, x, y + 6, k(n), -16)); fishes.forEach(([x, y], n) => thread(...C, x + 12, y - 8, k(3 + n), -14)); land1.forEach(([x, y], n) => thread(...C, x, y - 36, k(6 + n), -14)); thread(...C, 164, 244, k(8), 4);
      birds.forEach(([x, y], n) => bird(x, y + Math.sin(now * 0.8 + n) * 2, 1.05, now * 5 + n)); fishes.forEach(([x, y, d], n) => flip(x, d, () => (n === 1 ? slim(0, y, 1, now) : fish(0, y, 0.6, now + n)))); for (const [x, y, f] of land1) at(x, y, 0, f); lizard(172, 248, 0.66, now);
      for (const [x, y] of [[-90, 60], [-200, 90], [480, 60], [590, 90]]) bird(x, y, 1, now * 5 + x); for (const [x, y] of [[-80, 220], [-180, 244]]) fish(x, y, 0.7, now + x); ox(490, 236, 0.7, 0.8); deer(600, 230, 0.8, 0.6);
      haze(198, 188, 66, 48, 1); for (const [x, y] of A) person(x, y, now, 1, 5, x < 200 ? 1 : 0);
    },
    food({ s, now, p }) {
      air(0.66, 190); hills(150, L, R, 0.8); ground(150, '#232f45'); garden(150, 110, 1, now, (x, u) => u > 0.2, 0.8);
      const on = (n) => ramp(s, 0.8 + n * 0.3, 2 + n * 0.3); // 左边结种子的草，右边结果子的树，一样一样亮起来
      for (let n = 0; n < 26; n++) { const x = -330 + n * 19, y = 212 + ((n * 7) % 5) * 9; if (x > 140) continue; haze(x, y - 34, 24, 30, 1.1 * on(Math.abs(x - 90) / 60)); }
      for (let n = 0; n < 26; n++) { const x = -330 + n * 19, y = 212 + ((n * 7) % 5) * 9; if (x <= 140) plant('wheat', x, y, 1.45 * lerp(0.55, 1, on(Math.abs(x - 90) / 60)), now, n); }
      for (const [x, y, z, kind, n] of [[318, 216, 2.5, 'fruit', 4], [256, 200, 1.6, 'palm', 3], [470, 220, 2.4, 'fruit', 5], [590, 214, 1.8, 'palm', 6], [388, 250, 1.5, 'fruit', 5]]) { haze(x, y - 34 * z, 60, 58, 0.6 * on(n)); plant(kind, x, y, z, now, x); }
      // 掉在地上的果子，和两个人
[[300, 142, 236, 246], [322, 126, 250, 254], [342, 150, 264, 246], [306, 160, 278, 254]].forEach(([a, b, x, y], n) => { const t = ramp(s, 1.6 + n * 0.8, 2.5 + n * 0.8), q = ramp(s, 2.3 + n * 0.8, 3.2 + n * 0.8), fx = lerp(a, x, q), fy = lerp(b, y, t * t); ell(fx, fy, 5.4, 5.2); fill(`rgb(${FRUIT})`); ink('255,226,190', 0.95, 0.9); });
      haze(194, 234, 86, 54, 1.1); person(180, 232, now, 1, 6.6, 1); person(207, 234, now, 1, 6.6, 0);
    },
    graze({ s, now, p }) {
      air(0.6, 190); hills(146, L, R, 0.8); ground(146, '#22343f'); garden(146, 116, 1, now, (x, u, kind) => u > 0.2 && kind !== 'grass');
      const e = ramp(s, 0.8, 3.4), tuft = (x, y, k = 1.2) => plant('grass', x, y, k, now, x); plant('round', 212, 176, 2.1, now, 1); plant('round', -110, 190, 2, now, 2); plant('round', 520, 196, 2.2, now, 3);
      // 吃树叶的鸟
      flip(lerp(330, 262, e), -1, () => bird(0, lerp(64, 104, e), 1, e > 0.98 ? 1.6 : now * 6)); bird(lerp(90, 168, e), lerp(50, 92, e), 1, e > 0.98 ? 1.6 : now * 6 + 1);
      lion(74, 208, 0.74, now); tuft(130, 210, 1.7); tuft(142, 212, 1.3); deer(290, 206, 0.9, 0.6, e); tuft(334, 208, 1.4); tuft(346, 210, 1.2);
      ox(110, 262, 0.72, 0.8); tuft(166, 263, 1.7); tuft(178, 264, 1.4); sheep(262, 256, 1.15, 0, e); tuft(296, 258, 1.4); tuft(306, 258, 1.2); sheep(344, 262, 1, 1, e); tuft(374, 263, 1.3); lizard(214, 224, 0.6, now); tuft(244, 226, 1);
      deer(-60, 236, 1, 0.6, e); ox(480, 244, 0.85, 0.8); sheep(600, 240, 1.1, 0, e);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
