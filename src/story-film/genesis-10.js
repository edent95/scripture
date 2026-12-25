// 《创世记》第 10 章故事版的画面：挪亚三个儿子的后代散开到各地。名单不画成名单，画他们各自走到的地方：北边的山和海岛、尼罗河、沙地、两条大河的平原、迦南的山城和海港、东边的山。
// 光的说法照第 9 章：闪的一支 淡金白，含的一支 橙，雅弗的一支 青绿；宁录是含的后代，大一点的深橙。上帝 = 没有轮廓的金光。
// 各说各的语言 = 说话的弧线样子不同（圆的、折线的、点的、波浪的），第 11 章沿用：tongues(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { LEAF, WOODC, arks } from './genesis-kit.js';
import { HAM, JAPH, RND, SHEM, clan } from './legacy/genesis-9.js';

export const NIMROD = '238,118,66', BRICK = '232,196,150';

/** 第 10–12 章共用：说话的弧线、泥砖的房子和村子、城、河 */
export function tongues(K) {
  const { g, at, ell, fill, ink, path, seg } = K, C = clan(K), { box, see } = C;
  /** 说话：几道弧往外走。kind 0 圆弧，1 折线，2 一粒粒的点，3 波浪；不同的语言样子不同 */
  const talk = (x, y, kind, now, c, a = 1, reach = 30, dir = -Math.PI / 2, wide = 0.62) => { if (a <= 0.01) return; for (let n = 0; n < 3; n++) { const q = (now * 0.28 + n / 3) % 1, r = 9 + q * reach, al = 0.95 * Math.sin(Math.PI * q) * a, P = (t, d) => [x + Math.cos(dir + t) * (r + d), y + Math.sin(dir + t) * (r + d)]; if (kind === 2) { for (let m = -3; m <= 3; m++) { ell(...P((m / 3) * wide, 0), 1.3, 1.3); fill(`rgba(${c},${al})`); } continue; } g.beginPath(); for (let m = -12; m <= 12; m++) { const d = kind === 1 ? (Math.abs(((m + 12) % 6) - 3) - 1.5) * 2.2 : kind === 3 ? Math.sin(m * 1.05) * 2 : 0; g.lineTo(...P((m / 12) * wide, d)); } ink(c, al, 1.4); } };
  /** 泥砖小房，平顶，底边中间在 (x, y) */
  const hut = (x, y, w, h, c = '#3a3140', lit = 0.8) => { box(x - w / 2, y - h, w, h, c, BRICK, 0.9, 1); seg(x - w / 2 - 1.5, y - h, x + w / 2 + 1.5, y - h, BRICK, 1, 1.8); for (let q = 5; q < h; q += 5) seg(x - w / 2 + 1, y - h + q, x + w / 2 - 1, y - h + q, BRICK, 0.16, 0.5); box(x - w * 0.14, y - h * 0.55, w * 0.28, h * 0.55, `rgba(${GOLD},${0.7 * lit})`, BRICK, 0.7, 0.7); };
  /** 一片泥砖村子，底在 y；n 几间，z 多大 */
  const village = (x, y, z, n = 6, seed = 0, a = 1) => { if (z > 0.02) see(a, () => { for (let m = 0; m < n; m++) { const q = RND[seed + m], r = RND[seed + m + 40]; hut(x + ((m - (n - 1) / 2) * 15 + (q - 0.5) * 5) * z, y - (m % 2 ? 7 * z : 0), (13 + r * 6) * z, (11 + q * 9) * z); } }); };
  /** 两河流域的泥砖城：直上直下的城墙带一道道扶壁，方的城门，平顶房子，中间一座一层层收进去的阶梯砖台。原点在城门脚下，约 190 宽；k 立起来几成 */
  const town = (x, y, z, k = 1, lit = 1) => { if (k <= 0.01) return; g.save(); g.beginPath(); g.rect(x - 140 * z, y - 130 * z * k, 280 * z, 130 * z * k + 6 * z); g.clip(); at(x, y, 0, () => {
    g.scale(z, z); [[92, 24], [68, 20], [46, 17]].reduce((b, [w, h], n) => { box(-w / 2, b - h, w, h, ['#3a3346', '#423a4c', '#4b4152'][n], BRICK, 1, 1.4); for (let e = -w / 2 + 7; e < w / 2 - 3; e += 8) seg(e, b - h + 3, e, b - 2, BRICK, 0.3, 0.9); return b - h; }, -38); box(-13, -110, 26, 12, '#5a4a52', BRICK, 1, 1.4); box(-3.5, -108, 7, 10, `rgba(${GOLD},${lit})`); path([[-7, -34], [-4, -98], [4, -98], [7, -34]]); g.closePath(); fill('#5d4c50'); ink(BRICK, 0.9, 1); for (let n = 1; n < 12; n++) seg(-7 + n * 0.25, -34 - n * 5.3, 7 - n * 0.25, -34 - n * 5.3, BRICK, 0.6, 0.8);
    for (const [e, w, h] of [[-74, 26, 48], [-50, 22, 40], [54, 24, 44], [78, 22, 52], [-30, 18, 34], [32, 20, 36]]) { box(e - w / 2, -h, w, h, '#332d42', BRICK, 0.9, 1.2); box(e - 2.5, -h + 6, 5, 6, `rgba(${GOLD},${0.85 * lit})`); }
    box(-95, -30, 190, 30, '#4a3c42', BRICK, 1, 1.6); for (let e = -92; e < 90; e += 16) if (Math.abs(e + 4) > 16) box(e, -33, 8, 33, '#574850', BRICK, 0.9, 1); for (const q of [-22, -14, -7]) seg(-94, q, 94, q, BRICK, 0.22, 0.7); for (const e of [-22, 11]) box(e, -40, 11, 40, '#5d4c50', BRICK, 1, 1.3); box(-11, -27, 22, 27, `rgba(${GOLD},${0.55 * lit})`, BRICK, 1, 1.2);
  }); g.restore(); };
  /** 远处的小城：只有墙、三座塔楼和门，笔画少 */
  const fort = (x, y, z, a = 1) => see(a, () => at(x, y, 0, () => { g.scale(z, z); for (const [e, w, h] of [[-26, 20, 40], [2, 26, 56], [30, 18, 36]]) { box(e - w / 2, -h, w, h, '#2a3150', BRICK, 0.8, 2.4); box(e - 3, -h + 9, 6, 8, `rgba(${GOLD},0.9)`); } box(-48, -24, 96, 24, '#3a3140', BRICK, 1, 3); for (const e of [-48, -28, 20, 40]) box(e, -31, 8, 7, '#3a3140', BRICK, 1, 2); box(-7, -17, 14, 17, `rgba(${GOLD},0.8)`); }));
  /** 一条河：P 是中线的点 [x, y, 半宽] */
  const river = (P, now, a = 1) => see(a, () => { const l = P.map(([x, y, w]) => [x - w, y]), r = P.map(([x, y, w]) => [x + w, y]); path([...l, ...[...r].reverse()]); g.closePath(); fill('#24508c'); path(l); ink(LAMP, 0.9, 1.1); path(r); ink(LAMP, 0.9, 1.1); for (let n = 0; n < P.length * 2; n++) { const u = ((n + 0.5) / (P.length * 2)) * (P.length - 1), i = Math.floor(u), f = u - i, w = lerp(P[i][2], P[i + 1][2], f), x = lerp(P[i][0], P[i + 1][0], f) + Math.sin(n * 2.3 + now * 0.8) * w * 0.3, y = lerp(P[i][1], P[i + 1][1], f); seg(x - w * 0.35, y, x + w * 0.35, y, LAMP, 0.55, 0.8); } });
  /** 把几个转折点连成一条平顺的河 */
  const bend = (pts, N = 24) => { const F = C.along(pts.map(([x, y]) => [x, y])); return Array.from({ length: N + 1 }, (_, n) => { const u = n / N, a = F(Math.max(0, u - 0.05)), b = F(Math.min(1, u + 0.05)), [x, y] = F(u); return [(a[0] + b[0] + x) / 3, y, lerp(pts[0][2], pts.at(-1)[2], u ** 1.3)]; }); };
  /** 雪松：一层层平伸的枝 */
  const cedar = (x, y, h) => { path([[x, y], [x + 1, y - h * 0.5], [x - 1, y - h * 0.84]]); ink(WOODC, 1, 2); for (const [dx, dy, w] of [[-0.26, 0.42, 0.34], [0.28, 0.5, 0.32], [-0.2, 0.66, 0.36], [0.18, 0.76, 0.34], [-0.02, 0.92, 0.32]]) { ell(x + dx * h, y - dy * h, w * h, h * 0.075); fill('#1f4448'); ink(LEAF, 0.9, 1); } };
  return { ...C, bend, cedar, fort, hut, river, talk, town, village };
}

