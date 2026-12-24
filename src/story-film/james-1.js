// 《雅各书》第 1 章的画面：写给散居各地的人；落进坑里的试炼、海里的浪、晒干的花、被自己的欲望拉走、从上头来的赏赐、照了镜子就忘、去看望孤儿寡妇。
// 光的说法（全书一致）：写信的雅各 = 暖珊瑚桃 '255,170,146'（他不是创世记的雅各），众人 = 蓝白，上帝 = 没有轮廓的金光（只有一团亮，没有圆边），欲望、怒气、争斗与不义 = 红。
// 后面几章共用的布景也在这里：kit(K) 给出金光、会堂、铜镜、花、马勒、坑……从这一章 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props as cor } from './1corinthians-9.js';
import { tools as words } from './1corinthians-12.js';
import { lib } from './luke-12.js';
import { lukeProps } from './luke-1.js';
import { more } from './luke-13.js';

export const JAMES = '255,170,146', RED = '226,84,70', BRONZE = '222,156,96', FAIR = '255,240,212', CLAY = '240,196,140', LEAF = '150,206,150', STONE = '222,204,170', EARTH = '#2a2638', WOODEN = '196,150,104';
export const RND = (() => { const r = seeded(5903); return Array.from({ length: 400 }, () => [r(), r(), r(), r()]); })();
/** 随手站着的人：彼此隔开 */
export const strew = (seed, n, x0, x1, y0, y1, gap = 24, ok = () => true) => { const q = seeded(seed), out = []; for (let t = 0; t < 6000 && out.length < n; t++) { const x = lerp(x0, x1, q()), y = lerp(y0, y1, q()); if (!ok(x, y) || out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 1.6) < gap)) continue; out.push([x, y, q()]); } return out.sort((a, b) => a[1] - b[1]); };

