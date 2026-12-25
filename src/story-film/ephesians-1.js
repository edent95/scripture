// 《以弗所书》第 1 章的画面：一封传着读的信；创立世界以前就拣选；天上地上归到一处；印记与定金；祷告；远远高过一切。
// 谁是哪种光（全书一致，照腓立比书）：保罗 橙，读信的人 蓝白（得了恩典变暖金），上帝与基督 金光（不画样子），敌对的灵界势力 暗红的烟，推基古 淡绿。
// ephProps(K) 是全书六章共用的零件：= letterProps 再加 turn（蓝白变金的一点光）、lit（一串）、tomb（开着的石墓）、flower、stream（一股金光）、hall（剖开的大屋）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BRONZE, CLAY, FAIR, IRON, LEAF, PAUL, RED, TILE, letterProps, scatter } from './philippians-1.js';

export const WARM = '255,228,168', PURPLE = '176,140,236';

export const ephProps = (K0) => {
  const K = letterProps(K0), { g, at, ell, fill, ink, light, path, ring, seg, haze, poly, box, fade } = K;
  /** 一点光：k 从 0 蓝白到 1 暖金 */
  const turn = (x, y, r, k = 0, a = 1) => { if (k > 0.02) haze(x, y, r * 6, 0.45 * k * a); light(x, y, r, LAMP, (1 - k) * a); light(x, y, r * 1.08, WARM, k * a); };
  const lit = (P, r, f, a = 1) => P.forEach(([x, y], n) => turn(x, y, r, typeof f === 'function' ? f(n) : f, a));
  /** 沿着折线流下来的一股金光，k 流到多远 */
  const stream = (P, k, w, now, a = 1) => {
    if (k <= 0.01) return; const D = [0]; for (let n = 1; n < P.length; n++) D.push(D[n - 1] + Math.hypot(P[n][0] - P[n - 1][0], P[n][1] - P[n - 1][1])); const all = D.at(-1);
    const pos = (t) => { const d = cl(t) * all; let n = 1; while (n < P.length - 1 && D[n] < d) n++; const q = (d - D[n - 1]) / (D[n] - D[n - 1] || 1); return [lerp(P[n - 1][0], P[n][0], q), lerp(P[n - 1][1], P[n][1], q)]; };
    const Q = []; for (let n = 0; n <= 60; n++) { if (n / 60 > k) break; Q.push(pos(n / 60)); } if (Q.length < 2) return; path(Q); ink(GOLD, 0.22 * a, w * 2.6); path(Q); ink('224,176,92', 0.95 * a, w); path(Q); ink('255,240,200', 0.9 * a, w * 0.35);
    K.flow(pos, now, { n: 12, k, sp: 0.22, r: w * 0.16 + 0.8, c: '255,250,230', a });
  };
  /** 山壁里凿出来的墓：方门洞，圆石滚到右边。open 开多少 */
  const tomb = (x, y, z, open, glow = 0) => at(x, y, 0, () => {
    g.scale(z, z); poly([[-150, 0], [-132, -58], [-96, -104], [-40, -126], [24, -120], [82, -96], [124, -52], [150, 0]], '#1b2747', PALE, 0.9, 1.4); g.beginPath(); for (let n = 0; n < 9; n++) { g.moveTo(-104 + n * 25, -84 + Math.abs(n - 4) * 9); g.lineTo(-96 + n * 25, -62 + Math.abs(n - 4) * 10); } ink(PALE, 0.28, 0.9);
    if (glow > 0.02) haze(0, -34, 110, glow); box(-24, -66, 48, 66, '#33416b', LAMP, 1, 1.4); box(-17, -58, 34, 58, '#050914', LAMP, 0.8, 1); if (glow > 0.02) { g.fillStyle = `rgba(255,222,150,${0.95 * glow})`; g.fillRect(-16, -57, 32, 57); } seg(-34, 1, 104, 1, PALE, 0.9, 2.4);
    at(lerp(0, 66, open), -31, open * 2.1, () => { ell(0, 0, 31, 31); fill('#2c3963'); ink(LAMP, 1, 1.7); for (let n = 0; n < 7; n++) seg(-20 + n * 5, -13 + (n % 3) * 9, -13 + n * 5, -11 + (n % 3) * 9, LAMP, 0.4, 0.9); path([[-8, -24], [-2, -10], [-9, 4]]); ink(LAMP, 0.35, 0.9); });
  });
  const flower = (x, y, h, k, c, now) => { if (k <= 0.02) return; const d = Math.sin(now + x) * 1.5, X = x + d, Y = y - h * k; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 2, y - h * k * 0.5, X, Y); ink(LEAF, 1, 1.5); K.leaf(x, y - h * k * 0.35, -0.6, 0.6 * k, LEAF); K.leaf(x, y - h * k * 0.5, Math.PI + 0.6, 0.55 * k, LEAF); const b = ease(cl(k * 2 - 1)); for (let n = 0; n < 5; n++) { const t = (n / 5) * TAU - 1.57; ell(X + Math.cos(t) * 3.4 * b, Y + Math.sin(t) * 3.4 * b, 3.1 * b, 2.2 * b, t); fill(`rgba(${c},0.95)`); } ell(X, Y, 1.8 * b, 1.8 * b); fill('rgba(255,232,150,1)'); };
  /** 剖开的大屋：cols × rows 间，瓦顶。f(c, r) 这一间亮多少 */
  const hall = (x, y, w, h, cols, rows, f, now) => {
    const x0 = x - w / 2, y0 = y - h, cw = w / cols, rh = h / rows; box(x0, y0, w, h, '#1a1f36', CLAY, 1, 2.2); poly([[x0 - 7, y0 + 2], [x0 + 8, y0 - 14], [x0 + w - 8, y0 - 14], [x0 + w + 7, y0 + 2]], TILE, CLAY, 1, 1.6); g.beginPath(); for (let n = 1; n < 20; n++) { g.moveTo(lerp(x0 + 8, x0 + w - 8, n / 20), y0 - 14); g.lineTo(lerp(x0 - 7, x0 + w + 7, n / 20), y0 + 2); } ink(CLAY, 0.5, 1);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const k = f(c, r), X = x0 + c * cw, Y = y0 + r * rh; if (k > 0.01) { g.fillStyle = `rgba(236,180,92,${0.62 * k})`; g.fillRect(X, Y, cw, rh); haze(X + cw / 2, Y + rh / 2, cw * 0.7, 0.6 * k); } box(X, Y, cw, rh, null, CLAY, 0.9, 2); }
  };
  const me = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.45 * a, PAUL); K.paul(x, y, r, now, a); };
  const far = (now, a = 0.6) => K.people(FAR, now, a, 4.2);
  const step = (now, on) => Math.abs(Math.sin(now * 5)) * 1.8 * (on ? 1 : 0);
  /** 一整片云，鼓起来的一面在 y。down 1 = 从上面压下来，-1 = 在脚下；c 线色，f 底色 */
  const bank = (y, h, now, { c = PALE, f = '#1a2342', down = 1, a = 1, ph = 0 } = {}) => fade(a, () => { const P = []; for (let x = L; x <= R; x += 5) { const u = x * 0.034 + ph + Math.sin(x * 0.011 + ph) * 1.3 + now * 0.03; P.push([x, y + down * h * (0.6 * Math.abs(Math.sin(u)) ** 0.55 + 0.4 * Math.sin(x * 0.013 + ph * 2) ** 2)]); } path(P); g.lineTo(R, down > 0 ? -400 : 700); g.lineTo(L, down > 0 ? -400 : 700); g.closePath(); fill(f); path(P); ink(c, 0.6, 1.2); g.beginPath(); for (let m = 6; m < P.length - 14; m += 17) { const [x, v] = P[m]; g.moveTo(x, v - down * 9); g.quadraticCurveTo(x + 16, v - down * 3, x + 34, v - down * 11); } ink(c, 0.3, 1.1); });
  return { ...K, bank, turn, lit, stream, tomb, flower, hall, me, far, step };
};

