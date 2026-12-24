// 《唯识三十颂》全书的画面。没有情节：颂里自己的比喻（河流、水里的波浪、种子）照画，没有比喻的地方画颂文说的那件事本身，不加比喻。
// 从头到尾同一套说法：最深的识（阿赖耶）= 底下一条流着的深蓝大河，河里的小金点 = 种子；第二层（意）= 河面上一点橙光，总望着河；
// 第三层（六种识）= 蓝白光，也用来画「有这种心的那个人」；凭想象安上去的东西 = 白色虚线；执取、烦恼 = 红；不再抓取的智慧 = 金光。
// 佛 = 莲花座上的金光（照《法华经》，不画样子）；最后「叫作法的身」只画遍满的光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { BODHI, FIRE, JADE, OCHRE, PINK, RED, RND, tools } from './lotus-sutra-2.js';

const MANAS = '255,168,96', DUSK = '150,132,176', DEEP = '96,150,214';
export const BEATS = [
  { at: '写书的是世亲', set: 'leaves', dur: 6, p: { on: 1 } },
  { at: '人们用各种各样的方式说', set: 'names', dur: 7, p: { say: 1 } },
  { at: '这些都只是借来的叫法', set: 'names', dur: 7, p: { say: 1, melt: 1 } },
  { at: '这种变现有三种', set: 'layers', dur: 7.5, p: { on: 1 } },
  { at: '这个名字的意思是仓库、住处', set: 'store', dur: 7, p: { on: 1 } },
  { at: '我们都觉察不到', set: 'store', dur: 7, p: { on: 1, up: 1 } },
  { at: '有五样作用总是伴随着它', set: 'five', dur: 8.5, p: { on: 1 } },
  { at: '它像一股激流', set: 'stream', dur: 6, p: { rush: 1 } },
  { at: '它就停止了', set: 'stream', dur: 6.5, p: { rush: 0, still: 1 } },
  { at: '第二种变现是叫作', set: 'manas', dur: 7, p: { on: 1 } },
  { at: '它总是和四种烦恼在一起', set: 'four', dur: 8.5, p: { on: 1 } },
  { at: '有三种情况没有它', set: 'absent', dur: 8, p: { on: 1 } },
  { at: '第三种变现，就是对六类对象的觉知', set: 'six', dur: 8.5, p: { on: 1 } },
  { at: '可以是善的、不善的', set: 'kinds', dur: 7.5, p: { on: 1 } },
  { at: '各有特定对象的也是五种', set: 'spec', dur: 8.5, p: { on: 1 } },
  { at: '不伤害', set: 'good', dur: 8, p: { on: 1 } },
  { at: '烦恼有六种', set: 'bad', dur: 9, p: { on: 1 } },
  { at: '掩盖过错', set: 'sly', dur: 8, p: { on: 1 } },
  { at: '心沉重迟钝、心浮动不安', set: 'slack', dur: 8, p: { on: 1 } },
  { at: '随着条件，在根本识', set: 'waves', dur: 9, p: { on: 1 } },
  { at: '意识随时都会生起', set: 'off', dur: 8, p: { on: 1 } },
  { at: '识的这种变现，就是分别', set: 'draw', dur: 7, p: { on: 1 } },
  { at: '被它分别出来的那个东西', set: 'draw', dur: 7.5, p: { on: 1, gone: 1 } },
  { at: '靠着彼此的力量', set: 'mutual', dur: 7.5, p: { on: 1 } },
  { at: '做过的事（业）会留下习气', set: 'scent', dur: 7, p: { on: 1 } },
  { at: '前一个果报用尽以后', set: 'again', dur: 8.5, p: { on: 1 } },
  { at: '凭想象安上去的）。用哪', set: 'nature', dur: 6.5, p: { put: 1 } },
  { at: '从条件中产生', set: 'nature', dur: 7.5, p: { put: 0.0, dep: 1 } },
  { at: '永远远离了前面那种', set: 'nature', dur: 7.5, p: { put: 0, dep: 1, clear: 1 } },
  { at: '既不是另一回事，也不是同一回事', set: 'bloom', dur: 8, p: { on: 1 } },
  { at: '佛说过', set: 'told', dur: 7, p: { on: 1 } },
  { at: '因为它任何时候都是那个样子', set: 'such', dur: 9, p: { on: 1 } },
  { at: '像种子一样埋着的习性', set: 'buried', dur: 7, p: { on: 1 } },
  { at: '把某样东西摆在自己面前', set: 'front', dur: 6.5, p: { hold: 1 } },
  { at: '被取的东西没有了', set: 'front', dur: 7.5, p: { hold: 0, open: 1 } },
  { at: '根基）就转变了', set: 'turn', dur: 8.5, p: { on: 1 } },
  { at: '不可思议，是善的', set: 'body', dur: 8, p: { on: 1 } },
  { at: '到这里结束', set: 'leaves', dur: 6, p: { on: 1, tie: 1 } },
];
const START = { leaves: { on: 0, tie: 0 }, names: { say: 0, melt: 0 }, store: { on: 0, up: 0 }, stream: { rush: 0.6, still: 0 }, draw: { on: 0, gone: 0 }, nature: { put: 0, dep: 0, clear: 0 }, front: { hold: 0, open: 0 } };
for (const b of BEATS) START[b.set] ??= { on: 0 };

