// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《出埃及记》第 7 章故事版的画面：亚伦替摩西说话、手杖变大蛇、尼罗河变血、预告青蛙。
// 光的说法照第 1 章开头：摩西 金加一根略弯的素木杖，亚伦 橙加一根直的手杖，以色列人 蓝白，法老 大的红加冠，埃及人与术士 红（术士手里也有直杖）；上帝说话只是荆棘里那团火。
//
// 【法老的心变硬 · 第 7–11 章同一个画法】法老那点红光在地上（王座旁边），慢慢暗下去；石头从地里长起来围住它，结成一块有裂纹的硬石，只剩缝里一线红。蓝冠平放在旁边的矮几上，不压在石头或光上（压上去就像戴头盔的人）。
//   用 plagueProps(K).king(x, y, k, hard, now, layers)：hard 0 = 只有光，1 = 石头合拢；layers 1–3 = 石头包了几层，灾一场比一场多，石头一场比一场厚。
//   他松口求摩西的时候 hard 降到 0.4 左右：石头松开，红光露出来；灾一停又合上。近景用 heart(...)：摩西、亚伦说的话（弧）碰到石头就停住。
//   层数：第 7 章蛇 1、血 2；第 8 章青蛙、蚊虫、苍蝇 2；第 9 章起用 3。
// 各灾共用的东西也在这里：大蛇、直杖、鱼、青蛙、变红的河、宫里的床、烤炉与揉面盆。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AARON, CORE, FIRE, MUD, RED, REED, SAND, STRAW, WOOD, crownTable, exodusProps, woodStaff } from './exodus-1.js';

const RND = (() => { const r = seeded(7717); return Array.from({ length: 900 }, () => r()); })();
export const BLOOD = ['#8a2a34', '#4a1220'], BLOODLINE = '246,160,150', FROG = '176,226,140';

