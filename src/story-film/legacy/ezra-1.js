// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《以斯拉记》第 1 章故事版的画面：波斯王古列的文告、烧过的耶路撒冷、一件件还回来的器皿、上路的队伍。
// 光（全书一致，尼希米记接着用）：以斯拉 = 金；上帝没有样子，只有从上面落下来的暖光。王一律戴一条窄的金额带（band），不用尖齿冠。
//   古列（居鲁士）CYRUS 青；大利乌（大流士）DARIUS 蓝紫；亚达薛西 ARTAX 紫红；亚哈随鲁 AHAS 紫（同以斯帖记）。
//   设巴萨 SHESH 杏黄；所罗巴伯 ZERUB 橙；耶书亚（大祭司）JESHUA 薄荷绿；哈该 HAGGAI 桃红；撒迦利亚 ZECHA 嫩黄绿；
//   祭司、利未人 PRIEST 月白偏暖；众人 = 蓝白；河西省长达乃与同伙 TATT 淡紫灰（来查问，不是仇敌）；拦阻、告状的人 FOE 红；波斯的官 OFF 橙褐。
//   尼希米 NEHEM 天青（留给尼希米记）。
// 公用布景是 persia(K)：在 esther-1.js 的 susa(K)（波斯王宫、皮卷、泥封、快马、驿路）上面再加 ——
//   band / kingOf 王；babylon 巴比伦城；ruin 烧过的圣殿；temple 第二圣殿（built 0–1 一层一层垒起来：三层大石头一层木头）；
//   jeru 远看的耶路撒冷（wall 城墙修到几成、temple 殿修到几成、homes 有几户亮灯）；altar 石头坛；route 从巴比伦沿大河绕上去的路（俯看）；
//   camel donkey steed 牲口；platter knife box5 器皿与木箱；tent 帐棚；grace 从上面落下来的光；rain 雨；steps 脚印；road 路。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { court } from './daniel-1.js';
import { AHAS, susa } from './esther-1.js';
import { props } from '../genesis-kit.js';

export { AHAS };
export const EZRA = GOLD, CYRUS = '128,214,214', DARIUS = '146,140,246', ARTAX = '222,140,214', SHESH = '255,214,150', ZERUB = '255,166,92', JESHUA = '140,232,186', HAGGAI = '252,160,150', ZECHA = '206,230,120', PRIEST = '250,240,214', TATT = '188,176,214', FOE = '232,108,90', OFF = '226,160,110', NEHEM = '96,214,240';
export const STONE = '222,204,170', WOOD = '214,170,116', SILV = '222,232,250', WARM = '255,238,196';
export const RND = (() => { const r = seeded(5380); return Array.from({ length: 1200 }, () => r()); })();
export const rnd = (n) => RND[((n % 1200) + 1200) % 1200];

