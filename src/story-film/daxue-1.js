// 《大学》的画面：三件事、知止、八步往回推再推出去、诚意、正心、齐家、治国、平天下。没有情节，只画经文说的关系，不加人、不加事。
// 谁是哪种光（和《中庸》《孝经》一致）：君子、修养好的自己 = 金；别的人、百姓 = 蓝白，心里的明德 = 里面那一点金；君主 = 紫；大臣 = 青。
// 坏念头、小人藏的东西 = 橙红的火星；怒 = 红，惧 = 淡紫，偏爱 = 粉，忧 = 蓝。财富 = 陶罐。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '把人本来就有的光明德性显明出来', set: 'three', dur: 6, p: { bright: 1 } },
  { at: '亲近、爱护百姓', set: 'three', dur: 6, p: { bright: 1, near: 1 } },
  { at: '并且守住不放', set: 'three', dur: 7, p: { bright: 1, near: 1, top: 1 } },
  { at: '心才有定向', set: 'lake', dur: 8, p: {} },
  { at: '东西都有根本和枝末', set: 'tree', dur: 7, p: {} },
  { at: '先要治理好自己的国家', set: 'inward', dur: 7.5, p: {} },
  { at: '在于弄清事物的道理', set: 'inner', dur: 7, p: { reach: 1 } },
  { at: '认识才能到位', set: 'inner', dur: 8, p: { reach: 1, back: 1 } },
  { at: '天下才能太平', set: 'outward', dur: 8, p: {} },
  { at: '根本乱了', set: 'rot', dur: 7, p: {} },
  { at: '不要自己骗自己', set: 'own', dur: 7, p: {} },
  { at: '把坏的藏起来', set: 'closet', dur: 7.5, p: {} },
  { at: '看得见他的肺和肝', set: 'seen', dur: 7, p: {} },
  { at: '绿竹长得多茂盛', set: 'jade', dur: 8, p: {} },
  { at: '刻在洗澡盆上', set: 'basin', dur: 8, p: {} },
  { at: '啾啾叫的黄鸟', set: 'bird', dur: 7, p: {} },
  { at: '有了怒气', set: 'tilt', dur: 7.5, p: {} },
  { at: '心不在这里', set: 'absent', dur: 7, p: {} },
  { at: '亲近喜爱的人', set: 'bias', dur: 7, p: {} },
  { at: '全国就兴起仁爱', set: 'nation', dur: 7, p: { kind: 1 } },
  { at: '全国就会作乱', set: 'nation', dur: 7, p: { kind: 1, greed: 1 } },
  { at: '桃树长得多鲜嫩', set: 'peach', dur: 8, p: {} },
  { at: '就不要拿来对待下级', set: 'square', dur: 8, p: {} },
  { at: '那高高的南山', set: 'mountain', dur: 7, p: {} },
  { at: '百姓就离散', set: 'hoard', dur: 8, p: {} },
  { at: '他就像自己有一样高兴', set: 'court', dur: 7, p: { hold: 1 } },
  { at: '就嫉妒、厌恶', set: 'court', dur: 7, p: { hold: 0, block: 1 } },
  { at: '生产的人多', set: 'granary', dur: 7, p: {} },
  { at: '天灾人祸就会一齐来', set: 'calamity', dur: 7.5, p: {} },
  { at: '而该把道义当作利益', set: 'final', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { three: { bright: 0, near: 0, top: 0 }, inner: { reach: 0, back: 0 }, nation: { kind: 0, greed: 0 }, court: { hold: 0, block: 0 } });

