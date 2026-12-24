// 《希伯来书》第 6 章的画面：根基打好了就往上盖；喝足雨水的地与长荆棘的地；上帝向亚伯拉罕起誓；灵魂的锚一直通进幔子里面。
// 亚伯拉罕 金带一圈光（照创世记第 14 章）。锚是木头的，横着一根石头压条，照古代的样子。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, HOLY, RED, RND, SOIL, WARM, scatter } from './hebrews-1.js';
import { heb5 } from './hebrews-5.js';

/** 第 7 章也用：anchor 古代的木锚，stones 石头砌的墙，inner 幔子前后的那间屋 */
export const heb6 = (K) => {
  const { g, at, ell, fill, ink, seg } = K, H = heb5(K), { P, T, S, box, poly, haze } = H;
  /** 木锚，底在 (x, y)：木杆、两只木爪、上面一根石头横条 */
  const anchor = (x, y, k, t = 0) => at(x, y, t, () => { g.scale(k, k); seg(0, 0, 0, -62, '60,40,28', 1, 10); seg(0, 0, 0, -62, CLAY, 1, 6); for (const e of [-1, 1]) { poly([[0, 3], [e * 14, -4], [e * 30, -20], [e * 36, -34], [e * 25, -26], [e * 11, -13], [0, -9]], '#8a6040', CLAY, 1, 1.4); } poly([[-27, -52], [-24, -61], [24, -61], [27, -52], [22, -47], [-22, -47]], '#5a5e7c', LAMP, 1, 1.5); g.beginPath(); g.moveTo(-5, -62); g.quadraticCurveTo(0, -76, 5, -62); ink(CLAY, 1, 2.6); });
  /** 一排排错缝的大石头，左下角 (x, y)，n 块已经砌好 */
  const stones = (x, y, cols, rows, n, c = ['#4a4658', '#565064', '#403d50']) => { for (let m = 0; m < Math.min(cols * rows, Math.ceil(n)); m++) { const r = Math.floor(m / cols), q = m % cols, t = ease(cl(n - m)), X = x + q * 42 + (r % 2) * 14, Y = y - (r + 1) * 20 - (1 - t) * 40, j = (v) => (RND[(m * 5 + v + r) % 900] - 0.5) * 5; H.fade(cl(t * 2), () => poly([[X + 1 + j(0), Y + 3], [X + 12, Y + j(1) * 0.4], [X + 36 + j(2) * 0.6, Y + 1], [X + 40, Y + 11 + j(3)], [X + 36, Y + 19], [X + 5 + j(4) * 0.6, Y + 19]], c[m % 3], CLAY, 0.85, 1.3)); } };
  /** 幔子前后：左边是外间，右边是最里间；open 幔子拉开几成 */
  const inner = (now, open, gold = 0.5) => { T.inside(226); const W = 122 - 86 * open; haze(200, 110, 220, 0.4 + 0.5 * open * gold); T.ark(T.near({ x: 200, y: 212, k: 34 }), 0, 0, now, { poles: 0 }); for (const e of [-1, 1]) { g.save(); g.beginPath(); g.rect(e < 0 ? 200 - 132 : 200 + 132 - W, -400, W + (open ? 0 : 10), 700); if (!open) { g.beginPath(); g.rect(68, -400, 264, 700); } g.clip(); const F = (u, v) => [e < 0 ? 68 + (u / 10) * 264 : 68 + (u / 10) * 264, 16 + v * 20.4]; if (e < 0 || open) T.hanging(F, 10, 10, { wings: 1, now, line: 1.2, s: 1.3 }); g.restore(); } for (const x of [60, 332]) box(x, 4, 9, 222, '#8a6a3a', GOLD, 1, 1.3); box(52, 4, 297, 9, '#8a6a3a', GOLD, 1, 1.3); };
  return { ...H, anchor, stones, inner };
};

