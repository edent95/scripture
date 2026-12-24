// 《卡拉玛经》全经的画面。前半是镇上的人来问，后半是一问一答：画人用光，画道理只用经文自己说的事。
// 从头到尾同一套说法：佛 = 带光芒的金光（不画样子）；卡拉玛人、「一个人」= 蓝白光；比丘 = 淡金小点；
// 各家沙门、婆罗门 = 紫、橙、青、绿四种颜色；贪心、怨恨、愚痴和它们带来的害处 = 红；不贪、不怨恨、好处 = 金。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, ramp, seeded, makeFilm } from './kit.js';

const RED = '226,104,80', VIO = '190,150,232', ORA = '244,164,96', TEAL = '112,208,200', GRN = '170,212,124', DARK = '#17233f', DISC = '#101a34';
export const BEATS = [
  { at: '来到一个叫凯萨穆塔的镇子', set: 'town', dur: 6.5, p: { come: 1 } },
  { at: '他们听到消息', set: 'town', dur: 6.5, p: { come: 1, news: 1 } },
  { at: '于是他们去到世尊那里', set: 'gather', dur: 7.5, p: { sit: 1 } },
  { at: '他们说，镇上来过一些沙门', set: 'preach', dur: 6, p: { one: 1 } },
  { at: '后来又有另一些沙门', set: 'preach', dur: 6, p: { one: 1, two: 1 } },
  { at: '到底谁说的是真话', set: 'preach', dur: 6.5, p: { one: 1, two: 1, pull: 1 } },
  { at: '你们犹豫是应该的', set: 'preach', dur: 6.5, p: { one: 1, two: 1, pull: 0, calm: 1 } },
  { at: '前四样说的是话从哪里来', set: 'heard', dur: 8, p: {} },
  { at: '中间四样', set: 'thought', dur: 8, p: {} },
  { at: '最后两样', set: 'speaker', dur: 7, p: {} },
  { at: '那要看什么', set: 'road', dur: 7.5, p: { bad: 1 } },
  { at: '一个人心里生起贪心', set: 'heart', dur: 6.5, p: { red: 1 } },
  { at: '世尊说，心被贪心占满的人', set: 'deeds', dur: 7.5, p: { bad: 1 } },
  { at: '这会让他长久地受害', set: 'deeds', dur: 6.5, p: { bad: 1, back: 1 } },
  { at: '世尊又问怨恨', set: 'three', dur: 7, p: { up: 1 } },
  { at: '世尊再问，这三样', set: 'see', dur: 7, p: { look: 1 } },
  { at: '刚才叫他们不要凭那十样', set: 'see', dur: 6.5, p: { look: 1, down: 1 } },
  { at: '他把那十样又说了一遍', set: 'road', dur: 7, p: { good: 1 } },
  { at: '一个人心里起了不贪的念头', set: 'heart', dur: 6.5, p: { red: 0, gold: 1 }, was: { red: 1 } },
  { at: '心没有被贪心占满的人', set: 'deeds', dur: 7, p: { good: 1 } },
  { at: '不怨恨、不愚痴，也这样问过', set: 'three', dur: 6.5, p: { up: 0, good: 1 }, was: { up: 1 } },
  { at: '让它向一个方向铺开', set: 'spread', dur: 6.5, p: { one: 1 } },
  { at: '然后是第二个', set: 'spread', dur: 7.5, p: { one: 1, all: 1 } },
  { at: '不只是慈爱', set: 'spread', dur: 7, p: { one: 1, all: 1, four: 1 } },
  { at: '如果真有另一个世界', set: 'world', dur: 7.5, p: { sky: 1 } },
  { at: '如果没有另一个世界', set: 'world', dur: 7, p: { sky: 0, here: 1 } },
  { at: '痛苦又怎么会碰到我呢', set: 'fall', dur: 7, p: { back: 1 } },
  { at: '从两方面看都是干净的', set: 'fall', dur: 7, p: { back: 0, both: 1 } },
  { at: '他们把这四种安心', set: 'fours', dur: 7.5, p: {} },
  { at: '太好了，尊者', set: 'gather', dur: 7.5, p: { sit: 1, take: 1 } },
];
const START = {
  town: { come: 0, news: 0 }, gather: { sit: 0, take: 0 }, preach: { one: 0, two: 0, pull: 0, calm: 0 }, heard: { a: 0 }, thought: { a: 0 }, speaker: { a: 0 },
  road: { bad: 0, good: 0 }, heart: { red: 0, gold: 0 }, deeds: { bad: 0, back: 0, good: 0 }, three: { up: 0, good: 0 }, see: { look: 0, down: 0 },
  spread: { one: 0, all: 0, four: 0 }, world: { sky: 0, here: 0 }, fall: { back: 0, both: 0 }, fours: { a: 0 },
};

