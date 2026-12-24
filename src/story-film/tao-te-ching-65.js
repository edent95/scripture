// 《道德经》第 65 章的画面：罐子底下藏着石头的买卖；倒掉石头、围着火坐在一起的人；高台上的命令送出去，都卡在乱线里；罩住整个国的橙色绳网，和绳网收走以后又亮起来的国；一条通到黑村子、一条通到亮村子的岔路；日月来来去去，地底下越来越深的一圈圈光；看不到底、也看不到边的海；傍晚都往回走的鸟、马、叶子和人；顺着大河一起漂向大海的船。没有情节，只画经文说的比喻和关系。
// 和前面各章同一套说法：照着道做事的人 = 金光点，百姓 = 蓝白光点，王 = 高台伞盖下的紫光，话（命令）= 金色的珠子（第 17、30 章），动歪脑筋的心机 = 橙色的乱线（第 3、18、20 章），德 = 金光（第 21 章），玄（幽深）= 越往里越暗的一圈圈紫色（第 1、6、10 章）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, HOT, LEAF, WARM, taoMore } from './tao-te-ching-60.js';

export const BEATS = [
  { at: '不是要让百姓变得精明', set: 'trade', dur: 8, p: {} },
  { at: '而是要让他们变得愚', set: 'trade', dur: 8, p: { next: 1 } },
  { at: '百姓之所以难治理', set: 'orders', dur: 8, p: {} },
  { at: '是国家的祸害', set: 'realm', dur: 8, p: {} },
  { at: '是国家的福气', set: 'realm', dur: 8, p: { next: 1 } },
  { at: '懂得这两点', set: 'fork', dur: 8, p: {} },
  { at: '就叫作玄德', set: 'keep', dur: 8, p: {} },
  { at: '玄德深啊，远啊', set: 'sea', dur: 8, p: {} },
  { at: '和万物一起返回', set: 'home', dur: 8, p: {} },
  { at: '这样才能达到最大的顺畅', set: 'flow', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));
const STONE = '170,180,206', DEEP = '132,126,208', WILT = '150,136,132';
// 国里的人家：[x, y, 大小]
const HOMES = [[40, 206, 0.8], [112, 198, 0.72], [292, 198, 0.72], [360, 208, 0.82], [70, 250, 1], [334, 252, 1], [-70, 214, 0.9], [470, 214, 0.9], [-170, 240, 1], [560, 244, 1]];

