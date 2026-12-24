// 《帖撒罗尼迦前书》第 1 章的画面：三个人写信给一座港城；消息从那里沿大路传开；离开偶像，等候天上来的那一位。
// 谁是哪种光（前书、后书一致，照腓立比书）：保罗 橙 PAUL，西拉 淡紫 SIL，提摩太 淡绿 TIM，帖撒罗尼迦的人 蓝白（信了、得了安慰就转暖白 WARM），耶稣与上帝给的 金光（不画样子），敌对的人 红。
//
// ── thessProps(K)：前书、后书各章共用 ──  = letterProps 的全部，再加：
//   portCity(x, y, z, lit) 山坡上的港城，(x, y) 是码头正中的水线；soul(x, y, r, k, c) 一点光，k 从蓝白转成 c；trio(x, y, now, { gap, hop }) 保罗、西拉、提摩太；
//   smoke(x, y, r, now, a) 没有轮廓的软烟，里面透暗红（red 小于 0.4 就是灰黑的烟）；mob(P, now, a) 红的人；coast(k) 从天上看的希腊海岸，TOWN 是各城的位置；trail(f, now, k, w) 一条走出去的金光；brazier(x, y, z, now, lit) 三脚火盆
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, FAIR, IRON, PAUL, RED, TIM, letterProps, scatter } from './philippians-1.js';

export { CLAY, FAIR, IRON, PAUL, RED, TIM, scatter };
export const SIL = '196,176,244', WARM = '255,232,180', STONE = '#2b3658';

const geo = (P) => P.map(([a, b]) => [36 + (a - 19.6) * 54, 26 + (41.7 - b) * 50]);
const LANDMASS = geo([[8, 62], [8, 44], [19.4, 41.9], [19.45, 41.2], [19.3, 40.5], [20, 39.75], [20.7, 39], [21.1, 38.35], [21.7, 38.36], [22.4, 38.4], [22.9, 38.18], [23, 38], [22.5, 38.08], [21.8, 38.28], [21.2, 37.9], [21.6, 37.4], [21.7, 36.85], [22.05, 37], [22.4, 36.45], [22.75, 36.8], [23.1, 36.5], [22.95, 37.2], [22.8, 37.55], [23.4, 37.35], [23.12, 37.9], [23.5, 37.98], [24.05, 37.68], [24, 38.2], [23.4, 38.5], [22.75, 38.85], [23.05, 39.05], [22.95, 39.35], [23.3, 39.2], [23.1, 39.5], [22.68, 40], [22.6, 40.45], [22.92, 40.62], [22.85, 40.4], [23.3, 40.2], [23.4, 39.95], [23.72, 39.95], [23.4, 40.25], [23.95, 39.97], [23.8, 40.22], [24.3, 40.12], [23.9, 40.38], [23.75, 40.72], [24.4, 40.92], [25.1, 40.95], [26, 40.8], [26.6, 40.6], [38, 40.9], [38, 62]]);
const ISLES = [[[23, 39], [23.5, 38.95], [24.2, 38.55], [24.55, 38], [24.2, 38.15], [23.5, 38.6]], [[24.6, 40.75], [24.75, 40.65], [24.65, 40.58], [24.52, 40.66]], [[25.1, 39.98], [25.4, 39.95], [25.3, 39.8], [25.05, 39.85]], [[24.3, 37.6], [24.5, 37.4], [24.4, 37.3]], [[25.4, 37.1], [25.6, 37], [25.45, 36.9]], [[20.4, 38.4], [20.75, 38.2], [20.6, 38.05], [20.35, 38.2]]].map(geo);
export const TOWN = Object.fromEntries(Object.entries({ thess: [22.98, 40.72], phil: [24.28, 41.03], amph: [23.84, 40.86], berea: [22.15, 40.5], lar: [22.4, 39.62], athens: [23.72, 38.02], corinth: [22.86, 37.86], delphi: [22.4, 38.52], patras: [21.85, 38.12], sparta: [22.35, 37.1], pella: [22.5, 40.85], west: [20.7, 40.9], ioan: [20.9, 39.7] }).map(([k, v]) => [k, geo([v])[0]]));

