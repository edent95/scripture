// 《孝经》第 6 章的画面：普通百姓顺着四季种地、看地种庄稼、小心做事、省着用，养活父母；从天子到百姓，孝都一样，没有头尾，谁都做得到。没有情节，只画经文说的事。
// 种地的百姓 = 蓝白光，外面绕着父母给的橙线，心里一点金 = 孝；父母 = 橙。五等人沿用第 5 章：天子 紫、诸侯 青、卿大夫 嫩绿、士 蓝、百姓 蓝白。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { KING, LAND, LEAF, ORA, WALL, props } from './xiaojing-kit.js';

export const BEATS = [
  { at: '这一等人是庶人', set: 'ranks', dur: 7, p: {} },
  { at: '顺着天时', set: 'seasons', dur: 8, p: {} },
  { at: '分清各种土地适合种什么', set: 'soil', dur: 8, p: {} },
  { at: '自己行事谨慎', set: 'ridge', dur: 8, p: {} },
  { at: '花用节省', set: 'store', dur: 7.5, p: {} },
  { at: '用这些来供养父母', set: 'feed', dur: 8, p: {} },
  { at: '这就是普通百姓的孝', set: 'village', dur: 7, p: {} },
  { at: '孝都是一样的', set: 'same', dur: 8, p: {} },
  { at: '没有头也没有尾', set: 'ring', dur: 8, p: {} },
  { at: '那是从来没有的事', set: 'all', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const LORD = '84,214,206', MIN = '168,232,96', SHI = '92,150,255', GREEN = '136,206,150', RIPE = '236,196,104', DRY = '150,132,112', WATER = '120,176,230', WOOD = '#4a3d3a', WOODLINE = '222,184,146', SNOW = '222,232,250';
const FIVE = [KING, LORD, MIN, SHI, LAMP];
const RND = (() => { const r = seeded(611); return Array.from({ length: 900 }, () => r()); })();
/** 一行行的庄稼 [x, y, 大小]，越近越大 */
const rows = (seed, list) => { const r = seeded(seed), out = []; for (const [y, k, gap] of list) for (let x = L; x < R; x += gap) out.push([x + r() * gap * 0.5, y + (r() - 0.5) * 3, k * (0.88 + r() * 0.24)]); return out; };
const FIELD = rows(613, [[184, 0.62, 13], [203, 0.8, 16], [226, 1, 19]]);
/** 平原上的人 [x, y, 第几等]，彼此隔开；中间留给最前面那一家 */
const CROWD = (() => { const r = seeded(617), out = []; for (let t = 0; t < 9000 && out.length < 120; t++) { const y = 142 + r() ** 1.3 * 112, x = L + r() * (R - L), k = lerp(0.45, 1, (y - 142) / 112), q = r(); if (Math.abs(x - 200) < (y > 158 ? 84 : 50)) continue; if (out.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.5) > 34 * k)) out.push([x, y, q < 0.05 ? 0 : q < 0.12 ? 1 : q < 0.22 ? 2 : q < 0.36 ? 3 : 4]); } return out.sort((a, b) => a[1] - b[1]); })();

