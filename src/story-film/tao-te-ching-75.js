// 《道德经》第 75 章的画面：谷子收完了，家里的罐子却是空的；一袋袋背上高台的粮食；往哪边走都有、挖了沟又填上的一群人；从高台上一道道扔下来的命令；走过悬崖上窄木板去找野果的人；一个人享用不完的肉、酒和灯，和台下一盏盏灭掉的灯；围得太紧、快要闷灭的灯，和放在门口、又稳又亮的灯。没有情节，只画经文说的关系。
// 和前面各章同一套说法：百姓 = 蓝白光点，王 = 紫光，在高台上；照着道做事的人 = 金光点；太看重、抓得太紧的人 = 橙色（第 29、50 章）；一个人的命 = 一盏灯（第 50 章）；命令 = 竹片（第 48 章）。
// 共用的布景在第 72 章的 way(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, HOT, KING, LEAF, RED, STRAW, WARM } from './tao-te-ching-30.js';
import { START0, folk, way } from './tao-te-ching-72.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '百姓挨饿，', set: 'empty', dur: 7, p: {} },
  { at: '吃掉的税太多', set: 'tax', dur: 8, p: {} },
  { at: '百姓难治理，', set: 'muddle', dur: 7, p: {} },
  { at: '强行干预（有为）', set: 'orders', dur: 7.5, p: {} },
  { at: '百姓不把死当回事，', set: 'plank', dur: 8, p: {} },
  { at: '求生享乐太过分', set: 'feast', dur: 8, p: {} },
  { at: '只有不把养生享乐当回事', set: 'flames', dur: 8.5, p: {} },
];
const START = START0(BEATS);
const STUBBLE = (() => { const q = seeded(7501); return Array.from({ length: 230 }, () => [L + q() * (R - L), 190 + q() * 24, 5 + q() * 5, (q() - 0.5) * 4]); })();
const LOST = folk(7511, 22, 14, 386, 190, 262, 30).map(([x, y, o], n) => [x, y, o, n % 4]), LOSTFAR = [...folk(7513, 9, -400, -10, 190, 262, 44), ...folk(7517, 9, 410, 800, 190, 262, 44)].map(([x, y, o], n) => [x, y, o, n % 4]);
const HEAPS = (() => { const out = []; for (let r = 0; r < 4; r++) for (let n = 0; n < 6 - r; n++) out.push([(n - (5 - r) / 2) * 19, -r * 17]); return out; })();
const LOW = [[36, 246, 0.72], [92, 256, 0.78], [150, 248, 0.72], [250, 250, 0.74], [308, 256, 0.78], [364, 246, 0.72], [-60, 250, 0.9], [-170, 246, 0.9], [-290, 252, 0.9], [470, 250, 0.9], [580, 246, 0.9], [700, 252, 0.9]];

