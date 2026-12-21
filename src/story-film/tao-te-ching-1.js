// 《道德经》第 1 章的画面：说不出来的道、天地的开端、万物、奥妙和边界、往深处去的门。没有情节，只画经文说的关系。
// 和第 11 章同一套说法：看得见、叫得出名字的（有）= 蓝白线，没有名字的（无、道、奥妙）= 金光。「玄」= 越往里越暗的一圈圈。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';

export const BEATS = [
  { at: '他叫它「道」', set: 'dao', dur: 5, p: { glow: 1 } },
  { at: '说得出来的道', set: 'dao', dur: 6, p: { glow: 1, said: 1 } },
  { at: '叫得出来的名字', set: 'dao', dur: 6, p: { glow: 1, said: 1, named: 1 } },
  { at: '还没有名字的时候', set: 'world', dur: 6, p: { split: 1 } },
  { at: '有了名字以后', set: 'world', dur: 7, p: { split: 1, things: 1 } },
  { at: '常常不带欲望', set: 'world', dur: 5.5, p: { split: 1, things: 1, inner: 1, edge: 0.3 } },
  { at: '常常带着欲望', set: 'world', dur: 5.5, p: { split: 1, things: 1, inner: 0, edge: 1 } },
  { at: '出自同一个源头', set: 'deep', dur: 6.5, p: { out: 1 } },
  { at: '幽深了又幽深', set: 'deep', dur: 8, p: { out: 1, down: 1 } },
];
const START = { dao: { glow: 0, said: 0, named: 0 }, world: { split: 0, things: 0, inner: 0, edge: 0.75 }, deep: { out: 0, down: 0 } };

const BODY = '#18233f', DARK = '#050914', DEEP = '124,120,200';
// 万物：[哪一种, x, y, 大小]。中间几样一定看得见，两边的给宽屏
const THINGS = [
  ['jar', 244, 190, 0.95], ['tree', 146, 190, 1], ['house', 300, 190, 1], ['hill', 50, 190, 1.1], ['bird', 112, 84, 1], ['moon', 322, 60, 1], ['tree', 364, 191, 0.8], ['bird', 158, 104, 0.7],
  ['hill', 472, 190, 1.1], ['tree', -42, 190, 1.1], ['tree', 566, 190, 1], ['bird', 470, 92, 0.9], ['hill', -160, 190, 1.4], ['bird', -84, 76, 1], ['hill', 650, 190, 1.4], ['house', -250, 190, 1], ['hill', -340, 190, 1.2],
];

