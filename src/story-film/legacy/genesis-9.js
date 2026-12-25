// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 9 章故事版的画面：赐福与吃肉的规矩、以彩虹为记号的约、三个儿子、葡萄园与帐棚、咒诅与祝福、挪亚的岁数。
// 光的说法（全书一致，见 genesis-kit.js）：上帝 = 没有轮廓的金光；人 = 金一类的光点，挪亚大一点、带光圈；流人血的 = 红光；死了 = 只剩一圈。
// 从这一章起三个儿子要分得开（第 10、11 章沿用）：闪 淡金白，含 橙，雅弗 青绿；含的儿子迦南 = 小一点的橙。
// 醉酒那一段只画帐篷、葡萄藤、酒罐和倒着走去盖上的那件外衣。第 10–12 章共用的零件也在这里：clan(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { LEAF, RED, WOODC, arks, props } from '../genesis-kit.js';
import { exodusProps } from './exodus-1.js';

export const SHEM = '255,240,208', HAM = '244,152,84', JAPH = '118,214,190', SOIL = '#34323d';
export const RND = (() => { const r = seeded(9009); return Array.from({ length: 900 }, () => r()); })();

/** 第 9–12 章共用的零件 */
export function clan(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg, hills } = K, G = props(K), X = exodusProps(K);
  const { haze, shape, ground } = G, see = X.fade, { box, quad } = X;
  /** 上帝：没有样子、没有圆面的一团金光（和第 8 章同一画法） */
  const glory = (x, y, k, now, r = 62) => { if (k <= 0.01) return; haze(x, y, r * 2.7, r * 1.3, 1.5 * k); haze(x, y, r * 0.9, r * 0.6, 1.5 * k, '255,240,204'); for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU, q = r * 0.34 + 4 * Math.sin(now + n * 1.7), b = r * (n % 2 ? 0.78 : 1.04) + 4 * Math.sin(now * 0.8 + n); seg(x + Math.cos(a) * q, y + Math.sin(a) * q * 0.8, x + Math.cos(a) * b, y + Math.sin(a) * b * 0.8, '255,232,176', 0.5 * k, 0.9); } };
  /** 沿一条折线走：q 从 0 到 1 */
  const along = (P) => { const D = P.slice(1).map((b, n) => Math.hypot(b[0] - P[n][0], b[1] - P[n][1])), S = D.reduce((a, b) => a + b, 0); return (q) => { let d = cl(q) * S; for (let n = 0; n < D.length; n++) { if (d <= D[n] || n === D.length - 1) { const k = Math.min(1, d / D[n]); return [lerp(P[n][0], P[n + 1][0], k), lerp(P[n][1], P[n + 1][1], k)]; } d -= D[n]; } return P.at(-1); }; };
  /** 一串小点，走到 t 为止 */
  const trail = (P, t, c, a = 0.9, n = 26, r = 1.3) => { for (let i = 0; i <= n; i++) { const q = i / n; if (q > t) break; const [x, y] = P(q); ell(x, y, r, r); fill(`rgba(${c},${a})`); } };
  /** 葡萄：一根木桩，藤缠上去，叶子和一串串葡萄。k 长到几成 */
  const vine = (x, y, z, k, now, t = 0) => { if (k <= 0.02) return; at(x, y, 0, () => { g.scale(z, z); seg(0, 2, 0, -36, WOODC, 0.9, 2); const w = Math.sin(now * 0.9 + t) * 0.8, top = -34 * k; g.beginPath(); for (let q = 0; q <= 1.001; q += 0.05) g.lineTo(Math.sin(q * 9) * 3.6, q * top); ink('150,120,80', 1, 1.8); const F = [[-11, -14], [10, -18], [-13, -26], [12, -30], [-5, -37], [6, -39], [-19, -21], [19, -24]]; F.forEach(([fx, fy], n) => { const e = ease(cl(k * 2.4 - 0.5 - n * 0.14)); if (e <= 0.02) return; const px = fx * e + w, py = fy; seg(0, py + 3, px, py, LEAF, 0.7, 0.8); path([[px - 6 * e, py + 1], [px - 5 * e, py - 4 * e], [px - 1.5 * e, py - 3 * e], [px, py - 6 * e], [px + 2 * e, py - 3 * e], [px + 5.5 * e, py - 4 * e], [px + 5.5 * e, py + 1], [px + 1.5 * e, py + 4.5 * e], [px - 2 * e, py + 4 * e]]); g.closePath(); fill('#23504c'); ink(LEAF, 0.95, 0.9); }); for (const [n, bx, by] of [[0, -9, -10], [1, 11, -12], [2, 2, -22]]) { const e = ease(cl(k * 3 - 1.9 - n * 0.12)); if (e > 0.02) for (const [dx, dy] of [[-2.6, 0], [0, 0.4], [2.6, 0], [-1.4, 2.6], [1.4, 2.6], [0, 5]]) { ell(bx + w + dx * e, by + dy * e, 1.75 * e, 1.75 * e); fill('#8a5aa8'); ink('222,190,244', 0.8, 0.5); } } }); };
  /** 一件外衣：搭在两点之间的长布。sag 垂多深，drop 下摆有多长 */
  const cloth = (x0, y0, x1, y1, sag, drop, now, a = 1) => see(a, () => { const N = 14, up = [], lo = []; for (let n = 0; n <= N; n++) { const u = n / N, s = Math.sin(Math.PI * u) * sag; up.push([lerp(x0, x1, u), lerp(y0, y1, u) + s]); lo.push([lerp(x0, x1, u) + Math.sin(u * 9 + now * 1.3) * 1.2, lerp(y0, y1, u) + s * 1.05 + drop + Math.sin(u * 14 + now * 1.2) * 1.3]); } path([...up, ...[...lo].reverse()]); g.closePath(); fill('#7d4038'); ink('244,196,160', 1, 1.3); for (let n = 1; n < N; n++) seg(up[n][0], up[n][1] + 1, lo[n][0], lo[n][1] - 1, '244,196,160', n % 2 ? 0.34 : 0.18, 0.8); for (const v of [0.78, 0.88]) { path(up.map(([x, y], n) => [lerp(x, lo[n][0], v), lerp(y, lo[n][1], v)])); ink(GOLD, 0.85, 1); } });
  /** 彩虹：k 出来几成；r 最外一道的半径 */
  const HUES = ['226,104,92', '240,158,88', '240,212,120', '128,204,150', '104,164,232', '164,128,220'];
  const iris = (x, y, r, k, w = 5) => { if (k <= 0.01) return; HUES.forEach((c, n) => { const q = r - n * w; for (const e of [0, 1]) { const a0 = e ? TAU : Math.PI, a1 = lerp(a0, Math.PI * 1.5, ease(k)); g.beginPath(); g.arc(x, y, q, Math.min(a0, a1), Math.max(a0, a1)); g.lineCap = 'butt'; g.strokeStyle = `rgba(${c},0.62)`; g.lineWidth = w; g.stroke(); } }); for (const q of [r + w / 2, r - 5.5 * w]) { g.beginPath(); g.arc(x, y, q, Math.PI, TAU); ink('255,244,220', 0.5 * k, 0.8); } };
  /** 白天的野地：天、远山、地、稀稀的草 */
  const field = (y, now, { day = 0.4, soil = SOIL, grass = 1, skip } = {}) => { G.air(day, y + 20); hills(y, L, R, 0.8); ground(y, soil); if (grass) G.garden(y, 140, 1, now, (x, u, kind) => (kind !== 'grass' && kind !== 'flower') || skip?.(x, u), 0.62 * grass); };
  /** 三个儿子 */
  const son = (x, y, c, now, r = 4.4, a = 1) => { light(x, y, r * (1 + 0.04 * Math.sin(now * 2 + x)), c, a); ring(x, y, r + 4, c, 0.5 * a, 0.9); };
  /** 远处的小帐篷：和近处同一种黑羊毛长帐篷，只是小（不画尖顶的，像后代的露营帐） */
  const tent = (x, y, k = 1, lit = 0.8, a = 1) => { if (k > 0.03) X.longTent(x, y, k * 0.44, lit, a); };
  return { ...X, ...G, tent, along, cloth, field, glory, iris, see, son, trail, vine, box, quad };
}