export const kit = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, dawn } = K;
  const C = cor(K), N = words(K), M = lib(K), V = lukeProps(K), D = more(M), { haze, fade, poly, box, ground } = C;
  const J = { ...C, N, M, V, D };
  J.james = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.35 * a, JAMES); light(x, y, r * (1 + 0.05 * Math.sin(now * 2)), JAMES, a); };
  J.man = (x, y, r = 5, a = 1, c = LAMP) => light(x, y, r, c, a);
  /** 上帝：只有一团没有轮廓的金光 */
  J.god = (x, y, r, now, a = 1) => { const k = r * (1 + 0.03 * Math.sin(now * 1.4)); at(x, y, 0, () => { g.scale(1.7, 1); haze(0, 0, k * 4.4, 0.62 * a); haze(0, 0, k * 2.4, 0.5 * a, '255,226,158'); }); for (let n = 0; n < 34; n++) { const [p, q, w] = RND[n + 200], t = (n / 34) * TAU + p * 0.2, r0 = k * (0.7 + q * 0.5), r1 = k * (1.9 + w * 1.5 + 0.12 * Math.sin(now * 1.1 + n)); for (let m = 0; m < 5; m++) { const u = m / 5, v = u + 0.21; seg(x + Math.cos(t) * lerp(r0, r1, u) * 1.5, y + Math.sin(t) * lerp(r0, r1, u), x + Math.cos(t) * lerp(r0, r1, v) * 1.5, y + Math.sin(t) * lerp(r0, r1, v), '255,226,158', 0.42 * a * (1 - u), 1.2); } } };
  /** 从上面落下来的金点 */
  J.fall = (x0, x1, y0, y1, now, a, n = 40, seed = 0) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const [p, q, r] = RND[(m + seed) % 400], t = (now * (0.13 + r * 0.08) + q) % 1; ell(lerp(x0, x1, p) + Math.sin(now + m) * 2, lerp(y0, y1, t), 1.7, 1.7); fill(`rgba(255,226,158,${a * Math.sin(Math.PI * t)})`); } };
  J.hop = (now, on, x = 0) => (on ? -Math.abs(Math.sin(now * 4.6 + x)) * 2 : 0);
  J.steps = (x0, y0, x1, y1, k, c = LAMP, a = 0.65, gap = 11) => { const n = Math.hypot(x1 - x0, y1 - y0) / gap; for (let m = 0; m < n * k; m++) { const t = m / n; ell(lerp(x0, x1, t), lerp(y0, y1, t) + (m % 2 ? 2.4 : -2.4), 2.3, 1.2); fill(`rgba(${c},${a})`); } };
  J.sun = (x, y, r, now, a = 1) => { haze(x, y, r * 5, 0.8 * a, '255,206,130'); ell(x, y, r, r); fill(`rgba(255,222,150,${a})`); ink('255,240,204', a, 1.4); for (let n = 0; n < 28; n++) { const t = (n / 28) * TAU + now * 0.03; seg(x + Math.cos(t) * r * 1.22, y + Math.sin(t) * r * 1.22, x + Math.cos(t) * r * (n % 2 ? 1.5 : 1.85), y + Math.sin(t) * r * (n % 2 ? 1.5 : 1.85), '255,222,150', 0.8 * a, 1.4); } };
  J.day = (k) => { sky(1 - k); dawn(k); };
  /** 草上的花：根在 (x, y)，dry 0 开着、1 枯了 */
  J.flower = (x, y, h, now, dry, seed = 0) => {
    const w = Math.sin(now * 1.1 + x) * (1 - dry) * 2, lean = dry * h * 0.34 * (seed % 2 ? 1 : -1), tx = x + w + lean, ty = y - h * (1 - dry * 0.42), c = [lerp(150, 176, dry), lerp(206, 140, dry), lerp(150, 92, dry)].map(Math.round).join(), P = ['236,110,96', '246,176,206', '196,166,246'][seed % 3];
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w * 0.4, y - h * 0.8, tx, ty); ink(c, 1, 1.6); for (const e of [-1, 1]) C.leaf(x + w * 0.3, y - h * (0.3 + 0.1 * e), e > 0 ? -0.6 + dry * 1.2 : Math.PI + 0.6 - dry * 1.2, h / 46, c);
    for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU + 0.3, off = cl(dry * 2.1 - 0.35 - (n % 3) * 0.28), r = h * 0.13; const fx = lerp(tx + Math.cos(t) * r, x + (n - 2.5) * h * 0.16, ease(off)), fy = lerp(ty + Math.sin(t) * r, y + 3 + (n % 3) * 2, off * off); at(fx, fy, t + off * 2, () => { ell(0, 0, h * 0.13, h * 0.075 * (1 - dry * 0.4)); fill(dry > 0.75 ? '#5c4438' : `rgba(${P},0.8)`); ink(dry > 0.75 ? '176,140,104' : P, 1, 0.8); }); }
    ell(tx, ty, h * 0.06, h * 0.06); fill(dry > 0.6 ? '#6a5236' : `rgb(${GOLD})`);
  };
  /** 一地青草，dry 之后变黄倒下 */
  J.grass = (y0, y1, now, dry = 0, n = 170) => { const c = [lerp(110, 176, dry), lerp(170, 142, dry), lerp(130, 92, dry)].map(Math.round).join(); for (let m = 0; m < n; m++) { const [p, q, r] = RND[m], x = L + p * (R - L), y = lerp(y0, y1, q), h = (6 + r * 9) * (1 - dry * 0.45); for (const d of [-1, 0, 1]) seg(x, y, x + d * h * 0.4 + dry * h * 0.6 * (r > 0.5 ? 1 : -1) + Math.sin(now + x) * (1 - dry), y - h, c, 0.75, 1); } };
  /** 带刺的荆棘丛，根在 (x, y) */
  J.thorn = (x, y, h, now, a = 1, c = '170,150,140') => { for (let n = 0; n < 5; n++) { const d = (n - 2) * 0.34, tx = x + d * h * 1.3 + Math.sin(now * 1.6 + n + x) * 1.4, ty = y - h * (1 - Math.abs(d) * 0.55), B = (t) => { const u = 1 - t; return [u * u * x + 2 * u * t * (x + d * h * 0.3) + t * t * tx, u * u * y + 2 * u * t * (y - h * 0.7) + t * t * ty]; }; g.beginPath(); for (let m = 0; m <= 10; m++) g.lineTo(...B(m / 10)); ink(c, a, 1.6); for (let m = 2; m < 10; m++) { const [px, py] = B(m / 10), e = m % 2 ? 1 : -1; seg(px, py, px + e * 5, py - 4, c, a, 1.2); } } };
  /** 磨亮的铜镜，圆片中心 (x, y)，立在木架上；shine 照得多亮 */
  J.mirror = (x, y, r, foot, inside) => {
    box(x - r * 0.5, foot - 14, r, 14, '#39425f', STONE, 1, 1.3); g.beginPath(); g.roundRect(x - 5, y + r - 2, 10, foot - 12 - y - r + 2, 4); fill('#6b4428'); ink(BRONZE, 1, 1.6); for (let q = y + r + 6; q < foot - 16; q += 7) seg(x - 5, q, x + 5, q, BRONZE, 0.8, 1);
    ell(x, y, r, r); fill('#5a3c26'); ink(BRONZE, 1, 2.6); ell(x, y, r * 0.88, r * 0.88); { const q = g.createLinearGradient(x - r, y - r, x + r, y + r); q.addColorStop(0, '#8a6038'); q.addColorStop(0.45, '#4c3a34'); q.addColorStop(1, '#6d4a30'); fill(q); } ink(BRONZE, 0.8, 1.1);
    g.save(); ell(x, y, r * 0.87, r * 0.87); g.clip(); inside?.(); for (const d of [-0.5, -0.38, 0.52]) seg(x + d * r - r * 0.5, y + r, x + d * r + r * 0.5, y - r, FAIR, 0.22, d === 0.52 ? 1 : 3); g.restore();
  };
  /** 马勒：皮条加一根铜嚼环 */
  J.bridle = (x, y, k, a = 1, rot = 0) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); g.beginPath(); g.moveTo(-16, 0); g.bezierCurveTo(-22, -26, 20, -28, 16, 0); ink('206,150,100', 1, 3); g.beginPath(); g.moveTo(-15, -11); g.quadraticCurveTo(0, -17, 15, -11); ink('206,150,100', 1, 2.4); seg(-16, 2, 16, 2, FAIR, 1, 3.4); for (const e of [-1, 1]) { ring(e * 16, 2, 5, FAIR, 1, 1.8); g.beginPath(); g.moveTo(e * 16, 7); g.bezierCurveTo(e * 22, 22, 34, 12, 46, 20 + e * 3); ink('206,150,100', 1, 2); } }));
  /** 会堂：石头砌的平顶屋，沿墙一级一级的石凳，两根柱子。门在 door */
  J.hall = (now, { door = null, open = 0, FY = 206 } = {}) => { V.room(now, { FY, door, open }); for (const [x0, x1] of door === null ? [[L, R]] : [[L, door - 34], [door + 34, R]]) for (let n = 0; n < 2; n++) { box(x0 + n * 0, FY - 12 * (2 - n), x1 - x0, 12, n ? '#39425f' : '#2f3855', STONE, 0.85, 1.1); for (let x = x0 + 14 + n * 20; x < x1; x += 42) seg(x, FY - 12 * (2 - n), x, FY - 12 * (1 - n), STONE, 0.25, 0.7); } for (const x of [-150, 556]) { box(x - 9, 38, 18, FY - 38, '#39425f', STONE, 0.9, 1.2); box(x - 14, 38, 28, 8, '#4a5170', STONE, 0.9, 1); } for (const x of [-20, 420]) C.lamp(x, 120, 0.8, now); };
  /** 念书卷用的木架，脚在 (x, y) */
  J.desk = (x, y, write = 1, k = 1) => { box(x - 24 * k, y - 32 * k, 48 * k, 32 * k, '#39425f', STONE, 1, 1.3); box(x - 30 * k, y - 38 * k, 60 * k, 7 * k, '#4a5170', STONE, 1, 1.2); seg(x - 24 * k, y - 16 * k, x + 24 * k, y - 16 * k, STONE, 0.35, 0.8); C.scroll(x, y - 54 * k, 60 * k, 34 * k, 1, write); };
  /** 一堆小土和一棵苗；up 长多高 */
  J.sprout = (x, y, h, up, c = LEAF) => { if (up <= 0.02) return; const H = h * up; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 3, y - H * 0.5, x, y - H); ink(c, 1, 2); for (let n = 0; n < 3; n++) { const q = 0.35 + n * 0.28; if (up > q * 0.8) for (const e of [-1, 1]) C.leaf(x, y - H * q, e > 0 ? -0.6 : Math.PI + 0.6, (h / 46) * up, c); } };
  /** 光的外面一圈金边：完全、有福 */
  J.whole = (x, y, r, k, c = GOLD) => { if (k > 0.01) { g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * cl(k)); ink(c, 1, 1.6); } };
  /** 罪：一团翻滚的黑影，边上发红，没有脸 */
  J.blob = (x, y, r, now, a = 1) => fade(a, () => { haze(x, y, r * 2, 0.6, RED); for (let m = 0; m < 5; m++) { const pts = [], ph = m * 1.9; for (let n = 0; n <= 14; n++) { const q = n / 14; pts.push([x + (m - 2) * r * 0.36 + Math.sin(q * 5 - now * 2 + ph) * r * 0.2 * q, y - r * 0.4 - q * r * (1 + 0.3 * Math.sin(ph))]); } for (let n = 0; n < 14; n++) { path([pts[n], pts[n + 1]]); ink('30,8,16', 1 - n / 15, r * 0.34 * (1 - n / 16)); path([pts[n], pts[n + 1]]); ink(RED, 0.5 * (1 - n / 14), 1); } } path(Array.from({ length: 41 }, (_, n) => { const t = (n / 40) * TAU, q = r * (1 + 0.1 * Math.sin(t * 4 + now * 1.6) + 0.06 * Math.sin(t * 7 - now * 1.1)); return [x + Math.cos(t) * q, y + Math.sin(t) * q * 0.8]; })); g.closePath(); fill('#12060c'); ink(RED, 0.9, 1.7); });
  /** 扁圆的饼 */
  J.loaf = (x, y, z = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); ell(0, -3, 10.5, 4.6); fill('#9a6c3c'); ink('250,222,168', 1, 1.1); for (const [a1, b] of [[-5, -4], [0, -2], [4, -4.4], [-1, -5], [6, -2.4]]) { ell(a1, b, 1, 0.6); fill('#5a3a22'); } }));
  J.coinsAt = (x, y, z = 1) => { [[-12, 0, 3], [0, 3, 5], [12, 0, 2]].forEach(([dx, dy, n]) => M.stack(x + dx * z, y + dy * z, n, 7 * z)); };
  return J;
};

