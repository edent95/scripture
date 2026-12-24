// 《彼得后书》第 2 章的画面：清水里的黑、堕落的天使、挪亚、所多玛、罗得、巴兰的驴、没有水的泉源、回去打滚的猪。
// 光色照 1peter-1.js 开头。假教师 暗红；罗得 青绿 '150,214,190'；巴兰 灰紫 '196,160,214'；犯罪的天使 灰白，越落越暗。
// 巴兰遇见的那位使者只画一团暖白的光，不画刀。
import { L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, EVIL, GREY, LEAF, RND, STONE, WARM, WOOD, peterKit } from './1peter-1.js';
import { stoneKit } from './1peter-2.js';
import { letterProps } from './philippians-1.js';
import { arks, props } from './genesis-kit.js';

const LOT = '150,214,190', BALAAM = '196,160,214';
export const BEATS = [
  { at: '偷偷地引进毁灭人的异说', set: 'taint', dur: 7.5, p: {} },
  { at: '在你们身上做买卖', set: 'trade', dur: 8, p: {} },
  { at: '丢进地底的深渊', set: 'pit', dur: 8, p: {} },
  { at: '使洪水临到那不敬虔的人的世界时', set: 'flood', dur: 8, p: {} },
  { at: '所多玛和蛾摩拉', set: 'ash', dur: 8, p: {} },
  { at: '只救出了义人罗得', set: 'lot', dur: 8, p: {} },
  { at: '也不发抖', set: 'bold', dur: 7.5, p: {} },
  { at: '没有理性的牲畜', set: 'trap', dur: 7.5, p: {} },
  { at: '他们是污点，是瑕疵', set: 'stain', dur: 7.5, p: {} },
  { at: '离开了正路', set: 'fork', dur: 8, p: {} },
  { at: '一头不会说话的驴', set: 'donkey', dur: 8, p: {} },
  { at: '没有水的泉源', set: 'dry', dur: 8, p: {} },
  { at: '自己却是败坏的奴仆', set: 'slave', dur: 7.5, p: {} },
  { at: '后来又被这些缠住', set: 'tangle', dur: 7.5, p: {} },
  { at: '又回去在泥里打滚', set: 'sow', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, path, seg, sky, water } = K, P = peterKit(K), Q = letterProps(K), { ox } = props(K), { box: arkBox } = arks(K);
  const { block } = stoneKit(K), { angel, blaze, bowl, box, bramble, coins, core, dark, day, fade, far, folk, god, gone, ground, hamlet, haze, house, lamp, land, loaf, mat, net, olive, one, prints, road, rock, room, shape, smoke, tufts, village, walk, words } = P;
  /** 驴：头朝右，蹄在 y=0；step 走路的相位，bow 头低下 */
  const donkey = (x, y, k, now, step, dir = 1) => at(x, y, 0, () => {
    g.scale(k * dir, k); const B = '#4a4a62', E = '214,212,232', w2 = Math.sin(now * 1.7) * 2; for (const [lx, ph] of [[-21, 0], [-15, 2.4], [15, 3.3], [21, 0.9]]) { const w = Math.sin(step + ph) * 5; path([[lx, -26], [lx + w * 0.4, -13], [lx + w, 0]]); ink(E, 1, 4.8); path([[lx, -26], [lx + w * 0.4, -13], [lx + w, -1]]); ink('74,74,98', 1, 2.6); }
    g.beginPath(); g.moveTo(-27, -40); g.quadraticCurveTo(-36, -30, -33 + w2, -14); ink(E, 1, 1.6); ell(-33 + w2, -12, 2.2, 4.4); fill(`rgb(${E})`);
    shape([[-28, -40], [-14, -47, 6, -43], [18, -45, 27, -58], [32, -66, 39, -64], [47, -56, 53, -45], [54, -39, 47, -39], [39, -42, 35, -47], [31, -34, 26, -28], [6, -20, -18, -24], [-33, -26, -28, -40]]); g.closePath(); fill(B); ink(E, 1, 1.5);
    for (const [a, b] of [[30, 26], [35, 31]]) { shape([[a, -62], [b - 3, -74, b + 1, -84], [b + 8, -76, a + 5, -63]]); g.closePath(); fill(B); ink(E, 1, 1.3); } for (let n = 0; n < 7; n++) seg(12 + n * 2.4, -46 - n * 2.2, 9 + n * 2.4, -51 - n * 2.2, E, 0.9, 1.4); ell(41, -56, 1.4, 1.4); fill('#0a1022'); ell(50, -43, 1, 0.8); fill('#0a1022'); path([[38, -63], [42, -48], [30, -44], [18, -40]]); ink(CLAY, 0.95, 1.2);
    shape([[-17, -46], [-1, -51, 14, -45], [16, -34, 13, -27], [-2, -24, -17, -29], [-20, -38, -17, -46]]); g.closePath(); fill('#6a3f34'); ink(CLAY, 1, 1.3); for (let n = 0; n < 5; n++) seg(-14 + n * 6.4, -46, -14 + n * 6.4, -28, CLAY, 0.5, 0.8);
  });
  /** 猪：头朝 dir；mud 0–1 身上的泥 */
  const pig = (x, y, k, dir, step, mud = 0) => at(x, y, 0, () => {
    g.scale(k * dir, k); const O = '232,176,176'; for (const [lx, p] of [[-20, 0], [-13, 2], [11, 3], [18, 1]]) { const w = Math.sin(step + p) * 3; path([[lx, -12], [lx + w, 0]]); ink(O, 1, 4.4); path([[lx, -12], [lx + w, -1.5]]); ink('92,66,84', 1, 2.2); } g.beginPath(); for (let q = 0; q < 9; q += 0.4) g.lineTo(-31 - q * 1.1, -24 + Math.sin(q * 1.5) * 3); ink(O, 1, 1.4);
    shape([[-30, -22], [-30, -38, -8, -38], [12, -39, 22, -32], [30, -22, 22, -13], [6, -7, -18, -10], [-30, -12, -30, -22]]); g.closePath(); fill('#a87c88'); ink(O, 1, 1.5); at(19, -25, 0.2, () => { shape([[-6, -9], [8, -12, 15, -4], [23, -3], [24, 5], [15, 6], [8, 12, -5, 9]]); g.closePath(); fill('#b28692'); ink(O, 1, 1.4); ell(23.4, 1, 2.2, 4.2); fill('#c49aa4'); ink(O, 1, 1); shape([[0, -8], [6, -18, 10, -5]]); g.closePath(); fill('#a87c88'); ink(O, 1, 1.1); ell(12, -2, 1.1, 1.1); fill('#1a1420'); });
    if (mud > 0.01) fade(mud, () => { shape([[-30, -20], [-22, -29, -12, -24], [-2, -31, 8, -24], [18, -29, 26, -20], [22, -11], [4, -6, -18, -9], [-31, -12, -30, -20]]); g.closePath(); fill('#3e2e28'); for (const [a, b, r] of [[-8, -34, 4], [30, -24, 4], [14, -34, 3], [38, -20, 2.6]]) { ell(a, b, r, r * 0.8); fill('#3e2e28'); } });
  });
  return {
    taint({ s, now }) {
      room(now, { FY: 196 }); const v = cl((s - 1.8) / 5), d = cl((s - 0.6) / 1.3); lamp(44, 136, now, 1 - 0.3 * v, 1.1); box(26, 143, 38, 5, '#5a4230', WOOD, 1, 1);
      // 大家喝同一缸水；有人从后头溜进来，悄悄滴进一点黑的，慢慢散开
      box(330, 118, 54, 80, '#080a14', CLAY, 0.7, 1.2); const x = lerp(372, 262, ramp(s, 0, 1)); one(x, 158, EVIL, 9, 0.9, now); shape([[136, 182], [128, 222, 158, 252], [200, 262, 242, 252], [272, 222, 264, 182]]); g.closePath(); fill('#2a3f74'); g.save(); g.clip(); g.fillStyle = '#4a72b4'; g.fillRect(120, 190, 170, 80); if (d >= 1) for (let n = 0; n < 34; n++) { const [u, w, z] = RND[n + 7], q = cl(v * 1.3 - z * 0.3), a = u * TAU; haze(218 + Math.cos(a) * 88 * q * w, 200 + 30 * q + Math.sin(a) * 34 * q * w + Math.sin(now + n) * 2, 14 + 34 * q, 10 + 22 * q, 1.5 * cl(q * 4), '20,12,24'); } g.restore(); shape([[136, 182], [128, 222, 158, 252], [200, 262, 242, 252], [272, 222, 264, 182]]); ink(CLAY, 1, 2.6); ell(200, 182, 65, 9); ink(CLAY, 1, 2.2); if (d > 0 && d < 1) { ell(lerp(256, 218, d), lerp(156, 192, d * d), 4, 5); fill('#0a0610'); ink(EVIL, 1, 1.2); }
      [[52, 226], [88, 242], [104, 214], [308, 226], [344, 242]].forEach(([a, b], n) => { one(a, b, LAMP, 8.5, 1 - 0.6 * v, now + n); core(a, b, 8.5, 1 - v); });
    },
    trade({ s, now }) {
      const H = 186, v = ramp(s, 0.8, 3.6), n0 = ramp(s, 2.6, 7.2), t = 0.16 * (v - 0.5) * 2; land(H, 0.7); haze(200, H, 360, 40 + 110 * n0, 1.5 * n0, EVIL); smoke(200, H + 4, 520, 50 + 60 * n0, now, n0, 5); 
      // 摊子上一架秤：一边是编出来的话，一边是别人的钱；他们没看见，身后的红云一直在近
      box(96, 226, 210, 10, '#5a4230', WOOD, 1, 1.4); for (const x of [108, 294]) seg(x, 236, x, 264, WOOD, 1, 5); seg(200, 226, 200, 146, WOOD, 1, 4); at(200, 148, t, () => seg(-62, 0, 62, 0, WOOD, 1, 3.4)); for (const d of [-1, 1]) { const x = 200 + d * 62 * Math.cos(t), y = 148 + d * 62 * Math.sin(t); seg(x, y, x - 15, y + 34, STONE, 0.9, 1); seg(x, y, x + 15, y + 34, STONE, 0.9, 1); shape([[x - 18, y + 34], [x, y + 46, x + 18, y + 34]]); g.closePath(); fill('#6a5030'); ink(WARM, 1, 1.2); if (d > 0) { for (let n = 0; n < 7; n++) if (v > n / 7) { ell(x - 9 + (n % 4) * 6, y + 31 - Math.floor(n / 4) * 4, 4.4, 2.2); fill('#c89a48'); ink(WARM, 1, 0.8); } } else for (let n = 0; n < 9; n++) { const a = now * 0.8 + n; ell(x + Math.cos(a) * 11, y + 24 + Math.sin(a * 1.3) * 7, 2.4, 2.4); fill(`rgba(${EVIL},0.9)`); } }
      one(200, 206, EVIL, 10, 1, now); [[58, 244], [84, 256], [326, 246], [352, 256]].forEach(([a, b], n) => { one(a, b, LAMP, 8, 1 - 0.45 * v, now + n); words(200, 200, a, b - 6, 1 - 0.6 * n0, now + n * 0.4, EVIL, { n: 7, bend: -34, r: 2.2 }); });
    },
    pit({ s, now }) {
      const k = cl((s - 0.2) / 5.4), c = ramp(s, 4, 7.2); sky(0.9); god(200, -10, 170, now, 0.8); g.fillStyle = '#1b1f34'; g.fillRect(L, 92, R - L, 700); path([[L, 92], [96, 92]]); ink(STONE, 0.9, 1.5); path([[320, 92], [R, 92]]); ink(STONE, 0.9, 1.5);
      // 地裂开一道深口子，几点光一路往下落，越落越暗；到了底下，黑的合上来，只剩锁链
      path([[96, 92], [118, 112], [108, 134], [132, 158], [116, 186], [84, 200], [22, 214], [-18, 238], [-30, 700], [420, 700], [416, 240], [372, 226], [338, 204], [288, 196], [300, 168], [276, 142], [306, 122], [320, 92]]); g.closePath(); fill('#05060d'); ink(STONE, 0.75, 1.5); for (let n = 0; n < 34; n++) { const [u, w] = RND[n + 80], x = n % 2 ? 300 + u * 500 : 96 - u * 480; seg(x, 104 + w * 150, x + 20, 102 + w * 150, STONE, 0.28, 1); }
      Q.chain(60, 212, 156, 256, 18, { a: ramp(s, 3, 5) }); Q.chain(356, 222, 236, 252, 14, { a: ramp(s, 3, 5) }); [[186, 106], [214, 168], [156, 214], [238, 226], [196, 246]].forEach(([a, b], n) => { const q = cl(k * 1.5 - n * 0.11), y = lerp(-30, 236 + (n % 2) * 10, q * q), x = lerp(200 + (n - 2) * 22, a, q); for (let m = 1; m < 6; m++) { ell(x, y - m * 8, 2.4 - m * 0.3, 3); fill(`rgba(206,210,226,${0.6 * (1 - q) * (1 - m / 6)})`); } one(x, y, '206,210,226', 9, 1 - 0.68 * q, now + n); }); smoke(200, 272, 260, 90, now, c, 4);
    },
    flood({ s, now }) {
      const k = ramp(s, 0.2, 5.4), Y = lerp(236, 178, k), v = ramp(s, 5, 7.4); sky(0.35); K.clouds(1, 60 * v); shape([[L, 220], [-60, 160, 40, 192], [100, 150, 150, 176], [200, 214, 260, 190], [330, 140, 400, 186], [560, 150, R, 200]]); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1a2442'); ink(PALE, 0.7, 1.3); for (const [x, y, z] of [[70, 222, 0.6], [230, 226, 0.7], [336, 214, 0.6]]) fade(1 - cl((y - Y - 4) / 10), () => hamlet(x, y, z, now, 1 - cl((y + 18 - Y) / 14)));
      // 水一直涨，村子一个个灭了；只有一只小小的方舟浮着，里头八点光
      const x = lerp(150, 206, cl(s / 8)), y = Math.min(214, Y + 6) + Math.sin(now) * 2; water(0, 3, 0.35, Y); haze(x, y - 16, 130 * v + 1, 60 * v + 1, 1.1 * v); at(x, y, Math.sin(now * 0.8) * 0.025, () => arkBox(0, 0, 130, { lit: 0.6 + 0.4 * v, door: 2 })); for (let n = 0; n < 8; n++) { const [u, w] = RND[n + 4]; one(x - 54 + n * 15 + u * 4, y - 34 - w * 6, '255,214,140', n === 2 ? 5.5 : 4.2, 1, now + n); } water(3, 8, 0.35, Y);
      g.beginPath(); for (let n = 0; n < 220; n++) { const [u, w, z] = RND[n + 60], t = (now * 1.3 + z) % 1, X = L + u * (R - L), yy = -80 + t * 340; g.moveTo(X + 8, yy - 18); g.lineTo(X, yy); } ink('160,186,230', 0.6 * (1 - 0.8 * v), 1.1);
    },
    ash({ s, now }) {
      const H = 184, f = ramp(s, 0.4, 2.6) * (1 - 0.8 * ramp(s, 4.6, 7.4)), k = ramp(s, 1.4, 5.4); land(H, 0.4); haze(200, 160, 320, 160, 1.2 * f, '236,104,54');
      // 两座城，先是墙和屋顶整整齐齐；火从天上落下来，墙一截截塌，最后只剩灰和烟
      for (const [cx, z] of [[104, 1], [304, 0.86]]) at(cx, 232, 0, () => { g.scale(z, z); for (let n = 0; n < 8; n++) { const [u, w] = RND[n + Math.round(cx)], h0 = 34 + u * 42, h = lerp(h0, 5 + w * 13, k), x = -80 + n * 20; shape([[x, 0], [x, -h], [x + 7, -h - 4 * k], [x + 12, -h + 7 * k * w], [x + 20, -h + 3 * k], [x + 20, 0]]); g.closePath(); fill(k > 0.5 ? '#1c181e' : '#2c375c'); ink(k > 0.5 ? CLAY : PALE, 0.85, 1.2); if (k < 0.9) { ell(x + 10, -h * 0.5, 2.6, 3.8); fill(`rgba(255,196,110,${1 - k})`); } blaze(x + 10, -h + 4, 24, 40, now + n, f, 3); } });
      for (let n = 0; n < 24; n++) { const [u, w, z] = RND[n + 120], q = (now * 0.5 + z) % 1, x = -20 + u * 440 - q * 24, y = -30 + q * 250; seg(x, y, x + 5, y - 16, '255,150,80', f * 0.9, 2); } fade(ramp(s, 4, 7), () => { smoke(104, 226, 110, 150, now, 1, 3); smoke(304, 226, 100, 140, now + 3, 1, 6); }); for (let n = 0; n < 50; n++) { const [u, w] = RND[n + 200]; ell(L + u * (R - L), 236 + w * 30, 3, 1.4); fill(`rgba(${GREY},${0.7 * k})`); }
    },
    lot({ s, now }) {
      const H = 182, k = ramp(s, 2.4, 6.8), T = [[92, 226], [180, 238], [262, 230], [352, 208]]; land(H, 0.7); { const q = g.createRadialGradient(420, H, 0, 420, H, 60 + 260 * k); q.addColorStop(0, `rgba(255,206,140,${0.8 * k})`); q.addColorStop(1, 'rgba(255,196,130,0)'); g.fillStyle = q; g.fillRect(60, -200, 760, 200 + H); far(H, 1); ground(H); }
      // 他住在这些人当中，天天被红的话围着；天要亮的时候，有光领着他从城门出去
      for (let n = 0; n < 6; n++) { const [u] = RND[n + 33]; box(-64 + n * 34, 200 - 50 - u * 26, 34, 60 + u * 26, '#231c38', PALE, 0.6, 1.1); ell(-47 + n * 34, 170, 3, 4.6); fill(`rgba(${EVIL},0.95)`); } haze(70, 200, 150, 70, 0.9, EVIL); const i = Math.min(2, Math.floor(k * 3)), q = k * 3 - i, x = lerp(T[i][0], T[i + 1][0], q), y = lerp(T[i][1], T[i + 1][1], q), j = (1 - k) * Math.sin(now * 5) * 1.4;
      [[30, 226], [54, 252], [128, 254], [140, 216], [66, 206]].forEach(([a, b], n) => { one(a, b, EVIL, 7.5, 1, now + n); words(a, b, 92, 226, 1 - ramp(s, 2.6, 3.6), now + n * 0.3, EVIL, { n: 6, bend: -10, r: 2.1 }); }); if (k > 0.02) { haze(x + 34, y - 8, 60, 44, 1.2, '255,242,212'); angel(x + 34, y - 8, now, 1, 0.6); prints((t) => { const m = k * t * 3, a = Math.min(2, Math.floor(m)); return [lerp(T[a][0], T[a + 1][0], m - a), lerp(T[a][1], T[a + 1][1], m - a) + 12]; }, 1, LOT, 1, 0.05); } one(x + j, y, LOT, 10, 0.65 + 0.35 * k, now);
    },
    bold({ s, now }) {
      const H = 190, k = ramp(s, 0.4, 2.4), v = ramp(s, 3.4, 6.6); land(H, 0.7); [[70, 74, 0.55], [150, 34, 0.7], [226, 52, 0.6], [330, 30, 0.75]].forEach(([a, b, z], n) => angel(a, b, now + n, 1, z));
      // 底下几个人直往上扔黑的话，够不着，又落回自己头上；天上的那几团光安安静静，一句也不回
      [[120, 240], [162, 252], [204, 236], [246, 252], [288, 240]].forEach(([a, b], n) => { for (let m = 0; m < 6; m++) { const q = (now * 0.32 + m / 6 + n * 0.13) % 1, h = Math.sin(Math.PI * q) * (118 + (n % 3) * 10), x = a + (q - 0.5) * 26; fade(k, () => at(x, b - 8 - h, n + q * 5, () => { shape([[-4, 1], [-3, -4, 2, -3], [5, 0, 2, 4], [-2, 4, -4, 1]]); g.closePath(); fill('#5a3a3c'); })); } one(a, b, EVIL, 9.5, 1 - 0.5 * v, now + n); }); for (let n = 0; n < 40; n++) { const [u, w] = RND[n + 50]; ell(100 + u * 210, 261 + w * 12, 3.2, 1.8); fill(`rgba(90,58,60,${ramp(s, 1 + u * 4, 2 + u * 4)})`); }
    },
    trap({ s, now }) {
      const H = 178, k = ramp(s, 0, 3.6), d = ramp(s, 3.8, 4.8); land(H, 0.85); tufts(H + 12, 80, now, 90); olive(360, 196, 1.5, now); 
      // 牲畜只看见前面那堆草，一步步走过去；树上挂着的网落下来
      for (let n = 0; n < 26; n++) { const [u, w] = RND[n + 9]; seg(258 + u * 46, 252, 252 + u * 58, 252 - 10 - w * 14, LEAF, 1, 1.6); } const x = lerp(40, 208, k); ox(x, 250, 0.95, now); ox(lerp(-70, 116, k), 238, 0.75, now + 2); const y = lerp(96, 184, d * d), W = lerp(60, 92, d); seg(330, 122, 226, y - 12 + 10 * d, WOOD, 1 - d * 0.6, 1.8); fade(ramp(s, 0.4, 1.4), () => { for (let n = 0; n <= 10; n++) { const a = n / 10; g.beginPath(); g.moveTo(222 + (a - 0.5) * 34, y - 16); g.quadraticCurveTo(222 + (a - 0.5) * W * 2.1, y + 6, 222 + (a - 0.5) * W * 2, y + 14 + 58 * d); ink(STONE, 0.95, 1.2); } for (let m = 0; m < 5; m++) { const q = (m + 0.5) / 5, h = lerp(-16, 14 + 58 * d, q), w = lerp(17, W, Math.sqrt(q)); g.beginPath(); g.moveTo(222 - w, y + h); g.quadraticCurveTo(222, y + h + 7, 222 + w, y + h); ink(STONE, 0.95, 1.2); } });
    },
    stain({ s, now }) {
      const H = 176, v = cl((s - 1) / 5.6); land(H, 0.9); day(0.8); far(H, 0.9); ground(H); haze(330, 40, 90, 70, 1.2); light(330, 40, 13, '255,236,190', 1); house(40, 190, 1, now, { lit: 0.3 });
      // 大白天，席上铺着干净的白布；那几个红的一坐下，污点就一处处渗出来
      shape([[70, 214], [338, 214], [372, 262], [36, 262]]); g.closePath(); fill('#c9cfe4'); ink(LAMP, 1, 1.4); for (let n = 1; n < 9; n++) seg(70 + n * 30, 214, 36 + n * 37.4, 262, '150,160,196', 0.5, 1); for (let n = 0; n < 11; n++) { const [u, w, z] = RND[n + 66], q = cl(v * 1.6 - n * 0.06), x = 84 + u * 236, y = 222 + w * 32; if (q > 0) { const r0 = (6 + z * 9) * q; g.beginPath(); for (let a = 0; a <= 12; a++) { const t = (a / 12) * TAU, r = (6 + z * 9) * q * (0.8 + 0.3 * Math.sin(a * 2.4 + n)); g.lineTo(x + Math.cos(t) * r * 1.6, y + Math.sin(t) * r * 0.6); } g.closePath(); fill('rgba(74,66,84,0.6)'); haze(x, y, r0 * 2.2, r0, 1, '60,52,70'); } }
      loaf(150, 232, 13); loaf(256, 240, 13); bowl(204, 240, 1.1, 1, CLAY); jar(300, 238, 30, 1); [[94, 204], [150, 200], [208, 200], [264, 200], [318, 204]].forEach(([a, b], n) => { const bad = n === 1 || n === 3; one(a, b, bad ? EVIL : LAMP, 8.5, bad ? 1 : 1 - 0.35 * v, now + n); if (!bad) core(a, b, 8.5, 1 - v); });
    },
    fork({ s, now }) {
      const H = 176, k = cl((s - 0.2) / 7), u = ease(k); land(H, 0.8); tufts(H + 10, 90, now, 60); const A = (t) => [lerp(30, 180, cl(t * 2)) + cl(t * 2 - 1) * 170, 248 - cl(t * 2 - 1) * 58], B = (t) => [lerp(30, 180, cl(t * 2)) + cl(t * 2 - 1) * 190, 248 + cl(t * 2 - 1) * 10]; road(A, 30, 14); road(B, 30, 30); god(352, 52, 170, now, 0.9);
      // 岔路口：直的那条往光那边去；他却跟着地上闪闪的钱，骑着驴拐下了另一条
      for (let n = 0; n < 7; n++) { const x = 206 + n * 26, y = 258 + (n % 2) * 5; if (x > lerp(30, 340, u) + 20) { coins(x, y, 2); haze(x, y - 3, 20, 12, 1); } } const x = lerp(56, 316, u), y = 252 + 6 * cl((x - 180) / 160); dark(0.25 * k); prints((t) => [lerp(-30, x - 30, t), y + 4], 1, BALAAM, 1, 0.05); donkey(x, y, 0.95, now, s * 7); one(x - 4, y - 58, BALAAM, 10, 1 - 0.35 * k, now);
    },
    donkey({ s, now }) {
      const H = 176, k = ramp(s, 0, 1.8), v = ramp(s, 1.4, 3.6), w = ramp(s, 3.6, 6.4); land(H, 0.7); for (const y0 of [184, 262]) for (let n = 0; n < 26; n++) block(-300 + n * 36 + (y0 > 200 ? 14 : 0), y0 - 16 + (y0 > 200 ? 8 : 0), 36, 17, { seed: n % 9 }); for (let n = 0; n < 24; n++) { const x = -280 + n * 40; if (x > 250 && x < 380) continue; for (let m = 0; m < 5; m++) { ell(x + m * 6, 160 - (m % 2) * 7, 5, 3.6, m); fill('#2f6450'); ink(LEAF, 0.8, 0.7); } }
      // 两边是葡萄园的石墙，前头一团光挡着路：驴看见了，停下来说话；他才看见
      haze(312, 200, 150 * v + 1, 110 * v + 1, 1.5 * v, '255,242,212'); angel(312, 200, now, v, 1.7); const x = lerp(60, 156, k) - 12 * v; donkey(x, 246, 1.05, now, k < 1 ? s * 7 : 0.6); one(x - 5, 246 - 62, BALAAM, 10.5, 0.55 + 0.45 * ramp(s, 5, 7), now); words(x + 54, 198, x + 8, 178, w, now, WARM, { n: 9, bend: -34, r: 2.8 });
    },
    dry({ s, now }) {
      const H = 184, k = ramp(s, 0, 2.8), v = ramp(s, 3, 7); land(H, 0.5); g.fillStyle = 'rgba(58,44,44,0.65)'; g.fillRect(L, H, R - L, 400); for (let n = 0; n < 40; n++) { const [u, w, z] = RND[n + 20], x = L + u * (R - L), y = H + 12 + w * 70; path([[x, y], [x + 12, y + (z - 0.5) * 9], [x + 24, y + 2], [x + 31, y + 8]]); ink('20,14,20', 0.9, 1.3); }
      // 渴了的人走到井边，打上来的只有干土；天上的雾气被风一卷就散，后面是一片黑
      for (let r = 0; r < 3; r++) for (let n = 0; n < 5; n++) block(148 + n * 21, 208 + r * 15, 21, 15, { seed: r * 4 + n }); ell(200, 208, 53, 9); fill('#05060d'); ink(STONE, 1, 1.4); seg(152, 208, 152, 150, WOOD, 1, 4); seg(248, 208, 248, 150, WOOD, 1, 4); seg(144, 150, 256, 150, WOOD, 1, 4); const y = lerp(206, 172, ramp(s, 2.4, 4.4)); seg(200, 150, 200, y, STONE, 1, 1.4); at(200, y + 20, 0.5 * ramp(s, 4.4, 5.4), () => jar(0, 0, 22, 1)); if (s > 4.8) for (let n = 0; n < 16; n++) { const [u, z] = RND[n + 5], q = cl((s - 4.8 - z) / 1.2); if (q > 0 && q < 1) { ell(208 + u * 9 + q * 5, lerp(y + 4, 250, q * q), 1.8, 1.8); fill('rgba(170,140,110,0.95)'); } }
      [[60, 236], [92, 250], [330, 246]].forEach(([a, b], n) => { const x1 = [112, 128, 288][n], x = lerp(a + (n === 2 ? 60 : -70), x1, k); one(x, b, LAMP, 8.5, 1 - 0.55 * v, now + n); core(x, b, 8.5, 0.6 * (1 - v)); }); for (let n = 0; n < 14; n++) { const [u, w, z] = RND[n + 140], x = -160 + u * 520 + v * 460 * (0.7 + z * 0.6); haze(x, 60 + w * 60, 80 * (1 - 0.4 * v), 22, 1.2 * (1 - v), '176,186,210'); } P.gloom(-40, 160, 0); g.fillStyle = `rgba(2,2,8,${0.55 * v})`; g.fillRect(L, -400, R - L, 400 + H);
    },
    slave({ s, now }) {
      const H = 186, k = ramp(s, 0.2, 1.8), v = ramp(s, 2.6, 5.8); land(H, 0.7); rock(282, 262, 30, 5, '#262e4a'); 
      // 他站在高处大声许诺自由，话金闪闪的；走近才看清，他自己被一条粗链子锁在石头上
      [[52, 236], [82, 250], [112, 238], [296, 238], [328, 250], [356, 236]].forEach(([a, b], n) => { const x = a + (a < 200 ? 16 : -16) * k; words(200, 184, x, b - 6, 1 - v, now + n * 0.3, WARM, { n: 9, bend: -44, r: 2.6 }); one(x, b, LAMP, 8, 1, now + n); core(x, b, 8, 1 - 0.7 * v); }); haze(200, 188, 110, 60, 1.1 * (1 - v)); haze(200, 188, 80 * v + 1, 54 * v + 1, v, EVIL); one(200, 192, EVIL, 11, 1, now); fade(0.12 + 0.88 * v, () => { Q.chain(207, 200, 268, 252, 26, { a: 1, w: 2.6 }); seg(270, 262, 270, 226, WOOD, 1, 9); seg(263, 246, 277, 246, STONE, 1, 3); });
    },
    tangle({ s, now }) {
      const H = 180, a = ramp(s, 0, 1.6), b = ramp(s, 1.8, 4), v = ramp(s, 3.8, 6.8); land(H, 0.8); god(352, 40, 170, now, 1 - 0.5 * v); road((t) => [lerp(200, 460, t), 240 - t * 24], 24, 18); 
      // 本来已经从荆棘里出来、站在路上亮着了；又转身回去，这一回缠得更密，光也更暗
      for (const [x, y, z] of [[96, 252, 1.2], [60, 240, 1]]) bramble(x, y, z, x % 20); const x = lerp(lerp(150, 268, a), 92, b), y = 232 + 4 * Math.sin(b * 3); prints((t) => [lerp(150, lerp(150, 268, a), t), 244], 1, WARM, 1, 0.09); if (b > 0) prints((t) => [lerp(268, x, t), 252], 1, GREY, 1, 0.07); haze(92, 230, 120, 60, 0.5 + 0.8 * v, EVIL); one(x, y, LAMP, 10, 1 - 0.7 * v, now); core(x, y, 10, a * (1 - b)); fade(v, () => { bramble(80, 262, 1.5, 7); bramble(112, 258, 1.4, 11); });
    },
    sow({ s, now }) {
      const H = 178, k = ramp(s, 1.4, 4), v = ramp(s, 4, 6.4); land(H, 0.8); house(352, 192, 0.9, now); ell(110, 248, 96, 17); fill('#33262a'); ink('150,120,100', 0.95, 1.4); for (let n = 0; n < 7; n++) { ell(50 + n * 20, 246 + (n % 2) * 6, 10, 2.4); ink('150,120,100', 0.5, 1); }
      // 刚在水盆边洗得干干净净，一转身又走回泥坑里打滚
      bowl(318, 254, 1.7, 1, CLAY); ell(318, 233, 18, 4); fill('#8fb4e0'); for (let n = 0; n < 9; n++) { const [u, w] = RND[n + 3], q = (now * 0.9 + w) % 1; ell(262 + u * 50, 206 + q * 40, 1.6, 2.4); fill(`rgba(${LAMP},${(1 - ramp(s, 1.2, 2)) * (1 - q)})`); } const x = lerp(262, 112, k); const roll = v > 0 ? Math.sin(now * 2.2) * 0.22 * v : 0; if (k > 0) prints((t) => [lerp(262, x + 20, t), 254], 1, '190,150,130', 1, 0.08); at(x, 250 + 5 * v, roll, () => pig(0, 0, 1.25, s < 1.3 ? 1 : -1, k > 0 && k < 1 ? s * 9 : 0, v)); if (v > 0) for (let n = 0; n < 12; n++) { const [u, w] = RND[n + 30], q = (now * 1.1 + w) % 1; ell(112 + (u - 0.5) * 130 * (0.4 + q), 246 - Math.sin(Math.PI * q) * 16, 2.6, 2); fill(`rgba(96,72,60,${v})`); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
