// 《加拉太书》第 3 章的画面：谁迷惑了你们；亚伯拉罕信了；他替我们成了咒诅；立好的约；看管人把孩子送到门口；都成为一了。
// 光色照第 1 章：保罗 橙，众人 蓝白，基督与上帝给的 金；亚伯拉罕 金加圈（照创世记第 17 章），摩西 金加一根杖，看管人 陶土色 TUTOR，孩子 一点小的蓝白。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { carve } from './1corinthians-1.js';
import { BRONZE, CLAY, FAIR, PAUL, RED, SAND, WARM, galProps, scatter } from './legacy/galatians-1.js';
import { JEW } from './legacy/galatians-2.js';
import { abraham } from './legacy/genesis-17.js';
import { sinaiProps } from './legacy/exodus-19.js';

export const TUTOR = '214,156,112';
export const BEATS = [
  { at: '谁迷惑了你们', set: 'fog', dur: 7.5, p: {} },
  { at: '还是靠听了就信', set: 'hear', dur: 8, p: {} },
  { at: '倒要靠着肉体', set: 'finish', dur: 8, p: {} },
  { at: '行大能之事', set: 'power', dur: 7.5, p: {} },
  { at: '这就给他算为义', set: 'stars', dur: 8, p: {} },
  { at: '才是亚伯拉罕的子孙', set: 'sons', dur: 7.5, p: {} },
  { at: '万国都要因你得福', set: 'nations', dur: 8, p: {} },
  { at: '凡不持守律法书上', set: 'lamps', dur: 8, p: {} },
  { at: '义人要凭着信而活', set: 'feed', dur: 8, p: {} },
  { at: '他替我们成了咒诅', set: 'tree', dur: 8.5, p: {} },
  { at: '亚伯拉罕的福在基督耶稣里临到', set: 'spread', dur: 8, p: {} },
  { at: '就算是人立的约', set: 'will', dur: 7.5, p: {} },
  { at: '原文这个词是单数', set: 'single', dur: 8, p: {} },
  { at: '那四百三十年以后', set: 'years', dur: 8.5, p: {} },
  { at: '因为过犯才加上的', set: 'fence', dur: 8, p: {} },
  { at: '经一位中间人', set: 'sinai', dur: 8, p: {} },
  { at: '一部能使人活的律法', set: 'slabs', dur: 8, p: {} },
  { at: '把一切都关在罪', set: 'shut', dur: 7.5, p: {} },
  { at: '律法成了我们的管教人', set: 'way', dur: 8.5, p: { go: 1 } },
  { at: '不再在管教人手下', set: 'way', dur: 7.5, p: { go: 1, inn: 1 } },
  { at: '都穿上了基督', set: 'river', dur: 8, p: {} },
  { at: '不再分奴隶、自由人', set: 'one', dur: 8, p: {} },
  { at: '是照着应许作继承人的', set: 'heirs', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), way: { go: 0, inn: 0 } };

const SKY = (() => { const q = seeded(615); return Array.from({ length: 150 }, () => [L + q() * (R - L), -90 + q() * 240, 0.9 + q() * 1.6, q()]); })();
const MANY = scatter(46, 20, 380, 70, 236, 91, 24).filter(([x, y]) => Math.hypot(x - 200, y - 130) > 34);
const WAY = (t) => [lerp(66, 296, t), 236 - Math.sin(t * Math.PI) * 14 + Math.sin(t * 9) * 5];