export const BEATS = [
  { at: '根基不用再打一遍了', set: 'raise', dur: 7.5, p: {} },
  { at: '那根基就是', set: 'firsts', dur: 8.5, p: {} },
  { at: '有的人曾经蒙了光照', set: 'tasted', dur: 7.5, p: {} },
  { at: '后来他们却背离了', set: 'left', dur: 7.5, p: {} },
  { at: '再钉十字架', set: 'again', dur: 7.5, p: {} },
  { at: '好比一块地，常常有雨落下来', set: 'good', dur: 8, p: {} },
  { at: '要是长出来的是荆棘和蒺藜', set: 'thorns', dur: 8, p: {} },
  { at: '对你们却深信有更好的情形', set: 'better', dur: 7.5, p: {} },
  { at: '你们一直在照顾', set: 'serve', dur: 7.5, p: {} },
  { at: '我们盼望你们每个人都一样热心', set: 'oil', dur: 7.5, p: {} },
  { at: '我一定大大赐福给你', set: 'stars', dur: 7.5, p: {} },
  { at: '亚伯拉罕耐心等候', set: 'wait', dur: 8, p: {} },
  { at: '誓一起，事情就定了', set: 'oath', dur: 7.5, p: {} },
  { at: '这两件事都不能更改', set: 'two', dur: 7.5, p: {} },
  { at: '我们是逃来投靠他的人', set: 'refuge', dur: 7.5, p: {} },
  { at: '这个盼望就像灵魂的锚', set: 'anchor', dur: 8, p: {} },
  { at: '它一直通到幔子里面', set: 'veil', dur: 7.5, p: {} },
  { at: '耶稣走在最前头', set: 'first', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const FOLK = scatter(10, 40, 360, 226, 262, 77, 32);

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, palm, path, ring, seg, sky } = K, H = heb6(K), { P, S, C, T, land, son, high, fall, folk, walk, home, haze, box, poly, fade, jar, room, aaron, mel, bad, writing, rest, skiff, anchor, stones, inner } = H;
  const rain = (now, x0, x1, y1, a = 1) => { for (let n = 0; n < 90; n++) { const t = (now * 0.8 + RND[n]) % 1, x = lerp(x0, x1, RND[n + 100]), y = lerp(76, y1, t); seg(x, y, x - 2, y + 11, LAMP, 0.7 * a, 1.4); } };
  const abram = (x, y, now, r) => C.abram(x, y, now, r);
  return {
    raise({ s, now }) {
      // 根基已经打好，几个人还想往下挖，金光领着大家往上盖：一层层石头垒起来，墙越来越高
      const k = ramp(s, 0.2, 6.6); land(196, { hill: 0.6 }); poly([[60, 300], [66, 214], [338, 214], [344, 300]], '#141226', CLAY, 0.8, 1.5); stones(74, 262, 6, 2, 12, ['#6a6078', '#746a80', '#5e566c']); stones(74, 222, 6, 7, k * 34); const n = Math.min(33, Math.floor(k * 34)), r = Math.floor(n / 6), x = 74 + (n % 6) * 42 + (r % 2) * 14 + 20; son(x, 222 - r * 20 - 40, 11, now); [[28, 232, 1], [44, 250, 2], [364, 236, 3], [378, 252, 4]].forEach(([a, b, c]) => folk([[a, b, c]], now, k, 6.6)); S.rock(-60, 232, 40, 18, '#4a4a66'); S.rock(470, 236, 50, 20, '#4a4a66');
    },
    firsts({ s, now }) {
      // 四块基石上依次亮起四样：洗的水盆、一点光俯向另一点光、打开的墓洞、审判用的天平
      const q = (n) => ramp(s, 0.2 + n * 1.5, 1.4 + n * 1.5); land(214, { hill: 0.5, clear: 0.8 }); const X = [56, 152, 248, 344]; X.forEach((x, n) => { poly([[x - 43, 258], [x - 45, 206], [x - 38, 200], [x + 40, 201], [x + 45, 208], [x + 43, 258]], ['#4a4658', '#565064', '#403d50', '#504b60'][n], CLAY, 0.4 + 0.6 * q(n), 1.6); haze(x, 164, 80, 0.7 * q(n)); }); fade(0.15 + 0.85 * q(0), () => { P.bowl(56, 176, 34, '90,150,220', 0.9); for (let n = 0; n < 3; n++) fall(46 + n * 10, 110, 46 + n * 10, 170, now, { n: 5, c: '190,220,255', w: 1, a: q(0), ph: n * 0.3 }); }); fade(0.15 + 0.85 * q(1), () => { high(136, 128, 70, 0.7); light(136, lerp(116, 140, q(1)), 10, WARM, 1); folk([[166, 178, 1]], now, q(1), 8); for (let n = 0; n < 6; n++) { const t = (now * 0.4 + n / 6) % 1; ell(lerp(142, 162, t), lerp(150, 172, t), 1.9, 1.9); fill(`rgba(${WARM},${Math.sin(Math.PI * t)})`); } }); fade(0.15 + 0.85 * q(2), () => { poly([[210, 200], [212, 160], [230, 138], [256, 134], [278, 146], [288, 170], [290, 200]], '#343c60', LAMP, 1, 1.6); poly([[230, 199], [231, 174], [243, 160], [257, 162], [266, 176], [266, 199]], '#ffe2a0', GOLD, 1, 1.3); at(284, 184, 0.4, () => poly([[-13, 8], [-14, -8], [-2, -16], [12, -10], [14, 6], [4, 15]], '#5a5668', LAMP, 1, 1.4)); }); fade(0.15 + 0.85 * q(3), () => { const t = Math.sin(now * 0.8) * 0.06 * (1 - q(3) * 0.8); seg(344, 200, 344, 122, CLAY, 1, 4); at(344, 126, t, () => { seg(-34, 0, 34, 0, CLAY, 1, 3.4); for (const e of [-1, 1]) { seg(e * 34, 0, e * 34 - 11, 36, CLAY, 0.9, 1.1); seg(e * 34, 0, e * 34 + 11, 36, CLAY, 0.9, 1.1); g.beginPath(); g.moveTo(e * 34 - 14, 36); g.quadraticCurveTo(e * 34, 48, e * 34 + 14, 36); g.closePath(); fill('#8a6a3a'); ink(GOLD, 1, 1.3); } }); });
    },
    tasted({ s, now }) {
      // 黑屋里有人点亮了灯；桌上有饼，有杯，围坐的人都亮了，光从上面照进来
      const k = ramp(s, 0.3, 3), b = ramp(s, 2.4, 6); room(222, 0.15 + 0.7 * k, 200); high(200, 0, 190, b); P.table(200, 200, 200, 42); P.lamp(200, 191, 1.2, now, k); P.loaf(142, 192, 1.4); P.loaf(256, 192, 1.4); P.cup(172, 194, 0.9); P.cup(226, 194, 0.9); [[96, 176, 1], [126, 152, 2], [274, 152, 3], [306, 176, 4]].forEach(([x, y, n], i) => { folk([[x, y, n]], now, Math.max(0.05, ramp(b, i * 0.12, 0.5 + i * 0.12)), 9, 0.4 + 0.6 * k); for (let m = 0; m < 3; m++) { const t = ramp(b, 0.1 + m * 0.18 + i * 0.05, 0.4 + m * 0.18 + i * 0.05); if (t > 0 && t < 1) { ell(lerp(x < 200 ? 142 : 256, x, t), lerp(186, y, t) - Math.sin(Math.PI * t) * 12, 3.6, 2.8); fill('#e0ae68'); } } }); for (let m = 0; m < 3; m++) fall(170 + m * 30, 20, 150 + m * 50, 140, now, { n: 9, a: b, ph: m * 0.3 });
    },
    left({ s, now }) {
      // 屋里还亮着，桌上还有饼；一点光走出门，走进黑夜，灯丢在路上灭了，身后的门关上
      const k = ramp(s, 0.2, 5.4), c = ramp(s, 4.6, 6.6); land(212, { hill: 0.5, clear: 0.5 }); { const q = g.createLinearGradient(180, 0, 400, 0); q.addColorStop(0, 'rgba(3,5,14,0)'); q.addColorStop(1, 'rgba(3,5,14,0.8)'); g.fillStyle = q; g.fillRect(180, -400, R, 1100); } haze(80, 170, 170, 0.8 - 0.35 * c, '244,176,96'); box(8, 92, 150, 122, '#2a2440', CLAY, 1, 1.8); for (let r = 0; r < 9; r++) for (let n = 0; n < 6; n++) seg(14 + n * 24 + (r % 2) * 11, 96 + r * 13, 14 + n * 24 + (r % 2) * 11, 108 + r * 13, CLAY, 0.18, 0.8); box(0, 80, 166, 13, '#4a4258', CLAY, 1, 1.6); box(26, 118, 30, 26, '#f3c98a', CLAY, 1, 1.4); box(96, 138, 42, 76, '#f3c98a', CLAY, 1, 1.6); fade(1, () => box(96, 138, 42 * c, 76, '#4a3024', CLAY, c, 1.6)); const x = lerp(128, 366, k), y = lerp(222, 240, k); S.prints((t) => [lerp(128, 366, t), lerp(231, 250, t)], k, LAMP, 1.4, 0.06); P.lamp(k < 0.5 ? x + 16 : 263, k < 0.5 ? y + 10 : lerp(241, 252, ramp(k, 0.5, 0.6)), 0.8, now, k < 0.5 ? 1 - k : 0); folk([[x, y - walk(now, k < 1 ? 1 : 0), 1]], now, 0.8 * (1 - k * 1.6 > 0 ? 1 - k * 1.6 : 0), 7.4, 1 - 0.6 * k);
    },
    again({ s, now }) {
      // 山坡上，几点红光拉着绳子，把倒在地上的十字架又竖起来；天黑下去，金光暗成一圈
      const k = ramp(s, 0.4, 4.6), d = ramp(s, 4, 6.4); sky(0.8 - 0.5 * d); hills(196, L, R, 0.5); poly([[L, 300], [L, 232], [-60, 222], [80, 200], [210, 192], [330, 204], [470, 226], [R, 236], [R, 300]], SOIL, CLAY, 0.9, 1.6); bad(250, 200, 240, 60, now, 0.5 * d, 12); const t = lerp(-1.42, 0, k), ex = 210 + Math.sin(t) * 124, ey = 196 - Math.cos(t) * 124; at(210, 196, t, () => { box(-6, -140, 12, 142, '#5a4030', CLAY, 1, 1.6); box(-42, -112, 84, 11, '#5a4030', CLAY, 1, 1.6); }); [[318, 222], [338, 234], [360, 222]].forEach(([x, y], n) => { if (k < 1) { g.beginPath(); g.moveTo(ex, ey); g.quadraticCurveTo((ex + x) / 2, (ey + y) / 2 + 10, x - 8, y); ink(CLAY, 1, 1.6); } light(x + k * 10, y, 6.6, RED, 1); }); S.rock(192, 200, 26, 14, '#4a4a66'); S.rock(230, 202, 24, 13, '#4a4a66'); son(100, 226, 11, now, 1 - d, 1 - d); ring(100, 226, 10, GOLD, 0.8 * d, 1.6); [[30, 246], [56, 254], [150, 252]].forEach(([x, y]) => light(x, y, 6, LAMP, 0.8 - 0.4 * d));
    },
    good({ s, now }) {
      // 雨一阵阵落到翻松的地上，苗长高，抽穗，变成金黄；种地的人来收，高处的光照着这块地
      const k = ramp(s, 0.4, 5.6), b = ramp(s, 5, 7); land(182, { hill: 0.6, clear: 0.8, c: '#3a2a22' }); high(330, 0, 200, 0.3 + 0.7 * b); S.cloud(120, 48, 130, 30, now, 0.5, 1 - 0.6 * b, 34, 5); S.cloud(330, 40, 120, 28, now, 0.5, 1 - 0.8 * b, 34, 22); S.cloud(-160, 46, 140, 30, now, 0.5, 1 - 0.6 * b, 34, 41); S.cloud(560, 46, 140, 30, now, 0.5, 1 - 0.6 * b, 34, 63); rain(now, L, R, 250, 1 - b); for (let r = 0; r < 5; r++) for (let n = 0; n < 62; n++) { const x = L + n * 20 + (r % 2) * 10, y = 198 + r * 18, h = lerp(2, 30 + r * 5, k) * (0.85 + 0.3 * RND[(n * 7 + r) % 900]), gold = ramp(k, 0.6, 1); P.wheat(x, y, h, now, 1, gold > 0.5 ? GOLD : '150,200,120'); } [[70, 232, 1], [300, 246, 2]].forEach(([x, y, n]) => folk([[lerp(x < 200 ? -30 : 430, x, b), y, n]], now, 0.9 * b, 8));
    },
    thorns({ s, now }) {
      // 旁边那块地也喝了雨，长出来的全是荆棘；种地的人站在边上，火点起来，一路烧过去，只剩黑地
      const k = ramp(s, 0.1, 2.8), f = ramp(s, 3, 6.8), X = lerp(-140, 460, f); land(182, { hill: 0.6, clear: 0.7, c: '#33262a' }); for (let n = 0; n < 60; n++) { const x = -410 + (n * 97) % 1220, y = 204 + (n % 5) * 15, z = 0.7 + (n % 5) * 0.12, burnt = x < X - 20; if (burnt) { for (let m = -1; m < 2; m++) seg(x, y, x + m * 6, y - 8 * z, '20,14,18', 1, 2); continue; } for (let m = 0; m < 6; m++) { const a = -Math.PI / 2 + (m - 2.5) * 0.4, l = 62 * z * k, u = x + Math.cos(a) * l, v = y + Math.sin(a) * l; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.3, y + Math.sin(a) * l * 0.7, u, v); ink('150,130,120', 1, 1.7); for (const q of [0.4, 0.62, 0.84]) for (const e of [-1, 1]) seg(lerp(x, u, q), lerp(y, v, q), lerp(x, u, q) + e * 4.5 * k, lerp(y, v, q) - 4 * k, '150,130,120', 1, 1); } } if (f > 0) { for (let n = 0; n < 9; n++) S.fire(X - 10 - (n % 3) * 30, 200 + n * 8, 0.75 * (f < 1 ? 1 : 0.5), now + n, 1); haze(X - 30, 214, 180, 0.8, '244,140,70'); for (let n = 0; n < 5; n++) T.smoke(X - 60 - n * 70, 204, 170, 40, now + n, 0.6); } folk([[372, 176, 1], [348, 182, 2]], now, 0.2, 6);
    },
    better({ s, now, half }) {
      // 没有名字的白光还在写信；写到这里，窗外远远的几间屋子一间一间亮起来
      const k = cl(s / 7); writing({ now, half, write: 0.35 + 0.5 * k, x: 176, y: 156, w: 170, h: 78 }); haze(338, 78, 90, 0.5 * k); box(306, 40, 66, 74, '#0c1636', CLAY, 1, 2); g.save(); g.beginPath(); g.rect(307, 41, 64, 72); g.clip(); sky(1); S.earth(84, SOIL, CLAY, 0.6); [[322, 88, 0.3], [354, 88, 0.3], [338, 108, 0.42]].forEach(([x, y, z], n) => home(x, y, z, ramp(k, 0.1 + n * 0.25, 0.3 + n * 0.25))); g.restore(); box(301, 113, 76, 6, '#5a4030', CLAY, 1, 1.3);
    },
    serve({ s, now }) {
      // 有人病着，屋里只有一点弱光；邻居们提着水、端着饼、抱着毯子进来，他亮起来；高处的光也看着
      const k = ramp(s, 0.2, 4.2), b = ramp(s, 3.6, 6.6); room(216, 0.3 + 0.5 * b, 260); high(280, -10, 170, 0.4 + 0.6 * b); box(20, 104, 54, 112, '#0c1226', CLAY, 1, 1.8); box(12, 92, 70, 12, '#6a4a3a', CLAY, 1, 1.4); poly([[242, 236], [252, 224], [372, 224], [384, 236]], '#8a6a44', CLAY, 1, 1.4); for (let n = 0; n < 12; n++) seg(256 + n * 10, 225, 248 + n * 11.6, 235, CLAY, 0.6, 1); folk([[330, 212, 1]], now, 0.9 * b, 8.6, 0.4 + 0.6 * b); [[206, 214], [176, 236], [226, 250], [132, 222]].forEach(([x, y], n) => { const q = cl(k * 1.4 - n * 0.13), X = lerp(48, x, q), Y = lerp(196, y, q) - walk(now + n, q > 0 && q < 1 ? 1 : 0); if (q <= 0) return; folk([[X, Y, n]], now, 0.8, 7.4); if (n === 0) jar(X + 24, Y + 14, 32); if (n === 1) { P.bowl(X + 27, Y + 9, 16, '170,120,60', 1); } if (n === 2) { P.loaf(X + 26, Y + 6, 1.3); } if (n === 3) for (let m = 0; m < 3; m++) box(X + 14, Y + 2 + m * 5, 28, 5, ['#7a4238', '#8a5244', '#6a3a32'][m], CLAY, 1, 1); }); P.lamp(300, 150, 0.8, now, 0.3 + 0.7 * b); poly([[280, 150], [320, 150], [316, 157], [284, 157]], '#5a4030', CLAY, 1, 1.1);
    },
    oil({ s, now }) {
      // 一架子的灯，油少的火苗矮下去；有人提着油罐一盏盏添过去，火苗又高起来，一直到最后一盏
      const u = ramp(s, 0.2, 6.8) * 5; room(226, 0.4 + 0.12 * u, 200); box(16, 166, 368, 9, '#5a4030', CLAY, 1, 1.4); for (const x of [36, 364]) box(x - 5, 175, 10, 51, '#5a4030', CLAY, 1, 1.2); for (let n = 0; n < 5; n++) { const q = cl(u - n - 0.2), x = 56 + n * 72; haze(x - 14, 140, 60, 0.7 * (0.2 + 0.8 * q), '244,176,96'); P.lamp(x, 165, 1.35, now + n, 0.16 + 0.84 * q); } const i = Math.min(4, Math.floor(u)), f = u >= 5 ? 1 : u - i, jx = u >= 5 ? 372 : lerp(56 + i * 72, 56 + Math.min(4, i + 1) * 72, ramp(f, 0.7, 1)) + 26, tip = ramp(f, 0.05, 0.2) * (1 - ramp(f, 0.6, 0.72)) * (u < 5 ? 1 : 0); at(jx, 120, -0.9 * tip, () => jar(0, 10, 34, { c: '#7a5442' })); if (tip > 0.6) seg(jx - 26, 114, jx - 27, 156, '236,196,96', 1, 2.6); folk([[jx + 28, 100, 1]], now, 0.8, 9);
    },
    stars({ s, now }) {
      // 夜里亚伯拉罕站在帐篷外；高处的光说了话，天上的星一颗接一颗亮出来，多得数不完
      const k = ramp(s, 0.4, 6.4); sky(0.15); hills(202, L, R, 0.6); S.earth(214, SOIL, CLAY, 0.6); high(200, -20, 210, 0.3 + 0.7 * k); for (let n = 0; n < 260; n++) { const x = L + RND[n] * 1240, y = -120 + RND[n + 300] * 306, q = cl(k * 1.3 * 5 - RND[n + 600] * 5), r = (1.4 + RND[n + 40] * 3) * q; if (r < 0.1) continue; seg(x - r * 1.6, y, x + r * 1.6, y, '255,246,222', 0.85, 0.9); seg(x, y - r * 1.6, x, y + r * 1.6, '255,246,222', 0.85, 0.9); ell(x, y, r * 0.55, r * 0.55); fill('rgba(255,250,236,1)'); } S.longTent(92, 238, 1.5, 0.7, 1); palm(-60, 226, 74, 1); palm(376, 226, 80, 1); abram(236, 236, now, 9); for (let m = 0; m < 2; m++) fall(206 + m * 10, 10, 230 + m * 10, 220, now, { n: 12, a: 1 - 0.4 * k, ph: m * 0.4 });
    },
    wait({ s, now }) {
      // 同一顶帐篷、同一个人；月亮圆了又缺、树长高了，一年一年过去，最后身边多了一点小小的光
      const t = cl(s / 6), b = ramp(s, 6, 7.4), d = (t * 5) % 1; sky(0.9); { const x = lerp(-30, 430, d), y = 96 - Math.sin(Math.PI * d) * 70; if (t < 1) { haze(x, y, 60, 0.6); ell(x, y, 14, 14); fill('#f2e2b4'); ell(x + lerp(-26, 26, t), y - 3, 13, 13); fill('rgba(14,24,56,0.94)'); } } hills(196, L, R, 0.6); S.earth(210, SOIL, CLAY, 0.6); H.olive(320, 226, lerp(0.3, 1.5, t), now); S.longTent(92, 236, 1.5, 0.7, 1); abram(212, 236, now, 9); for (let n = 0; n < 25; n++) { if (n / 25 > t) break; S.rock(34 + (n % 9) * 17 + (Math.floor(n / 9) % 2) * 8 + RND[n] * 4, 268 - Math.floor(n / 9) * 8, 15, 8, ['#8a7a72', '#6f6470', '#9a8a7c'][n % 3]); } haze(242, 240, 80, 0.8 * b); folk([[242, 243, 1]], now, 1, 4.6 * Math.max(0.01, b), b);
    },
    oath({ s, now }) {
      // 两群人隔着界石争地，身上都发红；两边一起朝高处的光起了誓，界石立稳，红色退了，各自安静下来
      const k = ramp(s, 1.4, 3.6), b = ramp(s, 3.2, 6); land(190, { hill: 0.6 }); high(200, 0, 200, 0.2 + 0.9 * k); [[160, 238], [186, 240], [214, 240], [240, 238], [174, 228], [200, 229], [226, 228], [188, 218], [212, 218], [200, 208]].forEach(([x, y], n) => { const q = ramp(k, n * 0.07, 0.36 + n * 0.07); if (q > 0) fade(q, () => S.rock(x, y - 40 * (1 - q), 31, 11, ['#5a5668', '#4a4a66', '#64607a'][n % 3])); }); const Q = [[136, 214], [112, 236], [150, 244], [84, 222], [96, 256]]; for (const e of [-1, 1]) Q.forEach(([x, y], n) => { const X = (e < 0 ? x : 400 - x) + e * -12 * (1 - b) + Math.sin(now * 7 + n * 2) * 3 * (1 - k); light(X, y, 7, RED, 1 - b); folk([[X, y, n]], now, 0.6 * b, 7, b); if (k > 0) fall(X, y - 10, lerp(X, 200, 0.7), 40, now, { n: 6, a: Math.sin(Math.PI * cl(k * 0.7)) * (1 - 0.6 * b), ph: n * 0.17, w: 3 }); }); for (const x of [-60, -160, 470, 560]) S.rock(x, 226, 30, 16, '#4a4a66');
    },
    two({ s, now }) {
      // 大水里两块并排的大磐石，浪一次次打上来，碎成水花，石头一动不动，上面站着的人安稳
      const w = (x, i) => 206 + i * 22 + Math.sin(x * 0.03 + now * 1.3 + i * 1.6) * 9 + Math.sin(x * 0.07 - now + i) * 4, k = ramp(s, 0.6, 5.6); sky(0.4 + 0.4 * k); high(200, 0, 220, 0.3 + 0.7 * k); S.cloud(40, 40, 120, 30, now, 0.1, 1 - 0.6 * k, 30, 4); S.cloud(380, 36, 120, 30, now, 0.1, 1 - 0.6 * k, 30, 30); S.cloud(-200, 40, 150, 30, now, 0.1, 1 - 0.6 * k, 30, 50); S.cloud(600, 40, 150, 30, now, 0.1, 1 - 0.6 * k, 30, 70); const wave = (i, c) => { g.beginPath(); g.moveTo(L, 420); for (let x = L; x <= R; x += 8) g.lineTo(x, w(x, i)); g.lineTo(R, 420); g.closePath(); fill(c); ink(LAMP, 0.8, 1.4); }; wave(0, '#1b3560'); for (const [x, e] of [[126, 1], [274, -1]]) { poly([[x - 58, 280], [x - 54, 170], [x - 40, 128], [x - 12 * e, 112], [x + 34, 120], [x + 52, 156], [x + 60, 280]], '#5a5668', '232,222,206', 1, 2); for (let n = 0; n < 4; n++) path([[x - 36 + n * 22, 140 + (n % 2) * 12], [x - 32 + n * 22, 176], [x - 38 + n * 22, 206]]), ink('232,222,206', 0.35, 1.2); } poly([[78, 114], [80, 101], [322, 99], [324, 113]], '#64607a', '232,222,206', 1, 1.8); home(200, 100, 0.95, 0.4 + 0.6 * k); folk([[118, 90, 1], [138, 92, 2], [268, 91, 3]], now, 0.3 + 0.6 * k, 6); wave(1.2, '#24508c'); wave(2.6, '#1d3f70'); for (let n = 0; n < 30; n++) { const t = (now * 0.7 + RND[n]) % 1, e = n % 2 ? 1 : -1, X = e < 0 ? 62 : 338; ell(X + e * -(RND[n + 40] * 26) * t - e * 6, 222 - Math.sin(Math.PI * t) * (26 + RND[n + 80] * 40), 2, 2); fill('rgba(226,240,255,0.85)'); }
    },
    refuge({ s, now }) {
      // 后面是黑烟和红光，一群人沿路跑向山上的城；城门大开，里面亮着，人一个个进去
      const k = ramp(s, 0, 6.4), F = (t) => [lerp(-20, 292, t), lerp(262, 176, t) + Math.sin(t * 6) * 7]; land(196, { hill: 0.6 }); bad(-30, 250, 260, 130, now, 1, 22); bad(-240, 250, 260, 130, now, 1, 18); poly([[180, 206], [220, 180], [390, 176], [470, 206]], '#26304e', CLAY, 0.7, 1.4); haze(300, 130, 170, 0.9); C.citadel(300, 178, 1.05); const p = []; for (let t = 0; t <= 1.001; t += 0.05) p.push([F(t)[0], F(t)[1] + 8]); path(p); ink(CLAY, 0.35, 9); for (let n = 0; n < 11; n++) { const t = 0.18 + k * 1.25 - n * 0.055; if (t < 0 || t > 1) continue; const [x, y] = F(t); folk([[x, y + ((n * 5) % 7) - 3 - walk(now * 1.6 + n), n]], now, ramp(t, 0.5, 1), lerp(7, 5, t)); } palm(420, 206, 60, 1); home(530, 212, 0.9, 0.7, 1);
    },
    anchor({ s, now }) {
      // 风浪里的船被冲着走；锚带着绳子沉下去，爪子扣住海底的磐石，绳子绷直，船稳住了
      const k = ramp(s, 0.6, 3.6), b = ramp(s, 3.6, 4.6), W = (x) => 104 + Math.sin(x * 0.03 + now * 1.3) * 8 + Math.sin(x * 0.07 - now) * 3; sky(0.4); S.cloud(80, 14, 140, 26, now, 0.1, 1, 34, 4); S.cloud(330, 10, 140, 26, now, 0.1, 1, 34, 30); S.cloud(-170, 14, 150, 26, now, 0.1, 1, 34, 50); S.cloud(570, 14, 150, 26, now, 0.1, 1, 34, 72); const q = g.createLinearGradient(0, 100, 0, 280); q.addColorStop(0, '#24508c'); q.addColorStop(1, '#0c1a38'); g.beginPath(); g.moveTo(L, 420); for (let x = L; x <= R; x += 8) g.lineTo(x, W(x)); g.lineTo(R, 420); g.closePath(); g.fillStyle = q; g.fill(); ink(LAMP, 0.9, 1.6); const sx = lerp(84, 172, ramp(s, 0, 4)) + Math.sin(now * 0.8) * 5 * (1 - b), sy = W(sx); at(sx, sy, Math.sin(now * 1.3) * lerp(0.13, 0.03, b), () => { skiff(0, 0, 1.25, 0, 0); folk([[-16, -26, 1], [4, -28, 2], [24, -26, 3]], now, 0.8 * b, 6.6); }); poly([[L, 300], [L, 262], [60, 258], [170, 262], [206, 236], [250, 226], [300, 232], [330, 256], [470, 262], [R, 258], [R, 300]], '#4a4a66', LAMP, 0.9, 1.7); const ax = lerp(sx + 56, 208, k), ay = lerp(sy + 10, 246, k); g.beginPath(); g.moveTo(sx + 58, sy - 22); const hx = ax + 26, hy = ay - 62; g.quadraticCurveTo(lerp((sx + 58 + hx) / 2 + 40, (sx + 58 + hx) / 2, b), lerp((sy + hy) / 2 + 20, (sy - 22 + hy) / 2, b), hx, hy); ink('236,206,160', 1, 2.4); anchor(ax, ay, 0.95, lerp(0, 0.4, k)); haze(210, 226, 80, 0.8 * b); for (let n = 0; n < 9; n++) { const t = (now * 0.3 + n / 9) % 1; ring(ax + 8 + Math.sin(n * 3 + t * 6) * 8, ay - 40 - t * 70, 1.6 + (n % 3), LAMP, 0.6 * (1 - t) * (1 - b), 1); }
    },
    veil({ s, now }) {
      // 一根绳子从外面拉进来，沿着地面，穿过大幔子下面；幔子微微掀开一角，看见绳子系在最里面发光的地方
      const k = ramp(s, 0.2, 3), b = ramp(s, 2.6, 6); inner(now, 0.55 * b, 1); const p = []; for (let t = 0; t <= k + 0.001; t += 0.04) p.push([lerp(-60, 200, t), 250 - ramp(t, 0.55, 1) * 34 + Math.sin(t * 12) * 3 * (1 - t)]); if (p.length > 1) { path(p); ink('60,40,28', 1, 6.4); path(p); ink('236,206,160', 1, 4); for (let n = 1; n < p.length; n++) seg(p[n][0] - 3, p[n][1] - 2, p[n][0] + 1, p[n][1] + 2, '120,86,60', 1, 1.1); P.flow((t) => p[Math.min(p.length - 1, Math.floor((1 - t) * p.length))], now, { n: 9, k: b, sp: 0.2, c: WARM, r: 2.2 }); } folk([[14, 236, 1], [36, 256, 2], [-20, 254, 3]], now, 0.3 + 0.6 * b, 7);
    },
    first({ s, now }) {
      // 金光走在最前面，幔子向两边拉开，他走进最里面；后面的人跟到门口，光照到他们身上
      const k = ramp(s, 0.4, 5), o = ramp(s, 1, 4); inner(now, o, 1); const x = lerp(40, 124, k), y = lerp(248, 190, ramp(k, 0.4, 1)); high(200, 60, 170, 0.9 * o); son(x, y - walk(now, k < 1 ? 1 : 0), lerp(12, 15, k), now); [[110, 252], [140, 262], [172, 250], [228, 252], [260, 262], [290, 252], [50, 262], [350, 262]].forEach(([X, Y], n) => { const q = ramp(s, 2.4 + n * 0.25, 5 + n * 0.25); folk([[lerp(X - 150, X, q), Y - walk(now + n, q > 0 && q < 1 ? 1 : 0), n]], now, 0.9 * q, 6.8); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