export const BEATS = [
  { at: '你们要多生多养，住满这地', set: 'bless', dur: 6.5, p: { fill: 1 } },
  { at: '都要惧怕你们、害怕你们', set: 'bless', dur: 6.5, p: { fill: 1, fear: 1 } },
  { at: '都可以作你们的食物', set: 'food', dur: 6.5, p: { meat: 1 } },
  { at: '带着血的肉', set: 'blood', dur: 7, p: { drain: 1 } },
  { at: '也向人追讨', set: 'reckon', dur: 7.5, p: { seek: 1 } },
  { at: '照着自己的形象造人', set: 'image', dur: 7.5, p: { like: 1 } },
  { at: '和你们以后的后代立我的约', set: 'pact', dur: 7.5, p: { line: 1 } },
  { at: '一切活物立约', set: 'pact', dur: 7, p: { line: 1, beasts: 1 } },
  { at: '不会再被洪水灭绝', set: 'tide', dur: 8, p: { on: 1 } },
  { at: '我把我的弓放在云里', set: 'hang', dur: 8, p: { on: 1 } },
  { at: '我让云彩遮盖大地', set: 'cloud', dur: 7.5, p: { over: 1 } },
  { at: '水就不会再成为洪水', set: 'cloud', dur: 7.5, p: { over: 1, rem: 1 } },
  { at: '直到世世代代', set: 'ages', dur: 8, p: { on: 1 } },
  { at: '名叫迦南', set: 'sons', dur: 6.5, p: { on: 1 } },
  { at: '全地的人都是从他们分散开来的', set: 'spread', dur: 8, p: { on: 1 } },
  { at: '栽种葡萄园', set: 'yard', dur: 7.5, p: { grow: 1 } },
  { at: '他喝了酒，喝醉了', set: 'tent', dur: 7, p: { low: 1 } },
  { at: '到外面告诉他的两个兄弟', set: 'tent', dur: 7.5, p: { low: 1, ham: 1, zoom: 1.8, zx: 318, zy: 205 }, tell: 1 },
  { at: '倒退着走进去', set: 'tent', dur: 7.5, p: { low: 1, ham: 1, back: 1 } },
  { at: '盖住了父亲光着的身子', set: 'tent', dur: 7, p: { low: 1, ham: 1, back: 1, cover: 1 } },
  { at: '挪亚酒醒了', set: 'tent', dur: 7, p: { low: 0, ham: 1, back: 1, cover: 1, wake: 1 } },
  { at: '奴仆的奴仆', set: 'curse', dur: 7.5, p: { on: 1 } },
  { at: '闪的上帝，受称颂', set: 'home', dur: 6.5, p: { shem: 1 } },
  { at: '愿上帝使雅弗宽广', set: 'home', dur: 8, p: { shem: 0.6, wide: 1, come: 1 } },
  { at: '又活了三百五十年', set: 'years', dur: 8, p: { on: 1 } },
];
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = {
  bless: { fill: 0, fear: 0 }, food: { meat: 0 }, blood: { drain: 0 }, reckon: { seek: 0 }, image: { like: 0 }, pact: { line: 0, beasts: 0 }, tide: { on: 0 }, hang: { on: 0 }, cloud: { over: 0, rem: 0 }, ages: { on: 0 },
  sons: { on: 0 }, spread: { on: 0 }, yard: { grow: 0 }, tent: { low: 0, ham: 0, back: 0, cover: 0, wake: 0, ...FULL }, curse: { on: 0 }, home: { shem: 0, wide: 0, come: 0 }, years: { on: 0 },
};