const sets = (K) => {
  const { g, at, fill, ink, light, path, ring, seg, sky } = K;
  /** 没有边的金光 */
  const haze = (x, y, r, a) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(255,226,158,${cl(0.9 * a)})`); q.addColorStop(0.3, `rgba(${GOLD},${cl(0.42 * a)})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const band = (x, y, r, a, wide = 4) => { g.save(); g.translate(x, y); g.scale(wide, 1); haze(0, 0, r, a); g.restore(); };
  /** 一条线画到 k 成 */
  const trace = (pts, k) => { const n = pts.length - 1, t = cl(k) * n; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= n; i++) { if (t >= i) g.lineTo(pts[i][0], pts[i][1]); else { const f = t - (i - 1); if (f > 0) g.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); break; } } };
  const FRAMES = {
    circle: Array.from({ length: 49 }, (_, n) => [Math.sin((n / 48) * TAU) * 36, -Math.cos((n / 48) * TAU) * 36]),
    square: [[-31, -31], [31, -31], [31, 31], [-31, 31], [-31, -31]],
    tri: [[0, -38], [37, 28], [-37, 28], [0, -38]],
  };
  /** 一个想框住它的线框：画到 k 成，画完里面是暗的、空的 */
  const frame = (kind, x, y, k) => { if (k <= 0.005) return; at(x, y, 0, () => { if (k > 0.85) { path(FRAMES[kind]); g.closePath(); g.globalAlpha = ramp(k, 0.85, 1); fill(DARK); g.globalAlpha = 1; } trace(FRAMES[kind], k); ink(LAMP, 0.95, 1.6); }); };

  const SHAPES = {
    hill: () => { path([[-62, 0], [-34, -30], [-22, -23], [0, -52], [20, -28], [32, -35], [62, 0]]); g.closePath(); },
    tree: () => { g.beginPath(); g.rect(-2.5, -17, 5, 17); g.moveTo(15, -32); g.arc(0, -32, 15, 0, TAU); },
    house: () => { path([[-22, 0], [-22, -22], [-29, -22], [0, -43], [29, -22], [22, -22], [22, 0]]); g.closePath(); },
    jar: () => { const h = 34; g.beginPath(); g.moveTo(-h * 0.16, -h); g.lineTo(h * 0.16, -h); g.lineTo(h * 0.12, -h * 0.82); g.bezierCurveTo(h * 0.5, -h * 0.66, h * 0.36, -h * 0.2, h * 0.1, 0); g.lineTo(-h * 0.1, 0); g.bezierCurveTo(-h * 0.36, -h * 0.2, -h * 0.5, -h * 0.66, -h * 0.12, -h * 0.82); g.closePath(); },
    moon: () => { g.beginPath(); g.arc(0, 0, 11, 0, TAU); },
    bird: () => { g.beginPath(); g.moveTo(-13, 0); g.quadraticCurveTo(-6, -9, 0, -1); g.quadraticCurveTo(6, -9, 13, 0); g.quadraticCurveTo(6, -4, 0, 3); g.quadraticCurveTo(-6, -4, -13, 0); g.closePath(); },
  };
  const MID = { hill: -20, tree: -30, house: -18, jar: -17, moon: 0, bird: -1 };
  /** 一样东西：edge 边线多亮多硬，inner 里面的金光 */
  const thing = (kind, x, y, z, { edge = 0.75, inner = 0, a = 1, now = 0 }) => at(x, y, 0, () => {
    if (a <= 0.01 || z <= 0.02) return;
    g.scale(z, z); const hard = ramp(edge, 0.75, 1);
    if (inner > 0.01) haze(0, MID[kind], 46, 0.5 * inner * a);
    g.globalAlpha = a; SHAPES[kind](); fill(hard > 0.5 ? '#0b1226' : BODY);
    if (inner > 0.01) { SHAPES[kind](); fill(`rgba(255,226,158,${0.82 * inner * (0.88 + 0.12 * Math.sin(now * 1.6 + x))})`); }
    SHAPES[kind](); ink(LAMP, edge, lerp(1.2, 2.6, hard));
    if (kind === 'hill') for (let n = 1; n < 4; n++) seg(-n * 9, -52 + n * 13, -n * 9 - 8, -52 + n * 13 + 10, PALE, 0.35 * edge * (1 - inner), 0.6);
    g.globalAlpha = 1;
  });

  return {
    dao({ now, p }) {
      sky(0.55);
      const breath = 0.9 + 0.1 * Math.sin(now * 1.5), up = ease((p.said - 0.5) / 0.5), y = lerp(142, 52, up), big = lerp(1, 1.35, p.named);
      // 它没有边：光一直铺到看不见的地方
      band(200, y, 110 * big, 0.4 * p.glow * breath, 5);
      // 说出来的、叫出来的：一个个线框，框里是空的
      frame('circle', 200, 150, p.said / 0.6);
      frame('square', 92, 152, p.named / 0.6);
      frame('tri', 308, 154, (p.named - 0.25) / 0.6);
      haze(200, y, 96 * big * p.glow, p.glow * breath); light(200, y, 5 * p.glow, GOLD, p.glow);
      for (let n = 0; n < 3; n++) ring(200, y, (20 + n * 13) * big + Math.sin(now * 1.2 + n) * 2, GOLD, p.glow * (0.34 - n * 0.1), 0.8);
    },
    world({ now, p }) {
      const H = 190, sp = p.split, breath = 0.9 + 0.1 * Math.sin(now * 1.5);
      sky(0.9 * sp);
      // 还没有名字：只有光，没有线。然后一条线从中间往两边开出去，上面是天，下面是地
      band(200, lerp(140, H, sp), lerp(150, 70, sp), lerp(0.75, 0.3, sp) * breath, 4);
      const gnd = ramp(sp, 0.35, 1); if (gnd > 0.01) { g.globalAlpha = gnd; g.fillStyle = '#111a33'; g.fillRect(L, H, R - L, 500); g.globalAlpha = 1; for (let n = 1; n < 6; n++) seg(L, H + n * n * 2.8, R, H + n * n * 2.8, PALE, gnd * (0.2 - n * 0.025), 0.6); }
      const w = ease(sp / 0.8) * 640; if (w > 1) seg(200 - w, H, 200 + w, H, LAMP, 0.85, 1.3);
      const dim = 1 - 0.8 * ramp(p.edge, 0.75, 1);
      // 有了名字：一样一样从那一点出来
      THINGS.forEach(([kind, x, y, z], n) => {
        const k = ease(p.things * 9.4 - Math.min(n, 8) * 0.9 - Math.max(0, n - 8) * 0.15); if (k <= 0.005) return;
        const tx = lerp(200, x, k), ty = lerp(H, y, k);
        if (k < 0.995) seg(200, H, tx, ty + MID[kind] * z * k, GOLD, 0.6 * Math.sin(Math.PI * k), 0.8);
        thing(kind, tx, ty, z * k, { edge: p.edge, inner: p.inner, now });
      });
      haze(200, H, lerp(120, 44, sp) * (1 + 0.5 * p.inner), dim * breath); light(200, H, 4.5, GOLD, dim);
    },
    deep({ s, now, p }) {
      const cx = 200, cy = 146, o = p.out, d = p.down, breath = 0.9 + 0.1 * Math.sin(now * 1.5);
      sky(0.45 * (1 - d));
      g.save(); const z = lerp(1, 7, ease(d)); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy);
      // 两样从同一个源头出来：左边是没有名字的光，右边是有名字的东西
      for (const e of [-1, 1]) for (let n = -2; n <= 2; n++) {
        const k = ramp(o, 0.2, 0.75), c = e < 0 ? GOLD : LAMP, pt = (t) => [cx + e * (30 + 54 * t), cy + n * (2.5 + 9 * t) + Math.sin(t * 4 + n) * 3 * t];
        if (k <= 0.01) continue;
        trace(Array.from({ length: 25 }, (_, m) => pt(m / 24)), k); ink(c, 0.8, 1);
        for (let m = 0; m < 3; m++) { const t = ((now * 0.28 + m / 3 + n * 0.13) % 1 + 1) % 1; if (t < k) { const [x, y] = pt(t); g.beginPath(); g.arc(x, y, 1.5, 0, TAU); fill(`rgba(${c},${0.9 * Math.sin(Math.PI * t)})`); } }
      }
      const end = ramp(o, 0.5, 1);
      band(40, cy, 70, 0.3 * end * breath, 4); haze(80, cy, 58 * end, end * breath); light(80, cy, 4.5 * end, GOLD, end);
      for (const [kind, x, y, q, a] of [['hill', 346, 138, 0.68, 1], ['tree', 314, 190, 0.72, 1], ['house', 356, 192, 0.7, 1], ['bird', 316, 92, 0.75, 1], ['hill', 440, 160, 0.6, 0.6], ['tree', 492, 170, 0.6, 0.5], ['house', 540, 166, 0.55, 0.4]]) thing(kind, x, y, q * lerp(0.6, 1, end), { edge: 0.85, a: a * end, now });
      // 源头：一口暗的、往里一圈比一圈深的地方（玄）
      const src = ramp(o, 0, 0.3); g.beginPath(); g.arc(cx, cy, 30 * src, 0, TAU); fill('#03050d');
      for (let n = 0; n < 4; n++) ring(cx, cy, (30 - n * 7) * src + Math.sin(now * 1.1 + n) * 0.6, DEEP, src * (0.85 - n * 0.17), n ? 0.8 : 1.5);
      if (src > 0.5) { g.beginPath(); g.arc(cx, cy, 33, Math.PI * 0.6, Math.PI * 1.4); ink(GOLD, 0.7 * end, 1.1); g.beginPath(); g.arc(cx, cy, 33, -Math.PI * 0.4, Math.PI * 0.4); ink(LAMP, 0.7 * end, 1.1); }
      g.restore();
      if (d <= 0.005) return;
      // 幽深了又幽深：掉进那口暗里，一圈一圈往里
      g.fillStyle = `rgba(4,6,15,${ramp(d, 0.1, 0.6)})`; g.fillRect(L, -400, R - L, 1100);
      const T = ramp(d, 0.12, 0.6), f = (now * 0.22) % 1;
      for (let n = 0; n < 12; n++) { const r = 9 * 1.42 ** (n + f); ring(cx, cy, r, DEEP, T * 0.85 * cl(1 - r / 430) * cl((n + f) / 1.5), 0.8 + r / 110); }
      // 最里面是一道门：门框是线，门里是光，奥妙从门里出来
      const gate = ramp(s, 2.6, 5.5) * d; if (gate <= 0.01) return;
      for (let n = 0; n < 64; n++) { const t = (now * 0.13 + ((Math.sin(n * 12.9898) * 43758.5453) % 1 + 1)) % 1, a = n * 2.399 + Math.sin(n * 7.1) * 0.8, x = cx + Math.cos(a) * (12 + t * 330) * 1.35, y = cy + 2 + Math.sin(a) * (12 + t * 250); g.beginPath(); g.arc(x, y, 0.8 + 1.7 * t, 0, TAU); fill(`rgba(255,226,158,${gate * 0.9 * Math.sin(Math.PI * t)})`); }
      at(cx, cy + 26, 0, () => {
        const q = lerp(0.55, 1.15, gate); g.scale(q, q);
        haze(0, -24, 74, gate * breath);
        g.beginPath(); g.rect(-13, -46, 26, 46); fill(`rgba(255,226,158,${0.92 * gate})`);
        path([[-13, 0], [13, 0], [34, 26], [-34, 26]]); g.closePath(); { const v = g.createLinearGradient(0, 0, 0, 26); v.addColorStop(0, `rgba(${GOLD},${0.5 * gate})`); v.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = v; g.fill(); }
        for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 16 - 3, -50, 6, 50); fill(BODY); ink(LAMP, gate, 1.3); }
        g.beginPath(); g.rect(-25, -57, 50, 7); fill(BODY); ink(LAMP, gate, 1.3);
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
