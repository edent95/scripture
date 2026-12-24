// 《使徒行传》第 13 章故事版的画面：安提阿送出两个人、塞浦路斯岛上的总督、彼西底的安提阿会堂里那篇长长的话、跺掉的尘土。
// 光的说法照第 1 章。扫罗归主前后是同一个人；经文里另一位扫罗（基士的儿子，以色列的王）画成古铜色 OLDKING，不用保罗的橙。
// 以吕马 暗黄绿 ELYM，总督 珊瑚金 PROC，大卫 金褐 DAVID，说外族话的人 青绿 GREEK。
//
// ── journeyProps(K)：第 13、14 章共用（已经并好 nightProps）──
//   southMap(now, { d }) 今天土耳其南岸的地图，海在下面；各地位置 SP；place(p, k, now, z) 点亮地图上的一座城
//   peaks(now, d) 托鲁斯的雪山口；hilltown(now, { d, lit }) 山上的城，地在 y=200；lyre(x, y, k, now) 里拉琴；tent(x, y, k) 在第 10 章；rock(x, y, k, o) 石坟，o=1 石头滚开；horn(x, y, k) 膏油的角
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { BARNABAS, DIM, FOE, HOLY, PAUL, RND, STONE, WOMAN, WOOD, scatter } from './acts-8.js';
import { GREEK, PT, WARM } from './acts-11.js';
import { MARKJ, nightProps } from './acts-12.js';

export const ELYM = '176,190,72', PROC = '255,190,140', DAVID = '232,182,110', OLDKING = '184,132,110';
export const SP = { perga: [150, 186], att: [120, 194], pant: [128, 108], icon: [214, 114], lystra: [208, 146], derbe: [262, 154], cyp: [262, 262], paphos: [212, 266], ant: [396, 206] };

export function journeyProps(K) {
  const A = nightProps(K), { g, at, ell, fill, hills, ink, path, seg } = K, { box, day, ground, haze, quad, shape, town, wall } = A;
  const southMap = (now, { d = 0.3 } = {}) => { day(d); K.water(0, 12, 0.02, 60); g.fillStyle = 'rgba(14,30,62,0.5)'; g.fillRect(L * 2, 58, 2500, 500); const C = [[L, 214], [40, 200], [96, 204], [128, 194], [176, 200], [230, 222], [286, 214], [330, 192], [372, 196], [384, 230], [372, 300]]; path([[L, 58], ...C, [R, 400], [R, 58]]); g.closePath(); fill('#22304f'); path(C); ink(STONE, 1, 1.8); shape([[186, 262], [196, 246, 226, 248], [250, 238, 276, 240], [304, 236, 326, 226], [320, 242, 304, 250], [306, 264, 280, 268], [250, 282, 222, 278], [196, 280, 186, 262]]); g.closePath(); fill('#22304f'); ink(STONE, 1, 1.6); for (const [x, y, h] of [[60, 168, 20], [92, 162, 24], [160, 162, 22], [176, 172, 16], [244, 186, 20], [270, 190, 18], [310, 172, 22], [340, 164, 22], [20, 172, 20], [-60, 170, 26], [-160, 160, 28], [440, 140, 26], [520, 170, 30]]) { path([[x - h, y], [x, y - h], [x + h, y]]); ink(STONE, 0.6, 1.3); path([[x - h * 0.3, y - h * 0.7], [x, y - h], [x + h * 0.3, y - h * 0.7]]); ink('240,246,255', 0.8, 1.6); } };
  const place = ([x, y], k, now, z = 0.15) => { haze(x, y - 5, 34 * k, 22 * k, k); town(x, y, z, now, 0.15 + 0.85 * k); };
  const peaks = (now, d = 0.4) => { day(d); for (const [b, c, w] of [['#26324f', 128, 0], ['#1f2a47', 158, 60]]) for (let n = -4; n < 9; n++) { const x = n * 118 + w, h = 74 + RND[n + 20][0] * 34; path([[x - 92, c + 40], [x - 30, c - h * 0.55], [x, c - h], [x + 26, c - h * 0.62], [x + 92, c + 40]]); g.closePath(); fill(b); ink(STONE, 0.7, 1.2); path([[x - 20, c - h * 0.7], [x, c - h], [x + 17, c - h * 0.74], [x + 6, c - h * 0.66], [x - 3, c - h * 0.76], [x - 11, c - h * 0.62]]); g.closePath(); fill('rgba(226,234,250,0.85)'); } g.fillStyle = '#1c2743'; g.fillRect(L * 2, 176, 2500, 400); };
  const hilltown = (now, { d = 0.4, lit = 0.6 } = {}) => { day(d); hills(104, L, R, 0.9); shape([[L, 186], [-160, 176, -20, 150], [80, 104, 200, 100], [320, 104, 420, 150], [560, 176, R, 186]]); g.lineTo(R, 400); g.lineTo(L, 400); g.closePath(); fill('#1c2848'); ink(STONE, 0.7, 1.3); for (const [x, y, k] of [[40, 176, 0.66], [360, 176, 0.66], [200, 172, 0.9], [-170, 190, 0.5], [560, 190, 0.5]]) town(x, y, k, now, lit, { shrine: x === 200 ? 1 : 0 }); ground(200, '#232b49'); };
  const lyre = (x, y, k, now, a = 1) => A.fade(a, () => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { shape([[e * 12, 0], [e * 26, -18, e * 16, -46]]); ink('200,150,90', 1, 4.4); shape([[e * 12, 0], [e * 26, -18, e * 16, -46]]); ink('255,226,170', 0.9, 1.2); } seg(-24, -44, 24, -44, '200,150,90', 1, 4); shape([[-16, -4], [0, -10, 16, -4], [18, 12, 0, 15], [-18, 12, -16, -4]]); g.closePath(); fill('#7a5230'); ink('255,226,170', 1, 1.5); for (let n = -2; n < 3; n++) { const w = Math.sin(now * 9 + n * 2) * 0.8; path([[n * 4, -44], [n * 4 + w, -20], [n * 3.4, 4]]); ink('255,240,210', 1, 0.9); } }));
  const horn = (x, y, k, r = 0) => at(x, y, r, () => { g.scale(k, k); shape([[-20, -6], [0, 2, 16, -14], [22, -20, 24, -28], [30, -12, 18, 2], [0, 18, -20, 6]]); g.closePath(); fill('#8a6a48'); ink('250,226,180', 1, 1.4); ell(-20, 0, 3, 6); fill('#2a1c14'); ink('250,226,180', 1, 1.2); seg(-6, 3, -4, 12, GOLD, 1, 2); });
  const rock = (x, y, k, o = 0, glow = o) => at(x, y, 0, () => { g.scale(k, k); path([[-88, 0], [-80, -26], [-62, -34], [-54, -58], [-30, -62], [-18, -78], [12, -74], [30, -60], [56, -56], [66, -30], [84, -20], [92, 0]]); g.closePath(); fill('#39435f'); ink(STONE, 1, 1.5); for (const Q of [[[-54, -58], [-46, -36], [-58, -14]], [[12, -74], [6, -56], [20, -46]], [[56, -56], [50, -40], [66, -30]], [[-30, -62], [-34, -48]]]) { path(Q); ink(STONE, 0.5, 1.1); } box(-16, -36, 32, 36, '#0a0f20', STONE, 1, 1.4); if (glow > 0) { haze(0, -14, 90 * glow, 60 * glow, glow); box(-15, -35, 30, 35, `rgba(255,230,172,${glow})`); } const sx = lerp(0, 44, o); ell(sx, -18, 20, 20); fill('#59607c'); ink(STONE, 1, 1.6); for (const [a, b, c, d] of [[-8, -26, 2, -30], [4, -10, 12, -14]]) seg(sx + a, b, sx + c, d, STONE, 0.5, 1); });
  /** 罗马行省的城门：两边平顶方墩，上面一道平檐，方门洞，没有城垛 */
  const cityGate = (x, y, k, now, { lit = 1 } = {}) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-60, 28]) { wall(e, -104, 32, 104, '#364264', 13); box(e - 3, -110, 38, 7, '#59607c', STONE, 1, 1.2); box(e - 2, -8, 36, 8, '#59607c', STONE, 0.8, 1); } wall(-28, -96, 56, 96, '#2f3a5a', 12); box(-31, -102, 62, 7, '#59607c', STONE, 1, 1.2); const q = g.createLinearGradient(0, -70, 0, 0); q.addColorStop(0, `rgba(150,110,76,${lit})`); q.addColorStop(1, `rgba(246,206,140,${lit})`); box(-20, -70, 40, 70, '#070b17'); box(-20, -70, 40, 70, q, GOLD, 1, 1.5); box(-27, -79, 54, 9, '#59607c', STONE, 1, 1.3); });
  return { ...A, cityGate, hilltown, horn, lyre, peaks, place, rock, southMap };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('几位先知和教师', 'five', 6.5),
  b('给我分别出来', 'apart', 6.5),
  b('把手按在这两个人身上', 'hands', 7),
  b('坐船，到了地中海东部的大岛', 'sail', 7),
  b('各会堂里宣讲上帝的道', 'salamis', 6.5),
  b('给他们作帮手的', 'mark', 6),
  b('他们走遍全岛', 'island', 7),
  b('行法术的人', 'magic', 6.5),
  b('总督士求保罗', 'proc', 6.5),
  b('以吕马却反对他们', 'oppose', 6.5),
  b('歪曲主的正路', 'crooked', 7),
  b('看不见太阳', 'sun', 6),
  b('雾气和黑暗', 'mist', 7),
  b('总督看见所发生的事', 'believe', 6),
  b('来到旁非利亚的别加', 'perga', 7),
  b('约翰却离开他们', 'left', 6.5),
  b('内陆的彼西底的安提阿', 'climb', 7),
  b('律法和先知的书读完了', 'read', 6.5),
  b('保罗就站起来', 'stand', 6.5),
  b('拣选了他们的祖先', 'fathers', 6.5),
  b('百姓寄居在埃及', 'egypt', 7.5),
  b('他在荒野里容忍了', 'wild', 7),
  b('把那地分给他们作产业', 'land', 6.5),
  b('给他们设立士师', 'judges', 6.5),
  b('要求立一个王', 'king', 6.5),
  b('又兴起大卫', 'david', 6.5),
  b('一个合我心意的人', 'heart', 6.5),
  b('带来了一位救主', 'line', 7),
  b('宣讲悔改的洗礼', 'jordan', 6.5),
  b('脚上的鞋都不配', 'shoe', 6.5),
  b('这救恩的道是传给我们的', 'ours', 6.5),
  b('每个安息日所读的先知的话', 'unread', 7),
  b('彼拉多把他杀掉', 'pilate', 6.5),
  b('从木头上取下来', 'tomb', 7),
  b('使他从死人中复活了', 'raised', 6.5),
  b('有许多天，他向', 'days', 7),
  b('我今天生了你', 'today', 6.5),
  b('归到他祖先那里', 'decay', 7),
  b('没有见到朽坏', 'fresh', 6.5),
  b('赦罪的事传给了你们', 'free', 7),
  b('惊奇吧，灭亡吧', 'warn', 6.5),
  b('下一个安息日再把', 'again', 6.5),
  b('劝他们继续留在上帝的恩典里', 'follow', 6.5),
  b('几乎全城的人都聚来', 'city', 7),
  b('满心嫉妒', 'envy', 6.5),
  b('我们就转向外族人去', 'turn', 7),
  b('带到地的尽头', 'ends', 7.5),
  b('外族人听了就欢喜', 'glad', 6.5),
  b('传遍了那一带地方', 'spread', 7),
  b('把他们赶出了那一带', 'expel', 6.5),
  b('跺掉脚上的尘土', 'dust', 7.5),
  b('门徒却满有喜乐', 'joy', 6.5),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
