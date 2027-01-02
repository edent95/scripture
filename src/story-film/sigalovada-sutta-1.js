// 《善生经》全经的画面。开头结尾有一点情节（城外礼拜六方、佛路过、最后归依），中间只画经文自己列的东西，不加人、不加事。
// 从头到尾同一套说法（画笔照《吉祥经》）：佛 = 带一圈光芒的金光（不画样子）；辛伽罗和经文里说的「他」= 稍大的蓝白光，做对了外面多一圈金环；
// 父母 = 橙（过世的父亲只剩一圈）；老师 = 青；妻子 = 淡粉，孩子 = 小金点；真心的朋友 = 淡绿；奴仆和雇工 = 小的蓝白；沙门和婆罗门 = 淡金；
// 像朋友的人、坏朋友 = 暗红加红圈；钱财 = 一堆金粒。方位：画面朝北看，东在右、西在左，北往远处、南往近处，上下照直。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, seeded, makeFilm } from './kit.js';
import { DARK, LEAF, ORA, PINK, RED, SAGE, WHITE, brushes } from './mangala-sutta-kit.js';

const FOOL = '196,112,98', TEAL = '130,214,220', COIN = '255,226,158';
const b = (at, set, dur, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('名叫辛伽罗', 'dawn', 6),
  b('他合着掌', 'dawn', 7, { bow: 1 }),
  b('进王舍城去乞食', 'dawn', 7, { bow: 1, come: 1 }),
  b('我父亲临死的时候', 'dawn', 6.5, { bow: 1, come: 1, dad: 1 }),
  b('在圣者的规矩里', 'dawn', 6.5, { bow: 1, come: 1, dad: 0.35, no: 1 }),
  b('杀生，拿别人没有给的东西', 'stain', 7.5),
  b('人作恶有四种缘故', 'way', 7.5, { pull: 1, ph: 0.9 }),
  b('像上半月的月亮', 'way', 7.5, { pull: 0, ph: 1.5 }),
  b('让财产流失的口子有六个', 'leak', 8),
  b('沉迷喝酒有六种害处', 'drink', 7.5),
  b('妻子儿女没人看护', 'night', 7.5),
  b('哪里有跳舞', 'shows', 7),
  b('赢了，招人怨恨', 'dice', 7.5),
  b('嘴上说「太冷了」', 'field', 7.5, { day: 0.93 }),
  b('不比一根草重', 'field', 8, { day: 0.93, work: 1, day2: 0.7 }),
  b('只知道拿的人', 'take', 7.5),
  b('光会说的人', 'talk', 7.5),
  b('专拣好听的说的人', 'flatter', 7.5),
  b('一起败家的同伴', 'ruin', 7),
  b('像避开一条有危险的路', 'avoid', 7.5),
  b('肯帮忙的朋友', 'help', 7.5),
  b('苦乐都在一起的朋友', 'stay', 7.5),
  b('指点益处的朋友', 'guide', 7.5),
  b('关怀人的朋友', 'care', 7.5),
  b('像蚂蚁窝一点点堆高', 'heap', 7.5, { up: 1 }),
  b('一份自己用', 'heap', 7.5, { up: 1, four: 1 }),
  b('东方，要认作父母', 'six', 8, { n: 6 }),
  b('东方是父母', 'east', 8),
  b('南方是老师', 'south', 8),
  b('西方是妻子', 'west', 8),
  b('北方是朋友和同伴', 'north', 8),
  b('下方是奴仆和雇工', 'below', 8),
  b('上方是沙门和婆罗门', 'above', 8),
  b('每一方都这样照应到了', 'whole', 7.5, { back: 1, cover: 1 }),
  b('那根车销', 'pin', 7),
  b('母亲就得不到孩子的敬重', 'pin', 7, { out: 1 }),
  b('把翻倒的东西扶正', 'dark', 8),
  b('我归依世尊', 'end', 8, { join: 1 }),
];
const START = Object.fromEntries(BEATS.map((x) => [x.set, {}]));
Object.assign(START, { dawn: { bow: 0, come: 0, dad: 0, no: 0 }, way: { pull: 0, ph: 0.5 }, field: { day: 0, work: 0, day2: 0 }, heap: { up: 0, four: 0 }, six: { n: 0 }, whole: { back: 0, cover: 0 }, pin: { out: 0 }, end: { join: 0 } });

const HEAP = (() => { const r = seeded(91); return Array.from({ length: 60 }, () => [r(), r()]); })();
const BAM = (() => { const r = seeded(23); return Array.from({ length: 32 }, (_, m) => [352 + m * 15 + r() * 8, 156 + r() * 100, 76 + r() * 70, r()]); })();
/** 六方：他站在 C，六条线的另一头。东、南、西、北、下、上，照经文的先后 */
const C = [178, 170], ENDS = [[262, 170], [130, 210], [86, 170], [228, 134], [178, 238], [178, 80]], TINT = [ORA, TEAL, PINK, LEAF, LAMP, SAGE];
/** 被拿走的家什：[种类, 原来的 x, 高] */
const GOODS = [['jar', 52, 34], ['jar', 78, 28], ['bale', 150, 22], ['bowl', 176, 0], ['bale', 122, 18], ['jar', 28, 24]];