export function persia(K) {
  const { g, at, dawn, ell, fill, hills, ink, light, palm, path, ring, seg, sky } = K;
  const S = susa(K), C = court(K), P = props(K), { box, fade, flame, haze, shape, one } = S;
  const quad = (pts, c, line, a = 1, lw = 1.1) => { path(pts); g.closePath(); if (c) fill(c); if (line) ink(line, a, lw); };

  // ── 人 ──
  /** 窄的金额带，底边在 y */
  const band = (x, y, k = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); shape([[-8.6, -1.4], [-5, 0.8, 0, 0.8], [5, 0.8, 8.6, -1.4], [9.2, 0.5], [5, 2.9, 0, 2.9], [-5, 2.9, -9.2, 0.5]]); g.closePath(); fill('#c98f34'); ink('255,240,196', 1, 1); for (const u of [-6, -3, 0, 3, 6]) { ell(u, 1.8 - Math.abs(u) * 0.16, 0.6, 0.6); fill('#fff0c4'); } }));
  /** 王：一点光，上面一条金额带 */
  const kingOf = (x, y, c, r = 8, a = 1) => { if (a <= 0.01) return; light(x, y, r, c, a); band(x, y - r * 0.34, r / 9.5, a); };
  const folk = (n, x0, x1, y0, y1, now, { c = LAMP, a = 1, r = 3, s = 0 } = {}) => S.crowd(n, x0, x1, y0, y1, c, a, r, s, now);
  /** 从上面来的光：没有来处，只有一片暖色和慢慢落下的细光 */
  const grace = (x, y, a, now, w = 60, c = WARM) => { if (a <= 0.01) return; haze(x, y - 40, w * 2.1, 120, 0.75 * a, c); haze(x, y, w, w * 0.8, 0.8 * a, c); for (let n = 0; n < 26; n++) { const t = (now * 0.16 + rnd(n * 3)) % 1, u = (rnd(n * 3 + 1) - 0.5) * 2; ell(x + u * w * (0.95 - t * 0.5), lerp(y - 170, y - 4, t), 1.3, 1.9); fill(`rgba(${c},${0.95 * a * Math.sin(Math.PI * t)})`); } };
  const gone = (x, y, r = 5, a = 1) => ring(x, y, r, PALE, 0.75 * a, 1.2);
  /** 脚印，沿 f(q) 走到 t */
  const steps = (f, t, c = LAMP, k = 1, gap = 0.06) => S.steps(f, t, c, k, gap);
  const curve = (a, b, c, d) => (t) => { const u = 1 - t, f = (n) => u * u * u * a[n] + 3 * u * u * t * b[n] + 3 * u * t * t * c[n] + t * t * t * d[n]; return [f(0), f(1)]; };
  /** 路：f 走的线，w0→w1 宽 */
  const road = (f, w0, w1, a = 1, c = '104,88,84') => { const A = [], B = []; for (let q = 0; q <= 1.001; q += 0.04) { const [x, y] = f(q), [u, v] = f(Math.min(1, q + 0.01)), [m, n] = f(Math.max(0, q - 0.01)), d = Math.atan2(v - n, u - m), w = lerp(w0, w1, q) / 2; A.push([x + Math.sin(d) * w, y - Math.cos(d) * w]); B.push([x - Math.sin(d) * w, y + Math.cos(d) * w]); } path([...A, ...B.reverse()]); g.closePath(); fill(`rgba(${c},${0.85 * a})`); path(A); ink(STONE, 0.5 * a, 0.9); path(B.reverse()); ink(STONE, 0.5 * a, 0.9); };
  const plain = (gy, day = 0, c = '#18213f') => { sky(1 - day * 0.8); dawn(day); hills(gy, L - 80, R + 80, 0.8); C.ground(gy, c); };

  // ── 城和殿 ──
  /** 巴比伦：蓝釉砖的城门、城墙、阶梯形的塔 */
  const babylon = (x, gy, k = 1, now = 0, { open = 1, lit = 1 } = {}) => at(x, gy, 0, () => { g.scale(k, k); C.zig(-96, 0, 0.74, lit); for (const [u, w, h] of [[-190, 40, 34], [-150, 30, 46], [120, 44, 52], [160, 34, 38], [198, 40, 46], [84, 30, 40]]) S.house(u, 0, w, h + 24, lit); palm(-164, 0, 74, 0.9); palm(136, 0, 84, 0.9); C.wall(-300, 300, 0, 32); C.gate(0, 0, 0.86, open); });
  const blocks = (list, c = '#46506e') => list.forEach(([x, y, w, h, r]) => at(x, y, r, () => { box(-w / 2, -h, w, h, c, STONE, 0.9, 1); seg(-w / 2 + 2, -h + 2.4, w / 2 - 3, -h + 2.4, STONE, 0.35, 0.7); }));
  /** 烧过的圣殿：断墙、黑了的梁、倒下的石头；ember 余火，weed 草长出来 */
  const ruin = (x, gy, k = 1, now = 0, { ember = 0, weed = 1, a = 1 } = {}) => fade(a, () => at(x, gy, 0, () => {
    g.scale(k, k); if (ember > 0) haze(0, -30, 130, 70, ember, '236,110,60');
    const W = (pts) => { quad(pts, '#2b3350', STONE, 0.95, 1.4); g.save(); path(pts); g.closePath(); g.clip(); for (let v = -96, m = 0; v < 0; v += 12, m++) { seg(-100, v, 100, v, STONE, 0.3, 0.8); for (let u = -100 + (m % 2) * 9; u < 100; u += 18) seg(u, v, u, v + 12, STONE, 0.24, 0.8); } g.restore(); };
    W([[-84, 0], [-84, -58], [-74, -62], [-70, -50], [-58, -54], [-50, -36], [-38, -34], [-32, -18], [-20, -16], [-16, 0]]); W([[26, 0], [28, -22], [38, -26], [44, -44], [56, -42], [60, -72], [74, -80], [84, -74], [84, 0]]);
    for (const [a0, b0, a1, b1, w] of [[-52, 0, 8, -46, 6], [12, -2, 52, -50, 5], [-26, -2, 34, -12, 5]]) { seg(a0, b0, a1, b1, '20,16,24', 1, w + 1.6); seg(a0, b0, a1, b1, '84,60,52', 1, w); for (let q = 0.2; q < 0.95; q += 0.2) { const u = lerp(a0, a1, q), v = lerp(b0, b1, q); if (ember > 0) { ell(u, v, 2.4, 1.8); fill(`rgba(255,${140 + Math.round(60 * rnd(q * 100))},70,${ember * (0.6 + 0.4 * Math.sin(now * 3 + q * 20))})`); } else seg(u - 2, v - 2, u + 2, v + 1, '24,18,24', 0.9, 1.2); } }
    blocks([[-96, 6, 22, 11, 0.1], [-62, 12, 18, 10, -0.2], [-8, 10, 24, 11, 0.06], [20, 14, 16, 10, 0.3], [58, 10, 24, 12, -0.08], [98, 8, 20, 11, 0.24], [-34, 18, 15, 9, 0.4]]);
    if (weed > 0.02) for (let n = 0; n < 26; n++) { const u = -104 + n * 8.3 + rnd(n) * 5, v = 4 + rnd(n + 40) * 16, h = (7 + rnd(n + 80) * 9) * weed; for (const d of [-1, 0, 1]) seg(u, v, u + d * h * 0.4 + Math.sin(now + n) * 0.8, v - h, '140,190,160', 0.8, 1); }
  }));
  /** 第二圣殿，正面。built 从 0 到 1：根基 → 三层大石头一层木头地往上垒 → 顶。k=1 时约宽 176、高 112；台基脚下中间在 (x, gy) */
  const TH = [9, 9, 9, 5, 9, 9, 9, 5, 9, 9, 9, 5];
  const temple = (x, gy, k = 1, now = 0, { built = 1, lit = 1, door = 1, a = 1 } = {}) => fade(a, () => at(x, gy, 0, () => {
    g.scale(k, k); const N = TH.length + 2, n = built * N, bits = (x0, x1, y, h, t, w, off, c, line) => { for (let u = x0 - off, m = 0; u < x1; u += w, m++) { const a0 = Math.max(u, x0), b0 = Math.min(u + w, x1); if (b0 - a0 < 1 || (a0 - x0) / (x1 - x0) > t) continue; box(a0, y - h, b0 - a0, h, c[m % c.length], line, 0.85, 0.9); } };
    if (n > 0) { bits(-88, 88, 0, 10, cl(n), 22, 0, ['#4a5474', '#424c6c', '#515b7c'], STONE); }
    let y = -10; const y0 = y; TH.forEach((h, i) => { const t = cl(n - 1 - i); if (t > 0) { const wood = h === 5; if (wood) bits(-60, 60, y, h, t, 40, (i % 3) * 13, ['#7a5636', '#6a4a2e'], WOOD); else bits(-60, 60, y, h, t, 20, (i % 2) * 10, ['#3c4668', '#353f60', '#434d70'], STONE); if (i < 5) { for (const e of [-1, 1]) if (wood) bits(e < 0 ? -84 : 60, e < 0 ? -60 : 84, y, h, t, 24, 0, ['#6a4a2e'], WOOD); else bits(e < 0 ? -84 : 60, e < 0 ? -60 : 84, y, h, t, 12, (i % 2) * 6, ['#323c5c', '#2c3656'], STONE); } } y -= h * (t > 0 ? 1 : 0); });
    const top = Math.min(62, y0 - y); if (top > 2) { const G = g.createLinearGradient(0, -10 - top, 0, -10); G.addColorStop(0, `rgba(150,96,60,${0.9 * lit * door})`); G.addColorStop(1, `rgba(255,220,140,${lit * door})`); box(-14, -10 - top, 28, top, '#0a0f20', STONE, 1, 1.2); g.beginPath(); g.rect(-13, -10 - top, 26, top); fill(G); if (built >= 0.98) { for (const e of [-1, 1]) { const w = lerp(13, 4, door); box(e < 0 ? -13 : 13 - w, -71, w, 61, '#6a4a2e', '255,226,158', 1, 1); for (const v of [-60, -40, -20]) seg(e < 0 ? -13 : 13 - w, v, e < 0 ? -13 + w : 13, v, GOLD, 0.9, 1.4); } } if (top >= 61) box(-20, -78, 40, 7, '#7a5636', '255,226,158', 1, 1.2); }
    const f = cl(n - 13); if (f > 0) { fade(f, () => { box(-64, y - 7, 128, 7, '#59617f', STONE, 1, 1.3); for (let u = -60; u < 60; u += 12) { ell(u + 3, y + 3, 2, 2); fill('#7a5636'); ink(WOOD, 0.9, 0.7); } box(-64, y - 12, 128, 5, '#4a5272', STONE, 1, 1); for (const e of [-1, 1]) box(e < 0 ? -87 : 57, -56, 30, 5, '#59617f', STONE, 1, 1.1); for (const e of [-72, 72]) box(e - 3, -40, 6, 8, `rgba(255,214,140,${0.9 * lit})`, GOLD, 0.7, 0.7); for (let m = 0; m < 3; m++) box(-24 - m * 5, -10 + m * 3.4, 48 + m * 10, 3.4, '#59617f', STONE, 0.9, 0.8); }); }
  }));
  /** 远看的耶路撒冷：山上的城。wall 城墙修到几成（0 是断墙），temple 殿修到几成（-1 是烧过的废墟），homes 几户亮灯 */
  const jeru = (x, gy, k = 1, now = 0, { wall = 0, temple: tb = -1, homes = 0.3, a = 1, ember = 0 } = {}) => fade(a, () => at(x, gy, 0, () => {
    g.scale(k, k); shape([[-230, 4], [-170, -34, -110, -52], [-40, -78, 40, -78], [120, -70, 160, -38], [190, -16, 236, 4]]); g.closePath(); fill('#1c2645'); ink(STONE, 0.7, 1.3); for (let n = 0; n < 4; n++) { shape([[-190 + n * 14, -10 - n * 9], [-20, -46 - n * 9, 180 - n * 12, -10 - n * 9]]); ink(STONE, 0.16, 0.8); }
    if (tb < 0) ruin(34, -74, 0.52, now, { weed: 1, ember }); else { box(-34, -80, 136, 8, '#39425f', STONE, 0.9, 1); if (tb > 0) temple(34, -80, 0.6, now, { built: tb, lit: 1 }); }
    for (let n = 0; n < 24; n++) { const u = -150 + n * 13, v = -14 - 30 * Math.sin((n / 23) * Math.PI) + rnd(n + 9) * 22, w = 17 + rnd(n + 60) * 8, h = 13 + rnd(n + 90) * 7, on = rnd(n + 120) < homes; if (on) S.house(u, v, w, h + 3, 1, n % 2 ? '#26325a' : '#2e3a64'); else if (n % 3) { quad([[u - w / 2, v], [u - w / 2, v - h * 0.8], [u - w * 0.2, v - h * 0.5], [u + w * 0.1, v - h * 0.65], [u + w * 0.3, v - h * 0.2], [u + w / 2, v - h * 0.25], [u + w / 2, v]], '#222c4c', PALE, 0.5, 0.8); } }
    for (let n = 0; n < 20; n++) { const u = -200 + n * 20, full = rnd(n + 200) < wall * 1.02, h = full ? 24 : 4 + rnd(n + 230) * 13, v = 2; if (!full && rnd(n + 260) < 0.24) continue; box(u, v - h, 20, h, '#364060', STONE, 0.95, 1.1); if (h > 12) seg(u, v - h / 2, u + 20, v - h / 2, STONE, 0.35, 0.8); if (full) box(u + 3, v - h - 5, 8, 5, '#364060', STONE, 0.9, 0.9); }
    blocks([[-120, 9, 13, 7, 0.2], [-62, 10, 11, 7, -0.3], [88, 9, 14, 8, 0.15], [140, 10, 11, 6, -0.2]].slice(0, wall > 0.9 ? 0 : 4));
  }));
  /** 没有凿过的石头垒的坛，左边一条斜坡上去；fire 火 */
  const ASTONE = (() => { const out = []; for (let r = 0; r < 4; r++) for (let m = 0; m < 6 - (r > 1 ? 0 : 0); m++) out.push([-40 + m * 16 + (r % 2) * -5 + rnd(r * 9 + m) * 4, -6 - r * 11.5, 9.4 + rnd(r * 7 + m + 30) * 1.8, 6.4]); return out; })();
  const altar = (x, gy, k = 1, now = 0, { fire = 1, built = 1, a = 1 } = {}) => fade(a, () => at(x, gy, 0, () => {
    g.scale(k, k); if (built > 0.9) { quad([[-104, 2], [-44, -44], [-44, 2]], '#39425f', STONE, 0.95, 1.2); for (let n = 1; n < 6; n++) seg(-104 + n * 10, 2, -104 + n * 10, 2 - n * 7.6, STONE, 0.25, 0.8); }
    ASTONE.forEach(([u, v, w, h], i) => { const t = cl(built * ASTONE.length - i); if (t <= 0) return; const y = v - (1 - ease(t)) * 40; g.globalAlpha *= 1; shape([[u - w, y + h * 0.7], [u - w * 1.05, y - h * 0.7, u - w * 0.4, y - h], [u + w * 0.6, y - h * 1.05, u + w, y - h * 0.4], [u + w * 1.05, y + h * 0.8, u + w * 0.5, y + h], [u - w * 0.5, y + h, u - w, y + h * 0.7]]); g.closePath(); fill(['#4b5676', '#434e6e', '#556080'][i % 3]); ink(STONE, 0.95, 1.1); });
    if (fire > 0.02) { haze(0, -70, 100, 80, 0.9 * fire, '255,170,90'); for (const [u, r] of [[-20, 0.3], [2, -0.25], [18, 0.4]]) at(u, -50, r, () => { box(-17, -4, 34, 7, '#6a4a2e', WOOD, 1, 1); }); fade(fire, () => { for (const [u, h] of [[-22, 26], [-8, 40], [8, 46], [22, 28]]) flame(u, -52, h * (0.9 + 0.1 * Math.sin(now * 5 + u)), now); }); }
  }));
  /** 烟：一缕缕往上散 */
  const smoke = (x, y, h, now, a = 1, c = '196,190,206') => { for (let n = 0; n < 20; n++) { const t = (now * 0.1 + n / 20) % 1, u = Math.sin(t * 7 + n * 1.3) * (4 + t * 18), r = 4 + t * 15; ell(x + u, y - t * h, r, r * 0.7); fill(`rgba(${c},${0.17 * a * Math.sin(Math.PI * t)})`); } };
  /** 黑山羊毛的帐棚：低矮，顶平缓下垂，两边斜到地，两头用绳子拉住 */
  const tent = (x, y, k = 1, lit = 1, c = '#3a2f36', line = '222,196,160') => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { seg(e * 24, -17, e * 47, 2, line, 0.8, 1); seg(e * 46.4, -2, e * 47.6, 3.5, line, 1, 1.6); } shape([[-35, 0], [-29, -10.2, -21.7, -20.5], [-10.5, -21, 0, -25], [10.5, -21, 21.7, -20.5], [29, -10.2, 35, 0]]); g.closePath(); fill(c); ink(line, 1, 1.3); for (let n = 1; n < 4; n++) { shape([[-32 + n * 1.5, -2 - n], [-26, -11, -20, -20.5 + n * 4], [-10, -21 + n * 4, 0, -25 + n * 4], [10, -21 + n * 4, 20, -20.5 + n * 4], [26, -11, 32 - n * 1.5, -2 - n]]); ink(line, 0.3, 0.8); } quad([[-9, 0], [-9, -14], [9, -14], [9, 0]], `rgba(${lerp(20, 240, lit)},${lerp(18, 186, lit)},${lerp(36, 110, lit)},1)`, line, 0.9, 1); seg(0, -14, 0, 0, '90,62,40', 1, 1.6); });

  /** 羊毛布捆的货，底边中间在 (x, y) */
  const bale = (x, y, w, h) => { shape([[x - w / 2, y], [x - w * 0.6, y - h * 0.6, x - w * 0.4, y - h * 0.94], [x, y - h * 1.12, x + w * 0.4, y - h * 0.94], [x + w * 0.6, y - h * 0.6, x + w / 2, y]]); g.closePath(); fill('#8a4a3c'); ink('250,206,166', 1, 1.1); for (const u of [-0.2, 0.2]) shape([[x + w * u, y - h * 1.02], [x + w * u * 1.5, y - h * 0.5, x + w * u, y]]), ink('250,226,180', 1, 1.2); seg(x - w * 0.52, y - h * 0.45, x + w * 0.52, y - h * 0.45, '250,226,180', 0.9, 1.1); };
  // ── 牲口 ──
  const camel = (x, y, k, t, load = 1, dir = 1) => at(x, y, 0, () => { g.scale(k * dir, k); const E = '236,206,156'; for (const [lx, ph] of [[-20, 0], [-14, 2.4], [14, 3.4], [20, 0.9]]) { const w = t ? Math.sin(t + ph) * 5 : 0; path([[lx, -30], [lx + w * 0.4, -15], [lx + w, 0]]); ink(E, 1, 4); path([[lx, -30], [lx + w * 0.4, -15], [lx + w, -1]]); ink('106,82,56', 1, 2); } shape([[-28, -40], [-22, -46, -15, -47], [-13, -61, 0, -62], [11, -61, 13, -47], [20, -44, 25, -36], [32, -32, 36, -46], [38, -60, 44, -68], [50, -72, 60, -65], [62, -60, 56, -59], [48, -59, 46, -52], [45, -28, 28, -25], [0, -22, -20, -27], [-32, -30, -28, -40]]); g.closePath(); fill('#6a5238'); ink(E, 1, 1.4); seg(-28, -38, -33, -22, E, 1, 1.4); ell(51, -65, 1.2, 1.2); fill('#0a1022'); if (load === 1) bale(-1, -25, 30, 19); if (load === 2) { crate(-1, -24, 0.72); } });
  const DK = [['#4c4658', '206,196,204'], ['#5e4a3c', '232,206,176']];
  const donkey = (x, y, k, t, { dir = 1, pack = 0, mule = 0 } = {}) => at(x, y, 0, () => { const [f, l] = DK[mule]; g.scale(k * dir, k); for (const [u, p] of [[-15, 0], [-11, 1], [11, 2.7], [15, 3.4]]) { const w = t ? Math.sin(t + p) * 5 : 0; path([[u, -20], [u + w * 0.4, -10], [u + w, 0]]); ink(l, 1, 3); } shape([[-19, -30], [-6, -34, 10, -31], [18, -36, 21, -44], [23, -50, 28, -49], [38, -42, 38, -37], [34, -34, 29, -36], [25, -28, 20, -20], [0, -15, -16, -19], [-24, -24, -19, -30]]); g.closePath(); fill(f); ink(l, 1, 1.3); for (const e of [0, 4]) { const h = mule ? 8 : 14; shape([[23 + e, -48], [19 + e, -48 - h * 0.7, 22 + e, -48 - h], [27 + e, -57, 26 + e, -48]]); g.closePath(); fill(f); ink(l, 1, 1.1); } ell(30, -44, 1.2, 1.2); fill(`rgba(${GOLD},1)`); shape([[-19, -28], [-26, -22, -25, -12]]); ink(l, 1, 1.5); if (pack) bale(0, -17, 23, 15); });
  /** 站着的马 */
  const steed = (x, y, k, dir = 1, c = '#6a4c40', l = '255,226,196') => at(x, y, 0, () => { g.scale(k * dir, k); for (const u of [-20, -15, 14, 19]) { path([[u, -24], [u + 1, -12], [u, 0]]); ink(l, 1, 3.6); path([[u, -24], [u + 1, -12], [u, -1]]); ink('70,48,42', 1, 1.6); } shape([[-25, -35], [-12, -42, 4, -38], [16, -40, 23, -53], [27, -61, 33, -61], [35, -66], [37, -60], [46, -55, 50, -48], [49, -44, 45, -45], [38, -48, 35, -47], [30, -38, 26, -30], [20, -20, 4, -22], [-10, -19, -21, -22], [-31, -27, -25, -35]]); g.closePath(); fill(c); ink(l, 1, 1.4); shape([[-25, -34], [-34, -30, -33, -12]]); ink(l, 1, 2.2); for (let n = 0; n < 6; n++) seg(20 + n * 2, -48 - n * 2, 15 + n * 2, -46 - n * 1.8, l, 0.9, 1.2); ell(39, -55, 1, 1); fill(`rgba(${GOLD},1)`); });

  // ── 器皿、箱子 ──
  /** 殿里的器皿：0 浅碗、1 直杯（没有高脚）、2 高瓶、3 盆；银的传 PALE */
  const vessel = (kind, x, y, k = 1, ghost = 0, c = GOLD) => { if (kind % 4 !== 1) return C.vessel(kind % 4, x, y, k, ghost, c); at(x, y, 0, () => { g.scale(k, k); if (ghost) g.setLineDash([2.5, 3.5]); shape([[-10, -25], [-7, -12, -7, 0], [7, 0], [7, -12, 10, -25]]); g.closePath(); if (!ghost) fill(c === GOLD ? '#a87c34' : '#7f8cab'); ink(ghost ? PALE : c === GOLD ? '255,230,160' : LAMP, ghost ? 0.6 : 1, 1.4); g.setLineDash([]); if (!ghost) { ell(0, -25, 10, 2.4); fill('#4a3420'); ink(c === GOLD ? '255,246,214' : LAMP, 1, 1); for (const v of [-18, -7]) seg(-8.4 - v * 0.06 - 1.4, v, 8.4 + v * 0.06 + 1.4 - 0, v, '255,246,214', 0.6, 0.8); } }); };
  const MET = { gold: ['#b08438', '255,232,170', '#8a6428'], silver: ['#8d9ac0', '238,244,255', '#6c789e'] };
  /** 平的盘，中间在 (x, y) */
  const platter = (x, y, w, m = 'gold') => { const [f, l, d] = MET[m]; ell(x, y, w, w * 0.3); fill(f); ink(l, 1, 1.1); ell(x, y - w * 0.02, w * 0.72, w * 0.19); fill(d); ink(l, 0.7, 0.8); };
  const bowl = (x, y, w, m = 'gold') => { const [f, l, d] = MET[m]; shape([[x - w, y - w * 0.9], [x - w * 0.9, y, x, y], [x + w * 0.9, y, x + w, y - w * 0.9]]); g.closePath(); fill(f); ink(l, 1, 1.1); ell(x, y - w * 0.9, w, w * 0.26); fill(d); ink(l, 1, 1); };
  const knife = (x, y, k = 1, rot = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[-3, -4], [16, -5, 30, 1], [14, 4, -3, 3]]); g.closePath(); fill('#a9b5d4'); ink('240,246,255', 1, 1); box(-18, -3, 15, 6, '#7a5636', WOOD, 1, 1); seg(-13, -3, -13, 3, GOLD, 1, 1.3); seg(-8, -3, -8, 3, GOLD, 1, 1.3); });
  /** 木箱，捆着绳子，底边中间在 (x, y) */
  const crate = (x, y, k = 1, open = 0) => at(x, y, 0, () => { g.scale(k, k); box(-24, -24, 48, 24, '#6a4a2e', WOOD, 1, 1.4); for (const v of [-16, -8]) seg(-24, v, 24, v, '40,26,18', 0.9, 1.1); for (const u of [-13, 13]) { seg(u, -24, u, 0, '226,206,160', 1, 2.2); } if (!open) box(-26, -29, 52, 6, '#7a5636', WOOD, 1, 1.3); });
  /** 雨：a 多大 */
  const rain = (now, a = 1, n = 150, slant = 0.16) => { g.beginPath(); for (let m = 0; m < n * a; m++) { const x = L + rnd(m * 5) * (R - L), t = (now * (1.15 + rnd(m * 5 + 1) * 0.5) + rnd(m * 5 + 2)) % 1, y = -120 + t * 420, h = 15 + rnd(m * 5 + 3) * 12; g.moveTo(x, y); g.lineTo(x - h * slant, y + h); } ink('176,200,240', 0.5, 0.9); };
  const splash = (now, y0, y1, a = 1) => { for (let m = 0; m < 46 * a; m++) { const t = (now * 1.4 + rnd(m + 500)) % 1, x = L + rnd(m * 3 + 510) * (R - L), y = lerp(y0, y1, rnd(m * 3 + 520)); ell(x, y, 1 + t * 6, 0.4 + t * 1.8); ink('176,200,240', 0.7 * (1 - t), 0.8); } };

  // ── 从巴比伦到耶路撒冷的路（俯看；东在右）。大河在上面绕一个弯，路跟着河走，再往左下到山地 ──
  const RT = [[352, 214], [318, 176], [276, 132], [232, 92], [182, 74], [134, 92], [106, 134], [94, 178], [84, 208]];
  const way = (q) => { const u = cl(q) * (RT.length - 1), i = Math.min(RT.length - 2, Math.floor(u)), t = u - i, p = (n) => RT[Math.max(0, Math.min(RT.length - 1, n))], f = (d) => { const [a, b, c, e] = [p(i - 1)[d], p(i)[d], p(i + 1)[d], p(i + 2)[d]]; return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - e) * t * t + (3 * b - a - 3 * c + e) * t * t * t); }; return [f(0), f(1)]; };
  const route = (now, { t = 0, c = LAMP, lit = 1 } = {}) => {
    g.fillStyle = '#17203c'; g.fillRect(L, -400, R - L, 1100); haze(230, 210, 230, 110, 0.5, '190,150,100'); // 中间是旷野
    for (let n = 0; n < 90; n++) { const x = 130 + rnd(n * 2) * 190, y = 130 + rnd(n * 2 + 1) * 150; ell(x, y, 1.1, 0.8); fill(`rgba(${STONE},0.4)`); }
    shape([[L, -400], [20, -400], [34, 20, 22, 90], [44, 150, 24, 220], [16, 270, 30, 700], [L, 700]]); g.closePath(); fill('#1d3a68'); ink('150,190,240', 0.9, 1.4); for (let n = 0; n < 12; n++) { const y = -60 + n * 30, x = -10 - (n % 3) * 26; shape([[x - 24, y], [x - 12, y - 5, x, y], [x + 8, y + 4, x + 18, y]]); ink('150,190,240', 0.5, 1); } // 大海
    const RV = () => { shape([[R + 20, 330], [440, 280, 392, 236], [360, 206, 336, 168], [300, 116, 250, 76], [210, 44, 176, 46], [140, 40, 128, -20], [122, -60, 130, -400]]); }; RV(); ink('62,110,190', 1, 11); RV(); ink('160,204,255', 0.9, 1.2); shape([[R + 20, 230], [500, 200, 452, 130], [420, 60, 380, 20], [350, -30, 340, -400]]); ink('62,110,190', 1, 8);
    for (let n = 0; n < 15; n++) { const x = 62 + rnd(n + 300) * 54, y = 96 + n * 13; path([[x - 9, y + 6], [x, y - 5 - rnd(n + 330) * 5], [x + 9, y + 6]]); fill('#28335a'); ink(STONE, 0.7, 1); }
    for (const [x, y] of [[330, 236], [372, 190], [404, 216], [300, 104], [262, 62], [420, 262]]) palm(x, y, 22, 0.9);
    { const pts = []; for (let q = 0; q <= 1.001; q += 0.02) pts.push(way(q)); path(pts); ink('120,100,90', 1, 6); path(pts); ink(STONE, 0.45, 0.9); }
    if (t > 0) { const pts = []; for (let q = 0; q <= t; q += 0.02) pts.push(way(q)); if (pts.length > 1) { path(pts); ink(c, 0.9, 2.4); } }
    at(364, 226, 0, () => { C.zig(0, 0, 0.26, 1); C.wall(-26, 26, 4, 8); }); // 巴比伦
    at(76, 226, 0, () => { haze(0, -8, 34, 26, 0.7 * lit); quad([[-22, 0], [-12, -10], [12, -10], [22, 0]], '#39425f', STONE, 1, 1); for (const [u, h] of [[-9, 8], [0, 12], [9, 7]]) box(u - 4, -10 - h, 8, h, '#46506e', STONE, 1, 0.9); });
  };
  /** 一队人：牲口驮着东西、边上走着光。x 队尾，每隔 gap 一个 */
  const caravan = (now, x, y, n, { k = 0.8, gap = 58, dir = 1, move = 1, load = 1, c = LAMP, seed = 0 } = {}) => { for (let m = 0; m < n; m++) { const u = x + dir * m * gap, v = y + (rnd(seed + m) - 0.5) * 6, t = move ? now * 5 + m : 0; if (rnd(seed + m + 50) > 0.42) camel(u, v, k, t, load, dir); else donkey(u, v, k * 1.05, t, { dir, pack: 1, mule: m % 2 }); for (let q = 0; q < 2; q++) one(u + (q ? 22 : -22) * k + rnd(seed + m * 2 + q) * 6, v + 9 + rnd(seed + m * 2 + q + 9) * 9, c, 3.6); } };
  /** 存文书的墙龛：泥砖墙上一格格凹进去，放着卷起来的皮卷和压了字的泥板 */
  const archive = (x, y, w, h, cols, rows, seed = 0) => { box(x - 6, y - 6, w + 12, h + 12, '#4a3a40', '236,206,166', 0.9, 1.4); for (let v = y + 4, m = 0; v < y + h; v += 9, m++) seg(x - 6, v, x + w + 6, v, '236,206,166', 0.14, 0.6); const cw = w / cols, ch = h / rows; for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) { const u = x + q * cw + 3, v = y + r * ch + 3, W = cw - 6, H = ch - 6, k = rnd(seed + r * 11 + q), z = Math.min(W * 0.152, H * 0.2); box(u, v, W, H, '#120f1a', '236,206,166', 0.7, 0.9); if (k > 0.5) for (let m = 0; m < 6; m++) { if (m >= 3 + Math.floor(rnd(seed + r * 7 + q * 5) * 4)) break; const row = m < 3 ? 0 : m < 5 ? 1 : 2, i = m - [0, 3, 5][row], a = u + W * 0.5 + (i - (2 - row) / 2) * z * 2.04, b = v + H - z - 0.4 - row * z * 1.72; if (b < v + z) continue; ell(a, b, z, z); fill('#c9ac7c'); ink('255,236,196', 0.9, 0.9); shape([[a + z * 0.3, b], [a + z * 0.1, b - z * 0.5, a - z * 0.45, b - z * 0.1], [a - z * 0.3, b + z * 0.62, a + z * 0.62, b + z * 0.2]]); ink('110,78,44', 0.9, 0.9); } else for (const [e, o] of [[0.32, -0.16], [0.68, 0.12]]) at(u + W * e, v + H - 1, o, () => { const tw = W * 0.3, th = H * 0.62; g.beginPath(); g.roundRect(-tw / 2, -th, tw, th, 3.4); fill('#a9794c'); ink('250,214,160', 0.95, 0.9); for (let m = 0; m < 4; m++) for (let i = 0; i < 3; i++) seg(-tw * 0.32 + i * tw * 0.26, -th * 0.86 + m * th * 0.21, -tw * 0.2 + i * tw * 0.26, -th * 0.82 + m * th * 0.21, '84,54,32', 0.95, 1); }); } };
  /** 泥板 */
  const tablet = C.tablet;
  return { ...S, ...C, archive, babylon, babGate: C.gate, gate: S.gate, hall: S.hall, throne: S.throne, house: S.house, table: S.table, night: S.night, goat: null, altar, band, blocks, bowl, camel, caravan, crate, curve, donkey, folk, gone, grace, jeru, kingOf, knife, ox: P.ox, plain, platter, quad, rain, road, route, ruin, sheep: P.sheep, smoke, splash, steed, steps, sun: P.sun, tablet, temple, tent, vessel, way, bale };
}

