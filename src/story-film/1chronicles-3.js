// 《历代志上》第 3 章故事版的画面：大卫家。这一章的家谱是一盏灯点着下一盏：十六个王是石阶上十六盏泥灯；城破以后灯小了，换到平常人家里，还是一盏接一盏。
// 光：大卫 金，孩子们 蓝白，母亲 淡粉，拔书亚 淡粉，他玛 淡紫（照撒母耳记下第 13 章），所罗门 橙金加窄额带，巴比伦人 红，耶哥尼雅 紫，所罗巴伯 青绿。
import { GOLD, L, LAMP, PALE, R as RR, cl, lerp, makeFilm, ramp } from './kit.js';
import { tongues } from './genesis-10.js';
import { BARK, FOE, KING, PINK, RND, roots } from './1chronicles-1.js';

const TAMAR = '214,190,255', SOL = '255,190,112', ZERUB = '120,222,190', KIDS = ['110,200,190', '176,226,176', '255,150,90', '240,206,150', '176,206,255', '206,190,240'];

export const BEATS = [
  { at: '六个孩子，六个母亲', set: 'six', dur: 8, p: { on: 1 } },
  { at: '他在希伯仑作王七年零六个月', set: 'move', dur: 8, p: { on: 1 } },
  { at: '拔书亚给他生了四个儿子', set: 'four', dur: 7.5, p: { on: 1 } },
  { at: '还有九个儿子，也是在这里生的', set: 'nine', dur: 8, p: { on: 1 } },
  { at: '往下却只跟一个', set: 'first', dur: 7.5, p: { on: 1 } },
  { at: '一直数到约西亚', set: 'stairs', dur: 9.5, p: { on: 1 } },
  { at: '到了约西亚，忽然又写了四个儿子', set: 'four2', dur: 8, p: { on: 1 } },
  { at: '约雅敬的儿子是耶哥尼雅和西底家', set: 'fall', dur: 8, p: { on: 1 } },
  { at: '名单没有断', set: 'road', dur: 8.5, p: { on: 1 } },
  { at: '他名下还是写着七个儿子', set: 'babel', dur: 8, p: { on: 1 } },
  { at: '其中毗大雅生了所罗巴伯', set: 'stone', dur: 8.5, p: { on: 1 } },
  { at: '从所罗巴伯再往下', set: 'homes', dur: 8, p: { on: 1 } },
  { at: '最后是以利约乃的七个儿子', set: 'last', dur: 8.5, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));

const WAY = [[96, 204], [150, 226], [214, 222], [262, 200], [300, 176]], EXILE = [[-20, 176], [80, 196], [150, 222], [230, 214], [300, 236], [420, 230]], HOMEWARD = [[390, 178], [330, 196], [280, 186], [236, 204]];
const TOWNW = [[24, 262], [84, 246], [150, 252], [214, 232], [276, 236], [330, 214], [384, 206]];
// 石阶：两折，十六盏灯的位置，从左下往右、再折回来往上
const STEP = Array.from({ length: 16 }, (_, n) => (n < 8 ? [36 + n * 45, 262 - n * 7.5] : [351 - (n - 8) * 45, 166 - (n - 8) * 9.5]));