const sets = (K0) => {
  const K = taoMore(K0);
  const { g, at, ell, fill, hills, horse, ink, light, path, seg, sky, haze, ground, tufts, man, sage, shade, mix, house, sides, tree, campfire, terrace, king, field, bead, river, sprout, mat, folk, boat } = K;
  /** 心机：缠在光点身边的橙色乱线 */
  const tangle = (x, y, r, a, now, seed = 0) => { if (a <= 0.01) return; const q = seeded(6500 + seed * 37), P = Array.from({ length: 34 }, (_, n) => { const t = q() * TAU, d = r * (0.35 + 0.75 * Math.sqrt(q())); return [x + Math.cos(t) * d + Math.sin(now * 1.3 + n) * 0.7, y + Math.sin(t) * d * 0.85]; }); g.beginPath(); g.moveTo(...P[0]); for (let n = 1; n < 33; n++) g.quadraticCurveTo(P[n][0], P[n][1], (P[n][0] + P[n + 1][0]) / 2, (P[n][1] + P[n + 1][1]) / 2); ink(HOT, a * 0.9, 1.1); };
  /** 切开来看的罐子：下面 stones 层石头，上面是粮食 */
  const cutJar = (x, y, h, stones, full = 1) => at(x, y, 0, () => { const body = () => { g.beginPath(); g.moveTo(-h * 0.26, -h); g.lineTo(h * 0.26, -h); g.lineTo(h * 0.22, -h * 0.86); g.bezierCurveTo(h * 0.58, -h * 0.7, h * 0.48, -h * 0.14, h * 0.22, 0); g.lineTo(-h * 0.22, 0); g.bezierCurveTo(-h * 0.48, -h * 0.14, -h * 0.58, -h * 0.7, -h * 0.22, -h * 0.86); g.closePath(); }; body(); fill('#141d38'); g.save(); body(); g.clip(); g.fillStyle = '#b08c4a'; g.fillRect(-h, -h * 0.84 * full, h * 2, h); for (let n = 0; n < 30; n++) { ell(-h * 0.42 + ((n * 0.618) % 1) * h * 0.84, -h * 0.8 * full + ((n * 0.7549) % 1) * h * 0.8, 1.8, 1.3); fill(`rgba(${WARM},0.8)`); } if (stones > 0.01) { g.fillStyle = '#1a2038'; g.fillRect(-h, -h * 0.58 * stones, h * 2, h); for (let n = 0; n < 9; n++) { ell(-h * 0.32 + (n % 3) * h * 0.32, -h * 0.1 - Math.floor(n / 3) * h * 0.19 + (1 - stones) * h * 0.6, h * 0.16, h * 0.1, n); fill('#4a5472'); ink(STONE, 1, 1.2); } } g.restore(); body(); ink(CLAY, 1, 1.6); ell(0, -h, h * 0.26, h * 0.06); ink(CLAY, 1, 1.3); });

  return {
    // 卖粮食的人，罐子底下藏着石头；买的人也在盘算。next：石头倒掉了，罐子里都是粮食，大家围着火坐下
    trade({ s, now, B, half }) {
      const k = B.p.next, t = k ? s : 0, out = ramp(t, 0.8, 3), sit = ramp(t, 3, 6), a = k ? 1 - ramp(t, 0.4, 3.4) : ramp(s, 1.2, 5); field(176, half); sides(188, 1.2); house(300, 194, 0.95, 1); house(364, 202, 0.95, 1); mat(118, 256, 172);
      [64, 118, 172].forEach((x) => cutJar(x, 256, 58, k ? 1 - out : 1)); if (k) for (let n = 0; n < 12; n++) { const u = ramp(t, 0.8 + n * 0.12, 2.6 + n * 0.12), x0 = 64 + (n % 3) * 54; if (u > 0) { ell(lerp(x0, 38 + (n % 5) * 17 + (n % 3) * 5, u), lerp(200, 280 - Math.floor(n / 5) * 7, u) - Math.sin(u * Math.PI) * 40, 8, 5.4, n); fill('#4a5472'); ink(STONE, 1, 1.2); } }
      const fire = ramp(t, 3, 4.4); if (fire > 0) campfire(306, 254, 38 * fire, now); [[34, 186, 254, 262], [80, 174, 266, 236], [128, 170, 306, 222], [184, 178, 346, 236], [226, 206, 358, 262]].forEach(([x, y, X, Y], n) => { const px = lerp(x, X, sit), py = lerp(y, Y, sit) + Math.sin(now * 1.8 + n) * 0.8; tangle(px, py, 17, a, now, n); man(px, py, 7, 1, mix(LAMP, '250,206,170', a)); }); if (k) { haze(306, 240, 100 * fire, 0.4 * fire); sage(lerp(330, 232, ramp(t, 0, 1.4)), lerp(250, 228, ramp(t, 0, 1.4)), 9.5, now); } else sage(330, 250, 9.5, now);
    },
    // 高台上的命令一句一句送下去，到了每个人那里，都缠在乱线里，走不动
    orders({ s, now, half }) {
      field(168, half); sides(180, 1.1); terrace(200, 214, 1.02, now); king(200, 148, 8.5); const P = [[44, 212], [96, 240], [156, 264], [244, 264], [304, 240], [356, 212]], a = ramp(s, 0.4, 3); P.forEach(([x, y], n) => { for (let j = 0; j < 3; j++) { const u = ramp(s, 0.4 + j * 1.6 + n * 0.12, 2.2 + j * 1.6 + n * 0.12), w = 0.72 - j * 0.12; if (u <= 0) continue; bead(lerp(200, x, u * w), lerp(160, y, u * w) - Math.sin(u * w * Math.PI) * 14, 4); } const bx = lerp(200, x, 0.72), by = lerp(160, y, 0.72); tangle(bx, by - 6, 17, a, now, n + 3); tangle(x, y, 20, a, now, n); man(x, y + Math.sin(now * 2 + n), 7, 1, mix(LAMP, '250,206,170', a)); });
    },
    // 君主用心机管国家：橙色的绳网罩下来，灯灭了，苗枯了，人往外走。next：绳网收回去，灯亮了，苗绿了，人回来
    realm({ s, now, B, half }) {
      const k = B.p.next, net = k ? 1 - ramp(s, 0.2, 2.8) : ramp(s, 0.4, 3.4), bad = k ? 1 - ramp(s, 2, 6) : ramp(s, 2.4, 6.4); field(170, half); if (k) haze(200, 220, 190 * (1 - bad), 0.7 * (1 - bad), GOLD, 1.8); terrace(200, 224, 0.94, now); king(200, 163, 8);
      for (let r = 0; r < 2; r++) for (let n = -12; n < 38; n++) { const x = n * 21 - 20 + r * 10, y = 272 + r * 13; if (Math.abs(x - 200) < half + 20) sprout(x, y, 20, lerp(1, 0.75, bad), mix(LEAF, WILT, bad), bad * 0.9); } HOMES.forEach(([x, y, z], n) => { const l = cl((1 - bad) * 1.5 - (n % 5) * 0.12); if (l > 0.1) haze(x, y - 14, 34 * z, 0.35 * l); house(x, y, z, l); });
      [[96, 262], [116, 236], [282, 236], [304, 262], [150, 254], [250, 256]].forEach(([x, y], n) => { const e = x < 200 ? -1 : 1; man(lerp(x, x + e * (60 + n * 9), bad), y + 2 - Math.abs(Math.sin(now * 3 + n)) * 2 * (bad < 1 ? 1 : 0), 6); });
      if (net > 0.01) { const rx = 246 * net, ry = 112 * net, cy = lerp(163, 206, net); g.save(); ell(200, cy, rx, ry); g.clip(); for (let n = -24; n <= 24; n++) for (const e of [-1, 1]) { g.beginPath(); for (let v = 0; v <= 1.001; v += 0.1) { const y = cy - ry + v * ry * 2, x = 200 + n * 25 + e * (y - cy) * 0.9 + Math.sin(v * 9 + n) * 2; v ? g.lineTo(x, y) : g.moveTo(x, y); } ink(HOT, 0.85, 1.4); } g.restore(); ell(200, cy, rx, ry); ink(HOT, 1, 2.6); for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU; ell(200 + Math.cos(a) * rx, cy + Math.sin(a) * ry, 3.4, 3.4); fill('#6a4c38'); ink(HOT, 1, 1.1); } }
    },
    // 金光走到岔路口：左边的路通到黑的、破的村子，右边通到亮的村子；看清楚了，带着人往右走
    fork({ s, now, half }) {
      sky(); hills(150, L, R, 0.9); ground(150); tufts(170, 290, half, 0.3); const road = (p) => { g.beginPath(); g.moveTo(200, 330); g.quadraticCurveTo(200, 246, ...p); ink('58,50,76', 1, 22); }; road([82, 200]); road([318, 200]); for (const [x, y, z] of [[40, 188, 0.9], [92, 178, 0.75]]) at(x, y, x < 60 ? -0.1 : 0.12, () => house(0, 0, z, 0)); for (let n = 0; n < 9; n++) sprout(18 + n * 13, 208 + (n % 3) * 7, 17, 1, WILT, 0.9); tangle(66, 150, 34, 0.9, now, 1); for (const [x, y, z] of [[308, 178, 0.75], [362, 188, 0.95]]) house(x, y, z, 1); haze(334, 176, 70, 0.6); for (let n = 0; n < 9; n++) sprout(292 + n * 13, 212 + (n % 3) * 7, 19, 1); folk([[330, 200], [346, 206]], now, 5);
      const c = ramp(s, 0, 1.8), look = s < 4.6, d = ramp(s, 4.8, 7.6), P = (u) => [(1 - u) ** 2 * 200 + 2 * u * (1 - u) * 204 + u * u * 306, (1 - u) ** 2 * 262 + 2 * u * (1 - u) * 232 + u * u * 206], [x, y] = d > 0 ? P(d) : [200, lerp(300, 262, c)]; const g1 = look ? ramp(s, 1.8, 2.3) * (1 - ramp(s, 2.9, 3.3)) : 0, g2 = ramp(s, 3.2, 3.7) * (1 - ramp(s, 7, 7.8)); K.gaze(x, y, -2.68, 120, g1, GOLD); K.gaze(x, y, -0.46, 120 * (1 - d * 0.6), g2, GOLD); for (let n = 0; n < 3; n++) { const v = cl(d * 1.1 - 0.16 - n * 0.13), [a, b] = v > 0 ? P(v) : [200 + (n - 1) * 20, lerp(330, 284, ramp(s, 1, 3))]; man(a, b, 6); } sage(x, y, 9.5, now);
    },
    // 太阳月亮一遍遍过去，他一直坐在那里；地底下一圈圈越来越深，最里面是金光
    keep({ s, now, half }) {
      sky(); hills(150, L, R, 0.9); const q = (s * 0.5) % 1, sun = Math.floor(s * 0.5) % 2 === 0, a = Math.PI * (1 - q), v = Math.sin(q * Math.PI), x = 200 + Math.cos(a) * 180, y = 146 - Math.sin(a) * 104; if (v > 0.03 && s < 7.95) { if (sun) { haze(x, y, 44, 0.9 * v); ell(x, y, 13, 13); fill(`rgba(${WARM},${v})`); } else { haze(x, y, 32, 0.5 * v, LAMP); ell(x, y, 12, 12); fill(`rgba(226,232,246,${v})`); } } ground(150, 0.9, '#0f1730'); tree(300, 152, 0.62, now); house(108, 152, 0.8); mat(200, 152, 56); const k = ramp(s, 0.4, 6.8); for (let n = 0; n < 8; n++) { const u = cl(k * 9 - n); if (u <= 0) continue; ell(200, 176 + n * 8.6, (158 - n * 18) * lerp(0.7, 1, u), (21 - n * 1.7) * lerp(0.7, 1, u)); fill(`rgba(${lerp(40, 9, n / 7)},${lerp(38, 8, n / 7)},${lerp(84, 30, n / 7)},${0.9 * u})`); ink(DEEP, (0.85 - n * 0.06) * u, 1.4); } const c = ramp(k, 0.75, 1); haze(200, 236, 60, 0.95 * c); ell(200, 236, 6 * c, 6 * c); fill(`rgba(${WARM},${c})`); seg(200, 150, 200, lerp(150, 230, k), GOLD, 0.75, 1.6); sage(200, 136, 10, now);
    },
    // 小船停在海上：往下看，金光越沉越深；往前看，海一直到天边
    sea({ s, now, half }) {
      sky(); hills(116, L, 90, 0.5); const y0 = 128, q = g.createLinearGradient(0, y0, 0, 300); q.addColorStop(0, '#2b5a98'); q.addColorStop(0.5, '#152c58'); q.addColorStop(1, '#070c1e'); g.fillStyle = q; g.fillRect(L, y0, R - L, 600); seg(L, y0, R, y0, LAMP, 1, 1.5); for (let n = 0; n < 44; n++) { const y = y0 + 6 + (n % 11) * 14, x = L + ((n * 97) % (R - L)); seg(x, y, x + 26 + Math.sin(now + n) * 4, y, LAMP, 0.4 * (1 - (y - y0) / 180), 1); } const d = ramp(s, 0.6, 5), by = lerp(140, 262, d); for (let n = 0; n < 9; n++) { const v = n / 9; if (v < d) light(130 + Math.sin(v * 9) * 5, lerp(142, 262, v), 2.6, GOLD, 0.75); } haze(130, by, 54, 0.95); ell(130, by, 7, 7); fill(`rgb(${WARM})`); for (const [x, y, z, o] of [[60, 190, 1, 0], [214, 222, 1.1, 1], [276, 176, 0.8, 2]]) { const X = x + Math.sin(now * 0.4 + o) * 12; at(X, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-13, 0); g.quadraticCurveTo(0, -9, 12, 0); g.quadraticCurveTo(0, 9, -13, 0); g.lineTo(-21, -6); g.lineTo(-21, 6); g.closePath(); fill('#2b4c84'); ink(LAMP, 0.8, 1.2); }); }
      const f = ramp(s, 4, 7.4); for (let n = 0; n < 14; n++) { const u = n / 14; if (u < f) { const w = lerp(12, 2.4, u); seg(lerp(170, 372, u) - w, 127 - u * 2, lerp(170, 372, u) + w, 127 - u * 2, GOLD, 0.95, 2.6); } } haze(376, 120, 60 * f, 0.9 * f); boat(130, 126 + Math.sin(now) * 1.2, 0.95, Math.sin(now * 0.8) * 0.03); sage(130, 108 + Math.sin(now) * 1.2, 9.5, now);
    },
    // 傍晚：鸟回到树上，叶子落到树根，马往回走，小河流进大水，人和金光一起走回亮着灯的家
    home({ s, now, half }) {
      field(176, half); K.dawn(0.22); haze(84, 190, 150, 0.75); const k = ramp(s, 0.2, 7); house(72, 210, 1.35, 1); shade(206, 226, 46, 5); tree(206, 224, 1.05, now, { fall: 0.5 * ramp(s, 1, 6.4), leaf: '206,184,116' }); [[0, 176, 130], [0.6, 204, 118], [1.2, 230, 134], [1.7, 192, 142]].forEach(([o, X, Y], n) => { const u = ramp(s, o, 4.6 + o), x = lerp(430 + n * 34, X, u), y = lerp(46 + n * 20, Y, u) - Math.sin(u * Math.PI) * 12, f = Math.sin(now * 8 + n) * 7 * (u < 1 ? 1 : 0.1); g.beginPath(); g.moveTo(x - 15, y - f); g.quadraticCurveTo(x - 7, y - 6 - f * 0.4, x, y); g.quadraticCurveTo(x + 7, y - 6 - f * 0.4, x + 15, y - f); ink(LAMP, 1, 2.2); }); river([[430, 200], [370, 220], [320, 214], [250, 262], [170, 268]], 7, 26, now); ell(100, 288, 128, 24); fill('#28518c'); ink(LAMP, 0.95, 1.4); at(lerp(420, 282, k), 240, 0, () => { g.scale(-1, 1); horse(0, 0, 0.86, k * 25.13, 1, ['#5a3f3a', CLAY, '90,63,58']); }); [[0, 0], [22, 5], [42, -3]].forEach(([dx, dy], n) => man(lerp(330, 142, k) + dx, 238 + dy - Math.abs(Math.sin(now * 3 + n)) * 2 * (k < 1 ? 1 : 0), 6)); sage(lerp(304, 118, k), 236, 9.5, now);
    },
    // 大河弯弯地流进大海，船都顺着水走，两岸灯火亮着，前面是升起来的太阳
    flow({ s, now, half }) {
      sky(); K.dawn(0.75 * ramp(s, 0.5, 6)); const y0 = 138; hills(y0, L, 70, 0.9); hills(y0, 330, R, 0.9); const up = ramp(s, 1, 6.4), sy = lerp(158, 112, up); haze(200, sy, 100, 0.95 * up); ell(200, sy, 20, 20); fill(`rgb(${WARM})`); g.fillStyle = '#1f3f74'; g.fillRect(L, y0, R - L, 26); seg(L, y0, R, y0, LAMP, 1, 1.4); for (let n = 0; n < 8; n++) seg(200 - 22 + n * 2, y0 + 4 + n * 3, 200 + 22 - n * 2, y0 + 4 + n * 3, WARM, 0.8 * up, 1.4); const c = (y) => 200 + Math.sin((y - 164) * 0.035) * 26, w = (y) => 34 + (y - 160) * 0.62; g.fillStyle = '#121c38'; g.fillRect(L, 163, R - L, 600); seg(L, 163, R, 163, PALE, 0.7, 1.2); K.stream((y) => c(y) - w(y), (y) => c(y) + w(y), 163, 340, now); seg(c(163) - w(163) + 1, 163, c(163) + w(163) - 1, 163, '40,81,140', 1, 3); for (const [x, y, z] of [[60, 196, 0.7], [104, 184, 0.55], [318, 188, 0.6], [360, 208, 0.8], [36, 244, 1.05], [370, 262, 1.1], [-90, 220, 1], [500, 226, 1]]) house(x, y, z, 1); for (let n = 0; n < 8; n++) { sprout(20 + n * 9, 272 + (n % 2) * 7, 17, 1); }
      [[0, 0], [0.2, 0.5], [0.42, -0.4], [0.64, 0.35], [0.86, -0.1]].forEach(([o, e], n) => { const u = cl(o + s * 0.052), y = lerp(284, 172, u), z = lerp(1.15, 0.32, u), x = c(y) + e * w(y) * 0.8; boat(x, y, z, Math.sin(now + n) * 0.03); if (n === 1) sage(x, y - 17 * z, 9.5 * z + 1, now); else for (const d of [-9, 9]) man(x + d * z, y - 14 * z, 5.6 * z + 0.6); });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
