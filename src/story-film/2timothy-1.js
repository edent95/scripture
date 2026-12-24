// 《提摩太后书》第 1 章的画面：罗马的监牢、眼泪、三代的信、把火挑旺、死被废掉、阿尼色弗找到保罗。
// 光色和零件照《提摩太前书》第 1 章的 pastor(K)：保罗 橙，提摩太 淡绿，众人 蓝白，耶稣与上帝给的 金光，看守 红。
// 这一卷另加：外祖母罗以 淡紫灰，母亲友尼基 淡粉，阿尼色弗 浅紫蓝 ONES，路加 青 LUKE。
import { BRONZE, CLAY, DIM, FAIR, IRON, PAUL, PINK, RED, TIM, WARM, pastor, rnd, step } from './1timothy-1.js';
import { more } from './1timothy-4.js';
import { WIDOW } from './1timothy-5.js';
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { stoneWin, cursive } from './1corinthians-1.js';

export const ONES = '178,164,255', LUKE = '112,208,200';
/** 罗马监里：石墙、铁环、锁链、保罗；(px, py) 是保罗。lit 油灯亮不亮 */
export const jail = (K) => (H, now, { half = 420, px = 98, py = 206, slit = [62, 62], dawn = 0, r = 9 } = {}) => { K.cell(H, { half, slit, dawn }); K.wallRing(px - 64, 128); K.chain(px - 64, 140, px - 7, py + 8, 13); K.me(px, py, r, now); };
/** 罗马的多层租屋，底在 (x, y)：每层一排小窗，底层拱门 */
export const insula = (K, x, y, w, n, lit = 0.5, seed = 1) => { const { box, poly, g, ink, fill, seg } = K, h = n * 24 + 8; box(x - w / 2, y - h, w, h, '#1d2747', PALE, 0.85, 1.2); poly([[x - w / 2 - 4, y - h], [x - w / 2 + 6, y - h - 9], [x + w / 2 - 6, y - h - 9], [x + w / 2 + 4, y - h]], '#5e382c', CLAY, 0.9, 1); const m = Math.max(2, Math.floor(w / 17)); for (let f = 0; f < n; f++) { if (f) seg(x - w / 2, y - f * 24 - 6, x + w / 2, y - f * 24 - 6, PALE, 0.4, 0.8); for (let k = 0; k < m; k++) { const u = x - w / 2 + (w * (k + 0.5)) / m, on = rnd(seed * 17 + f * 5 + k * 3) < lit; if (f && rnd(seed * 5 + f * 11 + k * 7) < 0.2) continue; if (f) box(u - 3 + (rnd(seed + f * 3 + k) - 0.5) * 5, y - f * 24 - 21 + rnd(f + k * 5) * 3, 5 + rnd(k + f) * 3, 8 + rnd(seed + k) * 4, on ? 'rgba(250,196,110,0.8)' : '#0a1020', CLAY, 0.7, 0.8); else { g.beginPath(); g.moveTo(u - 5, y); g.lineTo(u - 5, y - 11); g.arc(u, y - 11, 5, Math.PI, 0); g.lineTo(u + 5, y); fill(on ? 'rgba(250,196,110,0.55)' : '#0a1020'); ink(CLAY, 0.7, 0.9); } } } const by = y - 24 * (1 + (seed % 2)) - 6, e = seed % 2 ? 1 : -1, bx = x + (e * w) / 5; box(bx - w * 0.22, by - 1, w * 0.44, 3.4, '#5a4030', CLAY, 0.9, 0.9); for (let k = 0; k < 6; k++) seg(bx - w * 0.2 + k * w * 0.08, by - 1, bx - w * 0.2 + k * w * 0.08, by - 9, CLAY, 0.8, 0.9); seg(bx - w * 0.22, by - 9, bx + w * 0.22, by - 9, CLAY, 0.9, 1.1); for (const k of [-1, 1]) seg(bx + k * w * 0.16, by + 2, bx + k * w * 0.16, by + 8, CLAY, 0.7, 1); };

