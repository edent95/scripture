// 《罗马书》第 5 章的画面：与上帝和好；我们还是罪人的时候；一个人和一个人（亚当的园子照《创世记》第 2 章）；恩典更加满溢。
// 光色照前几章：众人 蓝白，仇敌与罪 红，上帝与基督 金光；死 = 光熄成一个空圈，死作王 = 没有人坐的黑石座。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { eden } from './legacy/genesis-2.js';
import { CLAY, FAIR, IRON, RED, SIN, SOFT, roman } from './romans-1.js';
import { NATION, inner } from './romans-2.js';

export const BEATS = [
  { at: '与上帝和好了', set: 'peace', dur: 8, p: {} },
  { at: '得以进入现在所站立的这恩典', set: 'access', dur: 7.5, p: {} },
  { at: '患难产生忍耐', set: 'bear', dur: 8, p: {} },
  { at: '经得起考验的品格', set: 'proven', dur: 8, p: {} },
  { at: '上帝的爱', set: 'pour', dur: 8.5, p: {} },
  { at: '我们还软弱的时候', set: 'weak', dur: 8, p: {} },
  { at: '为好人死，或许还有人敢', set: 'who', dur: 7.5, p: {} },
  { at: '我们还是罪人的时候，基督就为我们死了', set: 'love', dur: 9, p: {} },
  { at: '脱离愤怒', set: 'shelter', dur: 7.5, p: {} },
  { at: '我们还是仇敌的时候', set: 'enemy', dur: 8, p: {} },
  { at: '以上帝夸口', set: 'joy', dur: 7.5, p: {} },
  { at: '是借着一个人进入世界的', set: 'adam', dur: 8, p: {} },
  { at: '这样死就传到了所有的人', set: 'spread', dur: 8, p: {} },
  { at: '死一直作王', set: 'reign', dur: 8, p: {} },
  { at: '恩赐和过犯不一样', set: 'ripple', dur: 8, p: {} },
  { at: '由许多过犯而来，结果是称义', set: 'verdict', dur: 8, p: {} },
  { at: '领受丰盛的恩典', set: 'live', dur: 8, p: {} },
  { at: '正如借着一次过犯', set: 'two', dur: 8, p: {} },
  { at: '因这一位的顺从', set: 'obey', dur: 8.5, p: {} },
  { at: '律法是后来加进来的', set: 'grow', dur: 7.5, p: {} },
  { at: '但是罪在哪里增多', set: 'flood', dur: 8.5, p: {} },
  { at: '好叫恩典也借着义作王', set: 'throne', dur: 9, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const Q = seeded(5219), RND = Array.from({ length: 400 }, () => Q());

/** 第 6、8 章也用：起伏的水面、空石座、空圈、倒水的罐子。K = roman(K0) */
export const tide = (K) => {
  const { g, at, ell, fill, haze, ink, path, poly, seg, box, gloom } = K;
  /** 一整片水：水面在 y，c 填色，w 浪线颜色 */
  const sea = (y, now, { c = 'rgba(28,74,124,1)', w = '150,204,250', amp = 1, n = 8, x0 = L, x1 = R } = {}) => { const wave = (Y, p) => { g.beginPath(); for (let x = x0; x <= x1; x += 10) g[x === x0 ? 'moveTo' : 'lineTo'](x, Y + (Math.sin(x * 0.045 + now * 1.3 + p) * 3.4 + Math.sin(x * 0.017 - now + p) * 3) * amp); }; wave(y, 0); g.lineTo(x1, 500); g.lineTo(x0, 500); g.closePath(); fill(c); wave(y, 0); ink(w, 1, 1.7); for (let m = 1; m < n; m++) { wave(y + m * 13, m * 1.7); ink(w, Math.max(0.06, 0.45 - m * 0.05), 1.3); } };
  /** 没有人坐的黑石座：(x, y) 底边正中；crack 裂开塌下去几成 */
  const throne = (x, y, z, crack = 0) => { for (const e of [-1, 1]) at(x + e * 46 * crack * z, y + 6 * crack, e * 1.15 * crack, () => { g.scale(z, z); const m = (P, f) => poly(P.map(([a, b]) => [e * a, b]), f, PALE, 1, 1.6), C = crack > 0.02; m([[C ? -3 : 0, -48], [C ? 5 : 0, -70], [0, -100], [36, -100], [36, -48]], '#1a2140'); m([[0, -100], [0, -108], [41, -108], [41, -100]], '#2d3863'); seg(e * 18, -96, e * 18, -54, PALE, 0.5, 1.1); if (!C) seg(0, -98, 0, -50, '26,33,64', 1, 3); m([[0, -14], [0, -40], [36, -40], [36, -14]], '#1f2748'); m([[0, -40], [0, -50], [32, -50], [36, -40]], '#2d3863'); m([[34, -14], [34, -72], [52, -72], [52, -14]], '#232c52'); m([[31, -72], [31, -79], [55, -79], [55, -72]], '#2d3863'); m([[0, 0], [0, -14], [66, -14], [66, 0]], '#1a2140'); }); };
  /** 熄了的光：一个空圈 */
  const out = (x, y, r, a = 1, c = PALE) => { g.beginPath(); g.arc(x, y, r, 0, TAU); ink(c, 0.85 * a, 1.5); };
  /** 半空中倒着的大水罐，罐口在 (x, y) */
  const ewer = (x, y, z) => at(x, y, 2.25, () => { g.scale(z, z); g.beginPath(); g.moveTo(-11, 0); g.lineTo(-9, 14); g.bezierCurveTo(-38, 26, -36, 66, -12, 86); g.lineTo(12, 86); g.bezierCurveTo(36, 66, 38, 26, 9, 14); g.lineTo(11, 0); g.closePath(); fill('#8a5a38'); ink('255,216,150', 1, 2); for (const h of [34, 42]) { g.beginPath(); g.moveTo(-26, h); g.quadraticCurveTo(0, h + 8, 26, h); ink('255,216,150', 0.8, 1.3); } g.beginPath(); g.moveTo(10, 8); g.quadraticCurveTo(38, 4, 29, 32); ink('255,216,150', 1, 3); });
  return { sea, throne, out, ewer };
};

const sets = (K0) => {
  const K = roman(K0), E = eden(K0), { g, at, ell, fill, hills, ink, light, path, seg, sky, dawn, haze, ground, scene, fade, poly, box, lamp, table, papyrus, road, flow, tileHouse, tomb, tree, house, cross, both, far, gloom, ledge, one, slab, step, sun, wheat, log, room } = K;
  const { sea, throne, out, ewer } = tide(K);
  /** 一块碎石，记着一件过犯 */
  const shard = (x, y, r, z = 1) => at(x, y, r, () => { poly([[-12 * z, -7 * z], [4 * z, -11 * z], [13 * z, 0], [5 * z, 10 * z], [-9 * z, 8 * z]], '#4a2230', RED, 1, 1.4); });
  /** 窄窄的金额带 */
  const band = (x, y, r, a) => { g.beginPath(); g.arc(x, y, r * 1.55, -2.62, -0.52); ink('132,88,38', a, r * 0.42); g.beginPath(); g.arc(x, y, r * 1.55, -2.62, -0.52); ink('255,214,128', a, r * 0.28); };
  return {
    peace({ s, now }) {
      const k = ramp(s, 2, 6.4), u = 1 - k; sky(0.4 + 0.6 * k); for (let n = 0; n < 8; n++) gloom(-60 + n * 74, 40 + (n % 2) * 24, 100, 0.85 * u, now + n); sun(200, 74, 20 * k + 0.01, now, k, 1.3); haze(200, 120, 220, 0.8 * k); if (u > 0.1) for (let n = 0; n < 40; n++) { const t = (now * 1.6 + RND[n]) % 1, x = lerp(-40, 460, RND[n + 40]) + t * 20; seg(x, t * 210, x + 6, t * 210 + 16, PALE, 0.6 * u, 1.3); } // 又是风又是雨、满天暗红；云散开，光照下来，海平了，船静静停着
      const y = 206; sea(y, now * (1 + u), { amp: 0.4 + 4 * u, c: 'rgba(24,58,104,1)' }); for (let n = 0; n < 26; n++) seg(200 + (RND[n] - 0.5) * 100 * (0.4 + RND[n + 30]), y + 6 + n * 3.4, 214 + (RND[n] - 0.5) * 100 * (0.4 + RND[n + 30]), y + 6 + n * 3.4, GOLD, 0.8 * k, 1.8); const r = Math.sin(now * 1.7) * 0.26 * u; at(200, y - 6 + Math.sin(now * 1.7 + 1) * 13 * u, r, () => { poly([[-66, -14], [-54, 10], [48, 10], [70, -18], [56, -8], [-52, -8]], '#5a3d26', CLAY, 1, 1.9); seg(-2, -8, -2, -84, CLAY, 1, 3); seg(-38, -78, 34, -78, CLAY, 1, 2.4); if (u > 0.5) box(-36, -78, 68, 9, '#b9a88a', FAIR, 1, 1.1); else poly([[-36, -77], [32, -77], [36, -26], [-40, -26]], '#cbb98f', FAIR, 1, 1.4); for (const x of [-34, -14, 14, 32]) both(x, -16, 6, k); });
    },
    access({ s, now }) {
      const H = 226, k = ramp(s, 0.6, 3.4), q = ramp(s, 2.6, 6.4); scene(H, 0.9, 0.5); g.fillStyle = '#18233f'; g.fillRect(L, 62, R - L, H - 62); g.beginPath(); for (let r = 0; r < 9; r++) { g.moveTo(L, 62 + r * 18.2); g.lineTo(R, 62 + r * 18.2); for (let x = L + (r % 2) * 20; x < R; x += 40) { g.moveTo(x, 62 + r * 18.2); g.lineTo(x, 80 + r * 18.2); } } ink(PALE, 0.22, 1); box(L, 52, R - L, 11, '#26335a', PALE, 1, 1.4); // 大门开了，里面满是光；他们走进去，站在里面，望着更远处的亮
      box(122, 84, 156, H - 84, '#0a1020', PALE, 1, 2); fade(k, () => { const G = g.createLinearGradient(0, 84, 0, H); G.addColorStop(0, '#5a4430'); G.addColorStop(1, '#a87438'); g.fillStyle = G; g.fillRect(124, 86, 152, H - 86); }); haze(200, 130, 200, 0.6 * k); sun(200, 128, 15, now, k); for (const e of [-1, 1]) { const w = lerp(76, 18, k); poly([[200 + e * 76, 86], [200 + e * (76 - w), 86 + 10 * k], [200 + e * (76 - w), H + 8 * k], [200 + e * 76, H]], '#5a3d26', CLAY, 1, 1.8); for (const h of [116, 192]) seg(200 + e * 76, h, 200 + e * (76 - w), h, CLAY, 0.8, 2); } g.beginPath(); g.moveTo(124, H); g.lineTo(276, H); g.lineTo(330, 292); g.lineTo(70, 292); g.closePath(); fill(`rgba(255,214,140,${0.24 * k})`); for (let n = 0; n < 7; n++) { const x0 = 60 + n * 46, x1 = 146 + n * 18; both(lerp(x0, x1, q), lerp(250, 212, q) + (n % 2) * 6 - step(now + n, q > 0 && q < 1), 7.4, q); }
    },
    bear({ s, now }) {
      const k = ramp(s, 0, 7.4), T = (x) => 236 - 96 * ease(cl((x - 20) / 360)) + Math.sin(x * 0.07) * 3, P = []; sky(0.35); for (let x = L; x <= R; x += 8) P.push([x, T(x)]); path(P); g.lineTo(R, 420); g.lineTo(L, 420); g.closePath(); fill('#18233f'); path(P); ink(PALE, 0.9, 1.5); for (let n = 0; n < 60; n++) { const t = (now * 1.8 + RND[n]) % 1, x = lerp(-80, 480, RND[n + 60]) - t * 40; seg(x, t * 230, x - 7, t * 230 + 17, PALE, 0.55, 1.2); } // 下着大雨，背着重担一步一步往上爬；灯没有灭，走过的脚印越来越稳
      const x = lerp(60, 292, k); for (let n = 0; n < 24; n++) { const u = 56 + n * 11; if (u < x - 14) { ell(u, T(u) + 3, 3.4, 1.7, -0.25); fill(`rgba(${GOLD},${0.35 + 0.6 * (n / 24)})`); } } haze(x + 26, T(x) - 30, 110, 0.9, '244,176,96'); lamp(x + 38, T(x + 38) - 12, 0.9, now); at(x - 26, T(x - 26) - 12, -0.25, () => log(0, 0, 0.9)); path([[x - 2, T(x) - 12], [x - 16, T(x) - 26], [x - 30, T(x) - 24]]); ink(CLAY, 1, 1.8); both(x, T(x) - 12 - step(now * 0.8, k < 1), 9.4, 0.5 * k); far(now, 0);
    },
    proven({ s, now }) {
      const H = 232, k = ramp(s, 0.6, 4.6), d = ramp(s, 4.6, 7.2); sky(0.8); hills(H - 14, L, R, 0.4); ground(H); haze(140, 170, 150, 0.95, '240,130,60'); poly([[74, H], [80, 168], [92, 150], [188, 150], [200, 168], [206, H]], '#4a2c26', CLAY, 1, 1.9); for (let r = 1; r < 5; r++) seg(78, 150 + r * 16, 202, 150 + r * 16, CLAY, 0.4, 1.1); poly([[116, H], [116, 206], [126, 196], [154, 196], [164, 206], [164, H]], '#160c10', CLAY, 1, 1.5); K.fire(140, H - 2, 1, now, 1); // 炉火烧着，坩埚里的石头化开，渣子浮起来烧掉，倒出来的是亮晶晶的金；天也亮了
      for (let n = 0; n < 5; n++) K.flame(104 + n * 18, 152, 20 + Math.sin(now * 5 + n) * 4, 7, now + n, '238,130,56', 0.9); g.beginPath(); g.moveTo(98, 100); g.quadraticCurveTo(100, 146, 140, 146); g.quadraticCurveTo(180, 146, 182, 100); g.closePath(); fill('#6a5a5a'); ink(FAIR, 1, 1.8); ell(140, 100, 42, 9); fill(k > 0.5 ? `rgba(255,214,120,${k})` : '#2a2026'); ink(FAIR, 1, 1.5); haze(140, 94, 70, 0.9 * k); for (let n = 0; n < 7; n++) { const q = cl(k * 1.5 - n * 0.08); at(108 + n * 11, 96 - (n % 3) * 5 - q * 20, n, () => { K.fade(1 - q, () => poly([[-8, -5], [3, -8], [9, 0], [2, 7], [-7, 5]], '#57506a', PALE, 1, 1.3)); }); if (q > 0.2 && q < 1) gloom(110 + n * 10, 84 - q * 40, 18, 0.6 * (1 - q), now + n); } haze(310, 210, 90, 0.9 * d); for (let n = 0; n < 3; n++) fade(ramp(d, n * 0.25, n * 0.25 + 0.4), () => { g.beginPath(); g.moveTo(268 + n * 36, 230); g.quadraticCurveTo(270 + n * 36, 210, 285 + n * 36, 209); g.quadraticCurveTo(300 + n * 36, 210, 302 + n * 36, 230); g.closePath(); fill('#d8a640'); ink('255,240,190', 1, 1.8); seg(276 + n * 36, 218, 286 + n * 36, 214, '255,250,226', 1, 1.6); }); dawn(0.4 * d);
    },
    pour({ s, now }) {
      const H = 238, k = ramp(s, 1, 6.6); scene(H, 0.9, 0.4); haze(200, 60, 170, 0.95); ewer(170, 70, 1.02); const X = 200; for (let n = 0; n < 7; n++) { g.beginPath(); g.moveTo(166 + n * 1.6, 72); g.bezierCurveTo(182 + n * 1.5, 86, 194 + n * 1.5 + Math.sin(now * 5 + n), 126, 195 + n * 1.7 + Math.sin(now * 6 + n), lerp(80, 196, ramp(s, 0.2, 1.2))); ink(n % 2 ? '255,240,200' : '255,212,130', 0.9, 2.6); } // 一只大罐从上面倒下来，光流到每一只空碗里，一只只都满了，人也亮了
      [[200, 214, 42], [104, 224, 32], [296, 224, 32], [30, 232, 28], [370, 232, 28], [-60, 228, 32], [460, 228, 32]].forEach(([x, y, w], n) => { const q = ramp(k, n ? 0.12 + Math.floor((n - 1) / 2) * 0.24 : 0, n ? 0.4 + Math.floor((n - 1) / 2) * 0.24 : 0.25); if (n) flow((t) => [lerp(200, x, t), lerp(192, y - 12, t) - Math.sin(Math.PI * t) * 44], now, { n: 9, k: ramp(k, 0.1 + Math.floor((n - 1) / 2) * 0.24, 0.2 + Math.floor((n - 1) / 2) * 0.24), sp: 0.5, r: 2.3 }); haze(x, y - 10, 56, 0.85 * q); K.bowl(x, y, w, '255,220,140', q); if (n) both(x + (x < 200 ? -1 : 1) * (w + 10), y - 2, 7, q); });
    },
    weak({ s, now }) {
      const k = ramp(s, 0.4, 3.6), d = ramp(s, 4, 6), H = 236; sky(0.9); poly([[L, 118], [40, 124], [92, 160], [112, 232], [288, 232], [308, 160], [360, 124], [R, 118], [R, 420], [L, 420]], '#17213e', PALE, 0.95, 1.7); g.fillStyle = '#080c1a'; g.beginPath(); g.moveTo(92, 160); g.lineTo(112, 232); g.lineTo(288, 232); g.lineTo(308, 160); g.closePath(); g.fill(); gloom(200, 206, 96, 0.9 * (1 - d), now); // 深坑底下几点快灭的光；上面那光自己下到坑里，把光给了他们，自己熄成一个空圈
      const y = lerp(46, 180, k), r = 17 * (1 - d); haze(200, y, 130, 0.9 * (1 - d)); if (r > 0.4) sun(200, y, r, now, 1); flow((t) => [200, lerp(-20, y - 20, t)], now, { n: 9, k: 1 - d, sp: 0.3 }); K.out ? 0 : out(200, 180, 17, d, GOLD); [[134, 220], [158, 226], [182, 218], [218, 226], [242, 218], [266, 224]].forEach(([x, Y], n) => { flow((t) => [lerp(200, x, t), lerp(184, Y, t)], now, { n: 3, k: ramp(s, 3.8, 4.6) * (1 - ramp(s, 6, 7)), sp: 0.6 }); light(x, Y, 7, LAMP, 0.32 * (1 - d)); one(x, Y, SOFT, 7.4 * Math.max(d, 0.01), d); });
    },
    who({ s, now }) {
      const H = 224, k = ramp(s, 1.6, 3.6), b = ramp(s, 4.6, 6); scene(H, 0.7, 0.5); haze(290, 170, 150, 0.95, '240,120,54'); tileHouse(300, H, 112, 84, 1); for (const [x, y, z] of [[258, 142, 0.9], [292, 124, 1.2], [330, 138, 1], [262, H, 1], [344, H, 1.1]]) K.fire(x, y, z, now + x, 1); light(290, 208, 7, SOFT, 0.95); // 房子烧起来，里面还困着一个人；外面的人都站着不动，只有一个往前走了几步，又停住
      [[30, 236], [56, 248], [84, 234], [22, 256]].forEach(([x, y]) => light(x - 6 * ramp(s, 0.4, 2), y, 7.4, LAMP, 0.9)); const x = lerp(112, 212, k) - 18 * b; for (let n = 0; n < 8; n++) { const u = 112 + n * 13; if (u < lerp(112, 212, k) - 8) { ell(u, 250 + (n % 2) * 4, 3.2, 1.6); fill(`rgba(${LAMP},0.8)`); } } light(x, 236 - step(now, k > 0 && k < 1), 8, LAMP, 1); flow((t) => [212 + Math.sin(t * 9) * 5, lerp(230, 130, t)], now, { n: 6, c: '255,160,90', a: 0.6 });
    },
    love({ s, now }) {
      const H = 238, k = ramp(s, 0, 5), d = ramp(s, 3.6, 7.4); sky(0.8); hills(H - 18, L, R, 0.6); ground(H - 10); poly([[96, H], [146, 206], [180, 196], [226, 196], [262, 208], [308, H]], '#1a2444', PALE, 0.9, 1.5); haze(202, 100, 130 + 110 * d, 0.5 + 0.45 * d); cross(202, 200, 160, { lit: 0.3 + 0.7 * d, now }); // 人都背着它往两边走远，身上还冒着暗红的烟；光却一直从山上追到他们背后
      for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, x = 202 + e * lerp(46 + n * 9, 78 + n * 17, k), y = 240 + (n % 3) * 9; flow((t) => [lerp(202, x, t), lerp(104, y - 8, t) - Math.sin(Math.PI * t) * 14], now, { n: 6, k: d, sp: 0.3, ph: n * 0.1 }); gloom(x + e * 6, y - 4, 32, 0.95 * (1 - 0.75 * d), now + n); one(x, y - step(now + n, k < 1), RED, 7.2, 1 - d, 0.3); both(x, y - step(now + n, k < 1), 7.2, d, SOFT, RED); }
    },
    shelter({ s, now }) {
      const H = 226, k = ramp(s, 0.2, 3.4), m = ramp(s, 1.6, 7); sky(0.6); hills(H - 14, L, R, 0.4); ground(H); for (let n = 0; n < 16; n++) { const x = lerp(-480, 1000, ((n * 0.0625 + now * 0.03) % 1)); gloom(x, 40 + (n % 3) * 26, 100, 0.95, now + n); } for (let n = 0; n < 60; n++) { const t = (now * 0.9 + RND[n]) % 1, x = lerp(L, R, RND[n + 70]); if (x > 92 && x < 308 && t > 0.5) continue; seg(x, t * 226, x + 5, t * 226 + 13, SIN, 0.9, 1.8); } // 暗红的雨横着扫过来，落不到磐石底下；人都躲进那块伸出来的大石头下面
      poly([[L, H], [L, 60], [-180, 40], [-70, 74], [20, 66], [96, 92], [180, 88], [262, 108], [318, 134], [312, 146], [262, 142], [216, 152], [172, 150], [140, 168], [126, 196], [128, H]], '#2b3a64', PALE, 1, 2); for (const [a, b, c, d] of [[-40, 100, -10, 130], [20, 90, 34, 140], [-90, 120, -70, 190], [10, 170, 30, 210]]) seg(a, b, c, d, PALE, 0.4, 1.2); for (const [a, b, c, d] of [[84, 140, 108, 124], [150, 116, 190, 112], [230, 114, 270, 124], [80, 180, 100, 172], [90, 208, 112, 200]]) seg(a, b, c, d, PALE, 0.5, 1.2); haze(220, 196, 110, 0.95 * k); [[158, 222], [184, 230], [210, 220], [236, 230], [262, 220], [286, 230]].forEach(([x, y], n) => { const q = ramp(s, 0.2 + n * 0.3, 2.4 + n * 0.3); both(lerp(430 + n * 14, x, q), y - step(now + n, q > 0 && q < 1), 7.2, q, SOFT, '150,150,180'); });
    },
    enemy({ s, now }) {
      const H = 228, k = ramp(s, 1.6, 3.6), d = ramp(s, 3.4, 6.4); scene(H, 0.9, 0.5); sun(300, 120, 19, now, 1); haze(300, 170, 160, 0.6 + 0.4 * d); const x = lerp(96, 214, d); gloom(x, 210, 70, 0.95 * (1 - d), now); // 他拿着剑和盾对着那光；剑掉了，盾倒了，他走过去，站在光旁边
      at(132, lerp(206, H + 10, k), lerp(-0.9, 0.06, k) + 1.57, () => { poly([[-3.6, -8], [-3.6, -56], [0, -66], [3.6, -56], [3.6, -8]], '#9fb0cf', '236,244,255', 1, 1.5); box(-10, -8, 20, 4, '#8a6a3a', FAIR, 1, 1.1); box(-3, -4, 6, 17, '#5a3d26', CLAY, 1, 1.1); }); at(lerp(70, 52, k), lerp(206, H + 18, k), 0, () => { const w = 28, h = lerp(30, 8, k); ell(0, 0, w, h); fill('#5c2a30'); ink(RED, 1, 2); seg(0, -h, 0, h, RED, 0.9, 1.6); seg(-w, 0, w, 0, RED, 0.9, 1.6); ell(0, 0, 5, 5 * (h / 30)); fill('#8a6a3a'); ink(FAIR, 1, 1.2); }); flow((t) => [lerp(286, x, t), lerp(134, 208, t) - Math.sin(Math.PI * t) * 10], now, { n: 9, k: ramp(s, 0.6, 2), sp: 0.3 }); both(x, 222 - step(now, d > 0 && d < 1), 10, d, SOFT, RED); far(now, 0.4);
    },
    joy({ s, now }) {
      const H = 222, k = ramp(s, 0, 5.6); scene(H, 1, 0.6); sun(200, 62, 20, now, 1, 1.2); haze(200, 160, 200, 0.6 + 0.4 * k); const lay = () => { table(200, 196, 118, 34); for (const x of [162, 200, 238]) { ell(x, 191, 13, 5.2); fill('#8a5e36'); ink(CLAY, 1, 1.4); } K.jar(182, 196, 30, 1); K.jar(220, 196, 30, 1); }; for (let i = 0; i < 28; i++) { if (i === 14) lay(); const n = i % 14, t = (n / 14) * TAU + now * 0.35 * k; if ((Math.sin(t) < 0) !== (i < 14)) continue; const q = ramp(k, n / 20, n / 20 + 0.3), X = 200 + Math.cos(t) * lerp(230, 140, q), y = 216 + Math.sin(t) * 32; both(X, y - Math.abs(Math.sin(now * 3 + n)) * 6 * q, 7.4, q); if (n % 2 === 0) flow((u) => [X + Math.sin(u * 6 + n) * 5, lerp(y - 10, y - 70, u)], now, { n: 3, k: q, a: 0.7, sp: 0.35, ph: n * 0.1 }); } // 一个个都来了，围着摆好的桌子转着圈跳
    },
    adam({ s, now }) {
      const k = ramp(s, 1.4, 3), d = ramp(s, 3.2, 6.4); E.backdrop(now, { day: 0.62 * (1 - d) + 0.02, y: 150, deep: 120, bright: 0.8 * (1 - 0.7 * d), skip: (x, u) => u > 0.12 && x > 40 && x < 380 }); E.tree('know', 226, 214, 176, now, { glow: 1 - 0.7 * d, fruit: 1 }); // 园子里，他从那棵树上摘下一颗果子；一转眼，暗红的烟从他那里漫开，园子暗了
      const x = 138, f = ramp(s, 0.4, 1.8); gloom(x, 220, 40 + 90 * d, 0.85 * d, now); for (let n = 0; n < 5; n++) gloom(lerp(x, -40 + n * 120, d), 222 + (n % 2) * 14, 70 * d, 0.6 * d, now + n); const fx = lerp(196, x + 17, f), fy = lerp(126, 214, f); if (k < 0.9) { ell(fx, fy, 6.4, 6.4); fill('#a8324a'); ink('255,170,160', 1, 1.5); seg(fx, fy - 6, fx + 3, fy - 12, '150,190,130', 1, 1.8); } else E.half(x + 18, 214, 6); light(x, 222, 10, GOLD, 1 - d); one(x, 222, RED, 10, d, 0.4);
    },
    spread({ s, now }) {
      const H = 216, k = cl(s / 6.6); scene(H, 0.7, 0.5); // 从左边那一点开始，一代传一代，一个接一个熄成空圈
      gloom(20, 214, 60, 0.95, now); one(20, 218, RED, 10, 1, 0.4); [[82, house], [160, tileHouse], [246, house], [330, tileHouse], [470, house], [560, tileHouse], [660, house]].forEach(([x, f]) => f(x, H, 58, 44, 0.9 * (1 - ramp(k, (x - 40) / 420, (x - 40) / 420 + 0.15)))); const X = 20 + 440 * k; for (let c = 0; c < 9; c++) gloom(20 + c * 46, 222 + (c % 2) * 16, 62, 0.55 * ramp(X, c * 46, c * 46 + 70), now + c); for (let n = 0; n < 5; n++) gloom(X, 190 + n * 18, 40, 0.8 * (1 - ramp(k, 0.9, 1)), now + n); for (let n = 0; n < 44; n++) { const x = 52 + ((n * 0.618034) % 1) * 350, y = 226 + RND[n] * 36, q = ramp(X, x - 14, x + 14); light(x, y, 6, LAMP, 1 - q); out(x, y, 6, q); }
    },
    reign({ s, now }) {
      const H = 220, k = ramp(s, 0.2, 4.4), d = ramp(s, 4.8, 7.4); sky(0.5); hills(H - 14, L, R, 0.5); ground(H); for (let n = 0; n < 6; n++) gloom(40 + n * 60, 90, 90, 0.8 * k, now + n); throne(190, H, 1.05); gloom(190, 150, 80, 0.6 * k, now); // 高处一张没有人坐的黑石座，四面的灯一盏盏都灭了；远处右边，才有一点新的亮
      E.tree('know', 24, H, 84, now, { glow: 0.2, fruit: 0 }); slab(352, H - 30, 0.85, { lit: 1 }); haze(352, H - 36, 60, 0.6 * k); for (let n = 0; n < 16; n++) { const x = 40 + n * 20.5, y = 236 + (n % 3) * 10, q = ramp(k, n / 22, n / 22 + 0.16); light(x, y, 6, LAMP, 1 - q); out(x, y, 6, q); } haze(352, 96, 150, 0.9 * d); sun(352, 96, 14 * d + 0.01, now, d);
    },
    ripple({ s, now }) {
      const k = cl(s / 3), d = ramp(s, 3, 7.2), P = 150; sky(0.9); hills(P, L, R, 0.7); g.fillStyle = '#132447'; g.fillRect(L, P + 2, R - L, 400); seg(L, P + 2, R, P + 2, PALE, 0.8, 1.3); // 一滴暗红落进水里，圈圈散开；一滴金光落下来，圈更大、更亮，把整片水都盖过去
      for (let n = 0; n < 4; n++) { const r = k * 120 - n * 24; if (r > 0) { ell(112, 218, r, r * 0.24); ink(RED, (1 - 0.8 * d) * (1 - r / 160), 2.2); } } gloom(112, 218, 90 * k, 0.9 * (1 - d), now); const fy = lerp(-20, 212, cl((s - 2.4) / 0.9)); if (s > 2.4 && s < 3.4) light(258, fy, 9, SOFT, 1); if (s < 0.5) light(112, lerp(130, 214, s / 0.5), 8, RED, 1); g.save(); g.beginPath(); g.rect(L, P + 3, R - L, 400); g.clip(); if (d > 0) { ell(258, 222, 620 * d, 150 * d); fill(`rgba(255,206,120,${0.3 + 0.1 * d})`); } for (let n = 0; n < 11; n++) { const r = d * 460 - n * 38; if (r > 0) { ell(258, 222, r, r * 0.24); ink('255,226,158', 0.95, 2); } } g.restore(); haze(258, 210, 200 * d, 0.8 * d); for (const [x, y] of [[60, 196], [100, 184], [150, 192], [186, 250], [96, 252], [330, 190], [300, 252], [220, 182], [366, 226]]) { const q = ramp(d, 0.2 + Math.abs(x - 258) / 420, 0.45 + Math.abs(x - 258) / 420), z = Math.max(0, 1 - Math.hypot(x - 112, (y - 218) * 3) / (k * 260 + 1)); both(x, y, 6.6, q, SOFT, LAMP); if (q < 0.1) out(x, y, 9, z); }
    },
    verdict({ s, now }) {
      const H = 224, k = ramp(s, 0.4, 2.2), d = ramp(s, 3, 6.6); scene(H, 0.7, 0.4); const cell = (x, o) => { box(x - 62, 104, 124, H - 104, '#141a30', PALE, 1, 2); box(x - 70, 94, 140, 11, '#26335a', PALE, 1, 1.4); g.beginPath(); for (let r = 1; r < 7; r++) { g.moveTo(x - 62, 104 + r * 17); g.lineTo(x + 62, 104 + r * 17); for (let c = 0; c < 5; c++) { g.moveTo(x - 50 + c * 26 - (r % 2) * 12, 87 + r * 17); g.lineTo(x - 50 + c * 26 - (r % 2) * 12, 104 + r * 17); } } ink(PALE, 0.25, 1); g.fillStyle = '#060914'; g.fillRect(x - 28, 146, 56, H - 146); fade(o, () => { g.fillStyle = '#ffd98c'; g.fillRect(x - 28, 146, 56, H - 146); }); box(x - 28, 146, 56, H - 146, 'rgba(0,0,0,0)', PALE, 1, 1.6); }; // 左边：一块石头就把门关死了。右边：石头堆成山，全化成了光，门反而开了
      cell(92, 0); const w = lerp(4, 56, k); light(94, 206, 9, LAMP, 1); box(64, 146, w, H - 146, '#5a3d26', CLAY, 1, 1.6); for (const h of [166, 200]) seg(64, h, 64 + w, h, CLAY, 0.8, 2); shard(92, 242, 0.3, 1.3); gloom(92, 240, 30, 0.7, now); cell(300, d); if (d < 1) { const v = 56 * (1 - d); box(272, 146, v, H - 146, '#5a3d26', CLAY, 1, 1.6); } for (let n = 0; n < 24; n++) { const r = n < 9 ? 0 : n < 16 ? 1 : n < 21 ? 2 : 3, i = n - [0, 9, 16, 21][r], x = 300 + (i - [8, 6, 4, 2][r] / 2) * 17, y = 246 - r * 14, q = ramp(d, RND[n] * 0.5, RND[n] * 0.5 + 0.4); fade(1 - q, () => shard(x, y - q * 30, RND[n] * 3)); haze(x, y - q * 60, 26, 0.95 * Math.sin(Math.PI * q)); } haze(300, 190, 130, 0.9 * d); if (d > 0.6) both(lerp(300, 340, ramp(s, 5.6, 7.4)), lerp(206, 236, ramp(s, 5.6, 7.4)), 8.6, ramp(d, 0.6, 1));
    },
    live({ s, now }) {
      const H = 226, k = ramp(s, 0.6, 5.4); sky(1 - 0.4 * k); dawn(0.7 * k); hills(H - 14, L, R, 0.7); ground(H); gloom(200, 120, 120, 0.8 * (1 - k), now); haze(200, 100, 260, 0.8 * k); sun(200, 60, 20, now, k, 1.3); throne(200, H, 0.8, ramp(s, 0.6, 3)); // 黑石座裂开倒下；光一份一份落到每个人那里，人人都戴上一道窄窄的金额带
      for (let n = 0; n < 11; n++) { const x = 26 + n * 35, y = 240 + (n % 2) * 14, q = ramp(k, 0.3 + (n % 5) * 0.1, 0.55 + (n % 5) * 0.1); flow((t) => [lerp(200, x, t), lerp(78, y - 16, t)], now, { n: 4, k: ramp(k, 0.1, 0.4), sp: 0.3, ph: n * 0.17 }); both(x, y, 7.6, q); band(x, y - lerp(20, 0, q), 7.6, q); }
    },
    two({ s, now }) {
      const H = 226, a = ramp(s, 0.2, 2.4), d = ramp(s, 3, 7); sky(1); hills(H - 14, L, R, 0.7); ground(H); tree(52, H + 2, 130, now, { leaf: 0 }); gloom(52, 130, 80, 0.9, now); haze(346, 130, 150, 0.95 * d); tree(346, H + 2, 60 + 80 * d, now, { fruit: 1 }); for (let n = 0; n < 9; n++) { const x = 112 + n * 22, y = 240 + (n % 3) * 9, p = ramp(a, n / 14, n / 14 + 0.3), q = ramp(d, 0.3 + (8 - n) / 16, 0.5 + (8 - n) / 16); for (let j = 0; j < 2; j++) { const t = (now * 0.2 + j / 2 + n * 0.11) % 1; gloom(lerp(60, x, t), lerp(150, y, t) - Math.sin(Math.PI * t) * 20, 20, 0.8 * p * (1 - q) * Math.sin(Math.PI * t), now + j); } flow((t) => [lerp(340, x, t), lerp(140, y - 8, t) - Math.sin(Math.PI * t) * 16], now, { n: 4, k: ramp(d, 0.1, 0.4), sp: 0.3, ph: n * 0.13 }); light(x, y, 7, LAMP, (1 - p) * (1 - q)); out(x, y, 7, p * (1 - q)); one(x, y, SOFT, 7.4 * Math.max(0.01, q), q); } // 枯树那边散出来的暗，让人一个个熄了；右边那棵树长起来，光传过来，又一个个亮了
    },
    obey({ s, now }) {
      const H = 224, k = ramp(s, 0.6, 3.4), d = ramp(s, 4, 7.6); sky(1 - 0.4 * d); dawn(0.5 * d); hills(H - 24, L, R, 0.6); ground(H - 10); for (const [x, h] of [[40, 128], [360, 134], [-60, 120], [-150, 130], [470, 124], [560, 130]]) tree(x, H, h, now); K.rock(214, 236, 70, 34); // 夜里的橄榄园，他一个人伏在石头旁边，低到地上；天亮时，光从他那里走到许多人身上
      const y = lerp(196, 226, k); haze(152, y, 100 + 130 * d, 0.95); K.glory ? 0 : 0; sun(152, y, 12, now, 0.7 + 0.3 * d); flow((t) => [lerp(152, 170, t), lerp(-20, y - 18, t)], now, { n: 9, k: ramp(s, 2.6, 4), sp: 0.24, c: SOFT }); [[56, 246], [84, 256], [112, 246], [216, 256], [250, 248], [284, 256], [318, 246], [346, 254]].forEach(([x, Y], n) => { const q = ramp(d, Math.abs(x - 152) / 300, Math.abs(x - 152) / 300 + 0.35); out(x, Y, 7, 1 - q); one(x, Y, SOFT, 7.4 * Math.max(0.01, q), q); });
    },
    grow({ s, now }) {
      const H = 206, k = ramp(s, 1.4, 6.4), a = ramp(s, 0, 1.2); scene(H, 0.8, 0.5); g.fillStyle = '#1e1c2e'; g.fillRect(L, H, R - L, 300); haze(200, 140, 150, 0.8 * a); const y = lerp(60, 150, a); slab(166, y, 1.15, { tilt: -0.05 }); slab(234, y, 1.15, { tilt: 0.05 }); // 石版立下来，照着的地里，暗红的荆棘一丛一丛冒得更多
      for (let n = 0; n < 46; n++) { const x = lerp(-300, 700, (n * 0.618) % 1), Y = 214 + RND[n] * 48, q = ramp(k, RND[n + 50] * 0.7, RND[n + 50] * 0.7 + 0.3) * (1 - 0) + (n % 9 === 0 ? 0.6 : 0), h = 30 * Math.min(1, q); if (h < 1) continue; for (const [e, u] of [[-1, 0.6], [1, 0.75], [-0.3, 1]]) { const X = x + e * h * 0.6, W = Y - h * u; g.beginPath(); g.moveTo(x, Y); g.quadraticCurveTo(x + e * h * 0.1, W + 6, X, W); ink(RED, 1, 1.9); for (let m = 1; m < 4; m++) seg(lerp(x, X, m / 4), lerp(Y, W, m / 4), lerp(x, X, m / 4) + (m % 2 ? 5 : -5), lerp(Y, W, m / 4) - 4, RED, 0.9, 1.2); } }
    },
    flood({ s, now }) {
      const k = ramp(s, 0, 1.8), d = ramp(s, 2.2, 7.6); sky(1 - 0.4 * d); dawn(0.6 * d); hills(170, L, R, 0.6); haze(200, 60, 260, 0.9 * d); sun(200, 44, 19, now, ramp(s, 1.6, 3), 1.2); const y1 = lerp(262, 206, k), y2 = lerp(330, 128, d); // 暗红的水涨上来；金色的水从上面倾下来，涨得更高更满，把它整个盖过去
      sea(y1, now, { c: 'rgba(96,30,40,1)', w: '226,110,104' }); if (d > 0) { for (let n = 0; n < 13; n++) { const x = 164 + n * 6; g.beginPath(); g.moveTo(188 + n * 2, 62); g.quadraticCurveTo(x, 110, x + Math.sin(now * 5 + n) * 3, Math.min(y1, y2)); ink(n % 2 ? '255,240,200' : '255,212,130', 0.85 * ramp(s, 2.2, 3), 3); } sea(y2, now, { c: 'rgba(196,140,58,1)', w: '255,236,180', n: 12 }); } for (let n = 0; n < 7; n++) { const x = 40 + n * 53 + (n > 2 ? 8 : 0), y = Math.min(y1, y2) - 6 + Math.sin(now * 1.3 + n) * 4; both(x, y, 7.4, d, '255,246,214'); haze(x, y, 34, 0.7 * d, '255,246,214'); }
    },
    throne({ s, now }) {
      const k = ramp(s, 0, 2.6), d = ramp(s, 2, 8); sky(1 - 0.7 * d); dawn(0.95 * d); haze(300, 90, 330, 0.95 * d); sun(300, 92, 12 + 14 * d, now, 0.5 + 0.5 * d, 1.6); hills(148, L, R, 0.8); ground(150, 0.5); throne(62, 222, 0.72, k); gloom(62, 160, 80, 0.9 * (1 - k), now); // 死的黑座塌了；一条光的河往日出那边流去，人都顺着它走
      const F = (t) => [lerp(-60, 300, t) + Math.sin(t * 6) * 34 * (1 - t), lerp(286, 152, Math.pow(t, 0.8))], P = [], Z = []; for (let n = 0; n <= 40; n++) { const t = (n / 40) * d, [x, y] = F(t), w = lerp(44, 7, t); P.push([x - w, y - w * 0.12]); Z.push([x + w, y + w * 0.12]); } if (d > 0.02) { path([...P, ...Z.reverse()]); g.closePath(); fill('rgba(255,206,120,0.9)'); ink('255,244,214', 1, 1.6); } flow((t) => { const [x, y] = F(t * d); return [x + Math.sin(t * 30) * 8 * (1 - t), y]; }, now, { n: 26, k: d, c: '255,250,232', sp: 0.12, r: 2 }); for (let n = 0; n < 9; n++) { const t = cl(lerp(-0.1, 0.92, d) - n * 0.085), [x, y] = F(t), w = lerp(44, 7, t); if (t > 0.01) both(x + (n % 2 ? 1 : -1) * (w + 12), y - 6 - step(now + n, d < 1), lerp(8, 4, t), 1); else light(200 + n * 20, 250 - (n % 3) * 9, 7, LAMP, 1 - d); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
