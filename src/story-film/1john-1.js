// 《约翰一书》第 1 章的画面：起初就有的生命，上帝是光，在光里行走。书信没有情节，只画经文自己说的东西。
// 全书（1–5 章）的光色：写信的人 珊瑚杏 '255,168,134'（这一卷专用），收信的众人与弟兄 蓝白，耶稣 金（路上走的一点光），
// 上帝 = 没有轮廓的一大团金光，不画边、不画圆盘；爱 = 从上帝那里来的金光，住进人里面就是蓝白光当中的一点金。
// 说谎的、恨弟兄的 灰里带暗红；那恶者、敌基督 = 贴着地的红黑影子，没有样子；罪 = 抹在光点上的黑泥。
// 1–5 章共用的布景 johnKit(K) 也写在这里；房子、山村、祭坛、路从 luke-1.js 的 lukeProps(K) 来。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { STONE, WOOD, lukeProps } from './legacy/luke-1.js';

export const WRITER = '255,168,134', WARM = '255,226,158', GREY = '150,146,164', EVIL = '196,70,60', BLOOD = '222,96,74', LEAF = '150,206,186', CLAY = '226,182,140';
export const RND = (() => { const r = seeded(9101); return Array.from({ length: 400 }, () => [r(), r(), r(), r()]); })();
/** 随手站着的一群人：[x, y, 随机数] */
export const flock = (seed, n, x0, x1, y0, y1, gap = 20, keep = () => true) => { const q = seeded(seed), out = []; for (let t = 0; t < 5000 && out.length < n; t++) { const x = x0 + q() * (x1 - x0), y = y0 + q() * (y1 - y0); if (!keep(x, y) || out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 1.5) < gap)) continue; out.push([x, y, q() * 9]); } return out.sort((a, b) => a[1] - b[1]); };

