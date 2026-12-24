// 《法句经》第 19 品（法住品）：一个名号要怎样才配得上。每一幕两面：先是只有样子的，再是真做到的，布景跟着一对一对。
// 光照第 1 品：一点光 = 一个人的心，蓝白 = 还没说好坏，红 = 贪、怨、恶，金 = 清净、做到了。佛不画。
// 第 20 到 23 品也从这里借布景（dharma、RED、RND）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props } from './genesis-kit.js';

export const RED = '226,104,80', ORA = '244,164,96', LEAF = '142,200,170', WALL = '#17233f', LAND = '#111a33', WHITE = '240,244,255', MIST = '132,124,160';
export const RND = (() => { const r = seeded(191); return Array.from({ length: 400 }, () => [r(), r(), r(), r()]); })();
export const mod = (a, m) => ((a % m) + m) % m;
export const curve = (x0, y0, cx, cy, x1, y1, n = 24) => Array.from({ length: n + 1 }, (_, m) => { const t = m / n, u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; });
export const part = (pts, q) => pts.slice(0, Math.max(2, Math.round(cl(q) * pts.length)));
/** 一棵大树：枝条一段段分叉，叶子长在末端。根在原点，高约 150 */
const TREE = (() => {
  const r = seeded(23), arms = [], leaves = [];
  const grow = (x, y, a, len, w) => {
    const x1 = x + Math.cos(a) * len, y1 = y + Math.sin(a) * len;
    arms.push([x, y, x + Math.cos(a - 0.14) * len * 0.5, y + Math.sin(a - 0.14) * len * 0.5, x1, y1, w]);
    if (w <= 2.4) for (let n = 0; n < 3; n++) leaves.push([x1 + (r() - 0.5) * 26, y1 + (r() - 0.5) * 20, r() * TAU, r()]);
    if (w < 1.3) return;
    const m = w > 6 ? 3 : 2;
    for (let n = 0; n < m; n++) grow(x1, y1, a + (n - (m - 1) / 2) * (0.66 + r() * 0.3) + (r() - 0.5) * 0.2, len * (0.7 + r() * 0.12), w * 0.62);
  };
  grow(0, 0, -Math.PI / 2, 44, 9);
  return { arms, leaves };
})();

