// 《念处经》第一章的画面，也是这部书六章共用的布景（satiProps）。会场、莲花、佛光、树、灯照《法华经·序品》的 tools，光色照《安般念经》。
// 谁是哪种光：佛 = 莲花座上的金光，比丘 = 蓝白光坐草垫；照着修的那个人 = 草垫上的一点光，看清楚了就转成金；念 = 他面前的一盏小陶灯。
// 四念处 = 四个陶盆：身体 水波，感受 莲花，心 水里的月影，法 一直在漂的花瓣（和《安般念经》的池子同一套）。
// 贪 = 藤和果子，嗔 = 红的火，痴、昏沉 = 黑雾，忧愁 = 乌云和雨，痛 = 荆棘。直通的路 = 一条笔直的土路。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, ramp, makeFilm } from './kit.js';
import { BODHI, FIRE, JADE, OCHRE, PINK, RED, RND, tools } from './legacy/lotus-sutra-2.js';

export const BEATS = [
  { at: '在一个叫剑磨瑟昙', set: 'town', dur: 6.5, p: { on: 1 } },
  { at: '世尊叫了一声', set: 'call', dur: 6.5, p: { on: 1 } },
  { at: '这是一条直通的路', set: 'road', dur: 7, p: { on: 1 } },
  { at: '超越忧愁和哭泣', set: 'cross', dur: 8, p: { on: 1 } },
  { at: '亲身证到涅槃', set: 'cool', dur: 7, p: { on: 1 } },
  { at: '一共有四个', set: 'four', dur: 7.5, p: { on: 1 } },
  { at: '看着身体的时候', set: 'hold', dur: 7.5, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

/** 六章共用的布景。每一幕开头先设 T.now = now（用 stage 包一层） */
export const satiProps = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const T = tools(K), { veil, box, flood, ground, hills, grass, glow, rays, lotus, flame, tree, blossom } = T;
  const soul = (x, y, r = 5.4, c = LAMP, a = 1) => { if (a <= 0.01) return; glow(x, y, r * 6, c, 0.3 * a); light(x, y, r, c, a); };
  const mat = (x, y, w, a = 1) => veil(a, () => { ell(x, y, w, w * 0.26); fill('#6a5a38'); ink(GOLD, 0.9, 1); for (let n = -3; n <= 3; n++) seg(x + n * w * 0.24, y - w * 0.16, x + n * w * 0.26, y + w * 0.16, GOLD, 0.45, 0.7); });
  const breath = (per = 5) => 0.5 - 0.5 * Math.cos((T.now * TAU) / per);
  const near = (z, cx, cy, f) => { g.save(); g.translate(200, 150); g.scale(z, z); g.translate(-cx, -cy); f(); g.restore(); };
  /** 念：放在面前的一盏小陶灯。lean 火苗往哪边歪 */
  const lamp = (x, y, k = 1, lit = 1, lean = 0) => { if (lit > 0.02) { glow(x, y - 12 * k, 44 * k, GOLD, 0.5 * lit); at(x, y - 5 * k, lean, () => flame(0, 0, 20 * k * lit, lit, GOLD)); } g.beginPath(); g.moveTo(x - 13 * k, y - 8 * k); g.quadraticCurveTo(x, y + 9 * k, x + 13 * k, y - 8 * k); g.quadraticCurveTo(x, y - 2 * k, x - 13 * k, y - 8 * k); g.closePath(); fill('#8a5434'); ink(GOLD, 1, 1.2); };
  /** 坐着修的人：草垫上的一点光。gold 有多金 */
  const sitter = (x, y, { w = 24, r = 6, gold = 0, a = 1 } = {}) => { mat(x, y, w, a); const b = breath(5); if (gold < 1) soul(x, y - 13, r + b, LAMP, a * (1 - gold)); if (gold > 0) soul(x, y - 13, r + b, GOLD, a * gold); };
  const shadowMoon = (x, y, r, q, a = 1) => veil(a, () => { glow(x, y, r * 3, GOLD, 0.45 * (0.5 + q / 2)); for (let n = 0; n < 13; n++) { const v = -1 + (n + 0.5) / 6.5, w = Math.sqrt(Math.max(0, 1 - v * v)) * r * 1.35, off = (1 - q) * Math.sin(n * 2.4 + T.now * 0.9) * r * 1.7; ell(x + off, y + v * r * 0.62 * lerp(1.9, 1, q), w * lerp(0.42 + 0.3 * RND[n], 1, q), (r * 0.62) / 6.5 * lerp(0.55, 1.14, q)); fill('#ecd8a0'); } if (q > 0.6) { const k = (q - 0.6) * 2.5; ell(x, y, r * 1.36, r * 0.64); fill(`rgba(236,216,160,${k})`); for (const [u, v, c] of [[-0.4, -0.16, 0.2], [0.45, 0.1, 0.24], [-0.1, 0.3, 0.14], [0.2, -0.34, 0.12]]) { ell(x + u * r, y + v * r, c * r, c * r * 0.5); fill(`rgba(150,128,84,${k * 0.32})`); } } });
  const padFlower = (x, y, w, open = 1, a = 1, dead = 0) => { if (a <= 0.02) return; ell(x, y + w * 0.1, w * 0.52, w * 0.14); fill('#1f5046'); ink(JADE, 0.7 * a, 0.9); lotus(x, y + w * 0.06, w, { a, open, line: dead ? OCHRE : PINK, deep: dead ? ['#4a3a30', '#5a4638', '#6a5240'] : ['#7a4260', '#96567a', '#b46a90'] }); };
  /** 陶盆，(x, y) 是水面中间；inside 画水里的东西。c 水色 */
  const basin = (x, y, w, inside = () => {}, c = '#17406e', a = 1) => veil(a, () => { g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 0.9, y + w * 0.92, x + w * 0.9, y + w * 0.92, x + w, y); g.closePath(); fill('#7a4632'); ink(GOLD, 1, 1.4); for (const v of [0.24, 0.36]) { g.beginPath(); g.moveTo(x - w * (1 - v * 0.17), y + w * v); g.quadraticCurveTo(x, y + w * (v + 0.28), x + w * (1 - v * 0.17), y + w * v); ink(GOLD, 0.55, 0.9); } ell(x, y, w, w * 0.28); fill(c); ink(GOLD, 1, 1.5); g.save(); ell(x, y, w * 0.97, w * 0.265); g.clip(); inside(); g.restore(); });
  /** 四念处的四个盆：0 身体 水波，1 感受 莲花，2 心 月影，3 法 漂着的花瓣。q 亮多少 */
  const four = (n, x, y, w, q = 1) => {
    if (q > 0) glow(x, y, w * 2.1, GOLD, 0.35 * q);
    const waves = (a) => { for (let m = 0; m < 6; m++) { const p = []; for (let u = -w; u <= w; u += 3) p.push([x + u, y - w * 0.22 + m * w * 0.1 + Math.sin(u * 0.24 - T.now * 2 + m) * 1.7]); path(p); ink(n ? LAMP : BODHI, a, n ? 0.8 : 1.1); } };
    basin(x, y, w, () => { waves(n ? 0.22 : 0.3 + 0.65 * q); if (n === 2) shadowMoon(x, y, w * 0.32, 0.2 + 0.8 * q, 0.3 + 0.7 * q); if (n === 3) for (let m = 0; m < 8; m++) { const v = (T.now * 0.07 + m / 8) % 1; blossom(lerp(x + w, x - w, v), y + (RND[m] - 0.5) * w * 0.36, w * 0.13, m + T.now * 0.4, m % 2 ? PINK : BODHI, (0.3 + 0.7 * q) * Math.sin(v * Math.PI)); } });
    if (n === 1) padFlower(x, y + w * 0.05, w * 1.1, 0.3 + 0.7 * q, 0.35 + 0.65 * q);
  };
  /** 乌云和雨。a 浓淡，rain 雨多大 */
  const gloom = (x, y, w, a = 1, rain = 1, h = 90) => veil(a, () => { if (rain > 0) for (let n = 0; n < 26; n++) { const v = (T.now * 0.8 + RND[n]) % 1, u = x + (RND[n + 40] - 0.5) * w * 1.7; seg(u, y + 10 + v * h, u - 2, y + 19 + v * h, LAMP, 0.6 * rain * (1 - v * 0.6), 1.1); } for (const [u, v, k] of [[-0.62, 0.1, 0.5], [0.62, 0.12, 0.46], [-0.2, -0.08, 0.6], [0.24, -0.04, 0.56], [0, 0.12, 0.7]]) { ell(x + u * w + Math.sin(T.now * 0.4 + u * 5) * 2, y + v * w, w * k * 0.8, w * k * 0.42); fill('#2a3050'); ink(PALE, 0.55, 1); } });
  /** 一丛荆棘，底在 (x, y) */
  const thorns = (x, y, w, h, a = 1) => veil(a, () => { for (let n = 0; n < 9; n++) { const u = x + (n - 4) * w * 0.11, d = (RND[n + 7] - 0.5) * w * 0.7, k = h * (0.6 + RND[n + 20] * 0.45); g.beginPath(); g.moveTo(u, y); g.quadraticCurveTo(u + d * 0.2, y - k * 0.6, u + d, y - k); ink('112,70,54', 1, 2.4); for (let m = 1; m < 6; m++) { const q = m / 6, X = u + 2 * q * (1 - q) * d * 0.2 + q * q * d, Y = y - 2 * q * (1 - q) * k * 0.6 - q * q * k, e = m % 2 ? 1 : -1; seg(X, Y, X + e * 7, Y - 5, RED, 1, 1.2); } } });
  /** 一条笔直的土路，从眼前通到天边 (cx, y0)。t 铺到哪里，g0 有多金 */
  const straight = (y0, t = 1, gold = 0, w = 74, cx = 200) => { if (t <= 0.01) return; const y = (q) => lerp(306, y0, q), hw = (q) => lerp(w, 3, q); path([[cx - hw(0), y(0)], [cx - hw(t), y(t)], [cx + hw(t), y(t)], [cx + hw(0), y(0)]]); g.closePath(); fill('#4e4034'); if (gold > 0) { g.fillStyle = `rgba(${GOLD},${0.2 * gold})`; g.fill(); } for (const e of [-1, 1]) for (let n = 0; n < 46; n++) { const q = Math.pow(RND[n + 200], 0.7) * t, x = cx + e * hw(q), k = 1 - q; g.beginPath(); g.moveTo(x, y(q) + 2); g.quadraticCurveTo(x - e * 2 * k, y(q) - 5 * k, x + (RND[n] - 0.5) * 9 * k, y(q) - 11 * k - 1); ink(gold > 0.4 && n % 3 === 0 ? GOLD : JADE, 0.85, 0.5 + k); } for (let n = 0; n < 34; n++) { const q = Math.pow(RND[n + 300], 0.6) * t, e = (RND[n + 340] - 0.5) * 1.6; ell(cx + e * hw(q), y(q), 3.4 * (1 - q) + 0.5, 1.2 * (1 - q) + 0.3); fill('rgba(224,180,130,0.4)'); } };
  /** 脚印：沿着 f(q) 走到 upto；两脚轮流 */
  const prints = (f, n, upto, a = 0.75) => { for (let k = 0; k < n; k++) { const q = k / n; if (q > upto - 0.02) break; const [x, y] = f(q), [x2, y2] = f(Math.min(1, q + 0.02)), r = Math.atan2(y2 - y, x2 - x), e = k % 2 ? 2.6 : -2.6; at(x - Math.sin(r) * e, y + Math.cos(r) * e * 0.6, r, () => { ell(0, 0, 3.4, 1.6); fill(`rgba(${LAMP},${a})`); ell(-3.8, 0, 1.5, 1.2); fill(`rgba(${LAMP},${a * 0.8})`); }); } };
  /** 一团黑雾 */
  const murk = (x, y, w, a = 1) => veil(a, () => { for (let n = 0; n < 15; n++) { const t = RND[n + 60] * TAU, q = Math.sqrt(RND[n + 80]); ell(x + Math.cos(t) * q * w + Math.sin(T.now * 0.5 + n) * 4, y + Math.sin(t) * q * w * 0.42, w * (0.36 + RND[n] * 0.2), w * (0.2 + RND[n + 9] * 0.1)); fill('rgba(9,11,22,0.8)'); g.beginPath(); g.ellipse(x + Math.cos(t) * q * w + Math.sin(T.now * 0.5 + n) * 4, y + Math.sin(t) * q * w * 0.42, w * (0.36 + RND[n] * 0.2), w * (0.2 + RND[n + 9] * 0.1), 0, 3.4, 5.6); ink('120,112,150', 0.5, 0.9); } });
  /** 芒果：熟的果子 */
  const mango = (x, y, k = 1, a = 1) => veil(a, () => at(x, y, 0.25, () => { g.scale(k, k); g.beginPath(); g.moveTo(0, -11); g.bezierCurveTo(12, -12, 12, 6, 2, 13); g.bezierCurveTo(-8, 12, -12, -6, 0, -11); g.closePath(); fill('#e0983e'); ink(GOLD, 1, 1.2); g.beginPath(); g.ellipse(-2, 0, 5, 8, 0, 2.4, 4.2); ink(BODHI, 0.7, 1); seg(0, -11, 1, -16, OCHRE, 1, 1.6); }));
  /** 一条藤，照点走，长到 t；上面带叶子 */
  const vine = (P, t = 1, a = 1, c = JADE) => { if (t <= 0.02 || a <= 0.01) return; const f = (q) => { const m = (P.length - 1) * Math.min(q, 0.9999), i = Math.floor(m), u = m - i, p = (j) => P[cl(j, 0, P.length - 1)], k = (d) => 0.5 * (2 * p(i)[d] + (p(i + 1)[d] - p(i - 1)[d]) * u + (2 * p(i - 1)[d] - 5 * p(i)[d] + 4 * p(i + 1)[d] - p(i + 2)[d]) * u * u + (3 * p(i)[d] - p(i - 1)[d] - 3 * p(i + 1)[d] + p(i + 2)[d]) * u * u * u); return [k(0), k(1)]; }; const pts = []; for (let q = 0; q <= t; q += 0.02) pts.push(f(q)); path(pts); ink(c, a, 2.6); for (let n = 1; n < 12; n++) { const q = n / 12; if (q > t) break; const [x, y] = f(q); at(x, y, n * 2.2, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(5, -6, 12, 0); g.quadraticCurveTo(5, 6, 0, 0); g.closePath(); fill('#2f6a4e'); ink(c, a, 0.9); }); } };
  const smoke = (x, y, h, a = 1) => { for (let k = 0; k < 2; k++) { const p = []; for (let v = 0; v <= h; v += 4) p.push([x + k * 4 + Math.sin(v * 0.09 - T.now * 1.5 + k) * (1 + v * 0.07), y - v]); if (p.length > 1) { path(p); ink(PALE, 0.55 * a, 1.2); } } };
  /** 夜里的空地：天、月、山、地、草，两边的树。mx 月亮在哪 */
  const night = ({ mx = 320, my = 36, y = 150, trees = true, c = '#17303a', m = 0.9 } = {}) => { sky(1); if (m) moon(mx, my, m); hills(y - 14); ground(y, c); grass(y + 4, y + 30, 120); if (trees) for (const [x, k, d] of [[-330, 1, 26], [-230, 0.85, 14], [-130, 1.05, 30], [-50, 0.8, 12], [452, 0.85, 14], [540, 1.05, 30], [640, 0.85, 14], [750, 1, 26]]) tree(x, y + d, k); };
  const stage = (all) => Object.fromEntries(Object.entries(all).map(([k, f]) => [k, (q) => { T.now = q.now; f(q); }]));
  return Object.assign(T, { soul, mat, breath, near, lamp, sitter, shadowMoon, padFlower, basin, four, gloom, thorns, straight, prints, murk, mango, vine, smoke, night, stage, box });
};

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const T = satiProps(K), { veil, flood, ground, hills, grass, glow, rays, enthroned, multitude, flame, tree, hall, hut, blossom, soul, sitter, mat, lamp, four, gloom, thorns, straight, prints, vine, mango, smoke, night, stage, padFlower } = T;
  return stage({
    // 俱卢人的市镇：木楼、草屋、矮木栅，镇边树下亮起佛光，比丘沿路走来
    town({ s }) { sky(1); moon(64, 34, 0.9); hills(120); ground(134, '#17303a'); const t = ramp(s, 0.4, 4.4);
      for (const [x, y, k, f] of [[-330, 150, 0.8, 1], [-260, 146, 0.9, 2], [-170, 152, 0.9, 1], [-90, 148, 0.9, 2], [-16, 152, 0.9, 1], [54, 148, 1, 2], [130, 152, 0.95, 1], [196, 148, 0.8, 2]]) hall(x, y, k, f); for (const [x, y, k] of [[-210, 166, 0.8], [-50, 168, 0.8], [22, 170, 0.85], [98, 170, 0.8], [168, 168, 0.75]]) hut(x, y, k, 1, 0.8);
      for (let x = L; x < 222; x += 9) seg(x, 186, x, 172 - (Math.round(x / 9) % 2) * 2, OCHRE, 0.9, 2.2); seg(L, 178, 222, 178, OCHRE, 0.8, 1.4); grass(196, 214, 120);
      for (const [x, y, k] of [[410, 196, 1.1], [500, 210, 1.2], [600, 196, 1.1], [700, 212, 1.2], [790, 196, 1.1]]) tree(x, y, k); tree(306, 192, 1.15, { bloom: 0.3 * t }); path([[L - 300, 236], [120, 236], [250, 226], [330, 222], [330, 232], [250, 240], [120, 256], [L - 300, 256]]); g.closePath(); fill('#4e4034'); ink(OCHRE, 0.7, 1.1);
      enthroned(306, 216, 74, 0.25 + 0.75 * t); for (let n = 0; n < 11; n++) { const q = ramp(s, 0.2 + n * 0.14, 4 + n * 0.14), e = n % 2, x = lerp(-60 - n * 15, 214 - n * 17, q), y = 243 + e * 7 - q * 3; light(x, y, 3.8, LAMP, 1); } },
    // 世尊叫了一声，比丘们回答：散在树下的比丘聚过来，围成几圈
    call({ s }) { night({ mx: 330, y: 138 }); tree(200, 160, 1.5, { bloom: 0.2 }); enthroned(200, 196, 90); const t = ramp(s, 1.2, 4.6); if (s < 3.4) for (let n = 0; n < 4; n++) { const v = (T.now * 0.35 + n / 4) % 1; ell(200, 150, 40 + v * 210, 20 + v * 100, 0, 0.25, Math.PI - 0.25); ink(GOLD, 0.85 * (1 - v) * (1 - ramp(s, 2.6, 3.4)), 1.5); }
      for (let n = 0; n < 44; n++) { const r = n < 18 ? 0 : 1, m = r ? 26 : 18, i = n - r * 18, a = Math.PI * (0.02 + (i / (m - 1)) * 0.96), x1 = 200 + Math.cos(a) * (112 + r * 72), y1 = 206 + Math.sin(a) * (34 + r * 22), x0 = L + 40 + RND[n] * 1160, y0 = 176 + RND[n + 60] * 76, x = lerp(x0, x1, t), y = lerp(y0, y1, t); mat(x, y + 5, 7, t); light(x, y, 3.8, LAMP, 1); if (s > 4.4 && n % 6 === 2) for (let k = 0; k < 2; k++) { const v = (T.now * 0.5 + k / 2 + n * 0.1) % 1; g.beginPath(); g.arc(x, y, 6 + v * 14, Math.PI * 1.25, Math.PI * 1.75); ink(LAMP, 1 - v, 1.1); } } },
    // 直通的路：旁边有弯弯绕绕的小径，只有这一条笔直地通到天边的光
    road({ s }) { const t = ramp(s, 0.4, 5), u = ramp(s, 2.4, 6.8); sky(1); hills(112); glow(200, 112, 40 + 170 * t, GOLD, 0.2 + 0.55 * t); ground(124, '#17303a'); grass(130, 160, 130); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(200 + e * 60, 300); g.bezierCurveTo(200 + e * 210, 270, 200 + e * 60, 232, 200 + e * 190, 214); g.bezierCurveTo(200 + e * 330, 196, 200 + e * 330, 250, 200 + e * 660, 236); ink('96,82,70', 0.8, 8); }
      for (const e of [-1, 1]) for (const [d, y, k] of [[300, 186, 1], [210, 158, 0.6], [420, 210, 1.2], [560, 190, 1.1], [120, 142, 0.34]]) tree(200 + e * d, y, k); straight(124, t, t); const q = 1 - (1 - u) * 1; soul(200, lerp(262, 134, Math.sqrt(q)), lerp(7.5, 2.6, q), q > 0.4 ? GOLD : LAMP); for (let n = 1; n < 7; n++) { const z = Math.max(0, u - n * 0.06); if (z > 0) { ell(200, lerp(262, 134, Math.sqrt(z)) + 6, 3 * (1 - z) + 0.6, 1.2); fill(`rgba(${GOLD},${0.6 - n * 0.07})`); } } },
    // 走过忧愁和哭泣（乌云、雨），走过痛苦和忧恼（荆棘），到清水边；走过的就散开
    cross({ s }) { sky(1); hills(126); ground(140, '#17303a'); grass(146, 176, 130); const u = ramp(s, 0.3, 7.2), x = lerp(6, 316, u); glow(420, 170, 200, GOLD, 0.5 * u);
      path([[L - 300, 204], [330, 204], [340, 220], [330, 238], [L - 300, 238]]); g.closePath(); fill('#4e4034'); seg(L, 204, 330, 204, OCHRE, 0.9, 1.3); seg(L, 238, 330, 238, OCHRE, 0.5, 1); for (let n = 0; n < 50; n++) { ell(L + RND[n] * (320 - L), 209 + RND[n + 50] * 25, 3, 1); fill('rgba(224,180,130,0.35)'); }
      gloom(-160, 74, 70, 1, 1, 110); gloom(96 - 60 * ramp(s, 3, 6), 100, 66, 1 - 0.7 * ramp(s, 3, 5.4), 1 - ramp(s, 2.6, 4.4), 108); const h = 1 - ramp(s, 4.2, 6); thorns(214, 206, 66, 58 * (0.35 + 0.65 * h), 0.25 + 0.75 * h); thorns(238, 248, 60, 26 * (0.4 + 0.6 * h), 0.25 + 0.75 * h);
      ell(382, 220, 84, 18); fill('#1f4a78'); ink(LAMP, 1, 1.4); for (let n = 0; n < 5; n++) seg(328 + n * 9, 210 + n * 4, 436 - n * 6, 210 + n * 4, LAMP, 0.4, 1); padFlower(366, 220, 36, u); padFlower(412, 214, 28, u); prints((q) => [lerp(6, 316, q), 226], 26, u); soul(x, 214, 7, u > 0.75 ? GOLD : LAMP); },
    // 涅槃 = 熄灭：三堆火（贪、嗔、痴）一堆堆灭掉，天地静下来
    cool({ s }) { const t = ramp(s, 1, 5.6); sky(1); moon(200, 44, 0.3 + 0.7 * t); hills(142); ground(156, '#17303a'); grass(160, 190, 120); tree(40, 186, 1.05); tree(368, 186, 0.95); for (const x of [-120, -260, 520, 660]) tree(x, 192, 1); glow(200, 150, 190, RED, 0.3 * (1 - t)); glow(200, 176, 60 + 130 * t, GOLD, 0.55 * t);
      [[118, 0.6], [200, 2], [282, 3.4]].forEach(([x, w]) => { const q = 1 - ramp(s, w, w + 1.4), y = 246 + (x === 200 ? 10 : 0); for (const [a, b] of [[-17, 4], [17, 4], [0, 7]]) seg(x + a, y + b - 2, x - a * 0.7, y - 3, '116,78,54', 1, 5); if (q > 0.02) { glow(x, y - 20, 60, FIRE, 0.5 * q); flame(x, y, 52 * q, q, FIRE); } else smoke(x, y - 5, 46 * ramp(s, w + 1.4, w + 2.6), 1); }); sitter(200, 204, { gold: t, w: 26, r: 7 }); if (t > 0.6) rays(200, 191, 15, 32, 28, GOLD, (t - 0.6) * 2, 1.1); },
    // 四念处：路边四个陶盆，念的灯一盏一盏点到跟前
    four({ s }) { sky(1); moon(200, 34, 0.85); hills(112); ground(124, '#17303a'); grass(130, 158, 130); for (const [x, k] of [[-60, 0.9], [-200, 1], [-330, 0.9], [460, 0.9], [600, 1], [740, 0.9]]) tree(x, 168, k); path([[L - 300, 238], [R + 300, 238], [R + 300, 266], [L - 300, 266]]); g.closePath(); fill('#4e4034'); seg(L, 238, R, 238, OCHRE, 0.8, 1.2);
      for (let n = 0; n < 4; n++) { const x = 56 + n * 96, q = ramp(s, 0.5 + n * 1.5, 1.6 + n * 1.5); four(n, x, 164, 43, q); lamp(x, 228, 0.95, q); } const u = cl((s - 0.4) / 5.6); soul(lerp(26, 372, u), 252, 6.4, u > 0.9 ? GOLD : LAMP); },
    // 看着身体就只看着身体；贪求（伸过来的藤与果子）和忧恼（乌云）退开
    hold({ s }) { const t = ramp(s, 1.2, 5.6); night({ mx: 210, my: 34, y: 146 }); tree(200, 192, 1.55, { bloom: 0.15 * t }); vine([[-20, 118], [40, 146], [90, 160], [142, 186], [168, 200]].map(([x, y]) => [x - 150 * t, y - 18 * t]), 1, 1, '150,108,74'); mango(168 - 150 * t, 206 - 18 * t, 1, 1); gloom(284 + 96 * t, 92 - 26 * t, 48, 1 - 0.45 * t, 1 - t, 96);
      sitter(200, 222, { gold: t, w: 28, r: 7 }); four(0, 246, 238, 26, t); lamp(156, 250, 0.9, 0.35 + 0.65 * t); },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
