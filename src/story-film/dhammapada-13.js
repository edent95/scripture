// 《法句经》第 13 章（世间品）十二首偈的画面。「世间」一样一样拿来看：停不下来的陶轮、水泡、海市蜃楼、陷在泥里的王车、罩下来的网；
// 出去的样子也一样一样演：云散月出、烧过的地开满花、天鹅沿着太阳的路飞、最后一步踏进河里。死王与魔 = 红光，套索和网是他们的器物。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, ORA, RED, RND, VIO, WHITE, mod, startOf } from './dhammapada-8.js';
import { dhp2 } from './dhammapada-10.js';

export const BEATS = [
  { at: '不要去做低劣的事', set: 'low', dur: 7, p: {} },
  { at: '不断扩大的人', set: 'wheel', dur: 8, p: {} },
  { at: '站起来，别放逸', set: 'rise', dur: 7, p: {} },
  { at: '好好地照着法去做', set: 'way', dur: 7.5, p: {} },
  { at: '照着法生活的人', set: 'sleep', dur: 8, p: {} },
  { at: '要像看水泡那样', set: 'bubble', dur: 7, p: {} },
  { at: '要像看海市蜃楼', set: 'mirage', dur: 7.5, p: {} },
  { at: '死王就看不见他', set: 'noose', dur: 7.5, p: {} },
  { at: '来吧，看看这个世界', set: 'car', dur: 6.5, p: { come: 1 } },
  { at: '愚人陷在里面', set: 'car', dur: 7.5, p: { come: 1, sink: 1 } },
  { at: '后来不再放逸', set: 'moonlit', dur: 7.5, p: {} },
  { at: '一个人作过的恶业', set: 'burnt', dur: 7.5, p: {} },
  { at: '这世界是瞎的', set: 'blind', dur: 7.5, p: {} },
  { at: '就像从网里逃出来的鸟', set: 'net', dur: 7.5, p: {} },
  { at: '天鹅沿着太阳的路飞', set: 'swans', dur: 7.5, p: {} },
  { at: '有智慧的人打败了魔', set: 'army', dur: 8, p: {} },
  { at: '又不在乎来世', set: 'dam', dur: 7.5, p: {} },
  { at: '吝啬的人上不了天界', set: 'give', dur: 7, p: { hoard: 1 } },
  { at: '有智慧的人随喜布施', set: 'give', dur: 8, p: { hoard: 1, out: 1 } },
  { at: '统治整个大地', set: 'thrones', dur: 7.5, p: {} },
  { at: '比不上证得入流果', set: 'stream', dur: 8.5, p: {} },
];
const START = startOf(BEATS);

