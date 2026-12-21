// 《出埃及记》第 14 章故事版的画面：过海。摩西 = 金光（带一根杖），以色列人 = 一群蓝白光，埃及军队 = 红光，法老 = 大一点的红光。
// 不画上帝的样子，只画经文写的云柱、火柱、东风。海在东（右）、埃及在西（左）；东风从右往左。死人只画灭了的光和漂着的车轮。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, ramp, seeded, makeFilm } from './kit.js';

const RED = '226,104,80', FIRE = '240,150,80';
export const BEATS = [
  { at: '耶和华（上帝的名字）对摩西说话', set: 'camp', dur: 4.5, p: { on: 1 }, voice: 1 },
  { at: '叫他们掉头回去', set: 'map', dur: 6, p: { on: 1 } },
  { at: '会以为他们在旷野里乱转', set: 'map', dur: 4.5, p: { on: 1, look: 1 } },
  { at: '法老和他的臣仆变了心', set: 'palace', dur: 5, p: { on: 1 } },
  { at: '带了六百辆精选的战车', set: 'ride', dur: 6, p: { on: 1 } },
  { at: '在海边追上了正在安营', set: 'shore', dur: 5, p: { army: 0.6, pillar: 0, night: 0.35 } },
  { at: '以色列人抬眼一看', set: 'shore', dur: 5, p: { army: 1, pillar: 0, night: 0.45, fear: 1 } },
  { at: '难道是因为埃及没有坟地', set: 'shore', dur: 4.5, p: { army: 1, pillar: 0, night: 0.55, fear: 1 }, blame: 1 },
  { at: '不要怕，站稳了', set: 'shore', dur: 5, p: { army: 1, pillar: 0, night: 0.65, fear: 0.3 }, calm: 1 },
  { at: '你们只管安静', set: 'shore', dur: 4.5, p: { army: 1, pillar: 0, night: 0.75, fear: 0 }, hush: 1 },
  { at: '你为什么向我呼求', set: 'shore', dur: 4, p: { army: 1, pillar: 0, night: 0.85, fear: 0 }, voice: 1 },
  { at: '举起你的杖，向海伸出手，把海', set: 'staff', dur: 5, p: { up: 0.75, open: 0.05 }, plan: 1 },
  { at: '转到他们后面，立在', set: 'shore', dur: 6, p: { army: 1, pillar: 1, night: 1, fear: 0 } },
  { at: '那里有云，又有黑暗', set: 'pillar', dur: 5.5, p: { on: 1 } },
  { at: '摩西向海伸出手。', set: 'staff', dur: 4.5, p: { up: 1, open: 0.1 } },
  { at: '用强劲的东风吹了一整夜', set: 'sea', dur: 6, p: { open: 0.16, wind: 1, walk: 0, dawn: 0 }, moon: 1 },
  { at: '水分开了，海中间露出干地', set: 'sea', dur: 7, p: { open: 1, wind: 0.7, walk: 0, dawn: 0 } },
  { at: '走进海中间的干地，水在', set: 'sea', dur: 7, p: { open: 1, wind: 0.35, walk: 0.62, dawn: 0 } },
  { at: '跟着他们进到海中间', set: 'sea', dur: 6, p: { open: 1, wind: 0.3, walk: 0.85, dawn: 0.05, chase: 0.6 } },
  { at: '从火柱和云柱里往下看', set: 'sea', dur: 6, p: { open: 1, wind: 0.2, walk: 1, dawn: 0.12, chase: 0.66, look: 1 } },
  { at: '又叫他们的车轮脱落', set: 'wheel', dur: 6, p: { off: 1 } },
  { at: '我们从以色列人面前逃吧', set: 'sea', dur: 5, p: { open: 1, wind: 0.2, walk: 1.1, dawn: 0.25, chase: 0.4, look: 0.5, flee: 1 } },
  { at: '让水回到埃及人身上', set: 'staff', dur: 4.5, p: { up: 0.6, open: 1, day: 0.35 }, voice: 1 },
  { at: '海恢复了原来的水势', set: 'staff', dur: 5.5, p: { up: 1, open: 0.45, day: 0.55 } },
  { at: '埃及人正迎着水逃', set: 'sea', dur: 6.5, p: { open: 0, wind: 0, walk: 1.2, dawn: 0.55, chase: 0.3, flee: 1, drown: 1 }, crash: 1 },
  { at: '以色列人却走在海中间', set: 'cross', dur: 6, p: { on: 1 } },
  { at: '看见埃及人死在海边', set: 'after', dur: 6, p: { sun: 0.6 } },
  { at: '也信了耶和华和他的仆人摩西', set: 'after', dur: 5.5, p: { sun: 1, trust: 1 } },
];
const START = {
  camp: { on: 0 }, map: { on: 0, look: 0 }, palace: { on: 0 }, ride: { on: 0 }, shore: { army: 0, pillar: 0, night: 0.25, fear: 0 }, staff: { up: 0, open: 0.05, day: 0 },
  pillar: { on: 0 }, sea: { open: 0, wind: 0.3, walk: 0, dawn: 0, chase: 0, look: 0, flee: 0, drown: 0 }, wheel: { off: 0 }, cross: { on: 0 }, after: { sun: 0.2, trust: 0 },
};
const RND = (() => { const r = seeded(61); return Array.from({ length: 400 }, () => r()); })();
const V = [200, 132]; // 海底那条路的灭点