export const BEATS = [
  { at: '这是一封信的开头', set: 'letter', dur: 6.5, p: {} },
  { at: '散居在各地的十二个支派', set: 'tribes', dur: 7, p: {} },
  { at: '你们落进各种各样的试炼', set: 'pit', dur: 7, p: { in: 1 } },
  { at: '就生出忍耐', set: 'pit', dur: 6.5, p: { in: 1, hold: 1 } },
  { at: '要让忍耐把它的工作做到完全', set: 'pit', dur: 7, p: { in: 1, hold: 1, out: 1 } },
  { at: '就该向上帝求', set: 'ask', dur: 7, p: {} },
  { at: '疑惑的人像海里的浪', set: 'wave', dur: 7, p: { storm: 0.62 } },
  { at: '他是心怀二意的人', set: 'fork', dur: 8, p: {} },
  { at: '要因自己被升高而夸耀', set: 'levels', dur: 6, p: { up: 1 } },
  { at: '要因自己被降卑而夸耀', set: 'levels', dur: 6.5, p: { up: 1, down: 1 } },
  { at: '太阳带着热气升起来', set: 'sun', dur: 8, p: {} },
  { at: '在他的奔走经营中衰残', set: 'rich', dur: 7.5, p: {} },
  { at: '要得到生命的冠冕', set: 'crown', dur: 7, p: {} },
  { at: '我是被上帝试探', set: 'blame', dur: 7, p: {} },
  { at: '被自己的欲望拉走', set: 'bait', dur: 7, p: {} },
  { at: '然后欲望怀了胎', set: 'birth', dur: 8, p: {} },
  { at: '都是从上头来的', set: 'gifts', dur: 7.5, p: {} },
  { at: '没有转动的影子', set: 'shadow', dur: 8, p: {} },
  { at: '初熟的果子', set: 'first', dur: 7, p: {} },
  { at: '快快地听，慢慢地说', set: 'talk', dur: 7.5, p: {} },
  { at: '人的怒气不成就', set: 'talk', dur: 6.5, p: { rage: 1 } },
  { at: '脱掉一切污秽', set: 'shed', dur: 8, p: {} },
  { at: '不要只作听的人', set: 'hear', dur: 7.5, p: {} },
  { at: '对着镜子看自己', set: 'glass', dur: 6, p: { look: 1 } },
  { at: '马上就忘了', set: 'glass', dur: 7, p: { look: 1, gone: 1 } },
  { at: '仔细察看完全的律法', set: 'law', dur: 8, p: {} },
  { at: '不勒住自己的舌头', set: 'empty', dur: 7, p: {} },
  { at: '看望患难中的孤儿寡妇', set: 'widow', dur: 8, p: {} },
  { at: '不被世界沾污', set: 'mud', dur: 7.5, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), pit: { in: 0, hold: 0, out: 0 }, wave: { storm: 0.2 }, levels: { up: 0, down: 0 }, talk: { rage: 0 }, glass: { look: 0, gone: 0 } };

// 十二处：远近错开，不排成格子
const TWELVE = [[52, 118, 0.62], [142, 104, 0.56], [236, 112, 0.6], [338, 102, 0.56], [30, 176, 0.86], [124, 160, 0.8], [282, 164, 0.8], [372, 178, 0.88], [66, 232, 1.06], [330, 236, 1.08], [-120, 190, 0.95], [520, 188, 0.95]];
const FIELD = strew(311, 30, L, R, 196, 262, 40, (x) => x < 20 || x > 380);
const BLOOM = [[40, 246, 74], [100, 232, 58], [158, 252, 92], [214, 236, 66], [268, 250, 86], [326, 234, 60], [372, 250, 78], ...FIELD.map(([x, y, t]) => [x, y, 50 + t * 34])];

