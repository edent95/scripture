// 《薄伽梵歌》第 13 章故事版的画面：身体是一块田，里面有一位看着它的人。住在里面的真我 = SELF 暖白小火，从头到尾不摇、不灭；
// 田里长出来的、会变的，都是草木与三色的线（三德：白、橙、灰紫）。阿周那 = 金，黑天 = 青蓝加一圈细环。
// common(K)：第 13 到 15 章共用的布景（车上对话、真我的小火、草木、屋子、平地）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { KRISHNA, RAJAS, RED, RND, SATTVA, SELF, SILVER, TAMAS, gita } from './bhagavad-gita-kit.js';

export const LEAF = '142,200,170';

export const BEATS = [
  { at: '这个身体被称为', set: 'talk', dur: 5.5, p: { word: 1, plot: 1 } },
  { at: '懂得这块田的', set: 'fields', dur: 6, p: { grow: 1 } },
  { at: '我就是一切田中的知田者', set: 'fields', dur: 6.5, p: { grow: 1, wide: 1, link: 1 } },
  { at: '地、水、火、风、空', set: 'soil', dur: 6.5, p: { on: 1 } },
  { at: '身心的组合、知觉和坚持', set: 'soil', dur: 6.5, p: { on: 1, grow: 1 } },
  { at: '不骄傲，不虚伪', set: 'dais', dur: 5.5, p: { low: 1 } },
  { at: '看清出生、死亡', set: 'ages', dur: 7, p: { on: 1 } },
  { at: '不沉溺于儿女', set: 'even', dur: 6, p: { on: 1 } },
  { at: '喜欢待在僻静的地方', set: 'quiet', dur: 6, p: { on: 1 } },
  { at: '它是无始的最高的梵', set: 'neither', dur: 6, p: { on: 1 } },
  { at: '它到处都有手和脚', set: 'every', dur: 6.5, p: { on: 1 } },
  { at: '却又好像被分开了', set: 'one', dur: 6.5, p: { show: 1 } },
  { at: '它是光中之光', set: 'beyond', dur: 6, p: { on: 1 } },
  { at: '原人，是不变的觉知者', set: 'nature', dur: 6, p: { on: 1 } },
  { at: '一次次投生', set: 'nature', dur: 7.5, p: { on: 1, cling: 1 } },
  { at: '旁观者、允许者、维持者', set: 'nature', dur: 6, p: { on: 1, cling: 0, free: 1 } },
  { at: '有些人靠冥想', set: 'paths', dur: 7.5, p: { on: 1 } },
  { at: '不管能动的还是不能动的', set: 'equal', dur: 7, p: { gone: 1 } },
  { at: '一切都从那一体展开', set: 'unfold', dur: 6, p: { on: 1 } },
  { at: '就像遍布一切的虚空', set: 'space', dur: 6, p: { on: 1 } },
  { at: '就像一个太阳照亮整个世界', set: 'fields', dur: 6.5, p: { grow: 1, wide: 1, sun: 1 } },
];
const START = {
  talk: { word: 0, plot: 0 }, fields: { grow: 0, wide: 0, link: 0, sun: 0 }, soil: { on: 0, grow: 0 }, dais: { low: 0 }, ages: { on: 0 }, even: { on: 0 }, quiet: { on: 0 },
  neither: { on: 0 }, every: { on: 0 }, one: { show: 0 }, beyond: { on: 0 }, nature: { on: 0, cling: 0, free: 0 }, paths: { on: 0 }, equal: { gone: 0 }, unfold: { on: 0 }, space: { on: 0 },
};