/** 第 19 到 23 品共用的古印度布景与器物 */
export function dharma(K) {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K, P = props(K);
  const box = (x, y, w, h, c, line = PALE, a = 0.9, lw = 1.1) => { g.beginPath(); g.rect(x, y, w, h); if (c) fill(c); if (line) ink(line, a, lw); };
  const poly = (pts, c, line = PALE, a = 0.9, lw = 1.1) => { path(pts); g.closePath(); if (c) fill(c); if (line) ink(line, a, lw); };
  const sh = (d, c, line = LAMP, a = 1, lw = 1.3) => { P.shape(d); if (c) { g.closePath(); fill(c); } if (line) ink(line, a, lw); };
  const glow = (x, y, rx, ry, c, a) => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${cl(a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  const dim = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const ground = (y, c = LAND) => { g.fillStyle = c; g.fillRect(L, y, R - L, 500); seg(L, y, R, y, PALE, 0.7, 1.1); for (let n = 1; n < 6; n++) seg(L, y + n * n * 2.6, R, y + n * n * 2.6, PALE, 0.2 - n * 0.025, 0.6); };
  const mind = (x, y, r, now, { red = 0, gold = 0, a = 1 } = {}) => { const q = r * (1 + 0.05 * Math.sin(now * 2.2)); light(x, y, q, LAMP, a * cl(1 - Math.max(red, gold))); light(x, y, q, RED, a * red); light(x, y, q, GOLD, a * gold); };
  const folk = (x, y, r = 4, c = LAMP, a = 1) => { ell(x, y + r + 4, r * 1.9, r * 0.6); fill(`rgba(4,7,16,${0.7 * a})`); light(x, y, r, c, a); };
  const flames = (x, y, r, len, a, now, c = RED) => { if (a <= 0.01) return; for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU, k = len * (0.6 + 0.4 * Math.sin(now * 4 + n * 2.3)), b = 0.18; g.beginPath(); g.moveTo(x + Math.cos(t - b) * r, y + Math.sin(t - b) * r); g.quadraticCurveTo(x + Math.cos(t - 0.05) * (r + k * 0.6), y + Math.sin(t - 0.05) * (r + k * 0.6), x + Math.cos(t + 0.12) * (r + k), y + Math.sin(t + 0.12) * (r + k)); g.quadraticCurveTo(x + Math.cos(t + 0.16) * (r + k * 0.4), y + Math.sin(t + 0.16) * (r + k * 0.4), x + Math.cos(t + b) * r, y + Math.sin(t + b) * r); fill(`rgba(${c},${0.28 * a})`); ink(c, 0.9 * a, 1.1); } };
  const rays = (x, y, r0, r1, now, a, n0 = 16) => { if (a > 0.01) for (let n = 0; n < n0; n++) { const t = (n / n0) * TAU + now * 0.06, q = r1 + (n % 2) * 5; seg(x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * q, y + Math.sin(t) * q, GOLD, 0.75 * a, 1); } };
  const tree = (x, y, k, now, { c = '#24504c', line = LEAF, a = 1, bare = 0 } = {}) => dim(a, () => at(x, y, 0, () => { g.scale(k, k); for (const [x0, y0, cx, cy, x1, y1, w] of TREE.arms) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); ink(PALE, 0.95, w + 1.6); } for (const [x0, y0, cx, cy, x1, y1, w] of TREE.arms) if (w > 2) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); ink('36,48,82', 1, w - 0.4); } for (const [lx, ly, t, q] of TREE.leaves) { if (q < bare) continue; ell(lx + Math.sin(now * 0.9 + q * 9) * 1.2, ly, 7.4, 4, t); fill(c); ink(line, 0.75, 0.8); } }));
  const hut = (x, y, k, c, now, a = 1) => dim(a, () => at(x, y, 0, () => { g.scale(k, k); box(-26, -30, 52, 30, WALL, PALE, 0.8, 1.1); g.beginPath(); g.moveTo(-36, -27); g.quadraticCurveTo(-20, -54, 0, -57); g.quadraticCurveTo(20, -54, 36, -27); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.9, 1.2); for (let n = -5; n <= 5; n++) seg(n * 2.4, -55, n * 6.2, -28, PALE, 0.3, 0.6); box(-6, -21, 12, 21, c ? `rgba(${c},${0.75 + 0.1 * Math.sin(now * 1.7 + x)})` : '#0a1022', c || PALE, 0.9, 1); }));
  const tuft = (x, y, k, c = LEAF) => { for (const e of [-1, -0.4, 0.3, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 2 * k, y - 6 * k, x + e * 6 * k, y - 10 * k); ink(c, 0.7, 0.9); } };
  const tufts = (y, deep, n0 = 30, seed = 0) => { for (let n = 0; n < n0; n++) { const [q, w, e] = RND[(n + seed) % 400]; tuft(L + ((n + q) / n0) * (R - L), y + w * deep, 0.5 + e * 0.6); } };
  /** 托钵：黑的钵，rice 有多满 */
  const bowl = (x, y, k, rice = 0, a = 1) => dim(a, () => at(x, y, 0, () => { g.scale(k, k); if (rice > 0) for (let n = 0; n < 15 * rice; n++) { const r = n < 7 ? 0 : n < 12 ? 1 : 2, m = n - [0, 7, 12][r], w = [7, 5, 3][r]; ell((m - (w - 1) / 2) * 5.4, -8 - r * 4, 3.4, 3); fill('#dfe4f2'); ink('150,160,190', 0.8, 0.6); } g.beginPath(); g.moveTo(-20, -8); g.bezierCurveTo(-24, 6, -12, 14, 0, 14); g.bezierCurveTo(12, 14, 24, 6, 20, -8); g.closePath(); fill('#232236'); ink(GOLD, 0.95, 1.5 / k); ell(0, -8, 20, 4, 0, 0, Math.PI); ink(GOLD, 0.8, 1 / k); g.beginPath(); g.moveTo(-14, 0); g.quadraticCurveTo(-10, 8, -2, 10); ink(PALE, 0.4, 1); }));
  /** 出家人的袈裟，搭在绳子上：几块布拼起来 */
  const robe = (x0, x1, top, bot, now, { c = '#8a5f2b', wire = 26, a = 1 } = {}) => dim(a, () => {
    if (wire) { g.beginPath(); g.moveTo(x0 - wire, top - 4); g.quadraticCurveTo((x0 + x1) / 2, top + 5, x1 + wire, top - 4); ink(PALE, 0.9, 1.3); }
    const sw = (x) => Math.sin(now * 1.1 + x * 0.03) * 3, e = []; for (let x = x0; x <= x1; x += 6) e.push([x + sw(x), bot + Math.sin(x * 0.09 + now * 1.2) * 2.4]);
    path([[x0, top - 1], [(x0 + x1) / 2, top + 1.5], [x1, top - 1], ...e.reverse()]); g.closePath(); fill(c); ink('244,196,112', 1, 1.4);
    g.save(); g.clip(); const n0 = 5; for (let n = 1; n < n0; n++) { const x = lerp(x0, x1, n / n0), w = (x1 - x0) / n0; seg(x, top - 4, x + sw(x), bot + 4, '250,206,128', 0.75, 1); for (const m of [0.3, 0.66]) seg(x - w, lerp(top, bot, m + (n % 2) * 0.09), x, lerp(top, bot, m + (n % 2) * 0.09), '250,206,128', 0.65, 0.9); } seg(x0, bot - 6, x1, bot - 6, '250,206,128', 0.7, 1); g.restore();
  });
  /** 油灯：浅陶碟，嘴上一点火 */
  const lamp = (x, y, k, now, on = 1) => { g.beginPath(); g.moveTo(x - 11 * k, y - 6 * k); g.quadraticCurveTo(x - 8 * k, y + 1, x, y + 1); g.quadraticCurveTo(x + 9 * k, y, x + 15 * k, y - 8 * k); g.quadraticCurveTo(x + 4 * k, y - 4 * k, x - 11 * k, y - 6 * k); g.closePath(); fill('#5a3a2c'); ink(ORA, 1, 1.2); if (on > 0.02) { const f = Math.sin(now * 5 + x) * 1.2, h = 14 * k * on; glow(x + 13 * k, y - 12 * k, 46 * k, 42 * k, GOLD, 0.5 * on); g.beginPath(); g.moveTo(x + 13 * k, y - 7 * k); g.quadraticCurveTo(x + 6 * k, y - 7 * k - h * 0.5, x + 13 * k + f, y - 7 * k - h); g.quadraticCurveTo(x + 19 * k, y - 7 * k - h * 0.4, x + 13 * k, y - 7 * k); fill('#ffe29e'); ink(ORA, 0.9, 0.9); } };
  /** 有盖的陶罐；lid 盖子抬多高 */
  const pot = (x, y, k, { lid = -1, rot = 0, c = '#3a2c34', line = ORA, lw = 1.4 } = {}) => at(x, y, rot, () => { g.scale(k, k); g.beginPath(); g.moveTo(-9, -36); g.bezierCurveTo(-30, -28, -26, 0, -8, 0); g.lineTo(8, 0); g.bezierCurveTo(26, 0, 30, -28, 9, -36); g.closePath(); fill(c); ink(line, 1, lw); for (const h of [-24, -20]) { g.beginPath(); g.moveTo(-20, h); g.quadraticCurveTo(0, h + 5, 20, h); ink(line, 0.55, lw * 0.57); } ell(0, -36, 10, 3); fill('#0a1022'); ink(line, 1, lw); if (lid >= 0) { ell(0, -38 - lid, 12, 3.6); fill('#5a3a2c'); ink(line, 1, 1.2); ell(0, -43 - lid, 2.6, 2.6); fill('#5a3a2c'); ink(line, 1, 1); } });
  /** 一条横过去的土路 */
  const road = (y, h, c = GOLD, a = 0.6, f = 'rgba(74,66,56,0.6)') => { g.fillStyle = f; g.fillRect(L, y, R - L, h); seg(L, y, R, y, c, a, 1); seg(L, y + h, R, y + h, c, a, 1); };
  const prints = (x0, x1, y, c = GOLD, a = 0.95, gap = 19) => { for (let x = x0, n = 0; x < x1; x += gap, n++) { ell(x, y + (n % 2) * 8, 5, 2.4); fill(`rgba(${c},${a})`); } };
  /** 说话：几道波纹从嘴边飘出去 */
  const say = (x, y, dir, now, c = LAMP, a = 1, far = 30) => { for (let n = -1; n <= 1; n++) { const q = dir + n * 0.42, P = []; for (let d = 10; d <= 12 + far * (n ? 0.8 : 1.1); d += 2) { const w = Math.sin(d * 0.42 - now * 5 + n) * 2.2 * Math.min(1, (d - 9) / 8); P.push([x + Math.cos(q) * d - Math.sin(q) * w, y + Math.sin(q) * d + Math.cos(q) * w]); } path(P); ink(c, a * (n ? 0.65 : 0.95), 1.4); } };
  const night = (y, c = 1) => { sky(c); hills(y - 1, L, R, 0.8); ground(y); };
  /** 一团没有形状的黑影，边上发红，一直在翻动 */
  const murk = (x, y, r, now, a = 1) => dim(a, () => { glow(x, y, r * 2, r * 1.6, RED, 0.5); for (const [z, c, o] of [[1.16, 'rgba(18,6,12,0.55)', 0.35], [1, 'rgba(12,5,10,0.94)', 0.95]]) { const P = []; for (let n = 0; n <= 60; n++) { const t = (n / 60) * TAU, q = r * z * (1 + 0.15 * Math.sin(t * 3 + now * 1.7) + 0.1 * Math.sin(t * 5 - now * 2.3) + 0.06 * Math.sin(t * 8 + now * 3)); P.push([x + Math.cos(t) * q * 1.3, y + Math.sin(t) * q * 0.72]); } path(P); g.closePath(); fill(c); ink(RED, o, 1.5); } for (let n = 0; n < 4; n++) { const u = x + (n - 1.5) * r * 0.55, v = y + ((n % 2) - 0.5) * r * 0.5; path(curve(u - r * 0.3, v, u + Math.sin(now + n) * 4, v - r * 0.3, u + r * 0.32, v + 2)); ink(RED, 0.4, 1.1); } });
  const bow = (x, y, k, rot, pull = 0, arrow = 1, a = 1) => dim(a, () => at(x, y, rot, () => { g.scale(k, k); const s = -8 - pull * 26; g.beginPath(); g.moveTo(-8, -44); g.bezierCurveTo(16 - pull * 6, -30, 16 - pull * 6, 30, -8, 44); ink('150,104,62', 1, 4.4); g.beginPath(); g.moveTo(-8, -44); g.bezierCurveTo(16 - pull * 6, -30, 16 - pull * 6, 30, -8, 44); ink(GOLD, 0.95, 1.2); path([[-8, -44], [s, 0], [-8, 44]]); ink(WHITE, 0.95, 1); if (arrow) { seg(s, 0, s + 56, 0, GOLD, 1, 1.7); poly([[s + 54, -4], [s + 66, 0], [s + 54, 4]], '#c8d4f2', GOLD, 1, 0.9); for (let n = 0; n < 3; n++) for (const e of [-1, 1]) seg(s + 3 + n * 3.4, 0, s - 1 + n * 3.4, e * 4.6, WHITE, 0.9, 0.9); } }));
  const arrow = (x, y, rot, k = 1, a = 1) => dim(a, () => at(x, y, rot, () => { g.scale(k, k); seg(-26, 0, 20, 0, GOLD, 1, 1.7); poly([[19, -4], [31, 0], [19, 4]], '#c8d4f2', GOLD, 1, 0.9); for (let n = 0; n < 4; n++) for (const e of [-1, 1]) seg(-24 + n * 3.4, 0, -28 + n * 3.4, e * 4.8, WHITE, 0.9, 0.9); }));
  return { ...P, box, poly, sh, glow, dim, ground, mind, folk, flames, rays, tree, hut, tuft, tufts, bowl, robe, lamp, pot, road, prints, say, night, murk, bow, arrow };
}