const sets = (K) => {
  const { g, at, dawn, ell, fill, ink, jar, light, moon, path, ring, seg, sky } = K;
  const T = tools(K), { sh, veil, box, flood, ground, hills, grass, glow, rays, lotus, enthroned, monk, flame, tree, crag, blossom, hut, drum, oil, dotted } = T;
  // 河流了多远：快慢会变，所以一格一格累加，不直接用时间乘速度
  let run = 0, last = 0;
  const flow = (v) => { run += cl(T.now - last, 0, 0.1) * v; last = T.now; return run; };
  /** 一条画满宽屏的大河，水面在 y0。amp 起伏，gold 变成多金，seeds 河里带着多少种子 */
  const river = (y0, { amp = 3, gold = 0, seeds = 1, f = run, rows = 13, dark = 0 } = {}) => {
    const q = g.createLinearGradient(0, y0, 0, y0 + 150), mix = (a, b) => a.map((v, i) => Math.round(lerp(v, b[i], gold))).join(',');
    q.addColorStop(0, `rgb(${mix([34, 78, 128], [150, 120, 66])})`); q.addColorStop(1, `rgb(${mix([12, 26, 56], [44, 44, 62])})`);
    const top = (x, k) => y0 + Math.pow(k, 1.35) * 4.6 + Math.sin(x * 0.021 - f * 1.5 + k * 1.7) * amp * (1 + k * 0.05) + Math.sin(x * 0.053 - f * 2.6 + k) * amp * 0.45;
    const line = (k) => { const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, top(x, k)]); return pts; };
    path(line(0)); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); g.fillStyle = q; g.fill();
    if (dark > 0) { g.fillStyle = `rgba(8,12,26,${dark})`; g.fill(); }
    for (let k = 0; k < rows; k++) { path(line(k)); ink(gold > 0.5 ? '255,226,158' : k % 3 ? DEEP : LAMP, k ? 0.42 - k * 0.015 : 0.95, k ? 0.9 : 1.6); }
    for (let n = 0; n < 34 * seeds; n++) { const x = L + (((RND[n] * 1240 + f * (26 + RND[n + 40] * 16)) % 1240) + 1240) % 1240, k = 1.5 + RND[n + 80] * 9; light(x, top(x, k) + 2, 1.7, GOLD, 0.95); }
    return top;
  };
  /** 蓝白光坐在草垫上 = 一个人 */
  const one = (x, y, r = 5, a = 1) => monk(x, y - r * 1.4, r, a);
  const boulder = (x, y, w, h, c = '#4a4c66') => { path([[x - w, y], [x - w * 0.8, y - h * 0.7], [x - w * 0.2, y - h], [x + w * 0.5, y - h * 0.85], [x + w, y - h * 0.2], [x + w * 0.9, y]]); g.closePath(); fill(c); ink(PALE, 0.95, 1.3); seg(x - w * 0.4, y - h * 0.8, x - w * 0.2, y - h * 0.3, PALE, 0.4, 0.9); seg(x + w * 0.4, y - h * 0.7, x + w * 0.55, y - h * 0.25, PALE, 0.4, 0.9); };
  const pot = (x, y, h, c = '#8a5434', a = 1) => veil(a, () => at(x, y, 0, () => { g.scale(h / 40, h / 40); sh('M-9 -40 L9 -40 L7 -34 C24 -28 24 -6 10 0 L-10 0 C-24 -6 -24 -28 -7 -34 Z'); fill(c); ink(GOLD, 1, 1.2); for (const v of [-26, -21]) { g.beginPath(); g.moveTo(-17, v); g.quadraticCurveTo(0, v + 5, 17, v); ink(GOLD, 0.7, 0.8); } }));
  const bowl = (x, y, w, water = 1, rot = 0) => at(x, y, rot, () => { g.beginPath(); g.moveTo(-w, -w * 0.7); g.bezierCurveTo(-w * 0.8, w * 0.2, w * 0.8, w * 0.2, w, -w * 0.7); g.closePath(); fill('#8a5434'); ink(GOLD, 1, 1.2); ell(0, -w * 0.7, w, w * 0.26); fill(water ? '#3a7ab8' : '#2a1c18'); ink(LAMP, 0.95, 1); });
  const mango = (x, y, r, c = '#d8903c') => { g.beginPath(); g.moveTo(x, y - r); g.bezierCurveTo(x + r * 1.1, y - r, x + r * 1.1, y + r * 0.7, x + r * 0.1, y + r * 1.15); g.bezierCurveTo(x - r * 0.9, y + r * 0.9, x - r * 1.1, y - r * 0.8, x, y - r); g.closePath(); fill(c); ink(BODHI, 1, 1.1); g.beginPath(); g.moveTo(x, y - r); g.quadraticCurveTo(x + r * 0.7, y - r * 1.7, x + r * 1.3, y - r * 1.2); g.quadraticCurveTo(x + r * 0.7, y - r * 0.8, x, y - r); fill('#3c7a50'); ink(JADE, 1, 0.9); };
  const mist = (x, y, w, a, c = '#0a0c1a') => { if (a <= 0.02) return; veil(a, () => { for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU; ell(x + Math.cos(t) * w * 0.6 + Math.sin(T.now * 0.6 + n) * 2, y + Math.sin(t) * w * 0.32, w * 0.42, w * 0.27); fill(c); ink(DUSK, 0.7, 1); } ell(x, y, w * 0.72, w * 0.36); fill(c); }); };
  const dash = (f) => { g.setLineDash([4, 4]); f(); g.setLineDash([]); };
  const pool = (y = 0) => { ell(0, y, 40, 8); fill('#22548a'); ink(LAMP, 0.95, 1.2); };
  /** 说话：从 (x, y) 朝 dir 散开的短弧 */
  const words = (x, y, dir, a, c = LAMP) => { for (let n = 0; n < 3; n++) { const q = (T.now * 0.4 + n / 3) % 1; g.beginPath(); g.arc(x, y, 9 + q * 16, dir - 0.5, dir + 0.5); ink(c, a * (1 - q * 0.7), 1.4); } };
  /** 几件小事分两排摆在坡上：P = [[x, y, 大小, 画]]，一件接一件出现 */
  const scenes = (s, dur, P, big = 1, lift = 0) => P.forEach(([x, y0, z0, f], n) => { const z = z0 * big, y = y0 < 200 ? y0 - lift : y0; const t = cl((s - 0.2 - (n * (dur - 2)) / P.length) / 1.8); if (t > 0) veil(cl(t * 2.4), () => at(x, y, 0, () => { g.scale(z, z); f(t); })); });
  const terrace = (y1, y2, c1 = '#1d2c44', c2 = '#182438') => { ground(y1, c1, 0.05); g.fillStyle = c2; const pts = []; for (let x = L; x <= R; x += 14) pts.push([x, y2 + Math.sin(x * 0.017) * 4]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); g.fill(); path(pts); ink(PALE, 0.55, 1.1); };
  const D = (n) => BEATS.find((b) => b.set === n).dur;

  /** 贝叶书：一叠写了字的长叶子，两个孔穿绳 */
  const leaf = (x, y, w, rot, a = 1) => veil(a, () => at(x, y, rot, () => { g.beginPath(); g.moveTo(-w, -7); g.quadraticCurveTo(0, -9, w, -7); g.quadraticCurveTo(w + 3, 0, w, 7); g.quadraticCurveTo(0, 9, -w, 7); g.quadraticCurveTo(-w - 3, 0, -w, -7); g.closePath(); fill('#c2a468'); ink('90,64,34', 0.95, 1); for (const v of [-3, 0.4, 3.8]) for (let u = -w + 8; u < w - 8; u += 7) { if (Math.abs(Math.abs(u) - w * 0.42) < 6) continue; seg(u, v, u + 3 + RND[Math.abs(Math.round(u * 3 + v * 7)) % 300] * 3, v, '70,48,26', 0.9, 1); } for (const e of [-1, 1]) { ell(e * w * 0.42, 0, 1.8, 1.8); fill('#2a1c14'); } }));
  const treeLine = (x, y, k) => { const c = () => { g.beginPath(); g.moveTo(x - 4 * k, y); g.quadraticCurveTo(x - 1 * k, y - 24 * k, x - 3 * k, y - 42 * k); g.bezierCurveTo(x - 40 * k, y - 42 * k, x - 36 * k, y - 80 * k, x - 12 * k, y - 82 * k); g.bezierCurveTo(x - 4 * k, y - 106 * k, x + 28 * k, y - 98 * k, x + 24 * k, y - 80 * k); g.bezierCurveTo(x + 42 * k, y - 70 * k, x + 34 * k, y - 42 * k, x + 5 * k, y - 42 * k); g.quadraticCurveTo(x + 3 * k, y - 22 * k, x + 7 * k, y); }; return c; };
  const hutLine = (x, y, k) => () => { const m = (u, v) => g.moveTo(x + u * k, y + v * k), l = (u, v) => g.lineTo(x + u * k, y + v * k); g.beginPath(); m(3, 0); l(3, -29); m(67, -29); l(67, 0); m(26, 0); l(26, -21); l(44, -21); l(44, 0); m(-11, -27); g.quadraticCurveTo(x + 8 * k, y - 38 * k, x + 20 * k, y - 60 * k); g.quadraticCurveTo(x + 35 * k, y - 65 * k, x + 50 * k, y - 60 * k); g.quadraticCurveTo(x + 62 * k, y - 38 * k, x + 81 * k, y - 27 * k); g.quadraticCurveTo(x + 35 * k, y - 33 * k, x - 11 * k, y - 27 * k); for (let n = 0; n < 6; n++) { m(25 + n * 4, -58); l(10 + n * 10, -36); } };
  const potLine = (x, y, k) => () => { g.beginPath(); g.moveTo(x - 9 * k, y - 40 * k); g.lineTo(x + 9 * k, y - 40 * k); g.lineTo(x + 7 * k, y - 34 * k); g.bezierCurveTo(x + 24 * k, y - 28 * k, x + 24 * k, y - 6 * k, x + 10 * k, y); g.lineTo(x - 10 * k, y); g.bezierCurveTo(x - 24 * k, y - 6 * k, x - 24 * k, y - 28 * k, x - 7 * k, y - 34 * k); g.closePath(); };
  /** 依他起：一片由条件凑成的光影，像水光晃成一棵树的样子 */
  const shimmer = (x, y, k, a) => { if (a <= 0.02) return; for (let n = 0; n < 17; n++) { const v = n / 16, w = (v < 0.4 ? 6 : 34 * Math.sin(((v - 0.4) / 0.6) * Math.PI) ** 0.6 + 4) * k, Y = y - v * 104 * k, o = Math.sin(T.now * 1.3 + n * 0.8) * 2.4 * k; const pts = []; for (let u = -1; u <= 1.01; u += 0.2) pts.push([x + u * w + o, Y + Math.sin(u * 5 + T.now * 1.8 + n) * 1.6]); path(pts); ink(n % 2 ? LAMP : DEEP, a * 0.95, 1.7); } };

  const all = {
    leaves({ s, p }) {
      sky(1); hills(214); ground(222, '#1f2436', 0.06); const tie = p.tie, lit = 1; glow(200, 120, 220, GOLD, 0.16);
      box(66, 214, 268, 9, '#5a4028'); for (const x of [84, 316]) box(x - 6, 223, 12, 30, '#4a3422'); oil(374, 256, 92, lit, 1.05);
      if (tie < 0.02) { const N = 30; for (let n = 0; n < N; n++) { const t = ramp(s, 0.1 + n * 0.12, 1 + n * 0.12), c = n % 2, r = Math.floor(n / 2); leaf(118 + c * 146, 34 + r * 12.2 - (1 - t) * 16, 68, (RND[n] - 0.5) * 0.012, t); } } else {
        for (let n = 0; n < 30; n++) { const t = ramp(s, 0.1 + n * 0.05, 1.6 + n * 0.05), m = 29 - n, c = m % 2, r = Math.floor(m / 2); leaf(lerp(118 + c * 146, 200, t), lerp(34 + r * 12.2, 201 - n * 1.5, t), lerp(68, 104, t), 0); }
        const q = ramp(s, 3.2, 4.4), w = ramp(s, 4.2, 5.4); veil(q, () => { box(92, 208, 216, 6, '#6a4428'); box(92, 143 - (1 - q) * 30, 216, 7, '#6a4428'); }); if (w > 0) for (const e of [-1, 1]) { const x = 200 + e * 44; for (const d of [-2, 2]) seg(x + d, 213, x + d, lerp(213, 142, w), '196,150,96', 1, 2); if (w > 0.9) { ell(x, 141, 5, 3); fill('#c49660'); ink('90,64,34', 1, 0.9); seg(x + 3, 142, x + 10, 154, '196,150,96', 1, 1.8); } } }
    },
    names({ s, p }) {
      sky(1); hills(166); const m = p.melt, y = 218; ground(176, '#1c2c40', 0.05);
      if (m > 0) { g.fillStyle = `rgba(14,26,54,${0.9 * m})`; g.fillRect(L, 176, R - L, 400); g.save(); g.globalAlpha *= m; flow(0.8); river(232, { amp: 3, seeds: 0.6 }); g.restore(); }
      const solid = 1 - ramp(m, 0.15, 0.8); veil(solid, () => { hut(86, y, 1.9); tree(196, y - 2, 0.78); pot(268, y + 6, 40); });
      if (m > 0.05) { const q = ramp(m, 0.1, 0.9); for (const [f, x] of [[hutLine(52, y, 0.98), 86], [treeLine(196, y, 1.05), 196], [potLine(268, y + 4, 1), 268]]) { veil(q, () => { f(); ink(LAMP, 0.95, 1.7); }); for (let n = 0; n < 5; n++) { const pts = [], X = x - 16 + n * 8; for (let v = 0; v <= 1.001; v += 0.1) pts.push([X + Math.sin(v * 6 + T.now * 1.4 + n) * 3, lerp(244, y - 40, v * q)]); path(pts); ink(DEEP, 0.75 * q, 1.4); } } }
      // 说话的人，也说自己
      const S = p.say; for (const [x, v, to] of [[130, 252, -1.9], [236, 256, -1.2], [338, 244, 0]]) { const a = ramp(s + m * 9, 0.2 + (x - 130) * 0.006, 1.4 + (x - 130) * 0.006) * S; one(x, v, 5.6, a); if (m < 0.5) { if (to) words(x, v - 8, to, a * (1 - m * 2)); else { for (let n = 0; n < 3; n++) { const q = (T.now * 0.35 + n / 3) % 1; ring(x, v - 8, 26 - q * 14, LAMP, a * (1 - m * 2) * Math.sin(Math.PI * q), 1.4); } } } }
      if (m > 0.05) { dash(() => ring(338, 236, 17, LAMP, 0.95 * m, 1.4)); for (let n = 0; n < 4; n++) { const pts = []; for (let v = 0; v <= 1.001; v += 0.1) pts.push([326 + n * 8 + Math.sin(v * 5 + T.now + n) * 2, lerp(268, 250, v)]); path(pts); ink(DEEP, 0.8 * m, 1.3); } }
      if (p.say > 0.02 && m < 0.6) { const c = (1 - m / 0.6) * ramp(s + m * 9, 1.8, 3.6); dotted((k) => [lerp(126, 96, k), lerp(238, 190, k)], 7, LAMP, c, 1.4); dotted((k) => [lerp(240, 262, k), lerp(240, 208, k)], 5, LAMP, c, 1.4); dotted((k) => [lerp(232, 206, k), lerp(240, 180, k)], 8, LAMP, c, 1.4); }
    },
    layers({ s }) {
      sky(1); hills(130); ground(140, '#22384a', 0.05); const a = ramp(s, 0.2, 1.8), b = ramp(s, 2.2, 3.8), c = ramp(s, 4.2, 6.4); flow(0.9);
      g.fillStyle = '#141c30'; g.fillRect(L, 172, R - L, 400); seg(L, 172, R, 172, OCHRE, 0.7, 1.4); veil(0.08 + 0.92 * a, () => river(212, { amp: 3 }));
      const O = [[70, () => blossom(70, 100, 13, 0, PINK)], [124, () => drum(124, 118, 0.4)], [176, () => { for (let n = 0; n < 3; n++) { const pts = []; for (let v = 0; v < 1.01; v += 0.1) pts.push([170 + n * 6 + Math.sin(v * 6 + T.now + n) * 3, 116 - v * 30]); path(pts); ink(DUSK, 1, 1.5); } bowl(176, 120, 9, 0); }], [226, () => mango(226, 104, 10)], [278, () => { for (let n = 0; n < 4; n++) { box(262 + n, 112 - n * 5, 32 - n * 2, 5, n % 2 ? '#a85a6a' : '#8a4658', PINK, 1, 0.9); } }], [330, () => dash(() => { hutLine(312, 118, 0.52)(); ink(LAMP, 1, 1.3); })]];
      O.forEach(([x, f], n) => { const q = cl(c * 6 - n); veil(q, () => { f(); seg(x, 128, x, 142, LAMP, 0.7, 1); light(x, 149, 4.4, LAMP, 1); }); });
      veil(b, () => { light(200, 190, 7, MANAS, 1); for (let n = 0; n < 2; n++) ring(200, 190, 13 + n * 6 + Math.sin(T.now * 1.8 + n) * 1.2, MANAS, 0.7 - n * 0.25, 1.1); dotted((k) => [200, lerp(200, 216, k)], 3, MANAS, 0.9, 1.2); });
    },
    store({ s, p }) {
      // 上面是夜里的屋子和人，底下是看不见的仓库：一排排陶罐，装满种子
      const u = p.up, Z = lerp(1, 0.6, u), cy = lerp(0, 62, u); sky(1); g.save(); g.translate(200, 0); g.scale(Z, Z); g.translate(-200, cy / Z + 60 * u); const top = 8;
      hills(top - 6); flood('#2a2230', top); g.beginPath(); for (let x = L - 300; x <= R + 300; x += 12) g.lineTo(x, top + Math.sin(x * 0.07) * 1.4); ink(OCHRE, 0.95, 1.6);
      for (let n = 0; n < 150; n++) { const x = lerp(-260, 660, RND[n]), v = top + 8 + RND[n + 150] * 300; if (x > 52 && x < 348 && v > 24 && v < 258) continue; ell(x, v, 2 + RND[n + 300] * 3, 1.6 + RND[n + 300] * 2); fill('rgba(150,120,110,0.35)'); }
      if (u > 0.05) { veil(u, () => { hut(140, top + 1, 2); one(226, top + 2, 7); glow(196, top - 24, 90, GOLD, 0.3); tree(330, top + 2, 0.8); tree(24, top + 2, 0.7); }); }
      sh('M56 252 L56 58 C70 24 330 24 344 58 L344 252 Z'); fill('#171426'); ink(GOLD, lerp(1, 0.4, u), 2); for (const y of [118, 184, 250]) { g.beginPath(); g.moveTo(57, y - 3); for (let x = 70; x < 343; x += 14) g.lineTo(x, y - 2 + Math.sin(x * 0.4 + y) * 1.6); g.lineTo(343, y - 3); g.lineTo(343, y + 12); g.lineTo(57, y + 12); g.closePath(); fill('#4a362e'); ink(OCHRE, lerp(0.7, 0.3, u), 1); }
      for (let r = 0; r < 3; r++) for (let n = 0; n < 5; n++) { const i = r * 5 + n, x = 90 + n * 55, y = 118 + r * 66, t = ramp(s + u * 9, 0.1 + i * 0.16, 1.2 + i * 0.16); pot(x, y, 42); ell(x, y - 42, 9.5, 2.8); fill('#1a1010'); ink(GOLD, 1, 0.9); for (let m = 0; m < 6; m++) veil(t * lerp(1, 0.75, u), () => at(x + (m - 2.5) * 3.4, y - 43 - (m % 3) * 3 - (1 - t) * 30, m * 0.9 - 0.6, () => { ell(0, 0, 4.2, 1.9); fill('#d8aa50'); ink(BODHI, 1, 0.7); })); glow(x, y - 46, 24, GOLD, 0.3 * t); }
      if (u > 0.02) { g.fillStyle = `rgba(8,10,22,${0.62 * u})`; g.fillRect(L - 400, top + 3, R - L + 800, 700); }
      g.restore();
    },
    five({ s }) {
      sky(1); hills(88); terrace(98, 176); const dur = D('five'), eye = (x, y, r = 6) => light(x, y, r, LAMP, 1);
      scenes(s, dur, [
        [70, 160, 1, (t) => { mango(24, -22, 15); const x = lerp(-34, 4, t); eye(x, -22); if (t > 0.9) for (const e of [-1, 0, 1]) seg(7, -22 + e * 9 - 10, 11, -22 + e * 14 - 16, LAMP, 1, 1.5); }], // 触：碰到
        [200, 160, 1, (t) => { mango(34, -22, 13); eye(-32, -22); path([[-24, -24], [lerp(-24, 34, t), lerp(-24, -38, t)], [lerp(-24, 34, t), lerp(-20, -4, t)], [-24, -20]]); g.closePath(); fill(`rgba(${LAMP},0.28)`); ink(LAMP, 0.7, 0.9); }], // 作意：转过去
        [330, 160, 1, (t) => { eye(0, -22, 7); for (let n = 0; n < 3; n++) ring(0, -22, (12 + n * 8) * t, n % 2 ? PINK : LAMP, 0.95 - n * 0.2, 1.5); blossom(-34, -6, 9, 0, PINK); seg(26, 0, 38, -26, RED, 1, 2); for (const v of [-8, -16]) seg(29 - v * 0.4, v, 40 - v * 0.4, v - 5, RED, 1, 1.4); }], // 受
        [126, 250, 1.08, (t) => { mango(30, -22, 13); eye(-34, -22); g.beginPath(); g.arc(30, -20, 23, -Math.PI / 2, -Math.PI / 2 + TAU * t); ink(LAMP, 1, 2.2); dotted((k) => [lerp(-24, 6, k), -22], 5, LAMP, 0.9, 1.3); }], // 想：圈出来认住
        [270, 250, 1.08, (t) => { mango(40, -22, 13); for (let n = 0; n < 5; n++) light(-44 + n * 12 * t, -18, 2 + n * 0.3, LAMP, 0.25 + n * 0.08); eye(lerp(-44, 16, t), -22); for (let n = 0; n < 5 * t; n++) { ell(-46 + n * 11, -4 + (n % 2) * 4, 2.6, 1.4); fill(`rgba(${LAMP},0.8)`); } }], // 思：推着动身
      ], 1.24, 26);
    },
    stream({ p }) {
      const q = p.still; sky(1); hills(108, 0.9); ground(116, '#1c3a3c', 0.05); for (const [x, k] of [[24, 0.6], [92, 0.46], [318, 0.5], [384, 0.62], [-90, 0.6], [500, 0.6], [-230, 0.6], [640, 0.6]]) tree(x, 134, k); grass(122, 136);
      flow(0.15 + 3.4 * p.rush * (1 - q)); const a = lerp(9 * p.rush, 0.25, q), top = river(146, { amp: a, seeds: 1 - q, gold: 0.25 * q });
      const f = run; for (const [x, y, w, h] of [[118, 196, 26, 24], [286, 178, 22, 20], [226, 244, 32, 28], [-60, 214, 30, 26], [470, 220, 34, 28]]) { boulder(x, y, w, h); const e = p.rush * (1 - q); if (e > 0.05) for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(x - w * 0.9, y - 2, 7 + n * 5 + Math.sin(f * 3 + n) * 2, Math.PI * 0.75, Math.PI * 1.7); ink('240,248,255', e * (1 - n * 0.2), 1.9); for (let m = 0; m < 3; m++) ell(x - w - 4 + m * 9 + Math.sin(f * 4 + n + m) * 4, y - h * 0.7 - ((f * 9 + n * 7 + m * 5) % 22), 1.4, 1.4), fill(`rgba(240,248,255,${0.8 * e})`); } }
      if (p.rush > 0.05) for (let n = 0; n < 40; n++) { const x = L + ((RND[n + 200] * 1240 + f * 55) % 1240), k = RND[n + 240] * 11, w = 16 + RND[n] * 24; path([[x, top(x, k)], [x + w * 0.5, top(x + w * 0.5, k)], [x + w, top(x + w, k)]]); ink('240,248,255', 0.8 * p.rush * (1 - q), 1.7); }
      if (q > 0.05) { for (let n = 0; n < 24; n++) { ell(lerp(-200, 600, RND[n]), 152 + RND[n + 30] * 110, 1.1, 1.1); fill(`rgba(${LAMP},${0.8 * q})`); } glow(200, 96, 130, GOLD, 0.5 * q); one(200, 134, 6.5 * q, q); light(200, 125, 6.5 * q, GOLD, q); glow(200, 176, 60, GOLD, 0.35 * q); light(200, 176, 4 * q, GOLD, 0.6 * q); }
    },
    manas({ s }) {
      sky(1); hills(150); flow(1); const top = river(184, { amp: 4 }), t = ramp(s, 0.3, 2.2), k = ramp(s, 2.6, 5.4), y = lerp(150, 92, t); glow(200, y, 90, MANAS, 0.4);
      for (let n = 0; n < 7; n++) { const X = 200 + (n - 3) * 13, pts = []; for (let v = 0; v <= 1.001; v += 0.1) pts.push([lerp(200, X, v * v) + Math.sin(v * 5 + T.now * 1.5 + n) * 2, lerp(y + 10, top(X, 0), v)]); path(pts); ink(DEEP, 0.85 * t, 1.5); } // 靠着河
      if (k > 0) { path([[194, y + 6], [lerp(194, 128, k), lerp(y + 6, 222, k)], [lerp(206, 272, k), lerp(y + 6, 222, k)], [206, y + 6]]); g.closePath(); fill(`rgba(${MANAS},0.2)`); ell(200, 224, 74 * k, 17 * k); ink(MANAS, 1, 2); } // 又回头望着河
      light(200, y, 9, MANAS, 1); for (let n = 0; n < 30; n++) { const a = n * 2.4 + T.now * (0.5 + RND[n] * 0.7), d = 17 + RND[n + 30] * 30; light(200 + Math.cos(a) * d, y + Math.sin(a) * d * 0.75, 1.7, MANAS, 0.5 + RND[n + 60] * 0.5); }
    },
    four({ s }) {
      sky(1); hills(96); terrace(88, 176, '#1c2a40', '#172236'); const m = (x, y, r = 6) => light(x, y, r, MANAS, 1), self = (x, y, r, a = 1) => { g.setLineDash([3.5, 3.5]); ring(x, y, r, BODHI, a, 1.8); g.setLineDash([]); };
      scenes(s, D('four'), [
        [104, 126, 1.15, (t) => { pool(0); m(0, -52); path([[-3, -45], [-15 * t, -4], [15 * t, -4], [3, -45]]); g.closePath(); fill(`rgba(${MANAS},0.25)`); veil(t, () => { self(0, -3, 13); }); }], // 我见
        [296, 126, 1.15, (t) => { pool(0); self(0, -3, 13); m(0, -52); mist(0, -26, 36, t); }], // 我痴
        [104, 256, 1.3, (t) => { sh('M-34 0 C-22 -14 -14 -40 0 -44 C14 -40 22 -14 34 0 Z'); fill('#4a4260'); ink(PALE, 0.95, 1.2); m(0, lerp(-10, -54, t), 4 + 3.4 * t); self(0, lerp(-10, -54, t), 12); for (const x of [-50, -40, 42, 52]) light(x, -5, 3, PALE, 0.9); }], // 我慢
        [296, 244, 1.45, (t) => { pool(0); self(0, -14, 12); m(0, -34, 6); for (let n = 0; n < 5; n++) { const q = cl(t * 5 - n), v = -25 + n * 5.4, w = 13 + Math.sin((n / 4) * Math.PI) * 4; if (q <= 0) continue; path(Array.from({ length: 13 }, (_, m) => { const k = (m / 12) * q; return [lerp(-w, w, k) * (n % 2 ? -1 : 1), v + k * 4 + Math.sin(k * Math.PI) * 4]; })); ink(n % 2 ? RED : MANAS, 1, 2.2); } }], // 我爱
      ]);
    },
    absent({ s }) {
      sky(1); hills(120); terrace(130, 188, '#1a3038', '#162634'); const out = (x, y, t) => { const a = 1 - ramp(t, 0.45, 0.95); light(x, y, 4.6 * a, MANAS, a); g.setLineDash([2.5, 3]); ring(x, y, 7, MANAS, 0.7 * (1 - a), 1.1); g.setLineDash([]); };
      scenes(s, D('absent'), [
        [84, 224, 1.05, (t) => { tree(0, 0, 0.8); glow(0, -16, 46, GOLD, 0.5 * t); one(0, 8, 6); light(0, 0, 6, GOLD, t); out(24, -8, t); }], // 阿罗汉
        [206, 178, 1.05, (t) => { sh('M-48 0 C-46 -44 -20 -66 6 -62 C34 -58 48 -30 50 0 Z'); fill('#34344e'); ink(PALE, 0.95, 1.4); sh('M-22 0 C-22 -30 -8 -40 2 -40 C14 -40 24 -28 24 0 Z'); fill('#0a0c18'); ink(PALE, 0.9, 1.2); one(0, -2, 5.6); out(15, -20, t); }], // 灭尽定：山洞里坐着
        [322, 250, 1.05, (t) => { const P = (q) => [Math.sin(q * 5) * 26 * (1 - q * 0.6), 20 - q * 150]; glow(-12, -140, 74, GOLD, 0.85); road([P(0), P(0.2), P(0.4), P(0.6), P(0.8), P(1)], 17, 2.4); const [x, y] = P(0.12 + 0.62 * t); for (let q = 0.06; q < 0.12 + 0.62 * t - 0.04; q += 0.07) { const [a, b] = P(q); ell(a, b, 1.8, 1.1); fill('rgba(40,26,20,0.95)'); } light(x, y - 4, 6, LAMP, 1); out(x + 18, y - 8, t); }], // 走在出世间的路上
      ]);
    },
    six({ s }) {
      sky(1); hills(88); terrace(98, 178, '#22324a', '#1a2840'); const q = (y, t) => { glow(0, y, 46, LAMP, 0.25 * t); seg(0, 4, 0, 12, LAMP, 0, 1); light(-36 * 1 + 0, 6, lerp(2.4, 6, t), LAMP, lerp(0.35, 1, t)); dotted((k) => [lerp(-30, -14, k), lerp(0, -12, k)], 3, LAMP, t, 1.2); };
      scenes(s, D('six'), [
        [80, 160, 1.12, (t) => { q(-20, t); lotus(6, 2, 56); }],
        [206, 160, 1.12, (t) => { q(-20, t); drum(10, 2, 0.62); for (let n = 0; n < 3; n++) { const v = (T.now * 0.5 + n / 3) % 1; g.beginPath(); g.arc(10, -34, 10 + v * 20, -Math.PI * 0.8, -Math.PI * 0.2); ink(GOLD, 1 - v, 1.4); } }],
        [332, 160, 1.12, (t) => { q(-20, t); bowl(8, 2, 13, 0); for (let n = 0; n < 5; n++) light(2 + n * 3, -8, 1.4, FIRE, 0.9); for (let n = 0; n < 3; n++) { const pts = []; for (let v = 0; v < 1.01; v += 0.08) pts.push([2 + n * 6 + Math.sin(v * 6 + T.now * 1.2 + n) * (2 + v * 5), -10 - v * 40]); path(pts); ink('206,190,226', 0.95, 1.7); } }],
        [80, 252, 1.12, (t) => { q(-20, t); mango(8, -18, 16); }],
        [206, 252, 1.12, (t) => { q(-20, t); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(-16 + n, -n * 6); g.quadraticCurveTo(-21 + n, -3 - n * 6, -16 + n, -6 - n * 6); g.quadraticCurveTo(8, -8 - n * 6, 32 - n * 2, -6 - n * 6); g.lineTo(33 - n * 2, -n * 6); g.quadraticCurveTo(8, 2 - n * 6, -16 + n, -n * 6); g.closePath(); fill(n % 2 ? '#a85a6a' : '#8a4658'); ink(PINK, 1, 1.1); } const h = Math.sin(T.now * 1.5) * 2; light(6, -30 + h, 4, LAMP, t); }],
        [332, 252, 1.12, (t) => { q(-20, t); veil(t, () => { g.setLineDash([3, 3]); hutLine(-20, -10, 0.56)(); ink(LAMP, 1, 1.4); treeLine(33, -10, 0.38)(); ink(LAMP, 1, 1.4); g.setLineDash([]); }); }],
      ], 1.12, 20);
    },
    kinds({ s }) {
      sky(1); hills(140); ground(154, '#1c3040', 0.06); grass(162, 176);
      scenes(s, D('kinds'), [
        [82, 196, 1.5, (t) => { glow(0, -14, 60, GOLD, 0.35 * t); one(-34, 0, 5.4); one(34, 0, 4.2); bowl(lerp(-18, 19, t), -3, 9); for (let n = 0; n < 4 * t; n++) { ell(-18 + n * 9, 9, 2, 1.2); fill(`rgba(${GOLD},0.8)`); } light(-34, -7.6, 5.4, GOLD, t); light(34, -5.9, 4.2 + 0.9 * t, LAMP, 1); }], // 递一碗水
        [200, 262, 1.5, (t) => { light(lerp(-36, -14, ramp(t, 0.1, 0.5)), -7.6, 5.8, RED, 1); one(38, 0, 4.2, 1 - 0.4 * t); const r = 1.75 * ramp(t, 0.2, 0.7); bowl(10, -3, 9, t < 0.45 ? 1 : 0, r); if (t > 0.45) { ell(24, 3, 20 * ramp(t, 0.45, 1), 4); fill('#3a7ab8'); } for (let n = 0; n < 6; n++) { ell(14 + n * 5, 1 - 10 * Math.sin((n / 5) * Math.PI) * ramp(t, 0.45, 0.8), 1.5, 1.5); fill(`rgba(126,184,236,${ramp(t, 0.45, 0.7)})`); } }], // 打翻它
        [322, 196, 1.5, (t) => { one(-26, 0, 5.4); bowl(24, -3, 9); }], // 只是看见
      ]);
    },
    spec({ s }) {
      sky(1); hills(88); terrace(98, 176, '#202c46', '#1a243a');
      scenes(s, D('spec'), [
        [70, 162, 1, (t) => { tree(26, 4, 0.62); mango(8, -40, 7); one(-34, 2, 5); vinel(-30, -10, 4, -36, t); }], // 想要：伸过去
        [200, 162, 1, (t) => { for (const [x, i] of [[-30, 0], [4, 1], [38, 2]]) { pot(x, -8, 30, '#8a5434', i === 1 ? 1 : lerp(1, 0.4, t)); } g.beginPath(); g.arc(4, -23, 24, -Math.PI / 2, -Math.PI / 2 + TAU * t); ink(GOLD, 1, 2.4); one(4, 14, 5); }], // 认定：就是这一个
        [330, 162, 1, (t) => { one(-30, 2, 5); veil(t, () => { g.setLineDash([3, 3]); hutLine(-8, -20, 0.7)(); ink(LAMP, 1, 1.4); g.setLineDash([]); }); for (let n = 0; n < 5; n++) { ell(-18 + n * 12, 6 + (n % 2) * 3, 2.4, 1.3); fill(`rgba(${LAMP},0.75)`); } }], // 记住：走过的那间屋子
        [126, 252, 1.08, (t) => { oil(36, 0, 34, 1, 0.8); one(-36, 2, 5); path([[-28, -8], [36, -38], [36, -30]]); g.closePath(); fill(`rgba(${GOLD},${0.7 * t})`); }], // 专注
        [270, 252, 1.08, (t) => { one(0, 6, 5); for (let n = 0; n < 16; n++) { const w = n % 2, x0 = (RND[n + 20] - 0.5) * 60, y0 = -24 - RND[n + 50] * 14, x1 = (w ? 36 : -36) + (RND[n + 80] - 0.5) * 24, y1 = -2 - RND[n + 110] * 11; ell(lerp(x0, x1, t), lerp(y0, y1, t), 5, 3.8); fill(w ? '#ece8f4' : '#05070e'); ink(w ? LAMP : PALE, 1, 0.9); } }], // 辨别：黑石子白石子分开
      ], 1.22, 26);
    },
    good({ s }) {
      sky(1); hills(86); terrace(96, 178, '#24343e', '#1c2c34'); glow(200, 150, 260, GOLD, 0.14 * ramp(s, 1, 6)); moonlet(lerp(50, 196, ramp(s, 3, 7)), lerp(70, 26, ramp(s, 3, 7)), 11);
      scenes(s, D('good'), [
        [104, 164, 1.06, (t) => { for (let n = 0; n < 7; n++) { ell(4 + (n % 4) * 11, -4 - Math.floor(n / 4) * 8, 5, 4); fill('#c89a3e'); ink(BODHI, 1, 1); } const x = lerp(-50, 62, t); for (let u = -50; u < x - 8; u += 11) { ell(u, 12, 2, 1.2); fill(`rgba(${LAMP},0.6)`); } light(x, 5, 6, GOLD, 1); }], // 不贪：从一堆金子旁边走过去
        [298, 164, 1.06, (t) => { path([[-56, 10], [-56, 2], [-32, 2], [-32, -10], [-8, -10], [-8, -22], [16, -22], [16, -34], [58, -34], [58, 10]]); g.closePath(); fill('#4a4c66'); ink(PALE, 0.95, 1.3); for (const [x, y, w, h] of [[-56, 2, 25, 9], [-33, -10, 27, 11], [-9, -22, 26, 12], [15, -34, 25, 13], [38, -33, 22, 13], [-30, 1, 24, 9], [-6, -9, 24, 10], [18, -20, 22, 11], [-4, 2, 26, 8], [24, -8, 32, 17]]) { path([[x + 1, y + 1], [x + w * 0.5, y - 1.5], [x + w, y + 1.5], [x + w - 1.5, y + h], [x + w * 0.4, y + h + 1], [x + 1.5, y + h - 1]]); g.closePath(); fill('#565874'); ink(PALE, 0.6, 0.8); } const k = t * 3.99, i = Math.floor(k), f = k - i, X = [-46, -20, 4, 28, 42], Y = [-6, -18, -30, -42, -42]; light(lerp(X[i], X[i + 1], f), lerp(Y[i], Y[i + 1], f) - Math.sin(f * Math.PI) * 7, 6, GOLD, 1); }], // 精进：一级一级往上
        [104, 252, 1.06, (t) => { oil(30, 2, 36, 0.4 + 0.6 * t, 0.9); light(-18, -6, 6, GOLD, 1); monkMat(-18, 2); }], // 不放逸：整夜守着灯
        [298, 252, 1.06, (t) => { light(-26, -6, 6, GOLD, 1); monkMat(-26, 2); deer(lerp(70, 26, t), 6, 0.92); }], // 不伤害：鹿走到身边来
      ], 1.34, 30);
    },
    bad({ s }) {
      sky(0.8); hills(84, 0.7); terrace(94, 174, '#2a2438', '#221c30'); g.fillStyle = `rgba(120,30,30,${0.1 * ramp(s, 0, 4)})`; g.fillRect(L, -100, R - L, 400); const r = (x, y, k = 5.6) => { monkMat(x, y + 8); light(x, y, k, RED, 1); };
      scenes(s, D('bad'), [
        [76, 160, 1.05, (t) => { r(0, -8); for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, x = e * lerp(60, 17 + Math.floor(n / 2) * 11, t); pot(x, 2 - Math.floor(n / 2) * 1, 20); } for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 3, -10); g.quadraticCurveTo(e * 28, -46 * t, e * 46 * t, -6); ink(RED, 0.95, 1.8); } }], // 贪
        [204, 160, 1.05, (t) => { r(-24, -8); flame(-24, 0, 34 * t); for (let n = 0; n < 4; n++) seg(-12, -20 + n * 6, lerp(-12, 16, t), -24 + n * 8, RED, 0.95, 2); light(lerp(20, 42, t), -6, 4, LAMP, 0.9); }], // 恼恨
        [330, 160, 1.05, (t) => { mist(0, -22, 42, t, '#07080f'); light(0, -20, 5, RED, 0.75); }], // 痴
        [76, 252, 1.05, (t) => { sh('M-34 4 C-22 -10 -14 -38 0 -42 C14 -38 22 -10 34 4 Z'); fill('#4a3a4c'); ink(PALE, 0.95, 1.2); light(0, lerp(-6, -52, t), 5 + 3 * t, RED, 1); for (const x of [-46, -38, 38, 46]) light(x, 0, 2.6, LAMP, 0.9); }], // 傲慢
        [212, 252, 0.98, (t) => { road([[-56, 10], [-26, 4], [0, -10], [14, -34], [20, -58]], 9, 2.4); road([[-10, -4], [18, 2], [54, 8]], 7, 6); glow(22, -64, 24, GOLD, 0.9); ell(52, 8, 13, 5); fill('#05060c'); ink(PALE, 0.8, 1); const x = lerp(-46, 38, t); light(x, lerp(-2, -4, t), 5.4, RED, 1); }], // 错误的见解：走错了那一条
        [330, 252, 1.05, (t) => { road([[0, -4], [-14, -18], [-28, -36], [-34, -56]], 9, 2.6); road([[0, -4], [14, -18], [28, -36], [34, -56]], 9, 2.6); road([[0, 18], [0, 6], [0, -8]], 12, 10); const x = Math.sin(t * 9 + T.now * (t >= 1 ? 1.2 : 0)) * 13; for (const e of [-1, 0, 1]) { ell(e * 9, 8 + Math.abs(e) * 2, 2, 1.2); fill(`rgba(${RED},0.7)`); } light(x, -6, 5.4, RED, 1); }], // 疑：在岔路口走来走去
      ], 1.18, 24);
    },
    sly({ s }) {
      sky(0.9); hills(88, 0.8); terrace(98, 180, '#2a263a', '#221e32'); const r = (x, y) => { monkMat(x, y + 8); light(x, y, 5.6, RED, 1); };
      scenes(s, D('sly'), [
        [104, 164, 1.1, (t) => { r(-40, -8); for (const [a, b, q] of [[2, 0, 0.3], [18, 2, -0.5], [32, 0, 0.9], [56, 6, 0.2], [-18, 8, -0.3]]) at(a, b, q, () => { path([[-8, 0], [-6, -12], [4, -9], [9, 0]]); g.closePath(); fill('#8a5434'); ink(GOLD, 1, 1.1); }); if (t > 0.1) { const y = lerp(-60, 0, ramp(t, 0.1, 0.8)); veil(0.96, () => { path([[-6, y - 11], [44, y - 11], [52, y + 5], [-14, y + 5]]); g.closePath(); fill('#5a4a72'); ink(DUSK, 1, 1.4); for (const u of [4, 17, 30]) seg(u, y - 10, u - 2, y + 4, DUSK, 0.6, 1); }); } }], // 掩盖：碎罐子盖上布
        [298, 164, 1.1, (t) => { one(34, 0, 4.6); pot(12, 2, 34); for (let n = 0; n < 7; n++) light(5 + (n % 4) * 5, -36 - Math.floor(n / 4) * 4, 2.4, GOLD, 1); r(-46, -8); pot(-26, 2, 15); path([[-40, -9], [lerp(-40, 4, t), lerp(-9, -42, t)], [lerp(-40, 4, t), lerp(-9, -26, t)]]); g.closePath(); fill(`rgba(${RED},0.4)`); }], // 嫉妒：望着别人满满的罐子
        [104, 252, 1.1, (t) => { r(-14, -8); pot(-38, 2, 30); pot(8, 2, 30); for (const x of [-38, 8]) { ell(x, lerp(-52, -31, t), 9, 3); fill('#6a5030'); ink(GOLD, 1, 1.2); } one(46, 0, 4.2, 0.9); bowl(34, 0, 6, 0); }], // 吝啬：盖紧自己的罐，旁边的碗是空的
        [298, 252, 1.1, (t) => { r(-40, -8); one(42, 0, 4.6); const x = lerp(-22, 16, t); at(x, 2, 0, () => { g.beginPath(); g.moveTo(-15, -20); g.bezierCurveTo(-15, 4, 15, 4, 15, -20); g.closePath(); fill('#1a1420'); ink(GOLD, 1, 1.3); for (const [a, b] of [[-6, -6], [2, -4], [7, -9], [-1, -11]]) { ell(a, b, 4, 3); fill('#6a6a80'); ink(PALE, 1, 0.8); } for (let n = 0; n < 9; n++) light(-12 + n * 3, -20 - (n % 2) * 2, 1.9, GOLD, 1); }); }], // 骗人：上面一层谷子，下面全是石头
      ], 1.34, 28);
    },
    slack({ s }) {
      sky(0.9); hills(88, 0.8); terrace(98, 180, '#22263c', '#1a1e32'); const r = (x, y, k = 5.6, a = 1) => { monkMat(x, y + 8); light(x, y, k, RED, a); };
      scenes(s, D('slack'), [
        [104, 164, 1.1, (t) => { monkMat(0, 2); light(0, lerp(-24, -5, t), lerp(6, 4.4, t), RED, lerp(1, 0.45, t)); path([[-22, lerp(-54, -26, t)], [-10, lerp(-62, -34, t)], [12, lerp(-61, -33, t)], [24, lerp(-52, -25, t)], [18, lerp(-42, -13, t)], [-16, lerp(-42, -13, t)]]); g.closePath(); fill('#4a4c66'); ink(PALE, 1, 1.3); }], // 昏沉：像被压着往下坠
        [298, 164, 1.1, (t) => { const P = [[-46, -4], [-28, -38], [-14, -8], [4, -44], [16, -6], [32, -34], [46, -8]], k = t * 5.99, i = Math.floor(k), f = k - i; for (let n = 0; n <= i; n++) light(P[n][0], P[n][1], 3.4, RED, 0.18 + n * 0.09); light(lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f), 5.6, RED, 1); }], // 浮动：跳来跳去
        [104, 252, 1.1, (t) => { for (let n = 0; n < 9; n++) { const x = 0 + n * 7; g.beginPath(); g.moveTo(x, 4); g.quadraticCurveTo(x + 2, -8 - 16 * t, x + 5 + (n % 3), -10 - 26 * t); ink(JADE, 0.9, 1.5); } r(-36, -7); at(-12, 4, 0, () => { seg(0, 0, 12, -34, '150,110,76', 1, 2.6); path([[9, -36], [15, -35], [27, -24], [22, -19], [11, -29]]); g.closePath(); fill('#6a5a52'); ink(OCHRE, 1, 1); }); }], // 懈怠：锄头搁着，草长高了
        [298, 252, 1.1, (t) => { r(-34, -8, 5.6 * (1 - 0.3 * t)); for (let n = 0; n < 7; n++) { const a = -1.3 + n * 0.42, d = 74 * t * (0.6 + RND[n] * 0.5); light(-34 + Math.cos(a) * d, -10 + Math.sin(a) * d * 0.7, 2.4, RED, 0.85); } oil(40, 4, 30, 1 - t, 0.8); if (t > 0.6) for (let n = 0; n < 5; n++) { ell(44 + Math.sin(n + T.now) * 3, -34 - n * 7, 2 + n, 2 + n * 0.8); fill(`rgba(${PALE},${0.28 * (t - 0.6) * 2.5})`); } }], // 散乱、放逸：心分成许多点，灯灭了
      ], 1.34, 28);
    },
    waves({ s }) {
      sky(1); moonlet(330, 44, 13); const D5 = [[60, 44, 0.4, 2.6], [200, 58, 2.6, 9], [130, 50, 3.1, 9], [270, 48, 5, 10], [340, 40, 5.4, 10]], y0 = 184;
      const W = D5.map(([x, h, a, b], n) => { const up = ramp(s, a, a + 1.4) * (n ? 1 : 1 - ramp(s, b, b + 1) + ramp(s, 5.6, 7)); return [x + Math.sin(T.now * 0.5 + n) * 4, h * up]; });
      const Y = (x, k) => { let v = y0 + k * 9 + Math.sin(x * 0.03 + T.now * 1.1 + k * 0.8) * 2.6; for (const [u, h] of W) { const d = (x - u - k * 3) / 27; v -= (h * Math.exp(-d * d)) * Math.max(0, 1 - k * 0.13); } return v; };
      for (let k = 0; k < 9; k++) { const pts = []; for (let x = L; x <= R; x += 6) pts.push([x, Y(x, k)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(`rgb(${18 + k * 1.5},${46 - k * 2},${84 - k * 4})`); path(pts); ink(k ? DEEP : LAMP, k ? 0.6 - k * 0.04 : 1, k ? 1 : 2); }
      for (let n = 0; n < 26; n++) light(L + ((RND[n] * 1240 + T.now * 6) % 1240), 250 + RND[n + 40] * 30, 1.6, GOLD, 0.8);
      W.forEach(([x, h], n) => { const a = cl(h / 26); if (a > 0.02) { light(x, Y(x, 0) - 9, 6 * a, LAMP, a); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(x + e * 5, Y(x, 0) + 5); g.quadraticCurveTo(x + e * 13, Y(x, 0) + 14, x + e * 16, Y(x, 0) + 30); ink('240,248,255', a * 0.7, 1.4); } } });
    },
    off({ s }) {
      sky(1); hills(130); ground(140, '#16202f', 0.05); g.fillStyle = 'rgba(6,8,20,0.3)'; g.fillRect(L, -100, R - L, 700); const go = (x, y, t) => { const a = 1 - ramp(t, 0.4, 0.95); light(x, y, 6 * a, LAMP, a); g.setLineDash([2.5, 3]); ring(x, y, 7.5, LAMP, 0.9 * (1 - a), 1.3); g.setLineDash([]); };
      scenes(s, D('off'), [
        [92, 104, 1, (t) => { for (const [x, y, w] of [[-28, 0, 26], [28, 2, 26], [0, 4, 34]]) { ell(x, y, w, w * 0.4); fill('#4a5688'); ink(LAMP, 0.95, 1.2); } T.hall(-4, -6, 0.86, 1, 1, '#6a5a8a'); go(38, -20, t); }], // 无想天
        [308, 126, 1, (t) => { sh('M-54 34 C-52 -20 -24 -48 6 -44 C38 -40 54 -10 56 34 Z'); fill('#34344e'); ink(PALE, 0.95, 1.4); sh('M-30 34 C-30 -4 -12 -18 2 -18 C18 -18 32 -4 32 34 Z'); fill('#0a0c18'); ink(PALE, 0.9, 1.2); for (const [x, y] of [[-14, 12], [17, 29]]) { monkMat(x, y); go(x, y - 9, t); } }], // 两种定
        [96, 244, 1.1, (t) => { path([[-46, 6], [-38, -6], [40, -6], [48, 6]]); g.closePath(); fill('#6a5a38'); ink(GOLD, 1, 1.2); for (let n = 0; n < 9; n++) seg(-38 + n * 9.6, -5, -42 + n * 10.6, 5, GOLD, 0.5, 0.8); ell(-28, -8, 9, 4); fill('#7a5a80'); ink(PINK, 1, 1); for (let n = 0; n < 3; n++) box(14 + n, -6 - n * 3.4, 24 - n * 2, 3.4, n % 2 ? '#3a5a8a' : '#4a6a9c', LAMP, 0.9, 0.9); go(-6, -8, t); }], // 睡眠
        [302, 246, 1.1, (t) => { road([[-110, 12], [-20, 6], [40, 8], [140, 2]], 12, 12); for (let n = 0; n < 5; n++) { ell(-62 + n * 11, 4 + (n % 2) * 4, 2.4, 1.4); fill('rgba(30,20,16,0.9)'); } ell(66, 8, 20, 4); fill('#3a7ab8'); at(30, 4, 1.45, () => pot(0, 12, 34)); const y = lerp(-26, 0, ramp(t, 0, 0.35)); go(4, y, t); }], // 昏厥：在路上倒下
      ]);
    },
    draw({ s, p }) {
      const q = p.gone; sky(1); hills(200, 0.7); flow(0.7); river(238, { amp: 2.4 }); const cx = 200, cy = 224; glow(cx, 150, 260, LAMP, 0.1 + 0.2 * q);
      const F = [[hutLine(40, 206, 1.1), 78, 150], [treeLine(200, 206, 1.25), 200, 120], [potLine(316, 206, 1.25), 316, 172]];
      F.forEach(([f, x, y], n) => { const t = ramp(p.on < 1 ? s : 9, 0.4 + n * 1.5, 2.6 + n * 1.5), a = 1 - ramp(q, n * 0.2, 0.5 + n * 0.2); if (t <= 0) return;
        for (let m = 0; m < 4; m++) { const pts = []; for (let v = 0; v <= 1.001; v += 0.1) pts.push([lerp(cx, x, v) + Math.sin(v * 5 + T.now * 1.6 + m) * 4, lerp(cy, 206, v) - Math.sin(v * Math.PI) * (6 + m * 4)]); path(pts); ink(LAMP, 0.5 * t * a, 1.1); }
        if (a > 0.02) { g.save(); g.globalAlpha *= a; f(); fill(`rgba(70,100,160,${0.55 * t})`); g.setLineDash([420 * t, 900]); f(); ink(LAMP, 1, 2.2); g.setLineDash([]); g.restore(); }
        if (a < 0.98) for (let m = 0; m < 20; m++) { const b = m * 2.4, d = 8 + RND[m + n * 20] * 34 * (1.2 - a), u = lerp(x + Math.cos(b) * d, cx + Math.cos(b) * 14, ramp(q, 0.55, 1) * 0.0), v = y + 16 + Math.sin(b) * d - (1 - a) * 6 + Math.sin(T.now + m) * 2; ell(u, v, 1.7, 1.7); fill(`rgba(${LAMP},${(1 - a) * 0.8})`); }
      });
      light(cx, cy, 8 + 3 * q, LAMP, 1); if (q > 0.05) glow(cx, cy - 20, 170, LAMP, 0.4 * q);
    },
    mutual({ s }) {
      sky(1); flow(0.5); river(96, { amp: 4, seeds: 0, rows: 17 }); const P = [[72, 214], [142, 240], [204, 208], [268, 238], [334, 212]], sway = (n) => Math.sin(T.now * 0.8 + n) * 2;
      for (let n = 0; n < 5; n++) for (const m of [n + 1, n + 2]) { if (m > 4) continue; const t = ramp(s, 0.4 + n * 0.4, 2 + n * 0.4), a = P[n], b = P[m], bow = (m - n) * 13; const f = (k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k) + sway(n) + Math.sin(k * Math.PI) * bow]; dotted(f, 16, GOLD, 0.8, 1.2, t); const k = (T.now * 0.35 + n * 0.3) % 1; if (t > 0.9) light(...f(k), 2, GOLD, Math.sin(Math.PI * k)); }
      P.forEach(([x, y], n) => { const t = ramp(s, 1.4 + n * 0.7, 3.6 + n * 0.7), Y = y + sway(n); at(x, Y, -0.4, () => { sh('M-11 0 C-9 -7 5 -8 12 -1 C6 7 -8 7 -11 0 Z'); fill('#c79a48'); ink(BODHI, 1, 1.2); }); if (t <= 0) return; const h = 50 + (n % 2) * 22, top = Y - h * t; g.beginPath(); g.moveTo(x, Y - 6); g.bezierCurveTo(x - 9, Y - h * 0.4 * t, x + 9, Y - h * 0.7 * t, x, top); ink(LAMP, 0.95, 1.8); veil(ramp(t, 0.4, 1), () => { g.save(); const f = [potLine(x, top, 0.8), treeLine(x, top, 0.5), hutLine(x - 24, top, 0.68), potLine(x, top, 0.7), treeLine(x, top, 0.5)][n]; f(); fill('rgba(70,100,160,0.6)'); f(); ink(LAMP, 1, 1.6); g.restore(); }); });
    },
    scent({ s }) {
      sky(1); hills(206); ground(214, '#221f34', 0.05); const t = ramp(s, 0.4, 5.4); glow(200, 160, 190, OCHRE, 0.16);
      for (const x of [84, 316]) { seg(x, 214, x, 40, '110,84,60', 1, 6); seg(x, 214, x, 40, GOLD, 0.5, 1); } g.beginPath(); g.moveTo(84, 52); g.quadraticCurveTo(200, 62, 316, 52); ink(OCHRE, 1, 2); // 竿子上晾着一匹布
      const sw = (v) => Math.sin(T.now * 0.8 + v * 3) * 3 * v; g.beginPath(); g.moveTo(108, 54); g.quadraticCurveTo(200, 63, 292, 54); g.quadraticCurveTo(290 + sw(0.5), 110, 294 + sw(1), 150); g.quadraticCurveTo(200, 160 + sw(1), 106 + sw(1), 150); g.quadraticCurveTo(112 + sw(0.5), 104, 108, 54); g.closePath(); fill('#c8c4dc'); ink(BODHI, 1, 1.5); g.save(); g.clip();
      { const q = g.createLinearGradient(0, 160, 0, 160 - 110 * t - 6); q.addColorStop(0, 'rgba(214,140,60,0.9)'); q.addColorStop(1, 'rgba(214,140,60,0)'); g.fillStyle = q; g.fillRect(90, 40, 220, 130); } for (let n = 0; n < 8; n++) { g.beginPath(); g.moveTo(120 + n * 23, 54); g.quadraticCurveTo(116 + n * 23 + sw(0.5), 100, 121 + n * 23 + sw(1), 160); ink('90,80,120', 0.4, 1); }
      for (let n = 0; n < 9; n++) { const v = cl(t * 1.3 - RND[n] * 0.3); glow(116 + n * 21, 150 - 78 * v, 30, '214,140,60', 0.4 * v); } g.restore();
      for (const [x, k] of [[146, 1], [200, 1.15], [254, 1]]) { bowl(x, 216, 15 * k, 0); for (let n = 0; n < 6; n++) light(x - 9 + n * 3.6, 205 - (n % 2) * 2, 1.6, FIRE, 0.95); for (let n = 0; n < 4; n++) { const pts = []; for (let v = 0; v < 1.01; v += 0.07) pts.push([x - 9 + n * 6 + Math.sin(v * 7 + T.now * 1.3 + n + x) * (2 + v * 6), 200 - v * (56 + 20 * t)]); path(pts); ink('226,196,150', 0.75, 1.5); } }
      one(48, 246, 5.4); one(352, 246, 5.4);
    },
    again({ s }) {
      sky(1); hills(176); flood('#33262a', 206); g.beginPath(); for (let x = L; x <= R; x += 12) g.lineTo(x, 206 + Math.sin(x * 0.07) * 1.4); ink(OCHRE, 1, 1.7); for (let n = 0; n < 90; n++) { ell(lerp(L, R, RND[n]), 216 + RND[n + 90] * 80, 2.4, 1.6); fill('rgba(170,130,110,0.4)'); }
      const w = ramp(s, 0.3, 3), f = cl((s - 1.4) / 1.2), n2 = ramp(s, 3.6, 7.4); // 左边的树枯了、果子落下，右边又长出一棵结果的
      veil(1 - 0.92 * w, () => tree(112, 208, 1.12 - 0.1 * w, { fruit: w < 0.4 ? 1 : 0 })); if (w > 0.3) { g.beginPath(); g.moveTo(112, 208); g.quadraticCurveTo(108, 160, 112, 124); ink('150,120,96', w, 6); for (const [a, b] of [[80, 96], [146, 92], [104, 78], [128, 82]]) { g.beginPath(); g.moveTo(112, 146); g.quadraticCurveTo(lerp(112, a, 0.4), 122, a, b); ink('150,120,96', w, 3); } for (let n = 0; n < 9; n++) { const v = cl(w * 1.5 - RND[n] * 0.4); at(70 + n * 11, lerp(100, 203, v), n, () => { ell(0, 0, 4.6, 2); fill('#8a6a34'); }); } }
      const fx = lerp(136, 176, f), fy = f < 1 ? lerp(118, 200, f * f) : 200; if (n2 < 0.4) mango(fx, fy, 9 * (1 - n2)); const gx = lerp(176, 262, ramp(s, 2.6, 3.8)), under = 236; if (s > 2.4) { dotted((k) => [lerp(176, 270, k), lerp(212, 240, Math.sin(k * Math.PI * 0.5))], 12, GOLD, 0.9, 1.5, ramp(s, 2.4, 3.8)); light(lerp(176, 270, ramp(s, 2.6, 3.8)), lerp(212, 240, ramp(s, 2.6, 3.8)), 4, GOLD, 1); }
      if (n2 > 0) { for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(276, 208); g.quadraticCurveTo(276 + (n - 2) * 8 * n2, 220, 276 + (n - 2) * 17 * n2, 214 + 26 * n2); ink('226,190,150', 0.9, 1.4); } tree(276, 208, 0.12 + 1 * n2, { fruit: ramp(n2, 0.7, 1) }); if (n2 > 0.75) for (const [a, b] of [[250, 124], [300, 118], [276, 98], [262, 88], [312, 134]]) mango(a, b, 8 * ramp(n2, 0.75, 1)); }
    },
    nature({ p }) {
      sky(1); hills(184, 0.8); flow(0.7); const top = river(214, { amp: lerp(3.4, 1.2, p.clear), seeds: 1 - p.clear * 0.4, gold: 0.5 * p.clear }), c = p.clear; glow(200, 130, 190, GOLD, 0.5 * c); if (c > 0.02) rays(200, 132, 90, 150, 44, GOLD, 0.45 * c, 1);
      const m = Math.max(p.put * 0.8, p.dep); shimmer(200, 210, 1.35, m);
      const a = cl(p.put + (c < 0.02 ? 0 : 0)); if (a > 0.02) veil(a, () => { const f = treeLine(200, 210, 1.42); f(); fill('rgba(236,238,252,0.16)'); g.setLineDash([7, 5]); f(); ink('244,240,228', 1, 2.6); hutLine(276, 210, 0.95)(); ink('244,240,228', 1, 2.2); potLine(96, 210, 1.15)(); ink('244,240,228', 1, 2.2); g.setLineDash([]); one(200, 262, 6); dotted((k) => [lerp(200, 200, k), lerp(244, 218, k)], 4, '244,240,228', 0.9, 1.4); });
      if (p.dep > 0.02 && c < 0.98) { const d = p.dep * (1 - c); for (const [x, y, f] of [[70, 96, () => { oil(70, 124, 34, 1, 0.9); }], [334, 92, () => light(334, 92, 8, LAMP, 1)], [92, 238, () => { for (let n = 0; n < 5; n++) light(80 + n * 7, 238 + (n % 2) * 5, 2.8, GOLD, 1); }]]) veil(d, () => { f(); dotted((k) => [lerp(x, 200, 0.18 + k * 0.6), lerp(y, 150, 0.18 + k * 0.6)], 13, GOLD, 0.95, 1.7); }); }
      if (c > 0.02 && c < 0.995) veil((1 - c) * Math.min(1, c * 8), () => { const u = c * 90; g.setLineDash([7, 5]); treeLine(200 + u * 1.2, 210 - u, 1.42)(); ink('244,240,228', 1, 2.4); g.setLineDash([]); });
    },
    bloom({ s }) {
      sky(1); hills(196); flow(0.3); river(206, { amp: 1, seeds: 0 }); const v = cl((s - 0.3) / 6.6); // 一朵花开、盛、谢：离开花，找不到另外一个「无常」
      const F = [[78, 0], [200, 1], [322, 2]]; F.forEach(([x, i]) => { const t = cl(v * 3 - i * 0.9); if (t <= 0) return; const H = [92, 116, 100][i], bend = i === 2 ? 30 * t : 0, tx = x + bend, ty = 236 - H + bend * 0.7; veil(cl(t * 3), () => { g.beginPath(); g.moveTo(x, 238); g.quadraticCurveTo(x - 4, 236 - H * 0.6, tx, ty); ink(i === 2 ? '150,140,96' : JADE, 1, 3); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(x, 214); g.quadraticCurveTo(x + e * 14, 196, x + e * 30, 204 + (i === 2 ? 10 : 0)); g.quadraticCurveTo(x + e * 14, 212, x, 214); fill(i === 2 ? '#5a5236' : '#2f6a4a'); ink(i === 2 ? '150,140,96' : JADE, 1, 1); }
        if (i === 1) lotus(tx, ty + 10, 96 * lerp(0.6, 1, t), { line: PINK, open: t }); else for (const a of i ? [0.2, 0.75, 1.35, 1.9, 2.5] : [-0.34, 0.34, -0.14, 0.14, 0]) at(tx, ty + 4, a + (i ? 0.5 : 0), () => { const l = i ? 27 : 38; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-l * 0.42, -l * 0.35, -l * 0.2, -l * 0.8, 0, -l); g.bezierCurveTo(l * 0.2, -l * 0.8, l * 0.42, -l * 0.35, 0, 0); g.closePath(); fill(i ? '#6a5048' : '#9a4a70'); ink(i ? '176,140,120' : PINK, 1, 1.2); });
        if (i === 2) for (let m = 0; m < 5; m++) at(tx - 6 + m * 11 + Math.sin(T.now + m) * 2, lerp(ty + 14, 238 + (m % 2) * 8, cl(t * 1.5 - m * 0.1)), m, () => { ell(0, 0, 7, 3); fill('#7a5a50'); ink('176,140,120', 1, 0.8); }); }); });
      const gl = ramp(s, 1, 5); glow(200, 130, 240, GOLD, 0.2 * gl); one(200, 268, 5.6);
    },
    told({ s }) {
      sky(1); hills(150); ground(162, '#1a2c3a', 0.05); const a = ramp(s, 0.2, 1.8); enthroned(200, 132, 96, 0.3 + 0.7 * a); for (let n = 0; n < 3; n++) { const v = (T.now * 0.3 + n / 3) % 1; g.beginPath(); g.arc(200, 74, 40 + v * 80, Math.PI * 0.2, Math.PI * 0.8); ink(GOLD, 0.7 * a * Math.sin(Math.PI * v), 1.4); }
      const q = [ramp(s, 1.6, 2.8), ramp(s, 3, 4.2), ramp(s, 4.4, 5.8)]; [74, 200, 326].forEach((x, i) => { veil(q[i], () => { ell(x, 236, 46, 11); fill('#2a3650'); ink(PALE, 0.8, 1.1); }); });
      veil(q[0], () => { g.setLineDash([5, 4]); hutLine(40, 232, 0.96)(); ink('244,240,228', 1, 2.1); g.setLineDash([]); }); veil(q[1], () => shimmer(200, 234, 0.58, 1)); veil(q[2], () => { glow(326, 206, 56, GOLD, 0.8); ell(326, 234, 34, 7); fill('rgba(255,226,158,0.75)'); ink(BODHI, 1, 1.2); for (let n = 0; n < 7; n++) seg(302 + n * 8, 226, 302 + n * 8 + (n - 3) * 3, 186 + Math.abs(n - 3) * 6, GOLD, 0.8, 1.3); });
    },
    such({ s }) {
      // 早、午、夜，草木荣枯：别的都在变，同一片光一直是那个样子
      const v = cl((s - 0.3) / 7.8) * 3, day = ramp(v, 0.2, 1) * (1 - ramp(v, 1.7, 2.4)); sky(1 - day); if (day > 0) { const q = g.createLinearGradient(0, -80, 0, 210); q.addColorStop(0, '#3a6a9c'); q.addColorStop(1, '#a8b89a'); veil(day, () => { g.fillStyle = q; g.fillRect(L, -400, R - L, 700); }); }
      const e = lerp(-0.1, 1.1, cl(v / 2.1)); ell(lerp(20, 380, e), 170 - Math.sin(cl(e) * Math.PI) * 136, 14, 14); fill('#ffdc94'); ink(GOLD, day, 1.2); if (v > 2.2) moonlet(110, lerp(120, 46, ramp(v, 2.2, 2.9)), 12);
      hills(176, 0.8); ground(188, day > 0.5 ? '#3a5a44' : '#1a2c38', 0.05); const w = ramp(v, 1.9, 2.8), up = ramp(v, 0, 1.3); veil(1 - w, () => { tree(72, 232, 0.3 + 0.8 * up, { bloom: ramp(v, 1, 1.6) }); tree(330, 236, 0.3 + 0.8 * up, { bloom: ramp(v, 1, 1.6) }); }); if (w > 0.05) for (const [x, y] of [[72, 232], [330, 236]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 4, y - 46, x, y - 84); ink('150,120,96', w, 6); for (const d of [-30, -13, 16, 32]) { g.beginPath(); g.moveTo(x - 1, y - 58); g.quadraticCurveTo(x + d * 0.5, y - 84, x + d, y - 108 + Math.abs(d) * 0.5); ink('150,120,96', w, 2.8); } for (let n = 0; n < 8; n++) { ell(x - 36 + n * 10, y + 3 + (n % 3) * 3, 4, 1.8); fill(`rgba(190,120,110,${w})`); } }
      glow(200, 206, 120, GOLD, 0.75); for (let n = 0; n < 4; n++) { ell(200, 226, 62 - n * 14, 14 - n * 3.2); fill(`rgba(255,226,158,${0.28 + n * 0.14})`); if (!n) ink(BODHI, 1, 1.5); } for (let n = 0; n < 9; n++) seg(152 + n * 12, 220, 152 + n * 12 + (n - 4) * 4, 150 + Math.abs(n - 4) * 8, GOLD, 0.6, 1.3);
    },
    buried({ s }) {
      sky(0.9); hills(112); const y = 128; flood('#33262a', y); g.beginPath(); for (let x = L; x <= R; x += 12) g.lineTo(x, y + Math.sin(x * 0.07) * 1.4); ink(OCHRE, 1, 1.7); for (let n = 0; n < 120; n++) { ell(lerp(L, R, RND[n]), y + 10 + RND[n + 120] * 150, 2.6, 1.7); fill('rgba(170,130,110,0.35)'); } one(200, y - 1, 7);
      for (let n = 0; n < 12; n++) { const c = n % 6, x = 26 + c * 66 + (n > 5 ? 20 : 0) + (RND[n + 7] - 0.5) * 26, v = (n > 5 ? 246 : 192) + (RND[n + 27] - 0.5) * 22, t = ramp(s, 0.5 + n * 0.28, 2.6 + n * 0.28); glow(x, v, 20 + 8 * t, RED, 0.5); at(x, v, -0.5, () => { sh('M-10 0 C-8 -6 5 -7 11 -1 C5 6 -7 6 -10 0 Z'); fill('#a83c34'); ink('255,190,160', 1, 1.2); }); const h = (n > 5 ? 26 : 38) * t; if (t > 0.03) { g.beginPath(); g.moveTo(x, v - 4); g.bezierCurveTo(x - 6, v - h * 0.5, x + 6, v - h * 0.8, x + 1, v - 4 - h); ink(RED, 1, 2); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(x + 1, v - 4 - h); g.quadraticCurveTo(x + e * 5, v - 14 - h, x + e * 13, v - 11 - h); g.quadraticCurveTo(x + e * 9, v - 3 - h, x + 1, v - 4 - h); fill('#a83c34'); ink('255,170,150', 1, 1); } for (const e of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, v + 5); g.quadraticCurveTo(x + e * 5, v + 10, x + e * 9 * t, v + 7 + 10 * t); ink('230,170,150', 0.8, 1); } } }
    },
    front({ p }) {
      const h = p.hold, o = p.open; sky(1); hills(196); ground(206, '#1c2838', 0.05); glow(200, 150, 80 + 260 * o, GOLD, 0.55 * o); if (o > 0.02) for (let n = 0; n < 5; n++) { const v = (T.now * 0.14 + n / 5) % 1; ring(120, 204, 20 + v * 300, GOLD, 0.55 * o * Math.sin(Math.PI * v), 1.3); }
      for (const [w, y] of [[64, 222], [54, 206], [46, 190]]) box(285 - w, y, w * 2, 16, '#3a3f5c', PALE, 0.95, 1.3); // 扁平的石台
      if (h > 0.02) { veil(h, () => { glow(285, 155, 60, LAMP, 0.6); g.save(); g.setLineDash([6, 4]); potLine(285, 190, 1.3)(); fill('rgba(140,170,230,0.45)'); potLine(285, 190, 1.3)(); ink(LAMP, 1, 2.2); g.restore(); }); for (let n = 0; n < 5; n++) { const e = n - 2; g.beginPath(); g.moveTo(124, 204); g.quadraticCurveTo(200, 160 + e * 24, lerp(130, 258, h), lerp(202, 159 + e * 9, h)); ink(RED, h, 2); } }
      ell(116, 226, 34, 9); fill('#6a5a38'); ink(GOLD, 1, 1.2); light(116, 206, 9, o > 0.5 ? GOLD : LAMP, 1);
    },
    turn({ s }) {
      const t = ramp(s, 0.6, 3.6), c = ramp(s, 3.8, 7.6); sky(1); hills(92); dawn(0.35 * c); flow(lerp(1.4, 0.5, c)); river(118, { amp: lerp(6, 1.6, c), gold: c, seeds: 1 - c, rows: 15, dark: 0.45 * (1 - c) });
      for (const [x, e] of [[126, -1], [274, 1]]) { const y = lerp(262, 196, t), g0 = ramp(s, 3, 5); veil(1 - g0, () => { boulder(x, y, 52, 54, '#1c1622'); boulder(x + e * 6, y - 1, 38, 40, '#2a1c26'); for (let n = 0; n < 4; n++) seg(x - 26 + n * 15, y - 36 + n * 3, x - 20 + n * 15 + e * 6, y - 8, RED, 0.8, 1.4); }); if (g0 > 0) for (let n = 0; n < 16; n++) { const a = n * 2.4, d = 14 + g0 * (30 + RND[n] * 40); veil((1 - g0) * 0.95, () => { ell(x + Math.cos(a) * d, y - 24 + Math.sin(a) * d * 0.7, 6, 4.4); fill('#4a3440'); ink(PALE, 0.7, 0.9); }); } }
      glow(200, 170, 260, GOLD, 0.42 * c); for (let n = 0; n < 26; n++) { const x = lerp(-160, 560, RND[n + 10]), v = (T.now * 0.1 + RND[n + 60]) % 1; ell(x, 270 - v * 170, 1.6, 1.6); fill(`rgba(255,236,190,${0.95 * c * Math.sin(Math.PI * v)})`); }
    },
    body({ s }) {
      const t = ramp(s, 0.3, 6.4); sky(1 - 0.7 * t); dawn(0.75 * t); hills(150, 0.8); glow(200, 96, 120 + 300 * t, '255,226,158', 0.25 + 0.6 * t); for (let n = 0; n < 5; n++) { const v = (T.now * 0.1 + n / 5) % 1; ring(200, 96, 30 + v * 330, '255,236,190', 0.7 * t * Math.sin(Math.PI * v), 1.5); }
      rays(200, 96, 34, 60 + 330 * t, 64, '255,226,158', 0.42 * t, 1.2); flow(0.25); river(176, { amp: 0.8, gold: 0.75, seeds: 0, rows: 12 }); for (const [x, y, w] of [[60, 220, 48], [142, 250, 62], [262, 226, 54], [348, 254, 58], [-60, 246, 60], [470, 236, 60], [-190, 226, 50], [600, 252, 58]]) { const k = ramp(s, 1 + ((x + 200) % 7) * 0.4, 3.6 + ((x + 200) % 7) * 0.4); ell(x, y + 2, w * 0.6, 5); fill('#2c5a4c'); ink(JADE, 0.8, 1); lotus(x, y, w * (0.35 + 0.65 * k), { open: 0.3 + 0.7 * k, line: PINK }); }
      for (let n = 0; n < 12; n++) { const x = -160 + n * 66, y = 160 + (n % 2) * 6; light(x, y, 3, GOLD, t); }
    },
  };
  /** 地上的路：近处宽、远处窄。P 从近到远 */
  function road(P, w0, w1 = w0 * 0.35, c = '#5e4a44') { const Q = []; for (let n = 0; n < P.length - 1; n++) for (let q = 0; q < 1; q += 0.125) { const a = P[Math.max(0, n - 1)], b = P[n], d = P[n + 1], e = P[Math.min(P.length - 1, n + 2)], f = (k) => 0.5 * (2 * b[k] + (d[k] - a[k]) * q + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * q * q + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * q ** 3); Q.push([f(0), f(1)]); } Q.push(P.at(-1)); const side = (e) => Q.map(([x, y], n) => { const a = Q[Math.max(0, n - 1)], b = Q[Math.min(Q.length - 1, n + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = lerp(w0, w1, n / (Q.length - 1)); return [x - ((b[1] - a[1]) / l) * w * e, y + ((b[0] - a[0]) / l) * w * e * 0.8]; }); const A = side(1), B = side(-1); path([...A, ...B.slice().reverse()]); g.closePath(); fill(c); path(A); ink(OCHRE, 0.75, 1); path(B); ink(OCHRE, 0.75, 1); }
  function monkMat(x, y) { ell(x, y, 13, 4); fill('#6a5a38'); ink(GOLD, 0.9, 1); }
  /** 想要：一条线伸向果子，头上卷起来 */
  function vinel(x0, y0, x1, y1, t) { const f = (k) => [lerp(x0, x1, k), lerp(y0, y1, k) - Math.sin(k * Math.PI) * 12]; path(Array.from({ length: 21 }, (_, n) => f((n / 20) * t))); ink(LAMP, 1, 2); }
  function moonlet(x, y, r = 9) { glow(x, y, r * 3.4, GOLD, 0.35); ell(x, y, r, r); fill('#e9d7a6'); ink(GOLD, 1, 1); ell(x + r * 0.3, y - r * 0.2, r * 0.22, r * 0.2); fill('rgba(150,128,84,0.4)'); ell(x - r * 0.3, y + r * 0.35, r * 0.18, r * 0.16); fill('rgba(150,128,84,0.4)'); }
  /** 鹿，头朝左，蹄子在 y */
  function deer(x, y, k) { at(x, y, 0, () => { g.scale(k, k); for (const u of [-12, -7, 12, 17]) { g.beginPath(); g.moveTo(u, -20); g.quadraticCurveTo(u + 2, -10, u - 1, 0); ink('196,140,84', 1, 2.4); } sh('M-18 -24 C-14 -34 12 -34 21 -29 C26 -24 22 -16 14 -16 C2 -14 -10 -14 -15 -17 L-22 -36 L-30 -34 C-34 -36 -34 -40 -29 -42 L-21 -46 C-16 -44 -14 -36 -12 -31 Z'); fill('#a06a3a'); ink('240,200,140', 1, 1.2); path([[-21, -46], [-15, -52], [-17, -44]]); ink('240,200,140', 1, 1.4); for (const [a, b] of [[-2, -27], [6, -24], [13, -26], [3, -20]]) { ell(a, b, 1.4, 1.4); fill('#f4e2c0'); } seg(21, -28, 25, -22, '240,200,140', 1, 2); }); }

  return Object.fromEntries(Object.entries(all).map(([k, f]) => [k, (q) => { T.now = q.now; f(q); }]));
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
