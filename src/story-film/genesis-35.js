// 《创世记》第 35 章故事版的画面：埋掉外族的神像、回伯特利筑坛、底波拉葬在橡树下、改名以色列、拉结生便雅悯时去世、十二个儿子、以撒去世。
// 光的说法照前几章：雅各 金，以扫 红，以撒 蓝白发糊，利亚 淡紫，拉结 偏玫红的粉，婢女 小的蓝白，众兄弟 蓝白，便雅悯 淡绿（第 37 章起同色），底波拉 月白；去世的人 = 灯灭了，留下一圈。
// 上帝只是没有轮廓的金光。伯特利照第 28 章（bethel）：石头多的山冈、枕过又立起来的那块石头。
// 外族的神像只画成粗糙的小石像、小泥像，没有脸。流便和辟拉的事只画夜里帐篷边的脚印、父亲暗下去的光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { WOODC } from './genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { JACOB, LEAH, RACHEL } from './genesis-27.js';
import { bethel } from './genesis-28.js';
import { HIV, shechemLand } from './genesis-33.js';

const BENJ = '168,238,150', BRO = '196,214,255', NURSE = '236,240,252', MAID = '206,220,250';
/** 改名以色列以后，雅各的光从金色转成琥珀，那一圈留着；第 36–50 章照这个样子 */
const ISR = '255,176,84', G0 = GOLD.split(',').map(Number), I0 = ISR.split(',').map(Number), turning = (q) => G0.map((v, n) => Math.round(lerp(v, I0[n], q))).join();
const RND = (() => { const q = seeded(3535); return Array.from({ length: 900 }, q); })();
const STONE = '206,196,190';

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky, dawn } = K;
  const S = shechemLand(K), B = bethel(K), { air, altar, blind, camp, donkey, drove, esau, flip, folk, glory, ground, haze, inside, jac, king, lamp, longTent, mat, oak, plant, ribbon, robe, see, shape, shechem, sheep, sun, tent, town, urn, veil, walk, who, bless } = S, { hilltop, rock, road, stairs, trek } = B;
  const isr = (x, y, now, a = 1, r = 7) => who(ISR, x, y, now, a, r, 1), trekI = (x, y, now, z = 1, a = 1) => { see(a, () => seg(x + 12 * z, y - 18 * z, x + 15 * z, y + 13 * z, WOODC, 1, 2.2 * z)); isr(x, y, now, a, 7.6 * z); };
  const zoom = (z, cx, cy, f) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); f(); g.restore(); };
  /** 说出来的话：一粒粒小光 */
  const words = (x0, y0, x1, y1, now, c, a = 1, n = 18) => { if (a > 0.01) for (let m = 0; m < n; m++) { const t = (now * 0.22 + m / n) % 1, w = Math.sin(m * 2.4) * (3 + 9 * t); ell(lerp(x0, x1, t) + w * 0.3, lerp(y0, y1, t) + w - Math.sin(Math.PI * t) * 10, 1.7, 1.5); fill(`rgba(${c},${0.95 * a * Math.sin(Math.PI * t)})`); } };
  const tears = (x, y, now, a, n = 4) => { for (let m = 0; m < n; m++) { const t = (now * 0.5 + m / n) % 1, X = x + (m - (n - 1) / 2) * 4, Y = y + t * t * 24; shape([[X, Y - 4], [X + 2.4, Y, X, Y + 1.6], [X - 2.4, Y, X, Y - 4]]); g.closePath(); fill(`rgba(214,230,255,${a * (1 - t * 0.5)})`); } };
  /** 外族的小神像：粗石头或泥捏的短柱，没有脸。v 哪一种 */
  const idol = (x, y, k, v = 0, rot = 0) => at(x, y, rot, () => { g.scale(k, k); if (v % 3 === 0) { shape([[-7, 0], [-9, -14, -6, -25], [0, -32, 6, -25], [9, -14, 7, 0]]); g.closePath(); fill('#7a7488'); ink(STONE, 1, 1.4); for (const q of [-19, -11]) seg(-7, q, 7, q + 1, '40,36,54', 0.8, 1.6); } else if (v % 3 === 1) { shape([[-10, 0], [-7, -8, -6, -20], [6, -20], [7, -8, 10, 0]]); g.closePath(); fill('#8a5c40'); ink('226,180,136', 1, 1.4); shape([[-6, -20], [-13, -26, -11, -33], [-5, -28, 0, -27], [5, -28, 11, -33], [13, -26, 6, -20]]); g.closePath(); fill('#8a5c40'); ink('226,180,136', 1, 1.3); for (const q of [-13, -7]) seg(-6, q, 6, q, '60,34,24', 0.8, 1.4); } else { path([[-8, 0], [-9, -17], [-3, -24], [5, -22], [8, -9], [7, 0]]); g.closePath(); fill('#5e6478'); ink(PALE, 1, 1.4); seg(-5, -14, 4, -12, '30,34,50', 0.8, 1.5); seg(-3, -7, 5, -6, '30,34,50', 0.8, 1.5); } });
  /** 耳环：没合拢的金圈 */
  const hoop = (x, y, r, t = 0) => { g.beginPath(); g.arc(x, y, r, t, t + 5.3); ink('120,84,34', 1, r * 0.72); g.beginPath(); g.arc(x, y, r, t, t + 5.3); ink('255,214,120', 1, r * 0.42); };
  /** 一堆葬人的石头：大小不一，k 垒到几成 */
  const cairn = (x, y, z, k) => at(x, y, 0, () => { g.scale(z, z); const P = [[-30, 0, 20], [-8, 2, 24], [17, 1, 22], [36, 0, 14], [-20, -11, 20], [4, -12, 22], [24, -11, 16], [-7, -22, 18], [12, -22, 14]]; P.forEach(([a, b, w], n) => { const e = ease(cl(k * P.length - n)); if (e > 0.01) see(cl(e * 2), () => { const q = b - (1 - e) * 26, h = w * (0.6 + RND[n] * 0.2); path([[a - w * 0.52, q], [a - w * 0.46, q - h * 0.6], [a - w * 0.1, q - h], [a + w * 0.34, q - h * 0.85], [a + w * 0.54, q - h * 0.3], [a + w * 0.4, q + 2]]); g.closePath(); fill(['#5a5266', '#6a6070', '#4e4a60'][n % 3]); ink(STONE, 1, 1.2); }); }); });
  /** 去世的人留下的一圈 */
  const gone = (x, y, r, c, a = 1) => { ring(x, y, r, c, 0.6 * a, 1.2); };
  const kin = [[LEAH, -34, 6, 5.6], [RACHEL, 26, 4, 5.8], [BRO, -58, 0, 4.4], [BRO, -74, 10, 4.4], [BRO, -48, 16, 4.4], [BRO, 50, 12, 4.2], [BRO, 66, 2, 4.2], [MAID, -92, 3, 3.8], [MAID, 84, 10, 3.8], [BRO, -14, 16, 4.2], [BRO, 8, 18, 4.2]];
  /** 雅各一家聚在一起，中间不放雅各 */
  const family = (x, y, now, z = 1, a = 1, rachelIn = 1) => kin.forEach(([c, dx, dy, r], n) => (rachelIn || n !== 1) && who(c, x + dx * z, y + dy * z, now + n, a, r * z, n < 2 ? 1 : 0));
  const grass = (now, day, soil = '#3a4038', y = 168) => camp(now, { day, y, soil, far: 0 });

  return {
    arise({ now, s }) {
      // 夜里，帐篷前的金光抬起来；上面的光照着他，远处山冈上那块立过的石头亮了
      const k = ramp(s, 0.4, 3), q = ramp(s, 2.6, 6); shechem(now, { x: 30, z: 0.34, day: 0.1, lit: 0.3 }); hills(166, L, R, 0.3); glory(150, 20, 0.95 * k, now, 60); shape([[250, 196], [290, 170, 330, 168], [370, 170, 420, 196]]); g.closePath(); fill('#343a46'); ink(PALE, 0.7, 1.1); rock(330, 170, 0.62, 1, 0.9 * q); haze(330, 152, 70 * q, 50 * q, 1.3 * q); longTent(96, 246, 150, { door: 0.2 }); for (let n = 0; n < 30; n++) { const t = (now * 0.16 + n / 30) % 1; ell(150 + Math.sin(n * 2.4) * (16 + 18 * t), lerp(50, 226, t), 1.7, 1.7); fill(`rgba(255,240,204,${0.9 * k * Math.sin(Math.PI * t)})`); } jac(176, lerp(256, 238, k), now, 1, 8.4); for (let n = 0; n < 22; n++) { const u = (n + 0.5) / 22; if (u < q) { ell(lerp(192, 322, u), lerp(254, 176, u) + Math.sin(u * 7) * 7, lerp(3.2, 1.5, u), 1.4); fill(`rgba(${GOLD},0.85)`); } }
    },
    putAway({ now, s }) {
      // 他对全家说：神像放下，水浇过，旧衣服脱在一边，换上干净的
      const k = (n) => ramp(s, 0.3 + n * 2, 2 + n * 2); grass(now, 0.42); longTent(70, 206, 120, { door: 0.1 }); jac(58, 236, now, 1, 9); words(74, 232, 150, 226, now, GOLD, 1 - 0.6 * k(1), 14); for (const [n, x] of [[0, 112], [1, 146], [2, 184]]) idol(lerp(x + 40, x, k(0)), lerp(226, 268, k(0)), 1.15, n, lerp(0, n === 1 ? 1.4 : -1.35, ramp(s, 1.6, 2.4))); see(k(1), () => { at(236, 236, lerp(0, 1.15, k(1)), () => urn(0, 16, 34)); for (let n = 0; n < 12; n++) { const t = (now * 0.8 + n / 12) % 1; ell(252 + Math.sin(n * 2) * 4 + t * 4, 242 + t * 26, 1.6, 2.6); fill(`rgba(150,196,250,${0.95 * (1 - t * 0.4)})`); } ell(258, 272, 24, 5); fill('rgba(70,120,190,0.75)'); ink(LAMP, 0.7, 1); }); see(k(2), () => { robe(302, 268, 0.36, 0.2, ['#4a3a34', '150,124,104']); robe(352, 254, 0.66, -0.05, ['#2f6a74', '196,236,228']); }); family(276, 204, now, 0.9);
    },
    withMe({ now, s }) {
      // 他走过的一长条路：每一段都有难处（夜、兄长、旅途），那团光一直跟在他旁边
      const k = ease(s / 6.6), F = (u) => [lerp(28, 340, u) + Math.sin(u * 9) * 12, lerp(268, 196, u) + Math.sin(u * 6 + 1) * 14]; air(lerp(0.06, 0.4, k), 180); hills(152, L, R, 1); ground(154, '#2c323a'); for (let n = 0; n < 60; n++) { const u = n / 59, [x, y] = F(u), z = lerp(1.1, 0.6, u); ell(x, y + 10 * z, 3.8 * z, 1.6 * z); fill(`rgba(${u < k ? GOLD : CLAY},${u < k ? 0.95 : 0.45})`); } rock(64, 232, 0.6, 0.2); tent(172, 200, 0.9); town(244, 172, 0.16, now, { lit: 0.8 }); altar(352, 200, 0.42, ramp(s, 5, 7), now); const [x, y] = F(k), z = lerp(1.1, 0.7, k); glory(x, y - 50 * z, 0.9, now, 34 * z); haze(x, y - 14, 70 * z, 56 * z, 1); trek(x, y, now, z);
    },
    hand({ now, s }) {
      // 一只只小神像和耳环从各人那里过来，堆到金光面前的布上
      const k = s / 7.4; zoom(1.12, 200, 262, () => { grass(now, 0.4); family(262, 200, now, 1); jac(70, 226, now, 1, 9.4); path([[84, 262], [186, 260], [198, 280], [74, 282]]); g.closePath(); fill('#4a4048'); ink('196,182,178', 0.9, 1.2); for (let n = 0; n < 7; n++) { const u = ease(cl(k * 1.7 - n * 0.11)), tx = 96 + n * 14, ty = 276 - (n % 2) * 7; idol(lerp(212 + n * 22, tx, u), lerp(218, ty, u) - Math.sin(Math.PI * u) * 22, 0.72, n, lerp(0, (n % 2 ? 1 : -1) * (n % 3) * 0.7, u)); } for (let n = 0; n < 12; n++) { const u = ease(cl(k * 1.8 - 0.35 - n * 0.045)); if (u > 0.01) hoop(lerp(204 + n * 13, 108 + RND[n] * 72, u), lerp(206, 280 - RND[n + 20] * 5, u) - Math.sin(Math.PI * u) * 26, 3.6, n); } });
    },
    bury({ now, s }) {
      // 大橡树底下一个坑：神像和耳环沉下去，土盖上，草长回来。金光走开
      const k = ramp(s, 0.4, 2.8), c = ramp(s, 2.8, 5.4); sky(1); dawn(0.35); hills(170, L, R, 0.8); shechem(now, { x: 40, z: 0.34, day: 0.3 }); oak(190, 232, 176, now, 0); g.fillStyle = '#3a2c28'; g.fillRect(L - 300, 232, R - L + 600, 400); seg(L, 232, R, 232, '150,206,186', 0.8, 1.6); for (let n = 0; n < 5; n++) { g.beginPath(); for (let x = L; x <= R; x += 16) g.lineTo(x, 246 + n * 13 + Math.sin(x * 0.02 + n * 2) * 3); ink(CLAY, 0.24, 1); } for (const [a, b, e, d] of [[178, 232, 130, 262], [196, 234, 208, 278], [204, 232, 262, 258]]) { shape([[a, b], [(a + e) / 2, b + 6, e, d]]); ink(WOODC, 0.7, 3); } shape([[222, 232], [226, 262, 240, 276], [272, 286, 304, 276], [320, 262, 324, 232]]); g.closePath(); fill('#120d12'); ink(CLAY, 1, 1.5); g.save(); g.beginPath(); g.rect(214, 60, 120, 217); g.clip(); for (let n = 0; n < 7; n++) { const u = ease(cl(k * 1.6 - n * 0.09)); idol(240 + n * 11.5, lerp(196, 274 - (n % 2) * 9, u), 0.72, n, (n % 2 ? 1 : -1) * (0.5 + 0.4 * (n % 3))); } for (let n = 0; n < 10; n++) { const u = ease(cl(k * 1.6 - 0.2 - n * 0.04)); hoop(238 + RND[n] * 68, lerp(190, 272 - RND[n + 9] * 18, u), 3.6, n); } g.restore(); if (c > 0.01) { g.save(); shape([[222, 232], [226, 262, 240, 276], [272, 286, 304, 276], [320, 262, 324, 232]]); g.closePath(); g.clip(); g.fillStyle = 'rgba(58,44,40,0.8)'; g.fillRect(216, lerp(284, 230, c), 116, 80); g.restore(); for (let n = 0; n < 18 * (1 - ramp(c, 0.9, 1)); n++) { const t = (now * 0.9 + n / 18) % 1; ell(232 + RND[n] * 84, lerp(214, 262, t), 2, 2); fill(`rgba(170,126,92,${1 - t})`); } g.save(); g.globalAlpha *= c; shape([[222, 233], [226, 262, 240, 276], [272, 286, 304, 276], [320, 262, 324, 233]]); ink('58,44,40', 1, 3.4); g.restore(); shape([[206, 233], [272, 233 - 7 * c, 342, 233]]); g.closePath(); fill('#4a3830'); ink('150,206,186', 0.8 * c, 1.4); } for (let n = 0; n < 6; n++) plant('grass', 232 + n * 16, 230, 0.7 * ramp(s, 5.2, 7), now, n); jac(lerp(350, 96, ramp(s, 5.4, 7.4)), 218, now, 1, 8.4);
    },
    terror({ now, s }) {
      // 一家人的长队从中间走过去；两边山上各城的灯发颤、灭掉、门关紧，没有一点光出来追
      const k = ease(s / 7.6), f = ramp(s, 1, 5); air(0.3, 190); hills(146, L, R, 1); ground(148, '#333a3c'); const V = [[50, 178, 0.3], [338, 176, 0.3], [-90, 188, 0.34], [500, 186, 0.34], [196, 160, 0.22]]; V.forEach(([x, y, z], n) => { const j = Math.sin(now * 19 + n * 2) * 1.3 * f; haze(x, y - 10, 80 * (z / 0.3), 34 * (z / 0.3), 1.2 * f, '120,140,200'); town(x + j, y, z, now, { lit: 0.8 * (1 - f) }); for (let m = 0; m < 6; m++) { const o = ramp(s, 0.2, 1.6), q = ramp(s, 1.8 + m * 0.2, 3.6 + m * 0.2), w = (m - 2.5) * 13 + RND[n * 6 + m] * 14; light(x + w * o * (1 - q), y + 9 + (4 + RND[n * 6 + m + 40] * 15) * o * (1 - q), 2.4, HIV, (1 - q) * o); } }); const x = lerp(20, 236, k); walk(-60, 268, x + 60, 266, 1, CLAY, 0.6); trek(x + 74, 234, now, 1); family(x, 240, now, 0.82); drove([['sheep', -96, 14, 0.7], ['sheep', -122, 22, 0.74], ['donkey', -156, 14, 0.74], ['ox', -200, 20, 0.7]], x, 238, now, 1, k < 0.98); glory(x + 20, 96, 0.4 * f, now, 40);
    },
    elbethel({ now, s }) {
      // 回到伯特利：当年的石头还立着。旁边垒起一座坛，天上淡淡现出当年那道阶梯
      const k = ramp(s, 0.3, 4.6), t = ramp(s, 4.2, 7); hilltop(now, { day: 0.3 }); stairs(1, now, 0.34 * t); glory(172, 8, 0.8 * t, now, 48); rock(330, 256, 0.92, 1, 0.5); altar(196, 270, 1.25, k, now); jac(lerp(92, 110, k) + (k < 0.98 ? Math.sin(s * 4) * 8 : 0), 244, now, 1, 9); family(34, 256, now, 0.5);
    },
    deborah({ now, s }) {
      // 橡树下，月白的一点光慢慢灭了，留下一堆小石头；大家的泪落在树底下
      const k = ramp(s, 0.4, 3), c = ramp(s, 2.8, 5.6); grass(now, lerp(0.42, 0.18, k), '#333a38', 164); shape([[L, 150], [60, 118, 160, 128], [240, 140, 330, 164], [L, 164]]); g.closePath(); fill('#2a3240'); ink(PALE, 0.6, 1); rock(70, 130, 0.36, 1, 0.6); oak(218, 250, 190, now, 1); haze(248, 256, 46, 26, 1.2 * (1 - k), NURSE); light(250, 254, 7 * lerp(1, 0.7, k), NURSE, 1 - k); gone(250, 254, 11, NURSE, k * (1 - c)); cairn(252, 270, 0.66, c); for (const [x, y, c1, r] of [[110, 246, GOLD, 8.4], [142, 266, LEAH, 6], [322, 256, RACHEL, 6], [350, 240, BRO, 5], [84, 270, BRO, 5]]) { who(c1, x, y, now, lerp(1, 0.78, k), r, r > 5.5 ? 1 : 0); tears(x, y + 9, now + x, ramp(s, 3, 4.6), 2); } for (let n = 0; n < 10; n++) { const t = (now * 0.1 + n / 10) % 1; at(170 + RND[n] * 120 + Math.sin(t * 7 + n) * 10, lerp(150, 262, t), t * 5 + n, () => { ell(0, 0, 3.4, 1.5); fill(`rgba(150,206,186,${0.8 * k * Math.sin(Math.PI * t)})`); }); }
    },
    israel({ now, s }) {
      // 上面的光又来了，罩住他；他的光慢慢从金色转成琥珀，原来那一圈还在
      const k = ramp(s, 0.3, 3), q = ramp(s, 2.8, 6); hilltop(now, { day: 0.12 }); glory(200, 26, k, now, 80); rock(330, 252, 0.8, 1, 0.4); haze(200, 212, 150 * q, 100 * q, 1.1 * q); for (let n = 0; n < 36; n++) { const t = (now * 0.16 + n / 36) % 1; ell(200 + Math.sin(n * 2.4) * (44 - 30 * t), lerp(56, 214, t), 1.8, 1.8); fill(`rgba(255,240,204,${0.95 * k * Math.sin(Math.PI * t)})`); } const c = turning(q), r = 9 + 1.6 * Math.sin(Math.PI * q); haze(200, 222, 60, 44, 1, c); light(200, 222, r, c, 1); ring(200, 222, r * 1.95, c, 0.85, 1.4); ring(200, 222, lerp(18, 58, q), '255,240,204', Math.sin(Math.PI * q), 1.6);
    },
    nations({ now, s }) {
      // 从他身上出去一代代、一群群的光，铺满了地；远处几点紫光带着额带
      const k = ramp(s, 0.3, 6.6); air(0.16, 180); hills(140, L, R, 0.9); ground(142, '#2b323a'); glory(200, 8, 0.7, now, 56); for (let n = 0; n < 150; n++) { const a = n * 2.39996, q = Math.sqrt((n + 1) / 150), d = ease(cl(k * 2.2 - q * 1.2)), x = 200 + Math.cos(a) * q * 330 * d, y = 218 + Math.sin(a) * q * 74 * d; if (d > 0.02 && y > 150 && y < 292) folk(x, y, now, d, 2.6 + RND[n], n % 3 ? '255,226,158' : MAID); } for (const [x, y, n] of [[84, 184, 0], [316, 178, 1], [252, 262, 2], [122, 258, 3], [-60, 220, 4], [470, 224, 5]]) king(x, y, now, ramp(k, 0.55 + (n % 4) * 0.08, 0.8 + (n % 4) * 0.05), 6.4); isr(200, 218, now, 1, 10);
    },
    land({ now, s }) {
      // 祖父、父亲、他：脚下的地从第一个传到第二个、第三个，再往后传给一长排小光
      const k = (n) => ramp(s, 0.2 + n * 1.6, 2 + n * 1.6); air(0.3, 180); hills(150, L, R, 1); ground(152, '#2b3532'); glory(200, 4, 0.6, now, 50); [[60, '255,232,176'], [146, '176,206,255'], [232, ISR], [324, BRO]].forEach(([x, c], n) => { const a = k(n); haze(x, 258, 86 * a, 30 * a, 1.5 * a); for (let m = 0; m < 5; m++) plant(m % 2 ? 'wheat' : 'grass', x - 38 + m * 19 + RND[m + n * 5] * 8, 258 + RND[m + n * 5 + 50] * 22, 1.05 * a, now, m + n); if (n < 3) bless([[x + 8, 224], [x + 40, 194], [x + 78, 222]], k(n + 0.6), 6, now, 0.8); }); tent(36, 182, 1); tent(130, 180, 1); tent(226, 182, 1); who('255,232,176', 60, 232, now, 0.7, 7.6, 2); blind(146, 232, now, 1, 7.4); isr(232, 232, now, 1, 8.8); for (let n = 0; n < 12; n++) light(300 + (n % 6) * 17 + RND[n] * 7, 226 + Math.floor(n / 6) * 17 + RND[n + 30] * 5, 3.6, n % 3 ? BRO : '255,226,158', k(3));
    },
    ascend({ now, s }) {
      // 光从地上升起来，越升越高，留下满地细小的亮点；他仰着，留在原地
      const k = ease(s / 6.6); hilltop(now, { day: 0.14 }); const y = lerp(176, -34, k); glory(200, y, 1 - 0.3 * k, now, lerp(76, 44, k)); for (let n = 0; n < 60; n++) { const u = RND[n], a = ramp(k, u * 0.8, u * 0.8 + 0.2); ell(200 + (RND[n + 60] - 0.5) * lerp(150, 40, u), lerp(226, 20, u) + Math.sin(now + n) * 3, 1.6, 1.6); fill(`rgba(255,240,204,${0.9 * a * (0.5 + 0.5 * Math.sin(now * 1.8 + n))})`); } haze(200, 248, 120, 26, 1 - 0.4 * k); isr(130, 246, now, 1, 9); rock(330, 252, 0.8, 1, 0.4);
    },
    pillar({ now, s }) {
      // 一根新的石柱立起来；一只陶瓶倒出暗红的酒，另一只倒出金的油，顺着石头往下流
      const up = ramp(s, 0.2, 2.2), w = ramp(s, 2.4, 3.6), o = ramp(s, 4.6, 6.4); hilltop(now, { day: 0.62 }); haze(200, 214, 130 * o, 100 * o, 1.1 * o); rock(200, 266, 1.9, up, o); if (w > 0.02) { const a = 1; for (const [x, h] of [[-9, 0.5], [-3, 0.8], [5, 0.62]]) { shape([[200 + x * 1.9, 164], [200 + x * 1.9 + 3, 190, 200 + x * 1.9, 164 + 90 * h * w]]); ink('128,70,120', 0.85 * a * (1 - 0.35 * o), 3.4); } haze(200, 270, 46 * w, 9 * w, 0.7, '96,58,96'); } const pour = (x, y, dir, k, c, a) => see(a, () => { at(x, y, dir * lerp(-0.1, -1.35, k), () => urn(0, 18, 38)); if (k > 0.5) for (const [cc, ww] of [[c, 4], ['255,244,220', 1]]) { shape([[x - dir * 20, y - 2], [x - dir * 36, y + 2, 200 + dir * 6, 158]]); ink(cc, 1, ww); } }); pour(142, 126, -1, w, '160,92,150', cl(w * 3) * (1 - ramp(s, 4.2, 4.8))); pour(262, 122, 1, ramp(s, 4, 5), '255,206,96', ramp(s, 3.8, 4.4)); isr(318, 236, now, 1, 9);
    },
    labor({ now, s }) {
      // 路上。队伍停住，远处以法他的灯还隔着一段路；路边搭起一顶帐篷，粉光一阵阵发颤
      const k = ramp(s, 0.2, 2.6), t = ramp(s, 2.4, 4.4), F = (u) => [lerp(20, 352, u) + Math.sin(u * 7) * 14, lerp(280, 178, u ** 0.8)], pain = t * Math.abs(Math.sin(now * 2.2)); camp(now, { day: lerp(0.5, 0.2, t), far: 0, y: 164, soil: '#383a38' }); road(F, 24, 4); town(356, 176, 0.2, now, { lit: 0.9 }); const x = lerp(20, 132, k); longTent(236, 252, 156, { door: 0, k: t, lit: 1 }); drove([['donkey', -40, 0, 0.8], ['sheep', -84, 8, 0.74], ['sheep', -106, -2, 0.72]], x, 262, now, 1, k < 0.98 && k > 0.01); isr(lerp(x, 156, t), 238, now, 1, 8.6); const rx = lerp(x + 30, 236, t); haze(rx, 240, 60 + 30 * pain, 40 + 22 * pain, 1.1, RACHEL); light(rx + Math.sin(now * 21) * 1.6 * t, 238, 7 + 2.4 * pain, RACHEL, 1); ring(rx, 238, 14 + 4 * pain, RACHEL, 0.8, 1.2);
    },
    midwife({ now, s }) {
      // 帐篷里一盏灯。接生的妇人那点光靠过来说话；粉光旁边亮起一点很小的淡绿
      const k = ramp(s, 0.2, 2.4), b = ramp(s, 3.2, 5.6); inside(now, { door: 340, gap: 12, out: '70,86,130', warm: 0.9 }); mat(190, 256, 90, 16); lamp(82, 246, 1.6, now, 1); const j = Math.sin(now * 20) * 1.4 * (1 - b); haze(180, 224, 80, 52, 1, RACHEL); light(180 + j, 224, 9, RACHEL, 1); ring(180 + j, 224, 17.6, RACHEL, 0.8, 1.2); who(MAID, lerp(320, 258, k), 208, now, 1, 7, 0); words(248, 208, 198, 220, now, MAID, k * (1 - 0.5 * b), 12); haze(214, 246, 46 * b, 32 * b, 1.3 * b, BENJ); light(214, 246, 5 * b, BENJ, b);
    },
    benoni({ now, s }) {
      // 灯油快完了，火苗越来越小，粉光也越来越暗；最后几粒话从她那里飘到孩子身上
      const k = ramp(s, 0.4, 6.6); inside(now, { door: 340, gap: 12, out: '50,64,104', warm: 0.9 * (1 - 0.7 * k) }); mat(190, 256, 90, 16); lamp(82, 246, 1.6, now, lerp(1, 0.16, k)); veil('7,8,18', 0.32 * k); haze(172, 224, 80, 52, lerp(1, 0.25, k), RACHEL); light(172, 224, lerp(9, 5.6, k), RACHEL, lerp(1, 0.4, k)); ring(172, 224, 17.6, RACHEL, lerp(0.8, 0.5, k), 1.2); haze(224, 244, 46, 32, 1.1, BENJ); light(224, 244, 5, BENJ, 1); words(184, 226, 216, 242, now, RACHEL, 1 - 0.6 * ramp(k, 0.8, 1), 10); who(MAID, 268, 214, now, 0.7, 6, 0);
    },
    benjamin({ now, s }) {
      // 灯灭了，她只剩一圈。门帘掀开，金光进来，把孩子接到自己的右边
      const d = ramp(s, 0.2, 1.6), k = ramp(s, 1.4, 3.8), m = ramp(s, 3.6, 6); inside(now, { door: 340, gap: lerp(12, 30, k), out: '90,104,150', warm: 0.12 + 0.3 * k }); mat(190, 256, 90, 16); lamp(82, 246, 1.6, now, 0.16 * (1 - d)); veil('7,8,18', 0.3 * (1 - 0.6 * k)); light(172, 224, 5.6, RACHEL, 0.4 * (1 - d)); gone(172, 224, 17.6, RACHEL, 1); const jx = lerp(340, 262, k); isr(jx, 226, now, 1, 9.4); words(jx - 10, 230, lerp(230, 296, m), 242, now, ISR, k * (1 - m), 10); const bx = lerp(224, 296, m), by = 244 - Math.sin(Math.PI * m) * 26 + 2 * m; haze(bx, by, 50 + 26 * m, 36 + 14 * m, 1.3, BENJ); light(bx, by, 5.4, BENJ, 1); ring(bx, by, 11, BENJ, 0.8 * m, 1.1);
    },
    grave({ now, s }) {
      // 去以法他的路边，一堆石头垒起来，上面立起一根石柱；队伍停着，伯利恒的灯在远处
      const k = ramp(s, 0.2, 3), p = ramp(s, 3, 5), F = (u) => [lerp(-10, 352, u) + Math.sin(u * 6) * 16, lerp(286, 176, u ** 0.8)]; camp(now, { day: 0.34, far: 0, y: 164, soil: '#35383a' }); road(F, 26, 4); town(356, 174, 0.2, now, { lit: 0.9 }); haze(252, 236, 90 * p, 60 * p, 0.9 * p, RACHEL); see(p, () => rock(296, 262, 1.02, p, 0)); cairn(252, 266, 1.1, k); isr(166, 250, now, 0.85, 8.6); light(188, 262, 4.6, BENJ, 1); ring(188, 262, 9, BENJ, 0.7, 1); tears(166, 260, now, 1 - 0.3 * p, 3); for (const [x, y, c, r] of [[112, 262, LEAH, 5.6], [86, 250, BRO, 4.6], [64, 266, BRO, 4.6], [330, 254, BRO, 5], [350, 266, MAID, 4.2]]) who(c, x, y, now, 0.85, r, 0);
    },
    tower({ now, s }) {
      // 路继续往前。野地里一座粗石垒的望楼，羊群围着；过了望楼，帐篷支起来
      const k = ease(s / 4.8), t = ramp(s, 4.4, 7); camp(now, { day: 0.56, far: 0, y: 164 }); walk(-60, 268, lerp(-40, 300, k), 264, 1, ISR, 0.6); const X = 146, Y = 226; path([[X - 27, Y], [X - 21, Y - 82], [X + 21, Y - 82], [X + 27, Y]]); g.closePath(); fill('#5a5266'); ink(STONE, 1, 1.5); for (let r = 0; r < 8; r++) { const w = lerp(26, 21, r / 8), y = Y - r * 10.2; for (let n = 0; n < 4; n++) { const x0 = X - w + (n + (r % 2) * 0.5) * w * 0.5 - 3; if (x0 + w * 0.5 < X + w) { ell(x0 + w * 0.3, y - 5, w * 0.25 + RND[r * 4 + n] * 2, 4.4); ink(STONE, 0.5, 1); } } } g.beginPath(); g.rect(X - 6, Y - 20, 12, 20); fill('#14101a'); ink(STONE, 0.9, 1.1); for (const e of [-22, -8, 7, 21]) seg(X + e, Y - 82, X + e, Y - 100, WOODC, 1, 2.2); path([[X - 36, Y - 97], [X - 30, Y - 107], [X + 30, Y - 108], [X + 37, Y - 96]]); g.closePath(); fill('#4a3626'); for (let n = 0; n < 34; n++) seg(X - 36 + n * 2.2, Y - 106 + (n % 3) * 3, X - 40 + n * 2.3 + (n % 4), Y - 94 + (n % 2) * 3, n % 2 ? '120,88,58' : '168,126,84', 1, 2.2); for (const [x, y, d] of [[52, 232, 1], [86, 246, 1], [30, 252, -1], [196, 240, -1], [120, 256, 1]]) flip(x, y, d, () => sheep(0, 0, 0.62, 0, 1)); if (t > 0.02) longTent(312, 232, 130, { door: -0.1, k: t }); const x = lerp(-20, 262, k); trekI(x, 246, now, 1.05); light(x + 22, 258, 4.4, BENJ, 1); family(x - 76, 262, now, 0.6, 1, 0);
    },
    reuben({ now, s }) {
      // 夜里，一串脚印从大儿子的帐篷通到另一顶帐篷，那顶的灯灭了。远处父亲的光暗下去，没有出声
      const k = ramp(s, 0.4, 3.6), d = ramp(s, 3.4, 4.4), q = ramp(s, 4.6, 7); camp(now, { night: 1, far: 0, soil: '#272a34' }); moon(330, 40, 0.75); longTent(78, 226, 120, { door: 0.1, lit: 0.6 }); longTent(206, 210, 100, { door: 0, lit: 1 - d, shut: d }); walk(88, 246, 200, 222, k, BRO, 0.9); if (d < 1) see(1 - d, () => who(BRO, lerp(88, 202, k), lerp(238, 210, k), now, 1, lerp(6.6, 5, k), 1)); longTent(338, 246, 130, { door: -0.2, lit: 0.8 * (1 - 0.6 * q) }); for (let n = 0; n < 8; n++) { const u = ramp(s, 4.4, 5.8) * 1.3 - n * 0.04; if (u > 0 && u < 1) { ell(lerp(214, 300, u), lerp(214, 256, u) - Math.sin(Math.PI * u) * 10, 2, 2); fill(`rgba(${MAID},0.9)`); } } haze(308, 264, 60, 36, 0.8 * (1 - 0.7 * q)); light(308, 264, lerp(9, 6, q), ISR, lerp(1, 0.45, q)); ring(308, 264, lerp(17, 11.6, q), ISR, lerp(0.8, 0.3, q), 1.2);
    },
    leah({ now, s }) {
      // 淡紫的光旁边，六点蓝白的光一个一个亮起来，从大到小
      const k = s / 6.8; grass(now, 0.4); longTent(84, 210, 130, { door: 0.1 }); longTent(318, 206, 110, { door: 0, lit: 0.2 }); isr(200, 190, now, 1, 8.4); haze(84, 238, 70, 40, 1, LEAH); who(LEAH, 72, 236, now, 1, 9, 1); [[122, 252], [160, 238], [198, 256], [236, 240], [274, 258], [312, 244]].forEach(([x, y], n) => { const a = ramp(k, 0.06 + n * 0.14, 0.2 + n * 0.14); if (a > 0.01) { haze(x, y, 34, 26, 1.1 * a, LEAH); who(BRO, x, y - (1 - a) * 14, now, a, 7.6 - n * 0.5, 0); } for (let m = 1; m < 12 * a; m++) { const u = m / 12; ell(lerp(82, x, u), lerp(238, y, u) + Math.sin(Math.PI * u) * 34, 1.3, 1.3); fill(`rgba(${LEAH},0.7)`); } });
    },
    twelve({ now, s }) {
      // 另外三位母亲，各带两个儿子；十二点光在父亲周围凑齐了。拉结的位置只有一圈
      const k = s / 7.4, A = [[LEAH, 60, 206, 6, 0], [RACHEL, 344, 206, 2, 1], [MAID, 296, 262, 2, 2], [MAID, 118, 268, 2, 3]]; zoom(1.06, 200, 262, () => { grass(now, 0.36); haze(200, 228, 90 + 60 * ramp(k, 0.7, 1), 50 + 20 * ramp(k, 0.7, 1), 1); isr(200, 222, now, 1, 10); tent(70, 186, 1.1); tent(330, 186, 1.1); const link = (x0, y0, x1, y1, c, a) => { for (let m = 2; m < 7; m++) { const u = m / 8; ell(lerp(x0, x1, u), lerp(y0, y1, u), 1.2, 1.2); fill(`rgba(${c},${0.9 * a})`); } }; const SIX = [[22, 226], [48, 244], [82, 246], [106, 226], [26, 254], [70, 268]]; who(LEAH, 60, 206, now, 1, 7, 1); for (const [x, y] of SIX) { light(x, y, 4.8, BRO, 1); link(60, 206, x, y, LEAH, 1); } A.slice(1).forEach(([c, x, y, , n]) => { const a = ramp(k, 0.04 + (n - 1) * 0.24, 0.2 + (n - 1) * 0.24); if (n === 1) { ring(x, y, 13, RACHEL, 0.85 * a, 1.6); haze(x, y, 30, 24, 0.6 * a, RACHEL); } else who(MAID, x, y, now, a, 5.6, 1); for (const e of [-1, 1]) { const X = x + e * 25, Y = y + (n === 1 ? 26 : -20 + (e > 0 ? 6 : 0)), b = ramp(k, 0.14 + (n - 1) * 0.24 + (e > 0 ? 0.06 : 0), 0.26 + (n - 1) * 0.24 + (e > 0 ? 0.06 : 0)); if (b > 0.01) { haze(X, Y, 28, 22, b, n === 1 ? RACHEL : MAID); light(X, Y - (1 - b) * 12, 5, n === 1 ? (e < 0 ? GOLD : BENJ) : BRO, b); link(x, y, X, Y, n === 1 ? RACHEL : MAID, b); } } }); });
    },
    mamre({ now, s }) {
      // 幔利的橡树和那顶老帐篷。看不见的父亲在门口；离家多年的儿子从路上走到他跟前
      const k = ease(s / 6), x = lerp(384, 190, k); grass(now, 0.52, '#3a4438'); oak(58, 216, 150, now, 2); oak(330, 184, 84, now, 0); longTent(120, 236, 170, { door: 0.15 }); blind(140, 252, now, 1, 9); walk(400, 270, x + 14, 266, 1, ISR, 0.7); for (let n = 0; n < 5; n++) light(x + 44 + n * 17, 250 + (n % 2) * 9, 4, n === 1 ? BENJ : BRO, 1); trekI(x, 246, now, 1.1); haze(166, 248, 100 * ramp(s, 5, 7), 60 * ramp(s, 5, 7), 0.9 * ramp(s, 5, 7), '255,232,190');
    },
    isaac({ now, s }) {
      // 帐篷里，一只用了很久的灯，烧到最后，火苗自己落下去；他的光安安静静地暗了，只剩一圈
      const k = ramp(s, 0.8, 6.4); inside(now, { door: 330, gap: 22, out: '206,164,130', warm: 0.9 * (1 - 0.6 * k) }); mat(190, 256, 96, 16); lamp(92, 248, 1.8, now, 1 - k); if (k > 0.96) for (let m = 0; m < 4; m++) seg(111 + Math.sin(now + m) * 2, 226 - m * 9, 111 + Math.sin(now + m + 1) * 3.4, 218 - m * 9, PALE, 0.5 - m * 0.1, 1.3); if (k < 0.98) see(1 - k, () => blind(196, 224, now, 1 - 0.5 * k, 10)); gone(196, 224, 18, '176,206,255', ramp(k, 0.4, 1)); gone(196, 224, 24, '176,206,255', 0.5 * ramp(k, 0.5, 1)); haze(196, 224, 70, 46, 0.5 * k, '176,206,255'); isr(272, 234, now, 0.9, 8);
    },
    sons({ now, s }) {
      // 山坡上一个石洞口。红光和金光一起把石头一块块搬过去，堵住洞口；然后并排站着
      const a = ramp(s, 0.2, 2), k = ramp(s, 2, 5), m = ramp(s, 5, 7.2); grass(now, 0.46, '#3a4438', 188); { const H = (x) => 196 - 100 * Math.exp(-(((x - 210) / 150) ** 2)) * (1 + 0.07 * Math.sin(x * 0.06) + 0.04 * Math.sin(x * 0.17)); path(Array.from({ length: 156 }, (_, n) => [L + n * 8, H(L + n * 8)])); } g.lineTo(R, 214); g.lineTo(L, 214); g.closePath(); fill('#4a4650'); ink(STONE, 0.9, 1.3); for (let n = 0; n < 26; n++) { const x = 50 + RND[n] * 300, y = 138 + RND[n + 40] * 62; if (y > 112 + Math.abs(x - 210) * 0.36 + 8) seg(x, y, x + 12 + RND[n + 80] * 12, y - 3 + RND[n + 90] * 5, STONE, 0.35, 1.1); } oak(28, 226, 108, now, 1); path([[166, 216], [172, 196], [168, 184], [184, 170], [203, 174], [222, 164], [244, 176], [252, 192], [262, 200], [264, 216]]); g.closePath(); fill('#0b0910'); ink(STONE, 0.9, 1.5); haze(214, 200, 36, 16, 0.8 * (1 - k), '176,206,255'); [[180, 218, 34], [212, 219, 36], [244, 218, 32], [194, 203, 32], [228, 203, 36], [254, 204, 22], [182, 190, 24], [212, 187, 34], [240, 190, 26]].forEach(([x, y, w], n) => { const u = ease(cl(k * 1.7 - n * 0.08)), X = lerp(300 + (n % 5) * 20, x, u), Y = lerp(214 + (n % 3) * 7, y, u) - Math.sin(Math.PI * u) * 12, h = w * (0.52 + RND[n] * 0.14); path([[X - w * 0.52, Y], [X - w * 0.47, Y - h * 0.62], [X - w * 0.1, Y - h], [X + w * 0.36, Y - h * 0.86], [X + w * 0.54, Y - h * 0.3], [X + w * 0.4, Y + 2]]); g.closePath(); fill(['#6a6474', '#5a5266', '#746e80'][n % 3]); ink(STONE, 1, 1.4); }); esau(lerp(lerp(lerp(420, 352, a), 262, k), 178, m), lerp(224, 250, m), now, 1, 9.4); isr(lerp(lerp(lerp(-20, 330, a), 244, k), 238, m), lerp(250, 246, m), now, 1, 9.4); haze(206, 248, 110 * m, 40 * m, 0.8 * m, '255,200,150');
    },
  };
};

