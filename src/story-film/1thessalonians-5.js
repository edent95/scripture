// 《帖撒罗尼迦前书》第 5 章的画面：夜里的贼与白天的灯；醒着的人；一句一句的短吩咐；信念给所有的人听。
// 光色与布景照第 1–4 章。贼不画人：一点灰紫的暗光 THIEF 和一串脚印。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, FAIR, PAUL, RED, SIL, STONE, TIM, WARM, scatter, thessProps } from './1thessalonians-1.js';

const THIEF = '122,104,150', BRONZE = '222,156,96';
export const BEATS = [
  { at: '说到时候和日期', set: 'moons', dur: 7.5, p: {} },
  { at: '就像夜里的贼一样', set: 'thief', dur: 8, p: {} },
  { at: '人正说「平安稳妥」', set: 'crack', dur: 7.5, p: {} },
  { at: '你们不在黑暗里', set: 'awake', dur: 7.5, p: {} },
  { at: '白昼的儿子', set: 'day', dur: 7.5, p: {} },
  { at: '不要像其余的人那样睡觉', set: 'watch', dur: 7.5, p: {} },
  { at: '醉酒的人是在夜里醉', set: 'cups', dur: 7.5, p: {} },
  { at: '当作护胸甲穿上', set: 'armor', dur: 8, p: {} },
  { at: '不是定我们去受愤怒', set: 'fork', dur: 7.5, p: {} },
  { at: '他为我们死', set: 'cross', dur: 8, p: {} },
  { at: '一个造就一个', set: 'build', dur: 8, p: {} },
  { at: '要敬重那些在你们当中劳苦', set: 'lead', dur: 8, p: {} },
  { at: '安慰灰心的人', set: 'three', dur: 8, p: {} },
  { at: '谁都不可以恶报恶', set: 'stone', dur: 8, p: {} },
  { at: '要常常喜乐', set: 'dance', dur: 7, p: {} },
  { at: '不停地祷告', set: 'mill', dur: 7, p: {} },
  { at: '凡事感谢', set: 'leak', dur: 7, p: {} },
  { at: '不要熄灭圣灵', set: 'fire', dur: 7.5, p: {} },
  { at: '但是凡事都要察验', set: 'sieve', dur: 8, p: {} },
  { at: '各样的恶都要远离', set: 'avoid', dur: 7.5, p: {} },
  { at: '都完整地蒙保守', set: 'whole', dur: 8, p: {} },
  { at: '他也必成就这事', set: 'harbor', dur: 7.5, p: {} },
  { at: '请为我们祷告', set: 'pray', dur: 7, p: {} },
  { at: '用圣洁的亲吻', set: 'greet', dur: 7.5, p: {} },
  { at: '要把这封信念给所有的弟兄听', set: 'read', dur: 8, p: {} },
  { at: '与你们同在', set: 'grace', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const FAR = scatter(20, L, R, 238, 262, 47, 30).filter(([x]) => x < -10 || x > 410), RND = (() => { const q = seeded(37); return Array.from({ length: 90 }, () => q()); })();

const sets = (K0) => {
  const K = thessProps(K0), { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, water, dawn, moon, haze, ground, scene, fade, paul, poly, box, bowl, cup, loaf, lamp, people, glory, rays, papyrus, road, milestone, flow, tileHouse, room, table, soul, trio, portCity, smoke, torch, door, voyage, wheat } = K;
  const far = (now, a = 0.6) => people(FAR, now, a, 4.2), hop = (now, on = 1) => Math.abs(Math.sin(now * 5)) * 1.8 * on;
  const mat = (x, y, w) => { box(x - w / 2, y, w, 6, '#5a4a6a', FAIR, 0.7, 1.1); box(x + w / 2 - 20, y - 9, 20, 9, '#4a4460', FAIR, 0.7, 1.1); };
  /** 矮陶杯，(x, y) 杯底中心，h 高 */
  const mug = (x, y, h, c = '150,58,104') => at(x, y, 0, () => { const w = h * 0.42; g.beginPath(); g.moveTo(-w, -h); g.quadraticCurveTo(-w * 1.15, -h * 0.4, -w * 0.62, 0); g.lineTo(w * 0.62, 0); g.quadraticCurveTo(w * 1.15, -h * 0.4, w, -h); g.closePath(); fill('#8a5a3e'); ink(FAIR, 1, 1.3); ell(0, -h, w, h * 0.13); fill(`rgb(${c})`); ink(FAIR, 1, 1); g.beginPath(); g.arc(w * 1.08, -h * 0.52, h * 0.22, -1.5, 1.5); ink(FAIR, 1, 1.5); });
  const stoneAt = (x, y, z) => poly([[x - 17 * z, y], [x - 19 * z, y - 9 * z], [x - 9 * z, y - 21 * z], [x + 3 * z, y - 18 * z], [x + 13 * z, y - 23 * z], [x + 20 * z, y - 8 * z], [x + 16 * z, y]], '#46506e', LAMP, 1, 1.5);
  const streetH = 226, street = (lit = 0.1) => [[-150, 96, 62], [-50, 92, 66], [56, 100, 74], [344, 100, 74], [450, 92, 66], [550, 96, 62]].forEach(([x, w, h]) => tileHouse(x, streetH, w, h, lit));
  return {
    moons({ s, now }) {
      sky(1); hills(206, L, R, 0.7); ground(206, 0.4); portCity(200, 226, 0.8, 0.35); const k = cl(s / 7); // 月亮从缺到圆再到缺，一夜一夜地过；城里没有人知道是哪一天
      for (let n = 0; n < 7; n++) { const t = n / 6, q = ramp(k, t * 0.86, t * 0.86 + 0.12); if (q <= 0) continue; const x = 32 + n * 56, y = 78 - Math.sin(Math.PI * t) * 46, d = (n - 3) / 3; fade(q, () => { haze(x, y, 34, 0.5 * (1 - Math.abs(d) * 0.6)); ell(x, y, 14, 14); fill('#121c36'); ink(GOLD, 0.5, 0.9); g.beginPath(); g.arc(x, y, 14, -Math.PI / 2, Math.PI / 2, d > 0); g.ellipse(x, y, Math.abs(14 * (1 - 2 * Math.abs(d))), 14, 0, Math.PI / 2, -Math.PI / 2, (Math.abs(d) > 0.5) !== (d > 0)); g.closePath(); if (Math.abs(d) < 0.99) fill('#e9d7a6'); }); }
    },
    thief({ s, now }) {
      const H = 242, k = ramp(s, 0.6, 5); scene(H, 0.6, 0.3); room(182, H, 306, 178, { now, hang: false, lit: 0 }); g.fillStyle = 'rgba(6,8,20,0.45)'; g.fillRect(31, 66, 302, 176); seg(62, 118, 110, 118, CLAY, 0.9, 4); lamp(90, 117, 0.9, now, 1 - ramp(s, 2.4, 3.2)); for (const [x, w] of [[86, 84], [186, 84]]) mat(x, 232, w); for (const [x, y] of [[66, 220], [88, 222], [168, 220], [190, 222]]) light(x, y, 5.6, LAMP, 0.42 + 0.06 * Math.sin(now * 1.2 + x)); // 夜里大家都睡着；门无声地开了一条缝，灯灭了，一点暗影进来，箱子已经开了
      door(322, H, 46, 112, { open: 0.75 * ramp(s, 0.4, 2.4), glow: 0 }); box(238, 206, 50, 36, '#4a3428', CLAY, 1, 1.4); for (const x of [250, 276]) seg(x, 206, x, 242, CLAY, 0.6, 1.1); at(238, 206, -1.1 * ramp(s, 5, 6.4), () => box(0, -8, 50, 8, '#5a4030', CLAY, 1, 1.4)); K.feet(360, lerp(360, 298, k), 248, 1, 0.8, THIEF); haze(lerp(366, 300, k), 226, 60, 0.8, '10,8,18'); light(lerp(366, 300, k), 226, 8, THIEF, 1);
    },
    crack({ s, now }) {
      const H = 224, k = ramp(s, 2.8, 5); scene(H, 0.7, 0.4); const sh = Math.sin(now * 34) * 2.4 * k * (1 - ramp(s, 5, 7)); g.save(); g.translate(sh, 0); for (const e of [-1, 1]) { g.save(); g.beginPath(); g.rect(e < 0 ? L : 200, -200, 620, 700); g.clip(); at(200, H, e * 0.055 * k, () => { g.translate(-200 + e * 6 * k, -H); room(200, H, 290, 150, { now, lit: 1 - 0.8 * k }); table(200, 192, 170, 32); for (const x of [140, 168, 230, 256]) mug(x, 190, 13); loaf(200, 189, 1.4); }); g.restore(); } // 屋里正喝着酒，说一切都好；地忽然裂开，连屋子一起裂成两半
      const Z = [[200, 78], [194, 104], [206, 126], [196, 150], [205, 176], [195, 200], [204, 224], [192, 246], [206, 270], [196, 330]]; if (k > 0) { const P = Z.filter(([, y]) => y < lerp(330, 60, 0) && (330 - y) / 260 <= k * 1.1); if (P.length > 1) { path([...P.map(([x, y]) => [x - 8 * k, y]), ...P.slice().reverse().map(([x, y]) => [x + 8 * k, y])]); g.closePath(); fill('#05060d'); ink(FAIR, 0.8, 1.4); } } [[88, 212], [112, 226], [140, 212], [262, 212], [288, 226], [312, 212]].forEach(([x, y], n) => light(x + (x < 200 ? -1 : 1) * 12 * k, y + Math.sin(now * 20 + n) * 2 * k, 6.6, LAMP, 1 - 0.3 * k)); g.restore();
    },
    awake({ s, now }) {
      const H = streetH, k = ramp(s, 1, 6.6); sky(1 - 0.4 * k); dawn(0.45 * k); hills(H - 4, L, R, 0.7); haze(200, H - 20, 200, 0.6 * k); ground(H, 0.5); street(0); tileHouse(200, H, 136, 104, 1); haze(180, H - 30, 90, 0.7, '244,176,96'); // 别家都黑着，只有这一家开着门、点着灯，人醒着坐在门口；天亮起来，他们不吃惊
      [[142, 238], [166, 248], [192, 240], [218, 250], [244, 238], [264, 248]].forEach(([x, y], n) => soul(x, y + Math.sin(now + n) * 0.6, 7, ramp(s, 1.4 + n * 0.3, 4 + n * 0.3))); lamp(290, 250, 0.9, now); jar(120, H + 6, 32);
    },
    day({ s, now }) {
      const H = 206, k = ramp(s, 0.4, 6), X = lerp(R + 40, -260, k); sky(1); hills(H, L, R, 0.7); g.save(); g.beginPath(); g.moveTo(X + 90, -400); g.lineTo(R + 60, -400); g.lineTo(R + 60, H + 1); g.lineTo(X - 90, H + 1); g.closePath(); g.clip(); { const q = g.createLinearGradient(0, -60, 0, H); q.addColorStop(0, '#54729c'); q.addColorStop(0.6, '#a58e84'); q.addColorStop(1, '#e2b474'); g.fillStyle = q; g.fillRect(L, -400, R - L, 700); hills(H, L, R, 0.7); } g.restore(); for (let n = 0; n < 12; n++) haze(X + 90 - n * 16, H - 300 + n * 27, 50, 0.4); // 白昼从东边推过来，夜往后退；人一个个站进光里
      ground(H, 0.5); const sx = 316; haze(sx, H - 60, 150, 0.9 * k); rays(sx, H - 66, 26, 48, now, k); light(sx, lerp(H + 20, H - 66, k), 17, GOLD, k); const P = scatter(20, -100, 500, 224, 262, 83, 30); P.forEach(([x, y, t]) => soul(x, y + Math.sin(now + t) * 0.6, 7, ramp((x + 120 - X) / 160, 0.4, 1.2)));
    },
    watch({ s, now }) {
      const H = 236; scene(H, 0.9, 0.4); moon(200, 38, 0.8, 0); const k = ramp(s, 1, 5); room(96, H, 168, 126, { now, hang: false, lit: 0 }); g.fillStyle = 'rgba(6,8,20,0.5)'; g.fillRect(13, 111, 166, 124); mat(66, 226, 78); mat(136, 226, 60); [[42, 214], [62, 216], [122, 214], [138, 216]].forEach(([x, y]) => light(x, y, 5.6, LAMP, lerp(0.8, 0.28, k))); // 左边一屋子人睡着了，灯黑着；右边这一屋，灯添了油，人都坐着守夜
      room(304, H, 176, 126, { now, hang: true, lit: 0.6 + 0.4 * k }); [[244, 216], [266, 226], [290, 214], [314, 226], [338, 214], [362, 226]].forEach(([x, y], n) => soul(x, y + Math.sin(now * 1.4 + n) * 0.8, 7, ramp(s, 0.6 + n * 0.4, 2.4 + n * 0.4)));
    },
    cups({ s, now }) {
      const H = 226; sky(0.7); moon(330, 34, 0.7, 0); hills(H - 4, L, R, 0.6); ground(H, 0.5); street(0.06); table(200, 204, 190, 34); const k = ramp(s, 0.6, 4.6); // 酒馆外面的桌子：杯子一只只倒了，酒淌了一桌一地，几点光东倒西歪
      [[126, 0], [164, 1], [240, 2], [276, 3]].forEach(([x, n]) => { const q = ramp(s, 0.4 + n * 0.8, 1.2 + n * 0.8), e = n % 2 ? 1 : -1; if (q > 0.6) { const w = 26 * ramp(s, 1 + n * 0.8, 4 + n * 0.8); ell(x + e * 18, 203, w, 3); fill('rgba(150,58,104,0.95)'); } at(x, 201, e * 1.45 * q, () => mug(0, 0, 21)); }); jar(204, 201, 42);  for (let n = 0; n < 3; n++) { const t = (now * 0.7 + n / 3) % 1; ell([118, 182, 284][n], lerp(208, 242, t), 2, 3); fill(`rgba(176,74,124,${k})`); }
      [[96, 226], [146, 250], [252, 248], [308, 230]].forEach(([x, y], n) => light(x + Math.sin(now * 1.1 + n * 2) * 13 * (0.3 + 0.7 * k), y + Math.abs(Math.cos(now * 1.1 + n * 2)) * 6 * k, 6.8, LAMP, lerp(0.95, 0.5, k)));
    },
    armor({ s, now }) {
      const H = 244, k = ramp(s, 1, 6); scene(H, 1, 0.3); room(200, H, 344, 192, { now, hang: false }); box(166, 82, 68, 54, '#0a1228', CLAY, 1, 2); { const q = g.createLinearGradient(0, 82, 0, 136); q.addColorStop(0, `rgba(110,130,170,${k})`); q.addColorStop(1, `rgba(255,206,130,${k})`); g.fillStyle = q; g.fillRect(167, 83, 66, 52); } haze(200, 120, 150, 0.8 * k); // 天亮了，鳞甲挂在左边墙上，头盔挂在右边墙上，隔得远远的；照得发亮
      const C = k > 0.5 ? '#b07a3e' : '#6a4a34'; seg(52, 92, 130, 92, CLAY, 1, 4); for (const x of [68, 114]) seg(x, 92, x, 104, CLAY, 1, 6); box(54, 102, 74, 78, C, FAIR, 1, 1.6); for (let r = 0; r < 7; r++) for (let n = 0; n < 8; n++) { const x = 54 + n * 9.25 + (r % 2 ? 4.6 : 0), y = 104 + r * 11; if (x > 122) continue; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 6); g.quadraticCurveTo(x + 4.6, y + 13, x + 9.2, y + 6); g.lineTo(x + 9.2, y); ink(FAIR, 0.85, 1.1); }
      seg(300, 112, 326, 112, CLAY, 1, 4); at(312, 152, 0, () => { g.beginPath(); g.moveTo(-26, 0); g.quadraticCurveTo(-32, -34, 0, -37); g.quadraticCurveTo(30, -34, 27, -6); g.lineTo(38, 3); g.lineTo(24, 1); g.closePath(); fill(C); ink(FAIR, 1, 1.7); g.beginPath(); g.moveTo(-30, -20); g.bezierCurveTo(-34, -56, 26, -60, 34, -28); g.bezierCurveTo(20, -46, -14, -44, -24, -16); g.closePath(); fill('#8a3a34'); ink(CLAY, 1, 1.3); poly([[-16, 0], [-14, 20], [-3, 26], [3, 0]], C, FAIR, 1, 1.4); }); for (const [x, y, d] of [[76, 126, 0], [108, 152, 1], [304, 134, 2]]) { const q = Math.max(0, Math.sin(now * 1.6 + d * 1.5)) * k; seg(x - 9 * q, y, x + 9 * q, y, '255,244,214', q, 1.4); seg(x, y - 9 * q, x, y + 9 * q, '255,244,214', q, 1.4); } const t = Math.sin(now * 2.4); [[150, 226], [176, 236], [202, 226], [228, 236], [254, 226]].forEach(([x, y], n) => soul(x + (n % 2 ? t * 4 : -t * 4), y, 6.8, k));
    },
    fork({ s, now }) {
      sky(0.8); hills(170, L, R, 0.6); ground(172, 0.4); const k = cl((s - 0.6) / 6.2), a = (t) => [lerp(200, 40, t), lerp(262, 186, t) + Math.sin(t * 4) * 5], b = (t) => [lerp(200, 330, t), lerp(262, 178, t) - Math.sin(t * 4) * 5]; road((t) => [200, lerp(340, 262, t)], () => 20, { n: 6 }); road(a, (t) => lerp(18, 8, t), { n: 18 }); road(b, (t) => lerp(18, 8, t), { n: 18 }); // 一条路通到暗红的烟里，一条通到开着的门；金光领着他们走右边
      for (const [x, y, r] of [[10, 150, 66], [-50, 110, 80], [44, 176, 44], [-120, 160, 90], [20, 90, 50]]) smoke(x, y, r, now + x, 1, 0.5); K.door(334, 178, 48, 92, { open: ramp(s, 0.6, 3), glow: ramp(s, 0.6, 3) }); haze(334, 130, 130, 0.7 * ramp(s, 1, 4)); const [gx, gy] = b(cl(k * 1.05 + 0.1)); haze(gx, gy - 12, 70, 0.9); light(gx, gy - 12, 10, GOLD, 1 - 0.7 * ramp(k, 0.9, 1)); [0.06, 0.13, 0.2, 0.27, 0.34, 0.41].forEach((d, n) => { const t = k * 1.12 - d, [x, y] = t > 0 ? b(cl(t)) : [200 + (n % 2 ? 6 : -6), 262 - t * 90]; soul(x + (n % 2 ? 4 : -4), y - 8 - hop(now + n, k < 1 ? 1 : 0), 6.6, ramp(k, 0.1 + d, 0.4 + d)); });
    },
    cross({ s, now }) {
      const H = 234, out = ramp(s, 0.4, 2), k = ramp(s, 3.2, 6.4); sky(0.6 + 0.3 * k); dawn(0.35 * k); hills(H - 6, L, R, 0.6); ground(H, 0.6); K.rock(200, H + 6, 170, 34); K.cross(200, 212, 150, { lit: k, now }); // 十字架下的光熄成一个空圈，又亮了；一边是醒着的，一边是睡了的，金线都接过去
      const gx = 200, gy = 198; if (k < 1) { light(gx, gy, 11 * (1 - out) + 0.1, GOLD, 1 - out); ring(gx, gy, 10, PALE, out * (1 - k), 1.9); } glory(gx, gy, 13, now, k); [[40, 224], [66, 244], [92, 226], [118, 246]].forEach(([x, y], n) => { soul(x, y, 7, ramp(s, 4.4 + n * 0.2, 6 + n * 0.2)); flow((t) => [lerp(190, x, t), lerp(gy, y, t) - Math.sin(Math.PI * t) * 24], now, { n: 4, k: ramp(s, 3.8, 5.4), sp: 0.3, ph: n * 0.2, r: 1.8 }); }); [[284, 246], [310, 226], [336, 244], [362, 226]].forEach(([x, y], n) => { const q = ramp(s, 4.8 + n * 0.25, 6.4 + n * 0.25); ring(x, y, 7, PALE, 0.95 * (1 - q), 1.8); if (q > 0) haze(x, y, 34, 0.6 * q); light(x, y, 7.4, WARM, q); flow((t) => [lerp(210, x, t), lerp(gy, y, t) - Math.sin(Math.PI * t) * 24], now, { n: 4, k: ramp(s, 3.8, 5.4), sp: 0.3, ph: n * 0.2, r: 1.8 }); });
    },
    build({ s, now }) {
      const H = 240, k = cl((s - 0.2) / 6.6); scene(H, 1, 0.5); haze(200, 170, 180, 0.6 * k); const S = []; for (let r = 0; r < 6; r++) for (let n = 0; n < 6; n++) { if (r < 4 && (n === 2 || n === 3) && !(r === 3)) continue; S.push([110 + n * 30 + (r % 2 ? 3 : -3), H - r * 17]); } // 你递给我，我递给你，一块块石头传上去，一间屋子起来了
      S.forEach(([x, y], n) => { const q = ramp(k * (S.length + 2), n, n + 2); if (q <= 0) return; const e = n % 2 ? 1 : -1, X = lerp(200 + e * 172, x, q), Y = lerp(H - 10, y, q) - Math.sin(Math.PI * q) * 60, c = q < 1 ? GOLD : LAMP; poly([[X + 1, Y - 1], [X + 1, Y - 13], [X + 5, Y - 16], [X + 25, Y - 15], [X + 29, Y - 11], [X + 29, Y - 2], [X + 26, Y], [X + 4, Y]], n % 3 ? STONE : '#3a4670', c, 1, 1.3); }); fade(ramp(s, 6, 7.4), () => poly([[92, 140], [118, 112], [288, 112], [314, 140]], '#5e382c', CLAY, 1, 1.6)); [[20, 226], [48, 238], [78, 226], [322, 226], [352, 238], [380, 226], [170, 256], [232, 256]].forEach(([x, y], n) => soul(x, y - Math.abs(Math.sin(now * 3 + n)) * 4 * (k < 1 ? 1 : 0.2), 7, ramp(s, 1 + n * 0.4, 3.4 + n * 0.4)));
    },
    lead({ s, now }) {
      sky(0.8); hills(180, L, R, 0.6); ground(182, 0.4); const f = (t) => [lerp(-40, 440, t), 252 - 30 * t + Math.sin(t * 6) * 8]; road(f, (t) => lerp(20, 12, t), { n: 26 }); const k = cl(s / 6.4), t0 = lerp(0.26, 0.74, k), [x, y] = f(t0); // 前面一个举着火把、搬开挡路的石头；后面的人跟着，把水和饼往前递给他
      [[0.44, 1.8], [0.62, 4]].forEach(([t, w], n) => { const [a, b] = f(t), q = ramp(s, w, w + 1.2); stoneAt(a, lerp(b + 8, b - 20, q), 1); }); torch(x + 14, y - 8, 1.1, now); haze(x + 10, y - 40, 130, 0.5, '244,176,96'); light(x, y - 12 - hop(now, k < 1 ? 1 : 0), 9.4, WARM, 1); [0.07, 0.12, 0.17, 0.22, 0.27].forEach((d, n) => { const [a, b] = f(cl(t0 - d)); soul(a, b - 9 - hop(now + n, k < 1 ? 1 : 0), 6.8, 0.4 + 0.5 * k); }); const q = ramp(s, 5, 7), [a, b] = f(t0 - 0.07); loaf(lerp(a, x - 13, q), lerp(b - 18, y - 18, q) - Math.sin(Math.PI * q) * 12, 1.2, ramp(s, 4.4, 5)); jar(x - 26, y + 4, 24, ramp(s, 6, 7));
    },
    three({ s, now }) {
      const H = 236; scene(H, 0.8, 0.5); const a = ramp(s, 0.6, 2.6), b = ramp(s, 2.8, 4.6), c = ramp(s, 4.8, 6.6); 
      // 左：走偏了的，叫回到路上
      road((t) => [lerp(-20, 126, t), 236 + Math.sin(t * 3) * 3], () => 9, { n: 12 }); { const x = lerp(104, 74, a), y = lerp(150, 228, a); for (let n = 0; n < 7; n++) { ell(lerp(56, 104, n / 6) + (n % 2 ? 3 : -3), lerp(222, 156, n / 6), 2.2, 1.4); fill(`rgba(${LAMP},0.5)`); } soul(x, y, 7, a); soul(46, 226, 7, 1); flow((t) => [lerp(52, 100, t), lerp(218, 152, t) - Math.sin(Math.PI * t) * 12], now, { n: 5, k: ramp(s, 0, 1), sp: 0.5, a: 1 - a, r: 1.8 }); }
      // 中：灰心的，把灯端过来
      haze(200, 210, 70, 0.8 * b); light(188, 224, 6.8, '120,136,180', 1 - b); light(188, 224, 7.2, WARM, b); { const x = lerp(252, 214, b); lamp(x + 14, 212, 0.72, now); soul(x + 24, 226, 7, 1); }
      // 右：软弱的，扶住快倒的小树
      at(330, H, lerp(0.75, 0.04, c), () => { seg(0, 0, 0, -84, CLAY, 1, 3.4); for (let n = 0; n < 16; n++) K.leaf(0, -40 - n * 3, n * 2.4, 0.9, '150,196,128', 0.95); }); seg(312, H, 312, lerp(H - 8, H - 66, c), CLAY, c, 4); if (c > 0.8) { ell(321, H - 48, 11, 3); ink(FAIR, 1, 1.6); } soul(292, 226, 7, c); soul(lerp(384, 352, c), 226, 7, c);
    },
    stone({ s, now }) {
      const H = 220; scene(H, 0.8, 0.4); tileHouse(66, H, 110, 82, 0.3); tileHouse(334, H, 110, 82, 0.8); const a = cl((s - 0.4) / 1.5), b = cl((s - 3) / 2), k = ramp(s, 4.8, 6.6); // 一块石头扔过来，砸破了罐子；这边没有扔回去，抛过去的是一块饼
      { const x = lerp(96, 290, a), y = lerp(212, 236, a) - Math.sin(Math.PI * a) * 92; if (a > 0) poly([[x - 9, y + 2], [x - 5, y - 7], [x + 5, y - 7], [x + 9, y], [x + 4, y + 7], [x - 5, y + 7]], '#59617e', LAMP, 1, 1.5); } if (a < 0.96) jar(292, 244, 36); else for (const [x, y, r] of [[274, 242, 0.4], [288, 246, 1.8], [302, 243, -0.6], [314, 247, 2.4], [282, 250, 3]]) at(x, y, r, () => poly([[-7, 3], [-4, -5], [5, -4], [7, 3]], '#1a2747', GOLD, 1, 1.2)); if (b > 0) { const x = lerp(304, 104, ease(b)), y = lerp(214, 240, b) - Math.sin(Math.PI * b) * 96; haze(x, y, 44, 0.8); loaf(x, y + 6, 2); }
      light(82, 226, 8, '236,120,96', 1 - k); light(82, 226, 8, WARM, k); [[334, 228], [356, 240]].forEach(([x, y]) => soul(x, y, 7.4, 0.9)); haze(90, 226, 60, 0.7 * k); far(now);
    },
    dance({ s, now }) {
      const H = 212; scene(H, 1, 0.5); street(0.9); haze(200, 224, 190, 0.8); K.fire(200, 238, 1, now); const w = ramp(s, 0, 2); // 围着火，拍子一响，一圈光一起跳；旁边有人吹双管
      for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU + now * 0.5, x = 200 + Math.cos(a) * 112, y = 238 + Math.sin(a) * 20 - Math.abs(Math.sin(now * 3.4 + n * 0.5)) * 20 * w; soul(x, y, 6 + Math.sin(a) * 1.4, w); } light(20, 226, 7.4, WARM, 1); for (const e of [-0.16, 0.2]) at(29, 224, e, () => { seg(0, 0, 36, 0, CLAY, 1, 3); for (const q of [14, 20, 26]) { ell(q, 0, 1, 1); fill('#241a18'); } }); for (let n = 0; n < 4; n++) { const t = (now * 0.6 + n / 4) % 1; g.beginPath(); g.arc(66, 226, 6 + t * 34, -0.55, 0.5); ink(GOLD, Math.sin(Math.PI * t), 1.7); }
    },
    mill({ s, now }) {
      const H = 244; scene(H, 1, 0.3); room(200, H, 330, 186, { now, hang: false }); seg(66, 122, 114, 122, CLAY, 1, 4); lamp(94, 121, 0.9, now); const a = now * 1.8, k = ramp(s, 0, 2.4); // 手里推着磨，嘴里的祷告一直往上，没有断
      box(134, 222, 132, 20, STONE, LAMP, 1, 1.6); box(146, 196, 108, 24, '#3a4670', LAMP, 1, 1.6); for (let n = 0; n < 8; n++) { const x = 146 + ((n * 14 - now * 24) % 108 + 108) % 108; seg(x, 199, x, 217, LAMP, 0.4, 1.1); } ell(200, 196, 54, 6); fill('#46528a'); ink(LAMP, 1, 1.4); ell(200, 195, 12, 2.6); fill('#0a0f20'); const hx = 200 + Math.cos(a) * 42, hy = 174 + Math.sin(a) * 4; seg(hx, hy + 22, hx, hy, CLAY, 1, 5); soul(hx + 13 * Math.cos(a), hy + 8, 7.6, 1); for (let n = 0; n < 16; n++) { const t = (now * 0.6 + n * 0.618) % 1; ell(140 + n * 8, 222 + t * 20, 1.8, 1.4); fill(`rgba(255,240,212,${1 - t})`); } ell(200, 243, 74, 5); fill('rgba(240,224,190,0.85)'); K.sack(320, H, 0.95); haze(200, 60, 170, 0.5 * k); flow((t) => [lerp(hx, 200, Math.min(1, t * 2)) + Math.sin(t * 8) * 9, lerp(196, -60, t)], now, { n: 16, k, sp: 0.2, r: 2.2 });
    },
    leak({ s, now }) {
      const H = 242; scene(H, 0.4, 0.3); K.clouds(1); for (let n = 0; n < 50; n++) { const t = (now * 1.1 + n * 0.618) % 1, x = -130 + n * 13; seg(x, lerp(-60, 60, t), x - 4, lerp(-60, 60, t) + 13, PALE, 0.5 * Math.sin(Math.PI * t), 1.1); } room(200, H, 330, 176, { now, hang: false }); seg(66, 122, 114, 122, CLAY, 1, 4); lamp(94, 121, 0.9, now, 0.6); // 屋顶漏雨，桌上只有一块饼；他们照样感谢，光往上走
      for (const [x, d] of [[268, 0], [292, 0.5]]) { const t = (now * 0.8 + d) % 1; ell(x, lerp(68, 226, t), 1.8, 3); fill(`rgba(${LAMP},0.95)`); } bowl(280, 242, 22, '150,190,236'); table(172, 206, 110, 34); loaf(172, 203, 1.5); const k = ramp(s, 0.8, 5); haze(172, 180, 130, 0.8 * k); [[106, 222], [130, 232], [158, 226], [190, 232], [218, 224]].forEach(([x, y], n) => { soul(x, y, 7, ramp(s, 0.8 + n * 0.4, 2.6 + n * 0.4)); flow((t) => [lerp(x, 172 + (x - 172) * 0.4, t) + Math.sin(t * 7 + n) * 5, lerp(y - 10, 72, t)], now, { n: 5, k, sp: 0.24, ph: n * 0.21, r: 1.9 }); });
    },
    fire({ s, now }) {
      const H = 240; scene(H, 0.8, 0.4); const a = ramp(s, 0.4, 1.6) * (1 - ramp(s, 2.8, 4)), low = a, big = ramp(s, 4, 6.8); haze(200, 180, 190, 0.5 + 0.5 * big, '250,196,110'); for (const [x, r] of [[176, 0.25], [224, -0.25], [200, 0]]) at(x, H - 2, r, () => { box(-34, -7, 68, 8, '#4a3428', CLAY, 1, 1.4); }); K.fire(200, H - 8, lerp(1.35, 0.62, low) + 0.95 * big, now); // 水罐斜过来，火一下矮了；水罐拿开，添上柴，火又高起来
      at(292, 104, lerp(-0.2, -1.25, a), () => jar(0, 30, 78, 1)); if (a > 0.5) for (let n = 0; n < 12; n++) { const t = (now * 1.2 + n / 12) % 1; ell(lerp(252, 212, t) + (n % 3) * 3, lerp(104, 214, t * t), 2.2, 3.4); fill(`rgba(170,206,250,${0.9 * (a - 0.5) * 2})`); } for (let n = 0; n < 3; n++) { const q = ramp(s, 4 + n * 0.5, 5 + n * 0.5); if (q > 0 && q < 1) at(lerp(90, 190, q), lerp(200, H - 14, q) - Math.sin(Math.PI * q) * 30, 0.5 + q, () => box(-26, -4, 52, 8, '#5a4030', CLAY, 1, 1.4)); } [[70, 226], [96, 244], [44, 246], [304, 246], [332, 228], [358, 244]].forEach(([x, y], n) => soul(x, y, 7, lerp(0.7 - 0.5 * low, 1, big)));
    },
    sieve({ s, now }) {
      const H = 240; scene(H, 0.9, 0.5); const k = cl(s / 7), w = Math.sin(now * 5) * 7 * (k < 1 ? 1 : 0.3), X = 188 + w; for (const e of [-1, 1]) { seg(X + e * 54, 130, X + e * 66, 130, CLAY, 1, 4); soul(X + e * 72, 130, 8, 0.4 + 0.6 * k); } // 两个人抬着筛子摇：糠皮被风吹走，好的麦粒落下来，收进罐里
      g.beginPath(); g.moveTo(X - 58, 122); g.lineTo(X - 50, 142); g.lineTo(X + 50, 142); g.lineTo(X + 58, 122); g.closePath(); fill('#4a3428'); ink(CLAY, 1, 1.7); for (let n = 0; n < 13; n++) seg(X - 48 + n * 8, 142, X - 44 + n * 8, 136, CLAY, 0.7, 1); for (let n = 0; n < 26 * (1 - 0.8 * k); n++) { ell(X - 46 + ((n * 0.618) % 1) * 92, 119 - RND[n] * 8, 3, 2); fill(n % 3 ? '#d9a045' : '#8a8070'); } for (let n = 0; n < 26; n++) { const t = (now * 0.8 + n * 0.618) % 1, x = X - 40 + RND[n] * 80; ell(lerp(x, 188 + (x - 188) * 0.4, t), lerp(144, 226, t * t), 2.4, 3); fill('rgba(236,184,92,1)'); } for (let n = 0; n < 30; n++) { const t = (now * 0.35 + n * 0.618) % 1, x = X + 20 + t * 190, y = 118 - Math.sin(t * 3) * 34 - RND[n] * 30 + t * 40; at(x, y, t * 6 + n, () => { ell(0, 0, 4, 1.3); fill(`rgba(170,166,176,${0.85 * (1 - t)})`); }); } K.openJar(188, H + 6, 52, 0.15 + 0.85 * k, now, 1); haze(188, 212, 90, 0.7 * k); [[62, 244], [90, 236], [286, 238], [314, 250]].forEach(([x, y], n) => soul(x, y, 7, ramp(s, 2 + n * 0.5, 5 + n * 0.5)));
    },
    avoid({ s, now }) {
      sky(0.8); hills(150, L, R, 0.6); ground(152, 0.3); const f = (t) => [200 + Math.sin(t * 7.4 + 0.4) * 92 * (0.35 + 0.65 * t), lerp(158, 290, t)]; road((t) => f(1 - t), (t) => lerp(17, 5, t), { n: 30 }); const k = cl(s / 7); for (const [x, y, r] of [[196, 236, 30], [330, 262, 36], [70, 212, 26], [316, 194, 24], [120, 178, 17]]) { ell(x, y + 6, r * 1.2, r * 0.42); fill('#05060d'); smoke(x, y - 6, r, now + x, 0.95, 0.1); } // 一处处冒暗烟的坑，路绕着坑走，人跟着路绕过去
      haze(212, 140, 90, 0.9); light(212, 142, 7, GOLD, 1); [0, 0.07, 0.14, 0.21, 0.28].forEach((d, n) => { const t = 1 - cl(k * 1.02 - d * 0.8) * 0.94, [x, y] = f(t); soul(x, y - 8 - hop(now + n, k < 1 ? 1 : 0), lerp(4.6, 7.6, t), cl(k * 1.4 - d)); });
    },
    whole({ s, now }) {
      const H = 236; sky(0.4); hills(H - 4, L, R, 0.4); ground(H, 0.4); const w = ramp(s, 0.4, 3), k = ramp(s, 2, 5.6); for (const [x, y, r] of [[30, 120, 60], [-20, 190, 70], [370, 110, 60], [420, 190, 70], [60, 50, 50], [340, 44, 50], [-90, 100, 80], [490, 90, 80]]) smoke(x + (x < 200 ? -70 : 70) * (1 - w) + (x < 200 ? -26 : 26) * k, y, r, now + x, 0.95, 0); haze(200, 150, lerp(120, 200, k), 0.9); // 一盏灯：陶身、油、火，一样不少；四面黑烟围上来，压不灭它
      at(212, 222, 0, () => { g.beginPath(); g.moveTo(-100, -42); g.quadraticCurveTo(-78, 0, 0, 0); g.quadraticCurveTo(74, 0, 88, -38); g.quadraticCurveTo(44, -60, -18, -56); g.quadraticCurveTo(-66, -60, -100, -42); g.closePath(); fill('#5b4334'); g.save(); g.clip(); g.fillStyle = 'rgba(240,186,84,0.75)'; g.fillRect(-110, lerp(-10, -34, k), 210, 50); for (let n = 0; n < 5; n++) seg(-60 + n * 28, lerp(-6, -30, k), -44 + n * 28, lerp(-6, -30, k), FAIR, 0.8, 1.2); g.restore(); ink(CLAY, 1, 2.4); g.beginPath(); g.arc(92, -40, 21, -2, 2); ink(CLAY, 1, 4); ell(-10, -52, 24, 5); fill('#241a18'); ink(CLAY, 1, 1.6); K.flame(-90, -44, lerp(44, 82, k), 15, now * 3.4, '244,150,70', 0.95); K.flame(-90, -44, lerp(26, 50, k), 9, now * 4 + 1, '255,214,120', 1); K.flame(-90, -44, lerp(14, 26, k), 5, now * 5, '255,248,226', 1); }); if (k > 0) rays(122, 140, 48, 74, now, 0.7 * k);
    },
    harbor({ s, now }) {
      const st = 0.12 * (1 - ramp(s, 2, 6)); sky(1); hills(176, L, 130, 0.5); g.fillStyle = '#111a33'; g.fillRect(230, 172, R, 40); portCity(372, 202, 0.86, 1); K.hills(176, L, R, 0.2); const k = cl(s / 7); haze(228, 150, 120, 0.9); water(0, 2, st, 190); poly([[204, 250], [212, 190], [244, 190], [252, 250]], STONE, LAMP, 1, 1.6); for (const y of [204, 220, 236]) seg(208, y, 250, y, LAMP, 0.35, 1); K.brazier(228, 192, 0.7, now, 1); voyage(lerp(-70, 130, k), 224, 0.84, now, 1 - 0.75 * ramp(s, 4.4, 7)); light(lerp(-70, 130, k) + 6, 206 + Math.sin(now * 1.1) * 1.6, 5.4, WARM, 1); water(3, 7, st, 190); // 码头上的火一直给船亮着，船真的进了港
    },
    pray({ s, now }) {
      sky(1); hills(200, L, R, 0.7); ground(202, 0.4); portCity(98, 204, 0.52, 1); const k = ramp(s, 0.4, 3.6), d = ramp(s, 2.6, 5.6); people([[62, 214, 1], [84, 220, 2], [108, 214, 3], [130, 221, 4]], now, 1, 5.4); room(322, 236, 128, 104, { now, hang: false, lit: 0.4 + 0.6 * d }); haze(322, 200, 90, 0.8 * d); trio(322, 214, now, { gap: 22, r: 9 }); haze(200, 6, 170, 0.8 * k); // 从那座城升起来的祷告，到了高处，落在远方这三个人身上
      [62, 84, 108, 130].forEach((x, n) => flow((t) => t < 0.5 ? [lerp(x, 200, t * 2), lerp(206, 26, ease(t * 2))] : [lerp(200, 300 + n * 14, t * 2 - 1), lerp(26, 200, ease(t * 2 - 1))], now, { n: 9, k: Math.max(k * 0.5, d), sp: 0.15, ph: n * 0.07, r: 2.1 }));
    },
    greet({ s, now }) {
      const H = 226; scene(H, 1, 0.5); street(0.7); tileHouse(200, H, 144, 108, 1); haze(200, 236, 190, 0.6 * ramp(s, 1, 5)); // 门口见了面，一个挨近一个，碰一下，两边都亮了
      [[60, 236, 0], [128, 250, 1], [200, 238, 2], [272, 250, 3], [342, 236, 4]].forEach(([x, y, n]) => { const q = ramp(s, 0.4 + n * 0.8, 2.2 + n * 0.8), j = ramp(s, 2 + n * 0.8, 2.6 + n * 0.8), gap = lerp(30, 8.5, q) + 3 * ramp(s, 3 + n * 0.8, 4 + n * 0.8); soul(x - gap, y - hop(now + n, q > 0 && q < 1 ? 1 : 0), 7.4, j); soul(x + gap, y - 3 - hop(now + n + 1, q > 0 && q < 1 ? 1 : 0), 7, j); const f = cl((s - 2 - n * 0.8) / 1.1); if (f > 0 && f < 1) { haze(x, y - 2, 60, 1 - f); for (let m = 0; m < 9; m++) { const a = m * 0.7; ell(x + Math.cos(a) * f * 34, y - 2 + Math.sin(a) * f * 24, 1.8, 1.8); fill(`rgba(255,232,170,${1 - f})`); } } });
    },
    read({ s, now }) {
      const H = 246; scene(H, 1, 0.3); room(200, H, 356, 198, { now }); papyrus(200, 176, 150, 60, { open: ramp(s, 0, 1.4), write: 1 }); table(200, 212, 168, 28); light(302, 178, 8.4, WARM, 1); haze(302, 178, 46, 0.7); // 信摊开来念，人不断地进来，直到屋里坐满，门外窗外也站满
      const P = [[44, 222], [66, 236], [90, 220], [112, 238], [138, 226], [160, 240], [186, 234], [212, 240], [238, 228], [262, 240], [286, 224], [310, 238], [334, 222], [356, 236], [56, 200], [84, 196], [340, 198]]; P.forEach(([x, y], n) => { const q = ramp(s, 0.2 + n * 0.26, 1.8 + n * 0.26), e = n % 2 ? 1 : -1; if (q <= 0) return; const X = lerp(200 + e * 250, x, q); light(X, lerp(256, y, q), 6.4, LAMP, 1 - 0.8 * ramp(s, 3 + n * 0.2, 5 + n * 0.2)); light(X, lerp(256, y, q), 6.8, WARM, ramp(s, 3 + n * 0.2, 5 + n * 0.2)); if (n % 3 === 0) flow((t) => [lerp(294, X, t), lerp(180, y - 6, t) - Math.sin(Math.PI * t) * 24], now, { n: 4, k: ramp(s, 2, 4), sp: 0.34, ph: n * 0.1, r: 1.7 }); }); people([[-20, 250, 1], [-46, 258, 2], [-80, 252, 3], [420, 250, 4], [446, 258, 5], [480, 252, 6]], now, 1, 6);
    },
    grace({ s, now }) {
      const d = ramp(s, 0.6, 6.4); sky(1 - 0.5 * d); dawn(0.85 * d); hills(182, L, R, 0.8); const y = lerp(210, 74, d); haze(200, y, 230, 0.95 * d); rays(200, y, 28, 58, now, d); light(200, y, 20, GOLD, d); g.fillStyle = '#111a33'; g.fillRect(L, 178, R - L, 30); portCity(200, 206, 1.02, 1); water(1, 7, 0.03, 200); for (let n = 0; n < 14; n++) { const w = (8 + n * 3) * (0.6 + 0.4 * Math.sin(now * 1.7 + n * 1.9)); seg(200 - w, 214 + n * 6, 200 + w, 214 + n * 6, GOLD, d * (0.9 - n * 0.04), 1.6); } voyage(70, 236, 0.5, now, 1); voyage(334, 242, 0.5, now + 2, 1, -1); // 天亮在这座港城上，海面一路金到脚边
      for (let n = 0; n < 9; n++) soul(128 + n * 18, 190 + Math.sin(now + n) * 0.6, 4.8, ramp(s, 2 + n * 0.3, 4 + n * 0.3));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