export const thessProps = (K0) => {
  const K = letterProps(K0), { g, ell, fill, ink, light, path, seg, at, haze, poly, box, paul, tileHouse, stoa, arch, torch, flame } = K;
  const soul = (x, y, r = 6, k = 0, c = WARM) => { if (k < 1) light(x, y, r, LAMP, 1 - k); if (k > 0) light(x, y, r * 1.08, c, k); };
  const trio = (x, y, now, { gap = 18, hop = 0, r = 8, a = 1 } = {}) => { const j = (n) => Math.abs(Math.sin(now * 5 + n)) * 1.8 * hop; haze(x, y, r * 5, 0.35 * a, PAUL); light(x - gap, y + 5 - j(1), r * 0.84, SIL, a); light(x + gap, y + 4 - j(2), r * 0.8, TIM, a); paul(x, y - j(0), r, now, a); };
  /** 港城：山坡、城墙、柱廊、一层层瓦顶、石砌的码头 */
  const portCity = (x, y, z = 1, lit = 1) => at(x, y, 0, () => {
    g.scale(z, z); const C = [[-196, 0], [-182, -30], [-134, -50], [-76, -72], [-18, -88], [34, -124], [86, -116], [128, -70], [176, -36], [196, 0]]; poly(C, '#16213f', PALE, 0.5, 1);
    for (let n = 1; n < 9; n++) { const [u, v] = C[n]; if (n < 8) { const [p, q] = C[n + 1]; poly([[u, v - 11], [p, q - 11], [p, q], [u, v]], '#22305a', LAMP, 0.8, 1); for (let m = 1; m < 6; m++) seg(lerp(u, p, m / 6), lerp(v, q, m / 6) - 11, lerp(u, p, m / 6), lerp(v, q, m / 6), LAMP, 0.3, 0.7); } box(u - 5, v - 14, 10, 16, '#26365f', LAMP, 0.9, 1); }
    for (const [a, b, w, h] of [[42, -92, 26, 16], [76, -88, 26, 16], [-50, -52, 28, 17], [62, -62, 28, 17], [98, -58, 28, 17], [-124, -26, 30, 17], [-88, -34, 30, 18], [70, -36, 30, 18], [106, -33, 30, 18], [142, -30, 26, 16], [150, -14, 28, 17], [-150, -13, 28, 17], [-112, -11, 30, 18], [-76, -11, 30, 18], [72, -11, 30, 18], [110, -10, 30, 18]]) tileHouse(a, b, w, h, lit);
    stoa(0, -28, 88, 42, 7, 0.95); box(-190, -9, 380, 16, '#26335a', LAMP, 0.9, 1.2); g.beginPath(); g.moveTo(-190, -1); g.lineTo(190, -1); for (let n = 0; n < 24; n++) { g.moveTo(-182 + n * 16, -9 + (n % 2) * 8); g.lineTo(-182 + n * 16, -1 + (n % 2) * 8); } ink(LAMP, 0.3, 0.7); arch(-34, -8, 24, 24); for (const e of [-150, -60, 20, 60, 150]) box(e - 2.5, -14, 5, 6, '#4a3428', CLAY, 0.9, 0.8);
  });
  /** 软烟：一团团化开的暗色，里面透暗红，没有边 */
  const smoke = (x, y, r, now, a = 1, red = 0.6) => { if (a <= 0.01) return; haze(x, y, r * 1.5, 0.8 * a * red, '196,54,44'); for (let n = 0; n < 9; n++) { const t = n * 2.4 + now * 0.1, q = r * (0.25 + 0.5 * ((n * 0.618) % 1)); haze(x + Math.cos(t) * q * 1.1, y + Math.sin(t * 1.1) * q * 0.7, r * (0.5 + 0.25 * ((n * 0.37) % 1)), 0.95 * a, red < 0.4 ? (n % 3 ? '20,20,32' : '104,102,126') : '15,8,14'); } haze(x + Math.sin(now * 0.4) * r * 0.2, y + r * 0.15, r * 0.7, 0.55 * a * red, '214,66,50'); };
  const mob = (P, now, a = 1, r = 6.4) => P.forEach(([x, y], n) => { haze(x, y, r * 5, 0.5 * a, RED); if (n % 2 === 0) torch(x + 11, y + 4, 0.9, now, a, n); light(x + Math.sin(now * 3 + n) * 1.2, y, r, RED, a); });
  const coast = (a = 1) => { g.fillStyle = '#0a1226'; g.fillRect(L, -400, R - L, 1100); g.beginPath(); for (let r = 0; r < 34; r++) for (let c = 0; c < 44; c++) { const x = L + c * 29 + (r % 2) * 14, y = -110 + r * 14; g.moveTo(x, y); g.quadraticCurveTo(x + 4, y - 2.4, x + 8, y); } ink(PALE, 0.13, 0.8); for (const P of [LANDMASS, ...ISLES]) { path(P); g.closePath(); ink(PALE, 0.1, 9); fill('#1d2b50'); ink(LAMP, 0.9 * a, 1.5); } for (const [x, y, h] of [[120, 118, 11], [134, 134, 12], [122, 152, 11], [144, 160, 10], [96, 92, 11], [108, 74, 10], [176, 104, 13], [158, 126, 10], [252, 44, 9], [290, 40, 9], [138, 246, 9], [154, 254, 9], [60, 60, 10], [340, 44, 9]]) { path([[x - h, y + h * 0.7], [x, y - h * 0.7], [x + h, y + h * 0.7]]); ink(PALE, 0.55, 1); seg(x, y - h * 0.7, x + h * 0.25, y + h * 0.4, PALE, 0.35, 0.8); } };
  const trail = (f, now, k, { w = 2.4, n = 10, sp = 0.2, head = true } = {}) => { if (k <= 0.01) return; const P = []; for (let m = 0; m <= 40; m++) if (m / 40 <= k) P.push(f(m / 40)); if (P.length > 1) { path(P); ink(GOLD, 0.28, w * 4); path(P); ink('255,226,158', 0.95, w); } K.flow(f, now, { k, n, sp, c: '255,248,224', r: w * 0.75 }); if (head) { const e = f(k); haze(...e, 32, 0.8); light(...e, 4.6, GOLD, 1); } };
  /** 三脚火盆，脚在 (x, y) */
  const brazier = (x, y, z, now, lit = 1) => at(x, y, 0, () => { g.scale(z, z); if (lit > 0.02) haze(0, -62, 100, 0.8 * lit, '244,150,70'); for (const e of [-1, 0, 1]) seg(e * 15, -34, e * 22, 0, '222,156,96', 1, 3); seg(-17, -14, 17, -14, '222,156,96', 0.8, 1.5); g.beginPath(); g.moveTo(-30, -46); g.quadraticCurveTo(-24, -28, 0, -28); g.quadraticCurveTo(24, -28, 30, -46); g.closePath(); fill('#5a3a26'); ink('222,156,96', 1, 1.8); for (const [a, b] of [[-20, -48], [-9, -51], [3, -50], [14, -51], [22, -47]]) { poly([[a - 7, b + 3], [a - 5, b - 3], [a + 2, b - 5], [a + 7, b], [a + 5, b + 4]], lit > 0.2 ? '#a2482a' : '#1c1a26', CLAY, 0.5, 0.9); } if (lit > 0.02) for (const [d, h, w, c] of [[-14, 32, 8, '226,104,60'], [13, 34, 8, '226,104,60'], [0, 54, 12, '244,150,70'], [-6, 30, 6, '255,214,120'], [6, 26, 6, '255,236,180']]) flame(d, -48, h * lit * (0.9 + 0.1 * Math.sin(now * 6 + d)), w, now * 4 + d, c, 0.92); });
  return { ...K, soul, trio, portCity, smoke, mob, coast, trail, brazier };
};

