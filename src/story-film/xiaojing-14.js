// 《孝经》第 14 章的画面：在家里养成的孝、敬、理家，搬到外面就是忠诚、顺从、治理；里面养成了，名声留到后世。没有情节，只画经文说的关系。
// 君子 = 蓝白；父母 = 橙；兄长 = 天蓝；君主 = 紫；上司 = 嫩绿；孝、敬、德行 = 金光。
// 爱 = 几道弯弯的金线，敬 = 对方上面的金弧加自己脚下一圈（同第 5 章）。第 15 到 18 章共用的布景件 tools 也写在这里。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { KING, LAND, ORA, RED, WALL, props } from './xiaojing-kit.js';

export const BEATS = [
  { at: '君子侍奉父母能孝', set: 'serve', dur: 7, p: {} },
  { at: '所以能把这份心搬去对君主', set: 'loyal', dur: 8, p: {} },
  { at: '侍奉兄长能敬重', set: 'brother', dur: 7.5, p: {} },
  { at: '所以能把这份心搬去对长辈和上司', set: 'follow', dur: 8, p: {} },
  { at: '在家把家务管得好', set: 'house', dur: 7.5, p: {} },
  { at: '所以能把这套本领搬去做官', set: 'govern', dur: 8, p: {} },
  { at: '品行在家里养成了', set: 'within', dur: 8, p: {} },
  { at: '名声就能在后世立得住', set: 'name', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

export const LORD = '84,214,206', MIN = '168,232,96', BRO = '126,188,255', MOM = '255,196,172', GREEN = '136,206,150', RIPE = '236,196,104', WATER = '120,176,230', WOOD = '#4a3d3a', WOODLINE = '222,184,146', INK = '40,34,40', BRONZE = '#3d5148', SOIL = '#2c2434';
export const RND = (() => { const r = seeded(1409); return Array.from({ length: 900 }, () => r()); })();
export const TREES = [[-50, 1.7], [-140, 1.4], [-250, 1.8], [-370, 1.4], [452, 1.7], [544, 1.4], [652, 1.8], [772, 1.5]];

/** 第 14 到 18 章共用的布景件 */
export const tools = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K, P0 = props(K);
  const { glow, ground, dim, who, bez, part, tree, hut, mat } = P0;
  const rect = (x, y, w, h, c, line = PALE, a = 0.85, lw = 1.1) => { g.beginPath(); g.rect(x, y, w, h); fill(c); if (a > 0) ink(line, a, lw); };
  const plain = (H, c = LAND) => { g.fillStyle = c; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.7, 1); for (let n = 1; n < 8; n++) seg(L, H + n * n * 2.5, R, H + n * n * 2.5, PALE, 0.12, 0.6); };
  const king = (x, y, r, now, gold = 0, a = 1) => who(x, y, r, now, { c: KING, gold, a });
  const elders = (x, y, r, a = 1, gap = 2.8) => { light(x - r * gap * 0.5, y, r, ORA, a); light(x + r * gap * 0.5, y + r * 0.12, r * 0.92, MOM, a); };
  /** 沿着一串点画出来的光路，画完以后有一粒光在上面走 */
  const flow = (P, k, now, a = 0.9, w = 1.4, c = GOLD) => { if (k <= 0.03 || a <= 0.01) return; path(part(P, k)); ink(c, a, w); if (k > 0.95) { const u = (((now * 0.25 + P[0][0] * 0.013 + P[P.length >> 1][1] * 0.02) % 1) + 1) % 1; light(...P[Math.floor(u * (P.length - 1))], 1.6, c, 0.95 * a); } };
  const care = (x0, y0, x1, y1, k, now, h = 26, n1 = 3, a = 1, w = 1.4, c = GOLD) => { for (let n = 0; n < n1; n++) flow(bez(x0, y0 - 3, (x0 + x1) / 2, Math.min(y0, y1) - h * (1 + n * 0.6), x1 + (n - 1) * 4, y1 - 4, 24), k, now, a * (0.98 - n * 0.16), w, c); };
  /** 敬：对方上面的三层金弧 */
  const dome = (x, y, k, r = 24, a = 1, c = GOLD) => P0.aura(x, y, r, k, a, c);
  const low = (x, y, a, r = 21) => { if (a <= 0.02) return; P0.glow(x, y, r * 1.4, r * 0.4, GOLD, 0.8 * a); };
  const roof = (x, y, w, h, c = WALL) => { g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.76, y - h * 0.24, x - w * 0.6, y - h); g.lineTo(x + w * 0.6, y - h); g.quadraticCurveTo(x + w * 0.76, y - h * 0.24, x + w, y); g.closePath(); fill(c); ink(PALE, 0.95, 1.4); const N = Math.max(5, Math.round(w / 6)); for (let n = 1; n < N; n++) seg(lerp(x - w * 0.6, x + w * 0.6, n / N), y - h + 1, lerp(x - w * 0.97, x + w * 0.97, n / N), y - 1, PALE, 0.26, 0.6); seg(x - w * 0.62, y - h, x + w * 0.62, y - h, WOODLINE, 0.9, 2.2); };
  /** 剖开的一间屋：地面在 F，中点 x，半宽 w，墙高 h。wood 民居用木柱，宫室用蓝柱 */
  const open = (x, F, w, h, { warm = 0.4, wood = true, rh = h * 0.42, glowc = ORA } = {}) => { rect(x - w, F - h, w * 2, h, '#161f3a', PALE, 0.4, 0.8); glow(x, F - h * 0.35, w * 1.05, h * 0.75, glowc, warm); for (let y = F - h + 12; y < F - 4; y += 12) seg(x - w + 2, y, x + w - 2, y, PALE, 0.06, 0.6); const pw = Math.max(5, w * 0.045); for (const e of [-1, 1]) rect(x + e * w - pw / 2, F - h, pw, h, wood ? WOOD : '#2a3960', wood ? WOODLINE : PALE, 0.9, 1.1); rect(x - w - 10, F - 2, w * 2 + 20, 8, '#26345a', PALE, 0.95, 1.1); roof(x, F - h, w + 24, rh); };
  /** 占满画面的大屋子，地板斜斜铺到前面 */
  const room = (now, { F = 214, warm = 0.35, win = true, wood = true } = {}) => { sky(0.95); hills(F - 8, L, R, 0.9); ground(F); for (const [x, k] of TREES) tree(x, F + 4, k, now); rect(22, 78, 356, F - 78, '#161f3a', PALE, 0.4, 0.8); glow(200, 160, 200, 100, ORA, warm); for (let y = 92; y < F; y += 13) seg(24, y, 376, y, PALE, 0.07, 0.6); if (win) { rect(176, 94, 48, 38, '#0b1226', PALE, 0.7, 1); for (let n = 1; n < 6; n++) seg(176 + n * 8, 94, 176 + n * 8, 132, PALE, 0.5, 1); } for (const x of [22, 378]) rect(x - 4, 78, 8, F - 78, wood ? WOOD : '#2a3960', wood ? WOODLINE : PALE, 0.9, 1.1); rect(12, 72, 376, 8, wood ? WOOD : '#2a3960', wood ? WOODLINE : PALE, 0.9, 1.1); roof(200, 72, 218, 44); path([[16, F], [384, F], [418, 268], [-18, 268]]); g.closePath(); fill('#18223f'); ink(PALE, 0.6, 1); for (let n = 1; n < 12; n++) seg(lerp(16, 384, n / 12), F, lerp(-18, 418, n / 12), 268, PALE, 0.18, 0.6); };
  const lamp = (x, y, now, a = 1, h = 44) => { seg(x, y, x, y - h, GOLD, 0.95, 2); ell(x, y + 1, 10, 3.2); fill('#3a3524'); ink(GOLD, 0.9, 1); ell(x, y - h - 1, 9, 2.8); fill('#3a3524'); ink(GOLD, 0.95, 1); if (a > 0.02) { glow(x, y - h - 8, 60, 50, ORA, 0.5 * a); light(x, y - h - 8 + Math.sin(now * 7) * 0.4, 2.6, ORA, 0.95 * a); } };
  const table = (x, y, w, h = 14) => { rect(x - w / 2, y - h, w, 4.5, WOOD, WOODLINE, 0.95, 1.1); for (const e of [-1, 1]) seg(x + e * (w / 2 - 5), y - h + 5, x + e * (w / 2 - 5), y, WOODLINE, 0.95, 2.4); };
  /** 热气 */
  const steam = (x, y, now, a = 1, h = 30, c = LAMP) => { if (a <= 0.02) return; for (const e of [-1, 0, 1]) { const M = []; for (let q = 0; q < 16; q++) M.push([x + e * 4 + Math.sin(q * 0.7 + now * 2 + e) * 2.2, y - (q * h) / 15]); path(M); ink(c, 0.6 * a, 1); } };
  /** 盛着饭的碗，底在 y */
  const bowl = (x, y, r, rot = 0, full = 1) => at(x, y, rot, () => { if (full > 0.02) { g.beginPath(); g.moveTo(-r * 0.9, -r); g.quadraticCurveTo(0, -r * (1 + 1.25 * full), r * 0.9, -r); g.closePath(); fill('#b58b3c'); ink(GOLD, 1, 1); } g.beginPath(); g.moveTo(-r, -r); g.quadraticCurveTo(-r * 0.75, 0, -r * 0.3, 0); g.lineTo(r * 0.3, 0); g.quadraticCurveTo(r * 0.75, 0, r, -r); g.closePath(); fill('#3a5148'); ink(GOLD, 1, 1.2); });
  /** 祭器：圆的簋（两只耳朵、方座）和方的簠。底在 (x, y)，k 大小 */
  const gui = (x, y, k = 1, a = 1) => at(x, y, 0, () => dim(a, () => { g.scale(k, k); rect(-13, -9, 26, 9, BRONZE, GOLD, 0.95, 1.1); for (const e of [-1, 1]) { ell(e * 17, -19, 4.5, 6.5); ink(GOLD, 0.95, 1.8); } g.beginPath(); g.moveTo(-15, -27); g.quadraticCurveTo(-18, -12, -8, -9); g.lineTo(8, -9); g.quadraticCurveTo(18, -12, 15, -27); g.closePath(); fill(BRONZE); ink(GOLD, 1, 1.3); seg(-15.5, -22, 15.5, -22, GOLD, 0.6, 0.8); for (let n = -2; n <= 2; n++) { ell(n * 5.4, -16.5, 1.8, 1.8); ink(GOLD, 0.8, 0.8); } g.beginPath(); g.moveTo(-14, -27); g.quadraticCurveTo(0, -41, 14, -27); g.closePath(); fill('#a07c38'); ink(GOLD, 1, 1.1); }));
  const fu = (x, y, k = 1, a = 1) => at(x, y, 0, () => dim(a, () => { g.scale(k, k); path([[-15, 0], [-12, -7], [12, -7], [15, 0]]); g.closePath(); fill(BRONZE); ink(GOLD, 0.95, 1.1); path([[-12, -7], [-21, -25], [21, -25], [12, -7]]); g.closePath(); fill(BRONZE); ink(GOLD, 1, 1.3); for (const q of [-20, -12]) seg(-10 + q * 0.42, q, 10 - q * 0.42, q, GOLD, 0.6, 0.8); for (let n = -2; n <= 2; n++) { path([[n * 6 - 2.6, -13], [n * 6, -18.5], [n * 6 + 2.6, -13]]); ink(GOLD, 0.8, 0.8); } g.beginPath(); g.moveTo(-20, -25); g.quadraticCurveTo(0, -38, 20, -25); g.closePath(); fill('#a07c38'); ink(GOLD, 1, 1.1); }));
  /** 祖先的木牌 */
  const tablet = (x, y, r, on, c = ORA) => { g.beginPath(); g.moveTo(x - r * 1.3, y); g.lineTo(x - r * 1.3, y - r * 2.8); g.quadraticCurveTo(x, y - r * 4.2, x + r * 1.3, y - r * 2.8); g.lineTo(x + r * 1.3, y); g.closePath(); fill('#5a4238'); ink(WOODLINE, 0.95, 1); light(x, y - r * 1.8, r * 0.8, c, 0.12 + 0.88 * on); };
  const sun = (x, y, r, now, a = 1) => { if (a <= 0.02) return; glow(x, y, r * 6, r * 6, GOLD, 0.6 * a); light(x, y, r, GOLD, a); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.1; seg(x + Math.cos(t) * r * 1.6, y + Math.sin(t) * r * 1.6, x + Math.cos(t) * r * 2.3, y + Math.sin(t) * r * 2.3, GOLD, 0.9 * a, 1.4); } };
  /** 谷子。list 每一棵 [x, y, 大小] */
  const millet = (list, now, { h = 30, c = RIPE, ear = 1 } = {}) => { if (h <= 1) return; const tops = []; g.beginPath(); for (const [x, y, k] of list) { const H = h * k, w = Math.sin(now * 1.1 + x * 0.05) * 1.6 * k; g.moveTo(x, y); g.quadraticCurveTo(x, y - H * 0.8, x + w, y - H); for (const [q, e] of [[0.32, -1], [0.5, 1], [0.68, -1]]) { g.moveTo(x + w * q, y - H * q); g.quadraticCurveTo(x + e * H * 0.16, y - H * (q + 0.16), x + e * H * 0.27, y - H * (q - 0.03)); } tops.push([x + w, y - H, k]); } ink(c, 0.85, 1.1); if (ear > 0.03) { g.beginPath(); for (const [x, y, k] of tops) { const q = ear * h * 0.24 * k; g.moveTo(x, y); g.quadraticCurveTo(x + q * 0.6, y - q * 0.55, x + q * 1.05, y + q * 0.7); } ink(RIPE, 0.95, 3.2); } };
  const sheaf = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); g.beginPath(); for (let n = -4; n <= 4; n++) { g.moveTo(n * 1.9, 0); g.quadraticCurveTo(n * 0.6, -11, n * 3.1, -25 + Math.abs(n)); } ink(RIPE, 0.95, 1.6); seg(-4, -11, 4, -11, ORA, 1, 2); });
  /** 夯土台：几级，顶边在 y */
  const dais = (x, y, w, n = 2, h = 11, step = 13) => { for (let m = n - 1; m >= 0; m--) { const q = w + m * step, t = y + m * h; rect(x - q, t, q * 2, h, '#2a2f58', PALE, 0.85, 1.1); for (let e = -q + 8; e < q; e += 11) seg(x + e, t + 2, x + e, t + h - 2, PALE, 0.22, 0.6); } };
  /** 一卷摊开的竹简，写着墨记 */
  const slips = (x, y, n, w, h, k = 1) => { const op = Math.max(1, Math.round(n * k)), X = x - (op * w) / 2; for (let m = 0; m < op; m++) { rect(X + m * w, y, w - 1, h, '#8a744e', '244,220,170', 0.95, 0.9); for (let q = 0; q < 5; q++) { const t = y + h * (0.16 + q * 0.15); seg(X + m * w + w * 0.3, t, X + m * w + w * (0.52 + 0.16 * RND[m * 5 + q]), t + (RND[m * 7 + q] - 0.5) * 2, INK, 0.95, 1.8); } } for (const q of [0.1, 0.9]) seg(X - 1, y + h * q, X + op * w, y + h * q, RED, 0.8, 1.2); };
  /** 卷起来的竹简 */
  const roll = (x, y, k = 1, rot = 0) => at(x, y, rot, () => { g.beginPath(); g.roundRect(-13 * k, -8 * k, 26 * k, 8 * k, 3 * k); fill('#4a4330'); ink(GOLD, 0.95, 1); for (const e of [-6, 6]) seg(e * k, -8 * k, e * k, 0, GOLD, 0.8, 0.9); });
  /** 沿着一串点走过的脚印，k 走到哪里 */
  const steps = (P, k, z = 1, c = GOLD, a = 0.95) => { let d = 0, n = 0, len = 0; for (let m = 1; m < P.length; m++) len += Math.hypot(P[m][0] - P[m - 1][0], P[m][1] - P[m - 1][1]); let gone = 0; for (let m = 1; m < P.length; m++) { const [ax, ay] = P[m - 1], [bx, by] = P[m], q = Math.hypot(bx - ax, by - ay); if (!q) continue; while (d <= gone + q) { if (d > len * k) return; const u = (d - gone) / q, t = Math.atan2(by - ay, bx - ax), e = n % 2 ? 2.7 : -2.7; at(lerp(ax, bx, u) - Math.sin(t) * e * z, lerp(ay, by, u) + Math.cos(t) * e * z, t, () => { ell(0, 0, 3.2 * z, 1.5 * z); fill(`rgba(${c},${a})`); }); d += 9 * z; n++; } gone += q; } };
  /** 从 (x, y) 朝 dir 说出去的话：一道道弧 */
  const say = (x, y, dir, a, now, far = 60, c = GOLD, wide = 0.6) => { if (a <= 0.02) return; for (let n = 0; n < 4; n++) { const q = (now * 0.35 + n / 4) % 1; g.beginPath(); g.arc(x, y, 14 + q * far, dir - wide, dir + wide); ink(c, a * 0.95 * Math.sin(Math.PI * Math.min(1, q + 0.25)), 1.7); } };
  /** 大筐粮食堆到 k */
  const grain = (x, y, k, z = 1, rot = 0) => at(x, y, rot, () => { g.scale(z, z); if (k > 0.02) { g.beginPath(); g.moveTo(-21, -26); g.quadraticCurveTo(0, -26 - 38 * k, 21, -26); g.closePath(); fill('#8a6a2c'); ink(GOLD, 1, 1.3); for (let n = 0; n < 30; n++) { const px = (RND[n] - 0.5) * 38, top = 19 * k * (1 - (px / 21) ** 2); ell(px, -26 - top * RND[n + 50] * 0.94, 1.5, 1); fill('rgba(255,226,158,0.9)'); } } path([[-24, -27], [24, -27], [18, 0], [-18, 0]]); g.closePath(); fill('#2e2c3c'); ink(WOODLINE, 1, 1.4); for (let r = 0; r < 4; r++) for (let n = 0; n < 7; n++) { const w = 23 - r * 1.6, q = -w + (n * 2 * w) / 7, y0 = -23 + r * 6 + ((n + r) % 2) * 3; seg(q + 1, y0, q + (2 * w) / 7 - 1, y0, WOODLINE, 0.6, 1.2); } });
  const loom = (x, y, k = 1, rot = 0) => at(x, y, rot, () => { g.scale(k, k); for (const e of [-1, 1]) { seg(e * 24, 0, e * 24, -62, WOODLINE, 1, 3); seg(e * 24, -30, e * 34, 0, WOODLINE, 0.9, 2); } for (let n = -9; n <= 9; n++) seg(n * 2.2, -58, n * 2.2, -24, LAMP, 0.55, 0.6); rect(-20, -26, 40, 18, '#6d4a52', MOM, 0.95, 1); for (const [q, w] of [[-60, 3.6], [-40, 2], [-7, 3.6]]) seg(-29, q, 29, q, WOODLINE, 1, w); });
  /** 青铜鼎：三只脚、两只立耳。底在 y；on 上面的刻纹有多亮 */
  const ding = (x, y, k = 1, on = 1) => at(x, y, 0, () => { g.scale(k, k); for (const q of [-17, 0, 17]) { path([[q - 3.6, -24], [q - 2.4, 0], [q + 2.4, 0], [q + 3.6, -24]]); g.closePath(); fill('#33463e'); ink(GOLD, 0.95, 1.2); } for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 14, -58); g.lineTo(e * 14, -70); g.quadraticCurveTo(e * 19, -75, e * 23, -70); g.lineTo(e * 23, -58); ink(GOLD, 0.95, 2.6); } g.beginPath(); g.moveTo(-28, -57); g.quadraticCurveTo(-34, -22, 0, -19); g.quadraticCurveTo(34, -22, 28, -57); g.closePath(); fill(BRONZE); ink(GOLD, 1, 1.5); rect(-31, -61, 62, 5, BRONZE, GOLD, 1, 1.2); for (const q of [-51, -47]) seg(-28.5, q, 28.5, q, GOLD, 0.5, 0.8); for (let n = 0; n < 5; n++) for (let m = 0; m < 3; m++) { const X = -18 + n * 9, Y = -42 + m * 6; seg(X - 2 + RND[n * 3 + m] * 1.4, Y, X + 2, Y + (RND[n + m * 5] - 0.5) * 3, '255,226,150', 0.35 + 0.65 * on, 1.5); if ((n + m) % 2) seg(X, Y - 1.6, X, Y + 2, '255,226,150', 0.35 + 0.65 * on, 1.2); } });
  /** 不义的事：一团暗红的坑，边上一圈往外翻的暗线 */
  const wrong = (x, y, w, now, a = 1) => { if (a <= 0.02) return; glow(x, y, w * 1.6, w * 0.62, RED, 0.6 * a); dim(a, () => { ell(x, y, w, w * 0.3); fill('#1d060c'); ink(RED, 0.95, 1.8); for (const q of [0.76, 0.5, 0.26]) { ell(x, y + w * 0.03, w * q, w * 0.3 * q, 0, now * 0.4 + q * 9, now * 0.4 + q * 9 + 4.6); ink(RED, 0.75, 1.3); } }); for (let n = 0; n < 9; n++) { const t = (now * 0.24 + RND[n + 30]) % 1, X = x + (RND[n + 60] - 0.5) * w * 1.5, pts = []; for (let q = 0; q < 8; q++) pts.push([X + Math.sin(q * 0.8 + now + n) * 3, y - t * 22 - q * 2.4]); path(pts); ink(RED, 0.6 * a * Math.sin(Math.PI * t), 1.2); } };
  return { ...P0, rect, plain, king, elders, flow, care, dome, low, roof, open, room, lamp, table, steam, bowl, gui, fu, tablet, sun, millet, sheaf, dais, slips, roll, steps, say, grain, loom, ding, wrong };
};

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const { glow, ground, bez, tree, hut, hall, mat, rect, plain, who, king, elders, flow, care, dome, low, open, room, lamp, table, steam, bowl, millet, dais, roll, steps, grain, loom, ding } = tools(K);

  return {
    serve({ s, now }) {
      const F = 214, go = ramp(s, 0.4, 3), k = ramp(s, 3, 5.6); room(now, { warm: 0.3 + 0.25 * k });
      // 灶上的陶甑冒着热气；孩子把饭端到父母面前，再低下来
      rect(46, F - 22, 50, 22, '#3a2c34', WOODLINE, 0.9, 1.2); ell(71, F - 8, 9, 6); fill('#120a10'); glow(71, F - 8, 26, 18, ORA, 0.9); light(71, F - 7, 2.6, ORA, 0.9); jar(71, F - 22, 30, 1); steam(71, F - 54, now, 0.9); jar(112, F + 4, 26, 0.9); jar(130, F + 6, 19, 0.9); lamp(352, F + 4, now, 1, 48);
      mat(284, 242, 44); elders(292, 224, 9.6, 0.55 + 0.45 * k, 3); table(236, 246, 42, 13);
      const x = lerp(98, 196, go); bowl(lerp(x + 20, 236, ramp(s, 2.4, 3.4)), lerp(238, 233, ramp(s, 2.4, 3.4)), 9.5); steam(lerp(x + 20, 236, ramp(s, 2.4, 3.4)), 214, now, 0.8, 22);
      care(184, 236, 286, 222, k, now, 42, 4, 1, 1.7); low(lerp(x, 180, k), 256, k); who(lerp(x, 180, k), lerp(236, 242, k), 8, now, { gold: 0.3 + 0.7 * k });
    },

    loyal({ s, now }) {
      const F = 214, go = ramp(s, 0.6, 4), k = ramp(s, 4.2, 6.6); sky(1); hills(F - 6, L, R, 1); ground(F); for (const [x, q] of [[200, 1], ...TREES]) tree(x, F + 2, q, now);
      // 左边是家，右边是朝廷；同一份金色的心，从家里带到君主面前
      open(82, F, 62, 62, { warm: 0.6 }); open(316, F, 68, 78, { warm: 0.6, wood: false, glowc: KING }); mat(100, F - 4, 20); elders(104, F - 20, 6.6, 1, 3); care(46, F - 14, 100, F - 22, 1, now, 26, 3, 0.95, 1.4); 
      dais(336, F - 24, 18, 2, 11, 10); king(336, F - 36, 6.8, now, 0.7 * k);
      const P = [...bez(44, F - 8, 60, 238, 96, 240, 12), ...bez(110, 240, 180, 240, 240, 240, 14), ...bez(250, 239, 276, 234, 286, F - 10, 13)]; rect(L, 232, R - L, 24, '#2a3862', PALE, 0.7, 1.1); for (const x of [62, 286]) { path([[x - 13, F + 6], [x + 13, F + 6], [x + 18, 233], [x - 18, 233]]); g.closePath(); fill('#2a3862'); } steps([[62, F + 10], [66, 244], [280, 244], [286, F + 10]], go, 1); const [x, y] = P[Math.round(go * 40)]; light(46, F - 12, 5, LAMP, 0.35); 
      care(286, F - 14, 334, F - 38, k, now, 24, 3, 1, 1.5); glow(x, y, 46, 40, GOLD, 0.7); who(x, y, 7.4, now, { gold: 1 }); low(286, F - 0.5, k, 15); if (k > 0) ring(336, F - 36, 21, GOLD, k, 1.5);
    },

    brother({ s, now }) {
      const F = 206, a = ramp(s, 0.2, 5.4), wait = ramp(s, 1.4, 3), k = ramp(s, 3, 5.6); sky(1); hills(F - 6, L, R, 1); plain(F - 6); hut(44, F + 4, 1.4, 1); for (const [x, q] of [[122, 1.2], [372, 1.5], ...TREES]) tree(x, F, q, now);
      // 一条小路，路上一道溪，溪上架着木桥：到了桥头，弟弟停下来，让哥哥先过
      rect(L, 226, R - L, 24, '#26325a', PALE, 0.6, 1); path([[214, F - 6], [268, F - 6], [330, 300], [176, 300]]); g.closePath(); fill('#1d4472'); ink('120,176,230', 0.95, 1.5); for (let n = 0; n < 12; n++) { const y = F + 2 + n * 8, w = 8 + (n % 3) * 5, o = ((now * 8 + n * 13) % 44) - 22; seg(244 - w + o, y, 244 + w + o, y, '150,200,245', 0.75, 1.1); }
      for (const x of [190, 220, 268, 300]) rect(x - 2.5, 244, 5, 18, WOOD, WOODLINE, 0.95, 1); path([[176, 226], [314, 226], [324, 246], [166, 246]]); g.closePath(); fill('#5a4640'); ink(WOODLINE, 1, 1.4); for (let n = 1; n < 15; n++) seg(lerp(176, 314, n / 15), 226, lerp(166, 324, n / 15), 246, WOODLINE, 0.65, 1); for (const y of [216, 240]) { seg(172, y, 318, y, WOODLINE, 0.9, 1.6); for (const x of [174, 210, 246, 282, 316]) seg(x, y, x, y + 10, WOODLINE, 0.9, 1.5); }
      const bx = lerp(92, 250, a), me = lerp(56, 146, ramp(s, 0.2, 3)); steps([[me + 14, 242], [Math.max(me + 14, bx - 14), 242]], 1, 1); glow(bx, 226, 50, 40, BRO, 0.4); dome(bx, 226, k, 21); who(bx, 226, 9, now, { c: BRO }); low(me, 247, wait); who(me, 233, 6.6, now, { gold: k });
    },

    follow({ s, now }) {
      const k = ramp(s, 2.6, 6), a = ramp(s, 0, 6.6); sky(1); hills(150, L, R, 1); plain(150); for (const [x, q] of [[128, 0.8], [-30, 1], [-120, 0.8], [-220, 1], [-330, 0.9], [470, 1], [560, 0.8], [660, 1], [760, 0.9]]) tree(x, 156, q, now);
      hut(40, 170, 0.8, 1); hall(326, 158, 0.86);
      // 大路通向官署：上了年纪的人、上司都走在前面，他跟在后面
      const M = (u) => { const v = cl(u); return [lerp(-40, 326, v), 262 - 97 * v ** 1.5]; }; const A = [], B = []; for (let n = 0; n <= 30; n++) { const [x, y] = M(n / 30), w = lerp(30, 7, n / 30); A.push([x, y - w * 0.55]); B.unshift([x, y + w * 0.8]); } path([[L, 245.5], ...A, ...B, [L, 286]]); g.closePath(); fill('#2a3862'); ink(PALE, 0.7, 1.1);
      const T = []; for (let n = 0; n <= 24; n++) T.push(M(lerp(0.02, 0.27 + 0.05 * a, n / 24))); steps(T, 1, 1.05);
      [[0.9, 5, MIN], [0.75, 6.2, MIN], [0.6, 7.2, '236,240,255'], [0.44, 8.4, '236,240,255']].forEach(([u, r, c], n) => { const [x, y] = M(u - 0.05 + 0.05 * a), q = cl(k * 2.2 - (3 - n) * 0.35); glow(x, y - 6, r * 5, r * 4, c, 0.35); dome(x, y - r, q, r * 2.3); light(x, y - r, r * 1.15, c, 1); });
      const [x, y] = M(0.25 + 0.05 * a); low(x, y + 5, k); glow(x, y - 7, 44, 36, GOLD, 0.5 * k); who(x, y - 8, 7.6, now, { gold: 0.4 + 0.6 * k });
    },

    house({ s, now }) {
      const F = 214, k = (n) => ramp(s, 0.5 + n * 0.42, 2 + n * 0.42), all = ramp(s, 4.6, 6.6); room(now, { warm: 0.2 + 0.4 * all, win: false }); 
      // 屋里本来东倒西歪；一样一样放回自己的地方
      for (const y of [124, 158]) { rect(150, y, 146, 4, WOOD, WOODLINE, 0.95, 1.1); } for (const x of [150, 296]) seg(x, 104, x, F, WOODLINE, 0.95, 2.6);
      const put = (n, x0, y0, r0, x1, y1, f) => { const q = k(n); f(lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(Math.PI * q) * 14, r0 * (1 - q)); };
      put(0, 60, 250, 1.3, 70, F + 8, (x, y, r) => grain(x, y, 0.4 + 0.6 * k(0), 0.92, r * 0.5)); put(1, 150, 256, -0.9, 122, F + 10, (x, y, r) => grain(x, y, 0.3 + 0.7 * k(1), 0.78, r * 0.6)); loom(336, F + 6, 1.05, -0.22 * (1 - k(5)));
      [[96, 246, 1.5, 170], [250, 258, -1.4, 195], [205, 240, 1.7, 220], [300, 250, 1.2, 246], [176, 262, -1.6, 272]].forEach(([x, y, r, X], n) => put(1 + n * 0.8, x, y, r, X, 158, (u, v, t) => at(u, v, t, () => jar(0, 0, 25 - n * 1.6, 1)))); [[120, 236, 0.7, 178], [286, 240, -0.6, 210], [222, 262, 0.5, 242], [60, 262, -0.4, 272]].forEach(([x, y, r, X], n) => put(2.5 + n * 0.8, x, y, r, X, 124, (u, v, t) => roll(u, v, 1, t)));
      glow(212, 236, 70, 40, GOLD, 0.6 * all); mat(212, 250, 24); who(212, 236, 8, now, { gold: 0.3 + 0.7 * all });
    },

    govern({ s, now }) {
      const H = 126, k = (n) => ramp(s, 0.8 + n * 0.34, 2.8 + n * 0.34), all = ramp(s, 4.6, 7), run = ramp(s, 2.6, 6); sky(1); hills(H, L, R, 1); plain(H);
      // 官署在高处；下面的田、水渠、房子、粮仓，像家里的东西一样，一处一处理好
      hall(200, H + 8, 0.7); glow(200, H - 12, 60, 34, GOLD, 0.6 * all); who(200, H - 11, 6.6, now, { gold: 0.4 + 0.6 * all });
      for (let n = -4; n <= 4; n++) { if (!n) continue; const e = Math.sign(n), m = Math.abs(n) - 1, x0 = 200 + e * (32 + m * 146), x1 = x0 + e * 128, q = k(m), w = (1 - q) * 16 * (n % 2 ? 1 : -1); path([[x0, 154 + w * 0.5], [x1, 154 - w], [x1 + e * 8, 196 + w], [x0 + e * 4, 196 - w * 0.6]]); g.closePath(); fill('#33302a'); ink(q > 0.6 ? GOLD : PALE, 0.35 + 0.4 * q, 1.1); const A = []; for (const [y, z] of [[172, 0.75], [192, 0.95]]) for (let i = 0; i < 9; i++) A.push([lerp(x0, x1, (i + 0.5) / 9) + (1 - q) * (RND[i + m * 20 + (e > 0 ? 60 : 0)] - 0.5) * 22 + e * 4, y + (1 - q) * (RND[i + 90] - 0.5) * 12, z]); millet(A, now, { h: lerp(9, 24, q), c: q > 0.5 ? RIPE : '120,130,120', ear: q }); }
      // 水渠
      rect(L, 201, R - L, 8, '#141d36', PALE, 0.5, 1); { const w = 640 * run; if (w > 1) { rect(200 - w, 202, w * 2, 6, '#2c5c96', '120,176,230', 0.9, 1); for (let x = 200 - w + 6; x < 200 + w - 16; x += 26) seg(x + ((now * 9) % 12), 205, x + 9 + ((now * 9) % 12), 205, LAMP, 0.7, 1); } }
      path([[192, H + 10], [208, H + 10], [234, 300], [166, 300]]); g.closePath(); fill('#26325a'); ink(PALE, 0.7, 1.1);
      for (const [x, n] of [[130, 0], [270, 0], [64, 1], [336, 1], [-4, 2], [404, 2], [-72, 3], [472, 3], [-140, 4], [540, 4], [-208, 5], [608, 5], [-276, 6], [676, 6], [-344, 7], [744, 7]]) { const q = k(1.5 + n * 0.5), r = RND[n + (x > 200 ? 20 : 0)] - 0.5; at(x + r * 22 * (1 - q), 246 + (1 - q) * r * 20, (1 - q) * (r > 0 ? 0.24 : -0.24), () => hut(0, 0, 0.92, q)); light(x + (x < 200 ? 32 : -32), 252, 3.8, LAMP, 0.45 + 0.55 * q); light(x + (x < 200 ? 24 : -24), 256, 3.2, LAMP, 0.45 + 0.55 * q); }
    },

    within({ s, now }) {
      const F = 222, k = cl(s / 7.2), N = 9; sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, q] of [[18, 1.3], [382, 1.3], ...TREES]) tree(x, F + 3, q, now);
      // 关着门的屋子里，一天添一圈，像树的年轮；路上走过的人没有看见
      open(200, F, 118, 112, { warm: 0.2, rh: 46 }); glow(200, F - 46, 120 * k + 14, 70, GOLD, 0.65 * k); g.save(); g.beginPath(); g.rect(85, F - 111, 230, 109); g.clip(); for (let n = 0; n < N; n++) { const q = cl(k * N - n); if (q <= 0.02) continue; g.beginPath(); g.arc(200, F - 34, 18 + n * 10.5, -Math.PI / 2 - Math.PI * q, -Math.PI / 2 + Math.PI * q); ink(GOLD, 0.95 - n * 0.055, 1.9 - n * 0.08); } g.restore();
      mat(200, F - 8, 34); low(200, F - 21, 1, 18); who(200, F - 34, 8.6, now, { gold: 0.15 + 0.85 * k });
      // 墙外：天上日月轮着过，人照样走自己的路
      for (let n = 0; n < 9; n++) { const w = 1240, x = L + ((((n * (w / 9) + RND[n] * 50 + now * (n % 2 ? 9 : -9)) % w) + w) % w); light(x, 252 + (n % 3) * 6, 4, LAMP, 0.55); }
    },

    name({ s, now }) {
      const F = 218, gone = ramp(s, 0.6, 2.4), k = cl((s - 1.8) / 5.4); sky(1); hills(F - 8, L, R, 1); ground(F); 
      // 人走了，只剩一圈；刻着他的事的铜鼎还立在那里。一代一代的人家，都还照着他的光
      const X = 200, front = 640 * k; for (const e of [-1, 1]) for (let n = 0; n < 7; n++) { const x = X + e * (84 + n * 82), q = cl((front - Math.abs(x - X) + 50) / 80), z = 0.5 + 0.5 * q; tree(x + e * 36, F + 3, (0.6 + RND[n + 3] * 0.4) * z * 1.3, now); hut(x, F + 3, 0.95 * z, q); flow(bez(X, F - 84, (x + X) / 2, F - 118 - n * 7, x, F - 38, 26), q, now, 0.85, 1.4); light(x - 10, F + 20, 4.4, LAMP, 0.25 + 0.75 * q); light(x + 7, F + 23, 3.6, LAMP, 0.25 + 0.75 * q); if (q > 0.5) { ell(x - 10, F + 20, 2.6, 2.6); fill(`rgba(255,196,72,${q})`); } }
      glow(X, F - 40, 110, 90, GOLD, 0.35 + 0.35 * k); dais(X, F - 6, 42, 2, 9, 12); ding(X, F - 6, 1.18, k); who(X, F - 104, 8, now, { a: 1 - gone, gold: 1 }); ring(X, F - 104, 12, GOLD, gone, 1.8); for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU; seg(X + Math.cos(t) * 17, F - 104 + Math.sin(t) * 17, X + Math.cos(t) * (22 + (n % 2) * 6), F - 104 + Math.sin(t) * (22 + (n % 2) * 6), GOLD, 0.85 * k, 1.3); }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