const sets = (K) => {
  const { g, at, bale, clouds, ell, fill, hills: ridge, ink, jar, light, moon, palm, path, ring, sea: wave, seg, shout, sky, dawn, voice, water, foam } = K;
  const hills = (y, ...a) => { ridge(y, ...a); g.fillStyle = '#121c38'; g.fillRect(L - 300, y - 0.5, R - L + 600, 60); };
  const ground = (y, c = '#1a2038') => { g.fillStyle = c; g.fillRect(L - 300, y, R - L + 600, 700); for (let n = 0; n < 11; n++) { g.beginPath(); for (let x = L - 300; x <= R + 300; x += 24) { const yy = y + n * (4 + n) + (n ? Math.sin(x * 0.02 + n * 1.7) * 2 : 0); x === L - 300 ? g.moveTo(x, yy) : g.lineTo(x, yy); } ink(PALE, n ? 0.16 : 0.8, n ? 0.6 : 1.1); } };
  const folk = (x, y, a = 1, r = 2.5) => light(x, y, r, LAMP, a), foe = (x, y, a = 1, r = 2.7) => light(x, y, r, RED, a);
  /** 摩西：一点金光，旁边一根杖。up 0 拄着 → 1 举起来指向海（右边） */
  const moses = (x, y, up = 0, k = 1) => { at(x + 7 * k, y + 4 * k, lerp(0.05, 0.95, up), () => { g.beginPath(); g.moveTo(0, 7 * k); g.lineTo(0, -21 * k); g.bezierCurveTo(0, -29 * k, 9 * k, -29 * k, 8 * k, -21 * k); ink(GOLD, 1, 1.9 * k); for (let n = 0; n < 4; n++) seg(-1.4 * k, (-3 - n * 5) * k, 1.4 * k, (-4 - n * 5) * k, GOLD, 0.7, 0.7); }); light(x, y, 4.6 * k, GOLD, 1); };
  const tent = (x, y, k = 1, lit = 0.5) => { path([[x - 17 * k, y], [x, y - 20 * k], [x + 17 * k, y]]); g.closePath(); fill('#1d2948'); ink(GOLD, 0.9, 1.1); for (let n = 1; n < 6; n++) seg(x, y - 20 * k, x - 17 * k + n * 5.7 * k, y, GOLD, 0.3, 0.5); path([[x - 4 * k, y], [x, y - 11 * k], [x + 4 * k, y]]); g.closePath(); fill(`rgba(${GOLD},${lit})`); seg(x, y - 20 * k, x, y - 24 * k, GOLD, 0.9, 1); };
  /** 云柱：n 从下到上一团团云绕着往上转；fire 里面的火光 */
  function column(x, y, h, w, now, fire = 0.5, a = 1) {
    if (a <= 0.02) return; g.globalAlpha = cl(a);
    const q = g.createRadialGradient(x, y - h * 0.45, 4, x, y - h * 0.45, h * 0.75); q.addColorStop(0, `rgba(${FIRE},${0.42 * fire})`); q.addColorStop(1, `rgba(${FIRE},0)`); g.fillStyle = q; g.fillRect(x - h, y - h * 1.3, h * 2, h * 1.7);
    // 一团团云从后往前叠，慢慢往上翻
    for (let n = 0; n < 46; n++) { const u = RND[n + 5], t = (n / 46 + now * 0.018) % 1, yy = y - t * h, side = (u - 0.5) * 2, r = w * (0.42 + 0.4 * RND[n + 60]) * (0.85 + 0.4 * t), sx = x + side * w * (0.62 + 0.25 * t) + Math.sin(t * 9 + now * 0.4) * w * 0.12, f = fire * (1 - Math.abs(side) * 0.55) * (1 - t * 0.45), al = Math.min(1, t * 9, (1 - t) * 7);
      g.globalAlpha = cl(a) * al; ell(sx, yy, r, r * 0.8); fill(`rgb(${Math.round(lerp(30, 150, f))},${Math.round(lerp(44, 84, f))},${Math.round(lerp(82, 66, f))})`);
      for (let m = 0; m < 3; m++) { const q = r * (1 - m * 0.27), b = side < 0 ? Math.PI * 0.85 : Math.PI * 1.25; ell(sx, yy + m * 0.8, q, q * 0.8, 0, b, b + Math.PI * (0.95 - m * 0.12)); ink(f > 0.5 ? '255,214,160' : LAMP, m ? 0.34 : 0.9, m ? 0.6 : 1.1); } }
    g.globalAlpha = cl(a);
    if (fire > 0.15) for (let n = 0; n < 9; n++) { const t = (now * 0.35 + n / 9) % 1, yy = y - t * h * 0.95, s1 = Math.sin(now * 2 + n * 2) * w * 0.3, r = h * 0.11 * Math.sin(Math.PI * t); g.beginPath(); g.moveTo(x + s1 - r * 0.4, yy + r * 0.8); g.quadraticCurveTo(x + s1 - r * 0.7, yy, x + s1 + Math.sin(now * 4 + n) * 3, yy - r * 1.3); g.quadraticCurveTo(x + s1 + r * 0.8, yy, x + s1 + r * 0.4, yy + r * 0.8); ink(n % 2 ? FIRE : GOLD, fire * 0.95 * Math.sin(Math.PI * t), 1.3); }
    g.globalAlpha = 1;
  }
  /** 一匹跑着的马，头朝右，蹄子在 y=0 */
  function horse(x, y, k, t, a = 1) {
    at(x, y - Math.abs(Math.sin(t)) * 3 * k, 0, () => {
      g.scale(k, k); g.globalAlpha = a;
      for (const [lx, ph, f] of [[-19, 0, 1], [-15, 0.7, 1], [15, 2.6, -1], [19, 3.3, -1]]) { const w = Math.sin(t + ph), kx = lx + w * 9, ky = -12 - Math.max(0, w) * 3, fx = kx + (f > 0 ? -2 : 3) + w * 9, fy = -Math.max(0, Math.cos(t + ph)) * 7; path([[lx, -24], [kx, ky], [fx, fy]]); ink(PALE, 1, 3); path([[lx, -24], [kx, ky], [fx, fy]]); ink('30,42,74', 1, 1.2); seg(fx - 1, fy, fx + 3, fy, GOLD, 0.95, 1.5); }
      g.beginPath(); g.moveTo(-25, -35); g.quadraticCurveTo(-12, -42, 4, -38); g.quadraticCurveTo(16, -40, 23, -53); g.quadraticCurveTo(27, -61, 33, -61); g.lineTo(35, -66); g.lineTo(37, -60); g.quadraticCurveTo(46, -55, 50, -48); g.quadraticCurveTo(49, -44, 45, -45); g.quadraticCurveTo(38, -48, 35, -47); g.quadraticCurveTo(30, -38, 26, -30); g.quadraticCurveTo(20, -20, 4, -22); g.quadraticCurveTo(-10, -19, -21, -22); g.quadraticCurveTo(-31, -27, -25, -35); g.closePath(); fill('#243257'); ink(LAMP, 1, 1.4);
      for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(-18 + n * 7, -36); g.quadraticCurveTo(-15 + n * 7, -29, -18 + n * 7, -23); ink(LAMP, 0.25, 0.6); } for (let n = 0; n < 6; n++) { const mx = 22 + n * 2, my = -51 - n * 1.7; g.beginPath(); g.moveTo(mx, my); g.quadraticCurveTo(mx - 7, my - 3, mx - 12, my + 3 + Math.sin(t + n) * 2); ink(LAMP, 0.85, 0.9); }
      g.beginPath(); g.moveTo(-25, -34); g.bezierCurveTo(-34, -40, -40, -30, -46, -33 + Math.sin(t) * 3); ink(LAMP, 1, 2); g.beginPath(); g.moveTo(-25, -34); g.bezierCurveTo(-33, -34, -38, -26, -44, -26 + Math.sin(t) * 3); ink(LAMP, 0.8, 1); ell(39, -55, 1, 1); fill(`rgba(${GOLD},1)`); path([[34, -61], [41, -49]]); ink(RED, 1, 1.3); path([[8, -39], [12, -30], [10, -22]]); ink(RED, 1, 1.8); for (const d of [0, 3.4, 6.8]) { g.beginPath(); g.moveTo(35 - d * 0.3, -66); g.quadraticCurveTo(31 - d, -74, 27 - d, -74); ink(RED, 0.95, 1.3); } // 头上的羽毛
      g.globalAlpha = 1;
    });
  }
  const spokes = (x, y, r, roll, c = GOLD, a = 1) => { ring(x, y, r, c, a, 2); ring(x, y, r - 2.6, c, a * 0.6, 0.7); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU + roll; seg(x, y, x + Math.cos(t) * (r - 2), y + Math.sin(t) * (r - 2), c, a, 1.4); } ell(x, y, 2.4, 2.4); fill(`rgba(${c},${a})`); };
  /** 埃及战车：车厢在后，前面一匹马。wheel=0 时轮子已经掉了 */
  function chariot(x, y, k, t, { a = 1, king = 0, wheel = 1, still = 0 } = {}) {
    at(x, y, 0, () => { g.scale(k, k); g.globalAlpha = a; seg(-34, -20, 32, -32, GOLD, 1, 2); at(-46, -15, still * 0.2, () => { g.beginPath(); g.moveTo(-14, 0); g.lineTo(14, 0); g.lineTo(17, -26); g.quadraticCurveTo(12, -34, 4, -27); g.quadraticCurveTo(-6, -20, -14, 0); g.closePath(); fill(king ? '#6a3a2c' : '#33294a'); ink(GOLD, 1, 1.6); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(-7 + n * 5, -1); g.quadraticCurveTo(0 + n * 4, -13, 6 + n * 3, -23); ink(GOLD, 0.45, 0.7); } ell(6, -13, 4.4, 4.4); ink(GOLD, 0.95, 1); at(-10, -10, -0.5, () => { g.beginPath(); g.rect(-3, -14, 6, 17); fill('#22335a'); ink(GOLD, 0.95, 0.9); for (const q of [-1.6, 0.2, 1.8]) seg(q, -14, q, -20, PALE, 0.95, 0.8); }); }); if (wheel) spokes(-48, -11, 11, t * 0.6); foe(-43, -50, a, king ? 5 : 3.8); if (king) { path([[-49, -56], [-47, -67], [-40, -70], [-36, -57]]); g.closePath(); fill('#2a4a86'); ink(GOLD, 1, 1.1); } foe(-52, -46, a, 2.8); g.globalAlpha = 1; });
    horse(x + 30 * k, y, k * 0.92, t, a); horse(x + 24 * k, y + 5 * k, k * 0.92, t + 0.9, a);
  }

  /** 站在海底往东看：两面水墙从灭点往两边张开。open 0 = 平平的海，1 = 完全分开 */
  function parted(now, open, day, half) {
    const reach = Math.min(560, half * 1.12 + 40); // 看不见的水纹不画
    const o = ease(cl(open)), bot = lerp(0, 0.86, o), top = lerp(0, 0.74, o); // bot：墙脚往外走的斜率（x/y）；top：墙顶往上抬的斜率（y/x）
    // 海底
    const q = g.createLinearGradient(0, V[1], 0, 300); q.addColorStop(0, day > 0.3 ? '#7a6048' : '#3b3a4c'); q.addColorStop(1, day > 0.3 ? '#4a3d3a' : '#26283c'); g.fillStyle = q; g.fillRect(L, V[1], R - L, 600);
    for (let n = 1; n < 16; n++) { const y = V[1] + n * n * 0.8 + 2, w = (y - V[1]) * bot; g.beginPath(); for (let k = 0; k <= 1.001; k += 0.1) { const x = 200 - w + 2 * w * k, yy = y + Math.sin(k * 14 + n * 2.3) * n * 0.16; k ? g.lineTo(x, yy) : g.moveTo(x, yy); } ink(GOLD, 0.3, 0.8); }
    for (let n = 0; n < 26; n++) { const y = V[1] + 12 + RND[n] ** 1.5 * 150, d = y - V[1], x = 200 + (RND[n + 30] - 0.5) * 2 * d * bot * 0.92, r = 1 + d * 0.022; if (n % 3) { ell(x, y, r * 1.7, r, 0, Math.PI, TAU); ink(PALE, 0.7 * o, 0.9); } else { for (let m = -2; m <= 2; m++) seg(x, y, x + m * r * 0.9, y - r * 1.9, GOLD, 0.65 * o, 0.8); ell(x, y - r, r * 2, r * 1.6, 0, Math.PI, TAU); ink(GOLD, 0.75 * o, 0.9); } } // 石头与贝壳
    for (const e of [-1, 1]) {
      const X = e > 0 ? R + 100 : L - 100, dx = Math.abs(X - 200), far = 9 * o; // 墙顶、墙脚两条射线
      const topAt = (x) => V[1] - Math.abs(x - 200) * top - far * 1.4 + Math.sin(x * 0.05 * (1.2 - o * 0.4) + now * 1.5) * lerp(1.5, 3.6, o) * cl(Math.abs(x - 200) / 60);
      const edge = []; for (let d = far * 0.8; d <= dx; d += d < 60 ? 5 : 12) edge.push([200 + e * d, topAt(200 + e * d)]);
      path([...edge, [X, V[1] + dx], [200 + e * (320 * bot + 1), V[1] + 320], [200 + e * far * 0.6, V[1] + 2]]); g.closePath();
      const c = g.createLinearGradient(200, 0, 200 + e * 260, 0); c.addColorStop(0, day > 0.3 ? '#3b6a94' : '#24487a'); c.addColorStop(0.5, '#173158'); c.addColorStop(1, '#0e1f3e'); fill(c); g.save(); g.clip();
      // 水墙上的纹：从灭点往外散的一条条水流，越近越宽
      const a0 = Math.atan2(top, 1), a1 = -Math.atan2(1, bot); // 从墙顶到墙脚的角度
      for (let n = 0; n < 34; n++) { const an = lerp(a0, a1, (n + 0.5) / 34), pts = []; for (let d = 8; d < reach; d += d < 80 ? 10 : 22) { const w = Math.sin(d * 0.045 - now * 2.2 + n * 1.3) * d * 0.012 + Math.sin(d * 0.017 + n * 2.1 + now * 0.7) * d * 0.016; pts.push([200 + e * (Math.cos(an) * d + Math.sin(an) * w), V[1] - Math.sin(an) * d + Math.cos(an) * w]); } path(pts); ink(n % 4 === 0 ? LAMP : PALE, (n % 4 === 0 ? 0.62 : 0.32) * cl(o * 1.7 - 0.05), n % 4 === 0 ? 1.1 : 0.7); }
      if (o < 0.6) for (let n = 0; n < 17; n++) { const y = V[1] + 3 + n * n * 0.62; g.beginPath(); for (let x = 200; Math.abs(x - 200) < half + 20; x += e * 10) { const yy = y + Math.sin(x * (0.06 - n * 0.0018) + now * 1.2 + n * 1.9) * (1 + n * 0.26) - o * n * Math.abs(x - 200) * 0.05; x === 200 ? g.moveTo(x, yy) : g.lineTo(x, yy); } ink(n % 3 ? PALE : LAMP, (n % 3 ? 0.4 : 0.8) * (1 - o * 1.66), n % 3 ? 0.8 : 1.2); }
      // 竖着的水波，让墙看起来是立着的
      if (o > 0.15) for (let n = 0; n < 15; n++) { const t = ((n + now * 0.12) % 15) / 15, d = 10 + t * t * 420; if (d > half + 30) continue; const ya = V[1] - d * top, yb = V[1] + d / Math.max(0.2, bot) * 1; g.beginPath(); g.moveTo(200 + e * d, ya); g.bezierCurveTo(200 + e * (d - d * 0.09), lerp(ya, yb, 0.3), 200 + e * (d + d * 0.05), lerp(ya, yb, 0.6), 200 + e * (d - d * 0.04), Math.min(330, yb)); ink(LAMP, 0.2 * o, 0.9); }
      g.restore(); path(edge); ink(LAMP, 1, 1.8);
      // 墙顶翻着的白浪与水点
      if (o > 0.08) for (let n = 0; n < 30; n++) { const d = 14 + n * n * 0.62, x = 200 + e * d; if (d > half + 20) break; const y = topAt(x), r = (1.2 + d * 0.026) * (0.8 + 0.2 * Math.sin(now * 2 + n)); for (let m = 0; m < 3; m++) { g.beginPath(); g.arc(x - e * r * m * 0.8, y + r * 0.3, r * (1 - m * 0.22), e > 0 ? Math.PI * 0.9 : Math.PI * 1.1, e > 0 ? Math.PI * 2 : Math.PI * 2.1); ink(LAMP, 0.95 * o - m * 0.22, 1.1); } for (let m = 0; m < 3; m++) { const t = (now * 0.7 + n * 0.17 + m / 3) % 1; ell(x - e * t * r * 4.4, y - Math.sin(Math.PI * t) * r * 2 + t * t * r * 3.4, r * 0.16 + 0.4, r * 0.16 + 0.4); fill(`rgba(${LAMP},${0.85 * o * (1 - t)})`); } }
      // 墙脚的水沫
      if (o > 0.08) for (let n = 0; n < 17; n++) { const y = V[1] + 6 + n * n * 0.66, x = 200 + e * (y - V[1]) * bot, r = 1 + (y - V[1]) * 0.03; ell(x + e * r, y, r * 1.7, r * 0.7, 0, Math.PI, TAU); ink(LAMP, 0.7 * o, 0.9); }
    }
  }
  /** 海底路上第 k 深（0 = 眼前，1 = 灭点）、横着 u（-1…1）的位置与大小 */
  const spot = (k, u) => { const d = 150 * (1 - cl(k, 0, 0.985)) ** 1.6 + 3; return [200 + u * d * 0.66, V[1] + d, 0.16 + d / 95]; };
  /** 平一些的海，从 x0 往右；岸线弯的 */
  const strand = (now, x0, y) => { for (let k = 0; k < 9; k++) { const yy = y + k * 11; g.beginPath(); const s = x0 - k * 1.5 + Math.sin(k * 0.8) * 9 + Math.sin(now * 0.7 + k * 0.4) * 4; g.moveTo(s, yy); for (let x = s; x <= R; x += 9) g.lineTo(x, yy + Math.sin(x * 0.045 + now * 1.1 + k * 1.7) * 2.6 * cl((x - s) / 40)); g.lineTo(R, 700); g.lineTo(s + 30, 700); g.closePath(); fill(`rgb(${15 + k},${30 + k * 2},${58 + k * 3})`); for (let m = 0; m < 3; m++) { g.beginPath(); for (let x = s + m * 6; x <= R; x += 9) { const q = yy + m * 3 + Math.sin(x * 0.045 + now * 1.1 + k * 1.7) * 2.6 * cl((x - s) / 40); x === s + m * 6 ? g.moveTo(x, q) : g.lineTo(x, q); } ink(m ? PALE : LAMP, m ? 0.24 : 0.68, m ? 0.6 : 1); } g.beginPath(); g.arc(s + 3, yy + 2, 2.6, Math.PI * 0.8, TAU); ink(LAMP, 0.6, 0.9); } };

  return {
    camp({ s, now, p, B }) { sky(1); moon(330, 40, 1, 0); hills(178, L, R, 1); ground(192); for (let n = 0; n < 15; n++) tent(-130 + n * 48, 206 + (n % 3) * 9, 0.8 + (n % 3) * 0.18, 0.5 + 0.15 * Math.sin(now + n)); for (let n = 0; n < 40; n++) folk(-140 + RND[n] * 690, 224 + RND[n + 44] * 26, 0.85, 2.2); voice(200, 190, 1); moses(200, 190, 0, 1.15); column(372, 196, 128, 15, now, 0.45); },
    map({ s, now, p }) {
      // 从天上看的地图：左边是埃及和尼罗河，右边是海
      g.fillStyle = '#2a2938'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 30; n++) { g.beginPath(); for (let x = L; x <= 260; x += 14) { const y = -40 + n * 13 + Math.sin(x * 0.02 + n * 0.9) * 5; x === L ? g.moveTo(x, y) : g.lineTo(x, y); } ink(GOLD, 0.17, 0.7); }
      const co = (y) => 262 + Math.sin(y * 0.022) * 22 + Math.sin(y * 0.06) * 6; path([[R, -100], [co(-100), -100], ...Array.from({ length: 46 }, (_, n) => [co(-100 + n * 10), -100 + n * 10]), [R, 360]]); g.closePath(); fill('#173158'); ink(LAMP, 1, 1.7); for (let m = 1; m < 12; m++) { path(Array.from({ length: 46 }, (_, n) => [co(-100 + n * 10) + m * (6 + m * 1.3) + Math.sin(n * 0.5 + now + m) * 1.6, -100 + n * 10])); ink(LAMP, 0.55 - m * 0.04, 0.8); }
      for (const d of [-5, 5]) { g.beginPath(); for (let y = -100; y <= 340; y += 10) { const x = 22 + Math.sin(y * 0.02) * 16 + d * (1 + Math.max(0, -y + 60) * 0.02); y === -100 ? g.moveTo(x, y) : g.lineTo(x, y); } ink(LAMP, 0.9, 1.3); } for (const [x, y, k] of [[-20, 176, 1], [-54, 190, 0.7], [54, 190, 0.6]]) { path([[x - 20 * k, y], [x, y - 30 * k], [x + 20 * k, y]]); g.closePath(); fill('#3a3440'); ink(GOLD, 0.95, 1.2); path([[x, y - 30 * k], [x + 6 * k, y]]); ink(GOLD, 0.7, 0.8); for (let n = 1; n < 6; n++) seg(x - 20 * k * (n / 6), y - 30 * k * (1 - n / 6), x + 5 * k * (n / 6), y - 30 * k * (1 - n / 6), GOLD, 0.4, 0.5); }
      // 去的路和掉头回来的路
      const P = [[34, 122], [80, 96], [130, 66], [178, 40], [214, 44], [226, 78], [212, 116], [232, 150]], t = p.look > 0.02 ? 1 : ramp(s, 0.3, 4.4), m = t * (P.length - 1); for (let q = 0; q <= m; q += 0.11) { const n = Math.min(P.length - 2, Math.floor(q)), f = q - n; ell(lerp(P[n][0], P[n + 1][0], f), lerp(P[n][1], P[n + 1][1], f), 1.7, 1.7); fill(`rgba(${LAMP},${q > 3.6 ? 1 : 0.55})`); } const n = Math.min(P.length - 2, Math.floor(m)), f = m - n; light(lerp(P[n][0], P[n + 1][0], f), lerp(P[n][1], P[n + 1][1], f), 4.4, GOLD, 1);
      for (const [x, y, h] of [[196, 146, 0], [214, 186, 1], [306, 156, 0]]) { ring(x, y, 5.5, GOLD, ramp(s, 1.6 + h, 2.8 + h) * (p.look > 0.02 ? 0 : 1) + (p.look > 0.02 ? 1 : 0), 1.3); ell(x, y, 2, 2); fill(`rgba(${GOLD},0.95)`); } if (t > 0.97) for (let q = 0; q < 6; q++) tent(222 + (q % 3) * 12, 154 + Math.floor(q / 3) * 11, 0.4);
      if (p.look > 0.02) { light(-20, 146, 5.4, RED, p.look); for (let q = 0; q < 24 * p.look; q++) { const k = q / 24; ell(lerp(-10, 214, k), lerp(146, 158, k) - Math.sin(k * Math.PI) * 26, 1.4, 1.4); fill(`rgba(${RED},0.9)`); } for (let q = 0; q < 3; q++) ring(232, 154, 22 + q * 9, RED, p.look * (0.7 - q * 0.2), 1); }
    },
    palace({ s, now }) {
      sky(0.7); dawn(0.35); for (const [x, k] of [[-60, 1], [30, 0.62], [470, 0.9]]) { path([[x - 100 * k, 204], [x, 204 - 112 * k], [x + 100 * k, 204]]); g.closePath(); fill('#1d2542'); ink(GOLD, 0.6, 1); path([[x, 204 - 112 * k], [x + 34 * k, 204]]); ink(GOLD, 0.45, 0.8); for (let n = 1; n < 12; n++) seg(x - (100 * k * n) / 12, 204 - 112 * k * (1 - n / 12), x + (34 * k * n) / 12, 204 - 112 * k * (1 - n / 12), GOLD, 0.2, 0.5); }
      ground(204); // 塔门：两座斜墙，中间的门；墙上一排排刻纹
      for (const e of [-1, 1]) { const x = 200 + e * 78; path([[x - 50, 208], [x - 40, 66], [x + 40, 66], [x + 50, 208]]); g.closePath(); fill('#262c4c'); ink(GOLD, 1, 1.6); path([[x - 45, 66], [x - 48, 56], [x + 48, 56], [x + 45, 66]]); g.closePath(); fill('#33385c'); ink(GOLD, 1, 1.3); for (let n = -9; n <= 9; n++) seg(x + n * 4.8, 57, x + n * 4.6, 65, GOLD, 0.6, 0.7); for (let r = 0; r < 5; r++) { seg(x - 42 - r * 1.6, 80 + r * 24, x + 42 + r * 1.6, 80 + r * 24, GOLD, 0.45, 0.7); for (let n = -3; n <= 3; n++) { const a = x + n * 11.5, b = 92 + r * 24, m = Math.abs(n * 3 + r * 5 + 9) % 5; if (m === 0) { ell(a, b, 3.6, 2.2); ink(GOLD, 0.75, 0.8); ell(a, b, 1, 1); fill(`rgba(${GOLD},0.8)`); } else if (m === 1) { path([[a - 4, b], [a - 2, b - 3], [a, b], [a + 2, b - 3], [a + 4, b]]); ink(GOLD, 0.75, 0.8); } else if (m === 2) { ring(a, b - 2, 2.2, GOLD, 0.75, 0.8); seg(a, b, a, b + 5, GOLD, 0.75, 0.8); seg(a - 3, b + 1.6, a + 3, b + 1.6, GOLD, 0.75, 0.8); } else if (m === 3) { g.beginPath(); g.arc(a, b, 3.6, Math.PI, TAU); ink(GOLD, 0.75, 0.8); } else { g.beginPath(); g.rect(a - 2.6, b - 3, 5, 6); ink(GOLD, 0.65, 0.7); } } } seg(x + e * -31, 66, x + e * -31, 18, GOLD, 0.95, 1.5); g.beginPath(); g.moveTo(x + e * -31, 18); g.quadraticCurveTo(x + e * -31 + 11, 17 + Math.sin(now * 2 + e) * 3, x + e * -31 + 22, 22); g.lineTo(x + e * -31, 30); g.closePath(); fill('#7a3a3a'); ink(GOLD, 0.95, 1); }
      g.beginPath(); g.rect(176, 104, 48, 104); fill('#0a0f20'); ink(GOLD, 1, 1.5); g.beginPath(); g.rect(170, 96, 60, 9); fill('#33385c'); ink(GOLD, 1, 1.2); ell(200, 100, 5, 3); fill(`rgba(${GOLD},0.9)`); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) seg(200 + e * 6, 100 + n - 1, 200 + e * (24 - n * 4), 98 + n * 2, GOLD, 0.9, 0.8);
      for (const e of [-1, 1]) { const x = 200 + e * 146; path([[x - 6, 212], [x - 4.4, 70], [x, 60], [x + 4.4, 70], [x + 6, 212]]); g.closePath(); fill('#2a3052'); ink(GOLD, 0.95, 1.2); for (let n = 0; n < 11; n++) seg(x - 3, 82 + n * 11, x + 3, 82 + n * 11, GOLD, 0.6, 0.8); }
      const t = ramp(s, 1.4, 3); for (let n = 0; n < 3; n++) ring(200, 192, 12 + n * 8, RED, t * (0.85 - n * 0.2), 1.3); light(200, 192, 6.4, RED, 1); path([[191, 184], [194, 170], [203, 166], [209, 183]]); g.closePath(); fill('#2a4a86'); ink(GOLD, 1, 1.2); for (let n = 0; n < 8; n++) foe(200 + (n < 4 ? -1 : 1) * (28 + (n % 4) * 15), 212, 1, 3);
      const rx = lerp(20, 168, ramp(s, 0, 1.5)); light(rx, 224, 2.8, LAMP, 1); // 来报信的人
      for (let n = 0; n < 7; n++) { g.beginPath(); g.rect(300 + (n % 4) * 13 + (n > 3 ? 6 : 0), 226 - (n > 3 ? 7 : 0), 12, 6.4); fill('#4a3a34'); ink(GOLD, 0.8, 0.8); } // 没人做的砖
    },
    ride({ s, now }) {
      sky(0.6); dawn(0.6); hills(158, L, R, 1); ground(172, '#2a2636'); const run = now * 9;
      for (let n = 0; n < 46; n++) { const t = (now * 0.5 + RND[n]) % 1, x = L + RND[n + 50] * (R - L) - t * 60, y = 176 + RND[n + 90] * 74 - t * 20, r = 4 + t * 17; ell(x, y, r, r * 0.55); fill(`rgba(150,120,100,${0.15 * (1 - t)})`); ell(x, y, r, r * 0.55, 0, Math.PI, TAU); ink(GOLD, 0.35 * (1 - t), 0.8); }
      const off = lerp(-360, 0, ramp(s, 0, 2.6)); for (let r = 0; r < 4; r++) for (let n = 0; n < 9 - r; n++) { const k = 0.3 + r * 0.19, x = -170 + n * (78 + r * 38) + (r % 2) * 40 + off * (0.6 + r * 0.14) + Math.sin(now * 0.8 + n + r) * 5; if (r === 3 && n === 3) continue; chariot(x, 184 + r * 19 + r * r * 1.6, k, run + n * 1.3 + r, { a: 0.65 + r * 0.12 }); }
      chariot(212 + off * 1.1, 254, 1.08, run, { king: 1 }); for (let n = 0; n < 22; n++) { const t = (now * 1.5 + RND[n + 200]) % 1; seg(400 - t * 640 + RND[n] * 300, 182 + RND[n + 150] * 70, 370 - t * 640 + RND[n] * 300, 182 + RND[n + 150] * 70, GOLD, 0.4, 0.9); }
    },
    shore({ s, now, p, B }) {
      const nt = p.night; sky(nt); dawn(cl(0.75 - nt)); if (nt > 0.6) moon(326, 36, cl((nt - 0.6) * 3), 0); hills(158, L, R, 0.9); ground(170);
      strand(now, 292, 174);
      // 左边：扬起的尘土和一排红光
      if (p.army > 0.02) { const ax = lerp(-330, -16, p.army); for (let n = 0; n < 34; n++) { const t = (now * 0.22 + RND[n]) % 1, x = ax - 30 + RND[n + 40] * 92 - RND[n + 60] * 210, y = 178 - t * 46 * RND[n + 80] - 4, r = 9 + t * 21; ell(x, y, r, r * 0.6); fill(`rgba(132,96,84,${0.2 * (1 - t)})`); ell(x, y, r, r * 0.6, 0, Math.PI, TAU); ink(RED, 0.34 * (1 - t), 0.8); } for (let r = 0; r < 3; r++) for (let n = 0; n < 5; n++) chariot(ax - n * 58 + (r % 2) * 26, 190 + r * 17, 0.34 + r * 0.08, p.army < 0.97 ? now * 8 + n : Math.sin(now) * 0.1 + n, { king: r === 2 && n === 0 ? 1 : 0 }); }
      const fr = p.fear, hush = B.hush ? 0.35 : 1; for (let n = 0; n < 11; n++) tent(116 + (n % 6) * 27 + (n > 5 ? 13 : 0), n > 5 ? 214 : 192, 0.62, 0.55);
      for (let n = 0; n < 54; n++) { const x = lerp(102 + RND[n] * 178, 178 + RND[n] * 108, fr * 0.8), y = 208 + RND[n + 77] * 46, j = Math.sin(now * (6 + (n % 3)) + n * 2) * 2.4 * fr + Math.sin(now * 0.9 + n) * 0.8 * hush; folk(x + j, y + j * 0.5, 0.9, 2.3); if (fr > 0.6 && n % 6 === 0) { const t = (now * 0.4 + n * 0.09) % 1; seg(x, y - 6 - t * 60, x, y - 14 - t * 60, LAMP, 0.7 * Math.sin(Math.PI * t), 1.1); } }
      const mx = 238, my = 200; if (B.blame) for (let n = 0; n < 9; n++) { const t = ramp(s, 0.2 + n * 0.2, 1.4 + n * 0.2), x = 128 + (n % 5) * 17, y = 212 + (n % 3) * 13; seg(x, y, lerp(x, mx - 8, t), lerp(y, my + 2, t), LAMP, 0.6, 0.9); } if (B.calm) for (let n = 0; n < 5; n++) ring(mx, my, 16 + n * 19 * ramp(s, 0.2, 2.6), GOLD, 0.75 - n * 0.13, 1.2); if (B.hush) for (let n = 0; n < 4; n++) { ell(200, 226, 112 + n * 7, 34 + n * 4); ink(GOLD, ramp(s, 0.4, 2.4) * (0.7 - n * 0.16), 1.1); } if (B.voice) voice(mx, my, 1); moses(mx, my, 0, 1.05);
      // 云柱：从前面（海边）转到后面（两营中间）
      const k = p.pillar, cx = lerp(300, 64, ease(k)), cy = 206 - Math.sin(k * Math.PI) * 30; column(cx, cy, 152, 17 + 9 * k, now, 0.35 + 0.35 * nt); if (k > 0.9) { const w = (k - 0.9) * 10, q = g.createLinearGradient(66, 0, -40, 0); q.addColorStop(0, 'rgba(3,5,12,0)'); q.addColorStop(1, `rgba(3,5,12,${0.72 * w})`); g.fillStyle = q; g.fillRect(L, -300, 66 - L, 900); column(cx, cy, 152, 26, now, 0.35 + 0.35 * nt); }
    },
    staff({ s, now, p, B }) {
      // 近景：高高举起的杖，后面是海
      const d = p.day; sky(1 - d * 0.8); dawn(d); if (d < 0.3) moon(74, 44, 1 - d * 3, 0); const o = p.open, hy = 176; g.fillStyle = '#12264a'; g.fillRect(L, hy, R - L, 500);
      for (let k = 0; k < 10; k++) { const y = hy + k * (5 + k * 0.8), gap = o * (9 + k * 9); for (const e of [-1, 1]) { g.beginPath(); const x0 = 268 + e * gap, x1 = e > 0 ? R : L; for (let q = 0; q <= 1.001; q += 0.02) { const x = lerp(x0, x1, q), lift = o * 23 * Math.exp(-Math.abs(x - x0) / 34), yy = y - lift + Math.sin(x * 0.05 + now * 1.3 + k * 1.4) * 2.6; q ? g.lineTo(x, yy) : g.moveTo(x, yy); } ink(k % 3 ? PALE : LAMP, k % 3 ? 0.4 : 0.8, k % 3 ? 0.8 : 1.2); } if (o > 0.08) { seg(268 - gap * 0.86, y + 2, 268 + gap * 0.86, y + 2, GOLD, 0.45 * o, 0.9); } } if (o > 0.1) for (const e of [-1, 1]) for (let n = 0; n < 15; n++) { const k = n / 15 * 9, x = 268 + e * o * (9 + k * 9), y = hy + k * (5 + k * 0.8) - o * 23, t = (now * 0.8 + n * 0.21) % 1; g.beginPath(); g.arc(x, y, 3.4, e > 0 ? Math.PI * 0.8 : Math.PI * 1.2, e > 0 ? Math.PI * 1.9 : Math.PI * 2.2); ink(LAMP, 0.95, 1.2); ell(x - e * t * 11, y - Math.sin(t * Math.PI) * 9 + t * 8, 1.1, 1.1); fill(`rgba(${LAMP},${1 - t})`); }
      // 岸上的石头
      path([[L, 330], [L, 226], [-40, 214], [60, 220], [98, 198], [142, 204], [168, 236], [196, 330]]); g.closePath(); fill('#1d2642'); ink(PALE, 0.95, 1.5); for (let n = 0; n < 17; n++) seg(-60 + n * 14, 224 + (n % 4) * 7, -48 + n * 14, 244 + (n % 4) * 7, PALE, 0.3, 0.8); for (let n = 0; n < 24; n++) folk(-140 + RND[n] * 290, 238 + RND[n + 31] * 34, 0.75, 2.3);
      const u = p.up; at(126, 190, lerp(0.1, 0.72, u), () => { g.beginPath(); g.moveTo(-2, 30); g.lineTo(-1.6, -92); g.bezierCurveTo(-1, -120, 27, -118, 24, -96); g.quadraticCurveTo(22, -86, 14, -90); ink('74,52,34', 1, 7.6); g.beginPath(); g.moveTo(-2, 30); g.lineTo(-1.6, -92); g.bezierCurveTo(-1, -120, 27, -118, 24, -96); g.quadraticCurveTo(22, -86, 14, -90); ink(GOLD, 1, 1.4); for (let n = 0; n < 13; n++) { g.beginPath(); g.moveTo(-4.6, 24 - n * 9); g.quadraticCurveTo(0, 20 - n * 9, 2.4, 25 - n * 9); ink(GOLD, 0.75, 0.9); } for (const y of [-20, -58]) { ell(-1.6, y, 5.2, 3); ink(GOLD, 0.95, 1.1); } }); light(118, 184, 10, GOLD, 1); for (let n = 0; n < 4; n++) ring(118, 184, 20 + n * 9, GOLD, 0.7 - n * 0.15, 1.1);
      if (u > 0.85) for (let n = 0; n < 13; n++) { const t = (now * 0.35 + n / 13) % 1, x = lerp(196, 268, t), y = lerp(112, 176, t * t) + Math.sin(n * 2) * 9 * (1 - t); seg(x, y, x + 9, y + 7, GOLD, 0.8 * Math.sin(Math.PI * t), 1.2); } if (B.voice || B.plan) voice(118, 184, 0.9);
    },
    pillar({ s, now }) {
      // 一边漆黑，一边亮着
      sky(0.9); hills(180, L, R, 0.8); ground(196); const q = g.createLinearGradient(215, 0, 95, 0); q.addColorStop(0, 'rgba(2,3,9,0)'); q.addColorStop(0.5, 'rgba(2,3,9,0.86)'); q.addColorStop(1, 'rgba(2,3,9,0.93)');
      for (let r = 0; r < 3; r++) for (let n = 0; n < 5; n++) chariot(104 - n * 62 - (r % 2) * 28, 206 + r * 18, 0.46 + r * 0.08, n + Math.sin(now * 0.7) * 0.12); g.fillStyle = q;  for (let n = 0; n < 18; n++) foe(150 - n * 17, 204 + ((n * 7) % 4) * 11, 0.32 + 0.1 * Math.sin(now * 2 + n), 2.2);
      const w = g.createRadialGradient(262, 150, 10, 262, 150, 250); w.addColorStop(0, `rgba(${FIRE},0.5)`); w.addColorStop(1, `rgba(${FIRE},0)`); g.fillStyle = w; g.fillRect(0, -130, 560, 580); for (let n = 0; n < 7; n++) tent(268 + (n % 4) * 42 + (n > 3 ? 20 : 0), 206 + (n > 3 ? 19 : 0), 0.95, 0.8); for (let n = 0; n < 40; n++) folk(246 + RND[n] * 330, 216 + RND[n + 99] * 38, 0.95, 2.5); g.fillStyle = q; g.fillRect(L, -300, 215 - L, 1000); for (let n = 0; n < 18; n++) foe(142 - n * 17, 204 + RND[n] * 40, 0.34, 2.2); column(200, 216, 226, 32, now, 0.95); for (let n = 0; n < 13; n++) { const a = -0.62 + n * 0.1, l = 86 + 20 * Math.sin(now * 1.3 + n); seg(238, 132 + n * 5, 238 + Math.cos(a) * l, 132 + n * 5 + Math.sin(a) * l, GOLD, 0.42, 1); }
    },
    sea({ s, now, p, B, half }) {
      const d = p.dawn; sky(1 - d * 0.7); dawn(d); if (d < 0.1) moon(200, 36, 1 - d * 10, 0); if (d > 0.4) { light(200, 126, 12, GOLD, (d - 0.4) * 1.6); }
      if (p.wind > 0.3) clouds((p.wind - 0.3) * 0.8); // 对岸
      g.beginPath(); g.moveTo(L, V[1]); g.quadraticCurveTo(110, V[1] - 9, 200, V[1] - 7); g.quadraticCurveTo(300, V[1] - 10, R, V[1]); g.closePath(); fill('#1a2547'); ink(PALE, 0.8, 1);
      parted(now, p.open, d, half);
      // 东风：从对岸那边迎面吹来
      if (p.wind > 0.02) for (let n = 0; n < 44; n++) { const t = (now * 0.5 + RND[n]) % 1, a = RND[n + 60] * TAU, d0 = 8 + t * t * 260, d1 = d0 * 1.16 + 6, ex = Math.cos(a) * 1.3, ey = Math.sin(a) * 0.72; g.beginPath(); g.moveTo(200 + ex * d0, V[1] - 14 + ey * d0); g.quadraticCurveTo(200 + ex * (d0 + d1) * 0.5 + 6 * Math.sin(n), V[1] - 14 + ey * (d0 + d1) * 0.5 + 5, 200 + ex * d1, V[1] - 14 + ey * d1); ink(n % 4 ? PALE : GOLD, p.wind * 0.75 * Math.sin(Math.PI * t), 0.7 + t); }
      if (B.moon) for (let n = 0; n < 9; n++) { const a = Math.PI * (1.12 + n * 0.095); ell(200 + Math.cos(a) * 150, 150 + Math.sin(a) * 124, 3.6, 3.6); ink(GOLD, 0.3 + 0.7 * ramp(s, 0.3 + n * 0.5, 0.9 + n * 0.5), 1); } // 一整夜
      // 走在海底的人：越远越小
      if (p.walk > 0.01 && p.open > 0.4) { for (let n = 89; n >= 0; n--) { const k = p.walk * 1.45 - (n / 90) * 0.95 + 0.04; if (k <= 0 || k > 0.98) continue; const [x, y, z] = spot(k, (RND[n + 100] - 0.5) * 1.25); folk(x + Math.sin(now * 2 + n) * z * 0.7, y - Math.abs(Math.sin(now * 4 + n)) * z * 1.4, 0.95, 1.1 + z * 2); } if (p.chase < 0.02) { const [x, y, z] = spot(cl(p.walk * 1.45 + 0.02, 0, 0.93), 0); moses(x, y - 3, 0, Math.max(0.35, z * 0.9)); } }
      if (p.look > 0.02) { const [x, y] = [200, V[1] + 9]; column(x, y, 118, 13, now, 1, p.look); for (let n = 0; n < 17; n++) { const a = Math.PI * (0.16 + (n / 16) * 0.68), l = 132 + 22 * Math.sin(now * 2 + n); seg(200 + Math.cos(a) * 24, V[1] - 52 + Math.sin(a) * 24, 200 + Math.cos(a) * l, V[1] - 52 + Math.sin(a) * l, FIRE, 0.4 * p.look, 1.2); } }
      // 追进来的埃及军队
      if (p.chase > 0.01) { const gone = p.drown, mess = Math.max(p.look, p.flee); for (let n = 38; n >= 0; n--) { const k = p.chase * 1.12 - (n / 39) * 0.86; if (k <= 0.01 || k > 0.8) continue; const [x, y, z] = spot(k, (RND[n + 210] - 0.5) * 1.5), j = mess * Math.sin(now * 4 + n * 2) * z * 3; if (n % 3 === 0 && z > 0.42) { at(x + j, y, p.flee * Math.sin(n) * 0.16, () => { if (p.flee > 0.5 && n % 2) g.scale(-1, 1); g.globalAlpha = 1 - gone * 0.9; chariot(0, 0, z * 0.42, now * 7 + n, { king: n === 3 ? 1 : 0, wheel: p.flee > 0.3 && n % 2 ? 0 : 1, a: 1 - gone * 0.9 }); g.globalAlpha = 1; }); } else foe(x + j, y - Math.abs(Math.sin(now * 5 + n)) * z * 1.5, 1 - gone * 0.92, 1.1 + z * 2.2); } }
      if (B.crash) { const t = ramp(s, 0.6, 3.6); for (let n = 0; n < 60; n++) { const k = cl((s - 0.9 - RND[n] * 2.4) / 1.8); if (k <= 0 || k >= 1) continue; const x = 200 + (RND[n + 70] - 0.5) * 300, y = V[1] + 14 + RND[n + 140] * 120, h = 34 + RND[n + 20] * 58, r = 2 + RND[n + 33] * 3; ell(x + (RND[n + 7] - 0.5) * 60 * k, y - Math.sin(k * Math.PI) * h, r * (1 - k * 0.6), r * (1 - k * 0.6)); ink(LAMP, 1 - k, 1.1); g.beginPath(); g.arc(x, y, 5 + k * 15, Math.PI, TAU); ink(LAMP, 0.8 * (1 - k), 1.2); } if (s > 3.6) for (let n = 0; n < 11; n++) { const x = 92 + n * 22, y = 172 + ((n * 37) % 74) + Math.sin(now + n) * 1.6; ring(x, y, 4.4, RED, 0.75 * ramp(s, 3.6, 5), 1); ring(x, y, 8, RED, 0.25 * ramp(s, 3.6, 5), 0.7); } }
    },
    wheel({ s, now, p }) {
      sky(0.4); dawn(0.18); g.fillStyle = '#173158'; g.fillRect(L, -300, R - L, 440); for (let n = 0; n < 26; n++) { g.beginPath(); for (let x = L; x <= R; x += 14) { const y = -60 + n * 7.6 + Math.sin(x * 0.03 + now * 1.2 + n * 0.8) * 3.4; x === L ? g.moveTo(x, y) : g.lineTo(x, y); } ink(n % 4 ? PALE : LAMP, n % 4 ? 0.28 : 0.6, n % 4 ? 0.7 : 1.1); } // 后面整面水墙
      g.fillStyle = '#33303e'; g.fillRect(L, 138, R - L, 500); seg(L, 138, R, 138, LAMP, 0.9, 1.4); for (let n = 0; n < 40; n++) { g.beginPath(); g.arc(L + n * 32, 139, 5, Math.PI, TAU); ink(LAMP, 0.75, 1); } for (let n = 1; n < 15; n++) { g.beginPath(); for (let x = L; x <= R; x += 16) { const y = 138 + n * 11 + Math.sin(x * 0.026 + n * 1.9) * 3; x === L ? g.moveTo(x, y) : g.lineTo(x, y); } ink(GOLD, 0.27, 0.8); }
      const t = ramp(s, 1, 3.6), tilt = t * 0.16; for (const d of [0, 15]) { g.beginPath(); g.moveTo(L, 226 + d); for (let x = L; x < 120; x += 10) g.lineTo(x, 226 + d + Math.sin(x * 0.05) * 1.6); ink('20,18,28', 1, 5); }
      at(182, 214, tilt * -1, () => { g.scale(2.1, 2.1); at(0, t * 6, 0, () => chariot(24, 0, 1, s < 1.2 ? now * 7 : Math.sin(now * 5) * 0.5, { wheel: 0, king: 0 })); });
      const wx = lerp(124, 52, t) - 0, wy = lerp(192, 218, ramp(s, 1.2, 2.4)); at(wx, wy, 0, () => { g.scale(1, lerp(1, 0.42, ramp(s, 2.6, 4))); spokes(0, 0, 25, -t * 5, GOLD, 1); }); for (let n = 0; n < 13; n++) { const k = cl((s - 1.1 - n * 0.05) / 1.2); if (k > 0 && k < 1) { ell(118 + (RND[n] - 0.5) * 100 * k, 206 - Math.sin(k * Math.PI) * 44 * RND[n + 9], 2.6, 1.8); fill('rgba(120,100,90,0.95)'); } } if (s > 3) for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(330 + n * 11, 168 - n * 6, 6 + n * 3, -0.8, 0.8); ink(LAMP, 0.6 * ramp(s, 3, 4), 1); }
    },
    cross({ s, now }) {
      // 侧面看：两道水墙中间，一长队人往对岸走
      sky(0.35); dawn(0.75); const top = 92; ell(372, 122, 14, 14); light(372, 120, 12, GOLD, 0.9);
      const wall = (y0, y1, a, seed) => { const e = []; for (let x = L; x <= R; x += 8) e.push([x, y0 + Math.sin(x * 0.03 + now * 1.2 + seed) * 4]); path([...e, [R, y1], [L, y1]]); g.closePath(); g.globalAlpha = a; const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, '#3b6a94'); q.addColorStop(1, '#173158'); fill(q); for (let n = 1; n < 13; n++) { path(e.map(([x, y]) => [x, y + ((y1 - y0) / 13) * n + Math.sin(x * 0.05 + n * 2 - now) * 2])); ink(n % 3 ? PALE : LAMP, n % 3 ? 0.3 : 0.6, n % 3 ? 0.7 : 1); } for (let n = 0; n < 90; n++) { const x = L + n * 14; g.beginPath(); g.moveTo(x, y0 + 6); g.quadraticCurveTo(x + 5 * Math.sin(n + now), (y0 + y1) / 2, x + 2, y1); ink(LAMP, 0.16, 0.8); } path(e); ink(LAMP, 1, 1.8); for (let n = 0; n < e.length; n += 3) { const [x, y] = e[n]; for (let m = 0; m < 3; m++) { g.beginPath(); g.arc(x - m * 5, y + 1, 4.6 - m, Math.PI, TAU); ink(LAMP, 0.95 - m * 0.25, 1.1); } } g.globalAlpha = 1; };
      wall(top, 196, 1, 0); g.fillStyle = '#5a4a44'; g.fillRect(L, 196, R - L, 60); for (let n = 0; n < 7; n++) { g.beginPath(); for (let x = L; x <= R; x += 16) { const y = 198 + n * 7 + Math.sin(x * 0.03 + n * 2) * 2; x === L ? g.moveTo(x, y) : g.lineTo(x, y); } ink(GOLD, 0.4, 0.8); }
      const adv = ramp(s, 0, 6) * 90; for (let n = 0; n < 88; n++) { const x = -470 + n * 9.6 + adv + RND[n] * 6, y = 210 + ((n * 7) % 5) * 5.5; if (x > 330) continue; folk(x, y - Math.abs(Math.sin(now * 4 + n)) * 2, 1, 2.6 + (n % 5 === 0 ? 0.9 : 0)); if (n % 9 === 0) bale(x - 6, y + 4, 9, 7, 0.9); } moses(332 + adv * 0.12, 210, 0.25, 1.15); wall(244, 420, 0.93, 3);
    },
    after({ s, now, p }) {
      const k = p.sun; sky(0.25); dawn(0.6 + 0.4 * k); const sy = lerp(168, 92, k); light(338, sy, 16, GOLD, 1); ell(338, sy, 17, 17); fill('#f5d890'); for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU + now * 0.03; seg(338 + Math.cos(a) * 24, sy + Math.sin(a) * 24, 338 + Math.cos(a) * (n % 2 ? 36 : 52), sy + Math.sin(a) * (n % 2 ? 36 : 52), GOLD, 0.8, 1.1); }
      water(0, 9, 0.02, 176); for (let n = 0; n < 18; n++) { const w = 7 + RND[n] * 13; seg(40 + RND[n + 9] * 190 - w, 184 + n * 5, 40 + RND[n + 9] * 190 + w, 184 + n * 5, GOLD, 0.45 * (0.6 + 0.4 * Math.sin(now * 1.6 + n * 1.9)), 1.1); } // 晨光落在水上
      // 漂到岸边的车轮、盾、灭了的光
      for (const [x, y, r, q] of [[150, 210, 12, 0.3], [44, 226, 10, 0.5], [196, 234, 11, 0.38], [-60, 214, 11, 0.4]]) at(x, y + Math.sin(now * 1.1 + x) * 1.6, 0.1, () => { g.scale(1, q); spokes(0, 0, r, x, GOLD, 0.95); }); for (let n = 0; n < 12; n++) { const x = -30 + n * 21, y = 200 + ((n * 31) % 52) + Math.sin(now + n) * 1.4; ring(x, y, 4, RED, 0.7, 1); ring(x, y, 7.4, RED, 0.22, 0.7); }
      path([[R, 700], [R, 168], [350, 176], [290, 190], [246, 216], [222, 252], [214, 700]]); g.closePath(); fill('#3a3444'); ink(GOLD, 1, 1.6); for (let n = 1; n < 12; n++) { path([[R, 168 + n * 8], [352 + n, 176 + n * 8], [294 + n * 2, 190 + n * 8], [252 + n * 2, 216 + n * 8], [229 + n * 2, 252 + n * 8]]); ink(GOLD, 0.24, 0.7); }
      for (let n = 0; n < 66; n++) { const x = 262 + RND[n] * 310, y = 208 + RND[n + 88] * 46; if (Math.hypot(x - 296, y - 206) < 13) continue; folk(x, y + (p.trust > 0.5 ? 2 : 0), 1, 2.6); } moses(296, 204, 0.1, 1.35); if (p.trust > 0.02) { for (let n = 0; n < 5; n++) ring(296, 204, 18 + n * 11, GOLD, p.trust * (0.8 - n * 0.14), 1.2); for (let n = 0; n < 26; n++) { const t = (now * 0.24 + RND[n]) % 1, x = 262 + RND[n + 40] * 260; seg(x, 208 - t * 96, x, 200 - t * 96, LAMP, p.trust * 0.7 * Math.sin(Math.PI * t), 1.2); } }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
