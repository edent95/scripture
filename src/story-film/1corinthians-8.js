// 《哥林多前书》第 8 章的画面：祭过偶像的肉能不能吃，知识和爱。没有情节，只画保罗自己举的东西和他说的关系。
// 光色同第 13、5 章：保罗 橙加一圈，众人 蓝白，基督与爱 金，上帝 高处一大团暖白的光，不画样子；良心软弱的那位弟兄 = 小一点、淡一点的蓝白光。物件从第 5 章拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, FAIR, RED, props } from './1corinthians-5.js';

export const BEATS = [
  { at: '说到祭过偶像', set: 'altar', dur: 8, p: {} },
  { at: '知识叫人自高自大', set: 'build', dur: 8, p: {} },
  { at: '以为自己知道了什么', set: 'know', dur: 6.5, p: {} },
  { at: '就是上帝所认识的', set: 'know', dur: 7, p: { known: 1 } },
  { at: '偶像在世上算不得什么', set: 'idol', dur: 7.5, p: {} },
  { at: '许多的神、许多的主', set: 'many', dur: 7, p: {} },
  { at: '只有一位上帝，就是父', set: 'all', dur: 8, p: {} },
  { at: '也只有一位主', set: 'all', dur: 7, p: { lord: 1, cu: 1 } },
  { at: '一向拜惯了偶像', set: 'weak', dur: 7.5, p: {} },
  { at: '不吃也不少什么', set: 'equal', dur: 7, p: {} },
  { at: '软弱的人的绊脚石', set: 'stone', dur: 7.5, p: {} },
  { at: '在偶像的庙里坐席', set: 'shrine', dur: 6.5, p: {} },
  { at: '岂不是要壮起胆来', set: 'shrine', dur: 7.5, p: { enter: 1, cu: 1 } },
  { at: '因你的知识灭亡了', set: 'lost', dur: 7.5, p: {} },
  { at: '就是得罪基督', set: 'wound', dur: 7, p: {} },
  { at: '我就永远不吃肉', set: 'never', dur: 8, p: {} },
];
const START = { altar: { x: 0 }, build: { x: 0 }, know: { known: 0 }, idol: { x: 0 }, many: { x: 0 }, all: { lord: 0 }, weak: { x: 0 }, equal: { x: 0 }, stone: { x: 0 }, shrine: { enter: 0 }, lost: { x: 0 }, wound: { x: 0 }, never: { x: 0 } };