export function plagueProps(K) {
  const { g, at, ell, fill, ink, light, path, seg } = K;
  const P = exodusProps(K), { box, fade, glow, hall, moses, nile, one, quad, say, shape, throne } = P;
  const disc = (x, y, a = 1) => { glow(x, y, 80, 0.4 * a, GOLD); light(x, y, 12, GOLD, a); };

  // ── 心变硬 ──
  // 大小不一、有棱角的乱石（不要画成整齐的六边形，像足球）；底是平的
  const V = { A: [-1.08, 0.3], B: [-0.92, -0.34], C: [-0.4, -0.78], D: [0.26, -0.96], E: [0.8, -0.52], F: [1.12, 0.12], G: [0.92, 0.84], H: [0.34, 0.84], I: [-0.94, 0.84], P: [-0.42, -0.08], Q: [0.44, -0.24], S: [0.06, 0.36] };
  const outer = (r0, r1, cuts, floor, sd) => cuts.map((a, n) => { const b = cuts[(n + 1) % cuts.length] + (n === cuts.length - 1 ? TAU : 0), pt = (q, r, m) => { const k = r * (0.86 + RND[sd + m] * 0.3); return [Math.cos(q) * k * 1.08, Math.min(floor, Math.sin(q) * k)]; }, mid = a + (b - a) * (0.3 + RND[sd + n + 40] * 0.4); return [[Math.cos(a) * r0 * 1.08, Math.min(floor, Math.sin(a) * r0)], [Math.cos(b) * r0 * 1.08, Math.min(floor, Math.sin(b) * r0)], pt(b, r1, (n + 1) % cuts.length), pt(mid, r1 * 1.06, n + 20), pt(a, r1, n)]; });
  const LAYER = [['PQS', 'BCDQP', 'DEFQ', 'FGHSQ', 'HIS', 'IABPS'].map((w) => [...w].map((c) => V[c])), outer(1.04, 1.5, [-0.1, 0.42, 1.2, 1.75, 2.75, 3.3, 3.75, 4.5, 4.95, 5.6], 1.14, 500), outer(1.56, 1.98, [0.1, 0.75, 1.25, 2.1, 2.6, 3.05, 3.7, 4.05, 4.75, 5.3, 5.75], 1.42, 600)];
  /** 法老和他的心：hard 石头合拢了几成，layers 包几层。(x, y) 是那点红光，k 1 时石头半径 15 */
  const king = (x, y, k, hard, now, layers = 1, a = 1, crown) => fade(a, () => {
    const U = 15 * k, F = [0.84, 1.14, 1.42], gy = y + F[layers - 1] * U * 0.95, z = (k > 2 ? 0.62 : 0.72) * k, off = [1.25, 1.66, 2.16][layers - 1] * U + 18 * z, side = x + off + 18 * z > 398 ? -1 : 1, dim = 1 - 0.5 * cl(hard);
    if (crown) crownTable(K, crown[0], crown[1], z); else crownTable(K, x + side * off, gy + 2 * k, z);
    glow(x, y, U * (2.4 + layers * 0.7), 0.4 * dim, RED); light(x, y, 6 * k, RED, dim);
    if (hard > 0.02) for (let l = 0; l < layers; l++) { const N = LAYER[l].length, h0 = cl(hard * layers - l), fl = y + F[l] * U, mid = LAYER[l].map((p) => p.reduce((t, v) => t + v[1], 0) / p.length), rank = mid.map((m, n) => mid.filter((v, i) => v > m || (v === m && i < n)).length); if (h0 > 0.96 && !l) { path(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'I'].map((c) => [x + V[c][0] * U * 0.95, y + V[c][1] * U * 0.95])); g.closePath(); fill(`rgb(${Math.round(50 + 120 * dim)},${Math.round(26 + 28 * dim)},${Math.round(30 + 14 * dim)})`); }
      LAYER[l].forEach((p, n) => { const q = rank[n] / N, h = ramp(h0, q * 0.6, q * 0.6 + 0.4); if (h <= 0) return; const cx = p.reduce((t, v) => t + v[0], 0) / p.length, cy = mid[n]; at(x + cx * U, lerp(fl, y + cy * U, h), 0, () => { g.scale(lerp(0.6, 1, h), lerp(0.08, 1, h)); path(p.map(([u, v]) => [(u - cx) * U * 0.93, (v - cy) * U * 0.93])); g.closePath(); fill(['#5a5668', '#4c495c', '#666072'][n % 3]); ink('150,146,166', 0.95, Math.max(0.8, 0.36 * k)); if (k > 1.8) for (let m = 0; m < 3; m++) { const t = RND[n * 3 + m + l * 40]; seg((t - 0.6) * U * 0.3, (m - 1) * U * 0.09, (t - 0.6) * U * 0.3 + U * 0.14, (m - 1) * U * 0.09 + U * 0.05, '30,28,40', 0.7, 1); } }); }); }
  });
  /** 王座空着：法老的光在座位旁边的地上（朝说话的人那一侧），蓝冠在座位另一侧的矮几上。回传那点光的位置 */
  const seated = (tx, ty, ts, k, hard, now, layers = 1) => { const dir = tx < 150 ? 1 : -1, U = 15 * k, X = tx + dir * (44 * ts + [1.1, 1.5, 1.95][layers - 1] * U), Y = ty + 14 - [0.84, 1.14, 1.42][layers - 1] * U * 0.95, z = 0.95; throne(tx, ty, ts); king(X, Y, k, hard, now, layers, 1, [Math.max(20, Math.min(378, tx - dir * (46 * ts + 17))), ty + 20]); return [X, Y]; };
  /** 近景：大殿里，石头围住法老的心；左边两个人说的话碰到石头就停。back 可换背景 */
  const heart = (s, now, hard, layers, { back, talk = 1 } = {}) => { if (back) back(); else hall(now, { lit: 0.7 }); king(238, layers > 1 ? 172 : 164, layers > 1 ? 2.5 : 3.1, hard, now, layers); if (talk) { moses(60, 226, 1.6); one(98, 236, AARON, 6.8, 1, now); say(74, 214, -0.28, now, GOLD, talk, 62, 14, 0.36); say(110, 226, -0.36, now, AARON, talk, 44, 14, 0.36); } };

  // ── 蛇、杖、鱼、青蛙 ──
  /** 直的手杖：中间在 (x, y)，长 len */
  const rod = (x, y, ang, len, c = AARON, a = 1) => fade(a, () => at(x, y, ang, () => { seg(-len / 2, 0, len / 2, 0, '60,38,26', 1, 5); seg(-len / 2, 0, len / 2, 0, c, 1, 3); for (let n = -2; n <= 2; n++) seg(n * len * 0.16, -1.8, n * len * 0.16 + 1.5, 1.8, '90,54,34', 0.8, 0.9); }));
  /** 亚伦：一点橙光，旁边一根直杖 */
  const aaron = (x, y, k = 1, now = 0, stick = 1, tilt = -1.5) => { if (stick) rod(x - 8 * k, y - 4 * k, tilt, 32 * k); one(x, y, AARON, 4.4 * k, 1, now); };
  /** 亚伦把杖打下去：手在 (x, y)，a 是杖指的方向 */
  const swing = (x, y, a, len = 44, c = AARON) => rod(x + Math.cos(a) * (9 + len / 2), y + Math.sin(a) * (9 + len / 2), a, len, c);
  /** 大蛇：Q(t) 是身子的中线，t 0 尾 → 1 头；w 最粗的地方多宽，open 嘴张多大 */
  const serpent = (Q, w, c, now, open = 0, a = 1, dark = '#3b2a30') => fade(a, () => {
    const N = 44, pts = Array.from({ length: N + 1 }, (_, n) => Q(n / N)), W = (t) => w * Math.min(1, 0.12 + t * 2.4) * (t > 0.86 ? 0.82 : 1); for (let pass = 0; pass < 2; pass++) for (let n = 0; n < N; n++) { path([pts[n], pts[n + 1]]); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = pass ? dark : `rgb(${c})`; g.lineWidth = Math.max(0.5, W(n / N) * (pass ? 0.7 : 1)); g.stroke(); }
    for (let n = 3; n < N - 2; n += 2) { const [x0, y0] = pts[n - 1], [x1, y1] = pts[n + 1], t = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2, r = W(n / N) * 0.32; seg(pts[n][0] - Math.cos(t) * r, pts[n][1] - Math.sin(t) * r, pts[n][0] + Math.cos(t) * r, pts[n][1] + Math.sin(t) * r, c, 0.75, 1.1); }
    const [hx, hy] = pts[N], [bx, by] = pts[N - 3]; at(hx, hy, Math.atan2(hy - by, hx - bx), () => { const u = w * 0.62, o = open * 0.55, jaw = (e) => at(0, 0, e * o, () => { shape([[-u * 0.9, 0], [-u * 0.9, e * u * 0.9, u * 0.3, e * u * 0.86], [u * 1.7, e * u * 0.66, u * 1.9, 0]]); g.closePath(); fill(dark); ink(c, 1, 1.4); }); if (open < 0.1) { seg(u * 1.8, 0, u * 2.5, 0, '240,130,110', 1, 1.2); for (const e of [-1, 1]) seg(u * 2.5, 0, u * 3, e * u * 0.35, '240,130,110', 1, 1); } jaw(1); jaw(-1); ell(u * 0.4, -u * 0.42 - o * u * 0.5, u * 0.16, u * 0.16); fill(`rgba(${GOLD},1)`); });
  });
  /** 鱼，头朝 dir；dead 1 = 肚皮朝上浮着 */
  const fish = (x, y, k, dir, now, dead = 0, a = 1) => fade(a, () => at(x, y, dead * 0.06 * Math.sin(now + x), () => { g.scale(k * dir, dead ? -k : k); const w = dead ? 0 : Math.sin(now * 5 + x) * 2.4, c = dead ? '206,200,206' : '170,216,236'; shape([[17, 0], [8, -8, -8, -1.4], [-17, -7 + w], [-14, w * 0.6], [-17, 7 + w], [-8, 1.4], [8, 8, 17, 0]]); g.closePath(); fill(dead ? '#6a6070' : '#3f6f92'); ink(c, 1, 1.2); path([[1, -5], [-3, -9.5], [-5, -3.4]]); ink(c, 1, 1.1); for (const u of [1, -3]) { g.beginPath(); g.arc(u + 3, 0, 3.6, 2.2, 4.1); ink(c, 0.7, 0.8); } if (dead) { seg(10, -3, 13, 0, c, 1, 1); seg(13, -3, 10, 0, c, 1, 1); } else { ell(11, -1.6, 1, 1); fill('#0a1022'); } }));
  /** 青蛙，侧面，脚在 y，头朝 dir；up 0–1 跳到半空；dead 1 = 四脚朝天 */
  const frog = (x, y, k, dir = 1, up = 0, dead = 0, a = 1) => fade(a, () => at(x, y - up * 16 * k - (dead ? 14 * k : 0), dead ? 0 : -up * 0.35 * dir, () => {
    g.scale(k * dir, dead ? -k : k); const c = dead ? '176,176,164' : FROG, f = dead ? '#55584f' : '#33683f', f2 = dead ? '#474a44' : '#2a5636';
    if (up > 0.15) path([[-9, -5], [-19, 1], [-15, 5], [-25, 9]]); else path([[-12, -1], [-4, -0.5], [1, 0]]); ink(c, 1, up > 0.15 ? 2.6 : 2);
    shape([[-14, -4], [-13, -11, -2, -15], [2, -18, 7, -18], [13, -18, 16, -13], [15, -9, 9, -8], [7, -3, -1, -1.5], [-12, 0, -14, -4]]); g.closePath(); fill(f); ink(c, 1, 1.3);
    if (up <= 0.15) { ell(-7, -5, 7.4, 5, -0.35); fill(f2); ink(c, 1, 1.2); } path(up > 0.15 ? [[6, -6], [12, -1], [17, -1]] : [[6, -7], [8, -1], [13, 0]]); ink(c, 1, 2); ell(7.6, -18, 3.3, 3.1); fill(f); ink(c, 1, 1.2); ell(8.4, -18.2, 1.2, 1.4); fill(dead ? '#30322c' : '#ffe9a0'); g.beginPath(); g.moveTo(15.6, -12.4); g.quadraticCurveTo(12, -11, 9, -11.6); ink(c, 0.8, 0.8); for (const [u, v] of [[-5, -11.5], [0, -13], [-1, -9.6]]) { ell(u, v, 1.1, 0.9); fill(`rgba(${c},0.8)`); }
  }));
  /** 蹲着、偶尔跳一下的青蛙：每只有自己的快慢 */
  const hopper = (x, y, k, dir, now, n, a = 1) => { const t = (now * (0.35 + RND[n % 900] * 0.3) + RND[(n + 31) % 900] * 5) % 1; frog(x, y, k, dir, t < 0.3 ? Math.sin((t / 0.3) * Math.PI) * 0.6 : 0, 0, a); };

  // ── 河 ──
  /** 尼罗河，x0 往两边 reach 以内变成血红 */
  const redNile = (y0, y1, now, x0, reach) => { nile(y0, y1, now); if (reach <= 1) return; g.save(); const E = (e) => { const out = []; for (let y = y0 - 6; y <= y1 + 6; y += 6) out.push([x0 + e * (reach * (0.8 + 0.2 * Math.sin(y * 0.09 + e)) + Math.sin(y * 0.3 + now * 1.3) * 7), y]); return out; }; path([...E(-1), ...E(1).reverse()]); g.closePath(); g.clip(); nile(y0, y1, now, BLOOD, BLOODLINE); g.restore(); };
  /** 臭气：几缕往上散的弯线 */
  const stink = (x, y, now, a = 1, n0 = 3) => { for (let n = 0; n < n0; n++) { const t = (now * 0.13 + n / n0 + RND[n + Math.abs(Math.round(x)) % 200]) % 1, X = x + (n - (n0 - 1) / 2) * 9; g.beginPath(); for (let q = 0; q <= 22; q += 3) g.lineTo(X + Math.sin(q * 0.24 + now * 1.2 + n * 2) * (2 + t * 4), y - t * 46 - q); ink('178,190,120', a * 0.8 * Math.sin(Math.PI * t), 1.5); } };

  // ── 宫里 ──
  /** 埃及的床：木架、兽脚、一头竖着脚板，另一头一个月牙形的枕架。底在 (x, y)，约 190 宽 */
  const bed = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) for (const d of [0, 1]) { const X = e * (76 - d * 11); shape([[X - 5, -34], [X - 7, -18, X - 3, -12], [X - 2, -5, X - 5, 0], [X + 6, 0], [X + 5, -6, X + 4, -12], [X + 7, -20, X + 5, -34]]); g.closePath(); fill(d ? '#4a3426' : '#6a4a30'); ink(GOLD, 1, 1.2); } quad([[-90, -40], [90, -36], [90, -29], [-90, -32]], '#7a5634', GOLD, 1, 1.4); shape([[-84, -40], [-84, -49, -76, -49], [76, -46], [84, -46, 84, -37]]); g.closePath(); fill('#d5cdb8'); ink('255,248,232', 1, 1.2); for (let n = 0; n < 7; n++) seg(-66 + n * 22, -48, -70 + n * 22, -40, '146,126,100', 0.9, 1.1); box(86, -74, 7, 46, '#6a4a30', GOLD, 1, 1.3); for (let n = 0; n < 3; n++) seg(87, -66 + n * 11, 92, -66 + n * 11, GOLD, 0.8, 1); quad([[52, -55], [76, -54], [76, -46], [51, -47]], '#8a5a4a', '240,190,150', 1, 1); seg(52, -51, 76, -50, '240,190,150', 0.6, 0.8); });
  /** 泥做的烤炉：上面开口的圆筒，下边一个添火的洞。底在 (x, y)，约 60 宽 66 高 */
  const oven = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); const B = () => { shape([[-32, 0], [-32, -30, -21, -62], [21, -62], [32, -30, 32, 0]]); g.closePath(); }; B(); fill('#6a4436'); ink(SAND, 1, 1.5); g.save(); B(); g.clip(); for (let n = 0; n < 6; n++) { g.beginPath(); g.ellipse(0, -8 - n * 10, 33, 5, 0, 0, Math.PI); ink(MUD, 0.6, 0.9); } g.restore(); ell(0, -62, 21, 6); fill('#2a1a18'); ink(SAND, 1, 1.4); g.beginPath(); g.moveTo(-10, 0); g.lineTo(-8, -13); g.lineTo(8, -13); g.lineTo(10, 0); g.closePath(); fill('#1a0e10'); ink(SAND, 1, 1.2); glow(0, -5, 26, 0.8, FIRE); for (const u of [-4, 1, 5]) P.tongue(u, 0, 9 + Math.sin(now * 6 + u), 4, now * 4 + u, 1); });
  /** 揉面盆：宽口的陶盆，里面一团面。口中间在 (x, y)，约 84 宽 */
  const trough = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); ell(0, 0, 42, 11); fill('#2a1c20'); ink(SAND, 1, 1.4); shape([[-30, 2], [-26, -13, -6, -11], [10, -17, 26, -6], [33, 0, 28, 5], [0, 11, -30, 2]]); g.closePath(); fill('#cbbb98'); ink('255,244,220', 1, 1.2); for (const [a1, b1] of [[-12, -4], [4, -7], [15, -1]]) { g.beginPath(); g.arc(a1, b1, 5, 0.4, 2.4); ink('140,118,88', 0.9, 1.1); } shape([[-42, 0], [-36, 26, -24, 28], [24, 28], [36, 26, 42, 0], [22, 11, 0, 11], [-22, 11, -42, 0]]); g.closePath(); fill('#74503e'); ink(SAND, 1, 1.4); });

  return { ...P, aaron, bed, disc, fish, frog, heart, hopper, king, oven, redNile, rod, seated, serpent, stink, swing, trough };
}