export const BEATS = [
  { at: '一个人草率地判定是非', set: 'verdict', dur: 6.5, p: { hasty: 1 } },
  { at: '有智慧的人不一样', set: 'verdict', dur: 7, p: { look: 1 } },
  { at: '他不草率', set: 'guide', dur: 7, p: {} },
  { at: '一个人不因为说得多就算智者', set: 'talk', dur: 7, p: {} },
  { at: '安稳、没有怨恨', set: 'safe', dur: 7.5, p: {} },
  { at: '记得经文的人也一样', set: 'climb', dur: 7.5, p: {} },
  { at: '头发白了', set: 'old', dur: 7, p: { years: 1 } },
  { at: '心中有真实', set: 'old', dur: 7, p: { years: 1, clean: 1 } },
  { at: '单凭能说会道', set: 'root', dur: 6.5, p: { show: 1 } },
  { at: '连根拔起', set: 'root', dur: 7, p: { show: 1, pull: 1 } },
  { at: '剃了光头也不算沙门', set: 'shave', dur: 7, p: {} },
  { at: '大大小小的恶', set: 'calm', dur: 7.5, p: {} },
  { at: '他不因为向别人乞食', set: 'alms', dur: 7.5, p: {} },
  { at: '把福和恶都放到一边', set: 'aside', dur: 7.5, p: {} },
  { at: '单靠沉默不算牟尼', set: 'mute', dur: 7, p: {} },
  { at: '像拿起一杆秤', set: 'scale', dur: 7, p: { pick: 1 } },
  { at: '谁能衡量这个世界', set: 'scale', dur: 7, p: { pick: 1, world: 1 } },
  { at: '伤害生命的人', set: 'harm', dur: 6.5, p: { aim: 1 } },
  { at: '对一切生命不伤害', set: 'harm', dur: 7, p: { aim: 0, peace: 1 } },
  { at: '守戒和持誓', set: 'enough', dur: 7, p: {} },
  { at: '我已触到出离的快乐', set: 'bliss', dur: 7, p: {} },
  { at: '在烦恼还没灭尽以前', set: 'ember', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { verdict: { hasty: 0, look: 0 }, old: { years: 0, clean: 0 }, root: { show: 0, pull: 0 }, scale: { pick: 0, world: 0 }, harm: { aim: 0, peace: 0 } });

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { arrow, bird, bow, bowl, box, deer, dim, flames, folk, glow, ground, hut, mind, night, poly, pot, prints, rays, road, robe, say, sh, tree, tuft, tufts } = dharma(K);
  return {
    // 两边各带来一只盖着的罐子：草率的人不揭盖就判；有智慧的人两边都揭开看
    verdict({ s, now, p, B }) {
      night(216); tufts(226, 60, 26); tree(200, 218, 0.98, now);
      const look = p.look, fall = B.p.look ? 1 - ramp(s, 0, 1) : ramp(s, 1.2, 2), J = [200, 186];
      poly([[160, 214], [240, 214], [252, 226], [148, 226]], '#2a3658', LAMP, 0.9, 1.3); box(148, 226, 104, 7, '#1c2746', LAMP, 0.7, 1);
      for (const e of [-1, 1]) for (let n = 0; n < 5; n++) folk(200 + e * (132 + (n % 3) * 20 + (n > 2 ? 9 : 0)), 206 + (n > 2 ? 20 : 0), 4.4, LAMP, e < 0 ? lerp(1, 0.4, fall) : 1);
      const lid = 26 * look, up = look;
      if (up > 0.05) { glow(112, 196, 44, 60, GOLD, 0.7 * up); glow(288, 196, 44, 60, RED, 0.75 * up); for (let n = 0; n < 9; n++) { const t = mod(now * 0.25 + n / 9, 1); light(112 + Math.sin(n * 2.4 + now) * 10, 204 - t * 38, 1.8, GOLD, up * Math.sin(Math.PI * t)); g.beginPath(); g.arc(288 + Math.sin(n * 1.9 + now) * 11, 204 - t * 40, 3 + t * 5, 0, TAU); ink(RED, 0.7 * up * Math.sin(Math.PI * t), 1.3); } }
      pot(112, 246, 1.1, { lid, rot: -1.35 * fall }); pot(288, 246, 1.1, { lid });
      const hit = B.p.look ? 0 : ramp(s, 0.7, 1.4); if (hit > 0) { path(part(curve(J[0] - 8, J[1], 150, 176, 122, 222), hit)); ink(RED, 0.95 * p.hasty, 2.6); }
      if (look > 0.05) for (const e of [-1, 1]) { path(part(curve(J[0] + e * 10, J[1], 200 + e * 60, 176, 200 + e * 84, 200), look)); ink(GOLD, 0.9 * look, 1.8); }
      mind(...J, 8.5, now, { red: 0.55 * p.hasty * (1 - look), gold: look }); if (look > 0.4) ring(...J, 15, GOLD, 0.7 * look, 1);
    },
    guide({ s, now }) {
      night(178); for (const [x, k] of [[-300, 0.6], [-120, 0.7], [52, 0.55], [352, 0.62], [560, 0.7]]) tree(x, 182, k, now); road(204, 46, GOLD, 0.95, 'rgba(96,78,48,0.55)'); tufts(262, 26, 24);
      const x = lerp(140, 300, ramp(s, 0.3, 6.6)); glow(x + 40, 226, 130, 40, GOLD, 0.45); prints(-420, x - 10, 222, GOLD, 0.35);
      for (let n = 0; n < 12; n++) { const [q, w] = RND[n], j = ramp(s, 0.2 + n * 0.12, 2.6 + n * 0.12), y0 = n % 2 ? 268 : 190, fx = x - 30 - n * 22 - q * 6; folk(fx, lerp(y0, 218 + w * 18, j), 4.4, LAMP); }
      mind(x, 220, 9.5, now, { gold: 1 }); rays(x, 220, 15, 24, now, 1);
    },
    talk({ s, now }) {
      night(226); hut(20, 226, 1, ORA, now); tufts(238, 40, 22, 40);
      const X = 92, Y = 204; box(X - 24, Y + 14, 48, 7, '#4a3040', ORA, 0.9, 1.1);
      // 话一长条一长条地飘出去，越堆越满；说话的那点光越来越小
      for (let n = 0; n < 11; n++) { const on = ramp(s, n * 0.36, 2.4 + n * 0.36), h = 182 - n * 14; if (on <= 0) continue; const P = [...curve(X + 11, Y - 5, X + 22 + n * 2, h, X + 65 + n * 5, h, 16), ...Array.from({ length: 62 }, (_, m) => [X + 65 + n * 5 + m * 7, h + Math.sin(m * 0.55 - now * 3 + n * 1.7) * Math.min(5, 1 + m * 0.6)])]; path(part(P, on)); ink(n % 3 ? LAMP : PALE, 0.8 - n * 0.02, 1.7); }
      for (let n = 0; n < 6; n++) folk(226 + n * 27, 240 + (n % 2) * 12, 4.2, LAMP, 0.75);
      mind(X, Y, lerp(8.5, 4.6, ramp(s, 1, 6)), now, { a: lerp(1, 0.75, ramp(s, 1, 6)) });
    },
    safe({ s, now }) {
      const k = ramp(s, 2.2, 6.4), X = 200, Y = 188; sky(0.8); moon(318, 44, 0.35 + 0.65 * k); hills(214, L, R, 0.7); ground(216);
      for (const [x, z] of [[-330, 0.9], [-210, 1.1], [-90, 0.95], [28, 1], [372, 1.05], [490, 0.9], [620, 1.1]]) tree(x, 220, z, now, { c: '#16283a', line: PALE, a: 0.95 });
      // 害怕：黑影从树后压过来；怨恨：红的飞过来。都到不了他跟前
      for (let n = 0; n < 8; n++) { const e = n % 2 ? 1 : -1, d = lerp(62, 120, k) + (n >> 1) * 38, x = X + e * d, h = 74 + (n % 3) * 18, w = Math.sin(now * 1.3 + n) * 5; dim(1 - k, () => { for (let m = 0; m < 5; m++) glow(x - e * m * m * 1.3 + w * m * 0.3, 212 - (h * m) / 4.4, 34 - m * 2, 32, '3,5,12', 1); g.beginPath(); g.moveTo(x - 17, 220); g.bezierCurveTo(x - 24, 180, x - 30 * e - 14 + w, 232 - h, x - 22 * e + w, 200 - h); g.bezierCurveTo(x - 6 * e + 16 + w, 196 - h, x + 22, 180, x + 18, 220); ink(MIST, 0.5, 1.1); }); }
      for (let n = 0; n < 14; n++) { const t = mod(now * 0.33 + n / 14, 1), a = Math.PI + (n / 13) * Math.PI, stop = lerp(24, 62, k), d = lerp(190, stop, t); const x = X + Math.cos(a) * d, y = Y + 14 + Math.sin(a) * d * 0.8; dim(Math.sin(Math.PI * t) * (1 - k), () => { seg(x, y, x + Math.cos(a) * 14, y + Math.sin(a) * 12, RED, 0.9, 1.8); light(x, y, 2.4, RED, 1); }); }
      glow(X, Y, 150, 90, GOLD, 0.2 + 0.35 * k); for (let n = 0; n < 3; n++) ring(X, Y, 20 + n * lerp(6, 17, k), GOLD, 0.75 - n * 0.16, 1.2); box(X - 26, 205, 52, 8, '#2a3658', LAMP, 0.9, 1.2); mind(X, Y, 9, now, { gold: 1 });
    },
    climb({ s, now }) {
      night(236); tufts(246, 36, 24); const pts = [[-60, 238], [40, 234], [96, 206], [150, 196], [196, 158], [246, 144], [286, 104], [318, 92]], H = (x) => { for (let n = 1; n < pts.length; n++) if (x <= pts[n][0]) return lerp(pts[n - 1][1], pts[n][1], (x - pts[n - 1][0]) / (pts[n][0] - pts[n - 1][0])); return 92; };
      path([...pts, [360, 128], [420, 176], [470, 236], [-60, 240]]); g.closePath(); fill('#1d2947'); ink(LAMP, 1, 1.6); for (let n = 0; n < 34; n++) { const [q, w, e] = RND[n + 60], x = 60 + q * 340, y = Math.max(H(Math.min(x, 318)) + 14, 120 + w * 110); if (y < 230) path([[x, y], [x + 8 + e * 12, y + 5], [x + 12 + e * 14, y + 12]]), ink(PALE, 0.35, 0.8); }
      const k = ramp(s, 1.6, 6.8), x = lerp(58, 312, k), y = H(x) - 13, hear = 1 - ramp(s, 1.2, 1.9);
      for (let m = 0; m < 4; m++) seg(20 + m * 24, lerp(120, y - 4, ramp(s, 0, 1.6)) - 0, 34 + m * 24, lerp(120, y - 4, ramp(s, 0, 1.6)), GOLD, hear, 2.2); // 只听见短短一句
      for (let px = 62, n = 0; px < x - 8; px += 17, n++) { const py = H(px); ell(px, py + 5 + (n % 2) * 5, 5, 2.4, -0.4); fill(`rgba(${GOLD},0.95)`); }
      glow(x, y, 60 + 70 * k, 60 + 40 * k, GOLD, 0.2 + 0.4 * k); mind(x, y, lerp(6, 10, k), now, { gold: 0.3 + 0.7 * k }); rays(x, y, 15, 26, now, ramp(k, 0.8, 1));
    },
    old({ s, now, p, B }) {
      const c = p.clean, X = 200, Y = 184; night(218); hut(76, 218, 1.25, ORA, now); tree(330, 222, 0.9, now, { bare: 0.72 * p.years, c: '#5a4a34', line: ORA }); tufts(232, 40, 24, 90);
      for (let n = 0; n < 12; n++) { const [q, w, e] = RND[n + 110], t = B.p.clean ? 1 : cl(s / 5 - e * 0.5, 0, 1); ell(lerp(300 + q * 60, 262 + q * 130, t), lerp(110 + w * 40, 228 + w * 26, t), 5, 2.4, q * 6 + t * 3); fill('#5a4a34'); ink(ORA, 0.8, 0.8); }
      // 一年一年的月亮从头上过去
      const go = B.p.clean ? 1 : ramp(s, 0, 5.6); for (let n = 0; n < 9; n++) { const on = ramp(go * 9, n, n + 1), a = Math.PI + ((n + 0.5) / 9) * Math.PI, x = X + Math.cos(a) * 156, y = 128 + Math.sin(a) * 98, ph = (n % 5) / 4; dim(on * (1 - 0.45 * c), () => { ell(x, y, 9, 9); fill('#e9d7a6'); ink(GOLD, 0.9, 1); if (ph < 1) { ell(x - 6 * ph - 2, y - 1, 8.6 - ph * 2, 8.8); fill('#0f1830'); } }); }
      box(X - 22, Y + 18, 44, 9, '#3a2c34', ORA, 0.9, 1.2); for (const e of [-1, 1]) seg(X + e * 16, Y + 27, X + e * 18, 218, ORA, 0.9, 2); g.beginPath(); g.moveTo(X + 32, 220); g.lineTo(X + 28, Y - 14); g.quadraticCurveTo(X + 28, Y - 23, X + 20, Y - 20); ink('190,140,90', 1, 2.4);
      // 心里的污垢掉下来，空的圈里亮起金光
      const y0 = Y + 2; for (let n = 0; n < 9; n++) { const [q, w, e] = RND[n + 140], f = ease(cl(c * 1.7 - e * 0.6)), a = q * TAU; if (!p.years) break; ell(lerp(X + Math.cos(a) * 8, X - 44 + q * 88, f), lerp(y0 + Math.sin(a) * 8, 238 + w * 12, f), 3 + w * 2, 2.4 + w * 1.6); fill(`rgba(98,44,44,${0.95 * p.years})`); }
      { const tx = X - 52, ty = 232; for (let n = 0; n < 9; n++) { const e = n - 4; g.beginPath(); g.moveTo(tx - 24, ty - 3 + e * 0.8); g.bezierCurveTo(tx - 6, ty - 16 + e * 1.5, tx + 6, ty + 17 + e * 1.5, tx + 22, ty + 1 + e * 1.1); g.quadraticCurveTo(tx + 32, ty - 8 + e * 0.8, tx + 37 - (n % 3) * 4, ty + 3 + e * 0.5); ink(WHITE, 0.85 * p.years, 1.4); } } // 落下来的一束白发，搁在地上，不挂在光上
      glow(X, y0, 90, 80, GOLD, 0.5 * c); mind(X, y0, lerp(8, 3, p.years) + 7 * c, now, { gold: c, a: Math.max(1 - p.years * 0.75, c) });
    },
    root({ s, now, p }) {
      const gy = 148, X = 200, pull = p.pull; sky(1); hills(gy, L, R, 0.7); g.fillStyle = '#1a1c2e'; g.fillRect(L, gy, R - L, 500); seg(L, gy, R, gy, PALE, 0.9, 1.4); for (let n = 0; n < 90; n++) { const [q, w, e] = RND[n + 100]; ell(L + q * (R - L), gy + 10 + w * 140, 1.5 + e * 3, 1 + e * 1.6, q); ink(PALE, 0.25, 0.7); } tufts(gy + 1, 3, 40);
      // 地上：开得很好看的一株花
      const st = curve(X, gy, X - 8, 104, X + 4, 66); path(st); ink(LEAF, 1, 3); for (const [y, e] of [[126, -1], [112, 1], [94, -1]]) { sh([[X - 2, y], [X + e * 22, y - 20, X + e * 44, y - 8], [X + e * 22, y + 4, X - 2, y]], '#24504c', LEAF, 1, 1.2); }
      const petal = (r, w, h, c, m, o) => { for (let n = 0; n < m; n++) at(X + 4, 62, (n / m) * TAU + o + Math.sin(now * 0.7) * 0.05, () => { ell(0, -r, w, h); fill(c); ink('255,206,190', 1, 1.1); }); }; petal(21, 15, 20, '#7a3f55', 5, -0.31); for (let n = 0; n < 5; n++) { const a = (n / 5) * TAU - Math.PI / 2 - 0.31 + 0.31; for (const d of [-0.16, 0, 0.16]) seg(X + 4 + Math.cos(a + d) * 12, 62 + Math.sin(a + d) * 12, X + 4 + Math.cos(a + d) * 32, 62 + Math.sin(a + d) * 32, '255,206,190', 0.45, 0.9); } for (let n = 0; n < 9; n++) { const a = n * 0.7; ell(X + 4 + Math.cos(a) * 13, 62 + Math.sin(a) * 13, 1.8, 1.8); fill('#ffe29e'); }
      mind(X + 4, 62, 7.5, now, { gold: pull, a: 1 });
      // 地下：三条红的根（嫉妒、吝啬、狡猾），一条条断开、拔出来
      const R0 = [[[X, gy], [X - 34, 178], [X - 96, 178], [X - 124, 230]], [[X, gy], [X - 6, 190], [X + 14, 214], [X - 6, 262]], [[X, gy], [X + 40, 176], [X + 92, 190], [X + 128, 236]]];
      R0.forEach(([a, b, c, d], n) => { const k = ease(cl(pull * 2 - n * 0.45)), on = cl(p.show * 1.8 - n * 0.3), dx = lerp(0, [-60, 58, 70][n], k), dy = lerp(0, [-52, -76, -60][n], k); dim(on, () => at(X + dx, gy + dy + (k > 0 ? Math.sin(Math.PI * k) * -36 : 0), [0.5, -1.25, -0.5][n] * k, () => { const q = (pt) => [pt[0] - X, pt[1] - gy]; const w = Math.sin(now * 1.6 + n) * 3 * (1 - k); const line = (lw, col, al) => { g.beginPath(); g.moveTo(...q(a)); g.bezierCurveTo(...q(b), q(c)[0] + w, q(c)[1], ...q(d)); ink(col, al, lw); }; line(8, '92,34,36', 1); line(2, RED, lerp(1, 0.45, k)); for (let m = 1; m < 5; m++) { const t = m / 5, u = 1 - t, f = (i) => u * u * u * q(a)[i] + 3 * u * u * t * q(b)[i] + 3 * u * t * t * q(c)[i] + t * t * t * q(d)[i]; const e = m % 2 ? 1 : -1; g.beginPath(); g.moveTo(f(0), f(1)); g.quadraticCurveTo(f(0) + e * 10, f(1) + 8, f(0) + e * 14, f(1) + 22); ink(RED, lerp(0.85, 0.35, k), 1.5); } })); });
      glow(X, gy + 26, 90, 60, RED, 0.35 * p.show * (1 - pull)); if (pull > 0.4) { const k = ramp(pull, 0.4, 1); glow(X + 4, 62, 130, 100, GOLD, 0.45 * k); for (const e of [-2, -1, 0, 1, 2]) { path(part(curve(X, gy, X + e * 8, gy + 34, X + e * 26, gy + 66), k)); ink(GOLD, 0.9, 1.8); } }
    },
    shave({ s, now }) {
      night(216); robe(272, 346, 96, 188, now); for (const x of [246, 372]) seg(x, 88, x, 218, PALE, 0.9, 2.6); tree(40, 220, 0.95, now); const X = 178, Y = 172;
      box(X - 26, Y + 20, 52, 9, '#3a2c34', ORA, 0.9, 1.2); for (const e of [-1, 1]) seg(X + e * 19, Y + 29, X + e * 21, 217, ORA, 0.9, 2.2);
      // 头发一绺一绺落下来
      for (let n = 0; n < 16; n++) { const [q, w, e] = RND[n + 210], t = ease(cl((s - n * 0.2) / 1.5)), a = Math.PI * (1.05 + (n / 15) * 0.9), x0 = X + Math.cos(a) * 15, y0 = Y + Math.sin(a) * 15; at(lerp(x0, X - 74 + q * 140, t), lerp(y0, 226 + w * 20, t), lerp(a + Math.PI / 2, q * 3, t), () => { g.beginPath(); g.moveTo(-8, 0); g.bezierCurveTo(-3, -8, 4, 6, 10, -2); ink('150,160,200', 0.95, 3.4); g.beginPath(); g.moveTo(-8, 0); g.bezierCurveTo(-3, -8, 4, 6, 10, -2); ink('14,18,36', 1, 1.7); }); }
      // 铜剃刀与一碗水
      at(262, 238, -0.25, () => { sh([[-20, 0], [-16, -13, 4, -13], [10, -12, 12, -4], [2, 3, -20, 0]], '#8a6a34', GOLD, 1, 1.3); seg(11, -6, 30, -3, '150,104,62', 1, 4); seg(-17, 0, 3, 1.5, WHITE, 0.9, 1); }); bowl(120, 238, 0.62); ell(120, 233, 11, 2.2); fill('#46689a');
      // 头剃光了，里面的火还是一样烧
      const b = 0.6 + 0.4 * ramp(s, 2.5, 6); glow(X, Y, 90, 80, RED, 0.55 * b); flames(X, Y, 9, 10 + 16 * b, b, now); mind(X, Y, 8.5, now, { red: 0.9 });
    },
    calm({ s, now }) {
      const k = 1 - ramp(s, 1.2, 5.6), gy = 158, X = 200; sky(1); moon(92, 50, 1); hills(gy, L, R, 0.9);
      const wave = (x, n) => gy + 8 + n * 15 + k * ((7 + n * 1.6) * Math.sin(x * (0.05 - n * 0.003) + now * (1.7 + n * 0.1) + n * 1.9) + 5 * Math.sin(x * 0.13 - now * 2.6 + n)) ;
      for (let n = 0; n < 9; n++) { const pts = []; for (let x = L; x <= R; x += 6) pts.push([x, wave(x, n)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(`rgba(${Math.round(lerp(18, 74, k))},${Math.round(lerp(38, 26, k))},${Math.round(lerp(76, 40, k))},0.92)`); path(pts); ink(k > 0.5 ? RED : LAMP, k > 0.5 ? 0.9 : lerp(0.35, 0.6, k), lerp(0.8, 1.8, k)); }
      const q = 1 - k; for (let n = 0; n < 12; n++) { const w = (22 - n * 1.3) * q, y = 212 + n * 5; seg(X - w, y, X + w, y, GOLD, 0.75 * q * (1 - n * 0.06), 1.3); } poly([[X - 74, 210], [X - 62, 194], [X - 40, 190], [X - 24, 180], [X + 22, 179], [X + 38, 186], [X + 62, 190], [X + 82, 210]], '#26345c', LAMP, 1, 1.5); for (let n = 0; n < 6; n++) seg(X - 34 + n * 13, 192, X - 28 + n * 13, 204, PALE, 0.35, 0.9);
      glow(X, 166, 110, 90, GOLD, 0.5 * q); flames(X, 166, 9, 14 * k, k, now); mind(X, 166, 9.5, now, { red: 0.8 * k, gold: q }); for (let n = 0; n < 3; n++) ring(X, 166, 18 + n * 9, GOLD, (0.7 - n * 0.18) * q, 1);
    },
    alms({ s, now }) {
      night(194); const doors = [66, 200, 334]; for (const x of [-340, -205, -70, 470, 605, 740]) hut(x, 196, 1.35, ORA, now); doors.forEach((x) => hut(x, 196, 1.7, ORA, now)); road(214, 44); const k = ramp(s, 0.3, 6.6) * 3, st = Math.min(2, Math.floor(k)), f = k >= 3 ? 1 : ease(cl((k - st) * 2.2)), x = lerp([-10, 66, 200][st], doors[st], f), got = Math.min(3, st + (k - st > 0.75 ? 1 : 0));
      doors.forEach((d, n) => { folk(d + 20, 200, 4, LAMP, 1); const t = cl((k - n - 0.45) * 3.2); if (t > 0 && t < 1) { ell(lerp(d + 16, d, t), lerp(196, 224, t) - Math.sin(Math.PI * t) * 10, 4, 3.6); fill('#dfe4f2'); } });
      glow(x, 210, 60, 50, RED, 0.35); for (let n = 0; n < 6; n++) { const t = n * 1.05 + now * 0.6; g.beginPath(); g.arc(x + Math.cos(t) * 13, 208 + Math.sin(t) * 9, 6, t, t + 2.4); ink(RED, 0.75, 1.3); } mind(x, 208, 7.5, now, { red: 0.4 }); bowl(x, 232, 0.72, got / 3);
    },
    aside({ s, now }) {
      night(186); tree(20, 190, 0.8, now); tree(378, 190, 0.72, now); for (const x of [-260, 560]) tree(x, 190, 0.8, now); road(206, 40, GOLD, 0.8); const x = lerp(70, 316, ramp(s, 0.3, 6.8)), drop = ramp(x, 150, 184), Y = 212;
      const sack = (sx, sy, c, line) => { sh([[sx - 13, sy], [sx - 18, sy - 14, sx - 4, sy - 20], [sx - 8, sy - 26], [sx + 8, sy - 26], [sx + 4, sy - 20], [sx + 18, sy - 14, sx + 13, sy], [sx, sy + 3, sx - 13, sy]], c, line, 1, 1.4); seg(sx - 5, sy - 20, sx + 5, sy - 20, line, 1, 1.6); };
      const bx = drop < 1 ? x : 184; glow(lerp(bx, 164, drop), 188, 40, 34, GOLD, 0.6); sack(lerp(bx - 20, 160, drop), lerp(214, 198, drop), '#6d5128', GOLD); prints(-420, x - 12, 222, x > 184 ? GOLD : LAMP, 0.6);
      glow(lerp(bx, 172, drop), 262, 44, 30, RED, 0.5); sack(lerp(bx + 20, 172, drop), lerp(222, 272, drop), '#4a2024', RED);
      const k = drop; glow(x, Y, 100, 70, GOLD, 0.45 * k); mind(x, Y, lerp(6.5, 10, k), now, { gold: k }); rays(x, Y, 15, 25, now, ramp(x, 240, 300)); bowl(x, Y + 22, 0.55, 0.5);
    },
    mute({ s, now }) {
      night(216); tree(200, 220, 1.05, now); tufts(232, 44, 24, 30); const X = 200, Y = 192, k = ramp(s, 0.8, 5.6);
      for (const [x, y] of [[58, 214], [96, 236], [304, 236], [342, 214]]) { folk(x, y, 5, LAMP); say(x, y, x < 200 ? -0.15 : Math.PI + 0.15, now + x, LAMP, 0.9, 42); }
      box(X - 24, 208, 48, 7, '#4a3040', ORA, 0.9, 1.1); mind(X, Y, 8, now, { a: 1 - 0.72 * k });
      for (let n = 0; n < 9; n++) { const a = n * 0.7 + now * 0.2; glow(X + Math.cos(a) * 22, Y - 8 + Math.sin(a) * 16, 46, 38, '84,80,108', 0.55 * k); } mind(X, Y, 6, now, { a: 0.35 * k }); for (let n = 0; n < 6; n++) { const P = []; for (let t = 0; t < 4.6; t += 0.2) { const r = 9 + n * 5 + t * 2, a = t + n * 1.3 + now * 0.35; P.push([X + (n - 2.5) * 7 + Math.cos(a) * r * 0.75, Y - 10 + (n % 3) * 9 + Math.sin(a) * r * 0.62]); } path(P); ink(MIST, 0.75 * k, 1.3); }
    },
    scale({ s, now, p }) {
      const w = p.world, tip = lerp(0.16 * p.pick, 0.012 * Math.sin(now * 1.2), w), X = 200, Y = 74; night(244); tufts(256, 24, 20); const hw = 106, ends = [-1, 1].map((e) => [X + e * hw * Math.cos(tip), Y + 18 - e * hw * Math.sin(tip)]);
      tree(-30, 250, 1.2, now); g.beginPath(); g.moveTo(-28, 190); g.bezierCurveTo(6, 70, 110, 62, 226, 58); ink(PALE, 1, 8); g.beginPath(); g.moveTo(-28, 190); g.bezierCurveTo(6, 70, 110, 62, 226, 58); ink('36,48,82', 1, 5.6); for (let n = 0; n < 9; n++) { ell(150 + n * 11, 58 + (n % 2 ? 7 : -7), 7, 4, n % 2 ? 0.7 : -0.7); fill('#24504c'); ink(LEAF, 0.8, 0.8); } seg(X, 60, X, Y + 18, GOLD, 1, 1.8); path([[ends[0][0], ends[0][1]], [X, Y + 18], [ends[1][0], ends[1][1]]]); ink('150,104,62', 1, 6); path([[ends[0][0], ends[0][1]], [X, Y + 18], [ends[1][0], ends[1][1]]]); ink(GOLD, 1, 1.4); ell(X, Y + 18, 4, 4); fill('#8a6a34'); ink(GOLD, 1, 1.2);
      ends.forEach(([x, y], n) => { const py = y + 96; for (const e of [-1, -0.2, 1]) seg(x, y, x + e * 40, py, GOLD, 0.8, 1); 
        dim(1 - w, () => { if (!n) { for (let m = 0; m < 22; m++) { const r = m < 10 ? 0 : m < 17 ? 1 : 2, q = m - [0, 10, 17][r], c = [10, 7, 5][r]; ell(x + (q - (c - 1) / 2) * 6.6, py - 4 - r * 5, 3.8, 3); fill('#e2bf6e'); ink('255,240,200', 0.9, 0.7); } glow(x, py - 10, 50, 36, GOLD, 0.6); for (let m = 0; m < 6; m++) { const t = mod(now * 0.22 + m / 6, 1), q = curve(x, py - 12, x + 30, 160, X - 8, 208, 20)[Math.floor(t * 20)]; ell(q[0], q[1], 3.2, 2.6); fill(`rgba(255,226,158,${p.pick * Math.sin(Math.PI * t)})`); } } else for (let m = 0; m < 9; m++) { const [q, u, e] = RND[m + 300], t = ease(cl(p.pick * 1.7 - u * 0.6)); at(lerp(x - 24 + (m % 5) * 12, x - 34 + q * 78, t), lerp(py - 5 - (m > 4 ? 8 : 0), 256 + e * 12, t), q * 6, () => { sh([[-8, 1], [-7, -7, 1, -6], [9, -6, 8, 1], [6, 7, -1, 5], [-8, 6, -8, 1]], '#4a2428', RED, 0.95, 1.1); }); } });
        // 两个世界：左边这一世的屋子和树，右边死后要去的地方，隔着云
        dim(w, () => { if (!n) { ell(x, py - 2, 38, 7); fill('#22443f'); ink(LEAF, 0.9, 1); hut(x - 13, py - 3, 0.8, ORA, now); tree(x + 20, py - 3, 0.34, now); folk(x + 5, py - 8, 3, LAMP); } else { glow(x, py - 26, 50, 44, '150,170,240', 0.5); for (const [dx, dy, r] of [[-22, -8, 16], [20, -9, 17], [0, -16, 22]]) { ell(x + dx, py + dy, r, r * 0.6); fill('#22305a'); ink(LAMP, 0.9, 1.1); } for (let m = 0; m < 7; m++) { const [q, u] = RND[m + 320]; light(x - 30 + q * 60, py - 28 - u * 30, 1.6, LAMP, 0.6 + 0.3 * Math.sin(now * 2 + m)); } ell(x + 8, py - 56, 8, 8); fill('#e9d7a6'); ell(x + 11, py - 58, 7, 7); fill('#1a2850'); } });
        g.beginPath(); g.moveTo(x - 41, py); g.quadraticCurveTo(x, py + 20, x + 41, py); g.closePath(); fill('#6d5128'); ink(GOLD, 1, 1.6); });
      glow(X, 214, 90, 60, GOLD, 0.5); mind(X, 214, 9.5, now, { gold: 1 }); ring(X, 214, 16, GOLD, 0.6, 1);
    },
    harm({ s, now, p, B }) {
      const k = p.peace, a = p.aim, run = B.p.peace ? 1 - ramp(s, 1.4, 5.4) : ramp(s, 1.4, 6); night(206); tree(12, 210, 0.95, now); tree(392, 208, 0.7, now); for (const x of [-230, 560]) tree(x, 210, 0.9, now); tufts(222, 50, 30, 60);
      const X = 96, Y = 184; for (const [x, y, z, d] of [[206, 222, 0.92, 74], [262, 240, 1, 96]]) deer(x + run * d, y, z, run > 0.02 && run < 0.98 ? now * 9 : 0, k > 0.95 ? 0.75 : 0);
      for (let n = 0; n < 5; n++) bird(lerp(150 + n * 34, 250 + n * 44, run), lerp(k ? 150 + (n % 2) * 14 : 150, 74 + (n % 3) * 18, run), 0.75, now * (run > 0.05 ? 9 : 4) + n, 0.95);
      const fly = B.p.peace ? 0 : ramp(s, 3.4, 4.8); bow(X + 30, Y, 1, 0, (1 - fly) * a, a > 0.4 && fly < 0.02 ? 1 : 0, 1 - ramp(k, 0, 0.35)); if (fly > 0.02 && k < 0.05) arrow(lerp(X + 40, 236, fly), lerp(Y, 226, fly * fly), 0.62 * fly, 1); if (k > 0.3) at(X + 8, 246, 1.5, () => bow(0, 0, 0.86, 0, 0, 0, ramp(k, 0.3, 0.8)));
      glow(X, Y, 80, 70, RED, 0.5 * (1 - k)); glow(X, Y, 220, 90, GOLD, 0.4 * k); if (k < 0.5) flames(X, Y, 9, 10, 1 - k * 2, now); mind(X, Y, 9, now, { red: 0.9 * (1 - k), gold: k }); if (k > 0) for (let n = 0; n < 3; n++) { const t = mod(now * 0.12 + n / 3, 1); g.beginPath(); g.ellipse(X, Y + 16, 24 + t * 220, 12 + t * 50, 0, 0, TAU); ink(GOLD, 0.6 * Math.sin(Math.PI * t) * k, 1.1); }
    },
    enough({ s, now }) {
      sky(1); hills(214, L, R, 0.7); ground(216); const on = (n) => ramp(s, 0.2 + n * 1.2, 1.4 + n * 1.2), xs = [62, 154, 246, 340]; for (const x of [-120, 470, 590]) tree(x, 220, 0.8, now); 
      xs.forEach((x, n) => { glow(x, 176, 52, 60, GOLD, 0.4 * on(n)); });
      dim(0.35 + 0.65 * on(0), () => { for (const e of [-1, 1]) seg(xs[0] + e * 38, 116, xs[0] + e * 38, 217, PALE, 0.9, 2.2); robe(xs[0] - 26, xs[0] + 26, 122, 190, now, { wire: 12 }); });
      dim(0.35 + 0.65 * on(1), () => { for (let n = 0; n < 11; n++) { const y = 211 - n * 3.6, w = 39 - (n * 7) % 4; box(xs[1] - w, y - 2.6, w * 2, 2.8, n % 2 ? '#a88a50' : '#8d7140', '60,42,24', 0.9, 0.6); } for (const e of [-15, 15]) seg(xs[1] + e, 172, xs[1] + e, 212, RED, 0.95, 1.6); at(xs[1] - 2, 160, -0.16, () => { box(-40, -4, 80, 8, '#b89a5c', GOLD, 1, 1); for (let m = 0; m < 3; m++) for (let q = -34; q < 34; q += 9) seg(q, -2 + m * 2, q + 5 + (m + q) % 3, -2 + m * 2, '60,42,24', 0.9, 0.8); for (const e of [-15, 15]) { ell(e, 0, 1.4, 1.4); fill('#0f1830'); } }); }); // 一叠用绳子扎好的贝叶
      dim(0.35 + 0.65 * on(2), () => { box(xs[2] - 28, 206, 56, 8, '#4a3040', ORA, 0.9, 1.1); for (let n = 0; n < 3; n++) ring(xs[2], 184, 13 + n * 9, GOLD, 0.75 - n * 0.18, 1); light(xs[2], 184, 6, LAMP, 1); });
      dim(0.35 + 0.65 * on(3), () => { tree(xs[3] + 32, 220, 0.74, now); tree(xs[3] - 34, 218, 0.5, now); hut(xs[3], 218, 0.95, ORA, now); });
      for (let n = 0; n < 40; n++) { const [q, w, e] = RND[n + 20]; ell(L + ((n + q) / 40) * (R - L), 254 + w * 14, 2 + e * 3, 1.4 + e); fill(`rgba(${RED},${0.55 + 0.35 * Math.sin(now * 1.6 + n)})`); } glow(200, 264, 460, 24, RED, 0.45); // 地底下还有没灭的火星
      const x = lerp(14, 300, ramp(s, 0.2, 5.6)); mind(x, 236, 7.5, now, { gold: 0.4 });
    },
    bliss({ s, now }) {
      const k = ramp(s, 0.4, 6), Y = lerp(196, 82, k), X = 200; sky(1); hills(226, L, R, 0.7); ground(228); for (const [x, z] of [[-240, 0.8], [-90, 0.7], [44, 0.8], [118, 0.6], [292, 0.65], [362, 0.8], [500, 0.7], [650, 0.8]]) hut(x, 230, z, ORA, now); for (let n = 0; n < 26; n++) { const [q, w] = RND[n + 340]; folk(L + ((n + q) / 26) * (R - L), 240 + w * 26, 3, LAMP, 0.8); }
      dim(0.9, () => { for (const [x, y, r] of [[60, 128, 34], [340, 134, 36], [140, 144, 30], [262, 146, 30], [-90, 130, 40], [470, 128, 40], [200, 152, 26], [-260, 138, 40], [640, 136, 40]]) { const q = x + Math.sin(now * 0.2 + x) * 6; for (const [dx, dy, z] of [[-r * 0.8, 6, 0.6], [r * 0.8, 6, 0.6], [0, 0, 1]]) { ell(q + dx, y + dy, r * z, r * z * 0.5); fill('#15203e'); ink(PALE, 0.6, 1); } } });
      glow(X, Y, 150, 110, GOLD, 0.5 * k); for (let n = 0; n < 1; n++) { const t = 0.12; ring(X, Y, 16 + t * 84, GOLD, 0.65 * Math.sin(Math.PI * t) * k, 1.1); } path(curve(X, Y + 10, X + 14 + Math.sin(now) * 6, (Y + 230) / 2, X, 234)); ink(RED, 0.75, 1.3); light(X, 236, 2.6, RED, 0.9); mind(X, Y, lerp(7, 10, k), now, { gold: 0.25 + 0.6 * k });
    },
    ember({ s, now }) {
      const k = ramp(s, 1.2, 5), X = 218; night(204); tree(20, 208, 0.9, now); tree(392, 208, 0.8, now); for (const x of [-220, 560]) tree(x, 208, 0.9, now); tufts(262, 20, 20);
      glow(X, 226, 130, 60, RED, 0.6 * k); for (let n = 0; n < 9; n++) { const a = (n / 9) * TAU + RND[n][0] * 0.3; ell(X + Math.cos(a) * 66, 238 + Math.sin(a) * 15, 9 + RND[n][1] * 6, 6 + RND[n][2] * 4); fill('#2c3860'); ink(LAMP, 0.9, 1.2); }
      for (const [x0, y0, x1, y1] of [[-58, 244, -8, 206], [54, 246, 4, 200], [-20, 250, 16, 202]]) { seg(X + x0, y0, X + x1, y1, PALE, 0.9, 8.4); seg(X + x0, y0, X + x1, y1, '58,42,44', 1, 6.4); } sh([[X - 46, 248], [X - 44, 232, X - 24, 232], [X - 14, 218, X + 2, 222], [X + 22, 220, X + 26, 233], [X + 44, 234, X + 44, 248], [X, 256, X - 46, 248]], '#4c5068', PALE, 0.9, 1.3);
      // 灰底下的火一处一处露出来
      for (let n = 0; n < 26; n++) { const [q, w, e] = RND[n + 370 > 399 ? n : n + 360], on = ramp(k, e * 0.7, e * 0.7 + 0.3), x = X - 38 + q * 76, y = 236 + w * 11; ell(x, y, 2.4 + e * 3, 1.6 + e * 1.6); fill(`rgba(255,${Math.round(110 + 70 * e)},70,${on * (0.7 + 0.3 * Math.sin(now * 2.6 + n))})`); } for (let n = 0; n < 7; n++) { const t = mod(now * 0.3 + n / 7, 1); ell(X - 20 + n * 7 + Math.sin(now + n) * 5, 220 - t * 54, 1.3, 1.3); fill(`rgba(255,160,90,${k * (1 - t)})`); }
      const x = lerp(330, 118, ramp(s, 0, 2.6)), y = 214; mind(x, y, 8.5, now, { gold: 0.55 }); ring(x, y, 15, GOLD, 0.6 * ramp(s, 2.6, 4), 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
