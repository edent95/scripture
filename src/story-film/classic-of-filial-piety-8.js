// 《孝经》第 8 章的画面：天子不怠慢小国的臣子，诸侯不欺侮孤苦的人，大臣不亏待仆人；人人都心甘情愿，来帮他们侍奉、祭祀父母祖先，天下太平。没有情节，只画经文说的事。
// 天子 = 紫；诸侯 = 青；大臣（当家的）与小国的臣子 = 嫩绿；士 = 蓝；百姓、仆人、妻儿 = 蓝白；父母 = 橙；去世的父母祖先 = 只剩一圈的橙光，下面是木牌。孝、欢心、敬 = 金线。
// 第 9 到 13 章共用的布景件也放在这里（tools），那几章从这里 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { KING, LAND, ORA, RED, WALL, props } from './classic-of-filial-piety-kit.js';

export const LORD = '84,214,206', MIN = '168,232,96', SHI = '92,150,255', GREEN = '136,206,150', RIPE = '236,196,104', WATER = '120,176,230', WOOD = '#4a3d3a', WOODLINE = '222,184,146', INK = '40,34,40', JADE = '178,232,204';
export const RND = (() => { const r = seeded(811); return Array.from({ length: 900 }, () => r()); })();
export const SIDE = [[-46, 1.5], [-142, 1.2], [-250, 1.6], [-370, 1.3], [448, 1.5], [544, 1.2], [652, 1.6], [772, 1.3]];
/** 平原上的人 [x, y, 近大远小]，彼此隔开；skip 是要留空的地方 */
export const spread = (seed, n, y0, y1, gap, skip = () => false) => { const r = seeded(seed), out = []; for (let t = 0; t < 9000 && out.length < n; t++) { const q = r() ** 1.2, y = lerp(y0, y1, q), x = L + r() * (R - L), k = lerp(0.6, 1, q); if (!skip(x, y) && out.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.6) > gap * k)) out.push([x, y, k]); } return out.sort((a, b) => a[1] - b[1]); };