export const BEATS = [
  { at: '你的哥哥亚伦要作你的先知', set: 'relay', dur: 7.5, p: { on: 1 } },
  { at: '但我要让法老的心刚硬', set: 'heart', dur: 7, p: { hard: 1 }, layers: 1, dream: 1 },
  { at: '耶和华要对埃及下手', set: 'sweep', dur: 7.5, p: { on: 1 } },
  { at: '埃及人就会知道我是耶和华', set: 'know', dur: 6.5, p: { on: 1 } },
  { at: '摩西八十岁，亚伦八十三岁', set: 'years', dur: 7, p: { on: 1 } },
  { at: '你们行一件奇事吧', set: 'plan', dur: 6.5, p: { on: 1 } },
  { at: '手杖就变成了一条大蛇', set: 'snake', dur: 7, p: { a: 1, b: 0, c: 0 } },
  { at: '各人扔下自己的手杖', set: 'snake', dur: 7, p: { a: 1, b: 1, c: 0, cu: 1 } },
  { at: '把他们的手杖吞了下去', set: 'snake', dur: 7.5, p: { a: 1, b: 1, c: 1 } },
  { at: '法老的心硬着，不听他们', set: 'heart', dur: 6.5, p: { hard: 1 }, layers: 1 },
  { at: '他会出来到水边', set: 'bank', dur: 7, p: { come: 1, ask: 0 } },
  { at: '让他们在旷野里敬拜我', set: 'bank', dur: 6.5, p: { come: 1, ask: 1 } },
  { at: '击打尼罗河里的水，水就会变成血', set: 'under', dur: 7, p: { on: 1 } },
  { at: '河流、水渠、池塘都要变成血', set: 'waters', dur: 7.5, p: { on: 1 } },
  { at: '河里的水就全变成了血', set: 'strike', dur: 7.5, p: { on: 1 } },
  { at: '鱼死了，河发了臭', set: 'dead', dur: 7, p: { on: 1 } },
  { at: '也用他们的秘术照样做了', set: 'copy', dur: 7, p: { on: 1 } },
  { at: '法老转身回了宫', set: 'home', dur: 7, p: { on: 1 } },
  { at: '在尼罗河周围挖地', set: 'dig', dur: 7, p: { on: 1 } },
  { at: '过了整整七天', set: 'week', dur: 7.5, p: { on: 1 } },
  { at: '摩西再进去见法老', set: 'again', dur: 6, p: { on: 1 } },
  { at: '尼罗河里会涌出成群的青蛙', set: 'bedroom', dur: 7, p: { on: 1 } },
  { at: '连烤炉和揉面盆里都会有', set: 'kitchen', dur: 7, p: { on: 1 } },
  { at: '青蛙要爬到你身上', set: 'onking', dur: 7, p: { on: 1 } },
];
const START = {
  relay: { on: 0 }, heart: { hard: 0 }, sweep: { on: 0 }, know: { on: 0 }, years: { on: 0 }, plan: { on: 0 }, snake: { a: 0, b: 0, c: 0 }, bank: { come: 0, ask: 0 }, under: { on: 0 }, waters: { on: 0 }, strike: { on: 0 }, dead: { on: 0 }, copy: { on: 0 }, home: { on: 0 }, dig: { on: 0 }, week: { on: 0 },
  again: { on: 0 }, bedroom: { on: 0 }, kitchen: { on: 0 }, onking: { on: 0 },
};

