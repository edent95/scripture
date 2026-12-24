// 《腓立比书》第 4 章的画面：两位女信徒和好；忧虑变成祷告；学会知足；谢谢腓立比人送来的；问安。
// 光色照第 1 章：保罗 橙，众人 蓝白，基督与上帝给的 金，以巴弗提 青；友阿爹、循都基 淡粉与淡紫。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { cursive } from './1corinthians-1.js';
import { BRONZE, CLAY, EPA, FAIR, IRON, LEAF, PAUL, letterProps, scatter } from './philippians-1.js';

export const BEATS = [
  { at: '我的冠冕', set: 'crown', dur: 8, p: {} },
  { at: '我劝友阿爹', set: 'two', dur: 7.5, p: {} },
  { at: '帮助她们', set: 'help', dur: 7.5, p: {} },
  { at: '他们的名字都在生命册', set: 'book', dur: 7.5, p: {} },
  { at: '我再说一遍，要喜乐', set: 'twice', dur: 7.5, p: {} },
  { at: '你们的温和', set: 'gentle', dur: 8, p: {} },
  { at: '什么都不要忧虑', set: 'worry', dur: 8, p: {} },
  { at: '守护你们的心和思想', set: 'guardp', dur: 8, p: {} },
  { at: '有好名声的', set: 'shelf', dur: 8, p: {} },
  { at: '这些你们都要去做', set: 'practise', dur: 7.5, p: {} },
  { at: '又发旺起来', set: 'bloom', dur: 8, p: {} },
  { at: '无论在什么境况里都能知足', set: 'weather', dur: 8, p: {} },
  { at: '或饱足，或饥饿', set: 'tables', dur: 8, p: {} },
  { at: '那给我力量的那一位', set: 'uphill', dur: 8, p: {} },
  { at: '你们分担了我的患难', set: 'carry', dur: 7.5, p: {} },
  { at: '我离开马其顿', set: 'leave', dur: 8, p: {} },
  { at: '一次、两次地', set: 'sent', dur: 8, p: {} },
  { at: '我求的是那果子', set: 'fruit', dur: 8, p: {} },
  { at: '我已经全数收到', set: 'full', dur: 7.5, p: {} },
  { at: '这是馨香的气味', set: 'incense', dur: 8, p: {} },
  { at: '满足你们一切的需要', set: 'pour', dur: 8, p: {} },
  { at: '愿荣耀归给', set: 'glory', dur: 7.5, p: {} },
  { at: '每一位圣徒', set: 'greet', dur: 7.5, p: {} },
  { at: '家里的人', set: 'palace', dur: 7.5, p: {} },
  { at: '与你们的灵同在', set: 'grace', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const ROSE = '250,176,196', LILAC = '204,176,250', GREEN = '150,196,128';
const FAR = scatter(20, L, R, 236, 262, 47, 30).filter(([x]) => x < -10 || x > 410);
const RING = Array.from({ length: 16 }, (_, n) => { const e = n % 2 ? 1 : -1, t = Math.PI / 2 + e * (0.24 + Math.floor(n / 2) * 0.36); return [200 + Math.cos(t) * 74, 122 + Math.sin(t) * 74, t, e]; });
const HOST = scatter(60, L, R, 150, 256, 59, 24);

const sets = (K0) => {
  const K = letterProps(K0), { g, at, ell, fill, hills, ink, jar, path, light, ring, seg, sky, water, dawn, wheat, haze, ground, scene, fade, paul, poly, box, bowl, lamp, loaf, table, people, glory, rays, feet, rock, openJar, chain, wallRing, cell, door, guard, papyrus, letter, inkpot, road, milestone, flow, torch, voyage, tileHouse, arch, colony, room, scroll, sack, grapes, basket, stoa } = K;
  const me = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.45 * a, PAUL); paul(x, y, r, now, a); };
  const one = (x, y, r, c, a = 1, h = 0.4) => { haze(x, y, r * 6, h * a, c); light(x, y, r, c, a); };
  const both = (x, y, r, k, c = '255,232,176') => { haze(x, y, r * 5, 0.6 * k); light(x, y, r, LAMP, 1 - k); light(x, y, r * (1 + 0.1 * k), c, k); };
  const far = (now, a = 0.6) => people(FAR, now, a, 4.2);
  const step = (now, on) => Math.abs(Math.sin(now * 5)) * 1.8 * (on ? 1 : 0);
  /** 罗马人喝酒的矮脚双耳杯 */
  const cup = (x, y, h) => { const w = h * 0.62; for (const e of [-1, 1]) { g.beginPath(); g.ellipse(x + e * w * 1.02, y - h * 0.55, h * 0.17, h * 0.2, 0, 0, TAU); ink(CLAY, 1, 1.6); } poly([[x - w * 0.4, y], [x + w * 0.4, y], [x + w * 0.16, y - h * 0.2], [x - w * 0.16, y - h * 0.2]], '#6a4330', CLAY, 1, 1.2); g.beginPath(); g.moveTo(x - w, y - h * 0.8); g.quadraticCurveTo(x - w * 0.9, y - h * 0.16, x, y - h * 0.16); g.quadraticCurveTo(x + w * 0.9, y - h * 0.16, x + w, y - h * 0.8); g.closePath(); fill('#7a4c34'); ink(CLAY, 1, 1.4); ell(x, y - h * 0.8, w, h * 0.12); fill('#7a2434'); ink(CLAY, 1, 1.2); };
  /** 石墙，平顶 */
  const wall = (x0, x1, y, h) => { box(x0, y - h, x1 - x0, h, '#1b274a', LAMP, 0.9, 1.4); g.beginPath(); for (let r = 1; r < h / 13; r++) { g.moveTo(x0, y - h + r * 13); g.lineTo(x1, y - h + r * 13); for (let x = x0 + (r % 2) * 13 + 6; x < x1; x += 28) { g.moveTo(x, y - h + r * 13); g.lineTo(x, y - h + r * 13 - 13); } } ink(LAMP, 0.16, 0.8); box(x0 - 4, y - h - 6, x1 - x0 + 8, 7, '#26335a', LAMP, 0.9, 1.2); };
  /** 人推的重车，装着石头 */
  const cart = (x, y, z, load) => at(x, y, 0, () => { g.scale(z, z); for (let n = 0; n < load; n++) rock(-22 + (n % 3) * 22, -26 - Math.floor(n / 3) * 15, 28, 22, IRON, '#39425f'); poly([[-46, -30], [46, -30], [40, -12], [-40, -12]], '#5a4030', CLAY, 1, 1.6); for (const e of [-24, 24]) { ell(e, -6, 12, 12); fill('#4a3428'); ink(CLAY, 1, 1.7); seg(e - 11, -6, e + 11, -6, CLAY, 0.8, 1.6); seg(e, -17, e, 5, CLAY, 0.8, 1.6); } });
  return {
    crown({ s, now }) {
      const H = 240, k = ramp(s, 0.4, 5.6); scene(H, 0.9, 0.5); haze(200, 122, 170, 0.8 * k); ring(200, 122, 74, BRONZE, 0.35 + 0.5 * k, 2.4); // 散开的人一个个走进来，排成一顶叶子编的冠，戴在保罗上头
      RING.forEach(([x, y, t, e], n) => { const q = ramp(s, 0.4 + n * 0.22, 2.4 + n * 0.22), X = lerp(200 + (x - 200) * 2.3, x, q), Y = lerp(226 + (n % 3) * 9, y, q); for (const d of [-0.6, 0.6]) K.leaf(x, y, t + e * 1.57 + d, 2 * q, GOLD, q); both(X, Y, lerp(7.4, 5, q), q); }); me(200, 220, 12, now); far(now);
    },
    two({ s, now }) {
      const H = 226, k = ramp(s, 1.2, 6); scene(H, 0.9, 0.5); room(200, H + 6, 330, 142, { now, hang: false }); // 两个人各坐一头，背对背；后来一起转到当中，合用一盏灯
      const x = lerp(76, 146, k); fade(ramp(s, 2.6, 5), () => { box(174, 197, 52, 40, '#26335a', PALE, 1, 1.2); lamp(204, 196, 1, now); }); haze(200, 180, 130, 0.7 * k); one(x, 206 - step(now, k > 0 && k < 1), 11, ROSE); one(400 - x, 206 - step(now + 1, k > 0 && k < 1), 11, LILAC); for (let n = 0; n < 8; n++) { const a = 1 - ramp(s, 1 + n * 0.1, 3 + n * 0.1); if (a > 0.02) { box(180, 217 - n * 15, 40, 15, '#2b3a68', LAMP, 0.9 * a, 1.1); seg(n % 2 ? 192 : 206, 217 - n * 15, n % 2 ? 192 : 206, 232 - n * 15, LAMP, 0.7 * a, 1); } } for (const [X, Y] of [[118, 224], [142, 230], [258, 230], [282, 224]]) light(X, Y, 5, LAMP, 0.8);
    },
    help({ s, now }) {
      const H = 218, k = ramp(s, 1.4, 7), hp = ramp(s, 0, 1.8), up = (x) => H - cl((x - 90) / 260) * 52; scene(H, 0.9, 0.6); poly([[L, H], [90, H], [350, H - 52], [R, H - 52], [R, 420], [L, 420]], '#18233f', PALE, 0.8, 1.4); const x = lerp(126, 268, k), a = -Math.atan(0.2); // 她们俩推车上坡推不动；同伴从后头赶来，几个人一起推上去
      at(x, up(x), a, () => cart(0, -4, 1, 5)); const P = (d) => [x - d, up(x - d) - 10]; { const [u, v] = P(60); one(u, v - step(now, k > 0 && k < 1), 9, ROSE); } { const [u, v] = P(78); one(u, v + 9 - step(now + 1, k > 0 && k < 1), 9, LILAC); } [[102, 0, FAIR], [122, 8, LAMP], [142, -1, LAMP]].forEach(([d, j, c], n) => { const [u, v] = P(d + 150 * (1 - hp)); light(u, v + j - step(now + n, k < 1), 7.6, c, 1); }); me(330, 148, 8, now); for (let n = 0; n < 5; n++) seg(x - 160 - n * 5, up(x) + 6 + n * 5, x - 148 - n * 5, up(x) + 5 + n * 5, LAMP, 0.4 * k * (1 - k) * 4, 1.2);
    },
    book({ s, now }) {
      const H = 240; sky(1); hills(H - 8, L, R, 0.7); ground(H); haze(200, 80, 230, 0.75); papyrus(200, 86, 276, 118, { open: ramp(s, 0, 1), cols: 0 }); // 上面摊开一卷，底下每个人的光升上去，成了卷上的一行名字
      for (let n = 0; n < 12; n++) { const c = n % 3, r = Math.floor(n / 3), X = 92 + c * 78, Y = 50 + r * 23, T = 0.8 + n * 0.4, q = ramp(s, T, T + 1.2), w = ramp(s, T + 0.9, T + 1.6), x = 48 + (n * 137) % 310, y = 214 + (n % 4) * 10, C = n === 0 ? ROSE : n === 1 ? LILAC : LAMP; light(x, y, 6.6, C, 1); if (q > 0 && q < 1) { const a = lerp(x, X, q), b = lerp(y - 8, Y, q); haze(a, b, 22, 0.7); light(a, b, 3.6, GOLD, 1); } if (w > 0) { haze(X + 26, Y, 34, 0.4 * w); g.beginPath(); cursive(g, X, Y + 2, (46 + (n * 5) % 9) * w, 70 + n, 2.1); ink('255,226,158', 1, 1.6); } }
    },
    twice({ s, now, half }) {
      const H = 226, a = ramp(s, 0.4, 2), b = ramp(s, 3.6, 5.2); cell(H, { half, slit: [58, 58], dawn: 0.4 * a + 0.6 * b }); wallRing(40, 136); chain(40, 148, 120, 214, 16); // 锁着的保罗跳起来一回，亮一些；又跳一回，亮得更大，墙外的人也跟着跳
      const j = Math.sin(Math.PI * cl((s - 0.6) / 1.2)) * 34 + Math.sin(Math.PI * cl((s - 3.8) / 1.4)) * 52, y = 210 - j; haze(140, 200, 60 + 60 * a + 110 * b, 0.4 * a + 0.5 * b); me(140, y, 12 + 2 * b, now); [[238, 230], [268, 240], [300, 228], [330, 242], [362, 230]].forEach(([x, Y], n) => { const q = n < 2 ? Math.max(a * 0.9, b) : b; both(x, Y - Math.abs(Math.sin(now * 3.4 + n)) * 15 * q, 7.4, q); });
    },
    gentle({ s, now }) {
      const H = 206, k = ramp(s, 0.4, 4), d = ramp(s, 2.6, 7); scene(H, 0.9, 0.6); haze(200, H - 100 * d, 260, 0.8 * d); light(200, H - 4 - 104 * d, 17, GOLD, d); rays(200, H - 4 - 104 * d, 25, 62, now, d); ground(H, 0.4); g.fillStyle = '#0f1830'; g.fillRect(L, H, R - L, 300); seg(L, H, R, H, PALE, 0.6, 1.2); road((t) => [lerp(L, R, t), 238], () => 15, { n: 44 }); for (const [x, w] of [[36, 84], [364, 84], [-80, 90], [480, 90]]) tileHouse(x, H + 8, w, 62, 0.8); // 路窄，对面有人挑着重担过来；他们往边上让，还伸手替他托着
      const x = lerp(420, 208, k); [[120, 0], [146, 1], [172, 2]].forEach(([X, n]) => { const q = ramp(s, 1 + n * 0.3, 2.6 + n * 0.3); both(X, lerp(232, 256 - n * 2, q), 7.4, q); }); at(x, 221, 0, () => { sack(-11, 0, 0.95); sack(11, 0, 0.95); sack(0, -18, 0.95); }); one(x, 232 - step(now, k < 1), 8.4, LAMP); const q = ramp(s, 3.6, 5.4); if (q > 0) for (const [X, n] of [[170, 0], [246, 1]]) { both(lerp(n ? 300 : 146, X, q), lerp(250, 222, q), 7.4, 1); }
    },
    worry({ s, now }) {
      const H = 236; scene(H, 0.7, 0.4); const k = ramp(s, 1.4, 7); haze(200, 4, 230, 0.35 + 0.6 * k); light(200, 14, lerp(9, 16, k), GOLD, 0.5 + 0.5 * k); rays(200, 14, 24, 52, now, k); // 每个人背上都压着石头；他们把手举起来，石头一块块化成光，升到上面去
      [[60, 222, 3], [130, 230, 2], [200, 222, 3], [270, 230, 2], [340, 222, 3], [-40, 228, 2], [440, 228, 3], [530, 222, 2]].forEach(([x, y, c], n) => { const T = 1 + (n % 5) * 0.8, q = ramp(s, T, T + 2.6); { const a = 1 - q, w = 44 + c * 8; if (a > 0.02) { rock(x, y - 6, w * (0.35 + 0.65 * a), (24 + c * 5) * a, IRON, '#39425f'); for (let m = 0; m < 6; m++) if (q > 0.05) { ell(x + (m - 2.5) * 8, y - 14 - q * (16 + (m % 3) * 12), 2.4 * a, 2 * a); fill('#6a7494'); } } } flow((t) => [lerp(x, 200, t ** 1.6), lerp(y - 18, 22, t)], now, { n: 8, k: q, sp: 0.2, ph: n * 0.13, r: 2 }); both(x, y, lerp(6, 8.4, q), q); });
    },
    guardp({ s, now }) {
      const H = 224; scene(H, 0.7, 0.4); const k = ramp(s, 0.6, 5); haze(200, 190, 210, 0.7 * k); wall(100, 300, H + 6, 66); arch(200, H + 6, 52, 84, { inside: `rgba(255,220,150,${0.3 + 0.6 * k})` }); // 一座小城，里头是人的心；一圈金色的光拿着盾牌站到城外，黑影涌到跟前就停住了
      [[128, 140], [154, 146], [246, 146], [272, 140]].forEach(([x, y]) => both(x, y, 6.6, k)); const w = ramp(s, 2.4, 6.4); for (const e of [-1, 1]) { const X = (u) => 200 + e * u, m = lerp(360, 172, w); for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(X(700), -400); for (let y = -400; y <= 460; y += 20) g.lineTo(X(m + i * 9 + Math.sin(y * 0.04 + now * 0.8 + i) * 7), y); g.lineTo(X(700), 460); g.closePath(); fill('rgba(3,4,10,0.3)'); } }
      [[-152, 236, 0], [-118, 246, 1], [-78, 252, 2], [78, 252, 3], [118, 246, 4], [152, 236, 5]].forEach(([d, y, n]) => { const q = ramp(s, 0.6 + n * 0.25, 2.4 + n * 0.25); if (q < 0.02) return; const e = d < 0 ? -1 : 1, x = 200 + d * lerp(0.2, 1, q); fade(q, () => { haze(x, y - 8, 44, 0.8); seg(x - e * 9, y + 12, x - e * 9, y - 34, CLAY, 1, 2); poly([[x - e * 9 - 3, y - 33], [x - e * 9, y - 43], [x - e * 9 + 3, y - 33]], '#8b93b4', FAIR, 1, 1); light(x, y - 7, 7.6, GOLD, 1); ell(x + e * 11, y, 7.5, 16); fill('#6a4330'); ink('255,226,158', 1, 1.6); ell(x + e * 11, y, 2.6, 4); fill('#8a6a3c'); ink('255,226,158', 1, 1); }); });
    },
    shelf({ s, now }) {
      const H = 236; scene(H, 0.6, 0.3); for (const y of [122, 212]) { box(30, y, 340, 8, '#33416f', LAMP, 0.9, 1.3); for (const x of [50, 338]) poly([[x, y + 8], [x + 14, y + 8], [x + 7, y + 18]], '#26335a', LAMP, 0.8, 1); } const X = [86, 200, 314], on = (n) => ramp(s, 0.4 + n * 0.95, 1.6 + n * 0.95); // 六样好东西，一样一样看过去：准绳、石柱、天平、净水、花、得名声的叶冠
      const spot = (n, f) => { const x = X[n % 3], y = n < 3 ? 122 : 212, a = on(n); haze(x, y - 34, 62, 0.85 * a, '255,214,140'); fade(0.28 + 0.72 * a, () => f(x, y)); };
      spot(0, (x, y) => { seg(x - 20, y - 66, x + 20, y - 66, CLAY, 1, 4); seg(x - 18, y - 66, x - 18, y, CLAY, 1, 4); seg(x + 6, y - 64, x + 6, y - 20, FAIR, 1, 1.4); poly([[x, y - 20], [x + 12, y - 20], [x + 9, y - 8], [x + 6, y - 2], [x + 3, y - 8]], '#6a6f86', FAIR, 1, 1.3); }); spot(1, (x, y) => { box(x - 11, y - 56, 22, 50, '#8b93b4', FAIR, 1, 1.2); for (const d of [-5, 0, 5]) seg(x + d, y - 52, x + d, y - 8, '70,80,120', 0.7, 1); box(x - 17, y - 64, 34, 8, '#8b93b4', FAIR, 1, 1.2); box(x - 17, y - 6, 34, 6, '#8b93b4', FAIR, 1, 1.2); });
      spot(2, (x, y) => { seg(x, y, x, y - 64, BRONZE, 1, 2.6); seg(x - 12, y - 1, x + 12, y - 1, BRONZE, 1, 3); seg(x - 28, y - 58, x + 28, y - 58, BRONZE, 1, 2.2); for (const e of [-26, 26]) { seg(x + e, y - 58, x + e - 10, y - 28, BRONZE, 0.8, 0.9); seg(x + e, y - 58, x + e + 10, y - 28, BRONZE, 0.8, 0.9); g.beginPath(); g.moveTo(x + e - 12, y - 28); g.quadraticCurveTo(x + e, y - 14, x + e + 12, y - 28); g.closePath(); fill('#6a4a2c'); ink(BRONZE, 1, 1.3); } }); spot(3, (x, y) => { bowl(x, y - 2, 27, '176,216,250', 1); for (const w of [8, 16]) { g.beginPath(); g.ellipse(x, y - 18, w, w * 0.22, 0, 0, TAU); ink(LAMP, 0.6, 0.9); } });
      spot(4, (x, y) => { seg(x - 26, y - 4, x + 20, y - 30, '122,88,64', 1, 3); for (const [u, v] of [[x - 6, y - 24], [x + 12, y - 40], [x + 26, y - 26], [x + 6, y - 8]]) { seg(x + (u - x) * 0.4, y - 17 - (u - x) * 0.25, u, v, GREEN, 1, 1.4); K.leaf(u, v, -0.4, 0.8, GREEN); for (let m = 0; m < 5; m++) { ell(u + Math.cos(m * 1.257) * 5, v + Math.sin(m * 1.257) * 5, 3.6, 3.6); fill(`rgb(${ROSE})`); } ell(u, v, 2.6, 2.6); fill(`rgb(${FAIR})`); } }); spot(5, (x, y) => { ring(x, y - 32, 22, BRONZE, 1, 1.6); for (let n = 0; n < 24; n++) { const e = n % 2 ? 1 : -1, t = Math.PI / 2 + e * (0.2 + (Math.floor(n / 2) / 12) * 2.7); for (const q of [-0.6, 0.6]) K.leaf(x + Math.cos(t) * 22, y - 32 + Math.sin(t) * 22, t + e * 1.57 + q, 0.62, GOLD, 1); } }); one(200, 250, 7, LAMP);
    },
    practise({ s, now }) {
      const H = 222; scene(H, 0.9, 0.6); const act = (x, y, c, t, big) => { const w = Math.max(0, Math.sin(t)); at(x + 14, y - 4, -0.9 + 1.1 * w, () => { seg(-8, 0, 32, 0, CLAY, 1, 3); box(26, -7, 11, 17, '#5a6488', IRON, 1, 1.2); }); poly([[x + 32, y + 18], [x + 38, y + 4], [x + 56, y + 4], [x + 62, y + 18]], '#39425f', LAMP, 1, 1.4); if (big) me(x, y, 11, now); else light(x, y, 8, c, 1); }; // 保罗怎么抡锤，旁边的人就怎么抡；锤声齐了，金光来到他们中间
      const k = ramp(s, 1.4, 4), g2 = ramp(s, 4, 7); haze(212, 176, 190, 0.85 * g2); light(212, 146, 13, GOLD, g2); rays(212, 146, 20, 44, now, g2); act(56, 206, PAUL, s * 3.2, 1); [[160, 206], [266, 206], [108, 244], [214, 244], [318, 244]].forEach(([x, y], n) => { const q = ramp(s, 1.2 + n * 0.3, 2.6 + n * 0.3); if (q < 0.5) { fade(1, () => { light(x, y, 8, LAMP, 1); poly([[x + 32, y + 18], [x + 38, y + 4], [x + 56, y + 4], [x + 62, y + 18]], '#39425f', LAMP, 0.5, 1.2); }); } else act(x, y, g2 > 0.5 ? '255,232,176' : LAMP, s * 3.2, 0); });
    },
    bloom({ s, now }) {
      const k = ramp(s, 1, 6.8), H = 232; sky(1 - 0.3 * k); dawn(0.45 * k); hills(H - 14, L, R, 0.8); ground(H); haze(214, 120, 170, 0.6 * k, ROSE); // 冬天的枯枝，叶和花又一齐冒了出来；保罗就坐在树下
      const B = [[204, 236, 210, 150, 15], [208, 178, 150, 116, 8], [210, 160, 272, 104, 8], [210, 152, 206, 84, 8], [172, 137, 124, 128, 3], [170, 134, 156, 86, 3], [246, 126, 300, 124, 3], [250, 122, 256, 76, 3], [208, 116, 184, 72, 2.4], [207, 108, 230, 66, 2.4]]; for (const [a, b, c, d, w] of B) { seg(a, b, c, d, '122,88,64', 1, w); seg(a, b, c, d, CLAY, 0.35, w * 0.3); }
      const tips = B.slice(1).flatMap(([a, b, c, d], n) => [0.45, 0.7, 0.92, 1.05].map((t, m) => [lerp(a, c, t) + ((n * 7 + m * 5) % 9) - 4, lerp(b, d, t) + ((n * 5 + m * 3) % 9) - 4, n + m])); tips.forEach(([x, y, n], m) => { const u = 0.8 + ((m * 0.618) % 1) * 4, q = ramp(s, u, u + 1.4); if (q < 0.02) return; K.leaf(x, y, -1.2 + (n % 5) * 0.6, 0.8 * q, GREEN); const f = ramp(s, u + 1, u + 2.4); if (f > 0) { for (let i = 0; i < 5; i++) { ell(x + Math.cos(i * 1.257 + n) * 4.6 * f, y + Math.sin(i * 1.257 + n) * 4.6 * f, 3.4 * f, 3.4 * f); fill('rgb(250,236,238)'); } ell(x, y, 2 * f, 2 * f); fill(`rgb(${GOLD})`); } }); me(140, 222, lerp(9, 12, k), now); far(now);
    },
    weather({ s, now }) {
      const t = cl((s - 0.4) / 6.8) * 3, H = 226, v = (n) => cl(1.35 - Math.abs(t - n) * 1.35), sun = Math.max(v(0), v(3)), rain = v(1), cold = v(2); sky(0.9 - 0.4 * sun); dawn(0.6 * sun); hills(H - 20, L, R, 0.8); ground(H, 0.6); // 天晴、下雨、刮风，轮着来；他屋里那一点光始终一样稳
      haze(320, 62, 120, 0.9 * sun); light(320, 62, 15, GOLD, sun); rays(320, 62, 21, 40, now, sun); if (rain > 0.02) { K.clouds(0.95 * rain, 0); g.beginPath(); for (let n = 0; n < 130; n++) { const x = L + ((n * 0.618) % 1) * (R - L), y = 70 + ((now * 260 + n * 47) % 175); g.moveTo(x, y); g.lineTo(x - 4, y + 13); } ink('160,204,248', 0.7 * rain, 1.3); }
      if (cold > 0.02) for (let n = 0; n < 26; n++) { const q = (now * 0.7 + n * 0.137) % 1, x = R - q * (R - L), y = 60 + ((n * 43) % 170); path([[x, y], [x + 30, y - 4], [x + 64, y + 1], [x + 92, y - 3]]); ink(PALE, 0.7 * cold * Math.sin(Math.PI * q), 1.6); } const lean = Math.sin(now * 7) * 3 * cold + 16 * cold; for (const x of [66, 96, 330, 356, -70, 470]) { g.beginPath(); g.moveTo(x, H + 6); g.quadraticCurveTo(x, H - 20, x - lean, H - 46); ink(CLAY, 1, 2.2); for (let m = 0; m < 5; m++) K.leaf(x - lean * (m / 5) ** 2, H - 10 - m * 8, -1.57 + (m % 2 ? 0.9 : -0.9) - 0.03 * lean, 0.8, GREEN); }
      box(148, 146, 104, 90, '#1c2849', PALE, 1, 1.6); box(140, 138, 120, 9, '#2a3966', PALE, 1, 1.3); box(172, 166, 56, 70, '#0c1224', CLAY, 1, 1.4); haze(200, 212, 90, 0.6, PAUL); paul(200, 214, 12, now);
    },
    tables({ s, now }) {
      const H = 238, k = ramp(s, 2.6, 5); scene(H, 0.6, 0.3); haze(200, 160, 170, 0.35, '244,176,96'); table(200, 196, 330, 44); me(200, 150, 13, now); // 同一张桌：先是摆得满满的，后来只剩一只空碗；他的光没有变
      const D = [(x) => { loaf(x - 9, 194, 1.5); loaf(x + 9, 194, 1.5); loaf(x, 182, 1.5); }, (x) => { basket(x, 196, 17); grapes(x, 176, 1.3); }, (x) => jar(x, 196, 46, 1), (x) => cup(x, 196, 30), (x) => { basket(x, 196, 17); for (const [d, e] of [[-8, 0], [0, -5], [8, 0]]) { ell(x + d, 180 + e, 6, 6); fill('#c98a3e'); ink(FAIR, 1, 1.1); } }, (x) => bowl(x, 196, 17, '220,170,110', 1)]; D.forEach((f, n) => { const x = [68, 116, 152, 248, 288, 336][n], q = ramp(s, 0.2 + n * 0.16, 1 + n * 0.16) * (1 - ramp(s, 2.8 + n * 0.35, 3.6 + n * 0.35)); if (q > 0.01) fade(q, () => f(x)); }); fade(ramp(s, 4.8, 6), () => bowl(200, 196, 18, '20,20,34', 0)); haze(200, 150, 70, 0.4 * k, PAUL);
    },
    uphill({ s, now }) {
      const k = ramp(s, 0.4, 7), up = (x) => 238 - cl((x + 20) / 400) * 104; sky(1); hills(206, L, R, 0.6); haze(lerp(130, 290, k), 0, 210, 0.85); poly([[L, 240], [-20, 238], [380, 134], [R, 134], [R, 440], [L, 440]], '#18233f', PALE, 0.95, 1.6); for (let n = 0; n < 12; n++) { const x = -10 + n * 34; ell(x, up(x) + 18 + (n % 3) * 9, 9, 3); ink(PALE, 0.25, 0.9); } // 大石头比他还高；上面的光不断流进他里头，他一步步把石头推上坡
      const x = lerp(90, 262, k), y = up(x) - 11, X = x + 42; at(X, up(X) - 31, (X - 100) / 31, () => { poly([[-29, -10], [-17, -26], [4, -31], [24, -20], [31, 2], [23, 22], [2, 31], [-20, 24], [-31, 8]], '#39425f', LAMP, 1, 1.7); path([[-17, -26], [-4, -8], [31, 2]]); ink(LAMP, 0.45, 1); path([[-4, -8], [-8, 12], [2, 31]]); ink(LAMP, 0.45, 1); for (const [a, b] of [[-12, -9], [10, -14], [13, 9], [-6, 14], [0, 0]]) { ell(a, b, 5, 3, a); ink(LAMP, 0.4, 0.9); } }); flow((t) => [x + Math.sin(t * 6) * 10 * (1 - t), lerp(-30, y - 6, t)], now, { n: 14, k: ramp(s, 0.2, 2), sp: 0.4, r: 2.4 }); haze(x, y, 80, 0.8 * ramp(s, 1, 3)); for (let n = 1; n < 9; n++) { const u = x - n * 13; if (u > 60) { ell(u, up(u) + 4, 3.2, 1.6); fill(`rgba(${PAUL},0.7)`); } } me(x, y - step(now, k < 1), lerp(9, 12.5, ramp(s, 0.6, 4)), now);
    },
    carry({ s, now }) {
      const H = 226; scene(H, 0.7, 0.5); const k = ramp(s, 1.4, 4), w = ramp(s, 3.8, 7.2), x = lerp(200, 232, w), y = lerp(196, 170, k); // 一根大木头本来压在他一个人身上；大家钻到底下，一起把它抬起来走
      road((t) => [lerp(L, R, t), 246], () => 12, { n: 44 }); at(x, y, 0.2 * (1 - k), () => { box(-142, -13, 284, 25, '#5a4030', CLAY, 1, 1.8); for (const d of [-5, 3]) seg(-136, d, 136, d + 1, CLAY, 0.35, 1); poly([[142, -13], [150, -18], [150, 7], [142, 12]], '#7a5638', CLAY, 1, 1.3); poly([[-142, -13], [-134, -18], [150, -18], [142, -13]], '#6e4c34', CLAY, 1, 1.2); }); me(x, y + 23, lerp(8, 11, k), now); [[-118, 20], [-84, 40], [-46, 60], [46, 340], [84, 360], [118, 380]].forEach(([d, x0], n) => { const q = ramp(s, 0.2 + n * 0.14, 2 + n * 0.14); both(lerp(x0, x + d, q), lerp(240, y + 23, q) - step(now + n, w > 0 && w < 1), 8, k); }); far(now);
    },
    leave({ s, now }) {
      const H = 178; sky(1); hills(H, L, R, 1); ground(H, 0.5); const k = ramp(s, 0.2, 7), f = (t) => [lerp(110, 330, t) + Math.sin(t * 5) * 14, lerp(196, 244, t)]; for (const [x, z, on] of [[78, 0.6, 1], [-60, 0.55, 0], [216, 0.42, 0], [330, 0.42, 0], [470, 0.5, 0], [590, 0.5, 0]]) colony(x, 186, z, on ? 1 : 0.08); haze(78, 170, 90, 0.7 * ramp(s, 2, 5)); road((t) => f(t * 1.5), (t) => lerp(7, 18, t), { n: 32 }); // 他上了路，好几座城都黑着；只有一座城亮着，有东西一样样送到他手上
      const [x, y] = f(lerp(0.12, 0.92, k)); for (let n = 0; n < 16; n++) { const t = 0.05 + n * 0.055; if (t > lerp(0.12, 0.92, k)) break; const [a, b] = f(t); ell(a, b + (n % 2 ? 4 : -3), 2.8, 1.4); fill(`rgba(${PAUL},0.8)`); } people([[52, 196, 1], [70, 200, 2], [88, 197, 3]], now, 1, 5.4); for (let n = 0; n < 3; n++) { const q = cl((s - 1.6 - n * 1.6) / 2); if (q > 0 && q < 1) { const X = lerp(90, x - 16, q), Y = lerp(188, y - 4, q) - Math.sin(Math.PI * q) * 40; haze(X, Y - 8, 34, 0.7); sack(X, Y, 0.72); } } const got = [0, 1, 2].filter((n) => s > 3.6 + n * 1.6).length; for (let n = 0; n < got; n++) sack(x - 20 - n * 15, y + 8, 0.72); me(x, y - 9 - step(now, k < 1), 10, now);
    },
    sent({ s, now }) {
      const H = 184; sky(1); hills(H, L, R, 0.8); ground(H, 0.5); colony(68, 194, 0.62, 1); colony(334, 194, 0.78, 0.6); const f = (t) => [lerp(96, 290, t), 226 - Math.sin(Math.PI * t) * 10]; road(f, () => 11, { n: 24 }); // 两座城之间一条路：送了一趟，又送一趟
      const a = cl((s - 0.3) / 2.8), b = cl((s - 3.7) / 2.8); [[a, 0], [b, 1]].forEach(([t, n]) => { if (t > 0 && t < 1) { const [x, y] = f(ease(t)); light(x, y - 8 - step(now, 1), 7.4, LAMP, 1); sack(x - 16, y + 3, 0.72); loaf(x + 15, y, 1); } }); for (const [t, n] of [[a, 0], [b, 1]]) for (let m = 0; m < 14; m++) { if (m / 14 > ease(t)) break; const [x, y] = f(m / 14); ell(x, y + (n ? 6 : -4) + (m % 2) * 2, 2.8, 1.4); fill(`rgba(${LAMP},0.7)`); } people([[36, 212, 1], [54, 220, 2], [74, 214, 3]], now, 1, 5.6); for (const [t, n] of [[a, 0], [b, 1]]) if (t >= 1) { sack(330 + n * 30, 246, 0.95); loaf(316 + n * 30, 252, 1.2); } haze(312, 220, 80, 0.4 * (a + b) / 2, PAUL); me(312, 220, lerp(8.5, 11, (a + b) / 2), now);
    },
    fruit({ s, now }) {
      const H = 234, k = ramp(s, 0.4, 7); scene(H, 0.9, 0.5); sack(74, H + 4, 1.1); me(120, 218, 10, now); haze(262, 118, 150, 0.6 * k); // 送来的那一袋搁在旁边；他看的是他们那棵树，果子越结越多，堆满了筐
      const B = [[262, 238, 264, 150, 11], [264, 176, 214, 120, 6], [264, 166, 318, 112, 6], [264, 152, 262, 84, 6]]; for (const [a, b, c, d, w] of B) seg(a, b, c, d, '122,88,64', 1, w); for (const [x, y, w, h] of [[216, 112, 42, 30], [312, 106, 42, 30], [264, 78, 50, 32], [264, 114, 48, 28]]) { ell(x, y, w, h); fill('#24402f'); ink(GREEN, 0.7, 1.3); } for (let n = 0; n < 30; n++) { const a = n * 2.4, r = Math.sqrt(n / 30); K.leaf(264 + Math.cos(a) * r * 82, 98 + Math.sin(a) * r * 42, a, 0.75, GREEN); }
      for (let n = 0; n < 22; n++) { const a = n * 2.4 + 0.7, r = Math.sqrt((n + 1) / 22), q = ramp(s, 0.6 + n * 0.24, 1.8 + n * 0.24), x = 264 + Math.cos(a) * r * 80, y = 100 + Math.sin(a) * r * 38; if (q > 0.02) { ell(x, y, 6 * q, 6 * q); fill('#a8383c'); ink('250,170,150', 1, 1.2); poly([[x - 2.4 * q, y - 5 * q], [x - 3 * q, y - 9 * q], [x, y - 7 * q], [x + 3 * q, y - 9 * q], [x + 2.4 * q, y - 5 * q]], '#a8383c', '250,170,150', q, 0.9); } } for (const [x, n] of [[196, 0], [326, 1]]) { const m = Math.floor(cl((s - 2.4 - n) / 4) * 9); for (let i = 0; i < m; i++) { const r = i < 4 ? 0 : i < 7 ? 1 : 2; ell(x + ([0, 1, 2, 3, 0.5, 1.5, 2.5, 1, 2][i] - 1.5) * 10, 219 - r * 9, 6, 6); fill('#a8383c'); ink('250,170,150', 1, 1.1); } basket(x, 242, 23); } people([[352, 238, 1], [372, 246, 2]], now, 1, 6);
    },
    full({ s, now, half }) {
      const H = 226, k = ramp(s, 0.2, 2.4); cell(H, { half, slit: [58, 60] }); wallRing(36, 136); chain(36, 148, 84, 210, 12); door(364, H, 50, 116, { open: 0.8, glow: 0.6 }); // 青的那一点把东西全搬进来，桌上地上都摆不下了
      table(200, 196, 170, 40); const T = [[(x, y) => { loaf(x - 8, y, 1.4); loaf(x + 8, y, 1.4); loaf(x, y - 11, 1.4); }, 142, 194], [(x, y) => jar(x, y, 40, 1), 182, 195], [(x, y) => { basket(x, y, 16); grapes(x, y - 19, 1.1); }, 220, 195], [(x, y) => jar(x, y, 30, 1), 258, 195], [(x, y) => sack(x, y, 1.2), 116, 246], [(x, y) => sack(x, y, 1.1), 146, 250], [(x, y) => { basket(x, y, 18); for (const d of [-8, 0, 8]) loaf(x + d, y - 16, 0.9); }, 190, 252], [(x, y) => sack(x, y, 1.2), 234, 250], [(x, y) => jar(x, y, 40, 1), 268, 250]]; T.forEach(([f, x, y], n) => { const q = cl((s - 0.4 - n * 0.62) / 1); if (q > 0) f(lerp(330, x, ease(q)), lerp(222, y, ease(q)) - Math.sin(Math.PI * q) * 26); }); haze(92, 206, 100, 0.5 * ramp(s, 3, 7), PAUL); me(92, 206, lerp(9, 12.5, ramp(s, 1, 6.6)), now); one(318, 214 - step(now, s < 6.4), 10, EPA);
    },
    incense({ s, now }) {
      const H = 236, k = ramp(s, 0.4, 5.6), a = ramp(s, 4, 7.4); scene(H, 0.8, 0.4); haze(200, 6, 230, 0.3 + 0.65 * a); light(200, 12, 15, GOLD, 0.3 + 0.7 * a); rays(200, 12, 22, 48, now, a); // 送来的饼和酒摆上祭坛；香烟一缕缕升上去，一直升到金光里
      K.altar(200, H + 6, 124, 66, now, 0.45); for (const x of [158, 242]) loaf(x, 172, 1.4); cup(178, 174, 20); sack(222, 175, 0.66); for (let m = 0; m < 5; m++) { const x0 = 172 + m * 14, P = [], n1 = 34 * k; for (let n = 0; n <= n1; n++) { const t = n / 34; P.push([lerp(x0, 200, t * t) + Math.sin(t * (3.4 + m * 0.7) - now * 0.9 + m * 2.3) * (7 + m * 2) * Math.sin(Math.PI * cl(t * 1.05)), lerp(150, 22, t)]); } if (P.length > 1) { path(P); ink('255,222,170', 0.14, 9); path(P); ink('255,226,180', 0.6, 1.8); } } [[52, 234], [84, 246], [116, 238], [284, 238], [316, 246], [348, 234]].forEach(([x, y], n) => both(x, y, 7.4, a)); far(now);
    },
    pour({ s, now }) {
      const H = 240; scene(H, 0.8, 0.4); haze(200, 0, 260, 0.95); light(200, 6, 19, GOLD, 1); rays(200, 6, 27, 60, now, 1, GOLD, 34); // 上面的光往下倒；一只只空坛子都满了，还溢出来
      [[48, 72], [124, 92], [200, 78], [276, 96], [352, 70], [-40, 86], [440, 90], [530, 76]].forEach(([x, h], n) => { const T = 0.4 + (n % 5) * 0.8, q = ramp(s, T, T + 0.8), fu = ramp(s, T + 0.6, T + 3); flow((t) => [lerp(200, x, t ** 0.7), lerp(22, H + 4 - h, t ** 1.3)], now, { n: 14, k: q, sp: 0.45, ph: n * 0.11, r: 2.2 }); haze(x, H - h * 0.5, 60, 0.6 * fu); openJar(x, H + 6, h, fu, now + n, 1); light(x + 34, 250, 6, fu > 0.9 ? '255,232,176' : LAMP, 1); });
    },
    glory({ s, now }) {
      const k = ramp(s, 0.3, 6.4), H = 232; sky(1); hills(H - 30, L, R, 0.9); ground(H - 26, 0.4); haze(200, 70, lerp(110, 420, k), 0.95); rays(200, 74, 40, lerp(56, 180, k), now, 0.5 + 0.5 * k, GOLD, 56); light(200, 74, lerp(18, 34, k), GOLD, 1); // 一代又一代的人，一直排到天边，全朝着同一团光
      HOST.forEach(([x, y], n) => { const z = lerp(0.45, 1.1, (y - 150) / 106), q = ramp(s, 0.4 + Math.abs(x - 200) / 160, 2.4 + Math.abs(x - 200) / 160), Y = lerp(208, 256, (y - 150) / 106); if (q > 0.02) { haze(x, Y, 30 * z, 0.6 * q); light(x, Y - Math.abs(Math.sin(now * 2 + n)) * 4 * q, 6.4 * z, '255,232,176', q); } else light(x, Y, 5 * z, LAMP, 0.5); });
    },
    greet({ s, now }) {
      sky(1); hills(172, 250, R, 0.6); g.fillStyle = '#111a33'; g.fillRect(250, 170, R, 34); water(1, 6, 0.06, 176); poly([[L, 330], [L, 196], [92, 196], [136, 206], [150, 226], [160, 330]], '#18233f', PALE, 0.9, 1.4); poly([[R, 330], [R, 196], [300, 196], [262, 206], [250, 226], [242, 330]], '#18233f', PALE, 0.9, 1.4); colony(56, 196, 0.62, 0.8); colony(350, 196, 0.62, 0.8); // 这边的人和那边的人，隔着海互相问候：一只船载着信过去
      const k = ramp(s, 0.2, 7); [[26, 220], [52, 234], [104, 222], [82, 240]].forEach(([x, y], n) => { both(x, y, 6.4, ramp(s, 0.4 + n * 0.2, 2)); const q = ramp(s, 0.4 + n * 0.3, 3); flow((t) => [lerp(x, 400 - x, t), lerp(y - 8, y - 8, t) - Math.sin(Math.PI * t) * (92 + n * 12)], now, { n: 9, k: q, sp: 0.16, ph: n * 0.21, r: 1.9 }); }); me(80, 218, 9, now); [[374, 220], [348, 234], [296, 222], [318, 240]].forEach(([x, y], n) => { const q = ramp(s, 3 + n * 0.4, 5 + n * 0.4); both(x, y - Math.abs(Math.sin(now * 3 + n)) * 6 * q, 6.4, q); }); voyage(lerp(186, 220, k), 222, 0.5, now, 1);
    },
    palace({ s, now }) {
      const H = 208, k = ramp(s, 1, 6); scene(H, 0.9, 0.5); box(24, 196, 352, 18, '#26335a', LAMP, 1, 1.4); box(36, 184, 328, 13, '#2d3c6a', LAMP, 1, 1.3); for (let n = 0; n < 8; n++) { const x = 56 + n * 41.2; box(x - 8, 104, 16, 80, '#33416f', LAMP, 1, 1.2); for (const d of [-3, 3]) seg(x + d, 108, x + d, 180, LAMP, 0.35, 0.8); box(x - 11, 99, 22, 6, '#3c4b7c', LAMP, 1, 1.1); } box(36, 86, 328, 13, '#2d3c6a', LAMP, 1, 1.4); poly([[30, 86], [200, 34], [370, 86]], '#26335a', LAMP, 1, 1.6); for (const x of [-110, 510]) { box(x - 90, 128, 180, 86, '#1b274a', LAMP, 0.8, 1.3); box(x - 96, 120, 192, 9, '#26335a', LAMP, 0.8, 1.2); } // 皇帝的大宫殿里，廊下端盘子、提水、点灯的人，一个个亮了起来，朝外面招呼
      [[76, 172, 0], [118, 172, 1], [159, 172, 2], [241, 172, 3], [282, 172, 4], [324, 172, 5]].forEach(([x, y, n]) => { const q = ramp(s, 0.6 + n * 0.6, 2 + n * 0.6), X = x + 1; if (n % 3 === 0) jar(X + 11, 184, 17, 1); if (n % 3 === 1) loaf(X + 11, 180, 0.8); if (n % 3 === 2) lamp(X + 13, 182, 0.42, now, 1); both(X - 2, y, 6.6, q); }); const w = ramp(s, 4, 6.6); [[150, 232], [200, 240], [250, 232]].forEach(([x, y], n) => { if (w > 0) both(lerp(200, x, w), lerp(196, y, w), 8, 1); }); haze(200, 160, 200, 0.45 * k); guard(20, 232, 1); guard(380, 232, 1);
    },
    grace({ s, now }) {
      const H = 236; scene(H, 0.8, 0.4); const k = ramp(s, 2.6, 6.8); haze(200, 0, 230, 0.7 * k); room(200, H, 326, 162, { now, hang: false }); papyrus(200, 126, 132, 62, { open: ramp(s, 0, 1.4), write: 1, cols: 2 }); // 信送到了，在屋里摊开念完；金光落在每一个人里头
      [[62, 212], [96, 224], [130, 210], [164, 226], [236, 226], [270, 210], [304, 224], [338, 212]].forEach(([x, y], n) => { const q = ramp(s, 2.4 + n * 0.3, 4.4 + n * 0.3); flow((t) => [lerp(200, x, t), lerp(162, y - 8, t) - Math.sin(Math.PI * t) * 12], now, { n: 6, k: q, sp: 0.3, ph: n * 0.17 }); both(x, y, 8.4, q); if (n === 3) one(x, y, 8.4, ROSE, 1); if (n === 4) one(x, y, 8.4, LILAC, 1); }); one(200, 204, 10, EPA);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
