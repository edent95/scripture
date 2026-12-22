// 《中庸》第 1 章的画面：性、道、教，一个人的时候，中与和。没有情节，只画经文说的关系，不加人、不加事。
// 从头到尾同一套说法：上天给的「性」= 每个人心里那一小点金；顺着它走出来的「道」= 脚下的金线；君子 = 金光；别的人 = 蓝白光。
// 四种情绪：喜 = 粉，怒 = 红，哀 = 蓝，乐 = 绿。藏起来的念头 = 橙红的小火星。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props } from './genesis-kit.js';

export const BEATS = [
  { at: '上天赋予人的', set: 'give', dur: 6, p: {} },
  { at: '顺着天性去做', set: 'way', dur: 6.5, p: { go: 1 } },
  { at: '把这条路修整好', set: 'way', dur: 7, p: { go: 1, mend: 1 } },
  { at: '一刻也离不开', set: 'under', dur: 6, p: {} },
  { at: '能离开的，就不是', set: 'off', dur: 7, p: {} },
  { at: '在没人看见的地方', set: 'unseen', dur: 7.5, p: {} },
  { at: '在没人听见的地方', set: 'unheard', dur: 7, p: {} },
  { at: '越隐蔽，反而越容易露出来', set: 'chest', dur: 7, p: {} },
  { at: '越细小，反而越显眼', set: 'mote', dur: 6.5, p: {} },
  { at: '所以君子在独自一人', set: 'alone', dur: 7, p: {} },
  { at: '心不偏向任何一边', set: 'heart', dur: 6, p: { hold: 1 } },
  { at: '都恰到好处、合乎分寸', set: 'heart', dur: 8, p: { hold: 1, out: 1 } },
  { at: '是天下一切的根本', set: 'base', dur: 7, p: {} },
  { at: '是天下人都走得通的路', set: 'roads', dur: 7, p: {} },
  { at: '天和地就各安其位', set: 'cosmos', dur: 7, p: { set: 1 } },
  { at: '万物就生长繁育', set: 'cosmos', dur: 7, p: { set: 1, grow: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { way: { go: 0, mend: 0 }, heart: { hold: 0, out: 0 }, cosmos: { set: 0, grow: 0 } });

const JOY = '244,150,190', ANGER = '232,96,76', SAD = '110,160,244', DELIGHT = '142,214,150', EMBER = '244,140,84', KING = '190,150,240';
const LEAF = '150,206,186', LAND = '#111a33', WALL = '#1b2747';
const RND = (() => { const r = seeded(173); return Array.from({ length: 400 }, () => [r(), r(), r(), r()]); })();
const mod = (a, m) => ((a % m) + m) % m;
/** 站在地上的人：[x, y, 半径] */
const FOLK = (() => { const r = seeded(29), out = []; for (let t = 0; t < 6000 && out.length < 62; t++) { const y = 206 + r() * 56, x = L + r() * (R - L); if (out.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.3) > 31)) out.push([x, y, lerp(4, 5.4, (y - 206) / 56)]); } return out.sort((a, b) => a[1] - b[1]); })();