export const BEATS = [
  { at: '写信的是保罗、西拉', set: 'write', dur: 7.5, p: {} },
  { at: '希腊北部的港口城', set: 'port', dur: 7.5, p: {} },
  { at: '白白给的好意）和平安', set: 'grace', dur: 7, p: {} },
  { at: '在祷告的时候提到你们', set: 'pray', dur: 8, p: {} },
  { at: '爱的劳苦', set: 'three', dur: 8, p: {} },
  { at: '你们是被拣选的', set: 'chosen', dur: 7.5, p: {} },
  { at: '不只是凭着言语', set: 'power', dur: 7.5, p: {} },
  { at: '你们成了效法我们', set: 'follow', dur: 7.5, p: {} },
  { at: '在大患难', set: 'hard', dur: 7.5, p: {} },
  { at: '所有信的人的榜样', set: 'map', dur: 8, p: {} },
  { at: '从你们那里传响出去', set: 'sound', dur: 8, p: {} },
  { at: '我们什么都不用说了', set: 'already', dur: 7.5, p: {} },
  { at: '那些人自己在讲我们的事', set: 'tell', dur: 7.5, p: {} },
  { at: '你们又是怎样离开偶像', set: 'idols', dur: 8, p: {} },
  { at: '等候他的儿子从天上来', set: 'wait', dur: 7.5, p: {} },
  { at: '使他从死人中复活', set: 'risen', dur: 7.5, p: {} },
  { at: '脱离那要来的愤怒', set: 'wrath', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const FAR = scatter(20, L, R, 238, 262, 47, 30).filter(([x]) => x < -10 || x > 410);

const sets = (K0) => {
  const K = thessProps(K0), { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, water, dawn, moon, haze, ground, scene, fade, poly, box, lamp, people, glory, rays, feet, sack, chain, papyrus, inkpot, road, milestone, flow, voyage, tileHouse, arch, stoa, room, table, soul, trio, portCity, smoke, mob, coast, trail, brazier } = K;
  const far = (now, a = 0.6) => people(FAR, now, a, 4.2), hop = (now, on = 1) => Math.abs(Math.sin(now * 5)) * 1.8 * on;
  return {
    write({ s, now }) {
      scene(240, 1, 0.6); tileHouse(-80, 240, 96, 64, 0.4); tileHouse(486, 240, 96, 64, 0.4); room(200, 242, 316, 172, { now, hang: false }); box(64, 96, 40, 46, '#070d20', CLAY, 1, 1.6); for (const [x, y] of [[74, 106], [92, 116], [80, 130]]) { ell(x, y, 1.3, 1.3); fill(`rgba(${LAMP},0.9)`); }
      haze(320, 130, 130, 0.5, '244,176,96'); seg(296, 140, 348, 140, CLAY, 1, 4); lamp(324, 138, 1, now);
      papyrus(204, 152, 170, 74, { open: ramp(s, 0, 1.2), write: cl((s - 1) / 6.2) * 0.8, pen: ramp(s, 1, 1.4) }); table(204, 202, 190, 36); inkpot(286, 200, 0.9); const n = 0.6 * Math.sin(now * 1.4); light(78, 214 + n, 8.4, SIL, 1); light(336, 214 - n, 8, TIM, 1); jar(110, 240, 30, 0.8);
    },
    port({ s, now }) {
      sky(1); moon(352, 34, 0.9, 0); hills(176, L, R, 0.8); g.fillStyle = '#111a33'; g.fillRect(L, 172, 260, 40); g.fillRect(360, 172, R - 360, 40); portCity(196, 200, 1.06, 0.2 + 0.8 * ramp(s, 0.4, 4.5)); water(1, 7, 0.03, 192); const k = ramp(s, 0, 6.6);
      voyage(lerp(430, 292, k), 232, 0.72, now, 1 - 0.6 * k, -1); voyage(74, 240, 0.5, now, 0.05); haze(196, 150, 200, 0.4 * ramp(s, 2, 6), '244,176,96'); [[150, 184], [172, 186], [214, 185], [238, 186], [262, 184]].forEach(([x, y], n) => light(x, y + Math.sin(now + n) * 0.6, 4.4, LAMP, ramp(s, 0.4 + n * 0.6, 1.4 + n * 0.6)));
    },
    grace({ s, now }) {
      const H = 212, d = ramp(s, 1, 6.4); scene(H, 1 - 0.4 * d, 0.4); dawn(0.5 * d); haze(200, 20, 230, 0.8 * d); [[-160, 96, 76], [-50, 92, 82], [64, 104, 92], [200, 116, 104], [334, 104, 92], [450, 92, 80], [560, 96, 76]].forEach(([x, w, h]) => tileHouse(x, H, w, h, lerp(0.15, 1, d))); jar(130, H + 8, 30); jar(272, H + 8, 26);
      for (let n = 0; n < 60; n++) { const x = ((n * 61.8) % 460) - 30, t = (now * 0.13 + n * 0.618) % 1, y = lerp(-50, 246, t); if (t > ramp(s, 0, 3.4) + 0.02) continue; ell(x + Math.sin(t * 5 + n) * 5, y, 1.7, 1.7); fill(`rgba(255,232,170,${Math.min(1, t * 8, (1 - t) * 8)})`); }
      [[46, 232], [76, 244], [110, 236], [176, 234], [206, 248], [236, 236], [306, 246], [334, 234], [364, 244]].forEach(([x, y], n) => soul(x, y + Math.sin(now + n) * 0.6, 6.4, ramp(s, 1.4 + n * 0.35, 3 + n * 0.35)));
    },
    pray({ s, now }) {
      sky(1); hills(206, L, R, 0.8); ground(206, 0.4); portCity(312, 206, 0.46, 0.5); poly([[L, 330], [L, 206], [40, 200], [104, 204], [140, 220], [170, 262], [184, 330]], '#1a2647', PALE, 0.9, 1.4); trio(76, 192, now, { gap: 22 });
      // 每提到一个人，就有一颗星在那座城上面亮起来
      const P = [[222, 88], [246, 58], [268, 94], [288, 46], [308, 78], [332, 52], [348, 90], [368, 66], [256, 122], [326, 114]]; P.forEach(([x, y], n) => { const t0 = 0.2 + n * 0.5, k = cl((s - t0) / 1.8), q = ease(k), X = lerp(76, x, q), Y = lerp(182, y, q) - Math.sin(Math.PI * q) * 30; if (k <= 0) return; for (let m = 1; m < 6 && k < 1; m++) { const u = Math.max(0, q - m * 0.05); ell(lerp(76, x, u), lerp(182, y, u) - Math.sin(Math.PI * u) * 30, 2 - m * 0.3, 2 - m * 0.3); fill(`rgba(255,226,158,${0.8 - m * 0.13})`); } haze(X, Y, 26, 0.7); light(X, Y, 3.6, GOLD, 1); if (k >= 1) { const w = 9 + 2 * Math.sin(now * 2 + n); seg(X - w, Y, X + w, Y, GOLD, 0.9, 0.9); seg(X, Y - w, X, Y + w, GOLD, 0.9, 0.9); } }); haze(312, 180, 90, 0.7 * ramp(s, 4, 7)); people([[262, 218, 1], [290, 226, 2], [322, 220, 3], [354, 226, 4]], now, 1, 4.6);
    },
    three({ s, now }) {
      const H = 230; scene(H, 0.9, 0.5); const a = ramp(s, 0, 2.4), b = ramp(s, 2.2, 4.8), c = ramp(s, 4.6, 6.4);
      // 工：一层层砌起来的墙
      haze(62, 180, 80, 0.6 * a); for (let n = 0; n < 12; n++) { const r = Math.floor(n / 3), k = ramp(a * 13, n, n + 1.4); if (k <= 0) continue; const X0 = 14 + [0, 38, 64][n % 3] + (r % 2 ? [0, -12, 6][n % 3] : 0), X1 = 14 + [38, 64, 98][n % 3] + (r % 2 ? [-12, 6, 0][n % 3] : 0), Y1 = H - r * 19 - (1 - k) * 30; poly([[X0 + 1, Y1 - 17], [X0 + 5, Y1 - 19], [X1 - 5, Y1 - 18], [X1 - 1, Y1 - 15], [X1 - 1, Y1 - 3], [X1 - 5, Y1], [X0 + 4, Y1], [X0 + 1, Y1 - 4]], STONE, k < 1 ? GOLD : LAMP, 1, 1.3); } soul(18, 134, 6.4, a); soul(108, 144, 6.4, a);
      // 劳苦：背着粮袋一趟趟送到人家门口
      tileHouse(236, H, 68, 72, 0.2 + 0.8 * b); for (let n = 0; n < 3; n++) { const k = ramp(b * 3, n, n + 1), x = lerp(146, 188 - n * 17, k); if (k > 0) sack(x + 4, H + 6 + (n % 2) * 5, 0.72); } { const x = lerp(140, 172, (b * 3) % 1 || (b >= 1 ? 1 : 0)); soul(x, 192 - hop(now, b > 0 && b < 1 ? 1 : 0), 7, b); }
      // 忍耐：风一直吹，灯没有灭
      table(344, H - 46, 82, 46); at(344, H - 49, 0, () => { K.lamp(0, 0, 1.15, now * 2.4, 0.55 + 0.45 * c); }); for (let n = 0; n < 7; n++) { const t = (now * 0.5 + n * 0.37) % 1, y = 118 + n * 9, x = lerp(410, 280, t); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y - 4, x + 30, y + 1); ink(PALE, 0.7 * Math.sin(Math.PI * t), 1.3); } haze(322, 166, 70, 0.7 * c, '244,176,96'); [[290, 248], [322, 252], [356, 248], [386, 252]].forEach(([x, y]) => soul(x, y, 6, c)); far(now);
    },
    chosen({ s, now }) {
      scene(240, 0.8, 0.4); haze(200, -20, 240, 0.7 * ramp(s, 0.4, 3)); for (const y of [168, 222]) { box(18, y, 364, 7, '#5a4030', CLAY, 1, 1.4); for (const x of [40, 200, 360]) box(x - 4, y + 7, 8, y > 200 ? 30 : 47, '#4a3428', CLAY, 0.9, 1.1); }
      const P = []; for (let r = 0; r < 2; r++) for (let n = 0; n < 6; n++) P.push([54 + n * 60, 168 + r * 54, [1, 3, 4, 6, 9, 11].indexOf(r * 6 + n)]); // 架上一排没点的灯；光落下来，这几盏被提起来点着
      P.forEach(([x, y, i]) => { const k = i < 0 ? 0 : ramp(s, 0.7 + i * 0.75, 2 + i * 0.75); if (k > 0) { for (let m = 0; m < 9; m++) { const t = (now * 0.4 + m / 9) % 1; ell(x + Math.sin(m * 2 + t * 4) * 4, lerp(-40, y - 26, t), 1.6, 1.6); fill(`rgba(255,226,158,${0.75 * k * Math.sin(Math.PI * t)})`); } } lamp(x, y - 14 * k, 0.98, now + x, k); });
    },
    power({ s, now }) {
      const H = 244; scene(H, 0.7, 0.4); for (const x of [-60, 460]) tileHouse(x, 226, 100, 70, 0.4); const lit = ramp(s, 2.8, 4.6), k = ramp(s, 0.2, 2); trio(76, 176, now, { gap: 21, r: 9 }); // 说出来的话先是几点火星；落进冷炭里，整盆火起来
      for (let m = 0; m < 3; m++) flow((t) => [lerp(92, 222, t), lerp(172, 176, t) - Math.sin(Math.PI * t) * (26 + m * 12)], now, { n: 6, k, sp: 0.3, ph: m * 0.13, r: 2.1 }); brazier(226, H + 4, 1.35, now, lit); haze(226, 60, 200, 0.6 * lit); flow((t) => [226 + Math.sin(t * 9) * 14, lerp(-50, 130, t)], now, { n: 14, k: lit, sp: 0.35 });
      [[140, 246], [168, 262], [290, 226], [318, 210], [346, 226], [306, 254], [338, 256], [374, 246], [372, 208]].forEach(([x, y], n) => soul(x, y, 6.6, ramp(s, 3.6 + n * 0.2, 5 + n * 0.2))); far(now, 0.4);
    },
    follow({ s, now }) {
      sky(1); hills(200, L, R, 0.8); poly([[L, 330], [L, 252], [60, 246], [150, 214], [230, 160], [300, 118], [352, 100], [420, 108], [560, 170], [R, 214], [R, 330]], '#18233f', PALE, 0.8, 1.4); const f = (t) => [lerp(10, 344, t) + Math.sin(t * 9) * 20, lerp(262, 98, ease(t) * 0.6 + t * 0.4)], k = lerp(0.12, 1, cl(s / 7)); road(f, (t) => lerp(15, 6, t), { n: 24 });
      // 最前面是金光，后面三个人踩着它的脚印，再后面一串人踩着三个人的脚印
      haze(...f(Math.min(1, k)), 90, 0.8); const q = (d) => cl(k - d); for (let n = 0; n < 30; n++) { const t = n / 30; if (t > k) break; const [x, y] = f(t); ell(x + (n % 2 ? 4 : -4), y + (n % 2 ? 1.6 : -1.6), 2.6, 1.5); fill('rgba(255,226,158,0.95)'); }
      { const [x, y] = f(q(0)); glory(x, y - 12, 10, now); } [[0.13, PAUL, 7.6], [0.19, SIL, 6.6], [0.25, TIM, 6.4]].forEach(([d, c, r]) => { if (k < d - 0.1) return; const [x, y] = f(q(d)); light(x, y - 9 - hop(now + d * 9, k < 1), r, c, 1); }); [0.34, 0.4, 0.46, 0.52, 0.58, 0.64, 0.7].forEach((d, n) => { const j = ramp(k, d - 0.05, d + 0.03); const [x, y] = f(q(d)); light(x, y - 8 - hop(now + n, k < 1), 5.8, LAMP, j); }); people([[70, 268, 1], [330, 210, 2], [370, 190, 3]], now, 0.5, 4);
    },
    hard({ s, now }) {
      const H = 238; scene(H, 0.4, 0.4); tileHouse(-110, H, 90, 64, 0.1); tileHouse(510, H, 90, 64, 0.1); const w = ramp(s, 0, 2), j = ramp(s, 2.4, 5.4); room(200, H, 214, 140, { now, lit: 0.3 + 0.7 * j }); haze(200, 200, 150, 0.8 * j);
      mob([[58, 206], [28, 232], [66, 252], [-14, 214], [-50, 240], [342, 206], [372, 232], [336, 254], [414, 214], [450, 240]].map(([x, y]) => [x + (x < 200 ? -46 : 46) * (1 - w), y]), now, 1, 6.6); for (let n = 0; n < 8; n++) { const e = n % 2 ? 1 : -1, t = (now * 0.55 + n * 0.27) % 1, x = 200 + e * lerp(150, 112, t), y = lerp(190, 214, t) - Math.sin(Math.PI * t) * 36 - (n % 3) * 10; poly([[x - 5, y], [x - 2, y - 4], [x + 3, y - 4], [x + 5, y + 1], [x, y + 4]], '#59617e', PALE, w, 1.1); }
      flow((t) => [200 + Math.sin(t * 7) * 18, lerp(98, 210, t)], now, { n: 12, k: ramp(s, 2, 3.6), sp: 0.35, r: 2 }); [[118, 222], [144, 206], [170, 222], [200, 208], [230, 222], [256, 206], [282, 222]].forEach(([x, y], n) => { const q = ramp(s, 2.6 + n * 0.3, 4 + n * 0.3); soul(x, y - Math.abs(Math.sin(now * 2.6 + n)) * 9 * q, 6.8, q); });
    },
    map({ s, now }) {
      coast(); const T = TOWN, A = T.thess, k = ramp(s, 0.2, 1.6); haze(...A, 60 + 50 * k, 0.9 * k); Object.entries(T).forEach(([name, [x, y]], n) => { if (name === 'thess') return; const d = Math.hypot(x - A[0], y - A[1]), q = ramp(s, 1.4 + d / 48, 2.6 + d / 48); haze(x, y, 26, 0.7 * q); tileHouse(x - 7, y + 1, 13, 10, q); tileHouse(x + 7, y + 4, 15, 11, q); haze(x, y - 2, 20, 0.6 * q); if (q > 0.02) { for (let m = 1; m < 9; m++) if (m / 9 < q) { ell(lerp(A[0], x, m / 9), lerp(A[1], y - 8, m / 9), 1.3, 1.3); fill('rgba(255,226,158,0.8)'); } } });
      { const [x, y] = A; tileHouse(x - 15, y + 2, 19, 14, k); tileHouse(x + 14, y + 1, 19, 14, k); tileHouse(x, y + 8, 24, 18, k); haze(x, y - 2, 46, 0.9 * k); }
    },
    sound({ s, now }) {
      sky(1); hills(150, L, R, 0.9); ground(152, 0.3); poly([[L, 330], [L, 168], [-40, 170], [24, 186], [44, 214], [20, 330]], '#0b1329', PALE, 0.5, 1); for (let n = 0; n < 12; n++) { const y = 182 + n * 9; seg(-140 + (n % 3) * 40, y, -112 + (n % 3) * 40, y, PALE, 0.35, 0.9); seg(-20 + (n % 3) * 9, y + 3, 2 + (n % 3) * 7, y + 3, PALE, 0.35, 0.9); } portCity(76, 176, 0.62, 1); const k = cl((s - 0.6) / 6.4);
      const f = (t) => [lerp(118, 470, t), 196 + 70 * t * t - Math.sin(t * 6) * 9], h = (t) => [lerp(140, 480, t), 184 - 22 * t + Math.sin(t * 7) * 5]; road(h, (t) => lerp(6, 3.4, t)); road(f, (t) => lerp(9, 17, t)); milestone(196, 226, 22); milestone(306, 256, 30);
      [[222, 192, 34, 24, 0.24, 0], [276, 164, 30, 20, 0.36, 1], [330, 186, 32, 22, 0.52, 1], [262, 250, 44, 32, 0.4, 0], [346, 216, 40, 28, 0.6, 0], [376, 160, 28, 18, 0.68, 1], [500, 250, 54, 40, 0.95, 0], [470, 176, 34, 22, 0.95, 1]].forEach(([x, y, w, v, t]) => tileHouse(x, y, w, v, ramp(k, t - 0.05, t + 0.08)));
      trail(f, now, k, { w: 2.8 }); trail(h, now, k, { w: 2 }); haze(112, 186, 50, 0.9); for (let n = 0; n < 4; n++) { const t = (now * 0.35 + n / 4) % 1; g.beginPath(); g.arc(112, 190, 14 + t * 46, -0.7, 0.75); ink(GOLD, 0.8 * (1 - t), 1.8); } { const x = lerp(20, -90, k); at(x, 236, 0, () => { haze(0, 0, 40, 0.6); g.scale(-0.42, 0.42); K.ship({ sail: 1 }); }); }
    },
    already({ s, now }) {
      const H = 210; sky(1); hills(H - 4, L, R, 0.7); ground(H, 0.5); stoa(110, H, 200, 104, 7, 0.75); tileHouse(-60, H, 90, 66, 0.6); tileHouse(270, H, 86, 66, 0.7); tileHouse(370, H, 84, 60, 0.6); tileHouse(480, H, 90, 66, 0.5); const k = ramp(s, 0.2, 3), q = ramp(s, 2.4, 5); road((t) => [lerp(R, 270, t), 254 - t * 2], () => 11, { n: 30 });
      // 三个人刚走进一座别的城，城里的人已经在讲了
      const P = [[42, 230], [70, 218], [100, 232], [132, 220], [60, 250], [92, 256], [126, 250], [160, 236]]; haze(98, 230, 110, 0.6); P.forEach(([x, y], n) => { soul(x, y, 6.4, 0.9); const [u, v] = P[(n * 3 + 1) % 8]; flow((t) => [lerp(x, u, t), lerp(y, v, t) - Math.sin(Math.PI * t) * 20], now, { n: 3, sp: 0.4, ph: n * 0.21, r: 1.8 }); }); trio(lerp(440, 300, k), 242, now, { gap: 20, hop: k < 1 ? 1 : 0 }); for (const n of [2, 6, 7]) flow((t) => [lerp(P[n][0], 278, t), lerp(P[n][1], 244, t) - Math.sin(Math.PI * t) * 24], now, { n: 6, k: q, sp: 0.28, ph: n * 0.17, r: 2.2 });
    },
    tell({ s, now }) {
      scene(222, 0.8, 0.5); brazier(200, 268, 0.72, now, 0.9); [[64, 234, 1], [98, 252, 2], [132, 238, 3], [270, 240, 4], [302, 252, 5], [338, 234, 6], [152, 262, 2], [252, 262, 3]].forEach(([x, y, t]) => soul(x, y + Math.sin(now + t) * 0.7, 6.4, 0.6)); const a = ramp(s, 0.4, 2.2), k = ramp(s, 1.4, 6.4); // 他们讲起来，火光上面浮出那一天：城门口，三个人走进来
      for (const [x, y] of [[98, 246], [302, 246]]) flow((t) => [lerp(x, 200, t), lerp(y, 160, t)], now, { n: 6, k: a, sp: 0.35, r: 1.8, ph: x * 0.01 }); haze(200, 104, 180, 0.5 * a, '244,176,96'); fade(a, () => { poly([[58, 156], [70, 118], [112, 84], [162, 62], [226, 60], [286, 80], [330, 118], [344, 156]], 'rgba(30,38,72,0.92)', CLAY, 0.4, 1); tileHouse(140, 112, 34, 22, 1); tileHouse(178, 98, 34, 22, 1); tileHouse(214, 88, 34, 22, 1); tileHouse(250, 102, 40, 24, 1); tileHouse(290, 116, 30, 20, 0.4); box(112, 118, 176, 36, '#25325a', CLAY, 1, 1.4); for (let n = 0; n < 11; n++) seg(118 + n * 16, 118, 118 + n * 16, 154, CLAY, 0.25, 0.8); arch(200, 156, 48, 50, { inside: 'rgba(250,196,110,0.75)' }); for (const x of [112, 288]) box(x - 9, 104, 18, 52, '#25325a', CLAY, 1, 1.4); }); trio(lerp(76, 200, k), 150, now, { gap: 13, r: 6, hop: k < 1 ? 1 : 0, a });
    },
    idols({ s, now }) {
      const H = 220; sky(0.9); hills(H - 6, L, R, 0.6); ground(H, 0.6); const k = ramp(s, 1.2, 6.6), out = ramp(s, 0.6, 3.6); haze(342, 140, 190, 0.45 + 0.55 * k); rays(342, 140, 26, 44, now, 0.5 + 0.5 * k); glory(342, 140, 17, now); haze(76, 170, 110, 0.35 * (1 - out), RED);
      // 三块立起来拜的石头，前面摆着香；人一个个转过身，朝亮的那边走，香断了
      [[24, 92], [78, 116], [132, 86]].forEach(([x, h], n) => { const w = 15 + n * 1.5, c = out > 0.6 ? '#2e3654' : '#4a4658'; box(x - w - 7, H - 12, w * 2 + 14, 14, '#2b3352', PALE, 1, 1.3); box(x - w, H - h, w * 2, h - 12, c, PALE, 0.95, 1.5); box(x - w - 4, H - h - 8, w * 2 + 8, 9, c, PALE, 0.95, 1.4); for (const e of [-0.45, 0, 0.45]) seg(x + e * w, H - h + 26, x + e * w, H - 16, PALE, 0.25, 0.9); { const q = 1 - 0.75 * out; g.beginPath(); g.moveTo(x - w, H - h + 6); g.quadraticCurveTo(x, H - h + 34, x + w, H - h + 6); ink('150,196,128', q, 2); for (let m = 0; m < 7; m++) { const t = (m + 0.5) / 7; K.leaf(lerp(x - w, x + w, t), H - h + 6 + 28 * 2 * t * (1 - t), m * 1.3, 0.62, '150,196,128', q); } } K.bowl(x, H + 14, 13, '236,120,60', 1 - out); for (let m = 0; m < 9; m++) { const t = (now * 0.16 + m / 9) % 1; haze(x + Math.sin(t * 8 + n) * 7, H - t * 90, 9 + t * 10, 0.4 * (1 - out) * (1 - t), PALE); } });
      [[44, 242, 210], [70, 254, 238], [98, 240, 262], [124, 256, 286], [150, 242, 308], [22, 258, 184], [0, 244, 160]].forEach(([x, y, u], n) => { const q = ramp(s, 1 + n * 0.32, 4.6 + n * 0.32), X = lerp(x, u, q); soul(X, y - hop(now + n, q > 0 && q < 1 ? 1 : 0), 6.8, q); });
    },
    wait({ s, now }) {
      sky(1); K.clouds(0.9, 90 * ramp(s, 1, 6)); const k = ramp(s, 1.4, 6.6); haze(200, 6, 230, k); rays(200, 20, 24, 60, now, k); light(200, 20, 13, GOLD, k); [[-120, 226, 100, 56], [-10, 232, 90, 50], [410, 232, 90, 50], [520, 226, 100, 56]].forEach(([x, y, w, h]) => tileHouse(x, y + 20, w, h, 0.4));
      box(56, 196, 288, 140, '#1c2849', PALE, 1, 1.6); box(46, 186, 308, 12, '#2a3966', PALE, 1, 1.4); for (const x of [104, 264]) { box(x, 220, 32, 38, `rgba(250,196,110,0.55)`, CLAY, 1, 1.4); } g.beginPath(); for (let r = 1; r < 6; r++) { g.moveTo(56, 198 + r * 17); g.lineTo(344, 198 + r * 17); } ink(PALE, 0.16, 0.9); jar(66, 186, 30); lamp(326, 186, 0.95, now); // 平屋顶上守夜的人，一直朝天看
      [[92, 170], [118, 176], [144, 168], [172, 176], [200, 170], [228, 176], [256, 168], [282, 175]].forEach(([x, y], n) => soul(x, y - 3 * k + Math.sin(now + n) * 0.6, 6.8, ramp(s, 2.4 + n * 0.2, 4.6 + n * 0.2)));
    },
    risen({ s, now }) {
      const H = 226; sky(0.9); const d = ramp(s, 3.4, 7); dawn(0.55 * d); ground(H, 0.6); poly([[L, H], [L, 120], [-60, 96], [20, 70], [96, 48], [170, 40], [250, 54], [312, 88], [350, 140], [372, H]], '#1f2b4e', PALE, 0.95, 1.7); g.beginPath(); for (let n = 0; n < 16; n++) { const x = -80 + n * 27, y = 100 + ((n * 37) % 90); g.moveTo(x, y); g.lineTo(x + 14, y + 8); g.lineTo(x + 22, y + 3); } ink(PALE, 0.3, 1);
      const o = ramp(s, 1.8, 3.8), k = ramp(s, 3, 6); haze(150, 168, 150, 0.95 * k); poly([[112, H], [112, 142], [126, 128], [174, 128], [188, 142], [188, H]], '#060a16', LAMP, 1, 2); if (k > 0) { g.fillStyle = `rgba(255,214,140,${0.5 * k})`; g.fillRect(114, 142, 72, H - 142); } // 灭了的圈留在里面；石头滚开，光再亮，走出来
      const X = lerp(150, 246, ramp(s, 5, 7.2)), Y = lerp(196, 186, k); ring(150, 196, 10, PALE, 0.95 * (1 - k), 1.8); if (k > 0) { rays(X, Y, 20, 38, now, k); glory(X, Y, 14, now, k); }
      const rx = lerp(150, 52, o); at(rx, H - 40, -(150 - rx) / 40, () => { ell(0, 0, 42, 42); fill('#33406a'); ink(LAMP, 1, 1.8); for (const [a, b, c, d] of [[-24, -18, -10, -22], [-6, -30, 8, -26], [12, -14, 26, -10], [-30, 4, -18, 8], [-8, 0, 6, 5], [14, 12, 28, 8], [-20, 24, -6, 20], [4, 28, 16, 25], [-2, -12, 5, -10]]) seg(a, b, c, d, LAMP, 0.4, 1.1); }); seg(L, H, R, H, PALE, 0.6, 1.4);
    },
    wrath({ s, now }) {
      const H = 226, c = ramp(s, 0, 3.6), k = ramp(s, 2, 6.4); scene(H, 0.4, 0.5); tileHouse(-70, H, 92, 66, 0.7); tileHouse(40, H, 96, 70, 0.4 + 0.6 * k); for (const [x, y, r] of [[420, 60, 90], [380, 120, 80], [440, 180, 90], [350, 40, 60], [520, 110, 120], [640, 100, 140], [640, 200, 130], [360, 196, 56]]) smoke(x + 90 * (1 - c) + 24 * k, y, r, now + x, 1, 0.9); // 暗红的烟压过来，金光站在中间；人都到了它后面
      haze(236, 160, 150, 0.95 * ramp(s, 1.2, 3)); rays(236, 160, 24, 46, now, k); glory(236, 160, 16, now, ramp(s, 0.8, 2)); for (let n = 0; n < 30; n++) { const y = -60 + n * 12, x = 286 + Math.sin((n / 29) * Math.PI) * 20; haze(x, y, 34, 0.26 * k); }
      [[288, 206, 60], [306, 230, 84], [282, 246, 108], [322, 214, 132], [330, 248, 156], [300, 190, 40], [262, 238, 178]].forEach(([x, y, u], n) => { const q = ramp(s, 1.8 + n * 0.3, 4.6 + n * 0.3); soul(lerp(x, u, q), lerp(y, 222 + (n % 3) * 13, q) - hop(now + n, q > 0 && q < 1 ? 1 : 0), 6.8, q); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