/** 哪几个人身边画屋子：彼此离得开 */
const HOUSES = (() => { const out = []; CROWD.forEach(([x, y], n) => { if (y > 150 && out.every((m) => Math.hypot(CROWD[m][0] - x, (CROWD[m][1] - y) * 2) > 96) && Math.abs(x + 13 - 200) > 76) out.push(n); }); return new Set(out); })();
/** 站在屋子位置上的人不画，免得光点压在屋顶上 */
const HIDDEN = new Set(CROWD.flatMap(([x, y], n) => ([...HOUSES].some((m) => { if (m === n) return false; const [a, b] = CROWD[m], z = 0.8 * lerp(0.5, 1, (b - 142) / 112); return Math.abs(a + 16 * z - x) < 38 * z && y > b - 50 * z && y < b + 5; }) ? [n] : [])));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const { glow, ground, dim, bez, part, tree, hut, hall, mat } = props(K);
  const rect = (x, y, w, h, c, line = PALE, a = 0.85, lw = 1.1) => { g.beginPath(); g.rect(x, y, w, h); fill(c); if (a > 0) ink(line, a, lw); };
  const dash = (f, d = [4, 5]) => { g.setLineDash?.(d); f(); g.setLineDash?.([]); };
  /** 一个人：自己颜色的光，外面一层父母给的橙线，心里那份孝 gold 有多亮 */
  const who = (x, y, r, now, { c = LAMP, a = 1, gold = 0 } = {}) => { light(x, y, r * 1.4, c, a); if (gold > 0.01) { ell(x, y, r * 0.62, r * 0.62); fill(`rgba(255,196,72,${gold * a})`); } const N = r > 4 ? 5 : 2; for (let n = 0; n < N; n++) { ell(x, y, r * 2.2, r * (0.55 + 0.5 * (n % 3)), (n * Math.PI) / N + now * 0.12); ink(ORA, 0.85 * a, r > 4 ? 1.1 : 0.7); } };
  const elders = (x, y, r, a = 1, gap = 2.6) => { light(x - r * gap * 0.5, y, r, ORA, a); light(x + r * gap * 0.5, y + r * 0.12, r * 0.92, ORA, a); };
  const flow = (P, k, now, a = 0.9, w = 1.4, c = GOLD) => { if (k <= 0.03 || a <= 0.01) return; path(part(P, k)); ink(c, a, w); if (k > 0.95) { const u = (now * 0.25 + P[0][0] * 0.013 + P[P.length >> 1][1] * 0.02) % 1; light(...P[Math.floor((u + 1) % 1 * (P.length - 1))], 1.6, c, 0.95 * a); } };
  /** 孝：从孩子弯过去、落到父母身上的几道金线 */
  const care = (x0, y0, x1, y1, k, now, h = 26, n1 = 3, a = 1, w = 1.4) => { for (let n = 0; n < n1; n++) flow(bez(x0, y0 - 3, (x0 + x1) / 2, Math.min(y0, y1) - h * (1 + n * 0.6), x1 + (n - 1) * 4, y1 - 4, 24), k, now, a * (0.98 - n * 0.16), w); };

  // ── 庄稼：同一片的先连成一条路径，一笔画完 ──
  /** 谷子（旱地的庄稼）：杆、叶、穗。h 多高，c 颜色，droop 蔫了多少，ear 穗有多大 */
  const millet = (list, now, { h = 30, c = GREEN, ear = 1, droop = 0, a = 1 } = {}) => {
    if (h <= 1 || a <= 0.01) return; const tops = [];
    g.beginPath(); for (const [x, y, k] of list) { const H = h * k, w = Math.sin(now * 1.1 + x * 0.05) * 1.6 * k, bx = x + w + droop * 11 * k, ty = y - H * (1 - droop * 0.5); g.moveTo(x, y); g.quadraticCurveTo(x, y - H * 0.8, bx, ty); for (const [q, e] of [[0.32, -1], [0.5, 1], [0.68, -1]]) { const ly = y - H * q * (1 - droop * 0.4); g.moveTo(x + w * q, ly); g.quadraticCurveTo(x + e * H * 0.16, ly - H * 0.16 * (1 - droop * 1.6), x + e * H * 0.27, ly + H * (0.03 + droop * 0.18)); } tops.push([bx, ty, k]); } ink(c, 0.85 * a, 1.1);
    if (ear > 0.03) { g.beginPath(); for (const [x, y, k] of tops) { const q = ear * h * 0.24 * k; g.moveTo(x, y); g.quadraticCurveTo(x + q * 0.6, y - q * 0.55, x + q * 1.05, y + q * 0.7); } ink(RIPE, 0.95 * a, 3.4); }
  };
  /** 稻子（水田的庄稼）：一丛细叶 */
  const rice = (list, now, { h = 20, c = GREEN, droop = 0, a = 1 } = {}) => { if (h <= 1 || a <= 0.01) return; g.beginPath(); for (const [x, y, k] of list) for (let n = -2; n <= 2; n++) { const H = h * k * (1 - Math.abs(n) * 0.12), w = Math.sin(now * 1.2 + x * 0.05) * 1.2, tx = x + n * H * (0.17 + droop * 0.22) + w; g.moveTo(x + n * 0.8, y); g.quadraticCurveTo(x + n * H * 0.1, y - H * 0.75, tx, y - H * (1 - droop * 0.72)); } ink(c, 0.9 * a, 1.15); };
  /** 刚出土的苗：两片小叶 */
  const sprout = (list, k0) => { if (k0 <= 0.02) return; g.beginPath(); for (const [x, y, k] of list) { const H = 9 * k * k0; g.moveTo(x, y); g.lineTo(x, y - H * 0.7); g.moveTo(x - H * 0.55, y - H * 1.1); g.quadraticCurveTo(x - H * 0.1, y - H * 1.05, x, y - H * 0.7); g.quadraticCurveTo(x + H * 0.1, y - H * 1.05, x + H * 0.55, y - H * 1.1); } ink('160,232,160', 0.95, 1.3); };
  /** 捆好的谷子 */
  const sheaf = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); for (let n = -4; n <= 4; n++) { g.moveTo(n * 1.9, 0); g.quadraticCurveTo(n * 0.6, -11, n * 3.1, -25 + Math.abs(n)); } ink(RIPE, 0.95, 1.6); g.beginPath(); for (let n = -4; n <= 4; n++) { const x0 = n * 3.1, y0 = -25 + Math.abs(n); g.moveTo(x0, y0); g.lineTo(x0 + Math.sign(n || 1) * 2.4, y0 + 4.6); } ink('255,220,140', 0.95, 2.6); seg(-4, -11, 4, -11, ORA, 1, 2); });
  /** 圆的粮仓：草顶、木脚，离地存粮 */
  const barn = (x, y, k, lit = 1) => at(x, y, 0, () => { g.scale(k, k); glow(0, -22, 44, 36, GOLD, 0.45 * lit); for (const q of [-13, 0, 13]) seg(q, 0, q, -8, WOODLINE, 0.95, 2.4); rect(-18, -36, 36, 28, '#3a3340', WOODLINE, 0.95, 1.2); for (let n = 1; n < 6; n++) seg(-18 + n * 6, -35, -18 + n * 6, -9, WOODLINE, 0.35, 0.7); rect(-6, -28, 12, 13, lit > 0.05 ? `rgba(236,190,96,${0.15 + 0.8 * lit})` : '#0b1122', GOLD, 0.8, 1); path([[-26, -34], [0, -60], [26, -34]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.3); for (let n = 1; n < 9; n++) seg(0, -59, lerp(-25, 25, n / 9), -35, PALE, 0.35, 0.6); });
  /** 耒：两根齿的木锹，插在地上 */
  const spade = (x, y, k = 1, r = 0.12) => at(x, y, r, () => { g.scale(k, k); g.beginPath(); g.moveTo(0, -6); g.quadraticCurveTo(-3, -22, 2, -40); ink(WOODLINE, 1, 2.2); seg(-5, -9, 5, -9, WOODLINE, 1, 1.8); for (const e of [-3.4, 3.4]) seg(e, -9, e, 1, WOODLINE, 1, 2); });
  /** 碗，k 盛了多少 */
  const bowl = (x, y, r, k, now = 0) => { if (k > 0.02) { g.beginPath(); g.moveTo(x - r * 0.9, y - r); g.quadraticCurveTo(x, y - r * (1 + 1.25 * k), x + r * 0.9, y - r); g.closePath(); fill('#b58b3c'); ink(GOLD, 1, 1); } g.beginPath(); g.moveTo(x - r, y - r); g.quadraticCurveTo(x - r * 0.75, y, x - r * 0.3, y); g.lineTo(x + r * 0.3, y); g.quadraticCurveTo(x + r * 0.75, y, x + r, y - r); g.closePath(); fill('#3a5148'); ink(GOLD, 1, 1.2); };
  const steam = (x, y, now, a) => { for (const e of [-1, 1]) { const P = []; for (let q = 0; q < 14; q++) P.push([x + e * 3 + Math.sin(q * 0.55 - now * 2 + e) * 2, y - q * 1.7]); path(P); ink(SNOW, 0.5 * a, 0.9); } };

  return {
    ranks({ s, now }) {
      const F = 214, me = ramp(s, 3.6, 5.2), step = cl((s - 0.4) / 3.4) * 4, i = Math.min(3, Math.floor(step)), f = ease(step - i); sky(1); hills(F - 6, L, R, 1); ground(F);
      // 前面讲过的四等人在台阶上，一级比一级低；最后走到平地上的百姓
      const S = [[6, 54, 92], [54, 98, 122], [98, 140, 152], [140, 178, 182]], T = [...S.map(([a, b, y]) => [(a + b) / 2, y - 12]), [250, 226]];
      S.forEach(([x0, x1, y], n) => { rect(x0, y, x1 - x0, F + 6 - y, ['#2a2850', '#203252', '#243650', '#22325f'][n], PALE, 0.8, 1.2); for (let q = y + 9; q < F + 4; q += 9) seg(x0 + 1, q, x1 - 1, q, PALE, 0.15, 0.6); const X = T[n][0]; dim(0.75, () => (n < 3 ? hall(X, y, 0.27) : hut(X, y, 0.55, 0.3))); light(X, y - 9, 3.6, FIVE[n], 0.75); });
      for (const [x, k] of [[-50, 1.6], [-150, 1.4], [-270, 1.7], [-380, 1.4]]) tree(x, F + 4, k, now); for (const [x, k] of [[334, 0.95], [446, 1.1], [520, 1], [628, 1.1], [740, 1]]) hut(x, F + 3, k, 0.45 + 0.5 * me); hut(250, F - 2, 1.15, me);
      const plot = FIELD.filter(([x]) => x > 190 && Math.abs(x - 250) > 34).map(([x, y, k]) => [x, y + 40, k]).filter(([, y]) => y > 236); millet(plot, now, { h: 21, c: GREEN, ear: 0.9 });
      for (const x of [312, 384, 456, 560, 676, 780]) who(x, 228, 3.6, now, { a: 0.85, gold: 0.4 * me });
      if (step < 4) { const [x0, y0] = T[i], [x1, y1] = T[i + 1], x = lerp(x0, x1, f), y = lerp(y0, y1, f) - Math.sin(Math.PI * f) * 18; ring(x, y, 11, GOLD, 0.95, 1.8); }
      glow(250, 222, 90, 60, GOLD, 0.6 * me); who(250, 226, 7.2, now, { a: 0.4 + 0.6 * me, gold: 0.7 * me }); spade(278, 236, 0.75); for (let n = 0; n < 2; n++) ring(250, 226, 19 + n * 5 + (1 - me) * 16, GOLD, me * (0.95 - n * 0.5), 1.7);
    },

    seasons({ s, now }) {
      const T = [0, 1, 2, 3].map((n) => ramp(s, 0.2 + n * 1.65, 1.7 + n * 1.65)), F = 166, X = (n) => 50 + n * 100, zone = (n) => FIELD.filter(([x]) => (n ? x > n * 100 + 7 : true) && (n < 3 ? x < n * 100 + 95 : true)); sky(1); hills(F, L, R, 1); ground(F);
      // 同一片地，从左到右是春、夏、秋、冬
      const cols = ['#1c3038', '#1b3a34', '#3c3226', '#46567c']; for (let n = 0; n < 4; n++) { const x0 = n ? n * 100 : L, x1 = n < 3 ? n * 100 + 100 : R; g.globalAlpha = T[n]; rect(x0, F, x1 - x0, 68, cols[n], PALE, 0, 0); g.globalAlpha = 1; } for (const y of [190, 209, 233]) seg(L, y, R, y, PALE, 0.16, 0.7); for (const x of [100, 200, 300]) seg(x, F, x, 234, PALE, 0.55, 1.4);
      const crown = (x, k, kind, z = 1) => at(x, F + 2, 0, () => { g.scale(z, z); seg(0, 0, 0, -30, PALE, 0.9, 2.6); for (const [dx, dy] of [[-15, -48], [14, -50], [-8, -58], [6, -60], [-19, -38], [19, -39]]) { g.beginPath(); g.moveTo(0, -24); g.quadraticCurveTo(dx * 0.3, dy * 0.75, dx, dy); ink(PALE, 0.85, 1.2); } if (k <= 0.02) return; dim(k, () => {
        if (kind === 0) for (let m = 0; m < 26; m++) { const t = RND[m] * TAU, q = 5 + RND[m + 30] * 19; ell(Math.cos(t) * q, -47 + Math.sin(t) * q * 0.75, 2.1, 2.1); fill(m % 3 ? 'rgba(244,178,200,0.95)' : 'rgba(160,226,160,0.95)'); }
        if (kind === 1 || kind === 2) for (const [dx, dy, r] of [[-13, -40, 12], [13, -41, 12.5], [0, -54, 15]]) { ell(dx, dy, r, r * 0.92); fill(kind === 1 ? '#1f5144' : '#6a4426'); ink(kind === 1 ? GREEN : ORA, 0.95, 1.1); g.beginPath(); g.arc(dx, dy, r * 0.6, 0.2, 1.9); ink(kind === 1 ? GREEN : ORA, 0.5, 0.8); }
        if (kind === 3) for (const [dx, dy] of [[-15, -48], [14, -50], [-8, -58], [6, -60], [-19, -38], [19, -39]]) { g.beginPath(); g.moveTo(dx * 0.55, dy * 0.86 - 1); g.lineTo(dx, dy - 1.5); ink(SNOW, 1, 2.6); } }); });
      [[26, 0], [-90, 0], [-230, 0], [-360, 0], [128, 1], [226, 2], [322, 3], [462, 3], [600, 3], [740, 3]].forEach(([x, n]) => crown(x, T[n], n, x < 0 || x > 400 ? 1.15 : 0.95));
      { const k = T[1]; glow(166, 62, 60, 60, GOLD, 0.7 * k); light(166, 62, 10, GOLD, k); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.1; seg(166 + Math.cos(t) * 17, 62 + Math.sin(t) * 17, 166 + Math.cos(t) * 24, 62 + Math.sin(t) * 24, GOLD, 0.9 * k, 1.4); } }
      sprout(zone(0), T[0]); millet(zone(1), now, { h: 32 * T[1], ear: 0 }); { const cut = zone(2).filter(([x, y]) => x < 246 || y < 195); millet(cut, now, { h: 32 * T[2], c: RIPE, ear: 1.1 }); for (const [x, y, k] of [[262, 212, 0.7], [284, 210, 0.75], [274, 232, 0.95]]) if (T[2] > 0.3) sheaf(x, y, k * T[2]); }
      if (T[3] > 0.01) { for (const [x, y, k] of zone(3)) { ell(x, y, 11 * k, 3 * k); fill(`rgba(${SNOW},${0.8 * T[3]})`); } dim(0.25 + 0.75 * T[3], () => { barn(366, 210, 1.05, T[3]); for (const x of [528, 676]) barn(x, 210, 1.05, T[3]); }); g.globalAlpha = T[3]; for (const x of [366, 528, 676]) { path([[x - 20, 210 - 43], [x, 210 - 64], [x + 20, 210 - 43]]); ink(SNOW, 0.95, 4); } g.globalAlpha = 1; for (let n = 0; n < 60; n++) { const y = (RND[n] * 160 + now * 9) % 150, x = 306 + RND[n + 100] * 510 + Math.sin(now + n) * 3; ell(x, 30 + y, 1.2, 1.2); fill(`rgba(${SNOW},${0.75 * T[3]})`); } }
      const k = cl((s - 0.2) / 6.2), x = lerp(28, 338, k), y = 249; seg(L, y + 8, R, y + 8, PALE, 0.35, 1); for (let n = 0; n < 32; n++) { const q = 28 + n * 10; if (q < x - 12) { ell(q, y + 5, 1.5, 1.2); fill(`rgba(${GOLD},0.9)`); } } who(x, y, 6.4, now, { gold: 0.6 });
    },

    soil({ s, now }) {
      const bad = 1 - ramp(s, 2.4, 3.8), good = ramp(s, 4.2, 6.6), sag = ramp(s, 0.3, 1.8), go = cl((s - 2.6) / 2.4); sky(1); hills(150, L, R, 0.9);
      // 高处干、低处湿：左边的高地，中间的坡，右边的水田
      const top = [[L, 128], [120, 128], [132, 134], [138, 176], [262, 176], [272, 184], [276, 214], [R, 214]]; path([...top, [R, 700], [L, 700]]); g.closePath(); fill('#241f33'); path(top); ink(WOODLINE, 0.85, 1.6);
      for (let n = 0; n < 110; n++) { const x = L + RND[n] * 555, y = 136 + RND[n + 120] * 120; if (x > 132 && y < 186) continue; ell(x, y, 1.6 + RND[n + 300] * 2, 1.2 + RND[n + 300]); ink(WOODLINE, 0.35, 0.8); } for (let n = 0; n < 14; n++) { const x = L + 16 + n * 39; path([[x, 130], [x + 4, 138], [x + 1, 145], [x + 6, 153]]); ink(WOODLINE, 0.45, 0.9); }
      g.fillStyle = '#1d3d66'; g.fillRect(276, 220, R - 276, 26); for (let n = 0; n < 3; n++) { const P = []; for (let x = 277; x <= R; x += 7) P.push([x, 220 + n * 8 + Math.sin(x * 0.11 + now * 1.3 + n * 2) * 1.1]); path(P); ink(WATER, 0.9 - n * 0.25, n ? 0.8 : 1.5); } path([[276, 246], [R, 246]]); ink(WOODLINE, 0.5, 1); for (let n = 0; n < 60; n++) { const x = 282 + RND[n + 400] * 530, y = 249 + RND[n + 460] * 9; ell(x, y, 1, 2); fill(`rgba(${WATER},0.6)`); }
      const hi = [], lo = []; for (let n = 0; n < 24; n++) { hi.push([-412 + n * 22.6, 128, 1 + RND[n] * 0.15]); lo.push([290 + n * 22.6, 226, 1 + RND[n + 40] * 0.15]); }
      // 种反了：稻子在旱地上蔫了，谷子在水里倒了；换过来，两边都长得好
      rice(hi, now, { h: 24 * bad, c: DRY, droop: 0.35 + 0.65 * sag }); millet(lo, now, { h: 36 * bad, c: DRY, ear: 0, droop: 0.25 + 0.75 * sag });
      if (go > 0 && go < 1) for (let n = 0; n < 9; n++) { const t = ease(go * 1.5 - n * 0.055); if (t <= 0 || t >= 1) continue; for (const e of [0, 1]) { const a = 24 + n * 11, b = 296 + n * 11, x = lerp(a, b, e ? 1 - t : t), y = lerp(118, 206, e ? 1 - t : t) - Math.sin(Math.PI * t) * (e ? 78 : 48); light(x, y, 2.8, e ? RIPE : GREEN, 0.95); } }
      glow(60, 108, 130, 50, GOLD, 0.35 * good); glow(340, 204, 130, 50, GOLD, 0.35 * good); millet(hi, now, { h: 44 * good, c: GREEN, ear: 1.1 * good }); rice(lo, now, { h: 32 * good }); for (const [x, k] of [[158, 1], [246, 1.05]]) tree(x, 178, k, now);
      who(202, 162, 6.8, now, { gold: 0.3 + 0.6 * good }); spade(224, 176, 0.8);
    },

    ridge({ s, now }) {
      const H = 138, C = (y) => 200 + Math.sin((y - H) * 0.036 + 0.5) * lerp(8, 50, (y - H) / 120), W = (y) => lerp(3, 32, (y - H) / 120); sky(1); hills(H, L, R, 1); g.fillStyle = '#152a4c'; g.fillRect(L, H, R - L, 500); seg(L, H, R, H, PALE, 0.7, 1);
      for (let n = 0; n < 46; n++) { const y = H + 5 + RND[n] ** 1.4 * 125, x = L + RND[n + 60] * (R - L), w = lerp(6, 24, (y - H) / 125); seg(x - w, y, x + w, y, WATER, 0.28, 0.8); }
      for (const [x, k] of [[60, 0.7], [84, 0.55], [338, 0.7], [-120, 0.8], [-300, 0.7], [520, 0.8], [700, 0.7]]) tree(x, H + 1, k, now); hut(122, H + 2, 0.5, 0.9);
      // 窄窄的田埂，两边水里都是刚插下的苗
      const lines = [149, 163, 181, 203, 230, 262]; for (const y of lines) { const k = lerp(0.4, 1.25, (y - H) / 124), gap = 25 * k, P = []; for (let m = 0; m < 60; m++) for (const e of [-1, 1]) { const x = C(y) + e * (W(y) + 9 * k + m * gap + (RND[m] - 0.5) * 3); if (x > L && x < R) P.push([x, y, k]); } rice(P, now, { h: 20 }); }
      const A = [], B = []; for (let y = H; y <= 300; y += 4) { A.push([C(y) - W(y), y]); B.push([C(y) + W(y), y]); } path([...A, ...B.reverse()]); g.closePath(); fill('#4a3c3e'); path(A); ink(WOODLINE, 0.95, 1.3); path(B); ink(WOODLINE, 0.95, 1.3);
      // 田埂上有几处塌了的水坑，他看清楚，一处一处绕过去
      const HOLES = [[0.2, 0.42], [0.52, -0.42], [0.82, 0.42]], Y = (t) => lerp(256, 172, t), off = (t) => HOLES.reduce((q, [h, e]) => q - Math.sign(e) * 0.62 * Math.exp(-(((t - h) / 0.12) ** 2)), 0), k = cl((s - 0.2) / 6.8), pos = (t) => [C(Y(t)) + off(t) * W(Y(t)), Y(t)];
      for (const [t, e] of HOLES) { const y = Y(t), w = W(y), x = C(y) + e * w; ell(x, y, w * 0.42, w * 0.2); fill('#0c1c3a'); ink(WATER, 1, 1.4); seg(x - w * 0.2, y, x + w * 0.16, y, WATER, 0.8, 1); }
      for (let n = 0; n < 26; n++) { const t = n / 26; if (t > k - 0.06) break; const [x, y] = pos(t); ell(x + (n % 2 ? 2 : -2), y + 5, 1.9, 1.3); fill(`rgba(${GOLD},0.95)`); }
      const [x, y] = pos(k), z = lerp(1, 0.72, k); glow(x, y - 7, 46, 38, GOLD, 0.5); who(x, y - 7, 6.6 * z, now, { gold: 0.75 }); ell(x, y + 5, 12 * z, 3.4 * z); ink(GOLD, 0.95, 1.5);
    },

    store({ s, now }) {
      const F = 226, a = ramp(s, 0.4, 2.8), shut = ramp(s, 3.4, 5.4), done = ramp(s, 5, 6.8); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, k] of [[-44, 1.6], [-150, 1.4], [-280, 1.7], [446, 1.6], [560, 1.4], [690, 1.7]]) tree(x, F + 4, k, now); for (const x of [-214, 620]) hut(x, F + 4, 1.1, 0.6);
      // 家里：土墙、草顶
      rect(34, 104, 332, F - 104, '#1b2340', PALE, 0.6, 1); for (let y = 116; y < F; y += 12) seg(36, y, 364, y, PALE, 0.07, 0.6); glow(130, 180, 150, 80, GOLD, 0.3); path([[4, 108], [66, 46], [334, 46], [396, 108]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let n = 1; n < 40; n++) seg(lerp(66, 334, n / 40), 47, lerp(6, 394, n / 40), 107, PALE, 0.28, 0.6);
      rect(318, 126, 30, 26, '#0b1226', PALE, 0.7, 1); for (let n = 1; n < 4; n++) seg(318 + n * 7.5, 126, 318 + n * 7.5, 152, PALE, 0.5, 1);
      // 剖开看的三口大缸，粮食都满着；只从一口里取一小碗，虚线是原来的高度
      [70, 134, 198].forEach((x, n) => { const y = F + 6, H = 78, lvl = n === 2 ? lerp(0.86, 0.72, a) : 0.86, q = (h) => 27 * (0.62 + 0.42 * Math.sin(Math.PI * (0.16 + 0.68 * h))), side = (e) => Array.from({ length: 15 }, (_, m) => [x + e * q(m / 14), y - H * (m / 14)]), body = [...side(-1), ...side(1).reverse()];
        path(body); g.closePath(); fill('#0f1730'); g.save(); path(body); g.closePath(); g.clip(); rect(x - 40, y - H * lvl, 80, H, '#94712f', GOLD, 1, 1.4); for (let m = 0; m < 110; m++) { ell(x + (RND[m + n * 90] - 0.5) * 60, y - H * lvl * RND[m + 200 + n * 90] + 2, 1.5, 1.1); fill('rgba(255,226,158,0.8)'); } g.restore(); path(body); g.closePath(); ink(WOODLINE, 1, 2.4);
        if (n === 2) dash(() => seg(x - 22, y - H * 0.86, x + 22, y - H * 0.86, LAMP, 0.95 * a, 1.2), [3, 3]);
        const lift = n === 2 ? (1 - shut) : 0; at(x + lift * 22, y - H - 3 - lift * 26, lift * 0.35, () => { g.beginPath(); g.ellipse(0, 0, 24, 7, 0, Math.PI, TAU); g.closePath(); fill('#5a4a40'); ink(WOODLINE, 1, 1.4); ell(0, -8, 3.6, 2.4); fill('#5a4a40'); ink(WOODLINE, 1, 1.2); }); });
      rect(246, F - 14, 66, 5, WOOD, WOODLINE, 0.95, 1.1); for (const x of [252, 306]) seg(x, F - 9, x, F + 4, WOODLINE, 0.95, 2.4);
      if (a > 0.02 && a < 0.98) for (let n = 0; n < 16; n++) { const t = (now * 0.8 + n / 16) % 1; ell(lerp(204, 279, t), lerp(166, F - 26, t) - Math.sin(Math.PI * t) * 34, 1.6, 1.6); fill('rgba(255,226,158,0.95)'); }
      bowl(279, F - 14, 10, a); glow(279, F - 22, 34, 28, GOLD, 0.8 * done); who(340, F + 2, 7, now, { gold: 0.35 + 0.5 * done });
    },

    feed({ s, now }) {
      const F = 226, go = ramp(s, 0.4, 3), put = ramp(s, 2.8, 4), c = ramp(s, 4, 6.6); sky(1); hills(F - 10, L, R, 1); ground(F); g.save(); g.translate(-13, 0);
      const field = FIELD.filter(([x, y]) => x < 104 || x > 420).map(([x, y, k]) => [x, y + 30, k * 1.15]); glow(20, 210, 150, 60, GOLD, 0.35); 
      rect(142, 112, 236, F - 112, '#1b2340', PALE, 0.6, 1); for (let y = 124; y < F; y += 12) seg(144, y, 376, y, PALE, 0.07, 0.6); glow(300, 184, 130, 80, ORA, 0.4 + 0.35 * c); for (const x of [142, 378]) rect(x - 3.5, 112, 7, F - 112, WOOD, WOODLINE, 0.95, 1.1); path([[116, 114], [170, 60], [350, 60], [404, 114]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let n = 1; n < 30; n++) seg(lerp(170, 350, n / 30), 61, lerp(118, 402, n / 30), 113, PALE, 0.28, 0.6);
      path([[138, F], [382, F], [402, 258], [118, 258]]); g.closePath(); fill('#1c2645'); ink(PALE, 0.55, 1); millet(field, now, { h: 34, c: RIPE, ear: 1.1 });
      // 新做的衣服搭在杆子上
      seg(168, 132, 226, 132, WOODLINE, 0.95, 2); for (const x of [168, 226]) seg(x, 112, x, 132, WOODLINE, 0.7, 1); for (const [x, q] of [[183, '#7a4a3a'], [211, '#5d4a72']]) { path([[x - 5, 133], [x + 5, 133], [x + 13, 141], [x + 9, 148], [x + 6, 145], [x + 7, 164], [x - 7, 164], [x - 6, 145], [x - 9, 148], [x - 13, 141]]); g.closePath(); fill(q); ink(ORA, 0.95, 1.1); seg(x - 4, 134, x + 2, 145, ORA, 0.8, 0.9); }
      // 地里收来的粮食端进屋，放到父母面前
      mat(318, 222, 42); elders(320, 196, 8.4, 0.75 + 0.25 * c, 3.2); rect(234, 214, 52, 5, WOOD, WOODLINE, 0.95, 1.1); for (const x of [239, 281]) seg(x, 219, x, 236, WOODLINE, 0.95, 2.4);
      const x = lerp(58, 200, go), y = 236 - Math.abs(Math.sin(go * Math.PI * 4)) * 4; for (const [n, tx] of [[0, 248], [1, 272]]) { const q = [lerp(x + 18, tx, put), lerp(y - 4 - n * 11, 214, put) - Math.sin(Math.PI * put) * 16]; bowl(q[0], q[1], 9, 1); if (put > 0.95) steam(tx, 197, now, 1); }
      for (let n = 0; n < 14; n++) { const q = 62 + n * 10; if (q < x - 12) { ell(q, 246, 1.5, 1.2); fill(`rgba(${GOLD},0.9)`); } }
      care(x, y - 4, 320, 194, c, now, 34, 4, 1, 1.6); who(x, y, 7.4, now, { gold: 0.5 + 0.4 * c }); g.restore();
    },

    village({ s, now }) {
      const H = 128, k = ramp(s, 1.8, 6.6); sky(1); hills(H, L, R, 1); g.fillStyle = LAND; g.fillRect(L, H, R - L, 500); seg(L, H, R, H, PALE, 0.7, 1);
      // 一户一户，屋前一块地，孩子和父母坐在门口；一家亮了，一家接着亮
      const far = [[146, 0.52, 74, 30], [180, 0.74, 104, 72]]; far.forEach(([y, z, gap, x0], r) => { const P = [], n0 = Math.ceil((L - x0) / gap); for (let x = x0 + n0 * gap; x < R; x += gap) P.push(x); for (const x of P) { if (r && [-370, -214, -54, 200, 454, 614, 770].some((h) => Math.abs(x - h) < 48)) continue; const q = ramp(k * 1.7 - Math.abs(x - 200) * 0.0016 - (1 - r) * 0.35, 0, 0.35); glow(x, y - 4, 40 * z, 26 * z, ORA, 0.6 * q); hut(x, y - 3, z * 0.95, 0.15 + 0.85 * q); light(x - 13 * z, y + 4 * z, 3.6 * z, LAMP, 0.9); elders(x + 9 * z, y + 4 * z, 3.6 * z, 0.4 + 0.6 * q); if (q > 0.05) { path(part(bez(x - 13 * z, y + 2 * z, x - 3 * z, y - 12 * z, x + 8 * z, y + 2 * z, 12), q)); ink(GOLD, 0.95 * q, 1); } } const F = []; for (let x = L; x < R; x += 11 * z * 1.3) F.push([x + RND[Math.round(x + 420) % 200] * 4, y + 19 * z, z * 0.8]); millet(F, now, { h: 15, c: RIPE, ear: 0.9 }); });
      const near = ramp(s, 0.2, 2); glow(200, 212, 150, 76, GOLD, 0.45 * near); hut(200, 224, 1.7, near); for (const x of [-54, 454, -214, 614, -370, 770]) { const q = ramp(k, 0.4, 0.9); hut(x, 226, 1.5, 0.15 + 0.85 * q); light(x - 18, 238, 5, LAMP, 0.9); elders(x + 14, 238, 5, 0.4 + 0.6 * q); }
      care(170, 236, 236, 236, near, now, 24, 3); who(168, 238, 7.4, now, { gold: 0.85 * near }); elders(236, 238, 7, 0.5 + 0.5 * near, 2.8); spade(134, 242, 0.9, -0.12);
      { const F = []; for (let x = L; x < R; x += 15) if (Math.abs(x - 200) > 92) F.push([x + RND[(x + 420) % 199] * 6, 264, 1]); millet(F, now, { h: 25, c: RIPE, ear: 1 }); }
    },

    same({ s, now }) {
      const F = 200, k = ramp(s, 1.6, 4.8), on = ramp(s, 4.6, 6.8), was = [72, 102, 132, 166, F]; sky(1); hills(F - 10, L, R, 1); ground(F); for (const [x, z] of [[-34, 1.4], [-120, 1.7], [-240, 1.4], [-360, 1.7], [436, 1.4], [520, 1.7], [640, 1.4], [764, 1.7]]) tree(x, F + 3, z, now);
      // 五等人站得高低不同；高台一起落到同一条线上，每个人对父母的那一束金线一样长、一样亮
      was.forEach((y0, n) => { const X = 40 + n * 80, y = lerp(y0, F, k); if (n < 4) { rect(X - 37, y, 74, F + 3 - y, ['#2a2850', '#203252', '#243650', '#22325f'][n], PALE, 0.75, 1.1); for (let q = y + 9; q < F; q += 9) seg(X - 36, q, X + 36, q, PALE, 0.16, 0.6); if (n < 3) dash(() => { path([[X - 36, F - 46], [X - 36, y0], [X + 36, y0], [X + 36, F - 46]]); ink(FIVE[n], 0.55 * k, 1); }, [3, 5]); }
        glow(X, y - 8, 44, 36, GOLD, 0.45 * on); if (n < 3) hall(X, y, [0.46, 0.42, 0.38][n]); else hut(X, y, n === 3 ? 0.95 : 0.85, 0.75); });
      was.forEach((y0, n) => { const X = 40 + n * 80, y = lerp(y0, F, k) + 13; care(X - 19, y, X + 17, y, 0.05 + 0.95 * on, now, 20, 3, 1, 1.4); who(X - 20, y, 5.2, now, { c: FIVE[n], gold: 0.9 * on }); elders(X + 18, y, 5, 0.6 + 0.4 * on, 2.6); });
      if (on > 0.01) seg(200 - 200 * on, 229, 200 + 200 * on, 229, GOLD, 0.95, 2);
    },

    ring({ s, now }) {
      const X = 200, Y = 138, r = 84, k = ramp(s, 0.4, 5.2), shut = ramp(s, 5, 6.6), a0 = -Math.PI / 2, P = (t, q = r) => [X + Math.cos(t) * q, Y + Math.sin(t) * q]; sky(1); hills(256, L, R, 1); ground(256);
      glow(X, Y, 130, 120, GOLD, 0.2 + 0.35 * shut); elders(X, Y, 9, 1, 3); for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(X, Y, r + n * 7, a0, a0 + TAU * k); ink(GOLD, n ? 0.4 : 1, n ? 1 : 2.6); }
      // 线从一头画起，画到最后接回开头，两头都不见了；五等人都在这一圈上，绕着父母走
      const w = now * 0.16 * shut, dot = 1 - shut; for (let n = 0; n < 5; n++) { const t = a0 + (n / 5) * TAU + 0.63 + w, on = ramp(k * 5 - n - 0.3, 0, 0.5), [x, y] = P(t); if (on > 0.02) { const [ix, iy] = P(t, 24); path(part([[x, y], ...Array.from({ length: 12 }, (_, m) => [lerp(x, ix, (m + 1) / 12), lerp(y, iy, (m + 1) / 12)])], on)); ink(GOLD, 0.75, 1.2); const u = (now * 0.3 + n * 0.21) % 1; if (on > 0.95) light(lerp(x, ix, u), lerp(y, iy, u), 1.6, GOLD, 0.95); } ell(x, y, 10, 10); fill('#101a34'); who(x, y, 6.8, now, { c: FIVE[n], a: 0.35 + 0.65 * on, gold: 0.9 * on }); }
      if (dot > 0.02) { light(...P(a0), 5, GOLD, dot); light(...P(a0 + TAU * k), 5, GOLD, dot); }
      if (shut > 0.02) for (let n = 0; n < 10; n++) { const t = now * 0.5 + (n / 10) * TAU; light(...P(t), 2, GOLD, 0.95 * shut); }
    },

    all({ s, now }) {
      const H = 132, me = ramp(s, 1.6, 3.4), k = ramp(s, 2.8, 7) * 1.25; sky(1); hills(H, L, R, 1); g.fillStyle = LAND; g.fillRect(L, H, R - L, 500); seg(L, H, R, H, PALE, 0.7, 1);
      // 最前面这个人一开始心里是暗的；父母就在身边，他亮了，后来满地的人心里都亮着，一个也没有漏
      const N = CROWD.length; CROWD.forEach(([x, y, c], n) => { if (HIDDEN.has(n)) return; const z = lerp(0.5, 1, (y - 142) / 112), on = ramp(k - Math.hypot(x - 200, (y - 236) * 2) * 0.0016, 0, 0.22); if (HOUSES.has(n)) hut(x + 13 * z, y - 2, 0.8 * z, 0.2 + 0.8 * on); light(x, y, 4.8 * z, FIVE[c], 0.5 + 0.5 * on); if (on > 0.02) { ell(x, y, 2.9 * z, 2.9 * z); fill(`rgba(255,206,96,${on})`); ring(x, y, 9.5 * z, GOLD, 0.9 * on, 1.1); } });
      glow(200, 214, 130, 70, GOLD, 0.15 + 0.5 * me); hut(200, 212, 1.45, me); mat(200, 244, 58); care(172, 232, 226, 230, me, now, 26, 4, 1, 1.6); who(170, 232, 8.4, now, { a: 0.45 + 0.55 * me, gold: me }); elders(228, 230, 8, 0.65 + 0.35 * me, 2.8); if (me > 0.02) ring(170, 232, 23, GOLD, me, 1.8);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
