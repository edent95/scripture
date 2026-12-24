// 《罗马书》第 15 章的画面：坚强的多担一点；各族一同欢乐；从耶路撒冷绕到以利哩古；先送捐款去耶路撒冷，再经罗马往西班牙。
// 光色照第 9 章：保罗 橙，众人 蓝白，外族人 海绿 GENT，信了的 暖金，基督与上帝 金光。
// map(z)：地中海的图（海岸线按真实经纬度简化），P(经, 纬) 换成画面坐标；PLACES 是几处地点
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BRONZE, CLAY, DOTS, FAIR, INK, LEAF, PAUL, POTS, RED, TILE, WARM, romanProps, scatter } from './romans-9.js';
import { GENT, oliveProps } from './romans-11.js';
import { romeProps } from './romans-13.js';

export const BEATS = [
  { at: '应该担当不坚强的人的软弱', set: 'carry', dur: 7.5, p: {} },
  { at: '辱骂你的人的辱骂', set: 'cover', dur: 7.5, p: {} },
  { at: '从前所写的一切', set: 'books', dur: 7.5, p: {} },
  { at: '好让你们同心同声', set: 'accord', dur: 7.5, p: {} },
  { at: '所以你们要彼此接纳', set: 'welcome', dur: 7.5, p: {} },
  { at: '证实给列祖的应许', set: 'promise', dur: 8, p: {} },
  { at: '外族人哪，你们要和他的子民', set: 'sing', dur: 8.5, p: {} },
  { at: '将来有耶西的根', set: 'root', dur: 7.5, p: {} },
  { at: '满有盼望', set: 'brim', dur: 7.5, p: {} },
  { at: '写得比较大胆', set: 'remind', dur: 7, p: {} },
  { at: '像祭司', set: 'priest', dur: 7.5, p: {} },
  { at: '除了基督借着我做成的事', set: 'channel', dur: 8, p: {} },
  { at: '绕到以利哩古', set: 'arc', dur: 9, p: {} },
  { at: '免得在别人的根基上建造', set: 'base', dur: 8, p: {} },
  { at: '我多次被拦阻', set: 'blocked', dur: 8, p: {} },
  { at: '由你们送我上路往那里去', set: 'spain', dur: 8.5, p: {} },
  { at: '乐意凑出一些捐款', set: 'gift', dur: 8, p: {} },
  { at: '其实也是欠了他们的债', set: 'share', dur: 8, p: {} },
  { at: '把这笔成果稳妥地交给他们', set: 'route', dur: 10, p: {} },
  { at: '为我向上帝祷告', set: 'pray', dur: 8, p: {} },
  { at: '和你们一同得到安息', set: 'rest', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const FAR = scatter(18, L, R, 234, 262, 107, 30).filter(([x]) => x < -10 || x > 410);

/** 经纬度 → 画面 */
export const P = (lon, lat) => [84 + lon * 7.9, 34 + (47 - lat) * 11.6];
export const PLACES = { jerusalem: P(35.2, 31.8), antioch: P(36.1, 36.2), ephesus: P(27.4, 38), philippi: P(24.3, 41.1), corinth: P(22.9, 37.9), illyricum: P(19.2, 42), rome: P(12.5, 41.9), spain: P(-1.5, 39.8) };
const NORTH = [[-9, 43.5], [-9.3, 38.6], [-8.9, 37], [-6.4, 36.6], [-5.4, 36.1], [-2, 36.8], [0, 38.7], [-0.2, 39.8], [3, 41.9], [3.2, 43.2], [6, 43.1], [8.6, 44.3], [10.3, 43.4], [12.3, 41.7], [14.3, 40.7], [15.7, 39.9], [15.8, 38], [17.1, 39], [16.6, 40.2], [18.4, 39.9], [16, 41.8], [13.6, 43.6], [12.4, 45.3], [13.9, 45], [16, 43.5], [19.4, 41.8], [20, 39.6], [21.4, 38.3], [22.8, 38.1], [21.5, 37], [23, 36.5], [24, 37.8], [22.9, 39.4], [22.9, 40.5], [24, 40.3], [26, 40.8], [26.2, 39.8], [26.8, 38.4], [27.4, 37], [30.6, 36.4], [32.6, 36.1], [34.5, 36.6], [36, 36.7], [35.8, 34.5], [34.9, 32.4], [34.2, 31.3]];
const SOUTH = [[31, 31.4], [29, 30.9], [25, 31.6], [20.5, 32.6], [20, 30.8], [18, 30.4], [15.4, 32.2], [11.2, 33.2], [10.2, 34.4], [11, 37], [8, 36.9], [3, 36.8], [-1, 35.6], [-5.4, 35.8], [-6.2, 35], [-9.4, 32]];
const ISLES = [[[12.6, 38], [15.5, 38.2], [15.1, 36.8]], [[8.3, 41], [9.6, 41], [9.4, 39.1], [8.5, 39]], [[8.7, 42.6], [9.4, 42.9], [9.3, 41.5]], [[23.6, 35.5], [26.2, 35.2], [25, 34.9]], [[32.4, 35], [34.4, 35.6], [33.4, 34.6]], [[28, 36.4], [28.2, 36], [27.8, 36]]];

export const mapProps = (K) => {
  const { g, poly, ink, ell, fill, haze, light, fade } = K;
  const map = (now, a = 1) => fade(a, () => { g.fillStyle = '#1b2747'; g.fillRect(L, -400, R - L, 1000); const sea = [...NORTH, ...SOUTH].map(([x, y]) => P(x, y)); const X0 = sea[0], X1 = sea[sea.length - 1]; poly([[L, -400], [X0[0] - 20, -400], X0, ...sea.slice(1), X1, [X1[0] - 30, 700], [L, 700]], '#0c142b', PALE, 0.9, 1.4); poly([[27.5, 42], [28, 43.4], [31, 46.4], [36, 45.4], [41.5, 42.4], [36, 41.6], [31, 41.2]].map(([x, y]) => P(x, y)), '#0c142b', PALE, 0.7, 1.1); for (const I of ISLES) poly(I.map(([x, y]) => P(x, y)), '#1b2747', PALE, 0.9, 1.1); for (const [a1, b] of [[4, 39.8], [6, 37.8], [18, 36], [21, 34.2], [29, 33.6], [31.5, 34], [11, 39.6], [-12, 41], [-14, 36], [-20, 39], [-26, 35]]) { const [x, y] = P(a1, b); g.beginPath(); for (let m = -10; m <= 10; m += 2) { const v = y + Math.sin(m * 0.6 + now + a1) * 1.4; m === -10 ? g.moveTo(x + m, v) : g.lineTo(x + m, v); } ink(PALE, 0.35, 1); } for (const [a1, b, z] of [[0, 45, 1], [10, 46, 1.2], [22, 43.6, 1], [31, 39, 1], [34, 38, 0.9], [2, 33.6, 1], [44, 38, 1], [50, 34, 1.2], [-4, 41.6, 0.9]]) { const [x, y] = P(a1, b); for (const e of [0, 12]) { g.beginPath(); g.moveTo(x + (e - 8) * z, y); g.lineTo(x + e * z, y - (9 - e * 0.25) * z); g.lineTo(x + (e + 8) * z, y); ink(PALE, 0.32, 1.1); } } });
  /** 一处地点：小城墙加一盏灯，q 亮了多少 */
  const town = ([x, y], q, c = WARM, z = 1) => { haze(x, y, 30 * z, 0.75 * q); for (const [a, w, h] of [[-9, 6, 8], [3, 6, 7], [-4, 8, 12]]) poly([[a, 4], [a, 4 - h], [a + w, 4 - h], [a + w, 4]].map(([p, r]) => [x + p * z, y + r * z]), q > 0.4 ? '#5a4a3a' : '#33416b', q > 0.4 ? FAIR : PALE, 1, 1.1); if (q > 0) light(x, y, 2.6 * z, c, q); };
  /** 沿一串点走：t 0..1 → 位置 */
  const along = (pts, t) => { const S = pts.slice(1).map((p, n) => Math.hypot(p[0] - pts[n][0], p[1] - pts[n][1])), T = S.reduce((a, b) => a + b, 0); let d = cl(t) * T; for (let n = 0; n < S.length; n++) { if (d <= S[n] || n === S.length - 1) { const u = Math.min(1, d / S[n]); return [lerp(pts[n][0], pts[n + 1][0], u), lerp(pts[n][1], pts[n + 1][1], u)]; } d -= S[n]; } return pts[0]; };
  const trail = (pts, k, c = PAUL, a = 0.95) => { const T = pts.slice(1).reduce((m, p, n) => m + Math.hypot(p[0] - pts[n][0], p[1] - pts[n][1]), 0), N = Math.round(T / 6.5); for (let m = 0; m <= N * k; m++) { const [x, y] = along(pts, m / N); ell(x, y, 1.6, 1.6); fill(`rgba(${c},${a})`); } };
  return { map, town, along, trail };
};

const sets = (K0) => {
  const K1 = romanProps(K0), K = { ...K1, ...oliveProps(K1), ...romeProps(K1), ...mapProps(K1) }, { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, water, dawn, haze, ground, scene, fade, poly, box, bowl, lamp, table, rays, flow, house, tileHouse, walk, turned, round, crowd, bundle, sack, scroll, temple, me, tent, city, map, town, along, trail, voyage, rome } = K;
  const far = (now, a = 0.5) => crowd(FAR, now, { a, r: 4.2 });
  const turn = (x, y, q, r = 6.6, c = LAMP, to = WARM) => { if (q > 0) haze(x, y, r * 5.5, 0.8 * q); light(x, y, r, c, 1 - q); light(x, y, r * 1.08, to, q); };
  const print = (x0, y0, x1, y1, k, c = LAMP, a = 0.6) => { const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 12)); for (let m = 0; m < n * k; m++) { ell(lerp(x0, x1, m / n), lerp(y0, y1, m / n) + (m % 2) * 4, 2.3, 1.2); fill(`rgba(${c},${a})`); } };
  const night = (H) => { g.fillStyle = '#17172a'; g.fillRect(L, -400, R - L, H + 400); ground(H, 0.5); };
  return {
    carry({ s, now }) {
      const k = cl(s / 6.8), G = (x) => 232 - Math.max(0, x - 40) * 0.3 - Math.sin(x * 0.02) * 4; sky(1); hills(170, L, R, 0.6); const p = []; for (let x = L; x <= R; x += 14) p.push([x, G(Math.min(x, 460))]); poly([...p, [R, 500], [L, 500]], '#182342', PALE, 0.8, 1.4); const x = lerp(30, 300, k), t = ramp(s, 1.2, 2.6), wx = x - 34; // 上坡路上，走得动的把同伴的大包袱接过来，扛在自己这边
      for (let m = 0; m < 22; m++) { const u = lerp(-40, x, m / 22); ell(u, G(u) + 6, 2.2, 1.2); fill(`rgba(${LAMP},0.55)`); } const bx = lerp(wx - 10, x + 24, t), by = lerp(G(wx) - 2, G(x + 24) - 2, t) - Math.sin(Math.PI * t) * 30; sack(bx, by, 1.5); light(wx, G(wx) - 12 - walk(now, k < 1), lerp(5, 7, t), LAMP, lerp(0.45, 1, t)); haze(wx, G(wx) - 12, 36, 0.6 * t); haze(x, G(x) - 14, 50, 0.7); light(x, G(x) - 14 - walk(now + 1, k < 1), 9, WARM, 1); sack(x + 50, G(x + 50) - 2, 0.9); tileHouse(356, G(356) + 2, 50, 38, 0.8); 
    },
    cover({ s, now }) {
      const H = 218, k = ramp(s, 1.4, 3.2); scene(H, 0.8, 0.5); [[36, 236], [62, 224], [84, 244], [58, 250]].forEach(([x, y]) => light(x, y, 6.4, LAMP, 1)); haze(330, 200, 120, 0.7, RED); for (const [x, y] of [[318, 222], [344, 236], [366, 220]]) light(x, y, 7, RED, 1); const gx = lerp(150, 170, k), gy = lerp(120, 196, k); haze(gx, gy, 110, 0.6 + 0.35 * k); light(gx, gy, 14, GOLD, 1); // 那边的辱骂像飞来的碎石；金光站到中间，石头都落在他身上，到不了后面的人
      for (let n = 0; n < 11; n++) { const t = (((now * 0.38 + DOTS[n][0]) % 1) + 1) % 1, end = lerp(60, gx + 14, k), x = lerp(310, end, t), y = lerp(214, lerp(232, gy, k), t) - Math.sin(Math.PI * t) * (20 + DOTS[n][1] * 44); poly([[-6, 1], [-4, -4], [2, -5], [7, 0], [1, 5]].map(([a, b]) => [x + a, y + b]), '#6a4a4c', '240,160,140', Math.min(1, (1 - t) * 5) * Math.min(1, s), 1.2); } for (let n = 0; n < 9 * k; n++) { const x = 168 + DOTS[n + 20][0] * 44, y = 232 + DOTS[n + 20][1] * 12; poly([[-6, 1], [-4, -4], [2, -5], [7, 0], [1, 5]].map(([a, b]) => [x + a, y + b]), '#4a3a44', '200,140,130', ramp(s, 2.4 + n * 0.4, 3 + n * 0.4), 1); } for (const [x, y] of [[36, 236], [62, 224], [84, 244]]) haze(x, y, 36, 0.6 * ramp(s, 3.4, 5.4)); far(now);
    },
    books({ s, now }) {
      const H = 224, k = ramp(s, 0.6, 3), q = ramp(s, 2.8, 6); night(H); haze(196, 120, 210, 0.35 + 0.55 * k); K.basket(82, 214, 34); for (let n = 0; n < 5; n++) at(58 + n * 12, 184 - (n % 2) * 6, (n - 2) * 0.1, () => { box(-5, -26, 10, 40, '#c8b48c', CLAY, 1, 1.1); ell(0, -26, 5, 2); fill('#8a6a4a'); ink(CLAY, 1, 1); }); scroll(216, 118, 150, 78, 0.12 + 0.88 * k, 1); flow((t) => [lerp(216, 264, t) + Math.sin(t * 7) * 10, lerp(160, 226, t)], now, { k: q, n: 13, sp: 0.24 }); // 很久以前写下的书卷摊开，光落到坐在低处的人身上，他慢慢亮起来
      const y = lerp(238, 214, q); haze(270, y, 60, 0.85 * q); light(270, y, lerp(5, 9, q), LAMP, lerp(0.4, 1, q)); [[232, 236], [316, 234], [344, 226]].forEach(([x, yy], n) => turn(x, yy, ramp(s, 4 + n * 0.5, 5.6 + n * 0.5), 6.4));
    },
    accord({ s, now }) {
      const H = 210, k = ramp(s, 0.6, 5.4); scene(H, 1, 0.5); haze(200, 20, 200, 0.95 * k); light(200, 26, 12, GOLD, k); [[40, 236], [88, 222], [132, 242], [176, 226], [224, 226], [268, 242], [312, 222], [360, 236]].forEach(([x, y], n) => { const q = ramp(s, 0.2 + n * 0.3, 2 + n * 0.3); flow((t) => { const u = ease(cl(t * 1.7)); return [lerp(x, 200, u) + Math.sin(t * 8 + n * 2) * 16 * (1 - u) * (1 - 0.7 * k), lerp(y - 10, 34, t)]; }, now, { k: q, n: 12, sp: 0.17, ph: n * 0.13, c: n % 2 ? GENT : LAMP, a: 0.95 }); turn(x, y, ramp(s, 3.6, 6), 7, n % 2 ? GENT : LAMP); }); far(now); // 一道一道原来各走各的，到上头合成一股
    },
    welcome({ s, now }) {
      const H = 220, k = ramp(s, 0.6, 3.2), q = ramp(s, 3, 5.6); night(H); box(L, 196, 76 - L, 24, '#22305a', PALE, 0.8, 1.2); box(324, 196, R - 324, 24, '#22305a', PALE, 0.8, 1.2); K.room(200, H, 250, 150, { now, lit: 0.5 + 0.5 * q }); K.door(70, H, 40, 86, { open: k, glow: k }); K.door(330, H, 40, 86, { open: k, glow: k }); table(200, H - 24, 110, 24); lamp(200, H - 27, 0.9, now, 1); round(172, H - 27, 1); round(228, H - 27, 1); haze(200, 150, 130, 0.9 * q); light(200, 142, 11, GOLD, 0.35 + 0.65 * k); // 两边的门都开着：一头进来犹太人，一头进来外族人；金光早就在里头等着
      [[0, 0], [22, 8], [46, 0]].forEach(([d, e], n) => { const a = ramp(s, 1.8 + n * 0.4, 4.4 + n * 0.4); light(lerp(-10 - d, 168 - d * 0.9, a), 230 + e - walk(now + n, a < 1), 7, LAMP, 1); light(lerp(410 + d, 232 + d * 0.9, a), 230 + e - walk(now + n + 1, a < 1), 7, GENT, 1); }); haze(200, 226, 90, 0.7 * ramp(s, 5, 7));
    },
    promise({ s, now }) {
      const H = 206, k = ramp(s, 0.6, 3), q = ramp(s, 3.4, 7); scene(H, 1, 0.6); for (let n = 0; n < 40; n++) { const [u, v, z] = DOTS[n], x = lerp(-40, 200, u), y = 14 + v * 92; ell(x, y, 1.3 + z * 1.4, 1.3 + z * 1.4); fill(`rgba(255,240,206,${0.35 + 0.65 * ramp(k, u * 0.6, u * 0.6 + 0.4)})`); } tent(70, H + 6, 100, 58, 0.4 + 0.6 * k, 1); [[24, 232], [54, 240], [112, 236]].forEach(([x, y]) => turn(x, y, k, 6.8)); haze(130, 196, 70, 0.9 * (1 - 0.3 * q)); const gx = lerp(130, 214, q); haze(gx, 206, 90, 0.9); light(gx, 208, 12, GOLD, 1); for (let n = 0; n < 5; n++) { const x = 256 + n * 46, y = 206 + (n % 2) * 6; if (n % 2) tileHouse(x, H, 42, 34, ramp(q, n * 0.14, n * 0.14 + 0.3)); else house(x, H, 42, 40, ramp(q, n * 0.14, n * 0.14 + 0.3)); turn(x, y + 28, ramp(q, n * 0.14 + 0.1, n * 0.14 + 0.4), 6.6, GENT); } print(140, 246, gx, 246, q, '255,226,158'); far(now); // 先到列祖的帐棚，星星一样多的应许一颗颗兑现；再走向外族人的城
    },
    sing({ s, now }) {
      const H = 200; scene(H, 1, 0.3); const T = (n) => ramp(s, 0.3 + n * 0.9, 1.7 + n * 0.9); haze(200, 60, 230, 0.8 * ramp(s, 4, 7.6)); tileHouse(-60, H, 80, 56, T(3)); tent(46, H + 4, 72, 46, T(0), 1); house(118, H, 40, 34, T(1)); house(158, H, 44, 46, T(1)); K.palm?.(184, H, 62); temple(236, H, 80, 66); K.arch(332, H, 70, 78, {}); for (const [x, y, c, n] of [[20, 224, LAMP, 0], [46, 236, LAMP, 0], [72, 224, LAMP, 0], [122, 226, GENT, 1], [146, 238, GENT, 1], [168, 224, GENT, 1], [212, 226, '190,170,240', 2], [238, 238, '190,170,240', 2], [260, 226, '190,170,240', 2], [306, 226, '240,180,150', 3], [332, 238, '240,180,150', 3], [358, 224, '240,180,150', 3]]) { const q = T(n); haze(x, y, 36, 0.7 * q); light(x, y - Math.abs(Math.sin(now * 3 + x)) * 9 * q, 6.8, c, 0.4 + 0.6 * q); flow((t) => [lerp(x, 200, t * 0.6), lerp(y - 14, -10, t)], now, { k: q, n: 7, sp: 0.16, c, ph: x * 0.013 }); } far(now); // 帐棚边的、尼罗河边的、希腊的、罗马的，一处接一处唱起来
    },
    root({ s, now }) {
      const H = 212, k = ramp(s, 0.6, 5); scene(H, 1, 0.5); haze(200, 150, 60 + 120 * k, 0.9 * k); poly([[168, H + 8], [176, 176], [182, 168], [220, 170], [226, 178], [234, H + 8]], '#4a3428', CLAY, 1, 1.8); ell(201, 171, 22, 6); fill('#a07a52'); ink(CLAY, 1, 1.2); ell(201, 171, 12, 3); ink(CLAY, 0.8, 1); poly([[150, H + 12], [160, H + 2], [176, H - 8], [226, H - 8], [244, H + 1], [258, H + 12], [236, H + 9], [216, H + 14], [196, H + 9], [172, H + 14]], '#4a3428', CLAY, 1, 1.5); box(178, H - 14, 46, 8, '#4a3428', null); const top = lerp(196, 64, k); g.beginPath(); g.moveTo(230, H - 6); g.quadraticCurveTo(252, lerp(200, 130, k), 238, top); ink('160,210,130', 1, 3.6); for (let n = 0; n < 13; n++) { const t = n / 12; if (t > k) break; const u = 1 - t / 1, q = ramp(k, t, t + 0.12), y = lerp(H - 14, 68, t), x = 231 + Math.sin(Math.PI * t) * 14 + t * 7; K.leaf(x, y, n % 2 ? -0.4 : Math.PI + 0.4, 2 * q, LEAF); } haze(238, top, 40, 0.9 * k); light(238, top - 8, 8, GOLD, k); // 砍剩的老树桩旁边发出一根新枝，越长越高；外族人从远处聚过来
      [[40, 236], [80, 246], [120, 234], [160, 248], [266, 246], [304, 234], [340, 246], [372, 232]].forEach(([x, y], n) => { const X = lerp(x < 200 ? x - 170 : x + 170, x, ramp(s, 1.6 + (n % 4) * 0.4, 5 + (n % 4) * 0.4)); light(X, y, 6.8, GENT, 1); haze(X, y, 32, 0.6 * k); }); far(now, 0.35);
    },
    brim({ s, now }) {
      const H = 222, k = ramp(s, 0.2, 2.8), q = ramp(s, 2.6, 5); night(H); haze(200, 110, 210, 0.4 + 0.55 * k); box(150, 186, 100, 40, '#2b3658', PALE, 1, 1.4); box(142, 178, 116, 9, '#33447a', PALE, 1, 1.2); flow((t) => [200, lerp(-40, 92, t)], now, { k: 1, n: 14, sp: 0.4, r: 2.6 }); turned(200, 177, 88, POTS.jar, { full: k, glow: k }); // 光从上头倒进罐里，满了，还往外流，流到四周的小碗里
      if (q > 0) for (const [e, tx, ty] of [[-1, 92, 220], [1, 308, 220], [-1, 44, 236], [1, 356, 236]]) flow((t) => [lerp(200 + e * 16, tx, t), lerp(94, ty, t * t)], now, { k: q, n: 12, sp: 0.34, ph: tx * 0.01 }); for (const [x, y] of [[92, 232], [308, 232], [44, 250], [356, 250]]) { const f = ramp(s, 3.8, 6.6); haze(x, y - 8, 46, 0.8 * f); bowl(x, y, 20, '255,220,140', f); } [[124, 242], [276, 242]].forEach(([x, y]) => turn(x, y, ramp(s, 4, 6), 7));
    },
    remind({ s, now }) {
      K.desk(now, s, { write: 0.5, ink0: 0.35, dur: 6.4 }); const x = 84 + Math.sin(s * 1.3) * 26; me(x, 206 - walk(now, true), 11, now); // 他走来走去地口述，写的人一行接一行
    },
    priest({ s, now }) {
      const H = 214, k = ramp(s, 0.8, 5.2), q = ramp(s, 4.6, 6.8); scene(H, 1, 0.5); for (const x of [250, 372]) K.column(x, H, 18, 128); box(236, 78, 168, 13, '#33447a', PALE, 1, 1.4); haze(312, 150, 130, 0.95 * (0.5 + 0.5 * q)); K.altar(312, H, 66, 44, now, 0.6); light(312, 126, 11, GOLD, 0.5 + 0.5 * q); // 他不带牛羊，带来的是一群外族人；越走近，越变成金色
      const X = (d) => lerp(-60, 214, k) - d; print(-60, 246, X(0), 246, 1); [[34, 0], [58, 10], [82, -2], [106, 9], [130, 0]].forEach(([d, e], n) => turn(X(d), 230 + e - walk(now + n, k < 1), ramp(s, 3 + n * 0.4, 4.8 + n * 0.4), 7, GENT)); me(X(0), 226 - walk(now, k < 1), 9.5, now); far(now);
    },
    channel({ s, now }) {
      const H = 206, k = ramp(s, 0.6, 4), q = ramp(s, 3.6, 7.2); scene(H, 1, 0.4); poly([[L, H], [L, 70], [-60, 52], [16, 78], [54, 132], [84, H]], '#182342', PALE, 0.8, 1.4); haze(0, 66, 90, 0.95); light(6, 72, 11, GOLD, 1); K.aqueduct(50, 270, H, 74); const W = (t) => [lerp(20, 274, t), t < 0.12 ? lerp(86, 126, t / 0.12) : 126]; const N = 46; for (let n = 0; n < N * k; n++) { const [x, y] = W(n / N); ell(x + ((now * 26) % 5.5), y, 3, 1.8); fill('rgba(255,226,158,0.95)'); } if (k > 0.96) flow((t) => [274 + t * 10, lerp(128, 222, t * t)], now, { k: q > 0 ? 1 : 0.4, n: 14, sp: 0.6, r: 2.6 }); // 他说自己只是一条水道：水从上头来，经过他，流到干地里
      haze(330, 220, 100, 0.8 * q); for (let n = 0; n < 16; n++) { const x = 290 + n * 8.6, f = ramp(q, n * 0.045, n * 0.045 + 0.3); K.wheat(x, 240 + (n % 3) * 4, 14 + 32 * f, now, 0.4 + 0.6 * f); } me(160, 232, 9, now); [[96, 240], [214, 240], [250, 248]].forEach(([x, y]) => light(x, y, 6.2, GENT, 0.9)); far(now, 0.3);
    },
    arc({ s, now }) {
      map(now); const A = PLACES, pts = [A.jerusalem, P(35.7, 34), A.antioch, P(32.5, 37.9), P(29.5, 38.6), A.ephesus, P(26.3, 39.6), A.philippi, P(22.4, 40.6), P(20.6, 41.2), A.illyricum], k = cl(s / 7.6); trail(pts, k); [A.jerusalem, A.antioch, P(32.5, 37.9), A.ephesus, A.philippi, A.corinth, A.illyricum].forEach((p, n) => town(p, ramp(k, [0, 0.2, 0.36, 0.5, 0.68, 0.74, 0.96][n], [0.04, 0.26, 0.42, 0.56, 0.74, 0.82, 1][n]), n ? WARM : GOLD)); town(A.rome, 0.05); const [x, y] = along(pts, k); me(x, y, 7.5, now); // 从耶路撒冷起，绕了一大圈，直到以利哩古；走过的地方都有了灯
    },
    base({ s, now }) {
      const H = 212, k = ramp(s, 0.4, 3.4), q = ramp(s, 3.4, 7); scene(H, 1, 0.5); haze(56, 180, 90, 0.7); for (let n = 0; n < 3; n++) box(10 + n * 32, 196, 30, 16, '#33416b', LAMP, 1, 1.4); tileHouse(56, 197, 88, 62, 1); const x = lerp(96, 236, k); print(84, 242, x, 242, k, PAUL); // 别人打好根基的地方，他走过去不停；走到还没有灯的地方，才放下第一块石头
      for (let n = 0; n < 4; n++) { const f = ramp(s, 3.4 + n * 0.6, 4.2 + n * 0.6); fade(f, () => box(256 + n * 32, lerp(150, 212, f) - 12, 31, 17, '#33416b', FAIR, 1, 1.6)); if (n < 3) { const f2 = ramp(s, 5.6 + n * 0.4, 6.4 + n * 0.4); fade(f2, () => box(272 + n * 32, lerp(140, 200, f2) - 17, 31, 17, '#33416b', FAIR, 1, 1.6)); } } poly([[250, 214], [390, 214], [384, 222], [256, 222]], '#0a0f20', CLAY, 0.8, 1.1); haze(318, 200, 130, 0.9 * q); [[270, 240], [300, 230], [330, 244], [362, 232], [390, 246]].forEach(([a, b], n) => { const f = ramp(s, 4.8 + n * 0.35, 6 + n * 0.35); turn(a, b, f, 6.8, '90,130,120'); }); me(x, 228 - walk(now, k > 0 && k < 1), 9.5, now); tileHouse(460, H, 64, 46, q); far(now, 0.35);
    },
    blocked({ s, now }) {
      const H = 200; sky(1); hills(H - 8, L, R, 0.5); ground(H, 0.4); haze(330, 150, 110, 0.6); rome(346, H - 8, 0.36, 0.8); K.road((t) => [lerp(-120, 330, t), 236 - t * 34], (t) => lerp(17, 7, t), { n: 30 }); const q = ramp(s, 6, 7.4), go = (a, b, e) => ramp(s, a, a + 0.9) * e * (1 - (b ? ramp(s, a + 1.1, a + 1.9) : 0)); // 三回想去罗马，三回都被挡回来：一回大水，一回塌下来的石头，一回别处急着叫他
      const E = [ramp(s, 0.7, 1.2) * (1 - ramp(s, 1.8, 2.3)), ramp(s, 2.7, 3.2) * (1 - ramp(s, 3.8, 4.3)), ramp(s, 4.7, 5.2) * (1 - ramp(s, 5.6, 6.2))]; { const w = 9 + 9 * E[0]; g.beginPath(); g.moveTo(174 - w * 0.6, 200); g.bezierCurveTo(158 - w, 218, 190 - w * 2, 232, 168 - w * 4, 330); g.lineTo(196 + w * 4, 330); g.bezierCurveTo(212 + w * 2, 236, 176 + w, 220, 184 + w * 0.6, 200); g.closePath(); fill('#1f3f78'); ink(LAMP, 0.8, 1.2); for (let n = 0; n < 9; n++) { const y = 208 + n * 8, x = 180 + Math.sin(n * 0.9) * 3, wd = 9 + n * 1.6 + 9 * E[0], d = (now * 14 + n * 5) % 8; g.beginPath(); g.moveTo(x - wd, y + d * 0.5); g.quadraticCurveTo(x, y + 4 + d * 0.5, x + wd, y + d * 0.5); ink(LAMP, 0.55, 1.2); } } for (const [x, y] of [[156, 229], [172, 226], [188, 225], [204, 222]]) fade(1 - E[0], () => { ell(x, y, 7, 3.4); fill('#4a5688'); ink(LAMP, 0.9, 1.1); }); fade(E[1], () => { for (const [x, y, z] of [[190, 222, 1.1], [214, 212, 0.9], [204, 238, 0.8], [226, 228, 1]]) poly([[-16, 8], [-14, -6], [-2, -12], [12, -8], [16, 4], [6, 11]].map(([a, b]) => [x + a * z, y + b * z - (1 - E[1]) * 30]), '#3a4774', LAMP, 1, 1.4); }); fade(E[2], () => { haze(60, 170, 70, 0.8, GENT); flow((t) => [lerp(70, 214, t), lerp(176, 212, t)], now, { k: 1, n: 10, sp: 0.5, c: GENT }); }); [[40, 180], [62, 172], [82, 182]].forEach(([x, y]) => light(x, y, 5.6, GENT, 0.4 + 0.6 * E[2])); const d = go(0, 1, 110) + go(2, 1, 150) + go(4, 1, 190) + q * 206, x = 40 + d; print(30, 246, 230, 218, 1, PAUL, 0.35); me(x, 232 - d * 0.075 - walk(now, true), 9.5 - d * 0.012, now);
    },
    spain({ s, now }) {
      map(now); const A = PLACES, r1 = [A.corinth, P(20.4, 37.4), P(16.6, 37.4), P(13.4, 39.4), A.rome], r2 = [A.rome, P(9, 41.3), P(4, 40.8), A.spain], a = ramp(s, 0.3, 3.4), b = ramp(s, 4.2, 7.6); trail(r1, a, PAUL, 0.75); trail(r2, b); town(A.corinth, 0.8); town(A.rome, 0.2 + 0.8 * ramp(s, 3, 4), WARM, 1.25); town(A.spain, b > 0.9 ? 1 : 0, GOLD, 1.1); town(A.jerusalem, 0.4); const [x, y] = b > 0 ? along(r2, b) : along(r1, a); if (s > 3.2) [[-10, 10], [2, 14], [12, 8]].forEach(([e, f]) => light(A.rome[0] + e, A.rome[1] + f, 3.4, LAMP, 1)); haze(A.spain[0] - 60, A.spain[1], 110, 0.5 * b, '244,170,100'); me(x, y - 2, 7, now); // 到罗马歇一歇，再由他们送他往西，去天边的西班牙
    },
    gift({ s, now }) {
      const H = 220, k = ramp(s, 0.2, 5.6); night(H); haze(200, 160, 170, 0.3 + 0.5 * k); box(150, 178, 100, 46, '#5a3d26', CLAY, 1, 1.8); for (const x of [164, 236]) box(x - 4, 178, 8, 46, '#8a6a3a', FAIR, 0.8, 1); at(258, 224, -1.2, () => { box(0, -8, 62, 8, '#6a4a30', CLAY, 1, 1.6); }); ell(200, 178, 46, 7); fill('#1a1016'); for (let n = 0; n < 26 * k; n++) K.coin(162 + DOTS[n][0] * 76, 177 - DOTS[n][1] * 12 * k, 6.4, { flip: 0.5 }); // 马其顿的、亚该亚的，一个人一枚两枚，凑成一箱
      [[34, 214], [62, 232], [92, 246], [366, 214], [338, 232], [308, 246]].forEach(([x, y], n) => { const q = ramp(s, 0.4 + n * 0.8, 1.7 + n * 0.8); light(x, y, 7.4, n % 2 ? GENT : LAMP, 1); haze(x, y, 34, 0.7 * q); if (q < 1) K.coin(lerp(x, 200, q), lerp(y - 14, 170, q) - Math.sin(Math.PI * q) * 54, 8, { flip: 0.3 + 0.3 * Math.sin(s * 8) }); }); me(200, 246, 8.6, now);
    },
    share({ s, now }) {
      const H = 206, a = ramp(s, 0.4, 2.8), b = ramp(s, 3.4, 6.6); scene(H, 1, 0.4); poly([[-150, H], [-110, 168], [-40, 150], [40, 146], [110, 164], [150, H]], '#182342', PALE, 0.7, 1.2); temple(48, 154, 84, 58); for (const [x, y, w, h] of [[-34, 178, 34, 28], [2, 184, 34, 26], [40, 182, 36, 28], [78, 184, 34, 24], [112, 194, 32, 24]]) house(x, y + 12, w, h, 0.8); haze(48, 100, 90, 0.95); for (const [x, w, h] of [[268, 48, 40], [318, 50, 50], [370, 48, 38], [430, 50, 42]]) tileHouse(x, H, w, h, a); for (let n = 0; n < 5; n++) flow((t) => [lerp(60, 270 + n * 26, t), lerp(100, 176, t) - Math.sin(Math.PI * t) * (54 - n * 9)], now, { k: a, n: 11, sp: 0.18, ph: n * 0.21, a: 1 - 0.45 * b }); [[270, 230], [310, 224], [350, 232]].forEach(([x, y]) => turn(x, y, a, 6.8, GENT)); // 光先从耶路撒冷流到外族人那里；现在粮食和衣物从外族人这边送回去
      [[0, 'sack'], [40, 'jar'], [78, 'basket']].forEach(([d, w], n) => { const x = lerp(282 + d, 74 + d, b), y = 246; if (b > 0) { light(x + 20, y - 12 - walk(now + n, b < 1), 6, GENT, 1); if (w === 'sack') sack(x, y, 0.8); else if (w === 'jar') K.jar(x, y, 30, 1); else { K.basket(x, y - 6, 15); round(x - 4, y - 10, 0.7); round(x + 5, y - 11, 0.7); } } }); [[20, 226], [44, 234]].forEach(([x, y]) => turn(x, y, ramp(s, 6, 7.4), 6.4)); far(now, 0.35);
    },
    route({ s, now }) {
      map(now); const A = PLACES, r1 = [A.corinth, A.philippi, P(26, 39.3), P(27, 36.8), P(31, 35.6), P(34.2, 33.2), A.jerusalem], r2 = [A.jerusalem, P(33, 33.4), P(26, 34.2), P(19, 36.2), P(16, 37.2), P(13.4, 39.6), A.rome], r3 = [A.rome, P(9, 41.3), P(4, 40.8), A.spain], T = [ramp(s, 0.2, 3), ramp(s, 3.8, 6.8), ramp(s, 7.4, 9.2)]; trail(r1, T[0], PAUL, 0.7); trail(r2, T[1], PAUL, 0.85); trail(r3, T[2], GOLD); town(A.corinth, 0.7); town(A.jerusalem, 0.3 + 0.7 * T[0], GOLD, 1.25); town(A.rome, 0.3 + 0.7 * T[1], WARM, 1.25); town(A.spain, T[2] > 0.9 ? 1 : 0.05, GOLD, 1.25); const [x, y] = T[2] > 0 ? along(r3, T[2]) : T[1] > 0 ? along(r2, T[1]) : along(r1, T[0]); if (T[1] <= 0) K.coin(x + 11, y + 5, 5.5, { flip: 0.4 }); else for (let n = 0; n < 3; n++) K.coin(A.jerusalem[0] + 14 + n * 7, A.jerusalem[1] + 8 + (n % 2) * 4, 4.6, { flip: 0.4 }); me(x, y - 2, 7, now); // 先把捐款送到耶路撒冷，再坐船到罗马，然后往西班牙
    },
    pray({ s, now }) {
      const H = 212, k = ramp(s, 0.6, 3.6), q = ramp(s, 3, 7); scene(H, 0.8, 0.4); K.arch(332, H, 86, 110, { inside: 'rgba(250,196,110,0.3)' }); for (let n = 0; n < 10; n++) { const [u, v] = DOTS[n]; haze(214 + u * 100 + Math.sin(now * 0.5 + n) * 8, 150 + v * 80, 36, 0.6 * (1 - 0.6 * k * (u < q ? 1 : 0.5)), '150,56,50'); } [[222, 244], [264, 200], [290, 246]].forEach(([x, y]) => light(x, y, 6.4, RED, 0.9)); const x = lerp(150, 330, q), y = 226; for (const [a, b, n] of [[20, 228, 0], [46, 242, 1], [72, 226, 2], [98, 244, 3], [-10, 240, 4]]) { turn(a, b, k, 7); flow((t) => [lerp(a, x, t), lerp(b - 8, y - 10, t) - Math.sin(Math.PI * t) * (70 + n * 12)], now, { k, n: 10, sp: 0.24, ph: n * 0.19 }); } haze(x, y, 80, 0.95 * k); me(x, y - walk(now, q > 0 && q < 1), 9.5, now); far(now, 0.35); // 他们在这头祷告，光一路送过去罩着他，从敌意中间走进城门
    },
    rest({ s, now }) {
      const H = 214, k = ramp(s, 0.3, 3.2), q = ramp(s, 3.2, 6.6); sky(1); rome(200, 168, 0.72, 0.8); ground(H - 24, 0.4); for (const x of [96, 304]) seg(x, 118, x, H + 10, CLAY, 1, 5); seg(84, 118, 316, 118, CLAY, 1, 5); for (let n = 0; n < 34; n++) K.leaf(90 + n * 6.7, 116 + (DOTS[n][0] - 0.3) * 16, 0.6 + DOTS[n][1] * 2, 1.5, LEAF); for (const x of [132, 188, 262]) K.grapes(x, 130, 0.95); table(200, H - 6, 130, 26); lamp(200, H - 9, 0.8, now, 1); round(166, H - 9, 1); round(230, H - 9, 1); haze(200, 180, 170, 0.45 + 0.5 * q); // 船到了，路走完了；葡萄架下，他和罗马的弟兄坐在一起，慢慢安静下来
      const x = lerp(-20, 122, k); print(-30, 246, x, 244, 1, PAUL); me(x, 226 - walk(now, k < 1), 9.5, now); [[160, 236], [206, 244], [250, 236], [288, 226]].forEach(([a, b], n) => turn(a, b - Math.abs(Math.sin(now * 3 + n)) * 3 * (1 - q), q, 7.2)); flow((t) => [200 + Math.sin(t * 6) * 60, lerp(20, 200, t)], now, { k: q, n: 14, sp: 0.1 });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