// ── 从眼前弯弯地通到远处的一条路。u 从远 0 到近 1 ──
const wayX = (u) => 200 + Math.sin(u * 5.2 + 0.4) * (6 + 52 * u), wayY = (u) => 122 + 168 * u ** 1.3, wayW = (u) => 2 + 24 * u ** 1.2;
const TUFTS = (() => { const r = seeded(61), out = []; for (let t = 0; t < 4000 && out.length < 190; t++) { const u = 0.04 + r() * 0.96, x = L + r() * (R - L), off = Math.abs(x - wayX(u)) - wayW(u); if (out.every((o) => Math.hypot((o.x - x) / 2, wayY(o.u) - wayY(u)) > 7 + 7 * u)) out.push({ u, x, off, t: r() * 9, tree: r() < 0.16 && off > 34 * (0.4 + u) && u < 0.8 }); } return out.sort((a, b) => a.u - b.u); })();
/** 路上的石头：[u, 偏左偏右, 大小, 滚去哪边] */
const STONES = [[0.9, 0.35, 15, 1], [0.76, -0.4, 13, -1], [0.62, 0.2, 11, 1], [0.5, -0.3, 9, -1], [0.38, 0.3, 7, 1], [0.27, -0.2, 5, -1]];
/** 四面八方的村子：[x, y] 和它们之间的路 */
const TOWNS = [[196, 206], [88, 148], [170, 134], [292, 142], [350, 190], [322, 250], [120, 256], [40, 208], [-70, 160], [-110, 232], [-210, 180], [-300, 238], [-350, 156], [455, 150], [480, 236], [585, 184], [690, 246], [740, 160]];
const LINKS = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7], [1, 7], [2, 3], [4, 5], [6, 7], [7, 8], [6, 9], [8, 9], [8, 10], [9, 11], [10, 11], [10, 12], [4, 13], [5, 14], [13, 14], [13, 15], [14, 16], [15, 16], [15, 17], [1, 8], [3, 13]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { bird, deer, fish, garden, sheep } = props(K);
  const glow = (x, y, rx, ry, c, a) => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${cl(a)})`); q.addColorStop(0.4, `rgba(${c},${cl(a) * 0.4})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  const dim = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const ground = (y, x0 = L, x1 = R) => { g.fillStyle = LAND; g.fillRect(x0, y, x1 - x0, 600); seg(x0, y, x1, y, PALE, 0.7, 1.1); for (let n = 1; n < 7; n++) seg(x0, y + n * n * 2.6, x1, y + n * n * 2.6, PALE, 0.2 - n * 0.024, 0.6); };
  const bez = (x0, y0, cx, cy, x1, y1, n = 24) => Array.from({ length: n + 1 }, (_, m) => { const t = m / n, u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; });
  const part = (pts, k) => pts.slice(0, Math.max(2, Math.round(cl(k) * pts.length)));
  /** 一个人：蓝白的光，心里有没有上天给的那一点金 */
  const one = (x, y, r, heart = 1, a = 1) => { light(x, y, r, LAMP, a * lerp(0.35, 0.85, heart)); if (heart > 0.02) { light(x, y, r * 0.55, GOLD, a * heart); ring(x, y, r * 1.75, GOLD, a * heart * 0.7, 0.9); } };
  const sage = (x, y, r, now, a = 1) => light(x, y, r * (1 + 0.05 * Math.sin(now * 2.2)), GOLD, a);
  const tree = (x, y, k, now, a = 1) => { if (k <= 0.02) return; at(x, y, 0, () => { g.scale(k, k); dim(a, () => { seg(0, 0, 0, -26, PALE, 0.9, 2.4); const w = Math.sin(now * 0.8 + x) * 0.8; for (const [dx, dy, r] of [[-10, -28, 9], [10, -29, 9.5], [0, -39, 12.5]]) { ell(dx + w, dy, r, r * 0.92); fill('#1b3548'); ink(LEAF, 0.85, 1); g.beginPath(); g.arc(dx + w, dy, r * 0.6, 0.2, 1.9); ink(LEAF, 0.4, 0.7); } }); }); };
  const hut = (x, y, k, lit = 1, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => { path([[-24, 0], [-24, -26], [24, -26], [24, 0]]); g.closePath(); fill('#222d4a'); ink(PALE, 0.9, 1.2); for (let q = -21; q < 0; q += 5) seg(-23, q, 23, q, PALE, 0.16, 0.5); path([[-33, -24], [-17, -43], [17, -43], [33, -24]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.3); for (let n = 1; n < 11; n++) seg(lerp(-17, 17, n / 11), -43, lerp(-32, 32, n / 11), -25, PALE, 0.34, 0.6); for (const [hx, hy, w, h] of [[-5, -17, 10, 17], [-19, -18, 8, 8], [11, -18, 8, 8]]) { g.beginPath(); g.rect(hx, hy, w, h); fill(lit > 0.02 ? `rgba(255,214,136,${0.12 + 0.8 * lit})` : '#080d1c'); ink(GOLD, 0.35 + 0.45 * lit, 0.8); } }); });
  const stone = (x, y, r) => { g.beginPath(); g.moveTo(x - r, y); g.lineTo(x - r * 0.75, y - r * 0.8); g.lineTo(x - r * 0.1, y - r * 1.15); g.lineTo(x + r * 0.7, y - r * 0.8); g.lineTo(x + r, y); g.closePath(); fill('#2b3a62'); ink(PALE, 0.95, 1.2); seg(x - r * 0.1, y - r * 1.1, x + r * 0.15, y - r * 0.4, PALE, 0.5, 0.8); };
  const tuft = (x, y, k, now, a = 0.75) => { for (const e of [-1, -0.4, 0.3, 1]) { const w = Math.sin(now * 1.2 + x + e) * 1.2 * k; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 2 * k, y - 6 * k, x + e * 6 * k + w, y - 11 * k); ink(LEAF, a, 0.9); } };
  /** 屋里：后墙、窗、关着的门。两头连出去是院墙 */
  const chamber = (F, now) => {
    sky(0.7); hills(F - 8, L, R, 0.5); ground(F); g.beginPath(); g.rect(L, F - 58, R - L, 58); fill('#131b34'); seg(L, F - 58, R, F - 58, PALE, 0.7, 1.3); for (let y = F - 50, m = 0; y < F; y += 9, m++) { seg(L, y, R, y, PALE, 0.15, 0.6); for (let x = L + (m % 2) * 14; x < R; x += 28) seg(x, y, x, y + 9, PALE, 0.1, 0.6); }
    g.beginPath(); g.rect(20, 62, 360, F - 62); fill('#0e152c'); path([[-14, 64], [54, 14], [346, 14], [414, 64]]); g.closePath(); fill(WALL); ink(PALE, 0.9, 1.4); for (let n = 1; n < 34; n++) seg(lerp(54, 346, n / 34), 15, lerp(-8, 408, n / 34), 63, PALE, 0.24, 0.6); for (const x of [20, 380]) { g.beginPath(); g.rect(x - 4, 64, 8, F - 64); fill('#26345a'); ink(PALE, 0.75, 1); } seg(20, 70, 380, 70, GOLD, 0.5, 1.1);
    for (const e of [-1, 1]) { g.beginPath(); g.rect(e < 0 ? 320 : 344, F - 98, 24, 98); fill('#1d2848'); ink(PALE, 0.75, 1.1); } for (let n = 0; n < 5; n++) seg(323, F - 90 + n * 9, 365, F - 90 + n * 9, PALE, 0.3, 0.7); seg(332, F - 42, 356, F - 42, GOLD, 0.9, 2.4); // 门闩着
    path([[16, F], [384, F], [418, F + 40], [-18, F + 40]]); g.closePath(); fill('#151e3a'); ink(PALE, 0.5, 1); for (let n = 1; n < 12; n++) seg(lerp(16, 384, n / 12), F, lerp(-18, 418, n / 12), F + 40, PALE, 0.16, 0.6);
  };

  /** 起伏的路，路过房子、田、桥：给「一刻也离不开」用。w 是世界坐标 */
  const lay = (w) => 206 + Math.sin(w * 0.013) * 13 + Math.sin(w * 0.0051 + 1) * 11;

  return {
    give({ s, now }) {
      const G = 196; sky(1.1); glow(200, -70, 640, 150, GOLD, 0.34 * (0.9 + 0.1 * Math.sin(now))); hills(G, L, R, 0.9); ground(G);
      for (const [x, k] of [[44, 0.95], [156, 0.8], [262, 0.9], [362, 0.75], [-70, 0.9], [-190, 1], [-320, 0.8], [470, 0.95], [590, 0.8], [720, 1]]) hut(x, G + 2, k, 0.25 + 0.6 * ramp(s, 3.6, 5.4)); for (const [x, k] of [[100, 0.9], [212, 0.7], [312, 0.9], [-8, 1], [-130, 0.8], [-250, 1.1], [410, 0.8], [530, 1.1], [650, 0.9], [780, 0.9]]) tree(x, G + 2, k, now);
      // 从天上，一人一点，不多也不少
      FOLK.forEach(([x, y, r], n) => { const t0 = RND[n][0] * 0.9, k = ramp(s, 0.2 + t0, 3 + t0), on = ramp(s, 2.9 + t0, 3.7 + t0), Y = lerp(-110, y, k * k); one(x, y, r, on); if (on < 1) { seg(x, Y - 60, x, Y, GOLD, 0.55 * (1 - on), 1); light(x, Y, 2.7, GOLD, 1 - on); } if (on > 0 && on < 1) ring(x, y, r + on * 22, GOLD, 1 - on, 1.2); });
      for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 70], t = mod(now * (0.05 + b * 0.04) + c, 1); light(L + a * (R - L), -60 + t * 190, 1.1, GOLD, 0.6 * Math.sin(Math.PI * t)); }
    },

    way({ now, p }) {
      sky(1); hills(122, L, R, 1); g.fillStyle = LAND; g.fillRect(L, 122, R - L, 600); seg(L, 122, R, 122, PALE, 0.6, 1); for (let n = 1; n < 9; n++) seg(L, 122 + n * n * 2.7, R, 122 + n * n * 2.7, PALE, 0.11, 0.6);
      const u0 = lerp(1.02, 0.2, p.go), m = p.mend, wide = lerp(0.42, 1, m), side = (e, k = 1) => { const o = []; for (let u = Math.max(0.02, u0 - 0.18 * m); u <= 1.06; u += 0.02) o.push([wayX(u) + e * wayW(u) * wide * k, wayY(u)]); return o; };
      const a = side(-1), b = side(1); if (a.length > 2) { path([...a, ...b.slice().reverse()]); g.closePath(); fill(`rgba(${m > 0.4 ? '150,122,70' : '120,98,58'},${lerp(0.55, 0.85, m)})`); path(a); ink(GOLD, 0.95, lerp(1, 1.7, m)); path(b); ink(GOLD, 0.95, lerp(1, 1.7, m));
        // 铺好的石板
        for (let u = 1.04, n = 0; u > 0.1; u -= 0.012 + 0.05 * u, n++) if (u > u0 - 0.18 * m) seg(wayX(u) - wayW(u) * wide, wayY(u), wayX(u) + wayW(u) * wide, wayY(u), GOLD, 0.75 * ramp(m, 0.3, 0.9), 1); }
      const X = wayX(u0), Y = wayY(u0), glowing = 1 - 0.7 * m;
      for (const o of TUFTS) { const x = o.x, y = wayY(o.u), z = 0.35 + 0.95 * o.u; if (o.off < 3 && (o.u > u0 || m > 0.3)) { if (m > 0.05 || o.u > u0) continue; } if (o.tree) tree(x, y, z * 0.95, now); else tuft(x, y, z, now, 0.65); }
      for (const [u, d, r, e] of STONES) { const k = ramp(m, (1 - u) * 0.4, 0.5 + (1 - u) * 0.4), x = wayX(u) + lerp(d * wayW(u), e * (wayW(u) + r * 1.7), k), y = wayY(u) - Math.sin(Math.PI * k) * r * 0.5; stone(x, y, r); }
      // 修好了，后面的人一个一个走上来
      if (m > 0.3) for (let n = 0; n < 9; n++) { const q = mod(n / 9 - now * 0.028, 1), u = lerp(0.24, 1.06, q); one(wayX(u) + (n % 2 ? 0.3 : -0.3) * wayW(u), wayY(u) - 4 - 4 * u, 1.6 + 4 * u, 1, ramp(m, 0.4, 1) * cl(q * 8) * cl((1 - q) * 8)); }
      // 他心里的那点金光照着前面
      glow(X, Y - 6, 70 + 30 * u0, 50, GOLD, 0.6 * glowing); if (p.go < 0.99) seg(X, Y - 6, wayX(Math.max(0, u0 - 0.12)), wayY(Math.max(0, u0 - 0.12)) - 3, GOLD, 0.6, 1.2); sage(X, Y - 7, 3.4 + 5.4 * u0, now);
    },

    under({ now }) {
      const v = 26, W = (x) => x + now * v, day = 0.5 + 0.5 * Math.sin(now * 0.42 - 1.2); sky(1 - 0.5 * day);
      { const q = g.createLinearGradient(0, -100, 0, 230); q.addColorStop(0, `rgba(52,84,140,${0.75 * day})`); q.addColorStop(1, `rgba(190,150,110,${0.55 * day})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1000); }
      // 日头和月亮轮着过去，脚下的路一直在
      { const t = now * 0.42 - 1.2, sx = 200 + Math.cos(t) * -150, sy = 150 - Math.sin(t) * 112; if (Math.sin(t) > -0.35) { glow(sx, sy, 90, 90, '255,214,140', 0.8); ell(sx, sy, 15, 15); fill('#ffe29e'); } else moon(200 + Math.cos(t) * 130, 150 + Math.sin(t) * 104, ramp(-Math.sin(t), 0.35, 0.55)); }
      hills(212, L, R, 0.8); const pts = []; for (let x = L; x <= R; x += 6) pts.push([x, lay(W(x))]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(LAND); for (let n = 1; n < 6; n++) { path(pts.map(([x, y]) => [x, y + 6 + n * n * 3])); ink(PALE, 0.2 - n * 0.03, 0.6); }
      // 沿路经过的：家、树、田、小桥
      for (let n = Math.floor(W(L) / 110) - 1; n <= W(R) / 110 + 1; n++) { const w = n * 110 + 30, x = w - now * v, y = lay(w), k = mod(n, 4); if (k === 0) hut(x, y + 1, 1.15, 0.35 + 0.65 * (1 - day)); if (k === 1) { tree(x - 14, y + 1, 1.2, now); tree(x + 20, lay(w + 20) + 1, 0.9, now); } if (k === 2) for (let q = -4; q <= 4; q++) { const X = x + q * 9, Y = lay(w + q * 9); seg(X, Y, X + Math.sin(now * 1.4 + q) * 1.5, Y - 19, '226,196,120', 0.95, 1.3); for (let d = 0; d < 4; d++) for (const e of [-1, 1]) seg(X, Y - 11 - d * 3, X + e * 3.6, Y - 14 - d * 3, '226,196,120', 0.9, 1); } if (k === 3) { tuft(x - 20, lay(w - 20), 1.2, now); tuft(x + 6, y, 1.5, now); tuft(x + 26, lay(w + 26), 1.1, now); } }
      path(pts.map(([x, y]) => [x, y + 3])); ink(GOLD, 0.3, 9); path(pts.map(([x, y]) => [x, y + 3])); ink(GOLD, 1, 2.8);
      const y = lay(W(200)); glow(200, y + 2, 74, 20, GOLD, 0.9); glow(200, y - 13, 62, 62, GOLD, 0.45); sage(200, y - 13 - Math.abs(Math.sin(now * 3)) * 3, 8, now);
    },

    off({ s, now }) {
      const G = 214; sky(0.9); hills(G - 4, L, R, 0.9); ground(G); for (const [x, k] of [[30, 1.3], [-60, 1.1], [-170, 1.5], [-300, 1.2], [384, 1.2], [470, 1.5], [590, 1.1], [710, 1.4]]) tree(x, G, k, now);
      // 另一条灰路：看着也像路，走上去就断，人还是落回原来那条
      const P = (t) => [lerp(110, 344, t), G + 2 - Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.5) * 92], crack = ramp(s, 2.9, 4.6);
      for (let n = 0; n < 15; n++) { const [x0, y0] = P(n / 15), [x1, y1] = P((n + 0.82) / 15), loose = n > 4 && n < 13, k = loose ? ramp(crack, Math.abs(n - 8) * 0.06, 0.6 + Math.abs(n - 8) * 0.06) : 0, dy = k * (G - 6 - Math.min(y0, y1) - RND[n][0] * 5), a = Math.atan2(y1 - y0, x1 - x0) + k * (RND[n][1] - 0.5) * 2.2; at((x0 + x1) / 2 + k * (RND[n][2] - 0.5) * 26, (y0 + y1) / 2 + dy, a, () => { g.beginPath(); g.rect(-8, -3, 16, 6); fill('#4a4d60'); ink('176,178,196', 0.95, 1.1); seg(-5, 0, 5, 0, '176,178,196', 0.4, 0.7); }); }
      for (const t of [0.93]) { const [x, y] = P(t); seg(x - 6, y + 5, x - 6, G, '176,178,196', 0.5, 1.4); seg(x + 10, y + 5, x + 10, G, '176,178,196', 0.5, 1.4); }
      seg(L, G + 6, R, G + 6, GOLD, 0.3, 11); seg(L, G + 6, R, G + 6, GOLD, 1, 3);
      const up = ramp(s, 0.4, 2.9), fall = ramp(s, 3.1, 4.1), on = ramp(s, 4.5, 6.8); let x, y; if (s < 0.4) { x = 100; y = G - 10; } else if (fall <= 0) { [x, y] = P(up * 0.52); y -= 13; } else { const [a, b] = P(0.52); x = a + on * 60 + fall * 6; y = lerp(b - 13, G - 10, fall * fall); }
      for (let n = 0; n < 8; n++) { const q = n / 8 * 0.52; if (up * 0.52 > q && s > 0.4) { const [a, b] = P(q); ell(a, b - 13, 1.4, 1.4); fill(`rgba(${GOLD},0.55)`); } }
      if (fall > 0.9) for (let n = 0; n < 2; n++) { ell(P(0.52)[0] + 6 + on * 60, G + 6, 20 + n * 16, 4 + n * 3); ink(GOLD, 0.9 - n * 0.35, 1.3); }
      glow(x, y, 62, 62, GOLD, 0.55); sage(x, y, 8, now);
    },

    unseen({ s, now }) {
      const G = 206; sky(0.55); hills(G - 4, L, R, 0.5);
      // 右边有一道沟，只搭着一根木头
      const LB = [[236, G], [244, 218], [241, 230], [254, 244], [250, 258], [262, 276], [258, 300]], RB = [[366, G], [357, 220], [362, 233], [348, 247], [353, 262], [342, 280], [346, 300]];
      g.fillStyle = '#0a1022'; g.fillRect(230, G, 142, 500); g.fillStyle = '#23436f'; g.fillRect(230, 246, 142, 400); for (let n = 0; n < 8; n++) { const x = 250 + mod(n * 37 + now * 9, 104); seg(x, 250 + n * 6, x + 15, 250 + n * 6, LAMP, 0.6, 1); } seg(246, 246, 354, 246, LAMP, 0.8, 1.2);
      for (const [B, e] of [[LB, L], [RB, R]]) { path([[e, G], ...B, [B[6][0], 700], [e, 700]]); g.closePath(); fill(LAND); path([[e, G], ...B]); ink(PALE, 0.85, 1.3); for (let n = 1; n < 6; n++) { const y = G + n * n * 3; seg(e, y, B[Math.min(6, n + 1)][0] + (e < 0 ? -8 : 8), y, PALE, 0.18, 0.6); } }
      g.beginPath(); g.roundRect(222, G - 6, 160, 8, 4); fill('#4a3b2c'); ink('214,178,130', 0.95, 1.2); for (let n = 0; n < 9; n++) seg(230 + n * 17, G - 2, 240 + n * 17, G - 2, '214,178,130', 0.5, 0.8);
      // 左边是村口：灯笼照着，好多人看着
      for (const x of [-380, -270, -160, -50, 40, 138]) { path([[x - 6, G - 82], [x + 6, G - 82], [x + 48, G + 18], [x - 48, G + 18]]); g.closePath(); const q = g.createLinearGradient(0, G - 82, 0, G + 18); q.addColorStop(0, 'rgba(244,190,110,0.42)'); q.addColorStop(1, 'rgba(244,190,110,0.1)'); g.fillStyle = q; g.fill(); seg(x, G, x, G - 98, PALE, 0.85, 2); seg(x - 9, G - 98, x + 9, G - 98, PALE, 0.85, 1.6); ell(x, G - 86, 8, 10); fill('#8a5a30'); ink('255,214,136', 1, 1.2); glow(x, G - 86, 40, 40, '244,190,110', 0.7); }
      for (const [x, k] of [[90, 1], [-6, 0.95], [-106, 1.1], [-214, 0.95], [-326, 1.05]]) hut(x, G + 1, k, 1); FOLK.forEach(([x, y, r], n) => { if (x < 168) one(x, y + 14, r * 0.92, 1, 0.95); }); for (let n = 0; n < 7; n++) one(12 + n * 24 + RND[n][0] * 9, G + 22 + RND[n][1] * 34, 4.2, 1);
      for (const [x, k] of [[404, 1.2], [480, 1.5], [570, 1.1], [660, 1.6], [760, 1.2]]) tree(x, G + 1, k, now, 0.4);
      // 走出灯光，过独木，步子一点没变
      const x = s < 2.6 ? lerp(4, 206, s / 2.6) : lerp(206, 312, ramp(s, 2.6, 7.3)), y = G - 16; for (let q = 4; q < x - 8; q += 11) { ell(q, y, 1.7, 1.7); fill(`rgba(${GOLD},0.95)`); } glow(x, y, 46, 46, GOLD, 0.55); sage(x, y, 7.5, now);
    },

    unheard({ s, now }) {
      const G = 214; sky(1); hills(G - 4, L, R, 0.7); ground(G);
      // 远处的村子有说话声，传到半路就没有了
      for (const [x, k] of [[36, 0.62], [70, 0.5], [6, 0.52], [-60, 0.7], [-120, 0.6], [-190, 0.75], [-270, 0.6], [-350, 0.7]]) hut(x, G + 1, k, 1); for (let n = 0; n < 9; n++) one(14 + n * 9 - (n % 3) * 40 - (n > 5 ? 70 : 0), G + 14 + (n % 3) * 8, 3, 1);
      for (let n = 0; n < 5; n++) { const t = mod(now * 0.16 + n / 5, 1), r = 14 + t * 78; g.beginPath(); g.arc(50, G - 12, r, -1.05, 0.05); ink(LAMP, 0.85 * (1 - t), 1.4); }
      // 屋子完整、门闩着，屋里只有他一个。碗歪着在晃，他过去轻轻放正，再回到席上，把自己放低、收稳
      const X = 272, T = G - 96, set = ramp(s, 1.5, 3), back = ramp(s, 3.3, 5.2), low = ramp(s, 4.4, 6.4);
      g.beginPath(); g.rect(X - 92, T, 184, G - T); fill('#0e152c'); glow(X, G - 26, 96, 58, GOLD, 0.2); path([[X - 118, T + 2], [X - 74, T - 48], [X + 74, T - 48], [X + 118, T + 2]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let n = 1; n < 26; n++) seg(lerp(X - 74, X + 74, n / 26), T - 47, lerp(X - 113, X + 113, n / 26), T + 1, PALE, 0.28, 0.6); seg(X - 76, T - 48, X + 76, T - 48, PALE, 0.95, 2.4);
      for (const e of [-1, 1]) { g.beginPath(); g.rect(X + e * 92 - 4, T + 2, 8, G - T - 2); fill('#26345a'); ink(PALE, 0.8, 1); }
      for (const e of [0, 1]) { g.beginPath(); g.rect(X - 84 + e * 19, G - 68, 19, 68); fill('#1d2848'); ink(PALE, 0.8, 1.1); for (let n = 0; n < 4; n++) seg(X - 81 + e * 19, G - 61 + n * 7, X - 68 + e * 19, G - 61 + n * 7, PALE, 0.35, 0.7); } seg(X - 76, G - 28, X - 54, G - 28, GOLD, 0.95, 2.6);
      path([[X - 88, G], [X + 88, G], [X + 100, G + 22], [X - 100, G + 22]]); g.closePath(); fill('#151e3a'); ink(PALE, 0.5, 1); path([[X - 26, G + 4], [X + 22, G + 4], [X + 28, G + 16], [X - 32, G + 16]]); g.closePath(); fill('#2a3350'); ink(GOLD, 0.85, 1.1);
      const bx = X + 60, by = G - 24; g.beginPath(); g.rect(bx - 24, by, 48, 4); fill('#3a3524'); ink(GOLD, 0.95, 1.1); for (const e of [-1, 1]) seg(bx + e * 19, by + 4, bx + e * 19, G + 6, GOLD, 0.9, 2);
      const loose = 1 - set; at(bx, by, (0.2 + 0.24 * Math.sin(now * 6)) * loose, () => { g.beginPath(); g.moveTo(-14, -14); g.quadraticCurveTo(-11, 0, -4, 0); g.lineTo(4, 0); g.quadraticCurveTo(11, 0, 14, -14); g.closePath(); fill('#5b4334'); ink('224,178,142', 1, 1.4); ell(0, -14, 14, 3); fill('#2a4c7e'); ink(LAMP, 0.95, 1.1); });
      if (loose > 0.02) for (const e of [-1, 1]) for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(bx, by - 8, 20 + n * 5, e < 0 ? Math.PI - 0.45 : -0.45, e < 0 ? Math.PI + 0.45 : 0.45); ink(LAMP, loose * (0.8 - n * 0.35), 1.1); }
      const go = ramp(s, 0.3, 1.5), sx = X - 2, tx = bx - 23, ty = by - 13, x = lerp(lerp(sx, tx, go), sx, back), y = lerp(lerp(G - 40, ty, go), lerp(G - 34, G + 1, low), back); for (let n = 1; n < 6; n++) if (back > n / 6) { ell(lerp(tx, sx, n / 6), lerp(ty, G - 6, n / 6), 1.2, 1.2); fill(`rgba(${GOLD},0.5)`); }
      const r = lerp(8.5, 7, low); glow(x, y, lerp(58, 40, low), lerp(58, 40, low), GOLD, 0.55); light(x, y, r, GOLD, 1); if (low > 0.02) { ell(sx, G + 10, 15, 3.6); ink(GOLD, 0.85 * low, 1.2); }
      for (const [x, z] of [[138, 0.6], [410, 1.2], [480, 1.5], [570, 1.1], [670, 1.5], [770, 1.2]]) tree(x, G + 1, z, now, 0.75);
    },

    chest({ s, now }) {
      const F = 214, X = 190, Y = 232, W = 62, H = 62; chamber(F, now);
      const drop = ramp(s, 0.3, 1.5), shut = ramp(s, 1.5, 2.6), leak = ramp(s, 2.7, 6), wob = 0.94 + 0.06 * Math.sin(now * 2.6);
      // 盖得越严，缝里漏出来的光越亮：先画光，再画箱子
      if (leak > 0.01) { glow(X, Y - H, 230 * leak, 150 * leak, EMBER, 0.62 * leak * wob); const beam = (x, y, a, w, len) => { const x1 = x + Math.cos(a - w) * len, y1 = y + Math.sin(a - w) * len, x2 = x + Math.cos(a + w) * len, y2 = y + Math.sin(a + w) * len, q = g.createRadialGradient(x, y, 0, x, y, len); q.addColorStop(0, `rgba(255,206,150,${0.85 * leak * wob})`); q.addColorStop(1, `rgba(${EMBER},0)`); path([[x, y], [x1, y1], [x2, y2]]); g.closePath(); g.fillStyle = q; g.fill(); }; for (const [a, w, len] of [[-2.86, 0.07, 190], [-2.5, 0.05, 210], [-2.14, 0.08, 190], [-1.74, 0.05, 200], [-1.36, 0.08, 190], [-0.98, 0.05, 205], [-0.62, 0.07, 215], [-0.26, 0.06, 190]]) beam(X + Math.cos(a) * W * 0.95, Y - H + 4, a, w, len * leak); }
      if (shut < 1) { const y = lerp(120, Y - H + 22, drop); glow(X, y, 42, 42, EMBER, 0.8 * (1 - shut)); light(X, y, 5, EMBER, 1); }
      at(X, Y - H + (shut < 1 ? 0 : Math.sin(now * 9) * 0.3), 0, () => { g.save(); g.translate(-W - 4, 0); g.rotate(-1.15 * (1 - shut)); g.beginPath(); g.rect(0, -15, W * 2 + 8, 14); fill('#4a3726'); ink('226,184,130', 0.95, 1.5); for (const q of [22, W + 4, W * 2 - 14]) seg(q, -15, q, -1, GOLD, 0.7, 2.6); g.restore(); });
      g.beginPath(); g.rect(X - W, Y - H, W * 2, H); fill('#3d2d20'); ink('226,184,130', 0.95, 1.6);
      for (const q of [1, 2, 3]) { seg(X - W + 1, Y - H + q * 15.5, X + W - 1, Y - H + q * 15.5, '226,184,130', 0.45, 0.9); if (leak > 0.01) { seg(X - W + 5, Y - H + q * 15.5, X + W - 5, Y - H + q * 15.5, '255,206,150', leak * wob, 1.5); glow(X, Y - H + q * 15.5, W, 7, EMBER, 0.6 * leak); } }
      for (const q of [-W + 14, W - 14]) { g.beginPath(); g.rect(X + q - 4, Y - H, 8, H); fill('#54402c'); ink(GOLD, 0.85, 1); } if (leak > 0.01) { seg(X - W, Y - H - 1, X + W, Y - H - 1, '255,222,176', leak * wob, 3); path([[X - W, Y], [X + W, Y], [X + W + 60, Y + 34], [X - W - 60, Y + 34]]); g.closePath(); const q = g.createLinearGradient(0, Y, 0, Y + 34); q.addColorStop(0, `rgba(${EMBER},${0.5 * leak})`); q.addColorStop(1, `rgba(${EMBER},0)`); g.fillStyle = q; g.fill(); }
      const px = lerp(92, 76, leak); light(px, 218, 6, LAMP, 1);
    },

    mote({ s, now }) {
      const H = 126; sky(1); hills(H, L, R, 0.9); { const q = g.createLinearGradient(0, H, 0, 300); q.addColorStop(0, '#1c315a'); q.addColorStop(1, '#0a1124'); g.fillStyle = q; g.fillRect(L, H, R - L, 600); } seg(L, H, R, H, PALE, 0.8, 1.1);
      const X = 200, Y = 206, fall = ramp(s, 0.2, 1.7), k = cl((s - 1.7) / 4.6);
      for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 120], y = H + 5 + b * b * 150, w = 4 + c * 16; seg(L + a * (R - L), y, L + a * (R - L) + w, y, LAMP, 0.16, 0.7); }
      // 一粒小得快看不见的光，落在平静的水面上：一圈一圈，传到最远的岸边
      if (k > 0) { glow(X, Y, 420 * k, 90 * k, GOLD, 0.3); for (let n = 0; n < 16; n++) { const t = mod(now * 0.055 + n / 16, 1), r = 8 + t * 640; if (r > 660 * k) continue; g.save(); g.beginPath(); g.rect(L, H, R - L, 600); g.clip(); ell(X, Y, r, r * 0.27); ink(GOLD, 0.95 * (1 - t) ** 0.7, lerp(1.8, 0.8, t)); ell(X, Y + 2, r * 0.985, r * 0.265); ink(PALE, 0.4 * (1 - t), 0.8); g.restore(); } }
      const y = lerp(-90, Y - 1, fall * fall); if (fall < 1) seg(X, y - 30, X, y, GOLD, 0.5, 0.8); const q = 9 + 13 * k; seg(X - q, y, X + q, y, GOLD, 0.95, 0.9); seg(X, y - q, X, y + q * 0.7, GOLD, 0.95, 0.9); ell(X, y, 1.6, 1.6); fill('#fff2cc');
    },

    alone({ s, now }) {
      const F = 214; chamber(F, now); g.beginPath(); g.rect(52, 96, 56, 48); fill('#0a1024'); ink(PALE, 0.7, 1.1); for (let n = 1; n < 5; n++) { seg(52 + n * 11.2, 96, 52 + n * 11.2, 144, PALE, 0.4, 0.8); seg(52, 96 + n * 9.6, 108, 96 + n * 9.6, PALE, 0.4, 0.8); }
      path([[160, F + 8], [240, F + 8], [250, F + 24], [150, F + 24]]); g.closePath(); fill('#2a3350'); ink(GOLD, 0.85, 1.2); const X = 200, Y = F - 2, in_ = ramp(s, 0.2, 1.4); glow(X, Y - 30, 120, 110, GOLD, 0.34 * in_);
      // 念头一个一个冒上来：才一点点红，就被他照见，圈住，化成金的，才放它过去
      const N = 6, sway = (t) => Math.sin(t * 7) * 7; for (let n = 0; n < N; n++) { const t = mod(now * 0.075 + n / N, 1), age = s * 0.075 * 1.9 + 0.04; if (t > age && s < 5.5) continue; const y = Y - 16 - t * 122, x = X + sway(t), wrap = ramp(t, 0.18, 0.4), turn = ramp(t, 0.42, 0.58), a = cl(t * 14) * cl((1 - t) * 7); light(x, y, lerp(3, 4.4, turn), EMBER, a * (1 - turn)); light(x, y, 4, GOLD, a * turn); if (wrap > 0.01) { g.beginPath(); g.arc(x, y, lerp(19, 9, wrap) + turn * 5, -Math.PI / 2, -Math.PI / 2 + TAU * wrap); ink(GOLD, a * (1 - 0.75 * turn), 1.6); } }
      for (let n = 0; n < 30; n++) { const t = n / 30; ell(X + sway(t), Y - 16 - t * 122, 0.7, 0.7); fill(`rgba(${GOLD},${0.3 * in_})`); }
      sage(X, Y, 9, now); ell(X, F + 14, 20, 4.5); ink(GOLD, 0.8, 1.1);
    },

    heart({ s, now, p }) {
      const X = 200, Y = 146, o = p.out, wild = o * (1 - ramp(o, 0.55, 1)); sky(1); hills(262, L, R, 0.7); ground(264); glow(X, Y, 130, 110, GOLD, 0.4);
      const F = [[JOY, -1, 0, 0], [ANGER, 0, -1, 1.6], [SAD, 1, 0, 3.1], [DELIGHT, 0, 1, 4.7]];
      // 分寸：上下两道金线
      const bar = ramp(o, 0.02, 0.3); for (const e of [-1, 1]) { const d = 560 * bar; if (bar > 0.01) { seg(X - d, Y + e * 52, X + d, Y + e * 52, GOLD, 0.95, 1.6); for (let q = -Math.floor(d / 40); q <= d / 40; q++) seg(X + q * 40, Y + e * 52, X + q * 40, Y + e * 58, GOLD, 0.6, 0.9); } }
      // 发出来：四条不同颜色的带子往两边流。先冲过了头，再收回到两道线里面
      const reach = 640 * ramp(o, 0.05, 0.75); if (o > 0.02) F.forEach(([c, , , ph], n) => { for (const w of [6, 1.8]) for (const e of [-1, 1]) { const pts = []; for (let d = 14; d <= reach; d += 5) { const amp = lerp(39, 39 + [52, 84, 40, 60][n], wild * 2.2) * ramp(d, 8, 90); pts.push([X + e * d, Y + amp * Math.sin(d * 0.034 - now * 1.1 + ph)]); } if (pts.length > 1) { path(pts); ink(c, w > 2 ? 0.28 : 1, w); } } });
      // 还没发出来：四样都卷着，离中间一样远，谁也没有拉动他
      const pull = (1 - p.hold) ** 0.8, a0 = now * 0.9 * pull; F.forEach(([c, ex, ey], n) => { const cx = X + ex * 72, cy = Y + ey * 72, roll = 1 - ramp(o, 0, 0.4); if (roll <= 0.01) return; glow(cx, cy, 44, 44, c, 0.5 * roll); g.beginPath(); for (let t = 0; t < 15; t += 0.2) { const r = (2 + t * 1.25) * lerp(0.6, 1, roll), A = t * (n % 2 ? 1 : -1) + Math.atan2(-ey, -ex) + 0.3 * Math.sin(now * 0.8 + n) * 0.3; g.lineTo(cx + Math.cos(A) * r, cy + Math.sin(A) * r); } ink(c, roll, 2); });
      const wx = X + Math.sin(a0 * 3 + now * 2) * 20 * pull, wy = Y + Math.cos(now * 2.7) * 13 * pull; if (o < 0.5) { const a = (1 - o * 2) * p.hold; for (const [c, ex, ey] of F) for (let q = 0; q < 5; q++) { ell(X + ex * (19 + q * 7), Y + ey * (19 + q * 7), 1.2, 1.2); fill(`rgba(${c},${a})`); } } sage(wx, wy, 10, now);
    },

    base({ s, now }) {
      const G = 158, X = 200, Y = 246, k = ramp(s, 0.4, 5.6); sky(1); hills(G, L, R, 1); { const q = g.createLinearGradient(0, G, 0, 300); q.addColorStop(0, '#29233a'); q.addColorStop(1, '#120f1c'); g.fillStyle = q; g.fillRect(L, G, R - L, 600); }
      for (let n = 0; n < 130; n++) { const [a, b, c, d] = RND[n]; ell(L + a * (R - L), G + 9 + b * 120, 1 + c * 3, 0.8 + d * 1.6); ink('190,160,140', 0.22, 0.7); } glow(X, Y, 70 + 250 * k, 60 + 70 * k, GOLD, 0.75);
      // 底下只有一个根，通到地面上的每一样东西
      const THINGS = [[200, 'big'], [128, 'hut'], [276, 'hut'], [66, 'wheat'], [338, 'wheat'], [12, 'tree'], [390, 'tree'], [-56, 'hut'], [456, 'hut'], [-124, 'wheat'], [522, 'tree'], [-196, 'tree'], [596, 'wheat'], [-270, 'hut'], [668, 'hut'], [-350, 'tree'], [748, 'tree']];
      THINGS.forEach(([x, kind], n) => { const d = Math.abs(x - X), t0 = Math.min(0.5, d / 1000), q = ramp(k, t0, t0 + 0.42), up = ramp(k, t0 + 0.36, t0 + 0.6);
        for (const e of [-1, 0, 1]) { const P = bez(X + e * 2, Y - 3, lerp(X, x, 0.62) + e * 7, Y - 8 + Math.min(26, d * 0.08) + e * 6, x + e * 5, G + 1, 40).map(([a, b], m) => [a + Math.sin(m * 0.55 + n * 2 + e) * 4 * Math.sin((m / 40) * Math.PI), b + Math.sin(m * 0.42 + n + e * 2) * 5 * Math.sin((m / 40) * Math.PI)]); if (q > 0.01) { path(part(P, q)); ink(GOLD, e ? 0.6 : 1, e ? 1 : 2.6); if (!e) { const m = P[Math.round(mod(now * 0.2 + n * 0.23, 1) * q * 40)]; light(m[0], m[1], 1.9, GOLD, 1); } } }
        const z = 0.35 + 0.65 * up, a = 0.4 + 0.6 * up; if (kind === 'hut') hut(x, G + 1, 1.05 * z, up, a); if (kind === 'tree') tree(x, G + 1, 1.45 * z, now, a); if (kind === 'big') tree(x, G + 1, 2.3 * z, now, a); if (kind === 'wheat') dim(a, () => { for (let q2 = -3; q2 <= 3; q2++) { const wx = x + q2 * 8; seg(wx, G, wx + Math.sin(now * 1.4 + q2) * 1.5, G - 22 * z, '226,196,120', 0.95, 1.3); for (let m = 0; m < 4; m++) for (const e of [-1, 1]) seg(wx, G - (12 + m * 3) * z, wx + e * 3.8, G - (15 + m * 3) * z, '226,196,120', 0.9, 1); } }); if (n && n < 9 && kind !== 'tree') one(x + 24, G - 7, 3.8, up, a); });
      seg(L, G, R, G, PALE, 0.9, 1.3); sage(X, Y, 10, now); for (let n = 0; n < 2; n++) ring(X, Y, 18 + n * 10 + Math.sin(now * 1.4 + n) * 1.5, GOLD, 0.7 - n * 0.3, 1.1);
    },

    roads({ s, now }) {
      const H = 104, k = ramp(s, 0.3, 5) * 720; sky(1); hills(H, L, R, 1); g.fillStyle = LAND; g.fillRect(L, H, R - L, 700); seg(L, H, R, H, PALE, 0.7, 1); for (let n = 1; n < 9; n++) seg(L, H + n * n * 3, R, H + n * n * 3, PALE, 0.11, 0.6); for (let n = 0; n < 70; n++) { const [a, b] = RND[n + 200], x = L + a * (R - L), y = H + 10 + b * 170; if (TOWNS.every(([p, q]) => Math.hypot(p - x, (q - y) * 1.6) > 34)) tuft(x, y, 0.45 + b * 0.7, now, 0.45); }
      // 从哪里来的人，都能走到别的地方去
      LINKS.forEach(([a, b], n) => { const [x0, y0] = TOWNS[a], [x1, y1] = TOWNS[b], bend = (RND[n][0] - 0.5) * 46, P = bez(x0, y0, (x0 + x1) / 2 + bend, (y0 + y1) / 2 + bend * 0.3, x1, y1, 30), d = Math.hypot(x0 - 196, y0 - 206), q = cl((k - d) / Math.hypot(x1 - x0, y1 - y0)), w = lerp(2, 6, ((y0 + y1) / 2 - H) / 150); path(P); ink('78,88,124', 0.75, w); if (q > 0.01) { path(part(P, q)); ink(GOLD, 0.35, w + 3); path(part(P, q)); ink(GOLD, 0.95, w * 0.5); }
        if (q >= 1) for (const [m, c] of [[0, [LAMP, KING, EMBER][n % 3]], [1, [LAMP, DELIGHT, JOY][(n + 1) % 3]]]) { const t = mod(now * (0.07 + RND[n][1] * 0.03) + RND[n][2 + m], 1), [px, py] = P[Math.round((m ? 1 - t : t) * 30)], z = lerp(2.4, 4.6, (py - H) / 150); light(px, py - z, z, c, 1); } });
      [...TOWNS].sort((a, b) => a[1] - b[1]).forEach(([x, y]) => { const z = lerp(0.36, 0.86, (y - H) / 150), on = cl((k - Math.hypot(x - 196, y - 206)) / 40 + 0.25); glow(x, y - 6, 46 * z, 30 * z, GOLD, 0.45 * on); hut(x - 20 * z, y - 3 * z, z * 0.8, on); hut(x + 19 * z, y + 2 * z, z * 0.95, on); hut(x - 4 * z, y + 13 * z, z * 0.85, on); });
    },

    cosmos({ s, now, p }) {
      const k = p.set, G = 172, off = 1 - k; const q0 = g.createLinearGradient(0, -100, 0, 250); q0.addColorStop(0, '#070c1c'); q0.addColorStop(1, '#1c2c50'); g.fillStyle = q0; g.fillRect(L, -400, R - L, 1200);
      at(200, G, -0.2 * off, () => { g.translate(-200, -G);
        // 天：星星原先散乱，后来各走各的圈
        const px = 200, py = 22; for (let n = 0; n < 190; n++) { const [a, b, c, d] = RND[n], r = 22 + (n % 38) * 15.5, t = b * TAU + now * 0.018 * k, len = (0.06 + c * 0.2) * k, sx = (a - 0.5) * 220 * off * Math.sin(now * 0.7 + n), sy = (d - 0.5) * 180 * off * Math.cos(now * 0.8 + n * 2), x = px + Math.cos(t) * r + sx, y = py + Math.sin(t) * r + sy; if (y > G - 6) continue; ell(x, y, 0.7 + d, 0.7 + d); fill(`rgba(${n % 5 ? LAMP : GOLD},${0.6 + 0.35 * c})`); if (len > 0.02 && r < 640 && py + Math.sin(t - len) * r < G - 6) { g.beginPath(); g.arc(px + sx, py + sy, r, t - len, t); ink(n % 5 ? PALE : GOLD, 0.55 * k, 0.9); } }
        glow(px, py, 34, 34, GOLD, 0.7 * k); light(px, py, 3.2, GOLD, 0.4 + 0.6 * k); moon(lerp(150, 322, k), lerp(150, 62, k), 1);
        // 地：起先歪着、晃着，后来平了
        const wave = (x) => G + off * (Math.sin(x * 0.03 + now * 1.6) * 13 + Math.sin(x * 0.071 - now * 1.1) * 8), M = [[-520, 0], [-330, 0], [-260, 34], [-190, 12], [-100, 0], [40, 0], [84, 46], [104, 36], [132, 70], [168, 22], [196, 30], [230, 0], [430, 0], [500, 40], [540, 24], [590, 58], [650, 0], [940, 0]]; path([...M.map(([x, h]) => [x, wave(x) - h]), [940, 900], [-520, 900]]); g.closePath(); fill('#1a2748'); path(M.map(([x, h]) => [x, wave(x) - h])); ink(PALE, 0.9, 1.3); for (const [x, h, m] of [[132, 70, 7], [84, 46, 4], [590, 58, 6], [500, 40, 4], [-260, 34, 4]]) for (let n = 0; n < m; n++) seg(x + n * 3, wave(x) - h + 3 + n * 8, x + 8 + n * 4, wave(x) - h + 14 + n * 8, PALE, 0.35, 0.7);
        const pts = []; for (let x = -560; x <= 960; x += 8) pts.push([x, wave(x)]); path([...pts, [960, 900], [-560, 900]]); g.closePath(); fill(LAND); path(pts); ink(GOLD, 0.35 + 0.6 * k, 1.8); for (let n = 1; n < 8; n++) { path(pts.map(([x, y]) => [x, y + n * n * 2.6])); ink(PALE, 0.2 - n * 0.02, 0.7); }
        // 一条河，好让水里也有活的
        const RV = (y) => 236 + Math.sin((y - G) * 0.045) * 26 + (y - G) * 0.34, bank = (e) => { const o = []; for (let y = G; y <= 330; y += 6) o.push([RV(y) + e * (3 + (y - G) * 0.3), y + (wave(236) - G) * Math.max(0, 1 - (y - G) / 60)]); return o; }; path([...bank(-1), ...bank(1).reverse()]); g.closePath(); fill('#294a7a'); path(bank(-1)); ink(LAMP, 0.85, 1.2); path(bank(1)); ink(LAMP, 0.85, 1.2); for (let n = 0; n < 9; n++) { const y = G + mod(n * 14 + now * 7, 126); seg(RV(y) - 2 - (y - G) * 0.12, y, RV(y) + 2 + (y - G) * 0.12, y, LAMP, 0.6, 0.9); }
        if (p.grow > 0.01) {
          const v = p.grow, near = (x, u) => { const y = G + 3 + 96 * u ** 1.2; return Math.abs(x - RV(y)) < 20 + (y - G) * 0.42; };
          garden(G + 2, 100, v, now, (x, u, kind) => kind === 'palm' || near(x, u)); const z = ramp(v, 0.45, 1); dim(z * 1.5, () => { deer(88, 236, 0.74 * lerp(0.4, 1, z), 0.4 + Math.sin(now * 0.6) * 0.2, 0.5 + 0.5 * Math.sin(now * 0.5)); deer(136, 222, 0.44 * lerp(0.4, 1, z), 1, 0.2); sheep(342, 238, 0.6 * lerp(0.4, 1, z), 1, 0.6); sheep(-90, 232, 0.6 * z, 2, 0.4); deer(520, 236, 0.7 * z, 1.3, 0.4); sheep(-230, 240, 0.7 * z, 1, 0.8); sheep(650, 236, 0.66 * z, 2, 0.3); fish(RV(242), 242, 0.46 * z, now, 1.1); });
          for (let n = 0; n < 9; n++) { const bx = L + mod(n * 143 + now * 13 + 260, 1240); bird(bx, 96 + (n % 4) * 13 + Math.sin(now + n) * 5, 0.62, now * 6 + n * 2, z); }
        } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
