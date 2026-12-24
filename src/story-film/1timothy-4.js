// 《提摩太前书》第 4 章的画面：离开信仰的人、烙铁、不许吃的食物、操练、年轻的提摩太作榜样、按手得的恩赐。
// 光色照第 1 章：保罗 橙，提摩太 淡绿，众人 蓝白，长老 稍大的暖白，上帝给的 金光，教别样东西的 红。
import { BRONZE, CLAY, DIM, FAIR, IRON, LEAF, RED, TIM, WARM, pastor, rnd, step } from './1timothy-1.js';
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';

export const BEATS = [
  { at: '有些人会离弃信仰', set: 'leave', dur: 8, p: {} },
  { at: '被烧红的铁烙过', set: 'iron', dur: 7.5, p: {} },
  { at: '他们禁止嫁娶', set: 'barred', dur: 7, p: {} },
  { at: '没有一样是该丢弃的', set: 'good', dur: 8, p: {} },
  { at: '得着培养', set: 'fed', dur: 7, p: {} },
  { at: '老太婆爱讲的编造故事', set: 'hearth', dur: 7.5, p: {} },
  { at: '操练身体只有一点益处', set: 'train', dur: 8.5, p: {} },
  { at: '我们劳苦、受人辱骂', set: 'toil', dur: 7.5, p: {} },
  { at: '小看你年轻', set: 'young', dur: 7, p: {} },
  { at: '作信的人的榜样', set: 'stones', dur: 8, p: {} },
  { at: '你要专心宣读', set: 'read', dur: 7, p: {} },
  { at: '一同按手', set: 'gift', dur: 7.5, p: {} },
  { at: '看得见你的长进', set: 'climb', dur: 8, p: {} },
  { at: '你要留心自己', set: 'keep', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

/** 这一章画的几样东西，后面的章也用：鱼、装书卷的圆木桶、长老的光 */
export const more = (K) => {
  const { g, at, ell, fill, ink, light, seg, box, poly, haze } = K;
  const elder = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.4 * a); light(x, y, r, WARM, a); };
  const fish = (x, y, z, r = 0) => at(x, y, r, () => { g.scale(z, z); g.beginPath(); g.moveTo(-16, 0); g.quadraticCurveTo(-2, -10, 15, 0); g.quadraticCurveTo(-2, 10, -16, 0); g.closePath(); fill('#4a5c8c'); ink(LAMP, 1, 1.2); poly([[-14, 0], [-23, -6], [-21, 0], [-23, 6]], '#4a5c8c', LAMP, 1, 1.1); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(-7 + n * 5, 0, 3.6, -1.1, 1.1); ink(LAMP, 0.6, 0.8); } });
  const capsa = (x, y, z = 1) => at(x, y, 0, () => { g.scale(z, z); for (const [d, h] of [[-10, 50], [-3, 56], [5, 48], [12, 54], [1, 46]]) { box(d - 4, -h, 8, 20, '#6b5c4c', FAIR, 1, 1.1); ell(d, -h, 4, 1.8); fill('#4a4036'); ink(FAIR, 1, 1); } box(-20, -36, 40, 36, '#5a4030', CLAY, 1, 1.4); ell(0, -36, 20, 5); ink(CLAY, 1, 1.4); for (const y1 of [-27, -9]) seg(-20, y1, 20, y1, BRONZE, 0.9, 1.6); });
  return { elder, fish, capsa };
};