export const BEATS = [
  { at: '信里说他正被关着', set: 'write', dur: 7, p: {} },
  { at: '今土耳其西岸的大城', set: 'port', dur: 7, p: {} },
  { at: '在好几处教会之间传着读', set: 'round', dur: 8, p: {} },
  { at: '白白给的好意）和平安', set: 'grace', dur: 7, p: {} },
  { at: '天上各样属灵的福气', set: 'rain', dur: 7.5, p: {} },
  { at: '在创立世界以前', set: 'before', dur: 8, p: {} },
  { at: '得儿子的名分', set: 'adopt', dur: 7.5, p: {} },
  { at: '借着他的血得了救赎', set: 'free', dur: 7.5, p: {} },
  { at: '充充足足地倾注', set: 'pour', dur: 8, p: {} },
  { at: '他旨意的奥秘', set: 'mystery', dur: 7.5, p: {} },
  { at: '归到一个头之下', set: 'sum', dur: 8, p: {} },
  { at: '我们也得了产业', set: 'land', dur: 7.5, p: {} },
  { at: '首先在基督里有盼望', set: 'first', dur: 7.5, p: {} },
  { at: '圣灵（上帝的灵）作印记', set: 'seal', dur: 7.5, p: {} },
  { at: '得产业的定金', set: 'pledge', dur: 7.5, p: {} },
  { at: '不住地为你们感谢', set: 'thanks', dur: 7.5, p: {} },
  { at: '照亮你们心里的眼睛', set: 'shine', dur: 8, p: {} },
  { at: '能力是多么浩大无比', set: 'wind', dur: 7.5, p: {} },
  { at: '使他从死人中复活', set: 'tomb', dur: 7.5, p: {} },
  { at: '坐在自己的右边', set: 'above', dur: 8, p: {} },
  { at: '作万有之上的头', set: 'head', dur: 7.5, p: {} },
  { at: '充满一切者的丰满', set: 'full', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const CROWD = scatter(16, 30, 372, 236, 258, 31, 21), FAR = scatter(20, L, R, 236, 262, 47, 30).filter(([x]) => x < -10 || x > 410);
const DROPS = scatter(70, L, R, -60, 230, 5, 17), FLOWERS = scatter(44, L, R, 214, 256, 9, 17), GEMS = scatter(26, 110, 290, 60, 160, 15, 15);
const ALL = scatter(60, -20, 420, -20, 262, 27, 26);

const sets = (K0) => {
  const K = ephProps(K0), { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, water, moon, dawn, ship, wheat, haze, ground, scene, fade, paul, poly, box, lamp, loaf, table, people, glory, rays, feet, chain, wallRing, cell, door, papyrus, letter, inkpot, road, milestone, flow, tileHouse, room, turn, lit, stream, tomb, flower, hall, cross, me, far, step } = K;
  return {
    write({ s, now, half }) {
      const H = 226; cell(H, { half, dawn: 0.5, slit: [330, 60] }); door(50, H, 54, 118); wallRing(368, 130); chain(368, 142, 306, 214, 14);
      papyrus(188, 150, 170, 80, { open: ramp(s, 0, 1.2), write: cl((s - 1) / 6) * 0.7, pen: ramp(s, 1, 1.4) }); table(188, 204, 186, 40); inkpot(258, 202, 0.95); lamp(112, 202, 0.9, now); me(296, 206, 9, now); people([[-60, 240, 1], [470, 240, 2]], now, 0.4);
    },
    port({ s, now }) {
      sky(1); moon(60, 40, 0.8, 0); const H = 190; hills(H - 4, L, R, 0.7); poly([[110, H], [150, 124], [200, 88], [262, 78], [322, 96], [372, 142], [410, H]], '#18233f', PALE, 0.8, 1.3);
      // 山坡上凿出来的大剧场，前面是柱廊和一条通到海边的大街
      g.save(); g.beginPath(); g.rect(150, 60, 230, 92); g.clip(); for (let n = 0; n < 7; n++) { ell(262, 152, 76 - n * 9, 58 - n * 7); fill(n % 2 ? '#22305a' : '#1c2849'); ink(LAMP, 0.8, 1); } for (let n = 1; n < 8; n++) { const t = Math.PI + (n / 8) * Math.PI; seg(262 + Math.cos(t) * 22, 152 + Math.sin(t) * 16, 262 + Math.cos(t) * 76, 152 + Math.sin(t) * 58, LAMP, 0.45, 0.9); } g.restore();
      ell(262, 156, 24, 8); fill('#2d3c6a'); ink(LAMP, 0.9, 1.1); box(214, 164, 96, 22, '#25325a', LAMP, 0.95, 1.2); for (let n = 0; n < 7; n++) box(219 + n * 13, 169, 7, 17, '#0a1020', LAMP, 0.7, 0.9); const k = ramp(s, 1.5, 5); [[134, 188, 40, 28], [176, 190, 38, 24], [352, 188, 42, 28], [394, 190, 38, 26], [460, 190, 50, 32], [530, 188, 44, 28], [620, 190, 50, 30]].forEach(([x, y, w, h]) => tileHouse(x, y, w, h, 0.3 + 0.7 * k));
      g.fillStyle = '#111a33'; g.fillRect(110, 188, R, 20); seg(110, 189, R, 189, PALE, 0.8, 1.4); people([[210, 198, 1], [236, 200, 2], [262, 197, 3], [290, 201, 4], [318, 198, 5], [186, 200, 6]], now, 1, 4.4); water(2, 7, 0.05, 182);
      at(lerp(-30, 92, ramp(s, 0, 5.5)), 224 + Math.sin(now) * 1.6, Math.sin(now * 0.8) * 0.02, () => { g.scale(0.74, 0.74); ship({ sail: 1 }); });
    },
    round({ s, now }) {
      sky(1); hills(130, L, R, 0.8); ground(130, 0.4); const k = cl((s - 0.4) / 6.6), P = [[66, 158, 0], [190, 146, 0.22], [322, 166, 0.45], [238, 208, 0.68], [76, 226, 0.95]];
      const f = (t) => { const u = cl(t) * 4, n = Math.min(3, Math.floor(u)), q = u - n, C = [[-40, 176], [66, 178], [190, 168], [322, 186], [238, 230], [76, 250], [-60, 256]]; const [a, b, c, d] = [C[n], C[n + 1], C[n + 2], C[n + 3]]; return [0, 1].map((i) => 0.5 * (2 * b[i] + (c[i] - a[i]) * q + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * q * q + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * q ** 3)); };
      road(f, (t) => lerp(5, 9, t), { n: 46 }); P.forEach(([x, y, t], n) => { const q = ramp(k, t - 0.02, t + 0.06), z = 0.8 + n * 0.1; tileHouse(x - 24 * z, y, 34 * z, 26 * z, q); tileHouse(x + 20 * z, y + 2, 40 * z, 32 * z, q); [[-8, 12], [6, 15], [22, 12]].forEach(([dx, dy], m) => turn(x + dx * z, y + dy * z - 2, 4, q)); });
      const [x, y] = f(k); haze(x, y - 8, 46, 0.7); light(x - 12, y - 5 - step(now, k < 1), 5, LAMP, 1); letter(x + 5, y - 11, 30, -0.2, 1); for (const x of [-120, 480, 580]) tileHouse(x, 200, 60, 42, 0.4);
    },
    grace({ s, now }) {
      const H = 206, k = ramp(s, 0.6, 5); scene(H, 1, 0.8); haze(200, -10, 240, 0.7 * k); [[-180, 90, 60], [-80, 84, 70], [30, 86, 62], [128, 92, 80], [236, 100, 66], [346, 92, 78], [450, 86, 60], [550, 90, 72], [660, 88, 60]].forEach(([x, w, h], n) => tileHouse(x, H, w, h, ramp(s, 0.6 + (n % 5) * 0.6, 2.4 + (n % 5) * 0.6)));
      DROPS.forEach(([x, y], n) => { const t = (now * 0.09 + n * 0.381) % 1, X = x + Math.sin(now * 0.6 + n) * 5, Y = lerp(-70, 236, t); ell(X, Y, 1.8, 1.8); fill(`rgba(255,226,158,${k * Math.sin(Math.PI * t)})`); }); lit(CROWD, 5, (n) => ramp(s, 2.6 + (n % 6) * 0.3, 4.4 + (n % 6) * 0.3)); far(now);
    },
    rain({ s, now }) {
      const H = 196; sky(0.9); hills(H, L, R, 0.7); ground(H, 0.5); const k = ramp(s, 0.2, 1.6); haze(200, 0, 260, 0.8 * k); // 干裂的地，金色的雨落下来，长满了各样的花
      g.beginPath(); for (let n = 0; n < 26; n++) { const x = L + n * 50 + (n % 3) * 9, y = 208 + (n % 4) * 13; g.moveTo(x, y); g.lineTo(x + 13, y + 6); g.lineTo(x + 28, y + 2); g.lineTo(x + 42, y + 9); g.moveTo(x + 13, y + 6); g.lineTo(x + 9, y + 15); } ink(CLAY, 0.65 * (1 - ramp(s, 2, 5)), 1.3);
      DROPS.forEach(([x, , ], n) => { const t = (now * 0.55 + n * 0.381) % 1, y = lerp(-70, 214 + (n % 5) * 8, t); seg(x, y, x - 1, y + 10, '255,226,158', k * 0.8, 1.5); }); FLOWERS.forEach(([x, y, t], n) => flower(x, y + 6, 24 + (t % 1) * 22, ramp(s, 1.4 + ((n * 0.618) % 1) * 2.6, 3.6 + ((n * 0.618) % 1) * 3), ['240,150,130', '250,214,130', '206,170,240', '160,206,250', '255,240,220'][n % 5], now));
      [[96, 236], [206, 246], [312, 234]].forEach(([x, y]) => turn(x, y, 6, ramp(s, 3, 5)));
    },
    before({ s, now }) {
      const k = ramp(s, 2.4, 6), H = 224; sky(0.02 + 0.98 * k); fade(k, () => { hills(H, L, R, 1); ground(H); }); // 还没有天地，只有光；光里已经有这些小点。然后才有星，有山，有地
      haze(200, 106, 190, 0.95); haze(200, 106, 90, 0.7); glory(200, 106, 15, now, 1); GEMS.forEach(([x, y], n) => { const q = ease(cl((s - 3.4 - (n % 7) * 0.2) / 2.4)), X = lerp(200 + (x - 200) * 0.92, 24 + ((n * 0.618) % 1) * 356, q), Y = lerp(106 + (y - 110) * 0.95, 240 + (n % 4) * 6, q); if (Math.hypot(X - 200, Y - 106) > 24) light(X, Y, 3.6 + 1.2 * q, WARM, ramp(s, 0.2 + (n % 5) * 0.2, 1.4 + (n % 5) * 0.2)); });
      fade(k, () => { K.palm(20, H + 4, 58, 0.8); K.palm(372, H + 6, 48, 0.7); });
    },
    adopt({ s, now }) {
      const H = 232, k = ramp(s, 0.4, 4), j = ramp(s, 3.8, 5.6); scene(H, 0.9, 0.5); road((t) => [lerp(R, 268, t), 246], () => 10, { n: 34 }); room(150, H, 260, 138, { now, hang: false }); haze(80, 168, 120, 0.9); glory(74, 166, 12, now); // 屋里的光是父；桌边已经有孩子；外面孤零零的一个被接进来，坐到桌边
      box(256, H - 66, 30, 66, '#0b1124', CLAY, 1, 1.6); g.fillStyle = 'rgba(250,196,110,0.75)'; g.fillRect(258, H - 64, 26, 62); table(150, 206, 134, 26); for (const x of [112, 140, 190]) loaf(x, 203, 0.95); for (const x of [104, 128, 152]) turn(x, 188, 5.4, 1);
      const x = lerp(392, 180, k), y = lerp(236, 188, ramp(s, 2.6, 4)) - step(now, k < 1); turn(x, y, lerp(4.4, 5.8, j), j); if (k > 0.2) feet(392, lerp(392, 276, cl(k * 1.8)), 248, 1, 0.5); if (j > 0 && j < 1) ring(180, 188, 6 + j * 20, WARM, 1 - j, 1.4); jar(258 + 60, H + 4, 30, 0.7); tileHouse(480, H, 90, 60, 0.3); tileHouse(-90, H, 90, 60, 0.4);
    },
    free({ s, now }) {
      const H = 222, k = ramp(s, 0.4, 2.4), b = ramp(s, 2.8, 3.8), j = ramp(s, 3.4, 5.4); scene(H, 0.8, 0.6); poly([[196, H + 2], [240, H - 26], [290, H - 40], [340, H - 30], [400, H + 2]], '#1a2647', PALE, 0.85, 1.3); cross(292, H - 36, 128, { lit: 0.3 + 0.7 * k, now });
      // 拦在他们面前的铁链断开，掉在地上
      for (const x of [34, 178]) { box(x - 5, 176, 10, 62, '#33416b', LAMP, 1, 1.4); ring(x, 184, 6, IRON, 1, 2); } if (b <= 0) chain(38, 188, 174, 188, 20, { w: 1.25 }); else { chain(38, 188, lerp(106, 62, b), lerp(208, 238, b), 6, { w: 1.25 }); chain(174, 188, lerp(106, 150, b), lerp(208, 238, b), 6, { w: 1.25 }); }
      if (b > 0 && b < 1) for (let n = 0; n < 7; n++) { const t = n * 0.9; seg(106 + Math.cos(t) * 8 * b, 208 + Math.sin(t) * 8 * b, 106 + Math.cos(t) * 24 * b, 208 + Math.sin(t) * 24 * b, FAIR, 1 - b, 1.5); }
      [[62, 212], [86, 206], [110, 213], [134, 206], [154, 214]].forEach(([x, y], n) => turn(x + 26 * j, y + 32 * j - step(now + n, j > 0 && j < 1), 6, j)); far(now, 0.5);
    },
    pour({ s, now }) {
      sky(0.9); hills(180, L, R, 0.6); ground(236, 0.5); haze(70, 0, 170, 0.8); { const M = [[L, 30], [-40, 24], [10, 38], [50, 54], [82, 68], [98, 98], [128, 114], [166, 124], [182, 154], [226, 164], [252, 172], [268, 202], [306, 212], [330, 232], [350, 262], [360, 340]]; path(M); g.lineTo(L, 340); g.closePath(); fill('#1b2747'); ink(PALE, 0.9, 1.4); g.beginPath(); for (let n = 0; n < 46; n++) { const x = -330 + ((n * 0.618) % 1) * 600, top = x < 0 ? 40 : 40 + x * 0.62, y = top + 26 + ((n * n * 0.2137) % 1) * 190; g.moveTo(x, y); g.lineTo(x + 9 + (n % 4) * 3, y + 12 + (n % 3) * 6); if (n % 3 === 0) g.lineTo(x + 4, y + 34); } ink(PALE, 0.25, 1); }
      const k = cl(s / 5.4); stream([[40, -90], [44, 20], [50, 52], [64, 62], [82, 66], [94, 78], [98, 96], [112, 110], [150, 114], [168, 122], [176, 140], [186, 154], [226, 160], [248, 166], [258, 184], [268, 200], [306, 208], [326, 220], [340, 248]], k, 20, now); const p = ramp(s, 5, 7.4); ell(380, 254, 110 * p, 15 * p); fill('rgba(236,190,100,0.85)'); if (p > 0.02) ink(FAIR, 0.9, 1.3); haze(370, 246, 110, 0.6 * p);
      [[124, 90, 0.42], [142, 95, 0.46], [158, 88, 0.5], [208, 138, 0.62], [230, 144, 0.66], [298, 188, 0.82], [314, 194, 0.85], [330, 186, 0.88], [364, 240, 0.9], [386, 250, 0.91], [404, 238, 0.92]].forEach(([x, y, t]) => turn(x, y, 5.4, ramp(k, t - 0.05, t + 0.08)));
    },
    mystery({ s, now }) {
      const H = 218, k = ramp(s, 2, 4.4), u = ramp(s, 1.1, 2); scene(H, 0.7, 0.4); table(200, 202, 280, 44); haze(200, 126, 190, 0.9 * k); if (k <= 0) letter(200, lerp(186, 130, u), 118, 0, 1.7);
      if (k > 0) { papyrus(200, 128, 230, 108, { open: k, write: ramp(s, 3, 6.6), cols: 3 }); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(230,170,70,${0.32 * k})`; g.fillRect(200 - 115 * k, 74, 230 * k, 108); g.restore(); } if (u > 0.98) K.coil(312, 200, 12, 0.95);
      [[74, 240], [112, 250], [150, 242], [204, 252], [252, 242], [292, 250], [330, 241]].forEach(([x, y], n) => turn(x, y - 6 * k, 6, ramp(s, 3.4 + n * 0.25, 5 + n * 0.25))); far(now);
    },
    sum({ s, now }) {
      const k = ramp(s, 1, 6.4), H = 216; sky(1 - 0.4 * k); fade(1 - 0.7 * k, () => { hills(H, L, R, 0.9); ground(H, 0.6); }); haze(200, 126, 90 + 130 * k, 0.5 + 0.5 * k); // 散在天上的星、散在地上的灯，一起绕着同一个光排成一圈圈
      ALL.forEach(([x, y], n) => { const r = 34 + Math.sqrt((n + 0.5) / ALL.length) * 92, a = n * 2.39996 + now * 0.05 * k, X = lerp(x, 200 + Math.cos(a) * r, k), Y = lerp(y, 126 + Math.sin(a) * r, k); light(X, Y, y > H - 30 ? 4.4 : 3, y > H - 30 ? '250,196,120' : LAMP, 0.95); });
      glory(200, 126, lerp(9, 16, k), now); rays(200, 126, 22, 40, now, k);
    },
    land({ s, now }) {
      const H = 150; sky(1); hills(H + 2, L, R, 1); ground(H, 0.5); const k = cl((s - 0.4) / 4), Q = [[118, 172], [300, 172], [372, 250], [40, 250]]; haze(206, 206, 190, 0.5 * ramp(s, 3, 6)); poly(Q, '#1f2c46', PALE, 0.3, 1); // 量好的一块地：绳子拉过四角的界石，庄稼长起来
      for (let r = 0; r < 5; r++) { const v = (r + 0.6) / 5, y = lerp(172, 250, v), a = lerp(118, 40, v) + 12, b = lerp(300, 372, v) - 12, m = 13; for (let n = 0; n <= m; n++) wheat(lerp(a, b, n / m), y, (16 + v * 20) * ramp(s, 1.6 + ((n * 7 + r * 3) % 9) * 0.25, 4 + ((n * 7 + r * 3) % 9) * 0.25) + 1, now, 1, '238,196,104'); }
      const E = [...Q, Q[0]], n = Math.min(3, Math.floor(k * 4)), q = k * 4 - n, P = [...E.slice(0, n + 1), [lerp(E[n][0], E[n + 1][0], q), lerp(E[n][1], E[n + 1][1], q)]]; path(P); ink(GOLD, 1, 2.6); Q.forEach(([x, y], m) => { const z = m > 1 ? 1.3 : 0.9, on = k * 4 >= m; poly([[x - 13 * z, y + 4], [x - 11 * z, y - 7 * z], [x - 5 * z, y - 12 * z], [x - 3 * z, y - 20 * z], [x + 5 * z, y - 18 * z], [x + 6 * z, y - 9 * z], [x + 11 * z, y - 5 * z], [x + 13 * z, y + 4]], '#33416b', on ? GOLD : PALE, 1, 1.5); });
      if (k < 1) { const [x, y] = P.at(-1); light(x, y, 5, GOLD, 1); } const j = ramp(s, 4.4, 6.6); [[-26, 0], [0, 6], [26, 1]].forEach(([dx, dy], m) => turn(206 + dx, lerp(300, 262, j) + dy, 6.4, j)); tileHouse(-70, 200, 80, 56, 0.5); tileHouse(480, 204, 84, 58, 0.5);
    },
    first({ s, now }) {
      const H = 210; scene(H, 1, 0.8); tileHouse(68, H, 120, 80, 1); tileHouse(334, H, 120, 80, ramp(s, 3, 5.4)); tileHouse(-80, H, 90, 60, 0.4); tileHouse(480, H, 90, 60, 0.4); // 左边的人先亮；话传过去，右边的人一个一个也亮了
      const A = [[24, 236], [48, 248], [74, 234], [100, 247], [126, 236]], B = [[276, 236], [300, 248], [326, 234], [352, 247], [378, 236]]; A.forEach(([x, y]) => turn(x, y, 6.4, 1)); haze(76, 236, 80, 0.5); A.forEach(([x, y], n) => flow((t) => [lerp(x, B[n][0], t), lerp(y - 6, B[n][1] - 6, t) - Math.sin(Math.PI * t) * (20 + n * 9)], now, { k: ramp(s, 0.5 + n * 0.3, 3 + n * 0.3), n: 9, sp: 0.2, ph: n * 0.13, r: 2 })); B.forEach(([x, y], n) => turn(x, y, 6.4, ramp(s, 2.8 + n * 0.45, 3.9 + n * 0.45)));
    },
    seal({ s, now }) {
      const H = 212, down = s < 3 ? ramp(s, 0.6, 2.6) : 1 - ramp(s, 3.6, 5), done = ramp(s, 2.6, 3.4); scene(H, 0.6, 0.3); table(200, 206, 330, 44); haze(200, 150, 170, 0.9 * done); // 捆好的一卷，绳结上一团湿泥，印压下去再提起来，留下记号
      g.beginPath(); g.roundRect(56, 142, 288, 58, 8); fill('#6b5c4c'); ink(FAIR, 1, 1.8); g.beginPath(); for (let n = 1; n < 6; n++) { g.moveTo(62, 142 + n * 9.6); g.lineTo(338, 142 + n * 9.6); } ink(FAIR, 0.2, 0.9); for (const x of [56, 344]) { ell(x, 171, 10, 29); fill('#4a4036'); ink(FAIR, 1, 1.5); ell(x, 171, 5, 16); ink(FAIR, 0.8, 1); } for (const d of [-14, 0, 14]) seg(200 + d, 142, 200 + d, 200, '170,92,64', 1, 4);
      ell(200, 168, 42 + 3 * done, 27 + 2 * done); fill('#8a5a3c'); ink(CLAY, 1, 1.8); if (done > 0.02) { ell(200, 168, 31, 19); fill('#6a4028'); ink(GOLD, done, 1.6); fade(done, () => { seg(200, 183, 200, 155, '255,226,158', 1, 2); for (let n = 0; n < 4; n++) for (const e of [-1, 1]) seg(200, 178 - n * 6, 200 + e * 11, 172 - n * 6, '255,226,158', 1, 2.2); }); }
      const y = lerp(40, 152, down); box(152, y - 24, 96, 24, '#3a4a7a', LAMP, 1, 1.8); for (let n = 1; n < 4; n++) seg(158, y - n * 6, 242, y - n * 6, LAMP, 0.3, 0.9); g.beginPath(); g.moveTo(176, y - 24); g.quadraticCurveTo(178, y - 48, 200, y - 48); g.quadraticCurveTo(222, y - 48, 224, y - 24); g.closePath(); fill('#33416b'); ink(LAMP, 1, 1.7); ell(200, y - 33, 6, 6); fill('#0b1226'); ink(LAMP, 0.9, 1.2); haze(200, y - 50, 120, 0.8);
    },
    pledge({ s, now }) {
      const H = 220, k = ramp(s, 0.4, 2.6), d = ramp(s, 3.6, 7); sky(1 - 0.3 * d); dawn(0.35 * d); hills(H - 4, L, R, 0.8); ground(H - 4); // 一长排大罐：第一只已经满了，摆在前面；其余的还只看得见轮廓，天边亮起来
      for (let n = 0; n < 9; n++) { const x = 172 + n * 52, a = lerp(0.18, 0.62, d * cl(1.3 - n * 0.09)); fade(a, () => K.openJar(x, H + 12, 78, d * 0.9, now, n)); } haze(400, H - 20, 200, 0.5 * d);
      if (k > 0) for (let m = 0; m < 12; m++) { const t = (now * 0.8 + m / 12) % 1; ell(86 + Math.sin(m * 2) * 5, lerp(-50, 126, t), 2.3, 2.3); fill(`rgba(255,226,158,${(1 - ramp(s, 2.6, 3.4)) * k * t})`); } K.openJar(86, H + 26, 122, k, now, 0); haze(86, 150, 100, 0.6 * k); [[30, 244], [134, 250], [158, 240]].forEach(([x, y]) => turn(x, y, 6.4, ramp(s, 2, 3.6))); far(now, 0.5);
    },
    thanks({ s, now, half }) {
      const H = 226; cell(H, { half, slit: null }); door(330, H, 60, 126, { open: ramp(s, 0.2, 1.4) * 0.9, glow: 0.9 * ramp(s, 0.2, 1.4) }); wallRing(40, 134); chain(40, 146, 116, 214, 14); const k = ramp(s, 1, 3); // 有人进门来说你们的消息；他的感谢不停地往上走
      light(lerp(330, 232, k), 216 - step(now, k > 0 && k < 1), 6.4, LAMP, ramp(s, 0.8, 1.3)); flow((t) => [lerp(220, 144, t), 208 - Math.sin(Math.PI * t) * 16], now, { k: ramp(s, 2.8, 3.8), n: 5, sp: 0.4, c: LAMP }); me(128, 206, 10, now);
      const up = ramp(s, 3.4, 6.6); haze(128, 40, 150, 0.6 * up); for (const e of [-1, 0, 1]) flow((t) => [128 + e * 34 * t + Math.sin(t * 6 + e) * 6, lerp(190, -60, t)], now, { k: up, n: 11, sp: 0.14, ph: e * 0.21, r: 2.2 });
    },
    shine({ s, now }) {
      const H = 160, k = ramp(s, 0.6, 5.6); sky(0.4 + 0.5 * k); fade(0.1 + 0.9 * k, () => { dawn(0.35 * k); hills(H, L, R, 1); ground(H, 0.5); road((t) => [200 + Math.sin(t * 5.2) * 46 * (1 - t * 0.8), lerp(290, 164, t)], (t) => lerp(20, 3, t), { n: 26 }); for (let r = 0; r < 4; r++) for (const e of [-1, 1]) for (let n = 0; n < 13; n++) { const y = 178 + r * 19, x = 200 + e * (62 + r * 12 + n * (18 + r * 2)); if (e < 0) wheat(x, y + 8, 16 + r * 6, now, 1, '238,196,104'); else { const X = x + 6; seg(X, y + 8, X, y - 8 - r * 2, CLAY, 0.9, 1.6); if (n % 2 === 0) K.grapes(X, y - 8 - r, 0.55 + r * 0.09); else for (const q of [-0.6, -2.5, 0.4]) K.leaf(X, y - 6 - r * 2, q, 0.7 + r * 0.1); } } tileHouse(44, 176, 40, 28, k); tileHouse(352, 174, 40, 28, k); }); // 本来一片漆黑，光一亮，才看见路通到哪里、地里有多丰盛
      haze(200, H - 6, 70 + 170 * k, k); rays(200, H - 8, 20, 30 + 40 * k, now, k); light(200, H - 6 * k, 3 + 11 * k, GOLD, k); [[176, 262], [200, 270], [224, 262]].forEach(([x, y]) => turn(x, y, 6.6, k));
    },
    wind({ s, now }) {
      const k = ramp(s, 1.2, 4); sky(1); haze(-60, 80, 260, 0.7 * k); water(0, 2, 0.05 + 0.16 * k, 186); // 船停在没有风的海上；大风来了，满帆往前冲
      for (let n = 0; n < 16; n++) { const t = (now * 0.5 + n * 0.381) % 1, y = -20 + (n * 47) % 190, x = lerp(-140, 420, t), P = []; for (let m = 0; m < 14; m++) P.push([x + m * 6, y + Math.sin(m * 0.5 + n) * 4]); path(P); ink('255,226,158', 0.85 * k * Math.sin(Math.PI * t), 1.6); }
      at(lerp(140, 222, k), 206 + Math.sin(now * 1.6) * (1 + 3 * k), Math.sin(now * 1.2) * 0.03 - 0.05 * k, () => { g.scale(1.4, 1.4); ship({ sail: 0.05 + 0.95 * k }); for (const x of [-30, -12, 14, 32]) turn(x, -17, 4.2, k); }); water(3, 8, 0.05 + 0.16 * k, 190);
      if (k > 0.2) for (let n = 0; n < 9; n++) { const t = (now * 0.9 + n / 9) % 1; ell(310 + t * 34, 216 - Math.sin(Math.PI * t) * (10 + (n % 3) * 7), 1.8, 1.8); fill(`rgba(${LAMP},${k * (1 - t)})`); }
    },
    tomb({ s, now }) {
      const H = 230, k = ramp(s, 1, 3.4), u = ramp(s, 3.4, 6.6); sky(0.9); dawn(0.35 * u); hills(H, L, R, 0.7); ground(H); tomb(186, H + 4, 1.12, k, ramp(s, 1.6, 3.6)); const y = lerp(206, 52, u); if (u > 0) { flow((t) => [186, lerp(206, y, t)], now, { n: 8, sp: 0.3 }); haze(186, y, 130, 0.8 * u); rays(186, y, 20, 44, now, u); glory(186, y, 7 + 6 * u, now, cl(u * 6)); } K.palm(352, H + 6, 70, 0.7); K.palm(20, H + 6, 54, 0.6);
    },
    above({ s, now }) {
      const k = ramp(s, 0.4, 6), y = lerp(250, 44, k); sky(0.8); // 一层一层的云，每层里有掌权的势力（暗红、紫的烟）；金光一直升到最上面
      const LAY = [[92, 0.8, PURPLE], [138, 0.95, RED], [186, 1.1, PURPLE], [236, 1.3, RED]]; LAY.forEach(([ly, z, c], m) => { const past = cl((ly - y) / 30), T = (x) => ly - Math.abs(Math.sin(x * 0.021 / z + m * 1.3 + now * 0.02)) * 17 * z, P = []; for (let x = L; x <= R; x += 6) P.push([x, T(x)]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(['#241c40', '#2a1a2c', '#1f1938', '#21141f'][m]); path(P); ink(c, 0.85 - 0.45 * past, 1.6); for (let q = 1; q < 3; q++) { path(P.map(([x, v]) => [x, v + q * 7])); ink(c, 0.28 - q * 0.08, 1); } for (const e of [-1, 1]) for (const d of [112, 260, 420]) { const X = 200 + e * (d + (m % 2) * 34); haze(X, ly - 10, 58 * z, 0.85 - 0.45 * past, c); for (let q = 0; q < 4; q++) { const Q = []; for (let v = 0; v < 12; v++) Q.push([X + (q - 1.5) * 13 * z + Math.sin(v * 0.42 + now * 0.7 + q * 0.35 + m) * (1.5 + v * 0.55), ly + 4 - v * (3 + (q % 2)) * z]); path(Q); ink(c, 0.6 - 0.3 * past, 1.5); } } });
      flow((t) => [200, lerp(262, y, t)], now, { n: 14, sp: 0.25 }); haze(200, y, 90 + 90 * k, 0.9); rays(200, y, 20, 34 + 22 * k, now, k); glory(200, y, 9 + 5 * k, now);
    },
    head({ s, now, half }) {
      const H = 232, k = ramp(s, 0.4, 2.8); scene(H, 0.7, 0.4); tileHouse(-90, H, 90, 60, 0.3); tileHouse(490, H, 90, 60, 0.3); box(30, 70, 340, H - 70, '#1d1c30', CLAY, 1, 2.2); poly([[23, 72], [39, 54], [361, 54], [377, 72]], TILE, CLAY, 1, 1.8); g.beginPath(); for (let n = 1; n < 24; n++) { g.moveTo(lerp(39, 361, n / 24), 54); g.lineTo(lerp(23, 377, n / 24), 72); } ink(CLAY, 0.5, 1); // 屋顶下最高处亮起一个光，下面墙上的灯就跟着一盏盏着了
      const y = lerp(-40, 100, k); haze(200, y, 70 + 100 * k, 0.9); glory(200, y, 13, now); rays(200, y, 20, 38, now, k); [[82, 150], [150, 150], [258, 150], [326, 150], [66, 204], [128, 204], [200, 204], [272, 204], [342, 204]].forEach(([x, Y], n) => { const q = ramp(s, 2.6 + n * 0.35, 3.4 + n * 0.35); box(x - 26, Y, 52, 5, '#5a4030', CLAY, 1, 1.1); lamp(x + 2, Y, 0.95, now, q); if (q > 0 && q < 1) flow((t) => [lerp(200, x - 18, t), lerp(y, Y - 14, t)], now, { n: 4, k: q, sp: 0.8 }); });
    },
    full({ s, now }) {
      const H = 236; scene(H, 0.7, 0.5); const f = (c, r) => ramp(s, 0.3 + (Math.abs(c - 1) + r * 1.8) * 1.2, 2 + (Math.abs(c - 1) + r * 1.8) * 1.2), o = ramp(s, 5.4, 7.6); haze(200, 150, 260, 0.75 * o); hall(200, H, 306, 150, 3, 2, f, now); // 一座大屋，光从最上面进来，一间一间充满，满到屋外
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { const X = 47 + c * 102, Y = H - 150 + r * 75; if (c < 2) box(X + 95, Y + 33, 14, 42, '#3a2c2a', CLAY, 0.9, 1.2); lamp(X + (c === 1 ? 74 : 30), Y + 30, 0.6, now, f(c, r)); lit([[X + 22 + c * 5, Y + 60], [X + 40 + r * 6, Y + 66], [X + 58 + c * 3, Y + 58], [X + 74, Y + 64]].slice(0, 3 + ((c + r) % 2)), 5.2, f(c, r)); } haze(200, 20, 120, 0.8); flow((t) => [200, lerp(-60, 76, t)], now, { n: 8, sp: 0.4 }); lit([[18, 250], [382, 250], [-20, 246], [420, 246]], 6, o);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