const sets = (K) => {
  const { g, ell, fill, ink, at, path, ring, seg, sky, palm, light } = K;
  const P = plagueProps(K), { aaron, bed, box, column, curve, day, disc, earth, fade, far, fish, foe, folk, frog, glow, hall, heart, holy, hopper, house, king, lamp, moses, nile, one, oven, pharaoh, pot, prints, pylon, pyramid, quad, redNile, reeds, rod, room, say, seated, serpent, shape, stink, swing, throne, trough } = P;
  const EGY = '226,140,110';
  const bank = (now, k) => { day(k); far(150, 0.7); earth(160, '#33293a', SAND, 0.55); pylon(52, 172, 0.66); palm(140, 176, 44, 0.8); palm(420, 180, 54, 0.8); palm(-190, 180, 50, 0.8); palm(560, 180, 50, 0.7); };

  return {
    relay({ s, now }) {
      // 一句话从火里到摩西，从摩西到亚伦，从亚伦到法老：一朵小火一个人一个人传过去
      sky(1); far(150, 0.8); earth(164, '#231f33'); pylon(54, 186, 0.92); palm(150, 180, 48, 0.8); palm(450, 184, 52, 0.8); palm(-160, 184, 52, 0.8); const X = [352, 268, 172, 62], Y = [214, 214, 218, 180]; holy(X[0], 226, 1.4, now); moses(X[1], Y[1], 1.75); aaron(X[2], Y[2], 1.7, now); pharaoh(X[3], Y[3], 1.3); for (const x of [18, 34, 92, 108]) foe(x, 194, 1, 3.4);
      for (let m = 0; m < 3; m++) for (let j = 0; j < 3; j++) { const u = (s - 0.3 - j * 1.75 - m * 0.4) / 1.6, t = s < 7.4 ? u : (now * 0.3 + m * 0.22 + j * 0.5) % 1.5; if (t <= 0 || t >= 1) continue; const x = lerp(X[j] - 14, X[j + 1] + 10, t), y = lerp(Y[j] - 8, Y[j + 1] - 4, t) - Math.sin(Math.PI * t) * 26, c = [FIRE, GOLD, AARON][j]; glow(x, y - 4, 22, 0.7, c); P.tongue(x, y + 3, 15, 7, now * 5 + m, 1); }
    },
    heart({ s, now, p, B }) { heart(s, now, p.hard, B.layers, B.dream ? { talk: 0, back: () => { sky(0.9); far(196, 0.6); earth(206, '#231f33'); pylon(20, 212, 1); palm(420, 212, 64, 0.8); holy(108, 246, 0.9, now); } } : {}); },
    sweep({ s, now }) {
      // 光一道一道从右边扫过埃及，城里的灯灭了；然后以色列人成队往右走出来
      const k = ramp(s, 3, 7); sky(0.8); far(140, 0.8); earth(154, '#231f33'); pylon(84, 184, 0.8); for (const [x, y] of [[-160, 178], [-96, 184], [-30, 180], [150, 178], [204, 184], [262, 178]]) house(x, y, 44, 32, cl(1 - ramp(s, 2.2 - x / 200, 3 - x / 200)));
      for (let w = 0; w < 3; w++) { const u = ramp(s, w * 1.1, 3 + w * 1.1), x = lerp(620, -320, u), a = Math.sin(Math.PI * cl(u)); glow(x, 150, 230, 0.6 * a, FIRE); glow(x, 150, 110, 0.6 * a, CORE); for (let n = 0; n < 16; n++) { const y = 40 + n * 14 + RND[n + w * 20] * 8, q = 40 + RND[n + w * 20 + 60] * 120; seg(x + 20 + q, y, x + q + 74, y, n % 2 ? GOLD : CORE, 0.7 * a, 1.3); } } // 一阵阵光像风一样刮过去
      glow(410, 190, 240, 0.5 * ramp(s, 2, 5), FIRE); for (let n = 0; n < 84; n++) { const t = cl(k * 1.6 - RND[n] * 0.6), x0 = -80 + RND[n + 90] * 330; if (t > 0) folk(lerp(x0, 210 + RND[n + 90] * 260, t), 206 + RND[n + 180] * 46, t * 3, 3.2); } for (let n = 0; n < 16; n++) foe(-60 + n * 22, 192 + (n % 2) * 6, 0.9 - 0.45 * k, 3);
    },
    know({ s, now }) {
      // 埃及人从房子里出来，全都朝那团光走过去，围成半圈
      const k = ramp(s, 0.4, 4.6); sky(1 - 0.3 * k); far(150, 0.9); earth(160, '#231f33'); glow(300, 150, 260, 0.75 * k, FIRE); glow(300, 150, 90, 0.7 * k, CORE); pylon(56, 180, 0.8); for (const [x, y] of [[-170, 180], [-100, 184], [112, 176], [168, 180], [-240, 184]]) house(x, y, 44, 32, 0.9); palm(228, 176, 44, 0.8); palm(470, 182, 54, 0.8); holy(300, 172, 1.1 * cl(k, 0.01), now, k);
      for (let n = 0; n < 64; n++) { const a = RND[n + 60], x1 = 40 + ((n * 0.618) % 1) * 380 - (n % 4 === 0 ? 180 : 0), y1 = 200 + a * 54, t = ramp(s, 0.4 + RND[n] * 1.4, 3 + RND[n] * 1.6), x = lerp(x1 - 60, x1, t), y = lerp(186, y1, t); const w = ramp(s, 3 + a, 5.6 + a * 0.6), q = ((n * 0.618) % 1) * 2.7 + 0.22; foe(lerp(x, 300 + Math.cos(q) * (60 + a * 90), w), lerp(y, 188 + Math.sin(q) * (20 + a * 44), w), 1, 3.4 + a); }
    },
    years({ s, now }) {
      // 两位老人往王宫走，身后各有一片小石子：金的八十颗，橙的八十三颗
      day(0.4); far(140, 0.8); earth(150, '#33293a', SAND, 0.55); pylon(50, 168, 0.74); pharaoh(50, 160, 1.05); palm(330, 172, 54, 0.85); palm(470, 174, 50, 0.8); palm(-140, 172, 50, 0.8); const k = ramp(s, 0.2, 6);
      const row = (x0, y0, n0, c) => { for (let n = 0; n < n0 * k; n++) { const x = x0 + (n % 10) * 13.2 + (RND[n + 40] - 0.5) * 3, y = y0 + Math.floor(n / 10) * 7.6 + (RND[n + 140] - 0.5) * 2; ell(x, y, 3.2, 2.2, RND[n] * 2); fill(`rgba(${c},0.9)`); } };
      moses(lerp(290, 124, k), lerp(176, 180, k), 1.8); aaron(lerp(350, 176, k), 184, 1.75, now); row(60, 204, 80, GOLD); row(216, 204, 83, AARON);
    },
    plan({ s, now }) {
      // 火前先说给他们听：亚伦手里的杖，丢出去会变成什么
      sky(1); far(146, 0.8); earth(158, '#231f33'); pylon(-90, 172, 0.7); palm(388, 176, 52, 0.8); holy(200, 192, 1.6, now); moses(84, 206, 1.7); const a = ramp(s, 1, 2.8), b = ramp(s, 3, 5.6); one(322, 210, AARON, 7.6, 1, now); rod(lerp(308, 236, a), lerp(200, 236, a) - Math.sin(Math.PI * a) * 30, lerp(-1.5, -Math.PI, a), 54, AARON, 1 - b); if (b > 0) serpent((t) => [lerp(256, 140, t * b), 238 + Math.sin(t * 8 + now * 1.2) * 9 * b], 9, FIRE, now, 0, 0.6 * b, '#241c2c');
    },
    snake({ s, now, B }) {
      // 大殿里：亚伦的杖落在地上变成大蛇；术士的四根杖也变；亚伦的蛇把它们一条条吞下去
      const a = B.p.b ? 1 : cl(s / 5), b = B.p.c ? 1 : B.p.b ? cl(s / 6) : 0, c = B.p.c ? ramp(s, 0.4, 6.6) : 0; hall(now, { base: 190, top: 22, w: 26, lit: 0.9 }); throne(326, 190, 0.95); pharaoh(326, 158, 1.2, 1, [264, 200]); for (const x of [-40, -20, 0, 372, 392, 412]) foe(x, 200, 1, 3.6);
      moses(26, 210, 1.5); one(62, 220, AARON, 6.8, 1, now); const fly = ramp(a, 0, 0.3), turn = ramp(a, 0.34, 0.9), big = 1 + 0.55 * c;
      if (turn < 0.7) rod(lerp(66, 152, fly), lerp(206, 236, fly) - Math.sin(Math.PI * fly) * 44, lerp(-1.4, 0.05 + TAU, fly), lerp(50, 62, turn), AARON, 1 - turn * 1.4);
      const M = [[296, 214], [326, 238], [356, 212], [386, 236]];
      M.forEach(([x, y], n) => { if (!B.p.b) return; const t = ramp(b, 0.05 + n * 0.1, 0.3 + n * 0.1), f = ramp(b, 0.3 + n * 0.1, 0.42 + n * 0.1), q = ramp(b, 0.44 + n * 0.1, 0.64 + n * 0.1), mx = lerp(500, x + 28, t), my = y - 8; foe(mx, my, 1, 5.4); const ex = 246 + (n % 2) * 34, ey = 206 + n * 14, e = cl(c * 4.4 - n), hx = 196 + 8 * c; if (f < 1) rod(lerp(mx + 9, ex, f), lerp(my - 6, ey, f) - Math.sin(Math.PI * f) * 22, lerp(-1.35, Math.PI, f), 36, EGY); else if (q < 1) rod(ex, ey, Math.PI, 36, EGY, 1 - q); if (q > 0 && e < 1) { const w0 = cl(e * 2); serpent((u) => [lerp(ex + 24 - u * 54, hx + (1 - u) * 54 * (1 - e), w0), lerp(ey + Math.sin(u * 8 + now * 2 + n) * 5, 226 + Math.sin(u * 6 + now * 3) * 3 * (1 - e), w0)], 6 * q * (1 - 0.4 * e), EGY, now, 0, Math.min(1, (1 - e) * 5), '#4a2428'); } });
      if (turn > 0) { const Q = (t) => { const u = 1 - t, X = lerp(196 + 8 * c, 84 - 14 * c, u), Y = 232 + Math.sin(u * 11 + now * 1.6) * (13 + 4 * c) * Math.min(1, u * 5) - (t > 0.85 ? (t - 0.85) * 40 : 0); return [lerp(152 + (t - 0.5) * 60, X, turn), lerp(236, Y, turn)]; }; const chew = c > 0.02 && c < 0.94 ? 0.55 + 0.45 * Math.sin(c * 27) : 0; serpent(Q, 14 * big * lerp(0.3, 1, turn), AARON, now, chew, Math.min(1, turn * 2.5), '#5a3420'); }
    },
    bank({ s, now, p, B }) {
      // 清早的河边：法老从宫里出来到水边，摩西拿着杖等他；后来摩西指着远处的旷野说话
      const k = p.come, q = p.ask, t = B.p.ask ? 1 : ramp(s, 0.6, 5); bank(now, 0.6); disc(382, lerp(140, 118, k)); if (q > 0.01) fade(q, () => { glow(330, 166, 84, 0.6, GOLD); holy(330, 176, 0.36, now); for (let n = 0; n < 22; n++) { const a = (n / 22) * TAU; folk(330 + Math.cos(a) * (30 + (n % 2) * 12), 176 + Math.sin(a) * (7 + (n % 2) * 4), 1, 2.2); } });
      nile(208, 330, now); reeds(-420, 30, 214, 40, 34, now, null, 0); reeds(330, 820, 216, 42, 36, now, null, 60); const kx = lerp(54, 122, t), ky = lerp(168, 194, t); for (let n = 0; n < 4; n++) foe(kx - 24 - n * 13, ky - 2 - n * 3 + (n % 2) * 5, 1, 3.6); king(kx, ky, 1.35, q, now, 1);
      const mx = lerp(300, 226, B.p.ask ? 1 : ramp(s, 0, 2)); prints((u) => [lerp(330, mx, u), 204], k, GOLD, 1, 0.14); moses(mx, 194, 1.8); if (q > 0.05) say(mx - 8, 190, Math.PI, now, GOLD, q, 60, 14, 0.4);
    },
    under({ s, now }) {
      // 河的剖面：杖尖碰到水面，一团红从那里往外散，鱼往两边躲
      const k = ramp(s, 1.6, 6.8), d = ramp(s, 0.2, 1.4); day(0.35); far(86, 0.7); earth(92, '#33293a', SAND, 0.5); nile(112, 330, now); quad([[L, 96], [150, 96], [128, 128], [L, 134]], '#4a3830', SAND, 0.8, 1.2); reeds(-420, 60, 110, 46, 34, now, null, 200); reeds(330, 820, 116, 46, 34, now, null, 260);
      const C = [204, 114]; g.save(); g.beginPath(); g.rect(L, 113, R - L, 300); g.clip(); for (let n = 0; n < 110; n++) { const a = RND[n + 10] * Math.PI, dd = RND[n + 160] ** 0.85 * 138 * k, x = C[0] + Math.cos(a) * dd * 1.25 + Math.sin(now * 0.8 + n) * 4, y = C[1] + Math.sin(a) * dd * 0.95, r = (20 + RND[n + 310] * 22) * cl(k * 2.2); if (r < 1) continue; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(200,48,54,${0.34 * cl(k * 3)})`); q.addColorStop(1, 'rgba(150,34,46,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); } g.restore();
      if (d >= 1) for (let n = 0; n < 4; n++) { const u = (s * 0.4 + n / 4) % 1; ell(C[0], C[1], 8 + u * 60, 2 + u * 6); ink(BLOODLINE, 0.8 * (1 - u), 1.3); }
      for (let n = 0; n < 11; n++) { const e = n % 2 ? 1 : -1, x0 = 200 + e * (26 + n * 17); fish(x0 + e * k * 92, 142 + (n * 37) % 104, 0.95 + RND[n] * 0.35, e, now, 0); }
      const tx = lerp(186, C[0], d), ty = lerp(50, C[1] + 8, d), a = Math.atan2(ty - 78, tx - 140); at(148, 80, a + Math.PI / 2, () => { const h = Math.hypot(tx - 148, ty - 80); woodStaff(K, 34, -h, 3.8); }); one(140, 78, GOLD, 9.4, 1, now);
    },
    waters({ s, now }) {
      // 埃及各处的水：先是河，再是水渠、池塘，最后是院子里的木盆和石缸，一样一样变红
      const t = (n) => ramp(s, 0.3 + n * 1.15, 1.4 + n * 1.15), W = (k) => `rgb(${[[40, 150], [88, 40], [146, 50]].map(([a, b]) => Math.round(lerp(a, b, k))).join()})`, ln = (k) => (k > 0.5 ? BLOODLINE : LAMP);
      sky(0.7); K.dawn(0.4); far(92, 0.8); g.fillStyle = '#25382f'; g.fillRect(L - 300, 92, R - L + 600, 700); for (let n = 0; n < 9; n++) seg(L, 94 + n * n * 1.6, R, 94 + n * n * 1.6, REED, 0.2, 0.7); quad([[L, 118], [R, 108], [R, 128], [L, 142]], W(t(0)), ln(t(0)), 1, 1.4); for (let n = 0; n < 40; n++) { const x = L + n * 32 + Math.sin(now * 0.7 + n) * 6; seg(x, 126 - x * 0.008 + (n % 3) * 3, x + 16, 126 - x * 0.008 + (n % 3) * 3, ln(t(0)), 0.6, 1); }
      for (const q of [[[262, 126], [272, 126], [304, 190], [286, 190]], [[284, 184], [306, 186], [R, 196], [R, 206]], [[60, 134], [68, 134], [30, 176], [14, 176]], [[14, 172], [30, 176], [L, 188], [L, 176]]]) quad(q, W(t(1)), ln(t(1)), 1, 1.3);
      ell(160, 164, 62, 17); fill(W(t(2))); ink(ln(t(2)), 1, 1.6); for (let n = 1; n < 4; n++) { ell(160, 164, 62 - n * 14, 17 - n * 4, 0, 0.3 + n, 3 + n); ink(ln(t(2)), 0.6, 1); } palm(88, 160, 40, 0.9); palm(236, 162, 42, 0.9); house(322, 172, 44, 34, 0.7); house(-60, 166, 42, 32, 0.7); house(-150, 164, 42, 32, 0.7); house(520, 180, 46, 34, 0.7);
      g.fillStyle = '#3a2d36'; g.fillRect(L, 206, R - L, 400); seg(L, 206, R, 206, SAND, 0.9, 1.6); const k = t(3), kk = t(4);
      at(104, 224, 0, () => { shape([[-48, 0], [-42, 34, -34, 38], [34, 38], [42, 34, 48, 0]]); g.closePath(); fill('#6a4a30'); ink(WOOD, 1, 1.6); for (let n = 0; n < 9; n++) seg(-34 + n * 8, 13 + (n % 3) * 7, -24 + n * 8, 14 + (n % 3) * 7, '60,40,28', 0.9, 1.1); ell(0, 0, 48, 11); fill('#3a261c'); ink(WOOD, 1, 1.6); ell(0, 1.5, 42, 8.4); fill(W(k)); ink(ln(k), 1, 1.3); }); // 整块木头挖的盆
      at(290, 222, 0, () => { shape([[-36, 0], [-44, 26, -22, 42], [22, 42], [44, 26, 36, 0]]); g.closePath(); fill('#5c6076'); ink(PALE, 1, 1.6); for (let n = 0; n < 22; n++) { const x = (RND[n + 300] - 0.5) * 60, y = 13 + RND[n + 330] * 24; seg(x, y, x + 3, y + 1.4, PALE, 0.6, 0.9); } ell(0, 0, 37, 9.4); fill('#3a3e54'); ink(PALE, 1, 1.6); ell(0, 1.2, 30, 6.8); fill(W(kk)); ink(ln(kk), 1, 1.3); }); // 石缸
      pot(196, 262, 26); pot(20, 256, 30); pot(384, 258, 28);
    },
    strike({ s, now }) {
      // 亚伦的杖举起来，打在水上，红色从那一点往两头漫开，直到整条河
      const up = ramp(s, 0.2, 1.4), hit = ramp(s, 1.6, 2), k = ramp(s, 2, 7.2); bank(now, 0.55); redNile(204, 330, now, 226, k * 820); reeds(-420, -40, 210, 40, 28, now, null, 0); reeds(400, 820, 212, 42, 30, now, null, 60);
      king(84, 192, 1.45, 1, now, 1); for (let n = 0; n < 6; n++) foe(46 - n * 15, 190 + (n % 2) * 7, 1, 3.8); moses(262, 188, 1.75); swing(210, 188, lerp(lerp(-0.7, -2, up), 1.1, hit)); one(210, 190, AARON, 7.8, 1, now);
      if (hit > 0.9) { for (let n = 0; n < 4; n++) { const u = ((s - 2) * 0.35 + n / 4 + 1) % 1; ell(233, 232, 10 + u * 90, 3 + u * 16); ink('255,196,180', 0.8 * (1 - u), 1.5); } const u = cl((s - 1.9) / 1.2); if (u < 1) for (let n = 0; n < 16; n++) { const t = -Math.PI * (0.1 + (n / 15) * 0.8); ell(233 + Math.cos(t) * 46 * u, 226 + Math.sin(t) * 40 * u + u * u * 30, 2, 2.6); fill(`rgba(240,150,140,${1 - u})`); } }
    },
    dead({ s, now }) {
      // 红的河面上，鱼一条一条翻过肚皮浮上来，臭气往上冒；打水的人把罐子放下，往后退
      const k = ramp(s, 0.4, 5.4), b = ramp(s, 2.4, 5.6); day(0.45); far(120, 0.7); earth(128, '#33293a', SAND, 0.55); palm(330, 140, 50, 0.85); palm(-80, 142, 50, 0.8); house(-190, 142, 46, 32, 0.6); house(500, 146, 46, 32, 0.6); for (let n = 0; n < 9; n++) { const x = 40 + n * 36; foe(x + b * 10, lerp(160, 139, b), 1, 4.6); if (n % 2 === 0) pot(x + 14, 166, 17); } nile(172, 330, now, BLOOD, BLOODLINE);
      for (let n = 0; n < 26; n++) { const x = -260 + n * 36 + (RND[n] - 0.5) * 20, y = 190 + ((n * 0.618) % 1) * 72, t0 = RND[n + 80] * 0.7, u = ramp(k, t0, t0 + 0.25); if (u < 0.5) fish(x, y + 10 * (1 - u), 1.05, n % 2 ? 1 : -1, now, 0, 0.55 + 0.4 * u); else { ell(x, y + 5, 22, 4); ink(BLOODLINE, 0.6, 1); fish(x, y + Math.sin(now * 1.1 + n) * 1.2, 1.1, n % 2 ? 1 : -1, now, 1); } if (n % 3 === 0) stink(x, y - 8, now, b, 3); }
    },
    copy({ s, now }) {
      // 术士把杖伸进石盆，盆里的清水也变红；法老看着，心外面又包上一层石头
      hall(now, { base: 200, top: 30, w: 28, lit: 0.8 }); const k = ramp(s, 1.4, 4), h = ramp(s, 3.6, 6.6); for (const [x, n] of [[52, 0], [142, 1]]) { const a = ramp(k, n * 0.3, 0.7 + n * 0.3); at(x, 218, 0, () => { shape([[-32, 0], [-34, 24, -18, 28], [18, 28], [34, 24, 32, 0]]); g.closePath(); fill('#5c6076'); ink(PALE, 1, 1.5); ell(0, 0, 32, 8.4); fill('#3a3e54'); ink(PALE, 1, 1.5); ell(0, 1, 27, 6.2); fill(`rgb(${Math.round(lerp(40, 160, a))},${Math.round(lerp(88, 40, a))},${Math.round(lerp(146, 50, a))})`); ink(a > 0.5 ? BLOODLINE : LAMP, 1, 1.2); }); swing(x - 24, 182, 0.95 + Math.sin(now * 1.6 + n) * 0.08, 40, EGY); foe(x - 24, 182, 1, 6.6); }
      king(292, 170, 2.1, 0.5 + h * 0.5, now, 2);
    },
    home({ s, now }) {
      // 法老转过身，背着红的河走回宫里，门在他身后关上
      const k = ramp(s, 0.4, 5), d = ramp(s, 5.2, 6.8), S = [286, 206]; day(0.35); far(150, 0.7); earth(158, '#33293a', SAND, 0.55); palm(286, 172, 50, 0.85); palm(-100, 174, 50, 0.8); pylon(120, 190, 1.08, 2 - d); const Q = curve(S, [240, 212], [150, 212], [120, 178]), [x, y] = Q(k); if (d < 1) { g.save(); if (k > 0.96) { g.beginPath(); g.rect(94 + 22 * d, 40, 52 - 44 * d, 170); g.clip(); } king(x, y, lerp(1.35, 0.72, k), 1, now, 2, 1, [x - lerp(56, 34, k), y + lerp(26, 14, k)]); g.restore(); } for (let n = 0; n < 5; n++) { const [a, b] = Q(cl(k - 0.16 - n * 0.05)); foe(a + 14 + n * 3, b + 8 + (n % 2) * 6, 1, 3.6); }
      nile(222, 330, now, BLOOD, BLOODLINE); prints(Q, k, SAND, 1.3, 0.06); for (const [a, b] of [[60, 246], [170, 238], [300, 250], [380, 240], [-60, 250], [480, 252]]) fish(a, b, 1.05, a % 40 ? 1 : -1, now, 1); moses(334, 206, 1.6); aaron(376, 212, 1.5, now);
    },
    dig({ s, now }) {
      // 红的河在后面；岸上的人用木锄挖坑，土堆起来，坑底渗出一点清水
      const k = ramp(s, 0.3, 6.4); day(0.5); far(108, 0.7); palm(-120, 120, 44, 0.8); palm(446, 120, 46, 0.8); nile(114, 152, now, BLOOD, BLOODLINE); earth(152, '#4a3830', SAND, 0.7); reeds(-420, 820, 158, 22, 40, now, (x) => x > 20 && x < 390, 0);
      const H = [[-120, 196, 1], [180, 184, 0.9], [70, 190, 1], [292, 192, 1.02], [470, 200, 1], [-30, 236, 1.25], [368, 236, 1.2], [560, 236, 1.2], [122, 238, 1.3], [248, 242, 1.32]]; H.forEach(([x, y, z], n) => { const u = cl(k * 1.3 - RND[n] * 0.3), w = ramp(u, 0.66, 1), hit = Math.max(0, Math.sin(now * 3.2 + n * 1.7)) * (s < 6.6 ? 1 : 0.2); shape([[x + 16 * z, y - 2 * z], [x + (24 + 4 * u) * z, y - 18 * z * u - 2, x + (34 + 5 * u) * z, y - z]]); g.closePath(); fill('#7a5a44'); ink(SAND, 1, 1.1); ell(x, y, 22 * z * (0.4 + 0.6 * u), 8.4 * z * (0.4 + 0.6 * u)); fill('#1f1520'); ink(SAND, 1, 1.4); ell(x, y + 2 * z, 15 * z * w, 4.4 * z * w); if (w > 0) { fill('#4a90c8'); ink(LAMP, 1, 1.2); }
        const hx = x - 27 * z, hy = y - 11 * z; foe(hx, hy, 1, 5 * z); at(hx + 5 * z, hy + 2 * z, 0.35 - hit * 0.8, () => { seg(0, 0, 25 * z, -5 * z, WOOD, 1, 2.6 * z); quad([[23 * z, -8 * z], [28 * z, -5 * z], [22 * z, 11 * z], [18 * z, 9 * z]], '#8a6a48', STRAW, 1, 1.1); }); });
    },
    week({ s, now }) {
      // 太阳从河上升起又落下，七次；每过一天，天上多留下一个太阳，河一直是红的
      const T = Math.min(6.999, s / 1.03), d = Math.floor(T), end = s >= 7.3, u = end ? 0.5 : T - d, up = Math.sin(Math.PI * u); sky(1 - up * 0.6); K.dawn(0.7 * up); fade(end ? 0 : 1, () => disc(200 - Math.cos(Math.PI * u) * 176, 152 - up * 112)); far(160, 0.8); g.fillStyle = '#121c38'; g.fillRect(L, 160, R - L, 40); pylon(64, 178, 0.5); palm(330, 174, 44, 0.8); palm(-150, 176, 48, 0.8); palm(520, 176, 48, 0.8); nile(176, 330, now, BLOOD, BLOODLINE);
      for (let n = 0; n < 7; n++) { const q = Math.PI * (0.93 - n * 0.143), a = n < d || end ? 1 : 0; if (a) { const x = 200 + Math.cos(q) * 176, y = 152 - Math.sin(q) * 112; glow(x, y, 40, 0.5, GOLD); light(x, y, 9, GOLD, 0.95); } } for (const [a, b] of [[80, 214], [150, 240], [236, 222], [330, 238], [-60, 226], [460, 226], [560, 244]]) fish(a + Math.sin(now * 0.3 + a) * 5, b, 1, a % 4 ? 1 : -1, now, 1);
    },
    again({ s, now }) {
      // 摩西一个人又走进大殿，站在石头裹着的法老面前说话
      const k = ramp(s, 0.2, 3.2); hall(now); seated(300, 206, 1.2, 1.2, 1, now, 2); for (let n = 0; n < 5; n++) foe(330 + n * 18, 240 + (n % 2) * 9, 1, 3.6); const x = lerp(-20, 128, k); prints((t) => [lerp(-60, x, t), 246], 1, GOLD, 1.2, 0.08); moses(x, 226, 2); if (k > 0.9) say(x + 14, 214, -0.4, now, GOLD, ramp(s, 3, 4), 60, 18, 0.4);
    },
    bedroom({ s, now }) {
      // 宫里的卧房：青蛙从门外的河里进来，跳过地板，跳上床
      room(now, { door: 0, warm: 0.7 }); const X = 22; { const q = g.createLinearGradient(0, 84, 0, 208); q.addColorStop(0, '#10204a'); q.addColorStop(1, '#2a4a7c'); box(X, 84, 66, 124, q, SAND, 1, 1.8); } quad([[X + 1, 152], [X + 65, 148], [X + 65, 207], [X + 1, 207]], '#28508a'); for (let n = 0; n < 9; n++) { const u = X + 6 + RND[n] * 42, v = 158 + n * 5.4; g.beginPath(); g.moveTo(u, v); g.quadraticCurveTo(u + 5, v - 2.4, u + 10, v); ink(LAMP, 0.7, 1); } for (const [u, h] of [[8, 40], [16, 30], [56, 36]]) P.papyrus(X + u, 206, h, now); box(X - 8, 75, 82, 9, '#5a4030', WOOD, 1, 1.3); for (const x of [-120, 520]) column(x, 214, 176, 28); lamp(166, 128, 1, now); box(148, 134, 42, 5, '#5a4030', WOOD, 1, 1.1); bed(270, 224, 1.05);
      const T = [[210, 176], [252, 177], [294, 178], [336, 178], [232, 176], [316, 178]]; for (let n = 0; n < 26; n++) { const u = cl((s - 0.2 - n * 0.19) / 2.4); if (u <= 0) continue; const top = n % 4 === 1 && n < 24, [tx, ty] = top ? T[Math.floor(n / 4)] : [30 + ((n * 61) % 345), 238 + RND[n + 9] * 24], h = (u * 4) % 1; if (u >= 1) hopper(tx, ty, top ? 0.8 : 0.95, n % 3 ? 1 : -1, now, n); else frog(lerp(52, tx, u), lerp(212, top ? (u > 0.75 ? lerp(232, ty, (u - 0.75) * 4) : 232) : ty, u), 0.92, 1, Math.sin(Math.PI * h)); }
    },
    kitchen({ s, now }) {
      // 灶间：烤炉口上、面盆里、罐子上，都蹲着青蛙
      room(now, { door: -1, warm: 1 }); oven(300, 222, 1.25, now); trough(158, 216, 1.25); pot(80, 246, 30); box(170, 112, 86, 5, '#5a4030', WOOD, 1, 1.1); for (const [x, h] of [[186, 18], [212, 14], [238, 18]]) pot(x, 112, h); const S = [[134, 212, 1.05, 1], [180, 210, 1.1, -1], [290, 146, 1, 1], [314, 147, 0.9, -1], [226, 246, 1.15, 1], [270, 252, 1.05, -1], [116, 258, 1.1, 1], [362, 212, 0.85, -1], [212, 98, 0.7, 1], [62, 236, 0.95, 1], [372, 256, 1.1, -1], [154, 204, 0.9, 1], [20, 250, 1.05, 1], [-40, 240, 1, 1], [430, 246, 1, -1], [480, 256, 1.05, -1]]; S.forEach(([x, y, k, d], n) => { const u = cl((s - 0.3 - n * 0.3) / 0.9); if (u <= 0) return; if (u < 1) frog(lerp(x - d * 46, x, u), lerp(250, y, u), k, d, Math.sin(Math.PI * u)); else hopper(x, y, k, d, now, n + 50); });
    },
    onking({ s, now }) {
      // 大殿里，青蛙爬满石阶、座位和放冠的矮几，也爬到臣仆身上
      hall(now, { lit: 0.9 }); seated(200, 206, 1.5, 1.6, 1, now, 1); const S = [[186, 152, 0.8, 1], [222, 152, 0.8, -1], [200, 185, 0.9, 1], [160, 195, 0.9, 1], [246, 195, 0.9, -1], [206, 107, 0.72, 1], [272, 215, 0.62, 1], [304, 215, 0.62, -1], [104, 176, 0.7, -1]]; for (let n = 0; n < 12; n++) { const x = n < 6 ? -58 + n * 25 : 322 + (n - 6) * 25, y = 226 + (n % 2) * 14; foe(x, y, 1, 5.4); const u = cl((s - 0.8 - n * 0.24) / 1); if (u > 0) frog(x + (1 - u) * 24, lerp(262, y - 3, u), 0.72, n % 2 ? 1 : -1, u < 1 ? Math.sin(Math.PI * u) : 0); }
      S.forEach(([x, y, k, d], n) => { const u = cl((s - 0.6 - n * 0.5) / 1); if (u <= 0) return; if (u < 1) frog(lerp(x - d * 60, x, u), lerp(250, y, u), k, d, Math.sin(Math.PI * u)); else hopper(x, y, k, d, now, n + 90); }); for (let n = 0; n < 9; n++) hopper(20 + n * 46, 260 + (n % 2) * 8, 0.95, n % 2 ? 1 : -1, now, n + 130, ramp(s, n * 0.3, 0.6 + n * 0.3));
    },
  };
};

// 推近：哪个布景放大几倍、对准哪一点（x, y）、那一点落在画面多高；一刻里写 cu: 1 就推过去
const NEAR = { snake: [1.7, 235, 225, 140] };
for (const n of Object.keys(NEAR)) START[n].cu = 0;
const closeUp = (K) => { const S = sets(K); for (const [n, [z, x, y, v]] of Object.entries(NEAR)) { const draw = S[n]; S[n] = (o) => { const q = o.p.cu; K.g.save(); K.g.translate(lerp(x, 200, q), lerp(y, v, q)); K.g.scale(lerp(1, z, q), lerp(1, z, q)); K.g.translate(-x, -y); draw(o); K.g.restore(); }; } return S; };
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets: closeUp }, opt);
