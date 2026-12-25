// 《法句经》第 24 章（渴爱品）的画面。说法和第 1 章一致：一点光 = 一个人的心，未定蓝白，被渴爱压住 红，清净 金。佛陀不画，只有光。
// 渴爱从头到尾都是红的：红藤、红水、红绳、田里的红草。放下它以后，同一个地方变成金的。
// 末尾的 tools 是第 24–26 章共用的画笔（河、藤、树林、绳、田、猴、兔、蜘蛛……），后两章从这里引。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { DARK, LEAF, ORA, PINK, RED, brushes } from './mangala-sutta-kit.js';

export const BEATS = [
  { at: '就会像蔓藤一样越长越大', set: 'creeper', dur: 7, p: {} },
  { at: '从这棵树跳到那棵树', set: 'monkey', dur: 7.5, p: {} },
  { at: '像淋了雨的毗罗那草', set: 'grass', dur: 7, p: {} },
  { at: '像水珠从莲叶上滚落', set: 'leaf', dur: 6.5, p: {} },
  { at: '把渴爱的根挖掉', set: 'dig', dur: 7, p: {} },
  { at: '像河水折断芦苇', set: 'reeds', dur: 7, p: {} },
  { at: '树砍断了还会重新长出来', set: 'stump', dur: 7.5, p: {} },
  { at: '三十六条水流', set: 'streams', dur: 7.5, p: {} },
  { at: '就用智慧砍断它的根', set: 'cutvine', dur: 7, p: {} },
  { at: '这些人就会落入生和老', set: 'age', dur: 7.5, p: {} },
  { at: '像被套住的兔子一样团团转', set: 'hare', dur: 7, p: {} },
  { at: '就该赶走渴爱', set: 'hare', dur: 6.5, p: { free: 1 } },
  { at: '走出了林子', set: 'wood', dur: 6.5, p: { out: 1 } },
  { at: '已经自由了，又跑回束缚里去', set: 'wood', dur: 7, p: { out: 1, back: 1 } },
  { at: '铁打的、木头做的、草绳编的', set: 'chains', dur: 7, p: {} },
  { at: '迷恋珠宝耳环', set: 'jewels', dur: 7, p: { down: 1 } },
  { at: '连这个也斩断', set: 'jewels', dur: 7, p: { down: 1, cut: 1 } },
  { at: '就像蜘蛛落进自己织的网', set: 'web', dur: 7, p: { fall: 1 } },
  { at: '放下一切苦，向前走', set: 'web', dur: 6.5, p: { fall: 1, cut: 1 } },
  { at: '放下前面的，放下后面的', set: 'shore', dur: 8, p: {} },
  { at: '在把自己的束缚绑得更牢', set: 'tether', dur: 7, p: { wind: 1 } },
  { at: '会斩断魔的束缚', set: 'tether', dur: 7, p: { wind: 1, cut: 1 } },
  { at: '他拔掉了轮回存在的箭', set: 'arrow', dur: 7, p: {} },
  { at: '哪个在前哪个在后', set: 'beads', dur: 7.5, p: {} },
  { at: '一切事物都沾不上我', set: 'summit', dur: 8, p: {} },
  { at: '法的布施最胜', set: 'gifts', dur: 8, p: {} },
  { at: '财富会害了没智慧的人', set: 'hoard', dur: 7, p: {} },
  { at: '害不了寻求彼岸的人', set: 'hoard', dur: 7.5, p: { pass: 1 } },
  { at: '田地的毛病是杂草', set: 'field', dur: 7, p: { weed: 1 } },
  { at: '布施给离了这些的人', set: 'field', dur: 7.5, p: { weed: 0, ripe: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { hare: { free: 0 }, wood: { out: 0, back: 0 }, jewels: { down: 0, cut: 0 }, web: { fall: 0, cut: 0 }, tether: { wind: 0, cut: 0 }, hoard: { pass: 0 }, field: { weed: 0, ripe: 0 } });

export const RND = (() => { const r = seeded(241); return Array.from({ length: 400 }, () => [r(), r(), r(), r()]); })();
export const mod = (a, m) => ((a % m) + m) % m;
const FIELD = (() => { const r = seeded(88), out = []; for (let k = 0; k < 9; k++) { const y = 128 + k * k * 1.7 + k * 5, z = 0.45 + k * 0.1; for (let x = L + (k % 2) * 9; x < R; x += 21 * z + 3) out.push({ x: x + (r() - 0.5) * 5, y: y + (r() - 0.5) * 3, z, t: r() }); } return out; })();

/** 第 24–26 章共用的画笔 */
export function tools(K0) {
  const K = brushes(K0), { g, at, curve, dash, dim, ell, fill, flame, glow, ground, hills, ink, light, part, path, ring, seg, shape, tree } = K;
  /** 一颗心：蓝白打底，red 有多红，gold 有多金 */
  const mind = (x, y, r, now, { red = 0, gold = 0, a = 1 } = {}) => { const q = r * (1 + 0.05 * Math.sin(now * 2.2)); glow(x, y, r * 8, r * 7, gold > red ? GOLD : red > 0.05 ? RED : LAMP, 0.28 * a); light(x, y, q, LAMP, a * (1 - Math.max(red, gold))); light(x, y, q, RED, a * red); light(x, y, q, GOLD, a * gold); };
  /** 清净的心四周短短的光芒 */
  const rays = (x, y, r0, r1, now, a = 1, c = GOLD, m = 20) => { if (a > 0.01) for (let n = 0; n < m; n++) { const t = (n / m) * TAU + now * 0.05, q = lerp(r0, r1, n % 2 ? 0.65 : 1); seg(x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * q, y + Math.sin(t) * q, c, 0.75 * a, 1.1); } };
  /** 横着流过去的河，y0 到 y1；往右流 */
  const river = (y0, y1, now, { v = 30, c = '#1b3560', line = LAMP, x0 = L, x1 = R, a = 1 } = {}) => {
    g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip(); fill(c);
    for (let n = 0; n < 54; n++) { const [q, w, e] = RND[n], y = lerp(y0 + 3, y1 - 2, (n + 0.5) / 54), x = L + mod(q * 1240 + now * v * (0.7 + w * 0.6), R - L), len = 26 + e * 58, pts = []; for (let d = 0; d <= len; d += 6) pts.push([x + d, y + Math.sin((x + d) * 0.07 + n) * 1.6]); path(pts); ink(line, a * (0.3 + 0.4 * e), n % 3 ? 0.8 : 1.3); }
    g.restore(); for (const y of [y0, y1]) if (y < 290) seg(x0, y, x1, y, line, 0.8 * a, 1.3);
  };
  /** 藤：沿着 pts 长到 q，两边带叶子 */
  const vine = (pts, q, now, { c = RED, w = 2.4, leaf = 1, a = 1, gap = 5 } = {}) => {
    if (q <= 0.01) return; const p = part(pts, q); path(p); ink(c, a, w);
    for (let n = 3; n < p.length - 1; n += gap) { const [x, y] = p[n], [x1, y1] = p[n + 1], t = Math.atan2(y1 - y, x1 - x), k = cl((p.length - n) / 12) * leaf, e = n % 2 ? 1 : -1; at(x, y, t + e * 1.1 + Math.sin(now * 1.3 + n) * 0.1, () => { shape([[0, 0], [5 * k, -5 * k, 13 * k, 0], [5 * k, 5 * k, 0, 0]]); g.closePath(); g.globalAlpha *= a; fill('rgba(122,46,44,0.95)'); g.globalAlpha /= a || 1; ink(c, a, 0.9); }); }
    if (q < 0.99) { const [x, y] = p.at(-1); g.beginPath(); for (let t = 0; t < 5; t += 0.4) g.lineTo(x + Math.cos(t) * (6 - t), y - 4 + Math.sin(t) * (6 - t)); ink(c, a, 1.2); }
  };
  /** 粗的绳子：两股拧在一起 */
  const rope = (pts, c = '226,196,130', w = 5, a = 1) => { path(pts); ink('24,18,20', a, w + 2); path(pts); ink(c, a, w); for (let n = 1; n < pts.length; n++) { const [x0, y0] = pts[n - 1], [x1, y1] = pts[n], d = Math.hypot(x1 - x0, y1 - y0), t = Math.atan2(y1 - y0, x1 - x0) + 0.9; for (let q = 0; q < d; q += 5) { const x = lerp(x0, x1, q / d), y = lerp(y0, y1, q / d); seg(x - Math.cos(t) * w * 0.5, y - Math.sin(t) * w * 0.5, x + Math.cos(t) * w * 0.5, y + Math.sin(t) * w * 0.5, '60,40,30', a * 0.8, 0.9); } } };
  /** 直的大树干和垂下来的根须；一片林子用它排 */
  const trunk = (x, y, w, h, a = 1, c = PALE) => { shape([[x - w * 0.9, y], [x - w * 0.4, y - 16, x - w * 0.42, y - h], [x + w * 0.42, y - h], [x + w * 0.4, y - 16, x + w * 0.9, y]]); g.closePath(); g.globalAlpha = a; fill('#131d38'); g.globalAlpha = 1; ink(c, 0.85 * a, 1.2); for (let n = -1; n <= 1; n++) seg(x + n * w * 0.2, y - 12 - n * 5, x + n * w * 0.18, y - h + 10, c, 0.28 * a, 0.7); };
  /** 猴子：吊着或跳着，原点在肚子中间；reach 手伸多高 */
  const monkey = (x, y, k, now, { hang = 0, tilt = 0, flip = 1 } = {}) => at(x, y, tilt, () => {
    g.scale(k * flip, k); const w = Math.sin(now * 2.4) * 2 * hang, F = '#7a5636', E = '244,204,150';
    const limb = (pts) => { shape(pts); ink(E, 1, 6.4); shape(pts); ink('122,86,54', 1, 4.2); };
    shape([[-12, 8], [-30, 14 + w, -30, -4], [-30, -16, -22, -14]]); ink(E, 1, 2.6);
    if (hang) { limb([[5, -10], [6, -24, 2, -36]]); limb([[2, -8], [16, -2, 22, 4]]); limb([[-6, 10], [-10 + w, 22, -4 + w, 28]]); limb([[2, 12], [6 + w, 22, 12 + w, 24]]); } else { limb([[6, -8], [20, -14, 30, -20]]); limb([[4, -4], [20, -4, 31, -8]]); limb([[-8, 8], [-20, 12, -30, 20]]); limb([[-4, 10], [-14, 18, -24, 27]]); }
    ell(-1, 1, 12, 15, hang ? 0 : 1.0); fill(F); ink(E, 1, 1.3);
    ell(10, -17, 9.5, 9); fill(F); ink(E, 1, 1.3); for (const e of [-1, 1]) { ell(10 + e * 9.5, -18, 3, 3.6); fill('#b98a62'); ink(E, 1, 0.9); } ell(12, -14.5, 6, 5.4); fill('#d8ab80'); for (const e of [-1, 1]) { ell(12 + e * 2.8, -18, 1.1, 1.3); fill('#120d14'); }
  });
  /** 兔子，头朝右；t 跑的步子 */
  const rabbit = (x, y, k, t, flip = 1, still = 0) => at(x, y - Math.abs(Math.sin(t)) * 5 * k * (1 - still), 0, () => {
    g.scale(k * flip, k); const w = Math.sin(t) * 6 * (1 - still);
    for (const [x0, x1] of [[-12, -18 - w], [-9, -8 + w], [11, 17 + w], [8, 10 - w]]) { shape([[x0, -8], [x0 + 1, -3, x1, 0]]); ink(LAMP, 1, 4); }
    shape([[-20, -8], [-22, -22, -6, -22], [8, -22, 14, -14], [14, -4, 2, -4], [-16, -2, -20, -8]]); g.closePath(); fill('#8fa0c8'); ink(LAMP, 1, 1.3); ell(-21, -14, 4, 4); fill('#eaf0ff');
    for (const d of [0, 4]) { shape([[14 + d, -24], [6 + d, -34, 1 + d, -44 + d], [12 + d, -40, 18 + d, -26]]); g.closePath(); fill('#8fa0c8'); ink(LAMP, 1, 1.1); }
    ell(17, -20, 8, 6.6, 0.2); fill('#8fa0c8'); ink(LAMP, 1, 1.3); ell(19.5, -21.5, 1.3, 1.3); fill('#10182e');
  });
  const spider = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { const q = (n - 1.5) * 0.55, w = Math.sin(now * 3 + n * 1.7 + e) * 1.4; path([[e * 4, q * 5], [e * 14, q * 14 - 8 + w], [e * 21, q * 24 + 3 + w]]); ink('246,214,170', 1, 1.6); } ell(0, 8, 8, 10); fill('#4a2f38'); ink('246,214,170', 1, 1.4); for (const y1 of [4, 9, 14]) seg(-4, y1, 4, y1, '246,214,170', 0.7, 0.9); ell(0, -4, 5.4, 5); fill('#5a3a40'); ink('246,214,170', 1, 1.2); });
  /** 包袱：布包着，上面打结 */
  const bundle = (x, y, r, c = '#6b4a34', e = ORA) => { shape([[x - r, y], [x - r * 1.25, y - r * 1.1, x - r * 0.2, y - r * 1.35], [x + r * 0.2, y - r * 1.35], [x + r * 1.25, y - r * 1.1, x + r, y]]); g.closePath(); fill(c); ink(e, 1, 1.4); for (const d of [-1, 1]) { shape([[x, y - r * 1.35], [x + d * r * 0.4, y - r * 2, x + d * r * 0.75, y - r * 1.62], [x + d * r * 0.4, y - r * 1.3, x, y - r * 1.35]]); g.closePath(); fill(c); ink(e, 1, 1.1); shape([[x + d * 2, y - r * 1.25], [x + d * r * 0.5, y - r * 0.8, x + d * r * 0.6, y - r * 0.15]]); ink(e, 0.6, 0.9); } };
  /** 一行一行的稻子；weed 红草多密，ripe 稻子多熟 */
  const paddy = (now, weed, ripe) => { for (const { x, y, z, t } of FIELD) { if (y > 148 && y < 184) continue; const w = Math.sin(now * 1.1 + x * 0.03) * 2 * z, red = cl(weed * 1.5 - t * 0.5), h = lerp(20, 27, ripe) * z * lerp(1, 0.62, red); for (const e of [-1, 0, 1]) { shape([[x, y], [x + e * 3 * z, y - h * 0.6, x + e * 8 * z + w, y - h * (1 - Math.abs(e) * 0.15)]]); ink(ripe > 0.05 ? GOLD : LEAF, lerp(0.95, 0.5, red), 1.4 * z + 0.3); if (ripe > 0.05) { const d = e || 1, hx = x + e * 8 * z + w, hy = y - h * (1 - Math.abs(e) * 0.15); shape([[hx, hy], [hx + d * 6 * z, hy - 5 * z, hx + d * 9 * z, hy + 7 * z]]); ink(GOLD, ripe, 0.9); for (let m = 0; m < 5; m++) { const q = m / 4, u = 1 - q; ell(hx + 2 * u * q * d * 6 * z + q * q * d * 9 * z, hy - 2 * u * q * 5 * z + q * q * 7 * z + 1.4 * z, 0.9 * z * ripe, 1.9 * z * ripe, d * 0.4); fill('rgb(255,214,128)'); } } } if (red > 0.02 && t < 0.62) for (let n = -2; n <= 2; n++) { const hh = 34 * z * red * (0.7 + t * 0.6); shape([[x + 8 * z, y + 2], [x + 8 * z + n * 3 * z, y - hh * 0.7, x + 8 * z + n * 7 * z + w * 1.4, y - hh * (1 - Math.abs(n) * 0.13)]]); ink(RED, 0.95, 1.5 * z + 0.3); } } };
  /** 远岸的山和近处的岸：河从中间竖着隔开 */
  const banks = (now, xa, xb, y = 170, { a = 1 } = {}) => { river(y - 8, 330, now, { v: 16 }); if (a > 0.01) dim(a, () => { for (const [x0, x1, d] of [[L, xa, 1], [R, xb, -1]]) { const w = (xb - xa) * 0.3; shape([[x0, y - 8], [x1 + d * w, y - 8], [x1 + d * w * 0.5, y + 14, x1 - d * 6, y + 40], [x1 - d * w * 0.7, y + 74, x1 - d * w * 1.2, 330], [x0, 330]]); g.closePath(); fill('#1b2745'); ink(LAMP, 0.9, 1.5); g.save(); g.clip(); for (let n = 1; n < 8; n++) seg(x0, y - 8 + n * n * 3, x1 + d * 60, y - 8 + n * n * 3, PALE, 0.16, 0.7); for (let n = 0; n < 40; n++) { const [q, e, z] = RND[n + 30]; const tx = L + q * (R - L), ty = y + e * 90; for (const m of [-1, 0, 1]) seg(tx, ty, tx + m * 4, ty - 6 - z * 6, LEAF, 0.45, 1); } g.restore(); } }); };
  /** 尖头带倒刺的箭，箭头在原点，箭身往右上 */
  const arrow = (x, y, rot, k = 1, a = 1) => at(x, y, rot, () => dim(a, () => { g.scale(k, k); seg(0, 0, 118, 0, '226,196,130', 1, 3); path([[-20, 0], [4, -9], [-2, 0], [4, 9]]); g.closePath(); fill('#c9d4ee'); ink(LAMP, 1, 1.2); for (const e of [-1, 1]) for (let n = 0; n < 5; n++) seg(92 + n * 5, 0, 99 + n * 5, e * 9, PINK, 1, 1.5); }));
  const dust = (now, a, c = PALE) => { for (let n = 0; n < 60; n++) { const [q, w, e] = RND[n + 90]; ell(L + mod(q * 1240 + now * 6, R - L), mod(w * 300 + now * (4 + e * 8), 300) - 10, 0.8 + e, 0.8 + e); fill(`rgba(${c},${a * (0.3 + 0.4 * e)})`); } };
  return { ...K, arrow, banks, bundle, dust, mind, monkey, paddy, rabbit, rays, river, rope, spider, trunk, vine, curve, dash, flame, ground, hills, tree };
}