const SEATS = scatter(20, 40, 360, 210, 266, 1301, 26), BIG = scatter(90, L, R, 208, 282, 1307, 17), JEWS = [[40, 214], [70, 236], [36, 254], [98, 214], [104, 254], [130, 234]], DEV = [[364, 214], [332, 236], [366, 254], [304, 214], [298, 254], [272, 234]];

const sets = (K) => {
  const A = journeyProps(K), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const { W, angel, arcade, box, breath, coastMap, cross, curve, day, fade, far, ground, hall, haze, hilltown, hollow, horn, jesus, lamp, lyre, one, paul, paving, peaks, place, prints, quad, road, rock, rolled, sandals, say, scroll, shape, southMap, spear, stone, sun2, synagogue, tent, town, trail, tufts, upper, village, wall, wet } = A;
  const BA = (x, y, now, r = 7.4, a = 1) => one(x, y, BARNABAS, r, a, now), MK = (x, y, now, r = 5.8, a = 1) => one(x, y, MARKJ, r, a, now), EL = (x, y, now, r = 7.4, a = 1) => one(x, y, ELYM, r, a, now), PR = (x, y, now, r = 8, a = 1) => one(x, y, PROC, r, a, now);
  const dots = (now, P, c, k = 1, n = 8, v = 0.22, r = 1.8) => { for (let m = 0; m < n; m++) { const u = (now * v + m / n) % 1, [x, y] = P(u); ell(x, y, r, r); fill(`rgba(${c},${0.95 * k * Math.sin(Math.PI * u)})`); } };
  const two = (now, a = 1) => { JEWS.forEach(([x, y]) => one(x, y, LAMP, 5.2, a, now)); DEV.forEach(([x, y]) => one(x, y, GREEK, 5.2, a, now)); };
  /** 讲古的几刻：底下一条暗暗的地，会堂里的人在下面听 */
  const tale = (now, k, c = '#26304c') => { ground(214, c); void k; [[36, 262], [82, 268], [130, 262], [270, 262], [318, 268], [364, 262]].forEach(([x, y], n) => one(x, y, n < 3 ? LAMP : GREEK, 4.6, 0.8, now)); paul(200, 262, now, 6.8); };
  return {
    five({ s, now }) {
      // 五点颜色不同的光，一个个亮起来，围着一卷摊开的书
      const k = cl(s / 5.4); upper(now, { open: 0.3 }); scroll(200, 232, 76, 34, 1, 0.9, 3); [[74, 218, BARNABAS], [128, 208, '196,150,110'], [272, 208, '150,214,232'], [326, 218, '206,170,240']].forEach(([x, y, c], n) => { const q = ramp(k * 5, n, n + 1); haze(x, y, 50 * q, 34 * q, q, c); one(x, y, c, lerp(4, 7.6, q), lerp(0.25, 1, q), now); }); const q = ramp(k * 5, 4, 5); paul(200, 264, now, lerp(4, 7.8, q), lerp(0.25, 1, q)); [[30, 244], [100, 256], [300, 256], [368, 244]].forEach(([x, y], n) => one(x, y, n % 2 ? WOMAN : LAMP, 4.6, 0.8, now));
    },
    apart({ s, now }) {
      const k = ramp(s, 0.2, 2.4), q = ramp(s, 2.4, 5.4); upper(now, { open: 0.3 }); breath(now, k, 200, 214, { w: 130, top: -100, n: 18 }); [[74, 214, '196,150,110'], [326, 214, '150,214,232'], [96, 252, '206,170,240'], [40, 240, LAMP], [308, 252, WOMAN], [364, 240, LAMP]].forEach(([x, y, c]) => one(x, y, c, 6, lerp(1, 0.7, q), now)); haze(200, 212, 100 * q, 56 * q, q); BA(lerp(130, 182, q), lerp(236, 210, q), now, lerp(6.4, 9, q)); paul(lerp(270, 220, q), lerp(236, 210, q), now, lerp(6.4, 9, q));
    },
    hands({ s, now }) {
      // 众人围上来，光照在两个人身上；然后两点光走出门
      const k = ramp(s, 0.2, 2.6), q = ramp(s, 3.2, 6.4); A.antioch(now, { d: 0.4, lit: 0.6 }); const G = [[96, 224], [76, 250], [120, 262], [180, 262], [212, 240], [196, 220]]; G.forEach(([x, y], n) => { const X = 146 + (x - 146) * lerp(1.7, 0.9, k), Y = 240 + (y - 240) * lerp(1.3, 1, k); one(X, Y, n % 3 === 2 ? WOMAN : LAMP, 5.6, 1, now); dots(now + n * 0.2, (u) => [lerp(X, 146, u), lerp(Y, 240, u)], HOLY, k * (1 - q), 4); }); haze(146, 240, 60 * k, 40 * k, k * (1 - q)); prints((t) => [lerp(146, 376, t), lerp(250, 238, t)], q, PAUL, 1.2, 0.07); const X = lerp(146, 360, q), Y = lerp(236, 226, q); BA(X - 12, Y, now, 7.6); paul(X + 12, Y + 4, now, 7.6);
    },
    sail({ s, now }) {
      const k = ramp(s, 0.6, 6.4); coastMap(now, { d: 0.4 }); place(PT.ant, 1, now, 0.26); place([PT.cyp[0], PT.cyp[1] + 6], ramp(k, 0.8, 1), now, 0.18); const P = curve([262, 80], [220, 60], [170, 80], [146, 112]); trail(P, k, BARNABAS, 1.6, 0.05); const [x, y] = P(k); W.voyage(x, y + 14, 0.62, now, 1); BA(x - 12, y - 6, now, 5); paul(x + 6, y - 4, now, 5);
    },
    salamis({ s, now }) {
      // 岛上港口城，几间会堂一间间亮起来
      const k = cl(s / 5.6); day(0.4); K.water(0, 4, 0.05, 128); W.voyage(350, 160, 0.5, now, 0.05); g.fillStyle = '#26304c'; g.fillRect(L * 2, 176, 2500, 400); seg(L, 176, R, 176, STONE, 0.9, 1.3); for (const e of [-300, -170, 460, 590, 720]) W.tileHouse(e, 190, 86, 50, 0.3); [[60, 188], [196, 194], [330, 188]].forEach(([x, y], n) => { const q = ramp(k * 3, n, n + 0.9); haze(x, y - 30, 80 * q, 60 * q, q); box(x - 46, y - 62, 92, 62, '#33405f', STONE, 1, 1.5); quad([[x - 54, y - 62], [x - 40, y - 76], [x + 40, y - 76], [x + 54, y - 62]], '#4a5272', STONE, 1, 1.3); box(x - 28, y - 46, 56, 46, '#10162c', GOLD, 1, 1.2); box(x - 27, y - 45, 54, 45, `rgba(255,222,150,${0.75 * q})`); scroll(x, y - 30, 32, 14, 1, 0.5, 2); if (q > 0) for (const e of [-16, 0, 16]) one(x + e, y - 9, LAMP, 4.2, q, now); }); const X = lerp(20, 330, ramp(k, 0.05, 0.9)); BA(X - 12, 226, now, 7); paul(X + 8, 230, now, 7); prints((t) => [lerp(20, 330, t), 240], ramp(k, 0.05, 0.9), PAUL, 1.1, 0.05); 
    },
    mark({ s, now }) {
      // 马可在后面忙：背卷子、提水罐
      const k = ramp(s, 0.2, 5); A.lane(now, 0.5, 0.5); BA(284, 214, now, 7.4); paul(316, 218, now, 7.4); say(316, 218, 0, now, PAUL, 1, 60, 14, 0.4); const X = lerp(40, 222, k), y = 224 - Math.abs(Math.sin(k * 16)) * 5; prints((t) => [lerp(40, 222, t), 248], k, MARKJ, 1.2, 0.07); MK(X, y, now, 7.8); haze(X, y, 50, 34, 0.8, MARKJ); rolled(X - 18, y + 20, 0.9, 0.1); rolled(X - 14, y + 13, 0.9, -0.1); jar(X + 24, y + 30, 30, 1); [[360, 236], [344, 256], [378, 252]].forEach(([u, v]) => one(u, v, LAMP, 5, 1, now));
    },
    island({ s, now }) {
      const k = ramp(s, 0.2, 6.6); day(0.55); K.water(0, 14, 0.03, 60); shape([[-10, 214], [10, 150, 90, 152], [160, 110, 240, 120], [330, 110, 420, 70], [410, 130, 368, 150], [380, 210, 300, 226], [200, 274, 100, 264], [20, 262, -10, 214]]); g.closePath(); fill('#26364a'); ink(STONE, 1, 1.8); for (const [x, y, h] of [[130, 196, 32], [170, 188, 40], [208, 198, 28]]) { path([[x - h, y], [x, y - h], [x + h, y]]); ink(STONE, 0.7, 1.4); } const P = curve([356, 158], [300, 250], [190, 250], [46, 222]); town(352, 156, 0.3, now, 1); [[286, 206], [212, 238], [140, 246]].forEach(([x, y], n) => { const q = ramp(k, 0.24 + n * 0.22, 0.34 + n * 0.22); village(x, y - 4, 0.24, 0.1 + 0.9 * q, now, n); haze(x, y - 12, 40 * q, 24 * q, q); }); const e = ramp(k, 0.88, 1); haze(46, 206, 60 * e, 34 * e, e); town(46, 216, 0.34, now, 0.2 + 0.8 * e, { shrine: 1 }); trail(P, k, PAUL, 1.8, 0.03); const [x, y] = P(k); BA(x + 10, y - 9, now, 5.2); paul(x - 4, y - 6, now, 5.2); MK(x + 20, y - 2, now, 4.4);
    },
    magic({ s, now }) {
      // 暗绿的光，周围是烟、碗、一串串符牌；烟里变出些虚的影子
      const k = ramp(s, 0.2, 4.6); sky(1); wall(L, 30, 1240, 150, '#1e2440', 13); ground(180, '#1a1f3a'); for (const [x, yb] of [[62, 226], [112, 246]]) { W.bowl(x, yb, 26, '176,190,72', 1); for (let n = 0; n < 9; n++) { const u = (now * 0.12 + n / 9) % 1; haze(x + Math.sin(u * 7 + n) * 18 * u, yb - 18 - u * 180, 14 + 34 * u, 12 + 20 * u, 0.9 * k * Math.sin(Math.PI * u), '132,150,70'); } } seg(130, 78, 270, 78, WOOD, 1, 2); for (let n = 0; n < 8; n++) { const x = 138 + n * 18, h = 14 + (n % 3) * 8, w = Math.sin(now * 1.2 + n) * 2; seg(x, 78, x + w, 78 + h, WOOD, 0.9, 1); if (n % 2) { ell(x + w, 82 + h, 4, 5); fill('#8a6a48'); ink('240,214,160', 1, 1); } else box(x + w - 4, 78 + h, 8, 11, '#6a7a8a', '220,232,250', 1, 1); } EL(236, 206, now, lerp(6, 9, k)); for (let n = 0; n < 3; n++) { const a = now * 0.5 + n * 2.1; haze(210 + Math.cos(a) * 80, 150 + Math.sin(a) * 18, 44, 26, 0.8 * k, '150,170,70'); } [[300, 232], [336, 218], [330, 256], [366, 240], [288, 262], [372, 266]].forEach(([x, y]) => one(x, y, LAMP, 4.6, 0.7, now));
    },
    proc({ s, now }) {
      const k = ramp(s, 0.6, 4.6); hall(now, { day: 0.4, water: 0 }); for (let n = 0; n < 3; n++) box(266 - n * 9, 176 + n * 9, 104 + n * 18, 9.4, '#4a5272', STONE, 1, 1.1); box(298, 162, 46, 15, '#6c7390', '255,232,206', 1, 1.3); PR(284, 160, now, 8.4); EL(362, 208, now, 6.6, 0.9); BA(lerp(-20, 120, k), 220, now, 7.6); paul(lerp(-46, 152, k), 236, now, 7.6); prints((t) => [lerp(-46, 146, t), 250], k, PAUL, 1.1, 0.07); dots(now, (u) => [lerp(272, 160, u), lerp(168, 226, u)], PROC, ramp(s, 0, 1) * (1 - k * 0.4), 7); if (k > 0.8) dots(now, (u) => [lerp(164, 276, u), lerp(228, 170, u) - Math.sin(u * Math.PI) * 24], GOLD, ramp(k, 0.8, 1), 8);
    },
    oppose({ s, now }) {
      // 他插到中间，暗绿的烟像一堵墙，话都到不了总督那里
      const k = ramp(s, 0.6, 4.6); hall(now, { day: 0.25, water: 0 }); for (let n = 0; n < 3; n++) box(296 - n * 9, 176 + n * 9, 104 + n * 18, 9.4, '#4a5272', STONE, 1, 1.1); PR(344, 160, now, 8, lerp(1, 0.6, k)); BA(60, 214, now, 7.4); paul(92, 226, now, 8); dots(now, (u) => [lerp(104, lerp(330, 190, k), u), lerp(220, lerp(166, 196, k), u)], GOLD, 1, 10, 0.3); EL(lerp(330, 226, k), lerp(226, 208, k), now, 8.6); for (let n = 0; n < 14; n++) { const [a, c, d] = RND[n + 24], u = (now * 0.1 + c) % 1; haze(224 + (a - 0.5) * 50 + Math.sin(now + n) * 6, 250 - u * 190, 34 + d * 20, 28, 0.95 * k * Math.sin(Math.PI * u), '124,140,62'); }
    },
    crooked({ s, now }) {
      // 一条直路被他扯得弯弯扭扭；保罗的话一到，又直了
      const w = ramp(s, 0.2, 2.4) * (1 - ramp(s, 3.6, 5.8)), q = ramp(s, 3.2, 5.8); sky(1); far(110, 0.6); ground(120, '#1c2442'); const Q = (t) => [lerp(110, 350, t) + Math.sin(t * 15) * 46 * w * Math.sin(Math.PI * t), lerp(270, 130, t) + Math.cos(t * 19) * 16 * w * Math.sin(Math.PI * t)]; road(Q, 58, 9); for (let n = 2; n < 40; n++) { const t = n / 40, [x, y] = Q(t), z = lerp(1.5, 0.6, t); ell(x + (n % 2 ? 7 : -7) * z, y, 2.4 * z, 1.5 * z); fill('rgba(255,214,130,0.95)'); } haze(350, 116, 70, 44, 0.9); jesus(350, 112, now, 7.4); EL(240, 176, now, lerp(8.6, 6, q), lerp(1, 0.6, q)); haze(240, 176, 100, 60, 0.9 * (1 - q), '124,140,62'); haze(84, 222, 120 * q, 80 * q, q, HOLY); paul(84, 224, now, lerp(7.4, 9.6, q)); for (let n = 0; n < 4; n++) { const u = (now * 0.3 + n / 4) % 1; g.beginPath(); g.arc(84, 224, 16 + u * 150, -0.75, 0.05); ink(HOLY, 0.95 * q * (1 - u), 2); }
    },
    sun({ s, now }) {
      // 天上太阳还在，他那一边慢慢看不见了
      const k = ramp(s, 0.6, 4.8); day(0.7 * (1 - k * 0.8)); far(150, 0.8); paving(170, '#262e4c'); haze(290, 60, 90, 70, 1 - k); ell(290, 60, 15, 15); fill('#ffdf9a'); for (let n = 0; n < 9; n++) { const [a, c] = RND[n + 60]; haze(lerp(520 + a * 100, 240 + a * 110, k), 36 + c * 56, 80, 36, 2.2 * k, '40,44,66'); } EL(290, 222, now, 8, lerp(1, 0.6, k)); haze(290, 222, 90, 50, 1.2 * k, '30,34,50'); paul(110, 218, now, 8.6); BA(74, 228, now, 7);
    },
    mist({ s, now }) {
      // 浓雾只罩着他一个：他绕来绕去找人牵
      const k = ramp(s, 0.2, 2); hall(now, { day: 0.35, water: 0 }); const W1 = (t) => [230 + Math.sin(t * 9) * 78 * Math.sin(t * Math.PI * 0.9 + 0.2), 236 + Math.sin(t * 13 + 1) * 22], t = cl(s / 6.4); prints(W1, t, ELYM, 1.4, 0.035); const [x, y] = W1(t); for (let n = 0; n < 9; n++) { const a = now * 0.4 + n * 0.7; haze(x + Math.cos(a) * 24, y - 6 + Math.sin(a * 1.3) * 14, 60, 40, 1.5 * k, '30,34,54'); } EL(x, y - 6, now, 7, lerp(1, 0.5, k)); ring(x, y - 6, 13, '150,160,190', 0.5 * k, 1); paul(54, 214, now, 8); BA(26, 230, now, 7); PR(200, 196, now, 7.6); [[96, 210], [330, 208], [360, 222]].forEach(([u, v]) => one(u, v, LAMP, 5, 0.8, now));
    },
    believe({ s, now }) {
      const k = ramp(s, 0.6, 4.4); hall(now, { day: 0.5, water: 0 }); paul(120, 218, now, 8); BA(90, 232, now, 7.2); dots(now, (u) => [lerp(134, 236, u), lerp(212, 206, u) - Math.sin(u * Math.PI) * 22], GOLD, 1, 9); haze(250, 208, 170 * k + 10, 90 * k + 10, 1.1 * k); one(250, 208, PROC, lerp(6.4, 10.6, k), lerp(0.7, 1, k), now); if (k > 0.3) light(263, 196, 2.8, GOLD, k); for (let n = 0; n < 3; n++) { const u = (now * 0.3 + n / 3) % 1; ring(250, 208, 14 + u * 26, PROC, 0.7 * k * (1 - u), 1.2); } [[330, 214], [356, 232], [318, 246]].forEach(([u, v]) => one(u, v, LAMP, 5, lerp(0.7, 1, k), now)); EL(376, 262, now, 5.4, 0.35); haze(376, 262, 50, 26, 1.2, '30,34,54');
    },
    perga({ s, now }) {
      const k = ramp(s, 0.4, 6.4); southMap(now, { d: 0.45 }); place(SP.paphos, 1, now, 0.14); place(SP.perga, ramp(k, 0.8, 1), now, 0.2); const P = curve([206, 256], [176, 262], [140, 252], [146, 222]); trail(P, k, PAUL, 1.7, 0.06); const [x, y] = P(k); W.voyage(x, y + 10, 0.5, now, 1); BA(x - 11, y - 6, now, 4.4); paul(x + 1, y - 5, now, 4.4); MK(x + 11, y - 4, now, 3.8);
    },
    left({ s, now }) {
      const k = ramp(s, 1, 6); A.harbour(now, { ship: 0, day: 0.45 }); const X = lerp(210, 356, k), z = lerp(0.95, 0.5, k), y = lerp(214, 184, k); W.voyage(X, y, z, now, ramp(s, 0.4, 2)); MK(X - 20 * z, y - 28 * z, now, lerp(6.6, 4.4, k)); BA(74, 224, now, 7.4); paul(104, 232, now, 7.4); dots(now, (u) => [lerp(110, X - 20, u), lerp(222, y - 26, u)], DIM, 1 - k, 5);
    },
    climb({ s, now }) {
      const t = lerp(0.02, 0.95, ramp(s, 0, 6.6)), P = (u) => [lerp(-40, 330, u) + Math.sin(u * 9) * 46 * (1 - u * 0.5), lerp(270, 128, u)]; peaks(now, 0.45); shape([[L, 300], [60, 240, 180, 214], [270, 170, 330, 120], [420, 116, R, 130]]); g.lineTo(R, 400); g.lineTo(L, 400); g.closePath(); fill('#2a3654'); ink(STONE, 0.9, 1.4); town(366, 122, 0.36, now, 0.9, { shrine: 1 }); road(P, 18, 6); for (const [x, y, k] of [[300, 236, 0.9], [360, 200, 0.7], [250, 272, 1.1], [500, 190, 1]]) A.olive(x, y, k, now); prints(P, t, PAUL, 1.1, 0.03); const [x, y] = P(t), z = lerp(1, 0.6, t); BA(x + 12 * z, y - 12, now, 7.4 * z); paul(x - 8 * z, y - 7, now, 7.4 * z);
    },
    read({ s, now }) {
      // 读完了，书卷卷起来；管会堂的派人走到两个客人那里
      const k = ramp(s, 0.2, 2.6), q = ramp(s, 2.6, 5.4); synagogue(now, { read: 0 }); box(160, 150, 80, 7, '#6a4a30', WOOD, 1, 1.3); for (const e of [166, 226]) box(e, 157, 7, 22, '#5a4430', WOOD, 1, 1); fade(1 - ramp(k, 0.85, 1), () => scroll(200, 138, lerp(84, 16, k), 26, 1, 0.9 * (1 - k * 0.6), 3)); if (k > 0.8) { rolled(190, 142, 1.3, 0); } two(now); BA(188, 254, now, 7); paul(214, 258, now, 7); const X = lerp(268, 220, q), y = lerp(180, 236, q); one(X, y, '232,222,190', 6.4, 1, now); trail((t) => [lerp(268, 220, t), lerp(180, 236, t)], q, '232,222,190', 1.4, 0.1); one(144, 180, '232,222,190', 5.6, 1, now);
    },
    stand({ s, now }) {
      const k = ramp(s, 0.4, 3); synagogue(now); two(now); BA(170, 256, now, 6.8); haze(200, 200, 110 * k, 70 * k, k, PAUL); paul(200, lerp(258, 200, k), now, lerp(7, 9.4, k)); for (const d of [0.35, 2.8]) say(200, 202, d, now + d, GOLD, ramp(s, 2.6, 4.4), 120, 16, 0.4);
    },
    fathers({ s, now }) {
      // 满天的星，几顶帐篷；一点光被照中，底下长出一串
      const k = ramp(s, 0.4, 5); sky(1); hills(150, L, R, 0.8); tale(now); for (const [x, y, z] of [[70, 196, 1.1], [330, 196, 1.1], [-120, 196, 1.2], [520, 196, 1.2]]) tent(x, y, z); haze(200, 120, 60, 140 * k, 0.9 * k); one(200, 172, DAVID, 7.6, 1, now); [[-34, 188], [34, 188], [-62, 200], [-20, 202], [20, 202], [62, 200]].forEach(([e, y], n) => { const q = ramp(k, 0.3 + n * 0.08, 0.6 + n * 0.08); if (q > 0) { seg(200, 176, 200 + e * q, lerp(176, y, q), DAVID, 0.6 * q, 1.2); one(200 + e * q, lerp(176, y, q), DAVID, 4.8, q, now); } }); for (let n = 0; n < 26; n++) { const [a, c] = RND[n + 130], q = ramp(k, a * 0.6, a * 0.6 + 0.3); light(40 + a * 320, 16 + c * 90, 1.8, '255,246,214', q * (0.7 + 0.3 * Math.sin(now * 2 + n))); }
    },
    egypt({ s, now }) {
      // 棕榈、泥砖、仓房；光点越来越多，然后成群走出来
      const k = ramp(s, 0.2, 3), q = ramp(s, 3.4, 7); day(0.55); K.water(0, 2, 0.03, 128); ground(140, '#3a3648'); for (const [x, y, z] of [[30, 152, 1], [84, 150, 1.2], [140, 152, 1]]) { quad([[x - 26 * z, y], [x - 20 * z, y - 44 * z], [x + 20 * z, y - 44 * z], [x + 26 * z, y]], '#5a4a4e', '236,206,160', 1, 1.4); box(x - 23 * z, y - 48 * z, 46 * z, 5, '#6a5858', '236,206,160', 1, 1); box(x - 6, y - 18 * z, 12, 18 * z, '#1a1626'); } for (const [x, h] of [[-60, 60], [-140, 70], [176, 56]]) K.palm(x, 156, h, 1); for (let n = 0; n < 12; n++) box(20 + (n % 6) * 17, 186 - Math.floor(n / 6) * 8, 16, 7, '#8a6648', '240,206,160', 1, 0.9); breath(now, q, 330, 130, { w: 90, top: -90, n: 10 }); const P = (u) => [lerp(60, 420, u), 190 + Math.sin(u * 5) * 10]; road(P, 26, 20); for (let n = 0; n < 36; n++) { const [a, c] = RND[n + 70], v = ramp(k * 36, n - 4, n); if (v <= 0) continue; const x = 30 + a * 130 + q * (170 + c * 160), y = 184 + c * 24; one(x, y, n % 4 === 1 ? WOMAN : DAVID, 4, v, now); } tale2(); function tale2() { g.fillStyle = 'rgba(14,16,34,0.72)'; g.fillRect(L * 2, 236, 2500, 300); [[36, 262], [82, 268], [130, 262], [270, 262], [318, 268], [364, 262]].forEach(([x, y], n) => one(x, y, n < 3 ? LAMP : GREEK, 4.6, 0.8, now)); paul(200, 262, now, 6.8); }
    },
    wild({ s, now }) {
      // 荒野里走了四十年：四十道刻痕一道道添上去
      const k = cl(s / 6.2); day(0.6); A.sun2(340, 40, 11); hills(120, L, R, 1); g.fillStyle = '#4a4048'; g.fillRect(L * 2, 118, 2500, 100); tale(now); const P = (u) => [lerp(-80, 420, u), 178 + Math.sin(u * 14) * 18]; prints(P, k, DAVID, 1.2, 0.02); for (let n = 0; n < 12; n++) { const u = k - n * 0.022, [x, y] = P(Math.max(0, u)); if (u > 0) one(x, y - 8 - (n % 3) * 5, n % 4 === 1 ? WOMAN : DAVID, 4.4, 1, now); } const [x, y] = P(k); haze(x + 26, y - 60, 34, 64, 1.1, '236,236,246'); for (let n = 0; n < 40; n++) { const q = ramp(k * 40, n, n + 1); if (q > 0) seg(40 + (n % 20) * 13 + Math.floor((n % 20) / 5) * 6, 30 + Math.floor(n / 20) * 26, 41 + (n % 20) * 13 + Math.floor((n % 20) / 5) * 6, 30 + Math.floor(n / 20) * 26 + 15 * q, '255,232,176', 1, 1.8); }
    },
    land({ s, now }) {
      // 从高处看那地：一块块分开，各有各的村子
      const k = ramp(s, 0.2, 5.4); day(0.55); K.water(0, 3, 0.03, 66); quad([[40, 66], [360, 66], [430, 212], [-40, 212]], '#2c3e4a', STONE, 1, 1.6); const X = (u, v) => lerp(lerp(40, 360, u), lerp(-40, 430, u), v), Y = (v) => lerp(66, 212, v); [[0.33, 1, 0], [0.66, 1, 0], [0, 0, 0.3], [0, 0, 0.62]].forEach(([u, m, v], n) => { const q = ramp(k, n * 0.12, 0.3 + n * 0.12); if (m) seg(X(u, 0), Y(0), X(u, q), Y(q), GOLD, 0.95, 1.8); else seg(X(0, v), Y(v), X(q, v), Y(v), GOLD, 0.95, 1.8); }); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const n = r * 3 + c, q = ramp(k, 0.36 + n * 0.05, 0.6 + n * 0.05), v = [0.22, 0.52, 0.94][r], x = X(0.17 + c * 0.33, v); fade(q, () => { village(x, Y(v) - 2, 0.16 + r * 0.05, 1, now, n); haze(x, Y(v) - 10, 40, 22, 0.8); }); } tale(now);
    },
    judges({ s, now }) {
      // 一位过去，又起来一位；最后一位旁边有殿里的灯
      const k = cl(s / 6); sky(1); hills(150, L, R, 0.8); tale(now); for (let n = 0; n < 7; n++) { const u = k * 8 - n, x = 36 + n * 54, last = n === 6, a = last ? ramp(u, 0, 1) : ramp(u, 0, 0.6) * (1 - 0.78 * ramp(u, 1, 1.8)); haze(x, 172, 60 * a, 44 * a, a); one(x, lerp(196, 176, ramp(u, 0, 0.6)), last ? '255,240,200' : DAVID, last ? 8.4 : 6.6, Math.max(0.12, a), now); if (n < 6 && u > 1) trail((t) => [lerp(x + 10, x + 44, t), 176 - Math.sin(t * Math.PI) * 14], ramp(u, 1, 1.6), GOLD, 1.3, 0.2, 0.7); } fade(ramp(k, 0.8, 1), () => { lamp(360, 134, now, 1, 1.1); rolled(334, 200, 0.9, 0.1); }); village(-150, 196, 0.6, 0.5, now); village(560, 196, 0.6, 0.5, now);
    },
    king({ s, now }) {
      // 百姓挤着要王；膏油从角里倒下来，一顶冠放在台上
      const k = ramp(s, 0.2, 2.6), q = ramp(s, 2.4, 5); day(0.35); far(140, 0.8); tale(now); for (let n = 0; n < 3; n++) box(156 - n * 12, 172 + n * 10, 88 + n * 24, 10.4, '#4a5272', STONE, 1, 1.1); for (let n = 0; n < 22; n++) { const [a, c] = RND[n + 210], x = n % 2 ? 40 + a * 90 : 270 + a * 90; one(200 + (x - 200) * lerp(1.4, 1, k), 170 + c * 34, n % 5 === 3 ? WOMAN : DAVID, 4.2, 1, now); } one(200, 150, OLDKING, lerp(6, 9.6, q), lerp(0.4, 1, q), now); horn(238, 96, 1.1, -0.35 * q); for (let n = 0; n < 7; n++) { const u = (now * 0.5 + n / 7) % 1; ell(214 - u * 8, 100 + u * 40, 1.8, 2.8); fill(`rgba(${GOLD},${q * Math.sin(Math.PI * u)})`); } fade(q, () => A.crown(232, 172, 1.2));
    },
    david({ s, now }) {
      // 古铜色的光暗下去；从羊群那边上来另一点
      const k = ramp(s, 0.2, 2.4), q = ramp(s, 2, 5.4); day(0.45); hills(120, L, R, 0.9); g.fillStyle = '#26384a'; g.fillRect(L * 2, 119, 2500, 100); tale(now); for (let n = 0; n < 3; n++) box(270 - n * 12, 172 + n * 10, 88 + n * 24, 10.4, '#4a5272', STONE, 1, 1.1); one(314, 150, OLDKING, 8, 1 - k, now); A.crown(350, 172, 1.1); [[30, 178, 0.8], [68, 192, 0.9], [104, 176, 0.75], [16, 204, 0.9]].forEach(([x, y, z], n) => A.sheep(x, y, z, now + n)); const P = curve([84, 196], [150, 150], [230, 190], [314, 152]); trail(P, q, DAVID, 1.6, 0.05); const [x, y] = P(q); haze(x, y, 80 * (0.5 + q * 0.5), 50, 0.9, DAVID); one(x, y, DAVID, lerp(6.4, 9.6, q), 1, now);
    },
    heart({ s, now }) {
      // 夜里旷野，琴放在膝边；那点光里头透出一样的金
      const k = ramp(s, 0.4, 4.8); sky(1); moon(330, 44, 0.8); hills(150, L, R, 0.9); tale(now); [[70, 200, 0.8], [40, 188, 0.7], [336, 200, 0.8]].forEach(([x, y, z], n) => A.sheep(x, y, z, now * 0.3 + n)); lyre(246, 196, 1.1, now); for (let n = 0; n < 6; n++) { const u = (now * 0.2 + n / 6) % 1; g.beginPath(); g.arc(246, 170, 12 + u * 70, -2.4, -0.7); ink(GOLD, 0.7 * k * (1 - u), 1.3); } haze(180, 20, 90, 120 * k, 0.9 * k); haze(180, 180, 100 * k + 20, 60 * k + 20, k); one(180, 180, DAVID, 8.4, 1, now); if (k > 0) light(180, 180, 5 * k, GOLD, k);
    },
    line({ s, now }) {
      // 从大卫传下来，一代一代，直到那一点金光
      const k = ramp(s, 0.2, 5.4); sky(1); hills(166, L, R, 0.7); tale(now); const P = curve([34, 190], [120, 60], [220, 210], [334, 96]); one(34, 188, DAVID, 8, 1, now); A.crown(34, 212, 0.8); for (let n = 1; n < 15; n++) { const t = n / 15, q = ramp(k, t - 0.06, t); if (q > 0) { const [x, y] = P(t), [u, v] = P((n - 1) / 15); seg(u, v, lerp(u, x, q), lerp(v, y, q), DAVID, 0.6, 1.3); one(x, y, DAVID, 4, q, now); } } const e = ramp(k, 0.92, 1); haze(334, 96, 150 * e, 100 * e, 1.1 * e); jesus(334, 96, now, 11 * e + 0.01, e);
    },
    jordan({ s, now }) {
      const k = cl(s / 5.8); day(0.5); far(120, 0.9); ground(126, '#2c3a48'); shape([[120, 126], [180, 150, 140, 180], [90, 206, 110, 216]]); g.lineTo(300, 216); g.quadraticCurveTo(290, 190, 250, 172); g.quadraticCurveTo(220, 150, 170, 126); g.closePath(); fill('#24457a'); for (let n = 0; n < 6; n++) seg(150 + n * 6 + Math.sin(now + n) * 6, 144 + n * 12, 196 + n * 10 + Math.sin(now + n) * 6, 144 + n * 12, LAMP, 0.55, 1.2); A.reeds(84, 208, 1.1, now); A.reeds(312, 210, 1, now); one(252, 160, '244,156,88', 8, 1, now); for (let n = 0; n < 8; n++) { const t = cl(k * 1.5 - n * 0.07), x = lerp(-20 - n * 10, 346, t), y = 186 + Math.sin(t * Math.PI) * 6, w = ramp(t, 0.5, 0.62); if (t > 0) { one(x, y, w > 0.5 ? WARM : DIM, 5, 1, now); if (t > 0.36 && t < 0.72) wet(x, y + 5, now + n, 0.8, LAMP); } } tale(now);
    },
    shoe({ s, now }) {
      // 近看一双鞋的带子；约翰那点光低低地在旁边，路那头有一片金光走近
      const k = ramp(s, 0.2, 5); sky(1); K.dawn(0.4 * k); far(120, 0.6); ground(130, '#2a3048'); quad([[190, 130], [210, 130], [350, 320], [50, 320]], '#4a4456', '226,196,160', 0.8, 1.3); const y = lerp(118, 140, k); haze(200, y, 210 * k + 30, 120 * k + 20, 1.1); jesus(200, y, now, lerp(4.6, 13, k)); sandals(268, 236, 1.4); one(86, lerp(206, 246, k), '244,156,88', lerp(8, 6.4, k), 1, now);
    },
    ours({ s, now }) {
      const k = ramp(s, 0.6, 5); synagogue(now); paul(200, 206, now, 9); BA(170, 262, now, 6.4); [...JEWS.map((p) => [...p, LAMP]), ...DEV.map((p) => [...p, GREEK])].forEach(([x, y, c], n) => { const q = ramp(k, (n % 6) * 0.1, 0.5 + (n % 6) * 0.1); trail((t) => [lerp(200, x, t), lerp(206, y, t) - Math.sin(t * Math.PI) * 26], q, GOLD, 1.5, 0.09); haze(x, y, 34 * q, 24 * q, q); one(x, y, c, lerp(5, 6.4, q), 1, now); });
    },
    unread({ s, now }) {
      // 上面书卷里的那一行亮着，下面的事一样样对上，可是没有人抬头看
      const k = cl(s / 6); sky(1); wall(L, 30, 1240, 150, '#1f2748', 14); ground(180, '#1d2442'); scroll(200, 82, 230, 74, 1, 0.92, 5); for (let n = 0; n < 3; n++) { const q = ramp(k * 3, n * 0.8, n * 0.8 + 0.7), y = 62 + n * 16; seg(106, y, lerp(106, 294, q), y, '214,140,40', q > 0 ? 1 : 0, 3); trail((t) => [lerp(120 + n * 80, 200, t), lerp(y + 6, 204, t)], ramp(q, 0.5, 1), GOLD, 1.4, 0.07); } jesus(200, 220, now, 8.6); for (let n = 0; n < 14; n++) { const e = n % 2 ? 1 : -1, d = lerp(112, 40, ramp(k, 0.1, 0.8)) + Math.floor(n / 2) % 4 * 26 + (n % 3) * 5; one(200 + e * d, 206 + (Math.floor(n / 2) * 23) % 62, n % 4 ? '206,196,220' : '196,150,255', 5.4, 1, now); }
    },
    pilate({ s, now }) {
      // 审判的石台，两边秤盘空着；人群的红越压越近
      const k = ramp(s, 0.4, 5); day(0.3); far(120, 0.6); paving(150, '#2a3050'); for (let n = 0; n < 4; n++) box(120 - n * 12, 126 + n * 11, 160 + n * 24, 11.4, n % 2 ? '#4a5272' : '#565f80', STONE, 1, 1.2); box(226, 112, 46, 15, '#6c7390', '255,232,206', 1, 1.3); one(248, 98, '236,240,255', 8, lerp(1, 0.7, k), now); jesus(146, 108, now, 9); for (let n = 0; n < 34; n++) { const [a, c] = RND[n + 180], x = -20 + a * 440, y = 196 + c * 74 + (1 - k) * 46; one(x, y, FOE, 5, 0.95, now); if (n % 3 === 0) dots(now + n * 0.1, (u) => [lerp(x, 244, u), lerp(y, 114, u)], FOE, k, 3, 0.3); } haze(200, 210, 300, 60, 0.8 * k, '200,60,50');
    },
    tomb({ s, now }) {
      const k = ramp(s, 0.2, 2), q = ramp(s, 2, 4.4), o = ramp(s, 4.4, 6.2); day(0.3 * (1 - q)); far(170, 0.6); shape([[L, 250], [40, 244, 90, 206], [130, 172, 180, 206], [230, 244, R, 250]]); g.lineTo(R, 400); g.lineTo(L, 400); g.closePath(); fill('#1c2543'); ink(STONE, 0.8, 1.2); cross(128, 190, 116); rock(310, 252, 1, 1 - o, 0); const P = curve([160, 176], [200, 220], [240, 240], [298, 240]), [x, y] = P(q); if (o < 0.6) hollow(x, y, 7, 1 - o); trail(P, q * (1 - o), DIM, 1.3, 0.08); void k; [[196, 258], [226, 266], [170, 268]].forEach(([u, v], n) => one(u, v, n ? WOMAN : LAMP, 5, 0.8, now));
    },
    raised({ s, now }) {
      const k = ramp(s, 0.4, 3.4); day(0.7 * k); hills(150, L, R, 0.8); ground(200, '#26324c'); rock(150, 214, 1.5, k, k); haze(lerp(150, 268, k), 204, 230 * k, 130 * k, 1.1 * k); if (k > 0.05) jesus(lerp(150, 268, k), lerp(204, 206, k), now, lerp(5, 12, k), k); for (let n = 0; n < 18; n++) { const [a, c] = RND[n + 88], q = ramp(k, a * 0.5, a * 0.5 + 0.5), x = 20 + a * 370, y = 226 + c * 40; seg(x, y, x, y - 12 * q, '150,200,150', q, 1.2); ell(x, y - 13 * q, 2.8 * q, 2.4 * q); fill(['#e8c0d8', '#f0dca0', '#d8785e'][n % 3]); }
    },
    days({ s, now }) {
      // 路上、屋里、湖边：一处一处，他都在；看见的人带走一粒金
      const k = cl(s / 6.4); sky(1); K.dawn(0.4); far(140, 0.8); ground(150, '#222d49'); road((t) => [lerp(-20, 130, t), 214 + Math.sin(t * 6) * 6], 20, 20); W.tileHouse(200, 206, 90, 60, 0.9); shape([[270, 214], [330, 190, R, 196]]); g.lineTo(R, 260); shape2(); fill('#24457a'); function shape2() { g.quadraticCurveTo(330, 256, 270, 214); g.closePath(); } A.boat(352, 212, 0.5, now); [[66, 196], [200, 222], [306, 238]].forEach(([x, y], n) => { const q = ramp(k * 3, n, n + 0.6), a = q * (1 - 0.7 * ramp(k * 3, n + 1.1, n + 1.6)); haze(x, y, 80 * a, 54 * a, a); if (a > 0) jesus(x, y, now, 8.4, a); [[-28, 20], [-10, 34], [14, 32], [30, 18]].forEach(([u, v], m) => { one(x + u, y + v, m === 1 ? WOMAN : LAMP, 4.8, 1, now); if (q > 0.6) light(x + u + 7, y + v - 7, 2, GOLD, ramp(q, 0.6, 1)); }); });
    },
    today({ s, now }) {
      // 诗篇那一行亮起来，天正好破晓
      const k = ramp(s, 0.2, 5); sky(1); K.dawn(k); hills(166, L, R, 0.9); haze(200, 160, 330 * k, 120 * k, 1.2 * k); jesus(200, lerp(180, 118, k), now, lerp(4, 13, k), 1); g.fillStyle = '#1b2744'; g.fillRect(L * 2, 168, 2500, 60); hills(172, L, R, 1); tale(now); scroll(200, 196, 190, 30, 1, 0.9, 2); seg(116, 196, lerp(116, 284, k), 196, '214,140,40', 1, 3);
    },
    decay({ s, now }) {
      // 大卫的一生：冠、琴；后来灯灭了，石头关上，冠上落满灰，慢慢碎了
      const k = ramp(s, 0.2, 2.2), q = ramp(s, 2.4, 6.2); sky(1); far(160, 0.6); tale(now, 0, '#232941'); rock(280, 208, 1.1, 1 - k, 0); A.snuff(110, 150, DAVID, 9, k, now); fade(1 - 0.75 * q, () => { A.crown(70, 202, 1.5); lyre(154, 200, 0.9, now * (1 - k)); }); for (let n = 0; n < 30; n++) { const [a, c, d] = RND[n + 140], u = ramp(q, d * 0.5, d * 0.5 + 0.5), x = (n % 2 ? 70 : 154) + (a - 0.5) * 34; if (u > 0) { ell(x + (c - 0.5) * 30 * u, lerp(196 - c * 24, 208, u), 1.8, 1.4); fill(`rgba(150,132,110,${0.9})`); } } for (let n = 0; n < 9; n++) { const h = 22 * ramp(q, n * 0.06, 0.5 + n * 0.06), x = 212 + n * 17; seg(x, 210, x + Math.sin(n * 3) * 4, 210 - h, '110,130,110', 0.9, 1.2); }
    },
    fresh({ s, now }) {
      const k = ramp(s, 0.4, 4.6); day(0.6 * k); hills(150, L, R, 0.8); tale(now); rock(66, 200, 0.5, 0, 0); for (let n = 0; n < 6; n++) seg(30 + n * 14, 208, 32 + n * 14, 194, '110,130,110', 0.8, 1.2); rock(280, 206, 0.9, 1, k); haze(280, 130, 210 * k + 10, 120 * k + 10, 1.1 * k); trail((t) => [280, lerp(180, 110, t)], k, GOLD, 1.8, 0.1); jesus(280, lerp(188, 104, k), now, lerp(6, 13, k), k);
    },
    free({ s, now }) {
      // 每个人身上压着的石头，一块块滚开
      const k = cl(s / 6); synagogue(now, { read: 0 }); jesus(200, 116, now, 9.6); haze(200, 116, 150, 80, 1); paul(200, 262, now, 7); [[50, 226], [104, 246], [152, 218], [248, 218], [296, 246], [350, 226]].forEach(([x, y], n) => { const q = ramp(k * 6, n * 0.8, n * 0.8 + 1.4), e = n < 3 ? -1 : 1; trail((t) => [lerp(200, x, t), lerp(126, y - 10, t)], ramp(q, 0, 0.4), GOLD, 1.5, 0.08); haze(x, y, 44 * q, 32 * q, q); one(x, lerp(y + 4, y - 4, q), n < 3 ? LAMP : GREEK, lerp(4.4, 7.2, q), lerp(0.4, 1, q), now); at(x + e * lerp(13, 34, q), y + lerp(8, 14, q), e * q * 3, () => { A.stone(0, 4, 1.25, n); }); });
    },
    warn({ s, now }) {
      // 门外天上正亮起一件大事；有几个背过去，走进暗处
      const k = ramp(s, 0.4, 5); sky(1); hills(140, L, R, 0.8); ground(150, '#1c2442'); haze(270, 40, 260 * k + 20, 130 * k + 20, 1.2 * k); jesus(270, 46, now, 10 * k + 0.01, k); [[230, 214], [262, 236], [300, 214], [330, 240], [286, 262], [356, 216]].forEach(([x, y], n) => { one(x, y, n % 2 ? GREEK : WARM, 6, 1, now); haze(x, y, 30 * k, 20 * k, k); }); [[176, 220], [150, 244], [124, 218], [164, 264]].forEach(([x, y], n) => { const X = lerp(x, x - 110 - n * 8, k); one(X, y, DIM, lerp(6, 4.4, k), lerp(1, 0.35, k), now); prints((t) => [lerp(x, x - 110, t), y + 9], k, DIM, 0.9, 0.12); }); haze(20, 220, 170, 90, 1.4 * k, '10,12,26'); paul(204, 262, now, 7);
    },
    again({ s, now }) {
      const k = ramp(s, 0.4, 3.6); day(0.5); far(120, 0.6); wall(L, 60, 1240, 126, '#33405f', 14); box(L, 50, 1240, 11, '#4a5272', STONE, 1, 1.3); box(156, 80, 88, 106, '#10162c', GOLD, 1, 1.6); box(158, 82, 84, 104, 'rgba(255,222,150,0.6)'); paving(186, '#262e4c'); BA(184, 208, now, 7.6); paul(216, 212, now, 7.6); [[70, 214, LAMP], [100, 244, GREEK], [146, 262, LAMP], [200, 268, GREEK], [254, 262, WOMAN], [300, 244, GREEK], [330, 214, LAMP]].forEach(([x, y, c], n) => { const X = 200 + (x - 200) * lerp(1.7, 0.9, k), Y = lerp(y + 14, y - 4, k); one(X, Y, c, 5.8, 1, now); dots(now + n * 0.17, (u) => [lerp(X, 200, u), lerp(Y, 212, u)], c, k, 4); }); for (let n = 0; n < 7; n++) { const q = ramp(s, 2.6 + n * 0.4, 3 + n * 0.4), x = 80 + n * 40; ell(x, 30, n === 6 ? 7 : 4, n === 6 ? 7 : 4); fill(n === 6 ? `rgba(255,214,120,${0.2 + 0.8 * q})` : `rgba(206,214,240,${0.2 + 0.7 * q})`); if (n === 6) haze(x, 30, 34 * q, 26 * q, q); }
    },
    follow({ s, now }) {
      const k = ramp(s, 0, 6), P = (t) => [lerp(-90, 330, t), 236 + Math.sin(t * 6) * 10]; A.lane(now, 0.45, 0.6); prints(P, k, PAUL, 1.1, 0.035); const F = [[0, -12, BARNABAS, 7.4], [0.03, 6, PAUL, 7.6], [0.12, -14, LAMP, 5.2], [0.14, 8, GREEK, 5.2], [0.2, -4, WOMAN, 5.2], [0.25, 12, LAMP, 5.2], [0.28, -14, GREEK, 5.2], [0.34, 4, LAMP, 5.2], [0.4, -10, GREEK, 5.2]]; F.forEach(([d, e, c, r], n) => { const t = k - d + 0.12, [x, y] = P(t); if (n === 1) paul(x, y + e, now, r); else one(x, y + e, c, r, 1, now); if (n > 1) dots(now + n * 0.2, (u) => { const [a, f] = P(k + 0.09); return [lerp(a, x, u), lerp(f, y + e, u) - Math.sin(u * Math.PI) * 14]; }, GOLD, ramp(s, 1.6, 3), 3); });
    },
    city({ s, now }) {
      const k = ramp(s, 0.2, 6); hilltown(now, { d: 0.65, lit: 0.7 }); box(150, 168, 100, 34, '#4a5272', STONE, 1, 1.3); haze(200, 176, 90, 50, 0.9); BIG.forEach(([x, y], n) => { const q = ramp(k, (n % 30) / 60, (n % 30) / 60 + 0.5); if (Math.abs(x - 200) < 22 && y < 226) return; const a = n * 2.4; one(lerp(x + Math.cos(a) * 150, x, q), lerp(y + 60, y, q), n % 5 === 3 ? WOMAN : n % 3 ? GREEK : LAMP, 4.8, q, now); }); BA(184, 156, now, 7); paul(212, 158, now, 7.6);
    },
    envy({ s, now }) {
      // 前排几点光变成发暗的绿，顶着他的话
      const k = ramp(s, 0.6, 4.6); hilltown(now, { d: 0.45, lit: 0.5 }); BIG.filter(([, y]) => y > 246).forEach(([x, y], n) => one(x, y, n % 5 === 3 ? WOMAN : GREEK, 4.4, 0.7, now)); paul(300, 218, now, 8.4); BA(334, 228, now, 7); dots(now, (u) => [lerp(290, 200, u), 218 + Math.sin(u * 6) * 4], GOLD, 1 - k * 0.5, 7); [[60, 210], [90, 228], [118, 210], [146, 230], [40, 232], [168, 212]].forEach(([x, y], n) => { const X = x + 24 * k; haze(X, y, 44 * k, 30 * k, k, '110,140,50'); one(X, y, LAMP, 5.8, 1 - k, now); one(X, y, '142,168,64', 6.4, k, now); for (let m = 0; m < 4; m++) { const u = (now * 0.36 + m / 4 + n * 0.2) % 1, v = lerp(X + 8, 284, u); path([[v - 5, y - 4 + (218 - y) * u], [v, y + 4 + (218 - y) * u], [v + 5, y - 4 + (218 - y) * u]]); ink('170,196,76', 0.95 * k * Math.sin(Math.PI * u), 1.6); } });
    },
    turn({ s, now }) {
      // 他们转过身，走到另一边去；那边的人一片片亮
      const k = ramp(s, 0.4, 4.6); hilltown(now, { d: 0.5, lit: 0.6 }); [[24, 216], [50, 236], [20, 256], [80, 216], [84, 252]].forEach(([x, y]) => one(x, y, '142,168,64', 5.6, lerp(1, 0.5, k), now)); const X = lerp(120, 236, k); prints((t) => [lerp(120, 236, t), 240], k, PAUL, 1.2, 0.09); BA(X - 14, 216, now, 7.6); paul(X + 12, 224, now, 8); [[280, 212], [306, 236], [334, 214], [360, 240], [284, 262], [330, 264], [376, 216]].forEach(([x, y], n) => { const q = ramp(k, 0.5 + n * 0.05, 0.8 + n * 0.03); haze(x, y, 40 * q, 28 * q, q); one(x, y, n % 4 === 3 ? WOMAN : GREEK, lerp(5, 6.8, q), lerp(0.55, 1, q), now); });
    },
    ends({ s, now }) {
      // 一盏灯放在高处，光一直铺到地的尽头，远处的岸一处处亮
      const k = ramp(s, 0.2, 6.8); sky(1); g.beginPath(); g.ellipse(200, 520, 900, 420, 0, 0, TAU); fill('#16284a'); ink('150,196,255', 0.8, 1.6); const D = [[200, 214, 0], [120, 206, 0.12], [290, 200, 0.16], [40, 190, 0.26], [366, 180, 0.32], [160, 160, 0.4], [250, 152, 0.46], [90, 146, 0.54], [330, 138, 0.6], [190, 124, 0.72], [270, 118, 0.8], [130, 118, 0.86], [-80, 170, 0.4], [-190, 200, 0.5], [480, 160, 0.5], [610, 196, 0.6], [-10, 140, 0.7], [430, 130, 0.7]]; haze(200, 220, 500 * k, 130 * k, 1.1 * k); D.forEach(([x, y, d], n) => { const z = (y - 90) / 130, q = ramp(k, d, d + 0.18); ell(x, y, 34 * z + 8, 6 * z + 2); fill('#2a3a56'); ink(STONE, 0.7, 1); if (q > 0) { haze(x, y - 6, 60 * z * q + 8, 34 * z * q + 6, q); one(x, y - 7 * z, n % 3 ? GREEK : WARM, 3 + 3 * z, q, now); if (n) trail((t) => [lerp(200, x, t), lerp(214, y, t) - Math.sin(t * Math.PI) * 16], q, GOLD, 1.2, 0.04, 0.7); } }); lamp(200, 226, now, 1, 2.2); BA(150, 262, now, 7); paul(250, 262, now, 7);
    },
    glad({ s, now }) {
      const k = ramp(s, 0.4, 4.8); hilltown(now, { d: 0.6, lit: 0.8 }); haze(200, 236, 420 * k, 70 * k, k); BIG.forEach(([x, y], n) => { const q = ramp(k, (n % 18) / 36, (n % 18) / 36 + 0.4); one(x, y - Math.abs(Math.sin(now * 3 + n)) * 5 * q, n % 5 === 3 ? WOMAN : GREEK, 4.8, lerp(0.6, 1, q), now); if (n % 2 === 0) dots(now + n * 0.13, (u) => [x + Math.sin(u * 6 + n) * 5, y - 10 - u * 120], '255,236,190', q, 2, 0.16); });
    },
    spread({ s, now }) {
      const k = ramp(s, 0.2, 6.2); peaks(now, 0.5); g.fillStyle = '#22304c'; g.fillRect(L * 2, 150, 2500, 400); seg(L, 150, R, 150, STONE, 0.7, 1.2); town(200, 184, 0.44, now, 1, { shrine: 1 }); haze(200, 168, 100, 50, 1); [[60, 196, 0.12], [340, 194, 0.18], [120, 240, 0.32], [280, 244, 0.4], [30, 268, 0.52], [370, 262, 0.58], [200, 268, 0.62], [-110, 210, 0.4], [520, 210, 0.44], [-210, 250, 0.6], [630, 250, 0.64]].forEach(([x, y, d], n) => { const q = ramp(k, d, d + 0.3), e = ramp(q, 0.7, 1); trail((t) => [lerp(200, x, t), lerp(188, y - 4, t) + Math.sin(t * 9 + n) * 5], q, GOLD, 1.7, 0.05); haze(x, y - 9, 56 * e, 30 * e, e); village(x, y, 0.27, 0.05 + 0.95 * e, now, n); });
    },
    expel({ s, now }) {
      const k = ramp(s, 0.2, 2.6), q = ramp(s, 2, 6); day(0.35); far(130, 0.7); wall(L, 96, 560, 96, '#2b3554', 14); A.cityGate(90, 196, 1.06, now, { lit: 0.7 }); g.fillStyle = '#232b49'; g.fillRect(L * 2, 194, 2500, 400); seg(L, 194, R, 194, STONE, 0.8, 1.2); road((t) => [lerp(96, 460, t), lerp(200, 262, t)], 34, 40); [[40, 222], [70, 244], [96, 222], [120, 256], [134, 232], [54, 264], [100, 272]].forEach(([x, y], n) => { const X = lerp(x - 50, x + 20, k), c = n === 1 || n === 4 ? WOMAN : FOE; one(X, y, c, 6, 1, now); haze(X, y, 40, 26, 0.7 * k, '220,60,50'); dots(now + n * 0.2, (u) => [lerp(X, X + 74, u), y - 4 + Math.sin(u * 5) * 4], FOE, k, 3, 0.4); }); const X = lerp(140, 356, q), Y = lerp(214, 240, q); prints((t) => [lerp(140, 356, t), lerp(226, 252, t)], q, PAUL, 1.2, 0.06); BA(X + 14, Y - 8, now, 7.4); paul(X - 10, Y, now, 7.4);
    },
    dust({ s, now }) {
      // 近看：两双鞋一顿，尘土落下来，留在这条界线后面；路往东去
      const k = cl(s / 5.6), h = Math.abs(Math.sin(k * Math.PI * 4)) * (k < 1 ? 1 : 0); day(0.5); far(110, 0.8); town(40, 126, 0.3, now, 0.6, { shrine: 1 }); town(376, 122, 0.22, now, ramp(k, 0.6, 1)); g.fillStyle = '#3a3646'; g.fillRect(L * 2, 124, 2500, 400); quad([[374, 124], [382, 124], [340, 320], [176, 320]], '#4a4456', '226,196,160', 0.7, 1.2); const w = ramp(s, 4.4, 6.6); fade(1 - ramp(w, 0, 0.25), () => { for (const [x, e] of [[120, 0], [232, 0.4]]) sandals(x, 214 - 16 * Math.max(0, Math.sin((k * 4 + e) * Math.PI)) * (k < 1 ? 1 : 0), 1.35); }); prints((t) => [lerp(260, 368, t), lerp(236, 142, t)], w, PAUL, 1.3, 0.09); for (let n = 0; n < 70; n++) { const [a, c, d] = RND[n + 100], u = (now * 0.5 + d) % 1, x = (n % 2 ? 136 : 248) + (a - 0.5) * 80, y = lerp(226, 262, u); ell(x + (c - 0.5) * 40 * u, y - Math.sin(u * Math.PI) * 14, 1.8, 1.4); fill(`rgba(214,184,140,${0.95 * (k < 1 ? 1 : 0.35) * Math.sin(Math.PI * u)})`); } for (const x of [136, 248]) haze(x, 250, 70, 22, 0.9 * ramp(k, 0, 0.5), '196,164,120'); BA(lerp(76, 352, w), lerp(226, 146, w), now, lerp(8.4, 5, w)); paul(lerp(316, 366, w), lerp(226, 136, w), now, lerp(8.4, 5, w)); void h;
    },
    joy({ s, now }) {
      const k = ramp(s, 0.4, 4.6); A.room(now, { FY: 190, door: 352, open: 0.2, win: 60, view: () => sky(1) }); breath(now, k, 200, 226, { w: 240, top: -80, n: 24 }); haze(200, 226, 250 * k, 80 * k, k); [[50, 216], [90, 242], [130, 214], [168, 250], [206, 218], [244, 248], [282, 214], [320, 242], [360, 218], [120, 266], [290, 268]].forEach(([x, y], n) => { const u = Math.abs(Math.sin(now * 2.6 + n)) * 6 * k; one(x, y - u, n % 4 === 1 ? WOMAN : n % 2 ? LAMP : GREEK, lerp(5, 7, k), lerp(0.6, 1, k), now); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