const sets = (K0) => {
  const K1 = pastor(K0), K = { ...K1, ...more(K1) }, { g, at, ell, fill, hills, ink, jar, light, moon, path, seg, sky, dawn, haze, ground, scene, poly, box, basket, loaf, lamp, table, people, glory, rays, wheat, grapes, leaf, sheep, door, papyrus, road, flow, arch, stoa, sack, me, tim, hall, shelf, bench, smoke, tree, pink, turn, speak, elder, fish, capsa } = K;
  return {
    leave({ s, now }) {
      const H = 206; sky(0.6); hills(H, L, R, 0.6); ground(H, 0.5); K.room(56, H + 10, 150, 100, { now }); people([[14, 198, 1], [40, 204, 2], [66, 198, 3]], now, 1, 5.6, WARM); door(134, H + 10, 30, 66, { open: 0.8, glow: 0.7 }); g.beginPath(); g.ellipse(330, 262, 190, 40, 0, 0, TAU); fill('rgba(16,28,46,0.95)'); ink('110,150,150', 0.5, 1); for (let n = 0; n < 8; n++) seg(210 + n * 26, 250 + (n * 17) % 30, 232 + n * 26, 250 + (n * 17) % 30, '110,150,150', 0.4, 0.9);
      for (let n = 0; n < 34; n++) { const x = 190 + rnd(n) * 420, y = 236 + rnd(n * 3) * 44, h = 24 + rnd(n * 7) * 22, w = Math.sin(now + n) * 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + 4 + w, y - h); ink('110,150,130', 0.8, 1.1); if (n % 3 === 0) { ell(x + 4 + w, y - h, 1.8, 5); fill('#6b4a34'); } }
      const k = cl(s / 7.4); for (let n = 0; n < 3; n++) { const X = lerp(200, 330, ease(k)) + n * 24 + Math.sin(now * 0.9 + n * 2) * 7, Y = 176 + n * 11 + Math.sin(now * 1.3 + n) * 9; haze(X, Y, 44, 0.8, RED); haze(X, Y, 12, 1, '255,180,150'); } [0, 1, 2, 3].forEach((n) => { const q = ramp(s, 0.4 + n * 0.7, 6 + n * 0.5), x = lerp(140, 306 - n * 30, q), y = lerp(212, 246 + (n % 2) * 12, q); turn(x, y - step(now + n, q > 0 && q < 1), 6, ramp(q, 0.4, 1), WARM, DIM); });
    },
    iron({ s, now }) {
      const H = 226, k = ramp(s, 1.6, 3), p = ramp(s, 3, 3.8), o = ramp(s, 5.2, 6.4); hall(H, { warm: 0.5 }); box(56, H - 36, 88, 36, '#2b3658', PALE, 0.95, 1.4); for (let n = 0; n < 9; n++) { ell(64 + n * 9, H - 38 - (n % 2) * 3, 6, 4.4); fill(n % 2 ? '#7a2c1c' : '#b04a24'); ink('250,150,80', 0.8 + 0.2 * Math.sin(now * 3 + n), 1); } K.fire(100, H - 40, 0.9, now);
      box(226, H - 26, 120, 10, '#5a4030', CLAY, 1, 1.3); for (const x of [238, 330]) box(x, H - 16, 8, 16, '#3a2a24', CLAY, 1, 1); box(244, H - 38, 86, 12, '#a98a62', FAIR, 1, 1.3); for (let n = 0; n < 4; n++) seg(248, H - 36 + n * 3, 326, H - 35.6 + n * 3, '110,80,54', 0.6, 0.8);
      const m = ramp(s, 4, 5.2); if (m > 0) { ell(287, H - 37, 12, 3); ink('30,14,10', m, 4.4); ell(287, H - 37, 12, 3); ink('250,120,60', (1 - o) * m, 1.8); smoke(287, H - 62, 26, now + 3, m * 0.9, '130,120,130'); } const x = lerp(lerp(108, 287, k), 338, o), y = lerp(lerp(H - 46, H - 84, k), H - 40, p) - o * 46, hot = 1 - 0.7 * o; haze(x, y - 2, 40, 0.8 * hot, '250,120,60'); seg(x + 9, y - 6, x + 34, y - 48, IRON, 1, 2.8); seg(x + 28, y - 38, x + 39, y - 56, CLAY, 1, 5); seg(x + 9, y - 6, x + 15, y - 16, '255,150,80', hot, 2.8); ell(x, y - 4, 11, 3.6); ink(`${Math.round(lerp(120, 255, hot))},${Math.round(lerp(96, 130, hot))},70`, 1, 3.6);
      turn(204, 212, 8, ramp(s, 4, 6), WARM, '104,92,112');
    },
    barred({ s, now }) {
      const H = 222, k = ramp(s, 1.6, 3); scene(H, 0.7, 0.5); box(120, H - 128, 190, 128, '#1b2747', PALE, 0.95, 1.5); box(112, H - 137, 206, 10, '#24325a', PALE, 0.95, 1.2); door(214, H, 58, 94, { open: 0, glow: 0.6 }); for (let n = 0; n < 15; n++) { const t = n / 14, x = lerp(166, 262, t), y = H - 112 + Math.sin(t * Math.PI) * 11; leaf(x, y, 1 + n, 0.62); if (n % 3 === 1) { ell(x, y + 3, 2.8, 2.8); fill('#d88aa0'); } }
      at(lerp(104, 214, k), lerp(H - 48, H - 52, k) - Math.sin(k * Math.PI) * 10, lerp(-1.4, 0, k), () => { box(-54, -6, 108, 12, '#6b4a30', CLAY, 1, 1.6); for (let n = 0; n < 4; n++) seg(-46 + n * 26, 1, -28 + n * 26, 0, CLAY, 0.5, 0.9); }); for (const e of [-1, 1]) box(214 + e * 44 - 5, H - 60, 10, 16, '#3c4870', IRON, 1, 1.2); haze(214, H - 50, 90, 0.35 * k, RED);
      elder(126, 244, 6.6, now); pink(148, 250, 6.4, now); basket(336, 262, 18); for (const x of [325, 337, 348]) loaf(x, 252, 0.9); grapes(372, 238, 1); K.fish(372, 270, 0.9); const w = ramp(s, 3.4, 4.6), u = ramp(s, 4, 5.2); seg(300, 236, lerp(300, 394, w), lerp(236, 278, w), '170,92,64', w > 0 ? 1 : 0, 2.4); seg(394, 236, lerp(394, 300, u), lerp(236, 278, u), '170,92,64', u > 0 ? 1 : 0, 2.4); light(284, 258, 6.4, RED, 1); light(296, 278, 6, RED, 0.9); people([[60, 250, 1], [36, 262, 2]], now, 1, 5.6);
    },
    good({ s, now }) {
      const H = 196, q = (n) => ramp(s, 0.4 + n * 0.8, 1.8 + n * 0.8), k = ramp(s, 4.8, 7); sky(1); dawn(0.35 * k); hills(H, L, R, 0.8); ground(H, 0.6); haze(200, -20, 240, 0.7 * k); for (let n = 0; n < 16; n++) wheat(16 + n * 6.4, 238 + (n % 3) * 7, 48, now, 0.35 + 0.65 * q(0)); haze(62, 214, 60, 0.6 * q(0)); tree(334, 240, 130, now); for (const [a, b] of [[300, 146], [320, 128], [344, 138], [366, 150], [334, 158]]) { ell(a, b, 4.4, 5); fill(`rgba(214,120,90,${0.35 + 0.65 * q(2)})`); ink(FAIR, 0.8 * q(2), 1); } haze(334, 146, 70, 0.55 * q(2));
      sheep(190, 214, 0.95, now); sheep(226, 220, 0.85, now, 3, -1); haze(206, 204, 54, 0.55 * q(1)); g.beginPath(); g.ellipse(210, 266, 74, 18, 0, 0, TAU); fill('#1d3a66'); ink(LAMP, 0.85, 1.2); fish(186 + Math.sin(now * 0.6) * 5, 264, 0.95); fish(232 - Math.sin(now * 0.5) * 5, 271, 0.8, 0.1); haze(210, 266, 64, 0.5 * q(3));
      [[116, 262], [134, 274], [304, 262], [324, 274]].forEach(([x, y], n) => { turn(x, y, 6, ramp(s, 4.4 + n * 0.2, 5.4 + n * 0.2)); flow((t) => [x + Math.sin(t * 6 + n) * 6, lerp(y - 10, -30, t)], now, { n: 6, k: ramp(s, 5, 7), sp: 0.18, ph: n * 0.2, r: 1.8 }); });
    },
    fed({ s, now }) {
      const H = 224, k = ramp(s, 1, 5); hall(H); shelf(330, 92, 74); lamp(334, 91, 0.95, now); capsa(58, H, 1.05); table(200, 184, 190, 40); papyrus(200, 148, 150, 62, { open: ramp(s, 0, 1.6) }); haze(200, 150, 130, 0.5 * k); const P = [[112, 216, 1], [152, 226, 2], [252, 226, 3], [292, 216, 4]]; P.forEach(([x, y, n]) => { flow((t) => [lerp(200 + (x - 200) * 0.4, x, t) + Math.sin(t * 6 + n) * 4, lerp(176, y - 6, t)], now, { n: 5, k: ramp(s, 1.4, 3.4), sp: 0.24, ph: n * 0.2, r: 1.8 }); turn(x, y, 5.8, k); }); flow((t) => [200 + Math.sin(t * 6) * 6, lerp(176, 208, t)], now, { n: 4, k: ramp(s, 1, 2.6), sp: 0.3, r: 2.2 }); tim(200, 216, lerp(5, 10, k), now);
    },
    hearth({ s, now }) {
      const H = 226, q = ramp(s, 1.8, 6.4), o = ramp(s, 1, 3); hall(H, { warm: 0.8 }); door(338, H, 52, 108, { open: 0.3 + 0.7 * o, glow: 0.4 + 0.6 * o }); box(52, H - 12, 78, 12, '#2b3658', PALE, 0.95, 1.3); K.fire(92, H - 12, 1.05, now); people([[36, 216, 1], [56, 236, 2], [128, 236, 3], [146, 214, 4]], now, 1, 6.6, '214,190,214');
      for (let n = 0; n < 7; n++) { const t = (now * 0.09 + n / 7) % 1, x = 92 + Math.sin(t * 8 + n) * (10 + t * 34) + t * 26, y = 180 - t * 150; haze(x, y, 12 + t * 26, 0.6 * Math.sin(Math.PI * t), '150,130,170'); } for (let n = 0; n < 4; n++) { const P = []; for (let m = 0; m <= 26; m++) P.push([92 + (n - 1.5) * 6 + Math.sin(m * 0.32 - now * 0.9 + n * 0.35) * (3 + m * (0.8 + n * 0.2)) + m * (0.6 + n * 0.5), 180 - m * 6.2]); path(P); ink('190,170,206', 0.32, 1.2); }
      const x = lerp(182, 322, q); K.feet(186, 322, 222, q, 0.4, TIM); tim(x, 212 - step(now, q > 0 && q < 1), 8, now);
    },
    train({ s, now }) {
      const H = 190, k = ramp(s, 4.2, 7.8); sky(1); dawn(0.4 * k); hills(H, L, R, 0.8); ground(H, 0.5); const G = (t) => [lerp(212, 384, t), lerp(262, 158, ease(t)) + Math.sin(t * 6) * 5]; stoa(74, H, 190, 72, 7, 0.95); ell(92, 238, 100, 32); fill('#2c3350'); ink(FAIR, 0.8, 1.4); ell(92, 238, 62, 16); fill('#1a2342'); ink(FAIR, 0.6, 1.1);
      haze(384, 140, 150, 0.35 + 0.6 * k); poly([[262, H + 30], [330, 176], [372, 156], [430, 150], [R, 140], [R, H + 60], [262, H + 60]], '#16213f', PALE, 0.6, 1); road(G, (t) => lerp(15, 6, t)); arch(384, 160, 44, 58, { inside: `rgba(255,222,150,${0.3 + 0.7 * k})` }); for (let n = 1; n < 6; n++) { const [x, y] = G(n / 6); lamp(x + 17 - n, y + 6, 0.5, now + n, ramp(s, 3.8 + n * 0.55, 4.6 + n * 0.55)); }
      const lap = (t) => [92 + Math.cos(t * TAU) * 82, 238 + Math.sin(t * TAU) * 24]; let x, y; if (s < 3.4) [x, y] = lap(-0.1 + s / 3.4 * 1.1); else { const q = ramp(s, 3.4, 8); [x, y] = q < 0.12 ? [lerp(174, 212, q / 0.12), lerp(238, 262, q / 0.12)] : G((q - 0.12) / 0.88 * 0.86); } for (const d of [0.3, 0.62]) { const [a, b] = lap(d + now * 0.09); light(a, b - 5, 5, LAMP, 1); } tim(x, y - 7 - step(now, s < 8), lerp(8, 7, k), now);
    },
    toil({ s, now }) {
      const f = (t) => [lerp(-20, 330, t), 262 - 118 * t + Math.sin(t * 7) * 5], q = lerp(0.18, 0.66, cl(s / 7.5)); sky(0.9); haze(356, 40, 220, 0.8); rays(356, 44, 24, 60, now, 0.8); glory(356, 44, 14, now); poly([[L, 292], [-20, 276], [100, 236], [210, 200], [330, 160], [430, 140], [R, 130], [R, 500], [L, 500]], '#111a33', PALE, 0.7, 1.2); road(f, (t) => lerp(16, 9, t));
      [0, 0.13].forEach((d, n) => { const [x, y] = f(q - d); sack(x - 19, y + 1, 1); (n ? tim : me)(x, y - 12 - step(now + n, s < 7.5), 8.6 - n, now); }); [[90, 196], [120, 184], [196, 150], [236, 270], [170, 278]].forEach(([x, y], n) => { light(x, y, 5.6, RED, 0.95); const [a, b] = f(q - 0.06); speak(x, y, now + n, ramp(s, 0.6 + n * 0.4, 1.4 + n * 0.4), RED, Math.atan2(b - y, a - x), 36); }); [[-10, 288], [24, 284], [54, 278]].forEach(([x, y], n) => turn(x + 40 * cl(s / 7.5), y - 14 * cl(s / 7.5), 5, ramp(s, 3 + n * 0.6, 4.4 + n * 0.6)));
    },
    young({ s, now }) {
      const H = 224, k = ramp(s, 1.8, 4.6), u = ramp(s, 0.6, 3.2), x = lerp(28, 200, u), y = lerp(250, 212, u); hall(H, { warm: 0.6 + 0.4 * k }); shelf(200, 84, 80); lamp(204, 83, 1, now); for (const e of [84, 316]) bench(e, H - 4, 124, 22); [[42, 186], [84, 184], [126, 187], [274, 187], [316, 184], [358, 186]].forEach(([a, b]) => { haze(a, b, 46, 0.35); light(a, b, 9.4, '226,214,236', 1); }); haze(200, 200, 110 * k, 0.7 * k, TIM); if (k > 0.3) rays(x, y, 15, 34, now, k - 0.2, TIM, 20); tim(x, y - step(now, u > 0 && u < 1), lerp(3.6, 9.6, k), now);
    },
    stones({ s, now }) {
      sky(1); hills(178, L, R, 1); ground(178, 0.5); { const A = (y) => 200 - (30 + (y - 178) * 1.35 + Math.sin(y * 0.07) * 7), B = (y) => 200 + (28 + (y - 178) * 1.35 + Math.sin(y * 0.06 + 2) * 7), X = [], Y = []; for (let y = 178; y <= 306; y += 8) { X.push([A(y), y]); Y.push([B(y), y]); } poly([...X, ...Y.slice().reverse()], '#1b3560', null); for (const P of [X, Y]) { path(P); ink(PALE, 0.8, 1.4); } }
      for (let n = 0; n < 26; n++) { const y = 184 + (n % 13) * 8.6, t = (now * 0.12 + rnd(n)) % 1, h = 20 + (y - 178) * 1.2, x = lerp(200 - h, 200 + h, t); seg(x - 7, y, x + 7, y, LAMP, 0.45 * Math.sin(Math.PI * t), 1); }
      const S = [[122, 232], [160, 222], [200, 230], [240, 220], [278, 229]], q = cl((s - 0.3) / 4.4) * 6; S.forEach(([x, y], n) => { const on = cl(q - n - 0.9); haze(x, y, 34, 0.7 * on); const z = 0.9 + rnd(n * 7) * 0.25, U = [[-17, 0], [-11, -6 - rnd(n) * 2], [3, -7], [14, -5 + rnd(n * 5) * 2], [18, 1]].map(([a, b]) => [x + a * z, y + b * z]); poly([...U, [x + 15 * z, y + 9], [x + 2, y + 12], [x - 14 * z, y + 8]], '#26335a', PALE, 0.9, 1.3); poly([...U, [x + 4, y + 5], [x - 10 * z, y + 4]], on > 0.5 ? '#6b5a44' : '#3a4870', on > 0.5 ? GOLD : PALE, 1, 1.3); });
      const P = [[80, 236], ...S, [322, 234]], hop = (u) => { const m = Math.min(5, Math.floor(u)), t = ease(u - m), A = P[m], B = P[m + 1]; return [lerp(A[0], B[0], t), lerp(A[1], B[1], t) - 9 - Math.sin(t * Math.PI) * 11]; }; [1, 2, 3].forEach((n) => { const u = cl((s - 1.5 - n * 1.1) / 4.6) * (5.99 - n), [x, y] = u > 0 ? hop(u) : [78 - n * 20, 228 + (n % 2) * 12]; turn(x, y, 5.8, cl(u)); }); const [x, y] = hop(Math.min(5.99, q)); tim(x + 12 * cl(q - 5), y, 8, now);
    },
    read({ s, now }) {
      const H = 224; hall(H); capsa(64, H, 1.3); shelf(330, 88, 80); lamp(334, 87, 1, now); jar(306, 87, 22); table(186, 190, 176, 34); papyrus(186, 146, 176, 80, { open: 0.35 + 0.65 * ramp(s, 0, 3.4), cols: 3 }); tim(296, 172, 8.4, now); speak(296, 178, now, ramp(s, 1.2, 2.4), TIM, 1.9, 38); [[104, 214], [138, 226], [172, 216], [206, 228], [242, 216], [278, 230], [316, 220]].forEach(([x, y], n) => turn(x, y, 5.8, ramp(s, 2 + n * 0.45, 3.4 + n * 0.45)));
    },
    gift({ s, now }) {
      const H = 224, k = ramp(s, 2.4, 5); hall(H, { warm: 0.7 }); const E = [[116, 196], [142, 172], [178, 158], [222, 158], [258, 172], [284, 196]]; haze(200, 206, 120, 0.7 * k); E.forEach(([x, y], n) => { const q = ramp(s, 0.2 + n * 0.12, 2 + n * 0.12), a = lerp(200 + (x - 200) * 1.7, x, q), b = lerp(y - 12, y, q); elder(a, b, 7.4, now); flow((t) => [lerp(a, 200, t), lerp(b, 210, t)], now, { n: 4, k: ramp(s, 1.8, 3.2), sp: 0.35, ph: n * 0.16, r: 2 }); });
      tim(200, 214, 9, now); light(200, 214, 5 * k, '255,240,190', k); if (k > 0.2) rays(200, 214, 14, 36, now, k, GOLD, 22); shelf(62, 88, 74); lamp(66, 87, 0.95, now); shelf(338, 88, 74); lamp(342, 87, 0.95, now); speak(116, 196, now, ramp(s, 0.4, 1.4) * (1 - 0.5 * k), WARM, 0.2, 34);
    },
    climb({ s, now }) {
      const q = cl((s - 0.2) / 7) * 5, at1 = (u) => [206 - Math.cos((u * 0.94) * Math.PI) * lerp(108, 34, u / 5), lerp(264, 88, u / 5) + Math.sin(u * Math.PI * 1.88) * 5]; sky(1); hills(214, L, R, 0.8); ground(214, 0.5); poly([[-10, 300], [60, 238], [118, 180], [170, 110], [226, 74], [282, 76], [330, 130], [368, 206], [430, 300]], '#18244a', PALE, 0.85, 1.4); road((t) => at1(t * 5), (t) => lerp(9, 4.5, t), { n: 60 });
      const W = []; for (let u = 0; u <= q; u += 0.1) W.push(at1(u)); if (W.length > 1) { path(W); ink(GOLD, 0.4, 9); } [0, 1, 2, 3, 4, 5].forEach((n) => { const [x, y] = at1(n); if (n) lamp(x + (n % 2 ? 26 : -16), y + 4, 0.62, now + n, cl((q - n + 0.4) * 2)); }); const [x, y] = at1(Math.min(4.999, q)); tim(x, y - 8 - step(now, q < 5), lerp(6, 9.6, q / 5), now); [[16, 246, 0], [36, 262, 1], [350, 262, 2], [376, 250, 3], [326, 278, 4], [120, 284, 5], [-40, 256, 6], [440, 262, 7]].forEach(([a, b, n]) => turn(a, b, 5.4, ramp(s, 1.5 + n * 0.5, 3 + n * 0.5)));
    },
    keep({ s, now }) {
      const H = 212, k = cl(s / 7.4), d = ramp(s, 5.6, 8); sky(1 - 0.4 * d); dawn(0.75 * d); moon(lerp(40, 372, k), 74 - Math.sin(k * Math.PI) * 52, 1 - 0.7 * d); hills(H, L, R, 0.9); ground(H, 0.6); box(172, H - 26, 62, 32, '#25345e', LAMP, 0.95, 1.4); box(166, H - 31, 74, 6, '#2b3a68', LAMP, 0.95, 1.1); const dip = 0.55 + 0.45 * Math.abs(Math.cos(s * 0.8)); haze(196, H - 50, 150, 0.6 * dip); lamp(204, H - 31, 1.7, now, dip);
      const p = Math.max(0, Math.sin(s * 0.8 - 0.4)) ** 3; at(262 - p * 18, H - 40 - p * 14 + 46 * (1 - p), -0.9 * p, () => jar(0, 0, 26)); tim(286, H + 4, 8.6, now); [[92, 236], [122, 250], [156, 244], [204, 256], [244, 260], [310, 248], [70, 256], [334, 262]].forEach(([x, y], n) => light(x, y, 6, WARM, 0.75 + 0.25 * dip));
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
