// 《道德经》第 57 章的画面：一条直直的大路；正面举火把、暗里绕到山后的兵；坐着不动、船自己来的岸边；一道道拦住路的木栅；乱挥的剑；一桌子稀奇古怪的器物；挂满法令的竹简和翻墙的贼；自己变成蛾子的蚕茧；静下来的水和正过来的倒影；拆掉木栅以后满起来的罐子；放下花哨东西、坐在原木上的人。没有情节，只画经文说的关系。
// 和第 1 到 29 章同一套说法：圣人 = 金光点，百姓 = 蓝白光点；王 = 紫光点加小冠；兵、争抢、偷 = 红（第 29 章前后同色）；多出来的花样 = 橙色；天下 = 海中间的一块地（第 13、29 章）；朴 = 没雕过的原木（第 15、19、28 章）。
// 这一章自己的说法：禁令 = 拦在路上的木栅；法令 = 挂起来的竹简；百姓过得好不好 = 屋里的灯和罐子里的粮。共用的布景在第 54 章。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, HOT, KING, LEAF, RED, STRAW, WARM, props } from './tao-te-ching-54.js';

export const BEATS = [
  { at: '用正道治理国家', set: 'road', dur: 7, p: {} },
  { at: '用奇谋带兵打仗', set: 'army', dur: 8, p: {} },
  { at: '用不生事来取得天下', set: 'shore', dur: 8, p: {} },
  { at: '天下的禁令越多', set: 'ban', dur: 8, p: { open: 0 } },
  { at: '百姓手里的利器越多', set: 'blade', dur: 7.5, p: {} },
  { at: '人的技巧越多', set: 'odd', dur: 8, p: {} },
  { at: '法令越是严明', set: 'law', dur: 8.5, p: {} },
  { at: '百姓自己就被感化', set: 'moth', dur: 8, p: {} },
  { at: '百姓自己就端正', set: 'still', dur: 7.5, p: {} },
  { at: '百姓自己就富足', set: 'free', dur: 8.5, p: { open: 1 } },
  { at: '一样纯朴', set: 'plain', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const HOMES = [[70, 176, 0.86], [30, 214, 1], [106, 226, 1.04]];
const FIGHT = (() => { const q = seeded(5701); return Array.from({ length: 15 }, (_, n) => [n < 9 ? 40 + n * 40 + q() * 14 : L + (n - 9) * 200 + q() * 60, 216 + q() * 44, q() * TAU, q()]); })();
const TRINK = (() => { const q = seeded(5711); return Array.from({ length: 5 }, () => Array.from({ length: 6 }, (_, n) => [(n / 6) * TAU + q() * 0.5, 22 + q() * 8, q(), Math.floor(q() * 3)])); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { haze, ground, tufts, dashed, fade, man, sage, shape, box, house, sides, tree, gaze, calm, flame, pot, isle, stalk, town, king } = props(K);
  /** 剑，柄在 (x, y)，朝 rot */
  const sword = (x, y, rot, z = 1, a = 1) => at(x, y, rot, () => { g.scale(z, z); g.globalAlpha *= a; shape([[4, -2.6], [34, -2.6], [41, 0], [34, 2.6], [4, 2.6]], '#c2925c', WARM, 1, 1.2); seg(4, 0, 35, 0, '109,72,52', 0.8, 0.8); box(2, -4, 3, 8, '#6d5348', CLAY, 1, 1); });
  const stool = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-26, -16); g.lineTo(24, -16); g.lineTo(24, 0); g.lineTo(-26, 0); g.ellipse(-26, -8, 4, 8, 0, Math.PI / 2, Math.PI * 1.5); g.closePath(); fill('#6d5348'); ink('214,176,140', 1, 1.4); for (const q of [-12, -8, -4]) seg(-25, q, 22, q + 0.6, '214,176,140', 0.45, 0.8); ell(24, -8, 4.6, 8); fill('#a2806a'); ink('250,224,186', 1, 1.2); ell(24, -8, 2.2, 4); ink('90,62,48', 0.8, 0.8); });
  /** 山林、水塘、田，三条路连着村子。bar 每条路上的木栅放下了几成，well 日子好几成 */
  const village = (s, now, half, bar, well, ripe) => {
    const H = 100; sky(1); hills(H, L, R, 1); ground(H); tufts(H + 8, 290, half, 0.26, (x, y) => x > 210 && y > 120 && x < 420); haze(70, 200, 130, 0.5 * well);
    const WAYS = [[[96, 178], [180, 150], [264, 132]], [[118, 204], [200, 194], [262, 186]], [[132, 232], [200, 240], [262, 244]]];
    for (const w of WAYS) { g.beginPath(); g.moveTo(...w[0]); g.quadraticCurveTo(...w[1], ...w[2]); ink('112,98,122', 0.9, 9); }
    for (const [x, y, z] of [[290, 138, 0.62], [326, 132, 0.7], [362, 140, 0.62], [440, 138, 0.8], [540, 144, 0.9], [660, 140, 1]]) tree(x, y, z, now); ell(326, 186, 60, 17); fill('#2d5f9d'); ink(LAMP, 0.95, 1.5); for (let n = 0; n < 3; n++) { const u = (now * 0.08 + n / 3) % 1; at(284 + u * 84, 186 + Math.sin(n * 4 + now) * 6, 0, () => { g.beginPath(); g.moveTo(8, 0); g.quadraticCurveTo(1, -5, -6, 0); g.lineTo(-11, -4); g.lineTo(-11, 4); g.lineTo(-6, 0); g.quadraticCurveTo(1, 5, 8, 0); fill('#b9c8ea'); }); }
    box(264, 224, 128, 44, '#2a2a38', CLAY, 0.8, 1.2); for (let r = 0; r < 3; r++) for (let n = 0; n < 13; n++) stalk(270 + n * 9.6 + r * 3, 238 + r * 14, 17, now, ripe);
    HOMES.forEach(([x, y, z], n) => { house(x, y, z, 0.05 + 0.95 * well); if (well > 0.1) haze(x, y - 16, 40, 0.5 * well); pot(x + (n === 1 ? -4 : 44), y + (n === 1 ? 26 : 8), 26, well); }); for (const [x, y, z] of [[-70, 190, 1], [-180, 220, 1.1], [-300, 190, 1]]) house(x, y, z, 0.05 + 0.95 * well);
    [[206, 150], [204, 193], [204, 238]].forEach(([x, y], n) => { for (let m = 0; m < 2; m++) { const q = bar(n, m); if (q <= 0.01) continue; at(x + m * 24, y - m * 2 - (1 - q) * 46 + 12, 0, () => fade(q, () => { for (const d of [-10, 0, 10]) box(d * 0.55 - 2.4, -36 + Math.abs(d) * 0.2, 5, 38, '#8a4a3c', HOT, 1, 1.2); for (const yy of [-28, -12]) seg(-13, yy + 5, 13, yy - 3, HOT, 1, 3.6); })); } });
    return WAYS;
  };

  return {
    // 直直的大路铺过去，两边的人家亮起来，王走在前面
    road({ s, now, half }) {
      const H = 104, k = ramp(s, 0.3, 5.4); sky(1); hills(H, L, R, 1); ground(H); tufts(H + 8, 290, half, 0.35, (x, y) => Math.abs(x - 200) < 20 + (y - H) * 0.6); const w = (y) => 6 + ((y - H) / 186) * 76, far = lerp(290, H, k); path([[200 - w(290), 290], [200 - w(far), far], [200 + w(far), far], [200 + w(290), 290]]); g.closePath(); fill('#4a3f5c'); for (const e of [-1, 1]) seg(200 + e * w(290), 290, 200 + e * w(far), far, WARM, 1, 2);
      [[270, 1.3], [206, 0.95], [162, 0.66], [134, 0.44]].forEach(([y, z], n) => { for (const e of [-1, 1]) { const q = ramp(s, 0.8 + n * 1.1, 2 + n * 1.1), x = 200 + e * (w(y) + 42 * z); haze(x, y - 18 * z, 44 * z, 0.5 * q); house(x, y, z, 0.1 + 0.9 * q); } }); for (const [x, y, z] of [[-60, 220, 1.1], [-190, 180, 0.9], [460, 220, 1.1], [590, 180, 0.9]]) house(x, y, z, 0.4);
      const y = lerp(250, 150, k), z = lerp(1, 0.6, k); king(200, y, 11 * z); for (const [dx, dy] of [[-24, 26], [6, 32], [28, 24], [-8, 48], [22, 54]]) man(200 + dx * z, y + dy * z + Math.sin(now * 5 + dx) * 1.6, 7.6 * z);
    },
    // 火把在正面吸引人，另一队从山后面绕过去
    army({ s, now, half }) {
      const H = 196, k = ramp(s, 1, 6.6); sky(1); hills(H, L, R, 1); ground(H); tufts(H + 8, 290, half);
      const ridge = [[120, H], [142, 150], [160, 132], [186, 96], [206, 88], [228, 104], [250, 138], [270, 156], [290, H]], P = (u) => { const a = Math.PI * (1 - u); return [212 + Math.cos(a) * 150, 190 - Math.sin(a) * 44]; };
      dashed(() => { const pts = []; for (let u = 0; u <= k; u += 0.02) pts.push(P(u)); if (pts.length > 1) { path(pts); ink(LAMP, 0.7, 1.6); } }, [4, 6]); for (let n = 0; n < 7; n++) { const u = k - n * 0.045; if (u > 0) man(...P(u), 5.6); }
      shape(ridge, '#1c2a50', LAMP, 1, 1.6); for (let n = 0; n < 9; n++) seg(150 + n * 14, 150 - Math.sin((n / 8) * Math.PI) * 38, 144 + n * 15, H - 6, PALE, 0.28, 0.9); dashed(() => { const pts = []; for (let u = 0; u <= k; u += 0.02) pts.push(P(u)); if (pts.length > 1) { path(pts); ink(LAMP, 0.32, 1.4); } }, [4, 6]);
      // 右边守着的人，都朝着正面看
      for (const x of [300, 326, 352, 378]) for (const d of [0, 1]) { const X = x + d * 9, Y = 218 + d * 24; gaze(X, Y, Math.PI + 0.04, 50, 0.7, RED, 0.16); light(X, Y, 7, RED, 1); } for (let n = 0; n < 8; n++) box(282 + (n % 2) * 3, 200 + n * 9, 6, 11, '#5a4238', CLAY, 1, 1);
      for (let n = 0; n < 9; n++) { const x = 16 + (n % 5) * 34 + (n > 4 ? 16 : 0), y = 216 + (n > 4 ? 30 : 0), step = Math.sin(now * 4 + n) * 1.6; man(x, y + step, 7); seg(x + 11, y + 8, x + 11, y - 18, CLAY, 1, 2.4); flame(x + 11, y - 17, 17, 11, now + n); }
    },
    // 他坐在岸边石头上不动，那块地上的人划着船自己来了
    shore({ s, now, half }) {
      sky(1); calm(104, now, half); haze(262, 140, 150, 0.45, GOLD, 1.4); at(266, 138, 0, () => { g.scale(0.84, 0.72); isle(1, now); }); shape([[L, 500], [L, 196], [-100, 192], [10, 196], [64, 188], [104, 198], [112, 220], [98, 246], [112, 300], [108, 500]], '#1a2546', PALE, 0.95, 1.5); haze(60, 172, 90, 0.7); sage(60, 176, 12, now);
      [[0, 238, 196, 134, 214], [0.7, 300, 204, 176, 244], [1.3, 350, 190, 232, 216], [1.9, 366, 214, 256, 254], [0.4, 460, 200, 330, 240]].forEach(([o, x0, y0, x1, y1], n) => { const q = ramp(s, 0.6 + o, 5.4 + o), x = lerp(x0, x1, q), y = lerp(y0, y1, q) + Math.sin(now * 1.6 + n) * 1.4, z = lerp(0.6, 1, q); at(x, y, Math.sin(now * 1.6 + n) * 0.03, () => { g.scale(z, z); man(-6, -9, 6.4); man(10, -9, 6.4); g.beginPath(); g.moveTo(-30, -7); g.quadraticCurveTo(-20, 7, 0, 7); g.quadraticCurveTo(22, 7, 32, -7); g.quadraticCurveTo(0, 1, -30, -7); g.closePath(); fill('#5a4238'); ink(CLAY, 1, 1.5); for (let m = 0; m < 3; m++) seg(36 + m * 11, 5 + m * 2, 46 + m * 13, 6 + m * 2, LAMP, 0.6 * (1 - m * 0.25) * (q < 1 ? 1 : 0.3), 1); }); });
    },
    // 三条路都拦上木栅，人走不过去，灯暗了，罐子空了
    ban({ s, now, half }) { const w = ramp(s, 3, 7); village(s, now, half, (n, m) => ramp(s, 0.4 + n * 0.8 + m * 1.6, 1.2 + n * 0.8 + m * 1.6), 1 - 0.92 * w, 1); [[176, 160], [172, 196], [170, 236]].forEach(([x, y], n) => { const b = lerp(1, 0, ramp(s, 1 + n * 0.8, 1.8 + n * 0.8)), u = (now * 0.12 + n * 0.3) % 1; man(lerp(x, lerp(130, 250, u), b), y - 6 - 10 * u * b * (1 - n), 7, 1 - 0.35 * w); }); },
    // 拿剑的人越来越多，城里起了烟，灯灭了
    blade({ s, now, half }) {
      const H = 176, k = ramp(s, 0.4, 6); sky(1 - 0.4 * k); haze(200, 130, 260, 0.34 * k, RED, 1.5); hills(H, L, R, 0.9); ground(H); town(200, H + 4, 1.05, 1 - 0.95 * k); for (let n = 0; n < 5; n++) { const x = 110 + n * 46, a = ramp(s, 2 + n * 0.5, 4 + n * 0.5); if (a > 0) { const pts = []; for (let u = 0; u <= 1; u += 0.05) pts.push([x + Math.sin(u * 6 + now + n) * 12 * u + u * 20, 122 - u * 116 * a]); pts.forEach(([px, py], m) => haze(px, py, 7 + m * 1.3, 0.34 * a * (1 - m / 26), '176,150,158')); } }
      tufts(H + 14, 290, half, 0.25); FIGHT.forEach(([x, y, ph, o], n) => { const got = ramp(s, o * 4, o * 4 + 0.8), e = n % 2 ? -1 : 1, X = x + Math.sin(now * 3 + ph) * 5 * got; light(X, y, 7.4, LAMP, 1 - got); light(X, y, 7.4, RED, got); if (got > 0) sword(X + e * 7, y - 2, (e > 0 ? 0 : Math.PI) + Math.sin(now * 5 + ph) * 0.7 * e - 0.5 * e, 0.95, got); });
      for (let n = 0; n < 4; n++) { const f = Math.max(0, Math.sin(now * 5 + n * 2)) * k, x = 78 + n * 80, y = 212 + (n % 2) * 24; for (let m = 0; m < 6; m++) { const t = (m / 6) * TAU + n; seg(x + Math.cos(t) * 3, y + Math.sin(t) * 3, x + Math.cos(t) * 11 * f, y + Math.sin(t) * 11 * f, WARM, f, 1.5); } }
    },
    // 长桌上的怪器物一样样冒出来，后面的田荒了
    odd({ s, now, half }) {
      const H = 120, dry = ramp(s, 2, 7); sky(1); hills(H, L, R, 1); ground(H); for (let r = 0; r < 2; r++) for (let x = L; x < R; x += 14) if (Math.abs(x - 200) < half + 20) { const y = 140 + r * 16; at(x + r * 6, y, 1.15 * dry * (((x * 7) % 5) / 5 - 0.3), () => stalk(0, 0, 32, now, 1, dry > 0.5 ? '140,126,120' : STRAW)); }
      box(-20, 216, 440, 11, '#6d5348', CLAY, 1, 1.6); for (const x of [10, 136, 264, 382]) box(x, 227, 9, 40, '#5a4238', CLAY, 1, 1.3);
      const B = '#7d4a3e', put = (n, x, f) => { const q = ramp(s, 0.4 + n * 0.95, 1.3 + n * 0.95); if (q > 0.01) at(x, 216, Math.sin(now * 2 + n) * 0.03 * q, () => { g.scale(0.5 + 0.5 * q, q); f(); }); };
      put(0, 38, () => { for (const e of [-1, 1, 0]) at(e * 13, -34, e * 0.42, () => { shape([[-6, 6], [-5, -20], [-9, -28], [9, -28], [5, -20], [6, 6]], B, HOT, 1, 1.6); ell(0, -28, 9, 2.6); fill('#1a1220'); ink(HOT, 1, 1.2); }); ell(0, -20, 26, 20); fill(B); ink(HOT, 1, 1.8); for (let n = -2; n <= 2; n++) { ell(n * 8, -22, 2.6, 2.6); fill(`rgb(${GOLD})`); } }); // 三张嘴的壶
      put(1, 118, () => { K.spokes(-18, -11, 11, now * 0.8, HOT); K.spokes(18, -11, 11, now * 0.8, HOT); g.beginPath(); g.moveTo(-40, -44); g.quadraticCurveTo(-20, -20, 12, -24); g.quadraticCurveTo(30, -30, 28, -52); g.quadraticCurveTo(32, -64, 44, -52); g.quadraticCurveTo(36, -52, 36, -40); g.quadraticCurveTo(34, -14, 0, -14); g.quadraticCurveTo(-24, -16, -40, -44); g.closePath(); fill('#8a5a44'); ink(HOT, 1, 1.8); for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(8 - n * 10, -23); g.quadraticCurveTo(-4 - n * 9, -44 - Math.sin(now * 4) * 5, -20 - n * 7, -40 - Math.sin(now * 4) * 7); ink(HOT, 1, 1.6); } }); // 带轮子的木鸟
      put(2, 200, () => { for (let n = 0; n < 4; n++) { const w = 48 - n * 11, y = -n * 19; box(-w / 2, y - 19, w, 19, n % 2 ? '#6b3a50' : B, HOT, 1, 1.6); at(0, y - 9.5, 0, () => shape([[-6, 0], [0, -6], [6, 0], [0, 6]], `rgb(${GOLD})`, WARM, 1, 1)); } g.beginPath(); for (let t = 0; t < 9; t += 0.3) g.lineTo(Math.cos(t) * t * 1.1, -88 + Math.sin(t) * t * 1.1); ink(HOT, 1, 1.8); }); // 一只叠一只的盒子
      put(3, 280, () => { ell(0, -20, 22, 20); fill('#4c3a62'); ink(HOT, 1, 1.8); for (let n = 0; n < 7; n++) { const t = Math.PI + ((n + 0.5) / 7) * Math.PI; g.beginPath(); g.moveTo(Math.cos(t) * 20, -22 + Math.sin(t) * 18); g.quadraticCurveTo(Math.cos(t) * 34, -26 + Math.sin(t) * 36, Math.cos(t + 0.3) * 40, -28 + Math.sin(t + 0.3) * 40); ink(HOT, 1, 3); ell(Math.cos(t + 0.3) * 40, -28 + Math.sin(t + 0.3) * 40, 3.6, 3.6); fill(`rgb(${GOLD})`); } }); // 长满角的罐子
      put(4, 356, () => { g.beginPath(); g.moveTo(-24, 0); g.bezierCurveTo(-30, -50, 34, -34, 10, -76); ink(HOT, 1, 6); g.beginPath(); g.moveTo(-24, 0); g.bezierCurveTo(-30, -50, 34, -34, 10, -76); ink('125,74,62', 1, 3); g.beginPath(); g.moveTo(-8, -78); g.quadraticCurveTo(10, -58, 28, -78); g.closePath(); fill(B); ink(HOT, 1, 1.8); seg(-34, 0, 4, 0, HOT, 1, 3); }); // 弯脖子的杯
      [[78, 250], [160, 256], [240, 250], [322, 256]].forEach(([x, y], n) => light(x + Math.sin(now * 3 + n) * 4, y, 8, HOT, 1)); for (const [x, n] of [[-120, 0], [-250, 1], [520, 0], [650, 1]]) house(x, 236, 1.2, 1 - 0.8 * dry * (n + 1) * 0.5);
    },
    // 王挂起一排排竹简；墙边的贼反而越来越多
    law({ s, now, half }) {
      const H = 206; sky(1); moon(344, 34, 1); hills(H, L, R, 0.9); ground(H); tufts(H + 10, 290, half); const n0 = Math.min(6, Math.max(0, (s - 0.3) / 0.75));
      box(8, 72, 190, 8, '#6d5348', CLAY, 1, 1.4); for (const x of [10, 188]) box(x, 72, 8, H - 70, '#5a4238', CLAY, 1, 1.4); for (let n = 0; n < 6; n++) { const q = cl(n0 - n); if (q <= 0) continue; const x = 24 + n * 28, h = 84 * ease(q); for (let m = 0; m < 4; m++) { box(x + m * 5.4, 80, 4.8, h, '#c9a86c', '110,78,48', 1, 0.8); for (let v = 8; v < h - 6; v += 9) seg(x + m * 5.4 + 1.4, 80 + v, x + m * 5.4 + 3.4, 80 + v + (m + v) % 3 - 1, '60,40,40', 0.9, 1.2); } if (h > 22) for (const y of [92, 80 + h - 12]) seg(x - 1, y, x + 22, y, RED, 1, 1.5); } king(lerp(30, 176, cl(n0 / 6)), 190, 10);
      // 右边的院墙和屋子
      house(300, H, 1.5, 0.12); for (const [x, y] of [[-90, 214], [-220, 226], [520, 214], [650, 226]]) house(x, y, 1.2, 0.3); box(232, 176, 150, 34, '#33304a', CLAY, 1, 1.5); for (let n = 1; n < 5; n++) seg(232, 176 + n * 6.8, 382, 176 + n * 6.8, CLAY, 0.35, 0.8); path([[228, 176], [386, 176]]); ink(CLAY, 1, 4);
      for (let n = 0; n < 6; n++) { const u = cl((s - 1.2 - n * 0.7) / 2.6); if (u <= 0) continue; const e = n % 2 ? 1 : -1, x0 = 304 + e * 20, xw = 304 + e * (30 + n * 6), x1 = 304 + e * (52 + n * 11), x = u < 0.5 ? lerp(x0, xw, u * 2) : lerp(xw, x1, u * 2 - 1), y = u < 0.5 ? lerp(188, 164, ease(u * 2)) : lerp(164, 232 + (n % 3) * 14, ease(u * 2 - 1)); if (u < 0.3) continue; pot(x + 12 * e, y + 9, 20, 0.8, WARM); light(x, y, 7, '196,72,72', 1); ring(x, y, 10, '30,10,18', 0.7, 2.6); }
    },
    // 桑枝上的茧自己裂开，飞出白蛾；他只是坐着
    moth({ s, now, half }) {
      const H = 224; sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 8, 290, half); sides(H + 14, 1.2); haze(200, 110, 160, 0.4); g.beginPath(); g.moveTo(-40, 66); g.bezierCurveTo(80, 28, 200, 72, 380, 34); ink(CLAY, 1, 7); g.beginPath(); g.moveTo(-40, 66); g.bezierCurveTo(80, 28, 200, 72, 380, 34); ink('90,66,60', 1, 4);
      for (const [x, y, t] of [[40, 48, 2], [96, 48, 0.9], [150, 52, 2.2], [214, 52, 0.8], [262, 48, 2.3], [316, 42, 0.9], [352, 38, 0.2]]) at(x, y, t + Math.sin(now + x) * 0.05, () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(12, -18, 34, -16, 44, 0); g.bezierCurveTo(34, 16, 12, 18, 0, 0); fill('#2f6456'); ink(LEAF, 1, 1.4); seg(0, 0, 40, 0, LEAF, 0.7, 1); for (const q of [12, 22, 31]) { seg(q, 0, q + 6, -8, LEAF, 0.5, 0.8); seg(q, 0, q + 6, 8, LEAF, 0.5, 0.8); } });
      [[74, 60, 58, 134], [172, 64, 206, 122], [292, 56, 330, 130]].forEach(([x, y, tx, ty], n) => { const o = ramp(s, 1 + n * 0.9, 2.4 + n * 0.9), f = ramp(s, 2.2 + n * 0.9, 5 + n * 0.9); seg(x, y - 8, x, y + 4, LAMP, 0.8, 1); at(x, y + 22, Math.sin(now * 6 + n) * 0.07 * o * (1 - f), () => { ell(0, 0, 12, 20); fill('#d8d2c2'); ink('255,250,236', 1, 1.5); for (let m = 0; m < 6; m++) { g.beginPath(); g.moveTo(-10 + m, -12 + m * 5); g.quadraticCurveTo(0, -8 + m * 5, 10 - m, -13 + m * 5); ink('150,140,130', 0.6, 0.8); } if (o > 0) { ell(0, 12, 8 * o, 7 * o); fill('#10131f'); } });
        if (f > 0) { const X = lerp(x, tx, f) + Math.sin(f * 7) * 10 * (1 - f), Y = lerp(y + 34, ty, f) + Math.sin(now * 2 + n) * 4, w = 0.55 + 0.45 * Math.abs(Math.sin(now * 5 + n)), z = lerp(0.4, 1.15, f); haze(X, Y, 44, 0.6 * f); at(X, Y, 0.15 * Math.sin(now + n), () => { g.scale(z, z); for (const e of [-1, 1]) { g.save(); g.scale(e * w, 1); g.beginPath(); g.moveTo(2, -4); g.bezierCurveTo(14, -30, 40, -26, 38, -8); g.bezierCurveTo(36, 4, 14, 4, 2, 2); g.closePath(); fill('#efe6d2'); ink(WARM, 1, 1.3); g.beginPath(); g.moveTo(2, 1); g.bezierCurveTo(18, 2, 30, 12, 20, 22); g.bezierCurveTo(12, 26, 4, 14, 2, 1); g.closePath(); fill('#ddd0b4'); ink(WARM, 1, 1.2); seg(8, -5, 30, -15, '176,130,90', 0.7, 1); seg(8, -3, 33, -6, '176,130,90', 0.7, 1); g.restore(); g.beginPath(); g.moveTo(e, -11); g.quadraticCurveTo(e * 8, -22, e * 12, -19); ink(WARM, 1, 1.4); } ell(0, 1, 4, 13); fill('#c9b48c'); ink(WARM, 1, 1.2); }); } });
      sage(200, 208, 11, now); for (const [x, o] of [[92, 0], [132, 1], [270, 2], [310, 3]]) man(x, 224 + Math.sin(now * 1.5 + o) * 1.2, 7);
    },
    // 水静下来，歪歪扭扭的倒影自己正了
    still({ s, now, half }) {
      const H = 146, amp = 1 - ramp(s, 1, 5.4); sky(1); hills(H, L, R, 0.9); const scene = () => { house(112, H, 1.3, 1); house(286, H, 1.3, 1); tree(200, H, 1.02, 0); for (const [x, o] of [[56, 0], [160, 1], [240, 2], [346, 3]]) man(x, H - 9, 7); for (const x of [-90, 500]) house(x, H, 1.2, 1); for (const x of [-210, 620]) tree(x, H, 1.1, 0); }; scene(); { const q = g.createLinearGradient(0, H, 0, 290); q.addColorStop(0, '#1d4276'); q.addColorStop(1, '#0f2246'); g.fillStyle = q; g.fillRect(L, H, R - L, 600); }
      const x0 = Math.max(L, 200 - half), w = Math.min(R, 200 + half) - x0; for (let n = 0; n < 24; n++) { const y = H + n * 5, dx = Math.sin(n * 0.9 + now * 3) * (4 + n * 1.3) * amp; g.save(); g.beginPath(); g.rect(x0, y, w, 5.3); g.clip(); g.globalAlpha = 0.62; g.translate(dx, 2 * H); g.scale(1, -1); scene(); g.restore(); }
      seg(L, H, R, H, LAMP, 0.95, 1.6); for (let n = 0; n < 9; n++) { const y = H + 10 + n * 13, pts = []; for (let x = x0; x <= x0 + w; x += 9) pts.push([x, y + Math.sin(x * 0.06 + now * 3 + n * 1.7) * 6 * amp]); path(pts); ink(LAMP, 0.12 + 0.6 * amp, 1.2); } shape([[160, 290], [168, 262], [186, 252], [214, 252], [234, 264], [240, 290]], '#223056', LAMP, 1, 1.4); sage(200, 243, 11, now);
    },
    // 木栅一道道拆掉，路通了，罐子满了，灯亮了
    free({ s, now, half }) { const w = ramp(s, 2.6, 7), W = village(s, now, half, (n, m) => 1 - ramp(s, 0.5 + n * 0.6 + m * 0.4, 1.5 + n * 0.6 + m * 0.4), 0.08 + 0.92 * w, 1); W.forEach(([a, b, c], n) => { for (let m = 0; m < 2; m++) { const go = ramp(s, 1.6 + n * 0.5, 2.6 + n * 0.5), v = (now * 0.13 + m * 0.5 + n * 0.23) % 1, u = 0.28 + (v < 0.5 ? v * 2 : 2 - v * 2) * 0.72 * go, q = 1 - u, x = q * q * a[0] + 2 * q * u * b[0] + u * u * c[0], y = q * q * a[1] + 2 * q * u * b[1] + u * u * c[1] - 6; man(x, y, 7); if (v >= 0.5 && go > 0.9) { ell(x - 9, y - 4, 5, 4); fill('#e0b665'); ink(WARM, 1, 1); } } }); sage(172, 268, 9, now); },
    // 身上转着的花哨东西一样样掉下来，人都坐到了原木上
    plain({ s, now, half }) {
      const H = 150; sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 10, 290, half); sides(H + 24, 1.2); haze(200, 196, 170, 0.3 + 0.4 * ramp(s, 4, 7), GOLD, 1.3); stool(200, 214, 1.5); sage(200, 180, 13, now);
      [[56, 200], [114, 246], [200, 268], [286, 246], [346, 200]].forEach(([x, y], n) => { const z = n === 2 ? 0.9 : 1.05; stool(x, y, z); man(x, y - 25 * z, 8.4); TRINK[n].forEach(([t, r, o, kind], m) => { const u = cl((s - 1.2 - o * 3 - n * 0.3) / 1.2), a = t + now * 0.7 * (1 - u), px = x + Math.cos(a) * r * (1 + 0.5 * u), py = lerp(y - 25 * z + Math.sin(a) * r * 0.7, y + 6 + (m % 3) * 4, u * u); at(px, py, t + u * 3, () => fade(1 - 0.72 * ramp(s, 5, 7.6), () => { if (kind === 0) shape([[-5, 0], [0, -6], [5, 0], [0, 6]], '#d8583e', WARM, 1, 1); else if (kind === 1) { ell(0, 0, 5, 5); fill('#e8b84c'); ink(WARM, 1, 1); ell(0, 0, 2, 2); fill('#7a3038'); } else { box(-5, -3, 10, 6, '#7a4ea0', KING, 1, 1); } })); }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