export const common = (K) => {
  const { g, at, dawn, ell, fill, ink, light, path, ring, seg, sky } = K, G = gita(K);
  /** 真我：一朵不摇的暖白小火 */
  const flame = (x, y, k = 1, a = 1) => { if (a <= 0.01) return; light(x, y, 4.4 * k, SELF, a); g.beginPath(); g.moveTo(x, y - 14 * k); g.bezierCurveTo(x + 3 * k, y - 8 * k, x + 6.4 * k, y - 4 * k, x + 5.4 * k, y + 1.4 * k); g.bezierCurveTo(x + 4.6 * k, y + 6.4 * k, x - 4.6 * k, y + 6.4 * k, x - 5.4 * k, y + 1.4 * k); g.bezierCurveTo(x - 6.4 * k, y - 4 * k, x - 3 * k, y - 8 * k, x, y - 14 * k); g.closePath(); fill(`rgba(${SELF},${a})`); };
  /** 没有边的一团光 */
  const glow = (x, y, r, c, a) => { if (a <= 0.01 || r <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${0.6 * cl(a)})`); q.addColorStop(0.4, `rgba(${c},${0.24 * cl(a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  /** 一株草木，根在 (x, y)，高 h。bend 弯向哪边；head 顶上开的花的颜色 */
  const plant = (x, y, h, { c = LEAF, head = null, bend = 0, a = 1, now = 0, w = 1 } = {}) => {
    if (h < 1) return; const b = bend + Math.sin(now * 1.1 + x) * 0.05, P = (t) => [x + b * h * t * t, y - h * t * (1 - Math.abs(bend) * 0.22 * t)], pts = []; for (let n = 0; n <= 10; n++) pts.push(P(n / 10)); path(pts); ink(c, a, 1.5 * w);
    const m = Math.max(1, Math.min(5, Math.round(h / 13))); for (let n = 1; n <= m; n++) { const [px, py] = P(n / (m + 1.2)); for (const e of [-1, 1]) { const l = Math.min(13, h * 0.24) * (1 - n * 0.07); g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + e * l * 0.4, py - l * 0.8, px + e * l, py - l * 0.55); g.quadraticCurveTo(px + e * l * 0.6, py + l * 0.05, px, py); fill(`rgba(${c},${0.35 * a})`); ink(c, a * 0.9, 0.8 * w); } }
    if (head) { const [px, py] = P(1); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU; ell(px + Math.cos(t) * 3.4 * w, py + Math.sin(t) * 3.4 * w, 2.6 * w, 2.6 * w); fill(`rgba(${head},${0.8 * a})`); } ell(px, py, 1.8 * w, 1.8 * w); fill(`rgba(255,236,190,${a})`); }
  };
  /** 土屋：茅草顶，窗里有灯。底在 (x, y) */
  const hut = (x, y, k = 1, lit = 1) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.rect(-34, -36, 68, 36); fill('#3a2c34'); ink(GOLD, 0.95, 1.4); for (let n = 0; n < 4; n++) for (let m = 0; m < 5; m++) seg(-30 + m * 13 + (n % 2) * 5, -31 + n * 9, -24 + m * 13 + (n % 2) * 5, -31 + n * 9, GOLD, 0.25, 0.7); path([[-44, -34], [-14, -64], [14, -64], [44, -34]]); g.closePath(); fill('#5a4430'); ink(GOLD, 1, 1.5); for (let n = 0; n < 15; n++) { const t = n / 14; seg(lerp(-13, 13, t), -63, lerp(-41, 41, t), -35, GOLD, 0.45, 0.7); } g.beginPath(); g.rect(-6, -23, 12, 23); fill(`rgba(255,214,140,${0.2 + 0.6 * lit})`); ink(GOLD, 1, 1); for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 21 - 5, -25, 10, 9); fill(`rgba(255,214,140,${0.2 + 0.7 * lit})`); ink(GOLD, 1, 0.9); seg(e * 21, -25, e * 21, -16, GOLD, 0.8, 0.7); } });
  /** 圆冠的大树 */
  const tree = (x, y, h, a = 1) => { g.globalAlpha = a; for (const e of [-1, 1]) { g.beginPath(); g.moveTo(x + e * h * 0.05, y); g.quadraticCurveTo(x + e * h * 0.02, y - h * 0.3, x + e * h * 0.12, y - h * 0.55); ink(GOLD, 0.95, 1.6); } for (const [dx, dy, r] of [[-0.27, 0.58, 0.2], [0.27, 0.6, 0.2], [0, 0.74, 0.27]]) { ell(x + dx * h, y - dy * h, r * h, r * h * 0.78); fill('#1f3c40'); ink(LEAF, 0.95, 1.2); for (let n = 0; n < 9; n++) { const t = n * 2.4, q = Math.sqrt(n / 9) * r * h * 0.8; g.beginPath(); g.arc(x + dx * h + Math.cos(t) * q, y - dy * h + Math.sin(t) * q * 0.75, h * 0.03, Math.PI, TAU); ink(LEAF, 0.6, 0.8); } } g.globalAlpha = 1; };
  /** 车上：阿周那坐着，弓在车板上，黑天在前面。word 他说话；ask 阿周那开口 */
  const talk = ({ s, now, word = 0, ask = 0 }) => {
    sky(0.6); dawn(0.42); G.hills(120, L, R, 0.8); G.ground(132, '#231f2e'); for (const e of [-1, 1]) for (let r = 0; r < 3; r++) for (let n = 0; n < 26; n++) { const x = 200 + e * (120 + n * 17 + r * 8), y = 142 + r * 11; if (r === 0 && n % 5 === 2) G.flag(x, y, 20, e < 0 ? LAMP : RED, now + n, 0, 0.8); light(x, y, 2.3, e < 0 ? LAMP : RED, 0.65); }
    G.cockpit(); G.gandiva(232, 246, 0.78, Math.PI / 2 + 0.08, 0, { arrow: 0 }); for (let n = 0; n < 3; n++) G.arrow(262 + n * 14, 220 + n * 7, 0.2 + n * 0.32, 0.9);
    G.arjuna(150, 224, 1, 9); G.krishna(276, 178, 1, 10); if (word > 0.02) for (let n = 0; n < 6; n++) ring(276, 178, 20 + n * 13 + ((now * 6) % 13), KRISHNA, word * (0.7 - n * 0.11), 1.2);
    if (ask > 0.02) { for (let n = 0; n < 5; n++) ring(150, 224, 16 + n * 10 + ((now * 6) % 10), GOLD, ask * (0.8 - n * 0.15), 1.2); G.dots(162, 216, 262, 180, ask * ramp(s, 0.8, 3), GOLD, 26); }
  };
  /** 一条会动的线：y0 高度，amp 起伏，k 快慢；画满宽屏 */
  const ribbon = (y0, amp, ph, c, now, a = 1, w = 2, half = 620, flat = null) => { const pts = []; for (let x = Math.max(L, 200 - half - 12); x <= Math.min(R, 200 + half + 12); x += 7) pts.push([x, y0 + Math.sin(x * 0.026 + ph - now * 0.9) * amp * (flat ? flat(x) : 1)]); path(pts); ink(c, a, w); };
  return { ...G, flame, glow, plant, hut, tree, talk, ribbon };
};

