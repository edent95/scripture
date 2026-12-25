// 《历代志上》第 8 章故事版的画面：便雅悯。这一章的家谱是从同一口井边走开的小路：每条路上一串脚印，走到哪里，哪里住下一家；最长的一条走到扫罗家。
// 光：便雅悯人 淡青白（照约书亚记的 TRIBE）；扫罗 紫、窄额带；约拿单 青绿；米力巴力 金绿；迦特人、掳人的 红；妻子 淡粉。上帝没有样子。
import { GOLD, L, LAMP, PALE, R as RR, cl, lerp, makeFilm, ramp } from './kit.js';
import { TRIBE } from './legacy/joshua-1.js';
import { tongues } from './genesis-10.js';
import { FOE, KING, PINK, RND } from './1chronicles-1.js';
import { brooks } from './legacy/1chronicles-4.js';

const BEN = TRIBE.benjamin, JON = '122,220,184', MER = '196,222,150', STONE = '222,204,170';

export const BEATS = [
  { at: '便雅悯上一章数过了', set: 'well', dur: 7.5, p: { on: 1 } },
  { at: '便雅悯有五个儿子', set: 'well', dur: 8, p: { on: 1, five: 1 } },
  { at: '其中有几家住在迦巴', set: 'moved', dur: 8, p: { on: 1 } },
  { at: '有个沙哈连打发走了', set: 'moab', dur: 8.5, p: { on: 1 } },
  { at: '他的后代造了城', set: 'ono', dur: 8, p: { on: 1 } },
  { at: '还有比利亚和示玛', set: 'chase', dur: 7.5, p: { on: 1 } },
  { at: '接着是一长串名字', set: 'city', dur: 8.5, p: { on: 1 } },
  { at: '另有一家住在基遍', set: 'doors', dur: 8, p: { on: 1 } },
  { at: '接着数到扫罗家', set: 'saul', dur: 8, p: { on: 1 } },
  { at: '扫罗有四个儿子', set: 'four', dur: 8, p: { on: 1 } },
  { at: '约拿单留下一个儿子', set: 'table', dur: 8.5, p: { on: 1 } },
  { at: '又数了好多代', set: 'path', dur: 8.5, p: { on: 1 } },
  { at: '最后数到乌兰的儿孙', set: 'archers', dur: 8.5, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.well = { on: 0, five: 0 };

const FIVE = [[[186, 232], [130, 222], [96, 196], [50, 184]], [[196, 218], [170, 190], [126, 172], [118, 158]], [[212, 216], [232, 188], [224, 170], [250, 156]], [[232, 226], [290, 212], [310, 188], [356, 180]], [[232, 242], [280, 252], [310, 246], [350, 258]]];
const MOVE = [[70, 214], [150, 238], [220, 222], [290, 230], [350, 198]];
const MOAB = [[20, 218], [70, 236], [130, 224], [176, 232], [236, 210], [290, 214], [338, 186]];
const CHASE = [[96, 214], [170, 230], [240, 216], [310, 236], [470, 230]];
const DOWN = [[40, 152], [98, 158], [150, 150], [220, 160], [290, 154], [344, 172], [300, 196], [222, 190], [140, 200], [78, 224], [130, 252], [220, 246], [330, 262]];

const SETS = (K) => {
  const R = brooks(K), G = tongues(K), { g, at, ell, fill, ink, path, seg } = K, { box, day, fade, haze, one, out, prints, pts, road, saul, thru, tufts, well } = R;
  /** 踩出来的小路：一条淡的土色，走过的地方有脚印 */
  const trail = (P, k, c, w0 = 5, w1 = 8, gap = 0.08) => { const F = thru(P); road(F, w0, w1); prints(F, k, c, 1.2, gap); return F; };
  return {
    well({ s, now, p }) { // 一口井边一点光；五条小路走开，路的尽头亮起五家
      const q = p.five, k = q > 0.001 ? 1 : ramp(s, 0.6, 5); K.sky(1); K.hills(136, L, RR, 0.9); R.ground(142, '#2c343c'); tufts(150, 130, now, 60); if (q > 0) FIVE.forEach((P, n) => { const u = ramp(q, n * 0.09, 0.55 + n * 0.09), F = trail(P, u, BEN, 6, 4, 0.1), [x, y] = F(1), z = ramp(u, 0.85, 1); fade(ramp(q, 0, 0.1), () => G.village(x + (n % 2 ? -4 : 6), y - 8, 0.72, 4, n * 6, 0.2 + 0.8 * z)); const [a, b] = F(u); haze(a, b, 24, 20, 0.7, BEN); one(a, b, BEN, 6 - n * 0.4, 1, now); }); well(210, 242, 1.7); haze(166, 244, 30 + 30 * k, 26 + 20 * k, 0.3 + 0.6 * k, BEN); one(166, 246, BEN, lerp(4, 9.5, k), 0.5 + 0.5 * k, now);
    },
    moved({ s, now }) { // 山村的灯一盏盏离开，走到远处另一个地方
      const k = ramp(s, 0.4, 7); day(0.15); K.hills(140, L, RR, 0.9); R.ground(150, '#33343c'); R.hill(60, 146, 170, 200, '#2a3644'); G.village(66, 176, 1.2, 5, 3, 1 - k); G.village(352, 180, 0.95, 5, 8, 0.2 + 0.8 * ramp(k, 0.7, 1)); const F = trail(MOVE, k, BEN, 12, 7, 0.06); for (let n = 0; n < 16; n++) { const u = k * 1.35 - n * 0.022; if (u < 0) { one(50 + (n % 6) * 11, 200 + (n % 3) * 7, BEN, 3.2, 1, now); continue; } const [x, y] = F(Math.min(1, u)), e = u > 1 ? 1 : 0; one(x + e * (RND[n] - 0.5) * 60, y - 4 + (n % 3) * 6 + e * RND[n + 9] * 16, BEN, 3.6, 0.8, now); } for (const d of [0.06, -0.34]) { const [x, y] = F(cl(k * 1.2 + d)); one(x, y - 16, FOE, 4.8, 1, now); R.spear(x + 7, y - 9, 30); }
    },
    moab({ s, now }) { // 过了河，走上红褐的高地；路边两点淡粉留在后面；田里几盏小灯
      const k = ramp(s, 0.3, 7); day(0.45); K.hills(136, L, 190, 0.9); R.mount(330, 92, 340, 172, '#4a3138'); R.ground(160, '#4a3b36'); G.river(G.bend([[172, 160, 5], [160, 190, 9], [184, 226, 13], [164, 300, 20]]), now); const F = trail(MOAB, k, BEN, 14, 7, 0.06), [x, y] = F(k); for (const [a, b] of [[34, 240], [58, 250]]) { haze(a, b, 26, 20, 0.6, PINK); one(a, b, PINK, 6.5, 0.85, now); } haze(x, y - 5, 40, 32, 0.8, BEN); one(x, y - 5, BEN, 8.5, 1, now); const q = ramp(k, 0.82, 1); fade(q, () => { R.booth(300, 246, 0.9, 0.9); }); haze(362, 192, 26, 20, 0.7 * q, PINK); one(362, 190, PINK, 6.5, q, now); [[326, 214], [344, 226], [362, 218], [380, 230]].forEach(([a, b], n) => one(a, b, BEN, 4.2, ramp(k, 0.84 + n * 0.04, 0.88 + n * 0.04), now)); for (let n = 0; n < 40; n++) { const a = 212 + RND[n] * 200, b = 256 + RND[n + 40] * 34; seg(a, b, a + Math.sin(now + a), b - 9, '236,200,110', 0.8, 1); }
    },
    ono({ s, now }) { // 平地上两座城，石头一层层上去，灯进去
      const k = ramp(s, 0.3, 7); day(0.5); K.hills(144, L, RR, 0.6); R.ground(150, '#3a4240'); tufts(158, 120, now, 50); const up = (x, y, z, q) => { if (q < 0.01) return; g.save(); g.beginPath(); g.rect(x - 400, y - 92 * z * q, 800, 92 * z * q + 8); g.clip(); R.hebron(x, y, 0.62 * z, now, { lit: ramp(q, 0.75, 1) }); g.restore(); }; up(300, 192, 0.85, ramp(k, 0.4, 0.85)); up(110, 236, 1.1, ramp(k, 0, 0.5)); [[330, 246], [364, 256], [262, 262]].forEach(([x, y], n) => fade(ramp(k, 0.72 + n * 0.09, 0.82 + n * 0.09), () => G.village(x, y, 0.72, 3, n * 4))); haze(206, 252, 44, 34, 0.8, BEN); one(206, 252, BEN, 8.5, 1, now); for (let n = 0; n < 9; n++) { const u = (now * 0.13 + n / 9) % 1, w = k < 0.5; one(lerp(200, w ? 140 : 290, u), lerp(258, w ? 240 : 196, u) + (n % 2) * 6, BEN, 3.2, 0.85, now); }
    },
    chase({ s, now }) { // 红的往右跑，两大点领着一群青白的在后面追
      const k = ramp(s, 0.3, 6.6); day(0.3); K.hills(140, L, RR, 0.9); R.ground(150, '#3a3836'); R.hebron(70, 192, 0.5, now, { lit: 0.9 }); const F = thru(CHASE); road(thru([[60, 196], [76, 206], [96, 214]]), 9, 16); road(F, 16, 16); for (let n = 0; n < 13; n++) { const [x, y] = F(cl(0.24 + k * 0.72 - n * 0.018)); one(x, y - 4 + ((n * 5) % 4) * 7 - 8, FOE, 4.2, 1 - ramp(k, 0.9, 1) * 0.6, now); } for (let n = 0; n < 18; n++) { const [x, y] = F(cl(0.02 + k * 0.54 - n * 0.014)), lead = n < 2; if (lead) haze(x, y, 34, 28, 0.8, BEN); one(x + (lead ? 10 : 0), y - 4 + ((n * 5) % 4) * 7 - 8, BEN, lead ? 7.5 : 3.8, 1, now); if (n % 5 === 2) R.spear(x + 6, y + 4, 28); } { const [x, y] = F(cl(0.1 + k * 0.6)); R.dust(x, y + 8, 60, now, 0.7 * k); }
    },
    city({ s, now }) { // 夜里的耶路撒冷，一窗一窗亮；门前一长队人往里走
      const k = ramp(s, 0.3, 7.6); K.sky(1); K.hills(146, L, RR, 0.8); R.ground(196, '#2a2e40'); R.zion(200, 200, 1.1, now, { lit: 0.1 + 0.9 * k, wall: 1, house: 1, gate: 1 }); haze(200, 150, 150, 80, 0.7 * k); for (let n = 0; n < 36; n++) { const u = cl(k * 1.7 - RND[n] * 0.7), e = n % 2 ? 1 : -1, x = lerp(200 + e * (110 + RND[n + 40] * 150), 200 + e * 5, u), y = lerp(250 + RND[n + 80] * 30, 208, u); if (u < 0.98) one(x, y, BEN, 3.8, 1, now); }
    },
    doors({ s, now }) { // 路两边的屋子门对着门；从左边来的一家住进右边，门亮了
      const k = ramp(s, 0.4, 6.4); day(0.2); K.hills(140, L, RR, 0.9); R.ground(150, '#33343e'); G.village(30, 166, 0.9, 5, 5); path([[178, 150], [222, 150], [270, 300], [130, 300]]); g.closePath(); fill('#454150'); ink(STONE, 0.4, 1); R.house(96, 190, 0.95, now, { lit: 1 }); R.house(70, 254, 1.3, now, { lit: 1 }); R.house(306, 190, 0.95, now, { lit: ramp(k, 0.6, 0.8) }); R.house(334, 254, 1.3, now, { lit: ramp(k, 0.8, 1) }); for (const [x, y] of [[142, 200], [130, 256]]) { haze(x, y, 26, 20, 0.7, BEN); one(x, y, BEN, 6, 1, now); } [[256, 200], [268, 256]].forEach(([x, y], n) => { const u = ramp(k, n * 0.2, 0.7 + n * 0.25), F = (w) => [w < 0.5 ? lerp(48, 200, w * 2) : lerp(200, x, w * 2 - 1), w < 0.5 ? lerp(174, 186 + n * 24, w * 2) : lerp(186 + n * 24, y, w * 2 - 1)], [a, b] = F(u); prints(F, u, BEN, 1.1, 0.09); haze(a, b, 28, 22, 0.7, BEN); one(a, b, BEN, 6.5, 1, now); one(a - 9, b + 7, BEN, 3.6, 1, now); });
    },
    saul({ s, now }) { // 一条小路上两盏灯，第三盏变紫，额带落下
      const k = ramp(s, 0.4, 5), q = ramp(s, 5, 7); day(0.12); K.hills(140, L, RR, 0.9); R.ground(150, '#2c333c'); road(thru([[-440, 206], [-200, 184], [20, 192]]), 7, 7); const P = [[20, 192], [96, 218], [180, 206], [270, 228]], F = trail(P, k, BEN, 7, 14, 0.06); [[0.18, 6.5], [0.55, 7.5]].forEach(([u, r]) => { const [x, y] = F(u), a = ramp(k, u, u + 0.08); haze(x, y - 5, 30, 24, 0.7 * a, BEN); one(x, y - 5, BEN, r, a, now); }); const [x, y] = F(k); if (q < 0.02) one(x, y - 5, BEN, 6 + 3 * k, 1, now); else { haze(x, y - 8, 60 + 30 * q, 48 + 20 * q, 0.9 * q, KING); one(x, y - 8, KING, 11 + q, 1, now); R.crown(x, y - 8 - 12.4 - 24 * (1 - q), 1.15, q); } R.village(330, 176, 0.5, 0.8, now, 4); R.olive(340, 262, 1.1, now); R.olive(150, 268, 1, now);
    },
    four({ s, now }) { // 扫罗和四个儿子；约拿单最亮，旁边放着弓
      const k = ramp(s, 0.4, 6); R.room(now, { win: 330 }); box(28, 186, 40, 22, '#4a3a32', '196,150,100', 1, 1.2); R.lamp(46, 180, now, 1, 1.1); haze(110, 206, 60, 46, 0.9, KING); saul(110, 206, 11.5, now); [[196, 222, JON, 9.5], [246, 238, BEN, 6.5], [284, 224, BEN, 6.2], [324, 240, BEN, 6]].forEach(([x, y, c, r], n) => { const q = ramp(k, n * 0.17, n * 0.17 + 0.18); haze(x, y, r * 4.6, r * 3.6, 0.8 * q, c); one(x, y, c, r, q, now); }); fade(ramp(k, 0.25, 0.5), () => { R.bow(206, 266, 0.8, Math.PI / 2 - 0.2); R.arrow(236, 268, 0.7, 0); }); R.spear(82, 222, 60);
    },
    table({ s, now }) { // 王的屋里，一点光慢慢挪到桌边，和金的坐在一起
      const k = ramp(s, 0.4, 6.4); R.room(now, { win: 60 }); for (const [x, y] of [[30, 214], [372, 214]]) { seg(x, y, x, y - 38, '196,150,100', 1, 3); R.lamp(x, y - 40, now, 1, 0.9); } box(126, 212, 160, 10, '#6a4630', '236,190,130', 1, 1.4); for (const x of [140, 272]) seg(x, 222, x, 244, '196,150,100', 1, 4); for (const x of [152, 186, 246]) R.loaf(x, 206, 0.7, now, 0); K.jar(216, 210, 20); haze(206, 190, 110, 50, 0.6); R.dav(206, 190, 11, now, { crown: 1 }); for (const [x, y] of [[156, 188], [244, 188]]) one(x, y, LAMP, 6.5, 1, now); const F = (u) => [lerp(20, 108, u), 252 - 34 * u + 3 * Math.sin(u * 18)], [x, y] = F(k); for (let n = 0; n < 9; n++) { const u = n / 9; if (u < k) { const [a, b] = F(u); seg(a - 5, b + 8, a + 4, b + 7, MER, 0.45, 1.6); } } haze(x, y, 44, 34, 0.9, MER); one(x, y, MER, 8, 1, now); seg(x + 13, y + 10, x + 11, y - 22, '196,150,100', 1, 2.2);
    },
    path({ s, now }) { // 一条长长的小路，一家一家亮下去
      const k = ramp(s, 0.2, 7.8); K.sky(1); K.hills(130, L, RR, 0.8); R.ground(136, '#2a343a'); tufts(146, 130, now, 50); const F = trail(DOWN, k, MER, 5, 13, 0.025); for (let n = 0; n < 10; n++) { const u = 0.03 + n * 0.103, [x, y] = F(u), z = lerp(0.7, 1.25, (y - 150) / 112), q = ramp(k, u, u + 0.05); G.hut(x + 13 * z, y - 3, 17 * z, 13 * z, '232,206,160', q > 0.5 ? 1 : 0); haze(x, y - 5, 26 * z, 20 * z, 0.7 * q, MER); one(x - 4 * z, y - 5, n ? BEN : MER, 4.8 * z, q, now); }
    },
    archers({ s, now }) { // 一百五十盏灯，弓拉开，箭一起飞过去
      const k = ramp(s, 0.3, 4.6), q = ramp(s, 4.8, 7.6); day(0.35); K.hills(142, L, RR, 0.9); R.ground(150, '#35403c'); tufts(158, 120, now, 50); for (let n = 0; n < 150; n++) { const r = Math.floor(n / 30), x = -6 + (n % 30) * 9.4 + (RND[n] - 0.5) * 6 + r * 4, y = 196 + r * 19 + (RND[n + 150] - 0.5) * 9, on = ramp(k, (n % 30) / 38 + r * 0.03, (n % 30) / 38 + r * 0.03 + 0.08); if (on > 0) one(x, y, BEN, 3.2, on, now); } for (let n = 0; n < 9; n++) { const x = 20 + n * 28, y = 184 + (n % 3) * 36, a = ramp(k, n * 0.09, n * 0.09 + 0.1); fade(a, () => R.bow(x + 8, y, 0.42, 0)); } if (q > 0) for (let n = 0; n < 16; n++) { const u = q * 1.3 - RND[n] * 0.3; if (u <= 0) continue; const w = Math.min(1, u), x0 = 30 + n * 14, x = lerp(x0, 304 + (n % 8) * 13 + RND[n + 20] * 8, w), y1 = 206 + Math.floor(n / 8) * 34 + RND[n + 40] * 14, y = lerp(186 + (n % 3) * 26, y1, w) - 70 * Math.sin(Math.PI * w); R.arrow(x, y, 0.55, w >= 1 ? 0.95 + 0.4 * RND[n + 60] : Math.atan2(-70 * Math.PI * Math.cos(Math.PI * w) + 30, 290)); }
    },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets: SETS }, opts);