const sets = (K0) => {
  const J = kit(K0), { g, at, ell, fill, hills, ink, jar, light, moon, palm, path, ring, seg, sky, water, wind, foam, sea, haze, fade, poly, box, ground, scene, god, james, man, fall, hop, steps, N, M, V, D } = J;
  return {
    letter({ s, now }) {
      const FY = 206; V.room(now, { FY, win: 336, view: () => { for (let n = 0; n < 12; n++) { const [a, b] = RND[n]; ell(314 + a * 46, 78 + b * 42, 0.9, 0.9); fill(`rgba(230,238,255,0.9)`); } } });
      // 信才写了个开头：芦苇笔跟着写到哪里
      const k = ramp(s, 0, 1.6), w = cl((s - 1.4) / 4.6), W = 190, h = 118, X = 188, Y = 128, rows = Math.floor((h - 10) / 10), r = Math.min(rows - 0.02, w * 0.7 * rows);
      haze(300, 170, 130, 0.45, '244,176,96'); J.table(196, 200, 260, 44); J.scroll(X, Y, W, h, k, w * 0.7);
      const px = X - W * 0.38 + (r % 1) * W * 0.76, py = Y - h / 2 + 11 + Math.floor(r) * 10; if (k > 0.98) { seg(px, py, px + 16, py - 30, GOLD, 1, 2.6); seg(px, py, px + 3, py - 5, FAIR, 1, 1.2); }
      J.lamp(306, 198, 1.1, now); jar(338, 240, 34, 0.9); james(58, 172, 10, now); for (const [x, z] of [[-60, 58], [-104, 42], [470, 60], [516, 44]]) jar(x, FY + 20, z, 0.8);
    },
    tribes({ s, now }) {
      sky(1); hills(92, L, R, 0.9); ground(90, 0.3); james(200, 214, 10, now); J.fade(1, () => J.lamp(226, 226, 0.7, now));
      // 一卷一卷送出去，送到哪里，哪里的窗就亮
      TWELVE.forEach(([x, y, z], n) => {
        const t = ramp(s, 0.4 + n * 0.28, 2.8 + n * 0.28), on = ramp(t, 0.9, 1), bx = (200 + x) / 2 + (n % 2 ? 26 : -26), by = (214 + y) / 2 - 10, B = (q) => { const u = 1 - q; return [u * u * 200 + 2 * u * q * bx + q * q * x, u * u * 210 + 2 * u * q * by + q * q * (y + 7)]; };
        for (let m = 1; m < 26 * t; m++) { const [a, b] = B(m / 26); ell(a, b, 1.4, 0.9); fill(`rgba(${JAMES},0.75)`); }
        at(x, y, 0, () => { g.scale(z, z); if (on > 0) haze(0, -12, 52, 0.6 * on); J.house(-21, 0, 26, 20, on); J.house(22, 0, 26, 22, on); J.house(1, 5, 28, 28, on); });
        man(x - 9 * z, y + 11 * z, 3.8, 0.4 + 0.6 * on); man(x + 8 * z, y + 12 * z, 3.4, 0.4 + 0.6 * on);
        if (t < 1) { const [a, b] = B(t); at(a, b - 5, 0, () => V.rolled(0, 0, 0.5)); }
      });
      for (const [x, y] of [[-240, 226], [-330, 160], [636, 222], [734, 160]]) palm(x, y, 60, 0.7);
    },
    pit({ s, now, p, B }) {
      const st = B.p.out ? 2 : B.p.hold ? 1 : 0; sky(0.75 - 0.3 * p.hold + 0.4 * p.out); hills(136, L, R, 0.8);
      const top = 134, Pit = [[L, top], [96, top], [112, 158], [124, 206], [150, 222], [250, 224], [274, 204], [290, 160], [306, top], [R, top], [R, 700], [L, 700]]; path(Pit); g.closePath(); fill('#18213f'); path(Pit.slice(0, 10)); ink(PALE, 0.95, 1.5);
      for (const [a, b, c, d] of [[118, 166, 100, 176], [126, 196, 96, 206], [286, 176, 306, 186], [276, 204, 300, 216], [150, 232, 130, 250], [210, 236, 226, 252], [330, 160, 350, 170], [54, 162, 34, 172]]) seg(a, b, c, d, PALE, 0.3, 0.9);
      // 坑里是荆棘和落下来的石头；掉进去的人，光反而亮起来
      for (const [x, h] of [[136, 26], [168, 36], [236, 34], [262, 28]]) J.thorn(x, 222, h, now); for (const [x, w] of [[152, 22], [214, 17], [250, 24]]) J.rock(x, 226, w, w * 0.6);
      if (st === 0) for (let n = 0; n < 7; n++) { const t = cl((s - RND[n + 7][1] * 3.6) / 1.2), e = 224 + (n % 2) * 3; J.rock(128 + ((n * 5) % 7) * 23, lerp(-90, e, t * t), 11 + (n % 3) * 4, 8 + (n % 3) * 3); }
      if (p.hold > 0.05) { const a = p.hold * (1 - p.out); for (let n = 0; n < 30; n++) { const [u, v, w] = RND[n + 30], t = (now * (0.5 + w * 0.3) + u) % 1, x = lerp(L, R, t), y = 60 + v * 160; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 28, y - 7, x + 58, y + 3); ink(PALE, 0.7 * a * Math.sin(Math.PI * t), 1.3); } }
      [[176, 208, 0], [200, 214, 0.5], [224, 208, 1]].forEach(([x, y, d], n) => {
        let X, Y, gold; if (st === 0) { const w = cl((s - d) / 1.8), f = cl((s - d - 1.8) / 0.8); X = w < 1 ? lerp(10 - n * 14, 100, w) : lerp(100, x, ease(f)); Y = w < 1 ? top - 8 + hop(now, 1, n) : lerp(top - 8, y, f * f); gold = ramp(s, 4 + n * 0.3, 5.6 + n * 0.3); } else if (st === 1) { X = x + Math.sin(now * 3 + n) * 1.2; Y = y; gold = 1; } else { const w = ramp(s, 0.3 + (2 - n) * 0.5, 4 + (2 - n) * 0.5); X = w < 0.35 ? lerp(x, 272, w / 0.35) : w < 0.7 ? lerp(272, 306, (w - 0.35) / 0.35) : lerp(306, 336 + (n - 1) * 24, (w - 0.7) / 0.3); Y = w < 0.35 ? lerp(y, 200, w / 0.35) : w < 0.7 ? lerp(200, top - 10, (w - 0.35) / 0.35) : top - 10; gold = 1; }
        haze(X, Y, 40, 0.7 * gold); man(X, Y, 7.4 + 1.6 * p.hold, 1); const full = st === 2 ? ramp(s, 4.4 + n * 0.2, 6.2) : 0; if (st >= 1) for (let m = 0; m < 3; m++) seg(X - 9 + m * 9, Y + 10, X - 11 + m * 11, Y + 10 + 9 * p.hold * (1 - p.out), GOLD, 0.95 * (1 - p.out), 1.6); J.whole(X, Y, 13, full);
      });
    },
    ask({ s, now }) {
      sky(1); const H = 226; hills(H - 26, L, R, 0.8); god(200, 0, 46, now); ground(H - 6); const k = ramp(s, 2, 4.4);
      // 一个人空着碗往上求；金光不只落给他，落给所有的屋子
      const S = [[70, 240, 74, 58], [200, 246, 88, 74], [330, 240, 74, 60], [-70, 236, 70, 54], [470, 236, 70, 56], [-190, 240, 76, 60], [590, 240, 76, 60], [-310, 236, 70, 54], [700, 236, 70, 54]];
      fall(L, R, 20, H, now, k, 190); fall(170, 230, 20, 150, now, k, 40, 60);
      S.forEach(([x, y, w, h], n) => { const on = ramp(s, 2.6 + (n % 3) * 0.5, 4.6 + (n % 3) * 0.5); if (on) haze(x, y - h, 70, 0.6 * on); J.house(x, y, w, h, 0.15 + 0.85 * on); if (n !== 1) { man(x - 12, y - h - 11, 5); J.bowl(x + 14, y - h - 5, 10, '255,226,158', on); } });
      for (let m = 0; m < 3; m++) { const t = (now * 0.35 + m / 3) % 1; g.beginPath(); g.arc(186, 150, 10 + t * 46, -2.1, -1.04); ink(LAMP, 0.95 * (1 - t) * (1 - 0.5 * k), 1.5); }
      man(186, 156, 7); J.bowl(212, 167, 15, '255,226,158', k); if (k > 0.5) haze(212, 156, 34, k);
    },
    wave({ s, now, p }) {
      sky(0.3); K0.clouds(0.9); wind(0.9); const st = p.storm, X = 200 + Math.sin(now * 0.8) * 84, y = sea(X, 3, st, 168);
      water(0, 3, st, 168); foam(2, st); haze(X, y - 8, 46, 0.7, LAMP); at(X, y - 9, 0, () => { man(0, 0, 9); for (const e of [-1, 1]) { g.beginPath(); g.arc(0, 0, 17, e > 0 ? now * 2 : now * 2 + Math.PI, (e > 0 ? now * 2 : now * 2 + Math.PI) + 1.7); ink(LAMP, 0.7, 1.4); } }); water(4, 8, st, 176); foam(5, st);
    },
    fork({ s, now }) {
      sky(0.9); const H = 122; hills(H, L, R, 0.9); ground(H - 2, 0.5);
      const A = V.curve([200, 262], [196, 200], [110, 190], [-20, 128]), Bq = V.curve([200, 262], [204, 200], [290, 190], [420, 128]); V.road(A, 46, 12); V.road(Bq, 46, 12); V.village(18, 118, 0.42, 0.9, now); D.tree(382, 120, 0.5, now);
      // 往左走一段，又折回来往右走，再折回来：两条路上都是来回的脚印
      const T = [[0, 0], [1.4, -0.55], [2.8, 0], [4.2, 0.55], [5.6, 0], [6.8, -0.3], [8, 0]]; let q = 0; for (let n = 0; n < T.length - 1; n++) if (s >= T[n][0]) q = lerp(T[n][1], T[n + 1][1], ease((s - T[n][0]) / (T[n + 1][0] - T[n][0])));
      const l = s < 1.4 ? -q : 0.55, r = s < 2.8 ? 0 : s < 4.2 ? q : 0.55; for (const [Q, m, o] of [[A, l, 7], [A, s > 1.4 ? 0.55 : 0, -7], [Bq, r, 7], [Bq, s > 4.2 ? 0.55 : 0, -7]]) for (let t = 0.06, n = 0; t < m; t += 0.035, n++) { const [x, y] = Q(t); ell(x + o, y + (n % 2 ? 2.6 : -1.6), 3 - t * 2, 1.5 - t); fill(`rgba(${LAMP},0.85)`); }
      const [x, y] = q < 0 ? A(-q) : Bq(q), sw = Math.sin(now * 2.3) * 9; for (const e of [-1, 1]) { man(x + e * (15 + sw * 0.5), y - 12 - 5, 6, 0.4); } man(x + sw * 0.5, y - 12, 9 - Math.abs(q) * 5); 
    },
    levels({ s, now, p }) {
      sky(0.9); const H = 226; hills(H - 20, L, R, 0.8); god(110, -6, 40, now, p.up); ground(H - 14); J.grass(H - 6, H + 34, now, 0);
      // 左边的人从沟里被抬到高处；右边的人从高台上下来，落在草和花中间
      ell(110, 242, 44, 11); fill('#060a16'); ink(PALE, 0.8, 1.3); const y = lerp(238, 118, p.up); haze(110, y, 60, 0.8 * p.up); if (p.up > 0.02) { for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 240], t = (now * 0.4 + b) % 1, X = 84 + a * 52, Y = lerp(238, y + 14, t); seg(X, Y, X, Y - 12, '255,226,158', 0.85 * p.up * Math.sin(Math.PI * t), 1.5); } } man(110, y, 8); fall(90, 130, 10, y, now, p.up, 16);
      J.house(306, 236, 92, 78, 1); J.house(286, 158, 40, 30, 1); for (let n = 0; n < 7; n++) box(353 + 0, 236 - (n + 1) * 11.4, (7 - n) * 6.4, 11.4, '#2f3a5e', PALE, 0.9, 1); J.coinsAt(330, 146, 0.7); jar(348, 152, 18, 1);
      const d = p.down, P = [[332, 118], [358, 146], [384, 196], [386, 244]], u = d * 3, i = Math.min(2, Math.floor(u)), f = u - i; const x = lerp(P[i][0], P[i + 1][0], f), yy = lerp(P[i][1], P[i + 1][1], f); haze(x, yy, 46, 0.5 * (1 - d), FAIR); 
      for (const [q, w, h, z] of [[232, 256, 38, 0], [252, 244, 30, 1], [356, 258, 40, 2], [398, 254, 40, 0], [418, 240, 34, 1], [30, 252, 34, 1], [-30, 246, 40, 2], [470, 250, 40, 0], [-110, 250, 36, 0], [550, 246, 38, 1]]) J.flower(q, w, h, now, 0, z); man(x, yy, 9, 1, FAIR);
    },
    sun({ s, now }) {
      const k = ramp(s, 0, 4.6), dry = ramp(s, 2, 7.2); J.day(k); hills(172, L, R, 0.9); g.save(); g.beginPath(); g.rect(L, -400, R - L, 570); g.clip(); J.sun(286, lerp(196, 62, k), 24, now); g.restore(); hills(178, L, R, 0.8); g.fillStyle = dry > 0.5 ? '#2c2734' : '#1a2a3c'; g.fillRect(L, 176, R - L, 500); seg(L, 176, R, 176, PALE, 0.6, 1.1);
      // 热气一丝丝往上冒，草黄了，花一瓣瓣掉到地上
      for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 60], x = L + a * (R - L), t = (now * 0.2 + b) % 1, pts = []; for (let m = 0; m < 9; m++) pts.push([x + Math.sin(m * 0.9 + now * 2 + n) * 3, 190 - t * 60 - m * 5]); path(pts); ink('255,206,140', 0.6 * k * Math.sin(Math.PI * t), 1.2); }
      J.grass(186, 266, now, dry, 210); BLOOM.slice().sort((a, b) => a[1] - b[1]).forEach(([x, y, h], n) => J.flower(x, y, h, now, cl(dry * 1.25 - (n % 4) * 0.08), n));
    },
    rich({ s, now }) {
      J.day(0.55); hills(166, L, R, 0.9); ground(164, 0.5); const w = cl(s / 5), go = ease(w), X = lerp(20, 214, go), f = ramp(s, 3.6, 6.8); V.road((t) => [lerp(-420, 820, t), 232], 62, 62); V.jerusalem(348, 164, 0.3, now, { lit: 0.6 }); palm(34, 176, 54, 0.8);
      // 赶着驴队去做买卖，走到半路，光就暗下去，只剩一圈；货还在驴背上
      steps(-60, 246, X, 246, 1, FAIR); [[70, 0], [122, 1], [-62, 2], [-116, 3]].forEach(([d, n]) => { const x = X + d, y = 236 + (w < 1 ? hop(now, 1, n) : 0); D.donkey(x, y, 0.86, 1, now, 0.12); J.sack(x - 12, y - 34, 0.72); J.bale(x + 8, y - 38, 20, 17, 1); });
      haze(X, 226, 50, 0.7 * (1 - f), FAIR); light(X, 226 + (w < 1 ? hop(now, 1) : 0), 9.5, FAIR, 1 - f); ring(X, 226, 9.5, FAIR, 0.75 * f, 1.4); for (let n = 0; n < 12; n++) { const t = cl(f * 1.5 - n * 0.04); if (t > 0 && t < 1) { ell(X + Math.sin(n * 2.4) * (8 + t * 24), 226 - t * 44, 1.6, 1.6); fill(`rgba(${FAIR},${1 - t})`); } }
    },
    crown({ s, now }) {
      sky(1); const H = 214; hills(H - 10, L, R, 0.8); god(230, -10, 44, now); ground(H - 6); for (const [x, h] of [[-160, 40], [-90, 34], [-20, 44], [36, 36], [84, 42], [128, 32]]) J.thorn(x, H + 26, h, now); for (const [x, w] of [[8, 30], [60, 24], [106, 28], [-60, 30]]) J.rock(x, H + 34, w, w * 0.6);
      // 从荆棘和石头里走出来的人，头上落下一顶叶子编的冠冕
      const w = ramp(s, 0, 2.6), x = lerp(70, 230, w), k = ramp(s, 2.6, 5.2), y = H + 12 + hop(now, w < 1); steps(-40, H + 24, x - 6, H + 24, 1, LAMP); haze(x, y, 60, 0.5 + 0.5 * k); fall(200, 260, 10, 180, now, 1, 22); man(x, y, 11);
      const cy = lerp(20, H - 26, k); haze(230, cy, 80, 0.8); N.wreath(230, cy, 30, 1); if (k > 0.98) for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU + now * 0.1; seg(230 + Math.cos(t) * 46, cy + Math.sin(t) * 46, 230 + Math.cos(t) * 56, cy + Math.sin(t) * 56, GOLD, 0.9, 1.4); }
      D.tree(396, H + 6, 0.62, now); J.house(-250, H + 20, 80, 60, 0.6); J.house(560, H + 20, 80, 60, 0.6);
    },
    blame({ s, now }) {
      sky(1); const H = 222; hills(H - 12, L, R, 0.8); god(200, 26, 40, now); ground(H - 8); const k = ramp(s, 0.4, 2.4);
      // 他指着上头说话；红黑的烟是从他自己脚边冒出来的，升到半空就散了，碰不到金光
      for (let n = 0; n < 11; n++) { const top = lerp(0, 112, ramp(s, 1 + n * 0.12, 5)), pts = []; for (let m = 0; m <= 18; m++) { const q = m / 18; pts.push([196 + (n - 5) * (5 + q * 9) + Math.sin(q * 6 - now * 1.6 + n * 1.7) * (3 + q * 9), 222 - q * top]); } for (let m = 0; m < 18; m++) { path([pts[m], pts[m + 1]]); ink(n % 2 ? '190,60,56' : '84,30,40', 0.9 * (1 - m / 18), 8 - m * 0.2); } }
      M.say(196, 216, -Math.PI / 2, LAMP, k * (1 - ramp(s, 2.6, 4.4)), now, 90, 4); man(196, 220, 12); light(196, 220, 6 * ramp(s, 0.6, 2) + 0.1, RED, 1); haze(196, 224, 40, 0.6 * ramp(s, 1, 3), RED);
      for (const [x, y] of [[60, 236], [92, 248], [318, 238], [352, 250], [-60, 240], [470, 244]]) man(x, y, 5, 0.8); J.house(24, H + 4, 58, 46, 0.6); J.house(380, H + 4, 58, 46, 0.6);
    },
    bait({ s, now }) {
      sky(0.7); const H = 150; hills(H, L, R, 0.8); ground(H - 2, 0.6); V.road((t) => [lerp(-420, 820, t), 184], 44, 44); const k = ramp(s, 1, 5.6);
      // 红绳子的一头长在他自己里面，另一头系在一堆亮晃晃的东西上：他被拖下了路
      const x = lerp(150, 262, k), y = lerp(180, 226, k), tx = 330, ty = 226; steps(-40, 184, 150, 184, 1); g.beginPath(); g.moveTo(150, 188); g.quadraticCurveTo(196, 220, x, y + 8); ink('120,100,96', 0.9 * k, 7);
      for (const [q, h] of [[396, 52], [424, 40], [370, 30]]) J.thorn(q, 214, h, now, 1, '150,96,96'); haze(tx, ty, 60, 0.7 * (0.7 + 0.3 * Math.sin(now * 3)), '255,206,120'); J.coinsAt(tx, ty + 10); J.cup(tx + 26, ty + 12, 24); M.purse(tx - 24, ty + 14, 0.8);
      const sag = lerp(26, 2, cl(s / 1.4)); for (const [c, w] of [['90,20,26', 5.4], [RED, 2.6]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + tx) / 2, (y + ty) / 2 + sag, tx - 14, ty); ink(c, 1, w); } for (let n = 0; n < 5; n++) { const t = (now * 0.5 + n / 5) % 1; ell(lerp(x, tx - 14, t), lerp(y, ty, t), 2.4, 2.4); fill(`rgba(255,150,120,${Math.sin(Math.PI * t)})`); }
      man(x, y, 11); light(x, y, 4.4, RED, 1); [[60, 0], [300, 1], [-90, 2], [480, 3]].forEach(([a, n]) => { const X = a + 50 * k * (n % 2 ? 1 : -1), Y = 168 - 6 * k; path([[X, Y], [X + (n % 2 ? 46 : -46), Y - 8]]); ink(RED, 0.8, 1.6); man(X, Y, 5, 0.9); light(X, Y, 2, RED, 1); });
    },
    birth({ s, now }) {
      sky(0.55); const H = 210; hills(H - 10, L, R, 0.7); ground(H - 6); const a = ramp(s, 0.2, 2), b = ramp(s, 2.2, 5), c = ramp(s, 5, 7.4);
      // 从左到右：欲望怀着一点东西；生下来，长成一大团黑影；影子盖过去，人只剩一圈
      haze(66, 178, 60, 0.6, RED); man(66, 176, 17, 1, '150,40,52'); ring(66, 176, 17, RED, 1, 1.8); light(66, 176, 2 + 7 * a, '255,150,120', 1); steps(92, 196, 160, 196, b, RED); haze(188, 176, 90 * b, 0.8 * b, RED); [[112, 186, 7, 0], [144, 180, 17, 0.35], [204, 166, 38, 0.7]].forEach(([x, y, q, d]) => { const k = cl((b - d) / 0.3); if (k > 0) J.blob(x, y, q * (0.3 + 0.7 * k), now, k); });
      steps(246, 196, 290, 196, c, RED); const d = strew(77, 7, 286, 380, 180, 238, 26); d.forEach(([x, y], n) => { const k = cl(c * 1.6 - n * 0.1); man(x, y, 6, 1 - k); ring(x, y, 6, PALE, 0.8 * k, 1.4); }); fade(c, () => { const q = g.createRadialGradient(334, 200, 4, 334, 200, 90); q.addColorStop(0, 'rgba(3,4,9,0.7)'); q.addColorStop(1, 'rgba(3,4,9,0)'); g.fillStyle = q; g.fillRect(240, 100, 190, 190); }); const wx = 334; seg(wx, 172, wx - 2, 104, '150,140,150', 0.9, 3); for (const [y, e, l] of [[128, -1, 22], [118, 1, 26], [140, 1, 18], [108, -1, 16]]) seg(wx - 1, y, wx + e * l, y - 16, '150,140,150', 0.9, 1.8); for (let n = 0; n < 9; n++) { const t = cl(c * 1.5 - n * 0.06), [p, q] = RND[n + 90]; ell(wx + (p - 0.5) * 56 * (1 + t * 0.3), lerp(92 + q * 26, 178 + q * 6, t * t), 6, 3.4, p * 3 + t); fill(c > 0.6 ? '#4a4040' : '#2d5c54'); ink(c > 0.6 ? '140,120,110' : LEAF, 0.9, 0.9); }
    },
    gifts({ s, now }) {
      sky(1); const H = 216; hills(H - 12, L, R, 0.8); god(200, -4, 56, now); ground(H - 8);
      fall(60, 340, 20, H, now, 0.9, 50);
      const I = [[52, 232, () => J.loaf(0, 0, 2.1)], [116, 246, () => { J.grapes(0, -22, 1.4); J.leaf(0, -24, -0.6, 1.3); }], [186, 240, () => jar(0, 0, 40, 1)], [246, 250, () => M.sheaf(0, 0, 1.15)], [308, 238, () => M.basket(0, 0, 1.3, 1)], [360, 246, () => J.sheep(0, 0, 1.15, now)]];
      I.forEach(([x, y, f], n) => { const k = ease(cl((s - 0.3 - n * 0.75) / 2.6)), X = lerp(200 + (x - 200) * 0.25, x, k), Y = lerp(30, y, k); if (k <= 0.01) return; haze(X, Y - 14, 40, 0.75); fade(cl(k * 5), () => at(X, Y, 0, f)); });
      [[84, 220], [152, 226], [220, 222], [280, 222], [338, 216], [-70, 230], [-150, 238], [470, 230], [560, 238]].forEach(([x, y]) => man(x, y, 5));
    },
    shadow({ s, now }) {
      const k = cl(s / 7), t = lerp(-1, 1, k), sx = 200 + t * 175, sy = 70 + t * t * 56; J.day(0.5 - Math.abs(t) * 0.1); god(200, 0, 60, now); hills(178, L, R, 0.8); g.fillStyle = '#3b3a55'; g.fillRect(L, 176, R - L, 500); seg(L, 176, R, 176, PALE, 0.7, 1.1);
      // 太阳从这边走到那边，房子和树的影子跟着转；上头那团光一动不动
      J.sun(sx, sy, 13, now); const len = 26 + Math.abs(t) * 84, dir = -t; const cast = (x, y, w, z) => { poly([[x - w / 2, y], [x + w / 2, y], [x + w / 2 + dir * len * z * 1.3, y + 36 * z], [x - w / 2 + dir * len * z * 1.3, y + 36 * z]], 'rgba(6,8,20,0.8)'); };
      for (const [x, y, w, h, z] of [[116, 208, 62, 54, 1], [-120, 208, 70, 60, 1], [540, 208, 70, 60, 1]]) { cast(x, y, w, z); J.house(x, y, w, h, 0.3); } cast(214, 212, 8, 1); palm(214, 214, 76, 1); cast(312, 208, 46, 0.9); J.house(312, 208, 46, 40, 0.3); man(252, 226, 6); cast(-20, 212, 8, 1); palm(-20, 214, 70, 0.9); cast(440, 212, 8, 1); palm(440, 214, 74, 0.9);
    },
    first({ s, now }) {
      sky(0.9); hills(150, L, R, 0.8); god(200, -6, 46, now); ground(148, 0.4); const k = ramp(s, 1.4, 4.4);
      // 说出来的话像一圈圈金光落到田里；一大片还是青的，最前面一把先熟了
      for (let n = 0; n < 4; n++) { const t = (now * 0.26 + n / 4) % 1; g.beginPath(); g.arc(200, -30, 50 + t * 190, Math.PI * 0.36, Math.PI * 0.64); ink('255,226,158', 0.85 * Math.sin(Math.PI * t), 2); }
      for (let r = 0; r < 5; r++) for (let x = L + (r % 2) * 7; x < R; x += 15) { const y = 176 + r * 16, near = r >= 3 && Math.abs(x - 200) < 46; J.wheat(x + RND[(r * 31 + Math.floor((x - L) / 15)) % 400][0] * 6, y, 30 + r * 4, now, near ? 1 : 0.7, near && k > 0.3 + Math.abs(x - 200) / 100 ? '255,222,140' : '116,170,140'); }
      haze(200, 216, 80, 0.8 * k); const up = ramp(s, 4.2, 6.4); if (up > 0) { haze(200, 200 - 60 * up, 56, up); at(200, 236 - 60 * up, 0, () => { g.scale(1.7, 1.7); M.sheaf(0, 0, 1); }); } [[126, 252], [154, 258], [246, 258], [276, 252]].forEach(([x, y]) => { man(x, y, 6, 1); J.whole(x, y, 11, k); });
    },
    talk({ s, now, p, B }) {
      const H = 208, r = p.rage; sky(0.9); hills(H - 12, L, R, 0.8); ground(H - 8); D.tree(386, H + 2, 0.95, now); J.house(8, H + 2, 66, 54, 0.8); J.house(-120, H + 10, 86, 64, 0.8); J.house(530, H + 10, 86, 64, 0.8);

      const late = !!B.p.rage, L0 = [104, H + 2], R0 = [296, H + 2]; J.table(200, H + 24, 50, 18); 
      // 右边的话一道接一道，左边都听进去；轮到自己，隔了好久才说一句。发起火来，桌上的罐子就碎了，话也断了
      if (!late) { for (let n = 0; n < 5; n++) { const t = (now * 0.5 + n / 5) % 1; g.beginPath(); g.arc(296, H - 2, 14 + t * 164, Math.PI - 0.4, Math.PI + 0.16); ink(LAMP, 0.95 * Math.sin(Math.PI * t), 1.7); } const b = cl((s - 4.8) / 2.4); if (b > 0) { g.beginPath(); g.arc(104, H - 2, 14 + b * 74, -0.5, 0.2); ink('255,226,158', 1, 2.2); } jar(200, H + 22, 40, 1); ring(...L0, 17, '255,226,158', 0.8, 1.3); }
      else { const br = ramp(s, 1, 1.8); if (br < 0.5) jar(200, H + 22, 40, 1); else for (let n = 0; n < 9; n++) { const [a, b, c] = RND[n + 120], q = cl((s - 1.4) / 0.9), x = 200 + (a - 0.5) * 90 * q, y = H + 14 + (32 + b * 10) * q * q - Math.sin(Math.PI * q) * 16; at(x, y, c * 6 * q, () => poly([[-6, 3], [-3, -5], [5, -3], [6, 4]], '#6a4a34', CLAY, 1, 1.1)); }
        haze(...L0, 70 * r, 0.8 * r, RED); for (let n = 0; n < 7; n++) J.flame(L0[0] + (n - 3) * 5, L0[1] + 5, (44 - Math.abs(n - 3) * 9) * r * (0.9 + 0.1 * Math.sin(now * 6 + n)), 6, now * 5 + n, n % 2 ? '236,110,70' : '200,50,50', 0.9 * r); const q = ramp(s, 1.6, 4.6); R0[0] = lerp(296, 366, q); R0[1] = H + 2 + 20 * q; steps(310, H + 30, R0[0], H + 30, q); }
      man(...L0, 10, 1 - r); light(...L0, 10, RED, r); man(...R0, 9);
    },
    shed({ s, now }) {
      sky(0.9); const H = 214; hills(H - 12, L, R, 0.8); god(276, -14, 40, now); g.fillStyle = EARTH; g.fillRect(L, H - 8, R - L, 500); seg(L, H - 8, R, H - 8, PALE, 0.8, 1.2); const a = ramp(s, 0.3, 2.6), b = cl((s - 2.4) / 1.8), c = ramp(s, 4.2, 7.4);
      // 一件沾满泥的外袍脱在架子上，光离它远远的走开，一粒金的种子落进它底下的土里，长成苗
      seg(44, H + 14, 44, 88, WOODEN, 1, 3.4); seg(152, H + 14, 152, 88, WOODEN, 1, 3.4); M.cloak(98, 88, 92, 96, '#4a3830', '190,150,120', now); for (const [x, y, r] of [[70, 128, 9], [104, 116, 7], [122, 146, 11], [92, 160, 8], [68, 166, 6], [102, 138, 5], [126, 118, 5]]) { ell(x, y, r, r * 0.8, x); fill('#1c1418'); ink('120,80,70', 0.8, 0.9); seg(x, y + r * 0.7, x, y + r * 0.7 + 8, '90,58,50', 0.9, 2); } ell(98, H + 16, 52, 7); fill('#17101a');
      const x = lerp(190, 262, a), y = lerp(H - 6, 178, a); if (a > 0.1) steps(190, H + 14, x, H + 14, a); const Y = lerp(-6, H + 12, b * b); ell(276, H + 16, 46, 10); fill('#3a3038'); ink(CLAY, 0.8, 1.1); if (b > 0 && c < 0.6) { haze(276, Y, 26, 1); ell(276, Y, 3.6, 5); fill('rgb(255,232,170)'); }
      haze(276, H - 20, 76, 0.75 * c); J.sprout(276, H + 14, 70, c); man(lerp(x, 236, c), lerp(y, H - 2, c), 10); J.whole(262, H - 20, 56, c);
    },
    hear({ s, now }) {
      const FY = 196, k = ramp(s, 1.6, 5.8); J.hall(now, { door: 330, open: 0.9, FY }); J.desk(96, 236, 1, 1.15); james(56, 190, 7, now, 0); man(62, 208, 7); M.say(100, 170, -0.1, FAIR, 0.95, now, 200, 5);
      // 大家都坐在石凳上听；听完，有的起身走出门去做，有的还坐着，光慢慢变空
      [[160, 178, 0], [196, 166, 1], [226, 178, 0], [260, 166, 1], [180, 228, 0], [238, 234, 1], [280, 226, 0]].forEach(([x, y, go], n) => { if (go) { const t = cl(k * 1.3 - (2 - Math.floor(n / 2)) * 0.12); const X = lerp(x, 330, t), Yy = lerp(y, 190, t) + hop(now, t > 0 && t < 1, n); if (t < 0.98) { man(X, Yy, 6.4); } steps(x, y + 22, X, lerp(y + 22, 200, t), t, GOLD, 0.8); } else { man(x, y, 6.4, 1 - 0.55 * k); ell(x, y, 4.4 * k, 4.4 * k); fill('#0b1022'); ring(x, y, 6.6, LAMP, 0.6 * k, 1); } });
      haze(330, 170, 60, 0.5 + 0.4 * k); [[318, 190], [334, 194], [344, 188]].forEach(([x, y], n) => { const a = ramp(s, 4.6 + n * 0.3, 5.6 + n * 0.3); man(x, y - 4 - n * 3, 6.4, a, '255,226,158'); }); for (const x of [-90, -210, -300, 460, 610, 700]) man(x, FY - 22, 5.6, 0.7);
    },
    glass({ s, now, p, B }) {
      const FY = 214, gone = !!B.p.gone, w = gone ? ramp(s, 0.4, 4.4) : 0, x = lerp(286, 372, w), y = gone ? lerp(128, 206, cl(w * 1.6)) : 128, f = gone ? ramp(s, 0.6, 2.6) : 0, look = gone ? 1 : ramp(s, 0.4, 2.2); V.room(now, { FY }); J.lamp(40, 206, 1.1, now); jar(-60, FY + 14, 54, 0.8); jar(460, FY + 14, 56, 0.8);
      // 他的样子：蓝白的一点光，外面一圈金、一圈桃色。镜子里照出同一个样子；走开以后，镜子空了，他自己那两圈也没了
      const self = (X, Y, a, z = 1) => { haze(X, Y, 46 * z, 0.5 * a, LAMP); man(X, Y, 10 * z, a); ring(X, Y, 17 * z, GOLD, a, 2.2); ring(X, Y, 24 * z, JAMES, a, 1.8); for (const [dx, dy] of [[0, -31], [-8, -29], [8, -29]]) { ell(X + dx * z, Y + dy * z, 2.2, 2.2); fill(`rgba(${GOLD},${a})`); } };
      J.mirror(150, 118, 66, FY + 8, () => { haze(150, 118, 62, 0.4 * (1 - f), FAIR); self(150, 124, look * (1 - f), 1.05); }); if (!gone) for (let n = 0; n < 4; n++) { const t = (now * 0.5 + n / 4) % 1; seg(lerp(262, 220, t), 128, lerp(262, 220, t) - 8, 128, FAIR, 0.9 * look * Math.sin(Math.PI * t), 1.6); }
      if (gone) steps(290, FY + 6, x, FY + 6, w); fade(1 - f, () => self(x, y, 1)); fade(f, () => { man(x, y + hop(now, w < 1), 10, 0.55); });
    },
    law({ s, now }) {
      sky(0.9); const H = 222; hills(H - 12, L, R, 0.7); ground(H - 8); haze(150, 116, 160, 0.6); J.scroll(150, 112, 200, 142, 1, 1); const rows = 13, t = cl(s / 4.2), r = Math.min(rows - 0.01, t * rows), go = ramp(s, 4.8, 7.6);
      // 一行一行凑近了看，看完也不走；拴在脚上的绳子断了，他就去做：把水罐和饼送到邻舍门口
      const rx = 74 + (r % 1) * 152, ry = 52 + Math.floor(r) * 10; if (t < 1) { haze(rx, ry, 34, 0.9); man(rx, ry + 6, 7); } const cut = ramp(s, 3.6, 4.6); J.house(352, H + 18, 70, 60, 0.2 + 0.8 * ramp(s, 6.6, 7.8)); man(330, H + 26, 5, 1);
      seg(214, H + 24, 214, H + 6, WOODEN, 1, 4); for (const e of [0, 1]) { g.beginPath(); g.moveTo(e ? 214 : 226, H + 12 + 10 * cut * e); g.quadraticCurveTo(e ? 218 : 236, H + 26, e ? 222 : 246, H + 22); ink(CLAY, 1, 2.4); }
      if (t >= 1) { const x = lerp(226, 304, go), y = lerp(180, H + 16, cl(go * 2)); haze(x, y, 50, 0.8); man(x, y + hop(now, go > 0 && go < 1), 9); J.whole(x, y, 15, 1); steps(236, H + 30, x, H + 30, go, GOLD); jar(x + 16, y + 10, 20, 1); J.loaf(x - 16, y + 10, 1.1); }
    },
    empty({ s, now }) {
      const FY = 208; J.hall(now, { FY }); const k = ramp(s, 1, 3.6); J.desk(286, 244, 1, 1.2); at(352, 240, 0, () => { box(-9, -34, 18, 34, '#39425f', STONE, 1, 1.2); J.bowl(0, -32, 15, '236,140,72'); for (let n = 0; n < 4; n++) { const pts = []; for (let m = 0; m < 16; m++) pts.push([(n - 1.5) * 4 + Math.sin(m * 0.5 + now + n) * (1 + m * 0.5), -44 - m * 7]); path(pts); ink('214,222,244', 0.45, 1.5); } });
      // 站在书卷和香炉旁边的人：嘴里冲出来的话全是红的，马勒扔在地上没用；他自己中间是空的
      for (let n = 0; n < 5; n++) N.strand(200, 176, [20, 34, 44, 90, 8][n], [86, 132, 182, 62, 222][n], ramp(s, 0.6 + n * 0.3, 2.8 + n * 0.3), now * 1.6, RED, 1, 9, 0.16 + n * 0.02, 2.2, n % 2); haze(200, 176, 70, 0.4, LAMP); man(200, 176, 19); ell(200, 176, 15 * k, 15 * k); fill('#070b17'); ring(200, 176, 19, LAMP, 0.9, 1.4); J.bridle(150, 236, 1.5); [[60, 246], [30, 214]].forEach(([x, y], n) => man(lerp(x + 24, x, k), y, 5.4, 0.85));
    },
    widow({ s, now }) {
      sky(0.8); const H = 218; hills(H - 14, L, R, 0.7); ground(H - 10); const w = ramp(s, 0.2, 4), k = ramp(s, 4, 6.4);
      // 屋顶塌了一角的小屋里，一个寡妇和几个孩子，只有一点点光；有人提着灯、带着饼和油来了，屋里就亮了
      haze(270, H - 26, 130, 0.85 * k); poly([[190, H + 10], [190, H - 78], [238, H - 82], [262, H - 66], [286, H - 74], [312, H - 92], [354, H - 92], [354, H + 10]], '#1b2747', PALE, 1, 1.6); poly([[204, H + 6], [204, H - 58], [340, H - 58], [340, H + 6]], k > 0.02 ? `rgba(120,84,60,${0.25 + 0.6 * k})` : '#0a0f20', CLAY, 0.8, 1.2); for (const [a, b] of [[250, H - 90], [276, H - 82], [240, H + 16], [262, H + 18]]) J.rock(a, b + 4, 13, 8); for (let n = 0; n < 5; n++) seg(196, H - 70 + n * 16, 203, H - 70 + n * 16, PALE, 0.4, 0.8);
      M.stick(326, H + 4, 0.06, 40, 0.9); man(296, H - 20, 8, 0.35 + 0.65 * k, '236,214,250'); [[262, H - 12, 5], [276, H - 4, 4.4], [314, H - 6, 4.6]].forEach(([x, y, r]) => man(x, y, r, 0.35 + 0.65 * k)); J.bowl(280, H + 4, 9, null);
      const x = lerp(10, 226, w), y = H + 4 + hop(now, w < 1); steps(-40, H + 20, x, H + 20, 1, GOLD, 0.8); J.lamp(x + 20, y + (w < 1 ? 2 : 0), 0.8, now); haze(x, y - 8, 50, 0.6); man(x, y - 10, 9); M.basket(x - 22, y + 8, 0.95, 0); J.loaf(x - 27, y - 4, 1); J.loaf(x - 17, y - 5, 1); jar(x - 40, y + 10, 24, 1); J.house(60, H - 8, 50, 40, 0.8); J.house(-120, H + 4, 84, 60, 0.8); J.house(520, H + 4, 84, 60, 0.8);
    },
    mud({ s, now }) {
      sky(0.6); const H = 176; hills(H - 8, L, R, 0.6); ground(H - 4, 0.6); for (const [x, w, h] of [[36, 72, 78], [118, 60, 62], [258, 66, 84], [346, 74, 66], [-60, 80, 84], [-170, 80, 70], [470, 84, 80], [580, 80, 70]]) J.house(x, H + 8, w, h, 0.8); g.fillStyle = '#2a2226'; g.fillRect(L, H + 20, R - L, 500); seg(L, H + 20, R, H + 20, CLAY, 0.6, 1.2);
      // 一条满是泥水的街：别人身上都溅黑了，他一路走过去，泥点沾不上
      for (const [x, y, w] of [[70, 226, 40], [190, 240, 54], [310, 224, 42], [-80, 232, 60], [450, 236, 60], [600, 228, 50], [-220, 238, 56]]) { ell(x, y, w, w * 0.2); fill('#120d12'); ink('150,110,90', 0.9, 1.2); ell(x - 6, y - 1, w * 0.6, w * 0.1); ink('150,110,90', 0.5, 0.8); }
      const w = cl(s / 6.6), x = lerp(20, 330, w), y = 214 + hop(now, w < 1); steps(-20, 232, x, 232, 1, FAIR, 0.8); haze(x, y, 70, 0.9, FAIR); man(x, y, 10.5, 1, FAIR); J.whole(x, y, 22, 1, FAIR); for (let n = 0; n < 16; n++) { const t = (now * 0.8 + n * 0.29) % 1, e = n % 2 ? 1 : -1, d = 23 + Math.abs(Math.sin(n)) * 4, X = x + e * lerp(66, d, t < 0.5 ? t * 2 : 2 - t * 2), Y = lerp(232, 196 + (n % 5) * 6, Math.sin(Math.PI * t)); ell(X, Y, 2.6, 2.6); fill('#4a3428'); ink('190,140,110', 1, 0.9); }
      [[60, 204], [146, 208], [240, 200], [-60, 208], [420, 208], [540, 204]].forEach(([a, b], n) => { man(a, b, 6.4, 0.5); for (const [dx, dy] of [[-3, -2], [2, 1], [-1, 4], [4, -3], [-10, 3], [10, -4]]) { ell(a + dx, b + dy, 2.2, 1.6); fill('#5a3e30'); } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