export const BEATS = [
  { at: '保罗在罗马坐牢', set: 'cell1', dur: 7.5, p: {} },
  { at: '我亲爱的孩子', set: 'send', dur: 8, p: {} },
  { at: '我记得你的眼泪', set: 'tears', dur: 8, p: {} },
  { at: '外祖母罗以', set: 'three', dur: 8, p: {} },
  { at: '像火一样重新挑旺', set: 'embers', dur: 7.5, p: {} },
  { at: '不是胆怯的灵', set: 'out', dur: 8, p: {} },
  { at: '也不要以我这为他坐牢的人为耻', set: 'window', dur: 7.5, p: {} },
  { at: '在万世以前', set: 'before', dur: 8.5, p: {} },
  { at: '他废掉了死', set: 'tomb', dur: 8.5, p: {} },
  { at: '被派作传令的人', set: 'three2', dur: 8, p: {} },
  { at: '我所交托给他的', set: 'trust', dur: 7.5, p: {} },
  { at: '要拿来作榜样', set: 'copy', dur: 7.5, p: {} },
  { at: '那托付给你的美好的东西', set: 'flame', dur: 7.5, p: {} },
  { at: '都离弃了我', set: 'gone', dur: 8, p: {} },
  { at: '他多次使我振作', set: 'visit', dur: 7.5, p: {} },
  { at: '急切地找我', set: 'search', dur: 9, p: {} },
  { at: '怎样多方服事', set: 'mercy', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const sets = (K0) => {
  const K1 = pastor(K0), K = { ...K1, ...more(K1) }, J = jail(K), ins = (...a) => insula(K, ...a), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, water, dawn, haze, ground, scene, fade, poly, box, bowl, basket, sack, loaf, lamp, table, people, glory, rays, rock, door, chain, cell, papyrus, letter, inkpot, road, flow, voyage, tileHouse, house, arch, stoa, guard, me, tim, hall, shelf, bench, chest, cloths, staff, smoke, ephesus, pink, turn, arcF, trail, speak, elder } = K;
  const ones = (x, y, r, now, a = 1) => { haze(x, y, r * 5, 0.35 * a, ONES); light(x, y, r, ONES, a); };
  const gust = (now, a, y0 = 110, dir = 1) => { for (let n = 0; n < 12; n++) { const t = (now * 0.42 + n * 0.29) % 1, y = y0 + (n % 6) * 24; path([0, 1, 2, 3, 4, 5].map((m) => [200 + dir * (-240 + t * 460 + m * 11), y + Math.sin(m * 0.8 + n) * 4])); ink(PALE, a * 0.65 * Math.sin(Math.PI * t), 1.1); } };
  return {
    cell1({ s, now, half }) {
      const H = 226; J(H, now, { half, px: 84, py: 208 }); lamp(262, 200, 0.95, now); haze(240, 170, 140, 0.4, '244,176,96'); papyrus(208, 148, 168, 80, { open: ramp(s, 0, 1.2), write: cl((s - 1) / 6) * 0.75, pen: ramp(s, 1, 1.4) }); table(208, 201, 172, 28); inkpot(144, 198, 0.95); door(356, H, 54, 118); K.spear(314, H + 6, 78, 0.04); light(326, H - 8, 6, RED, 1);
    },
    send({ s, now }) {
      const q = ramp(s, 0.6, 6.6), H = 206; sky(1); moon(206, 14, 0.9, H); water(0, 9, 0.02, H); poly([[L, H - 14], [96, H - 14], [112, H + 14], [106, 310], [L, 310]], '#1a2546', PALE, 0.8, 1.3); poly([[R, H - 14], [300, H - 14], [286, H + 14], [292, 310], [R, 310]], '#1a2546', PALE, 0.8, 1.3); ins(-50, H - 14, 70, 4, 0.5, 2); box(8, H - 82, 84, 68, '#222c50', PALE, 0.95, 1.5); box(3, H - 88, 94, 7, '#2b3a68', PALE, 0.95, 1.1); for (let r = 1; r < 5; r++) seg(8, H - 82 + r * 13.6, 92, H - 82 + r * 13.6, PALE, 0.25, 0.8); box(38, H - 66, 28, 28, '#070b18', IRON, 1, 1.4); me(52, H - 52, 6, now); stoneWin(K, 52, H - 52, 28, 28); tileHouse(346, H - 14, 84, 56, 0.4 + 0.6 * ramp(s, 5.6, 7)); tileHouse(432, H - 14, 70, 48, 0.7); 
      const f = arcF(66, H - 54, 314, H - 26, 74); trail(f, q, 0.45); const [x, y] = f(q); haze(x, y, 34, 0.7); letter(x, y, 32, Math.cos(q * Math.PI) * -0.4, 1); tim(306, H - 20, 7.4, now, 0.6 + 0.4 * ramp(s, 6, 7)); haze(310, H - 24, 60, 0.6 * ramp(s, 6, 7.4));
    },
    tears({ s, now }) {
      const H = 202, c = cl(s / 8); sky(1); { const u = (c * 1.6) % 1; c * 1.6 < 1 ? moon(lerp(60, 360, u), 70 - Math.sin(u * 3.14) * 50, Math.sin(u * 3.14) ** 0.4) : 0; } dawn(0.55 * ramp(s, 5, 8)); water(0, 9, 0.03, H); const x = lerp(196, -20, ramp(s, 0, 7.6)); voyage(x, H + 26, lerp(0.9, 0.6, c), now, 1, -1); me(x + 14, H + 8, lerp(7, 5, c), now); water(4, 9, 0.03, H); poly([[R, H - 4], [262, H - 4], [252, H + 14], [258, 310], [R, 310]], '#24305a', LAMP, 0.9, 1.4); for (let n = 0; n < 5; n++) seg(262 + n * 30, H + 8 + (n % 2) * 12, 288 + n * 30, H + 8 + (n % 2) * 12, LAMP, 0.3, 0.9); tileHouse(372, H - 4, 70, 48, 0.6); tileHouse(450, H - 4, 80, 56, 0.6);
      tim(290, H - 16, 8.6, now); for (let n = 0; n < 5; n++) { const t = (now * 0.42 + n * 0.2) % 1, X = 280 + n * 5, Y = lerp(H - 8, H + 40, t * t); g.beginPath(); g.moveTo(X, Y - 5); g.quadraticCurveTo(X + 3, Y, X, Y + 2); g.quadraticCurveTo(X - 3, Y, X, Y - 5); fill(`rgba(190,222,255,${0.95 * Math.sin(Math.PI * t)})`); }
    },
    three({ s, now }) {
      const H = 224; hall(H); shelf(58, 90, 66); jar(46, 89, 22); jar(70, 89, 18); table(206, 186, 250, 38); const X = [118, 208, 298], C = [WIDOW, PINK, TIM]; X.forEach((x, n) => { const q = n ? ramp(s, 0.4 + n * 2.4, 1.6 + n * 2.4) : 1; lamp(x + 8, 183, [1.35, 1.2, 1.05][n], now + n, q); haze(x, 160, 80, 0.5 * q); haze(x, 208, 40, 0.4, C[n]); light(x, 208, [8.4, 8, 7][n], C[n], 0.6 + 0.4 * q); if (n) { const u = ramp(s, -1 + n * 2.4, 0.5 + n * 2.4); if (u > 0 && u < 1) { const [a, b] = arcF(X[n - 1] - 18, 158, x - 14, 164, 40)(u); haze(a, b, 24, 0.9, '250,190,100'); ell(a, b, 2.8, 2.8); fill('rgba(255,236,190,1)'); } } });
    },
    embers({ s, now }) {
      const H = 228, k = ramp(s, 1.4, 5.6), w = Math.sin(now * 5) * (s > 0.6 && s < 6.4 ? 1 : 0); hall(H, { warm: 0.4 + 0.6 * k }); poly([[130, H - 46], [270, H - 46], [250, H - 18], [150, H - 18]], '#3a3440', BRONZE, 1, 1.6); for (const x of [162, 238]) seg(x, H - 18, x + (x < 200 ? -10 : 10), H + 4, BRONZE, 1, 4); ell(200, H - 46, 70, 11); fill('#1c1518'); ink(BRONZE, 1, 1.6); for (let n = 0; n < 24; n++) { const x = 200 + (rnd(n) - 0.5) * 118, y = H - 47 + (rnd(n * 3) - 0.5) * 11; ell(x, y, 7, 4.4); fill(`rgb(${Math.round(lerp(74, 214, k * (0.6 + rnd(n) * 0.4)))},${Math.round(lerp(66, 88, k))},${Math.round(lerp(76, 40, k))})`); ink('250,150,80', 0.15 + 0.7 * k, 0.9); } haze(200, 170, lerp(40, 150, k), 0.25 + 0.6 * k, '244,150,70'); K.fire(200, H - 50, 0.1 + 2.1 * k, now, 0.25 + 0.75 * k);
      // 棕榈叶编的扇子
      at(306, H - 60, -0.5 + w * 0.2, () => { seg(0, 34, 0, 6, CLAY, 1, 3); g.beginPath(); g.moveTo(0, 8); g.quadraticCurveTo(-28, -2, -21, -34); g.lineTo(21, -34); g.quadraticCurveTo(28, -2, 0, 8); fill('#6b5a3a'); ink(CLAY, 1, 1.4); for (let n = -3; n < 4; n++) seg(0, 6, n * 6.4, -32, CLAY, 0.7, 0.9); }); for (let n = 0; n < 4; n++) { const t = (now * 0.8 + n / 4) % 1; path([0, 1, 2, 3].map((m) => [284 - t * 40 - m * 7, H - 84 + n * 9 + Math.sin(m + n) * 2])); ink(PALE, (s > 0.6 && s < 6.6 ? 0.7 : 0) * Math.sin(Math.PI * t), 1.1); } tim(330, 212, lerp(6, 9.6, k), now); 
    },
    out({ s, now }) {
      const H = 218, o = ramp(s, 1.4, 2.8), q = ramp(s, 2.4, 7), k = ramp(s, 0.4, 2.4); scene(H, 0.6, 0.7); K.clouds(0.7); K.room(76, H, 150, 112, { now, lit: 0.7 }); jar(30, H, 46); door(168, H, 38, 86, { open: o, glow: 0.7 }); road((t) => [lerp(150, 700, t), 246 + Math.sin(t * 9) * 5], () => 13, { n: 40 }); gust(now, o, 104, -1); const x = q < 0.25 ? lerp(54, 168, q * 4) : lerp(168, 318, (q - 0.25) / 0.75), y = q < 0.25 ? 208 : lerp(212, 234, cl((q - 0.25) * 4)); for (let n = 0; n < 3; n++) { const u = ramp(s, 0.2 + n * 0.5, 1.6 + n * 0.5), a = lerp(54, x, u) + (n - 1) * 26 * (1 - u), b = lerp(110, y, u); if (u > 0 && u < 1) { haze(a, b, 22, 0.8); ell(a, b, 3.4, 3.4); fill('rgba(255,236,190,1)'); } } haze(x, y, 80, 0.7 * k); tim(x, y - step(now, q > 0 && q < 1), lerp(5, 9.4, k), now); if (q > 0.24) lamp(x + 26, y + 6, 0.85, now, 1);
    },
    window({ s, now }) {
      const H = 214, k = ramp(s, 3, 6); scene(H, 0.7, 0); ins(-60, H, 90, 4, 0.4, 3); ins(48, H, 84, 5, 0.4, 4); ins(330, H, 84, 5, 0.4, 5); ins(424, H, 92, 4, 0.4, 6); box(122, H - 116, 150, 116, '#222c50', PALE, 0.95, 1.6); for (let r = 1; r < 8; r++) { seg(122, H - r * 14.5, 272, H - r * 14.5, PALE, 0.25, 0.8); for (let n = 0; n < 6; n++) seg(134 + n * 25 + (r % 2) * 12, H - r * 14.5, 134 + n * 25 + (r % 2) * 12, H - r * 14.5 + 14, PALE, 0.2, 0.8); } box(116, H - 124, 162, 9, '#2b3a68', PALE, 0.95, 1.2); box(168, H - 78, 58, 44, '#070b18', IRON, 1, 2); me(197, H - 54, 8, now); stoneWin(K, 197, H - 56, 58, 44); haze(197, H - 54, 90, 0.7 * k);
      [[0, 1], [1.4, -1], [2.8, 1]].forEach(([d, e], n) => { const t = cl((s - d) / 4.4), x = e > 0 ? lerp(-30, 440, t) : lerp(430, -40, t), away = Math.exp(-(((x - 200) / 60) ** 2)) * 26; light(x, 236 + away + n * 3 - step(now + n, t > 0 && t < 1), 6, LAMP, 0.85); }); tim(lerp(410, 232, k), lerp(256, 226, k) - step(now, k > 0 && k < 1), 8, now);
    },
    before({ s, now }) {
      const w = ramp(s, 2.6, 5.4), t = ramp(s, 0.4, 6.8); g.fillStyle = '#04060f'; g.fillRect(L, -400, R - L, 1100); fade(w, () => { sky(1); hills(220, L, R, 1); }); haze(200, -10, 230, 0.9); haze(200, -10, 100, 1, '255,244,214'); if (w > 0) { fade(w, () => ground(220, 0.6)); [[52, 60, 46], [118, 66, 54], [276, 70, 52], [346, 62, 44], [-40, 70, 50], [440, 74, 50]].forEach(([x, a, h], n) => { const u = ramp(s, 3.6 + n * 0.25, 5 + n * 0.25); fade(u, () => tileHouse(x, 220 + (1 - u) * 12, a, h, 0.5)); }); } const f = (u) => [200 + Math.sin(u * 5) * 16 * (1 - u), lerp(10, 244, u)]; trail(f, t, 0.9); flow(f, now, { n: 10, k: t, sp: 0.16, r: 2.4 }); [[196, 0], [150, 1], [244, 2], [110, 3], [290, 4]].forEach(([x, n]) => { const u = ramp(s, 4.6, 5.8); fade(u, () => turn(x + 4, 250 + (n % 2) * 14, n ? 6 : 8, n ? 0.0 : ramp(s, 6.4, 7.4))); }); haze(200, 250, 70, 0.8 * ramp(s, 6.4, 7.6));
    },
    tomb({ s, now }) {
      const H = 220, k = ramp(s, 1, 3.4), f = ramp(s, 2.6, 6); scene(H, 0.6, 0.3); dawn(0.4 * f); poly([[L, H], [L, 110], [-40, 92], [60, 70], [150, 60], [230, 78], [296, 120], [330, 180], [346, H]], '#1f2a50', PALE, 0.9, 1.6); for (let n = 0; n < 14; n++) { const x = -10 + n * 22, y = 100 + rnd(n) * 80; seg(x, y, x + 12, y + 16, PALE, 0.3, 1); } haze(160, H - 34, lerp(30, 190, f), 0.9 * f); g.beginPath(); g.moveTo(124, H); g.lineTo(124, H - 48); g.lineTo(134, H - 62); g.lineTo(186, H - 62); g.lineTo(196, H - 48); g.lineTo(196, H); g.closePath(); fill('#05070f'); if (f > 0) fill(`rgba(255,226,158,${f})`); ink(LAMP, 1, 1.6); cloths(142, H - 2, 26, 2, ['#d6d2cc', '#c6c2be']); if (f > 0.3) for (let n = 0; n < 9; n++) { const a = -0.62 + n * 0.12; seg(204, H - 32 + a * 40, 204 + Math.cos(a) * 170 * f, H - 32 + Math.sin(a) * 170 * f, GOLD, 0.35 * f, 1.6); }
      const x = lerp(160, 244, k); at(x, H - 32, (x - 160) / 34, () => { ell(0, 0, 38, 38); fill('#34406a'); ink(LAMP, 1, 1.8); path([[-20, -16], [-8, -9], [-3, 4], [-11, 15]]); ink(LAMP, 0.6, 1.2); path([[8, -24], [14, -10], [25, -5]]); ink(LAMP, 0.6, 1.2); for (let n = 0; n < 9; n++) { ell((rnd(n) - 0.5) * 46, (rnd(n * 3) - 0.5) * 46, 1.6, 1.1); ink(LAMP, 0.5, 0.8); } }); [[286, 252], [322, 240], [356, 256], [302, 274], [386, 242], [248, 270], [206, 262], [110, 262], [70, 250]].forEach(([a, b], n) => { const q = ramp(s, 4 + Math.abs(a - 200) / 90, 5.6 + Math.abs(a - 200) / 90); ring(a, b, 6, DIM, 1 - q, 1.5); light(a, b, 6.4, WARM, q); });
    },
    three2({ s, now }) {
      const H = 200, q = cl(s / 7.6), x = lerp(-10, 372, q); sky(1); hills(H, L, R, 0.8); ground(H); arch(70, H, 62, 80); tileHouse(8, H, 44, 38, 0.6); poly([[150, H + 2], [264, H + 2], [252, 300], [160, 300]], '#17305c', null); for (let n = 0; n < 7; n++) seg(162 + (n % 2) * 8, H + 10 + n * 12, 244 + (n % 2) * 6, H + 10 + n * 12, LAMP, 0, 0.9); for (let n = 0; n < 7; n++) path(Array.from({ length: 9 }, (_, m) => [158 + m * 12, H + 9 + n * 13 + Math.sin(m * 1.3 + n + now) * 2.4])), ink(LAMP, 0.45, 1); stoa(338, H, 104, 60, 5, 0.95); road((t) => [lerp(-430, 150, t), 240], () => 11, { n: 34 }); road((t) => [lerp(262, 840, t), 240], () => 11, { n: 34 }); const on = [ramp(s, 1.6, 2.6), ramp(s, 3.8, 4.8), ramp(s, 6.4, 7.4)]; speak(96, 226, now, on[0], WARM, -0.3, 44); [[[104, 262], [130, 268], [78, 270]], [[176, 226], [240, 222]], [[330, 264], [356, 270], [384, 262]]].forEach((P, m) => P.forEach(([a, b]) => turn(a, b, 5.4, on[m]))); if (x > 146 && x < 266) { voyage(x, 244, 0.42, now); me(x + 8, 234, 6, now); } else me(x, 232 - step(now, q < 1), 7.6, now); papyrus(366, 176, 40, 24, { cols: 1, open: on[2] });
    },
    trust({ s, now, half }) {
      const H = 226, k = ramp(s, 0.8, 4.4), e = ramp(s, 4, 6.4); J(H, now, { half, px: 104, py: 208, slit: null }); haze(250, 40, 210, 0.7); haze(250, 40, 80, 0.8, '255,244,214'); const x = lerp(150, 250, k), y = lerp(214, 96, k); haze(x, y - 14, 60, 0.5 + 0.4 * e); if (e > 0) rays(x, y - 16, 38, 66, now, e); sack(x, y, 1.25); trail((t) => [lerp(150, 250, t), lerp(206, 96, t)], k, 0.3); flow((t) => [250 + Math.sin(t * 6) * 12, lerp(-60, 60, t)], now, { n: 6, k: 1, sp: 0.2 }); haze(104, 206, 70, 0.45 * e);
    },
    copy({ s, now }) {
      const H = 224; hall(H); shelf(330, 92, 74); lamp(334, 91, 1, now); table(192, 194, 230, 30); box(174, 58, 36, 24, '#5a4030', CLAY, 1, 1.6); ell(192, 68, 4, 4); fill('#241c22'); ink(CLAY, 1, 1.2); box(88, 78, 208, 108, '#5a4030', CLAY, 1, 2); box(98, 88, 188, 88, '#2a2024', CLAY, 0.8, 1); const line = (y, k, c, a, z) => { g.beginPath(); cursive(g, 108, y, 172 * k, 12, z ? 1.9 : 2.2); ink(c, a, 1.6); }; haze(192, 100, 100, 0.45); line(106, 1, '255,206,140', 1, 0); seg(102, 113, 282, 113, CLAY, 0.7, 1); const q = cl((s - 0.6) / 6) * 3; for (let n = 0; n < 3; n++) line(131 + n * 18, cl(q - n), TIM, 0.95, n + 1); const m = Math.min(2, Math.floor(q)), px = 108 + cl(q - m) * 174, py = 131 + m * 18; if (q < 3) { seg(px, py - 2, px + 13, py - 28, FAIR, 1, 2.2); tim(px + 20, py - 28, 5.4, now); } else tim(300, 150, 5.4, now); [[34, 214], [58, 232], [326, 232], [352, 214]].forEach(([x, y], n) => light(x, y, 5.6, WARM, 0.9));
    },
    flame({ s, now }) {
      const f = (t) => [lerp(20, 384, t), 236 - Math.sin(t * Math.PI) * 44], q = cl(s / 7.2), [x, y] = f(lerp(0.08, 0.62, q)); sky(0.5); K.clouds(0.9); hills(214, L, R, 0.6); const P = []; for (let n = 0; n <= 30; n++) P.push([lerp(L, R, n / 30), 0]); poly([[L, 262], ...Array.from({ length: 21 }, (_, n) => f(n / 20)).map(([a, b]) => [a, b + 6]), [R, 262], [R, 500], [L, 500]], '#111a33', PALE, 0.7, 1.3); for (let n = 0; n < 24; n++) { const [a, b] = f(n / 23), w = -7 - Math.sin(now * 3 + n) * 3; if (n % 3) for (const d of [0, 6, 9]) { g.beginPath(); g.moveTo(a + d, b + 6); g.quadraticCurveTo(a + d, b, a + d + w, b - 3 - rnd(n + d) * 8); ink('150,196,128', 0.6, 1); } } gust(now, 1, 84, -1); haze(x, y - 10, 110, 0.85); haze(x, y - 10, 34, 0.9, '255,240,200'); lamp(x + 6, y + 4, 1, now, 1); tim(x + 34, y - 6 - step(now, q < 1), 8.4, now); ring(x + 34, y - 6, 13 + Math.sin(now * 2), GOLD, 0.0, 1);
    },
    gone({ s, now, half }) {
      const H = 220; cell(H, { half, slit: [58, 60] }); K.wallRing(40, 128); chain(40, 140, 92, 216, 13); door(276, H, 60, 126, { open: 1, glow: 0.35 }); me(100, 208, 9, now); haze(276, H + 14, 56, 0.4, '244,176,96'); [[150, 214, 0], [180, 232, 0.8], [206, 212, 1.6], [168, 250, 2.4], [230, 236, 3.2]].forEach(([x, y, d], n) => { const q = ramp(s, 0.3 + d, 3.2 + d), out = ramp(q, 0.75, 1); light(lerp(x, 280, q), lerp(y, H - 16, q) - step(now + n, q > 0 && q < 1), lerp(6.4, 4.4, q), LAMP, 1 - out); K.feet(x, lerp(x, 270, q), lerp(y, H + 8, 0.5) + 8, q > 0 ? 1 : 0, 0.3); });
    },
    visit({ s, now, half }) {
      const H = 224, q = ramp(s, 0.4, 3.4), k = ramp(s, 3.4, 5.6); J(H, now, { half, px: 104, py: 206, r: lerp(6, 10, k) }); door(338, H, 56, 122, { open: 1, glow: 0.7 }); haze(130, 200, 130, 0.65 * k); const x = lerp(338, 176, q); ones(x, 208 - step(now, q > 0 && q < 1), 8.4, now); const c = ramp(s, 3, 4.2); basket(lerp(x - 24, 140, c), lerp(222, 246, c), 14); loaf(lerp(x - 28, 136, c), lerp(214, 238, c), 0.9); loaf(lerp(x - 19, 145, c), lerp(214, 238, c), 0.9); jar(lerp(x + 22, 196, c), lerp(222, 248, c), 32); bowl(112, 250, 12 * k + 0.1, '96,150,214', 1, k); K.spear(382, H + 4, 84, 0); light(394, H - 6, 6, RED, 1);
    },
    search({ s, now }) {
      sky(0.8); const T = [[126, 0.72, 10], [190, 0.86, 20], [256, 1, 30]]; T.forEach(([y, z, sd], r) => { g.fillStyle = ['#0f1730', '#111a35', '#131d3a'][r]; g.fillRect(L, y - 4, R - L, 300); at(0, y, 0, () => { for (let n = 0; n < 9; n++) { const x = -380 + n * 100 + r * 34; if (r === 1 && n === 7) continue; g.save(); g.translate(x, 0); g.scale(z, z * 0.62); insula(K, 0, 0, 78 + (n % 3) * 12, 3 + ((n + r) % 3), 0.35, sd + n); g.restore(); } }); }); box(326, 150, 62, 40, '#2b3658', PALE, 1, 1.5); box(342, 156, 28, 22, '#070b18', IRON, 1, 1.4); me(356, 168, 6, now); stoneWin(K, 356, 167, 28, 22);
      const P = [[-10, 266], [120, 266], [206, 262], [206, 200], [90, 198], [60, 134], [180, 134], [262, 136], [262, 200], [330, 200]], q = cl(s / 8) * 8.999, m = Math.floor(q), t = q - m, x = lerp(P[m][0], P[m + 1][0], t), y = lerp(P[m][1], P[m + 1][1], t); for (let n = 0; n < m; n++) trail((u) => [lerp(P[n][0], P[n + 1][0], u), lerp(P[n][1], P[n + 1][1], u)], 1, 0.3, ONES); trail((u) => [lerp(P[m][0], P[m + 1][0], u), lerp(P[m][1], P[m + 1][1], u)], t, 0.3, ONES); haze(x, y - 4, 44, 0.8); ones(x, y - 6 - step(now, s < 8), 7.6, now); const k = ramp(s, 7.6, 8.8); haze(350, 176, 90, 0.8 * k);
    },
    mercy({ s, now }) {
      const H = 212, k = ramp(s, 3.4, 7); sky(1); dawn(0.55 * k); hills(H, L, R, 0.9); ground(H, 0.6); ephesus(330, H, 0.62, { lit: 0.7 }); tileHouse(128, H + 10, 120, 84, 0.4 + 0.6 * k); haze(128, 60, 200, 0.85 * k); flow((t) => [128 + Math.sin(t * 6) * 34, lerp(-60, 120, t)], now, { n: 12, k, sp: 0.16, r: 2.1 }); [[90, 236], [116, 244]].forEach(([x, y]) => turn(x, y, 6, k, ONES)); const W = [[196, 244], [236, 252], [280, 244], [326, 252]], q = cl(s / 5) * 3, m = Math.min(2, Math.floor(q)), t = ease(q - m), x = lerp(W[m][0], W[m + 1][0], t), y = lerp(W[m][1], W[m + 1][1], t); W.forEach(([a, b], n) => { const on = cl((q - n + 0.2) * 3); turn(a + 6, b + 14, 5.4, on); if (on > 0) [() => loaf(a - 10, b + 18, 1), () => jar(a - 12, b + 19, 20), () => cloths(a - 14, b + 19, 20, 2), () => bowl(a - 12, b + 19, 9, '226,190,120')][n](); }); ones(x, y - 6 - step(now, s < 5), 7.4, now);
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
