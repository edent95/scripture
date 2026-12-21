// 《出埃及记》第 3 章故事版的画面：荆棘里的火。摩西 = 金光（带一根牧羊的杖），以色列人 = 蓝白光，长老 = 稍大的蓝白光，埃及人 = 红光，法老 = 大一点的红光戴王冠。
// 上帝说话只画荆棘里的那团火和它的光，不画样子；那团火的颜色一直是橙里带白，和别的灯不一样。埃及在左（西），何烈山在右（东）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, seeded, makeFilm } from './kit.js';

const RED = '226,104,80', FIRE = '240,150,80', CORE = '255,236,196', LEAF = '142,200,170', SILVER = '214,224,240';
export const BEATS = [
  { at: '岳父叫叶忒罗', set: 'herd', dur: 5, p: { on: 1 } },
  { at: '来到上帝的山', set: 'walk', dur: 6.5, p: { go: 1 } },
  { at: '在一丛荆棘里的火焰中向他显现', set: 'bush', dur: 5.5, p: { fire: 1, near: 0 } },
  { at: '却没有被烧掉', set: 'twig', dur: 7, p: { on: 1 } },
  { at: '我要过去看看这个大奇景', set: 'bush', dur: 5, p: { fire: 1, near: 0.7 } },
  { at: '摩西！摩西！', set: 'bush', dur: 5.5, p: { fire: 1, near: 0.8 }, call: 1 },
  { at: '把你脚上的鞋脱掉', set: 'shoes', dur: 6, p: { off: 1 } },
  { at: '是亚伯拉罕的上帝', set: 'fathers', dur: 7, p: { on: 1 } },
  { at: '摩西把脸遮起来', set: 'veil', dur: 5, p: { on: 1 } },
  { at: '我的百姓在埃及受的苦', set: 'toil', dur: 6.5, p: { on: 1, down: 0 } },
  { at: '我下来，要救他们', set: 'toil', dur: 5.5, p: { on: 1, down: 1 } },
  { at: '那里流着奶和蜜', set: 'land', dur: 6.5, p: { on: 1 } },
  { at: '现在你去吧，我要派你', set: 'send', dur: 7, p: { on: 1 } },
  { at: '我算什么人，竟能去', set: 'small', dur: 5.5, p: { tiny: 1, with: 0 } },
  { at: '我会和你在一起', set: 'small', dur: 5.5, p: { tiny: 0.2, with: 1 } },
  { at: '你们要在这座山上敬拜', set: 'mount', dur: 6.5, p: { on: 1 } },
  { at: '他们问我『他叫什么名字』', set: 'ask', dur: 5.5, p: { q: 1, name: 0 } },
  { at: '我是我所是的', set: 'name', dur: 7, p: { on: 1 } },
  { at: '派我到你们这里来', set: 'told', dur: 5.5, p: { q: 0, name: 1 } },
  { at: '世世代代都要用这个名字', set: 'ages', dur: 7, p: { on: 1 } },
  { at: '各家族里年长主事的人', set: 'elders', dur: 6, p: { on: 1 } },
  { at: '走三天的路到旷野里去', set: 'three', dur: 7, p: { on: 1 } },
  { at: '埃及王不会让你们走', set: 'gate', dur: 5.5, p: { crowd: 1, open: 0 } },
  { at: '我要伸出我的手，用我', set: 'gate', dur: 7, p: { crowd: 1, open: 1 }, strike: 1 },
  { at: '就不会空着手走', set: 'gifts', dur: 6, p: { on: 1 } },
  { at: '把埃及人的财物拿光了', set: 'leave', dur: 6.5, p: { on: 1 } },
];
const START = {
  herd: { on: 0 }, walk: { go: 0 }, bush: { fire: 0, near: 0 }, twig: { on: 0 }, shoes: { off: 0 }, fathers: { on: 0 }, veil: { on: 0 }, toil: { on: 0, down: 0 }, land: { on: 0 }, send: { on: 0 },
  small: { tiny: 0, with: 0 }, mount: { on: 0 }, ask: { q: 0, name: 0 }, name: { on: 0 }, told: { q: 1, name: 0 }, ages: { on: 0 }, elders: { on: 0 }, three: { on: 0 }, gate: { crowd: 0, open: 0 }, gifts: { on: 0 }, leave: { on: 0 },
};
const RND = (() => { const r = seeded(83); return Array.from({ length: 700 }, () => r()); })();
// 荆棘：从根上散开的枝条，每根再分出小枝；叶子和刺长在小枝上。原点在根，往上 y 为负，大约 170 宽 118 高
const BUSH = (() => {
  const r = seeded(29), stems = [], leaves = [], thorns = [];
  const grow = (x, y, a, len, w, d) => {
    const pts = [[x, y]]; let q = a;
    for (let n = 0; n < 6; n++) { q += (r() - 0.5) * 0.42 + Math.cos(a) * 0.05; x += Math.cos(q) * len / 6; y += Math.sin(q) * len / 6; pts.push([x, y]); if (d && n) { if (r() < 0.5) leaves.push([x + (r() - 0.5) * 7, y + (r() - 0.5) * 7, r() * TAU, 2.6 + r() * 2.2]); if (r() < 0.6) thorns.push([x, y, q + (r() < 0.5 ? 1 : -1) * 1.1]); } }
    stems.push([pts, w]);
    if (d < 2) for (let n = 0; n < (d ? 3 : 4); n++) { const [px, py] = pts[2 + n % 5]; grow(px, py, a + (r() - 0.5) * 1.9, len * (0.42 + r() * 0.2), w * 0.6, d + 1); }
  };
  for (let n = 0; n < 9; n++) grow((n - 4) * 1.6, 0, -Math.PI * (0.13 + n * 0.0925), 78 + 26 * Math.sin((n / 8) * Math.PI), 2.6, 0);
  return { stems, leaves, thorns };
})();

// 羊散开的位置：彼此隔开，不叠成一团。[横 0–1, 竖 0–1]
const FLOCK = (() => { const r = seeded(47), out = []; for (let n = 0; n < 900 && out.length < 17; n++) { const p = [r(), r()]; if (out.every(([a, b]) => Math.hypot((a - p[0]) * 7.4, (b - p[1]) * 2.2) > 0.82)) out.push(p); } return out.sort((a, b) => a[1] - b[1]); })();