export const BEATS = [
  { at: '这是波斯王古列元年', set: 'babylon', dur: 7.5, p: {} },
  { at: '将近五十年前', set: 'ruins', dur: 8, p: {} },
  { at: '激动了波斯王古列的心', set: 'stir', dur: 7, p: {} },
  { at: '还写成了文告', set: 'write', dur: 7.5, p: {} },
  { at: '在犹大的耶路撒冷为他建一座殿', set: 'plan', dur: 7.5, p: {} },
  { at: '文告送往各处', set: 'post', dur: 7.5, p: {} },
  { at: '住在他们旁边的人', set: 'help', dur: 7, p: {} },
  { at: '族长、祭司和利未人起来了', set: 'rise', dur: 8, p: {} },
  { at: '四围的人都来帮忙', set: 'gifts', dur: 8, p: {} },
  { at: '也把耶和华殿里的器皿拿出来', set: 'store', dur: 7.5, p: {} },
  { at: '叫库官米提利达一件件拿出来', set: 'count', dur: 8, p: {} },
  { at: '金盘三十个，银盘一千个', set: 'heap', dur: 8, p: {} },
  { at: '一共五千四百件', set: 'pack', dur: 7.5, p: {} },
  { at: '从巴比伦上到耶路撒冷的时候', set: 'go', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, palm, path, seg, dawn, sky } = K;
  const S = persia(K), { babylon, bowl, box, camel, caravan, crate, curve, donkey, fade, folk, grace, haze, house, jeru, kingOf, knife, night, one, plain, platter, quad, road, ruin, shape, steps, temple, vessel } = S;
  return {
    babylon({ now, s }) {
      plain(196, 0.35); babylon(200, 206, 1.12, now); const f = curve([200, 330], [170, 290], [214, 250], [200, 206]); road(f, 96, 42); const t = ramp(s, 0.2, 5.4); // 新的王从大路走进城门
      steps(f, t * 0.86, CYRUS, 1.3, 0.07); const [x, y] = f(0.2 + t * 0.72); kingOf(x, y - 8, CYRUS, lerp(12, 8, t)); for (const e of [-1, 1]) folk(16, 200 + e * 62, 200 + e * 330, 226, 276, now, { a: ramp(s, 1, 3), s: e > 0 ? 0 : 60, r: 3.2 });
    },
    ruins({ now, s }) {
      plain(190); const t = ramp(s, 1, 5.6); haze(200, 150, 240, 120, 0.8 * (1 - t), '236,110,60'); ruin(200, 214, 1.5, now, { ember: 1 - t, weed: ramp(s, 4, 7.4) }); if (t < 1) S.smoke(170, 150, 190, now, 2.4 * (1 - t)); // 火灭了，草长出来；被掳的人往东走远
      const f = curve([196, 270], [270, 292], [350, 262], [470, 256]); for (let n = 0; n < 22; n++) { const q = ramp(s, 0.2 + n * 0.12, 5 + n * 0.12), [x, y] = f(q * 0.96 - n * 0.018 + 0.02 < 0 ? 0 : q * 0.96 - n * 0.018 + 0.02); one(x, y + (rnd(n) - 0.5) * 16, LAMP, 3.2, ramp(s, 0.1 + n * 0.12, 0.6 + n * 0.12) * (1 - 0.75 * ramp(s, 5, 7.6))); } steps(f, ramp(s, 0.4, 5), LAMP, 1.1, 0.045);
    },
    stir({ now, s }) {
      S.hall({ cols: [-360, -250, -140, -30, 34, 366, 430, 540, 650, 760] }); S.throne(200, 220, 1.2); const t = ramp(s, 0.6, 4.6), y = S.seatY(220, 1.2); grace(200, y, t, now, 80); kingOf(200, y, CYRUS, lerp(8, 13, t)); for (const x of [96, 304]) S.lampstand(x, 224, 76, now, 1 - 0.5 * t);
    },
    write({ now, s }) {
      S.hall({ cols: [-360, -250, -140, -30, 24, 376, 430, 540, 650, 760] }); const t = cl((s - 0.4) / 5); kingOf(200, 60, CYRUS, 9); haze(200, 130, 160, 90, 0.7); S.scroll(200, 130, 218, 92, { t, rows: 7 }); const n = Math.floor(t * 7), q = t * 7 - n; if (t < 1) { const x = lerp(296, 104, q), y = 98 + n * 11; S.reed(x, y + 4, 0.62); } S.bulla(200, 182, 1.5 * ramp(s, 5.6, 6.4)); S.table(200, 238, 210, 34); for (const [x, k] of [[136, 0], [264, 0.4]]) S.letter(x, 197, 1, k * 0.2); one(306, 176, OFF, 6);
    },
    plan({ now, s }) {
      plain(200); const t = ramp(s, 1.4, 6.4); ruin(200, 226, 1.42, now, { weed: 1 }); grace(200, 150, 0.8 * ramp(s, 0.2, 3), now, 100); // 废墟上面，要建的那座殿先有了淡淡的样子
      if (t > 0) { fade(0.5, () => temple(200, 226, 1.35, now, { built: t, lit: 1 })); haze(200, 226 - 150 * t, 110, 20, 0.9 * Math.sin(Math.PI * t), WARM); }
    },
    post({ now, s }) {
      night(150, 0.3); S.palaceFar(200, 164, 0.9, now); const R1 = [curve([190, 168], [120, 196], [-60, 194], [-450, 186]), curve([210, 168], [280, 196], [460, 194], [850, 186]), curve([194, 168], [170, 210], [120, 240], [20, 330]), curve([206, 168], [230, 210], [280, 240], [380, 330])]; R1.forEach((f, n) => road(f, 9, n < 2 ? 40 : 34)); // 四条驿路，快马带着盖了印的信
      R1.forEach((f, n) => { const t = ramp(s, 0.3 + n * 0.3, 6 + n * 0.3), q = lerp(0.06, n < 2 ? 0.42 : 0.54, t), [x, y] = f(q), k = lerp(0.3, n < 2 ? 0.6 : 1, t), d = n % 2 ? 1 : -1; S.dust(x, y, k, now, d); S.courier(x, y + 4, k, now, d, OFF); }); kingOf(200, 134, CYRUS, 6);
    },
    help({ now, s }) {
      plain(206); for (const [x, k] of [[96, 2.7], [304, 2.7], [-190, 2.4], [590, 2.4]]) at(x, 222, 0, () => { g.scale(k, k); house(x === 96 ? 0 : 1, 0, 46, 36, 1); }); palm(200, 214, 92, 0.9); palm(-60, 218, 80); palm(462, 218, 86); one(126, 238, LAMP, 7); one(278, 238, '244,196,150', 7); // 右边邻舍的东西，一样样送到左边门口
      const T = [(x, y) => { for (let n = 0; n < 5; n++) { ell(x - 8 + (n % 3) * 8, y - 4 - Math.floor(n / 3) * 5, 5, 3.2); fill('#d8a748'); ink('255,246,214', 1, 0.8); } }, (x, y) => bowl(x, y, 11, 'silver'), (x, y) => S.bale(x, y, 26, 20), (x, y) => S.sheep(x, y, 0.95, 0)]; T.forEach((f, n) => { const t = ramp(s, 0.4 + n * 1.2, 3 + n * 1.2), x = lerp(280 + n * 8, 58 + n * 38, t), y = 262 + (n % 2) * 6; f(x, y - Math.sin(Math.PI * t) * (n < 3 ? 22 : 0)); });
    },
    rise({ now, s }) {
      plain(150); C0(now); const spots = Array.from({ length: 15 }, (_, n) => [18 + (n % 5) * 91 + (Math.floor(n / 5) % 2) * 34, 172 + Math.floor(n / 5) * 38]); // 河边被掳的人住的小屋，一家接一家亮起来，走出门
      spots.forEach(([x, y], n) => { const t = ramp(s, 0.4 + rnd(n + 700) * 4.4, 1.6 + rnd(n + 700) * 4.4), k = 1 + Math.floor(n / 5) * 0.18; if (t > 0) haze(x, y - 6, 46 * k, 34 * k, 0.8 * t, WARM); house(x, y, 42 * k, 30 * k, t); if (t > 0) { const c = n === 7 ? SHESH : n % 4 === 1 ? PRIEST : LAMP; one(x + 6 * k, lerp(y - 5, y + 12, t), c, (n === 7 ? 6.6 : 4.4) * t, t); one(x - 9 * k, lerp(y - 5, y + 14, t), LAMP, 3 * t, t); } });
    },
    gifts({ now, s }) {
      plain(176, 0.3); quad([[70, 210], [330, 210], [372, 268], [28, 268]], '#6a2f3e', '250,190,170', 1, 1.5); for (let n = 1; n < 9; n++) seg(70 + n * 29, 210, 28 + n * 38.2, 268, '250,190,170', 0.25, 1); // 一块大毯子，四面八方的东西堆上去
      const I = [[120, 236, () => vessel(2, 0, 0, 1.2, 0, PALE)], [152, 254, () => vessel(0, 0, 0, 1.2, 0, PALE)], [186, 232, () => { for (let n = 0; n < 9; n++) { ell(-14 + (n % 5) * 7, -4 - Math.floor(n / 5) * 5, 4.6, 3); fill('#d8a748'); ink('255,246,214', 1, 0.8); } }], [226, 252, () => S.bale(0, 0, 32, 22)], [262, 236, () => vessel(1, 0, 0, 1.3)], [92, 258, () => K.jar(0, 0, 30, 1)], [300, 258, () => K.jar(0, 0, 26, 1)], [204, 262, () => bowl(0, 0, 12, 'silver')], [286, 230, () => vessel(3, 0, 0, 1)]];
      I.forEach(([x, y, f], n) => { const t = ramp(s, 0.2 + n * 0.55, 1.8 + n * 0.55), a = rnd(n + 77) * TAU; if (t <= 0) return; at(lerp(200 + Math.cos(a) * 330, x, t), lerp(y - 30, y, t), 0, f); }); const d = ramp(s, 1, 6); donkey(lerp(-90, 40, d), 208, 1, d < 1 ? now * 5 : 0, { pack: 1 }); camel(lerp(500, 366, d), 206, 0.95, d < 1 ? now * 5 : 0, 1, -1); S.sheep(lerp(-140, -4, d), 214, 0.8, 0); folk(30, -160, 560, 184, 200, now, { r: 3.4, c: LAMP }); folk(20, -120, 520, 276, 288, now, { r: 3.4, s: 90, c: '244,204,160' });
    },
    store({ now, s }) {
      S.room(218); const o = ramp(s, 0.3, 2.4); haze(200, 120, 170, 130, 0.9 * o); box(42, 0, 316, 218, '#4a3a40', '236,206,166', 1, 1.6); for (let v = 12, m = 0; v < 218; v += 11, m++) { seg(42, v, 358, v, '236,206,166', 0.25, 0.7); for (let u = 42 + (m % 2) * 11; u < 358; u += 22) seg(u, v, u, v + 11, '236,206,166', 0.22, 0.7); } box(66, 22, 268, 178, '#1a1420', '236,206,166', 1, 2); for (const y of [80, 138, 198]) box(66, y, 268, 6, '#5a4028', WOOD, 1, 1.2); // 别的神庙里的库房：门板往两边开
      for (let n = 0; n < 18; n++) { const x = 92 + (n % 6) * 43, y = 80 + Math.floor(n / 6) * 58, kind = (n * 3 + Math.floor(n / 6)) % 4, c = n % 4 === 1 ? PALE : GOLD, out = [2, 7, 10, 15].indexOf(n); if (out < 0) { vessel(kind, x, y, 1.15, 0, c); continue; } const t = ramp(s, 2.4 + out * 0.8, 4.4 + out * 0.8), X = lerp(x, 104 + out * 64, t), Y = lerp(y, 262, t); vessel(kind, x, y, 1.15, 1); haze(X, Y - 12, 34, 30, t); vessel(kind, X, Y, lerp(1.15, 1.6, t), 0, c); } for (const e of [-1, 1]) { const w = lerp(134, 16, o); S.leaf(e < 0 ? 66 : 334 - w, 22, w, 178, e < 0 ? 1 : -1); } kingOf(200, 246 - 6, CYRUS, 0.01, 0); kingOf(36, 236, CYRUS, 9);
    },
    count({ now, s }) {
      S.hall({ cols: [-360, -250, -140, -30, 26, 374, 430, 540, 650, 760] }); S.table(200, 236, 250, 46); const N = 6, i = s / 7.4 * N; one(40, 190, OFF, 9); one(352, 196, SHESH, 10); // 左边库官拿出来，右边首领接过去；桌上刻数的泥板多一道
      for (let n = 0; n < N; n++) { const t = cl(i - n * 0.86), x = lerp(76, 126 + 0 + n * 0, 0); if (t <= 0) continue; const q = ease(t), X = lerp(x, 324 - (n % 3) * 24, q), Y = lerp(214, n < 3 ? 190 : 176, q) - Math.sin(Math.PI * q) * 74; void X; haze(lerp(150, 316 - (n % 3) * 30, q), Y - 10, 32, 30, 0.8); vessel(n % 4, lerp(150, 316 - (n % 3) * 30, q), lerp(200, n < 3 ? 190 : 162, q) - Math.sin(Math.PI * q) * 60, 1.15, 0, n % 2 ? PALE : GOLD); }
      { const f = Math.min(1, i / 0.86 / N); S.tablet(104, 160, 0.74, { frac: f, rows: 5 }); }
    },
    heap({ now, s }) {
      S.room(120); g.fillStyle = '#2a2440'; g.fillRect(L, 120, R - L, 400); seg(L, 120, R, 120, GOLD, 0.8, 1.2); haze(200, 190, 240, 110, 0.7); const T = (n) => ramp(s, 0.2 + n * 1, 1.8 + n * 1); // 照经文的数堆出来：金盘 30、银盘 1000（四十摞，一摞二十五个）、刀 29、金碗 30、银碗 410、别的器皿一片
      for (let n = 0; n < 40; n++) { const x = 128 + (n % 14) * 17 + (Math.floor(n / 14) % 2) * 7, y = 150 + Math.floor(n / 14) * 24, H = Math.floor(25 * cl(T(1) * 1.6 - rnd(n + 30) * 0.5)); for (let m = 0; m < H; m++) { ell(x, y - m * 1.7, 7.2, 2.2); fill(m % 2 ? '#8d9ac0' : '#a9b5d6'); } if (H) { ell(x, y - H * 1.7, 7.2, 2.2); fill('#c4cfe8'); ink('240,246,255', 1, 0.7); } }
      for (let n = 0; n < 30 * T(0); n++) platter(52 + (n % 3) * 26 - (n % 3 === 1 ? 0 : 0), 178 - Math.floor(n / 3) * 4.4 + (n % 3 === 1 ? 10 : 0), 14, 'gold');
      for (let n = 0; n < 29 * T(2); n++) knife(38 + (n % 10) * 11.6, 206 + Math.floor(n / 10) * 12, 0.42, -1.1); for (let n = 0; n < 30 * T(3); n++) bowl(170 + (n % 10) * 13, 218 + Math.floor(n / 10) * 10, 5.6, 'gold');
      for (let n = 0; n < 41; n++) { const x = 18 + (n % 21) * 10.6 + (n > 20 ? 5 : 0), y = 258 + (n > 20 ? 17 : 0), H = Math.round(10 * cl(T(4) * 1.5 - rnd(n + 60) * 0.5)); for (let m = 0; m < H; m++) bowl(x, y - m * 1.5, 4.6, 'silver'); } for (let n = 0; n < 30 * T(5); n++) vessel(n % 4, 262 + (n % 6) * 25 + (Math.floor(n / 6) % 2) * 10, 226 + Math.floor(n / 6) * 14, 0.62, 0, n % 3 ? GOLD : PALE); for (const e of [-1, 1]) for (let n = 0; n < 12; n++) vessel((n + 1) % 4, 200 + e * (250 + (n % 4) * 36), 190 + Math.floor(n / 4) * 32, 1, 0, n % 2 ? GOLD : PALE);
    },
    pack({ now, s }) {
      plain(170, 0.25); for (let n = 0; n < 5; n++) { const x = 60 + n * 70, t = ramp(s, 0.3 + n * 0.9, 2.2 + n * 0.9), sh = ramp(s, 2.3 + n * 0.9, 2.9 + n * 0.9); if (t < 1) for (let m = 0; m < 3; m++) vessel((n + m) % 4, x - 14 + m * 14, lerp(150, 246, t), 1.15, 0, (n + m) % 3 ? GOLD : PALE); else if (sh < 1) for (let m = 0; m < 3; m++) vessel((n + m) % 4, x - 14 + m * 14, 240, 0.8, 0, (n + m) % 3 ? GOLD : PALE); crate(x, 262, 1.24, 1); if (sh > 0) box(x - 32, 226 - (1 - sh) * 40, 64, 8, '#7a5636', WOOD, sh, 1.3); one(x + 26, 274, n === 2 ? SHESH : PRIEST, n === 2 ? 7 : 4.6); } // 一箱箱装好盖上
      for (const [x, d] of [[96, 1], [310, -1], [-60, 1], [470, -1]]) camel(x, 200, 0.95, 0, s > 6.6 ? 2 : 0, d);
    },
    go({ now, s }) {
      plain(160, 0.55); babylon(364, 168, 0.5, now); jeru(-6, 166, 0.3, now, { homes: 0.1 }); shape([[R, 196], [470, 190, 400, 200], [250, 214, 160, 188], [60, 172, L, 178]]); ink('62,110,190', 1, 8); shape([[R, 196], [470, 190, 400, 200], [250, 214, 160, 188], [60, 172, L, 178]]); ink('170,210,255', 0.7, 1); // 往西走：东边的城落在后面
      g.fillStyle = 'rgba(104,88,84,0.55)'; g.fillRect(L, 226, R - L, 46); seg(L, 226, R, 226, STONE, 0.5, 1); seg(L, 272, R, 272, STONE, 0.5, 1); const d = lerp(150, 0, cl(s / 8)); caravan(now, 700 + d, 252, 14, { dir: -1, load: 2, gap: 62, k: 0.86, move: s < 8 }); one(lerp(190, 40, cl(s / 8)), 262, SHESH, 7.6); palm(300, 216, 60); palm(326, 222, 44); palm(-90, 220, 60); palm(560, 220, 60);
    },
  };
  function C0(now) { shape([[L, 158], [40, 150, 200, 156], [360, 162, R, 152]]); ink('62,110,190', 1, 10); shape([[L, 158], [40, 150, 200, 156], [360, 162, R, 152]]); ink('170,210,255', 0.7, 1); S.zig(330, 150, 0.5, 1); S.wall(270, 420, 150, 14); for (const x of [-120, -60, 30, 130, 160, 500, 560]) palm(x, 158, 40, 0.9); void now; }
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
