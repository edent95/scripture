// 《薄伽梵歌》第 18 章故事版的画面：全书收尾。黑天把前面的话总起来讲一遍，阿周那重新站起来、拿起弓，最后回到老国王的宫殿。
// 弓（bow）、车上（car）、宫殿（hall）三个布景和第 1 章同一个位置、同一套东西，动作反过来：第 1 章弓滑落、人坐倒，这里弓回到手里、人站起来。
// 阿周那 = 金，黑天 = 青蓝加细环；没有指名的「一个人」用三德的光：清明 白、躁动 橙、昏沉 灰紫；身体里的真我 = 不摇的暖白小火。金色的果子 = 果报。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { KING, KRISHNA, RAJAS, RED, RND, SANJAYA, SATTVA, SELF, SILVER, TAMAS, gita } from './bhagavad-gita-kit.js';

export const BEATS = [
  { at: '阿周那问了最后一个问题', set: 'car', dur: 5.5, p: { ask: 1 } },
  { at: '有些人认为做事本身就有过失', set: 'two', dur: 6, p: { on: 1 } },
  { at: '黑天给出自己的定论', set: 'deeds', dur: 6.5, p: { on: 1 } },
  { at: '昏沉的人糊里糊涂就丢下了', set: 'steps', dur: 6, p: { done: 0 } },
  { at: '清明的人「只因为', set: 'steps', dur: 6, p: { done: 1 }, serve: 1 },
  { at: '有身体的人不可能完全放下', set: 'body', dur: 6, p: { on: 1 } },
  { at: '黑天数出五样', set: 'five', dur: 6.5, p: { me: 0 } },
  { at: '把自我看成唯一的行动者', set: 'five', dur: 5, p: { me: 1 }, all: 1 },
  { at: '即使他杀了这些人', set: 'knot', dur: 6, p: { free: 1 } },
  { at: '看见同一个不灭的存在', set: 'jars', dur: 6, p: { one: 1 } },
  { at: '躁动的知识，把众生看成', set: 'jars', dur: 6, p: { one: 0, part: 1 } },
  { at: '成功与失败都不动心', set: 'waves', dur: 6, p: { on: 1 } },
  { at: '清明的智慧，「能分辨', set: 'views', dur: 6, p: { on: 1 } },
  { at: '开始时像毒药，最后却像甘露', set: 'cups', dur: 6.5, p: { on: 1 }, kind: 0 },
  { at: '开始像甘露、最后却像毒药', set: 'cups', dur: 6, p: { on: 1 }, kind: 1 },
  { at: '由睡眠、懒惰和疏忽而生', set: 'cups', dur: 5.5, p: { on: 1 }, kind: 2 },
  { at: '四种人各有天生的职责', set: 'four', dur: 5.5, p: { up: 0 } },
  { at: '众生从他那里生起', set: 'four', dur: 6, p: { up: 1 }, done: 1 },
  { at: '就像火总被烟笼罩', set: 'smoke', dur: 5.5, p: { on: 1 } },
  { at: '住在僻静处，饮食清淡', set: 'still', dur: 6.5, p: { on: 1 } },
  { at: '不忧伤，不贪求', set: 'enter', dur: 6.5, p: { on: 1 } },
  { at: '渡过一切难关', set: 'cross', dur: 6.5, p: { on: 1 } },
  { at: '你这个决定是徒劳的', set: 'pull', dur: 6.5, p: { on: 1 } },
  { at: '坐在转动的机器上', set: 'machine', dur: 6, p: { on: 1 } },
  { at: '照你愿意的去做吧', set: 'choose', dur: 6, p: { on: 1 } },
  { at: '你是我深爱的人', set: 'dear', dur: 6, p: { on: 1 } },
  { at: '放下一切法', set: 'lay', dur: 6.5, p: { on: 1 } },
  { at: '不带恶意地聆听', set: 'pass', dur: 6, p: { on: 1 } },
  { at: '你一心专注地听了这些吗', set: 'car', dur: 5.5, p: { ask: 0, word: 1, mist: 0.42 } },
  { at: '我恢复了正念', set: 'car', dur: 6, p: { ask: 0, word: 0, mist: 0, stand: 1 } },
  { at: '又回到他手里', set: 'bow', dur: 6, p: { hold: 1 } },
  { at: '令人汗毛直竖的对话', set: 'hall', dur: 5.5, p: { see: 1 } },
  { at: '一次又一次回想黑天那极其奇妙的形相', set: 'hall', dur: 6, p: { see: 1, glory: 1 } },
  { at: '哪里有持弓的阿周那', set: 'stand', dur: 6.5, p: { on: 1 } },
  { at: '全胜讲完了', set: 'hall', dur: 6, p: { see: 1 }, end: 1 },
];
const START = {
  car: { ask: 0, word: 0, mist: 1, stand: 0 }, two: { on: 0 }, deeds: { on: 0 }, steps: { done: 0 }, body: { on: 0 }, five: { me: 0 }, knot: { free: 0 }, jars: { one: 0, part: 0 },
  waves: { on: 0 }, views: { on: 0 }, cups: { on: 0 }, four: { up: 0 }, smoke: { on: 0 }, still: { on: 0 }, enter: { on: 0 }, cross: { on: 0 }, pull: { on: 0 }, machine: { on: 0 },
  choose: { on: 0 }, dear: { on: 0 }, lay: { on: 0 }, pass: { on: 0 }, bow: { hold: 0 }, hall: { see: 0, glory: 0 }, stand: { on: 0 },
};
const NAVY = '#22304f', FIRE = '240,140,74', SMOKE = '150,156,178';
const mix = (a, b, k) => { const u = a.split(',').map(Number), v = b.split(',').map(Number); return u.map((x, n) => Math.round(lerp(x, v[n], k))).join(','); };

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, path, palm, ring, sea, seg, sky, dawn, spokes, water } = K;
  const { cockpit, hills, ground, arjuna, krishna, dots, flag, gandiva, arrow, chariot, host } = gita(K);
  const glow = (x, y, r, c, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  /** 一道二次曲线上的点 */
  const curve = ([x0, y0], [cx, cy], [x1, y1], k) => [(1 - k) ** 2 * x0 + 2 * k * (1 - k) * cx + k * k * x1, (1 - k) ** 2 * y0 + 2 * k * (1 - k) * cy + k * k * y1];
  /** 火：三层火舌，底在 (x, y)，高 h */
  const flame = (x, y, h, now, a = 1) => {
    if (a <= 0.02 || h < 2) return;
    glow(x, y - h * 0.4, h * 1.5, FIRE, 0.34 * a);
    for (const [k, c] of [[1, '196,84,48'], [0.72, '238,146,62'], [0.42, '255,226,158']]) for (const [dx, m] of k > 0.5 ? [[-0.2, 0.72], [0.21, 0.66], [0, 1]] : [[0, 1]]) {
      const H = h * k * m, w = h * 0.24 * k, q = Math.sin(now * 5 + dx * 20 + k * 3) * h * 0.06, X = x + dx * h * k;
      g.beginPath(); g.moveTo(X - w, y); g.bezierCurveTo(X - w * 1.5, y - H * 0.42, X - w * 0.2 + q, y - H * 0.6, X + q, y - H); g.bezierCurveTo(X + w * 0.5 + q, y - H * 0.6, X + w * 1.5, y - H * 0.4, X + w, y); g.closePath(); fill(`rgba(${c},${0.88 * a})`);
    }
  };
  /** 砖砌的火坛，顶面在 y，火从上面起 */
  const altar = (x, y, k = 1) => { for (let r = 0; r < 4; r++) { const w = (30 + r * 5) * k, h = 9 * k; g.beginPath(); g.rect(x - w, y + r * h, w * 2, h); fill('#4a2f34'); ink(GOLD, 0.85, 1.1); for (let q = -w + ((r % 2) * 5 + 5) * k; q < w; q += 11 * k) seg(x + q, y + r * h, x + q, y + r * h + h, GOLD, 0.35, 0.7); } };
  /** 一颗金果子（果报） */
  const fruit = (x, y, r, a = 1) => { if (a <= 0.02) return; glow(x, y, r * 3.4, GOLD, 0.3 * a); g.globalAlpha = a; ell(x, y, r, r * 0.95); fill('#b8792c'); ink(GOLD, 1, 1.3); ell(x - r * 0.3, y - r * 0.3, r * 0.26, r * 0.2); fill('#ffe9b8'); seg(x, y - r, x + 1, y - r - 4, GOLD, 1, 1.2); g.beginPath(); g.moveTo(x + 1, y - r - 3); g.quadraticCurveTo(x + 6, y - r - 8, x + 10, y - r - 4); g.quadraticCurveTo(x + 5, y - r - 1, x + 1, y - r - 3); fill('#5c8a5e'); g.globalAlpha = 1; };
  /** 一捆柴，中心在原点 */
  const wood = (x, y, rot, k = 1) => at(x, y, rot, () => { g.scale(k, k); for (const [dy, dx] of [[4, 0], [0, 3], [-4, -2]]) { g.beginPath(); g.roundRect(-20 + dx, dy - 2.6, 40, 5.2, 2.4); fill('#6a4630'); ink(GOLD, 0.9, 0.9); ell(20 + dx, dy, 1.6, 2.5); fill('#c89a62'); } for (const x0 of [-9, 9]) seg(x0, -8, x0, 8, SILVER, 0.85, 1.4); });
  /** 雾：绕着 (x, y) 的几缕，昏沉、迷惑都用它 */
  const mist = (x, y, a, now, w = 1, c = TAMAS) => { if (a <= 0.02) return; glow(x, y, 48 * w, c, 0.4 * a); for (let n = 0; n < 7; n++) { const yy = y - 24 * w + n * 8 * w, q = Math.sin(now * 0.7 + n * 1.9) * 7; g.beginPath(); g.moveTo(x - 40 * w + q, yy); g.bezierCurveTo(x - 16 * w + q, yy - 9, x + 14 * w + q, yy + 9, x + 40 * w + q, yy); ink(mix(c, SILVER, 0.3), a * (0.75 - Math.abs(n - 3) * 0.14), 2.2); } };
  /** 陶罐当身体，里面一点不摇的小火 */
  const vessel = (x, y, h, c = SELF, a = 1) => { jar(x, y, h, 0.95); light(x, y - h * 0.4, h * 0.085 + 1.4, c, a); };
  /** 摆在地上的弓：和第 1 章结尾同一个样子 */
  const laid = () => { gandiva(232, 246, 0.78, Math.PI / 2 + 0.08, 0, { arrow: 0 }); for (let n = 0; n < 3; n++) arrow(262 + n * 14, 220 + n * 7, 0.2 + n * 0.32, 0.9); };

  return {
    car({ s, now, p }) {
      sky(0.5); dawn(0.35 + 0.55 * p.stand); hills(120, L, R, 0.8); ground(132, '#231f2e');
      for (const e of [-1, 1]) for (let r = 0; r < 3; r++) for (let n = 0; n < 26; n++) light(200 + e * (120 + n * 17 + r * 8), 142 + r * 11, 2.3, e < 0 ? LAMP : RED, 0.65);
      cockpit(); laid();
      const x = 150, y = lerp(224, 148, p.stand), near = p.word;
      if (p.stand > 0.02) { glow(x, y, 90, GOLD, 0.4 * p.stand); for (let n = 0; n < 9; n++) ell(x, lerp(224, y, n / 9), 3, 3), fill(`rgba(${GOLD},${0.3 * p.stand * (n / 9)})`); for (let n = 0; n < 4; n++) ring(x, y, 18 + n * 9, GOLD, p.stand * (0.7 - n * 0.15), 1.1); } // 站起来了
      arjuna(x, y, 0.72 + 0.28 * Math.max(p.stand, 1 - p.mist), 9); if (near > 0.02) for (let n = 0; n < 3; n++) ring(x, y, 17 + n * 8, GOLD, near * (0.6 - n * 0.17), 1); mist(x, y - 2, p.mist * 0.85, now, 0.8);
      krishna(276, 178, 1, 9.5); for (let n = 0; n < 4; n++) ring(276, 178, 21 + n * 11 + ((now * 5) % 11), KRISHNA, 0.55 - n * 0.12, 1.1);
      if (p.ask > 0.02) dots(x + 12, y - 8, 262, 182, ramp(s, 0.8, 3.4), GOLD, 34); // 他问
      if (near > 0.02) dots(262, 176, x + 13, y - 8, ramp(s, 0.6, 3), KRISHNA, 34); // 他被问
    },
    two({ s, now }) {
      sky(0.7); hills(200, L, R, 0.7); ground(212); const go = ramp(s, 1.2, 5);
      altar(98, 176); altar(302, 176); flame(302, 177, 62, now); flame(98, 177, 58 * (1 - go), now, 1 - go);
      if (go > 0.3) { for (let n = 0; n < 3; n++) { g.beginPath(); for (let q = 0; q < 14; q++) g.lineTo(98 + (n - 1) * 8 + Math.sin(q * 0.6 + now * 1.2 + n) * (2 + q * 0.7), 174 - q * 6); ink(SMOKE, (go - 0.3) * 0.6, 1.2); } for (let n = 0; n < 6; n++) { ell(82 + n * 6.4, 174, 4, 2); fill('#2c2a34'); ink(PALE, 0.5, 0.7); } }
      for (let n = 0; n < 6; n++) { const x0 = 40 + n * 23 + (n > 2 ? 2 : 0), x = x0 - go * (44 + (5 - n) * 3), y = 224 + (n % 3) * 11; for (let m = 1; m < 5; m++) { ell(x + m * 5 * go, y, 1.1, 1.1); fill(`rgba(${PALE},${0.5 * go * (1 - m / 5)})`); } light(x, y, 4.6, PALE, 1 - 0.3 * go); } // 火熄了，人走开
      for (let n = 0; n < 6; n++) { const a = Math.PI * (0.06 + n * 0.176), x = 302 + Math.cos(a) * 62, y = 214 + Math.sin(a) * 26; light(x, y, 4.6, LAMP, 1); const t = (now * 0.35 + n / 6) % 1; ell(lerp(x, 302, t), lerp(y, 164, t) - Math.sin(t * Math.PI) * 26, 1.6, 1.6); fill(`rgba(${GOLD},${Math.sin(t * Math.PI)})`); } // 这一边接着供
      for (let y = 40; y < 262; y += 9) seg(200, y, 200, y + 4, PALE, 0.35, 0.9);
    },
    deeds({ s, now }) {
      sky(0.75); hills(204, L, R, 0.6); ground(216); const X = [76, 200, 324], off = ramp(s, 2.4, 5.6);
      altar(X[0], 186, 0.86); flame(X[0], 187, 50, now); // 祭祀
      const bowl = (x, y, w) => { g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x, y + w * 1.15, x + w, y); g.closePath(); fill(NAVY); ink(GOLD, 1, 1.4); ell(x, y, w, w * 0.2); fill('#16203c'); ink(GOLD, 0.9, 1); };
      at(X[1] - 22, 172, 0.62, () => bowl(0, 0, 20)); bowl(X[1] + 18, 202, 20); for (let n = 0; n < 22; n++) { const t = (now * 0.8 + n / 22) % 1; ell(lerp(X[1] - 6, X[1] + 17, t) + RND[n] * 5, lerp(181, 201, t * t), 1.7, 1.2); fill('#f0dca8'); } for (let n = 0; n < 9; n++) { ell(X[1] + 6 + n * 3, 201 - (n % 3) * 1.6, 2, 1.4); fill('#f0dca8'); } // 布施
      light(X[2], 194, 6, SATTVA, 1); for (let n = 0; n < 3; n++) ring(X[2], 194, 14 + n * 7, SATTVA, 0.75 - n * 0.2, 1.2); ell(X[2], 214, 34, 5); fill('#2b3558'); ink(GOLD, 0.8, 1); // 苦行：坐着不动
      light(X[0] + 42, 216, 5.4, SATTVA, 1); light(X[1] - 46, 200, 5.4, SATTVA, 1);
      [[X[0] + 42, 216], [X[1] - 46, 200], [X[2], 194]].forEach(([dx, dy], n) => { const o = cl(off * 1.5 - n * 0.22), fx = X[n] + [14, 0, 0][n] + Math.sin(now * 0.8 + n) * 3, fy = lerp(112, 52, o) + Math.sin(now * 1.1 + n * 2) * 2; if (o < 0.25) seg(dx, dy, fx, fy + 9, GOLD, 0.9 * (1 - o * 4), 1.1); else { g.beginPath(); g.moveTo(fx, fy + 9); g.quadraticCurveTo(fx + 7, fy + 22, fx - 2 + Math.sin(now + n) * 3, fy + 36); ink(GOLD, 0.8, 1); g.beginPath(); g.moveTo(dx, dy); g.quadraticCurveTo(dx + 5, dy - 12, dx - 3, dy - 22); ink(GOLD, 0.5 * (1 - o), 1); } fruit(fx, fy, 9); }); // 事做了，果子的线松开
    },
    steps({ s, now, p, B }) {
      sky(0.65); hills(208, L, R, 0.7); ground(222); const k = p.done;
      for (let n = 0; n < 6; n++) { g.beginPath(); g.rect(112 + n * 26, 210 - n * 13, n === 5 ? R - 242 : 27, 13 + n * 13); fill(n % 2 ? '#27355a' : '#22304f'); ink(PALE, 0.75, 1); }
      altar(322, 112, 0.8); flame(322, 113, lerp(13, 70, k), now, lerp(0.7, 1, k));
      if (!B.serve) {
        light(44, 224, 6, TAMAS, 1); mist(44, 222, 1, now, 0.85); wood(94, 236, 0.1); // 昏沉：柴就扔在地上
        const t = ramp(s, 2.6, 4.6), up = ramp(s, 0, 2.2), x = lerp(120, 196, up) - t * 12, y = lerp(202, 164, up) + t * 6; light(x, y, 6, RAJAS, 1); for (let n = 0; n < 9; n++) { const a = -Math.PI * (0.1 + n * 0.1), l = 14 + 4 * Math.abs(Math.sin(now * 6 + n * 2)); seg(x + Math.cos(a) * 10, y + Math.sin(a) * 10, x + Math.cos(a) * l, y + Math.sin(a) * l, RAJAS, up * 0.9, 1.2); } // 躁动：喊苦，半路丢了
        wood(lerp(x + 2, 150, t), lerp(y - 15, 196, t * t), -0.3 + t * 2.7);
      } else {
        const t = ramp(s, 0, 3), x = lerp(100, 268, t), y = lerp(210, 124, t); for (let n = 0; n < 12; n++) { const q = (n / 12) * t; ell(lerp(100, 268, q), lerp(210, 124, q), 1.5, 1.5); fill(`rgba(${SATTVA},0.6)`); } light(x, y, 7, SATTVA, 1); ring(x, y, 13, SATTVA, 0.6, 1);
        const d = ramp(s, 2.8, 3.8); if (d < 0.98) wood(lerp(x + 2, 322, d), lerp(y - 17, 108, d) - Math.sin(d * Math.PI) * 14, 0); else wood(322, 108, 0.05, 0.85);
        const u = ramp(s, 3.4, 5.8); for (let n = 0; n < 3; n++) fruit([350, 300, 330][n] + Math.sin(now + n * 2) * 3, lerp(100, [36, 14, -20][n], u), 7, u); // 果子由它飘走
      }
    },
    body({ s, now }) {
      sky(0.7); hills(214, L, R, 0.6); ground(224); const b = Math.sin(now * 1.5), t = ramp(s, 1.6, 5); glow(200, 170, 120, SELF, 0.22); jar(200, 236, 136, 1); light(200, 182, 9, SELF, 1); for (let n = 0; n < 3; n++) ring(200, 182, 19 + n * 9 + b * 2.4, SELF, 0.6 - n * 0.16, 1); // 身体里的小火，一呼一吸
      for (let n = 0; n < 5; n++) for (const e of [-1, 1]) { const q = (now * 0.22 + n / 5) % 1; g.beginPath(); g.arc(200, 100, 10 + q * 62, -Math.PI / 2 + e * 0.12, -Math.PI / 2 + e * 0.8, e < 0); ink(LAMP, 0.85 * Math.sin(q * Math.PI), 1.4); }
      for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2), q = cl(t * 1.7 - m * 0.3), x = 200 + e * (76 + m * 32), y0 = 96 + m * 24, y = lerp(y0, 232 + (m % 2) * 12, q * q); if (q < 0.05) seg(200 + e * 50, 170, x, y0 + 8, GOLD, 0.7, 1); fruit(x, y, 8.5); } // 结果放下了，呼吸还在
    },
    five({ s, now, p, B }) {
      sky(0.8); hills(262, L, R, 0.5); const C = [200, 146], T = [[200, 42], [312, 112], [272, 226], [128, 226], [88, 112]], me = p.me;
      T.forEach(([x, y], n) => {
        const t = B.all ? 1 : ramp(s, 0.3 + n * 0.75, 1.3 + n * 0.75), a = t * (n === 4 ? 1 : 1 - 0.86 * me); g.globalAlpha = a; ell(x, y, 31, 31); fill('#141f3e'); ink(n === 4 ? SATTVA : GOLD, 0.9, 1.4); ring(x, y, 27, PALE, 0.4, 0.7);
        if (n === 0) { for (let m = 0; m < 12; m++) { const q = (m / 12) * TAU + now * 0.1; seg(x + Math.cos(q) * 8, y + Math.sin(q) * 8, x + Math.cos(q) * (m % 2 ? 15 : 22), y + Math.sin(q) * (m % 2 ? 15 : 22), LAMP, 0.95, 1.2); } light(x, y, 5, LAMP, 1); } // 天意：天上的一颗星
        else if (n === 1) gandiva(x + 5, y, 0.27, 0, 0.3); // 工具
        else if (n === 2) for (let m = 0; m < 4; m++) { const q = (now * 0.7 + m / 4) % 1; at(x - 14 + q * 28, y - 12 + m * 8, 0, () => { path([[-7, -4], [0, 0], [-7, 4]]); ink(FIRE, Math.sin(q * Math.PI), 2.2); seg(-15, 0, -1, 0, FIRE, 0.7 * Math.sin(q * Math.PI), 1.3); }); } // 努力
        else if (n === 3) vessel(x, y + 21, 42); // 身体
        else { light(x, y, 8, SATTVA, 1); } // 行动者
        g.globalAlpha = 1; if (n === 4 && me > 0.02) { glow(x, y, 80, SATTVA, 0.45 * me); for (let m = 0; m < 4; m++) ring(x, y, 36 + m * 8, SATTVA, me * (0.8 - m * 0.18), 1.3); }
        const L0 = Math.hypot(C[0] - x, C[1] - y), ux = (C[0] - x) / L0, uy = (C[1] - y) / L0; for (let m = 0; m < 9; m++) { const q = (m / 9 + now * 0.12) % 1, d = lerp(34, L0 - 22, q); ell(x + ux * d, y + uy * d, 1.8, 1.8); fill(`rgba(${GOLD},${0.95 * a})`); }
      });
      const k = (B.all ? 1 : ramp(s, 4, 6)) * (1 - 0.75 * me); glow(...C, 56, GOLD, 0.6 * k); at(...C, 0, () => { for (let m = 0; m < 10; m++) { const q = (m / 10) * TAU + now * 0.15; path([[Math.cos(q - 0.2) * 12, Math.sin(q - 0.2) * 12], [Math.cos(q) * 23, Math.sin(q) * 23], [Math.cos(q + 0.2) * 12, Math.sin(q + 0.2) * 12]]); g.globalAlpha = 0.25 + 0.75 * k; fill('#8a5a2a'); ink(GOLD, 0.3 + 0.7 * k, 1); g.globalAlpha = 1; } }); light(...C, 9, GOLD, 0.2 + 0.8 * k); // 五样合起来，一件事才成
    },
    knot({ now, p }) {
      sky(0.5); dawn(0.3); hills(150, L, R, 0.8); ground(162, '#231f2e'); host(1, 1, now, RED, 178, 6); const x = 120, y = 158, f = p.free; glow(x, y, 100, GOLD, 0.15 + 0.3 * f);
      for (let n = 0; n < 7; n++) { const a = (n / 7) * Math.PI, w = 1 - cl(f * 1.6 - n * 0.09); if (w > 0.02) { ell(x, y, 34, 11, a); ink('190,110,90', w, 2.4); ell(x, y, 34, 11, a); ink(GOLD, 0.6 * w, 0.8); } const d = 1 - w; if (d > 0.05) { const gx = x - 78 + n * 26, gy = 234 + (n % 3) * 11, o = n * 1.3; ell(gx, gy, 15, 6, 0.1 * (n % 3 - 1), o, o + 5); ink('190,110,90', d, 2.8); ell(gx, gy, 15, 6, 0.1 * (n % 3 - 1), o, o + 5); ink(GOLD, 0.7 * d, 0.8); for (const q of [o, o + 5]) for (const w2 of [-1, 0, 1]) { const ex = gx + Math.cos(q) * 15, ey = gy + Math.sin(q) * 6; seg(ex, ey, ex + w2 * 2.6, ey + 5, GOLD, 0.8 * d, 0.8); } }} // 「是我做的」这根绳子，松开落地
      for (const [bx, by] of [[30, 96], [30, 216], [212, 92]]) { const a = Math.atan2(by - y, bx - x); seg(x + Math.cos(a) * 34, y + Math.sin(a) * 34, bx, by, '190,110,90', 1 - f, 2); }
      arjuna(x, y, 1, 9); if (f > 0.4) for (let n = 0; n < 3; n++) ring(x, y, 18 + n * 11, GOLD, (f - 0.4) * (1 - n * 0.26), 1.1);
    },
    jars({ s, now, p }) {
      sky(0.75); hills(220, L, R, 0.55); ground(230); const o = p.one, q = p.part, P = [[46, 66], [106, 50], [166, 74], [238, 62], [296, 80], [354, 60]], HUE = [LAMP, '224,120,150', RAJAS, '150,200,120', '120,170,230', '210,180,90'];
      if (o > 0.02) { for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(L, 206 + (n - 2) * 7); for (let x = L; x <= R; x += 20) g.lineTo(x, 206 + (n - 2) * 7 + Math.sin(x * 0.02 + now * 0.7 + n * 0.5) * 5); ink(SELF, o * (0.75 - Math.abs(n - 2) * 0.22), n === 2 ? 3 : 1.4); } glow(200, 206, 260, SELF, 0.24 * o); } // 同一道光穿过每一个
      P.forEach(([x, h], n) => {
        const mine = n === 3, dark = q * ramp(s, 3, 5) * (n > 2 && !mine ? 0.85 : 0); g.globalAlpha = 1 - dark; jar(x, 246, h, 1); g.globalAlpha = 1; if (q > 0.02 && n < 3) { g.beginPath(); g.rect(x - 28, 150, 56, 106); ink(HUE[n], q, 2.2); }
        const c = q > 0.5 ? (n < 3 ? HUE[n] : TAMAS) : SELF; light(x, 246 - h * 0.4, 5.4, c, q > 0.5 && n > 2 ? (mine ? 1 : 0.12) : 1);
        if (mine && q > 0.02) { glow(x, 220, 70, TAMAS, 0.7 * q); for (let m = 0; m < 5; m++) ell(x, 218, 25 + m * 3.4, 42 + m * 3.4), ink(mix(TAMAS, SILVER, 0.3), q * (0.95 - m * 0.16), 1.6); jar(x, 246, h, 1); light(x, 246 - h * 0.4, 6, mix(TAMAS, SILVER, 0.4), q); } // 左：一格一格隔开；右：只抓着一个
      });
    },
    waves({ now }) {
      sky(0.55); const st = 0.42, B = 168; water(0, 2, st, B); const o = sea(204, 3, st, B); water(3, 7, st, B);
      light(84, 120, 8, SATTVA, 1); for (let n = 0; n < 4; n++) { ell(84, 120, 17 + n * 10, 6 + n * 3.4); ink(SATTVA, 0.8 - n * 0.18, 1.1); } // 清明：浪起浪落，它在原处
      for (let n = 1; n < 9; n++) { const y = sea(204, 3, st, B) - 10 + Math.sin(now * 2 - n * 0.4) * 5 * n * 0.3; ell(204 - n * 6, y, 2.6 - n * 0.2, 2.6 - n * 0.2); fill(`rgba(${RAJAS},${0.6 - n * 0.06})`); } light(204, o - 11, 8, RAJAS, 1); for (const e of [-1, 1]) { const y = o - 11 + e * 32; path([[197, y - e * 7], [204, y], [211, y - e * 7]]); ink(RAJAS, 0.9, 1.8); seg(204, y, 204, y - e * 14, RAJAS, 0.7, 1.4); } // 躁动：一会儿上、一会儿下
      light(322, 232, 8, mix(TAMAS, SILVER, 0.25), 0.95); mist(322, 232, 0.8, now, 0.85); for (let n = 0; n < 4; n++) { const q = (now * 0.18 + n / 4) % 1; ring(334 + Math.sin(q * 9) * 3, 222 - q * 44, 2.2, PALE, 0.7 * (1 - q), 0.9); } // 昏沉：沉在下面
    },
    views({ s, now }) {
      sky(0.8); const scene = (blur) => { g.fillStyle = '#26345e'; g.fillRect(-60, -60, 120, 66); g.fillStyle = '#1b2947'; g.fillRect(-60, 6, 120, 60); glow(26, -20, 30, GOLD, 0.7); light(26, -20, 6.5, GOLD, 1); path([[-60, 6], [-40, -8], [-22, 2], [-4, -14], [14, 6]]); g.closePath(); fill('#141f3e'); ink(PALE, 0.7, 0.9); path([[-11, 56], [-3, 26], [18, 8], [24, 8], [10, 28], [11, 56]]); g.closePath(); fill('#8f713f'); ink(GOLD, 1 - blur * 0.5, 1.2); path([[-4, 27], [-34, 12], [-40, 14], [-10, 37]]); g.closePath(); fill('#4a4a62'); ink(PALE, 0.8, 1); ell(-42, 15, 11, 5); fill('#05080f'); ink(RED, 0.95, 1.3); for (let m = 0; m < 3; m++) seg(-31 + m * 5, 11 + m * 2, -34 + m * 5, 22 + m * 3, RED, 0.95, 1.6); }; // 一条路分两岔：一条通向光，一条通向坑、拦着栏杆
      [[74, SATTVA, 0], [200, RAJAS, 1], [326, TAMAS, 2]].forEach(([x, c, k], n) => {
        const a = ramp(s, n * 1.2, 1.2 + n * 1.2), y = 128; g.globalAlpha = a; g.save(); ell(x, y, 55, 55); g.clip(); g.translate(x, y);
        if (k === 0) scene(0); else if (k === 1) { scene(1); for (const [dx, dy, o] of [[-9, 4, 0.55], [8, -5, 0.45], [4, 8, 0.35]]) { g.save(); g.globalAlpha = a * o; g.translate(dx + Math.sin(now * 2 + dx) * 2.5, dy); scene(1); g.restore(); } g.globalAlpha = a; } else { g.rotate(Math.PI); scene(0); g.rotate(-Math.PI); g.fillStyle = 'rgba(40,32,60,0.42)'; g.fillRect(-60, -60, 120, 120); }
        g.restore(); ring(x, y, 55, k === 2 ? mix(TAMAS, SILVER, 0.3) : c, 1, 2.4); ring(x, y, 60, c, 0.5, 0.9); g.globalAlpha = 1; light(x, 220, 7, k === 2 ? mix(TAMAS, SILVER, 0.2) : c, a); path([[x - 6, 210], [x - 26, 180]]); ink(c, 0.6 * a, 1); path([[x + 6, 210], [x + 26, 180]]); ink(c, 0.6 * a, 1); if (k === 2) mist(x, 220, 0.6 * a, now, 0.6); });
    },
    cups({ s, now, B }) {
      const kind = B.kind, C = [SATTVA, RAJAS, mix(TAMAS, SILVER, 0.25)][kind]; sky(0.65); hills(196, L, R, 0.5); g.fillStyle = '#3a2836'; g.fillRect(L, 214, R - L, 400); seg(L, 214, R, 214, GOLD, 0.9, 1.4); for (let n = 1; n < 7; n++) seg(L, 214 + n * n * 2, R, 214 + n * n * 2, GOLD, 0.2, 0.7);
      const t = ramp(s, 0.4, 5.4) * 4; // 从第一杯走到最后一杯
      for (let n = 0; n < 5; n++) {
        const x = 48 + n * 76, k = kind === 0 ? n / 4 : kind === 1 ? 1 - n / 4 : 0.35, seen = cl(t - n + 1), liq = kind === 2 ? '96,88,116' : mix('58,84,40', '255,214,120', k), nice = kind === 2 ? 0 : cl(k * 2 - 1), bad = kind === 2 ? 0 : cl(1 - k * 2);
        if (nice > 0) { glow(x, 164, 52, GOLD, 0.6 * nice * seen); for (let m = 0; m < 9; m++) { const a = -Math.PI * (0.1 + m * 0.1); seg(x + Math.cos(a) * 30, 160 + Math.sin(a) * 18, x + Math.cos(a) * 42, 160 + Math.sin(a) * 30, GOLD, 0.9 * nice * seen, 1.2); } }
        if (bad > 0) for (let m = 0; m < 3; m++) { g.beginPath(); for (let q = 0; q < 12; q++) g.lineTo(x - 10 + m * 10 + Math.sin(q * 0.8 + now * 1.6 + m * 2) * 4, 154 - q * 4.4); ink('136,176,84', 0.8 * bad * seen, 1.5); } // 毒气
        g.beginPath(); g.moveTo(x - 23, 160); g.bezierCurveTo(x - 22, 190, x - 6, 194, x - 4, 196); g.lineTo(x - 3, 207); g.lineTo(x - 14, 214); g.lineTo(x + 14, 214); g.lineTo(x + 3, 207); g.lineTo(x + 4, 196); g.bezierCurveTo(x + 6, 194, x + 22, 190, x + 23, 160); g.closePath(); fill(NAVY); ink(GOLD, 0.55 + 0.45 * seen, 1.5); for (let m = 0; m < 5; m++) { ell(x - 14 + m * 7, 174 - Math.abs(m - 2) * 1.4, 2, 2.6); ink(GOLD, 0.7, 0.8); } ell(x, 160, 23, 6.4); fill(`rgb(${liq})`); ink(GOLD, 1, 1.3); if (bad > 0.2) for (let m = 0; m < 4; m++) ring(x - 12 + m * 8, 160 + (m % 2) * 2, 1.8 + Math.sin(now * 3 + m) * 0.6, '170,206,110', bad, 0.9);
        if (kind === 2) mist(x, 172, 0.75, now + n, 0.8);
      }
      const lx = 48 + t * 76, ly = kind === 2 ? 112 + Math.sin(now * 0.8) * 3 : 100 - Math.abs(Math.sin(t * Math.PI)) * 13; for (let n = 0; n <= t * 6; n++) { ell(48 + n * 12.67, (kind === 2 ? 112 : 100) - (kind === 2 ? 0 : Math.abs(Math.sin((n / 6) * Math.PI)) * 13), 1.3, 1.3); fill(`rgba(${C},0.75)`); } light(lx, ly, 7, C, 1); if (kind === 2) mist(lx, ly, 0.9, now, 0.7);
    },
    four({ s, now, p, B }) {
      sky(0.8); hills(212, L, R, 0.6); ground(222); const X = [56, 152, 248, 344], up = p.up;
      X.forEach((x, n) => { const a = B.done ? 1 : ramp(s, n * 0.7, 1 + n * 0.7); g.globalAlpha = a; ell(x, 232, 40, 8); fill('#26345a'); ink(GOLD, 0.8, 1.1); at(x, 230, 0, () => {
        if (n === 0) { for (let m = 0; m < 6; m++) { g.beginPath(); g.roundRect(-27, -8 - m * 6, 50, 5, 1.5); fill('#b99a62'); ink(GOLD, 1, 0.9); for (let q = 0; q < 6; q++) seg(-22 + q * 7, -5.6 - m * 6, -18 + q * 7, -5.6 - m * 6, '70,46,30', 0.9, 0.9); } for (const q of [-13, 9]) seg(q, -40, q, -2, '150,60,60', 1, 1.6); flame(25, -42, 18, now); g.beginPath(); g.moveTo(15, -42); g.quadraticCurveTo(25, -31, 35, -42); g.closePath(); fill('#7a4a2c'); ink(GOLD, 1, 1.1); seg(25, -36, 25, 0, GOLD, 1, 1.8); } // 贝叶经和一盏灯
        else if (n === 1) { at(-6, -36, -0.12, () => gandiva(0, 0, 0.42, 0, 0, { arrow: 0 })); g.beginPath(); g.arc(15, -24, 17, 0, TAU); fill('#5a3140'); ink(GOLD, 1, 1.6); ring(15, -24, 11, GOLD, 0.7, 0.9); ell(15, -24, 4, 4); fill(`rgba(${GOLD},1)`); } // 弓和盾
        else if (n === 2) { g.beginPath(); g.moveTo(-32, -44); g.quadraticCurveTo(-24, -14, -4, -4); ink('150,104,60', 1, 4.4); seg(-19, -18, 34, -34, '150,104,60', 1, 3.6); path([[-12, -10], [12, 0], [-6, 1]]); g.closePath(); fill('#8fa0c4'); ink(SILVER, 1, 1); for (let m = 0; m < 5; m++) { const q = 12 + m * 6, h = 24 + (m % 2) * 6; seg(q, 0, q + 1, -h, '206,176,92', 1, 1.1); for (let v = 0; v < 4; v++) for (const e of [-1, 1]) { ell(q + 1 + e * 1.9, -h + v * 3.6, 1.3, 2, e * 0.5); fill('#e6c872'); } } } // 犁和谷穗
        else { g.beginPath(); g.moveTo(-34, -46); g.quadraticCurveTo(0, -56, 34, -46); ink('150,104,60', 1, 4); for (const e of [-1, 1]) { seg(e * 28, -47, e * 28 - 6, -28, GOLD, 0.9, 1); seg(e * 28, -47, e * 28 + 6, -28, GOLD, 0.9, 1); jar(e * 28, 0, 29, 1); } } // 挑水的担子
      }); g.globalAlpha = 1; });
      if (up > 0.02) { const T = [200, 40]; glow(...T, 130, SILVER, 0.55 * up); for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU + now * 0.05; seg(T[0] + Math.cos(a) * 22, T[1] + Math.sin(a) * 22, T[0] + Math.cos(a) * (n % 2 ? 32 : 42), T[1] + Math.sin(a) * (n % 2 ? 32 : 42), SILVER, 0.8 * up, 1.2); } light(...T, 13, SILVER, up); X.forEach((x) => { const A = [x, 174], M = [lerp(x, 200, 0.2), 92], Z = [lerp(x, 200, 0.85), 66], end = ramp(s, 1.2, 4.2); g.beginPath(); for (let q = 0; q <= 20; q++) g.lineTo(...curve(A, M, Z, (q / 20) * end)); ink(GOLD, 0.6 * up, 1.4); for (let m = 0; m < 6; m++) { const q = (now * 0.22 + m / 6) % 1; if (q < end) light(...curve(A, M, Z, q), 2.4, GOLD, Math.sin(q * Math.PI)); } }); } // 四样事，都敬到同一个地方；一样高
    },
    smoke({ now }) {
      sky(0.6); hills(212, L, R, 0.7); ground(222); altar(200, 196, 1.25); flame(200, 198, 118, now);
      for (let n = 0; n < 26; n++) { const q = (now * 0.06 + n / 26) % 1, e = n % 2 ? 1 : -1, x = 200 + e * (44 - Math.sin(q * Math.PI) * 30) + Math.sin(q * 6 + now * 0.5 + n) * (8 + q * 22), y = 188 - q * 230, a = Math.sin(Math.PI * cl(q * 1.1)); glow(x, y, 26 + q * 44, SMOKE, 0.34 * a); }
      for (let n = 0; n < 9; n++) { g.beginPath(); for (let q = 0; q <= 34; q++) { const k = q / 34; g.lineTo(200 + (n - 4) * (13 + k * 7) + Math.sin(k * 7 - now * 0.9 + n * 0.8) * (4 + k * 20), 176 - k * 220); } ink(mix(SMOKE, SILVER, 0.3), 0.5 - Math.abs(n - 4) * 0.07, 1.3); } // 有火就有烟
      arjuna(84, 218, 1, 7.5); ring(84, 218, 14, GOLD, 0.6, 1); at(60, 244, 0, () => gandiva(0, 0, 0.42, Math.PI / 2, 0, { arrow: 0 }));
    },
    still({ s, now }) {
      sky(0.9); hills(196, L, R, 1); ground(210, '#16203a'); // 山脚一间草棚
      g.beginPath(); g.moveTo(258, 226); g.lineTo(258, 168); g.lineTo(354, 168); g.lineTo(354, 226); g.closePath(); fill('#2a2a3c'); ink(PALE, 0.8, 1.1); for (let n = 0; n < 11; n++) seg(262 + n * 9, 170, 262 + n * 9, 226, PALE, 0.25, 0.7); g.beginPath(); g.moveTo(290, 226); g.lineTo(290, 194); g.quadraticCurveTo(306, 178, 322, 194); g.lineTo(322, 226); g.closePath(); fill('#0a1022'); ink(GOLD, 0.8, 1); g.beginPath(); g.moveTo(242, 174); g.lineTo(306, 122); g.lineTo(370, 174); g.closePath(); fill('#5a4632'); ink(GOLD, 0.95, 1.4); for (let n = 0; n < 15; n++) seg(306, 124, 248 + n * 8.3, 173, GOLD, 0.35, 0.7); palm(384, 226, 86, 0.8); palm(32, 224, 74, 0.7);
      const x = 158, y = 184; ell(x, 214, 42, 7); fill('#4a3f34'); ink(GOLD, 0.8, 1); glow(x, y, 90, SATTVA, 0.3); light(x, y, 8.5, SATTVA, 1); g.beginPath(); g.moveTo(208, 218); g.quadraticCurveTo(218, 232, 228, 218); g.closePath(); fill(NAVY); ink(GOLD, 1, 1.1); for (let n = 0; n < 4; n++) { ell(213 + n * 3.4, 217, 2, 1.5); fill('#f0dca8'); }
      for (let n = 0; n < 6; n++) { const q = ramp(s, 0.8 + n * 0.65, 2.2 + n * 0.65), a = (n / 6) * TAU + 0.3, x0 = x + Math.cos(a) * 46, y0 = 148 + Math.sin(a) * 40, x1 = 66 + n * 34 + (n > 2 ? 6 : 0), y1 = 242 + (n % 2) * 9, X = lerp(x0, x1, q), Y = lerp(y0, y1, q * q); if (q < 0.3) seg(x, y, x0, y0, '190,110,90', 0.8 * (1 - q * 3.3), 1.3); at(X, Y, a + q * 2, () => { path([[-9, -4], [-3, -9], [6, -7], [10, 1], [4, 8], [-7, 6]]); g.closePath(); fill(q > 0.95 ? '#262434' : '#5a3038'); ink(q > 0.95 ? PALE : '216,120,100', q > 0.95 ? 0.55 : 0.95, 1.2); seg(-4, -4, 4, 3, PALE, 0.4, 0.8); }); } // 我慢、暴力、傲慢、欲望、愤怒、占有：六块一块块落下
    },
    enter({ s, now }) {
      sky(0.9); const C = [246, 104], t = ramp(s, 0.6, 5); glow(...C, 210, KRISHNA, 0.55); for (let n = 0; n < 8; n++) ring(...C, 40 + n * 17 + ((now * 5) % 17), KRISHNA, 0.75 - n * 0.09, 1.2); for (let n = 0; n < 32; n++) { const a = (n / 32) * TAU + now * 0.04; seg(C[0] + Math.cos(a) * 33, C[1] + Math.sin(a) * 33, C[0] + Math.cos(a) * (n % 2 ? 42 : 52), C[1] + Math.sin(a) * (n % 2 ? 42 : 52), KRISHNA, 0.85, 1.2); } light(...C, 25, KRISHNA, 1);
      for (let n = 0; n < 32; n++) light(L + 20 + n * 39, 244, 4.6, [LAMP, RED, GOLD, SANJAYA][n % 4], 0.95); seg(L, 256, R, 256, PALE, 0.8, 1.2); // 众生一样高、一样大
      const A = [84, 232], M = [96, 120]; g.beginPath(); for (let q = 0; q <= 24; q++) g.lineTo(...curve(A, M, C, (q / 24) * t)); ink(SATTVA, 0.75, 1.6); for (let n = 0; n < 9; n++) { ell(...curve(A, M, C, (n / 9) * t), 2, 2); fill(`rgba(${SATTVA},0.9)`); } light(...curve(A, M, C, t), 7.5, SATTVA, 1);
    },
    cross({ s, now }) {
      sky(0.6); const st = 0.36, B = 160, t = ramp(s, 0.6, 5.4); water(0, 3, st, B); const S = [54, 206], M = [180, 150], Z = [332, 142];
      g.beginPath(); g.moveTo(352, 176); g.quadraticCurveTo(300, 178, 288, 192); g.quadraticCurveTo(360, 214, R, 210); g.lineTo(R, 120); g.quadraticCurveTo(420, 132, 380, 156); g.closePath(); fill('#26345a'); ink(GOLD, 0.95, 1.3); // 对岸
      glow(338, 134, 120, KRISHNA, 0.5); krishna(344, 134, 1, 11); for (let n = 0; n < 4; n++) ring(344, 134, 26 + n * 12 + ((now * 5) % 12), KRISHNA, 0.6 - n * 0.13, 1.1); water(4, 7, st, B + 4);
      for (let n = 0; n <= 26; n++) { const [x, y] = curve(S, M, Z, n / 26); seg(x - 6, y + 9, x + 6, y + 9, KRISHNA, 0.9, 2.2); seg(x - 9, y + 13, x + 9, y + 13, KRISHNA, 0.35, 1.1); } // 一条青蓝的光路
      at(116, 254, 0, () => { for (let n = 0; n < 6; n++) { ell(0, 0, 62 - n * 10, 20 - n * 3.2); if (!n) fill('#070b18'); ink(n % 2 ? PALE : RED, 0.55 + n * 0.07, 1.3); } for (let n = 0; n < 8; n++) { const q = (now * 0.2 + n / 8) % 1, a = q * 9 + n; ell(Math.cos(a) * 60 * (1 - q), Math.sin(a) * 19 * (1 - q), 1.6, 1.2); fill(`rgba(${LAMP},${1 - q})`); } }); // 不听的那一头：漩涡
      const [x, y] = curve(S, M, Z, t * 0.86); arjuna(x, y, 1, 8); for (let n = 0; n < 2; n++) ring(x, y, 16 + n * 8, GOLD, 0.6 - n * 0.2, 1);
    },
    pull({ s, now }) {
      sky(0.5); dawn(0.35); hills(158, L, R, 0.8); ground(170, '#231f2e'); for (let n = 0; n < 30; n++) light(296 + n * 17, 178 + (n % 3) * 11, 2.6, RED, 0.85); flag(320, 178, 30, RED, now); flag(386, 186, 32, RED, now + 2);
      const P = (k) => (k < 0.5 ? curve([210, 214], [130, 176], [56, 196], k * 2) : curve([56, 196], [70, 262], [212, 232], k * 2 - 1)), t = ramp(s, 0.4, 5.4); for (let n = 0; n <= 40 * t; n++) { const [x, y] = P(n / 40); ell(x, y, 2, 1.5); fill(`rgba(${GOLD},${n < 20 ? 0.5 : 0.95})`); } // 走开，绕一圈，又回来了
      const [x, y] = P(t); glow(262, 176, 88, GOLD, 0.2 + 0.25 * t); gandiva(268, 180, 0.86, 0, 0, { arrow: 1 }); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + 262) / 2, Math.max(y, 190) + 26 * (1 - t), 262, 184); ink(GOLD, 0.95, 1.7); arjuna(x, y, 1, 8.5); // 一根线连着他和弓
    },
    machine({ s, now }) {
      sky(0.7); const cx = 200, cy = 172, w = now * 0.45; ground(258);
      seg(cx, 246, cx, 40, PALE, 1, 5); const gear = (x, y, rx, ry, m, a0, c) => { const pts = []; for (let n = 0; n < m * 4; n++) { const a = (n / (m * 4)) * TAU + a0, k = n % 4 < 2 ? 1 : 0.88; pts.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]); } path(pts); g.closePath(); fill(c); ink(GOLD, 1, 1.3); }; gear(cx, 240, 88, 17, 22, w, '#3c2c38'); ell(cx, 240, 56, 10); ink(GOLD, 0.7, 1); gear(332, 248, 48, 10, 13, -w * 1.7, '#3c2c38'); gear(68, 248, 48, 10, 13, -w * 1.7, '#3c2c38');
      const N = 10, seat = (n) => { const a = (n / N) * TAU + w; return [cx + Math.cos(a) * 140, cy + Math.sin(a) * 34, Math.sin(a), n]; }, all = Array.from({ length: N }, (_, n) => seat(n)).sort((a, b) => a[2] - b[2]);
      const HUE = [GOLD, RED, LAMP, SANJAYA, RAJAS, '200,150,210']; const one = ([x, y, d, n]) => { const k = 0.8 + d * 0.22; seg(x, y - 82, x, y, GOLD, 0.9, 1.3); ell(x, y + 2, 12 * k, 4 * k); fill('#5a3140'); ink(GOLD, 1, 1.1); light(x, y - 10, 7.4 * k, HUE[n % 6], 0.9); ell(x, y - 10, 3 * k, 3 * k); fill('rgba(255,255,255,1)'); }; // 每个的心里都有同一点白光
      ell(cx, cy, 140, 34); fill('rgba(38,52,90,0.75)'); ink(GOLD, 1, 1.6); for (let n = 0; n < N; n++) { const [x, y] = seat(n); seg(cx, cy, x, y, GOLD, 0.45, 1); } all.filter((q) => q[2] < 0).forEach(one);
      seg(cx, cy, cx, 40, PALE, 1, 5); glow(cx, 118, 80, SILVER, 0.5); light(cx, 118, 11, SILVER, 1); for (let n = 0; n < 3; n++) ring(cx, 118, 20 + n * 9, SILVER, 0.65 - n * 0.17, 1.1); all.filter((q) => q[2] >= 0).forEach(one);
      g.beginPath(); g.moveTo(44, 88); g.quadraticCurveTo(200, -36, 356, 88); g.quadraticCurveTo(200, 122, 44, 88); g.closePath(); fill('rgba(90,49,64,0.55)'); ink(GOLD, 1, 1.6); for (let n = -4; n <= 4; n++) { g.beginPath(); g.moveTo(200, 24); g.quadraticCurveTo(200 + n * 22, 42, 200 + n * 37, 100 - n * n * 0.7); ink(GOLD, 0.6, 0.9); }
      for (let n = 0; n < 3; n++) { const a = now * 0.9 + n * 2.1; ell(cx, cy + 10, 158, 42, 0, a, a + 0.7); ink(LAMP, 0.7, 1.4); }
    },
    choose({ s, now }) {
      sky(0.55); dawn(0.55); hills(128, L, R, 0.9); ground(140, '#231f2e'); const A = [186, 226], E = [[-440, 176], [50, 140], [160, 140], [268, 140], [384, 140], [840, 180]], t = ramp(s, 0.6, 4);
      E.forEach(([x, y], n) => { const M = [lerp(A[0], x, 0.42) + (n % 2 ? 26 : -26), lerp(A[1], y, 0.5) + 6], lo = [], hi = [], r1 = [], r2 = []; for (let m = 0; m <= 20; m++) { const q = (m / 20) * t, [X, Y] = curve(A, M, [x, y], q), z = cl((Y - 136) / 90), w = 2 + 15 * z, v = Math.abs(x - A[0]) > 220 ? 1 : 0; lo.push([X - w * (1 - v), Y - w * 0.5 * v]); hi.push([X + w * (1 - v), Y + w * 0.5 * v]); r1.push([X - w * 0.4 * (1 - v), Y - w * 0.2 * v]); r2.push([X + w * 0.4 * (1 - v), Y + w * 0.2 * v]); }
        path([...lo, ...hi.reverse()]); g.closePath(); fill('#5a4636'); path(lo); ink(GOLD, 0.7, 1); path(hi); ink(GOLD, 0.7, 1); for (const u of [r1, r2]) { path(u); ink('40,30,30', 0.8, 1.6); } for (let m = 2; m < 20; m += 3) for (const [u, e] of [[lo, -1], [[...hi].reverse(), 1]]) { const [X, Y] = u[m]; ell(X + e * 3, Y, 1 + cl((Y - 136) / 60) * 1.6, 0.8 + cl((Y - 136) / 60)); fill(`rgba(${PALE},0.8)`); } }); // 几条路都亮着，没有哪一条更宽
      for (const e of [-1, 1]) for (let n = 0; n < 16; n++) light(200 + e * (216 + n * 15), 160 + (n % 3) * 9, 2.2, e < 0 ? LAMP : RED, 0.5);
      arjuna(...A, 1, 10); for (let n = 0; n < 3; n++) ring(...A, 20 + n * 9 + Math.sin(now * 1.4) * 1.5, GOLD, 0.65 - n * 0.17, 1.1); krishna(lerp(214, 246, ramp(s, 0.4, 2.6)), lerp(236, 254, ramp(s, 0.4, 2.6)), 1, 8); // 黑天退开一步
    },
    dear({ s, now }) {
      sky(1); const t = ramp(s, 0.4, 4.6), x = lerp(120, 178, t), kx = lerp(300, 222, t), y = 146; glow(200, y, 190, KRISHNA, 0.22 + 0.32 * t); glow(200, y, 90, GOLD, 0.35 * t); arjuna(x, y, 1, 10); krishna(kx, y, 1, 11);
      for (let n = 0; n < 6; n++) { const a = cl(t * 1.6 - n * 0.12); ell(200, y, 62 + n * 15, 46 + n * 14); ink(n % 2 ? GOLD : KRISHNA, a * (0.85 - n * 0.11), 1.4); } for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU + now * 0.12, k = cl(t * 1.6 - 0.5); ell(200 + Math.cos(a) * 144, y + Math.sin(a) * 122, 2, 2); fill(`rgba(${n % 2 ? KRISHNA : GOLD},${k * (0.5 + 0.4 * Math.sin(now * 2 + n))})`); }
      if (t < 0.98) dots(kx - 12, y, x + 12, y, 1 - t * 0.6, KRISHNA, 26);
    },
    lay({ s, now }) {
      sky(0.8); hills(206, L, R, 0.6); ground(216); const x = 150, y = 168, t = ramp(s, 1, 4), K0 = [286, 62]; glow(...K0, 120, KRISHNA, 0.45); g.beginPath(); g.moveTo(K0[0] - 9, K0[1] - 5); g.lineTo(x - 17, y - 4); g.lineTo(x + 15, y + 12); g.lineTo(K0[0] + 9, K0[1] + 7); g.closePath(); g.globalAlpha = 0.42 * t; fill(`rgb(${KRISHNA})`); g.globalAlpha = 1; dots(K0[0] - 12, K0[1] + 9, x + 12, y - 9, ramp(s, 2.6, 5), KRISHNA, 0); krishna(...K0, 1, 13); for (let n = 0; n < 4; n++) ring(...K0, 28 + n * 12 + ((now * 5) % 12), KRISHNA, 0.6 - n * 0.13, 1.1);
      const Q = [[34, 226], [78, 246], [128, 252], [186, 250], [240, 240], [286, 230], [334, 238]]; Q.forEach(([a, b], n) => { // 各种规矩：柱子、经卷、火坛、碗，本来一根根绳子都拴着他
        if (n % 3 === 0) { g.beginPath(); g.rect(a - 5, b - 30, 10, 30); fill('#3a466c'); ink(PALE, 0.95, 1.1); g.beginPath(); g.rect(a - 8, b - 34, 16, 5); fill('#3a466c'); ink(GOLD, 0.95, 1); } else if (n % 3 === 1) { for (let m = 0; m < 4; m++) { g.beginPath(); g.roundRect(a - 14, b - 6 - m * 5, 28, 4.2, 1.5); fill('#a08654'); ink(GOLD, 0.95, 0.8); } } else { altar(a, b - 16, 0.42); }
        const cut = cl(t * 1.6 - n * 0.09), tx = a, ty = b - 24; if (cut < 0.5) { seg(x, y, tx, ty, GOLD, 0.95, 1.4); } else { const u = cl(cut * 2 - 1); g.beginPath(); g.moveTo(tx, ty); g.bezierCurveTo(lerp(lerp(x, tx, 0.6), tx + 9, u), lerp(lerp(y, ty, 0.6), ty + 6, u), tx + 12 * u, b + 2, lerp(x, tx + 24, u), lerp(y, b + 6, u)); ink(GOLD, 0.8, 1.3); } });
      arjuna(x, y, 1, 9.5); for (let n = 0; n < 15; n++) { const q = ramp(s, 2.6 + n * 0.13, 4.6 + n * 0.13), a = (n / 15) * TAU, r = 19 + (n % 3) * 5; ell(x + Math.cos(a) * r - q * 24, y + Math.sin(a) * r - q * 50, 3.2, 2.6); fill(`rgba(30,20,28,${1 - q})`); ink(RED, 0.95 * (1 - q), 1); } if (t > 0.5) for (let n = 0; n < 2; n++) ring(x, y, 17 + n * 9, GOLD, (t - 0.5) * (1.3 - n * 0.4), 1.1); // 罪的黑点散掉
    },
    pass({ s, now }) {
      sky(0.7); hills(120, L, R, 0.7); ground(130); const lamp = (x, y, k, a) => { flame(x, y - 3 * k, 19 * k * a, now + x, a); g.beginPath(); g.moveTo(x - 13 * k, y - 4 * k); g.quadraticCurveTo(x, y + 10 * k, x + 15 * k, y - 6 * k); g.quadraticCurveTo(x, y - 1 * k, x - 13 * k, y - 4 * k); g.closePath(); fill('#6a4230'); ink(GOLD, 0.95, 1.1); };
      const rows = [[1, 0, 246, 1.5], [3, 72, 214, 1.15], [6, 50, 184, 0.88], [11, 36, 160, 0.64], [21, 26, 143, 0.44]]; for (let r = 4; r >= 0; r--) { const [n, gap, y, k] = rows[r]; for (let m = 0; m < n; m++) { const x = 200 + (m - (n - 1) / 2) * gap, off = (r === 2 && m === 5) || (r === 3 && m === 1) || (r === 1 && m === 0), a = off ? 0 : ramp(s, r * 0.9 + 0.2, r * 0.9 + 1.4); if (off) { g.beginPath(); g.moveTo(x - 13 * k, y + 4 * k); g.quadraticCurveTo(x, y - 14 * k, x + 13 * k, y + 4 * k); g.closePath(); fill('#262434'); ink(PALE, 0.8, 1); } else lamp(x, y, k, a); if (r && !off) { const [pn, pg, py] = rows[r - 1], pm = Math.round(((m + 0.5) / n) * pn - 0.5), px = 200 + (pm - (pn - 1) / 2) * pg, q = ramp(s, r * 0.9 - 0.5, r * 0.9 + 0.7); if (q > 0 && q < 1) light(lerp(px, x, q), lerp(py, y, q) - 12 - Math.sin(q * Math.PI) * 16, 2.4, GOLD, 1); } } } // 一盏点着下一盏；扣着的灯，点不进去
    },
    bow({ now, p }) {
      const u = p.hold, sl = 1 - u; sky(0.5); dawn(0.25 + 0.6 * u); hills(196, L, R, 0.8); ground(208, '#231f2e'); host(1, 0.55, now, RED, 214, 5); glow(120, 150, 130, GOLD, 0.12 + 0.3 * u);
      krishna(52, 178, 1, 8); for (let n = 0; n < 2; n++) ring(52, 178, 21 + n * 8, KRISHNA, 0.5 - n * 0.2, 1);
      const x = lerp(214, 178, u), y = lerp(226, 128, u); gandiva(x, y, 1.06, lerp(1.42, -0.12, u), 0, { arrow: u > 0.7 ? 1 : 0 }); if (u <= 0.7) arrow(150, 238, 0.25, 1.2); arjuna(120, lerp(158, 150, u), 1, 9.5); for (let n = 0; n < 4; n++) ring(120, 152, 18 + n * 9, GOLD, 0.3 + 0.4 * u - n * 0.14, 1.1); // 和第 1 章同一个位置，这次弓是往上回到手里
    },
    hall({ s, now, p, B }) {
      g.fillStyle = '#0b1024'; g.fillRect(L, -400, R - L, 1100); for (const x of [-350, -250, -150, -50, 50, 350, 450, 550, 650, 750]) { g.beginPath(); g.rect(x - 11, -140, 22, 350); fill('#1a2342'); ink(PALE, 0.75, 1.1); for (let n = -7; n <= 7; n += 3.5) seg(x + n, -130, x + n, 200, PALE, 0.24, 0.6); path([[x - 11, 46], [x - 24, 26], [x + 24, 26], [x + 11, 46]]); g.closePath(); fill('#243056'); ink(GOLD, 0.8, 1.1); g.beginPath(); g.rect(x - 17, 200, 34, 10); fill('#243056'); ink(GOLD, 0.8, 1); }
      for (let n = 0; n < 12; n++) { const x0 = -400 + n * 100; g.beginPath(); g.moveTo(x0, 20); g.quadraticCurveTo(x0 + 25, -18, x0 + 50, -22); g.quadraticCurveTo(x0 + 75, -18, x0 + 100, 20); ink(GOLD, 0.6, 1.2); } ground(208, '#131b36');
      for (let n = 0; n < 3; n++) { g.beginPath(); g.rect(72 + n * 8, 200 - n * 8, 104 - n * 16, 8); fill('#22304f'); ink(GOLD, 0.9, 1); } g.beginPath(); g.moveTo(98, 184); g.lineTo(98, 104); g.quadraticCurveTo(124, 72, 150, 104); g.lineTo(150, 184); g.closePath(); fill('#2a2244'); ink(GOLD, 1, 1.6); g.beginPath(); g.moveTo(104, 180); g.lineTo(104, 108); g.quadraticCurveTo(124, 82, 144, 108); g.lineTo(144, 180); ink(GOLD, 0.5, 0.8); for (let n = 0; n < 9; n++) { const a = Math.PI * (1.1 + n * 0.1); seg(124 + Math.cos(a) * 26, 108 + Math.sin(a) * 24, 124 + Math.cos(a) * 33, 108 + Math.sin(a) * 32, GOLD, 0.8, 1); }
      light(124, 152, 7.4, KING, 0.55); for (let n = 0; n < 3; n++) ring(124, 152, 13 + n * 6, KING, 0.4 - n * 0.12, 0.9);
      const x = 250, y = 194, G = p.glory, c = B.end ? ramp(s, 1.2, 5) : 0, t = p.see * (1 - 0.72 * c), ox = lerp(300, 250, c), oy = lerp(82, 138, c); if (G > 0.02) glow(300, 82, 210, GOLD, 0.5 * G);
      if (B.end) dots(x - 10, y - 8, 134, 158, ramp(s, 0, 1.6) * (1 - c), SANJAYA, 16); else if (G < 0.5) dots(x - 10, y - 8, 134, 158, ramp(s, 1.6, 4.4), SANJAYA, 16); // 说给老国王听
      if (t > 0.02) {
        if (c < 0.9) { path([[x + 4, y - 7], [ox - 86 * t, oy + 34 * t], [ox + 86 * t, oy + 34 * t]]); g.closePath(); g.globalAlpha = 0.16 * t * (1 - c); fill(`rgb(${SANJAYA})`); g.globalAlpha = 1; }
        ell(ox, oy, 88 * t, 56 * t); fill('#1a1a2c'); g.save(); ell(ox, oy, 87 * t, 55 * t); g.clip(); at(ox, oy, 0, () => {
          g.scale(t, t); const q = g.createLinearGradient(0, -56, 0, 30); q.addColorStop(0, '#2c3e68'); q.addColorStop(1, '#8a6a58'); g.fillStyle = q; g.fillRect(-90, -58, 180, 118); g.fillStyle = '#231f2e'; g.fillRect(-90, 14, 180, 50); seg(-90, 14, 90, 14, PALE, 0.8, 1); for (const e of [-1, 1]) for (let r = 0; r < 3; r++) for (let n = 0; n < 6; n++) light(e * (44 + n * 9 + r * 4), 20 + r * 8, 1.6, e < 0 ? LAMP : RED, 0.9);
          if (G < 0.98) { g.globalAlpha = 1 - G; path([[-32, 22], [32, 22], [40, 44], [-40, 44]]); g.closePath(); fill('#5a3140'); ink(GOLD, 1, 1.2); for (const e of [-1, 1]) seg(e * 28, 22, e * 28, -20, GOLD, 1, 1.4); g.beginPath(); g.moveTo(-38, -18); g.quadraticCurveTo(0, -50, 38, -18); g.closePath(); fill('#7a4a2c'); ink(GOLD, 1, 1.2); arjuna(-14, 8, 1, 5.4); krishna(15, 8, 1, 5.4); g.globalAlpha = 1; for (let n = 0; n < 6; n++) { const u = (now * 0.3 + n / 6) % 1; ell(lerp(-8, 9, u), 8 - Math.sin(u * Math.PI) * 13, 1.3, 1.3); fill(`rgba(${n % 2 ? GOLD : KRISHNA},${(1 - G) * Math.sin(u * Math.PI)})`); } }
          if (G > 0.02) { g.fillStyle = `rgba(28,40,84,${0.75 * G})`; g.fillRect(-90, -58, 180, 118); for (let n = 0; n < 72; n++) { const a = (n / 72) * TAU + now * 0.03, l = [96, 52, 72][n % 3]; seg(Math.cos(a) * 14, Math.sin(a) * 14, Math.cos(a) * l * G, Math.sin(a) * l * G, n % 2 ? '255,226,158' : KRISHNA, 0.9 * G, 1.3); } for (let n = 0; n < 60; n++) { const a = n * 2.4, r = 9 * Math.sqrt(n); light(Math.cos(a + now * 0.04) * r * 1.3, Math.sin(a + now * 0.04) * r * 0.8, 1.5, '255,226,158', G); } light(0, 0, 13, KRISHNA, G); ring(0, 0, 19, SILVER, G, 1.4); } // 一千个太阳
        }); g.restore(); ell(ox, oy, 88 * t, 56 * t); ink(SANJAYA, 1, 1.6); ell(ox, oy, 93 * t, 60 * t); ink(SANJAYA, 0.4, 0.8);
      }
      light(x, y, 5.4 + G * 1.6, SANJAYA, 1); for (let n = 0; n < 4; n++) ring(x, y, 11 + n * 6 + G * Math.sin(now * 4 + n) * 1.6, SANJAYA, (0.7 - n * 0.15) * (1 - 0.5 * c), 1);
    },
    stand({ s, now }) {
      const d = ramp(s, 0, 3.6); sky(0.4); dawn(0.5 + 0.5 * d); glow(134, 150, 230, GOLD, 0.6 * d); for (let n = 0; n < 23; n++) { const a = -Math.PI * (n / 22); seg(134 + Math.cos(a) * 88, 160 + Math.sin(a) * 88, 134 + Math.cos(a) * (n % 2 ? 150 : 210) * d, 160 + Math.sin(a) * (n % 2 ? 150 : 210) * d, GOLD, 0.35 * d, 1.2); }
      hills(170, L, R, 0.9); ground(186, '#231f2e'); for (const e of [-1, 1]) for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) light(200 + e * (150 + n * 15 + r * 7), 194 + r * 11, 2.3, e < 0 ? LAMP : RED, 0.75);
      const x = 134; chariot(x, 246, 1.3, Math.sin(now) * 0.14, now, { riders: 0 }); arjuna(x - 44, 182, 1, 8); ring(x - 44, 182, 14, GOLD, 0.8, 1.1); krishna(x + 12, 188, 1, 7.4); gandiva(x - 20, 180, 0.46, 0, 0, { arrow: 0 }); // 弓在手里，人站着
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