const sets = (K) => {
  const { g, at, bale, ell, fill, hills: ridge, ink, jar, light, moon, palm, path, ring, seg, sky, dawn } = K;
  const hills = (y, ...a) => { ridge(y, ...a); g.fillStyle = '#121c38'; g.fillRect(L - 300, y - 0.5, R - L + 600, 60); };
  const ground = (y, c = '#1a2038') => { g.fillStyle = c; g.fillRect(L - 300, y, R - L + 600, 700); for (let n = 0; n < 11; n++) { g.beginPath(); for (let x = L - 300; x <= R + 300; x += 24) { const yy = y + n * (4 + n) + (n ? Math.sin(x * 0.02 + n * 1.7) * 2 : 0); x === L - 300 ? g.moveTo(x, yy) : g.lineTo(x, yy); } ink(PALE, n ? 0.16 : 0.8, n ? 0.6 : 1.1); } };
  const folk = (x, y, a = 1, r = 2.5) => light(x, y, r, LAMP, a), foe = (x, y, a = 1, r = 2.7) => light(x, y, r, RED, a);
  const glow = (x, y, r, a, c = FIRE) => { if (a <= 0) return; const q = g.createRadialGradient(x, y, 2, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  /** 摩西：一点金光，旁边一根牧羊的杖（和第 14 章同一根） */
  const staff = (x, y, k = 1, tilt = 0.05) => at(x + 7 * k, y + 4 * k, tilt, () => { g.beginPath(); g.moveTo(0, 7 * k); g.lineTo(0, -21 * k); g.bezierCurveTo(0, -29 * k, 9 * k, -29 * k, 8 * k, -21 * k); ink(GOLD, 1, 1.9 * k); });
  const moses = (x, y, k = 1, a = 1) => { g.globalAlpha = a; staff(x, y, k); g.globalAlpha = 1; light(x, y, 4.6 * k, GOLD, a); };
  const pharaoh = (x, y, k = 1, a = 1) => { light(x, y, 6 * k, RED, a); g.globalAlpha = a; path([[x - 9 * k, y - 8 * k], [x - 6 * k, y - 22 * k], [x + 3 * k, y - 26 * k], [x + 9 * k, y - 9 * k]]); g.closePath(); fill('#2a4a86'); ink(GOLD, 1, 1.2); g.globalAlpha = 1; };
  const tent = (x, y, k = 1, lit = 0.5, a = 1) => { g.globalAlpha = a; path([[x - 17 * k, y], [x, y - 20 * k], [x + 17 * k, y]]); g.closePath(); fill('#1d2948'); ink(GOLD, 0.9, 1.1); for (let n = 1; n < 6; n++) seg(x, y - 20 * k, x - 17 * k + n * 5.7 * k, y, GOLD, 0.3, 0.5); path([[x - 4 * k, y], [x, y - 11 * k], [x + 4 * k, y]]); g.closePath(); fill(`rgba(${GOLD},${lit})`); g.globalAlpha = 1; };
  /** 绵羊，头朝 dir（1 右 −1 左），脚在 y */
  const sheep = (x, y, k, now, t = 0, dir = 1, walk = 0) => at(x, y, 0, () => { g.scale(k * dir, k); for (const [lx, ph] of [[-6, 0], [-3, 2], [4, 3.4], [7, 1.2]]) seg(lx, -6, lx + Math.sin(now * 6 + t + ph) * 2.4 * walk, 0, PALE, 0.95, 1.5); const low = (1 - walk) * (0.5 + 0.5 * Math.sin(now * 0.5 + t)) * 5; g.beginPath(); for (let n = 0; n <= 11; n++) { const a = (n / 11) * TAU, q = 1 + 0.09 * Math.cos(n * Math.PI); n ? g.quadraticCurveTo(Math.cos(a - 0.28) * 12.6, -11 + Math.sin(a - 0.28) * 8, Math.cos(a) * 11 * q, -11 + Math.sin(a) * 6.8 * q) : g.moveTo(11, -11); } g.closePath(); fill('#3a4768'); ink(LAMP, 0.95, 1.1); for (const [a, b] of [[-6, -12], [-1, -14], [4, -12], [-3, -9], [2, -9]]) { g.beginPath(); g.arc(a, b, 2.2, 0.4, 3.6); ink(LAMP, 0.55, 0.7); } ell(13.5, -13 + low, 4.2, 3, 0.5); fill('#22304f'); ink(LAMP, 1, 1); seg(11, -15 + low, 8.6, -13 + low, LAMP, 0.95, 1.6); });
  /** 山：一座石头山，山脊往下的褶子和背光面的排线。a 浓淡 */
  const CRAG = [[-1, 0], [-0.82, 0.16], [-0.7, 0.2], [-0.55, 0.45], [-0.44, 0.47], [-0.3, 0.74], [-0.2, 0.72], [-0.06, 1], [0.05, 0.93], [0.14, 0.98], [0.28, 0.68], [0.4, 0.66], [0.55, 0.38], [0.7, 0.34], [0.84, 0.13], [1, 0]];
  const mount = (x, y, w, h, a = 1, warm = 0) => { g.globalAlpha = a; path(CRAG.map(([u, v]) => [x + u * w, y - v * h])); g.closePath(); fill('#1a2446'); ink(PALE, 0.95, 1.4); g.save(); g.clip(); CRAG.slice(1, -1).forEach(([u, v], n) => { const px = x + u * w, py = y - v * h; g.beginPath(); g.moveTo(px, py); for (let q = 1; q <= 7; q++) g.lineTo(px + (u * 0.42 + Math.sin(q * 2.1 + n) * 0.035) * w * (q / 7), py + (v * h * q) / 7); ink(n % 2 ? PALE : GOLD, n % 2 ? 0.45 : 0.28 + warm * 0.4, 0.9); if (u > -0.1) for (let q = 1; q < 15; q++) { const yy = py + (v * h * q) / 15; seg(px + u * 0.3 * w * (q / 15) + 3, yy, px + u * 0.3 * w * (q / 15) + 12, yy + 8, PALE, 0.22, 0.6); } }); g.restore(); g.globalAlpha = 1; };
  /** 一条火舌，底在 (x, y) */
  const tongue = (x, y, h, w, t, a) => { const s1 = Math.sin(t) * w * 0.5, s2 = Math.sin(t * 1.3 + 1) * w * 0.7; g.beginPath(); g.moveTo(x - w * 0.5, y); g.bezierCurveTo(x - w * 1.05, y - h * 0.4, x - w * 0.1 + s1, y - h * 0.55, x + s2, y - h); g.bezierCurveTo(x + w * 0.35 + s1, y - h * 0.6, x + w * 1.05, y - h * 0.35, x + w * 0.5, y); g.quadraticCurveTo(x, y + h * 0.1, x - w * 0.5, y); { const q = g.createLinearGradient(0, y - h, 0, y); q.addColorStop(0, `rgba(255,150,64,${0.12 * a})`); q.addColorStop(0.55, `rgba(255,150,60,${0.5 * a})`); q.addColorStop(1, `rgba(255,186,96,${0.42 * a})`); g.fillStyle = q; g.fill(); } ink('255,170,92', 0.9 * a, 1.1); at(x, y, 0, () => { g.beginPath(); g.moveTo(-w * 0.22, 0); g.bezierCurveTo(-w * 0.5, -h * 0.25, s1 * 0.6, -h * 0.35, s2 * 0.6, -h * 0.62); g.bezierCurveTo(w * 0.25, -h * 0.35, w * 0.5, -h * 0.2, w * 0.22, 0); g.closePath(); fill(`rgba(255,226,160,${0.5 * a})`); }); };
  /** 着火的荆棘：叶子一直是绿的。k 大小，f 火有多大 */
  function bush(x, y, k, now, f = 1) {
    glow(x, y - 62 * k, 210 * k, 0.5 * f); glow(x, y - 58 * k, 84 * k, 0.42 * f, CORE);
    const tongues = (from, to, a) => { for (let n = from; n < to; n++) { const u = ((n * 0.618) % 1) * 2 - 1, base = -4 - RND[n] * 62 * (1 - Math.abs(u) * 0.65), h = (58 + 62 * RND[n + 40] * (1 - Math.abs(u) * 0.6)) * (0.86 + 0.14 * Math.sin(now * 3 + n * 2)) * f; if (h > 3) tongue(x + u * 70 * k, y + base * k, h * k, (12 + RND[n + 80] * 9) * k, now * 3.1 + n * 1.7, a * f); } };
    tongues(0, 26, 1);
    at(x, y, 0, () => { g.scale(k, k); for (const [pts, w] of BUSH.stems) { path(pts); ink('58,40,34', 1, w + 1); path(pts); ink(f > 0.3 ? '236,186,120' : PALE, 0.9, Math.max(0.6, w * 0.4)); } for (const [a, b, q] of BUSH.thorns) seg(a, b, a + Math.cos(q) * 4.4, b + Math.sin(q) * 4.4, GOLD, 0.85, 0.7); for (const [a, b, q, r] of BUSH.leaves) { ell(a, b, r, r * 0.5, q); fill('#2c6650'); ink(LEAF, 0.95, 0.6); } });
    tongues(26, 35, 0.6); glow(x, y - 56 * k, 34 * k, 0.5 * f, CORE);
    if (f > 0.4) for (let n = 0; n < 16; n++) { const t = (now * 0.2 + RND[n + 200]) % 1; ell(x + (RND[n + 220] - 0.5) * 120 * k + Math.sin(now + n) * 6, y - (70 + t * 110) * k, 1.1, 1.1); fill(`rgba(${GOLD},${(1 - t) * 0.9 * f})`); }
  }
  /** 埃及的塔门：两座斜墙，中间一个门洞。原点在门槛 */
  function pylon(x, y, k, door = 0) {
    at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { const c = e * 78; path([[c - 50, 0], [c - 40, -142], [c + 40, -142], [c + 50, 0]]); g.closePath(); fill('#262c4c'); ink(GOLD, 1, 1.6); path([[c - 45, -142], [c - 48, -152], [c + 48, -152], [c + 45, -142]]); g.closePath(); fill('#33385c'); ink(GOLD, 1, 1.3); for (let n = -9; n <= 9; n++) seg(c + n * 4.8, -151, c + n * 4.6, -143, GOLD, 0.6, 0.7); for (let r = 0; r < 6; r++) { seg(c - 41 - r * 1.5, -130 + r * 21, c + 41 + r * 1.5, -130 + r * 21, GOLD, 0.45, 0.7); for (let n = -3; n <= 3; n++) { const a = c + n * 11.5, b = -120 + r * 21, m = Math.floor(RND[(r * 7 + n + 3 + (e > 0 ? 50 : 0)) % 300] * 4); if (m === 0) { g.beginPath(); g.arc(a, b, 3.6, Math.PI, TAU); ink(GOLD, 0.7, 0.8); } else if (m === 1) { path([[a - 4, b], [a - 2, b - 3], [a, b], [a + 2, b - 3], [a + 4, b]]); ink(GOLD, 0.7, 0.8); } else if (m === 2) { g.beginPath(); g.rect(a - 2.6, b - 4, 5, 6); ink(GOLD, 0.6, 0.7); } else for (const d of [-3, 0, 3]) seg(a + d, b - 4, a + d, b + 3, GOLD, 0.65, 0.8); } } }
      g.beginPath(); g.rect(-25, -106, 50, 106); fill('#080c18'); ink(GOLD, 1, 1.5); g.beginPath(); g.rect(-31, -115, 62, 9); fill('#33385c'); ink(GOLD, 1, 1.2);
      if (door) for (const e of [-1, 1]) { const w = 25 * lerp(1, 0.2, door - 1); path([[e * 25, -106], [e * (25 - w), -106 + (25 - w) * 0.25], [e * (25 - w), (25 - w) * 0.25], [e * 25, 0]]); g.closePath(); fill('#4a3626'); ink(GOLD, 1, 1.2); for (let n = 1; n < 4; n++) seg(e * (25 - (w * n) / 4), -104, e * (25 - (w * n) / 4), 0, GOLD, 0.4, 0.7); for (const v of [-88, -56, -24]) seg(e * 25, v, e * (25 - w), v, GOLD, 0.9, 2); } });
  }
  const pyramid = (x, y, k, a = 1) => { g.globalAlpha = a; path([[x - 100 * k, y], [x, y - 112 * k], [x + 100 * k, y]]); g.closePath(); fill('#1d2542'); ink(GOLD, 0.7, 1); path([[x, y - 112 * k], [x + 34 * k, y]]); ink(GOLD, 0.45, 0.8); for (let n = 1; n < 12; n++) seg(x - (100 * k * n) / 12, y - 112 * k * (1 - n / 12), x + (34 * k * n) / 12, y - 112 * k * (1 - n / 12), GOLD, 0.2, 0.5); g.globalAlpha = 1; };
  const house = (x, y, w, h, lit = 0.8) => { g.beginPath(); g.rect(x, y - h, w, h); fill('#1b2546'); ink(PALE, 0.85, 1.1); seg(x - 2, y - h, x + w + 2, y - h, PALE, 0.95, 1.8); for (let q = 6; q < h; q += 6) seg(x + 2, y - h + q, x + w - 2, y - h + q, PALE, 0.14, 0.5); g.beginPath(); g.rect(x + w * 0.36, y - h * 0.62, w * 0.28, h * 0.62); fill(`rgba(${GOLD},${lit * 0.55})`); ink(GOLD, 0.9, 1); };
  const dotted = (P, t, c, a = 0.9, r = 1.7) => { const m = t * (P.length - 1); for (let q = 0; q <= m; q += 0.12) { const n = Math.min(P.length - 2, Math.floor(q)), f = q - n; ell(lerp(P[n][0], P[n + 1][0], f), lerp(P[n][1], P[n + 1][1], f), r, r); fill(`rgba(${c},${a})`); } };
  const along = (P, t) => { const m = cl(t) * (P.length - 1), n = Math.min(P.length - 2, Math.floor(m)); return [lerp(P[n][0], P[n + 1][0], m - n), lerp(P[n][1], P[n + 1][1], m - n)]; };
  /** 一只杯子 / 一串项链 / 一件衣服：埃及人交出来的东西 */
  const cup = (x, y, k, c) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-6, -14); g.quadraticCurveTo(-6, -4, -1.4, -3); g.lineTo(-1.4, 0); g.lineTo(-5, 2); g.lineTo(5, 2); g.lineTo(1.4, 0); g.lineTo(1.4, -3); g.quadraticCurveTo(6, -4, 6, -14); g.closePath(); fill(c === GOLD ? '#6a5226' : '#4c5670'); ink(c, 1, 1.4); seg(-5, -10, 5, -10, c, 0.8, 0.8); });
  const collar = (x, y, k, c) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(0, -9, 5 + n * 2.6, 0.12, Math.PI - 0.12); ink(c, 1, 1.5); } for (let n = 0; n < 7; n++) { const a = 0.3 + n * 0.42; ell(Math.cos(a) * 12.4, -9 + Math.sin(a) * 12.4, 1.3, 1.3); fill(`rgba(${c},1)`); } });
  const cloth = (x, y, k, c = '#6a3f62') => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 3; n++) { const v = -3 - n * 5.4, w = 13 - n * 0.8; g.beginPath(); g.moveTo(-w, v); g.lineTo(w - 2, v); g.quadraticCurveTo(w + 2.4, v - 2.6, w - 2, v - 5.2); g.lineTo(-w, v - 5.2); g.closePath(); fill(n === 1 ? '#3f4c86' : c); ink(LAMP, 0.95, 1); seg(-w + 4, v - 5, -w + 4, v, GOLD, 1, 1.1); seg(-w + 7, v - 5, -w + 7, v, GOLD, 1, 1.1); for (let m = 0; m < 3; m++) seg(-w, v - 0.8 - m * 1.8, -w - 4, v - 0.4 - m * 1.8, GOLD, 0.95, 0.8); } });

  /** 摩西站在百姓前面。百姓问「他叫什么名字」：摩西上面先是一圈空的，后来装进荆棘里那团火的光 */
  const before = ({ s, now, p }) => {
    sky(1); hills(166, L, R, 0.8); ground(180); for (const [x, w, h] of [[-120, 44, 34], [-62, 38, 44], [-14, 34, 30], [366, 40, 32], [414, 44, 44], [470, 38, 34], [330, 30, 40]]) house(x, 184, w, h, 0.7);
    const mx = 200, my = 184, cy = 92;
    for (let n = 0; n < 64; n++) { const a = Math.PI * (0.04 + RND[n] * 0.92), d = 1 + RND[n + 70] * 0.75; const x = mx + Math.cos(a) * 118 * d, y = my + 12 + Math.sin(a) * 38 * d; if (y > 262) continue; folk(x, y, 0.95, 2.7); if (p.q > 0.02 && n % 4 === 0) { const t = (now * 0.3 + RND[n + 9]) % 1; const [ax, ay] = [lerp(x, mx, t), lerp(y, my, t) - Math.sin(Math.PI * t) * 34]; const t2 = Math.max(0, t - 0.1); seg(lerp(x, mx, t2), lerp(y, my, t2) - Math.sin(Math.PI * t2) * 34, ax, ay, LAMP, p.q * Math.sin(Math.PI * t), 1.5); } }
    if (p.name > 0.02) { glow(mx, cy, 150, 0.5 * p.name); glow(mx, cy, 44, 0.75 * p.name, CORE); for (let n = 0; n < 9; n++) { const u = (n - 4) / 4; tongue(mx + u * 17, cy + 18 - Math.abs(u) * 5, (40 - Math.abs(u) * 17) * p.name * (0.9 + 0.1 * Math.sin(now * 4 + n)), 9, now * 3 + n * 2, p.name); } for (let n = 0; n < 27; n++) { const a = Math.PI * (0.1 + (n / 26) * 0.8), l = ramp(s, 1.2, 3.8) * (n % 2 ? 104 : 84); seg(mx + Math.cos(a) * 42, cy + Math.sin(a) * 42, mx + Math.cos(a) * (42 + l), cy + Math.sin(a) * (42 + l), GOLD, 0.45 * p.name, 1); } }
    for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU + now * 0.06; g.beginPath(); g.arc(mx, cy, 34, a, a + 0.15); ink(LAMP, lerp(0.95, 0.35, p.name), 1.7); }
    moses(mx, my, 1.25);
  };

  return {
    herd({ s, now, p }) {
      sky(1); moon(318, 44, 1, 0); hills(160, L, R, 1); ground(174); for (const [x, y, k] of [[52, 186, 1.15], [90, 182, 0.85], [20, 192, 0.9]]) tent(x, y, k, 0.6 + 0.12 * Math.sin(now + x)); palm(-14, 192, 44, 0.8); palm(118, 184, 34, 0.7);
      FLOCK.forEach(([u, v], n) => sheep(72 + u * 330, 206 + v * 44, 0.95 + v * 0.35, now, n * 2.3, RND[n + 60] > 0.5 ? 1 : -1)); for (let n = 0; n < 34; n++) { const x = L + n * 37, y = 196 + RND[n + 90] * 58; for (const d of [-1, 0, 1]) seg(x, y, x + d * 3, y - 6, '150,170,130', 0.55, 0.8); }
      moses(200, 186, 1.4, lerp(0.6, 1, p.on));
    },
    walk({ s, now, p }) {
      const k = p.go; sky(1); moon(lerp(96, 60, k), 40, 1, 0); hills(170, L, R, 0.7); mount(lerp(430, 262, k), 184, lerp(70, 190, k), lerp(44, 142, k), 1, k); ground(184, '#1f2138');
      for (let n = 0; n < 20; n++) { const x = L + ((n * 71 + 1240 - k * 190) % 1240), y = 194 + RND[n + 11] * 56; ell(x, y, 5 + RND[n] * 5, 2.6 + RND[n] * 2, 0, Math.PI, TAU); fill('#26304f'); ink(PALE, 0.6, 0.9); }
      const w = k < 0.97 ? 1 : 0; const mx = lerp(128, 226, k); FLOCK.forEach(([u, v], n) => sheep(mx - 34 - (1 - u) * 330, 208 + v * 42, 0.95 + v * 0.35, now, n * 1.9, 1, w)); moses(mx, 212, 1.3); for (let n = 0; n < 22; n++) { ell(mx - 14 - n * 14, 224 + (n % 2) * 4, 2, 1.1); fill(`rgba(${GOLD},${0.5 - n * 0.02})`); }
    },
    bush({ s, now, p, B }) {
      sky(1); mount(214, 190, 250, 176, 0.75, p.fire * 0.6); ground(190, '#1d2038'); const bx = 246, by = 214, f = p.fire; glow(bx, by, 170, 0.3 * f); bush(bx, by, 0.92, now, f);
      const mx = lerp(66, 138, p.near), my = 214; for (const [x, y, d] of [[44, 208, 1], [6, 216, -1], [30, 238, 1], [-34, 204, 1], [-52, 232, -1], [-92, 214, 1], [-120, 238, 1]]) sheep(x, y, 1.05, now, x, d); if (p.near > 0.05) for (let x = 66, n = 0; x < mx - 8; x += 9, n++) { ell(x, 226 + (n % 2) * 4, 2.3, 1.3); fill(`rgba(${GOLD},0.75)`); }
      for (let n = 0; n < 7; n++) { ell(150 + n * 34, 236 + RND[n] * 12, 6, 3, 0, Math.PI, TAU); fill('#2b3252'); ink(GOLD, 0.6, 0.9); }
      if (B.call) { // 荆棘叫了两声，他应了一声
        for (const t0 of [0.2, 1.3]) for (let m = 0; m < 2; m++) { const t = cl((s - t0 - m * 0.16) / 1.7); if (t > 0) { g.beginPath(); g.arc(bx, by - 50, lerp(58, 116 - m * 12 - (t0 > 1 ? 24 : 0), t), Math.PI * 0.88, Math.PI * 1.12 + 0.12); ink(CORE, lerp(1, 0.75, t), 2.2 - m * 0.7); } }
        const t = ramp(s, 3, 4.4); for (let m = 0; m < 3; m++) ring(mx, my, 10 + m * 7 * t, GOLD, t * (0.9 - m * 0.25), 1.3); }
      moses(mx, my, 1.3);
    },
    twig({ s, now, p }) {
      // 凑近看一根枝条：火从叶子上舔过去，叶子还是绿的
      g.fillStyle = '#0a1020'; g.fillRect(L, -400, R - L, 1100); glow(200, 190, 360, 0.5); const Y = (x) => 160 - Math.sin((x + 60) * 0.0075) * 26 + Math.sin(x * 0.03) * 5;
      for (let n = 0; n < 31; n++) { const x = -260 + n * 31, h = 185 + RND[n] * 120; tongue(x, 296, h * (0.9 + 0.1 * Math.sin(now * 2.4 + n)), 26 + RND[n + 5] * 12, now * 2 + n * 1.9, 0.8); }
      const pts = []; for (let x = L; x <= R; x += 14) pts.push([x, Y(x)]); path(pts); ink('74,50,38', 1, 11); path(pts); ink('150,106,70', 1, 7); path(pts.map(([x, y]) => [x, y - 2])); ink('236,186,120', 0.8, 1.2); for (let n = 0; n < 88; n++) { const x = L + n * 14.2; seg(x, Y(x) - 2, x + 7, Y(x) + 2, '74,50,38', 0.8, 0.8); }
      const front = -40 + ((s * 74) % 1000); // 一阵火从左扫到右
      for (let n = 0; n < 36; n++) { const x = -300 + n * 27, e = n % 2 ? 1 : -1, y = Y(x), a = e > 0 ? 0.85 : -0.85, len = 30 + RND[n + 20] * 12, tx = x + 12, ty = y + e * 15; seg(x, y, tx, ty, '150,106,70', 1, 2.2); path([[x + 14, y - e * 3], [x + 18, y - e * 17], [x + 20, y - e * 3]]); g.closePath(); fill('#6a4a34'); ink(GOLD, 0.95, 1.1); // 刺
        const hot = Math.exp(-(((x - front) / 34) ** 2)) * p.on, sw = Math.sin(now * 2 + n) * 0.08; at(tx, ty, a + sw, () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(len * 0.25, -len * 0.42, len * 0.75, -len * 0.36, len, 0); g.bezierCurveTo(len * 0.75, len * 0.36, len * 0.25, len * 0.42, 0, 0); g.closePath(); fill(`rgb(${lerp(38, 190, hot)},${lerp(104, 120, hot)},${lerp(78, 60, hot)})`); ink(LEAF, 1, 1.5); seg(0, 0, len * 0.9, 0, LEAF, 0.85, 1); for (let m = 1; m < 5; m++) for (const d of [-1, 1]) seg(len * 0.18 * m, 0, len * (0.18 * m + 0.12), d * len * 0.17, LEAF, 0.55, 0.7); }); }
      for (let n = 0; n < 17; n++) tongue(-250 + n * 53, 300, (150 + RND[n + 60] * 90) * (0.9 + 0.1 * Math.sin(now * 3 + n)), 17, now * 2.6 + n * 2.3, 0.42); { const h = 210; tongue(front, 300, h, 30, now * 3, 0.55 * p.on); tongue(front - 30, 300, h * 0.8, 24, now * 3 + 1, 0.45 * p.on); }
      for (let n = 0; n < 26; n++) { const t = (now * 0.16 + RND[n + 200]) % 1; ell(-100 + RND[n + 220] * 600 + Math.sin(now + n) * 8, 260 - t * 240, 1.5, 1.5); fill(`rgba(${GOLD},${(1 - t) * 0.9})`); }
    },
    shoes({ s, now, p }) {
      // 地上一条光的边：外面是平常的沙地，里面是圣地。一双凉鞋留在外面
      g.fillStyle = '#1a2038'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 34; n++) { g.beginPath(); for (let x = L; x <= R; x += 18) { const y = -80 + n * 12 + Math.sin(x * 0.022 + n * 1.3) * 5; x === L ? g.moveTo(x, y) : g.lineTo(x, y); } ink(PALE, 0.17, 0.7); } for (let n = 0; n < 60; n++) { ell(L + RND[n] * 1240, -60 + RND[n + 70] * 360, 1.4 + RND[n + 5] * 2, 1); ink(PALE, 0.45, 0.8); }
      const cx = 430, cy = 120, r0 = 250; g.save(); g.beginPath(); g.arc(cx, cy, r0, 0, TAU); g.clip(); g.fillStyle = '#5a4030'; g.fillRect(L, -400, R - L, 1100); glow(cx, cy, 330, 0.7); glow(cx, cy, 170, 0.6, CORE); for (let n = 0; n < 30; n++) { ring(cx, cy, 20 + n * 9 + Math.sin(now * 0.8 + n * 0.5) * 2, n % 3 ? FIRE : GOLD, 0.45, 0.9); } g.restore(); ring(cx, cy, r0, GOLD, 1, 2.4); ring(cx, cy, r0 + 6, GOLD, 0.35, 1);
      const t = p.off, shoe = (x, y, r, e) => at(x, y, r, () => { g.scale(e, 1); g.beginPath(); g.moveTo(-9, 40); g.bezierCurveTo(-18, 30, -10, 8, -14, -10); g.bezierCurveTo(-18, -34, -6, -46, 4, -44); g.bezierCurveTo(18, -40, 17, -18, 12, 0); g.bezierCurveTo(9, 14, 14, 32, 6, 40); g.quadraticCurveTo(-2, 45, -9, 40); g.closePath(); fill('#5a4028'); ink(GOLD, 1, 1.8); g.beginPath(); g.moveTo(-6, 36); g.bezierCurveTo(-13, 27, -6, 8, -10, -10); g.bezierCurveTo(-13, -31, -4, -41, 3, -39); g.bezierCurveTo(13, -35, 13, -17, 8, 0); g.bezierCurveTo(6, 14, 10, 30, 4, 36); ink(GOLD, 0.45, 0.8); g.beginPath(); g.moveTo(1, -32); g.quadraticCurveTo(-7, -18, -15, -8); ink('206,150,96', 1, 3); g.beginPath(); g.moveTo(1, -32); g.quadraticCurveTo(9, -18, 13, -6); ink('206,150,96', 1, 3); g.beginPath(); g.moveTo(-13, 18); g.quadraticCurveTo(0, 8 - 8 * (1 - t), 11, 18); ink('206,150,96', 1, 3); g.beginPath(); g.moveTo(-10, 26); g.bezierCurveTo(-28, 28 + 6 * t, -26, 44, -34, 40 + 8 * t); ink('206,150,96', 0.9, 1.8); });
      shoe(lerp(134, 88, t), lerp(158, 176, t), lerp(0.5, 0.24, t), 1); shoe(lerp(166, 136, t), lerp(192, 206, t), lerp(0.5, 0.4, t), -1); const mx = lerp(150, 214, ramp(s, 2.8, 5)), my = lerp(174, 150, ramp(s, 2.8, 5)); light(mx, my, 9, GOLD, 1); staff(mx + 6, my + 4, 2.2, 0.1); ring(mx, my, 17, GOLD, 0.6, 1);
    },
    fathers({ s, now }) {
      // 亚伯拉罕、以撒、雅各的帐篷，然后是他父亲，最后是摩西：同一团光照过每一代
      sky(1); hills(150, L, R, 0.8); ground(164); const P = [[66, 176, 0.9], [134, 188, 1.15], [208, 200, 1.4], [286, 216, 1.15], [344, 236, 0]], T = s; dotted(P.map(([x, y]) => [x, y + 8]), ramp(T, 0.2, 5), GOLD, 0.7, 1.6);
      P.forEach(([x, y, k], n) => { const a = ramp(T, 0.2 + n * 1.05, 1.4 + n * 1.05); glow(x, y - 16, 74 + k * 10, 0.3 * a); if (k) tent(x, y, n === 3 ? 1.1 : k, 0.25 + 0.6 * a, 1); if (n < 4) { folk(x + 24 * (k || 1), y + 3, 0.5 + 0.5 * a, n < 3 ? 5 : 3.6); if (n < 3) for (let m = 0; m < 2; m++) ring(x + 24 * k, y + 3, 9 + m * 5, GOLD, a * (0.9 - m * 0.4), 1.1); } });
      moses(344, 232, 1.4); const [fx, fy] = along(P.map(([x, y]) => [x + 8, y - 48]), ramp(T, 0.4, 5.2)); glow(fx, fy, 96, 0.5); for (let n = 0; n < 5; n++) tongue(fx + (n - 2) * 6, fy + 9 - Math.abs(n - 2) * 2, 26 - Math.abs(n - 2) * 6, 7, now * 3 + n * 2, 1); glow(fx, fy, 20, 0.9, CORE);
    },
    veil({ s, now, p }) {
      // 一块布垂在他和那团光中间：右边亮，左边暗，他的光收小了躲在布后
      const t = p.on, top = lerp(196, 66, t), sw = (n) => Math.sin(now * 1.1 + n) * 1.4, X0 = 176, X1 = 268;
      sky(0.8); ground(216, '#1d2038'); glow(392, 150, 330, 0.75); glow(392, 150, 140, 0.8, CORE); for (let n = 0; n < 15; n++) { const a = Math.PI * (0.78 + (n / 14) * 0.44), l = 62 + 14 * Math.sin(now * 1.2 + n * 2); seg(392 + Math.cos(a) * 54, 150 + Math.sin(a) * 54, 392 + Math.cos(a) * (54 + l), 150 + Math.sin(a) * (54 + l), GOLD, 0.6, 1.2); } for (let n = 0; n < 9; n++) tongue(352 + n * 11, 216, 96 + 30 * RND[n], 15, now * 2.6 + n * 1.8, 0.95);
      { const q = g.createLinearGradient(X0 + 30, 0, X0 - 60, 0); q.addColorStop(0, 'rgba(5,8,18,0)'); q.addColorStop(1, `rgba(5,8,18,${0.74 * t})`); g.fillStyle = q; g.fillRect(L - 300, -400, X0 + 30 - L + 300, 1100); } // 布后面的暗处
      staff(84, 206, 1.7, -0.06); light(118, lerp(188, 202, t), lerp(12, 6, t), GOLD, lerp(1, 0.85, t));
      const foot = (k) => [lerp(X0, X1, k) + sw(k * 5), 218 + Math.sin(k * Math.PI * 7) * 3], head = (k) => [lerp(X0 + 8, X1 - 6, k), top + Math.sin(k * Math.PI) * 9]; g.beginPath(); for (let k = 0; k <= 1.001; k += 0.05) g.lineTo(...head(k)); for (let k = 1; k >= -0.001; k -= 0.02) g.lineTo(...foot(k)); g.closePath(); { const q = g.createLinearGradient(X0, 0, X1, 0); q.addColorStop(0, '#2a2438'); q.addColorStop(0.55, '#5e3d3c'); q.addColorStop(1, '#c07a46'); g.fillStyle = q; g.fill(); } ink(GOLD, 1, 1.9);
      for (let n = 1; n < 14; n++) { const k = n / 14, [a, b] = head(k), [c, d] = foot(k); g.beginPath(); g.moveTo(a, b); g.bezierCurveTo(a + Math.sin(n * 2) * 4, lerp(b, d, 0.35), c - Math.sin(n * 2) * 3, lerp(b, d, 0.7), c, d); ink(n % 2 ? GOLD : '40,24,34', n % 2 ? 0.4 : 0.7, n % 2 ? 0.8 : 1.6); } for (const u of [0.86, 0.91]) { g.beginPath(); for (let k = 0; k <= 1.001; k += 0.05) { const [a, b] = head(k), [c, d] = foot(k); g.lineTo(lerp(a, c, u), lerp(b, d, u)); } ink('246,200,140', 0.95, 1.4); } for (let n = 0; n <= 22; n++) { const [a, b] = foot(n / 22); seg(a, b, a + sw(n) * 0.5, b + 7, GOLD, 0.9, 1); }
    },
    toil({ s, now, p }) {
      const dn = p.down; sky(0.6); dawn(0.35); pyramid(-70, 196, 0.8); pyramid(470, 196, 0.95); ground(196, '#2a2636'); // 半截城墙，斜坡，搬砖的人
      const W = [[250, 74], [292, 92], [336, 60], [378, 84], [420, 60], [470, 40]]; for (const [x, h] of W) { g.beginPath(); g.rect(x, 200 - h, x < 470 ? 44 : 60, h); fill('#3a3140'); ink(GOLD, 0.9, 1.2); for (let y = 200 - h + 7, m = 0; y < 200; y += 7, m++) { seg(x, y, x + 44, y, GOLD, 0.35, 0.6); for (let q = (m % 2) * 5 + 4; q < 44; q += 11) seg(x + q, y - 7, x + q, y, GOLD, 0.3, 0.6); } } path([[60, 206], [252, 128], [292, 110], [292, 206]]); g.closePath(); fill('#2f2a3c'); ink(GOLD, 0.95, 1.4); for (let n = 1; n < 15; n++) seg(60 + n * 15, 206 - n * 6, 60 + n * 15, 206, GOLD, 0.2, 0.7);
      const R1 = (t) => [lerp(66, 286, t), lerp(200, 108, t)]; for (let n = 0; n < 13; n++) { const t = (n / 13 + now * 0.017) % 1, [x, y] = R1(t); const a = Math.min(1, t * 9, (1 - t) * 9); g.globalAlpha = a; bale(x - 9 * dn, y - 9 + 12 * dn, 11, 6.4, 0.95); g.globalAlpha = 1; const fy = y - 5 - 5 * dn + Math.abs(Math.sin(now * 2 + n)) * 0.9; folk(x + 2 * dn, fy, a, lerp(3, 3.7, dn)); ring(x + 2 * dn, fy, 7, GOLD, 0.8 * dn * a, 1); }
      for (let n = 0; n < 15; n++) { g.beginPath(); g.rect(16 + (n % 5) * 17 + (Math.floor(n / 5) % 2) * 8, 236 - Math.floor(n / 5) * 8, 16, 7.4); fill('#4a3a34'); ink(GOLD, 0.85, 0.9); } for (let n = 0; n < 22; n++) { const x = 112 + RND[n] * 210, y = 216 + RND[n + 24] * 28; folk(x, y, 0.95, lerp(2.8, 3.6, dn)); ring(x, y, 7, GOLD, 0.8 * dn, 1); }
      for (const [x0, y0, x1, y1] of [[116, 168, 8, 206], [198, 134, 34, 212], [342, 224, 388, 232], [98, 226, -8, 246]]) { const x = lerp(x0, x1, dn), y = lerp(y0, y1, dn); foe(x, y, 1 - 0.45 * dn, lerp(4.4, 3.2, dn)); const w = Math.sin(now * 2.1 + x) * 0.35; at(x + 5, y, lerp(0.75 + w, 1.9, dn), () => { seg(0, 6, 0, -26, '206,130,96', 1 - 0.4 * dn, 2); }); } // 监工和手里的棍子
      const c = p.on * (1 - dn * 0.6); for (let n = 0; n < 20; n++) { const t = (now * 0.24 + RND[n + 60]) % 1, x0 = 90 + RND[n + 90] * 220, y0 = 206 - Math.max(0, x0 - 66) * 0.2, y = y0 - t * 170; g.beginPath(); for (let q = 0; q <= 22; q += 4) g.lineTo(x0 + Math.sin((y - q) * 0.09) * 4, y - q); ink(LAMP, c * 0.95 * Math.sin(Math.PI * t), 1.4); } // 呼喊往上升
      glow(200, -10, 170, 0.3 + 0.35 * p.on); const ty = lerp(-60, 26, dn); if (dn > 0.02) { { const q = g.createLinearGradient(0, ty, 0, 262); q.addColorStop(0, `rgba(255,226,160,${0.04 * dn})`); q.addColorStop(1, 'rgba(255,226,160,0)'); g.fillStyle = q; for (let n = 0; n < 12; n++) { path([[190 - n * 2, ty], [210 + n * 2, ty], [240 + n * 15, 262], [160 - n * 15, 262]]); g.closePath(); g.fill(); } } // 光从人群上方照下来，火不碰到人
      glow(200, ty, 130, 0.85 * dn); for (let n = 0; n < 7; n++) tongue(200 + (n - 3) * 8, ty + 20 - Math.abs(n - 3) * 3, 48 - Math.abs(n - 3) * 9, 10, now * 3 + n * 2, dn); glow(200, ty, 38, dn, CORE); }
    },
    land({ s, now, p }) {
      // 又好又宽的地：两条溪，一条白的（奶），一条金的（蜜）
      sky(0.35); dawn(0.75); hills(128, L, R, 1); g.fillStyle = '#23394a'; g.fillRect(L, 128, R - L, 600); for (let n = 0; n < 12; n++) { const y = 130 + n * n * 1.1; g.beginPath(); for (let x = L; x <= R; x += 16) { const yy = y + Math.sin(x * 0.013 + n * 1.4) * (3 + n * 0.8); x === L ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(`rgb(${34 + n * 2},${60 + n * 3},${62 - n})`); g.beginPath(); for (let x = L; x <= R; x += 16) { const yy = y + Math.sin(x * 0.013 + n * 1.4) * (3 + n * 0.8); x === L ? g.moveTo(x, yy) : g.lineTo(x, yy); } ink(LEAF, 0.7, 1); }
      const flow = (x0, x1, c, body, ph) => { const X = (k) => lerp(x0, x1, k) + Math.sin(k * 7 + ph) * (4 + 26 * k), Y = (k) => 130 + k * k * 160 + k * 6, W = (k) => 1.5 + k * 19, end = ramp(s, 0.2, 3.6), l = [], r = []; for (let k = 0; k <= end; k += 0.03) { l.push([X(k) - W(k), Y(k)]); r.unshift([X(k) + W(k), Y(k)]); } if (l.length < 2) return; path([...l, ...r]); g.closePath(); fill(body); path(l); ink(c, 1, 1.6); path(r); ink(c, 1, 1.6); for (let n = -2; n <= 2; n++) { g.beginPath(); for (let k = 0; k <= end; k += 0.03) g.lineTo(X(k) + n * W(k) * 0.36, Y(k)); g.setLineDash([9, 7]); g.lineDashOffset = -now * 16 + n * 5; ink(c, 0.8, 1); g.setLineDash([]); } };
      flow(186, 128, '248,248,255', '#8f9ab8', 0); flow(214, 292, '255,214,120', '#a87a2e', 2);
      const grow = ramp(s, 1.4, 4.4); for (let n = 0; n < 96; n++) { const y = 148 + RND[n] * 106, k = (y - 120) / 100, x = L + RND[n + 100] * 1240; const mid = Math.abs(x - 200); if (mid < 118 * k + 22 && mid > 6) continue; const h = (9 + 15 * k) * grow; seg(x, y, x + Math.sin(now + n) * 1.5, y - h, '222,190,112', 0.8, 1); for (let m = 0; m < 4; m++) for (const d of [-1, 1]) seg(x, y - h + m * 2.6 * k + 2, x + d * 3 * k, y - h + m * 2.6 * k - 1, '222,190,112', 0.95, 1); }
      palm(44, 178, 52 * grow, 0.95); palm(66, 184, 40 * grow, 0.8); palm(352, 176, 48 * grow, 0.95); palm(-60, 190, 56 * grow, 0.9); palm(460, 190, 58 * grow, 0.9); for (const [x, y, w] of [[96, 142, 20], [118, 146, 16], [300, 142, 18], [322, 146, 22], [262, 136, 14]]) house(x, y, w, w * 0.75, 0.8); for (const [x, y, d] of [[196, 222, 1], [174, 236, -1], [218, 240, 1], [30, 226, 1], [376, 222, -1]]) sheep(x, y, 0.9, now, x, d);
    },
    send({ s, now }) {
      // 从何烈山到埃及的路：他一个人去，领着一大群人回来
      sky(1); ground(120, '#221f33'); for (let n = 0; n < 26; n++) { ell(-60 + n * 23, 146 + RND[n] * 96, 7 + RND[n + 7] * 8, 2.4, 0, Math.PI, TAU); ink(GOLD, 0.25, 0.8); } mount(344, 156, 84, 78, 1, 1); pyramid(-40, 168, 0.5); pyramid(10, 158, 0.28); pylon(56, 178, 0.42); pharaoh(56, 170, 0.8); glow(330, 176, 60, 0.6); at(332, 178, 0, () => { g.scale(0.22, 0.22); bush(0, 0, 1, now, 1); });
      const go = [[306, 182], [266, 172], [218, 178], [168, 172], [120, 180], [84, 188]], back = [[84, 214], [128, 224], [180, 216], [232, 228], [278, 222], [312, 216]]; const t1 = ramp(s, 0.3, 3), t2 = ramp(s, 3, 6.6); dotted(go, t1, GOLD, 0.95, 1.8); if (t2 > 0) dotted(back, t2, LAMP, 0.35, 1.4);
      if (t2 <= 0) { const [x, y] = along(go, t1); moses(x, y - 4, 1.2); } else { for (let n = 0; n < 70; n++) { const k = t2 * 0.97 - (n / 70) * 0.62; if (k < 0) continue; const [x, y] = along(back, k); folk(x + (RND[n + 40] - 0.5) * 9, y + (RND[n] - 0.5) * 21, 0.95, 2.6); } const [x, y] = along(back, t2 * 0.97 + 0.03); moses(x, y + 4, 1.2); }
    },
    small({ s, now, p }) {
      // 高大的宫门前一点小小的光；后来荆棘里那团火的光来到他旁边
      const w = p.with; sky(0.7); dawn(0.22); pyramid(-120, 204, 0.8); pyramid(520, 204, 0.9); ground(204, '#231f33'); pylon(200, 206, 1.28); pharaoh(200, 178, 1.5); for (let n = 0; n < 10; n++) foe(n < 5 ? 66 + n * 20 : 254 + (n - 5) * 20, 210, 1, 3.6); const q = g.createLinearGradient(0, 204, 0, 262); q.addColorStop(0, `rgba(4,6,14,${0.7 * (1 - w)})`); q.addColorStop(1, 'rgba(4,6,14,0)'); g.beginPath(); g.moveTo(110, 206); g.lineTo(290, 206); g.lineTo(322, 266); g.lineTo(78, 266); g.closePath(); fill(q); // 门楼压下来的影子
      const k = lerp(1.15, 0.6, p.tiny) + 0.35 * w, x = 200, y = 238; if (w > 0.02) { glow(x, y - 4, 150, 0.7 * w); const fx = lerp(330, x + 25, w), fy = lerp(60, y - 6, w); glow(fx, fy, 70, 0.8 * w); for (let n = 0; n < 7; n++) tongue(fx + (n - 3) * 6, fy + 12 - Math.abs(n - 3) * 2, 34 - Math.abs(n - 3) * 7, 8, now * 3 + n * 2, w); glow(fx, fy, 22, w, CORE); for (let n = 0; n < 3; n++) ring(x + 12, y - 3, 34 + n * 9, GOLD, w * (0.8 - n * 0.22), 1.2); }
      moses(x, y, k);
    },
    mount({ s, now, p }) {
      // 将来的一天：百姓都来到这座山脚下
      const k = p.on; sky(0.9 - k * 0.5); dawn(0.5 * k); mount(200, 196, 250, 168, 1, k); ground(196, '#232338'); glow(200, 60, 170, 0.5 * k); for (let n = 0; n < 17; n++) { const a = Math.PI * (1.06 + (n / 16) * 0.88); seg(200 + Math.cos(a) * 44, 40 + Math.sin(a) * 34, 200 + Math.cos(a) * (n % 2 ? 84 : 104), 40 + Math.sin(a) * (n % 2 ? 74 : 92), GOLD, 0.5 * k, 1.1); }
      const t = ramp(s, 0.4, 4.6); for (let n = 0; n < 130; n++) { const row = n % 5, u = (RND[n] - 0.5) * 2, x = 200 + u * (150 + row * 56), y = 206 + row * 10 + Math.abs(u) * 4 + RND[n + 140] * 5, x0 = x - 420 - RND[n + 30] * 160, tt = cl(t * 1.5 - RND[n + 50] * 0.5); folk(lerp(x0, x, tt), y + Math.sin(ramp(s, 4.6, 6) * Math.PI / 2) * 2.4, tt > 0.02 ? 0.98 : 0, 2.6); }
      moses(200, 202, 1.35, 1); if (k > 0.6) for (let n = 0; n < 26; n++) { const u = (now * 0.17 + RND[n + 300]) % 1, x = 40 + RND[n + 330] * 320; seg(x, 204 - u * 120, x + (200 - x) * 0.05, 194 - u * 120, LAMP, (k - 0.6) * 2 * Math.sin(Math.PI * u), 1.3); }
    },
    ask: before,
    name({ s, now, p }) {
      // 三个词：我是 / 那 / 我是。只有那团火，周围什么也没有；光一次一次往外满出来
      g.fillStyle = '#070b18'; g.fillRect(L, -400, R - L, 1100); const cx = 200, cy = 150; for (let m = 0; m < 3; m++) { const t = ramp(s, 0.5 + m * 1.6, 2.6 + m * 1.6); if (t <= 0) continue; glow(cx, cy, 130 + m * 150, 0.34 * t); const r = lerp(40, [92, 134, 196][m], t); for (let n = 0; n < 72; n++) { const a = ((n + RND[n + m * 60] * 0.8) / 72) * TAU, q = (m === 1 ? 9 : 14) * (0.5 + RND[n + 100 + m * 9] * 1.3); seg(cx + Math.cos(a) * r, cy + Math.sin(a) * r, cx + Math.cos(a) * (r + q), cy + Math.sin(a) * (r + q), m === 1 ? GOLD : CORE, 0.85 * t, 1.3); } }
      for (let n = 0; n < 40; n++) { const a = RND[n] * TAU, t = (now * 0.12 + RND[n + 40]) % 1, d = 60 + t * 330; ell(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 1.2, 1.2); fill(`rgba(${GOLD},${Math.sin(Math.PI * t) * 0.9 * p.on})`); }
      glow(cx, cy, 120, 0.9); for (let n = 0; n < 15; n++) { const u = (n - 7) / 7; tongue(cx + u * 38, cy + 44 - Math.abs(u) * 12, (98 - Math.abs(u) * 46) * (0.92 + 0.08 * Math.sin(now * 3.4 + n * 2)), 17, now * 2.6 + n * 1.7, 1); } glow(cx, cy + 14, 54, 1, CORE);
    },
    told: before,
    ages({ s, now }) {
      // 一代传一代：一盏灯点着下一盏，一直排到天边
      sky(1); hills(118, L, R, 0.8); ground(130); const N = 11, P = (n) => { const z = 1 / (1 + n * 0.4); return [200 + Math.sin(n * 0.75 - 1.25) * 150 * z ** 0.7, 128 + 108 * z, z]; }; const T = ramp(s, 0.2, 6.2) * (N + 1);
      for (let n = N - 1; n >= 0; n--) { const [x, y, d] = P(n), a = cl(T - n); if (n < N - 1) { const [x2, y2] = P(n + 1), b = cl(T - n - 0.4); seg(x, y - 9 * d, lerp(x, x2, b), lerp(y - 9 * d, y2 - 9 * P(n + 1)[2], b), GOLD, 0.6 * b, 0.6 + d); } const k = 0.18 + d * 1.35; at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-13, -5); g.quadraticCurveTo(-11, 5, 0, 5); g.quadraticCurveTo(9, 5, 12, -4); g.lineTo(18, -8); g.lineTo(12, -8); g.quadraticCurveTo(0, -3, -13, -5); g.closePath(); fill('#2a3558'); ink(GOLD, 0.95, 1.3 / Math.max(1, k * 0.8)); }); if (a > 0) { glow(x + 16 * k, y - 14 * k, 58 * k, (0.16 + 0.26 * d) * a); tongue(x + 16 * k, y - 8 * k, 17 * k * a, 5.5 * k, now * 3 + n * 2, a); } } const far = ramp(s, 4.6, 6.6); glow(200, 124, 90, 0.3 * far);
    },
    elders({ s, now }) {
      sky(0.9); dawn(0.16); pyramid(-90, 170, 0.7); pyramid(486, 170, 0.6); ground(170); const H = [[-100, 176, 44, 36], [-40, 180, 40, 46], [20, 178, 46, 38], [82, 172, 34, 28], [286, 172, 34, 28], [334, 178, 46, 38], [396, 180, 40, 46], [452, 176, 44, 36]]; for (const [x, y, w, h] of H) house(x, y, w, h, 0.9); for (const [x, y, w, h] of H) for (let n = 0; n < 3; n++) folk(x + 8 + n * w * 0.36, y + 5 + (n % 2) * 4, 0.7, 2.1);
      const E = 16; for (let n = 0; n < E; n++) { const [hx, hy, hw] = H[n % 8], a = Math.PI * (0.02 + ((n * 0.618) % 1) * 0.96), tx = 200 + Math.cos(a) * (58 + (n % 3) * 17), ty = 206 + Math.sin(a) * (15 + (n % 3) * 9), t = ramp(s, 0.2 + (n % 8) * 0.2, 3.2 + (n % 8) * 0.2), x = lerp(hx + hw / 2, tx, t), y = lerp(hy + 4, ty, t); for (let m = 0; m < t * 9; m++) { ell(lerp(hx + hw / 2, tx, m / 9), lerp(hy + 6, ty, m / 9) + 5, 1.4, 0.9); fill(`rgba(${LAMP},0.4)`); } light(x, y, 4.6, LAMP, 1); ring(x, y, 8.4, LAMP, 0.6, 1); }
      const v = ramp(s, 3.6, 5.2); for (let m = 0; m < 4; m++) { ell(200, 208, 30 + m * 20 + Math.sin(now * 1.4 + m) * 1.5, 12 + m * 9); ink(GOLD, v * (0.85 - m * 0.17), 1.2); } moses(200, 204, 1.35);
    },
    three({ s, now }) {
      // 三天的路：太阳三次从头上过去，路的尽头用石头垒的祭坛
      const T = cl(s / 6.2) * 3, day = Math.min(2, Math.floor(T)), u = T >= 3 ? 1 : T - day, up = Math.sin(Math.PI * cl(u)); sky(1 - up * 0.6); dawn(0.75 * up); const sx = lerp(20, 380, u), sy = 150 - up * 104; if (T < 3) { light(sx, sy, 11, GOLD, 1); for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU; seg(sx + Math.cos(a) * 17, sy + Math.sin(a) * 17, sx + Math.cos(a) * 25, sy + Math.sin(a) * 25, GOLD, 0.8, 1); } }
      for (let n = 0; n < 3; n++) { const a = cl(T - n), x = 92 + n * 76; g.beginPath(); g.arc(x, 62, 26, Math.PI, Math.PI + Math.PI * a); ink(GOLD, 0.8, 1.6); seg(x - 26, 62, x + 26, 62, PALE, 0.45 * Math.min(1, a * 9), 1); if (a >= 0.98) { light(x, 36, 5, GOLD, 1); } }
      hills(156, L, R, 0.9); pylon(24, 184, 0.4); pyramid(-46, 178, 0.45); ground(178, '#27243a'); const P = [[52, 196], [104, 208], [156, 200], [206, 212], [256, 204], [300, 214]], t = T / 3; dotted(P, t, GOLD, 0.8, 1.6); for (let n = 1; n < 3; n++) if (T > n) { const [x, y] = along(P, n / 3); tent(x - 8, y - 6, 0.62, 0.5); tent(x + 10, y - 3, 0.62, 0.5); }
      for (let n = 0; n < 44; n++) { const [x, y] = along(P, Math.max(0, t - 0.05 - (n / 44) * 0.26)); folk(x + (RND[n + 7] - 0.5) * 8, y + (RND[n] - 0.5) * 17, 0.95, 2.4); } const [mx, my] = along(P, t); moses(mx, my - 4, 1.15);
      for (const [x, y, w] of [[326, 214, 17], [344, 215, 18], [362, 214, 16], [330, 204, 18], [349, 204, 19], [365, 205, 12], [334, 194, 17], [353, 194, 20]]) { ell(x, y, w * 0.56, 6); fill('#2f3858'); ink(PALE, 0.95, 1.2); } const f = ramp(s, 5.6, 6.8); if (f > 0) { glow(344, 176, 70, 0.6 * f); for (let n = 0; n < 5; n++) tongue(334 + n * 5, 188, (30 - Math.abs(n - 2) * 7) * f, 7, now * 3 + n * 2, f); }
    },
    gate({ s, now, p, B }) {
      // 从埃及城里往外看：大门关着，法老站在门前。后来那团光从上面打下来，门开了
      const o = p.open, st = B.strike ? ramp(s, 0.6, 2.4) : 0; sky(0.65); dawn(0.28 + 0.2 * o); pyramid(-120, 200, 0.7); pyramid(520, 200, 0.7); ground(200, '#231f33'); g.fillStyle = '#20253f'; g.fillRect(L, 128, R - L, 76); seg(L, 128, R, 128, GOLD, 0.9, 1.4); for (let y = 138, m = 0; y < 204; y += 10, m++) { seg(L, y, R, y, GOLD, 0.2, 0.6); for (let x = L + (m % 2) * 11; x < R; x += 22) seg(x, y, x, y + 10, GOLD, 0.16, 0.6); }
      const shake = st > 0 && s < 4 ? Math.sin(now * 40) * 1.4 * (1 - ramp(s, 2.6, 4)) : 0; at(shake, 0, 0, () => pylon(200, 204, 1.15, 1 + ramp(o, 0.45, 1))); if (o > 0.5) glow(200, 160, 60, (o - 0.5) * 1.3, '236,190,130');
      if (st > 0) { for (let n = 0; n < 9; n++) { const x0 = 200 + (n - 4) * 13, x1 = 200 + (n - 4) * 34; seg(x0, -90, lerp(x0, x1, st), lerp(-90, 198, st), n % 2 ? GOLD : CORE, 0.75 * (1 - ramp(s, 4, 6.4) * 0.65), n % 2 ? 1.4 : 2.6); } glow(200, lerp(-90, 40, st), 190, 0.75); for (let n = 0; n < 24; n++) { const t = cl((s - 2 - RND[n] * 0.8) / 1.5); if (t > 0 && t < 1) { ell(200 + (RND[n + 9] - 0.5) * 260 * (0.4 + t), 190 - Math.sin(t * Math.PI) * 60 * RND[n + 30], 2.6, 2); fill(`rgba(${GOLD},${1 - t})`); } } }
      const kx = lerp(200, 104, ramp(o, 0.3, 0.75)); foe(kx - 24, 212, 1, 3.8); foe(kx + 24, 212, 1, 3.8); pharaoh(kx, 208, 1.35); if (o < 0.3) for (let n = 0; n < 3; n++) ring(kx, 208, 15 + n * 7, RED, (0.3 - o) * 3 * (0.85 - n * 0.2), 1.2);
      const out = B.strike ? ramp(s, 4, 7) : 0; for (let n = 0; n < 70; n++) { const x = 200 + (RND[n] - 0.5) * 330, y = 232 + RND[n + 70] * 26, k = cl(out * 1.9 - RND[n + 140] * 1.2); folk(lerp(x, 200 + (RND[n] - 0.5) * 20, k), lerp(y, 196, k), 0.95 * (1 - ramp(k, 0.9, 1)), lerp(2.8, 1.8, k)); } moses(lerp(262, 214, out), lerp(228, 214, out), 1.35);
    },
    gifts({ s, now }) {
      // 埃及人的家门口：东西从红光手里到蓝白光手里
      sky(0.8); dawn(0.3); pyramid(486, 180, 0.7); ground(184, '#26233a'); const D = [[34, 0], [148, 1], [262, 2], [-86, 3], [382, 4], [496, 1]]; for (const [x, i] of D) { house(x, 190, 92, 88, 0); g.beginPath(); g.rect(x + 33, 134, 27, 56); fill('#5a3a2a'); ink(GOLD, 1, 1.5); glow(x + 46, 160, 48, 0.35, '236,160,110'); g.beginPath(); g.rect(x + 9, 122, 13, 13); fill(`rgba(${GOLD},0.6)`); ink(GOLD, 0.9, 1); jar(x + 78, 192, 20, 0.8);
        const t = ramp(s, 0.6 + (i % 3) * 0.7, 2.8 + (i % 3) * 0.7), ex = x + 46, hx = x + 46; light(ex, 172, 5.6, RED, 1); ring(ex, 172, 10, '240,170,130', 0.7 * t, 1.2); light(hx - 12, 228, 5.6, LAMP, 1); const y = lerp(186, 216, t); if (t > 0.01) { glow(hx + 10, y - 6, 26, 0.45, GOLD); if (i % 3 === 0) cup(hx + 14, y + 4, 1.9, SILVER); else if (i % 3 === 1) collar(hx + 14, y, 1.6, GOLD); else cloth(hx + 16, y, 1.45); } }
      for (let n = 0; n < 5; n++) { const x = 12 + n * 92; const a = ramp(s, 3.2 + n * 0.2, 4.4 + n * 0.2); light(x, 242, 2.8, LAMP, 0.9 * a); }
    },
    leave({ s, now }) {
      // 一长队人从埃及的城门里出来，越走越近；有的捧着杯子，有的抱着叠好的衣服，孩子戴着项链、搭着披巾
      sky(0.4); dawn(0.7); pyramid(-70, 176, 0.75); pyramid(178, 172, 0.34); hills(170, 210, R, 0.7); ground(176, '#2c2740'); pylon(74, 180, 0.6);
      const road = (k) => [lerp(74, 322, k) + Math.sin(k * Math.PI) * 10, 182 + 54 * k ** 1.25], adv = ramp(s, 0, 5.4), z = (k) => 0.55 + 1.15 * k; path([[66, 181], [82, 181], ...[0.25, 0.5, 0.75, 1, 1.4, 2.2, 3.2].map((k) => { const [a, b] = road(k); return [a + 26 * k, b - 7]; }), ...[3.2, 2.2, 1.4, 1, 0.75, 0.5, 0.25].map((k) => { const [a, b] = road(k); return [a - 30 * k, b + 15 * k]; })]); g.closePath(); fill('rgba(120,96,86,0.28)');
      for (let n = 0; n < 60; n++) { const k = (n / 60) * 0.92 * adv; if (k < 0.01) continue; const [a, b] = road(k); folk(a + (RND[n] - 0.5) * 60 * k, b + (RND[n + 60] - 0.5) * 46 * k - Math.abs(Math.sin(now * 3 + n)) * k * 1.4, 0.7, 1.3 + k * 1.3); }
      const who = [[0.36, -4, 10, 'cup', SILVER, 0.8], [0.46, -2, 18, 'fold', 0, 0.8], [0.58, 20, -8, 'kid', SILVER, 1], [0.72, -20, 14, 'kid', GOLD, 1], [0.82, 10, -12, 'cup', GOLD, 1.05], [0.94, -8, 8, 'fold', 0, 0.95]];
      for (const [k0, ox, oy, what, c, big] of who) { const k = k0 * adv, [a, b] = road(k), x = a + ox * adv, y = b + oy * adv - Math.abs(Math.sin(now * 3 + k0 * 30)) * 1.4, q = z(k), o = ramp(adv, 0.15, 0.4); if (what === 'kid') { g.globalAlpha = o; path([[x + 2 * q, y - 1 * q], [x + 8 * q, y - 1 * q], [x + 13 * q, y + 15 * q], [x + 5 * q, y + 17 * q]]); g.closePath(); fill('#6a3f62'); ink(LAMP, 0.9, 1); for (const v of [11, 13.5]) seg(x + 5 * q, y + (v + 1.4) * q, x + 11.6 * q, y + v * q, GOLD, 1, 1); for (let m = 0; m <= 10; m++) { const u = m / 10; ell(x + (-8 + u * 9) * q, y + (2 + 13 * (1 - Math.abs(u - 0.5) * 2) ** 0.8) * q, 1.5, 1.5); fill(`rgba(${c},1)`); } g.globalAlpha = 1; light(x, y, 3.6 * q, LAMP, o); } else { light(x, y, 5 * q, LAMP, o); g.globalAlpha = o; if (what === 'cup') cup(x + 12 * q * big, y + 9 * q, q * big, c); else cloth(x + 17 * q, y + 12 * q, q * big * 0.8); g.globalAlpha = 1; } }
      { const k = 0.93 * adv + 0.12, [a, b] = road(k); moses(a + 18, b - 6, 0.7 + 0.8 * k); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
