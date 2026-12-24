// 《提多书》第 2 章的画面：各样的人该怎样生活（一家一户的院子与炉灶）、作榜样、在轭下的人听信、恩典像天亮、等候、买赎、洗净的一群人。
// 光色照第 1 章：提多 天蓝，年老的男人 稍大的暖白，年老的妇女 淡紫灰，年轻的妇女 淡粉，年轻的男人与众人 蓝白，听信后 暖白，上帝与耶稣 金光，挑毛病的 红。
import { BRONZE, CLAY, DIM, FAIR, IRON, PINK, RED, TITUS, WARM, pastor, rnd, step } from './1timothy-1.js';
import { more } from './1timothy-4.js';
import { WIDOW } from './1timothy-5.js';
import { CITIES, crete } from './titus-1.js';
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';

export const BEATS = [
  { at: '该教各样的人怎样生活', set: 'teach', dur: 7.5, p: {} },
  { at: '年老的男人要有节制', set: 'men', dur: 7.5, p: {} },
  { at: '年老的妇女也是一样', set: 'women', dur: 8, p: {} },
  { at: '教导年轻的妇女', set: 'weave', dur: 8, p: {} },
  { at: '要劝年轻的男人', set: 'net', dur: 8, p: {} },
  { at: '找不到我们的什么坏处', set: 'nothing', dur: 7.5, p: {} },
  { at: '作奴隶的要在一切事上', set: 'listen', dur: 7.5, p: {} },
  { at: '不偷拿东西', set: 'trusty', dur: 7.5, p: {} },
  { at: '给所有的人带来拯救', set: 'grace', dur: 8.5, p: {} },
  { at: '弃绝不敬虔', set: 'lay', dur: 8, p: {} },
  { at: '等候那有福的盼望', set: 'wait', dur: 8.5, p: {} },
  { at: '他为我们舍了自己', set: 'given', dur: 8.5, p: {} },
  { at: '不要让任何人轻看你', set: 'stand', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const sets = (K0) => {
  const K1 = pastor(K0), K = { ...K1, ...more(K1) }, { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, water, dawn, haze, ground, scene, fade, poly, box, bowl, cup, basket, sack, loaf, lamp, table, people, glory, rays, rock, door, chain, papyrus, letter, inkpot, road, flow, voyage, tileHouse, house, arch, column, stoa, me, titus, hall, shelf, bench, chest, cloths, staff, tree, turn, arcF, trail, speak, elder, grapes, coins, fish, smoke, cross } = K;
  return {
    teach({ s, now }) {
      const H = 208, k = ramp(s, 1, 6); scene(H, 1, 0.4); crete(K, 200, H - 2, 1.1, () => 0.4 + 0.4 * k); tree(48, H + 14, 120, now); haze(108, 230, 90, 0.6, TITUS); titus(108, 226, 9.4, now); papyrus(66, 252, 44, 28, { cols: 1 }); speak(114, 222, now, 1, TITUS, 0.08, 90); [[210, 228, WARM, 8], [238, 246, WIDOW, 7.6], [270, 228, PINK, 7], [300, 248, LAMP, 6.6], [332, 230, PINK, 6.6], [360, 250, LAMP, 6]].forEach(([x, y, c, r], n) => { const q = ramp(s, 0.2 + n * 0.5, 2.6 + n * 0.5); light(lerp(x + 170, x, q), y - step(now + n, q > 0 && q < 1), r, c, 1); });
    },
    men({ s, now }) {
      const H = 212, k = ramp(s, 1.4, 5.4); scene(H, 1, 0.8); moon(64, 44, 0.8); tree(310, H + 12, 170, now); table(180, 224, 96, 24); // 桌上的酒壶推到一边，盖上；灯留在当中
      jar(lerp(180, 372, k), lerp(221, 262, k), 40); lamp(176, 221, 1, now); haze(180, 200, 130, 0.35 + 0.5 * k); [[98, 216], [132, 246], [232, 246], [262, 218]].forEach(([x, y], n) => elder(x, y, 7.6 + k, now + n)); for (const [x, y, r] of [[78, 258, 0.08], [290, 262, -0.1]]) staff(x, y, 58, r); 
    },
    women({ s, now }) {
      const H = 222, k = ramp(s, 1, 6); hall(H, { warm: 0.5 + 0.5 * k }); shelf(74, 84, 88); lamp(78, 83, 1, now); K.fire(320, H + 6, 1, now); for (let n = 0; n < 4; n++) rock(296 + n * 16, H + 14, 18, 11); at(320, H - 34, 0, () => { g.beginPath(); g.moveTo(-24, -8); g.quadraticCurveTo(-28, 16, 0, 17); g.quadraticCurveTo(28, 16, 24, -8); g.closePath(); fill('#4a3a38'); ink(CLAY, 1, 1.6); ell(0, -8, 24, 4.6); fill('#d8b880'); ink(CLAY, 1, 1.3); for (const x of [-20, 20]) seg(x, 12, x * 1.5, 44, IRON, 1, 2.4); }); cup(44, 254, 18); jar(20, 256, 36); light(158, 200, 8.8, WIDOW, 1); light(128, 222, 8, WIDOW, 1); speak(164, 198, now, 1, WIDOW, 0.15, 60); [[222, 226, 0], [250, 244, 1], [206, 252, 2]].forEach(([x, y, n]) => { const q = ramp(s, 1.4 + n * 1.2, 3.2 + n * 1.2); turn(x, y, 6.8, q, PINK, WARM); haze(x, y, 34, 0.5 * q); });
    },
    weave({ s, now }) {
      const H = 224, k = cl(s / 7); hall(H, { warm: 1 }); // 立着的织机：两根柱、一根横轴，经线底下坠着泥坠
      for (const x of [108, 238]) seg(x, H + 6, x + (x < 170 ? 5 : -5), 58, CLAY, 1, 5.4); seg(100, 66, 246, 66, CLAY, 1, 6); seg(106, 156, 240, 156, CLAY, 1, 3.4); for (let n = 0; n < 17; n++) { const x = 118 + n * 6.9, y = 190 + (n % 2) * 6; seg(x, 68, x, y, FAIR, 0.8, 1); ell(x, y + 4, 3, 4.4); fill('#8a6446'); ink(CLAY, 1, 0.9); } const h = 14 + 70 * k; box(116, 69, 114, h, '#7a3f4e', FAIR, 1, 1.2); for (let y = 76; y < 69 + h; y += 9) { g.beginPath(); for (let n = 0; n < 17; n++) { g.moveTo(118 + n * 6.8, y); g.lineTo(121.4 + n * 6.8, y - 4); g.lineTo(124.8 + n * 6.8, y); } ink('232,190,130', 0.9, 1.1); } const sx = 173 + Math.sin(now * 2) * 54; seg(sx - 9, 72 + h, sx + 9, 72 + h, FAIR, 1, 3); light(86, 190, 8.4, WIDOW, 1); light(262, 196, 8, PINK, 1); speak(92, 186, now, 0.9, WIDOW, 0, 40); [[284, 226], [308, 234], [262, 240]].forEach(([x, y], n) => { light(x + Math.sin(now * 1.4 + n) * 4, y - Math.abs(Math.sin(now * 2.2 + n)) * 3, 4.8, LAMP, 1); }); basket(330, H + 14, 24); for (const [x, c] of [[320, '#a8503c'], [332, '#56628a'], [342, '#b9ab90']]) { ell(x, H - 2, 6.4, 6); fill(c); ink(FAIR, 0.9, 1); } shelf(332, 110, 70); lamp(334, 109, 1, now); haze(262, 200, 80, 0.5 * k);
    },
    net({ s, now }) {
      const H = 180, k = ramp(s, 0.4, 6.6); sky(1 - 0.5 * k); dawn(0.6 * k); hills(H - 2, L, 160, 0.6); water(0, 9, 0.03, H); g.fillStyle = '#24305a'; poly([[L, 218], [420, 214], [R, 210], [R, 320], [L, 320]], '#24305a', LAMP, 0.9, 1.4); // 提多先拉，年轻人跟着一起拉网
      const x = lerp(112, 162, k); voyage(330, H + 22, 0.7, now); g.beginPath(); g.moveTo(x + 4, 238); g.quadraticCurveTo(230, 238 - 6, 262 - 20 * k, 222); ink(CLAY, 1, 2.4); at(lerp(300, 262, k), 216, 0, () => { g.beginPath(); g.moveTo(-24, 4); g.quadraticCurveTo(-8, -18, 24, -14); g.quadraticCurveTo(44, -2, 34, 14); g.quadraticCurveTo(4, 24, -24, 4); g.closePath(); g.save(); g.clip(); for (let n = -6; n < 9; n++) { seg(-40 + n * 8, -24, -10 + n * 8, 28, FAIR, 0.8, 0.9); seg(-10 + n * 8, -24, -40 + n * 8, 28, FAIR, 0.8, 0.9); } g.restore(); ink(FAIR, 1, 1.4); fish(4, 0, 0.6, 0.2); fish(18, 6, 0.55, -0.3); fish(-4, 6, 0.5, 0.5); }); titus(x - 4, 236 - step(now, k > 0 && k < 1), 9, now); [[36, 0], [66, 1], [94, 2]].forEach(([d, n]) => { const q = ramp(s, 0.6 + n * 0.6, 2.6 + n * 0.6), X = x - 4 - d; turn(lerp(X - 60, X, q), 240 + (n % 2) * 5 - step(now + n, q > 0 && k < 1), 7, ramp(s, 3 + n * 0.6, 5 + n * 0.6)); }); seg(x - 104, 246, x, 240, CLAY, k > 0.1 ? 1 : 0, 2);
    },
    nothing({ s, now }) {
      const H = 224, k = ramp(s, 0.8, 5); hall(H, { warm: 0.8 }); table(140, 196, 190, 32); papyrus(140, 146, 150, 70, { cols: 3 }); haze(140, 150, 110, 0.5); lamp(60, 193, 0.95, now); titus(70, 226, 8.8, now); for (const [n, d] of [[0, 0], [1, 1.1]]) { const t = cl((s - 0.4 - n * 2.6) / 2.8), e = ramp(s, 5.6, 7), w = Math.sin(t * Math.PI); const X = lerp(300 + n * 30 - w * (190 - n * 60), 300 + n * 34, e), Y = lerp(214 + n * 16 - w * (100 - n * 10), 236 + n * 14, e); haze(X, Y, 26, 0.5, RED); lamp(X + 6, Y + 10, 0.5, now + n, 1 - e); light(X, Y - 6, 7, RED, 1 - 0.55 * e); } [[172, 246], [206, 256], [110, 250]].forEach(([x, y]) => light(x, y, 6, WARM, 1));
    },
    listen({ s, now }) {
      const H = 210, k = ramp(s, 1, 5.6); scene(H, 0.9, 0.7); K.room(150, H, 220, 134, { now }); table(150, H - 28, 86, 26); jar(136, H - 31, 28); bowl(166, H - 31, 14, '226,190,120'); elder(70, H - 12, 8.4, now); titus(222, H - 12, 8.8, now); speak(216, H - 16, now, 1, TITUS, Math.PI, 70); door(280, H, 40, 92, { open: 1, glow: 0.6 }); [[112, 236, 0], [146, 248, 1], [182, 238, 2], [216, 250, 3]].forEach(([x, y, n]) => { const q = ramp(s, 0.6 + n * 0.6, 3 + n * 0.6); turn(lerp(x + 210, x, q), y - step(now + n, q > 0 && q < 1), 6.6, ramp(q, 0.7, 1)); }); basket(344, 252, 24); jar(374, 256, 38);
    },
    trusty({ s, now }) {
      const H = 224, k = cl(s / 6.4); hall(H, { warm: 1 }); shelf(200, 84, 230); const X = [110, 146, 182, 218, 254, 290]; X.forEach((x, n) => { const q = cl(k * 6.6 - n); if (n % 2) jar(x, 83, 34); else bowl(x, 83, 13, '226,190,120'); haze(x, 66, 30, 0.6 * q); }); chest(300, H, 92, 52, { open: 1, glow: 0.9 }); coins(286, H - 48, 6); coins(314, H - 48, 5); table(116, 196, 120, 30); for (let n = 0; n < 6; n++) { const q = cl(k * 6.6 - n), x = 72 + n * 17; if (q > 0.05) coins(x, 191, 1 + Math.round(4 * q)); } lamp(170, 193, 0.9, now); const q = ramp(s, 0.6, 5.6); turn(lerp(130, 238, q), 218 - step(now, q > 0 && q < 1), 8.4, 1); if (q < 1) { const x = lerp(130, 238, q); sack(x + 18, 226, 0.8); } else sack(256, 230, 0.8); haze(240, 216, 80, 0.6 * ramp(s, 5, 7));
    },
    grace({ s, now }) {
      const H = 190, k = ramp(s, 0.6, 6.4); sky(1 - k); dawn(k); haze(200, H, 330 * k + 10, 0.95 * k); if (k > 0.1) { light(200, lerp(H + 26, H - 34, k), 18, '255,236,190', 1); rays(200, lerp(H + 26, H - 34, k), 30, 130, now, 0.8 * k); } water(0, 9, 0.02, H); crete(K, 200, H + 52, 1.15, () => 0.2 + 0.8 * k); poly([[L, H + 76], [R, H + 76], [R, 340], [L, 340]], '#15203f', null); for (let n = 0; n < 24; n++) { const x = -300 + n * 43 + (rnd(n) - 0.5) * 20, y = H + 80 + (n % 2) * 13; turn(x, y, 5.6, ramp(s, 2 + Math.abs(x - 200) / 130, 3.6 + Math.abs(x - 200) / 130), [LAMP, PINK, WIDOW, '150,170,214'][n % 4], WARM); }
    },
    lay({ s, now }) {
      const f = (t) => [lerp(-30, 430, t), lerp(262, 178, t) + Math.sin(t * 7) * 8], q = ramp(s, 1.2, 7); sky(1); dawn(0.5 * q); hills(170, L, R, 1); ground(170, 0.5); road((t) => f(lerp(-0.9, 1.6, t)), () => 14, { n: 52 }); const [a, b] = f(0.24); jar(a - 26, b - 20, 40); sack(a + 8, b - 24, 1); coins(a + 34, b - 22, 7); cup(a - 54, b - 16, 22); smoke(a, b - 26, 60, now, 1 - 0.4 * q, '120,40,44'); haze(400, 150, 170, 0.8); for (const [n, d] of [[0, 0], [1, 0.9], [2, 1.8]]) { const t = ramp(s, 1 + d, 6 + d * 0.7), [x, y] = f(lerp(0.22 - n * 0.06, 0.86 - n * 0.15, t)); turn(x, y - 4 - step(now + n, t > 0 && t < 1), 7.6, ramp(t, 0, 0.4)); haze(x, y, 40, 0.5 * t); lamp(x + 12, y + 5, 0.5, now + n, ramp(t, 0.1, 0.4)); }
    },
    wait({ s, now }) {
      const H = 212, k = ramp(s, 4, 8); sky(1 - 0.5 * k); moon(lerp(80, 20, cl(s / 6)), lerp(30, 130, cl(s / 6)), 0.8 * (1 - k)); dawn(0.8 * k); hills(H, L, R, 0.9); haze(316, 116, 220 * k + 10, k); if (k > 0) { rays(316, 116, 24, 100, now, k); light(316, 116, 15 * k + 0.1, '255,240,206', k); } ground(H, 0.5); box(60, H - 70, 170, 76, '#2a3866', LAMP, 1, 1.5); for (let r = 1; r < 5; r++) seg(60, H - 70 + r * 15, 230, H - 70 + r * 15, LAMP, 0.25, 0.8); box(54, H - 77, 182, 8, '#34437a', LAMP, 1, 1.2); door(108, H + 6, 28, 48, { open: 0.5, glow: 0.8 }); for (const x of [168, 204]) box(x - 7, H - 46, 14, 16, 'rgba(250,196,110,0.8)', CLAY, 1, 1.1); [[78, 0], [110, 1], [142, 2], [174, 3]].forEach(([x, n]) => { lamp(x, H - 77, 0.7, now + n); turn(x + 20, H - 85, 6.4, 0.4 + 0.6 * k); }); seg(232, H + 6, 250, H - 78, CLAY, 1, 2.4); seg(242, H + 6, 260, H - 78, CLAY, 1, 2.4); for (let n = 0; n < 7; n++) seg(234 + n * 2.4, H - 4 - n * 11, 244 + n * 2.4, H - 4 - n * 11, CLAY, 1, 1.8);
    },
    given({ s, now }) {
      const H = 206, a = ramp(s, 0.6, 2.4), b = ramp(s, 2.6, 4.4), k = ramp(s, 4, 7.4); sky(1 - 0.6 * k); dawn(0.7 * k); hills(H, L, R, 0.8); ground(H); haze(120, 170, lerp(60, 240, b), 0.2 + 0.8 * b); poly([[20, H + 6], [70, H - 22], [120, H - 32], [172, H - 22], [220, H + 6]], '#1f2a50', PALE, 0.9, 1.4); cross(120, H - 28, 104, { lit: 0, now }); ring(120, H - 6, 9, DIM, a * (1 - b), 1.6); if (b < 0.05) glory(120, H - 6, 9, now, 1 - a); if (b > 0) { glory(150, H + 10, 11, now, b); rays(150, H + 10, 18, 46, now, b); }
      [[246, 232], [276, 250], [306, 232], [336, 252], [366, 234]].forEach(([x, y], n) => { const q = ramp(s, 4 + n * 0.5, 5.6 + n * 0.5); light(x, y, 7, RED, (1 - q) * 0.8); light(x, y, 7.2, WARM, q); for (const e of [-1, 1]) { g.beginPath(); g.arc(x + 15 + e * (4 + 3 * q), y + 9 + 5 * q, 4.4, e > 0 ? 3.6 : 0.5, e > 0 ? 8.6 : 5.6); ink(IRON, 1 - 0.4 * q, 2.2); } });
    },
    stand({ s, now }) {
      const H = 216, k = ramp(s, 1, 5.6); scene(H, 0.9, 0.8); stoa(60, H, 170, 96, 6); stoa(340, H, 170, 96, 6); arch(200, H, 66, 92); haze(200, 214, 150, 0.4 + 0.5 * k, TITUS); box(150, 238, 70, 12, '#5c5a78', FAIR, 1, 1.3); box(140, 250, 90, 12, '#5c5a78', FAIR, 1, 1.3); lamp(166, 237, 0.9, now); titus(204, 224, lerp(8, 10.4, k), now); speak(212, 220, now, 1, TITUS, -0.1, 80); speak(196, 220, now + 2, 1, TITUS, 3.24, 80); [[84, 236, 0], [54, 254, 1], [108, 262, 2], [286, 238, 3], [318, 256, 4], [268, 264, 5], [352, 240, 6]].forEach(([x, y, n]) => { const r = n === 1 || n === 4; turn(x, y, 6.2, ramp(s, 2 + n * 0.5, 4 + n * 0.5), r ? RED : LAMP, WARM); });
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