const sets = (K0) => {
  const K = tools(K0), { g, arrow, at, banks, bowl, bundle, curve, dash, dim, dust, ell, fill, flower, glow, ground, hills, hut, ink, light, mind, monkey, moon, paddy, part, path, rabbit, rays, ring, river, road, rope, seg, shape, sky, spider, steps, tree, trunk, vine } = K;
  /** 缠在树干上往上爬的藤 */
  const climb = (x0, y0, h, w, turns, ph) => Array.from({ length: 90 }, (_, n) => { const q = n / 89; return [x0 + Math.sin(q * turns * TAU + ph) * w * (1 - q * 0.3), y0 - q * h]; });
  const bough = (x, y, k, a = 1) => { for (const [dx, dy, r] of [[-46, 8, 34], [44, 10, 36], [-16, -14, 38], [22, -10, 36], [0, 14, 34]]) { ell(x + dx * k, y + dy * k, r * k, r * 0.72 * k); g.globalAlpha = a; fill('#1b3440'); g.globalAlpha = 1; ink(LEAF, 0.7 * a, 1.1); for (let n = 0; n < 8; n++) { const t = n * 2.4, q = Math.sqrt((n + 0.4) / 8) * 0.8; g.beginPath(); g.arc(x + (dx + Math.cos(t) * r * q) * k, y + (dy + Math.sin(t) * r * 0.7 * q) * k, 5 * k, 0.4 + n, 3.2 + n); ink(LEAF, 0.55 * a, 0.9); } } };
  const fruit = (x, y, k = 1) => { seg(x, y - 9 * k, x, y - 3 * k, LEAF, 1, 1); ell(x, y + 2 * k, 5.4 * k, 6.2 * k); fill('#d9863e'); ink('255,214,150', 1, 1.1); };
  const wither = (x, y, r, k) => { at(x, y, 0, () => { const c = k > 0.5 ? '176,132,96' : PINK; for (let n = 0; n < 7; n++) { const t = (n / 7) * TAU, d = lerp(0.62, 0.42, k); ell(Math.cos(t) * r * d, Math.sin(t) * r * d + k * r * 0.35, r * 0.42, r * lerp(0.25, 0.12, k), t + k * 0.9); fill(`rgba(${c},${lerp(0.6, 0.45, k)})`); ink(c, 0.95, 1); } ell(0, k * r * 0.35, r * 0.2, r * 0.2); fill(`rgba(${GOLD},${1 - k * 0.6})`); }); };
  /** 剖开的地：地面在 y，下面看得见根 */
  const cutaway = (y) => { g.fillStyle = '#1c1f33'; g.fillRect(L, y, R - L, 400); for (let n = 0; n < 90; n++) { const [q, w, e] = RND[n]; ell(L + q * (R - L), y + 10 + w * 170, 2 + e * 4, 1.4 + e * 2.4); ink(PALE, 0.22, 0.8); } seg(L, y, R, y, LAMP, 0.85, 1.6); };

  return {
    creeper({ s, now }) {
      sky(0.7); hills(236, 0.7); ground(238); const q = ramp(s, 0.2, 6.4);
      for (const [x, k] of [[-190, 0.9], [-60, 0.7], [470, 0.8], [620, 1]]) tree(x, 240, k * 1.7, now, 0.3, x & 1);
      trunk(212, 244, 24, 170); bough(212, 58, 1.25, lerp(1, 0.7, q));
      const V = [climb(212, 236, 196, 17, 3.2, 0), climb(212, 238, 178, 21, 2.6, 2.1), climb(214, 236, 214, 27, 2.1, 4.2)];
      const from = curve(96, 226, 140, 256, 206, 238, 24); vine(from, ramp(q, 0, 0.16), now, { w: 3.4 });
      V.forEach((v, n) => vine(v, cl(q * 1.15 - 0.14 - n * 0.05), now, { w: 3.2 - n * 0.4, leaf: 1.25, gap: 4 }));
      for (let n = 0; n < 5; n++) vine(curve(208 + n * 3, 84, 150 + n * 30, 20 + (n % 2) * 26, 120 + n * 48, 76 + (n % 2) * 20, 26), ramp(q, 0.62 + n * 0.05, 1), now, { w: 2, leaf: 1 });
      mind(96, 222, 9, now, { red: 0.25 + 0.6 * q });
    },
    monkey({ s, now }) {
      sky(0.8); hills(232, 0.6); ground(234);
      const X = [36, 200, 364], j = [ramp(s, 1, 2.9), ramp(s, 3.9, 5.9)], leg = j[0] < 1 ? 0 : 1, t = j[leg], x0 = X[leg], x1 = X[leg + 1];
      for (const x of [-300, -130, 530, 690]) { trunk(x, 236, 14, 130, 0.6); bough(x, 90, 0.8, 0.6); }
      for (const x of X) { trunk(x, 236, 15, 134); bough(x, 70, 0.96); seg(x - 38, 92, x + 38, 90, '198,150,116', 1, 4); for (const [dx, dy] of [[-34, 100], [30, 98], [-8, 34], [44, 58]]) if (!(x === X[leg] && t > 0) || dx > 0) fruit(x + dx, dy); }
      const fly = t > 0.02 && t < 0.98, x = lerp(x0, x1, t), y = 128 - Math.sin(Math.PI * t) * 30;
      if (t > 0.02) dash(() => { path(part(curve(x0, 128, (x0 + x1) / 2, 60, x1, 128), t)); ink(ORA, 0.55, 1.3); });
      if (j[0] >= 1) dash(() => { path(curve(X[0], 128, 118, 60, X[1], 128)); ink(ORA, 0.4, 1.2); });
      monkey(x, y, 1.12, now, { hang: fly ? 0 : 1, tilt: fly ? (t - 0.5) * 0.7 : Math.sin(now * 1.4) * 0.06 });
      // 地上同时走着一颗心：一世留下一个熄掉的圈
      X.forEach((q, n) => { ell(q, 252, 30, 7); fill('#0d1530'); ink(PALE, 0.6, 1); if (x > q + 12) ring(q, 243, 8, PALE, 0.75, 1.4); }); mind(x, 243 - Math.sin(Math.PI * t) * 34, 7.5, now, { red: 0.55 });
    },
    grass({ s, now }) {
      sky(0.35); hills(226, 0.5); ground(228); const q = ramp(s, 0.4, 6.2);
      for (let n = 0; n < 130; n++) { const [a, b, c] = RND[n], x = L + mod(a * 1240 - now * 30, R - L), y = -60 + mod(b * 320 + now * (190 + c * 60), 320); seg(x, y, x - 4, y + 15, LAMP, 0.5, 1); }
      mind(200, 214, 10, now, { red: 0.45 + 0.35 * q, a: 1 });
      const tuft = (x, y, h, a, sd) => { for (let n = 0; n < 15; n++) { const e = (n - 7) / 7, hh = h * (0.7 + 0.3 * RND[n + sd][0]), w = Math.sin(now * 1.2 + n + x) * 3; shape([[x + e * 7, y], [x + e * 13, y - hh * 0.7, x + e * hh * 0.42 + w, y - hh * (1 - Math.abs(e) * 0.28)]]); ink(n % 4 ? '126,178,160' : '206,226,196', a, 2); if (n % 3 === 0 && h > 60) { const tx = x + e * hh * 0.42 + w, ty = y - hh * (1 - Math.abs(e) * 0.28); for (let m = 0; m < 5; m++) seg(tx, ty - 4 + m * 4, tx + (m % 2 ? 5 : -5), ty - 9 + m * 4, '226,170,150', a, 1.2); } } };
      for (const [n, x] of [-330, -240, -150, -70, 14, 66, 112, 156, 246, 290, 338, 392, 470, 560, 650, 740].entries()) tuft(x, 236 + (n % 3) * 5, lerp(24, 128 + RND[n][2] * 50, cl(q * 1.2 - RND[n][1] * 0.2)), 0.95, n * 7);
      if (q > 0.6) for (const [n, x] of [184, 218].entries()) tuft(x, 244, 78 * ramp(q, 0.6, 1), 0.9, n * 9 + 200);
    },
    leaf({ s, now }) {
      sky(0.9); river(172, 330, now, { v: 6 });
      for (const [x, y, k] of [[-260, 200, 0.7], [-110, 222, 0.8], [520, 205, 0.7], [680, 226, 0.9]]) { ell(x, y, 80 * k, 18 * k); fill('#1f4048'); ink(LEAF, 0.8, 1.2); }
      const X = 200, Y = 128, RX = 142, RY = 46; shape([[X + 4, Y + 20], [X + 18, 190, X - 4, 270]]); ink(LEAF, 0.9, 6); shape([[X + 4, Y + 20], [X + 18, 190, X - 4, 270]]); ink('30,64,72', 1, 3.4);
      g.beginPath(); for (let n = 0; n <= 90; n++) { const t = (n / 90) * TAU, w = 1 + Math.sin(t * 7) * 0.03; g.lineTo(X + Math.cos(t) * RX * w, Y + Math.sin(t) * RY * w); } g.closePath(); fill('#24535a'); ink('176,226,200', 1, 2); for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU; shape([[X, Y - 4], [X + Math.cos(t) * RX * 0.5, Y + Math.sin(t) * RY * 0.5 - 4, X + Math.cos(t) * RX * 0.94, Y + Math.sin(t) * RY * 0.94]]); ink(LEAF, 0.6, 1); }
      const drop = (x, y, r) => { ell(x, y, r, r * 0.9); fill('rgba(120,168,232,0.95)'); ink('232,240,255', 1, 1.2); ell(x - r * 0.3, y - r * 0.35, r * 0.26, r * 0.2); fill('#fff'); };
      for (let n = 0; n < 9; n++) { const t0 = (s > 6.4 ? now * 0.16 : s * 0.16) + n / 9, t = mod(t0, 1), a = 0.25 + n * 0.72, ex = X + Math.cos(a) * RX, ey = Y + Math.abs(Math.sin(a)) * RY; if (t < 0.6) { const q = ease(t / 0.6); drop(lerp(X + Math.cos(a) * 26, ex, q), lerp(Y - 2, ey, q), 7); } else { const q = (t - 0.6) / 0.4, y = lerp(ey, 214 + (n % 3) * 14, q * q); if (q < 0.94) drop(ex + Math.cos(a) * 5, y, 6); else { ell(ex, 216 + (n % 3) * 14, 18, 4); ink(LAMP, 0.9, 1.3); } } }
      mind(X, Y - 34, 10, now, { gold: ramp(s, 0, 3) }); rays(X, Y - 34, 16, 27, now, ramp(s, 2, 5));
    },
    dig({ s, now }) {
      sky(0.8); hills(118, 0.6); cutaway(120); const up = ramp(s, 1.6, 5.6), X = 214, Y = 120 - up * 62, pry = lerp(0, 0.34, up);
      // 挖开的坑
      shape([[132, 118], [146, 226, 214, 236], [284, 226, 296, 118]]); g.closePath(); fill('#0b1020'); ink(PALE, 0.7, 1.2); for (const [x, r] of [[96, 22], [324, 24]]) { shape([[x - r * 1.7, 121], [x, 121 - r * 1.5 * (0.6 + 0.4 * up), x + r * 1.7, 121]]); g.closePath(); fill('#2d2c40'); ink(PALE, 0.8, 1.2); }
      for (let n = 0; n < 17; n++) { const e = (n - 8) / 8, len = 92 + RND[n][0] * 34, w = Math.sin(now * 1.6 + n) * 3 * up; shape([[X + e * 8, Y], [X + e * 26, Y + len * 0.5, X + e * 46 + w, Y + len * (1 - Math.abs(e) * 0.24)]]); ink(RED, 1, 2.2); for (const m of [0.45, 0.7]) seg(X + e * 34 * m, Y + len * m, X + e * 34 * m + (n % 2 ? 9 : -9), Y + len * m + 9, RED, 0.8, 1); }
      for (let n = 0; n < 13; n++) { const e = (n - 6) / 6; shape([[X + e * 7, Y], [X + e * 12, Y - 34, X + e * 32 + Math.sin(now + n) * 2, Y - 58 + Math.abs(e) * 16]]); ink(LEAF, 0.95, 2); }
      ell(X, Y, 12, 5); fill('#4a3630'); ink(ORA, 0.9, 1.2);
      // 挖土的木棒：尖头插在根底下，往上撬
      at(150, 122, pry, () => { path([[-78, -62], [62, 72], [70, 88], [54, 80], [-86, -54]]); g.closePath(); fill('#7a5636'); ink('244,204,150', 1, 1.4); }); mind(62, 56, 9.5, now, { red: 0.3 * (1 - up), gold: up });
    },
    reeds({ s, now }) {
      sky(0.7); hills(120, 0.6); river(122, 330, now, { v: 130, c: '#22304f', line: '236,160,140' });
      for (let n = 0; n < 23; n++) { const x = -190 + n * 34 + RND[n][0] * 10, y = 196 + RND[n][1] * 46, h = 118 + RND[n][2] * 26, t = ramp(s, 0.7 + cl((x - 10) / 400) * 3.4, 1.5 + cl((x - 10) / 400) * 3.4), b = 0.18 + 0.1 * Math.sin(now * 3 + n), kx = x + b * 24, ky = y - h * 0.42;
        shape([[x, y], [x, ky + 20, kx, ky]]); ink(LEAF, 1, 3.4); at(kx, ky, lerp(b, 1.95 + 0.1 * Math.sin(now * 4 + n), t), () => { seg(0, 0, 0, -h * 0.58, LEAF, 1, 3); for (let m = 0; m < 9; m++) for (const e of [-1, 1]) seg(0, -h * 0.58 + m * 4, e * (7 - m * 0.5), -h * 0.58 - 7 + m * 4, '226,196,150', 1, 1.4); shape([[0, -h * 0.2], [12, -h * 0.34, 24, -h * 0.26]]); ink(LEAF, 0.9, 1.7); }); if (t > 0.4) for (const e of [-3, 0, 3]) seg(kx + e, ky + 3, kx + e * 1.6, ky - 6, '240,226,180', 1, 1.2);
        ell(x, y + 1, 11, 3); ink(LAMP, 0.8, 1.2); }
    },
    stump({ s, now }) {
      sky(0.8); hills(148, 0.6); cutaway(150); const fall = ramp(s, 0.2, 1.7), grow = ramp(s, 2.6, 7), X = 190;
      for (let n = 0; n < 11; n++) { const e = (n - 5) / 5; const r = curve(X + e * 15, 150, X + e * 40, 190, X + e * 118, 214 + (1 - Math.abs(e)) * 34, 18); path(r); ink(RED, 0.95, 4 - Math.abs(e) * 1.6); glow(r[9][0], r[9][1], 30, 24, RED, 0.16 + 0.12 * Math.sin(now * 2 - n)); path(curve(...r[9], r[9][0] + e * 20, r[9][1] + 22, r[9][0] + e * 34, r[9][1] + 32, 8)); ink(RED, 0.8, 1.4); }
      if (fall < 1) at(X + 14, 122, 1.45 * fall * fall, () => dim(1 - ramp(fall, 0.8, 1), () => { shape([[-14, 0], [-10, -80], [10, -80], [14, 0]]); g.closePath(); fill(DARK); ink(PALE, 1, 1.3); bough(0, -96, 0.7); }));
      if (fall > 0.85) dim(ramp(fall, 0.85, 1), () => { at(300, 148, 0, () => { shape([[-8, 0], [30, -5, 520, -4], [520, -24], [30, -25, -8, -22]]); g.closePath(); fill(DARK); ink(PALE, 0.9, 1.3); ell(-8, -11, 5, 11); fill('#6d5128'); ink(ORA, 1, 1.2); for (let n = 0; n < 5; n++) seg(20, -7 - n * 4, 510, -7 - n * 3.4, PALE, 0.22, 0.7); }); });
      shape([[X - 26, 151], [X - 17, 138, X - 17, 122], [X + 17, 122], [X + 17, 138, X + 26, 151]]); g.closePath(); fill(DARK); ink(PALE, 1, 1.4); ell(X, 122, 17, 5); fill('#6d5128'); ink(ORA, 1, 1.4); ell(X, 122, 9, 2.6); ink(ORA, 0.8, 1);
      for (const [n, [dx, tx, h]] of [[-13, -52, 80], [-4, -14, 108], [6, 24, 98], [14, 58, 70]].entries()) { const v = curve(X + dx, 124, X + dx + tx * 0.2, 124 - h * 0.6, X + dx + tx * 0.7, 124 - h, 26); vine(v, cl(grow * 1.2 - n * 0.06), now, { c: '236,150,110', w: 3, leaf: 1.35, gap: 3 }); }
      at(84, 146, -0.5, () => { seg(0, 0, 56, 0, '198,150,116', 1, 4); shape([[48, -3], [44, -18, 34, -20], [58, -26, 68, -18], [62, -10, 60, -3]]); g.closePath(); fill('#93a3c8'); ink(LAMP, 1, 1.3); });
    },
    streams({ s, now }) {
      sky(0.7); const k = ramp(s, 0.8, 6.6), X = lerp(84, 282, k), P = (n, u) => { const e = (n - 17.5) / 17.5, sp = 150 * Math.abs(1 - cl((u + 60) / 300)) ** 1.5 + 32; return [u, 146 + e * sp + Math.sin(u * 0.028 + n * 0.5 - now * 1.4) * (6 + 6 * Math.abs(e)) - (u - 200) * 0.02]; };
      for (let n = 0; n < 36; n++) { const pts = []; for (let u = L; u <= 344; u += 12) pts.push(P(n, u)); path(pts); ink('44,62,112', 1, 9); path(pts); ink(n % 3 ? '120,84,130' : RED, 0.9, 2); path(pts); g.save(); g.setLineDash([16, 26]); g.lineDashOffset = -now * 90 - n * 9; ink('255,176,150', 0.95, 1.1); g.restore(); }
      // 可爱的东西：一大朵花，和挂在后面的首饰
      glow(352, 142, 90, 100, ORA, 0.5); for (let m = 0; m < 2; m++) for (let n = 0; n < 9; n++) at(352, 142, (n / 9) * TAU + m * 0.35, () => { ell(0, m ? -20 : -36, m ? 9 : 12, m ? 18 : 24); fill(m ? '#b86f78' : '#8a4a62'); ink('255,206,190', 1, 1.2); }); ell(352, 142, 12, 12); fill('#f2c46a');
      for (let x = 450; x < R; x += 100) flower(x, 146 + (x % 3) * 12, 26, PINK, 0.8);
      { const my = P(17.5, X)[1] - 2 + Math.sin(now * 3) * 4; glow(X, my, 40, 34, '10,14,30', 0.95); mind(X, my, 13, now, { red: 0.2 }); } for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(X, 146, 20 + n * 7, Math.PI * 0.72, Math.PI * 1.28); ink(LAMP, 0.9 - n * 0.2, 1.6); } for (let n = 0; n < 9; n++) { const t = mod(now * 0.9 + n / 9, 1); ell(X - 10 - t * 30, 138 - Math.sin(Math.PI * t) * (10 + n * 3), 2, 2); fill(`rgba(${LAMP},${1 - t})`); }
    },
    cutvine({ s, now }) {
      sky(0.8); hills(196, 0.5); cutaway(198); const cut = ramp(s, 1.7, 2.5), fade = ramp(s, 2.6, 5.6), X = 190;
      for (let n = 0; n < 9; n++) { const e = (n - 4) / 4; path(curve(X, 198, X + e * 24, 226, X + e * 84, 250 + (1 - Math.abs(e)) * 16, 14)); ink(RED, lerp(1, 0.4, fade), 3.4 - Math.abs(e)); }
      shape([[X - 5, 199], [X - 5, 186, X - 1, 178], [X + 5, 176], [X + 7, 188, X + 5, 199]]); g.closePath(); fill('#7a2e2c'); ink(RED, 1, 1.4);
      at(X, 176, 0, () => { for (const [n, [tx, ty]] of [[-150, -96], [-70, -150], [40, -150], [130, -100], [190, -40]].entries()) { const f = fade, v = curve(0, 0, tx * 0.3, lerp(ty, 6, f), tx * lerp(1, 1.1, f), lerp(ty, 18, f), 34); vine(v, 1, now, { c: f > 0.5 ? '150,120,120' : RED, w: 3, leaf: lerp(1.5, 0.9, f), gap: 4, a: lerp(1, 0.75, f) }); } });
      // 金的镰刀从右边割过根部
      const t = lerp(-1.1, 0.12, cut); at(lerp(330, 236, cut), lerp(120, 190, cut), t, () => { g.beginPath(); g.moveTo(26, 6); g.quadraticCurveTo(-4, 14, -34, 0); g.quadraticCurveTo(-60, -16, -52, -40); g.quadraticCurveTo(-44, -14, -20, -8); g.quadraticCurveTo(4, -2, 26, -4); g.closePath(); fill('#f0cf86'); ink('255,240,200', 1, 1.4); path([[26, -5], [70, -7], [70, 7], [26, 7]]); g.closePath(); fill('#7a5636'); ink('244,204,150', 1, 1.3); });
      if (cut > 0.4) rays(X, 176, 8, 34, now, 1 - fade * 0.7, GOLD, 14); mind(332, 142, 10, now, { gold: ramp(s, 0.4, 3) });
    },
    age({ s, now }) {
      sky(0.8); hills(150, 0.6); river(168, 330, now, { v: 46, c: '#33253f', line: '240,170,160' });
      // 他追到哪朵，哪朵正开；他一走过，花就垂下、落光
      const t = ramp(s, 0.4, 6.8), x = lerp(8, 340, t);
      [40, 120, 200, 280, 358].forEach((fx, n) => { const w = Math.sin(now + n) * 2, d = x - fx, open = ramp(d, -70, -14), old = ramp(d, 26, 110), y = lerp(lerp(140, 102, open), 146, old); shape([[fx, 200], [fx - 6, 160, fx + w, y]]); ink(LEAF, lerp(1, 0.6, old), 2.6); ell(fx, 203, 26, 6); fill('#1f4048'); ink(LEAF, 0.8, 1);
        if (old < 0.95) dim(1 - old * 0.6, () => { for (const e of [-1.35, 1.35, -0.9, 0.9, -0.45, 0.45, 0]) at(fx + w, y, e * lerp(0.35, 1, open) * lerp(1, 1.8, old), () => { ell(0, -15, lerp(5, 8, open) * (1 - old * 0.5), 18); fill(old > 0.4 ? '#6e4a4c' : '#a8688c'); ink(old > 0.4 ? '200,150,130' : '255,214,230', 1, 1.2); }); }); if (old > 0.5) { shape([[fx + w - 10, y - 8], [fx + w, y - 12, fx + w + 10, y - 8], [fx + w + 5, y + 8, fx + w, y + 10], [fx + w - 5, y + 8, fx + w - 10, y - 8]]); g.closePath(); fill('#6d5b3c'); ink('214,190,140', 1, 1.2); for (let m = 0; m < 3; m++) { ell(fx - 14 + m * 13, 214 + m * 3, 6, 2.6, m); fill('rgba(170,120,120,0.9)'); } } });
      for (let n = 0; n < 7; n++) { const px = L + mod(n * 170 + now * 46, R - L); at(px, 222 + (n % 3) * 16, n, () => { ell(0, 0, 7, 3.4); fill('rgba(230,170,196,0.8)'); }); }
      mind(x, 232 + Math.sin(now * 1.6) * 3, lerp(11, 5.5, t), now, { red: lerp(0.5, 0.3, t), a: lerp(1, 0.8, t) }); ell(x, 246, 24, 5); ink('255,200,180', 0.8, 1.2);
    },
    hare({ s, now, p }) {
      sky(0.9); moon(330, 48, 1); hills(176, 0.7); ground(178); const X = 190, Y = 224, f = p.free;
      for (const k of [1, 0.9, 1.1]) { ell(X, Y, 116 * k, 38 * k); ink('170,140,130', 0.4, 5); } for (let n = 0; n < 46; n++) { const t = n * 2.4, k = 0.92 + RND[n][0] * 0.18; ell(X + Math.cos(t) * 116 * k, Y + Math.sin(t) * 38 * k, 3, 1.7); fill('rgba(206,176,160,0.8)'); }
      const a = now * 1.5, run = f > 0 ? ramp(s, 1.2, 5.6) : 0, hx = lerp(X + Math.cos(a) * 116, 334, f > 0 ? cl(f * 1.2) : 0), hy = lerp(Y + Math.sin(a) * 38, 204, f), dir = f > 0.3 ? 1 : Math.sin(a) > 0 ? -1 : 1;
      const post = () => { shape([[X - 6, Y + 5], [X - 5, Y - 56], [X, Y - 62], [X + 5, Y - 56], [X + 6, Y + 5]]); g.closePath(); fill('#7a5636'); ink('244,204,150', 1, 1.4); for (let n = 0; n < 4; n++) { ell(X, Y - 20 - n * 5, 7, 2.6); ink(RED, 1, 2.2); } };
      const cord = () => { if (f < 0.35) { const nx = hx + dir * 15, ny = hy - 24, c = curve(X, Y - 32, (X + nx) / 2, (Y - 32 + ny) / 2 + 12, nx, ny); path(c); ink('40,16,22', 1, 6); path(c); ink(RED, 1, 3.4); ell(nx, ny, 6, 12, dir * 0.5); ink(RED, 1, 3.4); } else { path(curve(X, Y - 28, X + 20, Y + 10, X + 62, Y + 6)); ink(RED, 0.8, 2.6); path(curve(X + 82, Y + 8, X + 100, Y - 2, X + 116, Y + 10)); ink(RED, 0.6, 2.4); } };
      if (Math.sin(a) < 0 && f < 0.3) { rabbit(hx, hy, 1.5, now * 9, dir); post(); cord(); } else { post(); cord(); rabbit(hx, hy, 1.5, f > 0.95 ? 0 : now * 9, dir, f > 0.95 ? 1 : 0); }
      if (f > 0.4) { glow(hx, hy - 14, 74, 56, GOLD, 0.45 * f); steps([[X + 60, 236], [hx - 26, 214]], f, GOLD, 0.9, 15); }
    },
    wood({ s, now, p }) {
      sky(0.9); hills(196, 0.6); ground(198); const x = lerp(lerp(66, 318, p.out), 82, p.back), g1 = p.out * (1 - p.back);
      { const q = g.createLinearGradient(230, 0, 420, 0); q.addColorStop(0, 'rgba(110,92,60,0)'); q.addColorStop(1, 'rgba(150,120,70,0.5)'); g.fillStyle = q; g.fillRect(230, -200, 600, 398); }
      for (let n = 0; n < 17; n++) { const u = RND[n][0], tx = L + 20 + n * 34; if (tx > 206) break; trunk(tx, 200 + u * 12, 12 + u * 6, 250, 0.65); }
      for (let n = 0; n < 9; n++) { const cx = L + n * 72; if (cx < 190) bough(cx, 26 + (n % 2) * 14, 1, 0.8); }
      steps([[66, 236], [lerp(66, 318, p.out), 236]], 1, GOLD, 0.8, 16); if (p.back > 0.05) steps([[318, 250], [lerp(318, 96, p.back), 250]], 1, RED, 0.9, 16);
      const held = ramp(p.back, 0.75, 1); mind(x, 214, 10, now, { red: 0.35 * (1 - p.out) + 0.8 * held, gold: g1 }); rays(x, 214, 17, 29, now, ramp(g1, 0.7, 1));
      for (const [n, tx] of [-230, -104, 24, 142].entries()) { trunk(tx, 254, 21, 290); const reach = tx === 24 || tx === 142; vine(climb(tx, 244, 230, 15, 2.4, n), 1, now, { w: 2.8, leaf: 1.1 }); if (reach) for (const m of [0, 1, 2]) vine(curve(tx, 120 + m * 40, lerp(tx, 82, 0.6), 150 + m * 20, lerp(tx, 82, 0.55 + 0.38 * held), lerp(180, 206, held) + m * 9, 22), held, now, { w: 2.6, leaf: 0.9 }); }
    },
    chains({ s, now }) {
      sky(0.7); hills(214, 0.6); ground(216); const q = (n) => ramp(s, 1 + n * 1.7, 2 + n * 1.7);
      const plinth = (x) => { ell(x, 232, 58, 11); fill('#0c1430'); ink(PALE, 0.5, 1); };
      [76, 200, 324].forEach(plinth);
      // 铁链：断成两截掉在地上
      { const k = q(0); for (const e of [-1, 1]) for (let n = 0; n < 5; n++) { const d = 8 + n * 11, x = 76 + e * lerp(4, 9, k) + e * lerp(2, d * 0.75, k), y = lerp(96 + (e > 0 ? n * 11 + 56 : n * 11), 222 - (n % 2) * 5, k * k); at(x, y, lerp(n % 2 ? 0 : 1.57, n % 2 ? 0.3 : 1.2, k), () => { g.beginPath(); g.ellipse(0, 0, 9, n % 2 ? 4 : 6, 1.57, 0, TAU); ink('20,26,44', 1, 6); g.beginPath(); g.ellipse(0, 0, 9, n % 2 ? 4 : 6, 1.57, 0, TAU); ink('176,192,224', 1, 3); }); } if (k < 0.5) seg(56, 86, 96, 86, '176,192,224', 1, 4); }
      // 粗木头，中间凿了一个套脚的洞：从洞那里裂成两半
      { const k = q(1); for (const e of [-1, 1]) at(200 + e * lerp(27, 38, k), lerp(160, 210, k * k), e * 0.24 * k, () => { shape([[e * 27, -20], [-e * 20, -19], [-e * 27, -12], [-e * 12, -9, -e * 13, 1], [-e * 12, 12, -e * 27, 14], [-e * 22, 20], [e * 27, 20]]); g.closePath(); fill('#6d4a2c'); ink('244,204,150', 1, 1.6); ell(e * 27, 0, 7, 20); fill('#8a6238'); ink('244,204,150', 1, 1.4); ell(e * 27, 0, 3.4, 11); ink('244,204,150', 0.7, 1); for (const y of [-13, 14]) { shape([[-e * 14, y], [0, y + 3, e * 18, y]]); ink('244,204,150', 0.45, 1); } }); }
      // 草绳：一圈圈捆着，松开
      { const k = q(2); if (k < 0.5) { rope(Array.from({ length: 60 }, (_, n) => { const t = (n / 59) * TAU; return [324 + Math.cos(t) * 32, 156 + Math.sin(t) * 38]; }), '214,196,130', 9); rope(curve(312, 192, 330, 200, 342, 222), '214,196,130', 8); rope(curve(334, 192, 318, 202, 304, 220), '214,196,130', 8); } else for (const e of [-1, 1]) { const pts = []; for (let t = 0; t <= 24; t++) pts.push([324 + e * (8 + t * 2 * k), 216 + Math.sin(t * 0.7) * 6]); rope(pts, '214,196,130', 7, 1); } }
      const X = lerp(76, 324, ramp(s, 1, 5.4)); mind(X, 46, 9, now, { gold: 0.75 }); 
    },
    jewels({ s, now, p }) {
      sky(0.8); hills(222, 0.6); ground(224); const cut = p.cut, y = lerp(lerp(58, 150, p.down), 122, cut), x = lerp(200, 350, ramp(cut, 0.35, 1));
      hut(318 - 0, 226, 66, 70, 1, now); hut(-90, 226, 70, 74, 0.8, now, 2); hut(520, 226, 70, 74, 0.8, now, 4);
      // 妻子和孩子：门口三点光
      const fam = [[258, 210, 6, PINK], [276, 216, 4, ORA], [238, 217, 3.6, ORA]]; for (const [a, b, r, c] of fam) light(a, b, r, c, 1);
      // 一对大耳环和一串珠子，摆在一块布上
      shape([[28, 208], [90, 202, 156, 208], [164, 226, 158, 232], [90, 240, 24, 232], [20, 220, 28, 208]]); g.closePath(); fill('#6b3b4d'); ink('255,200,180', 1, 1.3); shape([[30, 226], [90, 232, 156, 226]]); ink('255,200,180', 0.7, 1);
      const J = [[56, 178, 1, 1, 0], [126, 204, 0.8, 0.36, 0.12]]; for (const [a, b, k, v, t0] of J) at(a, b, t0, () => { g.scale(k, k * v); g.beginPath(); g.arc(0, 0, 16, -1.2, 4.3); ink('255,214,130', 1, 5.5); for (let n = 0; n < 9; n++) { const t = 0.2 + n * 0.34; ell(Math.cos(t) * 22, Math.sin(t) * 22, 2.6, 2.6); fill('#f2c46a'); } }); for (let n = 0; n < 11; n++) { ell(66 + n * 4.6, 214 + Math.sin(n * 0.75) * 5, 2.8, 2.8); fill(n % 2 ? '#f2c46a' : '#e9eefc'); } // 一只立着，一只平放，中间隔着珠串
      // 松松垂着的线，看着不紧，却把他拉低
      for (const [n, [a, b]] of [[60, 164], [122, 199], [258, 204], [276, 212], [238, 213]].entries()) { const sag = 26 + n * 5; if (cut < 0.3) { path(curve(200, y, (200 + a) / 2 + (a < 200 ? 14 : -10), Math.max(y, b) + sag * 0.6, a, b)); ink(RED, 0.95 * p.down + 0.05, 2); } else { path(curve(a, b, a + (a < 200 ? 16 : -14), 238, a + (a < 200 ? 38 : -34), 236)); ink(RED, 0.75, 1.8); } }
      for (let n = 0; n < 3; n++) seg(188 + n * 12, y - 46 + n % 2 * 6, 188 + n * 12, y - 26 + n % 2 * 6, LAMP, 0.7 * p.down * (1 - cut), 1.4);
      if (cut > 0.3) { path([[180, 246], [R, 246], [R, 268], [170, 268]]); g.closePath(); fill('rgba(110,92,58,0.5)'); } const ry = cut > 0.35 ? lerp(y, 240, ramp(cut, 0.35, 1)) : y; if (cut > 0.35) steps([[190, 256], [x - 14, 256]], 1, GOLD, 0.9, 15);
      mind(cut > 0.35 ? lerp(200, 350, ramp(cut, 0.35, 1)) : 200, ry, 9.5, now, { red: 0.6 * p.down * (1 - cut), gold: cut });
    },
    web({ s, now, p }) {
      sky(0.6); const X = 186, Y = 136, f = p.fall, c = p.cut, RR = 124, A = Array.from({ length: 13 }, (_, n) => (n / 13) * TAU + 0.12);
      shape([[-420, 20], [60, -8, 180, 6], [330, 10, 820, -14]]); ink('150,120,110', 1, 12); for (const [x, r] of [[34, 1], [352, -1]]) { shape([[x, 0], [x - r * 14, 150, x - r * 6, 320]]); ink('150,120,110', 1, 11); }
      const sway = (r) => Math.sin(now * 1.1 + r * 0.02) * 1.6, gone = (n) => c > 0.02 && n >= 9 || (c > 0.02 && n < 3);
      A.forEach((t, n) => { const g1 = gone(n) ? cl(c * 1.6) : 0; dim(1 - g1 * 0.85, () => { shape([[X, Y], [X + Math.cos(t) * RR * 0.5, Y + Math.sin(t) * RR * 0.5 + sway(60) + g1 * 60, X + Math.cos(t) * RR * lerp(1.16, 0.8, g1), Y + Math.sin(t) * RR * lerp(1.16, 0.8, g1) + g1 * 60]]); ink('244,176,160', 0.95, 1.4); }); });
      for (let r = 16; r < RR; r += 12) A.forEach((t, n) => { const t1 = A[(n + 1) % 13] + (n === 12 ? TAU : 0), g1 = gone(n) ? cl(c * 1.6 - r * 0.002) : 0; if (g1 > 0.9) return; dim(1 - g1, () => { shape([[X + Math.cos(t) * r, Y + Math.sin(t) * r], [X + Math.cos((t + t1) / 2) * r * 0.86, Y + Math.sin((t + t1) / 2) * r * 0.86 + sway(r), X + Math.cos(t1) * r, Y + Math.sin(t1) * r]]); ink('244,176,160', 0.85, 1.1); }); });
      const sx = lerp(300, 214, f), sy = lerp(4, 116, f); if (f < 0.98) seg(300, 4, sx, sy, '244,214,180', 1, 1.4); spider(sx, sy, 1.35, now);
      const go = ramp(c, 0.25, 1), hx = lerp(lerp(262, 148, f), 322, go), hy = lerp(lerp(20, 170, f), 236, go); if (go > 0.1) steps([[180, 252], [hx - 12, 250]], 1, GOLD, 0.9, 15);
      mind(hx, hy, 9.5, now, { red: 0.8 * (1 - go), gold: go }); if (go < 0.1) for (const t of [0.4, 2.2, 3.8, 5.3]) seg(hx + Math.cos(t) * 8, hy + Math.sin(t) * 8, hx + Math.cos(t) * 24, hy + Math.sin(t) * 22, '244,176,160', ramp(f, 0.8, 1), 1.6);
    },
    shore({ s, now }) {
      sky(1); hills(150, 0.8); banks(now, 132, 300, 158); { const q = ramp(s, 5, 8); glow(350, 130, 150, 110, GOLD, 0.5 * q); }
      const go = ramp(s, 4.2, 7.6), x = lerp(76, 346, go), y = lerp(128, 128, go) - Math.sin(Math.PI * go) * 8;
      // 前面、后面、中间三个包袱，一个一个放到地上
      [[116, 138, 0], [30, 14, 1], [74, 76, 2]].forEach(([gx, hx0, n]) => { const d = ramp(s, 0.7 + n * 1.1, 1.6 + n * 1.1); const bx = lerp([112, 40, 76][n], gx, d), by = lerp([128, 128, 104][n], 176 + (n === 2 ? 20 : 0), d * d); if (d < 0.9) seg(76, 128, bx, by - 14, RED, 1 - d, 2); bundle(bx, by, 14, ['#6b4a34', '#4a3f5e', '#6a3a3c'][n], [ORA, '196,176,226', RED][n]); });
      for (let n = 0; n < 8; n++) { const px = 146 + n * 20; if (px < x - 6) { ell(px, 172 + (n % 2) * 6, 6, 1.8); ink(GOLD, 0.85, 1.4); } }
      mind(x, y, 10, now, { red: 0.35 * (1 - ramp(s, 1, 4)), gold: ramp(s, 2.6, 6) }); rays(x, y, 17, 32, now, ramp(s, 6, 8));
    },
    tether({ s, now, p }) {
      sky(0.7); hills(206, 0.6); ground(208); const X = 176, c = p.cut, w = p.wind * (1 - c), T = lerp(0, 5.2 * TAU, p.wind), r = lerp(130, 40, p.wind), a = T + 0.5;
      ell(X, 244, 132, 26); ink('170,140,130', 0.35, 4);
      const lx = lerp(X + Math.cos(a) * r, 334, ramp(c, 0.3, 1)), ly = lerp(206 + Math.sin(a) * r * 0.2, 214, c);
      const front = Math.sin(a) > 0 || c > 0.3; if (!front) mind(lx, ly, 10, now, { red: 0.7 });
      shape([[X - 11, 246], [X - 9, 78], [X, 66], [X + 9, 78], [X + 11, 246]]); g.closePath(); fill('#5d422c'); ink('244,204,150', 1, 1.6); for (const d of [-4, 2]) seg(X + d, 84, X + d, 240, '244,204,150', 0.3, 0.9);
      const m = Math.round(lerp(1, 14, p.wind)); for (let n = 0; n < m; n++) { const k = cl(c * 1.7 - n * 0.05), y = 218 - n * 7.4; if (k < 0.95) dim(1 - k, () => { ell(X, y + k * 40, 13 + k * 30, 4.4); ink('60,20,24', 1, 6); ell(X, y + k * 40, 13 + k * 30, 4.4); ink(RED, 1, 4); }); }
      if (c < 0.25) rope(curve(X + 9, 218 - (m - 1) * 7.4, (X + lx) / 2, 190, lx, ly), RED, 4); else { rope(curve(108, 252, 130, 240, 150, 256), RED, 4, 0.9); rope(curve(196, 258, 222, 244, 250, 254), RED, 4, 0.9); rope(curve(76, 236, 90, 230, 104, 238), RED, 4, 0.8); }
      // 柱头上垂下来、贴着柱子的花环：先鲜艳，后来谢了
      for (let n = 0; n < 9; n++) { const t = (n / 8) * Math.PI; if (n % 2 && c > 0.5) continue; wither(X + Math.cos(t) * 13, 82 + Math.sin(t) * 38 + Math.cos(t) * 11, lerp(10, 12, c), c * 0.72); } if (c > 0.5) for (let n = 0; n < 4; n++) wither(X + [-52, -22, 24, 46][n], [234, 250, 248, 232][n] - 40 * (1 - c), 10, c * 0.72); // 落在地上的花
      if (front) mind(lx, ly, 10, now, { red: 0.7 * (1 - c), gold: c }); rays(lx, ly, 17, 31, now, ramp(c, 0.7, 1));
      if (w > 0.3) for (let n = 0; n < 9; n++) { const t = now * 1.6 + n * 0.7; ell(lx + Math.cos(t * (1 + n * 0.05)) * (18 + n), ly - 22 + Math.sin(t * 1.4 + n) * 11, 1.8, 1.8); fill(`rgba(${LAMP},0.85)`); }
    },
    arrow({ s, now }) {
      sky(0.9); hills(222, 0.6); ground(224); const out = ramp(s, 1, 3.6), drop = ramp(s, 3.8, 5.2), X = 136, Y = 142;
      glow(X, Y, 90, 90, RED, 0.45 * (1 - out)); path([[L, 238], [180, 238], [180, 256], [L, 256]]); g.closePath(); fill('rgba(110,92,58,0.4)'); steps([[L, 247], [X, 247]], 1, GOLD, 0.7, 16);
      mind(X, Y, 14, now, { red: 0.7 * (1 - out), gold: out }); rays(X, Y, 23, 46, now, ramp(s, 4, 6.4));
      const x = lerp(X + 6, 244, out), y = lerp(Y - 3, 102, out); arrow(lerp(x, 238, drop), lerp(y, 236, drop * drop), lerp(-0.34, 0.02, drop), 1.2);
    },
    beads({ s, now }) {
      sky(0.8); hills(236, 0.5); ground(238); const N = 11, X = (n) => 40 + n * 32, Y = (n) => 150 + Math.sin((n / (N - 1)) * Math.PI) * 26;
      const q = ramp(s, 0.2, 1.4); path(part(Array.from({ length: 60 }, (_, n) => [L + n * 21, Y(((L + n * 21) - 40) / 32 < 0 || ((L + n * 21) - 40) / 32 > 10 ? 0 : ((L + n * 21) - 40) / 32)]), 1)); ink(GOLD, 0.9 * q, 1.8);
      // 大小不同的声音珠子，散着；一颗接一颗照先后穿上去，从小到大
      for (let n = 0; n < N; n++) { const k = (n * 7 + 3) % N, on = ramp(s, 1.2 + n * 0.42, 2.1 + n * 0.42), x = lerp(34 + k * 33, X(n), on), y = lerp(56 + RND[k][1] * 46 + (k % 2 ? 146 : 0) + Math.sin(now + n) * 3, Y(n), on) - Math.sin(Math.PI * on) * 14, r = 5 + n * 1.05; glow(x, y, r * 3, r * 3, on > 0.9 ? GOLD : LAMP, 0.3); at(x, y, on > 0.9 ? 0 : n, () => { const c = on > 0.9 ? '255,232,176' : LAMP; if (n % 3 === 0) { ell(0, 0, r, r * 0.8); } else if (n % 3 === 1) { g.beginPath(); g.roundRect(-r, -r * 0.62, r * 2, r * 1.24, r * 0.5); } else { path([[-r, 0], [-r * 0.3, -r * 0.8], [r * 0.3, -r * 0.8], [r, 0], [r * 0.3, r * 0.8], [-r * 0.3, r * 0.8]]); g.closePath(); } fill(on > 0.9 ? '#b8683a' : '#4a5f94'); ink(c, 1, 1.5); for (const e of [-0.35, 0.35]) seg(r * e, -r * 0.6, r * e, r * 0.6, c, 0.8, 1.2); }); if (on < 0.5) for (const e of [-1, 1]) { g.beginPath(); g.arc(x, y, r + 5, e > 0 ? -0.5 : Math.PI - 0.5, e > 0 ? 0.5 : Math.PI + 0.5); ink(LAMP, 0.6, 1.2); } }
      mind(200, 232, 9.5, now, { gold: ramp(s, 1, 6) }); for (let n = 0; n < 3; n++) { const t = mod(now * 0.35 + n / 3, 1); g.beginPath(); g.arc(200, 232, 16 + t * 34, -2.2, -0.94); ink(GOLD, 0.8 * (1 - t), 1.4); }
    },
    summit({ s, now }) {
      sky(1); const k = ramp(s, 0.4, 6.4), H = (x) => 92 + Math.abs(x - 214) * 0.86 + Math.sin(x * 0.09) * 5 + (x > 214 ? 6 : 0) - 6 * Math.exp(-((x - 214) ** 2) / 200);
      for (const [cx, y, w] of [[-240, 150, 200], [-40, 178, 150], [470, 168, 190], [690, 150, 200]]) { shape([[cx - w, 330], [cx, y], [cx + w, 330]]); g.closePath(); fill('#16213f'); ink(PALE, 0.6, 1.1); }
      const pts = []; for (let x = -80; x <= 500; x += 6) pts.push([x, H(x)]); path(pts); g.lineTo(500, 340); g.lineTo(-80, 340); g.closePath(); fill('#22304f'); path(pts); ink(LAMP, 1, 1.8); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n], x = 60 + a * 300, y = H(x) + 8 + b * 120; path([[x, y], [x + 12 + c * 10, y + 6], [x + 14 + c * 10, y + 16]]); ink(PALE, 0.35, 0.9); }
      const x = lerp(64, 212, k), y = H(x) - 12; steps(pts.filter(([a]) => a > 30 && a < x - 4).map(([a, b]) => [a, b + 5]), 1, GOLD, 0.9, 13);
      for (const [cx, cy, w] of [[-300, 236, 90], [-130, 248, 80], [30, 244, 78], [150, 262, 84], [300, 250, 84], [430, 240, 90], [600, 250, 90], [760, 240, 90]]) for (const [dx, dy, r] of [[-w * 0.6, 6, 0.5], [w * 0.6, 7, 0.5], [0, 0, 0.8]]) { ell(cx + dx + Math.sin(now * 0.2 + cx) * 6, cy + dy, w * r, w * r * 0.36); fill('#1a2747'); g.beginPath(); g.ellipse(cx + dx + Math.sin(now * 0.2 + cx) * 6, cy + dy, w * r, w * r * 0.36, 0, Math.PI, TAU); ink(PALE, 0.7, 1.2); }
      // 落下来的尘土到他身边就滑开
      for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 60], px = lerp(x - 120, x + 120, a), t = mod(b + now * 0.09, 1), py = -20 + t * 190, d = Math.hypot(px - x, py - y), push = d < 44 ? (44 - d) * Math.sign(px - x || 1) : 0; if (py > H(px + push) - 2) continue; ell(px + push, py, 1.4 + c, 1.4 + c); fill('rgba(190,170,160,0.8)'); }
      mind(x, y, 11, now, { gold: 0.4 + 0.6 * k }); rays(x, y, 18, lerp(24, 60, ramp(s, 5, 8)), now, ramp(s, 4.6, 7.4), GOLD, 28);
    },
    gifts({ s, now }) {
      sky(0.9); hills(230, 0.5); ground(232); const up = ramp(s, 2.6, 6.6), low = 1 - 0.4 * up;
      dim(low, () => { g.save(); g.translate(200, 232); g.scale(1.03, 1.2); g.translate(-206, -232);
        // 布施：米和布
        bowl(56, 216, 2, 1); for (let r = 0; r < 3; r++) { g.beginPath(); g.roundRect(84, 214 - r * 12, 46, 11, 5); fill(['#6b3b4d', '#7d4b3b', '#5a4574'][r]); ink('255,200,180', 1, 1.1); }
        // 滋味：芒果和蜂蜜罐
        for (const [x, y] of [[178, 218], [196, 220], [187, 206]]) { ell(x, y, 10, 8, -0.4); fill('#d9863e'); ink('255,214,150', 1, 1.2); } K.jar(224, 230, 40, 1);
        // 快乐：鼓和笛子
        at(306, 208, 0, () => { shape([[-26, -14], [0, -25, 26, -14], [26, 14], [0, 25, -26, 14]]); g.closePath(); fill('#5a3a34'); ink(ORA, 1, 1.4); for (const e of [-1, 1]) { ell(e * 26, 0, 7, 14); fill('#c9b48c'); ink(GOLD, 1, 1.3); } for (let n = -3; n < 3; n++) { path([[n * 7, -19], [n * 7 + 3.5, 19], [n * 7 + 7, -19]]); ink(GOLD, 0.7, 0.9); } }); at(362, 222, -0.35, () => { g.beginPath(); g.rect(-26, -3, 52, 6); fill('#b98a4e'); ink('255,226,170', 1, 1); for (let n = 0; n < 5; n++) { ell(-8 + n * 7, 0, 1.3, 1.3); fill('#2a1a18'); } }); g.restore();
      });
      // 法的光从中间升上去，盖过三样
      const y = lerp(150, 74, up); glow(200, y, 60 + 250 * up, 50 + 150 * up, GOLD, 0.25 + 0.35 * up); mind(200, y, 8 + 7 * up, now, { gold: 1 }); rays(200, y, 26, 40 + 66 * up, now, 0.3 + 0.7 * up, GOLD, 32);
      for (const x of [80, 200, 330]) for (let n = 0; n < 3; n++) { const t = mod(now * 0.2 + n / 3, 1); ell(lerp(200, x, t), lerp(y + 24, 186, t), 2.4, 2.4); fill(`rgba(255,226,158,${Math.sin(Math.PI * t) * up})`); }
    },
    hoard({ s, now, p }) {
      const dx = -200 * p.pass; sky(0.8); hills(190, 0.6); ground(192); if (p.pass > 0.02) { g.save(); g.translate((1 - p.pass) * 300, 0); banks(now, 196, 292, 176); glow(350, 120, 160, 120, GOLD, 0.5); g.restore(); }
      const fallN = p.pass > 0 ? 90 : Math.floor(90 * ramp(s, 0.2, 5.6)); g.save(); g.translate(dx, 0); glow(200, 190, 150, 80, ORA, 0.3);
      mind(200, 222, 10, now, { red: 0.75, a: 1 });
      for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n + 200], row = Math.floor(n / 90 * 9), w = 118 - row * 12, x = 200 + (a * 2 - 1) * w, y = 246 - row * 12 - b * 6, on = p.pass > 0 ? 1 : ramp(s, 0.2 + (n / 90) * 5, 0.9 + (n / 90) * 5); if (on <= 0) continue; const yy = lerp(-30, y, on * on); at(x, yy, (c - 0.5) * 0.9, () => { if (n % 9 === 4) { ell(0, 0, 7, 6); fill(n % 2 ? '#b0485a' : '#3f8a7e'); ink('255,232,190', 1, 1.2); } else { path([[-11 + b * 3, -7], [9, -8 + a * 2], [11 - c * 3, 6], [2, 8 - b * 3], [-10, 7]]); g.closePath(); fill(n % 5 < 2 ? '#8f9cbc' : '#c9973f'); ink(n % 5 < 2 ? '236,242,255' : '255,232,176', 1, 1.2); ring(-4, 0, 2.6, '110,70,24', 0.9, 1); seg(3, -3, 7, 3, '110,70,24', 0.9, 1); seg(7, -3, 3, 3, '110,70,24', 0.9, 1); } }); }
      const sink = p.pass > 0 ? 1 : ramp(s, 3, 6); if (sink > 0) { glow(200, 206, 46, 34, RED, 0.7 * sink); }
      g.restore();
      if (p.pass > 0.05) { const x = lerp(70, 338, ramp(p.pass, 0.1, 1)); const Y = (q) => 240 - ramp(q, 90, 290) * 84; steps(Array.from({ length: 40 }, (_, n) => { const q = 40 + n * 7.4; return [q, Y(q) + 14]; }).filter(([q]) => q < x - 8), 1, GOLD, 0.9, 14); const y = Y(x); mind(x, y, 10, now, { gold: 1 }); rays(x, y, 17, 30, now, p.pass); }
    },
    field({ s, now, p, B }) {
      sky(0.9); hills(118, 0.8); ground(120); const w = B.p.weed ? ramp(s, 0.2, 6) : p.weed, r = p.ripe; glow(200, 180, 320, 120, r > 0.3 ? GOLD : RED, 0.25 * Math.max(w, r)); paddy(now, w, r); path([[L, 154], [R, 154], [R, 178], [L, 178]]); g.closePath(); fill('#2c2a3a'); ink('214,180,130', 0.8, 1.2); for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n]; ell(L + a * 1240, 158 + b * 16, 2 + c * 3, 1.2 + c); ink('214,180,130', 0.35, 0.8); }
      if (r > 0.02) { const give = ramp(s, 2.6, 6.4), gx = 270; mind(gx, 150, 10, now, { gold: 1, a: r }); rays(gx, 150, 17, 32, now, r); const bx = lerp(96, 226, give); light(lerp(58, 188, give), 166, 7, LAMP, r); dim(r, () => bowl(bx, 176, 1.7, 1)); } else light(58, 166, 7, LAMP, 0.9);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
