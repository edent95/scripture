// 《约伯记》第 13 章的画面：约伯叫朋友闭嘴，要当面向上帝申辩。画他自己举的比方：炉灰做的格言、泥土的防线、被风吹的叶子、虫蛀的衣服。
// 约伯 = 金；三个朋友 = 橙、青、淡紫；上帝 = 上面来的暖白光。job-14 到 job-18 共用的几样（大石头、风、布衣、土墙、木头……）在这里导出。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ASH, FRIENDS, HOLY, RED, jobProps } from './job-kit.js';

export const CLAY = '#5b4334', CLINE = '226,182,140', WOOD = '#4a3a26', DRY = '214,178,112', LEAF = '150,206,186', STONE = '#2a3553';
export const RN = (() => { const r = seeded(1319); return Array.from({ length: 1200 }, () => [r(), r(), r(), r()]); })();
export const wrap = (a, m) => ((a % m) + m) % m;
/** 每一行 [正文里的几个字, 布景, 秒, 这一刻的参数] */
export const reel = (rows) => rows.map(([at, set, dur, p = {}]) => ({ at, set, dur, p }));
export const blank = (beats) => Object.fromEntries(beats.map((b) => [b.set, {}]));

export function jobMore(K) {
  const { g, at, ell, fill, ink, path, seg, light, sky, hills } = K, J = jobProps(K);
  const poly = (pts, f, c, a = 1, w = 1.2) => { path(pts); g.closePath(); if (f) fill(f); if (c) ink(c, a, w); };
  const box = (x, y, w, h, f, c, a = 1, lw = 1.1) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], f, c, a, lw);
  /** 夜里的平地 */
  const night = (clear = 0.8, y = 214, hill = 0.6) => { sky(clear); if (hill) hills(y, L, R, hill); J.ground(y); };
  /** 粗石头：底边中点 (x, y)，有棱角，带排线 */
  const rock = (x, y, w, h, n = 0, a = 1, f = STONE, c = PALE) => J.dim(a, () => {
    const q = (m) => RN[(n * 11 + m) % 400][0] - 0.5, P = [[-0.5, 0], [-0.52 + q(1) * 0.06, -0.42 + q(2) * 0.2], [-0.3 + q(3) * 0.12, -0.86 + q(4) * 0.14], [0.02 + q(5) * 0.2, -1], [0.33 + q(6) * 0.1, -0.8 + q(7) * 0.16], [0.52 + q(8) * 0.06, -0.36 + q(9) * 0.2], [0.48, 0]].map(([u, v]) => [x + u * w, y + v * h]);
    poly(P, f, c, 0.95, 1.3); g.save(); path(P); g.closePath(); g.clip();
    for (let m = 0; m < 16; m++) seg(x + w * (0.04 + m * 0.045), y - h, x + w * (-0.16 + m * 0.055), y + 2, c, 0.13 + m * 0.012, 0.6);
    path([P[2], [x - w * 0.12, y - h * 0.5], [x - w * 0.2, y]]); ink(c, 0.45, 0.8); path([P[4], [x + w * 0.12, y - h * 0.56], [x - w * 0.12, y - h * 0.5]]); ink(c, 0.45, 0.8); g.restore();
  });
  /** 横着刮的风：a 浓淡，y0 到 y1 */
  const gust = (a, y0, y1, now, c = PALE, v = 150) => { if (a <= 0.01) return; for (let n = 0; n < 34; n++) { const [u, w, q, t] = RN[n + 40], x = wrap(u * 1400 + now * v * (0.7 + w * 0.6), 1400) - 520, y = lerp(y0, y1, q), len = 50 + t * 90, P = []; for (let m = 0; m <= 10; m++) P.push([x + (m / 10) * len, y + Math.sin(m * 0.5 + n + now) * 3]); path(P); ink(c, a * (0.2 + 0.4 * w), 0.6 + w * 0.8); } };
  /** 一截木头，带木纹 */
  const beam = (x, y, w, h, n = 0) => { box(x, y, w, h, WOOD, CLINE, 0.95, 1.3); for (let m = 1; m < 5; m++) { const P = []; for (let k = 0; k <= 12; k++) P.push([x + 2 + (k / 12) * (w - 4), y + (h * m) / 5 + Math.sin(k * 0.8 + m * 2 + n) * h * 0.035]); path(P); ink(CLINE, 0.34, 0.6); } };
  /** 泥砖墙，左上 (x, y)。miss(列, 行) 返回 true 就不画那一块 */
  const bricks = (x, y, w, h, bw = 24, bh = 11, a = 0.8, miss) => { for (let r = 0; r * bh < h - 1; r++) for (let c = -1; c * bw < w; c++) { const x0 = Math.max(x, x + c * bw + (r % 2) * bw * 0.5), x1 = Math.min(x + w, x + (c + 1) * bw + (r % 2) * bw * 0.5); if (x1 - x0 < 2 || miss?.(c, r)) continue; box(x0, y + r * bh, x1 - x0, bh, (c * 7 + r * 5) % 3 ? CLAY : '#513b2f', CLINE, a * 0.55, 0.7); } };
  /** 一条一头远一头近的路：从 (x0, y0) 到 (x1, y1)，w0、w1 是半宽，k 走到哪 */
  const way = (P, w0, w1, k = 1, c = GOLD, a = 0.8) => { const n = Math.max(2, Math.round(cl(k) * P.length)), Q = P.slice(0, n), l = [], r = []; Q.forEach(([x, y], m) => { const w = lerp(w0, w1, m / (P.length - 1)); l.push([x - w, y]); r.push([x + w, y]); }); path([...l, ...r.reverse()]); g.closePath(); fill(`rgba(${c},${0.2 * a})`); path(l); ink(c, a, 1.2); path(r); ink(c, a, 1.2); };
  /** 挂在横杆上的长衣：杆中点 (x, y)，高 h；holes = [[u, v, r]…] 是虫洞 */
  const robe = (x, y, h, now, holes = [], a = 1, f = '#3b4a78') => J.dim(a, () => {
    const w = h * 0.42, sw = Math.sin(now * 0.9) * 2.4, half = (v) => (v < 0.34 ? lerp(w * 1.22, w * 1.16, v / 0.34) : lerp(w * 0.56, w * 0.78, (v - 0.34) / 0.66));
    const l = [[x - w * 0.3, y + 2], [x - half(0), y + 9], [x - half(0.34) - 3, y + h * 0.34], [x - half(0.35), y + h * 0.35], [x - half(1) + sw, y + h]], r = [[x + half(1) + sw, y + h], [x + half(0.35), y + h * 0.35], [x + half(0.34) + 3, y + h * 0.34], [x + half(0), y + 9], [x + w * 0.3, y + 2]];
    g.beginPath(); [...l, ...r].forEach(([u, v], n) => (n ? g.lineTo(u, v) : g.moveTo(u, v))); g.closePath(); for (const [u, v, q] of holes) if (q > 0.2) { const X = x + u * half(v) * 0.9 + sw * v, Y = y + v * h; g.moveTo(X + q, Y); for (let m = 1; m <= 9; m++) { const t = -(m / 9) * TAU, z = q * (0.8 + 0.34 * Math.sin(m * 2.3 + u * 9)); g.lineTo(X + Math.cos(t) * z, Y + Math.sin(t) * z); } g.closePath(); }
    g.fillStyle = f; g.fill('evenodd'); ink(GOLD, 0.95, 1.2);
    g.save(); g.beginPath(); [...l, ...r].forEach(([u, v], n) => (n ? g.lineTo(u, v) : g.moveTo(u, v))); g.closePath(); g.clip(); for (let n = -4; n <= 4; n++) { path([[x + n * w * 0.12, y + 6], [x + n * w * 0.14, y + h * 0.4], [x + n * w * 0.18 + sw, y + h]]); ink(PALE, 0.26, 0.7); } for (const v of [0.9, 0.94]) seg(x - w, y + h * v, x + w, y + h * v, GOLD, 0.6, 1.2); g.restore();
    seg(x - w * 1.7, y + 2, x + w * 1.7, y + 2, CLINE, 0.95, 3);
  });
  /** 剖开的大陶罐，底 (x, y)，高 h；water 装到几成 */
  const open = (x, y, h, water, now, f = '#1a2747') => { const O = [[0.2, 0], [0.38, 0.16], [0.46, 0.42], [0.42, 0.66], [0.24, 0.84], [0.22, 0.92], [0.28, 1]], side = (k) => [...O.map(([w, v]) => [x - w * h * k, y - v * h * (k < 1 ? 0.96 : 1) - (k < 1 ? 3 : 0)]), ...O.map(([w, v]) => [x + w * h * k, y - v * h * (k < 1 ? 0.96 : 1) - (k < 1 ? 3 : 0)]).reverse()]; poly(side(1), CLAY, CLINE, 0.95, 1.3); poly(side(0.88), f); g.save(); path(side(0.88)); g.closePath(); g.clip(); if (water > 0.01) { const top = y - h * 0.94 * water, P = []; for (let u = -h * 0.5; u <= h * 0.5; u += 4) P.push([x + u, top + Math.sin(u * 0.2 + now * 2) * 0.9]); path(P); g.lineTo(x + h * 0.5, y + 4); g.lineTo(x - h * 0.5, y + 4); g.closePath(); fill('rgba(74,120,178,0.95)'); path(P); ink(LAMP, 0.95, 1.2); for (let n = 1; n < 5; n++) { path(P.map(([u, v]) => [u, v + n * 8])); ink(LAMP, 0.22, 0.6); } } g.restore(); path(side(0.88)); g.closePath(); ink(CLINE, 0.6, 0.8); };
  /** 一汪火：底 (x, y)，高 h */
  const flame = (x, y, h, now, a = 1, c = GOLD, halo = 1) => { if (h <= 0.5 || a <= 0.01) return; J.glow(x, y - h * 0.5, h * 2.6, h * 2.4, c, 0.5 * a * halo); for (const [k, f] of [[1, '244,150,80'], [0.62, '255,226,158']]) { const H = h * k, q = Math.sin(now * 6 + x) * h * 0.09; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - H * 0.46, y - H * 0.2, x - H * 0.2 + q * 0.3, y - H * 0.6, x + q, y - H); g.bezierCurveTo(x + H * 0.24 + q * 0.3, y - H * 0.55, x + H * 0.44, y - H * 0.18, x, y); fill(`rgba(${f},${0.9 * a})`); } };
  /** 两边铺满的云，把上面的光遮住；k 合拢了多少 */
  const cover = (k) => { K.clouds(cl(k * 1.4), lerp(210, 0, cl(k))); };
  return { ...J, hills, poly, box, night, rock, gust, beam, bricks, way, robe, open, flame, cover, light };
}