export const tools = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K, P0 = props(K);
  const { glow, ground, dim, bez, part, tree, hut } = P0;
  const rect = (x, y, w, h, c, line = PALE, a = 0.85, lw = 1.1) => { g.beginPath(); g.rect(x, y, w, h); fill(c); if (a > 0) ink(line, a, lw); };
  const poly = (pts, c, line = PALE, a = 0.85, lw = 1.1) => { path(pts); g.closePath(); fill(c); if (a > 0) ink(line, a, lw); };
  const plain = (H) => { g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.7, 1); for (let n = 1; n < 8; n++) seg(L, H + n * n * 2.5, R, H + n * n * 2.5, PALE, 0.12, 0.6); };
  /** 夜里的平地：天、远山、地。H 是地平线 */
  const land = (H, trees = SIDE, now = 0) => { sky(1); hills(H, L, R, 1); plain(H); for (const [x, z] of trees) tree(x, H + 6, z, now); };
  const elders = (x, y, r, a = 1, gap = 2.6) => { light(x - r * gap * 0.5, y, r, ORA, a); light(x + r * gap * 0.5, y + r * 0.12, r * 0.92, ORA, a); };
  /** 沿着一串点流过去的光 */
  const flow = (P, k, now, a = 0.9, w = 1.4, c = GOLD) => { if (k <= 0.03 || a <= 0.01) return; path(part(P, k)); ink(c, a, w); if (k > 0.95) { const u = (now * 0.25 + P[0][0] * 0.013 + P[P.length >> 1][1] * 0.02) % 1; light(...P[Math.floor((u + 1) % 1 * (P.length - 1))], 1.6, c, 0.95 * a); } };
  /** 爱：从一个人弯过去、落到另一个人身上的几道金线 */
  const care = (x0, y0, x1, y1, k, now, h = 26, n1 = 3, a = 1, w = 1.4) => { for (let n = 0; n < n1; n++) flow(bez(x0, y0 - 3, (x0 + x1) / 2, Math.min(y0, y1) - h * (1 + n * 0.6), x1 + (n - 1) * 4, y1 - 4, 24), k, now, a * (0.98 - n * 0.16), w); };
  /** 敬：把对方罩住的金弧 */
  const dome = (x, y, k, r = 18, a = 1) => P0.aura(x, y, r, k, a);
  const low = (x, y, a, w = 21) => { P0.glow(x, y, w * 1.4, w * 0.4, GOLD, 0.8 * a); };
  /** 去世的人：光灭了，只剩一圈 */
  const gone = (x, y, r, a, now) => { glow(x, y, r * 4, r * 4, ORA, 0.3 * a); ring(x, y, r + Math.sin(now * 1.4 + x) * 0.4, ORA, a, 1.8); ring(x, y, r * 1.6, ORA, a * 0.4, 0.9); };
  const roof = (x, y, w, h, c = GOLD) => { g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.76, y - h * 0.24, x - w * 0.6, y - h); g.lineTo(x + w * 0.6, y - h); g.quadraticCurveTo(x + w * 0.76, y - h * 0.24, x + w, y); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); const N = Math.max(5, Math.round(w / 6)); for (let n = 1; n < N; n++) seg(lerp(x - w * 0.6, x + w * 0.6, n / N), y - h + 1, lerp(x - w * 0.97, x + w * 0.97, n / N), y - 1, PALE, 0.26, 0.6); seg(x - w * 0.62, y - h, x + w * 0.62, y - h, c, 0.9, 2.2); };
  const lamp = (x, y, now, a = 1, h = 44) => { seg(x, y, x, y - h, GOLD, 0.95, 2); ell(x, y + 1, 10, 3.2); fill('#3a3524'); ink(GOLD, 0.9, 1); ell(x, y - h - 1, 9, 2.8); fill('#3a3524'); ink(GOLD, 0.95, 1); if (a > 0.02) { glow(x, y - h - 8, 60, 50, ORA, 0.5 * a); light(x, y - h - 8 + Math.sin(now * 7) * 0.4, 2.6, ORA, 0.95 * a); } };
  /** 剖开的一间屋，读者看得见里面。X 中线，F 地面，w 半宽，h 墙高 */
  const room = (now, { X = 200, F = 226, w = 178, h = 144, warm = 0.3, win = true, top = GOLD } = {}) => {
    rect(X - w, F - h, w * 2, h, '#161f3a', PALE, 0.4, 0.8); glow(X, F - h * 0.4, w * 1.1, h * 0.7, ORA, warm); for (let y = F - h + 13; y < F; y += 13) seg(X - w + 2, y, X + w - 2, y, PALE, 0.07, 0.6);
    if (win) { rect(X - 24, F - h + 16, 48, 36, '#0b1226', PALE, 0.7, 1); for (let n = 1; n < 6; n++) seg(X - 24 + n * 8, F - h + 16, X - 24 + n * 8, F - h + 52, PALE, 0.5, 1); }
    for (const e of [-1, 1]) rect(X + e * w - 4, F - h, 8, h, WOOD, WOODLINE, 0.9, 1.1); rect(X - w - 10, F - h - 6, w * 2 + 20, 8, WOOD, WOODLINE, 0.9, 1.1); roof(X, F - h - 6, w + Math.min(40, w * 0.36), Math.min(46, w * 0.3), top);
    poly([[X - w - 6, F], [X + w + 6, F], [X + w + 34, F + 40], [X - w - 34, F + 40]], '#18223f', PALE, 0.6, 1); for (let n = 1; n < 12; n++) seg(lerp(X - w - 6, X + w + 6, n / 12), F, lerp(X - w - 34, X + w + 34, n / 12), F + 40, PALE, 0.18, 0.6);
  };
  /** 夯土台：几级，顶边在 y */
  const dais = (x, y, w, n = 2, h = 11, d = 13) => { for (let m = n - 1; m >= 0; m--) { const q = w + m * d, t = y + m * h; rect(x - q, t, q * 2, h, '#2a2f58', PALE, 0.85, 1.1); for (let e = -q + 8; e < q; e += 11) seg(x + e, t + 2, x + e, t + h - 2, PALE, 0.22, 0.6); } };
  const table = (x, y, w, h = 14, c = WOODLINE) => { rect(x - w / 2, y - h, w, 4.5, WOOD, c, 0.95, 1.1); for (const e of [-1, 1]) seg(x + e * (w / 2 - 5), y - h + 5, x + e * (w / 2 - 5), y, c, 0.95, 2.4); };
  /** 一碗饭，碗底在 (x, y)；steam 热气有多浓 */
  const bowl = (x, y, r, now = 0, steam = 0) => { g.beginPath(); g.moveTo(x - r * 0.9, y - r); g.quadraticCurveTo(x, y - r * 2.25, x + r * 0.9, y - r); g.closePath(); fill('#b58b3c'); ink(GOLD, 1, 1); g.beginPath(); g.moveTo(x - r, y - r); g.quadraticCurveTo(x - r * 0.75, y, x - r * 0.3, y); g.lineTo(x + r * 0.3, y); g.quadraticCurveTo(x + r * 0.75, y, x + r, y - r); g.closePath(); fill('#3a5148'); ink(GOLD, 1, 1.2); if (steam > 0.02) for (const e of [-0.4, 0.35]) { const P = []; for (let q = 0; q <= 10; q++) P.push([x + e * r + Math.sin(q * 0.7 - now * 2 + e * 5) * (0.6 + q * 0.22), y - r * 1.7 - q * r * 0.34]); path(P); ink(LAMP, 0.6 * steam, 1.1); } };
  /** 祭祀用的鼎：圆腹、两只立耳、三条腿 */
  const ding = (x, y, r, a = 1) => at(x, y, 0, () => dim(a, () => { for (const e of [-1, 0, 1]) seg(e * r * 0.62, -r * 0.7, e * r * 0.72, 0, GOLD, 1, r * 0.2); for (const e of [-1, 1]) { path([[e * r * 0.88, -r * 1.7], [e * r * 0.88, -r * 2.2], [e * r * 0.5, -r * 2.2], [e * r * 0.5, -r * 1.7]]); ink(GOLD, 1, 1.4); } g.beginPath(); g.moveTo(-r * 1.1, -r * 1.7); g.lineTo(r * 1.1, -r * 1.7); g.quadraticCurveTo(r * 1.1, -r * 0.5, 0, -r * 0.5); g.quadraticCurveTo(-r * 1.1, -r * 0.5, -r * 1.1, -r * 1.7); g.closePath(); fill('#54603c'); ink(GOLD, 1, 1.4); seg(-r, -r * 1.36, r, -r * 1.36, GOLD, 0.7, 1); for (let n = -2; n <= 2; n++) { ell(n * r * 0.36, -r * 1.1, r * 0.1, r * 0.1); ink(GOLD, 0.8, 0.8); } }));
  /** 祖先的木牌（同第 5 章） */
  const tablet = (x, y, r, on = 1) => { const h = r * 3.6, w = r * 1.12; rect(x - w, y - h, w * 2, h - r * 0.6, '#5a4238', WOODLINE, 0.95, 1); rect(x - r * 1.6, y - r * 0.7, r * 3.2, r * 0.7, WOOD, WOODLINE, 0.95, 1); glow(x, y - r * 2, r * 4, r * 4, ORA, 0.5 * on); rect(x - r * 0.3, y - h + r * 0.6, r * 0.6, r * 1.9, `rgba(${ORA},${0.15 + 0.85 * on})`, ORA, 0.2 + 0.6 * on, 0.6); };
  /** 一捆谷子 */
  const sheaf = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); for (let n = -4; n <= 4; n++) { g.moveTo(n * 1.9, 0); g.quadraticCurveTo(n * 0.6, -11, n * 3.1, -25 + Math.abs(n)); } ink(RIPE, 0.95, 1.6); seg(-4, -11, 4, -11, ORA, 1, 2); });
  /** 一只大筐，粮食冒尖 */
  const grain = (x, y, z = 1, k = 0.9) => at(x, y, 0, () => { g.scale(z, z); if (k > 0.02) { g.beginPath(); g.moveTo(-21, -26); g.quadraticCurveTo(0, -26 - 38 * k, 21, -26); g.closePath(); fill('#8a6a2c'); ink(GOLD, 1, 1.3); } path([[-24, -27], [24, -27], [18, 0], [-18, 0]]); g.closePath(); fill('#2e2c3c'); ink(WOODLINE, 1, 1.4); for (let r = 0; r < 4; r++) for (let n = 0; n < 7; n++) { const w = 23 - r * 1.6, q = -w + (n * 2 * w) / 7, y0 = -23 + r * 6 + ((n + r) % 2) * 3; seg(q + 1, y0, q + (2 * w) / 7 - 1, y0, WOODLINE, 0.6, 1.2); } });
  /** 地里一行行的谷子 [x, y, 大小] */
  const millet = (list, now, { h = 30, c = RIPE, ear = 1 } = {}) => { if (h <= 1) return; const tops = []; g.beginPath(); for (const [x, y, k] of list) { const H = h * k, w = Math.sin(now * 1.1 + x * 0.05) * 1.6 * k; g.moveTo(x, y); g.quadraticCurveTo(x, y - H * 0.8, x + w, y - H); for (const [q, e] of [[0.32, -1], [0.5, 1], [0.68, -1]]) { g.moveTo(x + w * q, y - H * q); g.quadraticCurveTo(x + e * H * 0.16, y - H * (q + 0.16), x + e * H * 0.27, y - H * (q - 0.03)); } tops.push([x + w, y - H, k]); } ink(c, 0.85, 1.1); if (ear > 0.03) { g.beginPath(); for (const [x, y, k] of tops) { const q = ear * h * 0.24 * k; g.moveTo(x, y); g.quadraticCurveTo(x + q * 0.6, y - q * 0.55, x + q * 1.05, y + q * 0.7); } ink(RIPE, 0.95, 3.2); } };
  /** 织机（同第 5 章），底边中点在 (x, y) */
  const loom = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { seg(e * 24, 0, e * 24, -62, WOODLINE, 1, 3); seg(e * 24, -30, e * 34, 0, WOODLINE, 0.9, 2); } for (let n = -9; n <= 9; n++) seg(n * 2.2, -58, n * 2.2, -24, LAMP, 0.55, 0.6); g.beginPath(); g.rect(-20, -26, 40, 18); fill('#6d4a52'); ink('255,190,170', 0.95, 1); for (let n = 0; n < 5; n++) { path([[-20 + n * 8, -13], [-16 + n * 8, -20], [-12 + n * 8, -13]]); ink('255,190,170', 0.8, 0.8); } for (const [q, w] of [[-60, 3.6], [-40, 2], [-7, 3.6]]) seg(-29, q, 29, q, WOODLINE, 1, w); });
  /** 土灶：灶口有火，上面一口锅 */
  const stove = (x, y, now, k = 1) => at(x, y, 0, () => { g.scale(k, k); poly([[-26, 0], [-23, -26], [23, -26], [26, 0]], '#4a3a38', WOODLINE, 0.95, 1.3); g.beginPath(); g.moveTo(-9, 0); g.lineTo(-9, -8); g.arc(0, -8, 9, Math.PI, TAU); g.lineTo(9, 0); g.closePath(); fill('#1a0f12'); ink(ORA, 0.9, 1.1); for (const [q, h] of [[-4, 8], [0, 12], [4, 9]]) { const H = h + Math.sin(now * 8 + q) * 1.6; g.beginPath(); g.moveTo(q - 3, 0); g.quadraticCurveTo(q - 2, -H * 0.6, q, -H); g.quadraticCurveTo(q + 2, -H * 0.6, q + 3, 0); fill(`rgba(${ORA},0.95)`); } ell(0, -27, 17, 5); fill('#2c3a44'); ink(PALE, 0.95, 1.2); });
  /** 一支长矛：木柄、铜矛头、红缨。(x, y) 是柄底 */
  const spear = (x, y, rot, k = 1, c = PALE, a = 1) => at(x, y, rot, () => { g.scale(k, k); seg(0, 0, 0, -58, WOODLINE, 0.95 * a, 2.4); path([[0, -80], [5.5, -68], [2.5, -57], [-2.5, -57], [-5.5, -68]]); g.closePath(); fill('#56657f'); ink(c, a, 1.4); seg(0, -77, 0, -58, c, 0.7 * a, 0.8); for (let n = -2; n <= 2; n++) seg(0, -56, n * 2.6, -46, RED, a, 1.4); });
  /** 有土墙的一座城：墙、方门、屋顶。门口在原点 */
  const town = (x, y, k, lit = 1, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => { glow(0, -24, 110, 60, GOLD, 0.4 * lit); for (const [q, w, h] of [[-54, 17, 34], [54, 18, 36], [-26, 16, 40], [28, 15, 42]]) { rect(q - w * 0.7, -h, w * 1.4, h, '#1a2544', PALE, 0.7, 0.9); for (const e of [-0.4, 0.4]) { g.beginPath(); g.rect(q + e * w - 2, -h + 5, 4, 5); fill(`rgba(255,214,136,${0.1 + 0.8 * lit})`); } roof(q, -h, w, 11, PALE); } rect(-82, -22, 164, 22, '#2b2b40', WOODLINE, 0.95, 1.2); for (let q = -16; q < 0; q += 5) seg(-81, q, 81, q, WOODLINE, 0.25, 0.5); rect(-15, -40, 30, 18, '#202c50', PALE, 0.85, 1); roof(0, -39, 23, 12); rect(-7, -16, 14, 16, `rgba(255,214,136,${0.12 + 0.75 * lit})`, WOODLINE, 0.95, 1.2); }); });
  /** 一辆两轮的小车，头朝 dir */
  const cart = (x, y, k, now, dir = 1, run = 1) => at(x, y, 0, () => { g.scale(k * dir, k); seg(12, -13, 34, -9, WOODLINE, 0.95, 2); poly([[-17, -13], [15, -13], [15, -25], [-17, -25]], WOOD, WOODLINE, 0.95, 1.2); seg(-13, -25, -13, -42, WOODLINE, 0.9, 1.4); seg(11, -25, 11, -42, WOODLINE, 0.9, 1.4); g.beginPath(); g.moveTo(-21, -41); g.quadraticCurveTo(-1, -53, 19, -41); g.closePath(); fill(WALL); ink(GOLD, 0.95, 1.2); ring(-1, -10, 10, GOLD, 1, 2); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + now * 1.4 * run; seg(-1, -10, -1 + Math.cos(t) * 9, -10 + Math.sin(t) * 9, GOLD, 0.8, 0.9); } ell(-1, -10, 2, 2); fill(`rgba(${GOLD},1)`); });
  const steps = (x0, x1, y, k = 1, c = GOLD, a = 0.95) => { const d = Math.sign(x1 - x0) || 1; for (let q = 0, n = 0; q < Math.abs(x1 - x0); q += 9 * k, n++) { ell(x0 + d * q, y + (n % 2 ? 2.6 : -2.6) * k, 3.1 * k, 1.5 * k); fill(`rgba(${c},${a})`); } };
  /** 一卷摊开的竹简，写着墨记。k 摊开多少 */
  const slips = (x, y, n, w, h, k = 1) => { const open = Math.max(1, Math.round(n * k)), X = x - (open * w) / 2; for (let m = 0; m < open; m++) { rect(X + m * w, y, w - 1, h, '#8a744e', '244,220,170', 0.95, 0.9); for (let q = 0; q < 5; q++) { const t = y + h * (0.16 + q * 0.15); seg(X + m * w + w * 0.3, t, X + m * w + w * (0.52 + 0.16 * RND[(m * 5 + q) % 800]), t + (RND[(m * 7 + q) % 800] - 0.5) * 2, INK, 0.95, 1.8); } } for (const q of [0.1, 0.9]) seg(X - 1, y + h * q, X + open * w, y + h * q, RED, 0.8, 1.2); };
  const sun = (x, y, r, now, a = 1) => { glow(x, y, r * 6, r * 6, GOLD, 0.6 * a); light(x, y, r, GOLD, a); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.1; seg(x + Math.cos(t) * r * 1.6, y + Math.sin(t) * r * 1.6, x + Math.cos(t) * r * 2.3, y + Math.sin(t) * r * 2.3, GOLD, 0.9 * a, 1.4); } };
  /** 一床叠好的被子或一匹布 */
  const cloth = (x, y, w, c = '255,190,170') => { for (let n = 0; n < 3; n++) { g.beginPath(); g.roundRect(x - w / 2, y - 4.5 * (n + 1), w, 4.5, 2); fill('#6d4a52'); ink(c, 0.95, 1); } };
  return { ...P0, rect, poly, plain, land, elders, flow, care, dome, low, gone, roof, lamp, room, dais, table, bowl, ding, tablet, sheaf, grain, millet, loom, stove, spear, town, cart, steps, slips, sun, cloth };
};

