// 《以弗所书》第 3 章的画面：写到一半停笔；埋在地里的奥秘；测不到底的丰富；屈膝祷告；阔、长、高、深。光色照第 1、2 章。
import { GOLD, L, LAMP, PALE, R, cl, lerp, ease, makeFilm, ramp } from './kit.js';
import { CLAY, FAIR, LEAF, PAUL, RED, scatter } from './philippians-1.js';
import { PURPLE, WARM, ephProps } from './ephesians-1.js';
import { JEW } from './ephesians-2.js';

export const BEATS = [
  { at: '话说到一半', set: 'pause', dur: 7, p: {} },
  { at: '托付给我', set: 'trust', dur: 7.5, p: {} },
  { at: '他用启示让我知道', set: 'curtain', dur: 7.5, p: {} },
  { at: '在以前的世代没有让世人知道', set: 'buried', dur: 8, p: {} },
  { at: '同作继承人', set: 'boat', dur: 7.5, p: {} },
  { at: '追寻不尽的丰富', set: 'deep', dur: 8, p: {} },
  { at: '让所有的人看清', set: 'part', dur: 7.5, p: {} },
  { at: '各种各样的智慧', set: 'many', dur: 8, p: {} },
  { at: '满有把握地进到', set: 'doors', dur: 8, p: {} },
  { at: '受的患难而灰心', set: 'cheer', dur: 8, p: {} },
  { at: '我向父屈膝', set: 'kneel', dur: 7, p: {} },
  { at: '每一个家族', set: 'names', dur: 8, p: {} },
  { at: '里面的人大有力量', set: 'inner', dur: 7.5, p: {} },
  { at: '扎了根', set: 'root', dur: 8, p: {} },
  { at: '阔、长、高、深', set: 'span', dur: 8, p: {} },
  { at: '被充满', set: 'tide', dur: 8, p: {} },
  { at: '超过我们所求所想', set: 'more', dur: 8, p: {} },
  { at: '直到世世代代', set: 'pass', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const SPARKS = scatter(90, L, R, -110, 190, 53, 24), VALLEY = scatter(15, 30, 370, 220, 256, 35, 24), STORM = scatter(60, L, R, -60, 230, 81, 20);

const sets = (K0) => {
  const K = ephProps(K0), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, water, ship, haze, ground, scene, fade, poly, box, lamp, table, glory, rays, chain, wallRing, cell, door, papyrus, letter, inkpot, flow, bank, tileHouse, turn, lit, me, step } = K;
  /** 一条两边淡出去的光带 */
  const beam = (x, y, w, h, a) => { const q = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); q.addColorStop(0, 'rgba(255,222,150,0)'); q.addColorStop(0.5, `rgba(255,224,156,${a})`); q.addColorStop(1, 'rgba(255,222,150,0)'); g.fillStyle = q; g.fillRect(x - w / 2, y, w, h); };
  return {
    pause({ s, now, half }) {
      const H = 226, w = cl((s - 0.3) / 3.4) * 0.3, done = ramp(s, 3.8, 4.8); cell(H, { half, slit: [336, 60] }); wallRing(40, 132); table(214, 204, 190, 40); // 写到一半，笔停下来搁在桌上，他退到一边
      papyrus(214, 150, 176, 82, { write: w, pen: 1 - done }); inkpot(290, 202, 0.95); fade(done, () => { seg(206, 201, 250, 195, CLAY, 1, 3.4); path([[206, 201], [198, 203], [205, 198]]); ink(FAIR, 1, 2); }); lamp(150, 202, 0.9, now); const x = lerp(118, 82, done); chain(40, 144, x - 8, 212, 13); me(x, 212, 9.5, now); haze(x, 180, 90, 0.4 * done, PAUL);
    },
    trust({ s, now }) {
      sky(1); hills(178, 210, R, 0.7); g.fillStyle = '#111a33'; g.fillRect(230, 176, R, 30); const k = ramp(s, 0.4, 3.2), v = ramp(s, 3.2, 6.4); // 上面交给他一盏灯；海那边的村子还黑着，灯光照过去
      [[256, 188, 34, 24], [294, 184, 32, 22], [330, 189, 36, 26], [370, 185, 34, 24], [440, 188, 38, 26], [500, 186, 36, 24]].forEach(([x, y, w, h], n) => tileHouse(x, y, w, h, ramp(s, 3.8 + n * 0.4, 5 + n * 0.4))); water(2, 7, 0.05, 180); [[268, 197], [300, 194], [334, 198], [364, 195]].forEach(([x, y], n) => turn(x, y, 4.4, ramp(s, 4.2 + n * 0.4, 5.6 + n * 0.4)));
      poly([[L, 340], [L, 206], [100, 206], [148, 216], [164, 236], [176, 340]], '#18233f', PALE, 0.9, 1.4); haze(102, 40, 160, 0.8 * (1 - 0.4 * v)); flow((t) => [102 + Math.sin(t * 7) * 5, lerp(-60, 170, t)], now, { k: ramp(s, 0, 2), n: 12, sp: 0.3 }); me(44, 214, 10, now); box(82, 196, 42, 14, '#33416b', LAMP, 1, 1.3); lamp(106, lerp(40, 196, k), 1.3, now, 1); flow((t) => [lerp(96, 270, t), lerp(180, 180, t) - Math.sin(Math.PI * t) * 30], now, { k: v, n: 12, sp: 0.2, r: 2.2 });
    },
    curtain({ s, now }) {
      const H = 232, k = ramp(s, 1, 5); scene(H, 0.7, 0.4); haze(200, 140, 210, 0.9 * k); box(96, 62, 208, H - 62, '#0d1328', PALE, 0.6, 1); g.fillStyle = `rgba(240,192,110,${0.75 * k})`; g.fillRect(97, 63, 206, H - 63); haze(200, 140, 110, k); if (k > 0.05) { rays(200, 136, 26, 60, now, k); glory(200, 136, 16, now, k); } // 厚厚的帘子往两边拉开，后面一直有光
      for (const x of [88, 312]) box(x - 6, 50, 12, H - 48, '#4a3428', CLAY, 1, 1.4); seg(76, 58, 324, 58, CLAY, 1, 5); for (const e of [-1, 1]) { const W = lerp(104, 26, k), x0 = 200 + e * 104, P = [], Q = 7; g.beginPath(); g.moveTo(x0, 60); for (let n = 0; n <= Q; n++) { const x = x0 - (e * W * n) / Q; g.lineTo(x, 62 + (n % 2) * 3); P.push(x); } for (let n = Q; n >= 0; n--) g.lineTo(P[n], H - 4 + (n % 2) * 4); g.closePath(); fill('#4a2f52'); ink('214,168,214', 1, 1.5); for (let n = 1; n < Q; n++) seg(P[n], 64, P[n] + Math.sin(now + n) * 1.5, H - 4, '214,168,214', 0.5, 1.2); for (let n = 0; n <= Q; n += 2) ring(P[n], 59, 4, FAIR, 0.9, 1.2); }
      me(94, 252, 9, now); [[150, 254], [250, 254], [286, 248]].forEach(([x, y]) => turn(x, y, 6, k));
    },
    buried({ s, now }) {
      const H = 132, k = ramp(s, 4.4, 7.2), t0 = Math.min(s, 4.4) / 4.4, up = lerp(176, 84, k); sky(1 - 0.3 * k); moon(330, 30, 0.8 * (1 - k), 0); hills(H, L, R, 0.7); g.fillStyle = '#1a2038'; g.fillRect(L, H, R - L, 500); seg(L, H, R, H, PALE, 0.9, 1.6); g.beginPath(); for (let n = 0; n < 120; n++) { const x = L + ((n * 0.618) % 1) * (R - L), y = H + 10 + ((n * n * 0.137) % 1) * 150; g.moveTo(x, y); g.lineTo(x + 5 + (n % 4) * 3, y + (n % 3) - 1); } ink(PALE, 0.4, 1.3); for (const y of [168, 214]) { const P = []; for (let x = L; x <= R; x += 14) P.push([x, y + Math.sin(x * 0.03 + y) * 5]); path(P); ink(PALE, 0.25, 1); }
      // 地底下埋着一只封口的罐子，一代一代人从上面走过去，不知道；后来地开了，光上来
      fade(k, () => poly([[156, H - 1], [244, H - 1], [232, 200], [236, 252], [164, 252], [168, 200]], '#080c1a', PALE, 0.5, 1)); haze(200, lerp(214, 150, k), 60 + 130 * k, 0.4 + 0.6 * k); jar(200, 246, 64, 1); poly([[186, 186], [189, 177], [211, 177], [214, 186]], '#8a5a3c', CLAY, 1 - k, 1.2); if (k > 0) { rays(200, up, 18, 42, now, k); flow((t) => [200, lerp(184, up, t)], now, { n: 6, sp: 0.4 }); glory(200, up, 13, now, k); }
      for (let n = 0; n < 14; n++) { const x = lerp(-330, 30, t0) + n * 34 - (n % 3) * 7, d = x - 200, X = 200 + Math.sign(d) * lerp(Math.abs(d), 46 + Math.abs(d) * 0.75, k); turn(X, H - 8 - step(now + n, s < 4.4), 5, k); }
    },
    boat({ s, now }) {
      const k = ramp(s, 0.6, 6); sky(1); haze(372, 150, 120 + 60 * k, 0.9); light(372, 152, 12, GOLD, 1); rays(372, 152, 18, 34, now, 0.7); water(0, 2, 0.06, 184); // 两种人坐在一条船上，一起划桨，往同一处去
      at(lerp(110, 190, k), 210 + Math.sin(now * 1.2) * 1.6, Math.sin(now * 0.9) * 0.02, () => { g.scale(1.75, 1.75); ship({ sail: 0.05, oars: 1 }); [-34, -21, -8, 6, 19, 32].forEach((x, n) => { const q = ramp(s, 2.6 + n * 0.3, 4 + n * 0.3); light(x, -16 + (n % 2), 3.8, n % 2 ? JEW : LAMP, 1 - q); turn(x, -16 + (n % 2), 4, 1, q); }); }); water(4, 8, 0.06, 186);
    },
    deep({ s, now }) {
      const k = ramp(s, 0.4, 7), Y = 104, bob = Math.sin(now * 1.1) * 1.4; sky(1); { const q = g.createLinearGradient(0, Y, 0, 300); q.addColorStop(0, '#1b2a50'); q.addColorStop(0.45, '#6a5230'); q.addColorStop(1, '#e0ac56'); g.fillStyle = q; g.fillRect(L, Y, R - L, 500); } for (let n = 0; n < 3; n++) { const P = []; for (let x = L; x <= R; x += 8) P.push([x, Y + n * 5 + Math.sin(x * 0.05 + now + n) * 2.2]); path(P); ink(PALE, 0.8 - n * 0.22, 1.2); }
      // 一条小船，一根坠着石头的绳子一直往下放，底下全是金光，总也到不了底
      for (let n = 0; n < 60; n++) { const x = L + ((n * 0.618) % 1) * (R - L), y = 150 + ((n * n * 0.173) % 1) * 150, a = 0.4 + 0.5 * Math.abs(Math.sin(now * 0.9 + n)); ell(x, y, 1.8, 1.8); fill(`rgba(255,236,180,${a * cl((y - 130) / 70)})`); }
      at(172, Y - 1 + bob, 0, () => { g.beginPath(); g.moveTo(-52, -14); g.quadraticCurveTo(-40, 9, -20, 9); g.lineTo(24, 9); g.quadraticCurveTo(44, 8, 54, -16); g.quadraticCurveTo(20, -4, 0, -4); g.quadraticCurveTo(-26, -4, -52, -14); g.closePath(); fill('#3a2a28'); ink(CLAY, 1, 1.6); path([[-44, -5], [0, 2], [46, -6]]); ink(CLAY, 0.5, 1); }); me(158, Y - 14 + bob, 4.4, now);
      const y = lerp(Y + 4, 250, k), P = []; for (let n = 0; n <= 20; n++) P.push([228 + Math.sin(n * 0.35 + now * 0.6) * 2.4 * (n / 20), lerp(Y - 15, y, n / 20)]); path(P); ink(FAIR, 1, 1.6); for (let n = 2; n < 20; n += 3) seg(P[n][0] - 3, P[n][1], P[n][0] + 3, P[n][1], FAIR, 1, 1.8); const bx = P.at(-1)[0]; poly([[bx - 6, y], [bx + 5, y - 1], [bx + 11, y + 9], [bx + 6, y + 17], [bx - 8, y + 16], [bx - 11, y + 7]], '#33416b', LAMP, 1, 1.5);
    },
    part({ s, now }) {
      const k = ramp(s, 0.8, 5), H = 206; sky(0.5 + 0.5 * k); haze(200, 40, 230, 0.95 * k); rays(200, 40, 30, 74, now, k); glory(200, 40, 18, now, k); K.clouds(1, 230 * k); hills(H, L, R, 0.9); ground(H, 0.6); // 盖住天的厚云往两边散开，人人都看得见
      [[60, 214, 50, 34], [136, 210, 44, 30], [262, 210, 46, 32], [342, 214, 52, 36], [-60, 212, 50, 34], [460, 212, 50, 34]].forEach(([x, y, w, h]) => tileHouse(x, y, w, h, 0.2 + 0.8 * k)); VALLEY.forEach(([x, y], n) => turn(x, y + 4, 5.2, ramp(s, 2.6 + (n % 5) * 0.3, 4.4 + (n % 5) * 0.3)));
    },
    many({ s, now }) {
      const H = 236, k = ramp(s, 0.6, 5.4), C = ['250,196,110', '236,140,120', '206,150,230', '140,180,250', '130,214,190', '200,220,130', '255,236,190']; scene(H, 0.7, 0.5); for (let n = 0; n < 12; n++) haze(-170 + n * 68, 34, 80, 0.5, n % 2 ? RED : PURPLE); bank(20, 26, now, { c: PURPLE, f: '#1e1836' }); bank(-6, 26, now, { c: RED, f: '#22142a', ph: 2 });
      // 一屋子人的光，变成一幅许多颜色的花布，越织越高、越织越宽，照到高处那些掌权的
      const P = (u, t) => [200 + (u - 0.5) * lerp(130, 270, ease(t)) + Math.sin(t * 5 + now * 0.5 + u * 1.4) * 8 * t, lerp(186, 40, t) + Math.sin(u * 9 + now * 0.6) * 3], N = 21; for (let n = 0; n < N; n++) { const A = [], B = []; for (let m = 0; m <= 24; m++) { const t = (m / 24) * k; A.push(P(n / N, t)); B.push(P((n + 1) / N, t)); } path([...A, ...B.reverse()]); g.closePath(); g.globalAlpha = 0.82; fill(`rgb(${C[(n * 3) % 7]})`); g.globalAlpha = 1; } for (let m = 1; m < 15 * k; m++) for (let n = 0; n < 11; n++) { const [x, y] = P((n + 0.5 + (m % 2 ? 0 : 0.5)) / 11.5, m / 15), z = 3 + (m / 15) * 2.4; path([[x, y - z], [x + z, y], [x, y + z], [x - z, y]]); g.closePath(); fill(m % 2 ? 'rgba(60,34,70,0.85)' : 'rgba(255,246,220,0.95)'); } haze(200, lerp(186, 34, k), 130, 0.6 * k); tileHouse(200, H, 150, 72, 1); haze(200, 180, 70, 0.6); lit([[90, 250], [112, 242], [140, 254], [170, 248], [228, 250], [262, 254], [290, 243], [314, 251]], 6, 1);
    },
    doors({ s, now }) {
      const Y0 = 172; g.fillStyle = '#131b35'; g.fillRect(L, -400, R - L, 1200); g.fillStyle = '#0e1529'; g.fillRect(L, 238, R - L, 400); // 一道门里面还有一道门，一道道都开着，一点光一直走到最里面
      const D = [[214, 210, 238], [130, 146, 206], [76, 98, 184]], F = ['#1b2646', '#202d52', '#26355f']; let X0 = L, X1 = R, T = -400; D.forEach(([w, h, y], n) => { const k = ramp(s, 0.2 + n * 1.7, 1.9 + n * 1.7), x0 = 200 - w / 2, t = 13 - n * 3; box(X0, T, X1 - X0, y - T, F[n]); g.beginPath(); for (let r = 0; r < 12; r++) { const v = y - r * (26 - n * 6); if (v < T) break; g.moveTo(X0, v); g.lineTo(x0 - t, v); g.moveTo(x0 + w + t, v); g.lineTo(X1, v); } ink(PALE, 0.2, 1); box(x0 - t, y - h - t, w + t * 2, h + t, '#33416b', LAMP, 1, 1.4); const next = D[n + 1]?.[2] ?? Y0; box(x0, y - h, w, h, '#0e1529', LAMP, 1, 1.2);
        g.save(); g.beginPath(); g.rect(x0, y - h, w, h); g.clip(); if (n === 2) { g.fillStyle = '#e2b364'; g.fillRect(x0, y - h, w, h); haze(200, 140, 90, 1); glory(200, 132, 7, now); } else { g.beginPath(); for (let m = -5; m < 6; m++) { g.moveTo(200 + m * 16, next); g.lineTo(200 + m * 34, y); } ink(PALE, 0.3, 0.9); } X0 = x0; X1 = x0 + w; T = y - h; if (n < 2) { const [a, b, c] = D[n + 1]; box(x0, T, w, c - T, F[n + 1]); if (k < 1) box(200 - a / 2, c - b, a, b, '#0a0f20', LAMP, 0.8, 1); } g.restore();
        D[n].k = k; }); D.slice().reverse().forEach(([w, h, y], m) => { const n = 2 - m, k = D[n].k; if (n > 0 && D[n - 1].k < 0.5) return; for (const e of [-1, 1]) { const a = 200 + (e * w) / 2, q = lerp(w / 2, w * 0.1, k), b = a - e * q, d = 9 * k; poly([[a, y - h], [b, y - h + d], [b, y + d * 0.5], [a, y]], '#5a3d26', CLAY, 1, 1.5); for (const v of [0.2, 0.5, 0.8]) seg(a, y - h + h * v, b, y - h + h * v + d * (1 - v), CLAY, 0.6, 1.1); } });
      const k = ramp(s, 1.4, 7.4), y = lerp(264, 178, k); haze(200, y, 50, 0.8); turn(200, y - step(now, k < 1), lerp(9, 5, k), k);
    },
    cheer({ s, now }) {
      const H = 230, k = ramp(s, 1.4, 4.4); scene(H, 0.8, 0.5); box(10, 92, 118, H - 90, '#151e39', PALE, 1, 1.8); box(2, 83, 134, 10, '#2a3966', PALE, 1, 1.3); g.beginPath(); for (let r = 1; r < 6; r++) { g.moveTo(10, 92 + r * 23); g.lineTo(128, 92 + r * 23); } ink(PALE, 0.18, 0.9); wallRing(34, 140); chain(34, 152, 66, 212, 10); me(74, 206, 10, now); door(118, H, 22, 66, { glow: 0.6 }); K.house(290, 212, 100, 62, ramp(s, 4, 6)); K.house(470, H, 90, 60, 0.4);
      // 外面的人为他暗了下去；他的信送出来，他们一个个又亮了
      [[182, 236], [208, 250], [236, 238], [264, 250], [292, 238], [320, 250], [348, 238], [374, 249]].forEach(([X, y], n) => { const q = ramp(s, 3.8 + n * 0.3, 5 + n * 0.3); light(X, y + 7 * (1 - q), 5.4, LAMP, 0.36 * (1 - q)); turn(X, y, 6.4, 1, q); }); const x = lerp(144, 216, k); if (s > 1.2) { haze(x, 178, 50, 0.8); letter(x, 178 - Math.sin(Math.PI * k) * 18, 46, -0.1, 1.2); }
    },
    kneel({ s, now, half }) {
      const H = 226, k = ramp(s, 0.6, 3), j = ramp(s, 2.6, 5.6); cell(H, { half, slit: [200, 56], dawn: j }); wallRing(56, 134); door(344, H, 54, 120); // 他低到地上的席子上，窗里的光落到他身上
      poly([[138, 242], [262, 242], [276, 260], [124, 260]], '#6a5238', CLAY, 1, 1.3); for (let n = 1; n < 11; n++) seg(138 + n * 11.3, 242, 124 + n * 13.8, 260, CLAY, 0.5, 1); for (const y of [248, 254]) seg(133, y, 267, y, CLAY, 0.4, 1); beam(200, 80, 90, 170, 0.32 * j); haze(200, 236, 90, 0.7 * j); const y = lerp(190, 240, k); chain(56, 146, 192, y - 2, lerp(26, 14, k)); me(200, y, 10, now);
    },
    names({ s, now }) {
      const H = 184; sky(1); hills(H, L, R, 0.7); ground(H, 0.5); haze(200, 104, 130, 0.9); rays(200, 104, 22, 40, now, 0.8); glory(200, 104, 14, now); // 天上一群一群的星，地上一家一家的灯，都从这同一个光点着
      [[40, 30], [120, 2], [280, 2], [360, 30], [-70, 10], [470, 10]].forEach(([x, y], n) => { const q = ramp(s, 0.6 + n * 0.45, 2 + n * 0.45); for (let m = 0; m < 7; m++) { const a = m * 2.4 + n, r = 5 + m * 3.4; light(x + Math.cos(a) * r, y + 14 + Math.sin(a) * r * 0.7, 2.8, m % 3 ? '255,240,210' : LAMP, 0.2 + 0.8 * q); } flow((t) => [lerp(200, x, t), lerp(104, y + 14, t)], now, { k: q, n: 6, sp: 0.35, r: 1.7 }); }); [[36, 212], [118, 232], [282, 232], [364, 212], [200, 214], [-60, 226], [460, 226]].forEach(([x, y], n) => { const q = ramp(s, 2.6 + n * 0.45, 4 + n * 0.45); K.house(x, y, 44, 30, q); lit([[x - 22, y + 12], [x - 6, y + 16], [x + 10, y + 12], [x + 24, y + 16]], 4.2, q); flow((t) => [lerp(200, x, t), lerp(104, y - 26, t)], now, { k: q, n: 6, sp: 0.35, r: 1.7 }); });
    },
    inner({ s, now }) {
      const H = 230, k = ramp(s, 1.4, 5.6), z = lerp(1, 1.45, k); sky(0.4); hills(H, L, R, 0.6); ground(H, 0.6); // 外面风沙很大，屋里那盏灯反而越来越旺
      STORM.forEach(([x, y], n) => { const X = ((((x - L + now * (180 + (n % 5) * 40)) % (R - L)) + (R - L)) % (R - L)) + L; seg(X, y, X + 20 + (n % 4) * 9, y + 4, PALE, 0.5, 1.2); }); box(104, 92, 192, H - 90, '#1b1c30', CLAY, 1, 2.6); box(94, 82, 212, 12, '#33416b', PALE, 1, 1.5); haze(200, 160, 60 + 100 * k, 0.4 + 0.55 * k, '250,190,100'); table(200, 206, 90, 24); lamp(200 + 14 * z, 203, z, now, lerp(0.35, 1.7, k)); lit([[130, 220], [152, 224], [252, 224], [274, 219]], 6, k); for (const x of [36, 366]) at(x, H + 4, 0.18 + Math.sin(now * 3 + x) * 0.05, () => K.palm(0, 0, 66, 0.8));
    },
    root({ s, now }) {
      const H = 140, k = ramp(s, 0.4, 6); sky(1); haze(200, 70, 170, 0.5 * k); hills(H, L, R, 0.7); { const q = g.createLinearGradient(0, H, 0, 300); q.addColorStop(0, '#1a2038'); q.addColorStop(1, '#5a4426'); g.fillStyle = q; g.fillRect(L, H, R - L, 500); } seg(L, H, R, H, PALE, 0.9, 1.6); haze(200, 262, 230, 0.75 * k); // 树的根一条条往下扎，扎进金光里；上面的枝叶就长开
      g.beginPath(); for (let n = 0; n < 70; n++) { const x = L + ((n * 0.618) % 1) * (R - L), y = H + 12 + ((n * n * 0.137) % 1) * 130; g.moveTo(x, y); g.lineTo(x + 6, y + (n % 3) - 1); } ink(PALE, 0.25, 1);
      const rt = (x0, y0, a, len, w, d, t) => { if (t <= 0 || d < 0) return; const l = len * Math.min(1, t), P = []; for (let m = 0; m <= 10; m++) { const u = (m / 10) * l; P.push([x0 + Math.cos(a) * u + Math.sin(u * 0.08 + a * 5) * 3 * (m / 10), y0 + Math.sin(a) * u]); } path(P); ink(t > 0.8 ? '244,200,120' : CLAY, 1, w); if (t > 0.6) for (const e of [-0.45, 0.4]) rt(...P.at(-1), a + e, len * 0.66, w * 0.6, d - 1, (t - 0.6) * 2); }; for (const [a, l] of [[0.35, 46], [0.8, 48], [1.25, 50], [1.65, 52], [2.05, 50], [2.45, 48], [2.85, 46]]) rt(200, H, a, l, 5, 2, k * 1.7);
      const h = lerp(26, 78, k); g.beginPath(); g.moveTo(190, H + 3); g.quadraticCurveTo(197, H - h * 0.5, 196, H - h); g.lineTo(204, H - h); g.quadraticCurveTo(203, H - h * 0.5, 210, H + 3); g.closePath(); fill('#5a4030'); ink(CLAY, 1, 1.4); for (let n = 0; n < 90; n++) { const a = n * 2.39996, q = Math.sqrt((n + 0.5) / 90) * lerp(12, 62, k); K.leaf(200 + Math.cos(a) * q * 1.25, H - h - 6 + Math.sin(a) * q * 0.62, a + Math.sin(now + n) * 0.08, lerp(0.5, 0.9, k), LEAF, 0.9); } lit([[96, H - 8], [120, H - 7], [286, H - 8], [312, H - 7]], 5, k);
    },
    span({ s, now }) {
      const T = 112, H = 176, a = ramp(s, 0.3, 1.8), b = ramp(s, 1.8, 3.3), c = ramp(s, 3.3, 4.8), d = ramp(s, 4.8, 6.4); sky(1); hills(T, L, R, 0.9); ground(T, 0.4); { const l = [[126, H], [134, 192], [122, 206], [138, 222], [128, 240], [142, 258], [136, 290], [140, 340]], q = l.map(([x, y], n) => [400 - x + (n % 3) * 5, y]); poly([...l, ...q.slice().reverse()], '#060914', PALE, 0.9, 1.4); g.beginPath(); for (let n = 1; n < 6; n++) { const [x, y] = l[n], [u] = q[n]; g.moveTo(x, y); g.lineTo(x - 60 - n * 13, y + 4); g.moveTo(u, y); g.lineTo(u + 60 + n * 11, y + 5); } ink(PALE, 0.35, 1); } // 站在深谷的石桥上：光往两边铺到天边，远近的房子都亮了，往上通天，往下照进谷底
      for (const [x, d] of [[84, 0.1], [316, 0.1], [36, 0.5], [364, 0.5]]) { tileHouse(x, H, 40, 28, step(b, d)); }
      if (c > 0) { const y = lerp(H, -130, c); for (let n = 0; n < 24; n++) { const u = (now * 0.05 + n / 24) % 1, v = lerp(H - 24, -120, u); if (v > y) { ell(200 + Math.sin(n * 2.4) * 26 * (1 - u * 0.5), v, 2.1, 2.1); fill(`rgba(255,226,158,${0.95 * Math.min(1, u * 8)})`); } } } if (d > 0) { haze(200, 244, 90, 0.7 * d); for (let n = 0; n < 16; n++) { const u = (now * 0.06 + n / 16) % 1; if (u < d) { ell(200 + Math.sin(n * 2.4) * 34, lerp(H + 18, 296, u), 2.1, 2.1); fill('rgba(255,226,158,0.95)'); } } } haze(200, H - 20, 60 + 150 * d, 0.5 + 0.4 * d); const W = 460 * a; g.beginPath(); g.rect(200 - W, H - 4, W * 2, 6); fill('rgba(255,222,150,0.95)'); for (const e of [-1, 1]) haze(200 + e * W * 0.4, H, 70 * a, 0.5 * a);
      poly([[118, H], [282, H], [268, H + 13], [132, H + 13]], '#33416b', LAMP, 1, 1.4); for (let n = 0; n < 8; n++) seg(142 + n * 17, H, 144 + n * 16, H + 13, LAMP, 0.6, 1); lit([[152, H - 9], [176, H - 13], [200, H - 9], [224, H - 13], [248, H - 9]], 6, ramp(s, 4, 6));
    },
    tide({ s, now }) {
      const k = ramp(s, 0.6, 7), Y = lerp(262, 116, k); sky(0.9); haze(200, Y, 240, 0.7 * k); hills(196, L, R, 0.7); ground(196, 0.4); // 一只空罐子立在岸边，金色的潮水涨上来，灌满它，又高过了它
      K.openJar(200, 240, 92, cl((210 - Y) / 60), now, 0); jar(96, 236, 44, 0.9); jar(310, 238, 50, 0.9); const wave = (n) => { const P = []; for (let x = L; x <= R; x += 7) P.push([x, Y + n * 7 + Math.sin(x * 0.034 + now * 1.1 + n * 1.3) * 7 + Math.sin(x * 0.081 - now * 1.4 + n) * 2]); return P; }; path(wave(0)); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); { const q = g.createLinearGradient(0, Y, 0, Y + 150); q.addColorStop(0, 'rgba(244,198,110,0.42)'); q.addColorStop(1, 'rgba(214,160,76,0.72)'); g.fillStyle = q; g.fill(); } for (let n = 0; n < 5; n++) { path(wave(n * 3.4)); ink('255,240,200', 0.95 - n * 0.17, n ? 1.2 : 2.4); } lit([[60, 0], [136, 3], [262, 1], [346, 4]].map(([x, d]) => [x, Math.min(Y - 4 + d + Math.sin(now + x) * 2, 246)]), 6, k);
    },
    more({ s, now }) {
      const H = 212, u = ramp(s, 0.4, 2.2), k = ramp(s, 2.4, 6.6); sky(0.25 + 0.75 * k); haze(200, 0, 300, 0.75 * k); hills(H, L, R, 0.8); ground(H, 0.5); // 只求了一小点光，满天的光都落下来
      turn(200, 240, 7, k); const y = lerp(230, 24, u); if (s < 3) { light(200, y, 3.4, GOLD, 1 - ramp(s, 2.4, 3)); flow((t) => [200, lerp(230, y, t)], now, { n: 6, sp: 0.4, r: 1.3 }); } SPARKS.forEach(([x, Y], n) => { const w = 2.4 + Math.hypot(x - 200, Y - 24) / 170, t = (now * 0.1 + n * 0.381) % 1; light(x, Y + t * 16, 2 + (n % 4) * 0.9, n % 3 ? WARM : LAMP, ramp(s, w, w + 1) * 0.95); }); [[70, H + 4, 56, 40], [136, H, 44, 32], [268, H, 46, 32], [336, H + 4, 58, 42], [-60, H, 56, 38], [460, H, 56, 38]].forEach(([x, Y, w, h], n) => tileHouse(x, Y, w, h, ramp(s, 4 + (n % 4) * 0.4, 5.4 + (n % 4) * 0.4))); lit([[92, 240], [124, 250], [268, 250], [304, 240]], 6, ramp(s, 4.4, 6.4));
    },
    pass({ s, now }) {
      sky(1); hills(120, L, R, 0.8); ground(120, 0.4); const f = (t) => [200 + Math.sin(t * 8.4 + 0.6) * lerp(150, 14, ease(t)), lerp(258, 106, t ** 0.62)], k = cl(s / 7) * 1.05, N = 30; haze(200, 90, 170, 0.35 + 0.6 * ramp(s, 5, 7.6)); // 一盏灯点着下一盏，弯弯曲曲一直传到天边
      for (let n = N; n >= 0; n--) { const t = n / N, [x, y] = f(t), z = lerp(1.25, 0.24, t ** 0.7), q = cl((k - t) * 14); if (z > 0.4) lamp(x + 18 * z, y, z * 0.75, now + n, q); else light(x, y - 6 * z, 2.4 + 3 * z, WARM, q); turn(x + (z > 0.4 ? 32 * z : 6), y + 3, 4.6 * z, q); } rays(200, 90, 16, 34, now, ramp(s, 6, 7.6)); light(200, 90, 9, GOLD, ramp(s, 5.6, 7.4));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