export const BEATS = [
  { at: '起来，上伯特利去', set: 'arise', dur: 7.5 },
  { at: '把你们中间外族的神除掉', set: 'putAway', dur: 8 },
  { at: '一直与我同在的上帝', set: 'withMe', dur: 7.5 },
  { at: '和耳朵上的耳环，都交给雅各', set: 'hand', dur: 7.5 },
  { at: '雅各把这些埋在', set: 'bury', dur: 8 },
  { at: '大大惊恐', set: 'terror', dur: 8 },
  { at: '起名叫伊勒伯特利', set: 'elbethel', dur: 7.5 },
  { at: '底波拉死了', set: 'deborah', dur: 7.5 },
  { at: '以色列才是你的名字', set: 'israel', dur: 7.5 },
  { at: '有一大群国，从你而出', set: 'nations', dur: 7.5 },
  { at: '赐给亚伯拉罕和以撒的那地', set: 'land', dur: 8 },
  { at: '离开他，升上去了', set: 'ascend', dur: 7 },
  { at: '立了一根石柱，把酒', set: 'pillar', dur: 8 },
  { at: '拉结临产了', set: 'labor', dur: 7.5 },
  { at: '接生的妇人对她说', set: 'midwife', dur: 7 },
  { at: '给儿子起名叫便俄尼', set: 'benoni', dur: 7.5 },
  { at: '却叫他便雅悯', set: 'benjamin', dur: 7.5 },
  { at: '拉结死了，葬在', set: 'grave', dur: 7.5 },
  { at: '在以得台的那一边', set: 'tower', dur: 8 },
  { at: '以色列听说了这事', set: 'reuben', dur: 8 },
  { at: '利亚生的是流便', set: 'leah', dur: 7.5 },
  { at: '拉结生的是约瑟和便雅悯', set: 'twelve', dur: 8 },
  { at: '雅各来到他父亲以撒那里', set: 'mamre', dur: 7.5 },
  { at: '以撒活了一百八十年', set: 'isaac', dur: 7.5 },
  { at: '以扫和雅各把他埋葬了', set: 'sons', dur: 8 },
].map((b) => ({ ...b, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
