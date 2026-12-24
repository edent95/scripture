// 《以弗所书》第 4 章的画面：配得上呼召；只有一个；降下又升上；海浪和各样的风；一条船的各样木料；旧衣与新衣；太阳下山以前。光色照第 1 章。
// 「身体、关节」不画身体，画一条拼起来的船；旧人新人是一件旧衣、一件新衣，平挂平放，离光远远的。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, FAIR, LEAF, RED, scatter } from './philippians-1.js';
import { WARM, ephProps } from './ephesians-1.js';

export const BEATS = [
  { at: '配得上这呼召', set: 'walk', dur: 7.5, p: {} },
  { at: '凡事谦卑、温柔', set: 'bear', dur: 7.5, p: {} },
  { at: '用和平彼此联结', set: 'bind', dur: 7.5, p: {} },
  { at: '身体只有一个', set: 'hearth', dur: 7.5, p: {} },
  { at: '洗礼（浸到水里的仪式）', set: 'pool', dur: 8, p: {} },
  { at: '在万有之上，贯穿万有', set: 'all', dur: 8, p: {} },
  { at: '所赏赐的分量', set: 'measure', dur: 7.5, p: {} },
  { at: '掳走了一群俘虏', set: 'high', dur: 8, p: {} },
  { at: '降到地的低处', set: 'depth', dur: 8, p: {} },
  { at: '他所赐的', set: 'gifts', dur: 8, p: {} },
  { at: '为要装备圣徒', set: 'yard', dur: 8, p: {} },
  { at: '那丰满的身量', set: 'grow', dur: 7.5, p: {} },
  { at: '吹得起伏不定', set: 'sea', dur: 8, p: { storm: 0.7 } },
  { at: '用爱说真话', set: 'sea', dur: 8, p: { storm: 0.04, calm: 1 } },
  { at: '每一个关节', set: 'hull', dur: 8, p: {} },
  { at: '虚妄的心思', set: 'dark', dur: 8, p: {} },
  { at: '贪得无厌', set: 'leak', dur: 7.5, p: {} },
  { at: '不是这样学的', set: 'learn', dur: 7.5, p: {} },
  { at: '你们要脱去旧人', set: 'robe', dur: 7.5, p: { off: 1 } },
  { at: '不断更新', set: 'oil', dur: 7.5, p: {} },
  { at: '穿上新人', set: 'robe', dur: 8, p: { off: 1, on: 1 } },
  { at: '各人和邻人说真话', set: 'truth', dur: 7.5, p: {} },
  { at: '太阳下山', set: 'sunset', dur: 8, p: {} },
  { at: '倒要辛苦劳作', set: 'labor', dur: 8, p: {} },
  { at: '坏话一句也不要', set: 'words', dur: 8, p: {} },
  { at: '忧伤', set: 'sealed', dur: 7.5, p: {} },
  { at: '一切苦毒', set: 'sweep', dur: 7.5, p: {} },
  { at: '互相饶恕', set: 'forgive', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), sea: { storm: 0.7, calm: 0 }, robe: { off: 0, on: 0 } };
const FOG = scatter(26, L, R, 60, 250, 63, 50), GLINT = scatter(46, L, R, -60, 250, 29, 34), LOST = scatter(11, 50, 350, 176, 250, 14, 34);