const MEAT = '236,150,120', SIDE = [[-300, 40, 46], [-236, 52, 62], [-176, 36, 40], [470, 44, 52], [530, 36, 40], [592, 56, 66], [660, 42, 48]];
const BITS = (() => { const q = seeded(39); return Array.from({ length: 64 }, () => [q() * 2 - 1, q(), q()]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, palm, path, rage, ring, seg, sky } = K, P = props(K);
  const { poly, box, haze, ground, fade, love, paul, flame, lamp, loaf, house, room, idol, steps } = P;
  const town = (y, a = 0.4) => { for (const [x, w, h] of SIDE) house(x, y, w, h, a); };
  const land = (H, clear = 0.9, t = true) => { sky(clear); hills(H - 6, L, R, 0.6); ground(H - 4); if (t) town(H); };
  /** 一块带骨头的肉 */
  const meat = (x, y, z = 1, a = 1) => fade(a, () => at(x, y, -0.18, () => { g.scale(z, z); seg(9, -6, 21, -8, FAIR, 1, 3.4); for (const d of [-2.4, 2]) { ell(22, -8 + d, 2.6, 2.2); fill(`rgba(${FAIR},1)`); } g.beginPath(); g.moveTo(-15, -4); g.bezierCurveTo(-16, -16, 2, -18, 11, -9); g.quadraticCurveTo(14, -5, 9, -2); g.bezierCurveTo(0, 4, -13, 4, -15, -4); g.closePath(); fill('#6e3430'); ink(MEAT, 1, 1.3); g.beginPath(); g.moveTo(-10, -6); g.quadraticCurveTo(-3, -13, 6, -8); ink(MEAT, 0.7, 1); g.beginPath(); g.moveTo(-9, -1.5); g.quadraticCurveTo(-1, -6, 7, -4); ink(MEAT, 0.5, 0.9); }));
  const dish = (x, y, w) => { ell(x, y, w, w * 0.26); fill('#4a3428'); ink(CLAY, 1, 1.4); ell(x, y - 1, w * 0.78, w * 0.17); ink(CLAY, 0.45, 0.8); };
  const table = (x, y, w, H) => { box(x - w / 2, y, w, 8, '#4a3428', CLAY, 1, 1.3); for (const d of [-1, 1]) seg(x + d * (w / 2 - 10), y + 8, x + d * (w / 2 - 10), H, CLAY, 0.9, 2.8); };
  /** 祭坛：石台，上面烧着火 */
  const altar = (x, y, now) => { box(x - 28, y - 44, 56, 44, '#33446f', LAMP, 1, 1.4); box(x - 34, y - 52, 68, 9, '#3b4668', LAMP, 1, 1.4); box(x - 34, y - 6, 68, 8, '#3b4668', LAMP, 1, 1.2); haze(x, y - 66, 60, 0.8, '244,150,80'); for (let n = 0; n < 5; n++) flame(x + (n - 2) * 9, y - 52, 28 - Math.abs(n - 2) * 6 + Math.sin(now * 5 + n * 2) * 3, 5.5, now * 4 + n, '244,150,80', 0.8); for (let n = 0; n < 12; n++) { const t = (now * 0.13 + n / 12) % 1; ell(x + Math.sin(t * 7 + n) * (4 + t * 12), y - 76 - t * 110, 2.4 + t * 4, 2 + t * 3); fill(`rgba(${PALE},${0.24 * Math.sin(Math.PI * t)})`); } };
  /** 希腊式的神庙：台阶、六根石柱、三角的山墙。中间看得见里面 */
  const fane = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); for (let n = 0; n < 3; n++) box(-112 + n * 7, -7 * (n + 1), 224 - n * 14, 7, '#26304f', PALE, 0.9, 1.1); box(-88, -118, 176, 97, '#0d1328', PALE, 0.6, 1); for (const q of [-86, -52, 52, 86]) { box(q - 8, -110, 16, 89, '#33446f', LAMP, 1, 1.2); for (const m of [-3.6, 0, 3.6]) seg(q + m, -108, q + m, -23, LAMP, 0.35, 0.8); box(q - 11, -117, 22, 7, '#3b4668', LAMP, 1, 1.1); } box(-102, -129, 204, 12, '#33446f', LAMP, 1, 1.4); for (let q = -94; q < 98; q += 17) { box(q, -127, 6, 8, null, LAMP, 0.6, 0.8); } poly([[-108, -129], [0, -166], [108, -129]], '#26304f', LAMP, 1, 1.5); poly([[-84, -133], [0, -160], [84, -133]], null, LAMP, 0.45, 0.9); });
  /** 良心软弱的那位弟兄；stain 被玷污了多少 */
  const frail = (x, y, r = 6.5, stain = 0, a = 0.8) => { light(x, y, r, LAMP, a); if (stain > 0.01) { ell(x + r * 0.2, y + r * 0.2, r * 0.75 * stain, r * 0.75 * stain); fill(`rgba(120,40,44,${0.95 * stain})`); ring(x, y, r + 2, RED, 0.8 * stain, 1.2); } };

  return {
    // 肉先摆在石像面前，献过了，再端到人家的桌上
    altar({ s, now }) {
      const H = 232; land(H, 0.7, false); fane(100, H + 2, 1.12); idol(100, H - 21, 1.25); altar(196, H + 6, now); table(330, 196, 100, H + 8); for (const [x, w, h] of SIDE) if (x > 0) house(x, H, w, h, 0.4);
      const X = [310, 332, 354]; X.forEach((x, n) => { const k = ramp(s, 1 + n * 1.4, 3.4 + n * 1.4); meat(lerp(196, x, k), lerp(180, 195, k) - Math.sin(Math.PI * k) * 46, 1.05); }); [[300, 222], [330, 232], [362, 222], [378, 206]].forEach(([x, y]) => light(x, y, 5.6, LAMP, 1));
    },
    // 左边：知识越吹越胀，里面是空的；右边：爱一块一块砌起一间屋
    build({ s, now }) {
      const H = 236; land(H, 0.9, false); const k = ramp(s, 0.4, 4.6), q = lerp(8, 66, k) + Math.sin(now * 1.6) * k * 1.6, cy = 214 - q; haze(92, cy, q * 1.5, 0.35 * k, LAMP); ell(92, cy, q, q); fill(`rgba(20,32,62,${0.75 * k})`); ink(LAMP, 1, 1.7); g.beginPath(); g.arc(92, cy, q * 0.78, 3.5, 4.4); ink(FAIR, 0.9 * k, 2.6); g.beginPath(); g.arc(92, cy, q * 0.78, 0.5, 1.1); ink(FAIR, 0.5 * k, 1.5); light(92, cy, 4, LAMP, 1);
      const N = 49, n0 = cl(s / 6.6) * N; for (let n = 0; n < N; n++) { const row = Math.floor(n / 7), c = n % 7, t = cl(n0 - n); if (t <= 0) break; if (row < 4 && (c === 3)) continue; const x = 206 + c * 24 + (row % 2 && c > 0 && c < 6 ? 4 : 0), y = H - 13 - row * 13; box(x, y - (1 - t) * 26, 23, 12, '#5b4334', CLAY, t, 1.2); } const nn = Math.min(N - 1, Math.floor(n0)), hx = 218 + (nn % 7) * 24, hy = H - 40 - Math.floor(nn / 7) * 13; if (n0 >= N) { box(198, H - 101, 184, 9, '#4a3428', GOLD, 1, 1.5); haze(290, H - 26, 40, 0.9); for (const [x, y] of [[284, H - 10], [297, H - 14]]) light(x, y, 5, LAMP, 1); love(290, H - 124, 11, now); } else love(hx, hy - 12, 11, now);
    },
    // 他提着一盏小灯，只照得见脚边一小块；后来才看见，高处的光早就把他整个罩着
    know({ s, now, p, B }) {
      const H = 230, k = p.known; sky(lerp(0.25, 1, k)); hills(H - 6, L, R, lerp(0.15, 0.8, k)); g.fillStyle = '#0d1428'; g.fillRect(L, H - 4, R - L, 500); if (k > 0) fade(k, () => ground(H - 4)); const x = B.p.known ? 200 : 200 + Math.sin(now * 0.7) * 34 * ramp(s, 0, 1.5);
      fade(1 - k * 0.6, () => { g.save(); g.beginPath(); g.ellipse(x - 6, H + 4, 62, 26, 0, 0, TAU); g.clip(); haze(x - 6, H, 70, 1.1, '244,176,96'); for (let n = 0; n < 16; n++) { ell(60 + n * 19, H + 2 + (n * 7) % 18, 4, 2.4); ink(CLAY, 0.95, 1); } g.restore(); }); fade(0.16 + 0.84 * k, () => { palm(60, H, 92, 1); palm(348, H, 104, 1); house(-60, H, 80, 80, 1); house(446, H, 86, 92, 1); house(120, H - 2, 44, 46, 1); house(290, H - 2, 48, 52, 1); });
      if (k > 0.01) { haze(200, 60, 210, 1 * k, FAIR); light(200, 40, 20 * k, FAIR, k); for (let n = 0; n < 5; n++) ring(200, 190, 26 + n * 13 + Math.sin(now * 1.2 + n) * 2, n % 2 ? GOLD : FAIR, (0.8 - n * 0.14) * k, 1.3); for (let n = 0; n < 12; n++) { const t = (now * 0.22 + n / 12) % 1; ell(200 + Math.sin(n * 2.3) * 18 * (1 - t), lerp(64, 178, t), 1.9, 1.9); fill(`rgba(${FAIR},${k * Math.sin(Math.PI * t)})`); } }
      light(x, 190, 10, LAMP, 1); lamp(x + 34 * (1 - k * 0.0), 224, 0.8, now, '244,176,96', lerp(1, 0.5, k));
    },
    // 石像从里到外空的，散成一堆普通石头
    idol({ s, now }) {
      const H = 236; land(H, 0.9, false); const k = ramp(s, 1.8, 6.4); box(150, H - 22, 100, 24, '#26304f', PALE, 1, 1.4); for (const x of [175, 200, 225]) seg(x, H - 22, x, H + 2, PALE, 0.4, 0.8);
      g.save(); g.beginPath(); g.rect(80, lerp(-20, H - 22, k), 240, 300); g.clip(); idol(200, H - 4, 2.7); g.restore(); if (k < 1) { const y = lerp(66, H - 22, k); haze(200, y, 50, 0.3, PALE); }
      for (let n = 0; n < 64; n++) { const [u, v, z] = BITS[n], y0 = 66 + v * 148, st = (y0 - 40) / 200, t = cl((k - st * 0.85) * 3.4); if (t <= 0) continue; const d = u < 0 ? -1 : 1, x = lerp(200 + u * 20, 200 + d * (56 + Math.abs(u) * 78), ease(t)), y = lerp(y0, H + 6 + z * 12, t * t), r = 4 + z * 5; poly([[x - r, y], [x - r * 0.5, y - r], [x + r * 0.7, y - r * 0.8], [x + r, y], [x, y + r * 0.4]], '#3b4668', LAMP, 0.95, 1); }
      for (const [x, y] of [[44, 214], [68, 230], [340, 228], [364, 212]]) light(x, y, 6, LAMP, 1);
    },
    // 天上地上，人叫作神的有许多；高处那一团光一亮，它们都暗下去
    many({ s, now }) {
      const H = 232, k = ramp(s, 3.2, 6.2); sky(lerp(1, 0.6, k)); hills(H - 6, L, R, 0.6); ground(H - 4); const a = lerp(1, 0.32, k);
      [[-250, 1], [-170, 1.3], [-90, 1.1], [34, 1.25], [98, 0.95], [156, 1.1], [246, 1.1], [304, 0.95], [366, 1.25], [450, 1.1], [530, 1.35], [610, 1]].forEach(([x, z], n) => idol(x, H + 6 + (n % 3) * 5, z, a * ramp(s, (n % 6) * 0.3, 0.8 + (n % 6) * 0.3))); [[44, 70], [98, 34], [150, 84], [252, 88], [306, 36], [358, 72], [-70, 50], [-170, 80], [470, 44], [570, 80]].forEach(([x, y], n) => { const q = a * ramp(s, 1 + (n % 5) * 0.25, 2 + (n % 5) * 0.25); for (let m = 0; m < 8; m++) { const t = (m / 8) * TAU + n; seg(x + Math.cos(t) * 8, y + Math.sin(t) * 8, x + Math.cos(t) * (m % 2 ? 12 : 17), y + Math.sin(t) * (m % 2 ? 12 : 17), PALE, 0.9 * q, 1.2); } light(x, y, 4.6, PALE, q); });
      if (k > 0) { haze(200, 86, 240, 1.2 * k, FAIR); light(200, 86, 26 * k, FAIR, k); for (let n = 0; n < 4; n++) ring(200, 86, 40 + n * 17 + Math.sin(now + n) * 2, FAIR, (0.6 - n * 0.13) * k, 1.2); }
    },
    // 山、海、树、鸟兽要吃的粮食、人，都从那一团光里来；中间那道金光，万物是借着他有的
    all({ s, now, p, B }) {
      const H = 212, lo = p.lord, k = (n) => (B.p.lord ? 1 : ramp(s, 0.6 + n * 0.95, 2.4 + n * 0.95)); sky(1); ground(H); haze(200, 24, 230, 1, FAIR); light(200, 28, 22, FAIR, 1);
      // 山
      fade(k(0), () => { poly([[-420, H], [-340, 168], [-300, 150], [-262, 164], [-220, 178], [-160, 132], [-120, 120], [-84, 146], [-40, 170], [-14, 150], [8, 142], [26, 118], [42, 112], [56, 126], [72, 132], [92, 166], [112, 180], [134, H]], '#1b2748', LAMP, 1, 1.5); for (const [x, y] of [[-120, 120], [40, 112], [-300, 150]]) for (let n = 0; n < 5; n++) seg(x + 5 + n * 5, y + 9 + n * 6, x + 12 + n * 7, y + 24 + n * 7, PALE, 0.45, 0.9); });
      // 海
      fade(k(1), () => { path([[250, H], [R, H], [R, 420], [304, 420], [276, 250]]); g.closePath(); fill('#16305a'); ink(LAMP, 0.9, 1.3); for (let n = 0; n < 9; n++) { g.beginPath(); for (let x = 262 + n * 5; x < R; x += 7) g.lineTo(x, H + 7 + n * 9 + Math.sin(x * 0.07 + now * 1.6 + n * 1.7) * 2.2); ink(LAMP, 0.6 - n * 0.03, 1); } });
      fade(k(2), () => { palm(150, 232, 78, 1); palm(176, 238, 58, 1); palm(-60, 236, 70, 1); });
      fade(k(3), () => { for (let n = 0; n < 11; n++) { const x = 38 + n * 8, h = 28 + (n % 3) * 6, w = Math.sin(now * 1.1 + n) * 2; g.beginPath(); g.moveTo(x, 250); g.quadraticCurveTo(x, 250 - h * 0.6, x + w + 3, 250 - h); ink(GOLD, 1, 1.3); for (let m = 0; m < 4; m++) { ell(x + w + 3 + (m % 2 ? 2 : -2), 250 - h + m * 3, 1.5, 2.4); fill(`rgba(${GOLD},1)`); } } });
      for (const [x, y] of [[196, 240], [214, 232], [232, 242], [-140, 240]]) light(x, y, 6, LAMP, k(4));
      const T = [[40, 116], [330, 220], [160, 164], [82, 222], [214, 232]]; T.forEach(([x, y], n) => { const q = k(n); for (let m = 0; m < 9; m++) { const t = (now * 0.24 + m / 9 + n * 0.07) % 1, mid = lo > 0.01 ? ease(cl(Math.sin(Math.PI * t))) * lo : 0, X = lerp(lerp(200, x, t), 200, mid * (1 - t)), Y = lerp(48, y, t); ell(X, Y, 2, 2); fill(`rgba(${lo > 0.5 && t > 0.35 ? '255,214,130' : FAIR},${q * Math.sin(Math.PI * t)})`); } });
      if (lo > 0.01) { love(200, 112, 13, now, lo); ring(200, 112, 21, GOLD, lo, 1.6); seg(200, 52, 200, 98, GOLD, 0.7 * lo, 2); T.forEach(([x, y]) => { g.beginPath(); g.moveTo(200, 126); g.quadraticCurveTo(lerp(200, x, 0.3), lerp(126, y, 0.6), x, y - 6); ink(GOLD, 0.55 * lo, 1.3); }); }
    },
    // 桌上那块肉，在他眼里背后还立着石像的影子；吃下去，心里就落了一块污
    weak({ s, now }) {
      const H = 236; sky(0.6); hills(H - 6, L, R, 0.5); ground(H - 4); town(H, 0.3); room(40, 360, 48, H, 0, 0.6); const k = ramp(s, 0.6, 3), e = ramp(s, 3.4, 5), st = ramp(s, 4.8, 6.8); fade(0.75 * k, () => { at(262, 232, 0, () => { g.scale(2.2, 2.2); box(-22, -24, 44, 24, '#0a0f20', RED, 0.5, 0.5); box(-16, -31, 32, 7, '#0a0f20', RED, 0.5, 0.5); g.translate(0, -20); box(-10, -50, 20, 40, '#0a0f20', RED, 0.5, 0.5); box(-14, -56, 28, 6, '#0a0f20', RED, 0.5, 0.5); }); });
      table(214, 194, 150, H); dish(262, 194, 28); lamp(190, 194, 0.85, now); if (e < 1) meat(lerp(260, 118, e), lerp(193, 172, e) - Math.sin(Math.PI * e) * 34, 1.5 * (1 - e * 0.7)); haze(104, 170, 60, 0.5, st > 0.5 ? RED : LAMP); frail(104, 170, 12, st, 0.9);
    },
    // 一个盘里满，一个盘里空；两个人一样高，离上面的光一样远
    equal({ s, now }) {
      const H = 232; land(H, 1); haze(200, 14, 170, 1, FAIR); light(200, 24, 15, FAIR, 1); table(98, 204, 104, H + 4); table(302, 204, 104, H + 4); dish(98, 204, 36); dish(302, 204, 36); meat(86, 203, 1.15); meat(110, 205, 1.05); const k = ramp(s, 0.4, 2.4), l = ramp(s, 2.6, 5); light(98, 158, 10, LAMP, 1); light(302, 158, 10, LAMP, 1); haze(98, 158, 50, 0.5 * k, LAMP); haze(302, 158, 50, 0.5 * k, LAMP); g.save(); g.setLineDash([5, 6]); seg(116, 158, lerp(116, 284, k), 158, GOLD, 0.9, 1.6); seg(98, 144, lerp(98, 186, l), lerp(144, 34, l), FAIR, 0.8, 1.4); seg(302, 144, lerp(302, 214, l), lerp(144, 34, l), FAIR, 0.8, 1.4); g.setLineDash([]); g.restore();
    },
    // 前面那个一步跨过去的石头，后面跟着的绊倒了
    stone({ s, now }) {
      const H = 214; sky(0.9); hills(H - 6, L, R, 0.7); ground(H - 4); town(H - 4); g.beginPath(); g.moveTo(L, 246); g.quadraticCurveTo(200, 238, R, 246); ink(PALE, 0.5, 1.2); g.beginPath(); g.moveTo(L, 222); g.quadraticCurveTo(200, 214, R, 222); ink(PALE, 0.5, 1.2); poly([[186, 242], [192, 214], [212, 204], [236, 210], [246, 242]], '#3b4668', LAMP, 1, 1.8); path([[206, 206], [212, 224], [204, 241]]); ink(LAMP, 0.6, 1); path([[212, 224], [230, 230]]); ink(LAMP, 0.6, 1);
      const a = cl(s / 3.4), ax = lerp(120, 352, a), ay = 220 - Math.max(0, Math.sin(cl((ax - 160) / 110) * Math.PI)) * 52; light(ax, ay, 10, LAMP, 1); steps(262, 240, 346, 238, 5, cl((ax - 262) / 84)); const b = ramp(s, 2.2, 4.4), f = ramp(s, 4.2, 5.8), bx = lerp(30, 168, b) + f * 8, by = lerp(222, 243, f * f); steps(26, 240, 162, 238, 8, b); haze(bx, by, 40, 0.5, LAMP); frail(bx, by, 7.5, 0, lerp(0.9, 0.45, f)); if (f > 0) { for (let n = 0; n < 7; n++) { const t = -2.7 + n * 0.36; seg(182 + Math.cos(t) * 12, 226 + Math.sin(t) * 12, 182 + Math.cos(t) * 24, 226 + Math.sin(t) * 24, RED, f * 0.95, 2); } for (let n = 0; n < 6; n++) { ell(150 + n * 9, 248 - Math.sin(Math.PI * cl(f)) * (6 + (n % 3) * 6), 2.4, 1.8); fill(`rgba(${PALE},${0.6 * f})`); } }
    },
    // 有知识的在庙里坐着吃；外面那个看见了，也跟着进去
    shrine({ s, now, B }) {
      const H = 238; land(H, 0.8); fane(206, H + 2, 1.34); idol(206, H - 27, 1.5); lamp(248, 122, 0.7, now); box(230, 122, 36, 4, '#4a3428', CLAY, 1, 1); const k = B.p.enter ? ramp(s, 0.6, 4) : 0, st = B.p.enter ? ramp(s, 4.6, 6.8) : 0; ell(206, 208, 50, 9); fill('#4a3428'); ink(CLAY, 1, 1.5); box(202, 214, 8, 14, '#4a3428', CLAY, 1, 1); meat(182, 207, 1); if (st < 0.5) meat(222, 207, 1);
      haze(160, 196, 44, 0.6, LAMP); light(160, 196, 8.5, LAMP, 1); const x = lerp(36, 252, k), y = lerp(222, 198, k) + Math.sin(Math.PI * k) * 26; if (k > 0) steps(46, 244, 228, 246, 9, k); if (!B.p.enter) { const l = ramp(s, 1.4, 4); for (let n = 0; n < 9; n++) { const t = (n + 0.5) / 9; if (t > l) break; ell(lerp(46, 148, t), lerp(218, 198, t) - Math.sin(Math.PI * t) * 8, 1.8, 1.8); fill(`rgba(${FAIR},0.85)`); } } frail(x, y, 7, st, 0.85);
    },
    // 那位弟兄的光一点点灭了，只剩一圈；基督曾为他死的那道金光，还照着那一圈
    lost({ s, now }) {
      const H = 232; land(H, 0.6); const k = ramp(s, 1, 4.6), q = ramp(s, 4.2, 6.6); const x = 268, y = lerp(150, 214, k); light(110, 168, 11, LAMP, 1); g.beginPath(); { const r = lerp(18, 44, ramp(s, 0, 3)); ell(110, 168, r, r); ink(LAMP, 0.9, 1.6); g.beginPath(); g.arc(110, 168, r * 0.78, 3.5, 4.4); ink(FAIR, 0.9, 2.2); } dish(180, 224, 24); meat(178, 223, 1.2);
      frail(x, y, 9 * (1 - k * 0.5), k, 0.9 * (1 - k)); ring(x, y, 12, LAMP, 0.95 * k, 1.8); for (let n = 0; n < 12; n++) { const t = cl(k * 1.6 - n * 0.05); if (t <= 0 || t >= 1) continue; ell(x + Math.sin(n * 2.4) * 22 * t, y - 14 - t * 52, 1.7, 1.7); fill(`rgba(${LAMP},${1 - t})`); } haze(x, 86, 120, 0.85 * q); love(x, 76, 12, now, q); ring(x, 76, 19, GOLD, q, 1.4); for (let n = 0; n < 9; n++) { const t = (now * 0.26 + n / 9) % 1; ell(x + Math.sin(n * 2.1) * 9, lerp(92, 200, t), 1.9, 1.9); fill(`rgba(${GOLD},${q * Math.sin(Math.PI * t)})`); }
    },
    // 石头砸在软弱的弟兄身上，后面的金光也裂了同一道口子
    wound({ s, now }) {
      const H = 232; land(H, 0.7); const k = cl((s - 0.6) / 1.6), hit = ramp(s, 2.1, 3.4), X = 226, Y = 172; haze(296, 128, 150, 0.7); light(296, 128, 27, GOLD, 1); const crack = (x, y, r, c) => { const pts = [[-0.42, 0.9], [-0.2, 0.5], [-0.34, 0.24], [0.04, 0.02], [-0.08, -0.3], [0.24, -0.5], [0.2, -0.97]].map(([u, v]) => [x + u * r, y + v * r]); const m = Math.max(2, Math.ceil(hit * 7)); path(pts.slice(0, m)); ink(c, hit, 3); path(pts.slice(0, m)); ink(RED, hit, 1.4); }; light(X, Y, 13, LAMP, lerp(0.95, 0.7, hit)); if (hit > 0) { crack(X, Y, 13, '10,14,28'); crack(296, 128, 27, '10,14,28'); ring(X, Y, 19 + hit * 7, RED, hit, 1.6); ring(296, 128, 34 + hit * 7, RED, 0.8 * hit, 1.6); for (let n = 0; n < 6; n++) { const t = (n + 0.5) / 6; ell(lerp(X + 12, 274, t), lerp(Y - 8, 142, t), 2, 2); fill(`rgba(${RED},${hit})`); } }
      light(66, 178, 11, LAMP, 1); for (let n = 0; n < 3; n++) { const u = cl(k * 1.3 - n * 0.15), done = u >= 1, fall = ramp(s, 2.4 + n * 0.2, 4), x = done ? 206 - n * 13 : lerp(84, 206, u), y = done ? lerp(166 + n * 7, 236 + n * 3, fall) : lerp(172, 166 + n * 7, u) - Math.sin(Math.PI * u) * (34 + n * 8); poly([[x - 9, y + 4], [x - 6, y - 6], [x + 4, y - 8], [x + 10, y], [x + 3, y + 6]], '#4a5478', LAMP, 1, 1.3); } if (hit > 0.2 && hit < 1) rage(X, Y, 1 - hit);
    },
    // 保罗把肉端走，路上的石头也挪开了；那位弟兄平平安安走过去
    never({ s, now }) {
      const H = 220; land(H, 1, false); haze(200, 40, 150, 0.6 * ramp(s, 4, 7)); table(94, 190, 124, H + 6); lamp(136, 190, 0.8, now); paul(94, 160, 11); const k = ramp(s, 0.6, 3), x = lerp(82, -30, k); dish(x, 190 + k * 48 - Math.sin(Math.PI * k) * 26, 30); meat(x - 4, 189 + k * 48 - Math.sin(Math.PI * k) * 26, 1.4); if (k > 0.95) { ell(82, 193, 26, 4); ink(CLAY, 0.6, 1); }
      const r = ramp(s, 2.4, 4.4), sx = lerp(286, 366, r), sy = lerp(244, 206, r); at(sx, sy, r * 1.2, () => poly([[-22, 0], [-16, -20], [0, -28], [18, -22], [24, 0], [2, 6]], '#3b4668', LAMP, 1, 1.6)); if (r > 0) { ell(286, 246, 24, 5); ink(PALE, 0.6 * r, 1); } const b = ramp(s, 3.6, 7.6), bx = lerp(176, 314, b); steps(170, 250, 306, 248, 8, b); haze(bx, 236, 56, 0.6 + 0.3 * b, LAMP); frail(bx, 236, 9, 0, 1); ring(bx, 236, 15, GOLD, b, 1.5); love(200, 40, 12, now, ramp(s, 4, 6.6)); house(-120, H, 66, 70, 0.6); house(480, H, 60, 66, 0.6); house(570, H, 70, 54, 0.6); loaf(108, 190, 1.5);
    },
  };
};

// 推近：哪个布景放大几倍、对准哪一点（x, y）、那一点落在画面多高；一刻里写 cu: 1 就推过去
const NEAR = { all: [1.2, 200, 130, 130], shrine: [1.9, 206, 180, 130] };
for (const n of Object.keys(NEAR)) START[n].cu = 0;
const closeUp = (K) => { const S = sets(K); for (const [n, [z, x, y, v]] of Object.entries(NEAR)) { const draw = S[n]; S[n] = (o) => { const q = o.p.cu; K.g.save(); K.g.translate(lerp(x, 200, q), lerp(y, v, q)); K.g.scale(lerp(1, z, q), lerp(1, z, q)); K.g.translate(-x, -y); draw(o); K.g.restore(); }; } return S; };
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets: closeUp }, opt);