const sets = (K0) => {
  const K = way(K0);
  const { g, at, ell, fill, hills, ink, light, path, seg, sky, haze, fade, man, shape, box, shade, house, gaze, field, ground, tufts, king, pot, sack, lamp, sides, tread, ding, bowl, sage } = K;
  const { pavilion, rammed } = taoFolk(K);
  /** 背着粮袋的人 */
  const porter = (x, y, load, z = 1, a = 1) => fade(a, () => { if (load) sack(x + 1, y - 2, 0.68 * z); man(x, y + 3, 5.4 * z); });

  /** 一层的夯土台，台面在 y，台上右边一座木顶的亭子 */
  const stage = (x0, x1, y, base, px, now) => { shade((x0 + x1) / 2, base + 1, (x1 - x0) / 2 + 14, 7); shape([[x0, y], [x1, y], [x1 + 9, base], [x0 - 9, base]], '#3a3056', CLAY, 1, 1.6); for (let q = y + 17; q < base - 4; q += 17) seg(x0 - 4, q, x1 + 4, q, CLAY, 0.3, 1); pavilion(px, y, y - 45, 84, { now, posts: [-0.31, 0.31], h: 19 }); };
  /** 一道命令：几根竹片用绳子编在一起 */
  const decree = (x, y, rot, a = 1) => fade(a, () => at(x, y, rot, () => { for (let n = -2; n <= 2; n++) box(n * 4.4 - 2, -10, 4, 20, '#b39a5e', WARM, 0.95, 0.8); for (const d of [-5, 5]) seg(-11, d, 11, d, '130,50,44', 1, 1.6); }));
  /** 木耒：挖土的人手里的，柄头在 (x, y) */
  const spade = (x, y, rot) => at(x, y, rot, () => { seg(0, 0, 0, 24, CLAY, 1, 2.6); shape([[-4.5, 22], [4.5, 22], [3.6, 35], [0, 39], [-3.6, 35]], '#7a5a44', CLAY, 1, 1.2); });

  return {
    // 田刚收完，罐子却是空的，锅是冷的，灯灭了
    empty({ s, now, half }) {
      field(178, half); for (const [x, y, h, d] of STUBBLE) if (Math.abs(x - 200) < half + 10) seg(x, y, x + d * 0.3, y - h, STRAW, 0.85, 1.7); const lit = 1 - ramp(s, 1.2, 3.4); for (const [x, z] of [[-280, 1.3], [-130, 1.3], [520, 1.3], [670, 1.3]]) house(x, 212, z, lit);
      house(92, 226, 2.1, lit); haze(110, 204, 70, 0.6 * lit);
      // 冷灶：三块石头架着一口锅，底下只有灰
      shade(196, 250, 36, 5); ell(196, 247, 17, 3.4); fill('#4a4a5c'); for (const d of [-20, 0, 20]) { ell(196 + d, 243 + (d ? 0 : 4), 8, 6); fill('#3a4060'); ink(PALE, 0.9, 1.2); } g.beginPath(); g.moveTo(174, 216); g.quadraticCurveTo(176, 238, 196, 239); g.quadraticCurveTo(216, 238, 218, 216); g.closePath(); fill('#4b3831'); ink(CLAY, 1, 1.6); ell(196, 216, 22, 5.5); fill('#0b1126'); ink(CLAY, 1, 1.5);
      // 一只一只罐子翻过来看：什么也没有
      [[258, 243, 34, 1.7], [308, 252, 42, 0], [356, 244, 36, -2.1]].forEach(([x, y, h, rot], n) => { const u = ramp(s, 1 + n * 1.5, 2 + n * 1.5); shade(x, y + 1, 17, 4); at(x + 6 * u * Math.sign(-rot), y - 11 * u * Math.abs(Math.sign(rot)), rot * u, () => pot(0, 0, h, 0, CLAY)); });
      const q = cl((s - 0.9) / 4.6), x = lerp(236, 366, q), y = 214 + Math.sin(q * 9) * 3; gaze(x, y, Math.PI / 2 - 0.3, 34, 0.75); man(x, y, 6.4); for (const [u, v] of [[142, 236], [156, 254], [130, 262]]) man(u, v, 5.2, 1 - 0.35 * ramp(s, 3, 6));
    },
    // 粮袋一袋一袋背上高台，堆成小山
    tax({ s, now, half }) {
      field(178, half); for (const [x, z] of [[-280, 1], [-150, 0.95], [40, 0.8], [96, 0.72]]) house(x, 200, z, 1 - 0.95 * ramp(s, 1, 5)); const X = 288, Y = 236; shade(X, Y + 1, 100, 8); shape([[84, 236], [226, 176], [250, 176], [242, 236]], '#2b2748', CLAY, 1, 1.5); for (let n = 1; n < 9; n++) seg(84 + n * 15.6, 236 - n * 6.6, 84 + n * 15.6, 235, CLAY, 0.26, 1); stage(246, 392, 176, 236, 350, now);
      const k = ramp(s, 0.4, 7.2) * HEAPS.length; HEAPS.forEach(([dx, dy], n) => { const u = cl(k - n + 1); if (u > 0) sack(X + dx * 0.72, 177 + dy * 0.86 - (1 - u) * 10, 0.72); }); king(350, 160, 9); gaze(350, 160, Math.PI - 0.2, 40, 0.6, KING);
      for (let n = 0; n < 7; n++) { const u = (now * 0.085 + n / 7) % 1, x = lerp(20, 240, u), y = x < 84 ? lerp(248, 230, (x - 20) / 64) : lerp(230, 170, (x - 84) / 142); porter(x, Math.max(y, 170), true, 0.95, Math.min(1, u * 9, (1 - u) * 9)); } for (const [u, v] of [[34, 224], [60, 262], [106, 264], [150, 258]]) man(u, v, 5.2, 0.75);
    },
    // 往哪边走的都有；有人挖沟，有人又填上
    muddle({ s, now, half }) {
      field(172, half); sides(182, 1.1); const t = s + now * 0.0001; // 沟：左半在挖，右半在填
      const dig = 0.5 + 0.5 * Math.sin(now * 0.9), f = ramp(s, 0.4, 3); g.beginPath(); g.moveTo(96, 222); for (let x = 96; x <= 304; x += 13) g.lineTo(x, 222 + Math.sin(x * 0.12) * 2); g.lineTo(312, 236); for (let x = 304; x >= 96; x -= 13) g.lineTo(x, 238 + Math.sin(x * 0.1) * 2); g.closePath(); fill('#080c1a'); ink(CLAY, 0.95, 1.6); const fx = lerp(306, 214, f), dirt = (pts) => { shape(pts, '#5b4538', CLAY, 0.95, 1.4); }; dirt([[fx - 8, 236], [fx + 6, 224], [fx + 18, 226], [fx + 30, 219], [lerp(312, 270, f), 222], [292, 217], [306, 222], [316, 237], [280, 240], [fx + 20, 239]]); for (let n = 0; n < 14; n++) { const x = 220 + n * 6.6; if (x > fx + 6) { ell(x, 228 + ((n * 5) % 8), 1.8, 1.3); fill(`rgba(${CLAY},0.7)`); } }
      dirt([[92, 216], [104, 216 - 9 * f], [118, 216 - 6 * f], [132, 216 - 17 * f], [150, 216 - 11 * f], [164, 216 - 14 * f], [182, 216 - 5 * f], [204, 217]]); for (let n = 0; n < 9; n++) { ell(108 + n * 10, 213 - ((n * 3) % 6) * f, 1.8, 1.3); fill(`rgba(${CLAY},0.7)`); }
      for (let n = 0; n < 6; n++) { const u = (now * 0.55 + n / 6) % 1, e = n % 2; const x = e ? lerp(268, 220, u) + n * 8 : lerp(130, 104, u) + n * 10, y = e ? 206 + u * 24 : 228 - Math.sin(u * Math.PI) * 26; ell(x, y, 2.8, 2.2); fill(`rgba(${CLAY},${Math.sin(Math.PI * u)})`); }
      for (const [x, y, e] of [[112, 206, 0], [156, 204, 1], [250, 206, 2], [292, 204, 3]]) { const w = Math.sin(now * 3 + e * 1.7); man(x, y, 6); spade(x + 5, y - 6 + w * 3, -0.35 + w * 0.32 + (e > 1 ? 0.5 : 0)); }
      for (const [x, y, o, d] of [...LOST, ...LOSTFAR]) { if (Math.abs(x - 200) > half + 40 || (y > 190 && y < 246 && x > 86 && x < 320)) continue; const w = Math.sin(now * (0.7 + o * 0.5) + o * 9 + s * 0.2), dir = [0, Math.PI, -0.7, 2.5][d], v = Math.cos(now * (0.7 + o * 0.5) + o * 9 + s * 0.2) < 0 ? Math.PI : 0, X = x + Math.cos(dir) * w * 26, Yy = y + Math.sin(dir) * w * 9; gaze(X, Yy, dir + v, 30, 0.75); man(X, Yy, 5.4); }
    },
    // 命令一道一道扔下来，刚说往东又说往西
    orders({ s, now, half }) {
      field(180, half); sides(190, 1.1); const X = 200, Y = 212; shade(X, Y + 1, 90, 7); stage(X - 58, X + 58, 158, Y, X, now); king(X, 142, 9.5); const beat = now * 0.5; for (let n = 0; n < 9; n++) { const u = (now * 0.3 + n / 9) % 1, e = n % 2 ? 1 : -1, d = 62 + ((n * 37) % 110); decree(X + e * (24 + d) * u, 136 - Math.sin(u * Math.PI * 0.86) * 52 + u * u * 112, e * u * 7 + n, Math.min(1, u * 8, (1 - u) * 6)); }
      const N = Math.floor(ramp(s, 0, 7) * 22); for (let n = 0; n < N; n++) { const e = n % 2 ? 1 : -1; decree(X + e * (78 + ((n * 47) % 122)), 226 + ((n * 29) % 40), n * 1.3, 0.85); }
      for (const [n, [x, y, o]] of [...LOST, ...LOSTFAR].entries()) { if (Math.abs(x - 200) > half + 30 || (Math.abs(x - X) < 92 && y < 224)) continue; const sway = Math.sin(beat * TAU * 0.5), mess = Math.sin(now * 1.1 + o * 12) * ramp(s, 2, 6), w = sway * (1 - 0.6 * ramp(s, 3, 6)) + mess * 0.8, dir = Math.cos(beat * TAU * 0.5) + mess * 0.9 > 0 ? 0 : Math.PI; gaze(x + w * 22, y, dir + mess * 0.5, 30, 0.75); man(x + w * 22, y + (n % 2 ? mess * 5 : 0), 5.4); }
    },
    // 悬崖中间一条窄木板，底下很深，还是一个接一个走过去
    plank({ s, now, half }) {
      sky(); hills(150, L, R, 0.7); const q = g.createLinearGradient(0, 150, 0, 300); q.addColorStop(0, '#0c1430'); q.addColorStop(1, '#02040c'); g.fillStyle = q; g.fillRect(L, 150, R - L, 600); for (let n = 0; n < 5; n++) { ell(200 + Math.sin(now * 0.2 + n * 2) * 16, 246 + n * 11, 64 - n * 4, 5); fill(`rgba(${PALE},${0.1 - n * 0.014})`); }
      const cliff = (pts, e) => { shape(pts, '#25264a', PALE, 1, 1.8); for (let n = 0; n < 7; n++) { const y = 186 + n * 17, x = e < 0 ? 112 - n * 3.4 - (n % 2) * 8 : 288 + n * 3.4 + (n % 2) * 8; path([[x, y], [x + e * 22, y + 4], [x + e * 34, y + 14]]); ink(PALE, 0.34, 1); } }; cliff([[L, 172], [118, 172], [124, 184], [112, 206], [116, 232], [98, 266], [92, 700], [L, 700]], -1); cliff([[R, 172], [282, 172], [276, 184], [288, 206], [284, 232], [302, 266], [308, 700], [R, 700]], 1);
      for (const [x, z] of [[-290, 1.1], [-160, 1], [34, 0.94]]) house(x, 172, z, 0); const sag = (u) => Math.sin(u * Math.PI) * (6 + 2.4 * Math.sin(now * 3.1)), P = (u) => [lerp(110, 290, u), 169 + sag(u)]; { const a = [], b = []; for (let u = 0; u <= 1.001; u += 0.05) { const [x, y] = P(u); a.push([x, y]); b.unshift([x, y + 5]); } path([...a, ...b]); g.closePath(); fill('#5b4538'); ink(CLAY, 1, 1.5); }
      // 对面的野果
      for (const [x, z] of [[348, 1.05], [388, 0.8], [470, 1.1], [590, 1]]) { at(x, 172, 0, () => { g.scale(z, z); for (let n = 0; n < 7; n++) { const t = -0.9 + n * 0.3; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(Math.sin(t) * 14, -20, Math.sin(t) * 34, -20 - Math.cos(t) * 20); ink(LEAF, 0.95, 1.6); } for (let n = 0; n < 9; n++) { const t = -1 + (n % 7) * 0.33, r = 18 + (n * 11) % 18; ell(Math.sin(t) * r, -12 - Math.cos(t) * r * 0.8, 3, 3); fill(`rgb(${RED})`); ink(WARM, 0.8, 0.8); } }); }
      for (let n = 0; n < 9; n++) { const u = cl((s - 0.2 - n * 1.15) / 3.6); if (n > 5) { man(18 + (n - 6) * 24, 163, 5.4); continue; } if (u >= 1) { man(302 + n * 13 - (n > 3 ? 40 : 0), n > 3 ? 163 : 163, 5.6); continue; } const w = u <= 0 ? [98 - n * 13, 169] : P(u); man(w[0], w[1] - 6, 5.8); if (u > 0) for (const e of [-1, 1]) seg(w[0] + e * 9, w[1] - 12, w[0] + e * 9, w[1] - 3, LAMP, 0.5 * Math.abs(Math.sin(now * 6)), 1.2); }
      for (let n = 0; n < 4; n++) { const u = (now * 0.32 + n / 4) % 1; ell(196 + n * 9, 180 + u * 90, 2 - u, 2 - u); fill(`rgba(${CLAY},${0.9 * (1 - u)})`); }
    },
    // 一个人，四周摆满；台下的灯一盏一盏灭了
    feast({ s, now, half }) {
      field(196, half); shade(200, 216, 180, 7); box(52, 176, 296, 38, '#3a3056', CLAY, 1, 1.6); for (let x = 68; x < 344; x += 17) seg(x, 178, x, 213, CLAY, 0.24, 1); haze(200, 140, 200, 0.55, HOT, 1.3); pavilion(200, 176, 109, 96, { now, posts: [-0.27, 0.27], h: 21 }); K.mat(200, 170, 0.62, KING, '#5a4684');
      const items = [[-74, 'd'], [74, 'd'], [-118, 'l'], [118, 'l'], [-36, 'l'], [36, 'l'], [-46, 'j'], [46, 'j'], [-104, 'j'], [104, 'j'], [-134, 'd2'], [134, 'd2']]; items.forEach(([dx, k], n) => { const u = ramp(s, 0.2 + n * 0.42, 1 + n * 0.42), x = 200 + dx, y = 176 - (1 - u) * 26; fade(u, () => { if (k === 'd') { ding(x, y, 0.78); K.steam(x, y - 48, 26, now, 0.6); } else if (k === 'd2') { bowl(x, y, 1.1, 1, 1); } else if (k === 'l') lamp(x, y - 10, 1.05, now, 1); else pot(x, y, 30, 0.85, CLAY, '#b0574e'); }); }); king(200, 154, 9.5);
      LOW.forEach(([x, y, z], n) => { const lit = 1 - ramp(s, 1.6 + (n % 6) * 0.85, 2.6 + (n % 6) * 0.85); house(x, y, z, lit); haze(x, y - 12, 26, 0.6 * lit); });
    },
    // 左：把灯围了一层又一层，快闷灭了；右：灯放在门口，又稳又亮
    flames({ s, now, half }) {
      field(186, half); const k = ramp(s, 0.4, 5.2), X = 100, Y = 240, die = lerp(1, 0.24, k); haze(X, Y - 20, 74, 0.55 * die); shade(X, 246, 68, 6);
      lamp(X, Y - 10, 1.5 * lerp(1, 0.94, k), now, die * 0.8, lerp(1, 0.55, k)); const ring3 = [[-52, 0], [52, 0], [-36, 6], [36, 6], [-18, 10], [18, 10], [0, 12]]; // 布从上面一层层盖下来
      for (let m = 0; m < 2; m++) { const u = ramp(s, 1.4 + m * 1.1, 2.6 + m * 1.1), w = 50 + m * 6, h = 50 + m * 7, dy = (1 - u) * -46; if (u <= 0) continue; const top = [[-w, 0], [-w - 2, -20 - m * 2], [-w + 10, -h * 0.66], [-w * 0.45, -h * 0.9], [-6, -h], [w * 0.4, -h * 0.94], [w - 12, -h * 0.7], [w + 3, -24], [w, 0]]; const hem = Array.from({ length: 9 }, (_, n) => [w - ((n + 0.5) * w * 2) / 9, n % 2 ? 1 : 7]); fade(u, () => { path([...top, ...hem].map(([a, b]) => [X + a, Y + b + dy])); g.closePath(); fill(['rgba(120,66,70,0.42)', 'rgba(104,60,84,0.4)', 'rgba(84,54,88,0.4)'][m]); ink(HOT, 0.95, 1.7); }); }
      at(X, Y - 18, 0, () => { const z = lerp(1.2, 0.5, k); g.scale(z, z); g.beginPath(); g.moveTo(-3.6, 0); g.quadraticCurveTo(-5, -9, Math.sin(now * 6), -18); g.quadraticCurveTo(5, -9, 3.6, 0); g.closePath(); fill('rgba(255,206,130,0.95)'); });
      haze(X, Y - 22, 30, 0.5 * die + 0.12); ring3.forEach(([dx, dy], n) => { const u = ramp(s, n * 0.55, 0.9 + n * 0.55); fade(u, () => pot(X + dx * 1.2, Y + dy + (1 - u) * 18, 27, 0.9, CLAY)); }); const ox = lerp(28, 172, ramp(s, 1.2, 5.6)), oy = 226 - Math.sin(ramp(s, 1.2, 5.6) * Math.PI) * 74; light(ox, oy, 7.5, HOT, 1); gaze(ox, oy, Math.atan2(222 - oy, X - ox), 34, 0.7, HOT);
      house(292, 226, 2, 1); const add = ramp(s, 0.8, 1.8) * (1 - ramp(s, 3, 3.8)); lamp(338, 236, 1.5, now, 1); haze(338, 220, 110, 0.35 + 0.35 * k); if (add > 0.1) fade(add, () => { at(364, 208, -0.7, () => pot(0, 6, 17, 0, GOLD)); for (let n = 0; n < 3; n++) { const u = (now * 1.2 + n / 3) % 1; ell(350 - u * 3, 212 + u * 20, 1.6, 2.6); fill(`rgba(${WARM},${1 - u * 0.5})`); } }); const go = ramp(s, 3.8, 6.4), sx = lerp(376, 252, go), sy = lerp(208, 252, Math.sin(go * Math.PI / 2)); tread(372, 256, 252, 256, go); sage(sx, sy, 8, now); for (const [x, y] of [[222, 266], [234, 240], [206, 256]]) man(x, y, 5.2); if (go > 0.9) gaze(sx, sy, Math.PI, 30, 0.6, GOLD);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