const sets = (K) => {
  const { g, dawn, moon, sky, spokes } = K, D = dhp2(K);
  const { at, bird, cloud, dim, ell, fill, flame, flares, flower, glow, grass, ground, hills, hut, ink, light, mind, path, pit, rays, ring, rock, seat, seg, shape, smoke, sun, tracks, tree, waves } = D;
  /** 古印度的宝冠：一圈箍，上面几片圆瓣，中间一片最高 */
  const crown = (x, y, c = VIO) => { for (const [d, h, w] of [[-9.4, 13, 2.3], [9.4, 13, 2.3], [-4.8, 14, 2.3], [4.8, 14, 2.3], [0, 17, 2.7]]) { shape([[x + d - w, y], [x + d - w * 1.2, y - h * 0.6, x + d, y - h], [x + d + w * 1.2, y - h * 0.6, x + d + w, y]]); g.closePath(); fill(`rgb(${c})`); ink(GOLD, 1, 1.1); } g.beginPath(); g.roundRect(x - 14, y - 2, 28, 5, 2.5); fill('#6b4a2d'); ink(GOLD, 1, 1.2); };
  /** 地上一处烧着的坑 */
  const fire = (x, y, now) => { shape([[x - 40, y], [x - 26, y - 13, x - 4, y - 9], [x + 22, y - 15, x + 40, y - 1], [x + 34, y + 14, x + 6, y + 11], [x - 24, y + 17, x - 40, y]]); g.closePath(); fill('#1c0a12'); glow(x, y, 60, 34, RED, 0.5); for (const [d, h, e] of [[-19, 15, 3], [15, 19, -2], [-5, 31, 5], [7, 22, 9], [25, 11, 4]]) flame(x + d, y + e, h, now, d + 30); };
  const shade = (x, y, w = 16) => { ell(x, y, w, w * 0.24); fill('rgba(4,7,16,0.7)'); };
  const pot = (x, y, k, c = '#7a4a32', a = 1) => { if (k < 0.04) return; at(x, y, 0, () => { g.scale(k, k); shape([[-7, -30], [-22, -26, -21, -13], [-18, 0, 0, 0], [18, 0, 21, -13], [22, -26, 7, -30]]); g.closePath(); fill(c); ink(ORA, a, 1.3); seg(-10, -31, 10, -31, ORA, a, 3); seg(-20, -17, 20, -17, ORA, 0.5 * a, 1); }); };
  /** 天鹅（haṃsa，印度的斑头雁那一类）：长脖子往前伸，翅膀上下扇。朝右 */
  const swan = (x, y, k, now, a = 1) => { const f = Math.sin(now * 2.6 + x * 0.03); at(x, y, -0.08, () => { g.scale(k, k); g.globalAlpha = a; shape([[14, -2], [26, -7, 36, -5], [42, -5, 46, -3]]); ink('150,150,166', 1, 6); ell(47, -3.4, 5, 3.8); fill('#eef0f6'); seg(45, -6.6, 47, -1, '40,40,54', 1, 1.6); path([[51, -5], [58, -2.6], [51, -1]]); g.closePath(); fill('#c99a4a'); shape([[-26, 2], [-8, -10, 14, -5], [24, 0, 12, 6], [-6, 10, -26, 2]]); g.closePath(); fill('#c3c9d8'); ink(WHITE, 1, 1); for (const [e, c] of [[-0.35, '#8c96b2'], [0, '#d3d9e8']]) { shape([[10, -4], [4 + e * 20, -20 * f - 8, -14 + e * 24, -42 * f - 4], [-20 + e * 16, -16 * f, -14, 0]]); g.closePath(); fill(c); ink(WHITE, 1, 1.1); } g.globalAlpha = 1; }); };

  return {
    low({ s, now }) {
      sky(0.8); hills(150); const k = ramp(s, 2, 6), P = (u) => [lerp(92, 304, u), u < 0.3 ? 246 : lerp(246, 128, ease((u - 0.3) / 0.7))]; ground(230); g.fillStyle = '#1a2a34'; g.fillRect(L, 232, R - L, 90); shape([[190, 236], [236, 200, 262, 168], [286, 136, 330, 138], [420, 134, R, 140]]); g.lineTo(R, 236); g.closePath(); fill('#1c2948'); ink(PALE, 1, 1.6); tree(372, 142, 1, now, 1);
      // 低处是烂泥塘；他从泥里拔出来，往高处走
      for (let n = 0; n < 15; n++) { const [a, b, c] = RND[n + 20], x = -130 + a * 330, y = 246 + b * 34; ell(x, y, 26 + c * 22, 5 + c * 3); fill('#3a2c2a'); ink('150,120,96', 0.7, 1); const q = mod(now * 0.4 + c, 1); ring(x + 6, y - 2, 1 + q * 4, '170,140,110', 1 - q, 1); } for (let n = 0; n < 16; n++) { const x = -136 + n * 20 + RND[n][0] * 12; shape([[x, 244], [x + Math.sin(now + n) * 3, 224, x + 5, 206 - (n % 3) * 9]]); ink('120,150,110', 0.7, 1.6); }
      const [x, y] = P(k), Y = y - 10; for (let u = 0.32; u < k; u += 0.055) { const [a, b] = P(u); ell(a, b, 3.6, 2); fill(`rgba(${GOLD},0.75)`); } glow(x, Y, 60 + 60 * k, 50 + 40 * k, k > 0.4 ? GOLD : RED, 0.35 + 0.2 * k); mind(x, Y, 9, now, { gold: k, red: 0.35 * (1 - k) }); if (k < 0.3) { shape([[x - 20, Y + 8], [x, Y + 2, x + 20, Y + 8], [x + 10, Y + 16, x - 20, Y + 8]]); g.closePath(); fill('#3a2c2a'); } rays(x, Y, 15, 28, now, ramp(k, 0.9, 1));
    },
    wheel({ s, now }) {
      sky(0.7); hills(228); ground(230); const make = ramp(s, 0, 4), stop = ramp(s, 4.4, 7), turn = s < 4.4 ? s * 6 : 26.4 + 7 * stop, X = 200;
      // 制陶的轮子：他一直推，罐子就一个接一个冒出来；他松了手，轮子慢慢停
      glow(X, 200, 150, 90, stop > 0.6 ? GOLD : RED, 0.4); for (let n = 0; n < 22; n++) { const side = n % 2 ? 1 : -1, r = Math.floor(n / 2), q = ramp(make * 24 - n, 0, 1), x = X + side * (88 + (r % 6) * 34 + (r > 5 ? 17 : 0)), y = r > 5 ? 226 : 258 + (r % 2) * 4; if (q > 0) pot(lerp(X, x, q), lerp(172, y, q) - Math.sin(Math.PI * q) * 40, lerp(0.5, 0.78, q)); }
      shape([[X - 46, 248], [X - 30, 226, X - 12, 214], [X, 210, X + 12, 214], [X + 30, 226, X + 46, 248], [X, 256, X - 46, 248]]); g.closePath(); fill('#4a3226'); ink('150,110,84', 1, 1.3); path([[X - 60, 206], [X - 59, 216], [X - 40, 224], [X, 229], [X + 40, 224], [X + 59, 216], [X + 60, 206]]); g.closePath(); fill('#3a2a2c'); ink(ORA, 0.9, 1.3); ell(X, 206, 60, 17); fill('#5a4540'); ink(ORA, 1, 1.8); for (let n = 0; n < 7; n++) { const t = turn + (n / 7) * TAU; seg(X + Math.cos(t) * 12, 206 + Math.sin(t) * 3.4, X + Math.cos(t) * 56, 206 + Math.sin(t) * 15.6, '255,214,150', 0.6, 1.6); } if (stop < 0.7) for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(X, 206, 68 + n * 7, 21 + n * 3, 0, turn + n * 2, turn + n * 2 + 1.2); ink(RED, 0.8 * (1 - stop), 1.6); } pot(X, 206, 0.9 * (1 - ramp(s, 4.2, 5)) + 0.01, '#8a5a3a');
      const h = ramp(s, 4.2, 5.8), x = lerp(X + 60 + Math.cos(turn) * 6, X, h), y = lerp(214, 132, h); mind(x, y, 9, now, { gold: h, red: 0.3 * (1 - h) }); rays(x, y, 15, 30, now, h);
    },
    rise({ s, now }) {
      sky(0.8); const k = ramp(s, 2, 5.4); dawn(0.8 * k); if (k > 0.05) sun(312, lerp(232, 146, k), 19, now, 1); hills(214); ground(216); hut(70, 224, 104, 98, 0.8 * k, now); grass(232, 282, 46);
      // 躺着睡的光；天亮了，他坐起来，站起来，往外走
      const X = lerp(168, 236, ramp(s, 4, 6.6)), Y = lerp(236, 206, ramp(s, 2, 3.6)); path([[136, 246], [140, 240], [206, 240], [210, 246]]); g.closePath(); fill('#5a4630'); ink(ORA, 0.9, 1.2); shade(X, 246, 15); glow(X, Y, 40 + 90 * k, 30 + 70 * k, GOLD, 0.5 * k); mind(X, Y, 9, now, { gold: k, a: 0.5 + 0.5 * k }); rays(X, Y, 15, 30, now, ramp(s, 3.6, 4.4)); if (k < 0.3) for (let n = 0; n < 3; n++) { const q = mod(now * 0.3 + n / 3, 1); shape([[180 + q * 16, 226 - q * 28], [186 + q * 16, 220 - q * 28, 192 + q * 16, 227 - q * 28]]); ink(LAMP, 0.8 * Math.sin(Math.PI * q), 1.4); } if (s > 4) for (const e of [0, 1, 2]) bird(236 + e * 26 + (s - 4) * 9, 92 - e * 14 - (s - 4) * 5, 0.9, now, 1, 1, LAMP);
    },
    way({ s, now }) {
      sky(1); hills(186); ground(188); const k = ramp(s, 0.3, 6.6), P = (u) => [lerp(20, 372, u), 236 - Math.sin(u * 3.4 + 0.4) * 22 + u * 6];
      // 一条干净的路，两边是火坑；他不歪过去，一步一步都落在路上，走过的地方开出花
      for (const [x, y] of [[70, 262], [196, 250], [322, 264]]) fire(x, y, now); const pts = Array.from({ length: 40 }, (_, n) => P(-0.45 + n * 0.05)); path(pts); ink('#000', 0, 1); g.lineJoin = 'round'; path(pts); ink('96,84,66', 1, 22); path(pts); ink('190,166,120', 0.35, 2); const [x, y] = P(k); for (let u = 0.02; u < k; u += 0.075) { const [a, b] = P(u); flower(a, b - 15, 4.6, '255,214,150'); flower(a + 7, b + 13, 4, '246,226,240'); } tree(388, 206, 1.2, now, 1); tree(-30, 206, 1.1, now, 1); glow(x, y - 10, 84, 64, GOLD, 0.55); shade(x, y, 13); mind(x, y - 10, 9.5, now, { gold: 1 }); rays(x, y - 10, 15, 27, now, 0.9);
    },
    sleep({ s, now }) {
      sky(1); const k = ramp(s, 2.6, 6); moon(200, 44, 1); hills(196); ground(198); shape([[158, 198], [184, 220, 160, 246], [138, 272, 150, 300]]); g.lineTo(252, 300); g.quadraticCurveTo(262, 270, 240, 246); g.quadraticCurveTo(218, 220, 238, 198); g.closePath(); fill('#22457a'); ink(LAMP, 0.8, 1.3); for (let n = 0; n < 12; n++) { const y = 206 + n * 8, x = 174 + RND[n][0] * 44; shape([[x, y], [x + 7, y - 3, x + 14, y]]); ink(LAMP, 0.5, 1); }
      // 河这边一棵树，河那边一棵树；他在两边都一样睡得安稳
      tree(84, 214, 1.35, now, 1); tree(324, 214, 1.35, now, 0.35 + 0.65 * k); for (const [x, a, n] of [[84, 1, 0], [324, k, 1]]) { path([[x - 40, 250], [x - 34, 243], [x + 34, 243], [x + 40, 250]]); g.closePath(); fill('#5a4630'); ink(ORA, 0.9, 1.2); glow(x, 230, 86, 50, GOLD, 0.6 * a); mind(x, 234, 9, now * 0.6 + n, { gold: 1, a: Math.max(0.02, a) * (n ? 1 : 1 - 0.55 * k) }); for (let m = 0; m < 2; m++) { const q = mod(now * 0.2 + m / 2, 1); shape([[x + 14 + q * 14, 224 - q * 26], [x + 20 + q * 14, 218 - q * 26, x + 26 + q * 14, 225 - q * 26]]); ink(GOLD, 0.8 * a * Math.sin(Math.PI * q), 1.4); } } const q = ramp(s, 2.6, 5); if (q > 0 && q < 1) mind(lerp(84, 324, q), 234 - Math.sin(Math.PI * q) * 60, 6, now, { gold: 1, a: Math.sin(Math.PI * q) });
    },
    bubble({ s, now }) {
      sky(1); hills(206); g.fillStyle = '#16305a'; g.fillRect(L, 208, R - L, 200); seg(L, 208, R, 208, LAMP, 0.8, 1.2); for (let n = 0; n < 30; n++) { const [a, b] = RND[n], x = L + mod(a * (R - L) + now * 6, R - L), y = 218 + b * 66; shape([[x, y], [x + 10, y - 4, x + 20, y], [x + 30, y + 4, x + 40, y]]); ink(LAMP, 0.4, 1); }
      const up = ramp(s, 0, 3), pop = ramp(s, 4.2, 5), X = 200, r = 84 * (0.35 + 0.65 * up), Y = 212 - r * 0.62; if (pop < 1) dim(1 - pop, () => { g.save(); g.beginPath(); g.rect(L, -100, R - L, 316); g.clip(); ell(X, Y, r, r); fill('rgba(120,150,210,0.18)'); g.save(); ell(X, Y, r, r); g.clip(); g.translate(X, 212); g.scale(r / 84, r / 84); hut(-34, 0, 46, 46, 1, now); hut(12, 0, 38, 36, 1, now, 2); tree(44, 0, 0.62, now, 1); g.restore(); ell(X, Y, r, r); ink(WHITE, 0.9, 1.8); shape([[X - r * 0.72, Y - r * 0.2], [X - r * 0.6, Y - r * 0.68, X - r * 0.16, Y - r * 0.8]]); ink(WHITE, 0.9, 3.4); shape([[X + r * 0.8, Y + r * 0.2], [X + r * 0.78, Y + r * 0.42, X + r * 0.64, Y + r * 0.56]]); ink('255,190,220', 0.7, 2); g.restore(); });
      for (const [x, r, n] of [[88, 13, 0], [112, 8, 1], [304, 16, 2], [328, 9, 3], [282, 7, 4], [356, 12, 5]]) { const q = mod(now * 0.24 + n * 0.37, 1), k = r * Math.min(1, q * 2.4); if (q < 0.86) { ell(x, 216 - k * 0.5, k, k); fill('rgba(120,150,210,0.2)'); ink(n % 2 ? '255,190,220' : WHITE, 0.85, 1.3); } else { ell(x, 218, r + (q - 0.86) * 90, 3 + (q - 0.86) * 16); ink(LAMP, 1 - (q - 0.86) * 7, 1.2); } }
      if (pop > 0) { const f = ramp(s, 4.2, 6.6); for (let n = 0; n < 20; n++) { const a = -Math.PI * ((n + 0.5) / 20), v = 84 + 46 * f; ell(X + Math.cos(a) * v, 160 + Math.sin(a) * v * (1 - f * 0.6) + f * f * 70, 3, 3.6); fill(`rgba(${WHITE},${0.9 * (1 - f)})`); } for (let n = 0; n < 3; n++) { ell(X, 222, 30 + n * 34 + f * 40, 7 + n * 6 + f * 6); ink(LAMP, 0.9 - n * 0.2, 1.4); } }
      mind(54, 196, 8.5, now, { gold: ramp(s, 5, 6.4) }); seat(54, 208, 17);
    },
    mirage({ s, now }) {
      sky(0.7); dawn(0.75); sun(330, 52, 17, now, 1); g.fillStyle = '#5a4634'; g.fillRect(L, 176, R - L, 200); seg(L, 176, R, 176, '236,196,140', 0.9, 1.3); for (let r = 0; r < 6; r++) { const pts = []; for (let x = L; x <= R; x += 14) pts.push([x, 200 + r * 18 + Math.sin(x * 0.02 + r * 1.9) * 6]); path(pts); ink('236,196,140', 0.35, 1.1); }
      // 远远一片水光、几棵树；走过去，淡了，只剩沙
      const go = ramp(s, 1, 6), a = 1 - ramp(s, 3, 5.4); if (a > 0.01) dim(a, () => { for (let r = 0; r < 7; r++) { const w = 116 - r * 7, y = 180 + r * 4, d = Math.sin(now * 2 + r) * 5; shape([[236 - w + d, y], [236, y - 4, 236 + w + d, y], [236, y + 5, 236 - w + d, y]]); g.closePath(); fill(r % 2 ? '#7fb2e0' : '#4d86c4'); } for (const [x, k] of [[186, 0.62], [222, 0.8], [286, 0.7]]) { tree(x, 178, k, now, 1); g.save(); g.translate(0, 356); g.scale(1, -1); dim(0.45, () => tree(x + Math.sin(now * 2) * 2, 178, k * 0.7, now, 1)); g.restore(); } }); for (let n = 0; n < 9; n++) { const x = 130 + n * 25, pts = []; for (let q = 0; q < 9; q++) pts.push([x + Math.sin(q * 0.9 + now * 3 + n) * 3, 176 - q * 7]); path(pts); ink('255,236,200', 0.3, 1.2); } const x = lerp(56, 232, go), y = lerp(248, 206, go); tracks(56, x - 8, lerp(256, 236, 0.5), '60,44,34', 0.9); shade(x, y + 11, 14); mind(x, y, 9, now, { gold: ramp(s, 5, 6.6) }); rays(x, y, 15, 27, now, ramp(s, 5.6, 6.8), WHITE);
    },
    noose({ s, now }) {
      sky(0.6); hills(222, 0.6); ground(224); const cast = ramp(s, 1.2, 3.6), pull = ramp(s, 4.2, 6.6), X = 300, Y = 178; glow(78, 176, 130, 110, RED, 0.5); light(78, 176, 15, RED, 1); crown(78, 156, RED); flares(78, 176, 21, 14, 1, now); seat(78, 222, 38);
      // 死王抛出套索；这个人已经看穿了，通透得像不在那里，绳圈穿过他，收回来是空的
      const nx = lerp(lerp(110, X, cast), 160, pull), ny = lerp(170, Y, cast) - Math.sin(Math.PI * cast) * 60 * (1 - pull) + 40 * pull, rr = lerp(12, 34, cast) * (1 - 0.7 * pull); shape([[88, 184], [(88 + nx) / 2, Math.max(ny, 186) + 34, nx - rr, ny]]); ink(ORA, 1, 2.6); at(nx, ny, -0.3, () => { ell(0, 0, rr, rr * 0.5); ink('80,40,30', 1, 5); ell(0, 0, rr, rr * 0.5); ink(ORA, 1, 2.6); });
      const clear = ramp(s, 0.4, 3.2); light(X, Y + 18, 9, LAMP, 1 - clear); dim(clear, () => { glow(X, Y + 18, 70, 60, GOLD, 0.18); for (let n = 0; n < 26; n++) { const t = n * 2.4 + now * 0.05, r = Math.sqrt(n / 26) * 13; ell(X + Math.cos(t) * r, Y + 18 + Math.sin(t) * r, 0.9, 0.9); fill(`rgba(${GOLD},0.75)`); } }); seat(X, 226, 24); tree(380, 226, 1, now, 0.8);
    },
    car({ now, p }) {
      sky(0.9); hills(212); ground(214); const c = p.come, k = p.sink, X = lerp(-40, 190, c), dy = 40 * k; glow(X, 150, 170, 120, GOLD, 0.5 * (1 - 0.6 * k));
      // 一辆金光闪闪的王车停在泥地上；追着它爬上去的人跟着一起往下陷，明白的人从旁边走过去
      const car = () => { shape([[X - 10, 214 + dy], [X + 70, 218 + dy, X + 116, 184 + dy], [X + 136, 168 + dy, X + 166, 170 + dy]]); ink(GOLD, 1, 5); ell(X + 166, 168 + dy, 6, 6); fill('#6b4a2d'); ink(GOLD, 1, 2); shape([[X - 60, 210 + dy], [X - 62, 190 + dy, X - 58, 174 + dy], [X - 10, 180 + dy, X + 18, 174 + dy], [X + 44, 170 + dy, X + 58, 152 + dy], [X + 72, 146 + dy, X + 76, 158 + dy], [X + 76, 190 + dy, X + 60, 210 + dy]]); g.closePath(); fill('#7a3a30'); ink(GOLD, 1, 2.4); for (let n = 0; n < 6; n++) flower(X - 46 + n * 19, 194 + dy - (n > 4 ? 14 : 0), 6.4, n % 2 ? '150,220,230' : '255,214,150'); spokes(X - 8, 216 + dy, 40, X * 0.026, GOLD, 1); seg(X - 34, 172 + dy, X - 34, 60 + dy, GOLD, 1, 3); shape([[X - 88, 74 + dy], [X - 80, 48 + dy, X - 34, 44 + dy], [X + 12, 48 + dy, X + 20, 74 + dy], [X - 34, 64 + dy, X - 88, 74 + dy]]); g.closePath(); fill('#c9bca8'); ink(GOLD, 1, 2); for (let n = 0; n < 5; n++) shape([[X - 34, 45 + dy], [X - 60 + n * 13, 52 + dy, X - 78 + n * 22, 71 + dy]]), ink(GOLD, 0.6, 1); seg(X + 48, 160 + dy, X + 48, 78 + dy, GOLD, 1, 2.4); { const w = Math.sin(now * 2) * 5; shape([[X + 48, 78 + dy], [X + 24, 72 + dy + w, X - 2, 86 + dy], [X + 22, 90 + dy + w, X + 48, 98 + dy]]); g.closePath(); fill('#8a3a4d'); ink(GOLD, 1, 1.4); } [[-40, 0], [-12, 1], [18, 2], [40, 3]].forEach(([x, n]) => { const on = ramp(c, 0.8, 1); mind(lerp(X - 160 - n * 14, X + x, on), lerp(236, 162 - (n > 2 ? 7 : 0) - (n % 2) * 4, on) + dy, 7, now + n, { red: 0.7, a: ramp(c, 0.5, 0.7) }); }); };
      g.save(); g.beginPath(); g.rect(L, -100, R - L, 350); g.clip(); car(); g.restore(); shape([[X - 150, 262], [X - 140, 240, X - 60, 246], [X, 240, X + 70, 246], [X + 140, 242, X + 150, 262], [X + 80, 284, X, 280], [X - 100, 284, X - 150, 262]]); g.closePath(); fill(`rgba(66,46,40,${ramp(c, 0.6, 1)})`); ink('170,130,100', ramp(c, 0.6, 1), 1.3); for (let n = 0; n < 6; n++) { const q = mod(now * 0.5 + n / 6, 1); ring(X - 90 + n * 36, 258 + (n % 2) * 8, 1 + q * 5, '190,150,120', k * (1 - q), 1.2); }
      const w = ramp(k, 0.1, 1), x = lerp(352, 392, w); mind(lerp(330, 372, w), 222, 9, now, { gold: 1, a: Math.max(0.02, k) }); if (k > 0) { glow(lerp(330, 372, w), 222, 60, 50, GOLD, 0.5 * k); rays(lerp(330, 372, w), 222, 15, 26, now, k); } void x;
    },
    moonlit({ s, now }) {
      const k = ramp(s, 1.4, 5.6); sky(0.5 + 0.5 * k); glow(200, 74, 60 + 330 * k, 60 + 230 * k, '200,214,255', 0.55 * k); moon(200, 74, 1); for (const [x, y, w, d] of [[172, 70, 118, -1], [232, 84, 112, 1], [200, 58, 92, -1]]) cloud(x + d * 230 * k, y + 8 * k, w, 1 - 0.25 * k, '#2c3856'); hills(206, 0.4 + 0.6 * k); ground(208); dim(0.3 + 0.7 * k, () => { shape([[196, 208], [150, 236, 210, 256], [244, 274, 200, 300]]); g.lineTo(272, 300); g.quadraticCurveTo(306, 268, 256, 248); g.quadraticCurveTo(204, 232, 222, 208); g.closePath(); fill('#3a62a0'); ink(WHITE, 0.8, 1.4); hut(72, 222, 88, 82, 0.4, now); tree(332, 224, 1.35, now, 1); }); if (k < 0.98) glow(200, 250, 460, 130, '2,4,12', 0.7 * (1 - k)); shade(130, 254, 15); mind(130, 243, 9, now, { gold: k, a: 0.45 + 0.55 * k }); rays(130, 243, 15, 28, now, ramp(k, 0.7, 1));
    },
    burnt({ s, now }) {
      sky(1); moon(320, 46, 1); hills(196); ground(198); const k = ramp(s, 0.8, 6), n0 = 86;
      // 自己从前烧黑的一块地；他一棵一棵种过去，花把黑的盖住了
      shape([[24, 252], [36, 214, 120, 220], [200, 204, 292, 220], [370, 222, 374, 252], [330, 286, 200, 280], [60, 286, 24, 252]]); g.closePath(); fill('#0a0a10'); ink(RED, 0.8 * (1 - k), 1.6); for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 50], x = 60 + a * 280, y = 232 + b * 34; path([[x, y], [x - 3, y - 14], [x + 2, y - 26 - b * 10]]); ink('90,70,70', 1 - k, 2.4); smoke(x, y - 30, 0.8 * (1 - ramp(s, 0.6, 3)), now, n, 26); if (k < 0.5) light(x + 2, y - 26 - b * 10, 2, RED, 1 - k * 2); } for (let n = 0; n < n0; n++) { const [a, b, c] = RND[n + 260 - (n > 80 ? 40 : 0)], x = 44 + a * 312, y = 228 + b * 44, q = ramp(k * 1.15 - (x - 44) / 312, 0, 0.14); if (q <= 0) continue; seg(x, y, x, y - (10 + c * 9) * q, LEAF, 1, 1.5); shape([[x, y - 3], [x + 5, y - 8 * q, x + 7 * q, y - 4 * q]]); ink(LEAF, 0.9, 1.3); flower(x, y - (11 + c * 9) * q, 5.2 * q, n % 3 ? '255,214,150' : '246,226,240'); }
      const X = lerp(28, 372, k); glow(X, 206, 90, 70, GOLD, 0.6); mind(X, 206, 9, now, { gold: 0.5 + 0.5 * k }); rays(X, 206, 15, 28, now, k);
    },
    blind({ s, now }) {
      sky(0.15); hills(210, 0.25); ground(212); const k = ramp(s, 0.6, 3), see = ramp(s, 3.4, 5.8), P = (n) => [30 + n * 34 + s * 6 * (n < 7 ? 1 : 0), 226 + ((n * 37) % 46)];
      // 夜里一大群人都蒙着，互相碰撞；只有一个人的光亮着，看得见脚下的坑
      fire(328, 262, now); for (let n = -4; n < 14; n++) { if (n === 5) continue; const [x0, y] = P(n), x = x0 + Math.sin(now * 1.1 + n * 2) * 7; const fall = x > 300 && x < 356 ? ramp(s, 3 + (n % 3) * 0.6, 5) : 0; ell(x, y + 60 * fall, 7.4, 7.4); fill(`rgba(84,94,124,${0.95 * (1 - fall)})`); ink('140,150,180', 0.8 * (1 - fall), 1); } glow(200, 180, 420, 200, '2,3,8', 0.45 * k); const X = 204, Y = lerp(230, 196, see); glow(X, Y, 30 + 190 * see, 26 + 90 * see, GOLD, 0.65 * see); mind(X, Y, 9, now, { gold: see, a: 0.4 + 0.6 * see }); rays(X, Y, 15, 30 + 14 * see, now, see);
    },
    net({ s, now }) {
      sky(1); hills(228); ground(230); const drop = ramp(s, 0.6, 2.6), esc = ramp(s, 3.2, 6.6), X = 190, Y = lerp(-60, 96, drop); glow(340, 10, 200, 110, GOLD, 0.45 * esc); grass(238, 284, 40);
      // 一张网罩下来，一地的鸟都扑腾着；只有两只从破口飞出去，往亮处去
      for (let n = 0; n < 13; n++) { const [a, b] = RND[n + 90]; bird(74 + a * 232, 186 + b * 56, 1.15, now + n, drop > 0.5 ? 1 : 0, n % 2 ? 1 : -1, '150,164,200'); }
      const top = (u) => [X + (u - 0.5) * lerp(150, 120, drop), Y + 16 * Math.sin(u * Math.PI) * -1 + 20], bot = (u) => [X + (u - 0.5) * 300, lerp(Y + 60, 256, drop) - Math.sin(u * Math.PI) * -8 + Math.sin(now * 3 + u * 9) * 3 * drop]; const node = (u, v) => { const [a, b] = top(u), [c, d] = bot(u); return [lerp(a, c, v) + Math.sin(v * 5 + u * 7) * 3, lerp(b, d, v)]; }; for (let i = -8; i < 13; i++) for (const e of [1, -1]) { const pts = []; for (let q = 0; q <= 10; q++) { const v = q / 10, u = i / 12 + 0.5 * (e > 0 ? v : 1 - v) + (e > 0 ? 0 : 0); if (u < 0 || u > 1) { if (pts.length > 1) { path(pts); ink(ORA, 0.8, 1.2); } pts.length = 0; continue; } const [x, y] = node(u, v); if (Math.hypot(x - 262, y - 158) < 20 * esc) { if (pts.length > 1) { path(pts); ink(ORA, 0.8, 1.2); } pts.length = 0; continue; } pts.push([x, y]); } if (pts.length > 1) { path(pts); ink(ORA, 0.8, 1.2); } } for (const f of [top, bot]) { path(Array.from({ length: 21 }, (_, n) => f(n / 20))); ink(ORA, 1, 2.6); } for (let n = 0; n < 7; n++) { const [x, y] = bot(n / 6); rock(x, y + 3, 5, n, '#4a5470', PALE); }
      for (const [n, d] of [[0, 0], [1, 0.22]]) { const q = ramp(esc * 1.25 - d, 0, 1); if (q > 0) { const x = lerp(258, 352 - n * 34, q), y = lerp(162, 44 + n * 26, q) - Math.sin(Math.PI * q) * 14; glow(x, y, 40, 34, GOLD, 0.6); bird(x, y, 1.5, now, 1, 1, GOLD); } }
    },
    swans({ s, now }) {
      sky(1); const k = ramp(s, 0, 7); dawn(0.35); const A = (u) => { const x = lerp(-70, 470, u); return [x, 48 + ((x - 200) / 270) ** 2 * 112]; }; for (const [a, w] of [[0.3, 2], [0.1, 16]]) { path(Array.from({ length: 60 }, (_, n) => A(-0.6 + n * 0.0375))); ink(GOLD, a, w); } hills(236); ground(238); const u = lerp(0.2, 0.66, k), [x, y] = A(u); sun(x + 50, y + 2, 20, now, 1); for (let n = 0; n < 5; n++) { const [a, b] = A(u - 0.13 - n * 0.075); swan(a - 10, b + (n % 2 ? 20 : -8) + 22, 0.72 - n * 0.03, now + n * 0.7); }
      // 地上打坐的人，光也升到空中走
      const fly = ramp(s, 2.6, 6.6); for (const [bx, n] of [[250, 0], [292, 1], [334, 2]]) { const q = ramp(fly * 1.3 - n * 0.12, 0, 1), px = bx + 16 * q, py = lerp(232, 152 + n * 18, q); if (q > 0) { glow(px, py, 34, 30, GOLD, 0.5 * q); seg(px, py + 12, px, 232, GOLD, 0.25 * q * (1 - q * 0.4), 1.2); } seat(bx, 242, 14); mind(px, py, 7.4, now + n, { gold: 1 }); }
    },
    army({ s, now }) {
      sky(0.8); hills(222); ground(224); const br = ramp(s, 1.6, 4.4), out = ramp(s, 4.2, 7.2), X = lerp(120, 336, out), Y = lerp(214, 78, out);
      // 魔的红光大军排成一堵墙；金光一照，从中间让开，他从开口走出去，越走越高
      glow(356, 60, 190, 140, WHITE, 0.4 * out); shape([[110, 232], [220, 226, 262, 178], [300, 130, 352, 66]]); ink(GOLD, 0.16 * out, 30); shape([[110, 232], [220, 226, 262, 178], [300, 130, 352, 66]]); ink(GOLD, 0.5 * out, 1.6); for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 130], side = n % 2 ? 1 : -1, x = 214 + (a - 0.3) * 200 + side * 118 * br, y = 168 + b * 88 + br * 14, f = 1 - 0.7 * ramp(br * 1.4 - c * 0.4, 0, 1); light(x, y, 6 + c * 4, RED, f); if (f > 0.4) { const t = -0.5 + 1.3 * br * side; at(x - 9, y, t, () => { seg(0, 12, 0, -34, ORA, f, 2); path([[-4, -33], [0, -46], [4, -33]]); g.closePath(); fill('#8a94b4'); ink(LAMP, f, 1); }); } } const bx = 326 + 96 * br; glow(bx, 196, 80, 70, RED, 0.6 * (1 - out)); light(bx, 196, 15 - 6 * br, RED, 1 - 0.6 * out); crown(bx, 178 + 6 * br, RED);
      glow(X, Y, 60 + 110 * br, 50 + 60 * br, GOLD, 0.6); mind(X, Y, 11, now, { gold: 1 }); rays(X, Y, 18, 34 + 14 * br, now, 1);
    },
    dam({ s, now }) {
      sky(0.7); const br = ramp(s, 2.8, 6), Y0 = 118, Y1 = 190; hills(96); g.fillStyle = '#27477a'; g.fillRect(L, 100, R - L, 60); for (let n = 0; n < 20; n++) { const x = -150 + mod(RND[n][0] * 700 + now * 9, 700), y = 104 + RND[n][1] * 12; shape([[x, y], [x + 8, y - 3, x + 16, y], [x + 24, y + 3, x + 32, y]]); ink(LAMP, 0.6, 1); } ground(Y1);
      // 一道长长的土堤，先只有一个小洞漏水；洞没人管，缺口越冲越大，整村都淹了
      const w = lerp(5, 92, br), top = lerp(156, Y0 - 4, ramp(br, 0.1, 0.5)); const bank = (a, b) => { path([[a, Y0 + 2], [b, Y0 + 2], [b, Y1 + 8], [a, Y1 + 8]]); g.closePath(); fill('#5a4636'); }; if (top > Y0) bank(L, R); else { bank(L, 200 - w); bank(200 + w, R); } seg(L, Y0, top > Y0 ? R : 200 - w, Y0, ORA, 1, 2.4); if (top <= Y0) seg(200 + w, Y0, R, Y0, ORA, 1, 2.4); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 170], x = -140 + a * 680, y = Y0 + 12 + b * 58; if (Math.abs(x - 200) > w + 8 || (top > Y0 && y < top - 8)) rock(x, y, 3 + c * 5, n, '#6b5442', ORA); }
      for (const [x, n] of [[84, 0], [306, 1], [366, 2], [30, 3]]) { at(x, 252 + (n % 2) * 8, 0.35 * br * (n % 2 ? 1 : -1), () => hut(0, 14 * br, 64, 58, 1 - br, now, n)); } const spread = lerp(10, 420, br); path([[200 - w * 0.8, top], [200 + w * 0.8, top], [200 + w, Y1 + 6], [200 + spread, 236 + 8 * br], [200 + spread, 300], [200 - spread, 300], [200 - spread, 236 + 8 * br], [200 - w, Y1 + 6]]); g.closePath(); g.save(); g.globalAlpha = 0.9; fill('#40335c'); g.restore(); ink(RED, 1, 1.8); for (let n = 0; n < 40; n++) { const q = mod(now * 0.7 + RND[n][2], 1), d = RND[n][0] * 2 - 1, y = lerp(top, 290, q), sp = q < 0.4 ? w * 0.8 : lerp(w, spread * 0.9, (q - 0.4) / 0.6); shape([[200 + d * sp, y], [200 + d * sp + 2, y + 6, 200 + d * sp * 1.04, y + 12]]); ink(n % 3 ? LAMP : '255,170,150', 0.8, 1.4); }
      mind(200, lerp(96, 78, br), 9, now, { red: 0.4 + 0.6 * br }); flares(200, lerp(96, 78, br), 13, 10, br, now);
    },
    give({ s, now, p }) {
      sky(0.9); hills(210); ground(212); const h = p.hoard, o = p.out, up = ramp(o, 0.5, 1); glow(300, 40, 190, 130, GOLD, 0.45 * up); tree(372, 216, 1.15, now, 1); hut(84, 222, 128, 124, 0.15, now);
      // 左边：抱着一堆罐子不放手，门里黑黑的，自己也暗；右边：一罐一罐往外送，越送人越轻
      for (let n = 0; n < 9; n++) { const q = ramp(h * 1.4 - n * 0.06, 0, 0.8), r = n < 5 ? 0 : 1, x = 84 + (n < 5 ? n - 2 : n - 6.5) * 30 + (RND[n][0] - 0.5) * 7; pot(x, lerp(180, 264 - r * 22, q), 0.8 * q + 0.001); } light(84, 206, 8, RED, 0.35 + 0.35 * h); for (const e of [-1, 1]) { shape([[84, 212], [84 + e * 40, 212, 84 + e * 74 * h, 262]]); ink(RED, 0.75 * h, 2.2); }
      const gx = 262, Y = lerp(232, 104, up); dim(Math.max(o, 0.25), () => { for (let n = 0; n < 4; n++) { const q = ramp(o * 2.4 - n * 0.28, 0, 0.7), x = lerp(gx - 24 + n * 16, 200 + n * 44, q), y = 262 - Math.sin(Math.PI * q) * 34; pot(x, y, 0.62); mind(206 + n * 44, 242 - (n % 2) * 4, 6.4, now + n, { gold: q, a: 0.8 }); } }); glow(gx, Y, 60 + 70 * o, 50 + 50 * o, GOLD, 0.6 * o); mind(gx, Y, 9.5, now, { gold: Math.max(0.3, o), a: 0.5 + 0.5 * o }); rays(gx, Y, 16, 32, now, ramp(o, 0.5, 0.8)); if (up > 0) seg(gx, Y + 16, gx, 230, GOLD, 0.35 * up, 1.4);
    },
    thrones({ s, now }) {
      sky(1); const a = ramp(s, 0, 2), b = ramp(s, 2, 4), c = ramp(s, 4, 6.4); hills(226); ground(228); for (let n = 0; n < 7; n++) hut(L + 40 + n * 104, 234 + (n % 2) * 5, 44, 42, a, now, n);
      // 地上的王座、云上的宫、再上面满天的世界，一层比一层高
      dim(a, () => { seat(200, 236, 46); seat(200, 229, 32); light(200, 212, 10, VIO, 1); crown(200, 199); }); dim(b, () => { cloud(200, 142, 118, 1, '#2c3a62'); for (const x of [-58, -20, 20, 58]) seg(200 + x, 136, 200 + x, 108, GOLD, 0.9, 2.6); shape([[128, 108], [134, 84, 200, 82], [266, 84, 272, 108]]); g.closePath(); fill('#3a4a7a'); ink(GOLD, 1, 1.6); light(200, 124, 8.5, WHITE, 1); glow(200, 112, 120, 60, GOLD, 0.4); }); dim(c, () => { glow(200, 30, 240, 60, WHITE, 0.35); for (const [x, y, r] of [[84, 40, 46], [318, 34, 50], [28, 88, 38], [374, 92, 40]]) { cloud(x, y + 8, r, 1, '#33446e'); light(x, y - 4, r * 0.17, WHITE, 1); } light(200, 34, 10, WHITE, 1); rays(200, 34, 16, 34, now, 1, WHITE); });
    },
    stream({ s, now }) {
      sky(1); const k = ramp(s, 0.6, 2.6), go = ramp(s, 2.4, 8); dawn(0.6 * go); glow(292, 146, 60 + 220 * go, 40 + 110 * go, GOLD, 0.7 * go); hills(150); ground(152); const M = (u) => [lerp(112, 292, u) + Math.sin(u * 7) * 40 * (1 - u), lerp(272, 156, u ** 0.8)], W = (u) => lerp(62, 7, u ** 0.7);
      // 那些高座都留在身后小小的；他踏进河里，河自己带着他往亮处去
      const l = [], r = []; for (let n = -4; n <= 40; n++) { const u = n / 40, v = Math.max(0, u), [x, y] = M(v), e = u < 0 ? -u * 400 : 0; l.push([x - W(v) - e * 0.4, y + e]); r.push([x + W(v) + e * 0.2, y + e]); } path([...l, ...r.reverse()]); g.closePath(); fill('#27508c'); ink(go > 0.5 ? GOLD : LAMP, 1, 1.6); for (let n = 0; n < 26; n++) { const u = mod(RND[n][0] + now * 0.07, 1), [x, y] = M(u), w = W(u), d = (RND[n][1] - 0.5) * 1.5 * w; shape([[x + d - w * 0.16, y + 3], [x + d, y - 2, x + d + w * 0.2, y - 3]]); ink(n % 3 ? LAMP : GOLD, 0.75, 1.3); }
      dim(1 - 0.6 * go, () => { seat(38, 226, 24); crown(38, 224); }); tree(376, 178, 1, now, 1); grass(200, 284, 30); const [sx, sy] = M(0.08), q = ramp(go, 0, 1) * 0.86 + 0.08, [mx, my] = M(q), x = k < 1 ? lerp(38, sx, k) : mx, y = k < 1 ? lerp(204, sy - 6, k) - Math.sin(Math.PI * k) * 20 : my - 6, z = lerp(11, 5.5, go); glow(x, y, 80, 60, GOLD, 0.6); if (k >= 1) for (let n = 0; n < 2; n++) { const e = mod(now * 0.4 + n / 2, 1); ell(x, y + 7, 12 + e * 24, 3 + e * 6); ink(GOLD, 0.8 * (1 - e) * (1 - 0.5 * go), 1.2); } mind(x, y, z, now, { gold: k }); rays(x, y, z * 1.6, z * 3, now, k);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
