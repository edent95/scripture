// 《罗马书》第 6 章的画面：受洗是和他一同埋葬，又在新的生命里起来；不再作罪的奴仆；工具交给谁；罪的工钱是死，上帝的恩赐是永生。
// 光色照前几章：众人 蓝白，罪 暗红的烟，上帝与基督 金光；死 = 光熄成空圈。锁链都拉在石头上，不绑在光上。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, FAIR, IRON, RED, SIN, SOFT, roman } from './romans-1.js';
import { inner } from './romans-2.js';
import { tide } from './romans-5.js';

export const BEATS = [
  { at: '留在罪', set: 'stay', dur: 8, p: {} },
  { at: '我们这些向罪死了的人', set: 'died', dur: 7.5, p: {} },
  { at: '都是受洗归入他的死', set: 'under', dur: 8, p: {} },
  { at: '在新的生命里行事为人', set: 'rise', dur: 8.5, p: {} },
  { at: '在他复活的样子上与他联合', set: 'seed', dur: 8, p: {} },
  { at: '我们的旧人和他一同钉了十字架', set: 'nailed', dur: 8, p: {} },
  { at: '基督既然从死人中复活', set: 'once', dur: 8.5, p: {} },
  { at: '算自己向罪是死的', set: 'reckon', dur: 8, p: {} },
  { at: '不要让罪在你们必死的身体里作王', set: 'bar', dur: 7.5, p: {} },
  { at: '作不义的工具', set: 'tools', dur: 8, p: {} },
  { at: '罪不会再作你们的主', set: 'shade', dur: 7.5, p: {} },
  { at: '你们把自己交给谁', set: 'fork', dur: 8, p: {} },
  { at: '你们被交托给它的那套教导的规范', set: 'mold', dur: 8, p: {} },
  { at: '就作了义的奴仆', set: 'serve', dur: 7.5, p: {} },
  { at: '你们从前怎样', set: 'haul', dur: 8, p: {} },
  { at: '那时你们从那些事得了什么果子呢', set: 'rot', dur: 7.5, p: {} },
  { at: '就有了果子', set: 'fruit', dur: 8, p: {} },
  { at: '因为罪的工钱是死', set: 'wages', dur: 8, p: {} },
  { at: '上帝的恩赐却是', set: 'gift', dur: 9, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const Q = seeded(6143), RND = Array.from({ length: 400 }, () => Q());

const sets = (K0) => {
  const K = roman(K0), { g, at, ell, fill, hills, ink, light, path, seg, sky, dawn, haze, ground, scene, fade, poly, box, lamp, table, jar, road, flow, tileHouse, tomb, tree, house, cross, chain, both, far, gloom, ledge, one, slab, step, sun, wheat, rock, feet, leaf, bowl } = K;
  const { sea, throne, out, ewer } = tide(K), { heap } = inner(K);
  /** 打开的铁铐：一个断开的环连着一截链子 */
  const cuff = (x, y, z, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.arc(0, 0, 11, 1.95, TAU + 1.1); ink('40,48,76', 1, 7); g.beginPath(); g.arc(0, 0, 11, 1.95, TAU + 1.1); ink(IRON, 1, 4); chain(-11, 3, -17, 34, 2, { w: 2 }); }));
  /** 各样器具，(x, y) 正中 */
  const TOOL = [
    () => { seg(0, 24, 0, -4, '150,104,64', 1, 5); g.beginPath(); g.moveTo(0, -4); g.bezierCurveTo(4, -30, 30, -28, 34, -8); g.bezierCurveTo(24, -20, 10, -18, 6, -2); g.closePath(); fill('#7f8bab'); ink('236,244,255', 1, 1.4); }, // 镰刀
    () => { seg(0, 28, 0, -10, '150,104,64', 1, 4.6); poly([[-9, -10], [9, -10], [11, -26], [0, -33], [-11, -26]], '#7f8bab', '236,244,255', 1, 1.4); }, // 铲子
    () => { seg(0, 26, 0, -20, '150,104,64', 1, 5); poly([[-4, -24], [-20, -20], [-24, -10], [-3, -13]], '#7f8bab', '236,244,255', 1, 1.4); box(-5, -25, 10, 12, '#5a3d26', CLAY, 1, 1.1); }, // 锄头
    () => { seg(0, 30, 0, -14, '150,104,64', 1, 4); poly([[-6, -14], [6, -14], [9, -34], [0, -40], [-9, -34]], '#6a4a30', CLAY, 1, 1.4); }, // 桨
  ];
  const tool = (n, x, y, r, z = 1) => at(x, y, r, () => { g.scale(z, z); TOOL[n](); });
  return {
    stay({ s, now }) {
      const k = ramp(s, 1, 6.4), H = 206; sky(0.8); hills(H - 14, L, R, 0.5); ground(H); sun(320, 62, 17, now, 1); ell(170, 246, 190, 38); fill('#2a1820'); ink(SIN, 0.9, 1.6); for (let n = 0; n < 8; n++) gloom(30 + n * 40, 240 + (n % 2) * 10, 56, 0.55 + 0.35 * k, now + n); for (let n = 0; n < 7; n++) { const t = (now * 0.3 + n / 7) % 1; ell(40 + n * 40, 248 - (n % 3) * 9, 3 + t * 9, 1.6 + t * 3); ink('200,110,110', 1 - t, 1.2); } // 一池暗红的烂泥。光照着岸上，他反倒往泥里越走越深，自己越来越暗
      const x = lerp(276, 122, k), y = lerp(222, 250, k); feet(286, x + 14, 226, 0.6, 0.6, LAMP); flow((t) => [lerp(312, x, t), lerp(76, y - 12, t)], now, { n: 9, sp: 0.25, a: 1 - 0.4 * k }); light(x, y - step(now, k < 1), 9.6, LAMP, 1 - 0.6 * k); one(x, y, RED, 9, 0.5 * k, 0.2); far(now, 0.35);
    },
    died({ s, now }) {
      const k = ramp(s, 1.6, 2.4), m = ramp(s, 3, 7); sky(0.9); hills(150, L, R, 0.7); poly([[L, 176], [210, 176], [214, 200], [206, 300], [L, 300]], '#1b2848', PALE, 1, 1.6); g.fillStyle = '#070a16'; g.fillRect(214, 176, R - 214, 300); poly([[214, 176], [214, 300], [R, 300], [R, 176], [330, 176], [322, 210], [340, 300]], '#070a16', PALE, 0, 1); poly([[212, 272], [R, 272], [R, 420], [212, 420]], '#2a1820', SIN, 0.9, 1.4); gloom(330, 244, 74, 0.8, now); // 拉着大石头的粗绳断了，石头掉进深坑里；他从此往光那边走，不回头
      const sy = lerp(196, 254, ramp(s, 2, 3.2) ** 2); rock(262, sy + 26, 74, 50); if (s > 3.1 && s < 5) for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { const t = (s - 3.1) / 1.9; ell(262 + e * (34 + t * (20 + n * 12)), 274 - Math.sin(Math.PI * t) * (10 + n * 7), 3, 2.4); fill(`rgba(200,110,110,${1 - t})`); } if (k < 1) { path([[196, 176], [214, 180], [262, lerp(178, 178, k)]]); ink('206,160,106', 1, 4.6); } else { path([[150, 174], [172, 178], [194, 174], [204, 178]]); ink('206,160,106', 1, 4.6); path([[262, sy - 22], [256, sy - 40], [264, sy - 54]]); ink('206,160,106', 1, 4.6); } if (s > 1.4 && s < 2.8) haze(214, 178, 40, 0.95 * Math.sin(Math.PI * cl((s - 1.4) / 1.4))); box(136, 160, 9, 17, '#6a4a30', CLAY, 1, 1.4); sun(30, 80, 18, now, 0.4 + 0.6 * m); feet(114, lerp(114, 34, m), 180, m > 0.02 ? 1 : 0, 0.8, GOLD); both(lerp(112, 30, m), 164 - step(now, m > 0 && m < 1), 9.4, m);
    },
    under({ s, now }) {
      const k = cl(s / 7), W = 188; sky(1); hills(120, L, R, 0.7); poly([[L, 146], [30, 146], [96, 176], [160, 262], [240, 262], [304, 176], [370, 146], [R, 146], [R, 420], [L, 420]], '#1b2848', PALE, 0.9, 1.6); K.palm(8, 148, 84, 0.9); K.palm(392, 148, 78, 0.9); g.save(); g.beginPath(); path([[84, 170], [96, 176], [160, 262], [240, 262], [304, 176], [316, 170]]); g.closePath(); g.clip(); sea(W - 10, now, { c: 'rgba(28,84,138,0.96)', amp: 0.6, n: 7 }); g.restore(); // 他们一个接一个走下河，整个人没到水底下去，水面合上了
      const F = (t) => (t < 0.45 ? [lerp(-20, 74, t / 0.45), lerp(132, 152, ease(cl((t - 0.2) / 0.25)))] : [lerp(74, 200, (t - 0.45) / 0.55), lerp(152, 246, Math.pow((t - 0.45) / 0.55, 0.8))]); for (let n = 0; n < 6; n++) { const t = cl(k * 1.55 - n * 0.13) * (1 - n * 0.06), [x, y] = F(t), deep = ramp(y, 176, 214); light(x + deep * (n % 2 ? 26 : -4), y - step(now + n, k < 1) - deep * n * 5, 8, LAMP, 1 - 0.6 * deep); if (y > 172 && y < 206) for (let m = 0; m < 3; m++) { ell(x, W - 10, 10 + m * 9, 2.6 + m * 1.4); ink('200,230,255', 0.9 - m * 0.25, 1.3); } } sun(300, 52, 13, now, 0.9); far(now, 0);
    },
    rise({ s, now }) {
      const k = cl(s / 7.4), d = ramp(s, 0.6, 6.6), W = 200; sky(1 - 0.75 * d); dawn(0.95 * d); haze(310, 110, 260, 0.95 * d); sun(312, lerp(170, 66, d), 20, now, ramp(s, 0.4, 2), 1.4); hills(148, L, R, 0.8); poly([[190, 300], [214, 220], [262, 178], [R, 166], [R, 420], [190, 420]], '#1f2c4e', PALE, 0.95, 1.6); poly([[L, W], [226, W], [190, 420], [L, 420]], 'rgba(28,84,138,1)', null, 0); sea(W, now, { c: 'rgba(28,84,138,0.9)', amp: 0.7, x1: 226 }); poly([[214, 420], [190, 300], [214, 220], [262, 178], [R, 166], [R, 420]], '#1f2c4e', PALE, 0.95, 1.6); // 从水底下起来，出了水面就是金的；上了岸，迎着刚出来的太阳往前走
      road((t) => [lerp(238, 470, t), lerp(206, 178, t) + Math.sin(t * 5) * 6], () => 10, { n: 14, a: 0.8 }); for (let n = 0; n < 7; n++) { const t = cl(k * 1.5 - n * 0.13) * (1 - n * 0.075); if (t <= 0) continue; const [x, y] = t < 0.4 ? [lerp(70, 206, t / 0.4), lerp(272, 192, t / 0.4)] : [lerp(206, 392, (t - 0.4) / 0.6), lerp(192, 166, ease((t - 0.4) / 0.6)) + Math.sin(t * 9) * 3], q = ramp(y, 214, 196), up = t > 0.4 ? 1 : q; if (up < 1) out(x, y, 8, 1 - up, '190,224,255'); one(x, y - step(now + n, t > 0.4 && k < 1), SOFT, 8.4 * Math.max(0.01, up), up); if (t > 0.3 && t < 0.46) for (let m = 0; m < 6; m++) { const u = (now * 0.9 + m / 6) % 1; ell(x + (m - 2.5) * 7 * u * 2, W - Math.sin(Math.PI * u) * 24, 2, 2.6); fill(`rgba(220,240,255,${1 - u})`); } }
    },
    seed({ s, now }) {
      const H = 168, k = ramp(s, 0.4, 2.6), d = ramp(s, 2.8, 7); sky(1 - 0.35 * d); dawn(0.45 * d); hills(H - 12, L, R, 0.8); g.fillStyle = '#2a2230'; g.fillRect(L, H, R - L, 300); seg(L, H, R, H, CLAY, 1, 1.7); for (let n = 0; n < 60; n++) { const x = lerp(L, R, RND[n]), y = H + 10 + RND[n + 60] * 110; seg(x, y, x + 7, y + 2, CLAY, 0.3, 1.1); } haze(160, 120, 120, 0.9 * d); // 两粒种子落进土里，挨在一起，都黑了；然后两粒一起发芽，长成一样的两株麦子
      [[164, GOLD], [232, LAMP]].forEach(([x, c], n) => { const y = lerp(60, 226, k), a = 1 - ramp(s, 2.2, 3.2); haze(x, y, 40, 0.8 * a, c); at(x, y, 0.3, () => { ell(0, 0, 8, 13); fill(a > 0.5 ? (n ? '#8f98b8' : '#d8a640') : '#4a3a40'); ink(n ? '236,244,255' : '255,236,180', 0.5 + 0.5 * a, 1.8); seg(0, -9, 0, 9, '70,50,40', 1, 1.4); }); if (d > 0) { for (const [e, u] of [[-1, 22], [1, 26], [0.2, 34]]) { g.beginPath(); g.moveTo(x, 234); g.quadraticCurveTo(x + e * 6, 240 + u * 0.4 * d, x + e * u * 0.8 * d, 236 + u * d); ink('232,200,150', d, 1.6); } seg(x, 220, x, lerp(220, H, cl(d * 2.4)), '170,214,140', 1, 3); if (d > 0.35) for (const o of [-9, 0, 9]) wheat(x + o, H, (108 - Math.abs(o) * 2) * ramp(d, 0.35, 1), now, 1, GOLD); } }); for (let n = 0; n < 9; n++) { const x = [-300, -230, -150, -70, 20, 370, 460, 560, 680][n]; wheat(x, H, 70 * d, now, 0.6, GOLD); }
    },
    nailed({ s, now }) {
      const H = 236, k = ramp(s, 0.8, 4.4), d = ramp(s, 4.2, 7); sky(0.85); hills(H - 16, L, R, 0.6); ground(H - 8); poly([[84, H], [138, 206], [176, 196], [226, 196], [266, 208], [316, H]], '#1a2444', PALE, 0.9, 1.5); haze(200, 110, 190, 0.35 + 0.6 * d); cross(200, 200, 166, { lit: 0.3 + 0.6 * d, now }); // 套在他们脚边的铁铐，一副一副挂到那木头上去了；人都自由了
      [[40, 240, 158], [84, 252, 176], [318, 252, 224], [362, 240, 242]].forEach(([x, y, tx], n) => { const q = ease(cl(k * 1.6 - n * 0.2)), X = lerp(x + 16, tx, q), Y = lerp(y + 6, 96, q) - Math.sin(Math.PI * q) * 30; if (q < 0.03) { both(x, y - 12, 8, 0); } else both(x + (x < 200 ? -10 : 10) * d, y - 12 - Math.abs(Math.sin(now * 3 + n)) * 7 * d, 8, d); if (q > 0.96) seg(tx, 76, tx, 86, IRON, 1, 2.4); cuff(X, Y, 1, 1); }); far(now, 0.4);
    },
    once({ s, now }) {
      const H = 228, k = ramp(s, 0.4, 3.4), d = ramp(s, 3, 7.6); sky(1 - 0.6 * k); dawn(0.8 * k); hills(H - 14, L, R, 0.8); ground(H); tomb(92, H, 0.9, 1, 1); throne(330, H, 0.7, ramp(s, 3.4, 5.6)); haze(210, 90, 240, 0.95 * k); sun(lerp(92, 210, k), lerp(206, 82, k), 22, now, 1, 1.5); for (let n = 0; n < 7; n++) { const t = (now * 0.16 + n / 7) % 1, a = TAU * (n / 7); gloom(lerp(330, 210 + Math.cos(a) * 96, t), lerp(180, 100 + Math.sin(a) * 60, t), 34, 0.8 * (1 - d) * Math.sin(Math.PI * t), now + n); } // 从坟里出来的光升到高处，黑座那边的烟伸过来，一碰到就散；黑座自己塌了
      [[30, 246], [66, 254], [104, 246], [180, 254], [216, 246], [250, 254]].forEach(([x, y], n) => both(x, y, 7.4, ramp(d, n * 0.1, n * 0.1 + 0.4)));
    },
    reckon({ s, now }) {
      const W = 168, k = ramp(s, 0.8, 5.6); sky(1); hills(W - 6, L, R, 0.9); haze(200, 90, 200, 0.5 + 0.5 * k); sun(200, 44, 17, now, 1); sea(W, now, { c: 'rgba(16,38,74,1)', amp: 0.35, n: 9 }); gloom(200, 238, 90, 0.85 * k, now); // 水上面，他在光里活着；水里的倒影，是一个熄了的空圈
      both(200, 138, 12 + 3 * k, k); haze(200, 138, 90 * k + 10, 0.8 * k); flow((t) => [200 + Math.sin(t * 6) * 5, lerp(66, 122, t)], now, { n: 6, k, sp: 0.35 }); light(200, 214, 12, LAMP, 0.7 * (1 - k)); out(200, 214, 14, k, '170,180,210'); poly([[140, W - 2], [150, W - 14], [250, W - 14], [262, W - 2]], '#26335a', PALE, 1, 1.5); for (let n = 0; n < 5; n++) seg(150 + n * 22, W + 8 + n % 2 * 6, 166 + n * 22, W + 8 + n % 2 * 6, PALE, 0.5, 1.2);
    },
    bar({ s, now }) {
      const H = 230, k = ramp(s, 1.6, 3.6), d = ramp(s, 3.6, 6.6); scene(H, 0.7, 0.4); for (let n = 0; n < 7; n++) gloom(lerp(20 + n * 24, -40 + n * 18, d), 170 + (n % 3) * 26, 70, 0.95 - 0.4 * d, now + n); throne(62, H, 0.62); box(176, 86, 300, H - 86, '#2a2136', CLAY, 1, 2); box(166, 76, 320, 11, '#5e382c', CLAY, 1, 1.6); haze(310, 160, 150, 0.6 + 0.35 * d); lamp(352, 152, 1, now); K.table(350, 156, 60, H - 156); // 黑座带着暗红的烟逼到门口；他把门推上，横上门闩，屋里还是亮的
      if (k < 1) for (let n = 0; n < 4; n++) gloom(196 + n * 12, 200, 40, 0.8 * (1 - k), now + n); g.fillStyle = '#0a0c18'; g.fillRect(172, 142, 14, H - 142); box(172, 142, lerp(4, 14, k), H - 142, '#6a4a30', CLAY, 1, 1.6); poly([[186, 142], [186 + 52 * (1 - k), 150], [186 + 52 * (1 - k), H + 8], [186, H]], '#6a4a30', CLAY, 1, 1.6); const b = ramp(s, 3.4, 4.6); fade(b, () => { box(168, lerp(150, 184, b), 40, 9, '#8a6038', FAIR, 1, 1.5); }); both(lerp(300, 226, ramp(s, 0.4, 2.4)) + 26 * d, 220, 9.6, d);
    },
    tools({ s, now }) {
      const H = 234, k = ramp(s, 1.4, 5.6); scene(H, 0.8, 0.4); gloom(76, 180, 100, 0.95 * (1 - 0.5 * k), now); haze(306, 160, 150, 0.95 * k); sun(306, 50, 15, now, 0.3 + 0.7 * k); ledge(76, H, 130, 20); ledge(308, H, 196, 20); // 同样的几件器具，原来丢在暗红的烟里；一件件交到光这边，派上了用场
      for (let n = 0; n < 4; n++) { const q = ease(cl(k * 1.7 - n * 0.22)), x0 = 14 + n * 42, x1 = 230 + n * 52, x = lerp(x0, x1, q), y = lerp(184, 180, q) - Math.sin(Math.PI * q) * 54; haze(x, y, 34, 0.85 * q); tool(n, x, y, lerp([1.1, -0.9, 1.3, -1.1][n], 0, q), 1.05); if (q < 0.5) gloom(x, y, 30, 0.6 * (1 - 2 * q), now + n); } both(186, 238, 9, k); [[222, 250], [262, 256], [350, 256], [386, 248]].forEach(([x, y]) => light(x, y, 7, SOFT, ramp(k, 0.6, 1)));
    },
    shade({ s, now }) {
      const H = 232, k = ramp(s, 0.8, 5); scene(H, 0.9, 0.5); at(84, H, 0.24, () => slab(0, -76, 2.5, {})); g.fillStyle = '#111a35'; g.fillRect(L, H, R - L, 200); seg(L, H, R, H, PALE, 0.6, 1.2); poly([[20, H], [176, H], [226, 262], [-10, 262]], 'rgba(3,5,14,0.6)', PALE, 0, 1); haze(306, 120, 170, 0.95 * (0.4 + 0.6 * k)); sun(306, 54, 20, now, 1, 1.3); for (let n = 0; n < 26; n++) { const t = (now * 0.24 + RND[n]) % 1; light(236 + RND[n + 40] * 150, lerp(78, 244, t), 2.3, GOLD, Math.sin(Math.PI * t) * (0.4 + 0.6 * k)); } // 大石版的影子罩着他们；他们从影子底下走出来，走进洒下来的光里
      for (let n = 0; n < 5; n++) { const q = ramp(s, 0.4 + n * 0.4, 3.6 + n * 0.5), x = lerp(150 - n * 24, 372 - n * 32, q); both(x, 238 + (n % 2) * 10 - step(now + n, q > 0 && q < 1), 8, ramp(q, 0.45, 0.9), SOFT, '140,150,180'); }
    },
    fork({ s, now }) {
      const k = ramp(s, 1, 7); sky(0.9); hills(140, L, R, 0.7); ground(142, 0.4); const S = (t) => [200, lerp(296, 232, t)], A = (t) => [lerp(200, 52, t) - Math.sin(Math.PI * t) * 14, lerp(232, 166, t)], B = (t) => [lerp(200, 340, t) + Math.sin(Math.PI * t) * 14, lerp(232, 166, t)]; for (const [f, a, b] of [[A, 17, 9], [B, 17, 9], [S, 20, 17]]) road(f, (t) => lerp(a, b, t), { n: 14 }); tomb(44, 168, 0.52, 1, 0); gloom(48, 150, 80, 0.95, now); tileHouse(346, 164, 64, 48, 1); tree(396, 166, 70, now, { fruit: 1 }); haze(350, 136, 100, 0.95); sun(346, 76, 13, now, 1); // 一条路分成两条：一条通到黑洞洞的坟，一条通到亮着的家；走哪条，就到哪里
      for (let n = 0; n < 5; n++) { const a = cl(k * 1.35 - n * 0.09) * (1 - n * 0.08), [x, y] = A(a), [u, v] = B(a); light(x, y - 9 - step(now + n, k < 1), 7.2 - a, LAMP, 1 - a); one(x, y - 9, RED, 7.2 - a, 0.9 * a * (1 - 0.7 * ramp(a, 0.8, 1)), 0.3); both(u, v - 9 - step(now + n + 1, k < 1), 7.2 - a, a); }
    },
    mold({ s, now }) {
      const H = 224, p = ramp(s, 0.6, 3), o = ramp(s, 3.4, 5.4), l = ramp(s, 5.2, 7); scene(H, 0.7, 0.4); ledge(200, H, 220, 30); haze(200, 160, 150, 0.6 + 0.35 * l); const u = 62 * o; // 灯是用两半陶模子压出来的：光泥倒进去，模子一开，里面就是一盏一样的灯，点着了
      for (const e of [-1, 1]) at(200 + e * u, H - 32, e * 0.22 * o, () => { g.beginPath(); g.roundRect(e < 0 ? -62 : 0, -66, 62, 66, 7); fill('#7a5038'); ink(CLAY, 1, 2); if (o > 0.05) { g.beginPath(); g.ellipse(0, -32, 34, 18, 0, e < 0 ? Math.PI / 2 : -Math.PI / 2, e < 0 ? Math.PI * 1.5 : Math.PI / 2); g.closePath(); fill('#3a241c'); ink(CLAY, 1, 1.3); } path([[e * 60, -50], [e * 52, -46], [e * 56, -36]]); ink(CLAY, 0.6, 1.1); }); if (o < 0.05) { seg(200, H - 98, 200, H - 32, CLAY, 1, 1.4); poly([[190, H - 98], [210, H - 98], [204, H - 88], [196, H - 88]], '#3a241c', CLAY, 1, 1.2); } if (p > 0 && o < 0.1) { fade(1 - ramp(s, 2.9, 3.4), () => { ewer(176, 84, 0.72); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(172 + n * 2, 84); g.quadraticCurveTo(190 + n, 88, 198 + n * 1.4, lerp(88, H - 92, cl(p * 4))); ink('255,212,130', 1, 3); } }); haze(200, H - 60, 60, 0.7 * p); } if (o > 0.1) lamp(206, H - 36, 1.35, now, l); both(56, 226, 9, l); both(346, 226, 9, l);
    },
    serve({ s, now }) {
      const H = 224, k = cl((s - 1.9) / 5.3); scene(H, 0.95, 0.6); gloom(-10, 190, 90, 0.9, now); cuff(34, H + 14, 1.1); box(92, H - 34, 56, 34, '#26335a', PALE, 1, 1.7); ell(120, H - 34, 28, 7); fill('#0c1730'); ink(PALE, 1, 1.5); seg(98, H - 36, 98, H - 88, '150,104,64', 1, 4); seg(142, H - 36, 142, H - 88, '150,104,64', 1, 4); seg(94, H - 88, 146, H - 88, '150,104,64', 1, 4.4); // 铁铐丢在后头。他现在从井里打水，一罐一罐替人倒满
      const T = (k * 3) % 1, m = Math.floor(k * 3 - 1e-6), x = k >= 1 ? 340 : 160 + (T < 0.6 ? ease(T / 0.6) : 1 - ease((T - 0.6) / 0.4)) * (70 + m * 46); seg(120, H - 88, 120, H - 50 + Math.sin(now * 2) * 6, CLAY, 1, 1.5); jar(120, H - 40 + Math.sin(now * 2) * 6, 22, 1); for (let n = 0; n < 3; n++) { const X = 246 + n * 46, q = ramp(k, n / 3 + 0.18, n / 3 + 0.26); jar(X, 250, 40, 1); haze(X, 214, 34, 0.9 * q); if (q > 0) { ell(X, 211, 7, 2.4); fill(`rgba(170,220,255,${q})`); } both(X + 22, 240, 7.4, q); } const w = ramp(s, 0.5, 1.9), X0 = lerp(56, x, w); both(X0, 226 - step(now, k < 1), 9.6, w); if (w >= 1) jar(x + 18, 228, 26, 1); sun(300, 60, 14, now, 0.3 + 0.7 * k); feet(60, 156, 244, w, 0.7, GOLD);
    },
    haul({ s, now }) {
      const H = 228, a = ramp(s, 0, 2.8), k = ramp(s, 3, 7.4); scene(H, 0.9, 0.5); ell(56, 246, 74, 20); fill('#05070f'); ink(SIN, 0.9, 1.7); gloom(56, 222, 90, 0.95, now); for (let n = 0; n < 3; n++) { const t = cl(a * 1.5 - n * 0.22), x = lerp(178 + n * 22, 62, t), y = lerp(222, 246, t) - Math.sin(Math.PI * t) * 12; if (t < 0.99) box(x - 10, y - 8, 20, 14, '#33457a', PALE, 1, 1.3); } const B = Math.floor(k * 12); for (let n = 0; n < B; n++) { const r = Math.floor(n / 4), c = n % 4; box(252 + c * 30 + (r % 2) * 5, H - 17 - r * 17, 30, 17, '#3a4a7c', FAIR, 1, 1.4); } haze(318, 170, 140, 0.95 * k); if (k > 0.9) { fade(ramp(k, 0.9, 1), () => { box(246, H - 60, 134, 9, '#5a4030', CLAY, 1, 1.5); box(302, H - 36, 22, 36, '#ffd98c', CLAY, 1, 1.4); box(350, H - 40, 11, 11, '#ffd98c', CLAY, 1, 1.2); }); } // 从前他把石头一块块搬进黑坑里；现在一样地搬，却砌起一座亮着的房子
      const T = (k * 4) % 1, x = s < 3 ? 112 + Math.sin(s * 4) * 34 : 168 + Math.sin(T * Math.PI) * 62; if (k > 0 && k < 1) box(x + 10, 208, 20, 14, '#33457a', PALE, 1, 1.3); light(x, 226 - step(now, true), 9.4, LAMP, 1 - k); one(x, 226 - step(now, true), RED, 9.4, 0.5 * (1 - ramp(s, 2.6, 3.6)), 0.3); one(x, 226 - step(now, k < 1), SOFT, 9.4 * Math.max(k, 0.01), k);
    },
    rot({ s, now }) {
      const H = 228, k = ramp(s, 0.6, 6); scene(H, 0.7, 0.4); gloom(200, 120, 140, 0.4 + 0.5 * k, now); tree(200, H + 4, 172, now, { leaf: 0 }); for (let n = 0; n < 46; n++) { const q = cl(k * 1.5 - RND[n] * 0.5), a = RND[n + 40] * TAU, r = Math.sqrt(RND[n + 80]) * 66, x = 200 + Math.cos(a) * r + Math.sin(q * 6 + n) * 9 * q, y = lerp(108 + Math.sin(a) * r * 0.62, H + 8 + RND[n + 120] * 16, ease(q)); leaf(x, y, a + q * 4, 0.85, q > 0.02 ? '150,100,80' : '150,180,110', 1); } // 树上的果子一颗颗发黑、掉下来，摔在地上只剩一堆烂的；叶子也落光了
      for (let n = 0; n < 11; n++) { const a = n * 2.4, w = 26 + (n % 4) * 14, x = 200 + Math.cos(a) * w, y0 = 112 + Math.sin(a) * w * 0.6, b = cl(k * 2.2 - RND[n] * 0.6), f = ease(cl(k * 1.9 - 0.5 - RND[n] * 0.4)), y = lerp(y0, H + 14 + (n % 3) * 7, f); ell(x, y, 8, 8 - 3.4 * ramp(f, 0.9, 1)); fill(b > 0.5 ? '#2c1a22' : '#a8324a'); ink(b > 0.5 ? '150,90,96' : '255,170,160', 1, 1.5); if (f > 0.95) gloom(x, y - 6, 18, 0.5, now + n, '110,84,96'); } light(66, 232, 9, LAMP, 1 - 0.65 * k); light(338, 232, 9, LAMP, 1 - 0.65 * k);
    },
    fruit({ s, now }) {
      const H = 224, k = ramp(s, 0.2, 5); sky(1 - 0.4 * k); dawn(0.55 * k); hills(H - 14, L, R, 0.8); ground(H); sea(252, now, { c: 'rgba(40,110,160,0.95)', w: '200,236,255', amp: 0.5, n: 4 }); haze(200, 130, 190, 0.9 * k); tree(200, H + 4, 70 + 116 * k, now); for (let n = 0; n < 15; n++) { const a = n * 2.4, r = 24 + (n % 4) * 15, q = ramp(k, 0.45 + (n % 5) * 0.08, 0.7 + (n % 5) * 0.07), x = 200 + Math.cos(a) * r, y = 116 + Math.sin(a) * r * 0.62; haze(x, y, 20, 0.8 * q); ell(x, y, 7.4 * q, 7.4 * q); fill('#f0b84a'); ink('255,244,204', q, 1.6); } [[56, 234], [96, 240], [300, 240], [342, 234]].forEach(([x, y], n) => { const q = ramp(s, 4.6 + n * 0.3, 6 + n * 0.3); both(x, y, 8.4, q); if (q > 0) { const X = lerp(200 + (x - 200) * 0.3, x + 15, q), Y = lerp(130, y, q); ell(X, Y, 6, 6); fill('#f0b84a'); ink('255,244,204', 1, 1.5); } }); // 水边的树长高了，结满发亮的果子，人人手里都分到一颗
    },
    wages({ s, now }) {
      const H = 230, k = cl(s / 5) * 4, d = ramp(s, 4.8, 7); scene(H, 0.6, 0.3); gloom(110, 130, 140, 0.95, now); box(36, 172, 190, 11, '#5a2c30', RED, 1, 1.8); for (const x of [50, 212]) seg(x, 183, x, H + 8, RED, 1, 4); for (let n = 0; n < 4; n++) { const q = cl(k - n), x = 82 + n * 36, y = 166 - 34 * (1 - ease(q)); fade(q, () => { for (let m = 0; m < 4; m++) { ell(x + (m % 2) * 2, y + 1 - m * 6, 13, 4.6); fill('#120c14'); ink(RED, 1, 1.4); } }); } // 桌上发工钱，发下来的一枚一枚都是黑的；每发一枚，他就暗一截，最后只剩一个空圈
      const a = 1 - k / 4; haze(300, 214, 70, 0.6 * a, LAMP); light(300, 216, 13, LAMP, Math.max(0, a)); out(300, 216, 14, 1 - a); if (d > 0) gloom(300, 216, 60, 0.7 * d, now); for (let n = 0; n < 4; n++) { const t = cl((k - n) * 1.2); if (t > 0 && t < 1) gloom(lerp(82 + n * 36, 300, t), lerp(166, 214, t) - Math.sin(Math.PI * t) * 24, 24, 0.9, now); } far(now, 0.25);
    },
    gift({ s, now }) {
      const H = 214, k = ramp(s, 0.4, 3), d = ramp(s, 2.4, 8); sky(1 - 0.7 * d); dawn(0.95 * d); haze(200, 80, 320, 0.95 * d); sun(200, 60, lerp(12, 24, d), now, 1, 1.5); hills(H - 14, L, R, 0.8); ground(H); for (let n = 0; n < 34; n++) { const x = lerp(-440, 840, (n * 0.618) % 1), y = H + 6 + (n % 5) * 13, q = ramp(d, Math.abs(x - 200) / 900, Math.abs(x - 200) / 900 + 0.4); if (Math.abs(x - 200) > 70 && q > 0.03) wheat(x, y, 34 * q, now, 0.9, '170,220,150'); } tree(38, H + 4, 124 * d, now, { fruit: 1 }); tree(362, H + 4, 124 * d, now, { fruit: 1 }); // 上面的光落到干地上，涌出一眼活泉，水一直流，两岸全活了；人都围过来
      flow((t) => [200, lerp(88, 206, t)], now, { n: 9, k, sp: 0.3, r: 2.8 }); ell(200, 246, 40 + 100 * d, 9 + 19 * d); fill('#2f7fb4'); ink('214,242,255', 1, 1.8); K.rock(200, 236, 104, 58); const o = ramp(s, 1.6, 4); poly([[194, 190], [200, 183], [207, 190], [204, 197], [197, 197]], '#070b18', PALE, 1, 1.2); for (let n = 0; n < 9; n++) { const u = (n - 4) / 4; g.beginPath(); g.moveTo(200 + u * 4, 192); g.bezierCurveTo(200 + u * 8, 204, 200 + u * 18 + Math.sin(now * 5 + n) * 1.5, 220, 200 + u * 24, lerp(192, 248, o)); ink(n % 2 ? '224,246,255' : '130,200,244', o, 3.2); } for (let m = 1; m < 4; m++) { const t = (now * 0.3 + m / 3) % 1; ell(200, 247, (40 + 100 * d) * t, (9 + 19 * d) * t); ink('224,246,255', (1 - t) * d, 1.3); } [[36, 252], [66, 234], [98, 226], [302, 226], [334, 234], [366, 252], [-30, 240], [432, 240]].forEach(([x, y], n) => { const q = ramp(d, 0.2 + (n % 4) * 0.1, 0.6 + (n % 4) * 0.1); both(lerp(x + (x < 200 ? -30 : 30), x, q), y - step(now + n, q > 0 && q < 1), 8.4, q); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