// 住满这地的人：[x, 远近 u, 离挪亚多远]
const FOLK = (() => { const q = seeded(919), out = []; for (let n = 0; n < 130; n++) { const u = q(), x = L + q() * (R - L); if (Math.abs(x - 200) < 42 && u > 0.45) continue; out.push([x, u, Math.hypot(x - 200, (u - 0.7) * 120)]); } return out.sort((a, b) => a[1] - b[1]); })();

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { g, at, clouds, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, sky, voice } = K, C = clan(K);
  const { air, along, basket, bird, cloth, deer, field, fish, garden, glory, gone, ground, haze, iris, land, lion, longTent, ox, person, plant, prints, quad, say, see, shape, sheep, slim, son, stork, sun, tent, trail, vine } = C, { box: arkBox } = arks(K);
  const flip = (x, y, f) => at(x, y, 0, () => { g.scale(-1, 1); f(); });
  /** 一条带骨头的腿肉。red 里面还有多少血（只画成一团红光） */
  const joint = (x, y, k, red, now) => at(x, y, -0.32, () => { g.scale(k, k); g.beginPath(); g.roundRect(18, -2.6, 20, 5.2, 2.4); fill('#d9cfae'); ink('255,246,220', 1, 1); shape([[27, -5], [14, -9, 6, -16], [-14, -25, -34, -14], [-46, -2, -38, 10], [-26, 20, -8, 14], [8, 10, 27, 5]]); g.closePath(); fill(red > 0.5 ? '#6d3436' : '#7a4a32'); ink('244,190,150', 1, 1.5); for (const r of [11, 6]) { ell(-14, -4, r * 1.3, r); ink('244,190,150', 0.45, 0.9); } if (red > 0.01) { const q = red * (1 + 0.12 * Math.sin(now * 3)); haze(-12, -2, 46 * q, 34 * q, 1.5 * red, RED); ell(-12, -2, 6 * q, 6 * q); fill(`rgba(255,170,140,${0.9 * red})`); } });
  /** 打猎打仗的弓，弓背朝上；(x, y) 是弦的中间，h 半长 */
  const warbow = (x, y, h, a) => see(a, () => { const B = () => shape([[x - h, y], [x - h * 0.94, y - h * 0.62, x - h * 0.22, y - h * 0.72], [x, y - h * 0.66, x + h * 0.22, y - h * 0.72], [x + h * 0.94, y - h * 0.62, x + h, y]]); B(); ink('255,226,158', 1, 7); B(); ink('122,78,44', 1, 4.4); for (let n = -3; n <= 3; n++) seg(x + n * 3, y - h * 0.72, x + n * 3 + 1, y - h * 0.62, GOLD, 1, 1.6); for (const e of [-1, 1]) { ell(x + e * h, y, 2.6, 2.6); fill(`rgb(${GOLD})`); } seg(x - h, y, x + h, y, LAMP, 0.95, 1.2); });
  const TEND = [[-15, 9, 0.8], [15, 8, 0.8], [-27, 1, 0.7], [27, 2, 0.7], [-8, 17, 0.6], [9, 18, 0.6], [0, -13, 0.7]];
  const family = (x, y, now, a = 1) => { for (const [dx, dy, r] of TEND) light(x + dx, y + dy, 4.2 * r, GOLD, a); person(x, y, now, a, 5.4, 0.9); };

  return {
    bless({ now, p }) {
      // 上帝的光下面，挪亚一家；人的光点从他们那里往外一片片亮起来，帐篷也多起来。第二刻：走兽飞鸟从人跟前退开，鱼也游走
      const f = p.fill, w = ease(p.fear);
      field(150, now, { skip: (x, u) => u > 0.8 || Math.abs(x - 200) < 60 }); glory(200, 34, 1, now, 62); voice(200, 196, 1 - 0.7 * w);
      for (const [x, y, k, d] of [[78, 172, 0.8, 0.3], [318, 168, 0.75, 0.35], [140, 160, 0.55, 0.5], [262, 158, 0.5, 0.55], [18, 164, 0.6, 0.6], [386, 176, 0.8, 0.6], [-90, 180, 0.9, 0.7], [480, 170, 0.8, 0.75], [-210, 168, 0.7, 0.8], [600, 182, 0.9, 0.85]]) tent(x, y, k * ease(cl((f - d) * 4)), 0.8);
      for (const [x, u, d] of FOLK) { const k = ease(cl(f * 2.4 - d / 260)); if (k > 0.02) light(x, 158 + u * 100, (1.1 + u * 1.5) * k, GOLD, 0.9 * k); }
      ell(330, 250, 74, 17); fill('#234a80'); ink(LAMP, 0.95, 1.2); for (let n = 1; n < 4; n++) { ell(330 + Math.sin(now + n) * 3, 250, 74 - n * 17, 17 - n * 4); ink(LAMP, 0.4, 0.7); }
      for (const [a, b, y] of [[290, 372, 247], [300, 386, 254]]) slim(lerp(a, b, w), y, 0.55, now);
      const go = (x0, y0, x1, y1) => [lerp(x0, x1, w), lerp(y0, y1, w)], t = now * (w > 0.02 && w < 0.98 ? 6 : 0) + 0.6;
      { const [x, y] = go(146, 216, 48, 204); flip(x, y, () => deer(0, 0, 0.5, t)); flip(x + 26, y + 9, () => deer(0, 0, 0.5, t + 1)); }
      { const [x, y] = go(262, 216, 350, 200); lion(x, y, 0.4, now); }
      { const [x, y] = go(128, 252, 26, 252); flip(x, y, () => ox(0, 0, 0.5, t)); }
      { const [x, y] = go(238, 152, 340, 92); bird(x, y, 1, now * 5); bird(x - 22, y + 10, 0.8, now * 5 + 2); } { const [x, y] = go(160, 148, 62, 86); flip(x, y, () => bird(0, 0, 1, now * 5 + 1)); flip(x + 24, y + 8, () => bird(0, 0, 0.8, now * 5 + 3)); }
      family(200, 222, now);
    },
    food({ now, p }) {
      // 一张铺在地上的草席。左边是原来给人吃的：麦穗、果子、菜；然后右边添上肉、鱼和鸟，光也铺到右边
      const m = ease(p.meat), Q = (u, v) => [lerp(lerp(74, 40, v), lerp(326, 360, v), u), lerp(172, 246, v)];
      field(140, now, { grass: 0 }); glory(200, 30, 1, now, 56);
      quad([Q(0, 0), Q(1, 0), Q(1, 1), Q(0, 1)], '#5a4830', '226,194,130', 1, 1.6); for (let n = 1; n < 22; n++) seg(...Q(0, n / 22), ...Q(1, n / 22), '226,194,130', 0.36, 0.8); for (const u of [0.06, 0.35, 0.65, 0.94]) seg(...Q(u, 0), ...Q(u, 1), '150,110,64', 0.9, 1.4);
      haze(120, 206, 90, 54, 0.8); haze(286, 206, 96 * m, 54 * m, 0.95 * m);
      for (const [x, y] of [[76, 214], [88, 220], [98, 212]]) plant('wheat', x, y, 1.15, now, x); basket(134, 236, 1.5, '#7a4a2a'); for (const [x, y] of [[124, 216], [133, 212], [143, 216], [129, 220], [138, 220]]) { ell(x, y, 4.4, 4.6); fill('rgb(240,150,96)'); ink('255,214,160', 1, 0.8); } plant('grass', 158, 206, 1, now, 2); plant('grass', 104, 242, 0.9, now, 4); plant('grass', 170, 214, 0.8, now, 5);
      if (m > 0.01) see(m, () => { joint(264, 206 - 26 * (1 - m), 0.92, 0, now); at(268, 236 - 20 * (1 - m), 0, () => fish(0, 0, 0.62, now)); at(326, 226 - 20 * (1 - m), 0, () => { shape([[-22, 6], [-26, -8, -8, -12], [8, -16, 20, -4], [24, 6, 10, 9], [-8, 12, -22, 6]]); g.closePath(); fill('#7a4a32'); ink('244,190,150', 1, 1.4); shape([[-2, -4], [8, -8, 14, 0], [8, 6, -2, 3]]); ink('244,190,150', 0.7, 1); for (const e of [0, 6]) seg(16, 4 - e, 31, 0 - e, '217,207,174', 1, 2.4); }); });
      person(lerp(150, 232, m), 154, now, 1, 5.2, 0.8);
    },
    blood({ now, p }) {
      // 一块平石头上放着肉，里面一团跳着的红光就是「命」。红光顺着石头流进土里，肉里不再有；挪亚的光和一堆火在旁边等着
      const d = p.drain, red = 1 - ease(cl(d * 1.25 - 0.2)), dim = 0.35 + 0.65 * cl(1.6 - d);
      field(142, now, { grass: 0, day: 0.3 }); C.earth(142, '#2c2934', '232,206,160', 0.6);
      shape([[112, 214], [116, 200, 142, 198], [256, 196], [292, 198, 294, 212], [292, 232, 270, 236], [140, 238], [114, 236, 112, 214]]); g.closePath(); fill('#4a4d66'); ink(LAMP, 0.95, 1.5); shape([[112, 214], [150, 222, 204, 219], [262, 220, 294, 212]]); ink(LAMP, 0.5, 0.9);
      joint(196, 188, 1.5, red, now);
      const f = cl(d * 2), Y = 262; if (f > 0.02) { for (const [x, w] of [[170, 0], [186, 1], [201, 2]]) { const pts = []; for (let q = 0; q <= f + 0.001; q += 0.05) pts.push([x + Math.sin(q * 6 + w) * 3 + (q > 0.6 ? (w - 1) * (q - 0.6) * 16 : 0), lerp(208, Y - 4, q)]); if (pts.length > 1) { path(pts); ink(RED, 0.95 * dim, 2.6); path(pts); ink('255,190,160', 0.8 * dim, 0.9); } } const k = cl(d * 2 - 0.9); if (k > 0) { haze(186, Y, 80 * k, 22 * k, 1.1 * k, RED); for (let n = 1; n < 4; n++) { ell(186, Y, 13 * n * k, 3.4 * n * k); ink(RED, 0.8 - n * 0.18, 1); } } }
      for (const [a, b, t] of [[338, 214, 0.2], [340, 212, -0.25]]) at(a, b, t, () => seg(-18, 0, 18, 0, WOODC, 1, 4)); for (let n = 0; n < 4; n++) C.tongue(328 + n * 7, 210, 20 + (n % 2) * 8, 8, now * 4 + n, 0.95); C.glow(339, 200, 60, 0.5);
      person(72, 206, now, 1, 5.4, 0.9); light(48, 220, 3.4, GOLD, 1); light(88, 226, 3.2, GOLD, 1);
    },
    reckon({ now, p }) {
      // 中间一点光灭了，只剩一圈。从那里有两行脚印：右边一行爪印，通到狮子；左边一行人的脚印，通到一点红光。上帝的光顺着两行脚印一步步追过去，圈住它们
      const q = p.seek, HERE = [200, 232], WL = along([HERE, [160, 222], [122, 226], [88, 204], [62, 198]]), WR = along([HERE, [240, 220], [276, 226], [306, 206], [330, 200]]);
      field(150, now, { day: 0.24, skip: (x, u) => u < 0.2 || u > 0.7 }); glory(200, 40, 0.75 + 0.25 * q, now, 60);
      gone(...HERE, 7); haze(HERE[0], HERE[1] + 4, 30, 9, 0.9, RED);
      for (let n = 1; n < 13; n++) { const u = n / 13, on = u < q * 1.05, [a, b] = WL(u), [c, d] = WR(u), e = n % 2 ? 3.4 : -3.4, paw = on ? 'rgba(255,226,158,1)' : `rgba(${PALE},0.8)`; ell(a, b + e, 4.6, 2.1); fill(on ? 'rgba(255,226,158,1)' : `rgba(${RED},0.75)`); ell(c, d + e, 2.6, 2); fill(paw); for (const t of [-2.4, 0, 2.4]) { ell(c + 3.6, d + e + t * 0.7, 0.9, 0.8); fill(paw); } }
      lion(352, 204, 0.52, now); light(48, 194, 5.6, RED, 1);
      for (const W of [WL, WR]) { const [x, y] = W(q * 0.97); see(1 - cl(q * 12 - 11), () => { haze(x, y - 6, 26, 20, 1.2); ell(x, y - 6, 4, 4); fill('rgba(255,240,204,0.95)'); }); trail((u) => [lerp(200, x, u), lerp(74, y - 10, u ** 1.4)], 1, '255,232,176', 0.4 * cl(q * 6), 22, 1); }
      const c = ease(cl(q * 5 - 4)); if (c > 0.01) for (const [x, y, rx, ry] of [[48, 194, 20, 20], [352, 186, 44, 34]]) { const z = lerp(1.6, 1, c); ell(x, y, rx * z, ry * z); ink('255,226,158', c, 1.8); ell(x, y, rx * z + 5, ry * z + 5); ink(GOLD, 0.5 * c, 0.9); }
    },
    image({ now, p }) {
      // 上面是上帝的光，下面一个人的光长出一样的光芒，只是小；从旁边逼过来的红光停住了，它放出来的红点绕回自己身上，它自己灭了
      const k = ease(p.like), PX = 214, PY = 218;
      field(160, now, { day: 0.3, skip: (x, u) => u < 0.2 || u > 0.7 }); glory(PX, 52, 1, now, 74);
      for (let n = -3; n <= 3; n++) trail((u) => [PX + n * lerp(9, 4, u), lerp(100, PY - 30, u)], k, '255,232,176', 0.75 - Math.abs(n) * 0.12, 16, 1.1);
      haze(PX, PY, 96 * k, 60 * k, 1.1 * k); if (k > 0.05) for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU, b = (n % 2 ? 27 : 36) * k + 1.4 * Math.sin(now * 0.8 + n); seg(PX + Math.cos(a) * 12, PY + Math.sin(a) * 9.6, PX + Math.cos(a) * Math.max(12, b), PY + Math.sin(a) * Math.max(9.6, b * 0.8), '255,232,176', 0.8 * k, 1); }
      person(PX, PY, now, 1, 6, 1 - k);
      const rx = lerp(40, 92, cl(p.like * 2)), ry = 226, out = ease(cl(p.like * 2.4 - 1.3)), loop = (u) => { const a = Math.PI * (1 - 2 * u); return [rx + 36 + Math.cos(a) * 36, ry - 4 - Math.sin(a) * 20]; };
      trail(loop, cl(p.like * 2 - 0.5), RED, 0.95, 34, 1.5); light(rx, ry, 5.6, RED, 1 - out); if (out > 0.01) gone(rx, ry, 6.5, out);
    },
    pact({ now, p }) {
      // 一条金线从上帝的光下来，接到挪亚和三个儿子，再沿着路接到后面一代一代还没出生的人，直到天边。第二刻：活物也一样样围上来，金线也接到它们身上；远处是方舟
      const l = p.line, b = p.beasts, WAY = along([[132, 232], [176, 222], [226, 232], [282, 214], [262, 190], [304, 172], [352, 163], [420, 158]]);
      field(152, now, { skip: (x, u) => u > 0.75 || (x > 90 && x < 350) }); glory(132, 36, 1, now, 60); arkBox(58, 160, 74, { door: 1 });
      { const pts = []; for (let u = 0; u <= cl(l * 3) + 0.001; u += 0.05) pts.push([132 + Math.sin(u * 3) * 6 * (1 - u), lerp(84, 226, u)]); path(pts); ink('255,232,176', 0.95, 1.8); }
      { const e = cl(l * 1.6 - 0.5); if (e > 0.02) { const pts = []; for (let u = 0; u <= e + 0.001; u += 0.02) pts.push(WAY(u)); path(pts); ink('255,232,176', 0.9, 1.5); } for (let n = 1; n < 26; n++) { const u = n / 26, k = ease(cl((e - u) * 9 + 0.2)), [x, y] = WAY(u), r = lerp(3.8, 1.3, u); if (k > 0.4) light(x, y, r, GOLD, k); else ring(x, y, r, PALE, 0.55, 0.8); } }
      son(106, 226, SHEM, now, 3.8); son(118, 246, HAM, now, 3.8); son(150, 246, JAPH, now, 3.8); person(132, 230, now, 1, 5.6, 0.7);
      if (b > 0.01) [[0, 30, 224], [1, 336, 246], [2, 204, 254], [3, 62, 118], [4, 318, 112]].forEach(([m, x, y], j) => { const a = ease(cl(b * 2 - j * 0.22)); if (a <= 0.01) return; const sx = m > 2 ? lerp(132, x, a) : lerp(x + (x < 132 ? -60 : 70), x, a); haze(sx, y - 14, 46 * a, 30 * a, 0.8 * a); trail((u) => [lerp(132, sx, u), lerp(56, y - 22, 1 - (1 - u) ** 2)], ease(cl(a * 2 - 1)), '255,232,176', 0.75, 30, 1.1); see(cl(a * 3), () => { if (!m) lion(sx - 6, y, 0.42, now); else if (m === 1) ox(sx, y, 0.56, 0.6); else if (m === 2) { sheep(sx - 24, y - 4, 0.6, 0.5); sheep(sx + 6, y, 0.66, 0.8); } else if (m === 3) { bird(sx, y, 1, now * 5); bird(sx - 22, y + 11, 0.85, now * 5 + 2); } else stork(sx, y, 0.8, now * 2.4); }); });
    },
    tide({ s, now }) {
      // 左边是有人住的地，右边是海。一个像山一样的浪立起来冲向地，到了那条金线就停住、落回去；最后海是平的，地上一点没湿
      const H = 104 * ramp(s, 0, 1.7) * (1 - ramp(s, 3, 5)), xc = lerp(440, 306, ramp(s, 0, 2.2)), SH = 226, lvl = 214, k = ramp(s, 1.2, 3), top = (x) => lvl - H * Math.exp(-(((x - xc) / (x < xc ? 40 : 92)) ** 2)) + Math.sin(x * 0.06 + now) * 1.4;
      field(150, now, { grass: 0 }); glory(120, 34, 0.4 + 0.6 * k, now, 58); garden(150, 130, 1, now, (x, u, kind) => x > 196 - u * 20 || u > 0.72 || kind === 'palm', 0.85);
      const edge = (n) => SH - 26 + Math.sin(n * 0.7) * 5 + n * 5.5, pts = [[edge(0) + 30, 176]]; for (let n = 0; n < 14; n++) pts.push([edge(n), 186 + n * 9]);
      { const S = []; for (let x = SH - 8; x <= R + 20; x += 5) S.push([x, Math.min(top(x), lvl + 2)]); path([...S, [R + 20, 700], [SH + 60, 700], ...pts.slice(3).reverse()]); g.closePath(); fill('#204378'); for (let m = 0; m < 9; m++) { const dy = m * (9 + H * 0.05); path(S.filter(([x, y]) => x > edge(Math.max(0, (y + dy - 186) / 9)) + 2).map(([x, y]) => [x, y + dy])); ink(LAMP, m ? 0.45 - m * 0.035 : 1, m ? 0.8 : 1.8); } }
      if (H > 12) for (let n = 0; n < 9; n++) { const x = xc - 26 + n * 7; for (let m = 0; m < 3; m++) { const t = (now * 0.8 + n * 0.37 + m / 3) % 1; ell(x - 6 - t * 26, top(x) - 3 - Math.sin(Math.PI * t) * 12, 1.7 - t, 1.7 - t); fill(`rgba(232,240,255,${cl(H / 50) * (1 - t)})`); } }
      path(pts.slice(1)); ink('255,226,158', 0.35 + 0.65 * k, 2.8); path(pts.slice(1).map(([x, y]) => [x - 5, y])); ink(GOLD, 0.5 * k, 1); haze(SH, 232, 40, 60, 0.7 * k);
      longTent(74, 206, 1.05, 0.9); sheep(146, 234, 0.55, 0.6); sheep(168, 224, 0.5, 0.9); family(98, 236, now);
    },
    hang({ s, now }) {
      // 一张打猎用的弓从地上升起来，弓背朝上，越升越大，到了云里，木头变成一道道颜色：彩虹。弦还淡淡地看得见
      const up = ramp(s, 0.3, 3.6), k = ramp(s, 3, 6);
      air(0.34, 190); g.save(); g.translate(0, 46); clouds(0.9); g.restore(); hills(206, L, R, 0.9); ground(206, SOIL); garden(206, 90, 1, now, (a, u, kind) => (kind !== 'grass' && kind !== 'flower') || u > 0.6, 0.6);
      haze(200, 130, 220, 120, 0.7 * k); iris(200, 214, 152, k, 6); warbow(200, lerp(232, 214, up), lerp(52, 150, up), 1 - k); if (k > 0.01) seg(48, 214, 352, 214, LAMP, 0.7 * k, 1.1);
      glory(200, 22, 0.55 + 0.45 * k, now, 46); family(200, 240, now);
    },
    cloud({ s, now, p, B }) {
      // 云从两边合过来，盖住天，地暗下去；弓在云里亮出来。第二刻：上帝的光在弓上面，光点顺着弓的两头走下来，一头到人那里，一头到活物那里；水平平地躺在河床里
      const o = ease(p.over), k = B.p.rem ? 1 : ramp(s, 2.4, 5.4), m = p.rem;
      air(lerp(0.62, 0.2, o), 190); if (o < 0.99) sun(200, 74, 15, now, 1 - o); hills(188, L, R, 0.9); ground(188, '#302e39'); garden(188, 110, 1, now, (x, u, kind) => (kind !== 'grass' && kind !== 'flower') || u > 0.4, 0.6);
      for (const [dx, dy, a, q] of [[0, 4, 1, 330], [34, 54, 0.95, 380]]) { g.save(); g.translate(dx, dy); clouds(a, q * (1 - o)); g.restore(); }
      haze(200, 150, 210 * k, 100 * k, 0.7 * k); iris(200, 214, 146, k, 6); glory(200, 44, m, now, 50);
      if (m > 0.01) for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const u = cl(m * 1.6) * ((n / 9 + now * 0.08) % 1), a = -Math.PI / 2 + e * u * (Math.PI / 2); ell(200 + Math.cos(a) * 131, 214 + Math.sin(a) * 131, 2.6, 2.6); fill(`rgba(255,244,214,${m})`); }
      { shape([[L, 250], [40, 240, 200, 252], [380, 262, R, 246], [R, 268], [380, 282, 200, 272], [40, 262, L, 270]]); g.closePath(); fill('#234a80'); ink(LAMP, 0.8, 1); for (let n = 0; n < 12; n++) { const x = -160 + n * 60 + Math.sin(now + n) * 4; seg(x, 257 + Math.sin(n) * 3, x + 26, 257 + Math.sin(n) * 3, LAMP, 0.6, 0.8); } }
      haze(64, 226, 50 * m, 30 * m, m); haze(334, 224, 60 * m, 34 * m, m);
      at(66, 222, 0, () => { g.scale(0.85, 0.85); family(0, 0, now); }); sheep(316, 236, 0.5, 0.6); ox(350, 232, 0.46, 0.6); deer(296, 218, 0.36, 0.6); bird(300, 176, 0.9, now * 5); bird(322, 168, 0.8, now * 5 + 2);
    },
    ages({ now, p }) {
      // 弓一直在那里，不动；底下一代一代的人沿着路走过去，走不完，帐篷一批批多起来；活物也跟着
      const k = p.on; air(0.42, 200); g.save(); g.translate(0, 10); clouds(0.9); g.restore(); haze(200, 160, 260, 130, 0.7); iris(200, 196, 118, 1, 5); hills(182, L, R, 1); ground(182, SOIL); garden(182, 110, 1, now, (x, u, kind) => (kind !== 'grass' && kind !== 'round') || (u > 0.28 && u < 0.62) || u > 0.75, 0.7);
      [[96, 200, 0.7, 0], [300, 198, 0.65, 0.1], [40, 206, 0.8, 0.2], [356, 206, 0.8, 0.3], [150, 196, 0.5, 0.4], [250, 195, 0.5, 0.45], [-40, 202, 0.7, 0.5], [440, 200, 0.7, 0.5], [-140, 206, 0.8, 0.6], [540, 208, 0.8, 0.6]].forEach(([x, y, z, d]) => tent(x, y, z * 1.3 * ease(cl((k - d) * 3)), 0.8));
      const y = (x) => 236 + Math.sin(x * 0.016) * 7; for (const [d, a] of [[9, 0.6], [-11, 0.35]]) { g.beginPath(); for (let x = L; x <= R; x += 10) g.lineTo(x, y(x) + d); ink('232,206,160', a, 1); }
      const front = lerp(-60, 860, ease(k)), W = R - L + 80;
      for (let n = 0; n < 62; n++) { const x = L - 40 + ((n * 20.6 + now * 7) % W); if (x > front) continue; const yy = y(x) + (RND[n] - 0.5) * 12; if (n % 11 === 5) sheep(x, yy + 6, 0.4, now * 4 + n); else light(x, yy, n % 7 === 0 ? 4.2 : 2.6 + RND[n + 90], GOLD, 0.95); }
    },
    sons({ now, p }) {
      // 方舟在后面的山上。挪亚的光里出来三点不同颜色的光：闪、含、雅弗；含旁边又有小小的一点：迦南
      const k = p.on; field(154, now, { skip: (x, u) => u > 0.75 || (x > 60 && x < 350) }); shape([[96, 156], [150, 128, 168, 118], [238, 118], [262, 134, 312, 156]]); g.closePath(); fill('#1a2544'); ink(LAMP, 0.7, 1.1); arkBox(202, 119, 96, { door: 1 });
      const N = [200, 178];
      for (const [x, y, c, d] of [[108, 226, SHEM, 0], [200, 238, HAM, 0.12], [292, 226, JAPH, 0.24]]) { const a = ease(cl(k * 1.9 - d)); trail((u) => [lerp(N[0], x, u), lerp(N[1], y, u)], a, c, 0.6, 14, 1.1); see(cl(a * 4), () => { haze(lerp(N[0], x, a), lerp(N[1], y, a), 40, 26, 0.7, c); son(lerp(N[0], x, a), lerp(N[1], y, a), c, now, 6); }); }
      const c = ease(cl(k * 3 - 2)); if (c > 0.01) { trail((u) => [lerp(200, 232, u), lerp(238, 252, u)], c, HAM, 0.7, 6, 1); light(lerp(200, 232, c), lerp(238, 252, c), 3.4 * c, HAM, 1); }
      person(...N, now, 1, 6, 1);
    },
    spread({ now, p }) {
      // 从方舟那座山脚下，三种颜色的人分成三股，一路走一路分叉，铺满整片地；走到哪里，哪里支起帐篷
      const k = p.on; field(112, now, { skip: (x, u) => u > 0.8 }); shape([[128, 114], [170, 92, 180, 82], [226, 82], [240, 96, 280, 114]]); g.closePath(); fill('#1a2544'); ink(LAMP, 0.7, 1.1); arkBox(203, 83, 62, { door: 1 });
      const TREE = [[SHEM, [[196, 118], [150, 138], [96, 146]], [[96, 146], [40, 156], [-60, 166], [-300, 172]], [[96, 146], [70, 178], [16, 206], [-160, 238]]], [HAM, [[200, 118], [206, 150], [190, 184]], [[190, 184], [150, 206], [108, 236], [60, 262]], [[190, 184], [226, 210], [240, 240], [262, 268]]], [JAPH, [[206, 118], [256, 134], [306, 146]], [[306, 146], [366, 152], [470, 160], [700, 170]], [[306, 146], [322, 178], [380, 208], [560, 240]]]];
      TREE.forEach(([c, a, b, d], m) => { for (const [P0, t0, span] of [[a, 0, 0.35], [b, 0.3, 0.7], [d, 0.3, 0.7]]) { const P = along(P0), t = cl((k - t0) / span); if (t <= 0.01) continue; const pts = []; for (let u = 0; u <= t + 0.001; u += 0.03) pts.push(P(u)); if (pts.length > 1) { path(pts); ink(c, 0.6, 1.3); } const N = P0 === a ? 9 : 17; for (let n = 1; n <= N; n++) { const u = n / N; if (u > t) break; const [x, y] = P(u), q = lerp(0.4, 1.1, cl((y - 112) / 140)); light(x + (RND[n + m * 20] - 0.5) * 18 * q, y + (RND[n + m * 20 + 200] - 0.5) * 12 * q, 3.2 * q, c, 0.95); if (n % 5 === 3 && P0 !== a) tent(x + 14 * q, y - 8 * q, 0.95 * q, 0.9); } } });
      light(200, 116, 3.4, GOLD, 1);
    },
    yard({ now, p, half }) {
      // 山坡上一排排木桩，插下去的枝条发芽、爬上木桩、长满叶子、结出一串串葡萄；挪亚的光从这一头走到那一头
      const k = p.grow; field(140, now, { grass: 0, soil: '#3a323a' }); sun(318, 60, 12, now, 0.9); longTent(72, 156, 0.75, 0.6);
      for (const [y, z, n, o] of [[172, 0.72, 13, 0], [204, 1.02, 10, 14], [246, 1.4, 7, 0]]) { const w = 46 * z, x0 = 200 - w * (n - 1) / 2 + o; seg(L, y + 3, R, y + 3, '232,206,160', 0.35, 1); for (let m = -9; m < n + 9; m++) { const x = x0 + m * w; if (x < L || x > R || Math.abs(x - 200) > half + 30) continue; vine(x, y, z, cl(k * 1.25 - Math.abs(x - 60) / 1500), now, m); } }
      person(lerp(60, 262, k), 222, now, 1, 5.6, 1);
    },
    tent({ s, now, p, B }) {
      // 夜里，近看挪亚的帐棚：黑羊毛织的顶，前面敞开。里面一罐酒、一只杯子。挪亚的光喝着喝着歪下去、暗下去，外衣滑落在地上（光着身子只画到这里）。
      // 含的光到帐口，又出去跟两个兄弟说；两个兄弟把外衣搭在中间倒着走进来，脚印的脚尖都朝外；外衣盖上。最后天亮，挪亚的光又亮起来，帐口含的脚印也看得见了
      zoomIn(p);
      const low = ease(p.low), wk = p.wake, bk = ease(p.back), cv = ease(p.cover), GY = 230;
      sky(1 - wk); dawn(wk); if (wk > 0.02) sun(332, 184, 11, now, wk);
      hills(186, L, R, 0.9); g.fillStyle = '#2c2a38'; g.fillRect(L - 300, 186, R - L + 600, 500); for (let n = 0; n < 8; n++) seg(L, 186 + n * (5 + n), R, 186 + n * (5 + n), PALE, n ? 0.14 : 0.7, n ? 0.6 : 1.1);
      for (const [x, y] of [[372, 192], [430, 196], [560, 194], [-110, 194], [-240, 192]]) tent(x, y, 0.8, 0.7);
      { const q = g.createLinearGradient(0, 112, 0, GY); q.addColorStop(0, '#1a1624'); q.addColorStop(1, `rgb(${Math.round(lerp(92, 66, low) + wk * 40)},${Math.round(lerp(64, 44, low) + wk * 26)},${Math.round(lerp(44, 40, low) + wk * 12)})`); quad([[22, GY], [22, 120], [232, 120], [232, GY]], q); for (let n = 1; n < 12; n++) seg(22 + n * 17.5, 122, 22 + n * 17.5, GY - 14, '222,190,140', 0.12, 0.8); quad([[22, GY - 14], [232, GY - 14], [246, GY + 6], [8, GY + 6]], '#4a3430', '232,190,140', 0.7, 1); for (const d of [-9, -5, 1]) seg(18, GY + d, 236, GY + d, d === -5 ? '196,96,78' : GOLD, 0.6, 1.2); }
      for (const x of [24, 128, 230]) seg(x, GY + 2, x, 104, WOODC, 1, 3.4);
      { shape([[-40, 156], [-10, 122, 24, 101], [76, 105, 128, 97], [180, 105, 230, 101], [264, 122, 288, 152], [262, 138, 232, 128], [180, 134, 128, 127], [76, 134, 22, 128], [-8, 140, -40, 156]]); g.closePath(); fill('#2b2130'); ink('222,190,140', 1, 1.5); for (const d of [8, 15]) { shape([[-16, 136 - d * 0.5], [4, 120, 24, 105 + d * 0.8], [76, 109 + d * 0.8, 128, 101 + d * 0.8], [180, 109 + d * 0.8, 230, 105 + d * 0.8], [252, 120, 268, 136 - d * 0.5]]); ink('190,142,100', 0.8, 1); } for (const [a, b, e] of [[-40, 156, -1], [288, 152, 1]]) { seg(a, b, a + e * 26, GY + 2, '222,190,140', 0.8, 1); seg(a + e * 26, GY - 6, a + e * 26, GY + 6, WOODC, 1, 2.6); } }
      jar(206, GY - 2, 42, 1); at(180, GY - 4, 1.5 * low, () => { shape([[-7, -12], [-6, -2, 0, -1], [6, -2, 7, -12]]); g.closePath(); fill('#7a5236'); ink('244,206,160', 1, 1.2); ell(0, -12, 7, 2); fill('#5a2c48'); ink('244,206,160', 1, 0.9); }); if (low > 0.6) { ell(166, GY, 13 * low, 3); fill('rgba(138,72,120,0.85)'); ink('222,170,220', 0.8, 0.8); }
      const NX = lerp(118, 84, Math.max(low, cv)), NY = lerp(194, 214, low), px = (d) => lerp(lerp(352, 214, bk), lerp(214, 236, cl(cv * 2 - 1)), cv) + d;
      if (bk < 0.02) cloth(lerp(NX + 26, 108, low), GY - 7, lerp(NX + 54, 154, low), GY - 6, 1, lerp(9, 6, low), now, 1);
      person(NX, NY, now, lerp(1, 0.72, low), lerp(6, 5, low), 1 - 0.7 * low);
      if (cv > 0.01) { const yy = GY - 7; cloth(lerp(px(-44), NX - 36, cv), lerp(198, yy, cv), lerp(px(8), NX + 42, cv), lerp(198, yy + 1, cv), lerp(8, 1, cv), lerp(20, 8, cv), now, 1); }
      if (cv > 0.5) { haze(NX, NY, 60, 30, 1.4 * (cv - 0.5)); if (wk > 0.02) person(NX, NY - 4 * wk, now, wk, 6, 1); }
      if (p.ham > 0.001) { const hx = B.tell ? (s < 2.2 ? lerp(400, 246, ramp(s, 0, 1.5)) : lerp(246, 300, ramp(s, 2.6, 4.4))) : 300; if (wk > 0.02) for (let n = 0; n < 8; n++) { ell(246 + n * 12, 226 + (n % 2 ? 3 : -3), 3.6, 1.9); fill(`rgba(${HAM},${wk})`); } son(bk > 0.01 ? lerp(300, 380, bk) : hx, 212, HAM, now, 5); if (B.tell && s > 4) say(300, 212, 0.1, now, HAM, ramp(s, 4, 4.8), 34, 9, 0.6); }
      const two = (x0, x1, y) => { son(x0, y, SHEM, now, 5); son(x1, y, JAPH, now, 5); };
      if (bk < 0.01) two(334, 372, 214); else { if (cv < 0.01) cloth(px(-44), 199, px(8), 199, 7, 27, now); for (let n = 0; n < 11; n++) { const x = 232 + n * 12; if (x < px(8) + 6 || x > 356) continue; const e = n % 2 ? 3 : -3; ell(x, 236 + e, 3.8, 1.8); fill('rgba(255,236,200,0.8)'); ell(x + 4.6, 236 + e, 1.2, 1.2); fill('rgba(255,236,200,0.8)'); } two(px(-44), px(8), 196); if (cv > 0.4) for (const d of [-44, 8]) trail((u) => [px(d) + 10 + u * 46, 196 - 3 * u], ramp(cv, 0.4, 1), LAMP, 0.7, 7, 1.1); }
      g.restore();
    },
    curse({ now, p }) {
      // 坡上是兄弟们亮着灯的帐棚；迦南那一点小光本来站在含旁边，黑影落到他身上，他一直往低处走，头上顶起一大罐水，在坡底给别人打水
      const k = p.on, h = (x) => 178 + ease(cl((250 - x) / 190)) * 66 + Math.sin(x * 0.03) * 2; sky(0.9); hills(170, L, R, 0.9); land(h, L, R, '#2c2a38', '232,206,160');
      longTent(262, h(262) + 2, 0.95, 0.95); longTent(352, h(352) + 3, 0.95, 0.95); son(262, h(262) - 6, SHEM, now, 4.6); son(352, h(352) - 6, JAPH, now, 4.6); son(196, h(196) - 9, HAM, now, 4.6, 1 - 0.4 * k);
      person(306, h(306) + 8, now, 1, 5.6, 0.8); say(306, h(306) + 8, Math.PI * 0.95, now, GOLD, 0.8 * (1 - k), 60, 12, 0.4);
      { shape([[28, 244], [34, 234, 58, 233], [92, 233, 100, 243], [80, 252, 60, 252], [36, 252, 28, 244]]); g.closePath(); fill('#0b1a34'); ink(PALE, 0.9, 1.3); for (let n = 0; n < 7; n++) { ell(36 + n * 10, 251 - Math.abs(n - 3) * 1.4, 6, 4); fill('#45435f'); ink(PALE, 0.9, 0.9); } }
      const x = lerp(174, 122, ease(k)), y = h(x) - 9, w = ease(cl(k * 2 - 0.9));
      { g.save(); g.translate(x, y - 6); g.scale(58, 40); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(3,5,12,${0.85 * k})`); q.addColorStop(1, 'rgba(3,5,12,0)'); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); }
      prints(along([[174, h(174) - 1], [150, h(150) - 1], [122, h(122) - 1]]), k, HAM, 0.9, 0.12);
      if (w > 0.01) see(w, () => { jar(x - 3, y - 6, 34, 1); });
      light(x, y, lerp(4, 3.4, k), HAM, lerp(1, 0.75, k));
    },
    home({ now, p }) {
      // 闪的帐棚上面是上帝的光，闪的声音往上去。然后右边雅弗那块用石头围起来的地，界石一直往外挪、越来越宽；雅弗的光走进闪的帐棚里，迦南的小光在外面顶着水罐
      const w = ease(p.wide), c = ease(cl(p.come * 2.2 - 1.2)), S = p.shem, TX = 128, TY = 214;
      field(150, now, { grass: 0 }); glory(TX, 38, S, now, 62);
      const x0 = lerp(258, 200, w), x1 = lerp(352, 640, w), y0 = lerp(188, 160, w), y1 = lerp(232, 254, w); quad([[x0 + 14, y0], [x1 - 14, y0], [x1 + 10, y1], [x0 - 10, y1]], '#4a3c36', '232,206,160', 0.8, 1); for (let n = 1; n < 9; n++) { const v = n / 9; seg(lerp(x0 + 14, x0 - 10, v) + 4, lerp(y0, y1, v), lerp(x1 - 14, x1 + 10, v) - 4, lerp(y0, y1, v), LEAF, 0.55, 1); } garden(150, 120, 1, now, (x, u, k) => { const y = 153 + 120 * u ** 1.2; return x < x0 + 6 || x > x1 - 6 || y < y0 + 6 || y > y1 - 2 || k === 'palm'; }, 0.9);
      const z = lerp(0.6, 1, w), ST = (x, y, m) => { ell(x, y - 3, 6 * z, 4.6 * z, m); fill('#4a4d66'); ink(LAMP, 0.95, 1); }; for (let n = 0; n <= 4; n++) { ST(lerp(x0 + 14, x1 - 14, n / 4), y0, n); ST(lerp(x0 - 10, x1 + 10, n / 4), y1, n * 2); } for (const v of [0.5]) { ST(lerp(x0 + 14, x0 - 10, v), lerp(y0, y1, v), v); ST(lerp(x1 - 14, x1 + 10, v), lerp(y0, y1, v), v * 3); }
      longTent(TX, TY, 2.05, 0.95); son(lerp(TX, TX - 20, c), TY - 16, SHEM, now, 5.6);
      see(1 - w, () => { for (let n = 0; n < 4; n++) { const t = (now * 0.24 + n / 4) % 1; g.beginPath(); g.arc(TX, TY - 14, 34 + t * 86, -Math.PI * 0.66, -Math.PI * 0.34); ink(SHEM, 0.8 * Math.sin(Math.PI * t) * S, 1.3); } });
      { const W = along([[301, 208], [240, 226], [172, 222], [TX + 24, TY - 14]]), [x, y] = W(c); prints(W, c, JAPH, 1, 0.07); son(x, y, JAPH, now, 5.2); }
      if (w > 0.3) see(ramp(w, 0.3, 0.9), () => { const x = 40, y = 244; jar(x - 2, y - 5, 24, 1); light(x, y, 3.4, HAM, 0.85); });
    },
    years({ s, now }) {
      // 一排一百格，一格一年：前六排是洪水以前的六百年，一道水线，后面三百五十格一格格亮起来，到九百五十；最后帐棚边挪亚的光灭了，只剩一圈
      const n = Math.round(350 * ramp(s, 0.6, 4.8)), out = ramp(s, 5, 6.6), pos = (i) => [51.5 + (i % 100) * 3, 40 + Math.floor(i / 100) * 11 + (i >= 600 ? 12 : 0)];
      sky(1); hills(204, L, R, 0.9); ground(204, '#2c2a38');
      for (const [a, b, c, al, w] of [[0, 600, PALE, 0.8, 0.9], [600 + n, 950, PALE, 0.22, 0.7], [600, 600 + n, GOLD, 1, 1.4]]) { g.beginPath(); for (let i = a; i < b; i++) { const [x, y] = pos(i); g.moveTo(x, y); g.lineTo(x, y - (i % 10 === 0 ? 8 : 6)); } ink(c, al, w); }
      for (let m = 0; m < 3; m++) { g.beginPath(); for (let x = 48; x <= 352; x += 4) g.lineTo(x, 99 + m * 2.6 + Math.sin(x * 0.12 + now * 1.4 + m) * 1.3); ink('104,164,232', 1 - m * 0.28, 1.2); }
      for (let m = 0; m < 9; m++) { const [, y] = pos(m * 100); if (m < 6 || n >= (m - 5) * 100) { ell(356, y - 4, 1.9, 1.9); fill('#ffe29e'); } }
      longTent(252, 232, 1.35, 0.7 * (1 - 0.6 * out)); for (const [x, y, z] of [[40, 230, 0.9], [84, 238, 1], [340, 236, 0.95], [380, 228, 0.85], [-30, 236, 1], [440, 238, 1], [500, 228, 0.9], [-90, 228, 0.9]]) vine(x, y, z, 1, now, x);
      person(168, 226, now, 1 - out, 6, 1); if (out > 0.01) gone(168, 226, 7.5, out);
      for (const [x, c] of [[134, SHEM], [150, HAM], [186, JAPH]]) see(ramp(s, 4.6, 5.6), () => son(x, 246, c, now, 3.8));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