export const johnKit = (K) => {
  const { g, at, ell, fill, ink, light, path, seg, sky } = K, P = lukeProps(K), { fade, far, ground, haze, one, shape } = P;
  const dark = (a) => { if (a <= 0.01) return; g.fillStyle = `rgba(3,5,14,${cl(a)})`; g.fillRect(L, -400, R - L, 1200); };
  /** 从 x0 到 x1 越来越黑 */
  const gloom = (x0, x1, a) => { if (a <= 0.01) return; const q = g.createLinearGradient(x0, 0, x1, 0); q.addColorStop(0, 'rgba(3,5,14,0)'); q.addColorStop(1, `rgba(3,5,14,${cl(a)})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1200); };
  /** 上帝：一大团没有边的金光，里面有细小的光粒慢慢往外飘 */
  const god = (x, y, r, now, a = 1) => { if (a <= 0.01 || r <= 1) return; const q = g.createRadialGradient(x, y, 0, x, y, r); for (let n = 0; n <= 14; n++) { const t = n / 14, v = (Math.exp(-4.6 * t) - Math.exp(-4.6)) / (1 - Math.exp(-4.6)); q.addColorStop(t, `rgba(${Math.round(lerp(255, 231, cl(t * 2.4)))},${Math.round(lerp(240, 191, cl(t * 2.4)))},${Math.round(lerp(204, 106, cl(t * 2.4)))},${cl(0.9 * v * a)})`); } g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); for (let n = 0; n < 22; n++) { const [u, v, w] = RND[n], t = (now * (0.05 + v * 0.05) + w) % 1, d = r * (0.12 + t * 0.7); ell(x + Math.cos(u * TAU) * d, y + Math.sin(u * TAU) * d, 1.3, 1.3); fill(`rgba(255,238,196,${0.75 * a * Math.sin(Math.PI * t)})`); } };
  const jesus = (x, y, now, a = 1, r = 8) => { haze(x, y, r * 8, r * 7, 0.7 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 2)), GOLD, a); };
  /** 人里面的那一点金 */
  const core = (x, y, r, a = 1) => { if (a > 0.01) light(x, y, r * (0.35 + 0.2 * a), GOLD, a); };
  /** 说话：一颗颗小光点，从 a 飘到 b。k 传到哪里 */
  const words = (ax, ay, bx, by, k, now, c = WARM, { a = 1, bend = -26, n = 11, loose = 5, sp = 0.32, r = 1.7 } = {}) => { if (k <= 0.01 || a <= 0.01) return; const mx = (ax + bx) / 2, my = (ay + by) / 2 + bend; for (let m = 0; m < n; m++) { const t = (now * sp + m / n) % 1; if (t > k) continue; const u = 1 - t, [p, q] = RND[m + 60], e = Math.sin(Math.PI * t); ell(u * u * ax + 2 * u * t * mx + t * t * bx + (p - 0.5) * 2 * loose * e, u * u * ay + 2 * u * t * my + t * t * by + (q - 0.5) * 2 * loose * e, r * (0.7 + 0.5 * q), r * (0.7 + 0.5 * q)); fill(`rgba(${c},${cl(a * Math.min(1, e * 3))})`); } };
  /** 罪：抹在光点上的一道道黑泥。k 还剩多少，away 被冲走多远 */
  const stains = (x, y, r, k, seed = 0, away = 0) => { const a = cl(k * (1 - away)); if (a <= 0.02) return; g.save(); g.beginPath(); g.arc(x, y, r * 1.12, 0, TAU); g.clip(); const w = RND[(seed * 13 + 3) % 400][0] * 1.2 + 0.3, G = g.createLinearGradient(x + Math.cos(w) * r, y + Math.sin(w) * r, x - Math.cos(w) * r, y - Math.sin(w) * r); G.addColorStop(0, `rgba(36,18,26,${0.95 * a})`); G.addColorStop(0.55, `rgba(44,22,30,${0.6 * a})`); G.addColorStop(1, `rgba(50,26,34,${0.12 * a})`); g.fillStyle = G; g.fillRect(x - r * 1.2, y - r * 1.2, r * 2.4, r * 2.4); for (let n = 0; n < 5; n++) { const [u, v] = RND[(seed * 13 + n * 5) % 400], b = (n - 2) * r * 0.42 + away * r; g.beginPath(); g.moveTo(x - r * 1.1, y + b + (u - 0.5) * r * 0.7); g.quadraticCurveTo(x + (v - 0.5) * r, y + b + (v - 0.5) * r * 0.9, x + r * 1.1, y + b + (u - 0.2) * r * 0.5); ink('26,12,20', 0.85 * a, r * (0.1 + 0.16 * v)); } g.restore(); };
  /** 说谎的、恨人的：暗下去的灰紫，透着红，下半边已经黑了 */
  const liar = (x, y, r, now, k = 1, a = 1) => { light(x, y, r, LAMP, (1 - k) * a); haze(x, y, r * 5, r * 4.5, 0.75 * k * a, EVIL); fade(k * a, () => { ell(x, y, r, r); fill('#7d5a68'); ink(EVIL, 1, 1.3); const G = g.createLinearGradient(0, y - r, 0, y + r); G.addColorStop(0, 'rgba(20,8,16,0)'); G.addColorStop(1, 'rgba(20,8,16,0.9)'); ell(x, y, r * 0.94, r * 0.94); g.fillStyle = G; g.fill(); }); };
  /** 红黑的影子：贴着地翻动的一片，没有样子。w 半宽 */
  const shade = (x, y, w, h, now, a = 1, seed = 0) => fade(a, () => { for (let n = 0; n < 13; n++) { const [u, v, t] = RND[(n * 3 + seed * 17 + 100) % 400], e = Math.sin(now * (0.5 + v * 0.5) + t * 9), px = x + (u * 2 - 1) * w * 0.78 + e * w * 0.05, py = y - v * h * 0.62 * (1 - Math.abs(u * 2 - 1) * 0.6), rr = h * (0.34 + 0.24 * t); const q = g.createRadialGradient(px, py, 0, px, py, rr * 1.5); q.addColorStop(0, 'rgba(18,5,12,0.92)'); q.addColorStop(0.55, 'rgba(40,10,18,0.62)'); q.addColorStop(1, 'rgba(64,16,22,0)'); g.fillStyle = q; g.fillRect(px - rr * 1.5, py - rr * 1.5, rr * 3, rr * 3); } for (let n = 0; n < 16; n++) { const [u, v, t] = RND[(n + seed * 11 + 200) % 400], q = (now * 0.13 + t) % 1; ell(x + (u * 2 - 1) * w * 0.8, y - q * h * (0.5 + v * 0.5), 1.3, 1.3); fill(`rgba(${EVIL},${0.9 * Math.sin(Math.PI * q)})`); } });
  /** 地上的石头：不齐的圆钝轮廓 */
  const rock = (x, y, s, seed = 0, c = '#26304c') => at(x, y, 0, () => { const p = []; for (let n = 0; n <= 8; n++) { const t = Math.PI + (n / 8) * Math.PI, k = 0.8 + 0.3 * RND[(seed * 9 + n) % 400][0]; p.push([Math.cos(t) * s * k, Math.sin(t) * s * 0.74 * k]); } g.beginPath(); g.moveTo(...p[0]); for (let n = 1; n < p.length - 1; n++) g.quadraticCurveTo(...p[n], (p[n][0] + p[n + 1][0]) / 2, (p[n][1] + p[n + 1][1]) / 2); g.lineTo(...p.at(-1)); g.quadraticCurveTo(0, s * 0.16, ...p[0]); g.closePath(); fill(c); ink(PALE, 0.85, 1.1); for (let n = 0; n < 4; n++) seg(s * (0.05 + n * 0.17), -s * (0.48 - n * 0.08), s * (0.18 + n * 0.17), -s * (0.12 - n * 0.01), PALE, 0.32, 0.8); });
  /** 屋里：抹了泥的石墙，圆木梁上铺芦苇，土地面 */
  const room = (now, { FY = 206, door = null } = {}) => { g.fillStyle = '#1c2442'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 90; n++) { const [u, v, w] = RND[n + 200], x = L + u * (R - L), y = 48 + v * (FY - 56); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 8 + w * 10, y - 3 + w * 5, x + 18 + w * 16, y + (w - 0.5) * 5); ink(STONE, 0.13, 0.9); } for (let x = L, n = 0; x < R; x += 7, n++) { const h = 26 + RND[n % 400][1] * 9; seg(x, 8, x + (RND[n % 400][0] - 0.5) * 7, h, '176,152,110', 0.5, 1.2); } g.beginPath(); g.moveTo(L, 12); for (let x = L; x <= R; x += 40) g.lineTo(x, 12 + Math.sin(x * 0.02) * 2); ink(WOOD, 0.9, 9); g.beginPath(); g.moveTo(L, 10); for (let x = L; x <= R; x += 40) g.lineTo(x, 10 + Math.sin(x * 0.02) * 2); ink('92,66,44', 1, 5); g.fillStyle = '#2a2940'; g.fillRect(L, FY, R - L, 500); seg(L, FY, R, FY, STONE, 0.7, 1.2); for (let n = 0; n < 70; n++) { const [u, v, w] = RND[n + 40]; ell(L + u * (R - L), FY + 6 + v * 70, 1.5 + w * 3, 0.9); fill(`rgba(${STONE},0.22)`); } if (door !== null) { shape([[door - 27, FY], [door - 25, FY - 94], [door + 25, FY - 93], [door + 27, FY]]); fill('#0b1228'); ink(STONE, 1, 2.2); seg(door - 33, FY - 96, door + 33, FY - 95, WOOD, 1, 6); } };
  /** 当地的扁圆饼：薄，面上几个指头按的小窝 */
  const loaf = (x, y, w = 9) => { ell(x, y + w * 0.12, w, w * 0.4); fill('#7c5228'); ell(x, y, w, w * 0.36); fill('#c4935a'); ink('250,222,168', 1, 1); for (const [a, b] of [[-0.45, 0], [0.05, -0.12], [0.45, 0.03], [-0.05, 0.14]]) { ell(x + a * w, y + b * w, w * 0.09, w * 0.05); fill('#8a5c30'); } };
  /** 夜里的一片地：天、远山、地 */
  const land = (H, k = 0.9, c) => { sky(k); far(H - 2, 0.8); ground(H, c); };
  /** 小渔船，吃水线中间在 (x, y) */
  const boat = (x, y, z, now, sail = 0, a = 1) => fade(a, () => at(x, y + Math.sin(now * 1.3 + x) * 1.1, Math.sin(now * 1.1 + x) * 0.03, () => { g.scale(z, z); if (sail) { seg(2, -6, 2, -58, WOOD, 1, 2.2); seg(-24, -50, 28, -56, WOOD, 1, 1.8); shape([[-23, -49], [2, -44, 27, -55], [34, -34, 24, -16], [0, -8, -20, -15], [-12, -32, -23, -49]]); g.closePath(); fill('#4b4660'); ink(PALE, 0.95, 1.2); for (const q of [-10, 4, 16]) { g.beginPath(); g.moveTo(q, -49); g.quadraticCurveTo(q + 7, -32, q, -13); ink(PALE, 0.35, 0.8); } } shape([[-34, -10], [-26, 9, -12, 9], [14, 9], [28, 9, 37, -13], [20, -5, 0, -5], [-20, -5, -34, -10]]); g.closePath(); fill('#3b2c2a'); ink(WOOD, 1, 1.5); for (const q of [0, 4.5]) { g.beginPath(); g.moveTo(-28 + q, 0 + q); g.quadraticCurveTo(0, 5 + q * 0.6, 30 - q, -2 + q); ink(WOOD, 0.5, 0.8); } }));
  /** 一张纸草，中心在 (x, y)，右边还卷着一截。done 写到几成 */
  const sheet = (x, y, w, h, done = 1, a = 1) => fade(a, () => at(x, y, 0, () => { haze(0, 0, w * 0.9, h * 0.95, 0.35, WRITER); shape([[-w / 2, -h / 2 + 2], [0, -h / 2 - 2, w / 2, -h / 2], [w / 2, h / 2], [0, h / 2 + 3, -w / 2 + 2, h / 2 - 1], [-w / 2 - 2, 0, -w / 2, -h / 2 + 2]]); g.closePath(); fill('#c2ae84'); ink('255,240,204', 1, 1.2); for (let n = 1; n < 12; n++) seg(-w / 2 + (n * w) / 12, -h / 2 + 2, -w / 2 + (n * w) / 12, h / 2 - 2, '120,92,58', 0.14, 0.8); const rows = Math.max(3, Math.floor((h - 14) / 9)); for (let r = 0; r < rows; r++) { let u = 0, m = 0; while (u < 1) { const [p, q] = RND[(r * 11 + m * 3) % 400], d = 0.02 + p * 0.035; const col = Math.floor(u * 3), hole = u * 3 - col > 0.86; if (!hole && (col + (r + u * 3 - col) / rows) / 3 < done) { const X = -w / 2 + 11 + u * (w - 30), Y = -h / 2 + 12 + r * 9; path([[X, Y - 2 + q * 2], [X + d * w * 0.4, Y + 2 - q * 2], [X + d * w * 0.8, Y - 1.5 + p * 2]]); ink('70,46,30', 0.95, 1.3); } u += d + 0.018; m++; } } g.beginPath(); g.roundRect(w / 2 - 4, -h / 2 - 2, 10, h + 4, 5); fill('#a88f60'); ink('255,240,204', 1, 1.1); g.beginPath(); g.arc(w / 2 + 1, -h / 2 - 1, 2.4, 0, 5); ink('90,64,38', 0.9, 0.9); }));
  /** 芦苇笔，笔尖在 (x, y) */
  const pen = (x, y, rot = 0) => at(x, y, rot, () => { seg(0, 0, 24, -34, CLAY, 1, 3); seg(0, 0, 4, -6, '70,46,30', 1, 2); for (const q of [0.45, 0.8]) seg(24 * q - 1.6, -34 * q - 1, 24 * q + 1.6, -34 * q + 1, '120,84,52', 1, 1); });
  /** 一只素陶碗，底在 (x, y)。full 里面有多少 */
  const bowl = (x, y, z = 1, full = 0, c = CLAY) => at(x, y, 0, () => { g.scale(z, z); shape([[-15, -11], [-12, 0, -5, 0], [5, 0], [12, 0, 15, -11]]); g.closePath(); fill('#5b4334'); ink(c, 1, 1.3); ell(0, -11, 15, 3.8); fill('#2a1c18'); ink(c, 1, 1.1); if (full > 0.02) { ell(0, -11.5, 13 * full, 3 * full); fill(`rgba(${WARM},0.9)`); } });
  return { ...P, bowl, boat, core, dark, gloom, god, jesus, land, liar, loaf, pen, rock, room, shade, sheet, stains, words };
};

export const BEATS = [
  { at: '没有署名的信', set: 'write', dur: 7, p: {} },
  { at: '那从起初就有的', set: 'begin', dur: 7.5, p: {} },
  { at: '亲眼看见过的', set: 'shore', dur: 7, p: {} },
  { at: '亲手摸过的', set: 'touch', dur: 7, p: {} },
  { at: '这生命显现出来了', set: 'shown', dur: 8, p: {} },
  { at: '好让你们也同我们相交', set: 'cross', dur: 8, p: {} },
  { at: '我们的喜乐满足', set: 'joy', dur: 6.5, p: {} },
  { at: '上帝是光', set: 'light', dur: 7.5, p: {} },
  { at: '却在黑暗里行走', set: 'lie', dur: 7.5, p: {} },
  { at: '如果在光里行走', set: 'walk', dur: 7.5, p: {} },
  { at: '耶稣的血', set: 'wash', dur: 8, p: {} },
  { at: '自己骗自己', set: 'self', dur: 7, p: {} },
  { at: '如果承认自己的罪', set: 'own', dur: 7.5, p: {} },
  { at: '把他当成说谎的', set: 'deny', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, path, ring, seg, sky, water } = K, J = johnKit(K);
  const { bowl, boat, core, dark, day, fade, far, gloom, god, ground, haze, house, jesus, lamp, land, liar, loaf, mat, olive, one, pen, prints, rock, rolled, room, shade, shape, sheet, stains, tufts, village, words } = J;
  /** 木头长桌，桌面在 y */
const table = (x, y, w) => { for (const e of [-1, 1]) { shape([[x + e * (w - 26), y + 4], [x + e * (w - 22), y + 26], [x + e * (w - 10), y + 26], [x + e * (w - 8), y + 4]]); g.closePath(); fill('#4a3628'); ink(WOOD, 1, 1.2); } g.beginPath(); g.rect(x - w, y - 4, w * 2, 11); fill('#5a4230'); ink(WOOD, 1, 1.3); for (let n = 0; n < 7; n++) seg(x - w + 6 + n * w * 0.28, y + 1, x - w + 24 + n * w * 0.28, y + 2, WOOD, 0.6, 0.8); };
  const FOLK = flock(23, 9, 40, 360, 216, 262, 34, (x) => Math.abs(x - 200) > 40);
  return {
    write({ s, now }) {
      room(now, { FY: 208 }); mat(190, 262, 170); table(190, 226, 124); lamp(292, 216, now, 1, 1.3); jar(84, 222, 20, 0.95);
      const w = cl((s + 0.3) / 6.8), rows = 12, col = Math.min(2, Math.floor(w * 3)), f = Math.min(0.999, w * 3 - col), r = f * rows, u = r % 1;
      sheet(180, 154, 186, 124, w);
      const x = 180 - 93 + 11 + ((col + u * 0.86) / 3) * 156, y = 154 - 62 + 12 + Math.floor(r) * 9;
      if (w < 1) pen(x, y, Math.sin(now * 9) * 0.05); else pen(232, 224, 1.1);
      one(w < 1 ? x + 34 : 298, w < 1 ? y - 38 : 170, WRITER, 7, 1, now);
      // 旁边两个一同作见证的，陪他坐着
      one(34, 236, LAMP, 5.5, 0.9, now); one(52, 252, LAMP, 5, 0.8, now); jar(-60, 250, 52, 0.7); jar(470, 252, 46, 0.7);
    },
    begin({ s, now }) {
      const k = ramp(s, 1.8, 6.6), H = 214; sky(1); fade(k, () => { far(H - 2, 0.8); ground(H); }); fade(k, () => { K.palm(62, H + 14, 50, 0.9); K.palm(84, H + 20, 36, 0.8); olive(338, H + 10, 0.9, now); olive(366, H + 16, 0.7, now); tufts(H + 8, 40, now, 40); });
      dark(0.96 * (1 - k));
      // 什么都还没有的时候，这光就在了；天地后来才一点点显出来
      god(200, 104, lerp(200, 250, k), now, 1);
    },
    shore({ s, now }) {
      day(0.45); far(170, 0.8); water(0, 3, 0, 172); boat(318, 188, 0.95, now, 1);
      shape([[L, 216], [60, 206, 180, 216], [300, 224, 420, 214], [600, 206, R, 216], [R, 700], [L, 700]]); g.closePath(); fill('#2a2b42'); ink(STONE, 0.9, 1.3); for (const [p, q, r] of RND.slice(0, 60)) { ell(L + p * (R - L), 222 + q * 60, 1.5 + r * 2, 1 + r); fill(`rgba(${STONE},0.4)`); }
      const x = lerp(20, 176, ramp(s, 0, 3)), y = 212; prints((t) => [lerp(-80, x, t), y + 12], 1, WARM, 1, 0.06);
      jesus(x, y, now, 1, 9);
      const F = [[236, 232, 1], [268, 246], [292, 226], [222, 254], [318, 240], [150, 254], [110, 246], [346, 256]];
      F.forEach(([a, b, me], n) => { const h = ramp(s, 2.6 + n * 0.3, 4.2 + n * 0.3); words(x, y - 6, a, b - 4, h, now + n * 0.3, WARM, { n: 4, bend: -30, loose: 2 }); one(a - 8 * h * Math.sign(a - x), b, me ? WRITER : LAMP, me ? 7 : 5, 0.55 + 0.45 * h, now); });
    },
    touch({ s, now }) {
      room(now, { FY: 190 }); lamp(330, 128, now, 1, 1); g.beginPath(); g.rect(314, 134, 34, 5); fill('#5a4230'); ink(WOOD, 1, 1.1); // 墙上的灯龛
      mat(200, 246, 132); bowl(196, 238, 1.1, 0.8); loaf(160, 238, 12); loaf(236, 240, 12); jar(120, 240, 26, 0.95);
      const k = ramp(s, 0.6, 4), t = ramp(s, 3.6, 6), jx = 236, jy = 196;
      for (const [a, b, d] of [[92, 222, 0], [56, 246, 1], [322, 214, 2], [346, 240, 3], [300, 258, 4]]) one(a + (a < 200 ? 6 : -6) * k, b, LAMP, 5.5, 0.85, now + d);
      jesus(jx, jy, now, 1, 10);
      const x = lerp(44, jx - 19, k), y = lerp(212, jy + 2, k) - Math.sin(Math.PI * k) * 5; one(x, y, WRITER, 8, 1, now);
      // 挨着了：金光从碰到的地方漫进他里面
      if (t > 0.01) { haze(x + 9, y, 52 * t, 44 * t, 1.2 * t); core(x + 2, y, 8, t); for (let n = 0; n < 9; n++) { const q = (now * 0.5 + n / 9) % 1; ell(lerp(jx - 8, x, q), jy + Math.sin(n * 4) * 4 * (1 - q), 1.5, 1.5); fill(`rgba(255,240,200,${t * Math.sin(Math.PI * q)})`); } }
    },
    shown({ s, now }) {
      const H = 216; land(H, 0.9); const k = ramp(s, 0.6, 5.4), lit = ramp(s, 3.6, 6.8);
      god(96, 22, 230, now, 1); village(296, H + 8, 0.52, lit, now, 0.3); olive(48, H + 14, 1, now); olive(18, H + 22, 0.8, now); tufts(H + 12, 44, now, 50);
      const x = lerp(96, 200, k) + Math.sin(Math.PI * k) * 26, y = lerp(30, H + 12, k);
      for (let n = 0; n < 14; n++) { const q = cl(k - n * 0.03); ell(lerp(96, 200, q) + Math.sin(Math.PI * q) * 26, lerp(30, H + 12, q), 3.4 - n * 0.2, 3.4 - n * 0.2); fill(`rgba(${WARM},${0.5 * (1 - n / 14) * (k > 0.02 && k < 0.99 ? 1 : 0)})`); }
      jesus(x, y, now, ramp(s, 0.4, 1.2), 9);
      [[118, 236, 1], [92, 250], [142, 258], [246, 252], [274, 262], [230, 264]].forEach(([a, b, me], n) => { const h = ramp(s, 4.4 + n * 0.2, 6 + n * 0.2); one(lerp(a, lerp(a, 196, 0.16), h), b, me ? WRITER : LAMP, me ? 7 : 5, 0.4 + 0.6 * h, now); });
    },
    cross({ s, now }) {
      sky(0.9); far(176, 0.7); water(0, 6, 0, 178); const go = ramp(s, 0.5, 5), on = ramp(s, 5, 7.4);
      for (const e of [-1, 1]) { shape(e < 0 ? [[L, 206], [30, 200, 96, 216], [128, 226, 116, 250], [90, 280, 60, 700], [L, 700]] : [[R, 206], [370, 200, 304, 216], [272, 226, 284, 250], [310, 280, 340, 700], [R, 700]]); g.closePath(); fill('#232b48'); ink(STONE, 0.9, 1.3); }
      house(18, 212, 0.75, now); house(-90, 214, 0.9, now); house(384, 212, 0.75, now, { stair: 1 }); house(490, 214, 0.9, now, { stair: 1 });
      god(200, 176, 330 * on + 1, now, 0.75 * on); haze(200, 224, 260 * on + 1, 80 * on + 1, 0.8 * on);
      // 看见过的人在这边，把信送过海；那边的人接到了，两边一同在光里
      const A = [[84, 226, 1], [54, 238], [96, 248], [30, 252]], B = [[318, 226], [350, 238], [308, 250], [374, 252], [334, 262]];
      const bx = lerp(134, 268, go); boat(bx, 214, 0.95, now, 1); rolled(bx - 4, 205, 0.55, -0.15);
      A.forEach(([a, b, me], n) => { one(a, b, me ? WRITER : LAMP, me ? 7 : 5.5, 1, now + n); core(a, b, 6, 0.9); });
      B.forEach(([a, b], n) => { one(a - 8 * on, b, LAMP, 5.5, 0.4 + 0.6 * on, now + n); core(a - 8 * on, b, 6, on); });
      jesus(200, 238, now, on, 9);
    },
    joy({ s, now }) {
      const k = ramp(s, 1.2, 5.6); room(now, { FY: 208 }); mat(200, 264, 180); table(200, 216, 104); const r = ramp(s, 0.2, 1.8); if (r < 1) { g.save(); g.beginPath(); g.rect(120, 60, lerp(172, 24, r), 200); g.clip(); sheet(200, 158, 150, 86, 1); g.restore(); } fade(ramp(r, 0.6, 1), () => rolled(200, 206, 1.5)); lamp(284, 206, now, 1, 1.1);
      haze(200, 160, 320 * k + 1, 190 * k + 1, 1.1 * k); haze(200, 180, 190 * k + 1, 110 * k + 1, 0.8 * k, WRITER);
      const hop = (n) => 5 * k * Math.abs(Math.sin(now * 2 + n * 1.3));
      one(200, 178 - hop(0), WRITER, 7 + 4 * k, 1, now); [[126, 196], [272, 190], [84, 230], [318, 232], [54, 250], [350, 254], [160, 248], [242, 250]].forEach(([a, b], n) => { one(a, b - hop(n + 1), LAMP, 4.5 + 2.2 * k, 0.45 + 0.55 * k, now); core(a, b - hop(n + 1), 6, k); });
    },
    light({ s, now }) {
      const k = ramp(s, 0.6, 6.4), H = 208; day(0.35 * k); far(H - 2, 0.9); ground(H, '#2b3050'); village(300, H + 6, 0.6, 1, now, 0.6); olive(66, H + 14, 1.2, now); olive(112, H + 22, 0.9, now); rock(188, H + 40, 17, 3); rock(214, H + 46, 11, 5); tufts(H + 10, 60, now, 70);
      FOLK.forEach(([a, b], n) => one(a, b, LAMP, 5, 0.95, now + n));
      // 原来一片漆黑；光一亮开，连石头底下也没有黑的地方
      const q = g.createRadialGradient(200, 92, 0, 200, 92, 60 + 660 * k); q.addColorStop(0, 'rgba(3,5,14,0)'); q.addColorStop(0.45, `rgba(3,5,14,${0.25 * (1 - k)})`); q.addColorStop(1, `rgba(3,5,14,${0.97 * (1 - k * k)})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1200);
      haze(200, 150, 520 * k + 1, 300 * k + 1, 0.8 * k); god(200, 92, 80 + 190 * k, now, 1);
    },
    lie({ s, now }) {
      const H = 206; land(H, 0.5); god(26, 86, 210, now, 1); const k = cl((s - 0.4) / 6.6), P = (t) => [lerp(128, 322, t), 236 - Math.sin(t * 3) * 8 + t * 8];
      for (const [a, b, z] of [[250, 232, 15], [290, 262, 20], [346, 226, 22], [372, 262, 16], [232, 268, 11], [440, 250, 30], [520, 240, 22]]) rock(a, b, z, a);
      gloom(120, 330, 0.93); const [x, y] = P(k); prints(P, k, GREY, 1.2, 0.055); prints((t) => [lerp(60, 128, t), 240 - t * 4], 1, WARM, 1.2, 0.14);
      // 嘴里的话朝着光那边去，脚却一步步走进黑里
      words(x - 6, y - 8, 52, 98, 1, now, WARM, { n: 16, bend: -54, a: 0.95, r: 2 }); liar(x, y, 8, now, ramp(k, 0.15, 0.8));
    },
    walk({ s, now }) {
      const H = 178; land(H, 0.9, '#232c4c'); god(200, 150, 330, now, 1); haze(200, 206, 330, 120, 1); tufts(H + 8, 90, now, 90); olive(34, H + 26, 1.1, now); olive(372, H + 24, 1.1, now);
      const W = [[-30, 262, 164, 214], [40, 292, 186, 232], [200, 306, 208, 208], [352, 292, 226, 230], [436, 258, 246, 212], [-120, 236, 142, 232], [520, 238, 268, 230]], k = ramp(s, 0.2, 6.2);
      W.forEach(([a, b, c, d], n) => { const P = (t) => [lerp(a, c, t) + Math.sin(t * 3 + n) * 9 * (1 - t), lerp(b, d, t)]; prints(P, k, WARM, 1.1, 0.07); const [x, y] = P(k), h = ramp(s, 4.4, 6.8); one(x, y - 6, LAMP, 6.5, 1, now + n); core(x, y - 6, 6.5, 0.4 + 0.6 * h); });
      const h = ramp(s, 4.8, 7); haze(205, 214, 100 * h + 1, 44 * h + 1, 1.3 * h); // 走到一处，彼此挨着
    },
    wash({ s, now }) {
      const H = 196; land(H, 0.8); jesus(38, 124, now, 1, 11); const T = (x) => lerp(134, 216, ease((x - 40) / 120)) + Math.sin(x * 0.02 + 1) * 8 * cl((x - 80) / 80), k = ramp(s, 0, 4.4);
      // 从他那里流出来的一道红光，越流越宽，流过每一个人
      const x1 = lerp(46, 520, k), A = [], B = []; for (let x = 46; x <= x1; x += 6) { const w = lerp(3, 20, ease((x - 46) / 110)); A.push([x, T(x) - w]); B.push([x, T(x) + w]); }
      if (A.length > 1) { haze(220, 216, 260 * k + 1, 60, 0.8, BLOOD); path([...A, ...B.slice().reverse()]); g.closePath(); const q = g.createLinearGradient(46, 0, 520, 0); q.addColorStop(0, `rgba(${WARM},0.95)`); q.addColorStop(0.16, `rgba(${BLOOD},0.6)`); q.addColorStop(1, `rgba(${BLOOD},0.3)`); fill(q); for (const e of [0.05, 0.27, 0.5, 0.73, 0.95]) { path(A.map(([x, y], n) => [x, lerp(y, B[n][1], e) + Math.sin(x * 0.06 - now * 2.4 + e * 9) * 2 * cl((x - 60) / 60)])); ink(e < 0.3 ? WARM : '255,190,150', 0.6, 1.1); } }
      [118, 172, 226, 280, 334].forEach((x, n) => { const h = ramp(s, 1.5 + n * 0.85, 3.3 + n * 0.85), y = T(x) - 3 + (n % 2) * 5; one(x, y, LAMP, 9.5, 0.5 + 0.5 * h, now + n); stains(x, y, 9.5, 1, n + 1, h); });
      rock(374, 266, 14, 4); rock(30, 252, 17, 7); rock(66, 264, 11, 2);
    },
    self({ s, now }) {
      const H = 196; land(H, 0.5); god(20, 128, 190, now, 1); const k = ramp(s, 0.1, 6.2), x = 158, y = 214;
      // 光照着他，身后拖出一大片黑影，他自己不回头看
      { const w = 40 + 190 * k, G = g.createLinearGradient(x, 0, x + w, 0); G.addColorStop(0, 'rgba(3,4,12,0.96)'); G.addColorStop(0.7, 'rgba(3,4,12,0.9)'); G.addColorStop(1, 'rgba(3,4,12,0)'); shape([[x - 6, y + 11], [x + w * 0.4, y + 2, x + w, y + 4 - 6 * k], [x + w, y + 22 + 16 * k], [x + w * 0.4, y + 22 + 8 * k, x - 6, y + 13]]); g.closePath(); g.fillStyle = G; g.fill(); }
      one(x, y, LAMP, 10, 1, now); stains(x + 1, y + 1, 10, 0.3 + 0.7 * k, 5); words(x + 8, y - 6, 300, 178, ramp(s, 0, 2), now, LAMP, { n: 12, bend: -44, loose: 5, r: 2 }); one(306, 184, LAMP, 5.5, 0.8, now); one(334, 192, LAMP, 5.5, 0.8, now); one(290, 196, LAMP, 5.5, 0.7, now);
    },
    own({ s, now }) {
      const H = 200; land(H, 0.7); const k = cl((s - 0.8) / 5.4), x = 268, y = 222; god(104, 92, 220, now, 1); haze(200, 210, 260 * k + 1, 70, 0.7 * k);
      shape([[x + 4, y + 6], [x + 60, y - 10, x + 20 + 110 * (1 - k), y - 6], [x + 24 + 110 * (1 - k), y + 26, x + 4, y + 8]]); g.closePath(); fill(`rgba(4,6,15,${0.9 * (1 - k)})`);
      one(x, y, LAMP, 11, 0.45 + 0.55 * k, now); stains(x, y, 11, 1 - ramp(k, 0, 0.85), 3);
      // 一块块黑的从他里面拿出来，带到光跟前，化成光粒
      for (let n = 0; n < 9; n++) { const t = cl((s - 0.9 - n * 0.42) / 2.2); if (t <= 0 || t >= 1) continue; const q = ease(t), px = lerp(x - 8, 112, q), py = lerp(y - 4, 100, q) - Math.sin(Math.PI * q) * 24 + Math.sin(n * 3) * 9, w = 1 - ramp(q, 0.55, 1); ell(px, py, 6.5 * w + 1, 5 * w + 1, n); fill(`rgba(${q > 0.6 ? WARM : '22,10,20'},1)`); if (q < 0.7) ink(EVIL, 0.85, 1); }
      core(x, y, 11, ramp(s, 5, 7)); haze(x, y, 90, 70, ramp(s, 4.6, 7));
      rock(344, 246, 16, 8); rock(60, 256, 13, 5); olive(376, 220, 1, now);
    },
    deny({ s, now }) {
      const H = 202; land(H, 0.6); god(200, 30, 180, now, 1); const x = 200, y = 216, k = ramp(s, 1, 4.6);
      // 上帝的话一直落下来，到他身上却进不去，滑到两边，掉在地上灭了
      words(200, 50, x, y - 26, 1, now, WARM, { n: 15, bend: 0, loose: 9, r: 2 });
      for (let n = 0; n < 16; n++) { const [u, v, w] = RND[n + 90], t = (now * 0.36 + w) % 1, e = u < 0.2 ? -1 : 1; ell(x + e * (10 + t * (34 + v * 74)), y - 26 + t * t * (50 + v * 14), 2, 2); fill(`rgba(${t < 0.55 ? WARM : GREY},${k * (1 - t * 0.6)})`); }
      for (let n = 0; n < 26; n++) { const [u, v, w] = RND[n + 120], q = cl((s - 1.6 - w * 4.6) / 0.6); ell(x + (u < 0.2 ? -1 : 1) * (22 + v * 100), y + 18 + w * 26, 2.1, 1.3); fill(`rgba(${GREY},${0.85 * q})`); }
      liar(x, y, 12, now, 1); haze(x, y, 70, 60, 0.8 * k, EVIL);
      words(x - 9, y - 6, 120, 92, ramp(s, 0.4, 3.4), now, EVIL, { n: 14, bend: 16, loose: 6, r: 2.4 }); // 他回嘴的话，红的，冲着光去
      one(64, 240, LAMP, 5, 0.6, now); one(338, 244, LAMP, 5, 0.6, now); one(360, 230, LAMP, 5, 0.6, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