export const BEATS = [
  { at: '洪水以后，他们都生了儿子', set: 'start', dur: 7, p: { on: 1 } },
  { at: '雅弗的儿子是歌篾', set: 'north', dur: 7.5, p: { on: 1 } },
  { at: '歌篾生了亚实基拿', set: 'isles', dur: 8, p: { on: 1 } },
  { at: '沿海各国的人', set: 'isles', dur: 7.5, p: { on: 1, live: 1 } },
  { at: '含的儿子是古实', set: 'nile', dur: 7.5, p: { on: 1 } },
  { at: '古实的儿子是西巴', set: 'sands', dur: 7.5, p: { on: 1 } },
  { at: '头一个成为勇士的人', set: 'might', dur: 6.5, p: { on: 1 } },
  { at: '像宁录那样', set: 'hunt', dur: 7, p: { on: 1 } },
  { at: '都在示拿地', set: 'shinar', dur: 8, p: { on: 1 } },
  { at: '到了北边的亚述', set: 'asshur', dur: 8.5, p: { on: 1 } },
  { at: '麦西的后代是路低人', set: 'delta', dur: 8, p: { on: 1 } },
  { at: '迦南生了长子西顿', set: 'port', dur: 7, p: { on: 1 } },
  { at: '各宗族分散开了', set: 'tops', dur: 8, p: { on: 1 } },
  { at: '迦南人的地界从西顿起', set: 'border', dur: 8.5, p: { on: 1 } },
  { at: '希伯所有子孙的祖先', set: 'line', dur: 7.5, p: { on: 1 } },
  { at: '闪的儿子是以拦', set: 'five', dur: 8, p: { on: 1 } },
  { at: '亚法撒生了沙拉', set: 'five', dur: 6.5, p: { on: 1, heir: 1 } },
  { at: '地分开了', set: 'split', dur: 7.5, p: { on: 1 } },
  { at: '约坍生了十三个儿子', set: 'thirteen', dur: 8, p: { on: 1 } },
  { at: '直到东边的山地', set: 'east', dur: 7.5, p: { on: 1 } },
  { at: '地上的各国就是从这些人分出去的', set: 'all', dur: 8.5, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.isles = { on: 0, live: 0 }; START.five = { on: 0, heir: 0 };

// 满地的人和村子：[x, y, 多大, 随机, 离方舟多远]
const SPOTS = (() => { const q = seeded(1010), out = []; for (let n = 0; n < 900 && out.length < 190; n++) { const u = q() ** 0.8, x = L + q() * (R - L), y = 118 + u * 146; if (out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 1.7) < 13 + u * 12)) continue; if (Math.hypot(x - 200, (y - 118) * 1.6) < 34) continue; out.push([x, y, 0.45 + u * 0.7, q(), Math.hypot(x - 200, (y - 118) * 1.6)]); } return out.sort((a, b) => a[1] - b[1]); })();

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, palm, path, ring, seg, ship, sky, water } = K, T = tongues(K);
  const { along, bend, box, cedar, donkey, earth, field, fort, glory, haze, hut, land, lion, longTent, papyrus, plant, pyramid, reedBoat, reeds, river, rock, see, shape, son, sun, talk, tent, town, trail, village } = T, { box: arkBox } = arks(K);
  /** 几点光沿着各自的路走开。W 是一条条路，k 走到几成；回传每点走到哪里 */
  const walk = (W, k, c, now, r = 4, lag = 0.05) => W.map((P, n) => { const F = along(P), t = ease(cl(k * 1.35 - n * lag)), [x, y] = F(t); trail(F, t, c, 0.6, 20, 1.1); if (t > 0.02) son(x, y, c, now, r); return [x, y, t]; });
  const peak = (x, y, w, h, snow = 1) => { path([[x - w / 2, y], [x - w * 0.26, y - h * 0.52], [x - w * 0.1, y - h * 0.72], [x, y - h], [x + w * 0.12, y - h * 0.76], [x + w * 0.3, y - h * 0.44], [x + w / 2, y]]); g.closePath(); fill('#1b2647'); ink(LAMP, 0.8, 1.2); if (snow) { path([[x - w * 0.1, y - h * 0.72], [x, y - h], [x + w * 0.12, y - h * 0.76], [x + w * 0.05, y - h * 0.7], [x, y - h * 0.78], [x - w * 0.05, y - h * 0.68]]); g.closePath(); fill('rgba(226,236,255,0.9)'); } for (const u of [-0.14, 0.02, 0.18]) seg(x + u * w * 0.6, y - h * 0.62, x + u * w * 1.4, y - 3, PALE, 0.24, 0.7); };
  const isle = (x, y, w, h) => { shape([[x - w, y + 3], [x - w * 0.8, y - h * 0.7, x - w * 0.3, y - h], [x + w * 0.2, y - h * 1.15, x + w * 0.6, y - h * 0.7], [x + w * 0.9, y - h * 0.3, x + w, y + 3], [x, y + 8, x - w, y + 3]]); g.closePath(); fill('#2c3350'); ink(LAMP, 0.9, 1.2); for (let n = 1; n < 4; n++) { ell(x, y + 3 + n * 3, w * (1 + n * 0.1), 3 + n, 0, 0.2, Math.PI - 0.2); ink(LAMP, 0.4 - n * 0.09, 0.8); } };
  /** 竖着的弓，弦在左，箭朝右。pull 拉开多少 */
  const bow = (x, y, z, pull, arrow = 1) => at(x, y, 0, () => { g.scale(z, z); const B = () => shape([[-4, -40], [10, -34, 12, -14], [8, 0, 12, 14], [10, 34, -4, 40]]); B(); ink('255,226,158', 1, 6); B(); ink('122,78,44', 1, 3.4); path([[-4, -40], [-4 - pull * 24, 0], [-4, 40]]); ink(LAMP, 1, 1.1); if (arrow) { seg(-4 - pull * 24, 0, 34 - pull * 24, 0, WOODC, 1, 1.8); path([[34 - pull * 24, -3], [43 - pull * 24, 0], [34 - pull * 24, 3]]); g.closePath(); fill('#c6d2ee'); } });

  return {
    start({ now, p }) {
      // 三顶帐篷并排，前面是闪、含、雅弗；一个个儿子的小光从帐篷里出来：闪五个，含四个，雅弗七个。方舟在后面的山上
      const k = p.on; field(158, now, { skip: (x, u) => u > 0.2 && u < 0.9 && x > 10 && x < 390 }); shape([[110, 160], [156, 134, 172, 124], [232, 124], [254, 138, 296, 160]]); g.closePath(); fill('#1a2544'); ink(LAMP, 0.7, 1.1); arkBox(202, 125, 84, { door: 1 });
      [[72, SHEM, 5], [200, HAM, 4], [328, JAPH, 7]].forEach(([x, c, N], m) => { longTent(x, 206, 1.12, 0.9); for (let n = 0; n < N; n++) { const a = ease(cl(k * 2 - m * 0.12 - n * 0.1)); if (a <= 0.01) continue; const tx = x + (n - (N - 1) / 2) * (N > 5 ? 14.5 : 18), ty = 240 + (n % 2) * 8; light(lerp(x, tx, a), lerp(200, ty, a), 3.2, c, cl(a * 3)); } son(x, 216, c, now, 5.6); });
    },
    north({ now, p }) {
      // 北边的雪山地带。七点青绿的光从南边（下面）一起出发，散进山谷；最左边一个走到海边（雅完），最右边一个走进东边的山（玛代）
      const k = p.on; sky(0.9); for (const [x, w, h] of [[-300, 220, 80], [-150, 200, 96], [130, 170, 78], [226, 190, 108], [330, 200, 92], [470, 230, 116], [640, 240, 100], [780, 200, 90]]) peak(x, 176, w, h); earth(174, '#2a2c40', LAMP, 0.7);
      shape([[L, 176], [-60, 176, 58, 178], [72, 196, 40, 214], [0, 236, -60, 300], [L, 300]]); g.closePath(); fill('#204378'); ink(LAMP, 0.9, 1.3); for (let n = 0; n < 6; n++) seg(-300, 188 + n * 13, 30 - n * 14, 188 + n * 13, LAMP, 0.35, 0.8);
      for (const [x, y, h] of [[110, 200, 24], [128, 196, 20], [262, 194, 22], [390, 198, 26], [410, 206, 28], [170, 190, 16], [306, 188, 16], [500, 204, 30], [600, 198, 26]]) cedar(x, y, h);
      const W = [[[196, 262], [130, 236], [66, 206]], [[198, 262], [150, 226], [112, 214]], [[199, 262], [178, 220], [156, 184]], [[200, 262], [204, 216], [204, 186]], [[202, 262], [236, 220], [252, 190]], [[204, 262], [280, 232], [308, 208]], [[206, 262], [300, 250], [370, 190]]];
      walk(W, k, JAPH, now, 4.6).forEach(([x, y, t], n) => { if (n && t > 0.9) tent(x + 18, y - 3, 0.75 * ease((t - 0.9) * 10), 0.9); });
      light(200, 262, 5, JAPH, 1 - k); if (k > 0.8) reedBoat(48, 214, 0.45 * ramp(k, 0.8, 1), now);
    },
    isles({ now, p }) {
      // 右边岸上是歌篾的三个儿子；一条帆船载着雅完的四个后代出海，一个岛上放下一个。第二刻：四个岛上都有了自己的村子，说话的弧线各是各的样子
      const k = p.on, v = p.live, I = [[-14, 158, 40, 22], [84, 176, 44, 28], [152, 236, 48, 26], [262, 176, 40, 24]];
      sky(1); hills(142, L, 160, 0.5); water(0, 7, 0.07, 146); for (const i of I) isle(...i);
      shape([[330, 142], [322, 170, 340, 190], [326, 214, 344, 300], [R, 300], [R, 130], [420, 126, 330, 142]]); g.closePath(); fill('#2a2c40'); ink(LAMP, 0.95, 1.3); cedar(366, 160, 26); cedar(386, 170, 30); cedar(470, 172, 32); cedar(560, 180, 34);
      const t = ease(cl(k * 1.1)), [sx, sy] = along([[320, 206], [240, 206], [200, 200], [120, 206], [40, 200]])(t);
      if (v < 0.98) see(1 - v, () => at(sx, sy, Math.sin(now) * 0.02, () => { g.scale(-0.62, 0.62); ship({ sail: 1 }); }));
      [3, 2, 1, 0].forEach((m, n) => { const [x, y, , h] = I[m], a = ease(cl(t * 5 - 1.2 - n * 0.95)), px = lerp(sx - 12 + n * 9, x, a), py = lerp(sy - 16, y - h - 4 + v * 12, a); if (v > 0.02 && a > 0.9) { village(x + 4, y - h * 0.62, 0.72 * ease(v), 3, m * 9); talk(x - 14, y - h - 6, m, now, JAPH, v, 30); haze(x, y - h, 40, 26, 0.6 * v); } son(lerp(px, x - 14, v * a), lerp(py, y - h - 6, v * a), JAPH, now, 4.2); });
      for (const [x, y, n] of [[352, 196, 0], [378, 214, 1], [360, 240, 2]]) { const a = ease(cl(k * 2.2 - n * 0.3)); tent(x + 18, y + 2, 0.9 * a, 0.9); son(lerp(400, x, a), y, JAPH, now, 4); }
    },
    nile({ now, p }) {
      // 尼罗河从远处弯过来。含的四个儿子从右边走来，一个停在河边（麦西，芦苇和金字塔），一个沿河一直往上游去（古实），一个过河往左边沙地（弗），一个留在右边有山的地（迦南）
      const k = p.on; field(142, now, { grass: 0, day: 0.34, soil: '#3a3338' }); pyramid(96, 146, 0.34, 0.9); pyramid(128, 146, 0.22, 0.9);
      river(bend([[262, 142, 1.5], [214, 156, 4], [246, 176, 8], [176, 206, 15], [210, 236, 22], [150, 290, 38]]), now);
      reeds(196, 236, 246, 30, 9, now, null, 10); reeds(106, 142, 214, 24, 7, now, null, 60); for (const [x, y, h] of [[84, 192, 34], [66, 200, 30], [268, 196, 30]]) palm(x, y, h, 0.9);
      for (const [x, w, h] of [[352, 120, 30], [440, 160, 40], [600, 200, 44]]) { shape([[x - w / 2, 152], [x - w * 0.2, 152 - h, x, 152 - h], [x + w * 0.25, 150 - h, x + w / 2, 152]]); g.closePath(); fill('#24304f'); ink(LAMP, 0.7, 1.1); } cedar(340, 168, 20); cedar(362, 176, 24); cedar(384, 170, 22);
      for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(-60 + n * 8, 176 + n * 16); g.quadraticCurveTo(10 + n * 8, 166 + n * 16, 62 - n * 6, 178 + n * 16); ink(BRICK, 0.5, 1); }
      const a = ramp(k, 0.75, 1); if (a > 0) { village(286, 224, 0.75 * a, 2, 5); village(290, 152, 0.4 * a, 3, 9); tent(16, 210, 1.1 * a, 0.9); tent(62, 232, 0.9 * a, 0.9); village(372, 206, 0.75 * a, 3, 20); }
      walk([[[396, 250], [320, 230], [262, 222]], [[398, 250], [310, 214], [280, 178], [268, 150]], [[400, 250], [280, 250], [170, 238], [40, 218]], [[402, 250], [372, 226], [346, 206]]], k, HAM, now, 5, 0.1);
    },
    sands({ now, p }) {
      // 一重一重的沙丘。古实的五个儿子散到沙丘之间的水边，其中一个（拉玛）的两个儿子又走得更远，牵着驴
      const k = p.on, D = (m) => (x) => 150 + m * 26 + Math.sin(x * (0.013 - m * 0.001) + m * 2.1) * (11 - m) + Math.sin(x * 0.031 + m) * 3; sky(0.95); dawn(0.35);
      ['#3c3240', '#46383f', '#4e3e42', '#574643'].forEach((c, m) => { land(D(m), L, R, c, '236,204,156'); for (const [x, y] of [[62, 0], [330, 1], [120, 2]]) if (y === m) { ell(x + 24, D(m)(x + 24) + 9, 24, 4.6); fill('#2f64a4'); ink(LAMP, 1, 1); palm(x, D(m)(x) + 8, 34 + m * 4, 0.95); palm(x + 9, D(m)(x) + 10, 26 + m * 4, 0.9); } });
      const Y = (m, x) => D(m)(x) + 5, X0 = 230, Y0 = 272, Q = [[86, 0], [306, 1], [152, 2], [214, 1], [300, 3]].map(([x1, m], n) => { const a = ease(cl(k * 1.7 - n * 0.1)), y1 = Y(m, x1); trail((u) => [lerp(X0, x1, u), lerp(Y0, y1, u)], a, HAM, 0.6, 16, 1.1); if (a > 0.85) tent(x1 + 21, y1 + 2, (0.8 + m * 0.12) * ramp(a, 0.85, 1), 0.9); son(lerp(X0, x1, a), lerp(Y0, y1, a) - 3, HAM, now, 4.6); return [x1, y1]; });
      const f = ease(cl(k * 2.4 - 1.35)); if (f > 0.01) for (const [d, e] of [[0, 0], [1, 8]]) { const x = lerp(Q[3][0], 372 - d * 44, f), y = Y(0, x) + e; donkey(x - 14, y + 2, 0.4, now * (f < 0.98 ? 5 : 0), 1); son(x + 8, y - 6, HAM, now, 3.6); }
    },
    might({ now, p }) {
      // 一群一样大的橙光里，有一点越长越大：宁录。他旁边立起一张弓、一根长矛，别的光都朝他围过来
      const k = ease(p.on), X = 200, Y = lerp(224, 196, k); field(176, now, { day: 0.3, skip: (x, u) => u < 0.7 && x > 60 && x < 340 }); town(-90, 180, 0.4);
      for (let n = 0; n < 26; n++) { const a = (n / 26) * Math.PI * 1.1 - 0.15, r = lerp(170, 104, k) + RND[n + 30] * 34; light(X + Math.cos(a) * r, 226 + Math.sin(a) * r * 0.26, 2.8 + RND[n], HAM, 0.9); }
      haze(X, Y, 150 * k, 90 * k, 1.1 * k, NIMROD); bow(X + 52, lerp(230, 188, k), lerp(0.3, 1.25, k), 0, 0); at(X - 50, 236, -0.06, () => { const h = lerp(20, 104, k); seg(0, 0, 0, -h, WOODC, 1, 3); path([[-6, -h], [0, -h - 22], [6, -h]]); g.closePath(); fill('#c6d2ee'); ink(LAMP, 1, 1); });
      light(X, Y, lerp(3.4, 11, k), NIMROD, 1); for (let n = 1; n < 3; n++) ring(X, Y, lerp(3.4, 11, k) + n * 7 * k, NIMROD, 0.6 * k - n * 0.12, 1.2);
    },
    hunt({ s, now }) {
      // 河边的芦苇里一头狮子跑出来；宁录拉开弓，箭飞过去，狮子停下、暗了。上帝的光在上面看着（「在耶和华面前」）
      const d = ramp(s, 0.2, 1.8), f = ramp(s, 2.6, 3.3), e = ramp(s, 3.3, 4.6); field(158, now, { day: 0.32, skip: (x, u) => u > 0.8 }); glory(200, 34, 0.9, now, 54); reeds(300, 420, 176, 44, 14, now, null, 100); reeds(-60, 20, 186, 40, 9, now, null, 200);
      see(1 - 0.5 * e, () => at(lerp(392, 306, ramp(s, 0, 2.8)), 236, 0, () => { g.scale(-1, 1); lion(0, 0, 0.78, now * (1 - e)); }));
      reeds(372, 480, 262, 40, 8, now, null, 40);
      haze(76, 204, 80, 50, 0.8, NIMROD); bow(112, 200, 1.05, d * (1 - ramp(s, 2.5, 2.65)), s < 2.6 ? 1 : 0); light(76, 206, 9, NIMROD, 1); ring(76, 206, 16, NIMROD, 0.6, 1.1);
      if (f > 0) { const Y = (u) => 200 - Math.sin(Math.PI * f * u) * 12 + f * u * 6, x = lerp(140, 292, f); at(x, Y(1), lerp(-0.12, 0.16, f), () => { seg(-34, 0, 0, 0, WOODC, 1, 2); path([[0, -3.4], [10, 0], [0, 3.4]]); g.closePath(); fill('#c6d2ee'); for (const t of [-1, 1]) seg(-34, 0, -41, t * 4, LAMP, 1, 1.4); }); if (f < 1) trail((u) => [lerp(140, x, u), Y(u)], 1, LAMP, 0.5, 14, 0.9); }
    },
    shinar({ now, p }) {
      // 两条大河中间的平原。宁录的光沿河走，走到一处，一座泥砖城从地里立起来：巴别、以力、亚甲、甲尼
      const k = p.on; field(132, now, { grass: 0, day: 0.3, soil: '#3a3338' });
      river(bend([[96, 132, 1.5], [60, 156, 5], [96, 186, 9], [30, 224, 16], [70, 290, 28]]), now); river(bend([[316, 132, 1.5], [340, 160, 5], [306, 190, 9], [372, 230, 16], [330, 290, 28]]), now);
      for (const [x, y, h] of [[118, 176, 22], [286, 172, 22], [350, 206, 28], [20, 196, 28]]) palm(x, y, h, 0.85);
      [[206, 160, 0.3], [140, 196, 0.38], [262, 200, 0.4], [196, 250, 0.52]].forEach(([x, y, z], n) => { const a = ease(cl(k * 4.4 - n)); haze(x, y - 16, 140 * z * a, 80 * z * a, 0.7 * a); town(x, y, z, a); });
      const [x0, y] = along([[206, 134], [206, 164], [140, 202], [262, 206], [200, 258]])(k), x = x0 + 30 * k; light(x, y + 2, 6.4, NIMROD, 1); ring(x, y + 2, 12, NIMROD, 0.6, 1);
    },
    asshur({ now, p }) {
      // 他从平原（近处）沿着一条河往北走进丘陵：先立起尼尼微，再是利河伯城、迦拉，最后在尼尼微和迦拉中间立起一座最大的：利鲜
      const k = p.on; field(128, now, { grass: 0, day: 0.26, soil: '#30303f' }); for (const [x, w, h] of [[-260, 260, 60], [-60, 240, 54], [96, 200, 44], [330, 220, 58], [520, 260, 64], [720, 240, 56]]) { shape([[x - w / 2, 132], [x - w * 0.2, 130 - h, x, 130 - h], [x + w * 0.22, 128 - h, x + w / 2, 132]]); g.closePath(); fill('#1c2747'); ink(LAMP, 0.7, 1.1); }
      river(bend([[250, 128, 1.5], [306, 150, 5], [282, 182, 9], [352, 220, 15], [330, 290, 26]]), now); for (const [x, y, h] of [[330, 164, 20], [350, 172, 22], [16, 176, 24], [-60, 180, 26], [430, 180, 26]]) cedar(x, y, h);
      const S = [[86, 172, 0.36, 0], [246, 164, 0.3, 0.9], [276, 232, 0.4, 1.7], [160, 218, 0.72, 2.9]]; for (const m of [0, 1, 3, 2]) { const [x, y, z, d] = S[m], a = ease(cl(k * 4.2 - d)); haze(x, y - 20, 150 * z * a, 80 * z * a, 0.8 * a); town(x, y, z, a); }
      const W = along([[60, 268], [40, 210], [86, 180], [246, 172], [262, 240], [160, 240]]), [x, y] = W(k); trail(W, k, NIMROD, 0.55, 46, 1.2); light(x, y, 6.4, NIMROD, 1); ring(x, y, 12, NIMROD, 0.6, 1);
    },
    delta({ now, p }) {
      // 尼罗河快到海的地方分成七股。麦西的七族一族一股，顺水散开，在水边搭起芦苇棚；其中一族又有人沿着海边往右走去：非利士人
      const k = p.on; sky(0.9); earth(160, '#2c3340', LEAF, 0.7); g.fillStyle = '#204378'; g.fillRect(L - 300, 128, R - L + 600, 34); for (let n = 0; n < 4; n++) { g.beginPath(); for (let x = L; x <= R; x += 8) g.lineTo(x, 130 + n * 8 + Math.sin(x * 0.05 + now + n) * 1.2); ink(LAMP, 0.8 - n * 0.15, 0.9); } seg(L, 162, R, 162, BRICK, 0.7, 1.2);
      const B = [-3, -2, -1, 0, 1, 2, 3].map((m) => [[200, 268, 9], [200 + m * 14 + (m % 2 ? 8 : -6), 236, 6], [200 + m * 34 - (m % 2 ? 9 : -7), 208, 4], [200 + m * 46 + (m % 2 ? 8 : -6), 184, 3.4], [200 + m * 58, 162, 5]]);
      river([[200, 300, 30], [200, 284, 20], [200, 266, 12]], now); for (const b of B) river(bend(b, 14), now);
      for (const b of B) for (const [i, d] of [[3, 9], [2, -9]]) papyrus(b[i][0] + d, b[i][1] + 6, 14, now);
      const pos = B.map((b, m) => { const a = ease(cl(k * 1.7 - 0.06 * Math.abs(m - 3))), [x, y] = along(b.map(([p0, p1]) => [p0, p1]))(a * 0.8), e = ramp(a, 0.9, 1); if (e > 0) at(x + 13, y + 4, 0, () => { g.scale(e * 0.8, e * 0.8); g.beginPath(); g.moveTo(-10, 0); g.quadraticCurveTo(-9, -15, 0, -16); g.quadraticCurveTo(9, -15, 10, 0); g.closePath(); fill('#5a4a28'); ink('226,194,112', 1, 1.2); for (const q of [-5, 0, 5]) seg(q, -1, q * 0.6, -14, '226,194,112', 0.6, 0.8); }); return [x, y]; });
      const f = ease(cl(k * 2.6 - 1.6)); if (f > 0.01) { const F = along([pos[5], [316, 168], [388, 166]]), [x, y] = F(f); trail(F, f, HAM, 0.8, 16, 1.3); if (f > 0.9) tent(x - 22, y + 6, 0.7, 0.9); son(x, y, HAM, now, 4); }
      for (const [x, y] of pos) son(x, y - 2, HAM, now, 4.2);
    },
    port({ now, p }) {
      // 海港：平顶的泥砖房子靠着水，一条船进来靠岸，岸上是西顿的光；另一点光（赫）往长着雪松的山上去
      const k = p.on; sky(1); for (const [x, w, h] of [[250, 200, 74], [360, 210, 104], [520, 240, 96], [700, 260, 110]]) peak(x, 176, w, h, h > 90); water(0, 7, 0.08, 176);
      shape([[176, 176], [170, 196, 186, 212], [178, 240, 206, 300], [R, 300], [R, 172], [260, 168, 176, 176]]); g.closePath(); fill('#2d2e42'); ink(BRICK, 0.95, 1.4); for (const [x, y, h] of [[336, 172, 30], [360, 164, 32], [384, 174, 34], [300, 176, 24], [430, 180, 34], [500, 176, 34]]) cedar(x, y, h);
      [[206, 206, 24, 24], [232, 200, 22, 30], [258, 208, 26, 22], [222, 226, 26, 22], [252, 232, 24, 26], [282, 222, 24, 20]].forEach(([x, y, w, h], n) => { const a = ease(cl(k * 3 - n * 0.18)); if (a > 0.02) hut(x, y, w, h * a); });
      box(134, 214, 58, 6, '#4a3a34', WOODC, 1, 1.2); for (const x of [140, 158, 176]) seg(x, 220, x, 232, WOODC, 1, 2); at(lerp(-10, 92, ease(cl(k * 1.4))), 222, Math.sin(now) * 0.02, () => { g.scale(0.72, 0.72); ship({ sail: lerp(1, 0.2, ramp(k, 0.7, 1)) }); }); jar(182, 214, 13, 1); jar(171, 214, 11, 1);
      son(206, 238, HAM, now, 5.6); const F = along([[214, 240], [280, 246], [330, 214], [352, 178], [350, 150]]), t = ease(cl(k * 1.5 - 0.4)), [x, y] = F(t); trail(F, t, HAM, 0.7, 26, 1.2); if (t > 0.95) tent(x + 22, y + 4, 0.8, 0.9); if (t > 0.01) son(x, y, HAM, now, 4.6);
    },
    tops({ now, p }) {
      // 迦南的山地：九个山头，九点光从中间散开，各上一个山头，山头上亮起一座小城
      const k = p.on, H = [[60, 150, 90], [150, 140, 100], [250, 144, 100], [346, 150, 90], [20, 206, 110], [116, 204, 100], [286, 202, 110], [388, 208, 100], [202, 194, 90]], pos = []; sky(0.95); hills(130, L, R, 1); earth(138, '#252a42', PALE, 0.5);
      const more = [[-90, 160, 130], [-230, 170, 150], [500, 164, 140], [640, 176, 160], [-160, 220, 150], [520, 226, 150], [700, 230, 150]];
      [...H.map((h, n) => [...h, n]), ...more].sort((a, b) => a[1] - b[1]).forEach(([x, y, w, n]) => { const P = [[x - w * 0.7, y + 40], [x - w * 0.5, y + 4, x - w * 0.24, y], [x + w * 0.24, y], [x + w * 0.5, y + 4, x + w * 0.7, y + 40]]; shape(P); g.closePath(); fill('#2a3150'); shape(P); ink(LEAF, 0.6, 1.2); for (let m = 1; m < 5; m++) { const e = m * 7; seg(x - w * (0.26 + m * 0.06), y + e, x + w * (0.26 + m * 0.06), y + e, BRICK, 0.26, 0.9); } for (const d of [-0.3, 0.32]) plant('round', x + w * d, y + 16, 0.4, now, x);
        if (n === undefined) return; const a = ease(cl(k * 1.8 - n * 0.08)), v = ramp(a, 0.85, 1); if (v > 0) { haze(x, y - 14, 46 * v, 26 * v, 0.7 * v); box(x - 24, y - 9 * v, 48, 9 * v, '#3f3646', BRICK, 1, 1.1); village(x + 3, y - 8, 0.62 * v, 3, n * 5); } pos[n] = [x, y, a]; });
      for (const [x, y, a] of pos) { if (a < 0.98) trail((u) => [lerp(200, x, u), lerp(256, y, u)], 1, HAM, 0.5, 12, 1); son(lerp(200, x, a), lerp(256, y - 4, a) - Math.sin(Math.PI * a) * 6 + 12 * ramp(a, 0.9, 1), HAM, now, 3.8); } light(200, 258, 5.4, HAM, 1);
    },
    border({ now, p }) {
      // 从高处往下看这片地：左边是海。一道金线从北边的西顿沿海边往南画到迦萨，再折向右边，到死海边上那几座城
      const k = p.on, CO = [[150, 40], [142, 74], [150, 104], [134, 136], [138, 170], [116, 214], [96, 246]]; g.fillStyle = '#1d3f72'; g.fillRect(L - 300, -500, R - L + 600, 1300); for (let n = 0; n < 40; n++) { g.beginPath(); const y = -90 + n * 10; for (let x = L; x <= R; x += 9) g.lineTo(x, y + Math.sin(x * 0.05 + now * 0.8 + n * 1.4) * 1.4); ink(LAMP, 0.28, 0.8); }
      const coast = [[190, -400], [172, -20], ...CO, [70, 300], [60, 700], [R + 300, 700], [R + 300, -400]]; path(coast); g.closePath(); fill('#2e3044'); path(coast.slice(0, 11)); ink(BRICK, 1, 1.8);
      for (let n = 0; n < 62; n++) { const x = 168 + RND[n + 300] * 640, y = -80 + RND[n + 400] * 350; if ((x < 304 && x > 258 && y > 30) || Math.hypot(x - 306, y - 206) < 46) continue; path([[x - 9, y + 5], [x - 2, y - 5], [x + 3, y], [x + 7, y - 4], [x + 13, y + 5]]); ink(PALE, 0.42, 1); }
      ell(275, 48, 9, 13); fill('#24508c'); ink(LAMP, 0.9, 1); river(bend([[276, 56, 1.4], [282, 100, 2], [274, 140, 2.4], [284, 178, 3]]), now); shape([[284, 176], [300, 184, 296, 206], [304, 232, 288, 244], [272, 240, 276, 212], [272, 186, 284, 176]]); g.closePath(); fill('#2f64a4'); ink(LAMP, 1, 1.2);
      const F = along([...CO.slice(0, 6).map(([x, y]) => [x + 10, y]), [118, 232], [180, 238], [240, 252], [310, 250], [332, 216]]), pts = []; for (let u = 0; u < k; u += 0.01) pts.push(F(u)); pts.push(F(k)); if (pts.length > 1) { path(pts); ink('255,226,158', 0.3, 7); path(pts); ink('255,226,158', 1, 2.2); }
      for (const [x, y, t] of [[168, 42, 0], [136, 226, 0.52], [312, 238, 0.86], [330, 224, 0.9], [318, 206, 0.95], [336, 192, 0.985]]) { const a = ease(cl((k - t) * 60 + (t ? 0 : 1))); if (a > 0.02) { haze(x, y - 4, 26 * a, 20 * a, 0.9 * a); village(x, y + 4, 0.55 * a, 2, Math.round(x)); } }
      son(...F(k), HAM, now, 5);
    },
    line({ now, p }) {
      // 夜里一条路。闪的光在近处，后代一个接一个沿着路往远处亮过去，中间希伯那一点带着光圈，最远处天边有一点金光，还没有走到
      const k = p.on, F = ((u) => [lerp(70, 340, u) + Math.sin(u * 5.6) * 26 * (1 - u), lerp(246, 160, u ** 1.25)]); sky(1); hills(156, L, R, 1); earth(156, '#262a3e', PALE, 0.6);
      { const pts = []; for (let u = 0; u <= 1.001; u += 0.02) pts.push(F(u)); for (const e of [-1, 1]) { path(pts.map(([x, y], n) => [x + e * lerp(3, 0, n / 50), y + e * lerp(9, 1, n / 50)])); ink(BRICK, 0.5, 1); } }
      longTent(56, 224, 1.05, 0.9); tent(330, 226, 1.4, 0.8); tent(226, 200, 0.9, 0.8); haze(344, 154, 90 * k, 44 * k, 1.2 * k);
      for (let n = 1; n < 15; n++) { const u = n / 15, [x, y] = F(u), a = ease(cl((k * 1.1 - u) * 9)), r = lerp(4.4, 1.7, u); if (a > 0.3) light(x, y, r, SHEM, a); else ring(x, y, r, PALE, 0.4, 0.8); if (n === 4) for (let m = 1; m < 4; m++) ring(x, y, r + m * 4.5 * a, SHEM, a * (0.8 - m * 0.17), 1.2); }
      if (k > 0.9) light(344, 157, 3, GOLD, ramp(k, 0.9, 1)); son(70, 246, SHEM, now, 6.4);
    },
    five({ now, p }) {
      // 闪的五个儿子：右边高山（以拦），河边的城（亚述），中间留在近处的（亚法撒），左边两处；最左边那个（亚兰）又分出四个。第二刻：中间那个往下传，沙拉、希伯
      const k = p.on, h = p.heir; sky(0.95); hills(150, L, R, 0.9); peak(352, 160, 150, 78); peak(450, 160, 180, 92); earth(156, '#2b2b3e', BRICK, 0.6); river(bend([[262, 156, 1.6], [286, 172, 4], [258, 196, 8], [312, 236, 14], [290, 300, 24]]), now); town(250, 178, 0.32, ramp(k, 0.5, 0.9)); for (const [x, y, z] of [[40, 176, 24], [148, 172, 20], [-60, 190, 28]]) palm(x, y, z, 0.85);
      tent(154, 188, 0.8 * ramp(k, 0.8, 1), 0.9); tent(378, 188, 0.8 * ramp(k, 0.8, 1), 0.9);
      const E = walk([[[200, 262], [320, 232], [356, 184]], [[200, 262], [240, 220], [244, 188]], [[200, 262], [196, 246], [184, 232]], [[200, 262], [150, 216], [132, 186]], [[200, 262], [110, 240], [58, 206]]], k, SHEM, now, 5, 0.06);
      for (let n = 0; n < 4; n++) { const a = ease(cl(k * 3 - 2.05 - n * 0.06)), [x, y] = E[4], tx = [10, 28, 80, 94][n], ty = [228, 184, 180, 236][n]; if (a > 0.01) { trail((u) => [lerp(x, tx, u), lerp(y, ty, u)], a, SHEM, 0.6, 6, 1); tent(tx + 15, ty + 2, 0.6 * a, 0.9); light(lerp(x, tx, a), lerp(y, ty, a), 3, SHEM, 1); } }
      if (h > 0.01) { const S = [[184, 232], [130, 246], [66, 256]]; haze(184, 232, 50 * h, 30 * h, h); for (const n of [1, 2]) { const a = ease(cl(h * 2.2 - (n - 1))); if (a <= 0.01) continue; const [x0, y0] = S[n - 1], [x1, y1] = S[n], P = (u) => [lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(Math.PI * u) * 9], [x, y] = P(a); trail(P, a, '255,226,158', 0.95, 12, 1.6); if (a > 0.9) longTent(x + 2, y - 8, 0.55 * ramp(a, 0.9, 1), 0.95); haze(x, y, 44, 28, 0.8 * a); son(x, y, SHEM, now, n === 2 ? 6 : 5); } }
    },
    split({ now, p }) {
      // 希伯和两个儿子站在路口；后面满地的人本来聚在一处，从中间分开，一半往左、一半往右，中间空出一条地
      const k = ease(p.on), D = 88 * k; sky(0.95); hills(140, L, R, 1); earth(142, '#292b3f', PALE, 0.55);
      for (let n = 0; n < 120; n++) { const u = RND[n + 500], e = n % 2 ? 1 : -1, q = RND[n + 620], y = 150 + u * 100, x = 200 + e * (6 + q * (70 + u * 40) + D * (0.35 + u * 0.75) + k * q * 90); if (n % 13 === 4) tent(x + 12, y + 3, (0.4 + u * 0.5) * k, 0.9); light(x, y, 1.5 + u * 1.7, SHEM, 0.9); }
      const s = ramp(p.on, 0.3, 0.9); haze(200, 186, 50, 34, 0.9); son(200, 186, SHEM, now, 6.6); for (const e of [-1, 1]) { trail((u) => [200 + e * 22 * u * s, 186 + 42 * u * s], 1, '255,226,158', 0.9 * s, 8, 1.2); son(200 + e * 22 * s, 186 + 42 * s, SHEM, now, 4.6); }
    },
    thirteen({ now, p }) {
      // 约坍的十三个儿子排成一长队，牵着驴，走过沙地，一个个在路边停下、支起帐篷
      const k = p.on, h = (x) => 206 + Math.sin(x * 0.012 + 1) * 14 + Math.sin(x * 0.03) * 3; sky(1); hills(168, L, R, 0.9); land((x) => h(x) - 30 + Math.sin(x * 0.02) * 5, L, R, '#3a323f', '222,190,140'); land(h, L, R, '#463a42', '236,204,156');
      for (const [x, z] of [[40, 34], [330, 40], [470, 38], [-120, 38], [610, 36]]) palm(x, h(x) - 20, z, 0.85);
      for (let n = 0; n < 13; n++) { const tx = 20 + n * 30, a = ease(cl(k * 1.5 - (12 - n) * 0.035)), x = lerp(tx - 420, tx, a), up = n % 2 === 0, y = h(x) + (up ? 6 : 36); tent(tx + 15, h(tx) + (up ? 4 : 34), (up ? 0.72 : 0.92) * ramp(a, 0.95, 1), 0.9); if (n % 4 === 1) donkey(x - 14, y + 5, 0.38, now * (a < 0.98 ? 6 : 0), 1); light(x, y - 3, 4.2, SHEM, 1); ring(x, y - 3, 7.6, SHEM, 0.5, 0.8); }
      son(lerp(-60, 200, ease(cl(k * 1.4))), 262, SHEM, now, 6);
    },
    east({ now, p }) {
      // 他们住的地方：从左边的帐篷起，一处处火光往右亮过去，一直到东边的山脚；太阳从那边的山后面升起来
      const k = p.on, h = (x) => 196 - cl((x - 230) / 200) * 26 + Math.sin(x * 0.02) * 4; sky(1 - 0.7 * k); dawn(0.85 * k); sun(318, lerp(150, 84, ease(k)), 14, now, cl(k * 2)); for (const [x, w, hh] of [[300, 190, 78], [388, 200, 96], [500, 230, 110], [650, 240, 104], [780, 200, 96]]) peak(x, 180, w, hh, 0); land(h, L, R, '#38323f', '236,204,156');
      const F = (u) => { const x = lerp(-10, 380, u); return [x, h(x) + 26 + Math.sin(u * 9) * 8]; }; trail(F, k, '255,226,158', 0.85, 44, 1.3);
      for (let n = 0; n < 9; n++) { const u = n / 8.4, [x, y] = F(u), a = ease(cl((k * 1.08 - u) * 7)); if (a <= 0.02) continue; tent(x + 14, y - 8, (1.05 - u * 0.25) * a, 0.95); haze(x, y, 36 * a, 24 * a, 0.7 * a); light(x, y - 2, 3.8, SHEM, a); } for (const x of [-180, -90, 470, 560]) tent(x, h(x) + 22, 0.9, 0.8); rock(30, 258, 26, 12); plant('grass', 250, 250, 0.8, now, 2);
    },
    all({ now, p, half }) {
      // 从停方舟的那座山往外看，满地都亮起来：三种颜色的光，各有各的帐篷、村子、城、船。从山脚一圈圈亮到天边
      const k = p.on, f = ease(k) * k * 640; sky(1); hills(114, L, R, 1); earth(114, '#252a40', PALE, 0.5); shape([[118, 118], [164, 92, 178, 82], [224, 82], [240, 94, 284, 118]]); g.closePath(); fill('#1a2544'); ink(LAMP, 0.9, 1.2); haze(200, 80, 90, 40, 0.8); arkBox(201, 83, 66, { door: 1 });
      shape([[320, 236], [360, 214, 460, 218], [620, 224, R, 206], [R, 300], [300, 300, 320, 236]]); g.closePath(); fill('#204378'); ink(LAMP, 0.9, 1.2); at(368, 252, 0, () => { g.scale(0.4, 0.4); see(ramp(f, 200, 330), () => ship({})); });
      river(bend([[130, 118, 1.2], [104, 146, 3], [130, 180, 6], [66, 222, 11], [90, 290, 20]]), now);
      for (const [x, y, z, q, d] of SPOTS) { if (Math.abs(x - 200) > half + 30 || (x > 316 && y > 208) || (Math.abs(x - 104) < 24 && y < 200)) continue; const a = cl((f - d) / 40); if (a <= 0.01) continue; const c = q < 0.36 ? JAPH : q < 0.68 ? HAM : SHEM, big = (q * 100) % 1; if (big > 0.8) fort(x, y + 3, 0.3 * z, a); else if (big > 0.6) village(x + 6, y + 3, 0.45 * z, 2, Math.floor(q * 90), a); else if (big > 0.2) tent(x + 13 * z, y + 2, 0.62 * z * a, 0.95); light(x, y, 2.5 * z + 0.6, c, a); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