const sets = (K0) => {
  const K = ephProps(K0), { g, at, ell, fill, foam, hills, ink, jar, light, moon, path, ring, seg, sky, water, ship, wheat, haze, ground, scene, fade, poly, box, bowl, lamp, loaf, sack, table, basket, glory, rays, chain, road, scroll, letter, torch, flow, bank, tileHouse, room, turn, lit, me, step, papyrus } = K;
  const robe = (x, y, c, line, k = 1, a = 1, holes = 0) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); poly([[-46, 0], [46, 0], [44, 86], [30, 90], [14, 86], [-4, 91], [-22, 86], [-44, 90]], c, line, 1, 1.8); seg(-46, 6, 46, 6, line, 0.8, 1.2); for (let n = 0; n < 7; n++) { g.beginPath(); g.moveTo(-34 + n * 11, 8); g.quadraticCurveTo(-37 + n * 11.4, 46, -33 + n * 11, 85); ink(line, 0.45, 1.2); } if (holes > 0) for (const [u, v, r] of [[-24, 34, 6], [12, 26, 4.5], [26, 58, 7], [-8, 64, 5], [-32, 72, 4], [4, 46, 3]]) { ell(u, v, r * holes, r * 0.75 * holes, u); fill('#0a0f20'); ink(line, 0.8, 1); } }));
  return {
    walk({ s, now }) {
      sky(1); hills(140, L, R, 0.9); ground(140, 0.4); const k = cl((s - 0.3) / 6.4), f = (t) => [200 + Math.sin(t * 5.4) * lerp(96, 12, t), lerp(262, 146, t ** 0.85)]; road(f, (t) => lerp(20, 4, t), { n: 28 }); haze(200, 118, 150, 0.9); rays(200, 118, 20, 40, now, 0.8); glory(200, 118, 13, now); // 光在路的尽头招呼；一行人照着路走，踩过的地方都亮了
      const P = []; for (let n = 0; n <= 40; n++) if (n / 40 <= k * 0.86) P.push(f(n / 40)); if (P.length > 1) { path(P); ink(GOLD, 0.35, 9); path(P); ink('255,226,158', 0.8, 2.4); } for (let n = 6; n >= 0; n--) { const t = cl(k * 0.9 - n * 0.075 + 0.02), [x, y] = f(t); if (k * 0.9 - n * 0.075 > -0.03) turn(x + (n % 2 ? 6 : -6) * (1 - t), y - 6 - step(now + n, k < 1), lerp(7, 3.4, t), k); } tileHouse(44, 190, 50, 34, 0.7); tileHouse(364, 190, 50, 34, 0.7);
    },
    bear({ s, now }) {
      const H = 232, k = ramp(s, 0.4, 2.6), j = ramp(s, 2.8, 4.8), go = ramp(s, 4.6, 7.4) * 46; scene(H, 0.9, 0.6); haze(200, 190, 170, 0.5 * j); // 一根大木头，几个人一起抬；有一个快撑不住了，旁边的人靠过来，木头又平了
      const x0 = 50 + go, sag = 26 * k * (1 - j), Y = (u) => 176 + sag * u * u, A = []; for (let n = 0; n <= 14; n++) A.push([x0 + n * 18, Y(n / 14)]); path(A); ink(CLAY, 1, 23); path(A); ink('86,58,42', 1, 20); for (const d of [-5, 0, 5]) { path(A.map(([x, y]) => [x, y + d])); ink(CLAY, 0.45, 1); } ell(x0 + 252, Y(1), 6, 11.5); fill('#80563a'); ink(FAIR, 1, 1.3); for (const r of [3, 7]) { ell(x0 + 252, Y(1), r * 0.5, r); ink(FAIR, 0.6, 0.8); }
      [0.06, 0.24, 0.42, 0.6, 0.78].forEach((u, n) => turn(x0 + u * 252, Y(u) + 26 - step(now + n, go > 0 && go < 46), 6.8, j)); turn(x0 + 238, Y(0.95) + 27, 6.4 - 1.6 * k * (1 - j), j, lerp(1, 0.5, k * (1 - j))); [[372, 246], [354, 256]].forEach(([x, y], n) => turn(lerp(x + 20, x0 + [214, 258][n], j), lerp(y, 212, j) - step(now + n, j > 0 && j < 1), 6.6, j));
    },
    bind({ s, now }) {
      const H = 236, k = ramp(s, 0.4, 3.4), b = ramp(s, 3.2, 5.4), Y = 192; scene(H, 0.9, 0.6); haze(200, 150, 170, 0.8 * b); // 散在地上的麦秆，拢到一起，一条金色的绳子把它们扎紧
      for (let n = 0; n < 34; n++) { const u = (n / 33) * 2 - 1, k1 = ease(cl(k * 1.4 - ((n * 0.618) % 1) * 0.4)), a0 = -1.57 + (((n * 0.382) % 1) - 0.5) * 3, x0 = 20 + ((n * 0.618) % 1) * 360, y0 = 236 + (n % 3) * 7, a1 = -1.57 + u * 0.4, len = 96 + ((n * 0.7236) % 1) * 34, x = lerp(x0, 200 + u * 14, k1), y = lerp(y0, Y, k1), a = lerp(a0, a1, k1); const tx = x + Math.cos(a) * len, ty = y + Math.sin(a) * len, bx = x - Math.cos(a) * 54 * k1, by = y - Math.sin(a) * 54 * k1; seg(bx, by, tx, ty, '224,178,96', 1, 1.8); for (let m = 0; m < 6; m++) for (const e of [-1, 1]) { const r = len - m * 5; seg(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a) * (r + 6) + Math.cos(a + 1.57) * 4 * e, y + Math.sin(a) * (r + 6) + Math.sin(a + 1.57) * 4 * e, '248,206,122', 1, 1.9); } }
      for (let n = 0; n < 3; n++) { const q = cl(b * 3 - n); if (q > 0) { ell(200, Y - 5 + n * 5, 23, 4, 0, Math.PI, Math.PI * (1 - q)); g.beginPath(); g.ellipse(200, Y - 5 + n * 5, 23, 4, 0, Math.PI, Math.PI * (1 - q), true); ink('140,84,40', 1, 6); ink('255,232,170', 1, 3.4); } } fade(ramp(b, 0.85, 1), () => { path([[204, Y + 6], [214, Y + 20], [210, Y + 30]]); ink('255,232,170', 1, 3); path([[198, Y + 6], [190, Y + 22], [193, Y + 32]]); ink('255,232,170', 1, 3); }); lit([[70, 252], [98, 258], [306, 257], [334, 251]], 6.4, b);
    },
    hearth({ s, now }) {
      const H = 210, k = ramp(s, 0.8, 5); scene(H, 0.8, 0.6); haze(200, 190, 70 + 130 * k, 0.4 + 0.5 * k, '250,190,100'); // 每个人拿着自己的一小簇火，放进同一堆里，烧成一个大火
      for (let n = 0; n < 11; n++) { const a = (n / 11) * Math.PI; ell(200 + Math.cos(a) * 46, 226 + Math.sin(a) * 13, 9, 6); fill('#33416b'); ink(LAMP, 0.95, 1.1); } for (const [a, b] of [[-26, 24], [24, -26], [-14, 30], [16, -32]]) seg(200 + a, 224, 200 + b * 0.5, 206, CLAY, 1, 5); K.fire(200, 220, lerp(0.25, 2.3, k), now, 1);
      for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, d = 78 + Math.floor(n / 2) * 24, x = 200 + e * d, y = 236 + (n % 3) * 9, q = ease(cl(k * 1.5 - n * 0.05)); turn(x, y, 6, k); if (q < 0.96) { const X = lerp(x - e * 12, 200, q), Y = lerp(y - 6, 206, q) - Math.sin(Math.PI * q) * 16; haze(X, Y - 8, 26, 0.7, '250,190,100'); K.flame(X, Y, 17, 4.4, now * 6 + n, '244,150,70', 1); K.flame(X, Y, 9, 2.2, now * 6 + n, '255,236,190', 1); } }
    },
    pool({ s, now }) {
      const H = 178; sky(1); hills(H, L, R, 0.7); ground(H, 0.5); haze(200, 60, 180, 0.7); rays(200, 56, 18, 34, now, 0.7); glory(200, 56, 13, now); K.palm(26, H + 8, 66, 0.8); K.palm(376, H + 10, 58, 0.7); // 只有一个池子：一个接一个从左边下去，从右边上来，都亮了
      poly([[70, 196], [330, 196], [368, 262], [32, 262]], '#2a3763', LAMP, 1, 1.5); for (let n = 0; n < 3; n++) { const q = n * 9; poly([[88 + q * 1.4, 202 + q * 0.7], [312 - q * 1.4, 202 + q * 0.7], [340 - q * 1.6, 254 - q * 0.7], [60 + q * 1.6, 254 - q * 0.7]], ['#22305a', '#1d2a50', '#2c5a86'][n], LAMP, 0.8, 1.1); } g.save(); g.beginPath(); path([[113, 214], [287, 214], [311, 242], [89, 242]]); g.closePath(); g.clip(); haze(200, 228, 110, 0.7); for (let n = 0; n < 6; n++) { const P = []; for (let x = 80; x < 322; x += 7) P.push([x, 217 + n * 5 + Math.sin(x * 0.09 + now * 1.6 + n) * 1.3]); path(P); ink(LAMP, 0.6, 1); } for (let n = 0; n < 7; n++) seg(200 - 14 + (n % 3) * 4, 216 + n * 4, 200 + 14 - (n % 2) * 6, 216 + n * 4, GOLD, 0.9, 1.6); g.restore();
      for (let n = 0; n < 7; n++) { const t = cl((s - 0.3 - n * 0.75) / 3.2), x = t < 1 ? lerp(24 - n * 9, 376, t) : 376, X = lerp(x, 262 + n * 18, ramp(t, 0.9, 1)), dip = ramp(t, 0.2, 0.42) * (1 - ramp(t, 0.6, 0.84)), y = 250 - 26 * Math.sin(Math.PI * ramp(t, 0.12, 0.88)) + 8 * dip + (t >= 0.9 ? (n % 2) * 8 : 0); turn(X, y - step(now + n, t > 0 && t < 1), 6, ramp(t, 0.42, 0.62)); if (dip > 0.6) { ell(X, y + 5, 13, 3.4); ink(LAMP, 0.9, 1.2); } }
    },
    all({ s, now }) {
      const k = ramp(s, 0.4, 2.4), b = ramp(s, 2, 4.6), c = ramp(s, 4.2, 6.8); sky(1); haze(200, 0, 230, 0.95 * k); rays(200, 8, 26, 60, now, k); glory(200, 8, 17, now, k); // 在上头；从上到下贯穿天、山、海、地；最后每样东西里面都有一点
      hills(150, L, R, 1); poly([[226, 154], [252, 124], [270, 116], [296, 82], [308, 86], [322, 76], [346, 104], [362, 100], [390, 128], [420, 154]], '#1b2747', PALE, 0.9, 1.3); path([[296, 82], [292, 106], [304, 122], [296, 152]]); ink(PALE, 0.5, 1); path([[322, 76], [330, 104], [322, 126]]); ink(PALE, 0.5, 1); for (let n = 0; n < 7; n++) seg(332 + n * 7, 100 + n * 5, 326 + n * 7, 116 + n * 5, PALE, 0.35, 1); water(0, 3, 0.05, 156); g.fillStyle = '#16203e'; g.fillRect(L, 200, R - L, 400); seg(L, 200, R, 200, PALE, 0.8, 1.3); K.palm(52, 204, 62, 0.9); tileHouse(112, 206, 52, 36, c); at(152, 180, 0, () => { g.scale(0.34, 0.34); ship({ sail: 1 }); }); K.sheep(286, 222, 1.1, now); for (let n = 0; n < 8; n++) wheat(320 + n * 8, 218, 26, now, 1, '224,186,104'); jar(250, 226, 24, 1);
      const y = lerp(8, 330, b); if (b > 0) { const q = g.createLinearGradient(160, 0, 240, 0); q.addColorStop(0, 'rgba(255,222,150,0)'); q.addColorStop(0.5, 'rgba(255,226,160,0.5)'); q.addColorStop(1, 'rgba(255,222,150,0)'); g.fillStyle = q; g.fillRect(160, 8, 80, y - 8); flow((t) => [200 + Math.sin(t * 9) * 8, lerp(20, y, t)], now, { n: 16, sp: 0.16 }); } [[318, 112], [68, 160], [60, 146], [112, 188], [300, 206], [365, 200], [262, 214], [20, 170], [150, 172], [250, 176], [390, 176], [-60, 180], [470, 180], [150, 226], [232, 222]].forEach(([x, Y], n) => { const q = ramp(c, n * 0.05, n * 0.05 + 0.3); haze(x, Y, 24, 0.8 * q); light(x, Y, 3, WARM, q); });
    },
    measure({ s, now }) {
      const H = 214; scene(H, 0.8, 0.5); haze(200, 0, 200, 0.7); table(200, 206, 380, 40); // 大大小小的器皿，各有各的分量，每一只都刚好满
      [[44, 34], [92, 58], [146, 88], [208, 46], [262, 104], [322, 64], [364, 32]].forEach(([x, h], n) => { const a = 0.3 + ((n * 3) % 7) * 0.5, k = ramp(s, a, a + 1.6); if (k > 0 && k < 1) for (let m = 0; m < 9; m++) { const t = (now * 0.9 + m / 9) % 1; ell(x + Math.sin(m * 2 + n) * h * 0.05, lerp(-20, 200 - h, t), 2, 2); fill(`rgba(255,226,158,${t})`); } K.openJar(x, 203, h, k, now, n); }); [[44, 246], [92, 254], [146, 246], [208, 254], [262, 246], [322, 254], [364, 246]].forEach(([x, y], n) => { const a = 0.3 + ((n * 3) % 7) * 0.5; turn(x, y, 6, ramp(s, a + 1, a + 2)); });
    },
    high({ s, now }) {
      const k = ramp(s, 0.4, 5), y = lerp(118, 26, k), H = 226, d = ramp(s, 4.2, 6.6); scene(H, 0.9, 0.6); haze(200, y, 130 + 50 * k, 0.9); // 光升上去，把锁链一起带走；天上落下一份份礼物，每个人都有
      for (const e of [-1, 0, 1]) { const x = 200 + e * 38, top = y + 26 + Math.abs(e) * 8; for (let m = 0; m < 8; m++) { ell(x + Math.sin(m * 0.5 + now + e) * 3, top + m * 8, m % 2 ? 1.6 : 3.6, 5.6); ink('176,186,212', 1 - ramp(k, 0.75, 1) * 0.6, 1.8); } } rays(200, y, 18, 38, now, 0.5 + 0.5 * k); glory(200, y, 13, now); K.flow((t) => [200, lerp(H, y + 100, t)], now, { n: 5, sp: 0.3, a: 1 - k });
      [38, 100, 162, 224, 286, 348].forEach((x, n) => { const q = ease(cl((s - 3.6 - (n % 4) * 0.35) / 2.4)), Y = 240 + (n % 2) * 10; turn(x, Y, 6.2, ramp(q, 0.8, 1)); if (q > 0) { const X = lerp(200 + (x - 200) * 0.4, x + 24, q), v = lerp(60, Y + 5, q); haze(X, v - 8, 34, 0.7); if (n % 4 === 0) loaf(X, v, 1.7); else if (n % 4 === 1) lamp(X + 4, v, 0.85, now); else if (n % 4 === 2) jar(X, v, 32, 1); else letter(X, v - 5, 24, 0.1, 1.3); } });
    },
    depth({ s, now }) {
      const H = 130, a = ramp(s, 0.3, 3), b = ramp(s, 3.6, 7), y = b > 0 ? lerp(256, -16, b) : lerp(46, 256, a); sky(1); hills(H, L, R, 0.7); [['#18213f', 0], ['#141b34', 44], ['#101629', 88], ['#0b1020', 128]].forEach(([c, d], n) => { const P = []; for (let x = L; x <= R; x += 14) P.push([x, H + d + (n ? Math.sin(x * 0.03 + n * 2) * 6 : 0)]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); path(P); ink(PALE, n ? 0.4 : 0.9, 1.3); }); // 先一路降到地的最底下，再一路升到天的上头，经过的地方都亮了
      g.beginPath(); for (let n = 0; n < 80; n++) { const x = L + ((n * 0.618) % 1) * (R - L), Y = H + 12 + ((n * n * 0.137) % 1) * 150; g.moveTo(x, Y); g.lineTo(x + 7, Y + (n % 3) - 1); } ink(PALE, 0.25, 1); const low = b > 0 ? 256 : y; for (let v = 46; v < low; v += 15) { ell(188, v, 1.7, 1.7); fill('rgba(255,226,158,0.6)'); } if (b > 0) for (let v = 256; v > y; v -= 15) { ell(212, v, 1.7, 1.7); fill('rgba(255,226,158,0.9)'); } GLINT.forEach(([x, Y]) => { const q = b > 0 ? cl((Y - y) / 40) : 0; haze(x, Y, 22, 0.6 * q); light(x, Y, 2.6, WARM, q); }); haze(200, y, 110 + 60 * b, 0.9); rays(200, y, 18, 32, now, 0.4 + 0.6 * b); glory(200, y, 12, now); tileHouse(70, H + 1, 46, 32, 0.3 + 0.7 * b); tileHouse(330, H + 1, 46, 32, 0.3 + 0.7 * b);
    },
    gifts({ s, now }) {
      const H = 214; scene(H, 0.8, 0.5); haze(200, 20, 200, 0.7); box(-20, 192, 440, 14, '#2d3c6a', LAMP, 1, 1.4); box(-8, 206, 416, 22, '#26335a', LAMP, 0.9, 1.2); // 五样东西，各是一种人手里的：信、喊话的火把、远行的包和杖……一样一样放下来
      const it = [(x, y) => { letter(x - 4, y - 8, 52, -0.06, 1.2); letter(x + 6, y - 22, 46, 0.05, 1.1); }, (x, y) => torch(x, y - 4, 1.35, now), (x, y) => { sack(x + 6, y, 1.15); seg(x - 22, y, x - 14, y - 72, CLAY, 1, 3.6); }, (x, y) => { K.sheep(x + 6, y, 1.25, now, 1); g.beginPath(); g.moveTo(x - 24, y); g.lineTo(x - 24, y - 58); g.arc(x - 16, y - 58, 8, Math.PI, 0.5); ink(CLAY, 1, 3.4); }, (x, y) => scroll(x, y - 28, 62, 50, 1, 1)];
      it.forEach((f, n) => { const x = 44 + n * 78, k = ramp(s, 0.1 + n * 0.95, 1.4 + n * 0.95); if (k <= 0) return; haze(x, lerp(20, 170, k), 52, 0.8); fade(cl(k * 3), () => f(x, lerp(40, 191, k))); }); [30, 58, 108, 136, 186, 214, 264, 292, 342, 370].forEach((x, n) => turn(x, 244 + (n % 2) * 9, 6, ramp(s, 1.6 + Math.floor(n / 2) * 1.15, 2.4 + Math.floor(n / 2) * 1.15)));
    },
    yard({ s, now }) {
      const H = 232, k = ramp(s, 0.4, 7); scene(H, 0.8, 0.6); haze(272, 160, 150, 0.4 + 0.4 * k); // 各人领了家什：有人背石头，有人和泥，有人拉线；墙一层层高起来
      for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) { const n = r * 5 + c, t = ease(cl(k * 32 - n - 1)); if (t <= 0) continue; const w = 32, x = 200 + c * w - (r % 2) * 9; box(x, H - 18 - r * 18 - (1 - t) * 26, w - 1, 17, t < 1 ? '#7a5c2e' : '#2f3e6e', t < 1 ? GOLD : LAMP, 1, 1.2); } for (const x of [186, 372]) { seg(x, H + 2, x, 96, CLAY, 1, 3); } seg(186, 122 + 0, 372, 122, FAIR, 0.9, 1.2); seg(376, 122, 376, 170, FAIR, 1, 1.2); poly([[372, 170], [380, 170], [376, 182]], '#80563a', FAIR, 1, 1.2);
      for (const e of [0, 14]) seg(150 + e, H + 2, 178 + e, 128, CLAY, 1, 2.4); for (let m = 1; m < 8; m++) seg(150 + m * 3.6, H + 2 - m * 13.4, 164 + m * 3.6, H + 2 - m * 13.4, CLAY, 1, 1.8); bowl(66, H + 14, 26, '150,110,80'); for (let n = 0; n < 4; n++) box(16 + n * 12, H - 6 - (n % 2) * 13, 24, 12, '#2f3e6e', LAMP, 0.95, 1.1);
      for (let n = 0; n < 5; n++) { const t = (now * 0.1 + n / 5) % 1, x = lerp(52, 196, t), y = 246 + (n % 2) * 8; turn(x, y - step(now + n, true), 6, 0.3 + 0.7 * k); if (n % 2 === 0) box(x - 8, y - 22, 17, 10, '#2f3e6e', LAMP, 1, 1.1); } [[222, 250], [262, 256], [306, 250], [348, 256]].forEach(([x, y], n) => turn(x + Math.sin(now * 1.4 + n) * 4, y, 6, 0.3 + 0.7 * k)); turn(172, lerp(200, 140, k), 5.4, k);
    },
    grow({ s, now }) {
      const H = 232, k = ramp(s, 0.5, 6.4); scene(H, 1, 0.6); haze(200, 60, 190, 0.5 + 0.4 * k); rays(240, 34, 16, 30, now, 0.8); glory(240, 34, 11, now); seg(64, H + 4, 64, 52, CLAY, 1, 7); seg(64, H + 4, 64, 52, '122,86,58', 1, 4.6); for (let n = 0; n < 5; n++) { const y = 66 + n * 34; ell(64, y, 5, 2); fill('#c89a64'); ink(FAIR, 1, 1); } // 量高的芦苇杆旁边，几棵小树苗一起长，长到顶
      [[142, 0, 1, 1], [240, 0.14, 0.82, -1], [334, 0.06, 0.95, 1]].forEach(([x, d, z, e], i) => { const u = ease(cl((k - d) / (1 - d))), h = lerp(16, 128 * z, u), top = H + 6 - h, w = lerp(8, 38 * z, u); g.beginPath(); g.moveTo(x - 2 - 5 * u, H + 6); g.quadraticCurveTo(x + e * 7 * u, H + 6 - h * 0.5, x - 2 * u, top); g.lineTo(x + 3 * u, top); g.quadraticCurveTo(x + e * 7 * u + 6 * u, H + 6 - h * 0.5, x + 3 + 5 * u, H + 6); g.closePath(); fill('#5a4030'); ink(CLAY, 1, 1.2); for (const q of [-0.6, 0.55]) seg(x + e * 4 * u, top + h * 0.22, x + q * w, top - w * 0.2, CLAY, 1, 2.4 * u); const m = Math.round(lerp(7, 70, u)); for (let n = 0; n < m; n++) { const a = n * 2.39996 + i, v = Math.sqrt((n + 0.5) / m); K.leaf(x + Math.cos(a) * v * w * (1 + 0.14 * Math.sin(a * 3 + i)), top - w * 0.4 + Math.sin(a) * v * w * 0.86, a + Math.sin(now + n) * 0.07, lerp(0.55, 0.85, u), LEAF, 0.95); } }); lit([[40, 250], [68, 258], [150, 256], [256, 256], [314, 257], [372, 250]], 6, k);
    },
    sea({ s, now, p, B }) {
      const st = p.storm, c = p.calm; sky(1 - 0.6 * st); haze(330, 60, 220, 0.9 * c); rays(330, 62, 20, 44, now, c); glory(330, 62, 14, now, c); if (st > 0.1) bank(26, 26, now, { c: PALE, f: '#121a30', a: cl(st * 1.6) }); // 浪从各边来，风从各边吹，船打转；后来风平了，满帆朝着光走
      for (let n = 0; n < 22; n++) { const e = n % 3 === 0 ? -1 : 1, t = (now * 0.6 + n * 0.381) % 1, x = e > 0 ? lerp(-260, 640, t) : lerp(660, -260, t), y = 34 + ((n * 47) % 130), P = []; for (let m = 0; m < 12; m++) P.push([x + e * m * 6, y + Math.sin(m * 0.45 + n) * 5 + m * (n % 4 - 1.5)]); path(P); ink(n % 3 ? PALE : RED, 0.75 * cl(st * 1.5), 1.6); }
      water(0, 2, st, 178); const y = lerp(196, K.sea(200, 2, st, 178) + 8, cl(st * 2)); at(lerp(200 + Math.sin(now * 0.9) * 26, lerp(150, 232, c), c), y, Math.sin(now * 1.7) * 0.3 * cl(st * 1.6) - 0.02, () => { g.scale(1.25, 1.25); ship({ sail: lerp(0.35, 1, c) }); for (const x of [-26, -10, 14, 30]) turn(x, -16, 4.2, c); }); water(3, 8, st, 178); foam(3, st); foam(6, st);
    },
    hull({ s, now }) {
      const H = 236, k = cl((s - 0.3) / 6.4); scene(H, 0.9, 0.6); haze(200, 170, 200, 0.3 + 0.5 * ramp(s, 5, 7.4)); // 一条正在造的船：龙骨、肋木、船板、桅杆、绳子，一样一样接上去，榫钉一颗颗钉好
      const part = (a, dx, dy, f) => { const t = ease(cl((k - a) / 0.12)); if (t <= 0) return; if (t < 1) haze(200 + dx * (1 - t), 190 + dy * (1 - t), 50, 0.5); fade(cl(t * 3), () => at(dx * (1 - t), dy * (1 - t), 0, () => f(t < 1 ? GOLD : CLAY))); }, B = (u, v) => [200 + u * lerp(124, 78, v), lerp(172 - 22 * u * u, 220, v)];
      for (const x of [140, 200, 260]) box(x - 7, 222, 14, 18, '#33416b', LAMP, 0.9, 1.1); part(0, -120, 0, (c) => { path([B(-1, 1), B(0, 1), B(1, 1)]); ink(c, 1, 9); path([B(-1, 1), B(1, 1)]); ink('92,62,44', 1, 6); }); [-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9].forEach((u, n) => part(0.08 + n * 0.035, 0, -90, (c) => { const [a, b] = B(u, 0), [d, e] = B(u, 1); g.beginPath(); g.moveTo(a, b - 6); g.quadraticCurveTo(a + u * 8, (b + e) / 2 + 10, d, e); ink(c, 1, 5); ink('92,62,44', 1, 2.6); }));
      for (let r = 0; r < 4; r++) for (const e of [-1, 1]) part(0.36 + r * 0.07 + (e > 0 ? 0.03 : 0), e * 130, -20, (c) => { const v0 = 1 - (r + 1) / 4, v1 = 1 - r / 4, P = [], Q = []; for (let m = 0; m <= 8; m++) { const u = (e * m) / 8; P.push(B(u, v0)); Q.push(B(u, v1)); } poly([...P, ...Q.reverse()], r % 2 ? '#6b4a34' : '#5a3d2a', c, 1, 1.4); for (let m = 1; m < 8; m += 2) { const [x, y] = B((e * m) / 8, (v0 + v1) / 2); ell(x, y, 1.6, 1.6); fill(`rgba(${GOLD},1)`); } }); part(0.7, 0, -120, (c) => { seg(200, 176, 200, 66, c, 1, 5); seg(200, 176, 200, 66, '92,62,44', 1, 2.6); }); part(0.8, 0, -80, (c) => { seg(150, 82, 250, 82, c, 1, 3.6); }); part(0.86, 60, -60, () => { for (const [x, y] of [[84, 152], [316, 152], [120, 166], [280, 166]]) seg(200, 68, x, y, FAIR, 0.9, 1.3); });
      [[34, 250], [66, 258], [104, 254], [150, 258], [252, 258], [296, 254], [336, 258], [368, 250]].forEach(([x, y], n) => turn(x, y - step(now * 0.6 + n, k < 1), 6, ramp(k, 0.3 + n * 0.08, 0.45 + n * 0.08)));
    },
    dark({ s, now }) {
      const H = 164, k = ramp(s, 0.5, 6); sky(0.5 - 0.45 * k); hills(H, L, R, 0.7); ground(H, 0.3); haze(330, 40, 120, 0.8 * (1 - k)); light(330, 42, 10, GOLD, 1 - k); // 光看不见了，雾越来越浓；各人绕着圈子走，走不出来，脚下是硬石头
      g.beginPath(); for (let n = 0; n < 22; n++) { const x = L + n * 57, y = 184 + (n % 4) * 20; g.moveTo(x, y); g.lineTo(x + 15, y + 7); g.lineTo(x + 31, y + 2); g.lineTo(x + 48, y + 11); g.moveTo(x + 15, y + 7); g.lineTo(x + 10, y + 17); } ink(PALE, 0.5, 1.2); LOST.forEach(([x, y], n) => { const a = now * (0.35 + (n % 3) * 0.12) * (n % 2 ? 1 : -1) + n * 2, r = 16 + (n % 3) * 5, X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r * 0.4; for (let m = 1; m < 9; m++) { const b = a - m * 0.36 * (n % 2 ? 1 : -1); ell(x + Math.cos(b) * r, y + 5 + Math.sin(b) * r * 0.4, 1.6, 0.9); fill(`rgba(${PALE},${0.6 - m * 0.06})`); } light(X, Y, 5, LAMP, lerp(1, 0.45, k)); }); FOG.forEach(([x, y], n) => haze(x + Math.sin(now * 0.2 + n) * 18, y, 105, 0.75 * k, n % 2 ? '58,62,88' : '12,15,30'));
    },
    leak({ s, now }) {
      const H = 224, k = ramp(s, 0.6, 7); scene(H, 0.4, 0.4); haze(200, 60, 170, 0.35, '200,170,120'); // 一只破了底的罐子，倒多少漏多少；旁边的罐子都空了，它还是不满
      jar(200, 238, 154, 1); path([[184, 122], [196, 144], [182, 164], [199, 184], [188, 212]]); ink('10,14,28', 1, 4); path([[184, 122], [196, 144], [182, 164], [199, 184], [188, 212]]); ink(FAIR, 0.9, 1.4); path([[196, 144], [214, 156], [208, 174]]); ink(FAIR, 0.9, 1.4); for (let n = 0; n < 16; n++) { const t = (now * 0.8 + n / 16) % 1; seg(200 + Math.sin(n * 2) * 6, lerp(-60, 74, t * t), 200 + Math.sin(n * 2) * 6, lerp(-60, 74, t * t) + 11, '226,196,140', 0.95, 2); } for (const [x, y] of [[186, 212], [180, 164], [212, 174], [214, 156]]) for (let n = 0; n < 6; n++) { const t = (now * 0.7 + n / 6 + x * 0.1) % 1; ell(x + (x < 200 ? -1 : 1) * t * 16, lerp(y, 250, t * t), 1.8, 1.8); fill(`rgba(226,196,140,${0.9 * (1 - t)})`); }
      ell(200, 246, 60 + 110 * k, 5 + 8 * k); fill('rgba(118,100,74,0.6)'); ink(CLAY, 0.7, 1); [[60, 0], [340, 3]].forEach(([x, n]) => at(x, 236, lerp(0, n < 2 ? 1.45 : -1.45, ramp(s, 0.8 + n * 1.1, 2 + n * 1.1)), () => jar(0, 0, 40, 0.9)));
    },
    learn({ s, now }) {
      const H = 232, k = ramp(s, 0.6, 4); scene(H, 0.8, 0.5); room(200, H, 310, 160, { now, hang: false }); haze(200, 130, 150, 0.8 * k); scroll(200, 136, 150, 74, k, ramp(s, 1.6, 6.2)); table(200, 182, 170, 34); lamp(292, 180, 0.9, now); [[80, 212], [112, 222], [146, 213], [180, 223], [214, 213], [248, 223], [284, 213], [316, 221]].forEach(([x, y], n) => { const q = ramp(s, 2 + n * 0.4, 3.2 + n * 0.4); flow((t) => [lerp(200 + (x - 200) * 0.5, x, t), lerp(170, y - 6, t)], now, { k: q, n: 4, sp: 0.4, r: 1.7 }); turn(x, y, 6.2, q); }); tileHouse(-80, H, 90, 60, 0.4); tileHouse(480, H, 90, 60, 0.4);
    },
    robe({ s, now, p, B }) {
      const H = 226; scene(H, 0.7, 0.4); g.fillStyle = '#1d2138'; g.fillRect(L, -400, R - L, 400 + H); g.beginPath(); for (let n = 0; n < 90; n++) { const x = L + ((n * 0.618) % 1) * (R - L), y = -40 + ((n * n * 0.137) % 1) * 256; g.moveTo(x, y); g.lineTo(x + 12, y + 1); } ink(CLAY, 0.3, 1); g.fillStyle = '#11172c'; g.fillRect(L, H, R - L, 300); seg(L, H, R, H, CLAY, 0.8, 1.6); jar(372, H + 4, 44, 0.9); const f = B.p.on ? 1 : ramp(s, 0.8, 3.6), n1 = B.p.on ? ramp(s, 0.8, 4.4) : 0; // 旧的那件又破又脏，从墙钉上掉下来，皱成一堆；后来新的一件展开，挂在亮处
      for (const x of [72, 164, 236, 328]) { seg(x, 88, x, 95, CLAY, 1, 5); } if (f < 1) robe(118, lerp(92, 150, f), '#4a4440', '176,150,130', 1, 1 - ramp(f, 0.6, 1), 1); if (f > 0.6) fade(ramp(f, 0.6, 1), () => { poly([[66, 226], [74, 214], [92, 210], [108, 215], [124, 208], [146, 212], [164, 220], [172, 227]], '#4a4440', '176,150,130', 1, 1.6); for (const [a, b, c, d] of [[86, 224, 100, 214], [112, 225, 128, 212], [140, 225, 150, 216]]) seg(a, b, c, d, '176,150,130', 0.7, 1.2); });
      if (n1 > 0) { haze(282, 134, 120, 0.85 * n1); g.save(); g.beginPath(); g.rect(220, 80, 124, 20 + 100 * n1); g.clip(); robe(282, 92, '#c9b48a', '255,246,222', 1.06); g.restore(); if (n1 < 1) seg(236, 98 + 98 * n1, 328, 98 + 98 * n1, FAIR, 1, 5); } turn(200, 246, 7, n1); lit([[60, 250], [100, 256], [300, 256], [344, 250]], 6, n1);
    },
    oil({ s, now }) {
      const H = 216, k = ramp(s, 0.6, 4.6), pour = ramp(s, 0.4, 1.2) * (1 - ramp(s, 5, 5.8)); scene(H, 0.7, 0.4); table(200, 204, 260, 44); haze(140, 160, 60 + 120 * k, 0.4 + 0.5 * k, '250,190,100'); // 灯快没油了，新的油一直添进去，火苗又高又亮
      lamp(190, 201, 2.5, now, lerp(0.25, 1.5, k)); { const q = ramp(s, 5.4, 7); at(lerp(258, 284, q), lerp(128, 162, q), -0.95 * pour - 0.1 * (1 - q), () => jar(0, 40, 64, 1)); } if (pour > 0.4) { const P = []; for (let n = 0; n <= 10; n++) { const t = n / 10; P.push([lerp(214, 196, t ** 0.6), lerp(140, 171, t * t)]); } path(P); ink('255,220,130', 0.95, 3.4); } lit([[64, 246], [96, 254], [300, 254], [336, 246]], 6, k); jar(86, 202, 34, 0.9);
    },
    truth({ s, now }) {
      const H = 206; scene(H, 1, 0.7); tileHouse(66, H, 96, 70, 0.9); tileHouse(334, H, 96, 70, 0.9); tileHouse(-80, H, 90, 60, 0.4); tileHouse(480, H, 90, 60, 0.4); const k = ramp(s, 1.6, 4.6), j = ramp(s, 4.4, 6.2); // 两个邻居中间那条线，本来绞成一团，后来扯直了，话直直地传过去
      const P = []; for (let n = 0; n <= 90; n++) { const t = n / 90, w = Math.sin(Math.PI * t) ** 1.5 * (1 - k); P.push([lerp(112, 288, t) + Math.sin(t * 31) * 40 * w, 236 + Math.cos(t * 23) * 32 * w - 8 * w]); } path(P); ink(k > 0.6 ? GOLD : CLAY, 0.25, 7); path(P); ink(k > 0.6 ? '255,226,158' : '190,140,96', 1, 1.9); haze(200, 236, 130, 0.5 * j); flow((t) => [lerp(112, 288, t), 236], now, { k: j, n: 7, sp: 0.3, r: 2.4 }); flow((t) => [lerp(288, 112, t), 236], now, { k: j, n: 7, sp: 0.3, r: 2.4, ph: 0.07 }); turn(100, 236, 8, j); turn(300, 236, 8, j);
    },
    sunset({ s, now }) {
      const H = 178, k = ramp(s, 0.3, 6.4), c = ramp(s, 1.6, 5), y = lerp(84, 172, k); sky(0.4 + 0.5 * k); K.dawn(1 - 0.75 * k); haze(290, y, 130, 0.8); ell(290, y, 17, 17); fill('#f2b25e'); ink(FAIR, 0.9, 1.4); poly([[L, 700], [L, H], [R, H], [R, 700]], '#141d38', PALE, 0.8, 1.3); hills(H + 1, L, R, 1); // 太阳往山后落；落下去以前，两个人的火气也退了，走到一起；门外那团黑影没地方进来
      const x = lerp(56, 0, ramp(s, 3.4, 6)); for (const e of [-1, 1]) { const X = 132 + e * lerp(46, 13, 1 - x / 56), Y = 232 + e * 7 * c; if (c < 0.98) { haze(X, Y, 62 + 8 * Math.sin(now * 5 + e), 0.95 * (1 - c), RED); } light(X, Y, 7.4, RED, 1 - c); turn(X, Y, 7.4, 1, c); } tileHouse(300, 238, 120, 74, 0.3 + 0.7 * k); for (let n = 0; n < 5; n++) { const P = []; for (let m = 0; m < 14; m++) P.push([lerp(372, 420, c) + n * 13 + Math.sin(m * 0.5 + now * 0.8 + n * 0.5) * 5, 240 - m * (5 + (n % 2))]); path(P); ink('70,58,72', 0.95, 6); } tileHouse(30, 206, 46, 32, k);
    },
    labor({ s, now }) {
      const H = 176, k = ramp(s, 1.2, 5), d = ramp(s, 4.6, 6.8); sky(1); K.dawn(0.5 * ramp(s, 0.4, 2.4)); hills(H, L, R, 0.9); ground(H, 0.5); tileHouse(330, H + 6, 70, 48, 0.8); // 从前半夜摸进人家的，如今在田里割麦、扎捆；最后把饼分给坐在路边的人
      for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) { const x = -120 + n * 15 + r * 5, y = 200 + r * 15; if (x > 250) continue; if (x > lerp(-140, 236, k)) wheat(x, y, 36, now, 1, '238,196,104'); else { seg(x, y, x, y - 6, '208,164,90', 0.9, 1.5); } } for (let n = 0; n < 4; n++) { const X = 26 + n * 46; if (lerp(-140, 236, k) > X + 26) { for (let m = -4; m < 5; m++) { seg(X + m * 1.4, 222, X + m * 4.4, 190, '238,196,104', 1, 2.2); seg(X + m * 1.4, 222, X + m * 2.6, 238, '208,164,90', 1, 2); } seg(X - 6, 222, X + 6, 222, CLAY, 1, 3); } }
      const x = lerp(lerp(8, 244, k), 268, d); turn(x, 248 - step(now, k < 1), 7.6, 0.4 + 0.6 * k); if (k < 1) { g.beginPath(); g.arc(x + 16, 234, 9, 2.6, 5.6); ink(LAMP, 1, 2.6); } K.basket(300, 256, 17); for (const q of [-8, 1, 9]) loaf(300 + q, 246, 0.9, k); [[336, 250], [360, 256], [384, 249]].forEach(([X, Y], n) => { const q = ramp(d, n * 0.2, 0.5 + n * 0.2); light(X, Y, 5.6, LAMP, 0.6 * (1 - q)); turn(X, Y, 5.8, 1, q); if (q > 0) loaf(lerp(300, X - 1, q), lerp(246, Y - 10, q) - Math.sin(Math.PI * q) * 18, 1); });
    },
    words({ s, now }) {
      const H = 232, b = ramp(s, 0.4, 2.6), k = ramp(s, 3, 7); scene(H, 0.8, 0.5); light(66, 224, 8, LAMP, 1 - k); turn(66, 224, 8, 1, k); // 先是烂掉的叶子落在半路，听的人照旧暗着；后来说出来的话成了一块块亮砖，替他搭起一间屋
      const a = 1 - ramp(s, 2.8, 3.8); for (let n = 0; n < 12; n++) { const t = cl((s - 0.2 - n * 0.16) / 1.8); if (t > 0) K.leaf(lerp(80, 120 + (n % 6) * 20, t), lerp(214, 246 + (n % 3) * 4, t) - Math.sin(Math.PI * t) * 34, n * 1.3 + t * 3, 1.9, '176,128,84', a); } const S = []; for (let r = 0; r < 5; r++) for (const c of [0, 1, 4, 5]) S.push([236 + c * 22, H - 17 - r * 17]); for (let c = 0; c < 6; c++) S.push([236 + c * 22, H - 17 - 5 * 17]);
      for (const x of [236, 324]) { box(x, H - 12, 42, 14, '#26335a', PALE, 0.9, 1.1); poly([[x + 4, H - 12], [x + 8, H - 26], [x + 26, H - 23], [x + 30, H - 12]], '#26335a', PALE, 0.9, 1.1); } S.forEach(([x, y], n) => { const t = ease(cl((k * 1.25 - (n / S.length)) * 5)); if (t <= 0) return; const X = lerp(80, x, t), Y = lerp(214, y, t) - Math.sin(Math.PI * t) * 40, z = lerp(0.4, 1, t); haze(X + 10, Y + 8, 26, 0.35 + 0.4 * (1 - t)); box(X, Y, 21 * z, 16 * z, '#a07a3c', FAIR, 1, 1.2); }); light(302, 222, 7, LAMP, 0.42 * (1 - k)); turn(302, 222, 7.4, 1, ramp(s, 5.6, 7.4)); haze(302, 200, 90, 0.7 * ramp(s, 6, 7.6)); lit([[110, 252], [140, 257]], 5.4, k);
    },
    sealed({ s, now }) {
      const H = 212, d = ramp(s, 0.4, 2.2) * (1 - ramp(s, 4, 6)); scene(H, 0.6, 0.3); table(200, 206, 330, 44); haze(200, 150, 190, 0.9 - 0.65 * d); g.beginPath(); g.roundRect(66, 150, 268, 50, 7); fill('#6b5c4c'); ink(FAIR, 1, 1.8); for (let n = 1; n < 5; n++) seg(72, 150 + n * 10, 328, 150 + n * 10, FAIR, 0.2, 0.9); for (const x of [66, 334]) { ell(x, 175, 9, 25); fill('#4a4036'); ink(FAIR, 1, 1.5); ell(x, 175, 4.5, 14); ink(FAIR, 0.8, 1); } for (const e of [-14, 0, 14]) seg(200 + e, 150, 200 + e, 200, '170,92,64', 1, 4); ell(200, 173, 40, 25); fill('#8a5a3c'); ink(CLAY, 1, 1.8); ell(200, 173, 30, 18); fill('#6a4028'); ink(GOLD, 1 - 0.7 * d, 1.6); // 第 1 章那个金色的印还在；一团黑烟盖过来，它就暗；烟散了，它照样亮，天也快亮了
      const c = d > 0.5 ? '176,140,96' : '255,226,158'; seg(200, 187, 200, 161, c, 1, 2); for (let n = 0; n < 4; n++) for (const e of [-1, 1]) seg(200, 182 - n * 6, 200 + e * 10, 177 - n * 6, c, 1, 2.2); for (let n = 0; n < 9; n++) { const P = [], y0 = 110 + n * 11; for (let x = -10; x <= 410; x += 10) P.push([x, y0 + Math.sin(x * 0.03 + n + now) * 7]); path(P); ink('22,20,34', 0.55 * d, 13); path(P); ink(RED, 0.22 * d, 1.3); } K.dawn(0.4 * ramp(s, 5, 7.4)); lit([[70, 252], [110, 258], [290, 258], [330, 252]], 6, 1 - d);
    },
    sweep({ s, now }) {
      const H = 230, k = ramp(s, 0.6, 6); scene(H, 0.8, 0.5); room(168, H, 270, 160, { now, lit: 0.4 + 0.6 * k }); box(290, H - 78, 22, 78, '#0b1124', CLAY, 1, 1.6); haze(168, 160, 150, 0.6 * k); // 满屋子的黑烟、灰、碎片，一把扫帚从左扫到右，全扫出门去
      const X = lerp(44, 296, k); for (let n = 0; n < 34; n++) { const x0 = 46 + ((n * 0.618) % 1) * 236, y0 = 226 - ((n * n * 0.17) % 1) * 24, x = Math.max(x0, X + 8 + (n % 7) * 6); if (n % 3 === 0) { const P = []; for (let m = 0; m < 9; m++) P.push([x + Math.sin(m * 0.6 + now + n) * 4, y0 - m * 5]); path(P); ink('112,108,112', 0.5, 4); } else poly([[x - 5, y0], [x - 1, y0 - 6], [x + 6, y0 - 1]], '#5a5450', '170,160,146', 0.9, 1); } if (k < 1) at(X, 224, 0.34 + Math.sin(now * 6) * 0.12, () => { seg(0, -20, 0, -96, CLAY, 1, 3.4); for (let n = -5; n < 6; n++) seg(n * 0.8, -26, n * 1.7, 4, '224,178,96', 1, 2); seg(-5, -22, 5, -22, CLAY, 1, 2.6); }); lit([[70, 190], [106, 182], [146, 190], [188, 182], [228, 190]], 6.2, k);
    },
    forgive({ s, now }) {
      const H = 224; scene(H, 0.9, 0.6); haze(200, 10, 170, 0.8 * ramp(s, 0.4, 2)); const k = ramp(s, 1.4, 4), j = ramp(s, 3.8, 6.6); // 两个人中间一根绳子，死死打着结；上面的光照着，结松开，绳子落地，两人走到一处
      const f = (t) => { const w = 1 - k, a = (t - 0.5) * 9, m = Math.exp(-((t - 0.5) ** 2) * 60) * w; return [lerp(82, 318, t) + Math.sin(a * 2.4) * 38 * m, 196 + Math.cos(a * 2.4) * 30 * m + (46 + 10 * Math.sin(t * 21) * (1 - t) + 14 * t) * k]; }, P = []; for (let n = 0; n <= 100; n++) P.push(f(n / 100)); path(P); ink('92,58,42', 1, 7); path(P); ink(CLAY, 1, 4.4); for (let n = 2; n < 100; n += 3) seg(P[n][0] - 1.4, P[n][1] - 2, P[n][0] + 1.4, P[n][1] + 2, '92,58,42', 0.9, 1.1); 
      flow((t) => [200 + Math.sin(t * 8) * 7, lerp(-50, 180, t)], now, { k: ramp(s, 0.4, 2), n: 11, sp: 0.24 }); haze(200, 226, 130, 0.8 * j); light(lerp(64, 178, j), lerp(222, 214, j) - step(now, j > 0 && j < 1), 8, LAMP, 1 - j); turn(lerp(64, 178, j), lerp(222, 214, j) - step(now, j > 0 && j < 1), 8, 1, j); light(lerp(336, 205, j), lerp(222, 226, j) - step(now + 1, j > 0 && j < 1), 8, LAMP, 1 - j); turn(lerp(336, 205, j), lerp(222, 226, j) - step(now + 1, j > 0 && j < 1), 8, 1, j); tileHouse(-60, H, 84, 58, 0.5); tileHouse(470, H, 84, 58, 0.5);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