const KING = '190,150,240', EMBER = '244,140,84', RED = '232,96,76', LEAF = '150,206,186', PINK = '244,170,200', MIN = '120,214,220', YEL = '250,214,90', FEAR = '170,140,240', BLUE = '110,160,244', JADE = '176,226,200', BRONZE = '196,160,100', GRAIN = '226,196,120';
const LAND = '#111a33', WALL = '#1b2747';
const RND = (() => { const r = seeded(211); return Array.from({ length: 500 }, () => [r(), r(), r(), r()]); })();
const mod = (a, m) => ((a % m) + m) % m;
const bump = (v, a, b) => ramp(v, a, (a + b) / 2) * (1 - ramp(v, (a + b) / 2, b));
/** 散开的一群点：[x, y, 随机数]，彼此隔开 gap */
const spread = (seed, n, x0, x1, y0, y1, gap, skip = () => false) => { const r = seeded(seed), out = []; for (let t = 0; t < 9000 && out.length < n; t++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), q = r(); if (!skip(x, y) && out.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.4) > gap)) out.push([x, y, q]); } return out.sort((a, b) => a[1] - b[1]); };
const FOLK3 = spread(29, 36, L, 178, 214, 258, 30);
const HOUSES = spread(47, 24, L, R, 190, 250, 64, (x, y) => Math.abs(x - 200) < 92 && y < 222);
const TOWNFOLK = spread(53, 56, L, R, 192, 258, 24, (x, y) => Math.abs(x - 200) < 74 && y < 206);
const CROWD = spread(59, 64, L, R, 218, 258, 22);
/** 一棵分叉的树（或往下长的根）：[x0, y0, x1, y1, 第几层] */
const branching = (seed, a0, len, open, shrink) => { const r = seeded(seed), out = []; const grow = (x, y, a, l, d) => { const x1 = x + Math.cos(a) * l, y1 = y + Math.sin(a) * l; out.push([x, y, x1, y1, d]); if (d < 4) for (const e of [-1, 1]) grow(x1, y1, a + e * (open + r() * 0.3), l * (shrink + r() * 0.1), d + 1); }; grow(0, 0, a0, len, 0); return out; };
const TREE = branching(31, -Math.PI / 2, 36, 0.32, 0.7), ROOT = branching(37, Math.PI / 2, 19, 0.46, 0.74);
const BAMBOO = (() => { const r = seeded(71), out = []; for (let n = 0; n < 60; n++) { const x = L + r() * (R - L), q = r(), h = 70 + r() * 70, t = r() * 9; if (Math.abs(x - 222) > 78) out.push([x, 172 + q * 30, h * (0.7 + q * 0.4), t]); } return out.sort((a, b) => a[1] - b[1]); })();
const BLOOM = (() => { const r = seeded(83); return Array.from({ length: 170 }, () => { const a = r() * TAU, d = Math.sqrt(r()); return [Math.cos(a) * d, Math.sin(a) * d, r()]; }); })();
const ROCK = (() => { const r = seeded(97); return Array.from({ length: 10 }, (_, n) => { const a = (n / 10) * TAU, d = 15 + r() * 10; return [Math.cos(a) * d, Math.sin(a) * d * 0.85]; }); })();

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, path, rage, ring, seg, sky, water } = K;
  const glow = (x, y, rx, ry, c, a) => { if (a <= 0.01 || rx <= 0.5 || ry <= 0.5) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${cl(a)})`); q.addColorStop(0.4, `rgba(${c},${cl(a) * 0.4})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  const dim = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const ground = (y) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 600); seg(L, y, R, y, PALE, 0.7, 1.1); for (let n = 1; n < 7; n++) seg(L, y + n * n * 2.6, R, y + n * n * 2.6, PALE, 0.2 - n * 0.024, 0.6); };
  const plain = (H) => { g.fillStyle = LAND; g.fillRect(L, H, R - L, 700); seg(L, H, R, H, PALE, 0.7, 1); for (let n = 1; n < 9; n++) seg(L, H + n * n * 2.5, R, H + n * n * 2.5, PALE, 0.11, 0.6); };
  const bez = (x0, y0, cx, cy, x1, y1, n = 24) => Array.from({ length: n + 1 }, (_, m) => { const t = m / n, u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; });
  /** 一个人：蓝白的光，心里那一点（明德）亮不亮 */
  const one = (x, y, r, heart = 1, a = 1, c = GOLD) => { light(x, y, r, LAMP, a * lerp(0.4, 0.85, heart)); if (heart > 0.02) { light(x, y, r * 0.55, c, a * heart); ring(x, y, r * 1.75, c, a * heart * 0.7, 0.9); } };
  const sage = (x, y, r, now, a = 1) => light(x, y, r * (1 + 0.05 * Math.sin(now * 2.2)), GOLD, a);
  const rays = (x, y, r0, r1, n, c, a, turn = 0) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const t = (m / n) * TAU + turn; seg(x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * r1, y + Math.sin(t) * r1, c, a, 1); } };
  const dash = (x0, y0, x1, y1, c, a, w = 1, n = 12) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) seg(lerp(x0, x1, m / n), lerp(y0, y1, m / n), lerp(x0, x1, (m + 0.5) / n), lerp(y0, y1, (m + 0.5) / n), c, a, w); };
  /** 带刺的折线：伤人的话、裂缝 */
  const zig = (x0, y0, x1, y1, c, a, w = 1.3, amp = 4, k = 1) => { if (a <= 0.01) return; const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 7)), nx = -(y1 - y0), ny = x1 - x0, d = Math.hypot(nx, ny) || 1, pts = []; for (let m = 0; m <= n * cl(k); m++) { const e = m % 2 ? 1 : -1, q = m ? amp : 0; pts.push([lerp(x0, x1, m / n) + (nx / d) * e * q, lerp(y0, y1, m / n) + (ny / d) * e * q]); } if (pts.length > 1) { path(pts); ink(c, a, w); } };
  const tree = (x, y, k, now, a = 1) => { if (k <= 0.02) return; at(x, y, 0, () => { g.scale(k, k); dim(a, () => { seg(0, 0, 0, -26, PALE, 0.9, 2.4); const w = Math.sin(now * 0.8 + x) * 0.8; for (const [dx, dy, r] of [[-10, -28, 9], [10, -29, 9.5], [0, -39, 12.5]]) { ell(dx + w, dy, r, r * 0.92); fill('#1b3548'); ink(LEAF, 0.85, 1); g.beginPath(); g.arc(dx + w, dy, r * 0.6, 0.2, 1.9); ink(LEAF, 0.4, 0.7); } }); }); };
  const hut = (x, y, k, lit = 1, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => { path([[-24, 0], [-24, -26], [24, -26], [24, 0]]); g.closePath(); fill('#222d4a'); ink(PALE, 0.9, 1.2); for (let q = -21; q < 0; q += 5) seg(-23, q, 23, q, PALE, 0.16, 0.5); path([[-33, -24], [-17, -43], [17, -43], [33, -24]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.3); for (let n = 1; n < 11; n++) seg(lerp(-17, 17, n / 11), -43, lerp(-32, 32, n / 11), -25, PALE, 0.34, 0.6); for (const [hx, hy, w, h] of [[-5, -17, 10, 17], [-19, -18, 8, 8], [11, -18, 8, 8]]) { g.beginPath(); g.rect(hx, hy, w, h); fill(lit > 0.02 ? `rgba(255,214,136,${0.12 + 0.8 * cl(lit)})` : '#080d1c'); ink(GOLD, 0.35 + 0.45 * cl(lit), 0.8); } }); });
  const tuft = (x, y, k, now, a = 0.75) => { for (const e of [-1, -0.4, 0.3, 1]) { const w = Math.sin(now * 1.2 + x + e) * 1.2 * k; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 2 * k, y - 6 * k, x + e * 6 * k + w, y - 11 * k); ink(LEAF, a, 0.9); } };
  const stone = (x, y, r) => { g.beginPath(); g.moveTo(x - r, y); g.lineTo(x - r * 0.75, y - r * 0.8); g.lineTo(x - r * 0.1, y - r * 1.15); g.lineTo(x + r * 0.7, y - r * 0.8); g.lineTo(x + r, y); g.closePath(); fill('#2b3a62'); ink(PALE, 0.95, 1.2); seg(x - r * 0.1, y - r * 1.1, x + r * 0.15, y - r * 0.4, PALE, 0.5, 0.8); };
  const stalk = (x, y, k, now, a = 0.95) => { const w = Math.sin(now * 1.4 + x) * 1.5 * k; seg(x, y, x + w, y - 20 * k, GRAIN, a, 1.2); for (let d = 0; d < 4; d++) for (const e of [-1, 1]) seg(x + w * 0.7, y - (11 + d * 3) * k, x + w * 0.7 + e * 3.6 * k, y - (14 + d * 3) * k, GRAIN, a * 0.95, 1); };
  /** 朝堂：台基、柱子、大屋顶。底在 (x, y) */
  const hall = (x, y, k, lit = 1) => at(x, y, 0, () => { g.scale(k, k); path([[-60, 0], [-52, -12], [52, -12], [60, 0]]); g.closePath(); fill('#1a2444'); ink(PALE, 0.8, 1.1); seg(-57, -4, 57, -4, PALE, 0.3, 0.6); seg(-54, -8, 54, -8, PALE, 0.3, 0.6); g.beginPath(); g.rect(-44, -44, 88, 32); fill('#0d1429'); ink(PALE, 0.6, 1); for (let n = 0; n < 5; n++) { g.beginPath(); g.rect(-40 + n * 17, -40, 12, 28); fill(`rgba(255,214,136,${0.08 + 0.5 * cl(lit)})`); } for (let n = 0; n < 6; n++) seg(-43 + n * 17.2, -44, -43 + n * 17.2, -12, GOLD, 0.75, 2.2); path([[-62, -42], [-38, -70], [38, -70], [62, -42]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.3); for (let n = 1; n < 18; n++) seg(lerp(-38, 38, n / 18), -70, lerp(-60, 60, n / 18), -43, PALE, 0.3, 0.6); seg(-39, -70, 39, -70, GOLD, 0.9, 2.4); });

  /** 屋里：后墙、屋顶、地面，两头连出去是院墙 */
  const room = (F, now) => {
    sky(0.7); hills(F - 8, L, R, 0.5); ground(F); g.beginPath(); g.rect(L, F - 58, R - L, 58); fill('#131b34'); seg(L, F - 58, R, F - 58, PALE, 0.7, 1.3); for (let y = F - 50, m = 0; y < F; y += 9, m++) { seg(L, y, R, y, PALE, 0.15, 0.6); for (let x = L + (m % 2) * 14; x < R; x += 28) seg(x, y, x, y + 9, PALE, 0.1, 0.6); }
    for (const [x, k] of [[-80, 1.3], [-230, 1.6], [-360, 1.2], [470, 1.5], [610, 1.2], [750, 1.6]]) tree(x, F - 58, k, now, 0.6);
    g.beginPath(); g.rect(20, 62, 360, F - 62); fill('#0e152c'); path([[-14, 64], [54, 14], [346, 14], [414, 64]]); g.closePath(); fill(WALL); ink(PALE, 0.9, 1.4); for (let n = 1; n < 34; n++) seg(lerp(54, 346, n / 34), 15, lerp(-8, 408, n / 34), 63, PALE, 0.24, 0.6); for (const x of [20, 380]) { g.beginPath(); g.rect(x - 4, 64, 8, F - 64); fill('#26345a'); ink(PALE, 0.75, 1); } seg(20, 70, 380, 70, GOLD, 0.5, 1.1);
    path([[16, F], [384, F], [418, F + 46], [-18, F + 46]]); g.closePath(); fill('#151e3a'); ink(PALE, 0.5, 1); for (let n = 1; n < 12; n++) seg(lerp(16, 384, n / 12), F, lerp(-18, 418, n / 12), F + 46, PALE, 0.16, 0.6);
  };
  const windowAt = (x, y, w, h) => { g.beginPath(); g.rect(x, y, w, h); fill('#0a1024'); ink(PALE, 0.7, 1.1); for (let n = 1; n < 4; n++) { seg(x + (w * n) / 4, y, x + (w * n) / 4, y + h, PALE, 0.35, 0.7); seg(x, y + (h * n) / 4, x + w, y + (h * n) / 4, PALE, 0.35, 0.7); } };
  /** 箱子：open 盖子掀开多少，see 看得穿多少 */
  const chest = (x, y, open, see, now) => { const W = 30, H = 30; if (see > 0.01) glow(x, y - H / 2, 70 * see, 44 * see, EMBER, 0.6 * see); g.beginPath(); g.rect(x - W, y - H, W * 2, H); fill(see > 0.01 ? `rgba(61,45,32,${1 - 0.75 * see})` : '#3d2d20'); ink('226,184,130', 0.95, 1.5); for (const q of [-W + 9, W - 9]) seg(x + q, y - H, x + q, y, GOLD, 0.6, 2); seg(x - W, y - H / 2, x + W, y - H / 2, '226,184,130', 0.4, 0.8); at(x - W, y - H, -1.1 * open, () => { g.beginPath(); g.rect(0, -9, W * 2, 9); fill('#4a3726'); ink('226,184,130', 0.95, 1.4); }); if (see > 0.01) for (let n = 0; n < 9; n++) { const ex = x - W + 8 + (n % 5) * 11 + Math.sin(now * 3 + n) * 1.5, ey = y - 8 - Math.floor(n / 5) * 12 + Math.cos(now * 2.6 + n) * 1.5; light(ex, ey, 2.8, EMBER, see); } };

  /** 一棵树连着地下的根。root、up 长出来多少；rot 根乱了，wilt 枝叶垂下来 */
  const grove = (now, { root = 1, up = 1, rot = 0, wilt = 0 }) => {
    const G = 158, X = 200; sky(1); hills(G, L, R, 0.9); { const q = g.createLinearGradient(0, G, 0, 300); q.addColorStop(0, '#29233a'); q.addColorStop(1, '#120f1c'); g.fillStyle = q; g.fillRect(L, G, R - L, 600); }
    for (let n = 0; n < 130; n++) { const [a, b, c, d] = RND[n]; ell(L + a * (R - L), G + 9 + b * 120, 1 + c * 3, 0.8 + d * 1.6); ink('190,160,140', 0.22, 0.7); }
    for (const [x, k] of [[-340, 1.2], [-210, 0.9], [-70, 1.3], [476, 1], [610, 1.3], [744, 1]]) tree(x, G + 1, k, now); for (let n = 0; n < 26; n++) { const x = L + 24 + n * 48; if (Math.abs(x - X) > 80) tuft(x, G, 0.8 + RND[n][2] * 0.6, now); }
    glow(X, G + 30, 90, 56, GOLD, 0.4 * root * (1 - rot));
    const bend = (x, y) => x + Math.sin(y * 0.33 + x * 0.21) * 6 * rot * cl(y / 30);
    ROOT.forEach(([x0, y0, x1, y1, d], n) => { const q = ramp(root, d * 0.17, d * 0.17 + 0.32); if (q <= 0.01) return; const ex = lerp(x0, x1, q), ey = lerp(y0, y1, q), a = [X + bend(x0, y0), G + y0], b = [X + bend(ex, ey), G + ey], w = 3.4 - d * 0.6; seg(...a, ...b, GOLD, (1 - rot) * (1 - d * 0.1), w); if (rot > 0.01) { seg(...a, ...b, '158,98,86', rot * 0.95, w); if (d > 0) ring(b[0], b[1], 2.4 + (n % 3), '190,104,84', rot * 0.9, 1); } });
    const sag = (x, y, d) => [X + x * (1 + 0.05 * wilt), G + y + wilt * (Math.abs(x) * 0.4 + d * 2.4)];
    TREE.forEach(([x0, y0, x1, y1, d]) => { const q = ramp(up, d * 0.17, d * 0.17 + 0.3); if (q <= 0.01) return; const a = sag(x0, y0, d), b = sag(lerp(x0, x1, q), lerp(y0, y1, q), d + q); seg(...a, ...b, PALE, lerp(0.95, 0.55, wilt), 5.6 - d * 1.1); });
    const leafy = ramp(up, 0.8, 1); if (leafy > 0.01) TREE.forEach(([, , x1, y1, d], n) => { if (d < 3) return; const [a, b, c] = RND[n + 140], [tx, ty] = sag(x1, y1, d + 1), f = ramp(wilt, a * 0.6, a * 0.6 + 0.4), lx = lerp(tx, tx + (b - 0.5) * 44, f) + Math.sin(now * 0.9 + n) * 0.8 * (1 - f), ly = lerp(ty, G - 2 - c * 3, f * f), r = (d === 4 ? 6 : 4.4) * leafy * (1 - 0.35 * f); ell(lx, ly, r, r * (1 - 0.5 * f)); fill(f > 0.5 ? '#3a3326' : '#1b3548'); ink(f > 0.3 ? '176,150,104' : LEAF, 0.85, 1); });
    seg(L, G, R, G, PALE, 0.9, 1.3);
  };

  /** 天下、国、家、身：远处一个个村子，中间一圈城墙，城里一户人家，门前一个人。各有多亮 */
  const land = (now, { home = 0.2, state = 0.2, world = 0.2 }) => {
    const H = 150, C = [200, 212], RX = 180, RY = 38; sky(1); hills(H, L, R, 1); plain(H);
    for (let n = 0; n < 27; n++) { const x = L + 20 + n * 46 + RND[n + 90][0] * 18, y = H + 6 + RND[n + 90][1] * 10; hut(x, y, 0.3, world); if (n % 2) tree(x + 15, y, 0.36, now); else one(x + 12, y, 1.8, world); }
    const wall = (t0, t1, front) => { const top = [], bot = []; for (let t = t0; t <= t1 + 0.001; t += 0.05) { top.push([C[0] + Math.cos(t) * RX, C[1] + Math.sin(t) * RY - 13]); bot.push([C[0] + Math.cos(t) * RX, C[1] + Math.sin(t) * RY]); } path([...top, ...bot.reverse()]); g.closePath(); fill(front ? '#141e3a' : '#101830'); path(top); ink(GOLD, front ? 0.85 : 0.55, 1.1); top.forEach(([x, y], m) => { if (m % 2 === 0) seg(x, y, x, y - 3, GOLD, front ? 0.75 : 0.45, 1.8); else seg(x, y + 3, x, y + 12, GOLD, 0.16, 0.5); }); };
    wall(Math.PI, TAU, false);
    for (const [x, y, k] of [[92, 202, 0.5], [138, 190, 0.45], [262, 190, 0.45], [308, 202, 0.5], [64, 220, 0.55], [336, 220, 0.55], [122, 232, 0.6], [280, 232, 0.6]]) { hut(x, y, k, state); one(x + 20 * k + 6, y, 2.6, state); }
    ell(200, 229, 44, 9); ink(PALE, 0.45, 1); hut(200, 226, 0.95, home); for (const e of [-1, 1]) one(200 + e * 34, 229, 3.2, home);
    wall(0, Math.PI, true); g.beginPath(); g.rect(191, 237, 18, 13); fill('#060a16'); ink(GOLD, 0.7, 1);
  };

  /** 都城：朝堂在中间，百姓的屋子和人在四周。heart 百姓心里的金，red 乱，flee 散开，jars 财富聚到朝堂多少，dark 天暗 */
  const capital = (now, { heart = 0, red = 0, flee = 0, jars = 0, dark = 0, crack = 0, king = 1 }) => {
    const G = 152, hv = typeof heart === 'function' ? heart : () => heart; sky(1 - 0.65 * dark); hills(G, L, R, 0.9); plain(G);
    if (crack > 0.01) for (let n = 0; n < 9; n++) { const a = 0.2 + (n / 8) * (Math.PI - 0.4), len = (140 + RND[n][0] * 330) * crack; zig(200 + Math.cos(a) * 56, 178 + Math.sin(a) * 6, 200 + Math.cos(a) * (56 + len), 178 + Math.sin(a) * (6 + len * 0.3), RED, 0.85, 1.5, 5); }
    hall(200, 184, 1.05, 1 - 0.5 * dark);
    HOUSES.forEach(([x, y, q]) => hut(x, y, lerp(0.5, 0.9, (y - 190) / 60), (1 - dark * cl(0.5 + q)) * (0.4 + 0.6 * Math.max(hv(x), 0.2)) * (1 - 0.7 * red)));
    const near = [...HOUSES].sort((a, b) => Math.abs(a[0] - 200) - Math.abs(b[0] - 200));
    for (let n = 0, i = 0; n < 4; n++) for (let c = 0; c < [6, 5, 3, 2][n]; c++, i++) { const [hx, hy] = near[i % near.length], k = lerp(0.5, 0.9, (hy - 190) / 60), t = ease(cl(jars * 1.4 - RND[i][1] * 0.4)), px = 200 + (c - ([6, 5, 3, 2][n] - 1) / 2) * 10, py = 204 - n * 8; jar(lerp(hx + 24 * k + (i >= near.length ? 9 : 0), px, t), lerp(hy + 2, py, t) - Math.sin(Math.PI * t) * 16, lerp(13 * k + 3, 13, t), 0.9); }
    TOWNFOLK.forEach(([x, y, q], n) => { const side = x < 200 ? -1 : 1, f = Math.max(0, flee), fx = x + side * (90 + q * 240) * f + (200 - x) * 0.3 * Math.max(0, -flee) + Math.sin(now * 7 + n) * 3 * red, fy = y + Math.cos(now * 6 + n * 2) * 2 * red, r = 3.4 + (y - 192) * 0.03, a = 1 - 0.55 * f, h = hv(x) * (1 - red); light(fx, fy, r, LAMP, a * 0.75); if (h > 0.02) { light(fx, fy, r * 0.55, GOLD, a * h); ring(fx, fy, r * 1.75, GOLD, a * h * 0.7, 0.9); } if (red > 0.02) { light(fx, fy, r * 0.7, RED, a * red); if (n % 3 === 0 && TOWNFOLK[n + 1]) zig(fx, fy, lerp(fx, TOWNFOLK[n + 1][0], 0.7), lerp(fy, TOWNFOLK[n + 1][1], 0.7), RED, 0.6 * red, 1, 3); } });
    light(200, 152, 5, KING, king * (1 - red)); if (red > 0.02) { light(200, 152, 5.5, RED, red); rage(200, 152, red); }
    return G;
  };

  return {
    three({ now, p }) {
      const G = 204, hy = (x) => G - 94 * Math.exp(-(((x - 312) / 60) ** 2)); sky(1); hills(G - 2, L, R, 0.8);
      { const pts = []; for (let x = 150; x <= 480; x += 6) pts.push([x, hy(x)]); path([...pts, [480, G], [150, G]]); g.closePath(); fill('#17223f'); path(pts); ink(PALE, 0.85, 1.2); for (let n = 1; n < 6; n++) { path(pts.map(([x, y]) => [x, Math.min(G, y + n * n * 3.2)])); ink(PALE, 0.15, 0.6); } }
      ground(G); for (const [x, k] of [[36, 0.85], [112, 0.7], [-52, 0.8], [-150, 0.95], [-262, 0.8], [-364, 0.9], [540, 0.8], [640, 0.95], [744, 0.8]]) hut(x, G + 1, k, 0.2 + 0.75 * p.near); for (const [x, k] of [[76, 0.8], [-100, 1], [-210, 0.9], [-318, 1.1], [500, 1], [590, 0.8], [700, 1.1], [790, 0.9]]) tree(x, G + 1, k, now);
      const X = lerp(lerp(226, 166, p.near), 312, p.top), Y = lerp(G + 26, hy(X) - 10, ramp(p.top, 0, 0.3)), b = p.bright;
      FOLK3.forEach(([x, y]) => { const d = Math.hypot(x - 166, y - 230), h = cl(p.near * 1.6 - d / 800), fx = x + (166 - x) * 0.07 * h; if (h > 0.02 && d < 250) seg(fx, y, X, Y, GOLD, 0.3 * h, 0.7); one(fx, y, 4 + (y - 214) * 0.03, h); });
      if (p.top > 0.02) for (let u = 0.05; u < p.top - 0.03; u += 0.06) { const x = lerp(166, 312, u); ell(x, lerp(G + 26, hy(x) - 10, ramp(u, 0, 0.3)), 1.3, 1.3); fill(`rgba(${GOLD},0.6)`); }
      glow(X, Y, lerp(16, 76, b), lerp(16, 76, b), GOLD, 0.2 + 0.4 * b); rays(X, Y, 12, 13 + 12 * b, 12, GOLD, 0.75 * b, now * 0.1); sage(X, Y, lerp(4.5, 7.5, b), now, lerp(0.5, 1, b));
      // 蒙在外面的一层灰：一圈圈散开
      if (b < 0.98) for (let n = 0; n < 7; n++) { const t = n * 0.9 + now * 0.2; g.beginPath(); g.arc(X, Y, 8 + (n % 3) * 3.5 + b * 28, t, t + 1.6); ink('124,130,152', 0.85 * (1 - b), 2.6); }
      ring(X, Y, 15 + Math.sin(now * 1.5), GOLD, 0.85 * ramp(p.top, 0.85, 1), 1.1);
    },

    lake({ s, now }) {
      const H = 128, aim = ramp(s, 0.5, 1.7), calm = ramp(s, 1.5, 4.4), clear = ramp(s, 3.8, 5.4), go = ramp(s, 4.6, 7.4);
      sky(1); hills(H + 4, L, R, 0.9); water(0, 7, 0.4 * (1 - calm), H + 4);
      // 静了，星星才照得进水里
      for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 40], x = L + a * (R - L), y = H + 18 + b * 118, tw = 0.6 + 0.4 * Math.sin(now * 1.6 + n); seg(x, y - 2 - c * 3, x, y + 2 + c * 3, n % 4 ? LAMP : GOLD, 0.75 * clear * tw, 0.9); ell(x, y, 0.9, 0.9); fill(`rgba(${LAMP},${0.8 * clear * tw})`); }
      // 该停的地方：对岸的一盏灯
      ell(302, H + 8, 28, 5); fill('#17223f'); ink(PALE, 0.7, 1); seg(302, H + 5, 302, H - 24, PALE, 0.9, 1.6); seg(295, H - 24, 309, H - 24, PALE, 0.9, 1.4); glow(302, H - 31, 14 + 26 * aim, 14 + 26 * aim, GOLD, 0.25 + 0.6 * aim); light(302, H - 31, 2 + 2.6 * aim, GOLD, 0.35 + 0.65 * aim);
      for (let n = 0; n < 9; n++) { const w = (4 + n * 1.3) * (0.7 + 0.3 * Math.sin(now * 1.4 + n)); seg(302 - w, H + 18 + n * 7, 302 + w, H + 18 + n * 7, GOLD, clear * (0.6 - n * 0.05), 1); }
      const A = [70, 228], B = [290, 152], wob = 1 - aim, pos = (t) => [lerp(A[0], B[0], go) + wob * (Math.sin(t * 1.3) * 40 + Math.sin(t * 2.9) * 15), lerp(A[1], B[1], go) + wob * Math.cos(t * 1.9) * 12 + (1 - calm) * Math.sin(t * 2.2) * 4], [x, y] = pos(now);
      if (wob > 0.02) for (let m = 1; m < 16; m++) { const [tx, ty] = pos(now - m * 0.14); ell(tx, ty, 1.2, 1.2); fill(`rgba(${GOLD},${0.6 * wob * (1 - m / 16)})`); }
      if (go < 0.99) dash(x, y, B[0], B[1], GOLD, 0.6 * aim, 1, 14);
      for (let u = 0; u < go; u += 0.06) { ell(lerp(A[0], B[0], u), lerp(A[1], B[1], u), 1.3, 1.3); fill(`rgba(${GOLD},0.6)`); }
      glow(x, y, 44, 44, GOLD, 0.5); sage(x, y, 7, now); ring(x, y, 14, GOLD, 0.75 * ramp(go, 0.9, 1), 1);
    },

    tree({ s, now }) { grove(now, { root: ramp(s, 0.3, 2.8), up: ramp(s, 2.4, 6.2) }); },
    rot({ s, now }) { grove(now, { rot: ramp(s, 0.5, 2.8), wilt: ramp(s, 2.4, 6.2) }); },

    inward({ s, now }) {
      land(now, {}); const f = Math.min(2.999, ramp(s, 0.5, 5.8) * 3), i = Math.floor(f), u = ease(f - i), stops = [[200, 200, 640, 60], [200, 212, 190, 46], [200, 229, 50, 13], [200, 240, 11, 11]], E = stops[i].map((v, m) => lerp(v, stops[i + 1][m], u)), end = ramp(f, 2.5, 3);
      stops.forEach(([x, y, rx, ry], m) => { if (m <= i && m < 3) { ell(x, y, rx, ry); ink(GOLD, 0.3, 1); } });
      glow(200, 240, 20 + 26 * end, 20 + 26 * end, GOLD, 0.3 + 0.3 * end); sage(200, 240, 4.5 + 1.5 * end, now, 0.65 + 0.35 * end); ell(E[0], E[1], E[2], E[3]); ink(GOLD, 0.95, 2.2); ell(E[0], E[1], E[2] + 3, E[3] + 2); ink(GOLD, 0.3, 4);
    },
    outward({ s, now }) {
      const home = ramp(s, 0.5, 2.1), state = ramp(s, 1.9, 3.9), world = ramp(s, 3.6, 6); land(now, { home: lerp(0.2, 1, home), state: lerp(0.2, 1, state), world: lerp(0.2, 1, world) });
      const r = ramp(s, 0.4, 6.4) * 720; glow(200, 228, 50 + r * 0.9, 26 + r * 0.24, GOLD, 0.2); for (const d of [0, 70, 140]) if (r > d + 4) { ell(200, 228, r - d, (r - d) * 0.25); ink(GOLD, 0.75 * (1 - ramp(s, 5.2, 6.6)) * (1 - d / 200), 1.6); }
      rays(200, 240, 10, 19, 12, GOLD, 0.8, now * 0.1); sage(200, 240, 6.5, now);
    },

    inner({ now, p }) {
      const G = 216, X = 104, Y = 146, r = p.reach, b = p.back, h1 = bump(r, 0.02, 0.4), h2 = bump(r, 0.25, 0.62), B0 = ramp(b, 0, 0.3), B1 = ramp(b, 0.15, 0.5), B2 = ramp(b, 0.4, 0.75), B3 = ramp(b, 0.65, 1);
      sky(1); hills(G - 2, L, R, 0.7); ground(G); for (const [x, k] of [[-330, 1.3], [-200, 1], [470, 1.2], [590, 1.5], [720, 1.1]]) tree(x, G + 1, k, now); for (let n = 0; n < 26; n++) { const x = L + 30 + n * 47; if (x < 20 || x > 420) tuft(x, G + 4 + RND[n][0] * 30, 1, now); }
      // 物：眼前的几样东西
      const reach = ramp(r, 0.45, 1), T = [300, G - 22];
      if (B0 > 0.01) { glow(T[0], T[1], 46, 44, GOLD, 0.5 * B0); for (const [tx, ty] of [[356, G - 14], [246, G + 12]]) { seg(X + 30, Y + 6, tx, ty, GOLD, 0.45 * B0, 1); glow(tx, ty, 22, 22, GOLD, 0.4 * B0); } }
      jar(T[0], G + 6, 50, 0.9); if (B0 > 0.01) { ell(T[0], G - 14, 9, 15); ink(GOLD, B0, 1.1); for (let n = 0; n < 3; n++) seg(T[0] - 8, G - 22 + n * 8, T[0] + 8, G - 22 + n * 8, GOLD, 0.7 * B0, 0.8); }
      for (const dx of [-7, 0, 7]) stalk(356 + dx, G + 2, 1.3, now); stone(246, G + 22, 11);
      // 知：一道光伸过去
      const ex = lerp(X + 32, T[0] - 14, reach), ey = lerp(Y + 6, T[1], reach); if (reach > 0.01) { seg(X + 30, Y + 6, ex, ey, GOLD, 0.22 + 0.22 * B1, 7 + 6 * B1); seg(X + 30, Y + 6, ex, ey, GOLD, 0.85, 1.2 + 1.8 * B1); light(ex, ey, 2.4 + B1, GOLD, 1); }
      // 身
      glow(X, Y, 74 + 30 * B3, 74 + 30 * B3, GOLD, 0.32 + 0.3 * B3); ring(X, Y, 64, GOLD, 0.3 + 0.4 * B3, 1);
      // 意：一个个念头，起先是红的、乱跳的
      for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU + now * 0.4, wob = (1 - B2) * 7, x = X + Math.cos(t) * 47 + Math.sin(now * 5 + n * 2) * wob, y = Y + Math.sin(t) * 47 + Math.cos(now * 4.3 + n) * wob; light(x, y, 2.8 + h2, EMBER, 1 - B2); light(x, y, 2.8, GOLD, B2); }
      // 心：一圈，带一根该立直的线
      dash(X, Y - 42, X, Y + 42, GOLD, 0.4, 0.8, 9); at(X, Y, (1 - B3) * (0.2 + 0.42 * Math.sin(now * 1.7)), () => { ring(0, 0, 30, GOLD, 0.6 + 0.4 * Math.max(h1, B3), 1.4 + h1 * 1.4 + B3 * 0.6); seg(0, -40, 0, -22, GOLD, 0.95, 2); seg(0, 22, 0, 40, GOLD, 0.95, 2); });
      sage(X, Y, 11, now);
    },

    own({ s, now }) {
      const G = 176, X = 200, Y = 108, Yr = G + 52, drop = ramp(s, 1, 3.6), tru = ramp(s, 2.8, 5.4); sky(1); hills(G, L, R, 0.9); water(0, 6, 0, G);
      // 水里照出来的，是里面真正的样子
      for (let n = 0; n < 9; n++) { const w = lerp(5, 13, tru) * (1 - Math.abs(n - 4) / 6) * (0.8 + 0.2 * Math.sin(now * 1.5 + n)), y = Yr - 16 + n * 4; seg(X - w, y, X + w, y, '170,130,116', 0.8 * (1 - tru), 1.4); seg(X - w, y, X + w, y, GOLD, 0.85 * tru, 1.4); }
      glow(X, Yr, lerp(16, 56, tru), lerp(8, 22, tru), GOLD, 0.5 * tru);
      glow(X, Y, lerp(40, 78, tru), lerp(40, 78, tru), GOLD, 0.3 + 0.3 * tru); light(X, Y, 5, '170,130,116', 0.9 * (1 - tru)); light(X, Y, lerp(4, 9.5, tru), GOLD, tru); rays(X, Y, 14, 15 + 15 * tru, 14, GOLD, 0.8 * tru, now * 0.1);
      // 外面贴的一层金壳：一片片掉下去
      for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU, k = ramp(drop, (n * 0.37) % 0.6, ((n * 0.37) % 0.6) + 0.4), px = X + Math.cos(t) * 27 * (1 + 0.4 * k), py = lerp(Y + Math.sin(t) * 27, G + 2, k * k), a = 1 - ramp(k, 0.8, 1); at(px, py, t + k * 2.4, () => { g.beginPath(); g.arc(-27, 0, 27, -0.27, 0.27); ink(GOLD, 0.95 * a, 4); g.beginPath(); g.arc(-27, 0, 33, -0.2, 0.2); ink(GOLD, 0.45 * a, 1); }); if (k > 0.8) { ell(px, G + 3, 12 * (k - 0.8) * 5, 2.4 * (k - 0.8) * 5); ink(LAMP, 0.6 * (1 - (k - 0.8) * 5), 0.9); } }
      for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const x = 200 + e * (150 + n * 70); tuft(x, G + 2, 1.2 + RND[n][0], now, 0.6); }
    },

    closet({ s, now }) {
      const F = 204, come = ramp(s, 1.2, 2.8), sweep = ramp(s, 2, 3.6), shut = ramp(s, 3.4, 4.1), show = ramp(s, 3.9, 5.4), px = 176, py = F + 10; room(F, now); windowAt(52, 96, 56, 48);
      g.beginPath(); g.rect(318, F - 78, 34, 78); fill(come > 0.02 ? `rgba(120,96,58,${0.25 + 0.4 * come})` : '#1d2848'); ink(PALE, 0.8, 1.1); if (come > 0.02) glow(335, F - 30, 40, 50, GOLD, 0.4 * come);
      chest(84, F + 34, 1 - shut, 0, now);
      // 一个人的时候：满屋子火星
      const HOME = [[150, F - 44], [214, F - 76], [256, F - 22], [128, F + 14], [236, F + 26], [292, F - 56], [196, F - 30], [268, F + 6], [116, F - 84]];
      HOME.forEach(([hx, hy], n) => { const k = ease(cl(sweep * 1.5 - n * 0.05)), x = lerp(hx + Math.sin(now * 3 + n * 2) * 7, 84 + (n - 4) * 4, k), y = lerp(hy + Math.cos(now * 2.4 + n) * 6, F + 20, k) - Math.sin(Math.PI * k) * 14; glow(x, y, 12, 12, EMBER, 0.5 * (1 - shut)); light(x, y, 3.2, EMBER, 1 - shut); });
      // 摆出来的好东西
      if (show > 0.01) { dim(show, () => { seg(232, F + 22, 232, F + 6, PALE, 0.9, 1.6); seg(222, F + 22, 242, F + 22, PALE, 0.9, 1.6); glow(232, F - 4, 22, 22, GOLD, 0.6); ring(232, F - 4, 8, GOLD, 1, 3); }); }
      glow(px, py, 26, 26, LAMP, 0.3); light(px, py, 6.5, LAMP, 0.85); light(px, py, 3.2, EMBER, 1 - show); ring(px, py, 11.5, GOLD, show, 2.6);
      const vx = lerp(336, 304, ramp(s, 2.7, 4.4)), vy = lerp(F - 14, F + 12, ramp(s, 2.7, 4.4)); glow(vx, vy, 40, 40, GOLD, 0.5 * come); sage(vx, vy, 7.5, now, come);
    },
    seen({ s, now }) {
      const F = 204, see = ramp(s, 0.6, 3.6), px = 176, py = F + 10; room(F, now); windowAt(52, 96, 56, 48); g.beginPath(); g.rect(318, F - 78, 34, 78); fill('rgba(120,96,58,0.65)'); ink(PALE, 0.8, 1.1);
      chest(84, F + 34, 0, see, now); seg(232, F + 22, 232, F + 6, PALE, 0.9, 1.6); seg(222, F + 22, 242, F + 22, PALE, 0.9, 1.6); ring(232, F - 4, 8, GOLD, 1 - 0.5 * see, 3);
      // 十双眼睛：一道道目光，都落在他身上、落进箱子里
      const EYES = [[304, F + 12], [64, 116], [80, 126], [97, 114], [335, F - 40], [28, F + 36], [372, F + 38], [262, F + 40], [-60, F + 20], [450, F + 20]];
      EYES.forEach(([x, y], n) => { const k = n ? ramp(s, 1 + n * 0.25, 1.8 + n * 0.25) : 1; if (k <= 0.01) return; const t = mod(now * 0.5 + n * 0.17, 1), [tx, ty] = n % 3 === 2 ? [84, F + 18] : [px, py]; seg(x, y, tx, ty, n ? LAMP : GOLD, 0.42 * k * see, 0.9); ell(lerp(x, tx, t), lerp(y, ty, t), 1.3, 1.3); fill(`rgba(${n ? LAMP : GOLD},${0.9 * k * see})`); if (n) one(x, y, 3.6, 1, k); });
      glow(px, py, 30, 30, EMBER, 0.6 * see); light(px, py, 6.5, LAMP, 0.85); light(px, py, lerp(3.2, 5, see), EMBER, see); for (let n = 0; n < 12; n++) { g.beginPath(); g.arc(px, py, 11.5, (n / 12) * TAU, (n / 12) * TAU + lerp(0.52, 0.2, see)); ink(GOLD, 1 - 0.6 * see, 2.6); }
      glow(304, F + 12, 40, 40, GOLD, 0.5); sage(304, F + 12, 7.5, now);
    },

    jade({ s, now }) {
      const G = 210, cut = ramp(s, 0.9, 2.6), carve = ramp(s, 3, 4.8), polish = ramp(s, 5, 6.8), X = 250, Y = G - 6; sky(1); hills(122, L, R, 0.9); plain(122);
      // 淇水拐着弯
      { const top = [], bot = []; for (let x = L; x <= R; x += 10) { const y = 146 + 15 * Math.sin(x * 0.012 + 0.6); top.push([x, y - 7]); bot.push([x, y + 9]); } path([...top, ...bot.slice().reverse()]); g.closePath(); fill('#23436f'); path(top); ink(LAMP, 0.75, 1.1); path(bot); ink(LAMP, 0.75, 1.1); for (let n = 0; n < 40; n++) { const x = L + mod(n * 31 + now * 12, R - L), y = 147 + 15 * Math.sin(x * 0.012 + 0.6) + (n % 3) * 3 - 3; seg(x, y, x + 12, y + 0.14 * 15 * Math.cos(x * 0.012 + 0.6), LAMP, 0.5, 0.8); } }
      // 岸上的绿竹
      for (const [x, y, h, t] of BAMBOO) { const sw = (u) => Math.sin(now * 0.8 + t) * 5 * u * u, k = 0.6 + (y - 172) / 60, pts = []; for (let u = 0; u <= 1.001; u += 0.125) pts.push([x + sw(u) + u * u * 8, y - h * k * u]); path(pts); ink(LEAF, 0.9, 2 * k); pts.forEach(([bx, by], m) => { if (m) seg(bx - 2 * k, by, bx + 2 * k, by, '214,240,226', 0.8, 0.8); if (m > 3) for (const e of [-1, 1]) for (const q of [0, 1]) { g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + e * (8 + q * 5) * k, by - 3 + q * 4, bx + e * (15 + q * 6) * k, by + 3 + q * 7); ink(LEAF, 0.8, 1); } }); }
      // 石台上的一块料：切、锉、雕、磨
      g.beginPath(); g.rect(X - 40, G + 16, 80, 12); fill('#27324f'); ink(PALE, 0.9, 1.2); for (let n = 1; n < 8; n++) seg(X - 40 + n * 10, G + 16, X - 40 + n * 10, G + 28, PALE, 0.2, 0.6);
      glow(X, Y, 30 + 26 * polish, 30 + 26 * polish, JADE, 0.2 + 0.5 * polish);
      dim(1 - cut, () => { path(ROCK.map(([a, b]) => [X + a, Y + b])); g.closePath(); fill('#3a4460'); ink(PALE, 0.95, 1.3); seg(X - 8, Y - 6, X + 3, Y + 5, PALE, 0.5, 0.8); seg(X + 6, Y - 10, X + 11, Y - 1, PALE, 0.5, 0.8); });
      dim(cut * (1 - carve), () => { g.beginPath(); g.roundRect(X - 19, Y - 19, 38, 38, 3); fill('#4b6a6a'); ink(JADE, 0.95, 1.3); for (let n = 1; n < 6; n++) seg(X - 16, Y - 19 + n * 6.3, X + 16, Y - 19 + n * 6.3, JADE, 0.3, 0.6); });
      dim(carve, () => { ell(X, Y, 20, 20); fill(`rgba(${polish > 0.5 ? '150,206,180' : '96,140,128'},1)`); ink(JADE, 1, 1.5); for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU; ell(X + Math.cos(t) * 13, Y + Math.sin(t) * 13, 1.6, 1.6); ink('230,250,240', 0.9 - 0.3 * polish, 0.8); } ell(X, Y, 6, 6); fill('#141d38'); ink(JADE, 1, 1.2); });
      { const k = bump(s, 0.7, 2.8), x = X + Math.sin(now * 9) * 20; if (k > 0.01) { seg(x - 15, Y - 24, x + 15, Y + 10, GOLD, k, 1.6); for (let n = 0; n < 5; n++) { const t = mod(now * 1.6 + n / 5, 1); ell(X + (n - 2) * 6 + t * 10, Y + 12 + t * 16, 1, 1); fill(`rgba(${LAMP},${k * (1 - t)})`); } } const c = bump(s, 2.9, 4.9); if (c > 0.01) { const t = now * 5; seg(X + Math.cos(t) * 13, Y + Math.sin(t) * 13, X + Math.cos(t) * 13 + 14, Y + Math.sin(t) * 13 - 18, GOLD, c, 1.6); } }
      if (polish > 0.01) { g.beginPath(); g.arc(X, Y, 15, -2.4 + Math.sin(now) * 0.3, -1.3 + Math.sin(now) * 0.3); ink('255,255,255', 0.9 * polish, 2.2); rays(X, Y, 23, 23 + 9 * polish, 12, JADE, 0.7 * polish, now * 0.15); }
      glow(176, G - 2, 40, 40, GOLD, 0.3 + 0.3 * polish); sage(176, G - 2, 7.5, now);
    },

    basin({ s, now }) {
      const G = 212, X = 200, t = cl((s - 0.4) / 2, 0, 3.035), n = Math.min(3, Math.floor(t)), f = t - n, day = Math.sin(Math.PI * cl(f)), c = cl((n + ramp(f, 0.45, 0.75)) / 3), dip = n < 3 ? Math.sin(Math.PI * ramp(f, 0.25, 0.75)) : 0, y = lerp(G - 96, G - 22, dip);
      sky(1 - 0.5 * day); dawn(0.75 * day);
      // 一天过去又一天：日头每升起一回，就洗一回
      { const sx = X - Math.cos(Math.PI * f) * 172, sy = 198 - Math.sin(Math.PI * f) * 180; glow(sx, sy, 84, 84, '255,214,140', 0.8); ell(sx, sy, 13, 13); fill('#ffe29e'); }
      hills(G - 4, L, R, 0.8); ground(G); hall(-170, G + 2, 1.1, 0.6); hall(590, G + 2, 1, 0.6); for (const [x, k] of [[-320, 1.3], [-40, 1], [450, 1.2], [730, 1.4]]) tree(x, G + 1, k, now);
      const body = () => at(X, G + 22, 0, () => { for (const e of [-1, 0, 1]) { g.beginPath(); g.rect(e * 30 - 4, -8, 8, 9); fill('#3a3020'); ink(BRONZE, 0.9, 1); } path([[-60, -42], [-46, -7], [46, -7], [60, -42]]); g.closePath(); fill('#3a3020'); ink(BRONZE, 0.95, 1.4); for (let m = 0; m < 13; m++) { const x = -48 + m * 8; path([[x, -16], [x + 4, -26], [x + 8, -16]]); ink(BRONZE, 0.6, 0.8); } seg(-55, -30, 55, -30, BRONZE, 0.5, 0.8); seg(-50, -14, 50, -14, BRONZE, 0.5, 0.8); });
      at(X, G + 22, 0, () => { ell(0, -42, 60, 11); fill('#3a3020'); ink(BRONZE, 0.95, 1.4); ell(0, -41, 53, 8.5); fill('#2a4c7e'); ink(LAMP, 0.7, 1); });
      glow(X, y, lerp(22, 86, c), lerp(22, 86, c), GOLD, 0.3 + 0.35 * c); rays(X, y, 13, 14 + 14 * c, 14, GOLD, 0.8 * c, now * 0.1); sage(X, y, lerp(5, 8.5, c), now);
      for (let m = 0; m < 10; m++) { const a = (m / 10) * TAU + now * 0.2; ell(X + Math.cos(a) * 9, y + Math.sin(a) * 9, 2.2, 2.2); fill(`rgba(96,100,116,${0.95 * (1 - c)})`); }
      body(); at(X, G + 22, 0, () => { g.beginPath(); g.ellipse(0, -42, 60, 11, 0, 0, Math.PI); ink(BRONZE, 0.95, 1.6); for (let m = 0; m < 3; m++) { const q = mod(now * 0.4 + m / 3, 1); ell(0, -41, 12 + q * 38, 2 + q * 6); ink(LAMP, 0.7 * (1 - q) * (0.3 + 0.7 * dip), 0.9); } });
      { const q = bump(f, 0.5, 0.98) * (n < 3 ? 1 : 0); for (let m = 0; m < 6; m++) { const d = mod(now * 1.2 + m / 6, 1); seg(X - 10 + m * 4, y + 10 + d * 30, X - 10 + m * 4, y + 15 + d * 30, LAMP, 0.8 * q * (1 - d), 1); } }
    },

    bird({ s, now }) {
      const G = 214, fly = ramp(s, 0.4, 3.8), perch = ramp(s, 3.6, 4.2), P = [258, 138]; sky(1); hills(G - 4, L, R, 0.7);
      // 山丘，一角突出来
      const HILL = [[190, G], [212, 186], [236, 170], [246, 150], [272, 146], [280, 126], [306, 104], [342, 100], [374, 122], [402, 160], [438, 190], [474, G]]; path(HILL); g.closePath(); fill('#17223f'); path(HILL); ink(PALE, 0.9, 1.3); HILL.forEach(([x, y], n) => { if (n && n < 11) for (let m = 0; m < 3; m++) seg(x + 2 + m * 7, y + 6 + m * 4, x + 9 + m * 7, y + 22 + m * 6, PALE, 0.22, 0.6); });
      ground(G);
      // 京城这一边：百姓各有各的家，都住下了
      for (const [x, k] of [[30, 0.9], [104, 0.75], [-56, 0.85], [-150, 1], [-250, 0.8], [-350, 0.95], [540, 0.85], [640, 1], [740, 0.85]]) { hut(x, G + 1, k, 1); one(x - 30 * k, G + 8, 3.4, 1); one(x + 32 * k, G + 12, 3, 1); }
      for (const [x, k] of [[70, 0.8], [-100, 1], [-200, 0.9], [-300, 1.1], [500, 1], [590, 0.8], [700, 1.1]]) tree(x, G + 1, k, now);
      // 一个人走来走去，停下来，抬头看
      for (let u = 0; u < 1; u += 0.045) { ell(36 + 134 * u + Math.sin(u * 9) * 14, 246 + Math.sin(u * 15) * 7, 1.2, 1.2); fill(`rgba(${LAMP},0.55)`); } one(174, 244, 5.5, 0.6);
      const bx = lerp(34, P[0], ease(fly)), by = lerp(62, P[1], fly) - Math.sin(Math.PI * fly) * 46; dash(174, 238, bx - 4, by + 8, LAMP, 0.6 * perch, 0.9, 16);
      // 黄鸟
      at(bx, by, 0, () => { g.scale(2.1, 2.1); const flap = 1 - perch; seg(-5, 1, -13, 4, YEL, 0.95, 1.6); seg(-5, 0, -13, 0, YEL, 0.95, 1.4); ell(0, 0, 7, 4.6); fill('#e2bd52'); ink(YEL, 1, 1); ell(6.5, -4, 3.3, 3.3); fill('#e2bd52'); ink(YEL, 1, 1); path([[9.3, -5], [13.5, -3.6], [9.3, -2.6]]); g.closePath(); fill('#f0a060'); if (flap > 0.05) { const w = Math.sin(now * 16) * 8 * flap; g.beginPath(); g.moveTo(-4, -2); g.quadraticCurveTo(-2, -11 - w, -10, -10 - w); g.quadraticCurveTo(-3, -4, 4, -2); g.closePath(); fill('#c9a040'); ink(YEL, 1, 1); } else { g.beginPath(); g.arc(-1, -0.5, 4.6, 0.3, 2.6); ink('150,116,40', 1, 1.2); } if (flap < 0.5) { seg(-1, 4, -1, 7.5, YEL, 0.95, 1); seg(2.5, 4, 2.5, 7.5, YEL, 0.95, 1); } });
      for (let n = 0; n < 2; n++) { const q = mod(now * 0.7 + n / 2, 1); g.beginPath(); g.arc(bx + 24, by - 10, 4 + q * 13, -1, 0.3); ink(YEL, 0.9 * perch * (1 - q), 1.1); }
    },

    tilt({ s, now }) {
      const G = 244, T = 44; sky(1); hills(G - 4, L, R, 0.7); ground(G); for (let n = 0; n < 26; n++) tuft(L + 20 + n * 48, G + 2, 1 + RND[n][1], now, 0.5); for (const [x, k] of [[-300, 1.5], [-150, 1.2], [540, 1.3], [700, 1.6]]) tree(x, G + 1, k, now);
      for (const x of [124, 276]) { seg(x, G, x, T, PALE, 0.9, 2.8); seg(x, T + 22, x + (x < 200 ? 22 : -22), T, PALE, 0.6, 1.4); } seg(114, T, 286, T, PALE, 0.95, 3.2);
      dash(200, T, 200, G - 4, GOLD, 0.55, 1, 14); seg(192, G - 4, 208, G - 4, GOLD, 0.7, 1.2);
      // 四样东西，一样一样来拉它：怒、惧、偏爱、忧
      const E = [[54, 100, RED, -1, 0.5, 36], [346, 100, FEAR, 1, 1.9, 32], [58, 206, PINK, -1, 3.3, 26], [342, 206, BLUE, 1, 4.7, 24]]; let dx = 0;
      const ks = E.map(([, , , dir, t0, amp], n) => { const k = ramp(s, t0, t0 + 1); dx += dir * amp * k * (0.62 + 0.38 * Math.sin(now * (1.1 + n * 0.37) + n * 2)); return k; });
      const th = dx / 130, bx = 200 + Math.sin(th) * 128, by = T + Math.cos(th) * 128;
      E.forEach(([x, y, c], n) => { const k = ks[n]; if (k <= 0.01) return; seg(x, y, bx, by, c, 0.8 * k, 1.3); glow(x, y, 36, 36, c, 0.5 * k);
        if (n === 0) rage(x, y, k);
        if (n === 1) for (let m = 0; m < 3; m++) ring(x + Math.sin(now * 23 + m) * 1.8, y + Math.cos(now * 19 + m) * 1.2, 7 + m * 4.5, c, k * (0.9 - m * 0.25), 1);
        if (n === 2) { g.beginPath(); for (let q = 0; q < 12; q += 0.25) g.lineTo(x + Math.cos(q + now * 0.6) * (2 + q * 1.3), y + Math.sin(q + now * 0.6) * (2 + q * 1.3)); ink(c, k, 1.4); }
        if (n === 3) for (let m = -2; m <= 2; m++) { g.beginPath(); g.moveTo(x + m * 6, y - 8); g.quadraticCurveTo(x + m * 7, y + 6, x + m * 9 + Math.sin(now + m) * 2, y + 18); ink(c, k * 0.9, 1.2); }
        light(x, y, 4.5, c, k); });
      seg(200, T, bx, by, GOLD, 0.95, 1.5); at(bx, by, -th, () => { path([[-6, 7], [6, 7], [0, 20]]); g.closePath(); fill('#3a3020'); ink(GOLD, 0.95, 1.2); }); glow(bx, by, 40, 40, GOLD, 0.5); sage(bx, by, 8, now);
    },

    absent({ s, now }) {
      const F = 200, away = ramp(s, 0.6, 4.4), X = 150, Y = F + 16; room(F, now); windowAt(286, 84, 62, 52);
      for (let n = 0; n < 7; n++) { ell(292 + RND[n][0] * 50, 90 + RND[n][1] * 40, 0.9, 0.9); fill(`rgba(${LAMP},0.9)`); }
      // 敲着的磬：声音一圈圈过来
      seg(62, F + 10, 62, F - 70, PALE, 0.9, 2); seg(112, F + 10, 112, F - 70, PALE, 0.9, 2); seg(56, F - 70, 118, F - 70, PALE, 0.95, 2.4); seg(87, F - 70, 87, F - 56, GOLD, 0.8, 1); at(87, F - 44 + Math.sin(now * 5) * 0.8, Math.sin(now * 5) * 0.05, () => { path([[-16, 4], [0, -12], [18, 2], [14, 8], [0, -3], [-12, 10]]); g.closePath(); fill('#3b4664'); ink(LAMP, 0.95, 1.3); });
      for (let n = 0; n < 5; n++) { const q = mod(now * 0.3 + n / 5, 1); g.beginPath(); g.arc(87, F - 44, 14 + q * 120, -0.5, 0.75); ink(LAMP, 0.75 * (1 - q), 1.1); }
      // 开着花的枝
      jar(322, F + 22, 26, 0.9); for (const [dx, dy] of [[-10, -34], [6, -40], [16, -28], [-2, -50], [-18, -22]]) { g.beginPath(); g.moveTo(322, F - 2); g.quadraticCurveTo(322 + dx * 0.3, F - 14 + dy * 0.4, 322 + dx, F - 4 + dy); ink(PALE, 0.8, 1); ell(322 + dx, F - 4 + dy, 2.6, 2.6); fill(`rgba(${PINK},0.95)`); }
      // 矮桌上一碗饭，冒着热气
      path([[184, F + 22], [280, F + 22], [290, F + 34], [174, F + 34]]); g.closePath(); fill('#2a3350'); ink(GOLD, 0.85, 1.2); for (const x of [184, 280]) seg(x, F + 34, x, F + 44, GOLD, 0.7, 1.6);
      g.beginPath(); g.moveTo(218, F + 12); g.quadraticCurveTo(221, F + 25, 232, F + 25); g.quadraticCurveTo(243, F + 25, 246, F + 12); g.closePath(); fill('#5b4334'); ink('224,178,142', 1, 1.3); ell(232, F + 11, 12, 3.4); fill('#e8e0c8'); ink('224,178,142', 1, 1);
      for (let n = 0; n < 3; n++) { const q = mod(now * 0.35 + n / 3, 1), pts = []; for (let u = 0; u <= 1; u += 0.1) pts.push([224 + n * 8 + Math.sin(u * 7 + now * 2 + n) * 3, F + 8 - u * 24 * q - 2]); path(pts); ink(LAMP, 0.7 * (1 - q), 1); }
      // 人坐在这里，心已经从窗口出去了
      const hx = lerp(X, 326, ease(away)), hy = lerp(Y, 104, ease(away)) - Math.sin(Math.PI * away) * 26; for (let u = 0.08; u < away; u += 0.07) { ell(lerp(X, 326, ease(u)), lerp(Y, 104, ease(u)) - Math.sin(Math.PI * u) * 26, 1.2, 1.2); fill(`rgba(${GOLD},0.6)`); }
      glow(X, Y, 28, 28, LAMP, 0.3 * (1 - 0.6 * away)); ring(X, Y, 9, LAMP, 0.9, 1.6); light(X, Y, 8, LAMP, 0.75 * (1 - away)); if (away > 0.5) for (let n = 0; n < 8; n++) { g.beginPath(); g.arc(X, Y, 14, (n / 8) * TAU, (n / 8) * TAU + 0.4); ink(LAMP, 0.5 * (away - 0.5) * 2, 1); }
      glow(hx, hy, 22, 22, GOLD, 0.6); light(hx, hy, lerp(5, 3, away), GOLD, 1);
    },

    bias({ s, now }) {
      const G = 150, k = ramp(s, 1, 4.6), A = [110, 122], B = [290, 122], V = [200, 238]; sky(1); hills(G, L, R, 0.8); plain(G); for (const [x, z] of [[-330, 1.2], [-180, 1.5], [-40, 1], [440, 1], [580, 1.5], [720, 1.2]]) tree(x, G + 14, z, now);
      // 两个人本来一样大
      for (const [x] of [A, B]) { path([[x - 20, G + 8], [x - 14, G - 8], [x + 14, G - 8], [x + 20, G + 8]]); g.closePath(); fill('#1d2848'); ink(PALE, 0.8, 1.1); }
      // 看的人：眼光过去，一边染了喜欢，一边染了厌恶
      for (const [T, c, w] of [[A, PINK, 44], [B, '96,112,150', 44]]) { const q = g.createLinearGradient(V[0], V[1], T[0], T[1]); q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(1, `rgba(${c},${0.34 * k})`); path([V, [T[0] - w, T[1] - 26], [T[0] + w, T[1] - 26]]); g.closePath(); g.fillStyle = q; g.fill(); seg(V[0], V[1], T[0] - w, T[1] - 26, c, 0.5 * k, 0.8); seg(V[0], V[1], T[0] + w, T[1] - 26, c, 0.5 * k, 0.8); }
      glow(A[0], A[1], 20 + 40 * k, 20 + 40 * k, PINK, 0.35 + 0.35 * k); rays(A[0], A[1], 10 + 8 * k, 14 + 22 * k, 16, PINK, 0.8 * k, now * 0.1); light(A[0], A[1], lerp(7, 15, k), LAMP, 0.9); ell(A[0] + 4, A[1] + 3, 2.2, 2.2); fill(`rgba(40,30,40,${0.95 * (1 - k)})`);
      light(B[0], B[1], lerp(7, 3, k), LAMP, lerp(0.9, 0.4, k)); ell(B[0] - 3, B[1] - 2, 1.8, 1.8); fill(`rgba(${GOLD},${0.95 * (1 - k)})`); if (k > 0.02) for (let n = 0; n < 6; n++) { g.beginPath(); g.arc(B[0], B[1], 9 + n * 3.4, 0.4 + n, 1.9 + n); ink('70,80,110', 0.8 * k, 2.2); }
      // 真实的大小：两圈一样的虚线
      for (const [x, y] of [A, B]) for (let n = 0; n < 14; n++) { g.beginPath(); g.arc(x, y, 11, (n / 14) * TAU, (n / 14) * TAU + 0.26); ink(GOLD, 0.95, 1.2); }
      glow(V[0], V[1], 30, 30, LAMP, 0.35); one(V[0], V[1], 7, 0.5);
    },

    nation({ now, p }) {
      const kind = p.kind, greed = p.greed, hv = (x) => cl(kind * 1.7 - Math.abs(x - 200) / 900) * (1 - greed);
      capital(now, { heart: hv, red: greed, flee: 0.22 * greed, dark: 0.35 * greed });
      // 君主一家
      for (const e of [-1, 1]) for (const d of [17, 34]) { light(200 + e * d, 154, 3.4, LAMP, 0.8); light(200 + e * d, 154, 2, GOLD, kind * (1 - greed)); light(200 + e * d, 154, 2.4, RED, greed); }
      glow(200, 152, 60, 34, GOLD, 0.5 * kind * (1 - greed)); glow(200, 152, 80, 44, RED, 0.5 * greed);
      if (kind < 0.995 && kind > 0.01) { ell(200, 190, 700 * kind, 150 * kind); ink(GOLD, 0.8 * (1 - kind), 1.6); } if (greed < 0.995 && greed > 0.01) { ell(200, 190, 700 * greed, 150 * greed); ink(RED, 0.8 * (1 - greed), 1.6); }
    },

    peach({ s, now }) {
      const G = 212, go = ramp(s, 0.8, 4.4), out = ramp(s, 3.6, 5.4), tie = ramp(s, 5, 6.6); sky(1); hills(G - 4, L, R, 0.8); ground(G);
      const peachTree = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); const C = [[-24, -58, 22], [24, -62, 23], [2, -80, 25]]; g.beginPath(); g.moveTo(-4, 0); g.quadraticCurveTo(-1, -22, -3, -40); g.lineTo(3, -40); g.quadraticCurveTo(2, -20, 5, 0); g.closePath(); fill('#2a3350'); ink(PALE, 0.9, 1.1); seg(0, -30, -22, -54, PALE, 0.9, 2.4); seg(0, -34, 22, -58, PALE, 0.9, 2.4); seg(0, -38, 2, -70, PALE, 0.9, 2); for (const [cx, cy, rr] of C) { ell(cx, cy, rr, rr * 0.82); fill('#1b3548'); ink(LEAF, 0.6, 0.9); } BLOOM.forEach(([a, b], n) => { const [cx, cy, rr] = C[n % 3], lx = cx + a * rr * 0.95 + Math.sin(now * 0.9 + n) * 0.6, ly = cy + b * rr * 0.78; if (n % 5 === 0) { ell(lx, ly, 2.2, 2.2); fill(`rgba(${PINK},0.95)`); } else seg(lx - 2.4, ly + 1, lx + 2.4, ly - 1.4, LEAF, 0.85, 1.3); }); });
      for (const [x, k] of [[-370, 1], [-240, 1.3], [-96, 1.1], [520, 1.2], [650, 1], [770, 1.3]]) peachTree(x, G + 2, k); peachTree(104, G + 2, 1.6);
      for (let n = 0; n < 16; n++) { const q = mod(now * 0.07 + RND[n][0], 1); ell(60 + RND[n][1] * 110 + Math.sin(q * 9 + n) * 8, G - 110 + q * 120, 1.5, 1); fill(`rgba(${PINK},${0.85 * Math.sin(Math.PI * q)})`); }
      // 夫家
      hut(316, G + 2, 1.5, 1); for (const [x, k] of [[440, 0.9], [-170, 0.9], [590, 1]]) hut(x, G + 1, k, 0.8);
      const T = [262, G + 26], bx = lerp(22, T[0], ease(go)), by = lerp(G + 32, T[1], go);
      const KIN = [[300, G + 8, -26, -12], [318, G + 10, 26, -10], [334, G + 8, -22, 14], [344, G + 12, 24, 12]];
      KIN.forEach(([x, y, ox, oy], n) => { const fx = lerp(x, T[0] + ox, ease(out)), fy = lerp(y, T[1] + oy, ease(out)); seg(fx, fy, bx, by, GOLD, 0.8 * tie, 1.1); one(fx, fy, n < 2 ? 5.5 : 4.2, tie); });
      for (let u = 0; u < go; u += 0.05) { ell(lerp(22, T[0], ease(u)), lerp(G + 32, T[1], u), 1.2, 1.2); fill(`rgba(${PINK},0.5)`); }
      glow(bx, by, 34, 34, PINK, 0.45); light(bx, by, 6, PINK, 1); ring(bx, by, 10.5, GOLD, tie, 1.1);
    },

    square({ s, now }) {
      const X = 200, Y = 146; sky(1); hills(250, L, R, 0.6); plain(252);
      // 上下、前后、左右：六个方向的人
      const N = [[200, 50, 5.5], [200, 242, 5.5], [290, 82, 4.4], [110, 214, 7], [82, 146, 5.5], [318, 146, 5.5]];
      for (let ix = -5; ix <= 5; ix++) for (let iy = -1; iy <= 1; iy++) { const x = X + ix * 118, y = Y + iy * 96; if (Math.abs(ix) > 1) { one(x, y, 4, 0.5, 0.5); if (ix < 5) seg(x + 10, y, x + 108, y, PALE, 0.16, 0.7); } }
      // 矩：木匠的曲尺
      { g.beginPath(); g.rect(X - 4, Y - 4, 96, 8); fill('rgba(150,122,70,0.5)'); ink(GOLD, 0.8, 1); g.beginPath(); g.rect(X - 4, Y - 4, 8, 68); fill('rgba(150,122,70,0.5)'); ink(GOLD, 0.8, 1); for (let n = 1; n < 12; n++) seg(X + n * 8, Y - 4, X + n * 8, Y + (n % 2 ? -1 : 1), GOLD, 0.8, 0.8); for (let n = 1; n < 8; n++) seg(X - 4, Y + n * 8, X + (n % 2 ? -1 : 1), Y + n * 8, GOLD, 0.8, 0.8); }
      N.forEach(([x, y, r], n) => { const pair = Math.floor(n / 2), t0 = 0.5 + pair * 2 + (n % 2) * 0.5, come = ramp(s, t0, t0 + 0.9), give = ramp(s, t0 + 0.8, t0 + 1.7), d = Math.hypot(x - X, y - Y), ux = (x - X) / d, uy = (y - Y) / d, O = N[n ^ 1];
        seg(X + ux * 24, Y + uy * 24, x - ux * 10, y - uy * 10, PALE, 0.25, 0.8);
        // 他讨厌的那种对待：冲过来，到他这里就停下
        { const far = lerp(d - 10, 26 + (d - 36) * 0.42, give); zig(X + ux * far, Y + uy * far, X + ux * 26, Y + uy * 26, RED, 0.9 * come, 1.5, 4, come); } if (come > 0.9) { seg(X + ux * 24 - uy * 7, Y + uy * 24 + ux * 7, X + ux * 24 + uy * 7, Y + uy * 24 - ux * 7, GOLD, 0.95, 2.6); }
        // 往对面去的，换成平和的
        const od = Math.hypot(O[0] - X, O[1] - Y), ox = (O[0] - X) / od, oy = (O[1] - Y) / od; if (give > 0.01) { seg(X + ox * 24 + oy * 3.5, Y + oy * 24 - ox * 3.5, X + ox * lerp(24, od - 10, give) + oy * 3.5, Y + oy * lerp(24, od - 10, give) - ox * 3.5, GOLD, 0.9, 1.5); const q = mod(now * 0.5 + n * 0.3, 1); light(X + ox * lerp(24, od - 10, q * give) + oy * 3.5, Y + oy * lerp(24, od - 10, q * give) - ox * 3.5, 1.8, GOLD, 0.95); }
        one(x, y, r, ramp(s, t0 + 1.4, t0 + 2.2)); });
      ring(X, Y, 23, GOLD, 0.8, 1.2); glow(X, Y, 44, 44, GOLD, 0.5); sage(X, Y, 9, now);
    },

    mountain({ s, now }) {
      const G = 210; sky(1); hills(G - 4, L, R, 0.7);
      // 石头一层层叠上去
      const crag = (X, k, seed0) => { const O = [[-176, 0], [-150, -26], [-126, -32], [-104, -78], [-80, -84], [-58, -126], [-36, -138], [-12, -172], [4, -160], [16, -126], [50, -118], [62, -84], [104, -76], [116, -44], [150, -34], [182, 0]].map(([x, y]) => [X + x * k, G + y * k]); path(O); g.closePath(); fill('#1a2748'); g.save(); path(O); g.closePath(); g.clip(); for (let m = 0, y = G - 9; y > G - 170 * k; m++, y -= 13) { const pts = []; for (let x = X - 190 * k; x <= X + 190 * k; x += 8) pts.push([x, y + (x - X) * 0.1 + Math.sin(x * 0.05 + m * 1.9) * 3.4 + Math.sin(x * 0.17 + m) * 1.6]); path(pts); ink(PALE, 0.5, 0.9); for (let j = (m % 3); j < 18; j += 3) { const x = X - 180 * k + (m % 2) * 11 + j * 21 + RND[seed0 + ((m * 5 + j) % 40)][0] * 9; seg(x, y + 1 + (x - X) * 0.1, x + (RND[seed0 + ((m + j * 3) % 40)][1] - 0.5) * 10, y + 12 + (x - X) * 0.1, PALE, 0.3, 0.7); } } g.restore(); path(O); ink(PALE, 0.95, 1.4); };
      crag(-210, 0.62, 300); crag(610, 0.72, 340); crag(200, 1, 380); ground(G);
      // 太师在最高处，百姓都看着
      const T = [188, G - 182];
      CROWD.forEach(([x, y], n) => { const k = ramp(s, 0.4 + RND[n][0] * 3.2, 1.2 + RND[n][0] * 3.2); if (Math.abs(x - 200) < 340) { seg(x, y - 3, T[0], T[1] + 6, LAMP, 0.32 * k, 0.8); const q = mod(now * 0.35 + RND[n][1], 1); ell(lerp(x, T[0], q), lerp(y, T[1] + 6, q), 1.1, 1.1); fill(`rgba(${LAMP},${0.8 * k * (1 - q)})`); } one(x, y, 3.6 + (y - 218) * 0.03, 0.5); });
      glow(T[0], T[1], 44, 44, MIN, 0.6); rays(T[0], T[1], 11, 18, 12, MIN, 0.7, now * 0.1); light(T[0], T[1], 7 * (1 + 0.05 * Math.sin(now * 2.2)), MIN, 1);
    },

    hoard({ s, now }) {
      const take = ramp(s, 0.4, 2.6), back = ramp(s, 3.6, 6.2), j = take * (1 - back);
      capital(now, { heart: back, jars: j, flee: j - 0.25 * back, dark: 0.3 * j });
    },
    calamity({ s, now }) {
      const k = ramp(s, 0.5, 5.5); capital(now, { jars: 1, red: 0, flee: 0.9 * ramp(s, 2.4, 6.4), dark: k, crack: ramp(s, 1.2, 5.8), king: 1 });
      // 君主身边都是小人
      for (const [dx, dy] of [[-18, 2], [17, 3], [-34, 3], [33, 2]]) { glow(200 + dx, 152 + dy, 14, 14, EMBER, 0.6); light(200 + dx, 152 + dy, 3.6, EMBER, 1); }
      // 好人来了，也只能站在外面
      const gx = lerp(60, 132, ramp(s, 3.6, 6)), gy = 240; glow(gx, gy, 36, 36, GOLD, 0.5); sage(gx, gy, 7, now); dash(gx + 10, gy - 6, 184, 212, GOLD, 0.4 * ramp(s, 5.6, 6.8), 1, 8);
    },
    final({ s, now }) {
      const k = ramp(s, 0.4, 3.4), step = ramp(s, 1.4, 4.6); capital(now, { heart: 1, jars: 0, flee: -0.5 * k, king: 0 }); dawn(0.3 * k);
      // 一条正路，从朝堂直通到百姓中间
      path([[188, 186], [212, 186], [236, 300], [164, 300]]); g.closePath(); fill(`rgba(150,122,70,${0.7 * k})`); seg(188, 186, 164, 300, GOLD, 0.9 * k, 1.4); seg(212, 186, 236, 300, GOLD, 0.9 * k, 1.4); for (let n = 1; n < 9; n++) { const y = 186 + n * n * 1.7; seg(200 - (12 + (y - 186) * 0.21), y, 200 + 12 + (y - 186) * 0.21, y, GOLD, 0.5 * k, 0.8); }
      const y = lerp(152, 228, ease(step)); TOWNFOLK.forEach(([x, fy]) => { const fx = x + (200 - x) * 0.15 * k; if (Math.abs(fx - 200) < 120 && fy > 200) seg(fx, fy, 200, y, GOLD, 0.3 * ramp(s, 4, 6), 0.7); });
      glow(200, y, 44, 44, GOLD, 0.5 * step); light(200, y, 6.5, KING, 1); ring(200, y, 11, GOLD, 0.9 * step, 1.4);
    },

    court({ now, p }) {
      const G = 204, h = p.hold, b = p.block; sky(1 - 0.35 * b); hills(120, L, R, 0.9); plain(120);
      hall(200, 126, 0.95, 1 - 0.6 * b); light(200, 100, 4.5, KING, 1); for (let n = 0; n < 4; n++) seg(146 - n * 9, 132 + n * 6, 254 + n * 9, 132 + n * 6, PALE, 0.35, 0.8);
      // 子孙和百姓：两边的屋子
      for (const [x, k] of [[24, 0.72], [376, 0.72], [-84, 0.9], [-196, 1], [-306, 0.9], [-404, 1], [486, 0.9], [596, 1], [706, 0.9], [806, 1]]) { hut(x, G + 40, k, lerp(0.3, 1, h) * (1 - 0.85 * b)); one(x + (x < 200 ? 26 : -26) * k, G + 44, 3.4, h * (1 - b), 1 - 0.5 * b); if (b > 0.02) zig(x - 20, G + 46, x + 24, G + 50, RED, 0.7 * b, 1.1, 3); }
      // 有本事的人
      const ty = G - 4 - 52 * h + 12 * b, my = lerp(G + 36, 166, b);
      if (h > 0.01) { g.beginPath(); g.ellipse(200, G + 36, 28 + 132 * h, 16 + 96 * h, 0, Math.PI, TAU); ink(MIN, 0.85 * h, 2); g.beginPath(); g.ellipse(200, G + 36, 34 + 136 * h, 20 + 102 * h, 0, Math.PI, TAU); ink(MIN, 0.3 * h, 5); }
      [96, 148, 200, 252, 304].forEach((x, n) => { const y = ty - (n === 2 ? 0 : Math.abs(n - 2) * -3), a = 1 - 0.62 * b; seg(x, y - 9, lerp(x, 200, 0.55), 134, GOLD, 0.6 * h, 1); glow(x, y, 20 + 14 * h, 20 + 14 * h, LAMP, 0.35 * a); rays(x, y, 8, 8 + (5 + 7 * h) * (1 - b), 10, GOLD, 0.9 * a * (1 - b), now * 0.1 + n); light(x, y, 5.5, LAMP, a); light(x, y, 2.6, GOLD, a * h); if (b > 0.02) { for (const e of [-9, 0, 9]) seg(x + e, y - 16, x + e, y + 9, '204,110,104', 0.9 * b, 1.6); } });
      if (b > 0.02) { seg(66, ty - 16, 334, ty - 16, '204,110,104', b, 3.4); seg(66, ty + 9, 334, ty + 9, '204,110,104', 0.7 * b, 1.6); }
      glow(200, my, 30 + 14 * b, 30 + 14 * b, MIN, 0.5); light(200, my, 6.5 + 3.5 * b, MIN, 1); if (b > 0.02) rage(200, my, b);
    },

    granary({ s, now }) {
      const H = 140, full = ramp(s, 0.5, 6.2); sky(1); hills(H, L, R, 1); plain(H);
      // 吃的人少：远处一张矮桌，两个人
      path([[40, 158], [92, 158], [98, 166], [34, 166]]); g.closePath(); fill('#2a3350'); ink(GOLD, 0.8, 1); for (const x of [52, 80]) { ell(x, 157, 5, 1.8); fill('#e8e0c8'); } one(46, 150, 3.6, 0.4); one(86, 150, 3.6, 0.4);
      // 种的人多：一垄一垄的禾，田里到处是人，手脚都快
      for (let row = 0; row < 5; row++) { const y = 192 + row * 16, k = 0.62 + row * 0.12; for (let x = L + (row % 2) * 9; x < R; x += 17 * k) if (x < 226 + row * 4 || x > 404 - row * 4) stalk(x, y, k, now, 0.9); }
      for (let n = 0; n < 30; n++) { const row = n % 5, y = 190 + row * 16, x0 = n < 12 ? 14 + ((n * 53) % 200) : (n % 2 ? -30 - ((n * 71) % 380) : 420 + ((n * 67) % 390)), x = x0 + Math.sin(now * 2.4 + n * 1.7) * 9; one(x, y - 8 - Math.abs(Math.sin(now * 4.8 + n)) * 2.5, 3.2 + row * 0.5, 0.7); }
      // 粮食一路送进仓里
      const D = [300, 214]; for (let n = 0; n < 10; n++) { const q = mod(now * 0.22 + n / 10, 1), P = bez(60 + (n % 4) * 44, 190 + (n % 5) * 14, 230, 250, D[0], D[1], 20)[Math.round(q * 20)]; ell(P[0], P[1], 1.8, 1.8); fill(`rgba(${GRAIN},${Math.sin(Math.PI * q)})`); }
      at(318, 222, 0, () => { g.beginPath(); g.rect(-30, -44, 60, 44); fill('#2a2f40'); ink(GRAIN, 0.9, 1.3); for (let n = 1; n < 8; n++) seg(-30 + n * 7.5, -44, -30 + n * 7.5, 0, GRAIN, 0.25, 0.6); for (let n = 1; n < 4; n++) seg(-30, -n * 11, 30, -n * 11, GRAIN, 0.35, 0.7); path([[-38, -42], [0, -76], [38, -42]]); g.closePath(); fill(WALL); ink(GRAIN, 0.95, 1.3); for (let n = 1; n < 10; n++) seg(0, -76, lerp(-36, 36, n / 10), -43, GRAIN, 0.4, 0.6); g.beginPath(); g.rect(-9, -22, 18, 22); fill(`rgba(255,214,136,${0.2 + 0.6 * full})`); ink(GOLD, 0.8, 1); });
      glow(318, 204, 60 * full, 50 * full, GOLD, 0.4 * full);
      for (let n = 0; n < 11; n++) { const k = ramp(full, n / 12, n / 12 + 0.12); if (k > 0.01) dim(k, () => jar(232 + n * 15, 250 - (n % 2) * 6, 15, 0.95)); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