export const BEATS = reel([
  ['这一切我的眼睛都见过', 'heap', 5, { who: 1 }],
  ['你们知道的，我也知道', 'level', 6],
  ['可是我要对全能者说话', 'turn', 6],
  ['是拿谎话来涂抹的人', 'plaster', 7],
  ['个个都是没用的医生', 'doctors', 6],
  ['但愿你们完全不出声', 'hush', 6],
  ['你们要替上帝说不公道的话吗', 'thumb', 6],
  ['他要是把你们查个透', 'search', 6],
  ['他的威严难道不叫你们惊恐吗', 'awe', 6],
  ['是炉灰一样的格言', 'ashes', 7],
  ['是泥土做的防线', 'clay', 7],
  ['把自己的命放在手掌里', 'palm', 6],
  ['就算他要杀我', 'paths', 7],
  ['到不了他面前', 'gulf', 6],
  ['我已经把案子摆好了', 'case', 7],
  ['只求你不要对我做两件事', 'slab', 6],
  ['然后你传唤我', 'reply', 7],
  ['我的罪孽和罪过有多少', 'count', 7],
  ['你为什么藏起脸来', 'hide', 6],
  ['一片被风吹走的叶子', 'leaf', 6],
  ['干枯的碎秸', 'chaff', 6],
  ['又要我承受年轻时的罪孽', 'youth', 7],
  ['你把我的脚夹进木枷', 'stocks', 7],
  ['像虫蛀了的衣服', 'moth', 7],
]);
const START = blank(BEATS);

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, ring, light, sky, shout } = K, M = jobMore(K);
  const { night, rock, gust, beam, bricks, way, robe, open, flame, cover, poly, box, glow, dim, heap, soul, circle, above, scale, bez, along } = M;
  return {
    heap({ now, s, B }) { sky(0.8); circle(now, { ...B.p, talk: ramp(s, 0, 1.5) }); },
    level({ now, s }) { // 四只剖开的罐子，水一样高
      night(0.8, 216); const lv = [1, 1, 1, ramp(s, 0.4, 3.6)].map((k) => k * 0.62);
      [62, 142, 222, 314].forEach((x, n) => { open(x, 226, 92, lv[n], now); soul(x, 112, n === 3 ? 5.4 : 4.6, n === 3 ? GOLD : FRIENDS[n], now); });
      const a = ramp(s, 3.2, 4.6); for (let x = 20; x < 360; x += 12) seg(x, 226 - 92 * 0.94 * 0.62, x + 6, 226 - 92 * 0.94 * 0.62, GOLD, 0.95 * a, 1.6);
      if (s < 3.7) for (const e of [-1.5, 1.5]) seg(314 + e, 128, 314 + e, 220 - 80 * lv[3], LAMP, 0.8 * cl((3.7 - s) * 4), 1.6);
    },
    turn({ now, s }) { // 他从朋友那边转开，声音往上去
      sky(1); const k = ramp(s, 0.3, 3.2); above(k, 200, 214); circle(now, { near: 1 - k, who: 0 });
      for (let n = 0; n < 9; n++) { const t = wrap(now * 0.16 + n / 9, 1), y = lerp(166, 20, t); ell(200 + Math.sin(t * 7 + n) * 5, y, 2.2, 2.2); fill(`rgba(255,226,158,${k * Math.sin(Math.PI * t)})`); }
    },
    plaster({ now, s }) { // 墙上的裂缝透出光来，三个朋友拿泥把它抹平
      sky(0.7); M.ground(230); bricks(L, 44, R - L, 186, 34, 15.5, 0.9); seg(L, 44, R, 44, CLINE, 0.9, 1.6);
      const C = [[196, 48], [186, 76], [208, 98], [190, 124], [212, 150], [198, 178], [214, 206], [206, 229]]; glow(200, 140, 90, 110, GOLD, 0.7); path(C); ink(GOLD, 0.5, 9); path(C); ink('255,236,180', 1, 3.6); path([[208, 98], [232, 84], [240, 66]]); ink('255,236,180', 1, 2.4); path([[212, 150], [240, 160], [252, 178]]); ink('255,236,180', 1, 2.2);
      [[72, 118, 0], [118, 164, 1.4], [164, 218, 2.8]].forEach(([y0, y1, t0], n) => { const k = ramp(s, 0.4 + t0, 2.2 + t0), e = n % 2 ? -1 : 1, x0 = e > 0 ? 112 : 292, x1 = lerp(x0, e > 0 ? 292 : 112, k); if (k <= 0) { return; }
        const P = [], Q = []; for (let m = 0; m <= 18; m++) { const x = lerp(x0, x1, m / 18); P.push([x, y0 + Math.sin(m * 1.1 + n) * 4]); Q.push([x, y1 + Math.sin(m * 0.9 + n * 2) * 4]); } poly([...P, ...Q.reverse()], '#8a6d57', CLINE, 0.9, 1.1);
        g.save(); path([...P, ...Q]); g.closePath(); g.clip(); for (let m = 0; m < 9; m++) { const y = lerp(y0, y1, m / 9), l = []; for (let q = 0; q <= 12; q++) l.push([lerp(x0, x1, q / 12), y + Math.sin(q * 0.8 + m) * 1.6]); path(l); ink('250,220,186', 0.3, 0.7); } g.restore();
        soul(x1 + e * 14, (y0 + y1) / 2, 5, FRIENDS[n], now); });
    },
    doctors({ now, s }) { // 三只药罐倒过来，什么也没有
      night(0.7, 214); const k = ramp(s, 0.3, 2.6);
      [[96, 98], [200, 66], [304, 98]].forEach(([x, y], n) => { const e = n === 0 ? 1 : n === 2 ? -1 : 1; soul(x - e * 34, y - 24, 4.6, FRIENDS[n], now); at(x, y, e * k * 2.1, () => { K.jar(0, 26, 52, 1); ell(0, -26, 8.4, 2.6); fill('#050914'); ink(GOLD, 0.9, 1); });
        for (let m = 0; m < 5; m++) { const t = wrap(now * 0.35 + RN[n * 7 + m][0], 1), q = k * cl((s - 2) * 0.8) * (1 - t); ell(x + e * 24 + (RN[m + n * 5][1] - 0.5) * 12, y + 18 + t * 60, 0.9, 0.9); fill(`rgba(${ASH},${q})`); } });
      ell(200, 211, 58, 9); fill('#1c2744'); ink(CLINE, 0.9, 1.2); soul(200, 194, 5.6, GOLD, now, { a: lerp(0.9, 0.42, ramp(s, 2, 5)) }); ring(200, 194, 11, RED, 0.55 + 0.2 * Math.sin(now * 2), 1.1);
    },
    hush({ now, s }) { // 朋友那边的声音收回去，只剩约伯
      sky(0.8); M.ground(216); const q = 1 - ramp(s, 0.6, 3.4); heap(284, 180, 92, 36);
      FRIENDS.forEach((c, n) => { const x = 58 + n * 46, y = 190 + (n % 2) * 14; light(x, y, 6.4, c, lerp(0.7, 1, q)); for (let m = 0; m < 3; m++) ring(x, y, (12 + m * 13 + Math.sin(now * 3 + m) * 2) * lerp(0.4, 1, q), c, 0.75 * q * (1 - m * 0.25), 1.2); });
      light(284, 168, 7.4, GOLD, 1); shout(284, 168, ramp(s, 3, 4.6), 90);
    },
    thumb({ now, s }) { // 天平本来是平的，有人偷偷往一边添石头
      night(0.75, 214); const k = [0.6, 1.9, 3.2].map((t) => ramp(s, t, t + 1)), P = scale(200, 62, 122, 0.05 + (k[0] + k[1] + k[2]) * 0.12);
      rock(P[0][0], P[0][1] + 2, 30, 22, 3, 1, '#3a466c'); rock(P[1][0] - 4, P[1][1] + 2, 26, 19, 5, 1, '#3a466c');
      k.forEach((q, n) => { const x = lerp(352 + n * 8, P[1][0] - 10 + n * 11, q), y = lerp(96 - n * 24, P[1][1] - 14 - (n % 2) * 7, q); if (q > 0) { rock(x, y + 5, 13, 11, 12 + n, 1, '#6a3630', RED); } soul(lerp(352 + n * 6, 356 - n * 3, q), lerp(92 - n * 24, 96 + n * 30, q), 4.4, FRIENDS[n], now); });
    },
    search({ now, s }) { // 上面的光照透盖着的罐子，里面藏的都看得见
      const k = ramp(s, 0.8, 3.2); sky(0.7); above(0.4 + k * 0.6, 200, 222); M.ground(220);
      [96, 200, 304].forEach((x, n) => { const h = [92, 108, 88][n], y = 224; K.jar(x, y, h, 1); at(x, y - h, 0, () => { poly([[-h * 0.2, 0], [h * 0.2, 0], [h * 0.14, -7], [-h * 0.14, -7]], CLAY, CLINE); ell(0, -10, 4, 3.4); fill(CLAY); ink(CLINE, 0.9, 1); });
        dim(k, () => { g.save(); ell(x, y - h * 0.4, h * 0.27, h * 0.33); g.clip(); glow(x, y - h * 0.4, h * 0.4, h * 0.45, HOLY, 0.7); for (let m = 0; m < 9; m++) rock(x + ((m % 3) - 1) * 14 + (RN[m][0] - 0.5) * 5, y - 13 - Math.floor(m / 3) * 12, 16, 13, m + n * 3, 1, '#7a382f', RED); g.restore(); });
        soul(x + (n - 1) * 8 + 40, 212, 4.2, FRIENDS[n], now); });
    },
    awe({ now, s }) { // 整片天的光压下来，三个朋友退到最边上，变得很小
      sky(0.6); const k = ramp(s, 0.2, 3.4); for (let n = 0; n < 23; n++) { const t = lerp(0.12, 0.88, n / 22) * Math.PI; seg(230 + Math.cos(t) * 40, -40 + Math.sin(t) * 40, 230 + Math.cos(t) * 520, -40 + Math.sin(t) * lerp(60, 520, k), HOLY, 0.2 * k * (n % 2 ? 1 : 0.6), n % 2 ? 7 : 3); } glow(230, -30, 420, 270 * k, HOLY, 0.95 * k); M.hills(222, L, R, 0.7); M.ground(220);
      FRIENDS.forEach((c, n) => { const x = lerp(170 + n * 34, 62 + n * 17, k) + Math.sin(now * 13 + n * 2) * 0.7 * k; soul(x, lerp(204, 215, k), lerp(5.4, 2.8, k), c, now); });
    },
    ashes({ now, s }) { // 炉子边三块压成形的炉灰，一阵风就散了
      night(0.75, 212); poly([[42, 214], [50, 150], [66, 134], [110, 134], [126, 150], [134, 214]], CLAY, CLINE, 0.95, 1.4); for (let n = 1; n < 6; n++) seg(46 + n * 0.6, 214 - n * 13, 130 - n * 0.6, 214 - n * 13, CLINE, 0.28, 0.7); poly([[72, 214], [74, 186], [102, 186], [104, 214]], '#080c18', CLINE, 0.9); ell(88, 134, 22, 5); fill('#080c18'); ink(CLINE, 0.9, 1); // 泥做的炉子
      for (let n = 0; n < 20; n++) { ell(76 + n * 1.5 + (n % 3), 212 - (n % 4) * 1.4, 1.5, 1); fill(`rgba(${ASH},0.8)`); }
      [0, 1, 2].forEach((n) => { const k = ramp(s, 1.6 + n * 1.1, 4.1 + n * 1.1) * [1, 0.74, 0.5][n], y = 204 - (2 - n) * 36, W = 11, H = 5; for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) { const [u, v, w] = RN[(n * 57 + r * 11 + c) % 400], q = ease(cl(k * 2.2 - (W - c) / W)), x = 178 + c * 12 + q * (60 + u * 210), yy = y - 26 + r * 6.4 - q * (v - 0.3) * 60 + q * q * 20, z = lerp(12.4, 2 + w * 2, q); g.beginPath(); g.rect(x, yy, z, lerp(6.8, 2, q)); fill(`rgba(${lerp(118, 150, w) | 0},${lerp(118, 150, w) | 0},${lerp(134, 166, w) | 0},${1 - 0.55 * q})`); } if (k < 0.12) { box(178, y - 26, 132, 32, null, LAMP, 0.7 * (1 - k * 8), 1.1); for (let m = 0; m < 3; m++) seg(188, y - 18 + m * 8, 300 - m * 14, y - 18 + m * 8, LAMP, 0.55 * (1 - k * 8), 1); } });
      gust(ramp(s, 1, 2.2) * 0.8, 96, 206, now); 
    },
    clay({ now, s }) { // 泥土垒的防线自己垮下来
      night(0.75, 216); const fell = (c, r) => { const [u] = RN[(c + 20) * 7 + r], mid = 1 - Math.min(1, Math.abs((c + 0.5) * 26 - 640 + 0) / 100); return cl(mid * 1.5 - r * 0.11 + u * 0.2 - 0.06); };
      const X = L, Y = 118; bricks(X, Y, R - X, 98, 26, 14, 1, (c, r) => fell(c, r) > 0.18 && ramp(s, 0.6 + r * 0.42, 1.4 + r * 0.42) > 0.02);
      for (let r = 0; r < 7; r++) for (let c = 15; c < 33; c++) { if (fell(c, r) <= 0.18) continue; const t = Math.max(0, s - 0.6 - r * 0.42), [u, v, w] = RN[c * 7 + r], x0 = X + c * 26 + (r % 2) * 13, y0 = Y + r * 14, y1 = 226 - w * 22 * (1 - Math.min(1, Math.abs(x0 - 230) / 130)), y = Math.min(y1, y0 + t * t * 60), k = cl((y - y0) / Math.max(1, y1 - y0)); if (t <= 0) continue; at(x0 + 13 + (u - 0.5) * 70 * k, y, (v - 0.5) * 3 * k, () => box(-12, -6, lerp(25, 12 + u * 8, k), lerp(13, 9, k), CLAY, CLINE, 0.85)); }
      FRIENDS.forEach((c, n) => soul(166 + n * 46, 234 - (n % 2) * 6, 4.8, c, now));
      for (let n = 0; n < 22; n++) { const [u, v] = RN[n + 90], t = wrap(now * 0.2 + v, 1), a = cl(s - 1) * 0.3 * (1 - t); ell(150 + u * 170, 214 - t * 60, 4 + t * 9, 3 + t * 5); fill(`rgba(${CLINE},${a * 0.4})`); }
    },
    palm({ now, s }) { // 崖边一只浅碟，碟里一点火，风正往这边刮
      sky(0.9); M.hills(250, L, R, 0.7); g.fillStyle = '#0a1021'; g.fillRect(L, 250, R - L, 300); const P = [[L, 176], [120, 176], [232, 172], [238, 184], [226, 204], [236, 226], [214, 250], [224, 300], [L, 300]]; poly(P, '#1a2443', PALE, 0.9, 1.4); g.save(); path(P); g.closePath(); g.clip(); for (let n = 0; n < 26; n++) { const x = -60 + n * 12; path([[x, 182], [x - 8, 220], [x + 4, 300]]); ink(PALE, 0.16, 0.7); } g.restore();
      const k = ramp(s, 0.4, 2.6), x = lerp(150, 214, k), y = 168; g.beginPath(); g.moveTo(x - 38, y - 12); g.quadraticCurveTo(x - 24, y + 5, x, y + 5); g.quadraticCurveTo(x + 24, y + 5, x + 38, y - 12); g.closePath(); fill(CLAY); ink(CLINE, 1, 1.5); ell(x, y - 12, 38, 6); fill('#33241d'); ink(CLINE, 0.95, 1.2);
      at(x, y - 10, -0.42 * k - 0.16 * k * Math.sin(now * 5), () => flame(0, 0, 40 - 9 * k + Math.sin(now * 8) * 2, now)); gust(k, 60, 170, -now + 60, PALE, 150);
    },
    paths({ now, s }) { // 他把走过的路整条摊在光底下
      sky(0.8); above(0.95, 262, 200); M.hills(170, L, R, 0.6); M.ground(168); const k = ramp(s, 0.4, 4.6), P = [...bez(262, 176, 330, 190, 236, 200), ...bez(236, 200, 100, 214, 180, 240).slice(1), ...bez(180, 240, 260, 262, 120, 300).slice(1)]; way(P, 4, 34, k); for (let n = 0; n < 15; n++) { const u = n / 15; if (u > k) break; const [x, y] = along(P, u); ell(x + (n % 2 ? 1 : -1) * lerp(2, 12, u), y, lerp(1, 4, u), lerp(0.6, 1.8, u)); fill(`rgba(255,226,158,0.9)`); }
      soul(262, 160, 6.4, GOLD, now); at(262, 60, 0, () => dim(0.55 + 0.25 * Math.sin(now * 1.2), () => { poly([[-5, -44], [5, -44], [5, 18], [0, 32], [-5, 18]], '#5d6a8e', LAMP, 1, 1.3); seg(0, -42, 0, 26, LAMP, 0.6, 0.8); box(-15, -50, 30, 6, WOOD, GOLD); box(-3, -66, 6, 16, WOOD, GOLD); })); // 悬着的剑：「就算他要杀我」
    },
    gulf({ now, s }) { // 红的那一点走到沟边就过不去，金的在光里
      sky(0.7); above(0.95, 286, 206); const side = (P) => { poly(P, '#1a2443', PALE, 0.95, 1.4); g.save(); path(P); g.closePath(); g.clip(); for (let n = 0; n < 60; n++) { const x = L + n * 22; seg(x, 196, x - 14, 330, PALE, 0.15, 0.8); } g.restore(); }; g.fillStyle = '#04060e'; g.fillRect(L, 214, R - L, 300);
      side([[L, 200], [134, 200], [146, 214], [136, 240], [150, 268], [140, 340], [L, 340]]); side([[R, 200], [214, 200], [204, 218], [216, 246], [202, 274], [212, 340], [R, 340]]); const k = ramp(s, 0.3, 3), x = lerp(-20, 118, k) - Math.abs(Math.sin(Math.max(0, s - 3) * 1.6)) * 10; soul(x, 188, 5.4, RED, now); for (let n = 0; n < 8; n++) { const u = -10 + n * 16; if (u < x) { ell(u, 201 + (n % 2) * 4, 3, 1.2); fill(`rgba(${RED},0.8)`); } } soul(286, 186, 6.4, GOLD, now);
    },
    case({ now, s }) { // 一块块泥板在席上摆齐
      night(0.85, 170); const Q = [[74, 196], [326, 196], [372, 262], [28, 262]]; poly(Q, '#3a3348', GOLD, 0.9, 1.4); g.save(); path(Q); g.closePath(); g.clip(); for (let n = 0; n < 60; n++) { seg(10 + n * 12, 190, n * 12 - 40, 270, GOLD, 0.16, 0.7); seg(n * 12 - 60, 190, n * 12 - 10, 270, GOLD, 0.16, 0.7); } g.restore();
      for (let n = 0; n < 8; n++) { const k = ramp(s, 0.3 + n * 0.55, 1.1 + n * 0.55); if (k <= 0) continue; const r = n >> 2, c = n % 4, x = lerp(106, 294, c / 3) + (r ? (c - 1.5) * 12 : 0), y = (r ? 243 : 215) - (1 - k) * 40, w = r ? 24 : 21, h = r ? 11 : 9; dim(k, () => { poly([[x - w, y - h], [x + w, y - h], [x + w + 2, y + h], [x - w - 2, y + h]], '#86674f', CLINE, 1, 1.3); poly([[x - w - 2, y + h], [x + w + 2, y + h], [x + w + 2, y + h + 5], [x - w - 2, y + h + 5]], CLAY, CLINE, 0.9, 1); for (let m = 0; m < 3; m++) for (let q = 0; q < 6; q++) if (RN[n * 18 + m * 6 + q][0] > 0.38) poly([[x - w + 5 + q * w * 0.31, y - h + 4 + m * h * 0.6], [x - w + 9 + q * w * 0.31, y - h + 5 + m * h * 0.6], [x - w + 5 + q * w * 0.31, y - h + 7 + m * h * 0.6]], '#3f2c21'); }); }
      soul(200, 150, 7, GOLD, now, { talk: ramp(s, 4.6, 6) * 0.8 });
    },
    slab({ now, s }) { // 压在身上的大石头挪开，挪得远远的
      const k = ramp(s, 1.2, 4.6); sky(lerp(0.5, 1, k)); M.hills(216, L, R, 0.6); M.ground(214); soul(150, 201, lerp(3.4, 7, k), GOLD, now, { a: lerp(0.5, 1, k) }); at(lerp(150, 330, k), lerp(194, 118, Math.sin(k * Math.PI * 0.72)), lerp(0, 0.32, k), () => { g.save(); g.scale(lerp(1, 0.62, k), lerp(1, 0.62, k)); rock(0, 0, 210, 118, 4); g.restore(); });
      if (k < 0.3) for (let n = 0; n < 6; n++) seg(150 + (n - 2.5) * 20, 200, 150 + (n - 2.5) * 34, 211, PALE, 0.7 * (1 - k * 3.3), 1.1);
    },
    reply({ now, s }) { // 光里有话下来，他就答上去；他先说，话也有回音
      sky(0.9); above(0.8, 200, 214); M.ground(214); heap(200, 192, 74, 22); soul(200, 182, 6, GOLD, now); const go = (P, c, a, d) => { path(P); ink(c, 0.4 * a, 1.2); for (let n = 0; n < 7; n++) { const t = wrap(now * 0.17 + n / 7, 1), [x, y] = along(P, d > 0 ? t : 1 - t); light(x, y, 2.4, c, a * Math.min(1, Math.sin(Math.PI * t) * 1.6)); } }; go(bez(150, -4, 168, 90, 188, 174), HOLY, ramp(s, 0.2, 1.4), 1); go(bez(262, -4, 236, 90, 212, 174), GOLD, ramp(s, 2.4, 3.8), -1);
    },
    count({ now, s }) { // 一大片石头隐在暗处，他的光只照得见脚边几块
      sky(0.45); M.ground(120); const k = ramp(s, 0.3, 5), X = lerp(70, 232, k), Y = 190 - Math.sin(k * 3) * 16; glow(X, Y, 84, 60, GOLD, 0.5); const S = []; for (let n = 0; n < 74; n++) S.push([-60 + RN[n + 130][0] * 520, 134 + RN[n + 130][1] * 126, n]); S.sort((a, b) => a[1] - b[1]); for (const [x, y, n] of S) { const d = Math.hypot(x - X, (y - Y) * 1.4), a = cl(1.25 - d / 74), z = lerp(0.6, 1.25, (y - 134) / 126); rock(x, y, 24 * z, 16 * z, n, 1, a > 0.05 ? `rgb(${26 + 70 * a},${28 + 48 * a},${46 + 26 * a})` : '#10172b', a > 0.05 ? GOLD : PALE); if (a <= 0.05) rock(x, y, 24 * z, 16 * z, n, 0.72, '#0d1426', '60,74,108'); } soul(X, Y, 5.6, GOLD, now);
    },
    hide({ now, s }) { // 云合起来，光没有了
      const k = ramp(s, 0.6, 4); sky(lerp(0.9, 0.3, k)); above(1 - k, 200, 214); at(200, 6, 0, () => { g.scale(1.35, 1.35); g.translate(-200, 6); cover(0.15 + k * 0.85); }); M.ground(214); heap(200, 188, 86, 26); soul(200, 178, 5.4, GOLD, now, { a: lerp(1, 0.5, k) }); for (let n = 0; n < 5; n++) { const t = wrap(now * 0.14 + n / 5, 1); ell(200 + Math.sin(t * 6) * 4, lerp(168, 74, t), 1.8, 1.8); fill(`rgba(255,226,158,${0.8 * Math.sin(Math.PI * t)})`); }
    },
    leaf({ now, s }) { // 一片叶子被刮得翻来翻去
      night(0.8, 224); gust(0.9, 30, 214, now, PALE, 210); const x = 196 + Math.sin(now * 0.9) * 26 + lerp(-150, 0, ramp(s, 0, 2)), y = 128 + Math.sin(now * 1.7) * 20; at(x, y, 0.5 + Math.sin(now * 1.3) * 0.5, () => { g.scale(1, 0.72 + 0.28 * Math.sin(now * 2.1)); const half = (e) => Array.from({ length: 13 }, (_, n) => { const u = n / 12; return [-58 + u * 116, e * (30 * Math.sin(Math.PI * u ** 0.8) + (n % 2 ? 3 : 0))]; }); poly([...half(-1), ...half(1).reverse()], '#6d5128', DRY, 1, 1.6); path([[-84, 8], [-58, 0], [0, 2], [56, 0]]); ink(DRY, 1, 2); for (let n = 0; n < 7; n++) for (const e of [-1, 1]) { const u = -44 + n * 14; path([[u, 1], [u + 14, e * 22 * Math.sin(Math.PI * ((u + 62) / 118))]]); ink(DRY, 0.7, 0.9); } });
      for (let n = 0; n < 6; n++) { const [u, v, w] = RN[n + 60], X = wrap(u * 900 + now * 190, 900) - 260; at(X, 50 + v * 150, now * 3 + n, () => { ell(0, 0, 5 + w * 3, 2); fill(`rgba(${DRY},0.65)`); }); }
    },
    chaff({ now, s }) { // 打谷场上的碎秆，被风一路追着跑
      night(0.7, 176); ell(120, 224, 190, 36); fill('#28304c'); ink(DRY, 0.7, 1.1); for (let q = 0; q < 3; q++) { ell(120, 224, 160 - q * 40, 29 - q * 8); ink(DRY, 0.25, 0.7); }
      for (let n = 0; n < 3; n++) at(66 + n * 44, 206 + n * 5, -0.08 + n * 0.08, () => { for (let m = -7; m <= 7; m++) { seg(m * 1.1, -20, m * 2, 2, DRY, 0.9, 1.1); seg(m * 1.1, -20, m * 2.7, -46, DRY, 0.9, 1); ell(m * 2.8, -49, 1.5, 4, m * 0.08); fill(`rgba(${DRY},0.95)`); } seg(-9, -20, 9, -20, GOLD, 1, 2.6); });
      const k = ramp(s, 0.2, 1.4); gust(0.9 * k, 60, 214, now, PALE, 240); for (let n = 0; n < 90; n++) { const [u, v, w, q] = RN[n + 200], t = wrap(u + now * (0.12 + 0.1 * w), 1), x = 90 + t * 560, y = 222 - Math.sin(t * Math.PI * 0.8) * (30 + v * 130) + Math.sin(now * 3 + n) * 4; at(x, y, q * 6 + now * (2 + w * 3), () => seg(-4 - w * 4, 0, 4 + w * 4, 0, DRY, (0.9 - t * 0.5) * k, 1.4)); }
    },
    youth({ now, s }) { // 很久以前的石头，顺着路一块块滚到现在的他身边
      night(0.9, 150, 0.8); const P = bez(64, 158, 250, 176, 272, 232); way(P, 3, 30, 1, PALE, 0.6); M.tree(44, 160, 0.42, now); soul(64, 148, 2.8, GOLD, now, { a: 0.75 }); // 远处小小的一点 = 年轻的时候
      for (let n = 0; n < 9; n++) { const t0 = n * 0.42, k = ramp(s, t0, t0 + 3), z = lerp(5, 27, k), end = [[232, 240], [312, 242], [222, 226], [322, 226], [250, 252], [296, 254], [236, 214], [312, 212], [272, 256]][n], [x, y] = along(P, k); if (k > 0) at(lerp(x, end[0], ease(k * 2 - 1)), lerp(y, end[1], ease(k * 2 - 1)), 0, () => rock(0, 0, z, z * 0.78, n + 30, 1, '#4a3040', RED)); } soul(272, 208, 7, GOLD, now, { a: lerp(1, 0.75, ramp(s, 2, 6)) });
    },
    stocks({ now, s }) { // 木枷合上，地上绕着他划一圈线，路都断在线外
      sky(0.7); M.ground(110); const c = ramp(s, 0.2, 1.6), r = ramp(s, 2.4, 5.4); for (let n = 0; n < 7; n++) { const t = -0.35 + n * 0.62 + (n > 2 ? 0.5 : 0), e = [Math.cos(t), Math.sin(t) * 0.42]; way([[200 + e[0] * 420, 186 + e[1] * 420], [200 + e[0] * 150, 186 + e[1] * 150]].reverse(), 4, 16, 1, PALE, 0.35); }
      const O = []; for (let m = 0; m <= 60; m++) O.push([200 + Math.cos(m / 60 * TAU - 1.6) * 182, 186 + Math.sin(m / 60 * TAU - 1.6) * 74]); if (r > 0.02) { path(M.part(O, r)); ink(RED, 0.95, 2.6); const [x, y] = along(O, r); if (r < 1) light(x, y, 2.6, RED, 1); }
      const y0 = lerp(116, 152, c), X = [200]; for (const x of [66, 334]) box(x - 7, 138, 14, 92, '#33271a', CLINE, 0.95, 1.2); beam(48, y0, 304, 26, 1); for (const x of X) { g.beginPath(); g.arc(x, y0 + 27, 14, Math.PI, TAU); g.closePath(); fill('#080c18'); ink(CLINE, 1, 1.4); } beam(48, 179, 304, 28, 4); for (const x of X) { g.beginPath(); g.arc(x, 178, 14, 0, Math.PI); g.closePath(); fill('#080c18'); ink(CLINE, 1, 1.4); } soul(200, 178, 7, GOLD, now);
    },
    moth({ now, s }) { // 衣服上的虫洞越来越多、越来越大
      night(0.75, 226); for (const x of [92, 308]) { seg(x, 228, x, 44, CLINE, 0.95, 3.4); seg(x, 226, x - 12, 232, CLINE, 0.8, 2); seg(x, 226, x + 12, 232, CLINE, 0.8, 2); } const H = Array.from({ length: 24 }, (_, n) => { const [u, v, w] = RN[n + 300]; return [(u - 0.5) * 1.5, 0.12 + v * 0.82, (2.4 + w * 8.5) * ramp(s, 0.4 + n * 0.17, 2.6 + n * 0.17)]; }).filter((h, n, all) => all.slice(0, n).every((q) => Math.hypot((q[0] - h[0]) * 48, (q[1] - h[1]) * 158) > 15)); robe(200, 46, 158, now, H);
      for (let n = 0; n < 5; n++) { const t = now * (0.5 + n * 0.09) + n * 1.9, x = 200 + Math.cos(t) * (52 + n * 11), y = 116 + Math.sin(t * 1.3) * (46 + n * 5), f = 0.5 + 0.5 * Math.abs(Math.sin(now * 9 + n)); at(x, y, Math.sin(t) * 0.5, () => { for (const e of [-1, 1]) { poly([[0, -3], [e * 15 * f, -9], [e * 14 * f, 1], [0, 3]], '#a08a66', '240,214,160', 1, 0.9); poly([[0, 1], [e * 10 * f, 3], [e * 7 * f, 9], [0, 6]], '#8a7450', DRY, 1, 0.8); path([[0, -5], [e * 4, -11]]); ink(DRY, 0.9, 0.8); } seg(0, -5, 0, 7, '240,214,160', 1, 2.4); }); }
      for (let n = 0; n < 12; n++) { const [u, v] = RN[n + 20], t = wrap(now * 0.16 + v, 1); ell(150 + u * 100, 150 + t * 76, 1, 1); fill(`rgba(${LAMP},${0.6 * (1 - t) * ramp(s, 2, 4)})`); }
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