const sets = (K0) => {
  const K = brushes(K0);
  const { g, at, along, bale, bowl, buddha, curve, dash, dawn, dim, ell, fill, flame, flower, glow, grass, ground, hills, hut, ink, jar, lamp, light, part, path, ring, road, seat, seg, shape, sky, smoke, spokes, steps, thorns, tree } = K;
  let turn = 0, was = 0;
  const spin = (now, v) => { turn += cl(now - was, 0, 0.1) * v; was = now; return turn; };
  const land = (gy, clear = 0.9, c) => { sky(clear); hills(gy - 2, 0.7); ground(gy, c); };
  /** 经文里说的「他」。good：做对了多少，外面的金环就有多亮；a 暗下去多少 */
  const me = (x, y, now, good = 0, k = 1, a = 1) => dim(a, () => { glow(x, y, 46 * k, 40 * k, GOLD, 0.3 * good); light(x, y, 5.6 * k * (1 + 0.04 * Math.sin(now * 2.2)), LAMP, 1); ring(x, y, 11 * k, LAMP, 0.75 * (1 - good), 1); ring(x, y, 12.5 * k, GOLD, good, 1.6); });
  const folk = (x, y, c = LAMP, r = 4, a = 1) => light(x, y, r, c, a);
  const rogue = (x, y, r = 4.6, a = 1) => { light(x, y, r, FOOL, a); ring(x, y, r + 5, RED, 0.75 * a, 1); };
  const pal = (x, y, r = 4.8, a = 1) => { light(x, y, r, LEAF, a); ring(x, y, r + 5, LEAF, 0.6 * a, 1); };
  /** 一根线从 a 画到 b，画到 q 为止；beads 颗珠子沿着线走 */
  const thread = (ax, ay, bx, by, c, q, sag = -20, now = 0, beads = 0, a = 0.85, w = 1.2) => { if (q <= 0.01) return; const line = curve(ax, ay, (ax + bx) / 2, (ay + by) / 2 + sag, bx, by); path(part(line, q)); ink(c, a, w); if (q > 0.97) for (let m = 0; m < beads; m++) { const [x, y] = along(line, (now * 0.1 + m / beads) % 1); ell(x, y, 2.3, 2.3); fill(`rgba(${c === GOLD ? COIN : c},1)`); } };
  /** 钱财：一堆金粒，n 粒 */
  const pile = (x, y, n, k = 1) => { if (n < 0.5) return; const W = 7 * Math.sqrt(n) * k, H = 3.4 * Math.sqrt(n) * k; glow(x, y - H * 0.4, W * 0.9 + 6, H + 8, GOLD, 0.3); for (let m = 0; m < Math.min(60, Math.round(n)); m++) { const v = HEAP[m][1] ** 1.7; ell(x + (HEAP[m][0] - 0.5) * W * (1 - v), y - 2 * k - v * H, 2.2 * k, 1.7 * k); fill('#caa052'); ink(COIN, 0.95, 0.7); } };
  /** 这一方遮护好了：上面罩一道金弧 */
  const cover = (x, y, rx, ry, a) => { if (a <= 0.01) return; glow(x, y - ry * 0.3, rx, ry, GOLD, 0.16 * a); g.beginPath(); g.ellipse(x, y, rx, ry, 0, Math.PI, Math.PI * (1 + a)); ink(GOLD, 0.95, 1.7); };
  const blot = (x, y, r, n) => { g.beginPath(); for (let q = 0; q <= 14; q++) { const t = (q / 14) * TAU, rr = r * (0.8 + 0.22 * Math.sin(t * 3 + n * 2.1) + 0.1 * Math.sin(t * 5 + n)); g.lineTo(x + Math.cos(t) * rr, y + Math.sin(t) * rr * 0.85); } g.closePath(); fill('rgba(112,40,38,0.9)'); ink(RED, 1, 1.1); };
  /** 月亮：ph 0 新月 → 0.5 满月 → 1 新月。上半月亮在右边，下半月亮在左边 */
  const luna = (x, y, r, ph) => { const f = 0.5 - 0.5 * Math.cos(ph * TAU), side = ((ph % 1) + 1) % 1 < 0.5 ? 1 : -1; glow(x, y, r * 3.6, r * 3.6, GOLD, 0.06 + 0.24 * f); ell(x, y, r, r); fill('#141d38'); g.save(); ell(x, y, r, r); g.clip(); g.beginPath(); g.arc(x, y, r, -Math.PI / 2, Math.PI / 2, side < 0); g.ellipse(x, y, Math.abs(1 - 2 * f) * r, r, 0, Math.PI / 2, -Math.PI / 2, f > 0.5 ? side < 0 : side > 0); g.closePath(); fill('#e9d7a6'); g.restore(); ring(x, y, r, GOLD, 0.45 + 0.45 * f, 1); };
  const die = (x, y, r, n) => at(x, y, r, () => { g.beginPath(); g.rect(-5, -5, 10, 10); fill('#d9cfae'); ink(COIN, 1, 0.8); for (const [dx, dy] of [[[0, 0]], [[-2, -2], [2, 2]], [[-2.5, -2.5], [0, 0], [2.5, 2.5]], [[-2, -2], [2, -2], [-2, 2], [2, 2]]][n]) { ell(dx, dy, 1, 1); fill('#3a2c2a'); } });
  const drum = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); shape([[-15, -30], [-20, -14, -13, 0], [13, 0], [20, -14, 15, -30]]); g.closePath(); fill('#3a2c3e'); ink(ORA, 0.95, 1.3); for (const q of [-9, -3, 3, 9]) seg(q, -28, q * 1.2, -1, ORA, 0.4, 0.7); ell(0, -30, 15, 4); fill('#d9cfae'); ink(COIN, 0.9, 1); for (let m = 0; m < 3; m++) { const t = (now * 0.9 + m / 3) % 1; ell(0, -36 - t * 24, 5 + t * 12, 1.6 + t * 3); ink(ORA, 0.85 * (1 - t), 1); } });
  /** 弓形的琴（古印度的 vina 是弓形竖琴） */
  const harp = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); shape([[-22, 0], [-8, 9, 18, 2], [10, -7, -20, -6]]); g.closePath(); fill('#3a2c3e'); ink(ORA, 0.95, 1.2); shape([[-18, -4], [-34, -36, -8, -50], [4, -54, 12, -47]]); ink(ORA, 0.95, 2.2); for (let m = 0; m < 5; m++) { const q = m / 4; seg(lerp(-25, 8, q) + Math.sin(now * 11 + m * 2) * 0.5, lerp(-24, -50, q), lerp(-12, 12, q), -3, COIN, 0.85, 0.6); } });
  /** 木犁：一根弯辕、一个犁头、一个扶手 */
  const ard = (x, y, k = 1, r = 0) => at(x, y, r, () => { g.scale(k, k); shape([[-34, -18], [0, -18, 20, -3]]); ink(ORA, 0.95, 2.4); shape([[20, -3], [27, 4], [14, 2]]); g.closePath(); fill('#3a4a78'); ink(LAMP, 1, 1); seg(12, -9, 4, -32, ORA, 0.95, 2); seg(-1, -32, 9, -32, ORA, 0.95, 2); });
  /** 牛车（侧面），轮子着地的地方在 (x, y)。tilt 陷下去歪多少 */
  const cart = (x, y, roll, tilt = 0) => at(x, y, tilt, () => { seg(-40, -30, 70, -34, PALE, 0.9, 2); seg(70, -42, 70, -26, PALE, 0.9, 2.4); g.beginPath(); g.rect(-42, -48, 66, 18); fill(DARK); ink(PALE, 0.9, 1.2); for (let q = -34; q < 24; q += 8) seg(q, -46, q, -32, PALE, 0.3, 0.6); bale(-24, -48, 24, 16, 0.9); bale(4, -48, 24, 14, 0.9); bale(-10, -63, 24, 14, 0.9); spokes(-8, -20, 20, roll, GOLD, 0.95); });
  const bamboo = (now) => BAM.forEach(([x, y, h, t]) => { const sw = Math.sin(now * 0.7 + t * 9) * 2.4; shape([[x, y], [x + sw * 0.3, y - h * 0.6, x + sw, y - h]]); ink(LEAF, 0.8, 1.7); for (let q = 1; q < 6; q++) { const yy = y - (h * q) / 6, dx = sw * (q / 6) ** 2; seg(x - 1.8 + dx, yy, x + 1.8 + dx, yy, LEAF, 0.95, 0.8); if (q > 2) { const d = q % 2 ? 1 : -1; shape([[x + dx, yy], [x + dx + d * 8, yy - 7, x + dx + d * 16, yy - 1]]); ink(LEAF, 0.7, 0.9); } } });
  /** 六方的另一头是谁 */
  const PARTY = [
    (x, y, a) => { folk(x - 6, y + 2, ORA, 4.8, a); folk(x + 7, y - 3, ORA, 4, a); },
    (x, y, a) => { folk(x, y, TEAL, 5, a); ring(x, y, 10, TEAL, 0.6 * a, 1); },
    (x, y, a) => { folk(x - 3, y - 1, PINK, 4.8, a); folk(x + 8, y + 6, GOLD, 2.2, a); },
    (x, y, a) => { folk(x - 7, y + 2, LEAF, 3.8, a); folk(x + 6, y - 3, LEAF, 3.2, a); },
    (x, y, a) => { folk(x - 8, y - 1, LAMP, 3, a); folk(x + 6, y + 4, LAMP, 2.5, a); },
    (x, y, a) => { folk(x - 6, y + 3, SAGE, 4.4, a); ring(x - 6, y + 3, 9, SAGE, 0.55 * a, 0.9); folk(x + 9, y - 4, SAGE, 3.4, a); },
  ];
  /** 王舍城外的那条路：左边远处是城门，右边是竹林。这一章开头、中间、结尾都回到这里 */
  const plain = ({ now, day = 0, bow = 0, no = 0, come = 0, dad = 0, n = 0, back = 0, cov = 0, join = 0 }) => {
    sky(0.85 - 0.4 * day); dawn(0.28 + 0.27 * day);
    if (day > 0.01) { glow(338, 104, 130, 80, ORA, 0.5 * day); ell(338, 100, 12, 12); fill(`rgba(255,220,160,${day})`); }
    hills(120, 0.7); ground(122, '#131d38');
    g.beginPath(); g.rect(L, 101, 64 - L, 21); fill('#15203c'); ink(PALE, 0.6, 0.9); seg(L, 111, 64, 111, PALE, 0.2, 0.5); for (let x = L + 6; x < 60; x += 9) seg(x, 103, x, 120, PALE, 0.14, 0.5);
    for (const [x, w, h] of [[-250, 34, 14], [-150, 30, 12], [-60, 24, 16], [-10, 16, 9], [44, 14, 8]]) { g.beginPath(); g.rect(x, 101 - h, w, h); fill('#17233f'); ink(PALE, 0.5, 0.8); g.beginPath(); g.rect(x + w / 2 - 1.5, 101 - h + 3, 3, 3.5); fill(`rgba(${GOLD},0.7)`); }
    g.beginPath(); g.rect(12, 103, 20, 19); fill('#060a16'); for (const x of [8, 32]) { g.beginPath(); g.rect(x, 96, 4, 26); fill('#1f2c4d'); ink(GOLD, 0.8, 0.9); } g.beginPath(); g.rect(4, 92, 36, 4.5); fill('#1f2c4d'); ink(GOLD, 0.8, 0.9);
    const P = road(22, 123, 372, 300, 5, 46, { bend: 70 });
    bamboo(now);
    // 过世的父亲：只剩一圈
    if (dad > 0.01) { glow(118, 100, 34, 34, ORA, 0.4 * dad); ring(118, 100, 10, ORA, dad, 1.8); dash(() => thread(124, 109, C[0] - 9, C[1] - 9, ORA, dad, 8, now, 0, dad, 1.3)); }
    // 六条线：还没有人的那一头是空圈
    ENDS.forEach(([x, y], i) => {
      const k = ramp(bow, i / 8, i / 8 + 0.3), on = cl(n - i); if (k <= 0.01) return;
      const draw = () => seg(C[0], C[1], lerp(C[0], x, k), lerp(C[1], y, k), on > 0.5 ? GOLD : no > 0.3 ? PALE : GOLD, on > 0.5 ? 0.9 : lerp(0.85, 0.45, no), 1.3);
      if (no > 0.3 && on < 0.5) dash(draw); else draw();
      if (on < 0.98 && k > 0.9) dash(() => ring(x, y, 7, PALE, (1 - on) * lerp(0.8, 0.5, no), 1), [2, 3]);
      if (on > 0.01) PARTY[i](x, y, on);
      if (back > 0.01) { const o = i === 4 || i === 5 ? 9 : 0; thread(x + o, y + (o ? 0 : 7), C[0] + o, C[1] + (o ? 0 : 7), TINT[i], ramp(back, i / 9, i / 9 + 0.4), o ? 0 : 5, now, 0, 0.9, 1.2); }
      if (cov > 0.01) ring(x, y, 17, GOLD, 0.9 * ramp(cov, i / 9, i / 9 + 0.4), 1.5);
    });
    if (come > 0.01) { const [x, y] = P(lerp(1.06, 0.57, come)); buddha(x, y, now, 0.8); bowl(x + 31, y + 14, 0.55); if (join > 0.01) thread(C[0] + 10, C[1] + 6, x - 22, y - 8, GOLD, join, 12, now, 3, 0.95, 1.5); }
    if (bow < 0.5) { for (let m = 0; m < 5; m++) { const t = (now * 0.8 + m / 5) % 1; ell(C[0] - 8 + m * 4, C[1] + 9 + t * 20, 0.9, 1.7); fill(`rgba(${LAMP},${0.9 * (1 - t) * (1 - bow * 2)})`); } ell(C[0], C[1] + 31, 15, 3.4); ink(LAMP, 0.5 * (1 - bow * 2), 0.8); }
    me(C[0], C[1], now, join);
  };
  /** 岔路：左边一条有危险（荆棘、暗红），右边一条通到天边 */
  const fork = (now) => {
    sky(1); hills(118, 0.7); ground(120);
    const A = road(96, 121, 200, 300, 4, 60, { bend: -44, c: '#1a2038', edge: FOOL, a: 0.85 }), Z = road(310, 121, 200, 300, 4, 60, { bend: 40, edge: GOLD, a: 0.9 });
    for (const [u, d] of [[0.34, -1], [0.5, 1], [0.66, -1], [0.8, 1]]) { const [x, y, w] = A(u); thorns(curve(x + d * w * 1.5, y + 6, x + d * w * 0.4, y - 16 * u, x - d * w * 0.5, y - 2, 8), RED, 0.95, 0.5 + u); }
    return [A, Z];
  };
  /** 陷在泥坑里的车 */
  const rut = (x, y) => { ell(x, y, 36, 6); fill('#0a1022'); ink(PALE, 0.7, 1); for (let q = -2; q <= 2; q++) seg(x + q * 12 - 4, y + 2, x + q * 12 + 4, y + 2, PALE, 0.3, 0.6); };

  const S = {
    dawn: ({ now, p }) => plain({ now, ...p }),
    six: ({ now, p }) => plain({ now, day: 1, bow: 1, come: 1, n: p.n }),
    whole: ({ now, p }) => plain({ now, day: 1, bow: 1, come: 1, n: 6, back: p.back, cov: p.cover }),
    end: ({ now, p }) => plain({ now, day: 1, bow: 1, come: 1, n: 6, back: 1, cov: 0.6, join: p.join }),

    // 四样脏东西沾到一点光上，光变浑；丢掉以后落在地上，光又干净了
    stain({ s }) {
      land(228); const on = (n) => ramp(s, 0.3 + n * 0.45, 1.3 + n * 0.45), off = (n) => ramp(s, 3.6 + n * 0.3, 4.9 + n * 0.3), dirty = on(3) * (1 - off(3)), X = 200, Y = 136;
      glow(X, Y, 96, 84, LAMP, 0.3 * (1 - dirty)); light(X, Y, 14, LAMP, lerp(1, 0.4, dirty)); ring(X, Y, 26, LAMP, 0.7 * (1 - off(3)), 1); ring(X, Y, 27, GOLD, off(3), 1.8);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([dx, dy], n) => { const a = on(n), f = off(n), sx = X + dx * 13, sy = Y + dy * 11; let x = lerp(X + dx * 190, sx, a), y = lerp(Y + dy * 104, sy, a); if (f > 0) { x = lerp(sx, X + dx * (58 + n * 16), f); y = lerp(sy, 222 - (n % 2) * 3, f * f); } if (a > 0) blot(x, y, 10 + n, n); });
    },

    // 正道上的一点光被四根藤拉到路边的荆棘里，月亮一天天亏；回到路上，月亮一天天满
    way({ now, p }) {
      sky(1); luna(314, 60, 17, p.ph); hills(128, 0.7); ground(130);
      const P = road(214, 131, 200, 300, 4, 46, { bend: -16, edge: GOLD, a: 0.9 }), [rx, ry] = P(0.55), k = p.pull, x = lerp(rx, 96, k), y = lerp(ry, 214, k);
      for (const [a, c, d, e] of [[-20, 236, 60, 176], [10, 180, 96, 232], [-60, 200, 40, 246], [34, 252, 120, 190]]) thorns(curve(a, c, (a + d) / 2 + 14, (c + e) / 2 - 22, d, e, 10), FOOL, 0.8, 0.9);
      [[28, 190, '236,150,170'], [52, 240, RED], [112, 250, '160,146,200'], [58, 168, '150,172,206']].forEach(([hx, hy, c], n) => { const q = ramp(k, n * 0.1, n * 0.1 + 0.5); thread(hx, hy, x - 6, y + (n - 1.5) * 3, c, q, 8 - n * 6, now, 0, 0.95, 1.5); if (q > 0.95) { g.beginPath(); g.arc(x - 9, y + (n - 1.5) * 3, 4, 0.6, 3.6); ink(c, 0.95, 1.4); } });
      steps([P(0.9).slice(0, 2), [rx, ry + 14]], 1, GOLD, 0.7 * (1 - k), 9); steps([[rx - 12, ry + 6], [108, 224]], k, FOOL, 0.8, 9);
      steps([[rx, ry - 12], P(0.25).slice(0, 2)], ramp(1 - k, 0.9, 1) * ramp(p.ph, 1.1, 1.45), GOLD, 0.9, 7);
      me(x, y, now, ramp(1 - k, 0.7, 1) * ramp(p.ph, 1, 1.4), 1, lerp(1, 0.6, k));
    },

    // 一口大缸剖开看：里面是金粒，缸壁上六个口子，一个个漏开
    leak({ s, now }) {
      land(232); const X = 200, Y = 232, lvl = lerp(0.92, 0.32, ramp(s, 0.8, 7)), body = () => shape([[X - 46, Y - 146], [X - 96, Y - 104, X - 92, Y - 52, X - 44, Y], [X + 44, Y], [X + 92, Y - 52, X + 96, Y - 104, X + 46, Y - 146]]);
      body(); g.closePath(); fill('#0c1328'); g.save(); body(); g.closePath(); g.clip();
      const top = Y - lvl * 140, q = g.createLinearGradient(0, top, 0, Y); q.addColorStop(0, 'rgba(231,191,106,0.95)'); q.addColorStop(1, 'rgba(150,112,52,0.95)'); g.fillStyle = q; g.fillRect(X - 100, top, 200, Y - top);
      for (let m = 0; m < 46; m++) { ell(X - 86 + HEAP[m][0] * 172, top + 2 + HEAP[m][1] * 12, 2.4, 1.8); fill('#e6c57c'); ink(COIN, 0.9, 0.6); } for (let m = 1; m < 7; m++) seg(X - 96, top + m * 16, X + 96, top + m * 16, '90,66,30', 0.5, 0.7);
      g.restore(); body(); ink(GOLD, 0.95, 1.8); ell(X, Y - 146, 46, 6); ink(GOLD, 0.9, 1.3);
      [[-53, 10], [56, 15], [-62, 23], [66, 29], [-70, 37], [73, 41]].forEach(([dx, h], n) => { const a = ramp(s, 0.5 + n * 0.55, 1.1 + n * 0.55), d = Math.sign(dx), hx = X + dx, hy = Y - h; if (a <= 0) return; ell(hx, hy, 3.6 * a, 3 * a); fill('#050914'); ink(RED, a, 1.2); for (let m = 0; m < 8; m++) { const t = (now * 0.8 + m / 8 + n * 0.13) % 1; ell(hx + d * (3 + t * (34 + n * 6)), hy + t * t * (h + 3), 1.9, 1.5); fill(`rgba(${COIN},${a * (1 - t * 0.55)})`); } ell(hx + d * (40 + n * 6), Y + 5, 9, 2); ink(GOLD, 0.35 * a, 0.7); });
    },

    // 酒铺：酒缸、翻倒的碗；他晃着走，越来越暗，钱一粒粒流到酒缸那边
    drink({ s, now }) {
      land(214, 0.8); hut(98, 216, 96, 100, 0.7, now, 3); jar(166, 242, 76, 1); jar(210, 246, 54, 0.9); for (let n = 0; n < 3; n++) smoke(144 + n * 6, 164, 1.6, now, n * 2, 34 - (n % 2) * 8);
      const k = ramp(s, 0.4, 6), x = 292 + Math.sin(now * 1.3) * 12 * (0.3 + k), y = 194 + Math.sin(now * 2.1) * 4 * k, wob = []; for (let q = 0; q <= 1.001; q += 0.02) wob.push([lerp(420, 300, q), 238 + Math.sin(q * 14) * 12 * (0.4 + 0.6 * q)]);
      steps(wob, 1, '214,150,170', 0.85, 10);
      at(246, 240, 1.9, () => bowl(0, 0, 0.9)); ell(228, 245, 13, 3); fill('rgba(150,90,130,0.6)');
      const way = curve(x - 8, y + 10, 236, 150, 178, 200); for (let m = 0; m < 7; m++) { const [px, py] = along(way, (now * 0.3 + m / 7) % 1); ell(px, py, 2, 1.6); fill(`rgba(${COIN},${cl(k * 3)})`); }
      pile(338, 244, lerp(30, 2, k)); pile(176, 250, lerp(0, 14, k), 0.9);
      me(x, y, now, 0, 1, lerp(1, 0.36, k));
    },

    // 夜里：家在左边，罩着家的那一圈散了；他一个人在右边暗着的街上
    night({ s, now }) {
      sky(1); luna(52, 46, 13, 0.5); hills(198, 0.7); ground(200);
      for (const [x, w, n] of [[-320, 60, 1], [-200, 56, 2], [-90, 50, 3]]) hut(x, 206, w, w + 6, 0.5, now, n);
      for (const [x, y, w, n] of [[236, 206, 46, 4], [296, 204, 52, 5], [372, 208, 50, 6], [450, 204, 56, 7], [540, 208, 52, 8], [640, 206, 60, 9], [740, 208, 54, 10]]) hut(x, y, w, w + 6, 0, now, n);
      hut(84, 220, 108, 106, 0.95, now, 1); jar(26, 238, 30, 0.9); jar(46, 242, 24, 0.9); bale(150, 240, 24, 17, 0.9); folk(118, 206, PINK, 4.6); folk(136, 218, GOLD, 2.2); folk(104, 222, GOLD, 2);
      const gone = ramp(s, 1.2, 3.8), k = ramp(s, 0.3, 5.2), x = lerp(152, 348, k);
      g.beginPath(); g.ellipse(88, 196, 96, 66, 0, Math.PI, TAU); if (gone < 0.5) ink(GOLD, 0.9 * (1 - gone * 2), 1.6); else dash(() => ink(PALE, 0.4, 1), [3, 6]);
      steps([[152, 240], [348, 244]], k, LAMP, 0.7, 10);
      const sus = ramp(s, 4.6, 6.2); if (sus > 0.01) dash(() => { for (const [hx, hy] of [[296, 184], [372, 186], [236, 188]]) thread(hx, hy, x, 214, RED, sus, -6, now, 0, 0.75, 1); }, [2, 4]);
      me(x, 222, now, 0, 1, lerp(1, 0.75, k));
    },

    // 集会：鼓、琴、围着火转的舞；他在几处之间跑个不停
    shows({ now }) {
      land(206, 0.9); for (const x of [-260, -120, 520, 660]) hut(x, 210, 60, 66, 0.8, now, x);
      harp(204, 204, 1.25, now); for (const x of [150, 262]) { seg(x, 208, x, 186, PALE, 0.8, 1.4); flame(x, 186, 20, now, x, 1, ORA, GOLD); glow(x, 176, 30, 26, ORA, 0.3); }
      drum(78, 244, 1.3, now);
      ell(324, 232, 34, 9); ink(PALE, 0.35, 0.8); for (let m = 0; m < 3; m++) { const t = now * 1.1 + (m / 3) * TAU; folk(324 + Math.cos(t) * 30, 222 + Math.sin(t) * 8, PINK, 3.8); }
      const loop = [[118, 232], [204, 222], [290, 226], [204, 250], [118, 232]], dense = loop.slice(1).flatMap((q, n) => Array.from({ length: 20 }, (_, m) => [lerp(loop[n][0], q[0], m / 20), lerp(loop[n][1], q[1], m / 20)]));
      steps(dense, 1, LAMP, 0.45, 9); const u = (now * 0.16) % 1, [x, y] = along(dense, u);
      for (let m = 1; m < 4; m++) { const [px, py] = along(dense, (u - m * 0.035 + 1) % 1); ell(px, py + 9, 2, 1.5); fill(`rgba(${COIN},${0.9 - m * 0.25})`); }
      me(x, y - 10, now);
    },

    // 赌局：一块布、三颗骰子；他的钱到了对面那几点暗红的光那里，远处的人转身走开
    dice({ s, now }) {
      land(204, 0.85); const k = ramp(s, 1.2, 6), tum = 1 - ramp(s, 0.3, 1.5), w = ramp(s, 3.6, 6.4);
      ell(200, 228, 96, 22); fill('#1d2a4c'); ink(PALE, 0.85, 1.2); ell(200, 228, 86, 17); ink(PALE, 0.25, 0.7);
      [[178, 224, 0.3, 3], [206, 233, -0.5, 1], [228, 221, 0.9, 2]].forEach(([x, y, r, n], m) => die(x, y - Math.abs(Math.sin(now * 9 + m)) * 14 * tum, r + now * 8 * tum, n));
      const way = curve(104, 236, 200, 170, 292, 228); if (k > 0 && k < 1) for (let m = 0; m < 5; m++) { const [px, py] = along(way, (now * 0.4 + m / 5) % 1); ell(px, py, 2, 1.6); fill(`rgba(${COIN},1)`); }
      pile(92, 250, lerp(30, 2, k)); pile(306, 246, lerp(3, 32, k));
      rogue(310, 204, 5); rogue(262, 184); rogue(146, 184);
      steps([[70, 178], [-30, 170]], w, LAMP, 0.6, 9); folk(lerp(64, -24, w), 166, LAMP, 3.6, lerp(1, 0.6, w)); folk(lerp(46, -44, w), 172, LAMP, 3, lerp(1, 0.6, w));
      me(96, 210, now, 0, 1, lerp(1, 0.6, k));
    },

    // 一块地：太阳从东（右）走到西（左），犁靠在屋边没动；下一刻犁走起来，一垄垄翻好，长出苗
    field({ now, p }) {
      const w = p.work, d = w > 0.01 ? p.day2 : p.day, up = Math.sin(Math.PI * cl(d));
      sky(0.9 - 0.6 * up); dawn(0.25 + 0.45 * up); const sx = lerp(384, 22, d), sy = 144 - up * 104; glow(sx, sy, 90, 80, ORA, 0.5); ell(sx, sy, 12, 12); fill('rgba(255,222,160,1)');
      hills(150, 0.8); ground(152, '#131d38'); hut(352, 174, 60, 64, 0.5, now, 2);
      dim(1 - w, () => grass(176, 250, 70));
      for (let n = 0; n < 7; n++) { const q = cl(w * 7 - n), y = 180 + n * 10; if (q <= 0) continue; const x0 = n % 2 ? 300 : 40, x1 = lerp(x0, n % 2 ? 40 : 300, q); seg(x0, y, x1, y, ORA, 0.8, 1.6); seg(x0, y + 2.5, x1, y + 2.5, PALE, 0.25, 0.6); const gr = ramp(w, 0.55 + n * 0.04, 0.85 + n * 0.02); if (gr > 0) for (let x = 52; x < 296; x += 17) { const h = 6 * gr; shape([[x + n * 3, y], [x + n * 3 - 2, y - h * 0.6, x + n * 3 - 3.5, y - h]]); ink(LEAF, 0.95, 1); shape([[x + n * 3, y], [x + n * 3 + 2, y - h * 0.6, x + n * 3 + 3.5, y - h]]); ink(LEAF, 0.95, 1); } }
      if (w < 0.02) { ard(262, 190, 1.5, -0.45); me(308, 176, now, 0, 1, 0.45 + 0.08 * Math.sin(now * 0.9)); } else { const n = Math.min(6, Math.floor(w * 7)), q = cl(w * 7 - n), dir = n % 2 ? -1 : 1, x = lerp(n % 2 ? 300 : 40, n % 2 ? 40 : 300, q), y = 180 + n * 10; at(x, y, 0, () => { g.scale(dir, 1); ard(-8, 0, 0.8); }); me(x - dir * 26, y - 20, now, ramp(w, 0.6, 1), 0.95); }
    },

    // 只知道拿：他这边的家什一样样到了对面，只回来一粒
    take({ s, now }) {
      land(222, 0.9); hut(-150, 226, 80, 84, 0.7, now, 1); hut(580, 226, 80, 84, 0.7, now, 2); let hold = null;
      GOODS.forEach(([kind, x, h], n) => { const t0 = 0.5 + n * 0.75, k = n < 5 ? ramp(s, t0, t0 + 1) : 0, X = lerp(x, 250 + (n % 3) * 30, k), Y = lerp(240, 240 - Math.floor(n / 3) * 22, k) - 34 * Math.sin(Math.PI * k); if (k > 0 && k < 1) hold = [X, Y - 12]; if (kind === 'jar') jar(X, Y, h, 0.95); else if (kind === 'bale') bale(X, Y, 28, h, 0.95); else bowl(X, Y - 7, 1, 1); });
      if (hold) seg(344, 184, ...hold, RED, 0.75, 1.3);
      const back = ramp(s, 4.8, 5.8); if (back > 0) { const [x, y] = along(curve(330, 196, 220, 140, 110, 236), back); ell(x, y, 2.2, 1.8); fill(`rgba(${COIN},1)`); ink(COIN, 1, 0.6); }
      me(104, 186, now, 0, 1, lerp(1, 0.7, ramp(s, 1, 5))); rogue(344, 184, 5.4);
    },

    // 光会说：车陷住了，他一个人推；那一位只吐出一串空泡泡，人越退越远
    talk({ s, now }) {
      land(222, 0.9); tree(-60, 226, 1, now, 0.8, 1); tree(470, 226, 1.1, now, 0.8, 2); rut(184, 226); cart(192, 230, 0, -0.07);
      const k = ramp(s, 2.8, 6), rx = lerp(262, 356, k), ry = lerp(176, 136, k), hx = 122 + Math.sin(now * 9) * 1.2;
      thread(hx + 8, 198, 150, 196, LAMP, 1, 3, now, 0, 0.9, 1.6); for (const d of [-7, 0, 7]) seg(hx - 14, 198 + d, hx - 22, 198 + d * 1.4, LAMP, 0.6, 0.9);
      const way = curve(rx - 8, ry, (rx + hx) / 2, ry - 62, hx + 10, 186); for (let m = 0; m < 6; m++) { const t = (now * 0.2 + m / 6) % 1, [px, py] = along(way, t * 0.82); ring(px, py, 3 + 2.2 * Math.sin(t * 9 + m) ** 2, FOOL, 0.95 * (1 - t), 1); }
      steps([[262, 196], [356, 156]], k, FOOL, 0.7, 9);
      me(hx, 198, now); rogue(rx, ry, lerp(4.8, 3.6, k));
    },

    // 专拣好听的说：当着面是一根金线；他回到屋子那边，背后递给旁人的是一根带刺的枝
    flatter({ s, now }) {
      land(214, 0.9); const k = ramp(s, 2.2, 4.4), x = lerp(196, 340, k), y = lerp(190, 198, k), bad = ramp(s, 4.2, 6);
      thread(150, 186, x - 10, y - 2, GOLD, lerp(1, 0.5, k) * ramp(s, 0.3, 1.6), -22, now, k < 0.1 ? 3 : 0, lerp(0.95, 0.4, k), 1.5); if (k < 0.5) flower(lerp(150, x, 0.5), 172, 6 * ramp(s, 1, 2), GOLD, 1 - k * 2);
      hut(276, 216, 74, 80, 0.8, now, 2);
      steps([[196, 206], [340, 214]], k, LAMP, 0.6, 9);
      if (bad > 0.2) thorns(part(curve(128, 190, 100, 168, 70, 190, 10), bad), RED, 1, 1);
      rogue(142, 188, 5); folk(56, 194, LAMP, 4); ring(56, 194, 9, LAMP, 0.5, 0.8); me(x, y, now);
    },

    // 一起败家：酒缸、鼓、骰子，一处处他都陪着，钱撒了一路
    ruin({ s, now }) {
      land(210, 0.85); jar(70, 240, 62, 1); at(104, 240, 1.9, () => bowl(0, 0, 0.8)); drum(200, 236, 1.05, now);
      ell(322, 234, 46, 11); fill('#1d2a4c'); ink(PALE, 0.8, 1); die(308, 232, 0.4, 3); die(332, 236, -0.3, 1);
      const k = ramp(s, 0.4, 5.4), line = [[92, 202], [200, 190], [300, 208]], dense = line.slice(1).flatMap((q, n) => Array.from({ length: 30 }, (_, m) => [lerp(line[n][0], q[0], m / 30), lerp(line[n][1], q[1], m / 30)])), [x, y] = along(dense, k);
      steps(dense.map(([px, py]) => [px, py + 14]), k, LAMP, 0.6, 10); steps(dense.map(([px, py]) => [px + 12, py + 8]), k, FOOL, 0.7, 10);
      for (let m = 0; m < 9; m++) if (m / 9 < k) { const [px, py] = along(dense, m / 9); ell(px - 6 + (m % 3) * 5, py + 22 + (m % 2) * 4, 2.1, 1.6); fill(`rgba(${COIN},0.9)`); }
      me(x, y, now, 0, 1, lerp(1, 0.6, k)); rogue(x + 20, y - 8, 5);
    },

    // 像避开一条有危险的路：四点暗红的光等在左边那条路上，他走了右边那条
    avoid({ s, now }) {
      const [A, Z] = fork(now), k = ramp(s, 0.5, 5.5), u = lerp(0.96, 0.34, k);
      [0.4, 0.55, 0.68, 0.8].forEach((q, n) => { const [x, y, w] = A(q); rogue(x + (n % 2 ? -1 : 1) * w * 0.3, y - 10 * q - 2, 2.6 + 3 * q); });
      const pts = []; for (let q = 0.96; q >= u - 0.001; q -= 0.02) pts.push(Z(q).slice(0, 2)); steps(pts, 1, GOLD, 0.8, 8);
      const [x, y] = Z(u); me(x, y - 12 * (0.4 + u * 0.6), now, ramp(k, 0.5, 1), 0.5 + u * 0.5);
    },

    // 肯帮忙：他不留神（暗着）的时候，朋友绕着他和他的家守着；要用钱，朋友放下的是两堆
    help({ s, now }) {
      sky(1); hills(208, 0.7); ground(210); hut(110, 224, 96, 96, 0.5, now, 2); jar(46, 240, 32, 0.9); jar(68, 244, 26, 0.9); bale(176, 242, 24, 18, 0.9);
      const q = ramp(s, 0.4, 2.6), t = Math.PI * (0.5 - 0.42 * Math.sin(now * 0.5)), px = 112 + Math.cos(t) * 108, py = 198 + Math.sin(t) * 50;
      glow(112, 200, 120, 76, LEAF, 0.12 * q); g.beginPath(); g.ellipse(112, 198, 108, 68, 0, Math.PI * (1.5 - q), Math.PI * (1.5 + q)); ink(LEAF, 0.9, 1.6);
      me(150, 206, now, 0, 0.95, 0.5); pal(px, py, 5.2);
      const two = ramp(s, 3.4, 5.6); dash(() => { ell(306, 240, 15, 6); ink(PALE, 0.8, 1); }, [3, 3]);
      pile(286, 228, 14 * ramp(two, 0, 0.6), 0.9); pile(328, 228, 14 * ramp(two, 0.4, 1), 0.9);
      if (two > 0 && two < 1) for (let m = 0; m < 4; m++) { const [x, y] = along(curve(px, py, 260, 150, 306, 222), (now * 0.5 + m / 4) % 1); ell(x, y, 2, 1.6); fill(`rgba(${COIN},1)`); }
    },

    // 苦乐都在一起：车陷住了，别人走开，这一位留下来一起推，车出来了
    stay({ s, now }) {
      land(222, 0.9); tree(-60, 226, 1, now, 0.8, 1); tree(470, 226, 1.1, now, 0.8, 2); rut(184, 226);
      const k = ramp(s, 2.2, 5.8), go = ramp(s, 0.3, 2.6), dx = 74 * k, sh = Math.sin(now * 9) * 1.2 * (1 - k);
      steps([[78, 204], [-40, 196]], go, LAMP, 0.5, 9); folk(lerp(72, -50, go), 190, LAMP, 3.6, 1 - go * 0.5); folk(lerp(50, -76, go), 204, LAMP, 3.2, 1 - go * 0.5);
      cart(192 + dx, lerp(230, 224, k), dx / 20, lerp(-0.07, 0, k));
      thread(130 + dx + sh, 196, 150 + dx, 196, LAMP, 1, 3, now, 0, 0.9, 1.6); thread(118 + dx + sh, 218, 150 + dx, 206, LEAF, 1, 3, now, 0, 0.9, 1.6);
      me(122 + dx + sh, 196, now, k); pal(108 + dx + sh, 220, 5.2); thread(118 + dx, 212, 124 + dx, 204, GOLD, k, -2, now, 0, 0.9, 1.4);
    },

    // 指点益处：朋友拦在有危险的那条路口，指给他右边那条，一直通到天上
    guide({ s, now }) {
      const [A, Z] = fork(now), bar = ramp(s, 0.4, 1.6), k = ramp(s, 2, 6), u = lerp(0.96, 0.4, k), [bx, by, bw] = A(0.8);
      seg(bx - bw * bar, by, bx + bw * bar, by, GOLD, 0.95, 2.4); pal(bx, by - 13, 5.2);
      const up = ramp(s, 1.4, 4), sky_ = []; for (let q = 0.9; q >= 0; q -= 0.03) sky_.push(Z(q).slice(0, 2)); sky_.push(...curve(310, 121, 330, 80, 352, 44, 12));
      dash(() => { path(part(sky_, up)); ink(GOLD, 0.95, 1.5); }, [4, 4]);
      if (up > 0.95) { light(352, 40, 3.4, WHITE, 1); for (const [dx, dy] of [[9, 0], [0, 9]]) seg(352 - dx, 40 - dy, 352 + dx, 40 + dy, WHITE, 0.8, 0.8); }
      const [x, y] = Z(u); me(x, y - 12 * (0.4 + u * 0.6), now, ramp(k, 0.4, 1), 0.5 + u * 0.5);
    },

    // 关怀人：有人说他的坏话（带刺的枝），朋友拦住；有人说他的好话（金线），朋友也给那个人一根金线
    care({ s, now }) {
      land(216, 0.9); const q1 = ramp(s, 0.5, 2.2), fade = ramp(s, 2.6, 4), q2 = ramp(s, 3, 4.4), q3 = ramp(s, 4.4, 6);
      folk(40, 190, LAMP, 4); ring(40, 190, 9, RED, 0.7, 0.9); if (q1 > 0.15) dim(lerp(1, 0.5, fade), () => thorns(part(curve(52, 190, 90, 172, 132, 188, 12), q1), RED, 1, 1));
      g.beginPath(); g.arc(152, 188, 19, Math.PI * 0.62, Math.PI * 1.38); ink(GOLD, 0.95, 2.4); pal(154, 188, 5.4);
      folk(356, 190, LAMP, 4); ring(356, 190, 9, LAMP, 0.5, 0.8); thread(346, 186, 216, 180, GOLD, q2, -18, now, 2, 0.9, 1.4); thread(162, 180, 348, 182, LEAF, q3, -70, now, 2, 0.9, 1.4);
      me(204, 182, now, ramp(s, 3.4, 5));
    },

    // 蜜蜂一点点采，蚂蚁窝一点点堆高，他的钱财一点点攒起来；然后分成四堆：碗（自己用）、犁和车（事业）、盖着的罐（存起来）
    heap({ now, p }) {
      land(224, 0.9); const f = p.four, up = p.up, X = [66, 164, 242, 334];
      dim(1 - f, () => {
        for (const [x, h, n] of [[36, 34, 0], [64, 46, 1], [94, 30, 2]]) { shape([[x, 224], [x + 3, 224 - h * 0.5, x, 224 - h]]); ink(LEAF, 0.9, 1.2); flower(x, 224 - h, 8, PINK, 1); for (let m = 0; m < 2; m++) { const t = now * 0.5 + n * 2.1 + m * 3.1, u = (t / TAU) % 1, [bx, by] = along(curve(x, 224 - h - 4, 120 + n * 10, 150 - m * 20, 196, 226), u < 0.5 ? u * 2 : 2 - u * 2); ell(bx, by, 2.2, 1.6); fill(`rgba(${COIN},1)`); seg(bx - 1, by - 1.5, bx - 3.5, by - 4.5 - Math.sin(now * 30) * 1, LAMP, 0.8, 0.7); seg(bx + 1, by - 1.5, bx + 3.5, by - 4.5 + Math.sin(now * 30) * 1, LAMP, 0.8, 0.7); } }
        const h = lerp(16, 92, up), ax = 336; shape([[ax - 40, 224], [ax - 22, 224 - h * 0.62, ax - 4, 224 - h], [ax + 4, 224 - h * 1.03, ax + 10, 224 - h * 0.86], [ax + 20, 224 - h * 0.45, ax + 40, 224]]); g.closePath(); fill('#3a2c2a'); ink(ORA, 0.95, 1.4); for (const [ox, oh] of [[-30, 0.42], [26, 0.3]]) { shape([[ax + ox - 16, 224], [ax + ox - 10, 224 - h * oh, ax + ox, 224 - h * oh], [ax + ox + 10, 224 - h * oh, ax + ox + 16, 224]]); g.closePath(); fill('#3a2c2a'); ink(ORA, 0.9, 1.2); } for (let m = 1; m < 6; m++) if (m * 15 < h) { ell(ax - 8 + (m % 2) * 14 - m, 224 - m * 15 + 6, 2.6, 1.8); fill('#120c10'); }
        for (let m = 0; m < 9; m++) { const t = (now * 0.12 + m / 9) % 1, [x, y] = along([[420, 232], [372, 230], [ax + 22, 224 - h * 0.4], [ax + 6, 224 - h * 0.9]], t); ell(x, y, 1.5, 1.1); fill(`rgba(${ORA},1)`); ell(x + 1.6, y - 1.6, 1, 0.8); fill(`rgba(${COIN},1)`); }
      });
      dim(f, () => { bowl(X[0], 208, 1.2, 1); ard(X[1], 214, 0.9); at(X[2], 216, 0, () => { g.scale(0.62, 0.62); cart(8, 0, now * 0.6); }); jar(X[3], 222, 44, 1); ell(X[3], 178, 9, 2.6); fill('#3a4a78'); ink(GOLD, 1, 1.1); seg(X[3] - 3, 176, X[3] + 3, 176, GOLD, 1, 2); });
      pile(200, 244, lerp(4, 46, up) * (1 - f)); X.forEach((x, n) => { const q = ramp(f, n * 0.12, 0.6 + n * 0.12); pile(lerp(200, x, q), 244, 11.5 * q, 0.9); });
      me(200, 196 - 14 * f, now, f);
    },

    // 东方是父母：太阳在东边。他端饭过去；家业（罐子和钱）从父母那边交到他这边
    east({ s, now }) {
      sky(0.5); dawn(0.5); glow(356, 160, 150, 90, ORA, 0.55); ell(366, 160, 13, 13); fill('rgba(255,222,160,1)'); hills(172, 0.8); ground(174, '#131d38'); hut(300, 208, 104, 104, 0.9, now, 1);
      const a = ramp(s, 0.6, 2.4), c = ramp(s, 3.2, 5);
      thread(120, 190, 232, 196, GOLD, ramp(s, 0.4, 2), -30, now, 5, 0.9, 1.4); thread(232, 208, 124, 204, ORA, ramp(s, 2.8, 4.4), 26, now, 5, 0.9, 1.4);
      bowl(lerp(128, 214, a), 228 - 16 * Math.sin(Math.PI * a), 0.95, 1);
      jar(lerp(250, 150, c), 244 - 14 * Math.sin(Math.PI * c), 30, 0.95); pile(lerp(276, 82, c), 244, 12, 0.85);
      folk(244, 198, ORA, 5.4); folk(264, 208, ORA, 4.6); ring(244, 198, 10.5, ORA, 0.6, 0.9); me(108, 196, now, ramp(s, 4.6, 6));
      cover(256, 216, 78, 74, ramp(s, 4.8, 6.4));
    },

    // 南方是老师：老师来了他起身；老师把本事一点点全交给他（树上靠着的弓，他身边也有了一张）
    south({ s, now }) {
      land(216, 0.9); tree(306, 216, 1.3, now, 1, 2); seat(282, 224, 30);
      const rise = ramp(s, 0.4, 1.6), got = ramp(s, 3.4, 5.2), bow = (x, y, a) => dim(a, () => { shape([[x, y], [x + 16, y - 24, x, y - 48]]); ink(ORA, 1, 2); seg(x, y, x, y - 48, PALE, 0.9, 0.7); });
      bow(326, 214, 1); bow(96, 226, got);
      thread(140, 190, 270, 196, GOLD, ramp(s, 1.2, 2.6), -32, now, 5, 0.9, 1.4); thread(270, 208, 142, 204, TEAL, ramp(s, 2.8, 4.2), 24, now, 5, 0.9, 1.4);
      seg(110, 224, 150, 224, PALE, 0.5, 1); folk(282, 202, TEAL, 5.8); ring(282, 202, 11, TEAL, 0.7, 1); me(130, lerp(212, 196, rise), now, got, 1 + 0.12 * got);
      cover(288, 222, 72, 96, ramp(s, 5, 6.6));
    },

    // 西方是妻子：屋里，她在西边（左）。他把一串首饰挂到她那边；她守着存东西的罐子
    west({ s, now }) {
      land(224, 0.9); shape([[34, 116], [124, 72, 200, 52], [276, 72, 366, 116]]); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.95, 1.5); for (let n = -9; n <= 9; n++) seg(200 + n * 4, 56 + Math.abs(n) * 2.2, 200 + n * 18, 114, PALE, 0.3, 0.7);
      g.beginPath(); g.rect(52, 116, 296, 108); fill('#131d38'); ink(PALE, 0.85, 1.3); glow(200, 190, 170, 80, GOLD, 0.25); for (const x of [52, 348]) seg(x, 116, x, 224, PALE, 0.95, 3);
      jar(74, 224, 36, 0.95); jar(98, 224, 26, 0.95); for (const x of [74, 98]) { ell(x, x < 90 ? 188 : 198, x < 90 ? 7 : 5.4, 2); fill('#3a4a78'); ink(GOLD, 1, 1); } lamp(318, 150, 0.8, now, 1); seg(302, 150, 338, 150, PALE, 0.7, 1.2);
      const k = ramp(s, 0.8, 2.6), nx = lerp(250, 168, k), keep = ramp(s, 3.4, 4.8);
      seg(nx, 176, nx, 184, PALE, 0.9, 1.4); seg(nx - 8, 176, nx + 8, 176, PALE, 0.9, 1.6); for (let m = 0; m < 9; m++) { const t = (m / 8) * Math.PI; ell(nx - Math.cos(t) * 8, 178 + Math.sin(t) * 13, 1.7, 1.7); fill(`rgba(${COIN},1)`); } ell(nx, 193, 2.6, 2.6); fill('rgba(226,104,80,1)');
      thread(266, 184, 144, 188, GOLD, ramp(s, 0.4, 2), -34, now, 5, 0.9, 1.4); thread(140, 200, 262, 198, PINK, ramp(s, 2.8, 4.2), 22, now, 5, 0.9, 1.4);
      g.beginPath(); g.ellipse(86, 206, 34, 28, 0, Math.PI * (1.5 - keep), Math.PI * (1.5 + keep)); ink(PINK, 0.9 * cl(keep * 4), 1.3);
      folk(130, 192, PINK, 5.2); ring(130, 192, 10.5, PINK, 0.6, 0.9); folk(148, 212, GOLD, 2.3); me(278, 190, now, ramp(s, 4.6, 6));
      cover(112, 224, 76, 86, ramp(s, 5, 6.6));
    },

    // 北方是朋友和同伴：他们在远处（北）。他送东西过去；他们过来围着护着他
    north({ s, now }) {
      sky(0.9); hills(140, 0.8); ground(142); for (const [x, y, k, n] of [[-180, 160, 0.6, 1], [40, 156, 0.5, 2], [372, 158, 0.56, 3], [540, 162, 0.62, 4]]) tree(x, y, k, now, 0.9, n);
      const a = ramp(s, 0.6, 2.4), near = ramp(s, 3.2, 5.2), F = [[250, 158], [284, 166], [226, 172]];
      thread(138, 204, 244, 170, GOLD, ramp(s, 0.4, 2), -30, now, 5, 0.9, 1.4); thread(240, 180, 144, 216, LEAF, ramp(s, 2.8, 4.2), 20, now, 5, 0.9, 1.4);
      bale(lerp(150, 262, a), lerp(236, 184, a) - 18 * Math.sin(Math.PI * a), lerp(26, 16, a), lerp(18, 11, a), 0.95);
      g.beginPath(); g.ellipse(126, 214, 46, 30, 0, Math.PI * (0.5 - near), Math.PI * (0.5 + near)); ink(LEAF, 0.9 * cl(near * 4), 1.5);
      F.forEach(([x, y], n) => { const q = n ? ramp(near, 0.1 * n, 0.6 + 0.2 * n) : 0, t = 0.4 + n * 1.5; pal(lerp(x, 126 + Math.cos(t) * 46, q), lerp(y, 214 + Math.sin(t) * 30, q), lerp(3.6, 4.8, q)); });
      me(126, 210, now, ramp(s, 4.6, 6));
      cover(258, 176, 60, 54, ramp(s, 5, 6.6));
    },

    // 下方是奴仆和雇工：他在上面的台子上。下面各人的担子有大有小，各有一碗饭，到了时候有人在树下歇着
    below({ s, now }) {
      land(226, 0.9); g.beginPath(); g.rect(140, 140, 120, 12); fill('#22304f'); ink(PALE, 0.9, 1.2); for (const x of [150, 250]) seg(x, 152, x, 226, PALE, 0.8, 2.4); for (let n = 0; n < 4; n++) { g.beginPath(); g.rect(262 + n * 10, 152 + n * 18, 12, 4); fill('#22304f'); ink(PALE, 0.7, 0.9); }
      tree(356, 228, 0.95, now, 1, 3);
      const load = ramp(s, 0.5, 2), food = ramp(s, 1.8, 3.4), rest = ramp(s, 3.6, 5.2);
      [[58, 4.6, 34, 26], [118, 3.6, 24, 18], [206, 2.8, 15, 11]].forEach(([x, r, w, h], n) => { dim(load, () => bale(x + 16, 240, w, h, 0.95)); bowl(x - 12, 236, 0.62, food); folk(x, 212 - r, LAMP, r); });
      bowl(322, 238, 0.62, food); folk(lerp(300, 336, rest), lerp(206, 216, rest), LAMP, 3.6, lerp(1, 0.6, rest));
      thread(186, 134, 70, 198, GOLD, ramp(s, 0.4, 2), -26, now, 5, 0.9, 1.4); thread(216, 198, 212, 138, LAMP, ramp(s, 2.8, 4.2), 0, now, 5, 0.9, 1.4);
      me(200, 124, now, ramp(s, 4.6, 6));
      cover(190, 252, 196, 70, ramp(s, 5, 6.6));
    },

    // 上方是沙门和婆罗门：他们从坡上下来，门开着，碗里添上饭；他们指给他一条通到天上的路
    above({ s, now }) {
      sky(1); hills(214, 0.6); shape([[150, 216], [246, 168, 318, 110], [400, 60, R, 76], [R, 216]]); g.closePath(); fill('#15203c'); ink(PALE, 0.7, 1.1); for (let n = 1; n < 5; n++) { shape([[150 + n * 30, 216], [246 + n * 26, 176 + n * 6, 330 + n * 22, 120 + n * 14]]); ink(PALE, 0.14, 0.6); }
      ground(216); hut(96, 232, 108, 108, 1, now, 1);
      const k = ramp(s, 0.4, 2.6), full = ramp(s, 2.6, 4), up = ramp(s, 4, 5.8), trail = curve(352, 86, 300, 150, 250, 198), [x, y] = along(trail, k);
      steps(trail, k, SAGE, 0.7, 9);
      thread(176, 204, x - 10, y - 2, GOLD, ramp(s, 1.4, 2.8), -30, now, 5, 0.9, 1.4); thread(x - 8, y + 10, 180, 216, SAGE, ramp(s, 3, 4.4), 18, now, 5, 0.9, 1.4);
      const way = curve(x + 4, y - 14, 300, 96, 330, 30); dash(() => { path(part(way, up)); ink(GOLD, 0.95, 1.5); }, [4, 4]); if (up > 0.95) { light(330, 26, 3.4, WHITE, 1); for (const [dx, dy] of [[9, 0], [0, 9]]) seg(330 - dx, 26 - dy, 330 + dx, 26 + dy, WHITE, 0.8, 0.8); }
      folk(x, y, SAGE, 4.8); ring(x, y, 10, SAGE, 0.6, 0.9); folk(x + 20, y - 14, SAGE, 3.8); bowl(x - 2, y + 24, 0.7, full); bowl(x + 26, y + 12, 0.6, full);
      me(164, 210, now, ramp(s, 4.6, 6));
      cover(264, 206, 62, 70, ramp(s, 5.2, 6.8));
    },

    // 车跑着，车轴头上那根金色的车销插着；下一刻车销拔掉，轮子脱下来倒在地上，车也歪了
    pin({ now, p }) {
      land(232, 0.9); const out = p.out, roll = spin(now, 2.2 * (1 - cl(out * 3))), k1 = ramp(out, 0, 0.3), k2 = ramp(out, 0.28, 0.55), k3 = ramp(out, 0.4, 0.85), k4 = ramp(out, 0.5, 0.95);
      if (out < 0.3) for (let n = 0; n < 16; n++) { const x = L + ((((n * 80 - roll * 62) % 1240) + 1240) % 1240); seg(x, 240 + (n % 3) * 7, x + 22, 240 + (n % 3) * 7, PALE, 0.5 * (1 - out * 3), 1); }
      at(372, 150, -0.3 * k4, () => { g.beginPath(); g.rect(-262, -40, 262, 40); fill(DARK); ink(PALE, 0.9, 1.3); for (let q = -250; q < 0; q += 14) seg(q, -36, q, -4, PALE, 0.25, 0.6); bale(-210, -40, 40, 26, 0.9); bale(-160, -40, 44, 30, 0.9); bale(-110, -40, 40, 24, 0.9); bale(-186, -68, 42, 24, 0.9); seg(0, -14, 120, 6, PALE, 0.9, 2.6); g.beginPath(); g.rect(-214, 8, 28, 14); fill('#22304f'); ink(PALE, 0.9, 1.1); ell(-200, 18, 7, 7); fill('#2b3a5e'); ink(PALE, 0.95, 1.2); });
      at(lerp(172, 78, k3), lerp(168, 224, k3), -0.5 * k3, () => { g.scale(1, lerp(1, 0.2, k3)); spokes(0, 0, 62, roll, GOLD, 0.95); ring(0, 0, 56, GOLD, 0.4, 0.8); ell(0, 0, 13, 13); fill('#1b2748'); ink(GOLD, 0.95, 1.4); });
      if (out < 0.5) { ell(172, 168, 6.5, 6.5); fill('#2b3a5e'); ink(PALE, 0.95, 1.2); }
      const px = lerp(172, 132, k2), py = lerp(168 - 46 * k1, 226, k2); glow(px, py, 30, 30, GOLD, 0.5); at(px, py, 1.3 * k2, () => { shape([[-4, -22], [4, -22], [2, 20], [-2, 20]]); g.closePath(); fill('#e6c57c'); ink(COIN, 1, 1); seg(-7, -22, 7, -22, COIN, 1, 2.2); });
    },

    // 翻倒的罐扶正，盖着的揭开，迷路的那点光有了路，最后油灯举起来，四下都看得见
    dark({ s, now }) {
      sky(0.6); hills(208, 0.6); ground(210); const up = ramp(s, 0.4, 1.8), open = ramp(s, 2, 3.2), point = ramp(s, 3.4, 4.6), lit = ramp(s, 4.8, 6.6);
      for (let m = 0; m < 8; m++) { ell(18 + HEAP[m][0] * 30, 236 + HEAP[m][1] * 8, 1.6, 1.2); fill(`rgba(${COIN},${0.8 * (1 - up)})`); }
      at(84, 240 - 19 * (1 - up), lerp(-1.45, 0, up), () => jar(0, 0, 54, 1));
      glow(162, 196, 30, 26, GOLD, 0.7 * open); jar(162, 240, 46, 1); pile(162, 197, 6 * open, 0.7); at(162 + 30 * open, 194 - 22 * Math.sin(Math.PI * open) + 44 * ramp(open, 0.5, 1), 0.5 * open, () => { ell(0, 0, 9, 2.6); fill('#3a4a78'); ink(GOLD, 1, 1.1); seg(-3, -2, 3, -2, GOLD, 1, 2); });
      const A = curve(318, 252, 290, 228, 262, 212), Z = curve(318, 252, 340, 226, 372, 212); for (const w of [A, Z]) { path(w); ink(PALE, 0.5, 1); }
      dash(() => { path(part(Z, point)); ink(GOLD, 0.95, 1.6); }, [3, 3]); const lost = point < 0.5 ? [318 + Math.sin(now * 1.7) * 9 * (1 - point * 2), 240 + Math.cos(now * 1.3) * 3] : along(Z, (point - 0.5) * 1.4); folk(lost[0], lost[1] - 8, LAMP, 3.8); ring(lost[0], lost[1] - 8, 8, GOLD, ramp(point, 0.5, 1), 1);
      g.fillStyle = `rgba(4,7,16,${0.2 * (1 - lit)})`; g.fillRect(L, -400, R - L, 1100);
      const ly = lerp(238, 118, lit); glow(236, 150, 60 + 330 * lit, 50 + 200 * lit, GOLD, 0.3 * lit); seg(236, 244, 236, ly, GOLD, 0.9, 1.6); seg(226, 244, 246, 244, GOLD, 0.9, 1.6); lamp(232, ly, 1.3, now, Math.max(0.4, lit));
    },
  };
  // 东西画得小的几幕整幕放大一点、往上提：[放大, 哪一点的 x, 地面 y, 地面提到哪里]
  for (const [name, z, cx, gy, to] of [['drink', 1.2, 196, 214, 210], ['night', 1.08, 195, 200, 204], ['shows', 1.18, 205, 206, 208], ['dice', 1.22, 195, 204, 196], ['take', 1.15, 190, 222, 212], ['talk', 1.3, 225, 222, 214], ['flatter', 1.25, 195, 214, 214], ['ruin', 1.12, 205, 210, 206], ['help', 1.1, 180, 210, 206], ['stay', 1.25, 200, 222, 214], ['care', 1.2, 200, 216, 214], ['heap', 1.1, 204, 224, 212], ['east', 1.2, 215, 174, 164], ['south', 1.25, 215, 216, 212], ['west', 1.05, 200, 224, 216], ['north', 1.3, 200, 142, 92], ['below', 1.08, 200, 226, 214], ['above', 1.1, 205, 216, 210]]) { const f = S[name]; S[name] = (o) => { g.save(); g.translate(200, to); g.scale(z, z); g.translate(-cx, -gy); f(o); g.restore(); }; }
  return S;
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
