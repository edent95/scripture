// 《撒母耳记上》第 12 章，「讲成故事」的写法：老人要退下去了，伸出一双空手请大家告他；讲从前，讲到他们自己；割麦子的大晴天里下起雷雨；他说他不会停止替他们祷告。
// 镜头：p 里的 cx、cy、z。撒母耳在左，扫罗（戴金圈，高出一个头）在他旁边，百姓在右边和后面。上帝只用光；雷雨只画天色、风、雨和一闪。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  samyoung: { ...FOLK.samuelboy }, bedan: { ...FOLK.man, top: '#7a5f8a', cloth: '#7a5f8a', shade: '#5d4769', sash: '#e0b860' },
  son1: { ...FOLK.brother, top: '#9aa6b0', cloth: '#9aa6b0', shade: '#76828c', sash: '#7a3f3f' }, son2: { ...FOLK.brother, top: '#7a8c9c', cloth: '#7a8c9c', shade: '#5c6c7a', sash: '#c9a04a' },
  foe: { ...FOLK.soldier, top: '#7a3a34', cloth: '#8c4038', shade: '#642a28', turban: '#b0803a' },
};
const TALL = 1.2;
const MEET = { cx: 200, cy: 148, z: 0.9, up: 1, tell: 0, palm: 0, saul: 0, yes: 0, look: 0, st: 0, wind: 0, pray: 0, clear: 0, go: 0, fear: 0 };
const START = {
  meetA: { ...MEET, up: 0 }, meetB: MEET, meetC: MEET, storm: MEET, after: { ...MEET, st: 1, clear: 0 },
  ages: { x: 0, z: 1.2 }, hands: { cx: 200, cy: 150, z: 1, open: 0 }, exodus: { cx: 200, cy: 150, z: 0.9 }, forget: { cx: 260, cy: 150, z: 1 }, foes: { cx: 200, cy: 140, z: 1, go: 0 },
  cry: { cx: 200, cy: 150, z: 1.1 }, savers: { cx: 60, cy: 150, z: 1.3, on: 0 }, safe: { cx: 200, cy: 150, z: 0.9 }, nahash: { cx: 200, cy: 150, z: 1 },
  fork: { cx: 200, cy: 150, z: 0.9, way: 0 }, idol: { cx: 200, cy: 150, z: 1.3 }, night: { cx: 200, cy: 150, z: 0.9 },
};
export const BEATS = chain(START, [
  ['昨夜的火堆只剩下灰', 'meetA', 7, { cx: 230, cy: 144, z: 0.7 }],
  ['撒母耳站了起来', 'meetA', 6, { cx: 172, cy: 166, z: 1.6, up: 1, tell: 1 }],
  ['他看了看身边的扫罗', 'meetA', 6, { cx: 190, cy: 134, z: 2.2, tell: 0, saul: 1 }],
  ['他还是个小孩子的时候', 'ages', 9, { x: 470, z: 1.15 }],
  ['他请大家告他', 'meetB', 6, { cx: 200, cy: 152, z: 1.1, tell: 1 }],
  ['我拿过谁的牛', 'meetB', 6, { cx: 360, cy: 168, z: 1.5, tell: 0.6 }],
  ['他的两个儿子收过别人的钱', 'meetB', 7, { cx: 66, cy: 160, z: 1.9, tell: 0 }],
  ['他把两只手伸出来', 'hands', 7, { cx: 200, cy: 150, z: 1.25, open: 1 }],
  ['一个牵着牛的老人先摇了摇头', 'meetB', 7, { cx: 340, cy: 162, z: 1.35, palm: 1, yes: 1 }],
  ['他的受膏者也是见证', 'meetB', 6, { cx: 190, cy: 146, z: 1.4, palm: 0.5, yes: 0, pray: 0.6 }],
  ['看着那双空手', 'meetB', 6, { cx: 206, cy: 146, z: 2.5, palm: 1, pray: 0 }],
  ['撒母耳的话还没有完', 'meetC', 6, { cx: 180, cy: 146, z: 0.95, tell: 1 }],
  ['他从很久以前讲起', 'exodus', 8, { cx: 220, cy: 150, z: 1.1 }],
  ['上帝就差人来救他们', 'savers', 9, { cx: 262, cy: 154, z: 1.05, on: 1 }],
  ['他们一边听，一边点头', 'meetC', 6, { cx: 330, cy: 158, z: 1.5, yes: 1, tell: 0.4 }],
  ['撒母耳忽然讲到了他们自己', 'nahash', 8, { cx: 190, cy: 156, z: 1.2 }],
  ['点着的头停住了', 'meetC', 5, { cx: 340, cy: 158, z: 2.1, yes: 0 }],
  ['所有的人都转过头去看扫罗', 'meetC', 7, { cx: 236, cy: 136, z: 1.5, look: 1 }],
  ['这就是你们所选的王', 'meetC', 6, { cx: 190, cy: 142, z: 1.85, look: 1, saul: 1, tell: 0 }],
  ['前面有两条路', 'fork', 7, { cx: 120, cy: 146, z: 1.35, way: 1 }],
  ['另一条路，是', 'fork', 7, { cx: 300, cy: 150, z: 1.35, way: 2 }],
  ['天很热，一片云也没有', 'storm', 7, { cx: 330, cy: 140, z: 0.72 }],
  ['现在不是割麦子的时候吗', 'storm', 6, { cx: 520, cy: 172, z: 1.5 }],
  ['我要向耶和华呼求', 'storm', 6, { cx: 168, cy: 150, z: 1.75, tell: 1 }],
  ['有人抬头看了看', 'storm', 6, { cx: 350, cy: 110, z: 1.2, fear: 0.3, tell: 0 }],
  ['他转过身，举起两只手', 'storm', 7, { cx: 158, cy: 138, z: 1.7, pray: 1, fear: 0 }],
  ['先来的是风', 'storm', 6, { cx: 520, cy: 160, z: 1.05, wind: 1, st: 0.3 }],
  ['天黑了下来', 'storm', 8, { cx: 280, cy: 128, z: 0.66, st: 1 }],
  ['雨砸在麦子上', 'storm', 6, { cx: 356, cy: 166, z: 1.45, fear: 1 }],
  ['有人在雨里喊', 'storm', 7, { cx: 236, cy: 158, z: 1.15, fear: 1, pray: 0 }],
  ['他们求来的王也站在雨里', 'storm', 7, { cx: 224, cy: 140, z: 2.3 }],
  ['看着这些淋湿的人', 'after', 6, { cx: 190, cy: 152, z: 1.5, tell: 1, fear: 1 }],
  ['错了就是错了', 'after', 6, { cx: 330, cy: 160, z: 1.45, fear: 0.4, tell: 1 }],
  ['不要再去抱着虚空的东西', 'idol', 8, { cx: 200, cy: 162, z: 1.75 }],
  ['不会丢弃他的子民', 'after', 7, { cx: 260, cy: 138, z: 0.8, clear: 0.35, fear: 0.1 }],
  ['大家压在心里', 'after', 6, { cx: 344, cy: 156, z: 1.9, clear: 0.4, fear: 0 }],
  ['我绝不会停止为你们祷告', 'night', 9, { cx: 190, cy: 166, z: 1.45 }],
  ['云裂开一道缝', 'after', 8, { cx: 480, cy: 146, z: 0.95, clear: 1, tell: 0 }],
  ['最后一句，他说得很重', 'after', 6, { cx: 160, cy: 150, z: 1.9, clear: 1, tell: 1 }],
  ['大家又一次去看扫罗', 'after', 6, { cx: 270, cy: 148, z: 1.15, look: 1, tell: 0 }],
  ['雨水顺着他头上的金圈', 'after', 7, { cx: 222, cy: 122, z: 3, look: 1 }],
  ['撒母耳拿起手杖', 'after', 9, { cx: 176, cy: 146, z: 0.95, look: 1, go: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, tree, cam, flat, sky, house, bush, rock, sheep, altar, staff, stars, ridge, wheat } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, ov = (x) => ((x % 1) + 1) % 1;
  /** 牛，头朝右；背脊离地约 60 */
  const ox = (x, y, k, now, { face = 1, go = 0, c = '#a8683c', d = '#86502c' } = {}) => put(x, y, k, () => { [[-22, d, 0], [17, d, 2], [-16, c, 1.6], [23, c, 3.6]].forEach(([u, q, o]) => { const w = go ? Math.sin(now * 4.4 + o) * 6 : 0; limb([[u, -26], [u + w * 0.4, -13], [u + w, -2]], q, 6.4); limb([[u + w, -1.6], [u + w + 2, -1.6]], '#3a2622', 4.6); }); const t = Math.sin(now * 1.1 + x * 0.1) * 1.6; limb([[-31, -44], [-37, -30], [-36 + t, -14]], d, 2.6); oval(-36 + t, -12, 2.6, 4, '#3a2622'); poly([[-32, -48], [-20, -54], [14, -58], [27, -54], [28, -30], [16, -22], [-20, -22], [-32, -30]], c); limb([[-32, -48], [-20, -54], [14, -58], [27, -54], [28, -30], [16, -22], [-20, -22], [-32, -30], [-32, -48]], c, 5); poly([[24, -52], [40, -56 + t], [40, -38 + t], [26, -28]], c); limb([[43, -50 + t], [54, -40 + t]], c, 11); oval(56, -38 + t, 4.6, 4.8, '#d9a98a'); limb([[41, -56 + t], [44, -66 + t], [51, -69 + t]], '#efe2c4', 3.2); limb([[37, -55 + t], [36, -65 + t], [42, -70 + t]], '#d8c8a4', 3); oval(35, -51 + t, 5.4, 2.8, d, 0.4); }, 0, face);
  /** 远处的一个百姓：长袍、头；stick 拿一根棍子 */
  const mini = (x, y, k, c, stick = 0, lean = 0) => { poly([[x - 2.6 * k + lean, y - 14 * k], [x + 2.6 * k + lean, y - 14 * k], [x + 4 * k, y], [x - 4 * k, y]], c); oval(x + lean * 1.2, y - 16.6 * k, 2.6 * k, 2.8 * k, '#9a623f'); oval(x + lean * 1.2 - 0.5 * k, y - 18 * k, 2.8 * k, 1.9 * k, '#2e2020'); if (stick) limb([[x + 4.6 * k, y], [x + 5.4 * k, y - 22 * k]], '#8a5a34', 0.9 * k); };
  const ROBE = ['#c9b48a', '#8a9a8f', '#a86a5a', '#5f7f8f', '#b98a4a', '#7a6a86', '#d8c9a8'];
  /** 一群小人：x0–x1，从 y 起 rows 排，gap 一个多宽 */
  const throng = (x0, x1, y, rows, gap, now, { k = 0.9, step = 9, stick = 0, move = 0, o = 0 } = {}) => { for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * gap * 0.5, n = 0; x < x1; x += gap, n++) { const i = (r * 37 + n * 7 + o) % 300; mini(x + (RN[i] - 0.5) * gap * 0.7, y + r * step + RN[i + 200] * 3 - (move ? Math.abs(Math.sin(now * 5 + i)) * 1.6 : 0), k * (1 + r * 0.09), ROBE[i % 7], stick && i % 3 === 0); } };
  const spear = (x, y, h, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#a87a48', 2.6); poly([[-3.4, -h + 1], [0, -h - 13], [3.4, -h + 1]], '#dfe3e2'); }, rot);
  const night = (a, c = '8,10,34') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1600, -900, 3600, 2200); } };
  const CROWD = [['elder', 316, 0], ['woman', 350, 5], ['man', 384, 1], ['man2', 418, 6], ['woman2', 452, 2]];
  /** 吉甲的早上：撒母耳、扫罗、百姓；右边是麦田。st 雷雨，clear 雨后裂开的光 */
  const meet = ({ s, now, p, B }) => {
    const v = cam(p, now), st = p.st * (1 - p.clear * 0.75), dawn = B.set === 'meetA'; sky(dawn ? 'dawn' : 'day', v, now, { sun: dawn ? [330, 150, 16] : st < 0.4 ? [306, 44, 15] : null, hills: ['#a9b08c', '#8f9a70'], y: 178 });
    if (st > 0.02) { fade(st, () => { wash(['#151a28', '#2c3644', '#56636c']); lens(v, 0.28, () => ridge(168, 30, '#39434c', 0.011, 1)); lens(v, 0.45, () => ridge(178, 17, '#323c40', 0.017, 4)); }); lens(v, 0.2, () => { for (let n = 0; n < 12; n++) { const x = -260 + n * 90 + Math.sin(now * 0.3 + n) * 12 + (1 - p.st) * 300, y = 18 + RN[n] * 34, c = ['#1c222e', '#262e3a', '#303a45'][n % 3]; fade(cl(st * 1.6 - RN[n + 20] * 0.4), () => { oval(x, y, 82, 22, c); oval(x + 30, y - 12, 48, 20, c); oval(x - 34, y - 8, 40, 16, c); }); } }); }
    if (p.clear > 0.05) lens(v, 0.6, () => { fade(p.clear * 0.8, () => { poly([[430, -60], [500, -60], [640, 230], [420, 230]], 'rgba(255,238,190,.35)'); poly([[455, -60], [480, -60], [570, 230], [470, 230]], 'rgba(255,244,210,.4)'); glow(466, 0, 150, 0.7, '255,240,200'); }); });
    lens(v, 1, () => {
      flat(196, '#b7aa72'); poly([[-1500, 200], [420, 196], [420, 208], [-1500, 216]], '#6fa0b8'); for (let n = 0; n < 9; n++) put(-60 + n * 40, 220 - Math.sin((n / 8) * Math.PI) * 6, 0.86, () => { poly([[-10, 0], [-11, -24], [-5, -32], [6, -30], [11, -14], [10, 0]], '#a39a8c'); poly([[3, 0], [5, -30], [11, -14], [10, 0]], '#847b6e'); });
      // 麦田
      const lean = p.wind * 16; put(0, 0, 1, () => { for (let r = 0; r < 3; r++) for (let x = 486 + r * 6; x < 1000; x += 9) { const i = (Math.round(x) + r * 50) % 300, w = Math.sin(now * (1.3 + p.wind * 4) + x * 0.03) * 4 + lean + p.st * 6, h = 42 * (0.85 + RN[i] * 0.3) * (1 - p.st * 0.28), y = 222 + r * 12; limb([[x, y], [x + w * 0.4, y - h * 0.5], [x + w, y - h + w * 0.2]], i % 2 ? '#d8a83e' : '#e6bd58', 2.6); oval(x + w, y - h - 3 + w * 0.2, 2.6, 6, '#f0cf74', 0.2 + p.wind * 0.6); } });
      throng(-420, 40, 232, 2, 15, now, { k: 1.25 }); throng(300, 480, 222, 2, 15, now, { k: 1.2, o: 40 });
      if (dawn) for (const [x, y] of [[262, 268], [120, 276]]) { oval(x, y, 20, 5, '#6a5a50'); limb([[x - 13, y], [x + 11, y - 4]], '#3a2c28', 4); limb([[x - 8, y - 5], [x + 13, y + 1]], '#4a3a32', 4); for (let n = 0; n < 4; n++) { const u = ov(now * 0.16 + n / 4); oval(x + Math.sin(u * 6 + n) * 5, y - 8 - u * 46, 3 + u * 5, 4 + u * 5, `rgba(120,110,110,${0.3 * (1 - u)})`); } }
      // 两个儿子
      const sad = B.at.startsWith('他的两个儿子') ? 1 : 0; person('son1', 44, 246, { face: 1, k: 0.98, breath: br(now, 3), nod: lerp(0.04, 0.55, sad * ramp(s, 0.4, 1.8)), lean: sad * 0.08 }); person('son2', 78, 242, { face: 1, k: 0.98, breath: br(now, 5), nod: lerp(0.04, 0.45, sad * ramp(s, 0.7, 2.2)) });
      // 牛和驴
      if (B.set === 'meetB') { ox(326, 272, 0.96, now, { face: -1, c: '#b98a5a', d: '#98703f' }); S.donkey(480, 262, 1, now, { face: -1 }); }
      // 百姓
      const lk = p.look, F = p.fear, up = B.at.startsWith('有人抬头'); CROWD.forEach(([w, x, d], n) => { const no = B.at.startsWith('一个牵着牛') && n === 0; person(w, x, 246 + d, { k: 0.97, face: no ? (s % 1.4 < 0.7 && s < 4.2 ? 1 : -1) : -1, breath: br(now, n) * (1 + F), nod: (up ? -0.5 : 0.04) + p.yes * (no ? 0 : 0.16 + 0.14 * Math.sin(now * 3.4 + n)) + F * 0.24 * (up ? 0 : 1), lean: F * 0.24 * (up ? 0 : 1), h1: up ? (n % 2 ? [13, -101] : [10, -44]) : F > 0.6 && n % 2 ? [lerp(12, 30, F), lerp(-46, -96, F)] : F > 0.6 ? [16, -88] : n === 0 ? [18, -56] : [10, -44], h2: F > 0.6 && n % 2 ? [24, -92] : null }); if (n === 0 && F < 0.6 && !up) staff(x - 18, 248, 92); });
      // 扫罗
      const away = p.go; person('saul', 230, 256, { k: TALL, face: p.saul > 0.5 && p.look < 0.5 ? -1 : 1, breath: br(now), nod: B.at.startsWith('看着那双') ? 0.3 : lk * 0.1 + st * 0.06 });
      if (p.st > 0.3) for (let n = 0; n < 5; n++) { const u = ov(now * 0.7 + n / 5); oval(230 + [21, -16, 23, -13, 20][n], 128 + u * u * 46, 1.2, 2.2, `rgba(214,230,244,${0.9 * (1 - u)})`); }
      // 撒母耳
      const sx = lerp(160, 8, ramp(away, 0.15, 1)), f = away > 0.02 ? -1 : B.at.startsWith('他看了看身边') || B.at.startsWith('这就是') ? 1 : B.at.startsWith('他转过身') || p.pray > 0.7 ? -1 : 1, sit = 1 - ramp(p.up, 0, 0.8), P = p.pray, pl = p.palm;
      if (sit > 0.02) box(142, 240, 30, 18, '#7a6a64', 5);
      const h1 = P > 0.02 ? [lerp(18, 22, P), lerp(-56, -112, P)] : pl > 0.02 ? [lerp(12, 34, pl), lerp(-48, -62, pl)] : p.tell > 0.02 ? [lerp(14, 34, p.tell), lerp(-52, -76 - Math.sin(now * 1.7) * 4, p.tell)] : sit > 0.5 ? null : [17, -56];
      person('samuel', sx, 258, { face: f, sit, seat: 20, step: away > 0.02 && away < 0.98 ? now * 4.6 : null, breath: br(now, 1), nod: P > 0.5 ? -0.35 : 0.03, h1, h2: P > 0.02 ? [lerp(-4, 6, P), lerp(-42, -112, P)] : pl > 0.02 ? [lerp(8, 27, pl), lerp(-46, -58, pl)] : null });
      if (P < 0.02 && pl < 0.02 && p.tell < 0.02) staff(sx + f * 17, 260, 100, 0); else if (pl < 0.02 || P > 0.02) staff(134, 260, 100, 0);
    });
    if (p.st > 0.25) { S.rain(now, 0.5 * cl(p.st * 1.4 - 0.3) * (1 - 0.8 * p.clear)); if (B.set === 'storm') { const c = ov(now / 3.3), fl = c < 0.05 ? 1 : c > 0.09 && c < 0.12 ? 0.6 : 0; if (fl && p.st > 0.6) { lens(v, 0.2, () => { limb([[430, -20], [416, 30], [434, 44], [412, 92], [424, 104], [408, 150]], '#f4f2ff', 3); limb([[434, 44], [452, 70], [446, 90]], '#e2e4ff', 1.8); }); g.fillStyle = `rgba(226,232,255,${0.2 * fl})`; g.fillRect(-900, -700, 2400, 1700); } } }
  };
  return {
    meetA: meet, meetB: meet, meetC: meet, storm: meet, after: meet,
    /** 走在前头：从孩子走成白头发 */
    ages({ s, now, p }) {
      const x0 = 470 * cl(s / 8.4), v = { cx: 160 + x0, cy: 154, z: p.z }; sky('dusk', v, now, { sun: [250, 128, 19], hills: ['#a0626a', '#7c4c5c'], y: 196 });
      lens(v, 1, () => { flat(220, '#8a6250'); poly([[-900, 238], [1900, 236], [1900, 262], [-900, 266]], '#b08a6a'); for (let n = 0; n < 14; n++) (n % 2 ? bush : rock)(-160 + n * 80, 226 + (n % 3) * 2, 0.7, n % 2 ? '#7d7a52' : '#9a7a6a');
        const X = 200 + x0, a = X < 330 ? 0 : X < 480 ? 1 : 2, gone = 1 - ramp(x0, 20, 110); if (gone > 0.05) { S.tent(130, 236, 0.9, 0.6); person('hannah', 178, 250, { face: 1, h1: [24, -76 - Math.sin(now * 4) * 5] }); }
        throng(X - 330, X - 70, 236, 3, 16, now, { k: 1.3, move: 1 }); person('man', X - 76, 252, { k: 0.95, face: 1, step: now * 4.4 }); person('woman', X - 46, 256, { k: 0.95, face: 1, step: now * 4.4 + 2 });
        const w = a === 0 ? 'samyoung' : a === 1 ? 'samyoung' : 'samuel', k = a === 0 ? lerp(0.62, 0.8, cl(x0 / 130)) : 1; person(w, X, 258, { k, face: 1, step: now * 4.6, h1: a ? [19, -56] : [12, -46] }); if (a) staff(X + 19, 258, 100, a === 2 ? 1 : 0); });
    },
    /** 两只手，手心朝上，什么也没有 */
    hands({ now, p }) {
      const v = cam(p, now), o = p.open; wash(['#9cc0c8', '#cfd3b8', '#d9cfa6']); lens(v, 0.4, () => { throng(-300, 760, 250, 3, 44, now, { k: 3.2, step: 30 }); g.fillStyle = 'rgba(217,211,180,.55)'; g.fillRect(-900, -500, 2400, 1500); });
      lens(v, 1, () => { const H = FOLK.samuel.skin, H2 = '#8f5c3c', y = lerp(196, 152, o) + Math.sin(now * 1.2) * 1.4; for (const e of [-1, 1]) put(200 + e * 62, y, 1, () => { poly([[-70, 96], [-40, 34], [-18, 26], [-10, 60], [-30, 130]], '#e9e2d0'); limb([[-40, 34], [-14, 26]], '#6f8fb0', 5); limb([[-30, 44], [2, 6]], H, 25); g.beginPath(); g.ellipse(10, -4, 27, 17, -0.24, 0, 6.2832); g.fillStyle = H; g.fill(); for (let n = 0; n < 4; n++) limb([[22 + n * 1.5, -14 + n * 7], [48 - Math.abs(n - 1.4) * 5, -24 + n * 8.5]], H, 8.4); limb([[-4, -12], [8, -32]], H, 9); oval(10, -3, 17, 9.4, '#c08a64', -0.24); limb([[-2, -4], [12, 1], [23, -3]], H2, 1.4); limb([[2, 3], [14, 5]], H2, 1.2); }, 0, e); });
    },
    /** 摩西和亚伦走在前面，后面一长串人，夜里过去是白天 */
    exodus({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 146, 18], hills: ['#a87a72', '#c08a68'], y: 198 }); lens(v, 0.5, () => { for (const [x, k] of [[-150, 1], [-60, 0.7]]) poly([[x - 80 * k, 206], [x, 206 - 92 * k], [x + 80 * k, 206]], '#b98a62'); });
      lens(v, 1, () => { flat(214, '#cfa674'); S.dust(224, now, 0.16); for (let r = 0; r < 3; r++) for (let n = 0; n < 26; n++) { const x = 196 - n * 19 - r * 6 + Math.sin(n + r) * 3; mini(x, 228 + r * 10 - n * 0.3 - Math.abs(Math.sin(now * 4.6 + n * 2 + r)) * 1.6, 1.35, ROBE[(n * 3 + r) % 7], n % 4 === 0); } person('woman', 176, 254, { k: 0.94, face: 1, step: now * 4.4 }); person('child', 206, 256, { k: 0.64, face: 1, step: now * 6 }); person('aaron', 250, 256, { face: 1, step: now * 4.4 + 1, h1: [16, -52] }); person('mosesold', 292, 258, { face: 1, step: now * 4.4, h1: [22, -58] }); staff(314, 258, 106); });
    },
    /** 屋里亮着灯，人在吃喝；屋外的祭坛长了草 */
    forget({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#8a5668', '#6a4458'], y: 190 });
      lens(v, 1, () => { flat(208, '#7a6a4a'); wheat(-420, -30, 216, 34, now); box(270, 116, 190, 112, '#d0b086'); box(262, 106, 206, 14, '#aa8c64', 2); box(292, 138, 124, 90, '#ffd490', 3); glow(352, 180, 120, 0.4); person('man', 316, 227, { k: 0.8, face: 1, sit: 1, seat: 14, h1: [28, -60 - Math.sin(now * 2) * 4], breath: br(now) }); person('woman', 392, 227, { k: 0.8, face: -1, sit: 1, seat: 14, h1: [26, -44], breath: br(now, 2) }); box(338, 206, 34, 6, '#8a5a38', 2); limb([[355, 210], [355, 227]], '#8a5a38', 4); S.jar(348, 207, 0.5); S.jar(362, 207, 0.4, '#8f4a2a'); box(420, 140, 5, 88, '#aa8c64');
        altar(140, 252, 1.35, now); for (let n = 0; n < 18; n++) { const x = 96 + n * 5.4, w = Math.sin(now * 1.2 + n) * 3, y = n % 3 ? 254 : 226; limb([[x, y], [x + w * 0.5, y - 12], [x + w, y - 20 - RN[n] * 14]], n % 2 ? '#7f9a54' : '#66803f', 2.6); } oval(142, 205, 14, 3.4, '#4a3f3c'); });
    },
    /** 三面来的军队，中间几间房子 */
    foes({ now, p }) {
      const v = cam(p, now), G = p.go; sky('fire', v, now, { hills: ['#6a2c34', '#52222e'], y: 170 });
      lens(v, 1, () => { flat(186, '#6a4038'); for (const [x, k] of [[168, 0.8], [206, 0.95], [244, 0.8]]) house(x, 238, k, 0, '#c9a47a', '#a07f5a'); person('woman', 186, 250, { k: 0.7, face: -1, lean: 0.2, nod: 0.3, h1: [13, -88] }); person('child', 206, 251, { k: 0.46, face: -1 }); person('man', 226, 250, { k: 0.72, face: 1, h1: [28, -60] });
        for (let r = 0; r < 3; r++) for (let n = 0; n < 20; n++) { const b = Math.abs(Math.sin(now * 6 + n + r * 2)) * 1.4; S.soldier(lerp(-330, -148, G) + n * 13 + r * 5, 222 + r * 15 - b, 1.5, '#7a3f3a', '#b0805a'); S.soldier(lerp(730, 548, G) - n * 13 - r * 5, 222 + r * 15 - b, 1.5, '#8a5a34', '#b0805a'); } for (let n = 0; n < 24; n++) S.soldier(60 + n * 12, lerp(176, 196, G) + (n % 2) * 5 - Math.abs(Math.sin(now * 6 + n)), 1, '#5a3a4a', '#a87858'); for (const [x, f] of [[lerp(-150, 60, G), 1], [lerp(540, 344, G), -1]]) { S.steed(x, 252, 0.72, now, '#d8c4a8', '#b09a80'); void f; } S.dust(256, now, 0.16, '240,170,130'); });
    },
    /** 一群人在黑里举着手 */
    cry({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { y: 194, hills: ['#2a3158', '#20264a'] }); lens(v, 1, () => { flat(210, '#2f3350'); S.above(200, 220, 0.6, now); throng(-300, 700, 220, 2, 17, now, { k: 1.2 }); [['man', 104, 1], ['woman2', 146, 1], ['elder', 196, 1], ['woman', 248, -1], ['man2', 292, -1]].forEach(([w, x, f], n) => person(w, x, 254 + (n % 2) * 4, { k: 0.97, face: f, sit: n % 2 ? 0 : 1, seat: 10, legs: 'cross', nod: -0.4, breath: br(now, n) * 1.6, h1: n % 2 ? [22, -108 - Math.sin(now * 2 + n) * 3] : [24, -78 - Math.sin(now * 2 + n) * 3], h2: n % 2 ? [8, -110] : [10, -82] })); put(334, 262, 1, () => { poly([[-30, -4], [-26, -13], [10, -14], [26, -9], [26, 2], [-28, 3]], '#7a5a3c'); oval(30, -5, 8, 8, '#8a6a48'); limb([[-8, -13], [-4, 2]], '#5a3f28', 2.4); }); night(0.12); });
    },
    /** 一个接一个站出来的人 */
    savers({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [440, 150, 18], hills: ['#a87a7a', '#8a6464'], y: 198 }); lens(v, 1, () => { flat(218, '#a08a62'); [['gideon', 110], ['bedan', 206], ['jephthah', 302], ['samuel', 398]].forEach(([w, x], n) => { const u = ramp(p.on, n * 0.22, n * 0.22 + 0.3), X = lerp(x + 40, x, u); fade(cl(u * 1.6), () => { S.above(x, 236, 0.5 * u, now); person(w, X, 252, { k: 1.04, face: 1, step: u < 0.97 ? now * 5 : null, breath: br(now, n), h1: n === 0 ? [22, -98] : n === 3 ? [18, -56] : n === 2 ? [18, -56] : [12, -48] }); if (n === 0) { limb([[X + 23, 170], [X + 23, 142]], '#8a5a34', 4); blaze(X + 23, 144, 12, 20, now); } if (n === 2) spear(X + 19, 254, 108); if (n === 1) { oval(X + 20, 212, 16, 18, '#8a5a34'); oval(X + 20, 212, 12, 14, '#b07a46'); } if (n === 3) staff(X + 19, 254, 100, 0); }); }); });
    },
    /** 太平的日子：羊、麦田、树下坐着的人 */
    safe({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [90, 50, 14], hills: ['#a9c09a', '#8fae7c'], y: 192 }); lens(v, 1, () => { flat(210, '#9fae66'); house(60, 218, 1, 0); house(-20, 220, 1.1, 0, '#cfae84', '#a98a62'); wheat(420, 900, 230, 40, now); tree(300, 234, 1.5, '#5a8a56', '#456e44'); person('man', 262, 250, { k: 0.97, face: 1, sit: 1, seat: 10, legs: 'cross', lean: -0.1, breath: br(now) }); person('woman', 330, 250, { k: 0.97, face: -1, sit: 1, seat: 10, legs: 'cross', breath: br(now, 1), h1: [24, -34] }); person('child', 170 + Math.sin(now * 0.8) * 20, 254, { k: 0.62, face: Math.cos(now * 0.8) > 0 ? 1 : -1, step: now * 6, h1: [16, -70] }); for (let n = 0; n < 5; n++) sheep(20 + n * 28, 254 + (n % 2) * 8, 0.9, now, '#f2ead9', n % 2 ? 1 : -1, 1); });
    },
    /** 山脊上红色的军队；百姓围着撒母耳要一个王 */
    nahash({ s, now, p }) {
      const v = cam(p, now); sky('fire', v, now, { hills: null }); lens(v, 0.6, () => { ridge(176, 26, '#6a2f36', 0.011, 1); for (let n = 0; n < 60; n++) S.soldier(-240 + n * 15, 164 + (n % 3) * 4 - 18 * Math.sin(n * 0.17 + 1) * 0.6, 1.1, '#8c2f2c', '#a87050'); S.banner(330, 168, 70, '#e0503c', now); }); lens(v, 1, () => { flat(212, '#7a5248'); person('samuel', 112, 254, { face: 1, breath: br(now), h1: [17, -56], nod: 0.12 }); staff(129, 256, 100, 0); [['man', 188, 0], ['woman', 222, 1], ['man2', 256, 0], ['brother', 290, 1], ['woman2', 324, 0]].forEach(([w, x, q], n) => person(w, x - 8 * ramp(s, 0.2, 1.6), 252 + q * 5, { k: 0.97, face: -1, lean: 0.2, breath: br(now, n) * 1.6, h1: [30, -76 + Math.sin(now * 4.4 + n * 2) * 8], h2: q ? [22, -100] : null })); throng(350, 800, 246, 2, 16, now, { k: 1.4 }); });
    },
    /** 两条路。way 1 亮的那条，2 黑的那条 */
    fork({ now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: ['#a87a7a', '#8a6a62'], y: 170 }); lens(v, 0.5, () => { glow(40, 130, 190, 0.8, '255,238,190'); glow(420, 140, 220, 0.8, '40,22,50'); });
      lens(v, 1, () => { flat(190, '#a0906a'); poly([[250, 190], [1900, 190], [1900, 900], [420, 900]], 'rgba(60,40,60,.45)'); poly([[176, 330], [230, 330], [176, 240], [96, 204], [40, 190], [26, 190], [70, 206], [140, 246]], '#e6d2a0'); poly([[186, 330], [236, 330], [262, 246], [336, 206], [392, 190], [378, 190], [306, 206], [222, 246]], '#8a7464');
        const line = (pts, on, dark) => { for (let n = 0; n < 9; n++) { const u = ov(n / 9 + now * 0.03) * 0.9, t = u * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(t)), k = t - i, x = lerp(pts[i][0], pts[i + 1][0], k), y = lerp(pts[i][1], pts[i + 1][1], k); mini(x, y - Math.abs(Math.sin(now * 5 + n)) * 1.2, lerp(2.4, 0.7, u), dark ? '#5a4a56' : ROBE[n % 7]); } }; line([[196, 316], [158, 246], [84, 206], [36, 191]], 1, 0); line([[214, 316], [242, 246], [320, 206], [384, 191]], 1, 1);
        S.above(60, 210, 0.7, now); person('saul', p.way > 1.5 ? 268 : 146, p.way > 1.5 ? 242 : 240, { k: 0.72, face: p.way > 1.5 ? 1 : -1, step: now * 4.4, h1: [12, -46] }); if (p.way > 1.2 && B.at.startsWith('另一条')) { for (let n = 0; n < 5; n++) oval(330 + n * 60, 128 + RN[n] * 24, 74, 20, 'rgba(40,26,46,.75)'); poly([[300, 208], [312, 176], [318, 208]], '#4a3a44'); poly([[352, 204], [360, 180], [368, 204]], '#4a3a44'); } });
    },
    /** 抱着木头神像的人；神像后面是空的 */
    idol({ s, now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#2a3158', '#20264a'], y: 196 }); lens(v, 1, () => { flat(214, '#3a3850'); const a = ramp(s, 2.4, 4.4); person('man', 172, 252, { face: 1, lean: 0.26, nod: 0.3, breath: br(now) * 2, h1: [38, -62], h2: [36, -44] }); put(226, 252, 1.15, () => { poly([[-15, 0], [-13, -52], [13, -52], [16, 0]], '#8a6440'); oval(0, -62, 12.5, 14, '#94704a'); poly([[-12, -70], [-7, -84], [0, -73], [7, -84], [12, -70]], '#a88050'); limb([[-13, -36], [13, -36]], '#5a3f28', 3); limb([[-14, -18], [14, -18]], '#5a3f28', 3); fade(a, () => { box(-8, -46, 16, 40, '#1d1626', 6); oval(0, -62, 6.4, 8, '#1d1626'); }); }); limb([[208, 188], [221, 191]], FOLK.man.skin, 7); oil(290, 254, 1, now, 1 - a * 0.7); });
    },
    /** 夜里，别人都睡了，撒母耳在院子里祷告 */
    night({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [330, 40, 14], hills: ['#2a3158', '#20264a'], y: 192 }); lens(v, 1, () => { flat(212, '#34384f'); for (const [x, k, l] of [[-70, 1, 0], [20, 0.86, 0], [330, 0.9, 0], [412, 1.1, 0]]) house(x, 222, k, l, '#6f6a80', '#565168'); S.above(196, 236, 0.45, now); oval(196, 256, 50, 7, 'rgba(10,10,30,.35)'); person('samuel', 188, 254, { face: 1, sit: 1, seat: 10, legs: 'cross', nod: -0.36, breath: br(now), h1: [24, -80 - Math.sin(now * 0.9) * 1.6], h2: [13, -82] }); oil(246, 254, 1.2, now); limb([[118, 258], [168, 262]], '#8a5a34', 3); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