/** 坐下来的卡拉玛人：[x, y, 半径, 第几群]，五群人，各有各的问候 */
const FOLK = (() => { const r = seeded(61), out = []; for (let n = 0; n < 5; n++) for (let t = 0, m = 0; t < 400 && m < 7; t++) { const x = 194 + n * 46 + (r() - 0.5) * 34, y = 186 + r() * 60; if (out.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.3) > 15)) { out.push([x, y, lerp(1.9, 3, (y - 186) / 60), n]); m++; } } return out.sort((a, b) => a[1] - b[1]); })();
/** 两边更远处也坐着人：左边是比丘，右边是后来的镇民 */
const MONKS = (() => { const r = seeded(29); return Array.from({ length: 100 }, () => { const y = 184 + r() * 64; return [78 - r() ** 1.3 * 420, y, lerp(1.1, 2, (y - 184) / 64), r()]; }).sort((a, b) => a[1] - b[1]); })();
/** 听各家说话的人，排成松松的两排 */
const CROWD = (() => { const r = seeded(83), out = []; for (let n = 0; n < 43; n++) { const row = n % 2; out.push([-220 + n * 20 + (r() - 0.5) * 9, 214 + row * 19 + (r() - 0.5) * 8, 2.6 + row * 0.5, r()]); } return out; })();
/** 世界里的生命：[x, y, 半径, 随机数]，四方、上、下都有 */
const LIVES = (() => { const r = seeded(47), out = []; for (let t = 0; t < 4000 && out.length < 190; t++) { const x = L + r() * (R - L), y = -70 + r() * 350; if (Math.hypot(x - 200, y - 150) > 34 && out.every(([a, b]) => Math.hypot(a - x, b - y) > 17)) out.push([x, y, 1.2 + r() * 1.7, r()]); } return out; })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, palm, path, ring, seg, shout, sky } = K;
  const ground = (y) => { g.fillStyle = '#111a33'; g.fillRect(L, y, R - L, 500); seg(L, y, R, y, PALE, 0.7, 1.1); for (let n = 1; n < 6; n++) seg(L, y + n * n * 2.6, R, y + n * n * 2.6, PALE, 0.2 - n * 0.025, 0.6); };
  const glow = (x, y, rx, ry, c, a) => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  const dash = (f, d = [3, 4]) => { g.save(); g.setLineDash(d); f(); g.setLineDash([]); g.restore(); };
  const dim = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  /** 佛：金光加一圈光芒 */
  const buddha = (x, y, now, k = 1, a = 1) => dim(a, () => { glow(x, y, 80 * k, 70 * k, GOLD, 0.24); for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU + now * 0.03, q = (n % 2 ? 25 : 32) * k; seg(x + Math.cos(t) * 18 * k, y + Math.sin(t) * 18 * k, x + Math.cos(t) * q, y + Math.sin(t) * q, GOLD, 0.7, 0.9); } ring(x, y, 14 * k, GOLD, 0.85, 1.1); light(x, y, 6.6 * k * (1 + 0.05 * Math.sin(now * 2.2)), GOLD, 1); });
  /** 一间草顶的屋子，底边中点在原点。lit 窗里的灯 */
  const hut = (x, y, w, h, lit, now, n = 0) => at(x, y, 0, () => {
    const e = h * 0.52; g.beginPath(); g.rect(-w / 2, -e, w, e); fill(DARK); ink(PALE, 0.75, 1); for (let q = 1; q < 4; q++) seg(-w / 2 + 2, -e + (e * q) / 4, w / 2 - 2, -e + (e * q) / 4, PALE, 0.18, 0.5);
    g.beginPath(); g.moveTo(-w * 0.64, -e + 3); g.quadraticCurveTo(-w * 0.42, -h * 1.02, 0, -h); g.quadraticCurveTo(w * 0.42, -h * 1.02, w * 0.64, -e + 3); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.9, 1.2);
    for (let q = -5; q <= 5; q++) { g.beginPath(); g.moveTo(q * w * 0.05, -h + Math.abs(q) * 0.5); g.quadraticCurveTo(q * w * 0.1, -h * 0.8, q * w * 0.118, -e + 2); ink(PALE, 0.32, 0.6); }
    const c = `rgba(255,214,140,${lit * (0.88 + 0.12 * Math.sin(now * 1.7 + n))})`; for (const [rx, ry, rw, rh] of [[-w * 0.1, -e * 0.74, w * 0.2, e * 0.74], [w * 0.24, -e * 0.7, w * 0.13, e * 0.3]]) { g.beginPath(); g.rect(rx, ry, rw, rh); fill('#0a1022'); g.beginPath(); g.rect(rx, ry, rw, rh); fill(c); ink(GOLD, 0.6 + 0.3 * lit, 0.8); }
    if (lit > 0.02) glow(0, -e * 0.4, w * 0.9, e, GOLD, 0.28 * lit);
  });
  /** 一条光带动的线：q 画到多少 */
  const part = (pts, q) => { const n = q * (pts.length - 1), out = pts.slice(0, Math.floor(n) + 1), m = Math.floor(n); if (m < pts.length - 1) out.push([lerp(pts[m][0], pts[m + 1][0], n - m), lerp(pts[m][1], pts[m + 1][1], n - m)]); return out; };
  const curve = (x0, y0, cx, cy, x1, y1, n = 30) => Array.from({ length: n + 1 }, (_, m) => { const t = m / n, u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; });

  /** 贪心：从 (x, y) 长出一根根带钩的藤 */
  const hooks = (x, y, r, a, now) => { if (a <= 0.01) return; glow(x, y, r, r, RED, 0.5 * a); for (let n = 0; n < 11; n++) { const t = (n / 11) * TAU + 0.2, len = r * (n % 2 ? 0.92 : 0.74) * a, pts = []; for (let m = 0; m <= 14; m++) { const q = m / 14, w = t + Math.sin(q * 4 + now * 1.1 + n) * 0.16 * q; pts.push([x + Math.cos(w) * len * q, y + Math.sin(w) * len * q]); } path(pts); ink(RED, 0.95, 1.6); const [ex, ey] = pts.at(-1), z = r * 0.09; g.beginPath(); g.arc(ex + Math.cos(t + 1.57) * z, ey + Math.sin(t + 1.57) * z, z, t - 1.57, t + 2.2); ink(RED, 0.95 * a, 1.5); } };
  /** 怨恨：尖刺 */
  const spikes = (x, y, r, a, now) => { if (a <= 0.01) return; glow(x, y, r, r, RED, 0.5 * a); for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU, q = r * a * ((n % 2 ? 0.66 : 0.95) + 0.05 * Math.sin(now * 6 + n * 1.7)); path([[x + Math.cos(t - 0.13) * r * 0.24, y + Math.sin(t - 0.13) * r * 0.24], [x + Math.cos(t) * q, y + Math.sin(t) * q], [x + Math.cos(t + 0.13) * r * 0.24, y + Math.sin(t + 0.13) * r * 0.24]]); fill(`rgba(${RED},0.55)`); ink('255,130,104', 0.95 * a, 1); } };
  /** 愚痴：一团团暗红的雾，盖住里面的光 */
  const fog = (x, y, r, a, now) => { if (a <= 0.01) return; g.save(); ell(x, y, r, r); g.clip(); for (let n = 0; n < 9; n++) { const t = n * 2.4, q = r * 0.52 * Math.sqrt(n / 9) * 1.4, X = x + Math.cos(t) * q + Math.sin(now * 0.5 + n) * 4, Y = y + Math.sin(t) * q; dim(a * 0.8, () => { ell(X, Y, r * 0.44, r * 0.3); fill('#41303f'); for (let m = 0; m < 3; m++) { ell(X, Y + m * 2, r * 0.44 * (1 - m * 0.24), r * 0.3 * (1 - m * 0.24), 0, 2.9, 6.3); ink('214,132,120', 0.75 - m * 0.18, 0.9); } }); } g.restore(); };

  /** 一盏点着的陶油灯，(x, y) 是灯碗的边 */
  const oilLamp = (x, y, k, a, now) => dim(a, () => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-20, 0); g.quadraticCurveTo(-15, 14, -6, 15); g.lineTo(7, 15); g.quadraticCurveTo(17, 13, 26, -3); g.quadraticCurveTo(4, 5, -20, 0); g.closePath(); fill('#5a4030'); ink(GOLD, 1, 1.4); const w = Math.sin(now * 3) * 1.4; glow(21, -15, 26, 26, GOLD, 0.7); g.beginPath(); g.moveTo(21, -2); g.bezierCurveTo(11, -9, 19, -18, 21 + w, -28); g.bezierCurveTo(24, -18, 31, -9, 21, -2); g.closePath(); fill('rgba(255,214,130,1)'); }));

  // ── 十样：每样一个圆，用一根线牵着中间的人；线搭上去，最后松开 ──
  const items = {
    // 口口相传：一个传一个
    mouth(now) { const P = [[-37, 16], [-19, -8], [0, 14], [19, -10], [37, 10]]; P.forEach(([x, y], n) => { if (n) { const [a, b] = P[n - 1]; path(curve(a, b, (a + x) / 2, Math.min(b, y) - 20, x, y)); ink(ORA, 0.8, 1.2); } light(x, y, 3, LAMP, 0.95); }); const t = (now * 0.7) % 4, n = Math.floor(t), [a, b] = P[n], [x, y] = P[n + 1], c = curve(a, b, (a + x) / 2, Math.min(b, y) - 20, x, y); const [X, Y] = c[Math.floor((t - n) * 30)]; ell(X, Y, 2.6, 2.6); fill(`rgba(${ORA},1)`); },
    // 一代代：上面的早已不在（只剩一圈），一层层往下传
    ages(now) { const Y = [-34, -13, 9, 31]; for (let n = 0; n < 3; n++) for (let m = -n; m <= n + 0.1; m += 2) for (const d of [-1, 1]) seg(m * 10, Y[n] + 4, (m + d) * 10, Y[n + 1] - 4, ORA, 0.8, 1.1); for (let n = 0; n < 4; n++) for (let m = -n; m <= n + 0.1; m += 2) { if (n < 2) ring(m * 10, Y[n], 4, PALE, 0.95, 1.4); else light(m * 10, Y[n], n === 2 ? 2.4 : 3.2, LAMP, n === 2 ? 0.6 : 1); } },
    // 大家都这么说：一群人发出同一个声音
    all(now) { const r = seeded(9); for (let n = 0; n < 21; n++) { const row = n % 3, x = -39 + (n % 7) * 13 + (row === 1 ? 5 : 0) + (r() - 0.5) * 3, y = -14 + row * 20, X = x * (row === 0 ? 0.86 : row === 2 ? 0.82 : 1); light(X, y, 2, LAMP, 0.95); for (let m = 0; m < 2; m++) { g.beginPath(); g.arc(X, y, 5 + m * 3 + Math.sin(now * 2.4) * 0.8, -2.2, -0.94); ink(ORA, 0.95 - m * 0.3, 1.1); } } },
    // 和经典相合：上面一句一句背下来的，下面新说的，节拍一样
    text(now) { const W = [[-34, 12], [-18, 8], [-6, 17], [15, 8], [27, 9]]; for (let k = 0; k < 3; k++) W.forEach(([x, w]) => seg(x, -30 + k * 11, x + w, -30 + k * 11, PALE, 0.9, 2.4)); W.forEach(([x, w]) => seg(x, 24, x + w, 24, ORA, 1, 3)); dash(() => { for (const [x, w] of W) { seg(x, -2, x, 18, PALE, 0.7, 0.8); seg(x + w, -2, x + w, 18, PALE, 0.7, 0.8); } }, [2, 2.5]); const t = (now * 0.35) % 1, X = lerp(-34, 36, t); ell(X, 32, 1.8, 1.8); fill(`rgba(${ORA},0.9)`); },
    // 推理讲得通：一环扣一环
    chain(now) { for (let n = 0; n < 5; n++) { const x = -32 + n * 16, y = Math.sin(n * 0.9 + now * 0.8) * 3; ell(x, y, 11.5, n % 2 ? 5 : 8.5); ink(n % 2 ? ORA : LAMP, 1, 2.2); } },
    // 照道理推得出来：前几步在，后面的是推出来的
    infer(now) { for (let n = 0; n < 5; n++) { const x = -36 + n * 15, y = 26 - n * 13; if (n < 3) { path([[x, y + 13], [x, y], [x + 15, y]]); ink(LAMP, 1, 2); } else dash(() => { path([[x, y + 13], [x, y], [x + 15, y]]); ink(ORA, 1, 1.8); }, [3, 3]); } ring(40, -33, 4 + Math.sin(now * 2) * 0.7, ORA, 1, 1.4); },
    // 琢磨它的理由：在心里转来转去
    mull(now) { const pts = []; for (let q = 0; q < 17; q += 0.15) { const r = 5 + q * 1.95; pts.push([Math.cos(q + now * 0.5) * r, Math.sin(q + now * 0.5) * r * 0.86]); } path(pts); ink(ORA, 0.95, 1.5); light(0, 0, 4, LAMP, 1); const q = 16 - ((now * 1.6) % 14), [x, y] = pts[Math.floor(q / 0.15)]; ell(x, y, 2.4, 2.4); fill(`rgba(255,226,158,1)`); },
    // 和早已认可的看法一致：两只一样大的陶碗叠在一起
    same(now) { const bowl = (y, c) => { g.beginPath(); g.moveTo(-31, y); g.bezierCurveTo(-28, y + 19, -14, y + 25, -9, y + 26); g.lineTo(9, y + 26); g.bezierCurveTo(14, y + 25, 28, y + 19, 31, y); g.closePath(); fill(DARK); ink(c, 1, 1.9); ell(0, y, 31, 7); fill('#0a1022'); ink(c, 1, 1.9); g.beginPath(); g.moveTo(-26, y + 11); g.quadraticCurveTo(0, y + 20, 26, y + 11); ink(c, 0.55, 1); }; bowl(5, LAMP); g.save(); g.beginPath(); g.rect(-60, -60, 120, 65); g.ellipse(0, 5, 31, 7, 0, 0, Math.PI); g.clip(); bowl(-13 - 5 * (0.5 + 0.5 * Math.sin(now * 0.9)), ORA); g.restore(); g.beginPath(); g.ellipse(0, 5, 31, 7, 0, 0, Math.PI); ink(LAMP, 1, 1.9); },
    // 看起来靠得住：一点光坐在高高的座上，光芒撑得很大
    grand(now) { glow(0, -18, 56, 46, VIO, 0.6); for (let n = 0; n < 17; n++) { const t = Math.PI * (0.94 + (n / 16) * 1.12), q = (n % 2 ? 30 : 38) + Math.sin(now * 1.5 + n) * 1.2; seg(Math.cos(t) * 17, -18 + Math.sin(t) * 17, Math.cos(t) * q, -18 + Math.sin(t) * q, VIO, 0.85, 1.3); } light(0, -18, 8.5, VIO, 1); for (const [w, y, h] of [[17, -4, 7], [23, 3, 15], [31, 18, 9], [40, 27, 9]]) { g.beginPath(); g.rect(-w, y, w * 2, h); fill('#22304f'); ink(VIO, 0.95, 1.2); } for (let n = -2; n <= 2; n++) seg(n * 9, 5, n * 9, 16, VIO, 0.5, 0.9); for (let n = -3; n <= 3; n++) light(n * 13, 53 - Math.abs(n) * 3, 2.6, LAMP, 0.95); },
    // 是我们的老师：坐在上面，学生的线都连着他
    master(now) {
      seg(-58, 30, 58, 30, PALE, 0.7, 1); path([[-46, 8], [-18, 8], [-14, 30], [-50, 30]]); g.closePath(); fill('#22304f'); ink(PALE, 0.95, 1.3); for (const y of [15, 22]) seg(-46, y, -18, y, PALE, 0.45, 0.7);
      glow(-32, -8, 30, 30, TEAL, 0.45); light(-32, -8, 6.4, TEAL, 1);
      [[6, 24], [21, 24], [36, 24], [51, 23]].forEach(([x, y], k) => { for (let n = 0; n < 5; n++) { const t = (now * 0.22 + n / 5 + k * 0.07) % 1; ell(lerp(-24, x, t), lerp(-8, y - 6, t) - Math.sin(Math.PI * t) * (6 + k * 4), 1.6, 1.6); fill(`rgba(${TEAL},${0.95 * Math.sin(Math.PI * t)})`); } }); // 话一点点飘到学生那里
      for (const [x, y] of [[6, 24], [21, 24], [36, 24], [51, 23], [2, 40], [17, 41], [32, 41], [46, 39]]) light(x, y, 3, LAMP, 0.95);
    },
  };
  /** list: [母题, x, y]；每样圆亮起来，线牵到 (cx, cy) 的人；最后线都松开 */
  const table = (list, rad, cx, cy) => ({ s: s0, now }) => {
    const s = s0, gap = list.length < 3 ? 1.9 : 0.8;
    sky(0.85); hills(292, L, R, 0.5); const off = ramp(s, 1.2 + list.length * 0.95, 2.9 + list.length * 0.95);
    list.forEach(([kind, x, y], n) => {
      const a = ramp(s, 0.1 + n * gap, 0.9 + n * gap), d = Math.hypot(cx - x, cy - y), ux = (cx - x) / d, uy = (cy - y) / d, x0 = x + ux * rad, y0 = y + uy * rad, len = d - rad - 13;
      const q = ramp(s, 0.6 + n * gap, 1.4 + n * gap), pts = []; for (let m = 0; m <= 16; m++) { const t = (m / 16) * q * lerp(1, 0.62, off); pts.push([x0 + ux * len * t, y0 + uy * len * t + off * t * t * 40 + Math.sin(t * 8 + now * 2 + n) * 1.2]); } if (q > 0.02) { path(pts); ink(ORA, lerp(0.95, 0.55, off), 1.7); }
      dim(lerp(0.25, 1, a), () => { ell(x, y, rad, rad); fill(DISC); ring(x, y, rad, PALE, 0.9, 1.4); ring(x, y, rad - 3.5, PALE, 0.3, 0.6); at(x, y, 0, () => { const z = rad / (rad > 60 ? 66 : 50); g.scale(z, z); items[kind](now); }); });
    });
    const w = (1 - off) * 2.6; light(cx + Math.sin(now * 2.1) * w, cy + Math.cos(now * 1.7) * w, lerp(4.4, 6, off), LAMP, 1); ring(cx, cy, 12, LAMP, 0.6 + 0.35 * off, 1.2); if (off > 0.02) for (let n = 0; n < 2; n++) ring(cx, cy, 17 + n * 5 + Math.sin(now * 1.4 + n), LAMP, off * (0.55 - n * 0.2), 0.9);
  };

  // ── 做出来的事：五样，原点在圆心，bad 0–1 ──
  const deed = [
    // 杀害生命：三个生命，一个被打灭，只剩一圈
    (b, now) => { light(-17, 9, 4, GRN, 1); light(17, 11, 4, GRN, 1); light(0, -10, 5.4, GRN, 1 - b); if (b > 0.02) { ring(0, -10, 6, PALE, b, 1.6); path([[-26, -31], [-9, -20], [-13, -14], [6, -4]]); ink(RED, b, 2.2); for (let n = 0; n < 7; n++) { const t = (n / 7) * TAU + 0.3; seg(Math.cos(t) * 10, -10 + Math.sin(t) * 10, Math.cos(t) * 15, -10 + Math.sin(t) * 15, RED, b, 1.1); } } },
    // 拿别人的东西：罐子被钩走，原地只剩虚线
    (b, now) => { light(-19, 6, 4.4, LAMP, 1); if (b > 0.02) dash(() => { g.beginPath(); g.rect(-7, -5, 14, 21); ink(PALE, 0.85 * b, 1); }, [2, 3]); jar(lerp(0, 21, b), lerp(16, 4, b), 23, 1); if (b > 0.02) { path(curve(36, -32, 12, -34, 20, -19)); ink(RED, b, 2.2); g.beginPath(); g.arc(23, -17, 5, 0.6, 4); ink(RED, b, 2.2); } },
    // 别人的妻子：一圈里的两点光，圈被扯断，一点被拉出去
    (b, now) => { const x = lerp(6, 23, b), y = lerp(-6, -9, b); g.beginPath(); g.arc(-3, 4, 20, -0.15 + b * 0.35, TAU - 0.15 - b * 0.95); ink(LAMP, 0.95, 1.5); light(-10, 11, 5, LAMP, 1); light(x, y, lerp(3.3, 4.2, b), '236,196,216', 1); if (b > 0.02) { path(curve(38, -28, 34, -16, x + 4, y - 3)); ink(RED, b, 2.2); } },
    // 假话：心里是直的一条，说出来是弯的
    (b, now) => { light(-25, 0, 4.4, LAMP, 1); dash(() => seg(-17, 9, 30, 9, GOLD, 0.95 * Math.max(0.35, b), 1.3), [3, 3]); const pts = []; for (let x = 0; x <= 48; x += 1.5) pts.push([-17 + x, -7 + (Math.abs(((x * 0.13 + now * 0.4) % 2) - 1) - 0.5) * 24 * b]); path(pts); ink(b > 0.4 ? RED : GOLD, 1, 2); },
    // 怂恿别人：红从一点传到旁边几点
    (b, now) => { [[-24, 0], [6, -17], [20, 3], [2, 19]].forEach(([x, y], n) => { if (n) { const q = curve(-24, 0, (x - 24) / 2, y - 8, x, y); if (b > 0.02) { path(part(q, b)); ink(RED, 0.95 * b, 1.7); } } light(x, y, 4.4, LAMP, 1 - b); light(x, y, 4.4, RED, b); }); },
  ];
  const SPOT = [[58, 74], [342, 74], [52, 186], [348, 186], [200, 220]];

  const town = [[196, 40, 46, 0], [246, 48, 60, 1], [302, 44, 50, 2], [352, 50, 58, 3], [408, 42, 48, 4], [462, 50, 60, 5], [520, 44, 52, 6], [580, 48, 58, 7], [640, 42, 46, 8], [700, 48, 58, 9], [760, 44, 50, 10]];
  const farTown = (x, y, now, k = 0.5) => at(x, y, 0, () => { g.scale(k, k); for (const [q, w, h, n] of town.slice(0, 6)) hut(q - 320, 0, w, h, 0.9, now, n); palm(-150, 0, 54); palm(170, 0, 62); });

  return {
    // 镇子：左边一条路，一大群比丘跟着金光走过来；消息从一家传到一家
    town({ s, now, p }) {
      sky(1); hills(196, L, R, 0.9); ground(198);
      palm(166, 200, 58); palm(388, 200, 66, 0.8); palm(552, 200, 60); palm(-120, 200, 50, 0.6); palm(-260, 200, 60, 0.6);
      town.forEach(([x, w, h, n]) => hut(x, 204 + (n % 2) * 6, w, h, Math.max(0.25, ramp(p.news * 5, n * 0.7, n * 0.7 + 1)), now, n));
      // 路
      path([[L, 226], [R, 226], [R, 262], [L, 262]]); g.closePath(); fill('#1a2543'); seg(L, 226, R, 226, PALE, 0.55, 0.9); seg(L, 262, R, 262, PALE, 0.55, 0.9); for (let n = 0; n < 62; n++) seg(L + n * 20, 233 + (n * 7) % 24, L + n * 20 + 8, 233 + (n * 7) % 24, PALE, 0.25, 0.7);
      const X = lerp(-20, 146, p.come), walk = 1 - ramp(s, 3, 3.6) * (p.come > 0.99 ? 1 : 0);
      for (let n = 0; n < 46; n++) { const row = n % 3, x = X - 34 - Math.floor(n / 3) * 19 - ((n * 37) % 11), y = 236 + row * 9; if (x > L) light(x, y - Math.abs(Math.sin(now * 3 + n)) * 1.4 * walk, 2.5, '236,214,164', 0.95); }
      buddha(X, 238, now, 0.95);
      // 消息：门口的人，一家告诉一家
      if (p.news > 0.01) { const tell = p.news * 5; town.forEach(([x, , , n]) => { const a = ramp(tell, n * 0.7, n * 0.7 + 0.8), y = 214; light(x - 14, y, 3.4, LAMP, a); light(x + 12, y + 3, 3, LAMP, a); if (n < 10) { const nx = town[n + 1][0] - 14; path(part(curve(x + 12, y - 2, (x + nx) / 2, y - 22, nx, y - 3), ramp(tell, n * 0.7 + 0.4, n * 0.7 + 1.1))); ink(LAMP, 0.95, 1.3); } const t = (now * 0.5 + n * 0.21) % 1; ring(x - 14, y, 5 + t * 14, LAMP, a * 0.6 * (1 - t), 1); }); }
    },

    // 镇外空地：金光在左，五群人一群一群来，坐在一旁
    gather({ s, now, p }) {
      sky(1); hills(172, L, R, 0.9); farTown(318, 174, now, 0.42); palm(54, 176, 64); palm(-110, 176, 54, 0.6); palm(560, 176, 60, 0.6); ground(174);
      const T = p.take, take = (x) => cl((T * 1.4 - (x - 110) / 420) * 3);
      if (T > 0.01) glow(220, 210, 420, 110, GOLD, 0.26 * T);
      for (const [x, y, r] of MONKS) light(x, y, r, '236,214,164', 0.85);
      if (T > 0.01) for (const [x, y] of FOLK) { const a = take(x); if (a > 0.01) { path(part(curve(x, y, (x + 110) / 2, Math.min(y, 170) - 22, 110, 176), a)); ink(GOLD, 0.34, 0.8); } }
      const gone = T > 0.01 ? 1 : 0;
      FOLK.forEach(([x, y, r, k], n) => {
        const q = Math.max(gone, ramp(s, 0.1 + k * 0.75, 1.6 + k * 0.75)), X = lerp(x + 190, x, q), hi = q > 0.9 ? 1 - T : 0, f = take(x);
        const bow = k === 0 ? Math.max(0, Math.sin(now * 1.5 + (n % 5) * 0.3)) * 6 * hi : 0; // 行礼：低下去再起来
        if (k === 1 && hi) { const t = (now * 0.5 + n * 0.23) % 1; g.beginPath(); g.arc(X, y, 4 + t * 13, Math.PI - 0.7, Math.PI + 0.7); ink(LAMP, 0.9 * Math.sin(Math.PI * t), 1.2); } // 问候
        if (k === 2 && hi) { g.beginPath(); g.moveTo(X - 3, y - r - 1); g.quadraticCurveTo(X - 2, y - r - 8, X, y - r - 11); g.quadraticCurveTo(X + 2, y - r - 8, X + 3, y - r - 1); ink(LAMP, 0.95, 1.2); } // 合掌
        if (k === 3 && hi) ring(X, y, r + 4.5 + Math.sin(now * 2 + n) * 0.8, LAMP, 0.85, 1.1); // 报上名字
        light(X, y + bow, r * 1.2, LAMP, (1 - f) * Math.max(0.12, q)); light(X, y + bow, r * 1.3, GOLD, f);
      });
      for (let n = 0; n < 22; n++) light(424 + n * 18, 190 + (n * 29) % 52, 2.4, T > 0.6 ? GOLD : LAMP, 0.7);
      g.beginPath(); g.ellipse(110, 193, 32, 7, 0, 0, TAU); fill('#22304f'); ink(GOLD, 0.8, 1); buddha(110, 170, now, 1.15); if (T > 0.01) shout(110, 170, 0.6 * T, 150);
    },

    // 各家来讲：四种颜色，各自发亮、互相骂；听的人被拉来拉去
    preach({ now, p }) {
      const fade = 1 - 0.72 * p.calm; sky(0.8); hills(196, L, R, 0.7); farTown(200, 197, now, 0.34); ground(198);
      const who = [[52, 118, VIO, p.one], [138, 82, ORA, p.one], [262, 82, TEAL, p.two], [348, 118, GRN, p.two]];
      // 骂别人：相邻两家各刺出一道尖线，在中间撞上
      for (let i = 0; i < 3; i++) {
        const [x, y, c, a] = who[i], [x1, y1, c1, b] = who[i + 1], k = a * b * (1 - p.calm); if (k < 0.02) continue;
        const d = Math.hypot(x1 - x, y1 - y), ux = (x1 - x) / d, uy = (y1 - y) / d, mid = d / 2 + Math.sin(now * 2.2 + i) * 3, P = (q, o) => [x + ux * q - uy * o, y + uy * q + ux * o];
        path([P(31, 0), P(lerp(31, mid, 0.45), -5), P(lerp(31, mid, 0.55), 5), P(mid - 2, 0)]); ink(c, k, 2); path([P(d - 31, 0), P(lerp(d - 31, mid, 0.45), 5), P(lerp(d - 31, mid, 0.55), -5), P(mid + 2, 0)]); ink(c1, k, 2);
        const [mx, my] = P(mid, 0); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + 0.4, q = 8 + 3 * Math.abs(Math.sin(now * 5 + n)); seg(mx + Math.cos(t) * 3, my + Math.sin(t) * 3, mx + Math.cos(t) * q, my + Math.sin(t) * q, RED, k, 1.4); }
      }
      // 拉人的线
      CROWD.forEach(([x, y, , q], n) => { if (p.pull < 0.01 || x < -20 || x > 420) return; const X = x + Math.sin(now * 1.5 + q * 9) * 8 * p.pull; who.forEach(([wx, wy, c], k) => { if ((n + k) % 3) return; path(curve(wx, wy + 20, lerp(wx, X, 0.3), lerp(wy, y, 0.75), X, y, 14)); ink(c, 0.75 * p.pull, 1); }); });
      who.forEach(([x, y, c, a], k) => { if (a < 0.01) return; dim(a * fade, () => { glow(x, y, 64, 60, c, 0.36); for (let n = 0; n < 20; n++) { const t = (n / 20) * TAU + now * 0.06, q = (n % 2 ? 22 : 28) + Math.sin(now * 2 + n) * 1.5; seg(x + Math.cos(t) * 12, y + Math.sin(t) * 12, x + Math.cos(t) * q, y + Math.sin(t) * q, c, 0.9, 1.2); } light(x, y, 6.4, c, 1); for (let n = 0; n < 3; n++) { const t = (now * 0.35 + n / 3 + k * 0.2) % 1; g.beginPath(); g.arc(x, y, 30 + t * 62, 0.75, 2.39); ink(c, 0.75 * Math.sin(Math.PI * t) * (1 - p.calm), 1.3); } }); });
      CROWD.forEach(([x, y, r, q], n) => { const X = x + Math.sin(now * 1.5 + q * 9) * 8 * p.pull; light(X, y, r * 1.15, LAMP, 0.95); if (p.calm > 0.01) ring(X, y, r + 4, GOLD, 0.7 * p.calm, 0.9); });
      if (p.calm > 0.01) { buddha(200, 136, now, 1.2, p.calm); shout(200, 136, 0.7 * p.calm, 150); }
    },

    heard: table([['mouth', 86, 76], ['ages', 314, 76], ['all', 86, 196], ['text', 314, 196]], 56, 200, 136),
    thought: table([['chain', 86, 76], ['infer', 314, 76], ['mull', 86, 196], ['same', 314, 196]], 56, 200, 136),
    speaker: table([['grand', 100, 112], ['master', 300, 112]], 78, 200, 220),

    // 照着一直做下去，会走到哪里：红的往下，进了荆棘；金的往上，进了亮处
    road({ s, now, p }) {
      const bad = p.bad, good = p.good; sky(lerp(0.7, 1, good)); hills(226, L, R, 0.6);
      const y0 = 170, end = good > 0.01 ? [322, 92] : [318, 218], c = good > 0.01 ? GOLD : RED, k = Math.max(bad, good);
      const line = good > 0.01 ? curve(84, y0, 210, 176, ...end, 40) : curve(84, y0, 220, 160, ...end, 40);
      // 地：跟着路的下边
      const land = [[L, y0 + 14], [70, y0 + 14], ...line.map(([x, y]) => [x, y + 14]), ...(good > 0.01 ? [[430, 88], [R, 70]] : [[382, 244], [R, 252]])];
      path(land); g.lineTo(R, 600); g.lineTo(L, 600); g.closePath(); fill('#131d39'); path(land); ink(PALE, 0.9, 1.4); for (let n = 1; n < 7; n++) { path(land.map(([x, y]) => [x, y + n * 11])); ink(PALE, 0.2, 0.6); }
      glow(...end, 130, 110, c, 0.62 * k);
      if (bad > 0.01) for (let n = 0; n < 17; n++) { const x = 250 + n * 8.2, base = 238 + (n % 2) * 6, h = (46 + (n * 17) % 40) * bad, b = ((n * 7) % 9 - 4) * 2.4; path([[x - 5, base], [x + b, base - h], [x + 5, base]]); g.closePath(); fill('#3a1c26'); ink(RED, 0.95, 1.2); for (const q of [0.35, 0.6]) seg(x + b * q, base - h * q, x + b * q + (n % 2 ? 8 : -8), base - h * q - 6, RED, 0.9, 1.1); }
      if (good > 0.01) { for (let n = 0; n < 32; n++) { const t = (n / 32) * TAU + now * 0.03, q = 26 + good * (n % 2 ? 22 : 40); seg(end[0] + Math.cos(t) * 24, end[1] - 8 + Math.sin(t) * 24, end[0] + Math.cos(t) * q, end[1] - 8 + Math.sin(t) * q, GOLD, 0.8 * good, 1.1); } ring(end[0], end[1] - 8, 21, GOLD, good, 1.4); }
      // 一步一步：同一点光往前走的样子，越走越暗，或越走越亮
      for (let n = 1; n <= 7; n++) { const [x, y] = line[n * 5], a = ramp(k * 8, n * 0.8, n * 0.8 + 1.2); if (bad > 0.01) { light(x, y, lerp(5, 2.4, n / 7), n > 4 ? RED : LAMP, a * lerp(0.75, 0.6, n / 7)); } else light(x, y - 2, lerp(3.4, 7, n / 7), GOLD, a * lerp(0.5, 1, n / 7)); }
      // 手上的东西：红的放到地上，熄掉；金的带着走
      const down = bad > 0.01 ? ramp(s, 4.6, 6.4) : 0; light(72, y0, 6.4, LAMP, 1); ring(72, y0, 15, LAMP, 0.6 + 0.35 * Math.max(down, good), 1.3);
      if (bad > 0.01) { const X = lerp(72, 38, down), Y = lerp(y0 - 25, y0 + 7, down); spikes(X, Y, 15, bad * (1 - down * 0.45), now); if (down > 0.02) seg(X - 14, Y + 9, X + 14, Y + 9, PALE, 0.6 * down, 1); }
      if (good > 0.01) light(72, y0 - 27, 4.4, GOLD, good);
    },

    // 一颗心：大圆是心；贪心从里面长出来，占满；不贪，就空出来、亮起来
    heart({ s, now, p: q, B }) {
      const k = ramp(s, 0.6, 4), red = B.was ? lerp(1, 0, k) : q.red, gold = B.was ? k : 0, X = 200, Y = 142;
      sky(0.9); hills(262, L, R, 0.7); glow(X, Y, 170, 150, gold > 0.5 ? GOLD : RED, 0.3 * Math.max(red, gold));
      ell(X, Y, 92, 92); fill(DISC); if (gold > 0.01) glow(X, Y, 92, 92, GOLD, 0.6 * gold);
      // 外面的东西，被钩子抓着往里拉
      [[60, 74, 0], [342, 82, 1], [54, 206, 2], [346, 200, 3]].forEach(([x, y, n]) => { const pull = red * (0.5 + 0.5 * Math.sin(now * 1.6 + n)) * 5, dx = Math.sign(X - x) * pull; n % 2 ? jar(x + dx, y + 15, 34, 1) : K.bale(x + dx, y + 13, 34, 25, 1); if (red > 0.35) { const a = (red - 0.35) / 0.65, t = Math.atan2(y - Y, x - X), c = curve(X + Math.cos(t) * 60, Y + Math.sin(t) * 60, lerp(X, x, 0.75), y - 22, x + dx - Math.sign(x - X) * 16, y); path(part(c, a)); ink(RED, 0.95, 2); if (a > 0.95) { g.beginPath(); g.arc(x + dx - Math.sign(x - X) * 12, y, 6, x > X ? 1.2 : -1.9, x > X ? 5 : 1.9); ink(RED, 0.95, 2); } } });
      hooks(X, Y, 90, red, now); ring(X, Y, 92, red > 0.5 ? RED : gold > 0.5 ? GOLD : LAMP, 0.95, 2); ring(X, Y, 97, PALE, 0.4, 0.8);
      if (gold > 0.01) for (let n = 0; n < 6; n++) { const v = Y + 38 + n * 9, w = Math.sqrt(Math.max(0, 91 ** 2 - (v - Y) ** 2)), pts = []; for (let q = -1; q <= 1.001; q += 0.05) pts.push([X + q * w, v + Math.sin(q * 9 + now * 0.8 + n) * 0.8]); path(pts); ink(GOLD, gold * (n ? 0.5 - n * 0.06 : 0.9), n ? 0.9 : 1.4); if (n) seg(X - 18 + n * 2, v, X + 18 - n * 2, v, GOLD, 0.8 * gold, 1.8); }
      // 不贪：钩子都松了，心像一池静水，光停在水面上（以前是圈套圈加中心一点，像眼睛）
      const ly = Y + 24 * gold; light(X, ly, lerp(8.5, 5, red), LAMP, 1); if (gold > 0.01) light(X, ly, 9, GOLD, gold);
    },

    // 心被占满的人做出来的五样事；后来都回到他自己身上
    deeds({ s, now, p }) {
      const X = 200, Y = 118, good = p.good, bad = good > 0.01 ? 0 : p.bad; sky(0.85); hills(284, L, R, 0.5); glow(X, Y, 130, 110, good > 0.01 ? GOLD : RED, 0.4 * Math.max(bad, good));
      SPOT.forEach(([x, y], n) => {
        const a = p.back > 0.01 ? 1 : ramp(s, 0.3 + n * 0.85, 1.5 + n * 0.85), t = Math.atan2(y - Y, x - X), rad = 41, sx = X + Math.cos(t) * 28, sy = Y + Math.sin(t) * 28, ex = x - Math.cos(t) * rad, ey = y - Math.sin(t) * rad;
        if (good < 0.01 && p.back < 0.99) { path(part([[sx, sy], [ex, ey]], a)); ink(RED, 0.95 * (1 - p.back), 1.8); }
        dim(good > 0.01 ? lerp(0.3, 1, a) : 1 - 0.5 * p.back, () => { ell(x, y, rad, rad); fill(DISC); ring(x, y, rad, good > 0.01 ? LAMP : a > 0.5 ? RED : PALE, 0.9, 1.4); if (good > 0.01) ring(x, y, rad - 3.5, GOLD, 0.6 * a, 0.9); at(x, y, 0, () => { g.scale(1.06, 1.06); deed[n](good > 0.01 ? 0 : a, now); }); });
        // 回来：弯弯的红线，箭头朝他
        if (p.back > 0.01) { const nx = -Math.sin(t) * (n % 2 ? -1 : 1), ny = Math.cos(t) * (n % 2 ? -1 : 1), c = curve(ex + nx * 10, ey + ny * 10, (sx + ex) / 2 + nx * 24, (sy + ey) / 2 + ny * 24, X + Math.cos(t) * 45 + nx * 3, Y + Math.sin(t) * 45 + ny * 3); path(part(c, p.back)); ink('255,130,104', 0.95, 2.4); if (p.back > 0.9) { const [ax, ay] = c.at(-1), [bx, by] = c.at(-4), h = Math.atan2(ay - by, ax - bx); path([[ax - Math.cos(h - 0.6) * 8, ay - Math.sin(h - 0.6) * 8], [ax, ay], [ax - Math.cos(h + 0.6) * 8, ay - Math.sin(h + 0.6) * 8]]); ink('255,130,104', 1, 2.2); } const [mx, my] = c[Math.floor(((now * 0.5 + n * 0.2) % 1) * 30)]; ell(mx, my, 2.4, 2.4); fill(`rgba(255,200,170,${p.back})`); }
      });
      ell(X, Y, 27, 27); fill(DISC); if (good < 0.01) { hooks(X, Y, 26, Math.max(0.5, bad), now); ring(X, Y, 27, RED, 0.95, 1.7); light(X, Y, lerp(5, 2.6, p.back), LAMP, lerp(1, 0.6, p.back)); if (p.back > 0.01) for (let m = 0; m < 3; m++) ring(X, Y, 32 + m * 5 + Math.sin(now * 4 + m), RED, p.back * (0.95 - m * 0.25), 2); }
      else { ring(X, Y, 27, GOLD, 0.95, 1.7); light(X, Y, 7, GOLD, 1); for (let n = 0; n < 3; n++) { const t = (now * 0.22 + n / 3) % 1; ring(X, Y, 27 + t * 40, GOLD, 0.6 * (1 - t) * good, 1); } }
    },

    // 三颗心：贪心是钩，怨恨是刺，愚痴是雾
    three({ s, now, p: q, B }) {
      const k = (n) => ramp(s, 0.3 + n * 1.1, 1.9 + n * 1.1); sky(0.85); hills(206, L, R, 0.7); ground(208);
      [[72, hooks], [200, spikes], [328, fog]].forEach(([x, draw], n) => { const a = B.was ? 1 - k(n) : k(n), o = B.was ? k(n) : 0, y = 128; ell(x, y, 56, 56); fill(DISC); glow(x, y, 56, 56, GOLD, 0.6 * o); light(x, y, lerp(7, 4.5, a), LAMP, 1 - o); if (o > 0.01) oilLamp(x, y + [12, 2, 18][n], [1.15, 1.3, 1][n], o, now + n * 1.7); draw(x, y, 55, a, now); if (n < 2) light(x, y, 4, LAMP, a); ring(x, y, 56, a > 0.5 ? RED : o > 0.5 ? GOLD : LAMP, 0.95, 1.8);
        // 下面是回答的人：每问一样，都看过来
        for (let m = -3; m <= 3; m++) { const X = x + m * 15, Y = 224 - Math.abs(m) * 2.4; light(X, Y, 2.8, LAMP, 0.95); if (m % 3 === 0) seg(X, Y - 6, x + m * 6, y + 62, a > 0.5 ? RED : o > 0.5 ? GOLD : PALE, 0.7 * Math.max(a, o), 1); } });
      for (let n = 0; n < 21; n++) for (const x of [-10 - n * 16, 410 + n * 16]) light(x, 219 + (n * 5) % 7, 2.6, LAMP, 0.7);
    },

    // 他们自己看：每个人的目光都落在那三样上；看清了，三样就放下、熄掉，各人的光自己亮着
    see({ s, now, p }) {
      const d = p.down, y = lerp(92, 176, d); sky(0.95); hills(206, L, R, 0.8); ground(208);
      if (d < 0.99) CROWD.forEach(([x, yy], n) => { if (x < -30 || x > 430) return; const a = (p.look > 0.99 && d > 0 ? 1 : ramp(s, 0.2 + (Math.abs(x - 200) / 230) * 3, 1 + (Math.abs(x - 200) / 230) * 3)), tx = lerp(x, 200 + (n % 3 - 1) * 78, 0.93), ty = lerp(yy, 92, 0.72); path(part([[x, yy], [tx, ty]], a)); ink(LAMP, 0.42 * (1 - d), 0.9); });
      [hooks, spikes, fog].forEach((draw, n) => { const x = 122 + n * 78; dim(1 - d * 0.84, () => { ell(x, y, 32, 32); fill(DISC); draw(x, y, 31 * (1 - 0.25 * d), 1, now * (1 - d)); ring(x, y, 32, d > 0.6 ? PALE : RED, 0.95, 1.5); }); });
      CROWD.forEach(([x, yy, r, q], n) => { const a = d > 0.001 ? 1 : ramp(s, 0.2 + (Math.abs(x - 200) / 230) * 3, 1 + (Math.abs(x - 200) / 230) * 3); light(x, yy, r * lerp(1, 1.5, d), LAMP, lerp(0.65, 1, a)); ring(x, yy, r + 4.5, LAMP, 0.9 * a, 1); if (d > 0.01) { ring(x, yy, r + 8 + Math.sin(now * 1.4 + q * 9) * 0.7, LAMP, 0.55 * d, 0.9); } });
      if (d > 0.01) glow(200, 222, 420, 60, LAMP, 0.28 * d);
    },

    // 一颗心铺开：一个方向，四个方向，上下四周；碰到的生命都亮起来
    spread({ s, now, p }) {
      const X = 200, Y = 150; sky(0.85); const q = g.createLinearGradient(0, 130, 0, 300); q.addColorStop(0, 'rgba(10,16,36,0)'); q.addColorStop(1, 'rgba(10,16,36,0.85)'); g.fillStyle = q; g.fillRect(L, 130, R - L, 500);
      // 大地：一圈圈躺平的椭圆，四条方向线
      for (let n = 1; n < 9; n++) { ell(X, Y, n * 62, n * 17); ink(PALE, 0.42 - n * 0.035, 0.8); } for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) seg(X + dx * 16, Y + dy * 5, X + dx * 620, Y + dy * (dy ? 136 : 0), PALE, 0.22, 0.7);
      const reach = (n) => (n === 0 ? (p.all > 0 ? 1 : p.one > 0.001 ? ramp(s, 0, 4.4) * 0.5 : 0) : ramp(p.all * 6, (n - 1) * 0.9, (n - 1) * 0.9 + 1.6)), fan = [0, 1, 2, 3].map((n) => [n, (n * Math.PI) / 2]);
      for (const [n, t] of fan) { const a = reach(n), r = 620 * a; if (a < 0.01) continue; g.save(); g.translate(X, Y); g.scale(1, 0.275); g.beginPath(); g.moveTo(0, 0); const w = Math.PI / 4; for (let m = 0; m <= 20; m++) { const u = t - w + (m / 20) * w * 2; g.lineTo(Math.cos(u) * r, Math.sin(u) * r); } g.closePath(); const f = g.createRadialGradient(0, 0, 0, 0, 0, Math.max(1, r)); f.addColorStop(0, `rgba(${GOLD},0.72)`); f.addColorStop(0.45, `rgba(${GOLD},0.34)`); f.addColorStop(1, `rgba(${GOLD},0.05)`); g.fillStyle = f; g.fill(); g.restore(); }
      const up = ramp(p.all * 6, 3.6, 5.6); if (up > 0.01) for (const d of [-1, 1]) { glow(X, Y + d * 70 * up, 190 * up, 130 * up, GOLD, 0.34 * up); for (let n = -5; n <= 5; n++) seg(X + n * 5, Y + d * 26, X + n * 26, Y + d * (26 + 104 * up), GOLD, 0.45 * up, 1); }
      LIVES.forEach(([x, y, r, u], n) => { const dx = x - X, dy = y - Y, side = Math.abs(dy) < Math.abs(dx) * 0.3 + 8; const a = dx > 0 && side ? cl(((p.all > 0 ? 1.3 : reach(0) * 1.3) - dx / 480) * 4) : cl((p.all * 1.5 - Math.hypot(dx, dy) / 520 - (side ? 0 : 0.25)) * 4); if (n % 3) { ell(x, y, r, r); fill(a > 0.5 ? `rgba(255,226,158,${0.6 + 0.35 * a})` : `rgba(${LAMP},0.55)`); } else { light(x, y, r * 1.15, LAMP, 0.6 * (1 - a)); light(x, y, r * 1.5, GOLD, a); } if (a > 0.5) ring(x, y, r + 3.5, GOLD, 0.6 * a, 0.7); });
      // 四种心：四种颜色，一圈接一圈
      if (p.four > 0.01) { const C = [GOLD, '136,184,255', '255,170,150', '236,240,248']; for (let n = 0; n < 12; n++) { const t = ((now * 0.055 + n / 12) % 1) * ramp(s, 0, 4), c = C[n % 4], r = 24 + t * 400; ring(X, Y, r, c, p.four * (0.36 - t * 0.16), 5 + t * 24); ring(X, Y, r, c, p.four * (0.95 - t * 0.5), 1.5); } }
      light(X, Y, 9, GOLD, 1); for (let n = 0; n < 2; n++) ring(X, Y, 16 + n * 5 + Math.sin(now * 1.5 + n), GOLD, 0.85 - n * 0.3, 1.1);
    },

    // 有来世：身体留在地上（一圈），光升到天上的世界；没有来世：天上空着，光在地上照样自在
    world({ s, now, p }) {
      const h = p.sky, live = p.here; sky(1); hills(216, L, R, 0.9); farTown(84, 218, now, 0.4); palm(366, 220, 48, 0.8); ground(218);
      heaven(292, 74, 1, h, now);
      const go = live > 0.01 ? 0 : ramp(s, 1.6, 5.2), c = curve(196, 236, 214, 120, 286, 66);
      if (h > 0.01 && go > 0.01) { path(part(c, go)); ink(GOLD, 0.95 * h, 1.8); for (let n = 1; n < 6; n++) { const m = Math.floor((n / 6) * 30); if (n / 6 < go) ring(...c[m], 3.4, GOLD, 0.8 * h, 1); } }
      if (live < 0.5) { ring(196, 236, 9, PALE, 0.95 * ramp(s, 0.8, 1.8) * (1 - live), 1.8); light(...c[Math.floor(go * 30)], 7, GOLD, 1 - live * 2); }
      if (live > 0.01) { glow(196, 236, 230, 70, GOLD, 0.5 * live); for (let n = 0; n < 5; n++) { const t = (now * 0.1 + n / 5) % 1; ell(196, 238, 16 + t * 170, (16 + t * 170) * 0.2); ink(GOLD, live * 0.85 * (1 - t), 1.3); } light(196, 234, 8.5, GOLD, live); for (const [x, y] of [[120, 240], [150, 250], [252, 249], [286, 238], [330, 246], [66, 248], [20, 240], [384, 240]]) { light(x, y, 3.6, LAMP, 0.6 + 0.4 * live); ring(x, y, 7, GOLD, 0.6 * live, 0.9); } }
    },

    // 做坏事的人把红的抛出去：会落回来，或者不落回来；中间这一点光从来没有抛过
    fall({ s, now, p }) {
      const b = p.back, o = p.both; sky(0.95); hills(228, L, R, 0.7); ground(230);
      for (const [x, w] of [[62, 44], [338, -44], [-90, 44], [490, -44], [-240, 44], [640, -44]]) { loop(x, 216, w, 172, b, o, now, x); light(x, 216, 5.4, RED, lerp(1, 0.9, b)); if (b > 0.5) for (let n = 0; n < 7; n++) { const t = Math.PI + (n / 6) * Math.PI; seg(x + Math.cos(t) * 11, 216 + Math.sin(t) * 11, x + Math.cos(t) * 18, 216 + Math.sin(t) * 18, RED, b, 1.5); } }
      const Y = 164; glow(200, Y, 130, 120, GOLD, 0.36); light(200, Y, 9, GOLD, 1);
      if (b > 0.01) for (let n = 0; n < 20; n++) { const t = (n / 20) * TAU, r = (n % 2 ? 34 : 44) + Math.sin(now * 1.2 + n) * 1.4; seg(200 + Math.cos(t) * 18, Y + Math.sin(t) * 18, 200 + Math.cos(t) * r, Y + Math.sin(t) * r, GOLD, 0.8 * b, 1.2); }
      // 从两方面看：左边一束光照过来，右边一束光照过来，这颗心里什么脏东西也没有
      if (o > 0.01) {
        for (const d of [-1, 1]) { const a = ramp(s, d < 0 ? 0.6 : 2.4, d < 0 ? 2.4 : 4.2), c = d < 0 ? LAMP : GOLD; for (let n = -3; n <= 3; n++) { const y = Y + n * 12, x0 = 200 + d * 112, x1 = 200 + d * (Math.sqrt(46 * 46 - (n * 12) ** 2) + 6), x = lerp(x0, x1, a), q = (now * 0.4 + n * 0.29 + 3) % 1; seg(x0, y, x, y, c, 0.9 * a, 1.6); if (a > 0.9) { path([[x + d * 6, y - 3.5], [x, y], [x + d * 6, y + 3.5]]); ink(c, 0.95, 1.6); ell(lerp(x0, x1, q), y, 1.9, 1.9); fill(`rgba(${c},0.95)`); } } }
        dim(o, () => { ell(200, Y, 46, 46); fill('#1b2850'); glow(200, Y, 46, 46, GOLD, 0.75); ring(200, Y, 46, GOLD, 0.95, 1.6); light(200, Y, 9, GOLD, 1); });
      }
    },

    // 四种「如果」并排：上面有天、没有天，下面落回来、不落回来；中间那点光都一样
    fours({ s, now }) {
      sky(0.9); hills(292, L, R, 0.5);
      [[86, 76], [314, 76], [86, 196], [314, 196]].forEach(([x, y], n) => {
        const a = ramp(s, 0.2 + n * 1.1, 1.5 + n * 1.1), rad = 56, t = Math.atan2(136 - y, 200 - x); path(part([[200 - Math.cos(t) * 20, 136 - Math.sin(t) * 20], [x + Math.cos(t) * rad, y + Math.sin(t) * rad]], a)); ink(GOLD, 0.95, 1.8);
        dim(lerp(0.25, 1, a), () => { ell(x, y, rad, rad); fill(DISC); g.save(); ell(x, y, rad - 1, rad - 1); g.clip(); g.fillStyle = '#1a2645'; g.fillRect(x - 60, y + 30, 120, 40); seg(x - 60, y + 30, x + 60, y + 30, PALE, 0.8, 1.1);
          if (n === 0) { heaven(x + 14, y - 24, 0.44, 1, now); path(curve(x - 20, y + 24, x - 16, y - 8, x + 8, y - 24)); ink(GOLD, 0.95, 1.5); ring(x - 20, y + 25, 5, PALE, 0.9, 1.3); light(x + 11, y - 27, 4.4, GOLD, 1); }
          if (n === 1) { for (const [q, w] of [[-34, 1.1], [-14, 0.8], [12, 1.2], [33, 0.9], [2, 0.7]]) { ell(x + q, y - 22 + Math.abs(q) * 0.3 - w * 6, w, w); fill(`rgba(${LAMP},0.8)`); } for (let m = 0; m < 3; m++) { ell(x, y + 32, 16 + m * 11, 5 + m * 3); ink(GOLD, 0.85 - m * 0.22, 1.1); } light(x, y + 24, 5.4, GOLD, 1); }
          if (n > 1) { for (const d of [-1, 1]) { loop(x + d * 36, y + 24, -d * 12, 52, n === 2 ? 1 : 0, n === 3 ? 1 : 0, now, d, 0.5); light(x + d * 36, y + 24, 3.2, RED, 1); } light(x, y + 12, 5.4, GOLD, 1); ring(x, y + 12, 11, GOLD, 0.9, 1.1); }
          g.restore(); ring(x, y, rad, a > 0.5 ? GOLD : PALE, 0.95, 1.6); });
      });
      const X = 200, Y = 136; glow(X, Y, 70, 70, GOLD, 0.4); light(X, Y, 7.5, GOLD, 1); for (let n = 0; n < 2; n++) ring(X, Y, 14 + n * 5 + Math.sin(now * 1.4 + n), GOLD, 0.9 - n * 0.3, 1.1);
    },
  };

  /** 天上的世界：一片发亮的云，云上有许多光 */
  function heaven(x, y, k, a, now) { dim(a, () => at(x, y, 0, () => { g.scale(k, k); glow(0, -6, 130, 82, GOLD, 0.6); for (let n = 0; n < 26; n++) { const t = Math.PI + ((n + 0.5) / 26) * Math.PI, q = n % 2 ? 62 : 78; seg(Math.cos(t) * 44, Math.sin(t) * 40, Math.cos(t) * q, Math.sin(t) * q * 0.86, GOLD, 0.75, 1.1); } for (const [dx, dy, r] of [[-62, 12, 24], [62, 12, 24], [-30, 4, 30], [30, 4, 30], [0, 10, 34]]) { ell(dx, dy + Math.sin(now * 0.5 + dx) * 1.2, r, r * 0.6); fill('#2a3558'); for (let n = 0; n < 4; n++) { ell(dx, dy + n * 1.6, r * (1 - n * 0.2), r * 0.6 * (1 - n * 0.2), 0, 3.2, 6.2); ink(n ? PALE : GOLD, n ? 0.4 : 1, n ? 0.7 : 1.4); } } for (const [dx, dy] of [[-54, -10], [-32, -22], [34, -22], [56, -9]]) light(dx, dy, 3, GOLD, 0.95); })); }
  /** 抛出去的红线：back 落回自己头上；gone 飞上去就散了 */
  function loop(x, y, w, h, back, gone, now, n, k = 1) {
    const c = [...curve(x, y - 8 * k, x - w * 0.9, y - h, x + w * 0.1, y - h, 16), ...curve(x + w * 0.1, y - h, x + w * 1.1, y - h, x + w * 0.24, y - 14 * k, 16).slice(1)], q = back > 0.01 ? back : 0;
    if (q) { path(part(c, q)); ink(RED, 0.95, 2.2 * Math.max(0.7, k)); if (q > 0.95) { const [ax, ay] = c.at(-1), [bx, by] = c.at(-4), t = Math.atan2(ay - by, ax - bx), z = 9 * k; path([[ax - Math.cos(t - 0.55) * z, ay - Math.sin(t - 0.55) * z], [ax, ay], [ax - Math.cos(t + 0.55) * z, ay - Math.sin(t + 0.55) * z]]); ink(RED, 1, 2.2 * Math.max(0.7, k)); const [mx, my] = c[Math.floor(((now * 0.45 + Math.abs(n) * 0.013) % 1) * 32)]; ell(mx, my, 4 * Math.max(0.6, k), 4 * Math.max(0.6, k)); fill('rgba(255,160,130,1)'); } }
    if (gone > 0.01) { for (let m = 0; m < 14; m++) { const [ax, ay] = c[m], [bx, by] = c[m + 1]; seg(ax, ay, bx, by, RED, gone * (0.95 - m * 0.07), 2 * Math.max(0.7, k)); } for (let m = 0; m < 8; m++) { const t = (now * 0.25 + m / 8) % 1, [ax, ay] = c[13]; ell(ax + Math.sin(m * 2.4) * 16 * t * k, ay - t * 26 * k, 1.8 * k, 1.8 * k); fill(`rgba(${RED},${gone * (1 - t)})`); } }
  }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
