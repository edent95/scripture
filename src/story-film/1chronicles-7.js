// 《历代志上》第 7 章故事版的画面：六个支派。这一章的家谱是河的支流：每过一个弯，水边多亮一盏灯；以法莲那一股断过一回，又流下去，流到约书亚。
// 光：以萨迦、便雅悯、拿弗他利、玛拿西、以法莲、亚设 照约书亚记的 TRIBE；约瑟 金；女儿们 淡粉；迦特人 红；约书亚 金色外面一层天蓝（照约书亚记）。上帝没有样子。
import { GOLD, L, LAMP, PALE, R as RR, cl, lerp, makeFilm, ramp } from './kit.js';
import { TRIBE } from './legacy/joshua-1.js';
import { tongues } from './genesis-10.js';
import { FOE, LEAF, PINK, RND } from './1chronicles-1.js';
import { brooks } from './legacy/1chronicles-4.js';

const ISS = TRIBE.issachar, BEN = TRIBE.benjamin, NAP = TRIBE.naphtali, MAN = TRIBE.manasseh, EPH = TRIBE.ephraim, ASH = TRIBE.asher, SKY = '132,190,255', STONE = '222,204,170';

export const BEATS = [
  { at: '往下轮到北边和中间的几个支派', set: 'plain', dur: 8, p: { on: 1 } },
  { at: '这一支写得最多的是人数', set: 'crowd', dur: 8, p: { on: 1 } },
  { at: '以萨迦全族登记的勇士', set: 'crowd', dur: 8, p: { on: 1, all: 1 } },
  { at: '便雅悯有三个儿子', set: 'forks', dur: 8.5, p: { on: 1 } },
  { at: '拿弗他利只写了一句', set: 'naph', dur: 7, p: { on: 1 } },
  { at: '约瑟有两个儿子', set: 'aram', dur: 7.5, p: { on: 1 } },
  { at: '这一家有个西罗非哈', set: 'girls', dur: 8, p: { on: 1 } },
  { at: '以法莲这一支，一代接一代', set: 'broken', dur: 8.5, p: { on: 1 } },
  { at: '迦特人杀了他们', set: 'raid', dur: 8, p: { on: 1 } },
  { at: '悲哀了好些日子', set: 'mourn', dur: 8.5, p: { on: 1 } },
  { at: '后来他的妻子又生了一个儿子', set: 'beriah', dur: 7.5, p: { on: 1 } },
  { at: '以法莲家有个女儿', set: 'build', dur: 8.5, p: { on: 1 } },
  { at: '再往下数，数到嫩', set: 'joshua', dur: 9, p: { on: 1 } },
  { at: '约瑟的子孙就住在这一带', set: 'towns', dur: 8, p: { on: 1 } },
  { at: '最后是亚设', set: 'asher', dur: 8, p: { on: 1 } },
  { at: '一代代数下来，能上阵打仗', set: 'many', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.crowd = { on: 0, all: 0 };

const PL = [[430, 146], [330, 158], [240, 166], [170, 186], [210, 214], [130, 240], [-40, 262], [-440, 280]];
const FK = [[[60, 136], [84, 156], [140, 166]], [[96, 160], [74, 190], [100, 222], [60, 250], [40, 300]], [[140, 166], [190, 180], [176, 214], [214, 240], [206, 300]], [[140, 166], [220, 160], [300, 172], [350, 190], [420, 184], [840, 200]]];
const NP = [[-440, 176], [-20, 182], [70, 176], [130, 194], [200, 190], [262, 210], [330, 204], [440, 226], [840, 250]];
const BR = [[40, 140], [92, 154], [66, 176], [120, 192], [180, 184], [214, 206], [262, 214]], BR2 = [[262, 214], [300, 216], [340, 228]];
const JO = [[30, 136], [104, 146], [160, 142], [214, 156], [168, 174], [86, 180], [52, 204], [118, 222], [206, 214], [280, 228], [330, 262], [340, 300]];
const AS = [[440, 142], [330, 156], [262, 166], [286, 190], [220, 206], [150, 214], [90, 240]];

const SETS = (K) => {
  const R = brooks(K), G = tongues(K), { g, at, ell, fill, ink, path, seg } = K, { box, brook, day, fade, field, haze, land, one, out, pts, sheep, thru, tufts } = R;
  /** 河岸上的灯：沿 P 的 u 处，偏在水边 d */
  const bank = (P, u, d, c, r, a, now) => { if (a < 0.02) return; const F = thru(P), [x, y] = F(u), [nx, ny] = R.side(F, u); const X = x + nx * d, Y = y + ny * d * 0.7 - 3; haze(X, Y, r * 4.4, r * 3.4, 0.7 * a, c); one(X, Y, c, r, a, now); };
  const many = (n, cx, cy, rx, ry, c, k, now, seed, r = 2.4) => { haze(cx, cy, rx * 1.4, ry * 1.4, 0.5 * k, c); pts(n, cx, cy, rx, ry, seed).forEach(([x, y], i) => { if (i / n > k) return; if (i % 19 === 0) R.spear(x + 4, y + 5, 22, 0.9); one(x, y, c, r, 1, now); }); };
  return {
    plain({ s, now }) { // 平原上一条河，麦田一片片长起来，四盏灯
      const k = ramp(s, 0.3, 6.6); day(0.5); K.hills(140, L, RR, 0.9); R.ground(146, '#2e4840'); brook(PL, 6, 20, cl(k * 1.6), now); [[70, 178, 0.2], [286, 194, 0.35], [70, 222, 0.5], [290, 246, 0.65]].forEach(([x, y, t], n) => { const q = ramp(k, t, t + 0.3); field(x, y, 54, q, now, 1); fade(q, () => G.village(x, y - 18, 0.55, 4, n * 6)); haze(x + 36, y - 16, 26, 20, 0.7 * q, ISS); one(x + 36, y - 16, ISS, 5.6, q, now); });
    },
    crowd({ s, now, p }) { // 两大堆灯，然后铺满整片平原
      const q = p.all, k = q > 0.001 ? 1 : ramp(s, 0.3, 6); day(0.12); K.hills(138, L, RR, 0.8); R.ground(144, '#28343e'); brook([[RR, 146], [430, 148], [300, 154], [180, 150], [60, 158], [L, 164]], 5, 8, 1, now); many(88, 104, 206, 58, 28, ISS, cl(k * 2), now, 3); many(140, 292, 214, 78, 38, ISS, cl(k * 2 - 1), now, 6); if (q > 0) for (let n = 0; n < 640; n++) { const x = lerp(-260, 660, (n * 0.618034) % 1), y = 172 + RND[n % 400 + 420] * 116, on = ramp(q, RND[n % 500 + 200] * 0.7, RND[n % 500 + 200] * 0.7 + 0.2); if (on > 0) one(x, y, ISS, 1.7 + (y - 172) / 116, on, now); }
    },
    forks({ s, now }) { // 一条河分三股，每股岸边一堆灯
      const k = ramp(s, 0.2, 7.4); K.sky(1); K.hills(140, L, RR, 0.9); R.ground(140, '#28363c'); tufts(148, 130, now, 50); brook(FK[0], 8, 14, cl(k * 5), now); haze(104, 140, 40, 30, 0.8, BEN); one(104, 140, BEN, 8, 1, now); [1, 2, 3].forEach((n) => brook(FK[n], 9, 15, cl(k * 1.9 - 0.2 - n * 0.12), now)); [[128, 246, 34, 26, 66], [276, 256, 36, 24, 60], [290, 208, 40, 18, 51]].forEach(([x, y, a, b, m], n) => many(m, x, y, a, b, BEN, ramp(k, 0.4 + n * 0.16, 0.68 + n * 0.16), now, n * 5 + 2, 2.5));
    },
    naph({ s, now }) { // 短短一段河，四盏灯
      const k = ramp(s, 0.4, 5.6); day(0.3); K.hills(144, L, RR, 1); R.ground(152, '#2a433c'); tufts(158, 120, now, 90); brook(NP, 12, 22, 1, now); for (const [x, y] of [[50, 226], [120, 236], [300, 250], [366, 184], [176, 168]]) R.olive(x, y, 1, now); [0.44, 0.48, 0.52, 0.56].forEach((u, n) => bank(NP, u, n % 2 ? 26 : -26, NAP, 7.5, ramp(k, n * 0.22, n * 0.22 + 0.2), now));
    },
    aram({ s, now }) { // 从东北来的一点淡粉，进了玛拿西的帐篷；旁边亮起玛吉
      const k = ramp(s, 0.4, 5.8); day(0.3); K.hills(144, L, RR, 0.9); R.ground(152, '#3c3836'); R.booth(130, 214, 1.5, 0.9); haze(176, 230, 44, 34, 0.8, MAN); one(176, 230, MAN, 9, 1, now); const F = (u) => [lerp(384, 214, u), lerp(166, 228, u) + 6 * Math.sin(u * 5)]; R.prints(F, k, PINK, 1.2, 0.1); const [x, y] = F(k); haze(x, y - 6, 40, 32, 0.8, PINK); one(x, y - 6, PINK, lerp(5, 8.5, k), 1, now); R.camel(330, 214, 0.8, now * 0.4, 1, -1); const q = ramp(k, 0.85, 1); haze(196, 250, 26, 22, q, MAN); one(196, 250, MAN, 5.5, q, now); R.booth(56, 184, 0.9, 0.6);
    },
    girls({ s, now }) { // 五盏淡粉的灯站在一起，脚下的田一块块亮
      const k = ramp(s, 0.4, 6); day(0.3); K.hills(142, L, RR, 0.9); R.ground(150, '#3a3936'); R.booth(76, 196, 1.3, 0.8); one(112, 212, MAN, 7, 0.5, now); [[160, 206], [204, 196], [250, 204], [296, 196], [340, 208]].forEach(([x, y], n) => { const q = ramp(k, n * 0.1, n * 0.1 + 0.15), w = ramp(k, 0.5 + n * 0.08, 0.68 + n * 0.08); field(x + (n - 2) * 4, y + 44, 25, w, now, n % 2); haze(x, y, 30, 24, 0.8 * q, PINK); one(x, y, PINK, 7.5 - (n % 3) * 0.7, q, now); });
    },
    broken({ s, now }) { // 灯沿河一盏盏亮，到最后一段，水干了
      const k = ramp(s, 0.2, 5.6), q = ramp(s, 5.4, 8); K.sky(1); K.hills(136, L, RR, 0.8); R.ground(140, '#2c363a'); path([...BR2, [420, 236], [840, 256]]); ink('120,100,86', 0.7, 9); path([...BR2, [420, 236], [840, 256]]); ink('60,52,52', 0.8, 6); brook(BR, 7, 12, k, now); [0.04, 0.2, 0.35, 0.5, 0.66, 0.8].forEach((u, n) => bank(BR, u, n % 2 ? 17 : -17, EPH, 5 + n * 0.3, ramp(k, u, u + 0.08), now)); [[296, 200], [326, 212]].forEach(([x, y]) => { const a = ramp(k, 0.9, 1) * (1 - q); if (a > 0.02) { haze(x, y, 26, 20, 0.7 * a, EPH); one(x, y, EPH, 6.5, a, now); } if (q > 0.1) out(x, y, 5.5, EPH, q); }); if (k > 0.95) brook(BR2, 11 * (1 - q) + 0.4, 6 * (1 - q) + 0.2, 1 - 0.7 * q, now);
    },
    raid({ s, now }) { // 夜里两点光下山去牵牲畜，红的从城里出来，两点灭了
      const k = ramp(s, 0.3, 3.8), q = ramp(s, 3.6, 6.4); K.sky(1); K.moon(70, 52, 0.7); K.hills(140, L, RR, 0.8); R.ground(166, '#2e3338'); R.hill(40, 126, 210, 190, '#26333f'); R.hebron(330, 184, 0.5, now, { lit: 0.8 }); for (let n = 0; n < 5; n++) (n % 2 ? sheep(210 + n * 22, 238 + (n % 3) * 10, 0.62, now * 0.5 + n, 0) : R.ox(200 + n * 24, 226 + (n % 3) * 12, 0.44, now * 0.4)); [[178, 222], [196, 250]].forEach(([x, y], n) => { const X = lerp(40 + n * 26, x, k), Y = lerp(150 + n * 10, y, k), z = ramp(q, 0.55 + n * 0.15, 0.75 + n * 0.15); if (z < 0.97) { haze(X, Y, 28, 22, 0.8 * (1 - z), EPH); one(X, Y, EPH, 7, 1 - z, now); } if (z > 0.2) out(X, Y, 6.2, EPH, z); }); for (let n = 0; n < 7; n++) { const u = ramp(q, n * 0.04, 0.55 + n * 0.04), x = lerp(318, 212 + (n % 3) * 34 + RND[n] * 10, u), y = lerp(188, 212 + n * 9, u); if (q > 0.01) { one(x, y, FOE, 5, 1, now); R.spear(x + 7, y + 7, 32); } }
    },
    mourn({ s, now }) { // 帐篷边一盏灯暗着，天亮又暗，弟兄们一点点围过来
      const k = ramp(s, 0.4, 4.8), q = ramp(s, 4, 7.8); day(0.35 * Math.abs(Math.sin(k * Math.PI * 1.5)) * (1 - q) + 0.2 * q); K.hills(144, L, RR, 0.8); R.ground(154, '#2c2e38'); R.booth(96, 202, 1.4, 0.25 + 0.4 * q); haze(200, 226, 60, 44, 0.35 + 0.5 * q, EPH); one(200, 228, EPH, 9, 0.45 + 0.4 * q, now); for (const x of [182, 218]) out(x, 250, 4.4, EPH, 0.8); for (let n = 0; n < 5; n++) { const u = (now * 0.35 + n / 5) % 1; ell(198 + (n % 3) * 3 - 3, 236 + u * 22, 1.3, 2); fill(`rgba(170,206,255,${0.75 * Math.sin(Math.PI * u) * (1 - 0.7 * q)})`); } [[258, 214], [286, 232], [256, 250], [142, 238], [152, 258], [310, 250]].forEach(([x, y], n) => { const z = ramp(q, n * 0.08, 0.5 + n * 0.08), X = lerp(n === 3 || n === 4 ? -40 : 440, x, z); haze(X, y, 26, 20, 0.6 * z, GOLD); one(X, y, n % 2 ? MAN : '255,232,170', 6, 1, now); });
    },
    beriah({ s, now }) { // 屋里两点光，中间多了一小点
      const k = ramp(s, 0.8, 5.6); R.room(now, { win: 308 }); box(52, 186, 44, 24, '#4a3a32', '196,150,100', 1, 1.2); R.lamp(72, 180, now, 0.4 + 0.6 * k, 1.1); R.mat(196, 238, 120); one(176, 210, PINK, 8.5, 0.8 + 0.2 * k, now); haze(176, 210, 44, 34, 0.7, PINK); one(258, 214, EPH, 9.5, 0.55 + 0.45 * k, now); haze(258, 214, 44, 34, 0.4 + 0.5 * k, EPH); haze(216, 218, 40, 32, k, '255,226,170'); one(216, 219, '255,226,170', 5.4, k, now); K.jar(340, 236, 30); for (const x of [30, 46]) out(x, 256, 4.4, EPH, 0.7);
    },
    build({ s, now }) { // 淡粉的一点站着，山坡上下两座城一层层砌起来，远处还有一座
      const k = ramp(s, 0.3, 7.4); day(0.45); K.hills(140, L, RR, 0.9); R.ground(176, '#38403e'); R.hill(290, 116, 300, 290, '#2e4148'); R.road(thru([[70, 288], [150, 246], [220, 206], [276, 152]]), 24, 9); const town = (x, y, z, q, seed) => { if (q < 0.01) return; g.save(); g.beginPath(); g.rect(x - 400, y - 74 * z * q, 800, 74 * z * q + 8); g.clip(); R.hebron(x, y, 0.55 * z, now, { lit: ramp(q, 0.8, 1) }); g.restore(); }; town(300, 146, 0.86, ramp(k, 0.4, 0.75), 1); town(110, 232, 1.2, ramp(k, 0, 0.42), 2); fade(ramp(k, 0.8, 1), () => G.village(360, 216, 0.95, 5, 6)); const x = lerp(206, 236, k); haze(x, 246, 54, 42, 0.9, PINK); one(x, 246, PINK, 9.5, 1, now); for (let n = 0; n < 8; n++) { const u = (now * 0.12 + n / 8) % 1, t = k < 0.42; one(lerp(210, t ? 130 : 296, u), lerp(258, t ? 236 : 150, u) + (n % 2) * 5, LAMP, 3, 0.8 * (1 - ramp(k, 0.9, 1)), now); } for (let n = 0; n < 6; n++) box(256 + [0, 17, 33, 8, 25, 16][n] + (n % 2), 266 - [0, 0, 0, 9, 9, 18][n], [16, 15, 17, 16, 15, 14][n], 8.6, n % 2 ? '#4c5674' : '#424c6a', STONE, 0.9, 1);
    },
    joshua({ s, now }) { // 河继续弯下去，九盏灯，最后一盏最亮
      const k = ramp(s, 0.2, 7.8); K.sky(1); K.hills(132, L, RR, 0.8); R.ground(136, '#293a3c'); tufts(146, 130, now, 60); brook(JO, 6, 22, k, now); [0.05, 0.16, 0.27, 0.38, 0.48, 0.58, 0.68, 0.78].forEach((u, n) => bank(JO, u, n % 2 ? 19 : -19, EPH, 4.4 + n * 0.3, ramp(k, u, u + 0.06), now)); const q = ramp(k, 0.86, 1); haze(292, 256, 80, 60, q, SKY); one(292, 254, SKY, 13, 0.55 * q, now); one(292, 254, GOLD, 9, q, now);
    },
    towns({ s, now }) { // 一座座城，每座连着几个村庄
      const k = ramp(s, 0.3, 6.6); day(0.35); K.hills(138, L, RR, 0.9); R.ground(144, '#2f4540'); tufts(152, 130, now, 70); [[74, 174, 0.3, MAN], [220, 166, 0.28, MAN], [338, 180, 0.32, MAN], [120, 236, 0.42, EPH], [290, 246, 0.44, EPH]].forEach(([x, y, z, c], n) => { const q = ramp(k, n * 0.17, n * 0.17 + 0.18); R.hebron(x, y, z, now, { lit: 0.15 + 0.85 * q }); haze(x, y, 60, 36, 0.6 * q, c); one(x, y + 11, c, 5.6, q, now); [[-46, 14], [44, 16], [-26, 30]].forEach(([a, b], m) => { const w = ramp(q, 0.3 + m * 0.2, 0.6 + m * 0.2); G.village(x + a * (0.6 + z), y + b * 0.8, 0.46 + z * 0.4, 3, n * 5 + m, 0.35 + 0.65 * w); one(x + a * (0.6 + z) + 9, y + b * 0.8 + 6, c, 3, w, now); }); });
    },
    asher({ s, now }) { // 河流进海；橄榄树，四盏灯和一盏淡粉
      const k = ramp(s, 0.4, 6.4); day(0.45); K.hills(136, 120, RR, 1); g.fillStyle = '#1b4478'; path([[L, 144], [140, 144], [110, 190], [130, 240], [96, 300], [L, 300]]); g.closePath(); g.fill(); path([[140, 144], [RR, 144], [RR, 300], [96, 300], [130, 240], [110, 190]]); g.closePath(); fill('#2f4a40'); ink('240,226,190', 0.7, 1.4); for (let n = 0; n < 26; n++) { const x = lerp(-160, 92, RND[n]), y = 152 + RND[n + 30] * 130, w = 7 + 6 * RND[n + 60], d = Math.sin(now * 0.8 + n) * 4; seg(x + d - w, y, x + d + w, y, LAMP, 0.35, 1); } brook(AS, 5, 16, 1, now); for (const [x, y] of [[180, 180], [234, 184], [330, 188], [376, 196], [330, 244], [190, 262], [262, 262]]) R.olive(x, y, 1, now); [[160, 196], [208, 236], [296, 216], [352, 226]].forEach(([x, y], n) => { const q = ramp(k, n * 0.16, n * 0.16 + 0.18); haze(x, y, 30, 24, 0.7 * q, ASH); one(x, y, ASH, 7, q, now); }); const q = ramp(k, 0.72, 0.95); haze(252, 232, 44, 34, q, PINK); one(252, 232, PINK, 7.5, q, now); K.jar(296, 274, 24);
    },
    many({ s, now }) { // 亚设的人从一点一层层多起来
      const k = ramp(s, 0.2, 7); day(0.1); K.hills(138, L, RR, 0.8); g.fillStyle = '#1b4478'; path([[L, 146], [40, 146], [20, 200], [36, 300], [L, 300]]); g.closePath(); g.fill(); path([[40, 146], [RR, 146], [RR, 300], [36, 300], [20, 200]]); g.closePath(); fill('#2a3f3c'); ink('240,226,190', 0.6, 1.3); const P = pts(260, 214, 222, 158, 56, 4); P.forEach(([x, y], n) => { const d = Math.hypot((x - 214) / 158, (y - 222) / 56), on = ramp(k, d * 0.8, d * 0.8 + 0.16); if (on > 0) { if (n % 23 === 0) R.spear(x + 4, y + 5, 24, on); one(x, y, ASH, 2.7, on, now); } }); haze(214, 222, 60 + 120 * k, 40 + 40 * k, 0.6, ASH); one(214, 222, ASH, 8, 1, now); for (const [x, y] of [[70, 172], [340, 168], [380, 180]]) R.olive(x, y, 0.9, now);
    },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets: SETS }, opts);