const SETS = (K) => {
  const R = roots(K), T = tongues(K), { g, at, ell, fill, ink, path, seg } = K, { box, crown, day, fade, haze, lamp, land, one, out, prints, relay, thru, tufts } = R;
  /** 石墙上的壁龛或台阶上放一盏泥灯；on 点着几成 */
  const clay = (x, y, on, now, k = 1) => { lamp(x, y, now, on > 0.02 ? on : 0, k); };
  /** 从灯嘴到下一盏灯嘴跳过去的火星 */
  const spark = (a, b, u, k = 1) => { if (u <= 0 || u >= 1) return; const x = lerp(a[0] + 9 * k, b[0] + 9 * k, u), y = lerp(a[1] - 8 * k, b[1] - 8 * k, u) - 18 * Math.sin(Math.PI * u); haze(x, y, 14, 12, 0.9); one(x, y, '255,232,170', 2.4, 1); };
  const stonewall = (now, y = 196) => { g.fillStyle = '#1c2440'; g.fillRect(L, -400, RR - L, 1100); for (let n = 0; n < 26; n++) R.courses(L, RR, y - n * 17, 1, 16.5, n * 13); g.fillStyle = 'rgba(12,16,36,0.55)'; g.fillRect(L, -400, RR - L, 400 + y); };
  return {
    six({ s, now }) { // 希伯仑城前：六位母亲，六个孩子一个个亮起
      const k = ramp(s, 0.3, 5.8); K.sky(1); K.hills(150, L, RR, 0.8); R.ground(196, '#2a3040'); R.hebron(200, 200, 0.94, now, { lit: 0.8 }); haze(200, 226, 60, 40, 0.9); R.dav(200, 224, 9, now, { crown: 1 });
      [[52, 224], [100, 234], [148, 246], [252, 246], [300, 234], [348, 224]].forEach(([x, y], n) => { const q = ramp(k, n * 0.13, n * 0.13 + 0.25); haze(x, y, 26, 22, 0.6, PINK); one(x, y, PINK, 6.5, 1, now); const u = lerp(0, 17, q); if (q > 0) { haze(x + u, y + u * 0.7, 20, 16, 0.6 * q, KIDS[n]); one(x + u, y + u * 0.7, KIDS[n], 4.4, q, now); } });
    },
    move({ s, now }) { // 从希伯仑走到耶路撒冷
      const k = ramp(s, 0.6, 6.6), F = thru(WAY); day(0.35); K.hills(140, L, RR, 0.8); R.ground(158, '#2e3a42'); tufts(166, 110, now, 60); R.hebron(74, 200, 0.42, now, { lit: 0.8 * (1 - k) }); R.zion(312, 200, 0.6, now, { lit: 0.25 + 0.75 * k }); const [x, y] = F(k); prints(F, k, GOLD, 1.2, 0.05); for (let n = 1; n < 6; n++) { const [a, b] = F(Math.max(0, k - 0.05 - n * 0.03)); if (k > 0.1) one(a, b + 6 + (n % 2) * 6, LAMP, 2.8, 1, now); } haze(x, y, 60, 46, 0.9); R.dav(x, y, 9, now, { crown: 1 });
      for (const [a, b] of [[40, 240], [190, 258], [360, 246]]) R.olive(a, b, 0.9, now);
    },
    four({ s, now }) { // 香柏木的屋里，四个孩子；最后一个最亮
      const k = ramp(s, 0.6, 5.6); R.cedarRoom(now, { win: 92, view: () => K.sky(1) }); clay(318, 178, 1, now, 1.4); box(298, 186, 44, 22, '#4a3428', BARK, 1, 1.2); haze(150, 216, 50, 40, 0.8); R.dav(110, 218, 9, now, { crown: 1 }); haze(170, 220, 46, 36, 0.8, PINK); one(170, 220, PINK, 8.5, 1, now);
      [[208, 240], [236, 232], [262, 242], [296, 230]].forEach(([x, y], n) => { const q = ramp(k, n * 0.2, n * 0.2 + 0.25), last = n === 3; haze(x, y, last ? 50 : 22, last ? 40 : 18, (last ? 1 : 0.5) * q, last ? SOL : LAMP); one(x, y, last ? SOL : LAMP, last ? 7 : 4.6, q, now); });
    },
    nine({ s, now }) { // 王宫院子里九个孩子和一个妹妹；墙外还有几点暗的
      const k = ramp(s, 0.4, 6); day(0.25); K.hills(140, L, RR, 0.7); R.ground(176, '#2f3142'); R.cedarHouse(96, 190, 1, now, { lit: 0.8 }); R.courses(250, RR, 212, 3, 11, 9); for (const x of [252]) R.tower(x, 212, 16, 44);
      [[56, 218], [92, 212], [128, 222], [164, 214], [70, 244], [106, 250], [142, 244], [178, 240], [204, 224]].forEach(([x, y], n) => { const q = ramp(k, n * 0.08, n * 0.08 + 0.12); haze(x, y, 20, 17, 0.5 * q); one(x, y, LAMP, 4.8, q, now); }); const q = ramp(k, 0.8, 1); haze(218, 250, 44, 34, 0.9 * q, TAMAR); one(218, 250, TAMAR, 7, q, now);
      for (const [x, y] of [[292, 196], [320, 202], [344, 194], [372, 200]]) one(x, y - 34, LAMP, 3, 0.35, now);
    },
    first({ s, now }) { // 一片灯火里，只有一盏被端起来，点着了第二盏
      const k = ramp(s, 0.6, 3.2), q = ramp(s, 3.4, 5.4), w = ramp(s, 5.2, 6.4); stonewall(now, 206); R.ground(206, '#2a2436'); box(60, 212, 280, 9, '#5a4030', BARK, 1, 1.4); for (const x of [76, 316]) box(x, 221, 8, 34, '#4a3428', BARK, 1, 1);
      for (let n = 0; n < 9; n++) clay(46 + n * 40 + (RND[n] - 0.5) * 10, 104 + (n % 2) * 26, 0.75 * (1 - 0.92 * k), now, 0.8); const a = [130, 204], b = [252, 204]; haze(140, 196, 90, 70, 0.7, SOL); clay(...a, 1, now, 2); clay(...b, w, now, 2); spark(a, b, q, 2); if (w > 0) haze(262, 196, 90, 70, 0.6 * w);
    },
    stairs({ s, now }) { // 十六盏灯，一盏点着一盏
      const k = ramp(s, 0.2, 8.6) * 15.6; stonewall(now, 300); g.fillStyle = 'rgba(10,14,32,0.35)'; g.fillRect(L, -300, RR - L, 900);
      for (const [a, b] of [[8, 16], [0, 8]]) for (let n = a; n < b; n++) { const [x, y] = STEP[n], x0 = n === 0 || n === 15 ? L : x - 22.5, x1 = n === 7 || n === 8 ? RR : x + 22.5; box(x0, y + 6, x1 - x0, n < 8 ? 300 : 400, n < 8 ? '#39425f' : '#2a3250'); seg(x0, y + 6, x1, y + 6, '222,204,170', 1, 1.8); if (n !== 0 && n !== 15) seg(n < 8 ? x0 : x1, y + 6, n < 8 ? x0 : x1, y + 15, '222,204,170', 0.8, 1.2); for (let m = 1; m < 7; m++) { fade(0.3, () => R.courses(x0, x1, y + 6 + m * 13, 1, 12, n * 7 + m)); } }
      STEP.forEach(([x, y], n) => { const on = cl((k - n) * 3 + (n ? 0 : 1)); clay(x, y, on, now, n === 15 || n === 0 ? 1.25 : 0.95); if (n < 15) spark([x, y], STEP[n + 1], cl(k - n - 0.35) * 1.6, 0.95); });
    },
    four2({ s, now }) { // 四盏灯排在窗台上，风一来，火苗东倒西歪，灭剩一盏
      const k = ramp(s, 0.2, 2), w = ramp(s, 2.6, 6); stonewall(now, 206); R.ground(206, '#2a2436'); box(250, 40, 96, 92, '#0a1022', '222,204,170', 1, 2); for (const [x, y] of [[266, 58], [300, 74], [326, 52]]) { ell(x, y, 1, 1); fill('rgba(214,224,248,0.8)'); } for (let n = 0; n < 5; n++) { g.fillStyle = `rgba(206,80,60,${0.13 * w})`; g.fillRect(251, 92 + n * 6, 94, 39 - n * 6); } R.shape([[251, 131], [251, 118], [272, 106, 296, 116], [322, 122, 345, 112], [345, 131]]); g.closePath(); fill('#0c1226'); box(20, 190, 360, 12, '#4a4a66', '222,204,170', 1, 1.6);
      [70, 154, 238, 322].forEach((x, n) => { const off = n === 1 ? 0 : ramp(w, 0.12 + n * 0.17, 0.4 + n * 0.17); clay(x, 184, k * (1 - off), now, 1.7); if (off > 0.2) R.smoke(x + 16, 176, 60, now, 0.7 * off); }); for (let n = 0; n < 9; n++) { const u = (now * 0.35 + n * 0.23) % 1, x = lerp(300, 10, u), y = 92 + n * 9 + 20 * u; seg(x, y, x + 26, y - 2, PALE, 0.55 * w * Math.sin(Math.PI * u), 1); }
    },
    fall({ s, now }) { // 山上的城，灯一片片灭，烟起来；一点紫光出了城门
      const k = ramp(s, 0.6, 6); K.sky(1); K.hills(150, L, RR, 0.7); haze(200, 120, 190, 80, 0.8 * k, '206,80,60'); R.zion(200, 226, 0.95, now, { lit: 0.85 * (1 - k), house: 1, gate: 0.6 * (1 - k) }); for (const [x, y, t] of [[150, 132, 0.2], [196, 128, 0.4], [250, 134, 0.55]]) { const q = ramp(k, t, t + 0.25); if (q > 0) { R.fire(x, y, 0.55 * q, now, q); R.smoke(x, y - 14, 90 * q, now, 0.9 * q, 1.4); } }
      R.ground(236, '#26263a'); for (let n = 0; n < 26; n++) { const x = n < 13 ? 10 + n * 10 : 262 + (n - 13) * 11, y = 246 + RND[n] * 22; one(x, y, FOE, 3, 1, now); if (n % 3 === 0) R.spear(x + 5, y + 6, 24); } const y = lerp(150, 250, k); haze(200, y, 34, 28, 0.8, KING); one(200, y, KING, 6.5, 1, now);
    },
    road({ s, now }) { // 队伍沿河往远处走，中间一点紫光和一盏护着的灯
      const k = ramp(s, 0.4, 7.4), F = thru(EXILE); K.sky(1); K.hills(150, L, RR, 0.8); R.ground(150, '#37313a'); T.river(T.bend([[330, 150, 5], [300, 176, 9], [352, 196, 14]].map(([x, y, w]) => [x, y, w])), now, 0); T.town(352, 156, 0.5, 1, 0.7); { const W = Array.from({ length: 63 }, (_, i) => { const x = L + i * 20; return [x, 264 + 4 * Math.sin(x * 0.02)]; }); path(W); g.lineTo(RR, 600); g.lineTo(L, 600); g.closePath(); fill('#17386a'); path(W); ink(LAMP, 0.8, 1.2); for (let n = 0; n < 40; n++) { const x = L + n * 31, y = 274 + (n % 3) * 6; seg(x, y, x + 14, y, LAMP, 0.4, 0.8); } }
      for (let n = 0; n < 22; n++) { const u = 0.12 + k * 0.62 - n * 0.022; if (u < 0) continue; const [x, y] = F(u), a = (RND[n] - 0.5) * 18; if (n === 6) { haze(x, y - 2, 44, 34, 0.9, KING); one(x, y - 2, KING, 7.5, 1, now); lamp(x + 20, y + 6, now, 1, 0.9); } else one(x, y + a, LAMP, 3.2, 0.8, now); } for (const e of [0.3, -0.24]) { const [x, y] = F(cl(0.12 + k * 0.62 - 0.13 + e * 0.9)); one(x, y - 22, FOE, 4.6, 1, now); R.spear(x + 7, y - 12, 34); } for (const x of [40, 130, 250]) K.palm(x, 176 + (x % 3) * 4, 34, 0.7);
    },
    babel({ s, now }) { // 巴比伦的大城脚下，河边一间泥屋，七盏小灯
      const k = ramp(s, 0.4, 6); K.sky(1); K.hills(160, L, RR, 0.4); R.ground(160, '#2c2a38'); T.town(120, 178, 1.05, 1, 0.55); T.town(342, 172, 0.6, 1, 0.45); T.river(T.bend([[236, 162, 6], [250, 190, 12], [226, 230, 20], [250, 300, 30]]), now); for (const [x, y] of [[196, 214], [286, 196], [382, 220]]) K.palm(x, y, 44, 0.9);
      T.hut(318, 246, 62, 40, '#4a3a3a', 0.9); haze(272, 262, 46, 34, 0.7, KING); one(270, 262, KING, 7, 1, now); [[296, 262], [318, 268], [342, 262], [364, 254], [380, 266], [306, 278], [334, 282]].forEach(([x, y], n) => { const q = ramp(k, n * 0.11, n * 0.11 + 0.2); haze(x, y, 16, 13, 0.7 * q); one(x, y, '255,226,170', 4.2, q, now); });
    },
    stone({ s, now }) { // 回来的人把石头一块块重新摆成根基
      const k = ramp(s, 0.3, 3), q = ramp(s, 2.2, 7.4), F = thru(HOMEWARD); day(0.3 + 0.4 * q); K.hills(146, L, RR, 0.8); R.ground(158, '#38343f'); for (let n = 0; n < 16; n++) { const x = 10 + RND[n] * 380, y = 176 + RND[n + 30] * 92; if (x > 60 && x < 300 && y > 190) continue; at(x, y, RND[n + 60] * 0.6 - 0.3, () => box(-9, -7, 18, 9, '#39425f', '222,204,170', 0.6, 1)); }
      const quad = [[70, 246], [250, 252], [286, 216], [116, 212]]; path(quad); g.closePath(); fill('#433c42'); ink(BARK, 0.7, 1); for (let n = 0; n < 40; n++) { const a = 0.08 + RND[n + 90] * 0.84, b = 0.1 + RND[n + 140] * 0.8; ell(lerp(lerp(116, 286, a), lerp(70, 250, a), b), lerp(lerp(212, 216, a), lerp(246, 252, a), b), 4 + RND[n + 190] * 4, 2.4); fill(n % 2 ? '#5a5260' : '#39425f'); ink('222,204,170', 0.35, 0.7); } const B = []; for (let n = 0; n < 8; n++) B.push([lerp(116, 286, n / 7), lerp(212, 216, n / 7)]); for (let n = 1; n < 4; n++) B.push([lerp(286, 250, n / 4), lerp(216, 252, n / 4)]); for (let n = 1; n < 4; n++) B.push([lerp(116, 70, n / 4), lerp(212, 246, n / 4)]); for (let n = 0; n < 8; n++) B.push([lerp(70, 250, n / 7), lerp(246, 252, n / 7)]); B.forEach(([x, y], n) => { const u = ramp(q, n * 0.04, n * 0.04 + 0.12); if (u > 0) at(x, lerp(y - 26, y, u), 0, () => fade(u, () => { box(-13, -12, 26, 13, '#5a6484', '240,226,196', 1, 1.2); seg(-13, -12, 13, -12, '255,240,210', 1, 1.8); })); });
      const [x, y] = F(k); prints(F, k, ZERUB); haze(x - 40 * q, y + 26 * q, 60, 46, 0.9, ZERUB); one(x - 40 * q, y + 26 * q, ZERUB, 8.5, 1, now); for (const [a, b] of [[44, 214], [40, 256], [310, 250], [326, 224], [160, 268], [220, 272]]) one(a, b, LAMP, 4, k, now);
    },
    homes({ s, now }) { // 平常的村子，一家灯亮了，下一家接着亮
      const k = ramp(s, 0.3, 7); K.sky(1); K.hills(150, L, RR, 0.8); R.ground(150, '#26343e'); const H = [[60, 190], [142, 178], [226, 186], [316, 176], [94, 244], [190, 236], [290, 244], [370, 226]]; H.forEach(([x, y], n) => { const q = ramp(k, n * 0.11, n * 0.11 + 0.12); R.house(x, y, 0.58, now, { lit: q }); if (q > 0) { haze(x, y - 8, 34, 26, 0.6 * q); one(x - 24, y + 9, LAMP, 4.6, q, now); one(x + 20, y + 11, n % 3 ? LAMP : PINK, 3.6, q, now); } if (n < 7) { const u = cl((k - n * 0.11 - 0.05) * 14); if (u > 0 && u < 1) one(lerp(x, H[n + 1][0], u), lerp(y, H[n + 1][1], u), '255,232,170', 2.4, 1); } });
    },
    last({ s, now }) { // 一条弯路，沿路的灯从远处的城一直排到眼前，最后七盏
      const k = ramp(s, 0.3, 7.6), F = thru(TOWNW); K.sky(1); K.hills(150, L, RR, 0.8); R.ground(150, '#22303c'); R.zion(330, 176, 0.42, now, { lit: 0.25, wall: 0.7 }); const G = thru([[318, 178], [272, 190], [306, 208], [240, 216], [150, 210], [96, 222], [140, 240], [200, 248]]); for (let n = 0; n < 24; n++) { const [x, y] = G(n / 23), q = cl((k * 1.4 - n / 23) * 8); lamp(x, y, now, q, lerp(0.34, 0.62, n / 23)); }
      [[90, 262], [134, 270], [178, 264], [222, 272], [266, 264], [308, 270], [350, 260]].forEach(([x, y], n) => { const q = ramp(k, 0.68 + n * 0.04, 0.74 + n * 0.04); lamp(x, y, now, q, 1.05 + (n === 6 ? 0.3 : 0)); });
    },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets: SETS }, opts);