const sets = (K0) => {
  const K = galProps(K0), { me, one, both, far, step, trail, smog, hamlet, g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, water, dawn, haze, ground, scene, poly, box, lamp, flame, table, glory, rays, road, milestone, flow, voyage, tileHouse, house, door, cross, papyrus, scroll, temple, palm, fire } = K;
  const { abe, longTent } = abraham(K0), { sinai } = sinaiProps(K0);
  const father = (x, y, now, r = 9) => { haze(x, y, r * 6, 0.6); abe(x, y, now, 1, r); };
  const stars = (k, a = 1) => { for (const [x, y, r, t] of SKY) { const q = ramp(k, t * 0.8, t * 0.8 + 0.2) * a; if (q <= 0) continue; const m = r * 3; seg(x - m, y, x + m, y, FAIR, 0.55 * q, 0.7); seg(x, y - m, x, y + m, FAIR, 0.55 * q, 0.7); ell(x, y, r * q, r * q); fill(`rgba(${FAIR},${q})`); } };
  /** 刻着规矩的石板，底边中间在 (x, y) */
  const slab = (x, y, w, h, a = 1, c = LAMP) => K.fade(a, () => { poly([[x - w / 2, y], [x - w / 2 + 1, y - h + 1], [x + w * 0.2, y - h], [x + w * 0.3, y - h + 4], [x + w / 2, y - h + 3], [x + w / 2 - 1, y]], '#36446f', c, 1, 1.7); g.beginPath(); carve(g, x, y - h * 0.47, w * 0.8, Math.max(4, Math.round(h / 12)), 10.5, { z: 1.05, m: Math.round(x) % 40 }); ink(c, 0.8, 1.1); });
  return {
    fog({ s, now }) {
      const H = 236, k = ramp(s, 1, 6); scene(H, 1, 0.5); cross(200, H - 8, 160, { lit: 1 - 0.75 * k, now }); [[70, 232], [100, 246], [134, 234], [262, 236], [296, 248], [330, 234], [160, 256], [232, 258]].forEach(([x, y], n) => { light(x, y, 6.6, WARM, 1 - k); light(x + 12 * k * Math.sin(now * 1.3 + n), y, 6.4, LAMP, k * 0.7); }); // 十字架本来清清楚楚立在眼前；一股黑烟飘过来，把它遮住了
      for (let n = 0; n < 5; n++) { const x = lerp(470 + n * 40, 150 + n * 28, k); smog(x, 100 + (n % 3) * 34, 74, now + n * 2, 0.85 * cl(k * 2), '92,98,122'); } one(lerp(450, 372, k), 226, 8, RED, 1, 0.5); far(now, 0.5); me(24, 240, 9.6, now);
    },
    hear({ s, now }) {
      const H = 232; scene(H, 1, 0.5); slab(58, H, 58, 88); slab(136, H + 3, 56, 74); [[34, 246], [72, 252], [110, 246], [148, 254]].forEach(([x, y], n) => { light(x, y - Math.abs(Math.sin(now * 2.6 + n)) * 5, 6.2, LAMP, 0.65); }); // 左边的人对着石板照做，灯没有亮；右边的人只是听，光就一个个落到身上
      me(222, 214, 10.5, now); [[272, 222], [300, 238], [326, 220], [354, 240], [380, 224]].forEach(([x, y], n) => { const q = ramp(s, 0.8 + n * 0.7, 2.2 + n * 0.7), d = ramp(s, 1.6 + n * 0.7, 3.2 + n * 0.7); flow((t) => [lerp(234, x, t), lerp(208, y - 4, t) - Math.sin(Math.PI * t) * 22], now, { n: 5, k: q, sp: 0.3, ph: n * 0.17, c: '255,206,160' }); flow((t) => [x + Math.sin(t * 7 + n) * 5, lerp(-30, y - 10, t)], now, { n: 8, k: d, sp: 0.22, ph: n * 0.23 }); both(x, y, 7, d); }); haze(326, 0, 170, 0.7 * ramp(s, 1.4, 5)); far(now, 0.5);
    },
    finish({ s, now }) {
      const H = 240; scene(H, 1, 0.5); const k = cl((s - 0.6) / 5.4), wob = ramp(s, 5.4, 7); haze(200, 214, 150, 0.8); for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) box(116 + c * 36 - (r % 2) * 14, H - 20 - r * 21, 34, 20, '#8a6a34', FAIR, 1, 1.5); // 底下几层是光砌好的；上面他们要自己来，搬来的灰石头歪歪斜斜，站不稳
      for (let n = 0; n < 8; n++) { const q = ease(cl(k * 9 - n)), r = Math.floor(n / 4), x = 130 + (n % 4) * 38 + (r ? 14 : 0) + Math.sin(n * 5) * 7, y = H - 63 - r * 21, fal = n > 4 ? wob : 0, a = Math.sin(n * 2.7) * 0.2 + fal * (n % 2 ? 1 : -1) * 0.9, X = lerp(x < 200 ? 20 : 390, x, q) + fal * (n % 2 ? 66 : -76), Y = lerp(H + 14, y, q) - Math.sin(Math.PI * q) * 50 + fal * (H - y + 6); if (q > 0) at(X, Y, a * q, () => { box(-17, -20, 34, 19, '#2c3350', PALE, 1, 1.4); seg(-9, -14, -2, -7, PALE, 0.5, 0.9); }); }
      [[70, 250], [44, 238], [330, 250], [356, 238], [90, 262], [306, 264]].forEach(([x, y], n) => light(x + Math.sin(now * 3 + n) * 4 * (1 - wob), y, 6.4, LAMP, 1 - 0.35 * wob)); far(now, 0.5);
    },
    power({ s, now }) {
      const H = 222, a = ramp(s, 0.2, 2.6), b = ramp(s, 3, 5.8); scene(H, 1, 0.5); room(H, now); function room(h, t) { box(40, 62, 320, h - 62, '#241f33', CLAY, 1, 2); box(30, 52, 340, 11, '#5e382c', CLAY, 1, 1.5); lamp(86, 128, 0.85, t); box(60, 128, 52, 5, '#5a4030', CLAY, 1, 1); } haze(200, 40, 190, 0.9 * a); flow((t) => [200 + Math.sin(t * 8) * 14, lerp(-40, 200, t)], now, { n: 18, k: a, sp: 0.22 }); // 光降到屋里；躺在席子上起不来的那一个，起来走到大家中间
      poly([[120, 246], [138, 226], [262, 226], [250, 246]], '#6b5637', CLAY, 1, 1.4); for (let n = 1; n < 9; n++) seg(120 + n * 15, 246, 137 + n * 14, 226, CLAY, 0.4, 0.8); const x = lerp(186, 292, b), y = lerp(232, 206, b) - Math.sin(Math.PI * b) * 14; both(x, y, 7.4, b, lerp(0.4, 1, Math.max(b, a * 0.4))); rays(x, y, 16, 26, now, b); [[78, 214], [100, 200], [318, 212], [336, 198], [120, 212], [272, 196]].forEach(([p, q], n) => both(p, q, 6.4, ramp(s, 2.6 + n * 0.3, 4.6 + n * 0.3)));
    },
    stars({ s, now }) {
      const H = 232, k = cl(s / 5); sky(1); stars(k); hills(H - 8, L, R, 0.9); g.fillStyle = '#2b2636'; g.fillRect(L, H - 8, R - L, 300); for (let n = 0; n < 6; n++) seg(L, H - 8 + n * n * 3, R, H - 8 + n * n * 3, SAND, 0.4 - n * 0.06, 0.9); longTent(92, H + 6, 160, { door: 0.35, lit: 0.8 }); const q = ramp(s, 3.6, 6.4), x = lerp(150, 250, ramp(s, 0, 2.6)); haze(x, 218, lerp(40, 130, q), 0.9 * q); rays(x, 218, 26, 46, now, q); father(x, 220, now, 9.4); // 他从帐篷里出来，抬头看满天数不完的星，信了；光就落到他身上
      flow((t) => [lerp(x + 60 * Math.sin(3), x, t), lerp(-40, 206, t)], now, { n: 10, k: ramp(s, 3, 5.4), sp: 0.2 });
    },
    sons({ s, now }) {
      const H = 216, k = ramp(s, 0.4, 5); sky(1); stars(1, 0.6); poly([[L, 360], [L, 244], [70, 232], [150, 200], [250, 200], [330, 232], [R, 246], [R, 360]], '#2b2636', SAND, 0.7, 1.4); haze(200, 188, 130, 0.8); father(200, 186, now, 10); // 从四面八方来的人，凡是信的，身上都亮起和他一样的光和圈
      [[-30, 262, 126, 208], [430, 262, 276, 208], [30, 300, 150, 236], [370, 300, 250, 236], [-60, 240, 94, 230], [460, 240, 306, 230], [200, 310, 200, 246], [100, 310, 110, 256], [300, 310, 290, 256]].forEach(([a, b, x, y], n) => { const q = ramp(s, 0.2 + n * 0.3, 2.6 + n * 0.35), X = lerp(a, x, q), Y = lerp(b, y, q); both(X, Y - step(now + n, q > 0 && q < 1), 7, q); ring(X, Y, 13, GOLD, 0.8 * ramp(q, 0.8, 1), 1.2); }); H; k;
    },
    nations({ s, now }) {
      sky(1); stars(1, 0.4); poly([[L, 360], [L, 210], [90, 206], [160, 172], [240, 172], [310, 206], [R, 210], [R, 360]], '#1d2340', SAND, 0.6, 1.3); const T = [[36, 214, 0.9], [118, 256, 1.6], [204, 268, 2.3], [292, 256, 3], [366, 214, 3.7]], q = T.map(([, , t]) => ramp(s, t + 0.8, t + 2)); // 从他那里一道道光，走到埃及、两河、希腊、海岛、旷野里的人家
      T.forEach(([x, y, t], n) => { haze(x, y - 14, 60, 0.7 * q[n]); flow((u) => [lerp(200, x, u), lerp(166, y - 16, u) - Math.sin(Math.PI * u) * 34], now, { n: 9, k: ramp(s, t - 0.6, t + 1), sp: 0.2, ph: n * 0.17 }); }); const w = (n) => [GOLD, 0.4 + 0.6 * q[n]];
      poly([[4, 216], [36, 170], [68, 216]], '#3a3448', ...w(0), 1.4); poly([[36, 170], [68, 216], [50, 216]], '#2a2638', ...w(0), 1); for (let n = 0; n < 4; n++) box(86 + n * 8, 248 - n * 11, 64 - n * 16, 11, '#3a3448', ...w(1), 1.3); box(112, 206, 12, 9, '#0a1020', ...w(1), 1); temple(204, 272, 62, 48, 0.5 + 0.5 * q[2], FAIR); house(272, 262, 30, 24, q[3]); house(302, 260, 32, 28, q[3]); palm(326, 264, 40, 0.5 + 0.5 * q[3]); longTent(366, 220, 72, { door: 0, lit: q[4] }); haze(200, 154, 90, 0.8); father(200, 156, now, 9.6);
      T.forEach(([x, y], n) => { for (const d of [-14, 14]) both(x + d, y + (n % 4 ? 14 : 18), 4.8, q[n]); });
    },
    lamps({ s, now }) {
      g.fillStyle = '#1b1930'; g.fillRect(L, -400, R - L, 700); const N = 27, k = cl(s / 5.6), bad = ramp(s, 5.4, 7); // 墙上一排排灯，一条规矩一盏，要全部点着；他来回跑，总有几盏又灭了
      for (let r = -3; r < 9; r++) seg(L, 30 + r * 30, R, 30 + r * 30, CLAY, 0.1, 0.8); for (let n = 0; n < N; n++) { const c = n % 9, r = Math.floor(n / 9), x = 40 + c * 40, y = 84 + r * 50, on = ramp(k * N, n, n + 0.6), out = [4, 11, 16, 21, 24].includes(n) ? ramp(s, 2 + (n % 5) * 0.8, 2.6 + (n % 5) * 0.8) : 0, q = on * (1 - out); if (c === 0) { for (let e = L; e < R; e += 64) seg(e, y + 1, e + 5, y + 9, CLAY, 0.7, 2); seg(L, y + 1, R, y + 1, CLAY, 1, 3.4); } g.beginPath(); g.moveTo(x - 9, y - 6); g.quadraticCurveTo(x, y + 4, x + 9, y - 6); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.1); if (q > 0.02) { haze(x, y - 12, 24, 0.7 * q, '244,176,96'); flame(x - 5, y - 6, 13 * q, 3, now * 5 + n, '244,164,80', 1); } if (out > 0.3) { haze(x, y - 12, 26, 0.7 * out, RED); for (let m = 0; m < 3; m++) { const t = (now * 0.3 + m / 3 + n * 0.1) % 1; ell(x - 5 + Math.sin(t * 6) * 3, y - 8 - t * 18, 1.4 + t * 2, 1.4 + t * 2); fill(`rgba(${PALE},${0.4 * (1 - t) * out})`); } } }
      haze(200, 140, 260, 0.35 * bad, RED); const m = Math.min(N - 1, Math.floor(k * N)); light(40 + (m % 9) * 40 + (bad > 0 ? Math.sin(now * 4) * 60 - 130 : 0) + 17, 84 + Math.floor(m / 9) * 50 - 6, 6.6, LAMP, 1); g.fillStyle = '#12132a'; g.fillRect(L, 224, R - L, 300); seg(L, 224, R, 224, CLAY, 0.6, 1.2); [[80, 246], [120, 254], [280, 254], [320, 246]].forEach(([x, y]) => light(x, y, 6, LAMP, 1 - 0.45 * bad));
    },
    feed({ s, now }) {
      const H = 230, t = (s * 0.55) % 1, run = 1 - Math.abs(t * 2 - 1), low = 0.35 + 0.65 * Math.exp(-((t < 0.5 ? t + 0.5 : t - 0.5)) * 2.4), q = ramp(s, 0.6, 4.6); scene(H, 1, 0.5); for (let n = 0; n < 6; n++) { const a = n * 0.52; seg(120 + Math.cos(a) * 24, H - Math.sin(a) * 5, 120 - Math.cos(a) * 24, H + Math.sin(a) * 5, CLAY, 1, 4); } fire(120, H - 2, 1.15 * low, now); // 左边的火要他不停地添柴，一停就小；右边的人挨着那团光，自己就亮了
      for (let n = 0; n < 7; n++) seg(6 + (n % 3) * 5, H + 8 - Math.floor(n / 3) * 6, 38 + (n % 2) * 5, H + 6 - Math.floor(n / 3) * 6, CLAY, 1, 4); const x = lerp(92, 44, run); one(x, H - 4 - step(now * 1.6), 7.4, LAMP); if (t > 0.5) seg(x + 6, H + 2, x + 24, H - 2, CLAY, 1, 3.4);
      haze(300, 164, 150, 0.9); rays(300, 160, 24, 48, now, 1); glory(300, 160, 17, now); both(300, 222, lerp(5, 11, q), q); [[262, 240], [338, 240]].forEach(([a, b], n) => both(a, b, 6, ramp(s, 3 + n, 5 + n))); seg(200, 90, 200, 80, PALE, 0, 1); far(now, 0.5);
    },
    tree({ s, now }) {
      const H = 238, k = ramp(s, 0.8, 4.6), o = ramp(s, 4.6, 6.8); sky(0.7); hills(H, L, R, 0.5); ground(H, 0.6); cross(200, H - 2, 164, { lit: 1 - o, now }); const X = 200, Y = 118; // 本来缠着每一个人的黑烟，全移到十字架上；那里的光灭了，众人身上干净了
      [[60, 236], [96, 250], [132, 238], [268, 238], [304, 250], [340, 236], [30, 254], [372, 254]].forEach(([x, y], n) => { const q = ramp(s, 0.8 + n * 0.22, 3.4 + n * 0.22); smog(lerp(x, X, q), lerp(y, Y, q) - Math.sin(Math.PI * q) * 24, 27, now + n, 0.95 * (1 - 0.45 * q), '110,92,104'); light(x, y, 6.6, LAMP, lerp(0.45, 1, q)); both(x, y, 6.6, o, o); }); smog(X, Y, 84, now, 0.9 * k, '84,84,104');
    },
    spread({ s, now }) {
      sky(1); hills(150, L, 150, 0.8); water(0, 9, 0.05, 158); const isl = (x, y, w) => { poly([[x - w, y + 12], [x - w * 0.7, y - 4], [x - w * 0.2, y - 9], [x + w * 0.5, y - 6], [x + w, y + 12]], '#1f2a4c', PALE, 0.8, 1.2); }; poly([[L, 360], [L, 160], [70, 162], [108, 176], [120, 210], [84, 360]], '#1d2744', PALE, 0.8, 1.3); cross(50, 166, 74, { lit: 1, now }); // 光从十字架那里过海，一座岛一座岛、一处岸一处岸地亮
      const P = [[176, 196, 34, 1], [270, 184, 36, 2.4], [348, 212, 40, 3.8], [232, 240, 40, 5]]; let a = [56, 112]; P.forEach(([x, y, w, t], n) => { const q = ramp(s, t + 0.6, t + 1.6), A = a; isl(x, y, w); haze(x, y - 14, 58, 0.8 * q); if (n % 2) tileHouse(x + 10, y - 5, 26, 20, q); else house(x - 12, y - 5, 26, 20, q); tileHouse(x + (n % 2 ? -14 : 14), y - 5, 24, 18, q); both(x, y + 5, 5.4, q); flow((u) => [lerp(A[0], x, u), lerp(A[1], y - 18, u) - Math.sin(Math.PI * u) * 34], now, { n: 8, k: ramp(s, t - 0.6, t + 0.8), sp: 0.24, ph: n * 0.2, r: 2.3 }); a = [x, y - 20]; }); poly([[R, 360], [R, 150], [470, 156], [430, 172], [440, 360]], '#1d2744', PALE, 0.7, 1.2); voyage(142, 236, 0.4, now);
    },
    will({ s, now }) {
      const k = ramp(s, 0.4, 2.4), b = ramp(s, 3, 4.4), push = ramp(s, 4.8, 6.4); scene(238, 0.8, 0.4); haze(200, 130, 190, 0.7); papyrus(200, 118, 230, 104, { write: 1 }); for (const y of [92, 144]) seg(85, y, 315, y, '170,92,64', 1, 2); [130, 200, 270].forEach((x, n) => { const q = ramp(s, 0.2 + n * 0.5, 0.9 + n * 0.5), Y = lerp(120, 176, q); seg(x, 144, x, 172, '170,92,64', q, 1.8); if (q > 0) { poly([[x - 13, Y - 6], [x - 6, Y - 13], [x + 8, Y - 12], [x + 13, Y - 3], [x + 9, Y + 8], [x - 5, Y + 10], [x - 12, Y + 4]], '#8a4a34', FAIR, q, 1.5); for (const e of [-1, 0, 1]) seg(x, Y + 5, x + e * 6, Y - 6 + Math.abs(e) * 3, FAIR, 0.8 * q, 1.1); } }); // 写好、扎好、封上泥印的文书；有人拿着笔来想添几个字，下不了笔
      const x = lerp(470, 334, b) + 34 * push, y = lerp(200, 116, b) + 116 * push; seg(x - 16, y + 6, x + 4, y - 8, CLAY, b > 0 ? 1 : 0, 3); one(x + 10, y - 12, 7.6, RED, b > 0 ? 1 : 0, 0.5); [[90, 254], [130, 246], [270, 246], [310, 254]].forEach(([a, c]) => light(a, c, 6.2, LAMP, 1)); k;
    },
    single({ s, now }) {
      const k = ramp(s, 1, 4.6), q = ramp(s, 3.8, 6.4); sky(1); g.fillStyle = '#2b2636'; g.fillRect(L, 240, R - L, 200); seg(L, 240, R, 240, SAND, 0.7, 1.3); longTent(62, 250, 110, { door: 0.3, lit: 0.7 }); father(124, 238, now, 8.6); // 本来以为指的是满天许多人；一个个暗下去，只留下一个，亮得像太阳
      MANY.forEach(([x, y, t], n) => { light(x, y * 0.86, 4 + (t % 1) * 2, LAMP, (1 - ramp(s, 0.8 + (n % 9) * 0.35, 2 + (n % 9) * 0.35) * 0.94) * 0.95); }); haze(230, 112, lerp(30, 210, q), 0.95 * q); rays(230, 112, 28, 64, now, q); light(230, 112, lerp(5, 20, q), GOLD, 1); flow((t) => [lerp(134, 222, t), lerp(228, 128, t) - Math.sin(Math.PI * t) * 14], now, { n: 9, k, sp: 0.2 });
    },
    years({ s, now }) {
      const k = cl(s / 7.2); sky(1); hills(186, L, R, 0.8); g.fillStyle = '#2b2636'; g.fillRect(L, 186, R - L, 260); seg(L, 186, R, 186, SAND, 0.6, 1.2); const m = ramp(s, 3, 5.4); K.fade(m, () => sinai(286, 190, 150, 112, now, { cloud: 0.8, fire: 0.5 })); const f = (t) => [lerp(66, 640, t), 232 + Math.sin(t * 9) * 9]; road((t) => [lerp(L, 66, t), 232], () => 13, { n: 24 }); road(f, () => 13, { n: 36 }); for (let n = 0; n < 9; n++) milestone(96 + n * 56, 214 + (n % 2) * 3, 21); // 封好的约在前，走过一块又一块里程石，四百多年后才有那座山；路上的金线没有断
      longTent(50, 206, 96, { door: 0, lit: 0.8 }); const P = [], K1 = k * 0.62; for (let n = 0; n <= 60; n++) if (n / 60 <= K1) P.push(f(n / 60)); if (P.length > 1) { path(P); ink(GOLD, 0.35, 10); path(P); ink('255,226,158', 1, 3); const e = P.at(-1); haze(...e, 60, 0.9); light(...e, 8, GOLD, 1); } papyrus(62, 246, 62, 34, { write: 1, cols: 1 }); for (const x of [48, 76]) { seg(x, 229, x, 266, '170,92,64', 1, 1.6); ell(x, 268, 4.6, 4.6); fill('#8a4a34'); ink(FAIR, 1, 1.1); } father(104, 224, now, 7);
    },
    fence({ s, now }) {
      sky(1); hills(150, L, R, 0.8); g.fillStyle = '#17223f'; g.fillRect(L, 150, R - L, 300); poly([[L, 380], [L, 252], [60, 246], [150, 252], [250, 240], [340, 246], [R, 238], [R, 380]], '#050711', PALE, 0.9, 1.6); for (let n = 0; n < 26; n++) { const x = L + n * 48; seg(x, 250, x + 6, 268 + (n * 13) % 20, PALE, 0.3, 1); } haze(200, 300, 220, 0.45, RED); // 人不断走偏，走到悬崖边；于是沿路立起一排界石，直到前面那光来到
      const k = cl((s - 0.8) / 4.6), F = (t) => [lerp(-60, 460, t), 190 + Math.sin(t * 6) * 6]; road(F, () => 15, { n: 30 }); road((t) => [lerp(L, -60, t), 190], () => 15, { n: 20 }); road((t) => [lerp(460, R, t), 188], () => 15, { n: 20 }); for (let n = -9; n < 22; n++) { const q = ease(cl(k * 13 - (n < 0 || n > 11 ? 5 : n))), x = 16 + n * 34, h = (24 + (n * n) % 7) * q; if (q > 0) for (let m = 0; m < 5; m++) { const X = x - 12 + (m % 2) * 17 + (m > 3 ? 8 : 0), Y = 236 - (m >> 1) * 9 * q, w = 9 + ((n * 7 + m * 5) % 5 + 5) % 5; ell(X, Y - 4, w * q, 5.6 * q, ((n + m) % 3) * 0.12); fill('#4a5070'); ink(LAMP, 0.95, 1.2); }}
      [[0.2, 0], [0.32, 1], [0.44, 2], [0.55, 3], [0.68, 4]].forEach(([t, n]) => { const [x, y] = F(t), d = Math.max(0, 1 - ramp(s, 1 + n * 0.8, 2.6 + n * 0.8)) * (n % 2 ? 44 : 50); light(x + 6 * Math.sin(now + n), y + d - 4, 6.4, LAMP, 1); }); const q = ramp(s, 5.2, 7.4); haze(382, 168, 130, 0.9 * q); rays(382, 168, 18, 36, now, q); if (q > 0) light(382, 168, 12, GOLD, q);
    },
    sinai({ s, now }) {
      const H = 224, k = ramp(s, 0.4, 3.6), q = ramp(s, 3.4, 6.6); sky(0.9); g.fillStyle = '#2b2636'; sinai(200, H, 260, 168, now, { cloud: 0.9, fire: 0.7 }); g.fillStyle = '#2b2636'; g.fillRect(L, H, R - L, 300); seg(L, H, R, H, SAND, 0.7, 1.3); // 光从上面下来，经天使、经他的手，才到众人那里：站在中间的是摩西
      [[132, 104], [166, 84], [236, 86], [270, 106]].forEach(([x, y], n) => { const a = ramp(s, n * 0.3, 1.2 + n * 0.3); rays(x, y, 11, 20, now + n, a, '255,244,222', 14); one(x, lerp(y - 40, y, a), 6.6, '255,244,222', a, 0.6); }); const y = lerp(96, H - 22, k); seg(214, y + 16, 218, y - 22, CLAY, 1, 2.6); haze(200, y, 60, 0.6); light(200, y, 9.6, GOLD, 1); for (const e of [172, 152]) { poly([[e - 8, y + 14], [e - 9, y - 9], [e + 5, y - 11], [e + 8, y - 7], [e + 8, y + 14]], '#5a668e', FAIR, 1, 1.5); for (let m = 0; m < 6; m++) seg(e - 5 + (m % 2) * 6, y - 4 + (m >> 1) * 6, e - 2 + (m % 2) * 6, y - 2 + (m >> 1) * 6 - (m % 3), FAIR, 0.8, 1.1); } [[70, 246], [104, 256], [140, 246], [176, 258], [212, 250], [248, 258], [284, 246], [320, 256], [346, 244], [40, 256]].forEach(([x, Y], n) => { flow((t) => [lerp(196, x, t), lerp(H - 14, Y - 6, t)], now, { n: 3, k: q, sp: 0.35, ph: n * 0.13, r: 1.6 }); light(x, Y, 5.8, LAMP, 0.7 + 0.3 * q); }); far(now, 0.7);
    },
    slabs({ s, now }) {
      const H = 224, a = ramp(s, 0.2, 2), q = ramp(s, 4, 6.8); scene(H, 0.9, 0.5); haze(118, 160, 110, 0.5 * a * (1 - 0.5 * q), LAMP); slab(76, H, 56, 98); slab(152, H + 3, 54, 82); [[60, 244], [92, 252], [126, 244], [158, 252], [188, 244]].forEach(([x, y], n) => { flow((t) => [lerp(118, x, t), lerp(170, y, t)], now, { n: 3, k: a, sp: 0.3, ph: n * 0.2, c: LAMP, r: 1.5 }); }); // 石板的光照在熄了的灯圈上，圈还是空的；能叫它们活过来的，是另一边来的光
      const R0 = [[60, 246], [92, 256], [126, 246], [158, 256], [188, 246]]; R0.forEach(([x, y], n) => { const k = ramp(s, 4.2 + (4 - n) * 0.4, 5.4 + (4 - n) * 0.4); ring(x, y, 7, LAMP, 0.9 * (1 - k), 1.6); haze(x, y, 36, 0.7 * k); if (k > 0) light(x, y, 7 * k, WARM, k); flow((t) => [lerp(306, x, t), lerp(122, y - 8, t) + Math.sin(Math.PI * t) * 20], now, { n: 6, k: ramp(s, 3.4 + (4 - n) * 0.3, 5 + (4 - n) * 0.3), sp: 0.24, ph: n * 0.17 }); }); haze(312, 116, 160, 0.4 + 0.6 * q); rays(312, 116, 24, 50, now, 0.3 + 0.7 * q); glory(312, 116, 15, now, 0.5 + 0.5 * q);
    },
    shut({ s, now }) {
      const k = ramp(s, 0.2, 3), q = ramp(s, 3.6, 6.4); sky(0.8); hills(150, L, R, 0.7); ground(152, 0.4); const h = 74 * k; box(48, 176 - h, 304, h + 4, '#232c4a', PALE, 1, 1.5); for (let r = 1; r * 13 < h; r++) seg(48, 176 - r * 13, 352, 176 - r * 13, PALE, 0.2, 0.8); g.fillStyle = '#0d1122'; poly([[48, 178], [352, 178], [392, 262], [8, 262]], '#0d1122', PALE, 0.5, 1); // 四面高墙把所有的人都围在里面；只有门缝里透进一道光
      [[-1, 48, 8], [1, 352, 392]].forEach(([, a, b]) => { poly([[a, 178], [a, 176 - h], [b, 262 - h * 1.35], [b, 264]], '#1c2440', PALE, 1, 1.5); for (let m = 1; m < 6; m++) seg(a, 178 - (h * m) / 6, b, 264 - (h * 1.35 * m) / 6, PALE, 0.35, 0.9); for (let m = 1; m < 4; m++) seg(lerp(a, b, m / 4), lerp(178, 264, m / 4), lerp(a, b, m / 4), lerp(176 - h, 262 - h * 1.35, m / 4), PALE, 0.25, 0.9); }); smog(200, 218, 110, now, 0.4); SHUT.forEach(([x, y], n) => light(x + Math.sin(now + n) * 2, y, 6, LAMP, lerp(1, 0.75, k) + 0.25 * q)); if (k > 0.8) { box(172, 116, 56, 62, '#4a3426', CLAY, 1, 2.2); for (const d of [11, 22, 33, 44]) seg(172 + d, 118, 172 + d, 176, CLAY, 0.6, 1); for (const v of [130, 160]) seg(174, v, 226, v, CLAY, 1, 4); } haze(200, 150, 100, 0.9 * q); g.fillStyle = `rgba(255,226,158,${q})`; g.fillRect(224, 118, 4, 60); g.fillRect(172, 175, 56, 3); flow((t) => [222 + Math.sin(t * 6) * 26 * t, lerp(176, 250, t)], now, { n: 9, k: q, sp: 0.25 });
    },
    way({ s, now, p, B }) {
      const H = 210, D = B.p.inn ? 1 : cl(s / 7) * 0.93, inn = p.inn; sky(1 - 0.35 * inn); dawn(0.45 * inn); hills(H, L, R, 0.7); ground(H, 0.5); for (const [x, w, h] of [[-190, 76, 56], [-100, 80, 62], [150, 62, 46], [214, 58, 42], [470, 80, 60], [560, 76, 56]]) house(x, H - 4, w, h, 0.25); house(38, H + 4, 92, 70, 0.8); // 天没亮，看管人提着灯把孩子一路领到门口；门开了，孩子进到光里，灯留在门外
      road((t) => (t < 0.2 ? [lerp(L, 66, t * 5), 244] : WAY((t - 0.2) / 0.8)), () => 13, { n: 44 }); road((t) => [lerp(296, R, t), 238], () => 13, { n: 28 }); haze(338, 170, lerp(60, 170, inn), 0.35 + 0.6 * inn); box(296, 116, 94, 104, '#2c3965', LAMP, 1, 1.7); box(288, 106, 110, 11, '#36467c', LAMP, 1, 1.4); for (let r = 1; r < 7; r++) seg(296, 116 + r * 15, 390, 116 + r * 15, LAMP, 0.2, 0.8); door(343, 220, 42, 78, { open: inn, glow: 0.3 + 0.7 * inn });
      const [x, y] = WAY(D), a = Math.min(x, 292); trail(WAY, D, TUTOR, 24, 0.45); one(a - 16, y - 8 - step(now, !B.p.inn && s < 7), 9, TUTOR, 1, 0.5); lamp(a + 8, y + 12, 0.72, now, 1 - 0.6 * inn); const cx = lerp(a + 24, 343, inn), cy = lerp(y - 2, 206, inn); if (!(inn > 0.05)) light(cx, cy - step(now + 1, s < 7), 5, LAMP, 1); else { haze(cx, cy, 50, 0.8 * inn); light(cx, cy, lerp(5, 8, inn), WARM, 1); }
    },
    river({ s, now }) {
      sky(1); hills(140, L, R, 0.9); g.fillStyle = '#1b2646'; g.fillRect(L, 140, R - L, 300); poly([[L, 172], [60, 166], [200, 174], [340, 166], [R, 172], [R, 238], [340, 232], [200, 240], [60, 232], [L, 238]], '#17305e', '140,178,232', 1, 1.6); for (let n = 0; n < 44; n++) { const x = L + n * 29 + Math.sin(now * 0.9 + n) * 6; seg(x, 180 + (n * 17) % 48, x + 18, 179 + (n * 17) % 48, '170,204,246', 0.55, 1.2); } for (const x of [-60, 24, 380, 460, 540]) for (let n = 0; n < 6; n++) seg(x + n * 4, 168, x + n * 4 + Math.sin(now + n) * 2, 142 - (n % 3) * 6, '150,196,128', 0.9, 1.3); // 从这一岸下到水里，再上来的时候，整个人像穿上了一身光
      for (let n = 0; n < 7; n++) { const t = cl((s - n * 0.62) / 3.6), x = lerp(96 + (n % 3) * 34, 120 + n * 28, t), y = t < 0.5 ? lerp(148, 206, ease(t * 2)) : lerp(206, 254, ease(t * 2 - 1)), deep = Math.sin(Math.PI * t), q = ramp(t, 0.45, 0.75); for (let m = 0; m < 2; m++) if (t > 0.2 && t < 0.8) { ell(x, 207, 12 + m * 8 + Math.sin(now * 3) * 2, 3.4 + m * 2); ink('190,216,250', 0.8 * deep, 1.2); } both(x, y - (t >= 1 || t <= 0 ? 0 : 0), 7.4, q, 1 - 0.55 * deep * (1 - q)); if (q > 0) { rays(x, y, 13, 22, now, q, GOLD, 16); } } haze(200, 40, 170, 0.5 * ramp(s, 2, 6)); far(now, 0.5);
    },
    one({ s, now }) {
      const H = 200, k = ramp(s, 1.4, 4), q = ramp(s, 3.4, 6.4); sky(1 - 0.2 * q); hills(H - 30, L, R, 0.6); ground(H - 30, 0.4); haze(200, 214, 190, 0.9 * q); rays(200, 210, 116, 146, now, q * 0.9, GOLD, 44); // 三道矮墙隔开的六群人；墙倒了，六种颜色走到一处，成了一样的光
      for (const [x, n] of [[74, 0], [200, 1], [326, 2]]) for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { const f = ramp(s, 1 + n * 0.4 + (3 - r) * 0.2, 2.4 + n * 0.4 + (3 - r) * 0.2), a = 1 - ramp(s, 3, 4.6) * 0.75; if (a > 0) at(x + (c ? 1 : -1) * 34 * f * (1 + r * 0.3), 246 - r * 17 * (1 - f) - c * 0 + (c ? 8 : 0) * f, f * (c ? 1.2 : -1.3), () => K.fade(a, () => box(-8 - (c ? 0 : 0), -15, 16, 15, '#3a456e', PALE, 1, 1.3))); }
      const C = [JEW, '150,206,190', '176,140,110', LAMP, '140,186,255', '244,178,200'], G = [32, 116, 116, 158, 242, 284, 368]; [32, 110, 148, 244, 284, 366].forEach((x, n) => { for (let m = 0; m < 3; m++) { const i = n * 3 + m, t = i * 2.39996, d = Math.sqrt((i + 0.6) / 18) * 82, X = lerp(x + (m - 1) * 13, 200 + Math.cos(t) * d, k), Y = lerp(214 + (m % 2) * 20, 212 + Math.sin(t) * d * 0.46, k); haze(X, Y, 30, 0.5 * q); light(X, Y, 7, C[n], 1 - q); light(X, Y, 7.4, WARM, q); } }); G.length;
    },
    heirs({ s, now }) {
      const H = 226, k = ramp(s, 0.4, 3), q = ramp(s, 2.2, 6.4); sky(1); stars(1, 1); hills(H - 6, L, R, 0.8); g.fillStyle = '#2b2636'; g.fillRect(L, H - 6, R - L, 300); seg(L, H - 6, R, H - 6, SAND, 0.6, 1.3); longTent(60, H + 2, 118, { door: 0.3, lit: 1 }); father(126, 214, now, 9); haze(214, 178, 90, 0.7 * k); papyrus(222, 178, 112, 58, { open: 0.1 + 0.9 * k, write: k, cols: 2 }); // 那份封好的文书打开了，上面的产业归给所有属他的人；天上的星和地上的光连成一片
      for (const x of [186, 258]) { const f = ramp(s, 0.2, 1.4); ell(x, lerp(214, 236, f), 5, 5); fill('#8a4a34'); ink(FAIR, 1, 1.1); } [[176, 246], [206, 256], [236, 246], [266, 256], [296, 244], [326, 254], [354, 242], [384, 252], [146, 256], [310, 228], [344, 222], [376, 230], [40, 254], [76, 250], [-30, 246], [-80, 254], [430, 244], [480, 252], [540, 244], [600, 252]].forEach(([x, y], n) => { const u = ramp(q, (n % 9) * 0.08, (n % 9) * 0.08 + 0.3); both(x, y, 6.6, u); flow((t) => [lerp(222, x, t), lerp(206, y - 6, t)], now, { n: 2, k: u, sp: 0.3, ph: n * 0.17, r: 1.6 }); });
    },
  };
};
const SHUT = scatter(17, 40, 360, 192, 252, 87, 30);

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
