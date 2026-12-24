// 《道德经》第 68 章的画面：从战车上下来、和士兵围着火吃饭的将领；对岸怎么骂，灯火都不晃的人；把桥板收走、敌人只好回去；站在台阶底下请人的人；窄路上让对面牛车先过的人；大家一起拉动的粗木头；绕着天的中间转的星星和路上古人的脚印。没有情节，只画经文说的关系。
// 和第 1 到 29、66、67 章同一套说法：照着道做事的人 = 金光点，士兵、百姓 = 蓝白光点；敌人 = 红光点；要争的人 = 橙色光点。
// 这一章自己的说法：不发怒 = 一点不晃的灯火；自古走来的路 = 旧脚印。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, HOT, RED, STRAW, WARM } from './tao-te-ching-30.js';
import { props } from './tao-te-ching-66.js';

export const BEATS = [
  { at: '不逞威武', set: 'camp', dur: 7.5, p: {} },
  { at: '善于打仗的人不发怒', set: 'shout', dur: 7.5, p: {} },
  { at: '不跟敌人正面交锋', set: 'bridge', dur: 8, p: {} },
  { at: '善于用人的人', set: 'steps', dur: 8, p: {} },
  { at: '这叫作不争的德', set: 'carts', dur: 8, p: {} },
  { at: '借用别人的力量', set: 'log', dur: 7.5, p: {} },
  { at: '这叫作合乎天', set: 'stars', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

// 绕着天的中间转的星星：[离中间多远, 起始角, 大小, 拖多长]
const WHEEL = (() => { const q = seeded(6803); return Array.from({ length: 92 }, (_, n) => [16 + n * 5.2 + q() * 4, q() * TAU, 0.9 + q() * 1.3, 0.35 + q() * 0.4]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, moon, path, rage, seg, sky, spokes } = K, P = props(K);
  const { campfire, ground, haze, house, lamp, man, ox, plank, rival, sage, shade, sides, soldier, spear, step, stream, tent, terrace, tufts } = P;
  const bowl = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); ell(0, -9, 10, 5, 0, Math.PI, TAU); fill(`rgb(${STRAW})`); g.beginPath(); g.moveTo(-12, -9); g.quadraticCurveTo(-10, 0, -4, 0); g.lineTo(4, 0); g.quadraticCurveTo(10, 0, 12, -9); g.closePath(); fill('#6b4a3c'); ink(CLAY, 1, 1.4); });
  /** 牛车，牛头朝 dir；车上堆着粮袋 */
  const cart = (x, y, z, now, moving, dir, c) => at(x, y, 0, () => { g.scale(z * dir, z); ox(62, 0, 0.72, moving ? now * 5 : 0.6); seg(-6, -22, 48, -30, CLAY, 1, 2.4); for (const dx of [-34, -14, 6]) P.sack(dx, -26, 0.85); P.box(-48, -27, 66, 7, '#5b4534', CLAY, 1, 1.3); ell(-15, -14, 14, 14); fill('rgba(17,24,48,0.7)'); spokes(-15, -14, 14, moving ? now * 2.4 : 0.3, c, 1); });
  return {
    // 从战车上下来，坐到火堆边
    camp: ({ s, now, half }) => {
      sky(); hills(196, L, R, 0.8); ground(196); tufts(214, 294, half); for (const [x, y, z] of [[322, 208, 0.9], [388, 214, 1], [500, 212, 1.1], [620, 216, 1.1], [-130, 212, 1.1], [-260, 214, 1.1]]) tent(x, y, z);
      shade(96, 238, 82, 6); const roll = ramp(s, 0.6, 2.2), bx = 56, w = 60 * (1 - roll); seg(bx, 216, bx, 104, CLAY, 1, 2.4); // 车上的旗，先飘着，后来卷起来
      if (roll < 0.95) { g.beginPath(); g.moveTo(bx, 108); for (let u = 0; u <= 1.01; u += 0.1) g.lineTo(bx + w * u, 108 + Math.sin(now * 2.4 - u * 5) * 4 * u); for (let u = 1; u >= -0.01; u -= 0.1) g.lineTo(bx + w * u, 146 + Math.sin(now * 2.4 - u * 5) * 4 * u); g.closePath(); fill('#8e3f4c'); ink(RED, 1, 1.3); } else { P.box(bx - 4, 107, 8, 40, '#8e3f4c', RED, 1, 1.3); for (const y of [116, 137]) seg(bx - 4, y, bx + 4, y, WARM, 1, 1.4); }
      { const z = 1.05; K.horse(76 + 66 * z, 236 - 5 * z, z * 0.72, 1.5, 1, ['#1c2947', PALE, '226,104,80']); K.horse(76 + 58 * z, 236, z * 0.74, 0.4); at(76, 236, 0, () => { g.scale(z, z); seg(8, -20, 62, -27, GOLD, 1, 2); path([[-21, -20], [19, -20], [21, -40], [15, -40], [12, -32], [-19, -32]]); g.closePath(); fill('#4a3f58'); ink(GOLD, 1, 1.5); for (let q = -15; q < 13; q += 6) seg(q, -31, q, -21, GOLD, 0.45, 0.8); ell(0, -14, 14, 14); fill('rgba(17,24,48,0.6)'); spokes(0, -14, 14, 0.3, GOLD, 1); }); }
      campfire(256, 252, 26, now); const S = [[212, 252], [224, 266], [256, 272], [288, 264], [302, 248], [282, 234]]; S.forEach(([x, y], n) => { man(x, y, 5.6); bowl(x + (x < 256 ? 10 : -10), y + 6, 0.5); });
      for (let n = 0; n < 4; n++) spear(336 + n * 9, 262, 44, -0.16 + n * 0.1, n % 2); seg(326, 240, 372, 240, CLAY, 1, 2.2);
      const t = ramp(s, 1.2, 4.6), x = lerp(76, 232, t), y = t < 0.2 ? lerp(186, 252, t / 0.2) : lerp(252, 236, (t - 0.2) / 0.8); sage(x, y + step(now, 0, t > 0.2 && t < 1 ? 1 : 0), 7.5, now); if (s > 4.8) bowl(x + 11, y + 6, 0.55 * ramp(s, 4.8, 5.4));
    },
    // 对岸又喊又骂，灯火一点不晃
    shout: ({ s, now, half }) => {
      sky(); hills(186, L, R, 0.8); ground(186); tufts(204, 294, half); stream((y) => 214 - (y - 186) * 0.1, (y) => 252 + (y - 186) * 0.22, 186, 330, now); const tired = ramp(s, 5, 6.8);
      for (let n = 0; n < 8; n++) { const x = 296 + (n % 4) * 27 + (n > 3 ? 12 : 0), y = n > 3 ? 248 : 214, hop = Math.abs(Math.sin(now * 5 + n)) * 5 * (1 - tired); spear(lerp(x + 7, x - 14, tired), lerp(y + 9, y + 14, tired) - hop, 38, lerp(0.05, 1.5, tired), n % 2); man(x, y - hop + 3 * tired, 5.6, 1 - 0.35 * tired, RED); if (n % 3 === 0) rage(x, y - hop, 0.8 * (1 - tired)); }
      for (let n = 0; n < 6; n++) { const u = (now * 0.42 + n / 6) % 1; g.beginPath(); g.arc(300, 226, 20 + u * 150, Math.PI * 0.94, Math.PI * 1.1); ink(RED, (1 - tired) * Math.sin(Math.PI * u) * 0.95, 2.2); }
      shade(122, 252, 60, 6); lamp(150, 254, 1.7, 0, 1); sage(96, 234, 9, now); for (const [x, y, n] of [[40, 226, 1], [54, 250, 2], [22, 244, 3], [-60, 236, 4]]) man(x + (1 - tired) * Math.sin(now * 9 + n) * 1.5, y, 5.6);
    },
    // 把桥板一块块收走，敌人过不来
    bridge: ({ s, now }) => {
      sky(); moon(58, 34, 1); hills(206, L, R, 0.8); const edge = [[L, 210], [148, 210], [154, 226], [150, 400]], far = [[254, 400], [250, 226], [256, 210], [R, 210]]; path([...edge, [L, 400]]); g.closePath(); fill('#1a2546'); path([...far, [R, 400]]); g.closePath(); fill('#1a2546');
      g.fillStyle = '#28518c'; g.fillRect(151, 246, 102, 200); path(edge); ink(PALE, 0.95, 1.6); path(far); ink(PALE, 0.95, 1.6); seg(152, 246, 252, 246, LAMP, 1, 1.5); for (let n = 0; n < 9; n++) { const x = 154 + ((n * 31 + now * 16) % 78); seg(x, 253 + (n % 4) * 9, x + 18, 253 + (n % 4) * 9, LAMP, 0.6, 1.1); }
      for (const [x, y, z] of [[30, 212, 1], [-90, 212, 1.2], [-230, 212, 1.1]]) house(x, y, z); for (const x of [168, 202, 236]) seg(x, 214, x, 262, CLAY, 1, 4);
      for (let n = 0; n < 5; n++) { const d = 0.5 + (4 - n) * 0.72, t = ramp(s, d, d + 0.8); plank(lerp(150 + n * 21, 72, t), lerp(204, 203 - (4 - n) * 7, t) - Math.sin(Math.PI * t) * 26, lerp(20, 44, t), 0, 0, 6); }
      const k = cl((s - 0.5) / 3.6); sage(lerp(224, 132, k), 194 + step(now, 0, k < 1 ? 1 : 0), 7.5, now);
      const come = ramp(s, 0, 4), back = ramp(s, 5, 7.8); for (let n = 0; n < 16; n++) soldier(lerp(400, 270, come) + n * 24 + back * 74 + (n % 2) * 4, 198 + step(now, n, s < 4 || (s > 5 && s < 7.8) ? 1 : 0), RED, { h: 40, rot: lerp(-0.2, 0.25, back) });
    },
    // 站在台阶底下请人
    steps: ({ s, now, half }) => {
      sky(); hills(196, L, R, 0.7); ground(214); tufts(232, 294, half); terrace(58, 232, 0.78, now); path([[214, 252], [228, 236], [242, 236], [242, 220], [258, 220], [258, 204], [274, 204], [274, 188], [R, 184], [R, 400], [214, 400]]); g.closePath(); fill('#283260'); ink(LAMP, 1, 1.5); for (const y of [226, 240]) seg(292, y, 400, y - 2, PALE, 0.25, 0.8);
      const open = ramp(s, 3, 4.2); for (const [x, y, z] of [[326, 188, 1.35], [394, 186, 1.1], [520, 186, 1.2], [660, 186, 1.2]]) { house(x, y, z, 0.25 + 0.75 * open); haze(x + 8 * z, y - 12 * z, 30 * z, 0.6 * open); }
      const t = ramp(s, 0.2, 2.8), x = lerp(96, 192, t); for (let n = 0; n < 6; n++) P.foot(104 + n * 15, 262 + (n % 2 ? 3 : -3), 0.8, 0, cl((x - 108 - n * 15) / 10)); sage(x, 246 + step(now, 0, t < 1 ? 1 : 0), 8, now); if (s > 2.6) P.beads(x + 8, 240, 326, 172, 24, now, ramp(s, 2.6, 3.2) * (1 - ramp(s, 4.4, 5)), 6);
      for (let n = 0; n < 5; n++) { const d = 3.9 + n * 0.35, u = ramp(s, d, d + 2.5) * (1 - n * 0.19), X = lerp(336, 222, u), Y = X > 274 ? 180 : X > 258 ? 196 : X > 242 ? 212 : 228; if (s > d) man(X, Y + step(now, n, s < d + 2.5 ? 1 : 0), 5.8); }
    },
    // 窄路上，让对面的牛车先过
    carts: ({ s, now, half }) => {
      sky(); moon(200, 30, 1); hills(180, L, R, 0.8); ground(180); tufts(190, 296, half, 0.25); path([[L, 226], [60, 226], [84, 206], [236, 206], [258, 226], [R, 226], [R, 256], [L, 256]]); g.closePath(); fill('#3a3448'); ink(CLAY, 0.8, 1.4); for (let n = 0; n < 40; n++) { ell(L + n * 31, 236 + (n % 3) * 7, 4, 1.6); ink(CLAY, 0.35, 0.8); }
      const a = ramp(s, 0, 1.8), side = ramp(s, 1.2, 2.8), pass = ramp(s, 2.6, 5.4), on = ramp(s, 5.4, 8), gx = lerp(40, 140, a) + 90 * on, gy = lerp(250, 222, side * (1 - on)), hx = lerp(lerp(470, 330, a), -120, pass);
      haze(gx, gy - 30, 70, 0.35 * side); cart(gx, gy, 0.8, now, s < 2.8 || (s > 5.4 && s < 8), 1, GOLD); sage(gx - 10, gy - 54, 8, now);
      if (pass < 1 || half > 300) { cart(hx, 254, 0.84, now, s < 1.8 || (s > 2.6 && s < 5.4), -1, HOT); rival(hx + 12, 198, 7); if (pass > 0 && pass < 1) for (const d of [0, 7, 14]) seg(hx + 48, 214 + d, hx + 66, 214 + d, HOT, 0.7, 1.4); }
    },
    // 一个人拉不动，大家来就走了
    log: ({ s, now, half }) => {
      sky(); hills(200, L, R, 0.8); ground(200); tufts(214, 296, half, 0.25); sides(208); const go = ramp(s, 3.4, 7.3), X = 100 + 56 * go, tug = s < 1.8 ? Math.abs(Math.sin(now * 6)) * 3 : 0; shade(X, 258, 96, 7);
      for (let n = 0; n < 4; n++) { const x = X - 66 + ((n * 38 - 28 * go + 304) % 152), t = go * 10; ell(x, 252, 5.6, 5.6); fill('#5b4534'); ink(CLAY, 1, 1.4); seg(x, 252, x + Math.cos(t) * 5, 252 + Math.sin(t) * 5, CLAY, 1, 1); }
      g.beginPath(); g.moveTo(X - 92, 206); g.lineTo(X + 78, 206); g.lineTo(X + 78, 246); g.lineTo(X - 92, 246); g.ellipse(X - 92, 226, 9, 20, 0, Math.PI / 2, Math.PI * 1.5); g.closePath(); fill('#6a4e3a'); ink(CLAY, 1, 1.8); for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(X - 88 + (n % 2) * 20, 211 + n * 6); g.quadraticCurveTo(X - 10, 208 + n * 6 + (n % 2) * 4, X + 66, 211 + n * 6); ink(CLAY, 0.45, 0.9); } ell(X + 78, 226, 9, 20); fill('#a2806a'); ink(WARM, 1, 1.6); for (const k of [0.68, 0.36]) { ell(X + 78, 226, 9 * k, 20 * k); ink(CLAY, 1, 1); } seg(X + 52, 206, X + 52, 246, STRAW, 1, 3);
      const pull = s > 3.2 && s < 7.3; for (let r = 0; r < 3; r++) { const y0 = 216 + r * 10, y1 = 216 + r * 22, c = r === 1 ? 1 : ramp(s, 1.8, 3), len = 168; if (c > 0.02) { const pts = []; for (let u = 0; u <= 1.001; u += 0.1) pts.push([X + 54 + len * u * c, lerp(y0, y1, u * c) + (pull || r === 1 ? 1 : 5) * 4 * u * (1 - u)]); path(pts); ink(STRAW, 1, 2.6); }
        for (let n = 0; n < 4; n++) { const gx = X + 110 + n * 34, gy = lerp(y0, y1, (gx - X - 54) / len) - 5; if (r === 1 && n === 1) { sage(gx + tug, gy, 7.5, now); continue; } const d = 1.5 + n * 0.22 + r * 0.16, t = ramp(s, d, d + 1.5); if (t > 0) man(lerp(440, gx + (pull ? Math.sin(now * 5 + n) * 1.5 : 0), t), lerp(272, gy, t), 5.6); } }
    },
    // 星星绕着天的中间转，古人的脚印一路过来
    stars: ({ s, now, half }) => {
      { const q = g.createLinearGradient(0, -100, 0, 250); q.addColorStop(0, '#070c1c'); q.addColorStop(1, '#1c2c50'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } const turn = ramp(s, 0, 7) * 0.5 + now * 0.035, tail = 0.1 + 0.9 * ramp(s, 0.3, 6), cx = 200, cy = 74;
      haze(cx, cy, 40, 0.5); for (const [r, t, z, l] of WHEEL) { const a = t - turn; g.beginPath(); g.arc(cx, cy, r, a, a + l * tail); ink(LAMP, 0.42, 1); ell(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z, z); fill('rgba(236,242,255,1)'); } K.light(cx, cy, 3, LAMP, 1);
      hills(204, L, R, 1); ground(204); tufts(216, 296, half, 0.3); const Y = (x) => 244 - 12 * Math.sin((x - 60) * 0.012), a = [], b = []; for (let x = L; x <= R; x += 14) { a.push([x, Y(x) - 13]); b.unshift([x, Y(x) + 13]); } path([...a, ...b]); g.closePath(); fill('#3a3448'); path(a); ink(CLAY, 0.8, 1.3); path(b); ink(CLAY, 0.8, 1.3);
      const X = lerp(40, 236, ramp(s, 0.2, 7.6)); for (let x = -400; x < 810; x += 19) { const n = Math.round(x / 19); P.foot(x, Y(x) + 5 + (n % 2 ? 2 : -2), 0.72, 0, x < X - 8 ? 1 : 0.5); P.foot(x + 8, Y(x) - 6 + (n % 2 ? 2 : -2), 0.72, 0, 0.5); } sage(X, Y(X) - 8 + step(now, 0, s < 7.6 ? 1 : 0), 8, now);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