export const BEATS = [
  { at: '用孝来治理天下', set: 'rule', dur: 7.5, p: {} },
  { at: '连小国派来的臣子', set: 'guest', dur: 8, p: {} },
  { at: '更何况公、侯、伯、子、男', set: 'lords', dur: 7, p: {} },
  { at: '他得到各国的欢心', set: 'hearts', dur: 8, p: {} },
  { at: '他已经去世的父王和祖先', set: 'temple', dur: 8, p: {} },
  { at: '没有丈夫的老妇人', set: 'alone', dur: 8, p: {} },
  { at: '士和一般百姓呢', set: 'street', dur: 8, p: {} },
  { at: '他得到百姓的欢心', set: 'grains', dur: 8, p: {} },
  { at: '连男女仆人都不敢亏待', set: 'servants', dur: 8, p: {} },
  { at: '更何况妻子和儿女呢', set: 'family', dur: 7, p: {} },
  { at: '他得到全家上下的欢心', set: 'serve', dur: 8, p: {} },
  { at: '能安心享受儿女的奉养', set: 'rest', dur: 7, p: {} },
  { at: '他们的灵魂能享用儿女的祭品', set: 'rest', dur: 8, p: { gone: 1 } },
  { at: '因此天下太平', set: 'calm', dur: 8, p: {} },
  { at: '用孝治理天下，就是这样', set: 'three', dur: 8, p: {} },
  { at: '四方各国都顺从他', set: 'four', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.rest = { gone: 0 };
const FIELD = (() => { const r = seeded(821), out = []; for (const [y, k, gap] of [[196, 0.7, 14], [216, 0.85, 17], [240, 1, 20]]) for (let x = L; x < R; x += gap) out.push([x + r() * gap * 0.5, y + (r() - 0.5) * 3, k * (0.88 + r() * 0.24)]); return out; })();

const sets = (K) => {
  const { g, clouds, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K, T = tools(K);
  const { glow, ground, dim, bez, part, tree, hut, hall, mat, rect, poly, plain, land, who, elders, flow, care, dome, low, gone, lamp, room, dais, table, bowl, ding, tablet, sheaf, grain, millet, loom, stove, spear, town, cart, steps, cloth } = T;
  const king = (x, y, r, now, gold = 0.8) => who(x, y, r, now, { c: KING, gold });

  return {
    rule({ s, now }) {
      const F = 214, k = ramp(s, 0.4, 2.6), out = ramp(s, 2.4, 6.6); sky(1); hills(F - 8, L, R, 1); ground(F);
      // 他先在家里侍奉自己的父母；这份心从屋里出去，照到远近的人家
      const near = [[24, 0.9], [376, 0.9], ...[-60, -146, -232, -318, 460, 546, 632, 718].map((x) => [x, 0.9])];
      for (const [x, z] of near) { const q = ramp(out * 1.5 - Math.abs(x - 200) * 0.001, 0, 0.6); flow(bez(x < 200 ? 118 : 282, F - 6, (x + 200) / 2, F - 74 - Math.abs(x - 200) * 0.05, x, F - 32, 24), q, now, 0.85, 1.4); hut(x, F + 6, z, q); light(x - 9, F + 18, 4.4, LAMP, 0.45 + 0.55 * q); elders(x + 12, F + 18, 4, 0.45 + 0.55 * q); }
      room(now, { X: 200, F, w: 92, h: 104, warm: 0.35, win: false }); glow(200, F - 30, 110, 60, GOLD, 0.45 * k); dais(230, F - 16, 34, 1, 16); mat(230, F - 20, 25); elders(230, F - 32, 8.4); care(162, F + 4, 230, F - 32, k, now, 34, 4, 1, 1.7); mat(160, F + 17, 17); king(160, F + 4, 8.4, now, k);
    },

    guest({ s, now }) {
      const F = 196, go = ramp(s, 0, 3), down = ramp(s, 1.6, 4.2), k = ramp(s, 4, 6); sky(1); hills(F - 10, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now); for (const [x, z] of [[126, 0.8], [98, 0.55]]) tree(x, F + 2, z, now);
      // 一座小小的城，派来一辆小车；大宫殿里的君王走下台阶，到路上来接
      town(38, F + 2, 0.4, 0.8); hall(310, F + 4, 1.2); poly([[L, 218], [R, 218], [R, 244], [L, 244]], '#26325a', PALE, 0.6, 1); glow(196, 226, 110, 44, GOLD, 0.5 * k);
      const x = lerp(48, 150, go); cart(x - 34, 236, 0.75, now, 1, go < 0.98 ? 1 : 0); if (go > 0.9) mat(x + 14, 237, 16); who(x + 14, 226, 4.8, now, { c: MIN, gold: 0.4 * k }); const kx = lerp(310, 218, down), ky = lerp(F - 28, 228, down); steps(302, kx + 14, 238, 0.9, KING, 0.8 * down); king(kx, ky, 8, now, k); dome(x + 14, 226, k, 17); low(kx, 241, k, 19);
    },

    lords({ s, now }) {
      const F = 196; sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now); room(now, { F, h: 128, win: false, warm: 0.2 }); glow(200, F - 40, 120, 60, KING, 0.3); dais(200, F - 28, 34, 2, 14); mat(200, F - 32, 22); king(200, F - 46, 8, now);
      // 五等诸侯，一人一张席子、一件玉：三片尖顶的玉圭，两块圆玉璧，一等比一等小
      [[56, 206], [122, 226], [200, 234], [278, 226], [344, 206]].forEach(([x, y], n) => { const q = ramp(s, 0.6 + n * 0.8, 1.8 + n * 0.8), z = 1.15 - n * 0.09; mat(x, y + 12, 19); who(x, y, 8.4 - n * 0.42, now, { c: LORD, a: 0.5 + 0.5 * q, gold: q }); dome(x, y - 2, q, 17); const Y = y - 34 - 6 * q; dim(0.3 + 0.7 * q, () => { if (n < 3) poly([[x - 5 * z, Y + 10 * z], [x - 5 * z, Y - 7 * z], [x, Y - 14 * z], [x + 5 * z, Y - 7 * z], [x + 5 * z, Y + 10 * z]], '#4d7a68', JADE, 1, 1.4); else { ring(x, Y, 9 * z, JADE, 1, 5); ring(x, Y, 12 * z, JADE, 1, 1); } }); });
    },

    hearts({ s, now }) {
      const H = 92, X = 200, Y = 190; sky(1); hills(H, L, R, 1); plain(H);
      const C = [[68, 122, 0.34], [200, 112, 0.32], [332, 122, 0.34], [28, 172, 0.42], [372, 172, 0.42], [72, 240, 0.5], [328, 240, 0.5], ...[-1, 1].flatMap((e) => [[200 + e * 250, 124, 0.36], [200 + e * 282, 196, 0.46], [200 + e * 380, 140, 0.4], [200 + e * 400, 234, 0.52], [200 + e * 500, 170, 0.44], [200 + e * 560, 226, 0.5]])];
      // 远近各国，一座城一座城亮起来，心意都往他这里来
      glow(X, Y, 150, 90, GOLD, 0.5 * ramp(s, 3, 7)); C.forEach(([x, y, z], n) => { const q = ramp(s, 0.4 + (n % 7) * 0.55, 2.6 + (n % 7) * 0.55), y0 = y - 20 * z; for (let m = 0; m < 2; m++) flow(bez(x, y0, (x + X) / 2, Math.min(y, Y) - 22 - m * 16 - Math.abs(x - X) * 0.06, X + (x < X ? -6 : x > X ? 6 : 0), Y - 8, 24), q, now, 0.9 - m * 0.3, 1.5); town(x, y, z, 0.1 + 0.9 * q); light(x, y + 5, 3.6, LORD, 0.5 + 0.5 * q); });
      dais(X, Y + 12, 30, 2, 10); king(X, Y, 8.6, now, ramp(s, 2, 6)); ring(X, Y, 27, GOLD, ramp(s, 4, 7), 1.8);
    },

    temple({ s, now }) {
      const F = 206, k = ramp(s, 0.4, 3.4), up = ramp(s, 3.4, 6); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now); room(now, { F, h: 136, win: false, warm: 0.18 + 0.2 * up });
      // 祖先的木牌和鼎。各国诸侯从两边进来，每人捧一只鼎，摆到祭桌前
      [[134, 104, 6], [167, 94, 7], [200, 90, 8], [233, 94, 7], [266, 104, 6]].forEach(([x, y, r]) => gone(x, y, r, 0.2 + 0.8 * up, now)); rect(130, 156, 140, 6, WOOD, GOLD, 0.95, 1.2); for (const x of [138, 262]) seg(x, 162, x, F, GOLD, 0.95, 2.4); [150, 175, 200, 225, 250].forEach((x) => tablet(x, 156, 6, 0.3 + 0.7 * up)); for (const x of [178, 200, 222]) for (let n = 0; n < 7; n++) { const t = (now * 0.2 + n / 7 + x * 0.01) % 1; ell(x + Math.sin(t * 9 + x) * 3, 128 - t * 30, 1.6, 1.6); fill(`rgba(${GOLD},${up * 0.8 * Math.sin(Math.PI * t)})`); }
      for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const x = 200 + e * (lerp(150, 34, k) + n * 46), y = 222 + (n % 2) * 9; ding(x, y - 14, 7, 1); who(x + e * 14, y + 3, 5.4, now, { c: LORD, gold: 0.3 + 0.7 * up }); }
      for (const e of [-1, 1]) for (let n = 0; n < 9; n++) who(200 + e * (232 + n * 42 + (1 - k) * 60), 232 + (n % 2) * 12, 5, now, { c: LORD, gold: 0.4 }); mat(200, 251, 18); king(200, 240, 7.6, now, 0.5 + 0.5 * up);
    },

    alone({ s, now }) {
      const F = 208, a = ramp(s, 0.4, 3), b = ramp(s, 3, 5.6), Q = [a, b]; land(F - 22, SIDE, now);
      // 两间小屋，各住一个孤单的老人，身边的席子是空的；诸侯端着热饭，一家一家送去
      for (const [x, z] of [[-110, 1.1], [-216, 0.9], [-330, 1.1], [510, 1.1], [616, 0.9], [730, 1.1]]) hut(x, F, z, 0.5);
      [96, 304].forEach((X, n) => { const q = Q[n], e = n ? 1 : -1; room(now, { X, F, w: 62, h: 66, warm: 0.5 * q, win: false, top: WOODLINE }); mat(X + e * 28, F + 6, 18, PALE); mat(X - e * 14, F + 6, 18); g.setLineDash?.([3, 4]); ring(X + e * 28, F - 7, 8, PALE, 0.9, 1.2); g.setLineDash?.([]); light(X - e * 14, F - 7, 7, LAMP, 0.35 + 0.65 * q); glow(X - e * 14, F - 7, 44, 34, GOLD, 0.6 * q); dome(X - e * 14, F - 7, q, 15); });
      const x = b > 0.02 ? lerp(120, 280, b) : lerp(200, 120, a), y = 246 - 8 * Math.sin(Math.PI * (b > 0.02 ? 0 : a)); if (b > 0.05) steps(140, x - 16, 252, 0.9); who(x, 238, 7.6, now, { c: LORD, gold: 0.8 }); const w = (n) => ramp(s, n ? 4.6 : 2, n ? 6 : 3.4); for (const n of [0, 1]) { const q = w(n), from = n ? 280 : 120, to = n ? 304 - 14 + 24 : 96 + 14 - 24; if (n && b < 0.9) { bowl(x + 13, 232, 5, now, 1); continue; } if (!n && a < 0.9) { bowl(x - 13, 232, 6.5, now, 1); continue; } bowl(lerp(from, to, q), lerp(232, F + 8, q), 7, now, 1); } void y;
    },

    street({ s, now }) {
      const F = 178, go = cl((s - 0.3) / 6.8), x = lerp(-20, 392, go); sky(1); hills(F - 6, L, R, 1); ground(F); for (let n = 0; n < 15; n++) hut(L + 40 + n * 84, F + 4, 1.05, 0.6); poly([[L, 206], [R, 206], [R, 226], [L, 226]], '#26325a', PALE, 0.6, 1);
      // 他在街上走过，对两边的士和百姓，个个都敬
      const P = []; for (let n = 0; n < 24; n++) { P.push([L + 30 + n * 54, 196, n % 3 === 1 ? SHI : LAMP]); P.push([L + 56 + n * 54, 243, n % 4 === 2 ? SHI : LAMP]); } for (const [X, y, c] of P) { const q = cl((x + 14 - X) / 40); who(X, y, 5.6, now, { c, a: 0.55 + 0.45 * q, gold: q }); dome(X, y - 1, q, 13, 0.95, 2); } steps(Math.max(L, x - 260), x - 16, 218, 0.9, LORD, 0.7); glow(x, 215, 60, 40, LORD, 0.5); who(x, 215, 8.4, now, { c: LORD, gold: 1 });
    },

    grains({ s, now }) {
      const F = 176, go = cl(s / 6.4), up = ramp(s, 4, 7); sky(1); hills(F - 6, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now); for (const x of [34, 366]) tree(x, F + 4, 1.5, now);
      // 诸侯家的庙，门前一条路；百姓背着自己种的谷子来，堆在庙前
      hall(200, F + 6, 1.15); glow(200, F - 40, 70, 36, ORA, 0.35 + 0.35 * up); [178, 200, 222].forEach((x) => tablet(x, F - 18, 6, 0.4 + 0.6 * up)); [[176, 60, 7], [200, 50, 8], [224, 60, 7]].forEach(([x, y, r]) => gone(x, y, r, 0.15 + 0.85 * up, now)); 
      for (let n = 0; n < 5; n++) if (go > 0.3 + n * 0.12) grain(128 + n * 36, F + 24, 0.7, 0.9); who(200, F + 40, 7.4, now, { c: LORD, gold: 0.5 + 0.5 * up }); mat(200, F + 52, 17);
      for (const e of [-1, 1]) for (let n = 0; n < 14; n++) { const x = 200 + e * (44 + n * 40 + (1 - go) * 120), y = 226 + (n % 2) * 20; sheaf(x + e * 3, y - 4, 0.75); who(x, y + 4, 5, now, { gold: 0.4 + 0.6 * go }); if (n > 1) steps(x + e * 13, x + e * 30, y + 9, 0.7, GOLD, 0.6); }
    },

    servants({ s, now }) {
      const F = 210, a = ramp(s, 1, 3), b = ramp(s, 3, 5), c = ramp(s, 5, 6.8); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now); room(now, { F, warm: 0.32 });
      // 灶边、织机边、水罐边，干活的仆人；当家的把饭和衣料先送到他们手里
      stove(76, F, now, 1.05); loom(328, F, 0.98); K.jar(258, F, 34, 0.95); K.jar(280, F + 4, 28, 0.95); const Q = [[118, F + 2, a], [262, F + 24, b], [146, F + 32, c]]; glow(200, F + 10, 120, 40, GOLD, 0.35 * c);
      Q.forEach(([x, y, q], n) => { flow(bez(200, F + 2, (200 + x) / 2, F - 40, x, y - 10, 22), q, now, 0.9, 1.5); who(x, y, 6, now, { a: 0.55 + 0.45 * q, gold: q }); const X = lerp(200, x + (n === 1 ? 18 : -18), q), Y = lerp(F - 10, y + 6, q) - Math.sin(Math.PI * q) * 24; if (n === 1) cloth(X, Y, 18); else bowl(X, Y, 7, now, 1); }); who(200, F + 4, 8.4, now, { c: MIN, gold: 0.9 });
    },

    family({ s, now }) {
      const F = 200, k = ramp(s, 0.6, 5); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now); room(now, { F, warm: 0.45, h: 134 }); lamp(46, F, now, 1); lamp(354, F, now, 1);
      // 一家人围着矮桌：当家的、妻子和三个孩子
      glow(200, 214, 150, 60, GOLD, 0.45 * k); const P = [[266, 196, 7.2], [132, 238, 4.6], [200, 250, 4.2], [262, 240, 4.8]]; mat(130, 208, 20); mat(268, 208, 20); table(200, 228, 88, 16); for (const [x, n] of [[172, 0], [191, 1], [210, 2], [229, 3]]) bowl(x, 212, 6.5, now + n, 1);
      P.forEach(([x, y, r], n) => { const q = ramp(k * 1.5 - n * 0.16, 0, 0.7); care(132, 194, x, y, q, now, n ? 30 : 26, 2, 1, 1.5); who(x, y, r, now, { a: 0.6 + 0.4 * q, gold: q }); }); who(130, 196, 8.2, now, { c: MIN, gold: 0.9 });
    },

    serve({ s, now }) {
      const F = 206; sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now); room(now, { F, warm: 0.4, h: 140, win: false }); const all = ramp(s, 4.6, 7); glow(200, 150, 130, 70, GOLD, 0.25 + 0.4 * all);
      // 父母坐在高处；当家的、妻子、孩子、仆人，一人端一样东西过来
      dais(200, F - 32, 48, 2, 16); mat(200, F - 36, 38); elders(200, F - 50, 10, 1, 3); [['bowl', 52, 214, MIN, 7.6], ['lamp', 104, 234, LAMP, 6.4], ['cloth', 166, 246, LAMP, 5], ['bowl', 234, 246, LAMP, 5], ['jar', 296, 234, LAMP, 6], ['grain', 348, 214, LAMP, 6]].forEach(([kind, x, y, c, r], n) => { const q = ramp(s, 0.3 + n * 0.6, 2.2 + n * 0.6), e = x < 200 ? -1 : 1, X = lerp(x + e * 40, x, q); flow(bez(X, y - 8, (X + 200) / 2, 128 - Math.abs(x - 200) * 0.1, 200 + e * 14, F - 56, 24), ramp(s, 1.6 + n * 0.6, 3.4 + n * 0.6), now, 0.9, 1.5); who(X, y, r, now, { c, a: 0.5 + 0.5 * q, gold: q }); const O = X - e * 21; if (kind === 'bowl') bowl(O, y + 5, 7.5, now, 1); if (kind === 'lamp') lamp(O, y + 6, now, 1, 20); if (kind === 'cloth') cloth(O, y + 7, 20); if (kind === 'jar') K.jar(O, y + 7, 24, 0.95); if (kind === 'grain') grain(O, y + 8, 0.5); });
    },

    rest({ s, now, p, B }) {
      const F = 212, G = p.gone, up = B.p.gone ? ramp(s, 2.6, 6) : 0, k = B.p.gone ? 1 : ramp(s, 0.4, 3); sky(1); hills(F - 8, L, R, 1); ground(F); moon(330, 34, 1); for (const [x, z] of [...SIDE, [22, 1.6], [378, 1.4]]) tree(x, F + 4, z, now);
      room(now, { X: 200, F, w: 122, h: 108, warm: 0.45, win: false, top: WOODLINE }); lamp(300, F, now, 1, 34);
      // 活着：两位老人安安稳稳坐在席子上，面前是热饭。去世以后：席子上换成木牌，供品的热气升上去，到那两圈光那里
      dim(1 - G, () => { mat(206, F - 6, 44); for (const e of [-1, 1]) { glow(206 + e * 18, F - 20, 46, 36, ORA, 0.55 * k); light(206 + e * 18, F - 20 + Math.sin(now * 0.9) * 0.8, 9.4, ORA, 0.6 + 0.4 * k); } });
      dim(G, () => { table(206, F - 2, 92, 26, GOLD); for (const x of [186, 226]) tablet(x, F - 28, 8, 0.4 + 0.6 * up); });
      for (const e of [-1, 1]) if (G > 0.02) { gone(e < 0 ? 186 : 228, lerp(F - 60, e < 0 ? 119 : 140, up), e < 0 ? 10 : 7.6, G * (0.3 + 0.7 * up), now); for (let n = 0; n < 9; n++) { const t = (now * 0.16 + n / 9) % 1; ell(206 + e * lerp(18, 26, t) + Math.sin(t * 8 + n) * 4, lerp(F + 4, 134, t), 1.8, 1.8); fill(`rgba(255,226,158,${up * Math.sin(Math.PI * t)})`); } }
      table(206, F + 22, 84, 14); for (const x of [182, 206, 230]) bowl(x, F + 8, 7.5, now + x, k); care(116, F + 12, 180, F + (G > 0.5 ? 0 : -18), k, now, 30, 3, 1, 1.5); who(112, F + 14, 7.6, now, { gold: k }); mat(112, F + 27, 17);
    },

    calm({ s, now }) {
      const F = 176, bad = 1 - ramp(s, 1.6, 4.8), ok = ramp(s, 3, 7); sky(lerp(0.4, 1, ok)); hills(F - 12, L, R, 1); ground(F); if (bad > 0.02) dim(1, () => clouds(bad, 260 * (1 - bad)));
      // 本来：左边旱得开裂，右边发大水，中间刀兵相向。后来都退了：地里长满谷子，家家亮灯，兵器放倒在地上
      for (let n = 0; n < 15; n++) { const x = L + 24 + n * 86; if (Math.abs(x - 200) > 50) hut(x, F + 4, 0.95, ok); }
      millet(FIELD.filter(([x]) => Math.abs(x - 200) > 66), now, { h: 28 * ok, c: GREEN, ear: ok });
      dim(bad, () => { for (let n = 0; n < 30; n++) { let x = 138 - n * 19, y = 190 + RND[n] * 10; const P = [[x, y]]; for (let m = 0; m < 5; m++) { x += (RND[n * 5 + m] - 0.5) * 26; y += 13; P.push([x, y]); } path(P); ink(ORA, 0.8, 1.4); } const W = [[232, 300], [246, 250], [252, 214]]; for (let x = 266; x <= R; x += 8) W.push([x, 186 + Math.sin(x * 0.06 + now * 2) * 4]); W.push([R, 300]); path(W); g.closePath(); fill('#24508a'); for (let q = 0; q < 5; q++) { path(W.slice(1, -1).map(([x, y]) => [x, y + 8 + q * 13])); ink(WATER, 0.7, 1.2); } });
      const f = 1 - bad, clash = Math.sin(now * 5) * 0.05 * bad; for (const e of [-1, 1]) { spear(200 + e * lerp(32, 36, f), lerp(238, 246, f), e * lerp(-0.42 + clash, -1.4, f), lerp(1, 0.95, f), bad > 0.4 ? RED : PALE); } if (bad > 0.3) for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU; seg(200 + Math.cos(t) * 8, 176 + Math.sin(t) * 8, 200 + Math.cos(t) * (15 + 4 * Math.sin(now * 9 + n)), 176 + Math.sin(t) * (15 + 4 * Math.sin(now * 9 + n)), RED, bad, 1.6); }
      if (ok > 0.05) { glow(200, 190, 120, 50, GOLD, 0.5 * ok); for (const [x, y] of [[168, 206], [232, 206], [200, 196]]) who(x, y, 6, now, { a: ok, gold: ok }); care(168, 206, 200, 196, ok, now, 14, 1); care(232, 206, 200, 196, ok, now, 14, 1); }
    },

    three({ s, now }) {
      const F = 196; sky(1); hills(F - 10, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now);
      // 天子、诸侯、大臣，三家的屋子一家比一家小，做的是同一件事：很多人一起来，供养这一家的父母
      [[78, 92, 58, KING, LORD], [214, 74, 43, LORD, LAMP], [328, 58, 34, MIN, LAMP]].forEach(([X, h, w, c, c2], n) => { const q = ramp(s, 0.4 + n * 1.5, 2.6 + n * 1.5), z = w / 58; dais(X, F - 8, w + 6, 1, 10); room(now, { X, F: F - 8, w, h, warm: 0.2 + 0.4 * q, win: false }); glow(X, F - 26, w * 1.2, 50, GOLD, 0.55 * q); elders(X, F - 22 - 10 * z, 8 * (0.5 + z * 0.5), 0.4 + 0.6 * q, 2.8); const N = 7 - n; for (let m = 0; m < N; m++) { const x = X + (m - (N - 1) / 2) * (w * 2.2 / N), y = 240 + (m % 2) * 9; flow(bez(x, y - 6, (x + X) / 2, F - 4, X + (x - X) * 0.12, F - 18, 18), q, now, 0.8, 1.2); who(x, y, 4.4, now, { c: c2, a: 0.5 + 0.5 * q, gold: q }); } who(X, F + 18, 6.8, now, { c, gold: q }); });
    },

    four({ s, now }) {
      const X = 200, Y = 168, k = ramp(s, 0.2, 2.6), go = ramp(s, 1.4, 6.6); sky(1); hills(66, L, R, 1); plain(66);
      // 从高处看：四条大路，四方的城，车和人都朝中间来
      poly([[X - 11, 72], [X + 11, 72], [X + 34, 290], [X - 34, 290]], '#26325a', PALE, 0.6, 1); poly([[L, Y - 9], [R, Y - 9], [R, Y + 13], [L, Y + 13]], '#26325a', PALE, 0.6, 1);
      town(X, 82, 0.44, k); town(36, Y + 4, 0.52, k); town(364, Y + 4, 0.52, k); for (const e of [-1, 1]) { town(X + e * 330, Y + 4, 0.55, k); town(X + e * 520, Y + 4, 0.55, k); town(X + e * 210, 112, 0.36, k); town(X + e * 262, 236, 0.6, k); town(X + e * 118, 252, 0.5, k); town(X + e * 420, 240, 0.6, k); } 
      glow(X, Y, 130, 80, GOLD, 0.6 * go); for (let n = 0; n < 4; n++) ring(X, Y, 22 + ((now * 0.12 + n / 4) % 1) * 90, GOLD, 0.6 * k * (1 - ((now * 0.12 + n / 4) % 1)), 1.3); dais(X, Y + 13, 26, 2, 8, 9); who(X, Y, 9, now, { c: KING, gold: k });
      for (const e of [-1, 1]) { for (let n = 0; n < 3; n++) { const x = X + e * (lerp(120, 48, go) + n * 26); who(x, Y + 5, 5.2, now, { c: LORD, gold: go }); } for (let n = 0; n < 6; n++) who(X + e * (190 + n * 58 - 50 * go), Y + 5, 5, now, { c: LORD, gold: go }); } for (let n = 0; n < 2; n++) { who(X, lerp(96, 118, go) + n * 18, 4.2, now, { c: LORD, gold: go }); who(X + (n ? 13 : -13), lerp(284, 222, go) + n * 14, 6, now, { c: LORD, gold: go }); }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