const sets = (K) => {
  const { g, at, dawn, ell, fill, horse, ink, light, path, ring, seg, sky } = K;
  const { hills, ground, arjuna, krishna, dots, flame, glow, plant, hut, tree, talk, ribbon } = common(K);
  const HOR = 112;
  /** 从高处看的一块块田。wide 0 = 眼前一块，1 = 拉远看见很多块 */
  const plots = ({ now, grow, wide, link, sun, half }) => {
    const c = lerp(150, 185, wide), cam = lerp(132, 330, wide), off = lerp(1, 2.55, wide), S = (X, Z) => [200 + (X * c) / Z, HOR + cam / Z];
    for (let j = 6; j >= 0; j--) { const z0 = off + j * 1.22, z1 = z0 + 1; for (let i = -14; i <= 14; i++) {
      const X = i * 2.24, mid = S(X, (z0 + z1) / 2), first = i === 0 && j === 0, k = cl(2.5 / z0, 0.2, 1.15) * lerp(1.4, 0.92, wide), q = 1; if (Math.abs(mid[0] - 200) > half + 60) continue;
      const a = first ? 1 : lerp(0.26, 0.95, Math.max(wide, 0)) * q; path([S(X - 1, z0), S(X + 1, z0), S(X + 1, z1), S(X - 1, z1)]); g.closePath(); g.globalAlpha = a; fill(sun > 0.02 ? `rgb(${lerp(66, 128, sun)},${lerp(47, 92, sun)},${lerp(42, 52, sun)})` : '#422f2a'); g.globalAlpha = 1; ink(GOLD, a, first ? 1.6 : 1);
      for (let n = 1; n < 7; n++) { const u = X - 1 + n / 3.5, A = S(u, z0), B = S(u, z1); seg(...A, ...B, GOLD, 0.38 * a, 0.8); }
      if (j < 4) for (let r = 3; r >= 0; r--) for (let n = 0; n < 6; n++) { if (!first && (r + n) % 2) continue; const Z = z0 + 0.14 + r * 0.24, [x, y] = S(X - 0.86 + n / 2.9, Z); if (Math.hypot(x - mid[0], (y - mid[1]) * 1.6) < 20 * k) continue; const h = (first ? 21 : 12) * k * grow * (0.75 + 0.5 * RND[(r * 6 + n + i + 40) % 400]); if (first || j < 2) plant(x, y, h, { now, a, w: 0.8 }); else seg(x, y, x, y - h, LEAF, a, 1); }
      if (first || wide > 0.05) { const f = first ? 1 : wide; flame(mid[0], mid[1] - 7 * k, (first ? 1.15 : 0.95) * k, f); if (first) ring(mid[0], mid[1] - 9 * k, 20 * k, SELF, 0.7, 1); if (link > 0.02) { ring(mid[0], mid[1] - 9 * k, 15 * k, KRISHNA, link, 1.3); if (j < 5) { g.beginPath(); g.moveTo(mid[0], mid[1] - 24 * k); g.quadraticCurveTo(lerp(mid[0], 200, 0.35), 70, 200, 26); ink(KRISHNA, 0.42 * link, 0.9); } } }
    } }
  };
  const three = [[SATTVA, 0], [RAJAS, 2.1], [TAMAS, 4.2]];

  return {
    talk({ s, now, p }) {
      talk({ s, now, word: p.word }); const t = p.plot * ramp(s, 1.4, 4); if (t < 0.01) return; // 他说到的那块田，浮在车上面
      glow(200, 74, 120, GOLD, 0.35 * t); at(200, 74, 0, () => { g.scale(t, t); path([[-54, -24], [54, -24], [88, 28], [-88, 28]]); g.closePath(); fill('#422f2a'); ink(GOLD, 1, 1.7); for (let n = 1; n < 9; n++) seg(-54 + n * 12, -24, -88 + n * 19.6, 28, GOLD, 0.5, 0.9); for (let r = 0; r < 3; r++) for (let n = 0; n < 8; n++) plant((n - 3.5) * (13 + r * 3.6), -10 + r * 16, 11 + r * 2, { now, w: 0.8 }); });
    },
    fields({ s, now, p, half }) {
      sky(1 - 0.6 * p.sun); if (p.sun > 0.02) dawn(0.95 * p.sun); hills(HOR + 6, L, R, 0.8); ground(HOR + 16, p.sun > 0.5 ? '#3a3040' : '#1a1c30');
      if (p.sun > 0.02) { const y = lerp(112, 58, p.sun); glow(200, y, 210, '255,214,140', p.sun); for (let n = 0; n < 26; n++) { const a = (n / 26) * TAU; seg(200 + Math.cos(a) * 32, y + Math.sin(a) * 32, 200 + Math.cos(a) * (n % 2 ? 42 : 54), y + Math.sin(a) * (n % 2 ? 42 : 54), GOLD, 0.95 * p.sun, 1.3); } ell(200, y, 25, 25); fill('#ffe6a8'); ink(GOLD, 1, 1.4); }
      plots({ now, ...p, half }); if (p.link > 0.02) { glow(200, 26, 90, KRISHNA, 0.8 * p.link); krishna(200, 26, p.link, 10); }
    },
    soil({ s, now, p, half }) {
      // 田的剖面：地、水、火、风、空，一层一层
      sky(0.8); hills(128, L, R, 0.6); const top = 156, H = 23, a = Math.max(L, 200 - half - 10), b = Math.min(R, 200 + half + 10), col = ['#4a342c', '#1d3f66', '#5c2c22', '#263350', '#080c1c'];
      for (let k = 0; k < 5; k++) { const t = ramp(s + p.grow * 9, 0.2 + k * 0.5, 1.2 + k * 0.5), y = top + k * H; g.fillStyle = '#121a30'; g.fillRect(a, y, b - a, k === 4 ? 300 : H + 1); g.globalAlpha = t; g.fillStyle = col[k]; g.fillRect(a, y, b - a, k === 4 ? 300 : H); g.globalAlpha = 1; seg(a, y, b, y, GOLD, k ? 0.45 : 1, k ? 0.8 : 1.6); if (t < 0.05) continue;
        for (let x = Math.floor(a / 17) * 17, n = 0; x < b; x += 17, n++) { const j = RND[(n * 7 + k * 31) % 480]; if (k === 0) { ell(x + j * 9, y + 6 + j * 11, 2.6 + j * 2, 1.8 + j); ink('226,190,150', 0.8 * t, 0.9); } else if (k === 1) for (const d of [7, 15]) { g.beginPath(); g.moveTo(x, y + d); g.quadraticCurveTo(x + 4, y + d - 4 + Math.sin(now * 2 + n), x + 8.5, y + d); g.quadraticCurveTo(x + 13, y + d + 4, x + 17, y + d); ink('140,190,240', 0.8 * t, 1); } else if (k === 2) { const h = 11 + 5 * Math.sin(now * 5 + n * 1.9); g.beginPath(); g.moveTo(x + 4, y + H - 2); g.quadraticCurveTo(x + 3, y + H - h * 0.6, x + 8, y + H - 2 - h); g.quadraticCurveTo(x + 14, y + H - h * 0.5, x + 12, y + H - 2); fill(`rgba(${RAJAS},${0.75 * t})`); } else if (k === 3) { const q = x + ((now * 9) % 17); g.beginPath(); g.moveTo(q, y + 7 + j * 8); g.quadraticCurveTo(q + 7, y + 3 + j * 8, q + 13, y + 8 + j * 8); ink(PALE, 0.85 * t, 1); } else { ell(x + j * 12, y + 6 + ((n * 13) % 26), 0.9, 0.9); fill(`rgba(${LAMP},${0.9 * t})`); } } }
      const on = ramp(s + p.grow * 9, 2.6, 4.6); // 十种感官的芽，加上中间的心；碰到的五样东西浮在上面
      for (let n = 0; n < 11; n++) { if (n === 5) continue; const x = 50 + n * 30, o = 72 + Math.round((x - 72) / 64) * 64, h = Math.abs(x - 200) < 40 ? 34 : 46; plant(x, top, h * on, { now, w: 1, bend: cl((o - x) / h, -0.7, 0.7), a: 1 - p.grow * 0.85 }); }
      for (let n = 0; n < 5; n++) { const x = 72 + n * 64, y = 84 + Math.sin(now * 0.8 + n * 1.7) * 4 - (n % 2) * 16; light(x, y, 3.6, [GOLD, RED, SILVER, KRISHNA, RAJAS][n], on * (1 - 0.35 * p.grow)); ring(x, y, 8, PALE, 0.6 * on, 0.9); }
      if (p.grow > 0.02) { const q = (n) => ramp(s, 0.3 + n * 0.6, 2 + n * 0.6); // 欲望伸手去够，厌恶缩开，快乐开花，痛苦带刺
        const kinds = [[62, RAJAS, null, 0.42], [128, TAMAS, null, -0.7], [272, GOLD, GOLD, 0], [338, RED, null, 0.12]]; kinds.forEach(([x, c, head, bend], n) => { const h = 84 * q(n); plant(x, top, h, { c, head, bend, now, w: 1.7 }); if (n === 3) for (let m = 1; m < 8; m++) for (const e of [-1, 1]) if (h > m * 11) seg(x + m * m * 0.12, top - m * 10.4, x + m * m * 0.12 + e * 7, top - m * 10.4 - 5, RED, 1, 1.2); if (n === 0 && h > 80) light(x + 38, top - 78, 4, GOLD, 0.9); }); }
      flame(200, top - 15, 1.3); ring(200, top - 18, 22, SELF, 0.7, 1);
    },
    dais({ s, now, p }) {
      sky(0.8); hills(196, L, R, 0.7); ground(208); const t = p.low, h = 15 * (1 - t); // 高台一级级矮下去，和别人站平
      for (let n = 0; n < 6; n++) if (h > 0.4) { const w = 86 - n * 11; g.beginPath(); g.rect(200 - w, 214 - (n + 1) * h, w * 2, h); fill('#3a2c44'); ink(GOLD, cl(0.3 + h / 9), 1.3); for (let q = -w + 8; q < w; q += 14) seg(200 + q, 214 - (n + 1) * h + 3, 200 + q, 214 - n * h - 2, GOLD, 0.3, 0.6); }
      const y = 214 - 6 * h - 12; for (let n = 0; n < 22; n++) { const a = Math.PI + (n / 21) * Math.PI, l = (n % 2 ? 26 : 40) * (1 - t); if (l > 1) seg(200 + Math.cos(a) * 18, y + Math.sin(a) * 18, 200 + Math.cos(a) * (18 + l), y + Math.sin(a) * (18 + l), GOLD, 0.9 * (1 - t), 1.4); }
      for (const e of [-1, 1]) for (let n = 0; n < 17; n++) { const x = 200 + e * lerp(110 + n * 34, 34 + n * 32, t), yy = 206 + (RND[n + (e > 0 ? 30 : 0)] - 0.5) * 12; light(x, yy, 5, LAMP, 0.95); if (t > 0.6 && n < 7) dots(x - e * 9, yy, x - e * 23, yy, (t - 0.6) * 2.5, SELF, 5); } arjuna(200, y + 1, 1, lerp(10, 5.6, t));
    },
    ages({ s, now }) {
      sky(0.8); hills(170, L, R, 0.6); ground(186, '#241f2a'); const K5 = [[52, 18, 0, null], [124, 74, 0, GOLD], [200, 66, 0.42, '190,170,130'], [274, 48, 0.95, null], [348, 0, 0, null]], u = ramp(s, 0.4, 5) * 4;
      K5.forEach(([x, h, bend, head], n) => { const t = ramp(s, 0.3 + n * 0.95, 1.4 + n * 0.95), c = [LEAF, LEAF, '176,168,120', TAMAS, TAMAS][n]; if (n < 4) plant(x, 196, h * t, { c, head, bend, now, w: 1.6 }); else { g.beginPath(); g.moveTo(x - 32, 195); g.quadraticCurveTo(x, 188, x + 32, 196); ink(TAMAS, t, 2); for (let m = 0; m < 5; m++) { ell(x - 22 + m * 11, 201 + (m % 2) * 4, 2, 1.4); fill(`rgba(${GOLD},${t})`); } }
        if (n === 3) for (let m = 0; m < 6; m++) { const q = (now * 0.25 + m / 6) % 1; ell(x + 18 + m * 6 + Math.sin(q * 6 + m) * 5, 158 + q * 38, 2.8, 1.5, q * 5); fill(`rgba(${TAMAS},${t * (1 - q * 0.4)})`); } });
      for (let n = 0; n < 4; n++) dots(K5[n][0] + 18, 214, K5[n + 1][0] - 14, 214, cl(u - n), GOLD, -5); const back = ramp(s, 5, 6.8); g.beginPath(); for (let n = 0; n <= 40 * back; n++) { const t = n / 40; g.lineTo(lerp(348, 52, t), 218 + Math.sin(Math.PI * t) * 34); } ink(RED, 0.9 * back, 1.5); // 倒下的种子，又回到第一棵
      light(lerp(52, 348, u / 4), 214, 5, GOLD, 1 - back * 0.4); if (back > 0.9) light(52, 214, 5, GOLD, 1);
    },
    even({ s, now, p, half }) {
      sky(0.8); hills(204, L, R, 0.7); ground(214); hut(84, 214, 1.15); for (let n = 0; n < 3; n++) light(140 + n * 12, 208 - (n === 0 ? 3 : 0), 4 - n * 0.7, LAMP, 0.95);
      const x = 256, y = 122, f = (q) => lerp(1, cl(Math.abs(q - x) / 190) ** 1.5, p.on); // 喜欢的、不喜欢的像浪一样来，到他这里就平了
      ribbon(y - 5, 58, 0, GOLD, now, 0.95, 2, half, f); ribbon(y + 5, 58, Math.PI, RED, now, 0.9, 2, half, f); for (let n = 0; n < 3; n++) ribbon(y - 14 - n * 7, 46 - n * 9, 0.2, GOLD, now, 0.3 - n * 0.07, 0.9, half, f), ribbon(y + 14 + n * 7, 46 - n * 9, Math.PI + 0.2, RED, now, 0.3 - n * 0.07, 0.9, half, f);
      glow(x, y, 70, GOLD, 0.5 * p.on); arjuna(x, y + Math.sin(now * 2) * 14 * (1 - p.on), 1, 8.5); ring(x, y, 18, GOLD, 0.8 * p.on, 1.1); dots(162, 204, x - 6, y + 14, ramp(s, 1, 3), PALE, -16);
    },
    quiet({ s, now, p }) {
      sky(1); hills(190, L, R, 1); ground(206); for (const [x, k] of [[-160, 0.6], [-90, 0.7], [-24, 0.62], [28, 0.72], [82, 0.55]]) hut(x, 210, k, 0.6); for (let n = 0; n < 26; n++) light(-170 + n * 11 + RND[n] * 9, 214 + RND[n + 40] * 16, 2.6, LAMP, 0.65); // 热闹在那一头
      g.beginPath(); g.moveTo(168, 214); g.bezierCurveTo(210, 206, 220, 168, 286, 166); g.bezierCurveTo(350, 164, 372, 214, 460, 214); g.closePath(); fill('#1b2a46'); ink(PALE, 0.9, 1.3); for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(178 + n * 9, 212); g.bezierCurveTo(216 + n * 5, 206, 226 + n * 4, 170 + n * 7, 286, 168 + n * 7); g.bezierCurveTo(344 - n * 4, 168 + n * 7, 366 - n * 6, 206, 440 - n * 12, 212); ink(PALE, 0.22, 0.7); }
      tree(322, 172, 88); const x = lerp(110, 266, p.on), y = lerp(212, 160, ramp(p.on, 0.4, 0.95)); dots(110, 212, 184, 209, cl(p.on * 2), GOLD, 0); dots(188, 208, 258, 166, cl(p.on * 2 - 1), GOLD, -6); arjuna(x, y, 1, 7.5); const t = ramp(s, 3, 5); krishna(230, 40, t, 9); seg(x - 1.5, y - 7, lerp(x - 1.5, 233, t), lerp(y - 7, 53, t), KRISHNA, 0.95 * t, 1.7); for (let n = 0; n < 3; n++) ring(x, y, 14 + n * 8, GOLD, t * (0.6 - n * 0.16), 1);
    },
    neither({ s, now, p }) {
      sky(1 - 0.35 * p.on); hills(222, L, R, 0.5); ground(232); const t = ramp(s, 1.6, 5); // 实的不是它，空的也不是它：它在两个圈的外面和里面，没有边
      glow(200, 126, 420 * t, SELF, 0.95 * t); glow(200, 126, 200, SELF, 0.55 * t); const a = 1 - 0.72 * t, y = 134;
      ell(116, y, 46, 46); g.globalAlpha = a; fill('#3e5688'); g.globalAlpha = 1; ink(LAMP, a, 2); g.save(); ell(116, y, 45, 45); g.clip(); for (let n = -9; n < 18; n++) seg(66 + n * 8, y + 46, 112 + n * 8, y - 46, LAMP, 0.5 * a, 1); g.restore();
      g.setLineDash?.([5, 5]); ring(284, y, 46, LAMP, a, 1.7); g.setLineDash?.([]); for (let n = 0; n < 40; n++) { const q = (now * 0.12 + RND[n]) % 1, u = RND[n + 60] * TAU, r = 20 + q * 210; ell(200 + Math.cos(u) * r, 126 + Math.sin(u) * r * 0.8, 1.2, 1.2); fill(`rgba(${SELF},${t * Math.sin(Math.PI * q)})`); }
    },
    every({ s, now, p, half }) {
      sky(1); hills(150, L, R, 1); ground(166); const w = ramp(s, 0.4, 5) * 660, lit = (x, y) => cl((w - Math.hypot(x - 200, y - 130)) / 60);
      glow(200, 130, w, SELF, 0.5); g.beginPath(); g.moveTo(L, 206); g.bezierCurveTo(60, 180, 260, 236, R, 200); g.lineTo(R, 224); g.bezierCurveTo(260, 262, 60, 204, L, 232); g.closePath(); fill('#1d3f66'); ink(PALE, 0.8, 1); for (let n = 0; n < 34; n++) { const x = L + n * 37, y = 214 + Math.sin(x * 0.012 + 1) * 9; seg(x, y, x + 16, y + 1, LAMP, 0.45, 0.9); }
      for (const [x, k] of [[60, 0.8], [108, 0.6], [-90, 0.8], [470, 0.7], [338, 0.72]]) hut(x, 186, k, lit(x, 180)); for (const [x, h] of [[158, 58], [256, 74], [-20, 66], [400, 62], [-150, 70], [540, 72]]) tree(x, 188, h);
      for (let n = 0; n < 210; n++) { const x = L + RND[n] * (R - L), y = -60 + RND[n + 211] * 310; if (Math.abs(x - 200) > half + 10) continue; const a = lit(x, y); if (a > 0.02) { light(x, y, 1.6 + RND[n + 90] * 1.4, SELF, a * 0.95); ring(x, y, 5 + 3 * Math.sin(now * 1.4 + n), SELF, 0.4 * a, 0.8); } }
      ring(200, 130, w, SELF, 0.8 * (1 - ramp(s, 3, 5)), 1.4);
    },
    one({ s, now, p, half }) {
      sky(0.9); const t = ramp(s, 1.8, 5.2), xs = [-360, -270, -190, -96, -24, 42, 104, 158, 206, 262, 322, 380, 452, 530, 610, 700, 780], y = (x) => { let h = 0; xs.forEach((q, n) => { h += (56 + RND[n + 7] * 34) * Math.exp(-(((x - q) / 25) ** 2)); }); return 206 - h + Math.sin(x * 0.02 + now * 0.5) * 2; };
      const a = Math.max(L, 200 - half - 10), b = Math.min(R, 200 + half + 10), pts = []; for (let x = a; x <= b; x += 4) pts.push([x, y(x)]); path([...pts, [b, 500], [a, 500]]); g.closePath(); const q = g.createLinearGradient(0, 110, 0, 280); q.addColorStop(0, `rgba(${SELF},0.95)`); q.addColorStop(1, 'rgba(214,180,120,0.8)'); g.fillStyle = q; g.fill(); path(pts); ink(SELF, 1, 1.6);
      for (let n = 1; n < 5; n++) { path(pts.map(([x, z]) => [x, z + n * (9 + n * 2)])); ink('150,112,62', 0.35 * t, 0.9); } // 遮着的暗面退下去：原来是同一片光
      const cover = lerp(138, 300, t); g.fillStyle = '#0e1730'; g.fillRect(a, cover, b - a, 700); if (t < 0.98) { for (let n = 0; n < 9; n++) seg(a, cover + n * (4 + n), b, cover + n * (4 + n), PALE, (n ? 0.2 : 0.95) * (1 - t * 0.6), n ? 0.7 : 1.4); } xs.forEach((x, n) => { if (Math.abs(x - 200) < half + 20) light(x, 206 - (56 + RND[n + 7] * 34) + 4, 4.4, SELF, 1); });
    },
    beyond({ s, now, p, half }) {
      sky(0.35); ground(226, '#141b34'); const t = ramp(s, 0.4, 3.4); glow(200, 24, 250, SELF, t); ell(200, 24, 24, 24); fill(`rgba(255,250,236,${t})`); for (let n = 0; n < 5; n++) ring(200, 24, 34 + n * 13, SELF, t * (0.6 - n * 0.1), 1);
      for (let n = 0; n < 11; n++) { const x = 200 + (n - 5) * 54, k = ramp(s, 2.2 + Math.abs(n - 5) * 0.2, 4 + Math.abs(n - 5) * 0.2), y = 206 + (n % 2) * 14; g.beginPath(); g.moveTo(198, 46); g.lineTo(202, 46); g.lineTo(lerp(202, x + 11, k), lerp(46, y, k)); g.lineTo(lerp(198, x - 11, k), lerp(46, y, k)); g.closePath(); fill(`rgba(${SELF},${0.17 * k})`); }
      for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) { const x = L + n * 56 + r * 23 + Math.sin(now * 0.2 + n) * 5; if (Math.abs(x - 200) > half + 50) continue; ell(x, 100 + r * 15, 40, 15); g.globalAlpha = 0.86; fill('#050814'); g.globalAlpha = 1; for (let m = 0; m < 3; m++) { ell(x, 101 + r * 15 + m * 3, 38 - m * 8, 13 - m * 3, 0, Math.PI, TAU); ink(TAMAS, 0.7 - m * 0.18, 0.9); } } // 黑暗在下面，光在黑暗之外
      for (let n = 0; n < 11; n++) { const x = 200 + (n - 5) * 54, k = ramp(s, 3.2 + Math.abs(n - 5) * 0.2, 4.6 + Math.abs(n - 5) * 0.2), y = 206 + (n % 2) * 14; ell(x, y, 17, 17); fill('rgba(28,42,78,0.95)'); ink(LAMP, 0.85, 1.3); flame(x, y + 2, 0.85, k); }
    },
    nature({ s, now, p, half }) {
      sky(0.8); hills(158, L, R, 0.5); ground(170, '#1b1930'); const cl0 = p.cling, y0 = 200; // 三色的线一直在织：做事的是它们
      const pods = [-130, -50, 40, 120, 200, 280, 360, 450, 530]; three.forEach(([c, ph], n) => { ribbon(y0, 22, ph, c, now, 0.95, 3.2, half); ribbon(y0 + 5, 22, ph, c, now, 0.35, 1, half); ribbon(y0 - 5, 22, ph, c, now, 0.35, 1, half); });
      const made = p.free > 0.02 || cl0 > 0.02 ? 1 : ramp(s, 0.6, 4.4), show = cl(1 - cl0 * 4); if (show > 0.01) { g.globalAlpha = show; tree(84, 184, 74 * made, show); g.globalAlpha = show; hut(320, 186, 0.05 + 0.75 * made); for (const x of [30, 134, 262, 372]) plant(x, 186, (30 + 6 * Math.sin(now * 0.8 + x)) * made, { now, w: 1.1, a: show, head: GOLD }); g.globalAlpha = 1; } // 树、草、屋，都是它织出来的
      const u = ramp(s, 1.2, 6.6) * 3 * cl0, i = Math.min(3, Math.floor(u)), fr = u - i, px = 40 + 80 * (i + ramp(fr, 0.35, 1)), hop = Math.sin(Math.PI * ramp(fr, 0.35, 1)) * 34;
      if (cl0 > 0.02) pods.forEach((x, n) => { const near = 1 - cl(Math.abs(x - px) / 40), c = [GOLD, RED, LAMP, RAJAS, LEAF][n % 5]; g.beginPath(); g.moveTo(x, 150); g.bezierCurveTo(x + 30, 166, x + 28, 208, x, 218); g.bezierCurveTo(x - 28, 208, x - 30, 166, x, 150); g.closePath(); g.globalAlpha = cl0; fill('rgba(32,34,62,0.93)'); g.globalAlpha = 1; ink(c, cl0 * (0.55 + 0.45 * near), 1.7); for (const d of [0.55, 0.25]) { g.beginPath(); g.moveTo(x, 156); g.quadraticCurveTo(x + 34 * d, 186, x, 213); g.moveTo(x, 156); g.quadraticCurveTo(x - 34 * d, 186, x, 213); ink(c, 0.35 * cl0, 0.8); } if (near > 0.3) glow(x, 188, 44, c, near * cl0); });
      const fx = lerp(200, px, cl0), fy = lerp(lerp(88, 74, p.free), 192 - hop, cl0); three.forEach(([c], n) => { if (cl0 > 0.05) { const e = (n - 1) * 9; g.beginPath(); g.ellipse(fx, fy - 1, 13 + n * 1.5, 5, 0.5 * (n - 1), 0, TAU); ink(c, cl0, 1.7); g.beginPath(); g.moveTo(fx + e, fy + 6); g.quadraticCurveTo(fx + e * 2, fy + 22, fx + e * 2.4, y0 + 24); ink(c, 0.9 * cl0, 1.6); } });
      if (cl0 < 0.5) { const f = 1 - cl0 * 2; glow(fx, fy, lerp(70, 120, p.free), SELF, 0.65 * f); for (let n = 0; n < 2 + Math.round(3 * p.free); n++) ring(fx, fy - 3, 24 + n * 15, SELF, f * (0.75 - n * 0.13), 1.1); if (p.free < 0.5) for (let n = 0; n < 10; n++) { const q = (now * 0.24 + n / 10) % 1, e = n % 2 ? 1 : -1; light(fx + e * (60 * (1 - q) + 6), lerp(178, fy + 10, q), 2.6, e < 0 ? GOLD : RED, Math.sin(Math.PI * q) * ramp(s, 2.4, 4)); } else three.forEach(([c], n) => { const e = n - 1, d = ramp(s, 0.3, 2.6); g.beginPath(); g.moveTo(fx + e * 20 - 12, lerp(110, 176, d)); g.quadraticCurveTo(fx + e * 26, lerp(126, 188, d), fx + e * 34 + 12, lerp(108, 178, d)); ink(c, 0.95 * (1 - d * 0.25), 1.9); }); } // 苦和乐升上来让它感受；看清以后，线松开掉下去
      flame(fx, fy, lerp(1.7, 1.15, cl0) + 0.4 * p.free);
    },
    paths({ s, now, half }) {
      sky(0.9); hills(96, L, R, 0.8); ground(106, '#1a2036'); const Y0 = 200, Y1 = 128; path([[L, Y1], [R, Y1], [R, Y0], [L, Y0]]); g.closePath(); fill('#070b18'); for (let n = 0; n < 9; n++) { const y = Y1 + 5 + n * 8; for (let x = L + ((n * 37 + now * 14) % 60); x < R; x += 60) { if (Math.abs(x - 200) > half + 40) continue; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 13, y - 4, x + 26, y); ink(TAMAS, 0.75, 1); } } seg(L, Y1, R, Y1, PALE, 0.8, 1.2); seg(L, Y0, R, Y0, PALE, 0.8, 1.2); // 中间那条黑的是死亡
      glow(200, 82, 130, SELF, 0.9); flame(200, 88, 2); for (let n = 0; n < 3; n++) ring(200, 84, 30 + n * 14, SELF, 0.55 - n * 0.14, 1);
      [58, 152, 248, 342].forEach((x, n) => { const X = lerp(x, 200, 0.62), Y = 116, t = ramp(s, 0.4 + n * 0.9, 3 + n * 0.9), P = (u) => [lerp(x, X, u) + Math.sin(u * Math.PI) * (x - 200) * 0.12, lerp(228, Y, u)]; const pts = []; for (let q = 0; q <= 20; q++) pts.push(P((q / 20) * t));
        if (n === 0) { path(pts); ink(GOLD, 1, 3); } else if (n === 1) for (let q = 0; q < 10; q++) { const [a, b] = P((q + 0.5) / 10); if ((q + 0.5) / 10 < t) { g.beginPath(); g.rect(a - 6, b - 2.4, 12, 4.8); fill('#4a3a2a'); ink(GOLD, 1, 1.1); } } else if (n === 2) for (let q = 0; q < 14; q++) { const [a, b] = P(q / 14); if (q / 14 < t) { ell(a + (q % 2 ? 3.4 : -3.4), b, 2, 3); fill(`rgba(${GOLD},1)`); } } else for (let q = 0; q < 9; q++) { const [a, b] = P(q / 9); if (q / 9 < t) { g.beginPath(); g.arc(a, b, 8, Math.PI * 1.15, Math.PI * 1.85); ink(GOLD, 1, 1.5); } }
        const [a, b] = P(t); if (n === 3) { light(x + 24, 232, 4.4, LAMP, 1); for (let q = 0; q < 3; q++) { const v = (now * 0.4 + q / 3) % 1; ring(x + 24, 232, 5 + v * 20, LAMP, 0.8 * (1 - v), 1); } } arjuna(a, b, 1, 6); if (n === 0) for (let q = 0; q < 2; q++) ring(a, b, 11 + q * 6, GOLD, 0.7 - q * 0.25, 1); });
    },
    equal({ s, now, p, half }) {
      sky(0.9); hills(196, L, R, 0.6); ground(208); const t = ramp(s, 2.4, 5.6), a = 1 - 0.72 * t, F = [[-110, 150], [44, 172], [118, 158], [198, 178], [278, 188], [350, 178], [500, 160]]; // 树、屋、马、草、石头：外形散了，里面那一朵还在
      tree(44, 212, 104, a); tree(-110, 212, 120, a); tree(500, 212, 112, a); g.globalAlpha = a; g.beginPath(); g.moveTo(86, 212); g.bezierCurveTo(90, 176, 104, 132, 122, 128); g.bezierCurveTo(142, 134, 150, 184, 156, 212); g.closePath(); fill('#26324f'); ink(PALE, 0.95, 1.4); for (let n = 0; n < 6; n++) seg(98 + n * 8, 204 - n * 3, 106 + n * 7, 176 - n * 5 + (n % 2) * 12, PALE, 0.45, 0.8); g.globalAlpha = 1;
      horse(200, 212, 1.05, 0.4 + Math.sin(now) * 0.06, a, ['#5a3a30', GOLD, '226,104,80']); plant(278, 212, 36, { now, a, w: 1.5, head: GOLD }); ell(350, 200, 26, 34); g.globalAlpha = a; fill('#1c2a4a'); g.globalAlpha = 1; light(350, 196, 9, GOLD, 0.42 * a); ring(350, 192, 22, GOLD, 0.9 * a, 1.4);
      for (let n = 0; n < 90; n++) { const f = F[n % 7], q = cl(t * 1.6 - RND[n] * 0.6); if (q <= 0 || q >= 1) continue; ell(f[0] + (RND[n + 91] - 0.5) * 70 + q * 16, f[1] + (RND[n + 182] - 0.5) * 70 + q * q * 40, 1.6, 1.6); fill(`rgba(${n % 2 ? LEAF : GOLD},${0.9 * (1 - q)})`); }
      F.forEach(([x], n) => { const y = 176; flame(x, y, 1.35); ring(x, y - 3, 17, SELF, 0.45 + 0.4 * t, 1); if (n) seg(F[n - 1][0] + 19, y - 3, x - 19, y - 3, SELF, 0.6 * t, 1); });
    },
    unfold({ s, now, p }) {
      sky(0.8); hills(262, L, R, 0.4); ground(270); const t = ramp(s, 0.3, 5), C = [LAMP, GOLD, RED, LEAF, KRISHNA, RAJAS, TAMAS, SILVER]; glow(200, 134, 150, SELF, 0.7);
      for (let n = 150; n > 0; n--) { const k = cl(t * 1.9 - (n / 150) * 0.9), r = 13 * Math.sqrt(n) * k * (n > 110 ? 1.12 : 1), a = n * 2.39996 + now * 0.03, x = 200 + Math.cos(a) * r, y = 134 + Math.sin(a) * r * 0.82; if (k <= 0) continue; if (n % 2) seg(200, 134, x, y, SELF, 0.2 * k, 0.8); const c = C[(n * 5) % 8]; light(x, y, 1.8 + RND[n] * 2.1, c, k * 0.95); if (n % 4 === 0) ring(x, y, 6.5, c, 0.65 * k, 0.9); }
      flame(200, 138, 2);
    },
    space({ s, now, p, half }) {
      sky(1); hills(196, L, R, 0.7); ground(208, '#231f2e'); // 地上扬起尘土和烟，天空还是干净的
      for (let n = 0; n < 9; n++) { const x0 = [-150, -60, 40, 96, 306, 362, 460, 560, 250][n]; if (n === 8) continue; path([[x0 - 12, 212], [x0 + 12, 206]]); ink('150,104,70', 1, 3); path([[x0 - 12, 206], [x0 + 12, 212]]); ink('150,104,70', 1, 3); light(x0, 203, 4 + Math.sin(now * 5 + n), RAJAS, 1); for (let m = 0; m < 15; m++) { const q = ((now * 0.07 + m / 15 + n * 0.13) % 1) * lerp(0.08, 1, p.on), x = x0 + Math.sin(q * 5 + n) * 20 * q + q * 30, y = 198 - q * 176; ell(x, y, 5 + q * 19, 4 + q * 11); fill(`rgba(120,104,112,${0.3 * (1 - q) * p.on})`); g.beginPath(); g.arc(x, y, 5 + q * 15, n + m, n + m + 2.6); ink('176,160,168', 0.55 * (1 - q) * p.on, 1); } }
      for (let n = 0; n < 34; n++) { const x = -160 + RND[n] * 720, y = -50 + RND[n + 50] * 150, q = 3 + RND[n + 99] * 3.4; seg(x - q, y, x + q, y, LAMP, 0.95 * p.on, 0.9); seg(x, y - q, x, y + q, LAMP, 0.95 * p.on, 0.9); ell(x, y, 1.3, 1.3); fill(`rgba(${SILVER},1)`); }
      ell(200, 172, 40, 46); fill('rgba(22,34,66,0.9)'); ink(LAMP, 0.9, 1.6); g.save(); ell(200, 172, 39, 45); g.clip(); for (let m = 0; m < 12; m++) { const q = (now * 0.09 + m / 12) % 1, x = 176 + (m % 5) * 12 + Math.sin(q * 6 + m) * 9, y = 222 - q * 100; g.beginPath(); g.arc(x, y, 5 + q * 9, m, m + 2.8); ink('176,160,168', 0.7 * (1 - q), 1.1); } g.restore(); glow(200, 172, 70, SELF, 0.7); flame(200, 176, 2);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
