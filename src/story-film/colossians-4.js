// 《歌罗西书》第 4 章的画面：对主人说；求上帝开一扇门；推基古和阿尼西母去送信；身边的人问安；信在两座城之间传着念。
// 光色照第 1 章：保罗 橙，推基古 天蓝，阿尼西母 青绿，以巴弗 淡紫；宁法 淡粉，亚基布 稍大的蓝白，主人 暖白。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { stoneWin, bigHand } from './1corinthians-1.js';
import { CLAY, FAIR, IRON, LEAF, PAUL, scatter } from './philippians-1.js';
import { APP, BRIGHT, EPH, ONE, PHM, TYC, colProps } from './colossians-1.js';

export const BEATS = [
  { at: '要把公正和公平给奴隶', set: 'measure', dur: 8, p: {} },
  { at: '在祷告中警醒', set: 'watch', dur: 8, p: {} },
  { at: '为我们开传道的门', set: 'open', dur: 8, p: {} },
  { at: '该说的把它讲明白', set: 'clear', dur: 8, p: {} },
  { at: '把握时机', set: 'market', dur: 8, p: {} },
  { at: '像用盐调过味', set: 'salt', dur: 8, p: {} },
  { at: '我派他到你们那里去', set: 'sent', dur: 8, p: {} },
  { at: '和他同去的还有', set: 'journey', dur: 8, p: {} },
  { at: '巴拿巴的表弟', set: 'greet', dur: 8, p: {} },
  { at: '他们成了我的安慰', set: 'comfort', dur: 8, p: {} },
  { at: '常在祷告里为你们竭力奋斗', set: 'wrestle', dur: 8, p: {} },
  { at: '我可以为他作证', set: 'valley', dur: 8, p: {} },
  { at: '亲爱的医生', set: 'doctor', dur: 8, p: {} },
  { at: '在她家里的教会', set: 'home', dur: 8, p: {} },
  { at: '在你们那里念过以后', set: 'swap', dur: 8, p: {} },
  { at: '你在主里领受的职事', set: 'finish', dur: 8, p: {} },
  { at: '亲笔问安', set: 'hand', dur: 8, p: {} },
  { at: '与你们同在', set: 'grace', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const MIST = scatter(26, -60, 460, 96, 226, 41, 40);

const sets = (K0) => {
  const K = colProps(K0), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, dawn, wheat, haze, ground, scene, fade, poly, box, bowl, loaf, lamp, table, people, glory, chain, wallRing, cell, door, papyrus, inkpot, road, flow, voyage, tileHouse, arch, room, coins, sack, basket, house, openJar, me, far, step, wall, town, prison, reed, folded, letter, water, feet } = K;
  const lit = (x, y, r, k, c = LAMP) => { light(x, y, r, c, 1 - k); light(x, y, r * 1.08, BRIGHT, k); };
  /** 希拉波立：白色的石灰华台地，一层层水池 */
  const terraces = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); poly([[-136, 10], [-122, -22], [-78, -50], [-22, -66], [70, -68], [112, -40], [128, 10]], '#6d7ba6', PALE, 1, 1.3); for (const [a, b, y1] of [[-10, 96, -58], [-66, 40, -44], [-34, 112, -29], [-118, 22, -20], [-70, 104, -9]]) { poly([[a, y1], [b, y1], [b + 9, y1 + 19], [a - 9, y1 + 19]], '#a9b4d2', '240,244,255', 1, 1.3); for (let x = a + 4; x < b; x += 7) seg(x, y1 + 6, x - 1, y1 + 17, '110,124,160', 0.7, 1); box(a + 2, y1 - 1, b - a - 4, 4.4, '#3f6aa6', '240,244,255', 0.9, 0.8); } });
  return {
    measure({ s, now }) {
      // 量粮食的陶斗，一碗一碗倒得一样平；他自己头上也有光
      const H = 232; scene(H, 0.8, 0.5); wall(-60, H, 520, 128, { f: '#1a2342' }); haze(70, -6, 190, 0.85 * ramp(s, 4.6, 6.8)); sack(38, 240, 1.5); [150, 210, 270, 330].forEach((x, n) => { const t = s - 0.4 - n * 1.25, k = ramp(t, 0.2, 1.2); box(x - 22, 200, 44, 34, '#26335a', PALE, 1, 1.3); bowl(x, 199, 19, '238,196,104', k); if (k > 0.9) { ell(x, 186, 14, 3.4); fill('#d9a045'); ink(BRIGHT, 1, 1); } if (t > 0 && t < 1.25) { at(x - 20, 152, 0.95 * k, () => { box(-15, -13, 28, 26, '#6b4a30', CLAY, 1, 1.6); seg(-15, -6, 13, -6, CLAY, 0.7, 1); seg(-15, 6, 13, 6, CLAY, 0.7, 1); seg(-15, 0, -26, 0, CLAY, 1, 3.4); }); for (let m = 0; m < 9; m++) { const q = (now * 1.6 + m / 9) % 1; ell(x - 8 + q * 7, 146 + q * 38, 1.7, 2.1); fill('rgba(238,196,104,0.95)'); } } lit(x, 248, 8, k, ONE); }); const px = 92; flow((t) => [lerp(76, px, t) + Math.sin(t * 7) * 6, lerp(-46, 196, t)], now, { n: 10, k: ramp(s, 5, 6.6), sp: 0.24, r: 2.2 }); haze(px, 212, 60, 0.5); light(px, 212, 12, PHM, 1);
    },
    watch({ s, now }) {
      // 全城的灯都灭了，只有这一间还亮着，月亮从这边走到那边
      const H = 228, k = cl(s / 7.4), o = ramp(s, 0.2, 2.6); sky(1); hills(H, L, R, 0.8); ground(H); moon(lerp(40, 352, k), 66 - Math.sin(Math.PI * k) * 46, 1, 0); for (const [x, w, h] of [[-150, 62, 46], [-76, 66, 52], [-6, 60, 46], [54, 56, 42], [346, 56, 42], [408, 62, 48], [480, 66, 50], [556, 60, 46]]) house(x, H, w, h, 1 - o); room(200, H, 204, 118, { now, hang: false }); lamp(204, 156, 1.1, now); box(172, 156, 58, 5, '#5a4030', CLAY, 1, 1.1); haze(200, 180, 130, 0.5 * o, '244,176,96'); [[126, 208], [156, 220], [186, 208], [216, 220], [246, 208], [274, 220]].forEach(([x, y], n) => { lit(x, y, 7.6, ramp(s, 1 + n * 0.3, 3 + n * 0.3)); flow((t) => [lerp(x, 200 + (x - 200) * 1.2, t) + Math.sin(t * 8 + n) * 4, lerp(y - 10, -46, t)], now, { n: 6, k: ramp(s, 2.4, 5), sp: 0.17, ph: n * 0.17 }); });
    },
    open({ s, now, half }) {
      const H = 230, k = ramp(s, 1.2, 4.6), q = ramp(s, 3.6, 6.4); cell(H, { half, slit: [40, 58] }); wallRing(24, 134); chain(24, 146, 74, 220, 12); door(236, H, 104, 158, { open: k, glow: 0.35 + 0.65 * k }); haze(236, 170, 170, 0.7 * k); if (k > 0.5) fade((k - 0.5) * 2, () => { g.save(); g.beginPath(); g.rect(207, 74, 80, 155); g.clip(); g.fillStyle = 'rgba(120,84,50,0.6)'; g.fillRect(200, 176, 100, 60); road((t) => [lerp(240, 254, t), lerp(236, 172, t)], (t) => lerp(26, 4, t), { n: 9 }); for (const [x, w] of [[220, 20], [276, 22]]) house(x, 182, w, 18, 1); g.restore(); }); me(84, 214, 11, now); for (let n = 0; n < 3; n++) flow((t) => [lerp(96, 252, t), lerp(208, 176, t) - Math.sin(Math.PI * t) * (10 + n * 14)], now, { n: 8, k: q, sp: 0.3, ph: n * 0.11, r: 2.4 });
    },
    clear({ s, now }) {
      // 雾散了，本来看不清的字，一行一行清楚起来
      const H = 238, k = ramp(s, 0.8, 6.2); scene(H, 0.7, 0.4); haze(212, 128, 210, 0.25 + 0.65 * k); table(212, 206, 250, 34); fade(0.25 + 0.75 * k, () => papyrus(212, 138, 228, 104, { write: 1 })); MIST.forEach(([x, y, t], n) => { const e = x < 212 ? -1 : 1, X = x + e * 260 * k + Math.sin(now * 0.4 + n) * 8, w = 46 + (n % 4) * 12; haze(X, y, w * 1.5, 0.62 * (1 - k * 0.96), '96,112,158'); }); me(58, 214, 10, now); [[120, 252], [168, 256], [256, 256], [304, 252], [350, 246]].forEach(([x, y], n) => { flow((t) => [lerp(68, x, t), lerp(212, y - 8, t) - Math.sin(Math.PI * t) * 14], now, { n: 4, k: ramp(s, 3, 6), sp: 0.3, ph: n * 0.2 }); lit(x, y, 7, ramp(s, 4 + n * 0.4, 5.6 + n * 0.4)); });
    },
    market({ s, now }) {
      // 太阳快落山，集市要收摊了；他赶在这之前把东西买下来
      const H = 226, k = cl(s / 7.4), b = ramp(s, 2, 4); sky(0.6 + 0.4 * k); dawn(0.8 * (1 - k)); haze(330, lerp(90, 216, k), 130, 0.9 * (1 - k * 0.7)); if (k < 0.98) light(330, lerp(90, 246, k), 15, GOLD, 1); hills(H, L, R, 1); ground(H); for (const [x, c, m] of [[92, '#7a4c52', 0], [236, '#4e5f86', 1]]) { for (const e of [-54, 54]) seg(x + e, 138, x + e, H + 6, CLAY, 1, 3.4); poly([[x - 62, 142], [x - 48, 118], [x + 48, 118], [x + 62, 142]], c, FAIR, 1, 1.5); for (let n = 1; n < 7; n++) seg(lerp(x - 48, x + 48, n / 7), 118, lerp(x - 62, x + 62, n / 7), 142, FAIR, 0.45, 1); box(x - 50, 196, 100, 34, '#5a4030', CLAY, 1, 1.5); if (!m) { for (let n = 0; n < 4; n++) loaf(x - 32 + n * 21, 195, 1.15); } else { for (let n = 0; n < 3; n++) if (n < 2 || b < 0.02) jar(x - 30 + n * 28, 195, 32, 1); } light(x + (m ? 40 : -44), 178, 7, LAMP, 1); }
      const x = lerp(400, 306, ramp(s, 0, 1.8)) + 60 * ramp(s, 4.6, 7); if (b > 0) { const cx = lerp(x - 14, 250, b), cy = lerp(228, 192, b) - Math.sin(Math.PI * b) * 26; if (b < 1) { ell(cx, cy, 6, 3); fill('#d9a045'); ink(BRIGHT, 1, 1); } else coins(258, 193, 3); jar(lerp(262, x + 22, b), lerp(195, 246, b) - Math.sin(Math.PI * b) * 24, 32, 1); } haze(x, 230, 50, 0.7); light(x, 230 - step(now, s < 1.8 || (s > 4.6 && s < 7)), 9.5, BRIGHT, 1); [[36, 250], [80, 258], [148, 252], [-30, 250]].forEach(([a, c]) => light(a, c, 6.6, LAMP, 0.85)); far(now, 0.4);
    },
    salt({ s, now }) {
      const H = 240, k = ramp(s, 0.4, 3.6), q = ramp(s, 3.4, 6); scene(H, 0.7, 0.4); haze(200, 150, 200, 0.4 + 0.4 * q, '250,200,130'); table(200, 200, 320, 40); bowl(190, 198, 52, '196,120,70', 1); for (const [a, b, c] of [[-26, -3, '#d9a045'], [-6, 3, '#7c9a5c'], [14, -2, '#d9a045'], [28, 3, '#b8644a']]) { ell(190 + a, 161 + b, 6, 3); fill(c); ink(FAIR, 0.8, 0.9); } smoke2(190, 150, now); at(282, 198, 0, () => { box(-22, -24, 44, 24, '#5b4334', CLAY, 1, 1.4); ell(0, -24, 22, 6); fill('#eef2fb'); ink(CLAY, 1, 1.3); poly([[-14, -26], [-4, -34], [6, -31], [14, -26]], '#eef2fb', LAMP, 1, 1); }); // 盐从盐罐里撒出来，落进汤里；话也这样，一句句到每个人那里
      if (k > 0) for (let n = 0; n < 34; n++) { const t = (now * 0.6 + n / 34) % 1; if (t > k * 1.4) continue; const x = lerp(276, 150 + ((n * 37) % 80), t), y = lerp(166, 160, t) - Math.sin(Math.PI * t) * 62; box(x, y, 2.6, 2.6, '#ffffff'); } loaf(94, 197, 1.7); [[52, 238], [98, 250], [148, 240], [252, 240], [302, 250], [348, 238]].forEach(([x, y], n) => { flow((t) => [lerp(190, x, t), lerp(166, y - 8, t) - Math.sin(Math.PI * t) * 18], now, { n: 4, k: q, sp: 0.35, ph: n * 0.18, r: 2.2 }); lit(x, y, 7.4, ramp(s, 4.4 + n * 0.3, 5.8 + n * 0.3)); }); far(now);
      function smoke2(x, y, t0) { for (let n = 0; n < 3; n++) { g.beginPath(); for (let m = 0; m <= 12; m++) g.lineTo(x - 20 + n * 20 + Math.sin(m * 0.7 + t0 * 1.6 + n) * 5, y - m * 4); ink(FAIR, 0.4, 1.6); } }
    },
    sent({ s, now, half }) {
      const H = 226, k = ramp(s, 0.8, 2.8), w = ramp(s, 3.4, 7), x = lerp(188, 330, w); cell(H, { half, slit: [44, 60] }); wallRing(26, 130); chain(26, 142, 80, 212, 12); table(130, 206, 66, 24); inkpot(148, 204, 0.85); door(330, H, 64, 124, { open: ramp(s, 2.8, 4.4), glow: 0.4 + 0.6 * ramp(s, 2.8, 4.4) }); me(92, 206, 11, now); haze(x, 212, 54, 0.7, TYC); light(x, 212 - step(now, w > 0 && w < 1), 10, TYC, 1); const X = lerp(120, x + 4, k), Y = lerp(198, 234, k) - Math.sin(Math.PI * k) * 24; haze(X, Y, 34, 0.7); letter(X, Y, 42, -0.08, 1.15); flow((t) => [lerp(102, x - 10, t), lerp(200, 206, t) - Math.sin(Math.PI * t) * 26], now, { n: 6, k: ramp(s, 1.6, 3), a: 1 - w, sp: 0.4, c: '255,200,150', r: 2.2 });
    },
    journey({ s, now }) {
      // 先坐船，再走大路，两个人一起往东，去那座山脚的小城
      const k = cl(s / 7.6), H = 178; sky(1); hills(H, 130, R, 0.9); water(1, 6, 0.05, 182); town(334, 196, 0.72, 0.2 + 0.8 * ramp(k, 0.6, 1)); poly([[R, 700], [R, 190], [260, 192], [204, 206], [176, 226], [186, 252], [150, 290], [150, 700]], '#1d2a4c', LAMP, 0.95, 1.6); const f = (t) => [lerp(196, 330, t) + Math.sin(t * 5) * 12, lerp(236, 204, t)]; road(f, (t) => lerp(11, 5, t), { n: 14 }); const v = ramp(k, 0, 0.45), l = ramp(k, 0.5, 0.98), sx = lerp(20, 128, v); voyage(sx, 228, 0.92, now, 1); [[TYC, 0], [ONE, 1]].forEach(([c, n]) => { const [rx, ry] = f(cl(l - n * 0.09)), on = l > 0.02, x = on ? rx : sx - 12 + n * 24, y = on ? ry - 8 - step(now + n, k < 1) : 211 + Math.sin(now * 1.1) * 1.6; haze(x, y, 38, 0.6, c); light(x, y, on ? 8 : 6.6, c, 1); });
    },
    greet({ s, now }) {
      // 左边是和他同锁着的那一位；右边是马可走来，那家的门开着
      const H = 230, k = ramp(s, 0.6, 6), q = ramp(s, 3.6, 6); scene(H, 1, 0.7); prison(-14, H, 148, 142, now); { haze(60, 208, 50, 0.6, '255,214,150'); box(36, 192, 48, 26, '#0a1020', CLAY, 1, 1.4); light(60, 205, 6.4, '255,214,150', 1); stoneWin(K, 60, 205, 48, 26); } tileHouse(318, H, 132, 92, lerp(0.35, 1, q)); haze(300, 206, 110, 0.7 * q); road((t) => [lerp(L, R, t), 246], () => 12, { n: 46 }); const x = lerp(150, 262, k); feet(150, x - 12, 246, 1, 0.6, '188,226,250'); haze(x, 238, 46, 0.6, '168,214,250'); light(x, 238 - step(now, k < 1), 9.4, '168,214,250', 1); [[302, 238], [326, 250], [350, 236]].forEach(([a, b], n) => lit(lerp(302, a - 12 * q, q), lerp(218, b, q), 7.4, q));
    },
    comfort({ s, now, half }) {
      const H = 226; cell(H, { half, slit: [50, 58] }); wallRing(76, 128); chain(76, 140, 186, 204, 26); const k = ramp(s, 3.4, 6.6); haze(200, 196, 60 + 130 * k, 0.4 + 0.5 * k, '255,190,110'); me(200, 200, 11, now); [['255,214,150', 132, 230, 40], ['168,214,250', 200, 246, 200], ['226,206,250', 268, 230, 360]].forEach(([c, x, y, x0], n) => { const q = ramp(s, 0.2 + n * 0.8, 2.4 + n * 0.8), X = lerp(x0, x, q), Y = lerp(262, y, q); haze(X, Y, 40, 0.6, c); light(X, Y - step(now + n, q < 1), 9, c, q > 0 ? 1 : 0); flow((t) => [lerp(X, 200, t), lerp(Y - 8, 206, t)], now, { n: 4, k, sp: 0.4, ph: n * 0.3, r: 2.2 }); }); lamp(306, 150, 1.05, now, 1); box(276, 150, 56, 5, '#5a4030', CLAY, 1, 1.1); door(362, H, 52, 118);
    },
    wrestle({ s, now }) {
      // 夜里他一个人祷告，像拉着一根粗绳，把那座城稳稳拉住；风在吹
      const H = 226, k = ramp(s, 0.4, 5), w = 1 - ramp(s, 4.6, 7); scene(H, 0.7, 0.7); haze(90, 0, 160, 0.8 * k); K.gust(0.9 * w, now, 60, 200); at(296, 224, 0.045 * w * Math.sin(now * 3), () => town(0, 0, 0.98, 0.3 + 0.7 * k)); const P = []; for (let n = 0; n <= 22; n++) { const t = n / 22; P.push([lerp(88, 214, t), lerp(214, 222, t) + Math.sin(Math.PI * t) * 12 * (1 - k)]); } path(P); ink('92,64,44', 1, 6.5); path(P); ink(CLAY, 1, 3); box(208, 210, 12, 22, '#5a4030', CLAY, 1, 1.4); haze(78, 210, 60 + 10 * Math.sin(now * 4), 0.8, EPH); light(78 - 3 * Math.abs(Math.sin(now * 3)) * w, 212, 11, EPH, 1); flow((t) => [lerp(90, 80, t) + Math.sin(t * 8) * 8, lerp(-46, 194, t)], now, { n: 12, k, sp: 0.26, r: 2.4 }); [[250, 250], [286, 256], [322, 250], [356, 256]].forEach(([x, y]) => lit(x, y, 7, ramp(s, 5, 7))); far(now);
    },
    valley({ s, now }) {
      // 河谷里的三座城，他在三座城之间来回跑
      const k = cl(s / 7.6); sky(1); hills(120, L, R, 1); ground(120, 0.4); const A = [66, 236], B = [150, 160], C = [328, 196]; { const P = [], Q = []; for (let x = L; x <= R; x += 10) { const y = 186 + Math.sin(x * 0.016 + 1) * 16 + (x - 200) * 0.05; P.push([x, y]); Q.push([x, y + 11]); } path([...P, ...Q.slice().reverse()]); g.closePath(); fill('#22386a'); path(P); ink(PALE, 0.9, 1.2); path(Q); ink(PALE, 0.9, 1.2); } const go = (p, q) => (t) => [lerp(p[0], q[0], t) + Math.sin(t * Math.PI) * 14, lerp(p[1], q[1], t)], legs = [go([70, 246], [156, 170]), go([156, 170], [306, 206]), go([306, 206], [70, 246])]; legs.forEach((f) => road(f, () => 4.5, { n: 14 })); town(A[0], A[1], 0.62, ramp(s, 0, 1)); terraces(B[0] + 6, B[1], 0.78); for (const [x, y] of [[126, 122], [150, 112], [176, 104]]) house(x + 4, y + 2, 20, 15, ramp(k, 0.24, 0.36)); K.stoa(C[0], C[1], 84, 48, 6, 1); for (const [x, y] of [[276, 204], [382, 204], [304, 214], [352, 214]]) house(x, y, 28, 22, ramp(k, 0.55, 0.68)); const u = k * 3, i = Math.min(2, Math.floor(u)), [x, y] = legs[i](cl(u - i)); haze(x, y - 8, 50, 0.8, EPH); light(x, y - 8 - step(now, k < 1), 9.5, EPH, 1); for (let n = 0; n < 3; n++) flow(legs[n], now, { n: 6, k: ramp(u, n, n + 1), sp: 0.2, c: EPH, r: 1.8, a: 0.8 });
    },
    doctor({ s, now }) {
      // 医生的药箱：小药罐、研钵、草药、卷好的布带，一样一样摆出来
      const H = 240, k = (n) => ramp(s, 0.3 + n * 0.75, 1.5 + n * 0.75), drop = (n, x, y, f) => { const q = k(n); if (q > 0) fade(q, () => at(x, y - 34 * (1 - q), 0, f)); }; scene(H, 0.7, 0.4); room(200, H, 330, 172, { lit: 0.6, now, hang: false }); haze(200, 160, 190, 0.6, '250,196,120'); lamp(80, 126, 0.95, now); box(52, 126, 52, 5, '#5a4030', CLAY, 1, 1.1); table(206, 196, 250, 42); at(120, 193, 0, () => { box(-28, -30, 56, 30, '#5a3d26', CLAY, 1, 1.6); box(-28, -58, 56, 28, '#452d1d', CLAY, 1, 1.5); for (const a of [-14, 0, 14]) seg(a, -30, a, 0, CLAY, 0.7, 1); }); [['#5b4334', 168], ['#3e5a56', 190], ['#6a4a5e', 212]].forEach(([c, x], n) => drop(n, x, 193, () => { g.beginPath(); g.moveTo(-3, -32); g.lineTo(3, -32); g.quadraticCurveTo(2, -20, 5, -16); g.quadraticCurveTo(11, -6, 5, 0); g.lineTo(-5, 0); g.quadraticCurveTo(-11, -6, -5, -16); g.quadraticCurveTo(-2, -20, -3, -32); g.closePath(); fill(c); ink(CLAY, 1, 1.4); seg(-5, -32, 5, -32, CLAY, 1, 2.2); })); drop(3, 246, 193, () => { bowl(0, 0, 18, '150,190,130', 1); seg(4, -14, 18, -36, FAIR, 1, 4); }); drop(4, 292, 193, () => { for (let n = 0; n < 5; n++) { const a = -Math.PI / 2 + (n - 2) * 0.26; seg(0, -6, Math.cos(a) * 34, -6 + Math.sin(a) * 34, LEAF, 1, 1.6); for (const v of [16, 24, 32]) for (const e of [-1, 1]) K.leaf(Math.cos(a) * v, -6 + Math.sin(a) * v, a + e * 0.9, 0.6, LEAF, 1); } seg(-5, -8, 5, -8, CLAY, 1, 3); }); [[56, 218, '176,226,190', 10], [348, 218, '214,204,170', 8.4]].forEach(([x, y, c, r], n) => { haze(x, y, 44, 0.6, c); light(x, y, r, c, 1); });
    },
    home({ s, now }) {
      const H = 236, k = ramp(s, 0.4, 5.6); scene(H, 1, 0.6); room(210, H, 300, 160, { now }); haze(210, 180, 170, 0.6 * k, '250,196,120'); box(54, H - 78, 14, 78, '#0a1020', CLAY, 1, 1.4); table(262, 206, 110, 28); loaf(234, 203, 1.4); bowl(270, 203, 14, '178,60,70', 1); jar(300, 203, 26, 1); haze(104, 216, 52, 0.75, APP); light(104, 216, 10, APP, 1); // 她站在门边，一个接一个把人迎进来
      [[150, 226], [184, 212], [196, 236], [232, 240], [266, 240], [300, 238], [330, 222]].forEach(([x, y], n) => { const q = ease(cl((s - 0.2 - (6 - n) * 0.62) / 2.4)), X = lerp(-20, x, q), Y = lerp(248, y, q); lit(X, Y - step(now + n, q > 0 && q < 1), 7.6, ramp(q, 0.5, 1)); }); tileHouse(-90, H, 90, 64, 0.5); tileHouse(490, H, 90, 64, 0.5);
    },
    swap({ s, now }) {
      // 念完了，信送到那边去；那边的一封也送到这边来
      const H = 206, k = ramp(s, 2.2, 6), q = ramp(s, 5.4, 7.2), a = ramp(s, 0.2, 1.8); scene(H, 1, 0.7); town(72, 214, 0.76, 0.6 + 0.4 * a); K.stoa(324, 200, 96, 58, 6, 1); for (const [x, y] of [[262, 206], [386, 206], [288, 218], [360, 218]]) house(x, y, 34, 26, 0.5 + 0.5 * q); road((t) => [lerp(96, 310, t), 236 + Math.sin(t * Math.PI) * 6], () => 15, { n: 16 }); [[34, 242], [60, 254], [16, 256]].forEach(([x, y]) => lit(x, y, 7, a)); [[366, 242], [340, 254], [384, 256]].forEach(([x, y]) => lit(x, y, 7, q)); if (k <= 0) for (const [x, y] of [[34, 242], [60, 254], [16, 256]]) flow((t) => [lerp(88, x, t), lerp(214, y - 6, t) - Math.sin(Math.PI * t) * 12], now, { n: 4, k: a, sp: 0.5 }); [[96, 306, -7, TYC, 0], [306, 96, 9, '214,204,170', 1]].forEach(([u, v, d, c, n]) => { const x = lerp(u, v, k), y = 234 + d + Math.sin(k * Math.PI) * 5; haze(x, y, 40, 0.75); light(x + (n ? 24 : -24), y - 4 - step(now + n, k > 0 && k < 1), 7, c, 1); letter(x, y - 5, 34, 0, 1); });
    },
    finish({ s, now }) {
      // 还没割完的那片麦子，他一捆一捆割到最后一垄
      const H = 236, k = cl((s - 0.2) / 7), x = lerp(60, 372, k); sky(1 - 0.35 * k); dawn(0.4 * k); hills(196, L, R, 0.8); ground(196, 0.5); for (let r = 0; r < 3; r++) for (let n = 0; n < 56; n++) { const X = L + n * 23 + r * 7, y = 212 + r * 14; if (X > x + 14 && X < 400 || X > 470) wheat(X, y, 54, now, 1, '238,196,104'); else for (const d of [-3, 0, 3]) seg(X + d, y, X + d, y - 6, CLAY, 0.8, 1.2); } for (let n = 0; n < 6; n++) { const X = 34 + n * 60; if (x < X + 40) continue; const q = ramp(x, X + 36, X + 60); haze(X, 214, 40, 0.5 * q); fade(q, () => { for (let m = -4; m <= 4; m++) { path([[X + m * 3.4, 238], [X + m * 1.1, 217], [X + m * 3.6, 196 + Math.abs(m) * 1.2]]); ink('214,170,90', 1, 1.6); at(X + m * 3.6, 197 + Math.abs(m) * 1.2, m * 0.13, () => { for (let v = 0; v < 4; v++) for (const e of [-1, 1]) seg(0, -v * 4, e * 3, -v * 4 - 4, '246,208,120', 1, 1.8); }); } seg(X - 6, 217, X + 6, 217, '150,96,60', 1, 4); }); } haze(x, 228, 60, 0.7); light(x, 230 - step(now, k < 1), 10.5, LAMP, 1 - k * 0.9); light(x, 230 - step(now, k < 1), 11, BRIGHT, k); haze(x, -10, 170, 0.8 * k);
    },
    hand({ s, now, half }) {
      // 前面的字是别人代写的，小而齐；最后这几行是他自己拿笔写的，字大
      const H = 236, k = cl((s - 0.8) / 5.6); cell(H, { half, slit: [40, 48], tone: '#121a33' }); haze(210, 130, 200, 0.55, '244,176,96'); papyrus(210, 118, 250, 124, { write: 0 }); g.save(); g.beginPath(); g.rect(88, 60, 244, 44); g.clip(); papyrus(210, 118, 250, 124, { write: 1, cols: 3 }); g.restore(); let px = 106, py = 128; for (let r = 0; r < 2; r++) if (k * 2 > r) [px, py] = bigHand(K, 108, 127 + r * 28, 204, { q: k * 2 - r, amp: 7.5, w: 2.4, m: r + 1 }); seg(px + 3, py - 6, px + 20, py - 40, CLAY, 1, 3.4); path([[px, py], [px + 2, py - 8], [px + 6, py - 6]]); g.closePath(); fill('#241a18'); ink(FAIR, 1, 1); me(px + 24, py - 46, 8, now); table(210, 198, 268, 40); inkpot(326, 196, 1); wallRing(30, 118); chain(30, 130, px + 16, py - 34, 60); light(56, 232, 7.4, TYC, 1); light(80, 240, 7, ONE, 1);
    },
    grace({ s, now }) {
      const H = 232, k = ramp(s, 0.4, 5.8); scene(H, 1, 0.9); haze(200, 10, 300, 0.95 * k); glory(200, 22, 13, now, k); prison(6, H, 94, 106, now); town(306, 224, 0.92, 0.2 + 0.8 * k); road((t) => [lerp(96, 250, t), 242 + Math.sin(t * 6) * 4], () => 9, { n: 16 }); for (let n = 0; n < 9; n++) { const x = 40 + n * 41, y = n < 2 ? 160 : 176 + (n % 3) * 14; flow((t) => [lerp(200, x, t) + Math.sin(t * 7 + n) * 6, lerp(34, y, t)], now, { n: 9, k, sp: 0.18, ph: n * 0.13, r: 2 }); } [[222, 248], [258, 254], [296, 248], [334, 254], [370, 248]].forEach(([x, y], n) => lit(x, y, 7.4, ramp(s, 3.4 + n * 0.4, 5 + n * 0.4))); const u = ramp(s, 0.4, 6.4), x = lerp(110, 188, u), y = 240 + Math.sin(u * 6) * 4; letter(x, y - 10, 28, 0, 0.9); light(x - 16, y - 4 - step(now, u < 1), 6.4, TYC, 1); light(x + 18, y - 4 - step(now + 1, u < 1), 6.4, ONE, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
