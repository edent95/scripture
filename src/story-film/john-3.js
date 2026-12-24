// 《约翰福音》第 3 章故事版的画面：夜里来的尼哥底母、随意吹的风、举起来的铜蛇、光来到世界、新郎的朋友。
// 光的说法照第 1 章：耶稣 金，尼哥底母 深一点的紫 NICO（手里一盏小油灯），施洗约翰 橙，约翰的门徒与众人 蓝白，摩西 浅金加杖，新郎 天蓝，新娘 淡粉。
// 上帝没有样子，只有高处来的光；圣灵 = 风和光的细流。「上帝的国」照《路加福音》第 6 章，画成一扇敞开的门。布景从 john-1.js 的 johnProps(K) 拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { HOLY, JOHN, MOSES, NICO, PHAR, RND, STONE, WOOD, johnProps } from './john-1.js';

const GROOM = '126,186,246', BRIDE = '250,206,216', BRONZE = '226,150,84', LEAF = '150,206,186';
const TREES = (() => { const q = seeded(404); return Array.from({ length: 34 }, () => [q(), q(), q(), q()]); })();
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('是犹太人的一位首领', 'leader', 6.5),
  b('这人夜里来见耶稣', 'night', 7.5),
  b('就不能见上帝的国', 'gate', 7),
  b('人已经老了，怎么能生出来呢', 'old', 7.5),
  b('人要是不从水和灵生', 'born', 7.5),
  b('风随着自己的意思吹', 'wind', 8),
  b('你是以色列的老师', 'books', 7),
  b('我对你们说地上的事', 'above', 7.5),
  b('除了从天上降下来的那一位', 'down', 7),
  b('摩西在荒野里怎样把蛇举起来', 'snake', 7.5),
  b('好让一切信的人在他里面得到永生。」', 'lifted', 7),
  b('爱到把独生的儿子都赐了下来', 'world', 7.5),
  b('而是要让世界借着他得救', 'saved', 7),
  b('不信的人已经被定罪了', 'houses', 7),
  b('人却爱黑暗过于爱光', 'flee', 7),
  b('免得他做的事被揭露出来', 'hide', 7),
  b('照着真理去做的人会到光这里来', 'come', 7),
  b('来到犹太的乡下', 'judea', 6.5),
  b('他在撒冷附近的哀嫩', 'aenon', 6.5),
  b('为洁净礼起了争论', 'quarrel', 6),
  b('大家都到他那里去了', 'leave', 7),
  b('要不是从天上赐给他的', 'given', 7),
  b('娶新娘的是新郎', 'wedding', 7.5),
  b('他必定兴旺', 'wane', 8),
  b('从上面来的，在万有之上', 'over', 7),
  b('就是盖了印', 'seal', 7),
  b('他赐下圣灵是没有限量的', 'pour', 7),
  b('已经把一切都交在他手里', 'hands', 7),
  b('信子的人有永生', 'live', 7),
  b('上帝的愤怒反而一直留在他身上', 'anger', 6.5),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, light, moon, palm, path, seg, sky } = K;
  const J = johnProps(K), { bowl, box, colonnade, curve, day, dove, fade, far, fire, fish, folk, glow, gloom, ground, haze, house, jesus, jordan, lamp, mat, olive, one, plant, prints, quad, reeds, rings, road, rolled, room, say, scroll, shape, sheep, stone, stoneJar, strands, swaddled, temple, tufts, village, wet, wild, withChild } = J;
  /** 尼哥底母，手边一盏小油灯 */
  const nico = (x, y, now, r = 7, lit = 1) => { one(x, y, NICO, r, 1, now); if (lit) lamp(x + 14, y + 7, now, lit, 0.62); };
  /** 上帝的国：一扇敞开的门，里面整个是金的（和路加第 6 章同一扇） */
  const gate = (x, y, k, now, o = 1) => at(x, y, 0, () => { g.scale(k, k); haze(0, -70, 200 * o + 1, 150 * o + 1, 1.1 * o); box(-62, -136, 124, 136, '#0b1020'); g.save(); g.beginPath(); g.rect(-62, -136, 124, 136); g.clip(); const q = g.createLinearGradient(0, -136, 0, 0); q.addColorStop(0, `rgba(150,104,60,${o})`); q.addColorStop(1, `rgba(250,214,140,${o})`); g.fillStyle = q; g.fillRect(-70, -140, 140, 140); if (o > 0.02) fade(o, () => { hills(-38, -90, 90, 0.9); g.fillStyle = '#6a5a3c'; g.fillRect(-70, -38, 140, 40); for (let n = 0; n < 9; n++) plant('wheat', -56 + n * 14, -4 - (n % 2) * 8, 0.62, now, n); palm(-34, -20, 46, 1); }); g.restore(); for (const e of [-68, 56]) box(e, -142, 12, 142, '#6a4a2c', '255,226,158', 1, 1.6); box(-76, -150, 152, 12, '#6a4a2c', '255,226,158', 1, 1.6); });
  /** 被风吹弯的树：bend 弯多少 */
  const bent = (x, y, k, bend, now, n) => at(x, y, 0, () => { g.scale(k, k); const w = bend * (24 + 5 * Math.sin(now * 2 + n)), top = [w, -52]; shape([[-3, 0], [-2, -28, top[0] - 2, top[1]], [top[0] + 2, top[1]], [4, -26, 4, 0]]); g.closePath(); fill('#5a4636'); ink(STONE, 0.8, 1); for (let m = 0; m < 15; m++) { const [a, c, d] = RND[m + n * 7], u = (a - 0.5) * 40, v = (c - 0.5) * 34, lean = bend * (12 + Math.abs(u) * 0.35); ell(top[0] + u + lean, top[1] - 8 + v, 11, 6, bend * 0.45 + (d - 0.5) * 0.7 + Math.sin(now * 3 + m) * 0.09); fill(m % 2 ? '#2c4f4a' : '#24443f'); ink(LEAF, 0.85, 0.9); } });
  const tent = (x, y, k, lit) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { seg(e * 30, -22, e * 55, 3, WOOD, 0.7, 0.9); seg(e * 54.2, -1, e * 55.5, 4.5, WOOD, 1, 1.6); } shape([[-44, 0], [-36.5, -12.7, -27.3, -25.4], [-13.2, -26, 0, -31], [13.2, -26, 27.3, -25.4], [36.5, -12.7, 44, 0]]); g.closePath(); fill('#3a2f30'); ink(WOOD, 1, 1.5); for (const e of [-26, -10, 10, 26]) seg(e * 0.8, -25.4, e, 0, WOOD, 0.45, 0.8); shape([[-8, 0], [-4, -16, 0, -24], [4, -16, 8, 0]]); g.closePath(); fill(`rgba(246,206,128,${lit})`); });
  const crowd = (n0, m, f) => { for (let n = 0; n < m; n++) f(n, RND[(n + n0) % 300]); };

  return {
    leader({ s, now }) {
      // 议事的地方：一圈坐着的首领，他在正中
      room(now, { FY: 178 }); colonnade(L, 60, 178, 120, 44); colonnade(340, R, 178, 120, 44); const k = ramp(s, 0.4, 4); haze(200, 190, 230, 100, 0.6); for (const x of [92, 308]) lamp(x, 118, now, 1, 1.2); ell(200, 214, 168, 54); fill('#2c3354'); ink(STONE, 0.6, 1.2); ell(200, 216, 142, 42); fill('#222845'); ink(STONE, 0.5, 1); for (let n = 0; n < 9; n++) { const e = (n - 4) * 34; seg(200 + e * 0.8, 216 - Math.sqrt(Math.max(0, 1 - (e * 0.8 / 142) ** 2)) * 42, 200 + e, 214 + Math.sqrt(Math.max(0, 1 - (e / 142) ** 2)) * 42, STONE, 0.14, 0.7); } for (let n = 0; n < 17; n++) { const t = Math.PI * (0.82 + (n / 16) * 1.36); one(200 + Math.cos(t) * 155, 214 + Math.sin(t) * 48, PHAR, 4.8, 1, now); } scroll(262, 226, 64, 28, 1, 1, 3); const y = lerp(166, 214, k); haze(200, y, 70 * k, 44 * k, k, NICO); one(200, y, NICO, lerp(5, 9, k), 1, now); rings(200, y, k, NICO, 2, 15, now);
    },
    night({ s, now }) {
      // 夜里，他拿着一盏小灯，从黑的巷子走到亮着的那一家
      sky(1); moon(70, 44, 0.9); hills(124, L, R, 0.7); ground(160, '#121b34'); for (const [x, k] of [[-300, 1.1], [-170, 1], [-46, 1.1], [82, 1]]) house(x, 180, k, now, { lit: 0, stair: 0, c: '#18223f' }); house(312, 196, 1.45, now, { lit: 1, stair: 1 }); house(520, 184, 1, now, { lit: 0, stair: 0, c: '#18223f' }); haze(312, 190, 150, 100, 0.8); const Q = curve([-20, 246], [90, 270], [180, 236], [276, 214]), t = lerp(0.1, 0.96, ramp(s, 0.2, 6.6)), [x, y] = Q(t); road(curve([-20, 246], [90, 270], [180, 236], [312, 206]), 26, 18, 0.7); prints(Q, t, NICO, 1, 0.05, 0); haze(x + 8, y, 70, 40, 0.9); nico(x, y - 6 - Math.abs(Math.sin(t * 24)) * 2, now, 7); jesus(312, 184, now, 7.4);
    },
    gate({ s, now }) {
      // 上帝的国那扇门在高处；要从上面生的，才看得见
      const k = ramp(s, 1.4, 5.6); sky(1); ground(222, '#141d38'); gate(208, 168, 0.9, now, 0.12 + 0.88 * k); g.save(); g.translate(0, 176); fade(1 - k * 0.75, () => clouds(1, k * 130)); g.restore(); jesus(286, 236, now, 8.6); nico(116, 240, now, 7.4); say(286, 236, Math.PI, now, GOLD, 1 - k * 0.5, 80, 16, 0.4); for (let n = 0; n < 12; n++) { const q = (now * 0.14 + n / 12) % 1; ell(lerp(200, 122, q) + Math.sin(q * 6 + n) * 7, lerp(168, 228, q), 1.6, 2.2); fill(`rgba(${HOLY},${0.9 * k * Math.sin(Math.PI * q)})`); }
    },
    old({ s, now }) {
      // 母亲的光那里出来一条路，越走越远；走到老了，脚印想折回来，路却越来越淡，接不上。老人的杖靠在路边的石头上
      const k = ramp(s, 0.2, 3.4), back = ramp(s, 3.4, 6.6); day(0.35); far(110, 0.9); ground(116, '#1c2542'); tufts(140, 130, now, 50); haze(56, 214, 96, 66, 0.9, BRIDE); one(56, 206, BRIDE, 9, 1, now);
      const Q = curve([84, 230], [170, 286], [250, 262], [332, 218]), B = curve([332, 218], [390, 180], [330, 150], [214, 168]); road(Q, 30, 24, 0.75); for (let n = 0; n < 20; n++) { const q = n / 20, [x0, y0] = B(q), [x1, y1] = B(q + 0.05), w = lerp(12, 8, q); quad([[x0, y0 - w], [x1, y1 - w], [x1, y1 + w], [x0, y0 + w]], `rgba(70,62,80,${0.62 * (1 - q) * (0.25 + 0.75 * back)})`); }
      const step = (P, q, a) => { const [x, y] = P(q), [x1, y1] = P(Math.min(1, q + 0.02)), t = Math.atan2(y1 - y, x1 - x), e = Math.round(q * 100) % 2 ? 5 : -5; ell(x - Math.sin(t) * e, y + Math.cos(t) * e * 0.6, 5, 2.5, t); fill(`rgba(${NICO},${a})`); }; for (let n = 0; n < 15; n++) { const q = 0.03 + n * 0.0667; if (q < k) step(Q, q - (q % 0.01) + (n % 2) * 0.01, 0.95); } for (let n = 0; n < 9; n++) { const q = 0.04 + n * 0.09; if (q < back * 0.9) step(B, q - (q % 0.02) + (n % 2) * 0.01, 0.95 * (1 - q * 0.9)); }
      stone(214, 222, 2, 4, 0.2); seg(196, 232, 224, 172, WOOD, 1, 3.6);
    },
    born({ s, now }) {
      // 左边：母亲怀里的孩子；右边：一个人从水里起来，光的风吹到身上
      const k = ramp(s, 1, 5.8); sky(0.9); hills(150, L, R, 0.8); g.fillStyle = '#1b2443'; g.fillRect(L, 156, R - L, 500); shape([[186, 156], [168, 200, 196, 240], [206, 280, 180, 320], [R, 320], [R, 156]]); g.closePath(); fill('#1f4474'); ink(LAMP, 0.9, 1.4); for (let n = 0; n < 13; n++) { const y = 164 + n * 10; const pts = []; for (let x = 200; x < R; x += 10) pts.push([x, y + Math.sin(x * 0.05 + now + n) * 1.6]); path(pts); ink(LAMP, 0.32, 0.8); } mat(92, 252, 62); haze(92, 214, 90, 60, 0.9, BRIDE); one(74, 198, BRIDE, 8, 1, now); swaddled(100, 232, 0.72, LAMP, now); haze(296, 30, 240 * k, 170 * k, 1.1 * k); for (let n = 0; n < 7; n++) { const F = (t) => [296 + (n - 3) * 26 * (1 - t) + Math.sin(t * 8 - now * 1.6 + n) * 11 * (1 - t * 0.7), lerp(-50, 184, t)]; let was = F(0); for (let m = 1; m <= 24; m++) { const t = m / 24; if (t > k * 1.1) break; const q = F(t); seg(...was, ...q, n % 2 ? HOLY : GOLD, 0.75, 1.5); was = q; } } const y = lerp(226, 196, k); wet(296, 226, now, 2, LAMP); if (k > 0.1) for (let n = 0; n < 8; n++) { const u = (now * 0.8 + n / 8) % 1; ell(284 + n * 3.4, y + 6 + u * 24, 1.3, 2.2); fill(`rgba(170,206,248,${0.9 * (1 - u)})`); } haze(296, y, 70 * k + 1, 50 * k + 1, 1.2 * k); light(296, y, 7.6, LAMP, 1 - k); light(296, y, 8.4, GOLD, k);
    },
    wind({ s, now }) {
      // 风：看不见它从哪里来、往哪里去，只见草弯了、叶子飞了
      const k = ramp(s, 0.6, 3), w = 0.12 + 0.95 * k; sky(0.85); moon(330, 40, 0.8); far(156, 0.9); ground(162, '#17223e'); for (let n = 0; n < 150; n++) { const [a, c, d] = RND[n], x = L + a * (R - L), y = 172 + c * 100, h = (9 + d * 9) * (0.7 + c * 0.6), e = w * (0.85 + 0.25 * Math.sin(now * 2.2 - x * 0.02)); shape([[x, y], [x + h * 0.15, y - h * 0.8, x + h * e, y - h * (1 - e * 0.35)]]); ink(LEAF, 0.7, 1); } bent(76, 204, 1.25, w, now, 1); bent(306, 196, 1, w, now, 3); bent(-90, 210, 1.2, w, now, 5); bent(500, 206, 1.2, w, now, 7);
      for (let n = 0; n < 11; n++) { const T = now * (0.22 + (n % 4) * 0.03) + n * 0.29, q = T % 1, y0 = 40 + ((n * 47) % 190), pts = []; for (let m = 0; m <= 24; m++) { const u = q * 1.5 - 0.35 + (m / 24) * 0.32; pts.push([-120 + u * 660, y0 + Math.sin(u * 8 + n) * 13]); } for (let m = 1; m < 25; m++) seg(...pts[m - 1], ...pts[m], n % 3 ? LAMP : HOLY, k * 0.75 * Math.sin((Math.PI * m) / 25), 1.4); } for (let n = 0; n < 22; n++) { const [a, c, d] = RND[n + 50], q = (now * (0.14 + d * 0.1) + a) % 1; ell(-40 + q * 520, 70 + c * 150 + Math.sin(q * 11 + n) * 16, 4.2, 1.9, now * 2 + n); fill(`rgba(${LEAF},${k * 0.95 * Math.sin(Math.PI * q)})`); }
      nico(186, 236, now, 7.4, 0); at(204, 246, 0, () => { lamp(0, 0, now, 1 - k * 0.55, 0.62); }); jesus(238, 228, now, 8.4);
    },
    books({ s, now }) {
      // 他身边全是读熟了的书卷，灯却照不明白
      const k = ramp(s, 0.4, 5.4); room(now, { FY: 196 }); haze(200, 200, 200, 90, 0.7); for (let r = 0; r < 2; r++) for (let n = -7; n < 14; n++) { const x = n * 52 + r * 24, y = 86 + r * 34; box(x - 20, y - 26, 48, 28, '#121a30', WOOD, 0.8, 1.2); for (let m = 0; m < 5 + ((n + r + 20) % 3); m++) { const [a, c] = RND[(n + 8) * 9 + m + r * 40], e = x - 13 + (m % 4) * 10 + a * 3 + (m > 3 ? 4 : 0), f = y - 5 - (m > 3 ? 9 : 0) - c * 2, q = 4 + c * 1.6; ell(e, f, q, q); fill(m % 3 ? '#8f7c54' : '#a48e62'); ink('240,220,170', 0.8, 0.9); ell(e + 0.4, f, q * 0.45, q * 0.42); ink('90,66,40', 1, 0.9); } } [[74, 226, 104], [320, 232, 104], [190, 262, 120], [-60, 240, 100], [460, 240, 100]].forEach(([x, y, w], n) => { const q = ramp(s, n * 0.7, 1.4 + n * 0.7); fade(q, () => scroll(x, y, w * (0.3 + 0.7 * q), 34, 1, 1, 3)); }); nico(194, 216, now, 8, 1 - k * 0.35); jesus(262, 200, now, 8.6); say(262, 200, Math.PI - 0.2, now, GOLD, 1, 30, 15, 0.45);
    },
    above({ s, now }) {
      // 镜头从地上的麦子、井水、羊，慢慢抬到天上
      const k = ramp(s, 2.2, 6.8), dy = k * 170; sky(1); g.save(); g.translate(0, dy); haze(200, -190, 420, 170, 1.3); haze(200, -170, 190, 80, 1.2, HOLY); far(170, 0.9); ground(176, '#22304a'); for (let n = 0; n < 26; n++) plant('wheat', -330 + n * 21 + (n % 3) * 5, 212 + (n % 4) * 9, 1.05, now, n); house(336, 190, 0.86, now); sheep(262, 232, 0.8, 0); sheep(296, 244, 0.74, 0); bowl(214, 262, 1.1, 1, '96,150,214'); g.restore(); nico(120, lerp(236, 262, k), now, 7.4); jesus(166, lerp(230, 258, k), now, 8.4); const w = ramp(s, 4, 7); glow(212, 66, 0.55 * w, now, 160); for (let n = 0; n < 26; n++) { const [a, c, d] = RND[n + 60]; light(-60 + a * 520, 8 + c * 130, (1.4 + d * 2) * w, n % 3 ? HOLY : GOLD, w); } say(166, lerp(230, 258, k), -1.1, now, GOLD, 1, 60, 14, 0.35);
    },
    down({ s, now }) {
      // 人往上爬，爬到山顶就到头了；从天上下来的只有这一位
      const k = ramp(s, 1.4, 6.4), up = ramp(s, 0, 3); sky(1); haze(200, -30, 420, 190, 1.2); haze(200, -20, 190, 90, 1.2, HOLY); shape([[L, 250], [40, 236, 96, 176], [122, 142, 146, 150], [180, 190, 230, 206], [270, 206, 302, 168], [322, 146, 344, 164], [400, 230, R, 250], [R, 700], [L, 700]]); g.closePath(); fill('#1f2848'); ink(STONE, 0.9, 1.5); for (let n = 0; n < 7; n++) { shape([[70 + n * 13, 210 + (n % 3) * 9], [86 + n * 12, 190, 94 + n * 13, 214 + (n % 2) * 10]]); ink(STONE, 0.25, 1); } [[[60, 226], [134, 144], 0], [[40, 238], [112, 158], 0.3], [[380, 214], [322, 150], 0.2], [[410, 232], [342, 158], 0.5]].forEach(([a, c, d]) => { const q = cl(up * 1.3 - d); folk(lerp(a[0], c[0], q), lerp(a[1], c[1], q) - 5, 1, 4.4); }); const y = lerp(0, 194, k); for (let m = 0; m < 26; m++) { const q = cl(k - m * 0.022), yy = lerp(0, 194, q); ell(222 + Math.sin(q * 7) * 10, yy, 4 - m * 0.14, 4 - m * 0.14); fill(`rgba(${HOLY},${0.4 - m * 0.015})`); } const x = 222 + Math.sin(k * 7) * 10; haze(x, y, 130, 90, 1); jesus(x, y, now, lerp(12, 9, k), 1, 3);
    },
    snake({ s, now }) {
      // 荒野里的营地；摩西把铜蛇挂在杆子上举起来，被蛇咬了的人抬头一看就活了
      const k = ramp(s, 0.6, 3.4), w = ramp(s, 3.2, 6.8); sky(0.9); wild(166, '#2a2a40'); for (const [x, y, z] of [[36, 196, 0.8], [356, 200, 0.9], [96, 186, 0.62], [300, 184, 0.62], [-70, 204, 0.9], [470, 206, 0.9]]) tent(x, y, z, 0.7); haze(200, lerp(200, 90, k), 170, 130, 0.5 + 0.7 * w, BRONZE); at(200, 252, lerp(1.2, 0, k), () => { seg(0, 0, 0, -178, WOOD, 1, 5); seg(-17, -160, 17, -164, WOOD, 1, 4); const pts = []; for (let q = 0; q <= 1.001; q += 0.025) pts.push([Math.sin(q * 15) * lerp(15, 9, q), lerp(-104, -176, q)]); path(pts); ink('110,60,30', 1, 10); path(pts); ink(BRONZE, 1, 7); path(pts); ink('255,216,160', 0.7, 1.6); const [hx, hy] = pts.at(-1); ell(hx + 7, hy - 3, 9, 5.4, -0.2); fill('#d2843e'); ink('255,216,160', 1, 1.4); ell(hx + 10, hy - 5, 1.2, 1.2); fill('#1a1020'); }); one(160, 240, MOSES, 7, 1, now); seg(150, 212, 148, 256, WOOD, 1, 2.6);
      crowd(33, 24, (n, [a, c, d]) => { const x = n % 2 ? 20 + a * 112 : 240 + a * 150, y = 218 + c * 50, q = ramp(w, a * 0.6, a * 0.6 + 0.4); light(x, y + 2 * (1 - q), 3.6, '206,108,88', 1 - q); if (q > 0) { haze(x, y, 26 * q, 16 * q, q); folk(x, y, q, 4 + d); } }); for (const [x0, y, e] of [[56, 260, 0], [286, 262, 1]]) { const pts = []; for (let q = 0; q <= 1; q += 0.05) pts.push([x0 + q * 44 + e * w * 40 - (1 - e) * w * 40, y + Math.sin(q * 11 - now * 2) * 3.4]); path(pts); ink('206,108,88', 1 - w, 3); }
    },
    lifted({ s, now }) {
      // 照样被举起来：金光升到山顶上，四面的人抬头，就一个个亮了
      const k = ramp(s, 0.4, 4), y = lerp(196, 96, k); sky(0.95); far(170, 0.8); shape([[L, 238], [60, 232, 130, 190], [170, 160, 200, 158], [230, 160, 270, 190], [340, 232, R, 238], [R, 700], [L, 700]]); g.closePath(); fill('#1e2747'); ink(STONE, 0.8, 1.4); glow(200, y, 0.35 + 0.45 * k, now, 170); jesus(200, y, now, lerp(8, 12, k), 1, 3); crowd(70, 46, (n, [a, c, d]) => { const x = -110 + a * 620, top = 238 - 72 * Math.exp(-(((x - 200) / 82) ** 2)), yy = Math.max(top + 8, 190 + c * 78), q = ramp(s, 2.6 + Math.abs(x - 200) * 0.012, 4.2 + Math.abs(x - 200) * 0.012); folk(x, yy, 1 - q, 3.4 + d); if (q > 0) { haze(x, yy, 28 * q, 18 * q, q); light(x, yy, 4 + d, '255,224,150', q); } });
    },
    world({ s, now }) {
      // 整个世界：暗着的山、海、一座座城；高处的光把自己最亲的那一点给了下来
      const k = ramp(s, 1, 6.6), H = (x) => 196 + ((x - 200) ** 2) * 0.00042; sky(1); haze(200, -20, 400, 180, 1.3); glow(200, -6, 0.75, now, 170); const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, H(x) + Math.sin(x * 0.03) * 3]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#18233f'); path(pts); ink(LAMP, 0.9, 1.5); shape([[230, H(230) + 2], [290, 226, 280, 300], [470, 300], [430, 230, 400, H(400) + 3]]); g.closePath(); fill('#1f4474'); for (let n = 0; n < 7; n++) seg(276 + n * 3, 214 + n * 10, 402 + n * 7, 214 + n * 10, LAMP, 0.35, 0.8); for (const [x, y, z, n] of [[60, 214, 0.4, 1], [150, 218, 0.46, 2], [-60, 226, 0.42, 3], [104, 256, 0.6, 4], [222, 250, 0.5, 5], [470, 240, 0.5, 6], [370, 206, 0.34, 7]]) village(x, y, z, 0.15 + 0.75 * k, now, n * 0.37); const y = lerp(6, 190, k); for (let m = 0; m < 24; m++) { const q = cl(k - m * 0.022); ell(192 + Math.sin(q * 5) * 14, lerp(6, 190, q), 4 - m * 0.15, 4 - m * 0.15); fill(`rgba(${HOLY},${0.42 - m * 0.016})`); } const x = 192 + Math.sin(k * 5) * 14; haze(x, y, 90 + 190 * k, 50 + 50 * k, 1.1); jesus(x, y, now, lerp(11, 9, k), 1, 3);
    },
    saved({ s, now }) {
      // 人陷在又黑又深的谷里；他下到谷底，带着他们一个个上来
      const k = ramp(s, 0.2, 2.6), w = cl((s - 2.4) / 4.4); sky(0.9); haze(330, 60, 260, 130, 0.9); shape([[L, 150], [96, 150], [124, 190, 138, 252], [170, 268, 214, 262], [246, 226, 270, 196], [294, 158, 330, 148], [R, 148], [R, 700], [L, 700]]); g.closePath(); fill('#1c2544'); ink(STONE, 0.9, 1.6); shape([[96, 150], [124, 190, 138, 252], [170, 268, 214, 262], [246, 226, 270, 196], [294, 158, 330, 148]]); g.closePath(); fill('#080c1a'); for (let n = 0; n < 8; n++) { seg(100 + n * 4, 160 + n * 12, 90 + n * 3, 170 + n * 12, STONE, 0.4, 1); } house(-10, 150, 0.8, now, { stair: 0 }); olive(384, 148, 1.1, now); const Q = curve([190, 256], [236, 236], [262, 180], [350, 138]), D = curve([360, 134], [280, 160], [246, 220], [196, 250]); let jx, jy; if (w <= 0) [jx, jy] = D(k); else [jx, jy] = Q(cl(w * 1.15)); haze(jx, jy, 120, 80, 1.2); for (let n = 0; n < 10; n++) { const q = w > 0 ? cl(w * 1.15 - 0.07 - n * 0.075) : 0, [a, c] = RND[n + 8], [x, y] = q > 0 ? Q(q) : [150 + a * 62, 244 + c * 14]; if (q > 0) haze(x, y, 26, 16, 0.8 * q); folk(x + (q > 0.96 ? -n * 9 : 0), y - 4, lerp(0.6, 1, Math.min(1, q * 3)), 4.4); } jesus(jx, jy - 8, now, 8.6);
    },
    houses({ s, now }) {
      // 两间屋：一间开着门，光进来了；一间自己关着，里面还是黑的
      const k = ramp(s, 0.8, 4.4); sky(0.9); far(150, 0.7); ground(218, '#17203c'); haze(200, 200, 260, 110, 0.9); [[96, 1], [304, 0]].forEach(([x, o]) => { box(x - 72, 108, 144, 110, '#05070f', STONE, 1, 2.6); if (o) { const q = g.createLinearGradient(x + 72, 0, x - 72, 0); q.addColorStop(0, `rgba(255,226,158,${0.95 * k})`); q.addColorStop(1, `rgba(150,110,80,${0.8 * k})`); box(x - 70, 110, 140, 106, q); } for (let e = x - 66; e < x + 70; e += 13) { ell(e, 115, 3, 3); fill('#7a5a3a'); ink(WOOD, 0.9, 0.7); } seg(x - 78, 108, x + 78, 108, STONE, 1, 3.4); mat(x - 6, 212, 40, o ? 1 : 0.35); }); box(162, 150, 10, 67, '#0b1020'); if (k > 0.02) box(162, 150, 10, 67, `rgba(255,226,158,${k})`); box(170 - 6 * (1 - k), 148, 5 + k * 16, 70, '#5a4430', WOOD, 1, 1.4); box(226, 148, 9, 70, '#5a4430', WOOD, 1, 1.6); // 右边那扇门紧闭
      box(222, 178, 18, 5, '#8a6c44', WOOD, 1, 1.2); jesus(200, 200, now, 9.4, 1, 1); folk(84, 192, 1 - k, 5); haze(84, 192, 60 * k, 40 * k, k); light(84, 192, 6.4, GOLD, k); folk(308 + 20 * k, 198, 0.5, 5); seg(L, 218, R, 218, STONE, 0.7, 1.2);
    },
    flee({ s, now }) {
      // 光走到哪里，他们就往暗处退到哪里
      const k = ramp(s, 0.4, 6), x = lerp(-10, 150, k); g.fillStyle = '#070b18'; g.fillRect(L, -400, R - L, 1100); sky(0.4); ground(170, '#0d1429'); haze(x, 210, 190, 130, 1.4); { const q = g.createLinearGradient(x + 60, 0, x + 190, 0); q.addColorStop(0, 'rgba(4,7,15,0)'); q.addColorStop(1, 'rgba(4,7,15,0.9)'); g.fillStyle = q; g.fillRect(x + 60, -400, 1500, 1100); } for (let n = 0; n < 6; n++) stone(L + 90 + n * 190, 196 + (n % 3) * 26, 1.2, n); crowd(110, 26, (n, [a, c, d]) => { const x0 = 40 + a * 220, y = 182 + c * 84, fx = Math.max(x0, x + 118 + a * 130 + d * 20), run = fx > x0 + 1; if (run) for (let m = 1; m < 4; m++) { ell(fx - m * 8, y + 5, 1.8, 1.1); fill(`rgba(${LAMP},${0.55 - m * 0.13})`); } folk(fx, y, lerp(1, 0.55, cl((fx - x - 110) / 130)), 3.8 + d); }); jesus(x, 212, now, 9.6, 1, 3);
    },
    hide({ s, now }) {
      // 山洞里藏着偷来的东西；光一点点照进来，他拖着往里躲
      const k = ramp(s, 0.6, 5.8); g.fillStyle = '#1b2443'; g.fillRect(L, -400, R - L, 1100); sky(0.7); g.fillStyle = '#232c4c'; g.beginPath(); g.moveTo(96, 700); g.lineTo(96, 210); g.quadraticCurveTo(104, 90, 210, 70); g.quadraticCurveTo(330, 44, R, 60); g.lineTo(R, 700); g.closePath(); g.fill(); ink(STONE, 0.8, 1.5); shape([[120, 252], [118, 130, 230, 112], [360, 96, 420, 140], [470, 190, 460, 252]]); g.closePath(); fill('#05070f'); ink(STONE, 0.9, 1.6); g.fillStyle = '#1b2443'; g.fillRect(L, 252, R - L, 400); seg(L, 252, R, 252, STONE, 0.7, 1.2); jesus(lerp(20, 78, k), 214, now, 9.4, 1, 3); haze(80, 214, 120, 90, 1); g.save(); shape([[120, 252], [118, 130, 230, 112], [360, 96, 420, 140], [470, 190, 460, 252]]); g.closePath(); g.clip(); haze(96, 226, lerp(60, 230, k), lerp(40, 90, k), 1.5); g.restore();
      const x = lerp(196, 340, k); at(x, 250, 0, () => { shape([[-22, 0], [-26, -20, -6, -28], [-9, -36], [9, -36], [6, -28], [26, -20, 22, 0]]); g.closePath(); fill('#5a4028'); ink('226,176,120', 0.9, 1.6); seg(-6, -28, 6, -28, GOLD, 1, 2); }); for (let n = 0; n < 11; n++) { const cx = lerp(180, 330, n / 11); if (cx < x - 10) J.coin(cx, 247 + (n % 2) * 2, 4.6, 0.45); } folk(x + 34, 228, lerp(1, 0.55, k), 6); prints((q) => [lerp(190, x - 20, q), 250], 1, LAMP, 0.9, 0.12);
    },
    come({ s, now }) {
      // 有人自己走到光里来，手里做的事都看得清清楚楚
      const k = ramp(s, 0.2, 6); sky(0.85); far(150, 0.8); ground(156, '#1b2443'); haze(236, 196, 300, 140, 1.4); glow(236, 176, 0.5, now, 130); jesus(236, 190, now, 11, 1, 3); const items = [(x, y) => J.loaf(x, y, 11), (x, y) => { for (const e of [-7, 0, 7]) plant('wheat', x + e, y + 6, 0.8, now, e); }, (x, y) => bowl(x, y + 5, 0.75, 1, '96,150,214'), (x, y) => { for (let n = 0; n < 3; n++) box(x - 11 + n, y - n * 5, 22 - n * 2, 5, ['#5a6a92', '#6a7aa0', '#7f8eb4'][n], '236,242,255', 1, 1); }]; [[-60, 236, 116, 226, 0], [-20, 258, 166, 252, 1], [470, 252, 300, 254, 2], [440, 224, 350, 222, 3]].forEach(([x0, y0, x1, y1, n]) => { const q = cl(0.24 + k * 0.9 - n * 0.04), x = lerp(x0, x1, q), y = lerp(y0, y1, q) - Math.abs(Math.sin(q * 16)) * 2, w = ramp(q, 0.6, 1), e = x1 < 236 ? 1 : -1; prints((t) => [lerp(x0, x - e * 8, t), lerp(y0, y, t) + 12], 1, LAMP, 0.9, 0.08); haze(x, y, 50 * w, 34 * w, w); items[n](x + e * 22, y + 8); folk(x, y, 1 - w, 5.6); light(x, y, 6, '255,228,160', w); });
    },
    judea({ s, now }) {
      const k = ramp(s, 0.2, 5.6); day(0.55); hills(124, L, R, 0.9); ground(128, '#24324a'); tufts(140, 120, now, 90); village(320, 138, 0.46, 0.7, now); olive(42, 176, 1.1, now); olive(92, 160, 0.8, now); olive(384, 206, 1, now); shape([[150, 232], [170, 202, 240, 204], [330, 206, 326, 238], [310, 268, 226, 266], [146, 264, 150, 232]]); g.closePath(); fill('#1f4474'); ink(LAMP, 0.95, 1.5); for (let n = 0; n < 5; n++) seg(172 + n * 5, 216 + n * 10, 300 - n * 4, 216 + n * 10, LAMP, 0.4, 0.8); reeds(152, 246, 0.9, now); reeds(328, 246, 0.9, now); const Q = curve([-20, 250], [40, 200], [90, 200], [136, 214]); [[0, 0], [0.13, 1], [0.24, 1], [0.35, 1]].forEach(([d, c]) => { const [x, y] = Q(Math.max(0, k * 1.0 - d)); if (c) one(x, y + 6, LAMP, 5.4, 1, now); else { prints(Q, k, GOLD, 1, 0.07, 0); jesus(x, y - 6, now, 8.4); } }); crowd(12, 12, (n, [a, c]) => { const q = ramp(s, 1.4 + n * 0.3, 3.2 + n * 0.3), x = lerp(410 + a * 40, 180 + a * 116, q), y = lerp(180, 222 + c * 30, q); if (q > 0.9) wet(x, y, now, 0.8); folk(x, y, 1, 4.2); });
    },
    aenon({ s, now }) {
      // 哀嫩：一眼一眼的泉，水多，人们都来
      day(0.35); hills(130, L, R, 0.9); ground(136, '#1e2944'); tufts(146, 120, now, 90); const P = [[86, 186, 46], [206, 168, 38], [318, 192, 48], [150, 236, 66], [282, 250, 56], [-40, 224, 60], [440, 228, 60]]; P.forEach(([x, y, r], n) => { if (n) { const [a, c] = P[n - 1]; if (Math.abs(a - x) < 160) { shape([[a, c], [(a + x) / 2, (c + y) / 2 + 14, x, y]]); ink('31,68,116', 1, 9); shape([[a, c], [(a + x) / 2, (c + y) / 2 + 14, x, y]]); ink('120,160,214', 0.6, 1); } } }); P.forEach(([x, y, r], n) => { ell(x, y, r, r * 0.34); fill('#1f4474'); ink(LAMP, 0.95, 1.4); for (let m = 0; m < 3; m++) { const u = (now * 0.24 + m / 3 + n * 0.17) % 1; ell(x, y, r * 0.8 * u, r * 0.27 * u); ink(LAMP, 0.55 * (1 - u), 0.9); } for (let m = 0; m < 5; m++) { const u = (now * 0.5 + m / 5) % 1; ell(x - 8 + m * 4, y - Math.sin(u * Math.PI) * 11, 1.4, 1.9); fill(`rgba(200,224,255,${0.9 * (1 - u)})`); } }); for (const [x, y] of [[36, 192], [250, 172], [368, 202], [84, 246], [342, 258]]) reeds(x, y, 0.85, now); one(152, 230, JOHN, 8, 1, now); wet(152, 236, now, 1.5, JOHN); crowd(22, 20, (n, [a, c, d]) => { const q = ramp(s, 0.2 + a * 3, 2.6 + a * 3), [x, y, r] = P[n % 5], tx = x + (a - 0.5) * r * 1.3, ty = y + (c - 0.5) * r * 0.36; if (Math.hypot(tx - 152, ty - 230) < 13) return; const fx = lerp(n % 2 ? -30 : 430, tx, q); folk(fx, lerp(268, ty, q), 1, 4 + d); if (q > 0.95) wet(fx, ty, now, 0.7); });
    },
    quarrel({ s, now }) {
      const k = ramp(s, 0.8, 4.6), k2 = ramp(s, 2, 5); day(0.4); far(116, 0.9); ground(122, '#1e2944'); tufts(140, 130, now, 50); g.save(); g.translate(-60, -76); g.scale(1.3, 1.3); for (const [x, y, z] of [[176, 232, 1.05], [226, 236, 1.15]]) stoneJar(x, y, z, 0.96, '96,150,214', 0); for (const [x, y] of [[90, 206], [72, 228], [112, 226], [104, 250], [136, 212]]) one(lerp(x - 80, x - 4, k), y, LAMP, 5.6, 1, now); one(lerp(350, 276, k), 216, PHAR, 7, 1, now); for (const [x, y, d, c] of [[lerp(32, 108, k), 226, -0.1, LAMP], [lerp(350, 276, k), 216, Math.PI, PHAR]]) { say(x, y, d, now * 1.7, c, k2, 40, 13, 0.5); say(x, y, d - 0.5 * (d < 1 ? 1 : -1), now * 1.7 + 0.5, c, k2 * 0.7, 34, 13, 0.3); } bowl(236, 262, 0.9, 1, '96,150,214'); g.restore();
    },
    leave({ s, now }) {
      // 约翰身边的人越来越少，都沿着路往那边的光去了
      const k = ramp(s, 0.4, 6.6); day(0.35); far(126, 0.9); ground(132, '#1e2944'); tufts(146, 116, now, 80); haze(330, 146, 170, 80, 0.7 + 0.6 * k); jesus(334, 146, now, lerp(7, 9.6, k), 1, 3); const Q = curve([100, 230], [180, 270], [250, 200], [326, 156]); road(Q, 28, 8); ell(74, 234, 74, 22); fill('#1f4474'); ink(LAMP, 0.95, 1.4); reeds(8, 244, 1, now); reeds(140, 250, 0.9, now); for (let n = 0; n < 30; n++) { const [a, c, d] = RND[n + 25], q = cl(k * 1.35 - (n / 30) * 0.7), [x1, y1] = Q(Math.min(0.96, 0.1 + q * (1.1 - n * 0.012))), x0 = 30 + a * 92, y0 = 222 + c * 28, m = ramp(q, 0, 0.18), e = q > 0.85 ? 1 : 0; folk(lerp(x0, x1 + (a - 0.5) * 60 * e, m), lerp(y0, y1 + (c - 0.5) * 16 + e * c * 14, m), 1, lerp(4.4, 3.2, q)); } one(70, 218, JOHN, 8, 1, now); for (const [x, y] of [[36, 204], [104, 206]]) one(x, y, LAMP, 5.4, 1, now); say(104, 206, Math.PI - 0.5, now, LAMP, 1, 18, 9, 0.4);
    },
    given({ s, now }) {
      // 空碗举着；光从天上落下来，才有得接
      const k = ramp(s, 1, 5.6); sky(0.9); far(170, 0.8); ground(176, '#1a2442'); haze(200, 0, 330, 160, 0.6 + 0.6 * k); for (let n = 0; n < 30; n++) { const [a, c, d] = RND[n + 180], q = (now * 0.2 + c) % 1, al = Math.min(1, k * 2.4) * Math.sin(Math.PI * q); for (let m = 0; m < 3; m++) { ell(200 + (a - 0.5) * lerp(120, 40, q) + Math.sin(q * 5 + n) * 4, lerp(-60, 206, q) - m * 6, 2 - m * 0.4, 3 - m * 0.4); fill(`rgba(${n % 2 ? HOLY : GOLD},${al * (0.95 - m * 0.3)})`); } } bowl(200, 246, 2.3, k); one(118, 226, JOHN, 8.6, 1, now); for (const [x, y] of [[282, 232], [310, 246], [306, 218]]) one(x, y, LAMP, 5.4, 1, now); say(118, 226, -0.1, now, JOHN, 1, 28, 14, 0.45);
    },
    wedding({ s, now }) {
      // 夜里迎亲：新郎领着提灯的人来到新娘家门口；新郎的朋友站在旁边，听见他的声音就高兴
      const k = ramp(s, 0.2, 4.4), w = ramp(s, 4, 6.8); sky(1); hills(136, L, R, 0.8); ground(150, '#17203c'); house(324, 210, 1.5, now, { stair: 0 }); house(-60, 180, 0.9, now, { stair: 0, lit: 0.4 }); haze(324, 200, 160, 90, 0.9); shape([[262, 142], [292, 156, 324, 144], [356, 156, 386, 142]]); ink(LEAF, 1, 3); for (let n = 0; n < 12; n++) { ell(266 + n * 10.6, 148 + Math.sin(n * 1.1) * 3, 2, 4.6, n % 2 ? 0.7 : -0.7); fill('#5f8a74'); } one(324, 200, BRIDE, 7.4, 1, now); const Q = curve([-20, 260], [80, 226], [170, 262], [276, 224]); road(Q, 28, 26, 0.7); [0, 0.1, 0.18, 0.26, 0.34, 0.42].forEach((d, n) => { const [x, y] = Q(Math.max(0, k - d)); if (n) { folk(x, y - 6 + (n % 2) * 9, 1, 4.6); lamp(x + 10, y - 14 + (n % 2) * 9, now + n, 1, 0.55); } else { haze(x, y, 60, 36, 0.8); one(x + 18 * w, y - 6, GROOM, 8, 1, now); if (k > 0.5) say(x, y - 6, -2.4, now, GROOM, 1, 60, 14, 0.4); } }); const jy = 178 - Math.abs(Math.sin(now * 3)) * 5 * w; haze(190, jy, 70 * w + 1, 50 * w + 1, 1.2 * w, JOHN); one(190, jy, JOHN, lerp(6.6, 8.8, w), 1, now); rings(190, jy, w, JOHN, 2, 14, now);
    },
    wane({ s, now }) {
      // 天要亮了：灯越来越小，日头越来越大
      const k = ramp(s, 0.4, 7.4); sky(1 - 0.8 * k); K.dawn(k); const y = lerp(168, 92, k); haze(268, y, 330 * k + 60, 220 * k + 40, 1.3); glow(268, y, 0.25 + 0.75 * k, now, 190); hills(170, L, R, 1); ground(176, '#1c2542'); tufts(190, 80, now, 60); light(268, y, lerp(7, 24, k), GOLD, 1); if (k < 0.3) { hills(170, L, R, 0.9); } at(96, 232, 0, () => { shape([[-30, 26], [-32, 8, -20, 0], [-4, -6, 14, -2], [30, 4, 32, 26]]); g.closePath(); fill('#333c58'); ink(STONE, 0.9, 1.4); shape([[-18, 20], [-10, 10, -14, 4]]); ink(STONE, 0.4, 1); shape([[6, 24], [14, 14, 10, 4]]); ink(STONE, 0.4, 1); lamp(0, -7, now, lerp(1, 0.16, k), lerp(1.8, 1.1, k)); }); one(96, 198, JOHN, lerp(10, 4.4, k), 1, now); rings(96, 198, 1 - k, JOHN, 2, 17, now);
    },
    over({ s, now }) {
      // 从天上来的，高过所有的山；从地上来的，说着地上的话
      const k = ramp(s, 0.6, 6.2), y = lerp(-24, 70, k); sky(1); haze(200, y, 420, 150, 1.2); glow(200, y, 0.8, now, 180); jesus(200, y, now, 13, 1, 3); for (const [yy, m] of [[178, 0], [200, 80]]) { hills(yy, L - 200 + m, R + 200 + m, 0.9); g.fillStyle = '#141e3a'; g.fillRect(L, yy - 0.5, R - L, 60); } ground(212, '#182140'); village(70, 224, 0.42, 0.6, now); village(338, 224, 0.42, 0.6, now, 2); crowd(44, 16, (n, [a, c, d]) => { const x = 20 + n * 24, yy = 238 + c * 26, e = n % 2 ? 0.1 : Math.PI + 0.1; folk(x, yy, 0.95, 4 + d); if (n % 3 === 0) say(x, yy, e, now + c * 5, LAMP, 0.8, 13, 6, 0.6); });
    },
    seal({ s, now }) {
      // 见证写成一卷，系上绳，压一团泥，盖上印：我认定这是真的
      const k = ramp(s, 1.4, 3.4), up = ramp(s, 3.8, 5.4); g.fillStyle = '#171f3a'; g.fillRect(L, -400, R - L, 1100); g.fillStyle = '#3a2c26'; g.fillRect(L, 176, R - L, 400); seg(L, 176, R, 176, WOOD, 1, 2.2); for (let n = 1; n < 8; n++) seg(L, 176 + n * 14, R, 176 + n * 14, WOOD, 0.22, 0.8); lamp(52, 192, now, 1, 1.5); jesus(330, 70, now, 9, 1, 2); say(330, 70, 2.5, now, GOLD, 1, 100, 18, 0.35); haze(200, 214, 180, 70, 0.5 + 0.6 * up); at(200, 220, 0, () => { g.beginPath(); g.roundRect(-120, -20, 240, 40, 18); fill('#cbb98f'); ink('255,240,204', 1, 1.6); for (const d of [-10, 2, 12]) seg(-112, d, 112, d, '120,90,56', 0.3, 0.9); for (const e of [-120, 120]) { ell(e * 0.985, 0, 7, 19); fill('#e4d3a4'); ink('120,90,56', 1, 1.2); ell(e * 0.985, 0, 3.4, 10); ink('120,90,56', 1, 1); } for (const e of [-5, 3]) seg(e, -21, e, 21, '150,70,56', 1, 3); for (const e of [-76, 76]) { shape([[e - 12, 1], [e - 11, -11, e, -10], [e + 12, -10, e + 12, 1], [e + 10, 11, e - 1, 10], [e - 12, 10, e - 12, 1]]); g.closePath(); fill('#7d5440'); ink('236,190,150', 0.9, 1.3); g.beginPath(); g.rect(e - 6, -5, 12, 10); ink('255,226,158', 0.7, 1); } shape([[-24, -1], [-25, -19, -8, -18], [4, -22, 16, -17], [27, -10, 24, 3], [20, 19, 2, 17], [-20, 20, -24, -1]]); g.closePath(); fill('#8a5a40'); ink('236,190,150', 1, 1.6); if (up > 0) fade(up, () => { g.beginPath(); g.rect(-15, -12, 30, 23); fill('#5e382a'); ink('255,226,158', 1, 1.4); for (const [e, h] of [[-8, 9], [0, 12], [8, 9]]) { seg(e, 9, e, 9 - h * 1.4, '255,226,158', 1, 1.4); for (let m = 0; m < 3; m++) for (const f of [-1, 1]) seg(e, 4 - m * 4, e + f * 3, 1 - m * 4, '255,226,158', 0.9, 1); } }); }); const y = lerp(120, 198, k) - up * 74; at(200 + up * 54, y, up * 0.3, () => { box(-15, -8, 30, 15, '#6f7a98', '240,245,255', 1, 1.5); shape([[-9, -8], [-8, -22, 0, -23], [8, -22, 9, -8]]); g.closePath(); fill('#8894b4'); ink('240,245,255', 1, 1.5); ell(0, -15, 2.4, 2.4); fill('#171f3a'); shape([[0, -15], [14, -20, 16, -4], [18, 4, 24, 2]]); ink('226,176,120', 1, 1.5); }); one(200 + up * 54, y - 28, LAMP, 7, 1, now);
    },
    pour({ s, now }) {
      // 没有限量：小小的量器早就满了，光还一直倾下来，漫过整个山谷
      const k = ramp(s, 0.4, 6.6), Y = lerp(268, 196, k); sky(0.95); haze(200, -10, 360, 170, 1.1); hills(166, L, R, 0.9); ground(172, '#1a2442'); village(62, 188, 0.4, 0.6, now); village(346, 190, 0.42, 0.6, now, 3); for (let n = 0; n < 90; n++) { const [a, c, d] = RND[n + 100], q = (now * (0.3 + d * 0.15) + c) % 1, al = Math.min(1, k * 3) * Math.sin(Math.PI * Math.min(1, q * 1.1)), x = 200 + (a - 0.5) * lerp(330, 90, q), y = lerp(-60, 226, q * q); if (al > 0.02) { seg(x, y, x + (a - 0.5) * 12, y - 9 - q * 16, n % 3 ? GOLD : HOLY, al * 0.8, 1.6 + d); ell(x, y, 1.6 + d, 2.4 + d); fill(`rgba(${HOLY},${al})`); } } g.save(); g.globalAlpha = 0.62; for (let n = 0; n < 4; n++) { const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, Y + n * 13 + Math.sin(x * 0.03 + now * 1.3 + n * 1.6) * 3 - Math.exp(-(((x - 200) / 60) ** 2)) * 8 * k]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(`rgba(${n % 2 ? '214,160,80' : GOLD},0.42)`); path(pts); ink(HOLY, 0.9, 1.4); } g.restore(); bowl(200, 250, 1.7, 1); for (const [x, y] of [[96, 232], [128, 246], [278, 246], [312, 232], [40, 250], [366, 250]]) { haze(x, y, 34 * k, 22 * k, k); folk(x, y - 3 * k, 1, 5); }
    },
    hands({ s, now }) {
      // 天上的星、海、山、田、城，都一样一样聚到他这里
      const k = ramp(s, 0.4, 6.2); sky(1); haze(200, 0, 330, 150, 1); haze(200, 150, 200 * k + 60, 130 * k + 40, 1.1); const items = [[() => moon(0, 0, 1), 0.6], [() => village(0, 20, 0.34, 0.9, now), 1], [() => { hills(12, -70, 70, 1); }, 0.8], [() => { for (let n = -2; n < 3; n++) plant('wheat', n * 13, 14, 0.9, now, n); }, 1], [() => { fish(0, 0, 0.7, now); for (const d of [14, 20]) seg(-34, d, 34, d, LAMP, 0.7, 1); }, 1], [() => olive(0, 24, 1, now), 1], [() => { for (const [a, c] of [[-14, 0], [0, -8], [13, 2], [2, 10]]) folk(a, c, 1, 4); }, 1], [() => { sheep(-8, 14, 0.7, 0); sheep(16, 18, 0.6, 0); }, 1]]; items.forEach(([f, z], n) => { const t = Math.PI * (0.02 + n * 0.25) + 0.4, q = ramp(s, 0.3 + n * 0.35, 3.4 + n * 0.35), r = lerp(230, 112, q), x = 200 + Math.cos(t) * r * 1.12, y = 152 + Math.sin(t) * r * 0.76; haze(x, y, 46 * q, 36 * q, 0.8 * q); at(x, y, 0, () => { g.scale(z, z); f(); }); }); glow(200, 152, 0.45, now, 100); jesus(200, 152, now, 12, 1, 2);
    },
    live({ s, now }) {
      // 夜过去，天又亮，树枯了又绿；他们里面那点光一直没有灭
      const T = cl(s / 6.6) * 2, d = 0.5 - 0.5 * Math.cos(T * TAU), e = cl(T / 2); sky(1 - d * 0.8); K.dawn(d * 0.9); far(158, 0.9); ground(164, '#1c2844'); fade(1, () => { bent(92, 214, 1.1, 0.04, now, 2); }); shape([[180, 164], [160, 210, 214, 236], [250, 262, 226, 320], [330, 320], [340, 250, 286, 226], [236, 200, 232, 164]]); g.closePath(); fill('#24508a'); ink(LAMP, 0.95, 1.4); for (let n = 0; n < 9; n++) { const q = (now * 0.12 + n / 9) % 1, y = 170 + q * 110; seg(lerp(198, 256, q), y, lerp(222, 286, q), y, LAMP, 0.6 * Math.sin(Math.PI * q), 1.2); } jesus(208, 140, now, 9, 1, 2); [[122, 232], [150, 252], [170, 224], [300, 214], [326, 238], [352, 218], [310, 260], [60, 250]].forEach(([x, y], n) => { const q = ramp(s, 0.2 + n * 0.3, 1.4 + n * 0.3); haze(x, y, 44 * q, 30 * q, 1.1 * q); folk(x, y, 1 - q, 5.4); light(x, y, 6.2, GOLD, q); }); for (let n = 0; n < 12; n++) plant('flower', 20 + n * 32, 262 + (n % 3) * 6, e * 0.8, now, n);
    },
    anger({ s, now }) {
      // 他背过身走开；头上的乌云没有散，一直跟着他
      const k = ramp(s, 0.4, 5.6), x = lerp(130, 296, k); sky(0.7); haze(60, 170, 200, 120, 1.2); far(168, 0.8); ground(174, '#151d38'); tufts(190, 70, now, 40, '130,130,140'); jesus(60, 200, now, 9.4, 1, 3); say(60, 200, 0, now, GOLD, 1 - k * 0.4, 60, 16, 0.4); prints((q) => [lerp(120, x - 12, q), 236], 1, LAMP, 1, 0.09); for (const [dx, dy, r] of [[-54, 8, 32], [52, 10, 34], [-22, -10, 38], [24, -14, 38], [0, 12, 40]]) { ell(x + dx, 104 + dy, r, r * 0.6); fill('#0a0d18'); ink('206,100,84', 0.75, 1.4); } ell(x, 112, 66, 22); fill('#0a0d18'); haze(x, 130, 100, 46, 0.7, '200,70,56'); for (let n = 0; n < 26; n++) { const [a, c] = RND[n + 40], q = (now * (0.7 + c * 0.3) + a) % 1, u = x + (RND[n][1] - 0.5) * 120; seg(u, 128 + q * 104, u - 4, 138 + q * 104, '150,166,206', 0.6 * Math.sin(Math.PI * q), 1.1); } ell(x, 236, 74, 15); fill('rgba(4,6,14,0.6)'); folk(x, 224, 0.66, 6.4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
