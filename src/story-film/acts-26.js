// 《使徒行传》第 26 章故事版的画面：在亚基帕王面前的辩护、比太阳还亮的光、一盏灯传给两边的人、「只是不要有这些锁链」。
// 光照第 1、22、25 章：非斯都 蓝紫，亚基帕 玫紫，百尼基 浅粉紫，从前的扫罗 暗橙。
// 这一章讲大马士革路和第 22 章不同：大家都倒在地上；多了刺棒那一句；没有提眼睛看不见，也没有亚拿尼亚。画面照这一章。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, HOLY, PAUL, PHAR, RND, SAUL, STONE, WOMAN, WOOD } from './acts-1.js';
import { romeProps } from './acts-22.js';
import { AGRI, BERN, FEST, empire } from './acts-25.js';

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('他伸出手来，开始辩护', 'begin', 7),
  b('熟悉犹太人的一切规矩', 'ways', 7),
  b('他从年轻时候起', 'youth', 7.5),
  b('十二个支派日夜恳切地', 'tribes', 8),
  b('上帝叫死人复活，你们', 'inside', 7.5),
  b('他也投了赞成的票', 'vote', 7.5),
  b('追到外地的城去', 'chase', 7.5),
  b('带着祭司长给的权柄和委托', 'orders', 7),
  b('比太阳还亮，照在', 'bright', 7.5),
  b('我们都倒在地上', 'down', 7),
  b('刺棒是赶牛用的尖棍', 'goad', 7),
  b('你起来，站好', 'stand', 7),
  b('从黑暗转向光明', 'turn', 8),
  b('先对大马士革的人', 'places', 8),
  b('要把光传给这百姓和外族人', 'pass', 8),
  b('你的学问太大', 'mad', 7),
  b('不是在角落里做的', 'corner', 7.5),
  b('你信先知吗', 'ask', 6.5),
  b('不要有这些锁链', 'chains', 8),
  b('都站起来，退到一旁', 'aside', 7),
  b('本来可以释放了', 'free', 7.5),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));

const sets = (K) => {
  const A = romeProps(K), { g, at, coil, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, water } = K;
  const { W, bag, bench, beams, box, chained, cloth, cuff, curve, day, fade, far, gate2, ground, guard, hall, haze, hollow, house, jerusalem, lamp, loaf, noon, olive, one, paul, prints, quad, road, rope, scroll, shape, stand, temple, village, wall } = A;
  const { SEA, cushion, sea } = empire(K, A);
  const fest = (x, y, now, r = 8.6) => { haze(x, y, 50, 36, 0.8, FEST); one(x, y, FEST, r, 1, now); };
  const agri = (x, y, now, r = 9) => { haze(x, y, 54, 40, 0.8, AGRI); one(x, y, AGRI, r, 1, now); };
  const bern = (x, y, now, r = 8) => { haze(x, y, 44, 32, 0.7, BERN); one(x, y, BERN, r, 1, now); };
  const saul = (x, y, now, r = 7, a = 1) => one(x, y, SAUL, r, a, now);
  /** 大厅：右边高台上两张座位，王和百尼基；总督在台边 */
  const court = (now, { who = 1 } = {}) => { hall(now, { cloth: 1 }); box(236, 172, 150, 26, '#59607c', STONE, 1, 1.4); box(226, 198, 170, 10, '#4a5272', STONE, 1, 1.2); A.seat(286, 172, 0.95, '#6a2a5a'); A.seat(350, 172, 0.95, '#6a3a56'); cushion(318, 172, 0.8); if (who) { agri(262, 160, now); bern(374, 164, now); fest(220, 222, now); } };
  const DR = curve([-120, 262], [90, 262], [210, 208], [328, 163]);
  const desert = (now, k = 0.9) => { noon(now, k); hills(150, L, R, 0.7); g.fillStyle = '#5c5648'; g.fillRect(L * 2, 149, 2500, 500); for (let n = 1; n < 9; n++) seg(L, 150 + n * n * 1.7, R, 150 + n * n * 1.7, '236,214,170', 0.16, 0.8); gate2(330, 162, 0.5, now, 0.5); road(DR, 34, 9, 1); };
  const white = (x, y, r, k) => { if (k <= 0.01) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(255,252,238,${k})`); q.addColorStop(0.3, `rgba(255,242,204,${0.72 * k})`); q.addColorStop(1, 'rgba(255,232,176,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const voiceTo = (x, y, now, k, c = '255,250,226') => { for (let n = 0; n < 16; n++) { const t = (now * 0.2 + n / 16) % 1; if (t > k) continue; ell(x + Math.sin(t * 9 + n) * 7 * (1 - t), lerp(-30, y - 12, t), 2.4, 2.4); fill(`rgba(${c},${Math.sin(Math.PI * t)})`); } };
  return {
    begin({ s, now }) {
      // 他往前走到大厅当中；链子拖在身后，光一直伸到王那里
      const k = ramp(s, 0.2, 4), x = lerp(44, 136, k); court(now); haze(x, 226, 110 * k + 40, 56, 1, PAUL); chained(x, 226, now, -40, 252, { r: 10, sag: 4, dy: 18, w: 1.2 }); const v = ramp(s, 3, 5.4); for (let n = 0; n < 16; n++) { const t = (now * 0.24 + n / 16) % 1; if (t < v) { ell(lerp(x + 14, 254, t), lerp(220, 166, t) - Math.sin(Math.PI * t) * 24, 2.1, 2.1); fill(`rgba(255,214,150,${Math.sin(Math.PI * t)})`); } }
    },
    ways({ s, now }) {
      // 他们的规矩，一样样摆在王面前：律法的书卷、无酵饼、洗濯的水罐、一盏灯
      hall(now); A.tableTop(172); agri(200, 146, now, 10); cushion(244, 166, 0.9); const q = (n) => ramp(s, 0.3 + n * 1.2, 1.5 + n * 1.2); const Y = (n) => (1 - q(n)) * 50; fade(q(0), () => { haze(76, 214, 60, 34, 0.7); scroll(76, 214 + Y(0), 92, 44, 1, 1, 3); }); fade(q(1), () => { for (const [x, y] of [[166, 232], [176, 226], [186, 220]]) { ell(x, y + Y(1), 25, 7.6); fill('#c79a62'); ink('255,232,190', 1, 1.2); for (let n = 0; n < 6; n++) { ell(x - 14 + n * 5.6, y + Y(1) + (n % 2 ? 2 : -2), 1.2, 0.8); fill('rgba(110,66,34,0.9)'); } } }); fade(q(2), () => A.stoneJar(262, 246 + Y(2), 0.66, 1)); fade(q(3), () => W.lamp(338, 240 + Y(3), 1.5, now, 1));
    },
    youth({ s, now }) {
      // 从小在耶路撒冷长大：一点小光沿着街往上走，越走越大，两边的人都看着他
      const t = ramp(s, 0.2, 6.8), P = curve([30, 262], [180, 270], [320, 250], [214, 166]); day(0.4); far(140, 0.6); ground(150, '#20284a'); temple(206, 152, 0.62, now, { door: 0.5, smoke: 0.5 }); for (const [x, y, z] of [[36, 206, 0.84], [100, 180, 0.66], [318, 180, 0.66], [380, 208, 0.84], [-60, 214, 0.9], [470, 214, 0.9], [-170, 218, 1], [580, 218, 1]]) house(x, y, z, now, { stair: 0, lit: 0.8 }); road(P, 24, 14, 1); prints(P, t, SAUL, 1.3, 0.045); const [x, y] = P(t); haze(x, y - 8, 40, 28, 0.8, SAUL); saul(x, y - 8, now, lerp(3, 8.4, t)); for (const [u, v, d] of [[60, 226, 0.15], [110, 240, 0.3], [150, 226, 0.4], [240, 234, 0.6], [330, 232, 0.7], [276, 204, 0.85], [160, 188, 0.95]]) { const q = cl(1 - Math.abs(t - d) * 3); one(u, v, LAMP, 5 + 1.6 * q, 0.6 + 0.4 * q, now); }
    },
    tribes({ s, now }) {
      // 十二块石头前十二群光，日头和月亮轮着过去，他们一直敬拜
      const k = cl((s - 0.2) / 7), n0 = (k * 2) % 1, dayT = k >= 1 ? 1 : k * 2 % 1, isDay = k >= 1 || Math.floor(k * 2) === 1, up = Math.sin(Math.PI * n0); sky(isDay ? 0.4 : 1); K.dawn(isDay ? 0.8 * (k >= 1 ? 0.8 : up) : 0); const tt = k >= 1 ? 0.7 : dayT, x = lerp(20, 380, tt), y = 120 - Math.sin(Math.PI * tt) * 90; if (isDay) { haze(x, y, 80, 60, 0.9); light(x, y, 12, GOLD, 1); } else moon(x, y, 0.95); far(146, 0.8); ground(152, '#1f2746'); temple(200, 172, 0.66, now, { door: 0.6, smoke: 0.8, glow: 1 });
      for (let n = 0; n < 12; n++) { const a = Math.PI * (1.02 - (n / 11) * 1.04), u = 200 + Math.cos(a) * 176, v = 176 + Math.sin(a) * 74; A.lamp(u - 1, v - 1, now + n, 1, 0.9); for (const [dx, dy] of [[-10, 9], [1, 13], [11, 8]]) light(u + dx, v + dy + Math.sin(now * 1.4 + n + dx) * 1.4, 3.6, LAMP, 1); const q = (now * 0.13 + n / 12) % 1; ell(lerp(u, 200 + (u - 200) * 0.3, q), lerp(v - 26, 60, q), 1.8, 1.8); fill(`rgba(255,232,176,${Math.sin(Math.PI * q)})`); }
    },
    inside({ s, now }) {
      // 从坟墓里面往外看：石头滚开，外面的光照进来，照着空了的石台
      const k = ramp(s, 0.8, 6); g.fillStyle = '#0a0e1c'; g.fillRect(L * 2, -500, 2500, 1300); shape([[-60, 262], [-40, 80, 60, 20], [200, -30, 340, 20], [440, 80, 460, 262]]); g.closePath(); fill('#1c2136'); ink(STONE, 0.5, 1.4); for (const [a, c, d, e] of [[40, 90, 74, 70], [90, 40, 130, 30], [300, 34, 340, 56], [360, 90, 382, 120], [24, 160, 40, 190]]) seg(a, c, d, e, STONE, 0.3, 1.2); box(160, 74, 84, 122, '#04060e', STONE, 1, 2.2); g.save(); g.beginPath(); g.rect(161, 75, 82, 120); g.clip(); { const q = g.createLinearGradient(0, 75, 0, 196); q.addColorStop(0, '#ffe9b4'); q.addColorStop(1, '#d6a458'); g.fillStyle = q; g.fillRect(160, 74, 84, 122); } const x = lerp(202, 306, k); ell(x, 138, 66, 66); fill('#3a4260'); ink(STONE, 1, 2); for (const [a, c] of [[-30, -20], [16, -34], [-8, 26], [28, 14]]) seg(x + a, 138 + c, x + a + 14, 134 + c, STONE, 0.6, 1.2); g.restore(); haze(202, 140, 200 * k + 1, 130 * k + 1, 1.1 * k); quad([[162, 196], [242, 196], [330, 330], [60, 330]], `rgba(255,220,150,${0.32 * k})`); box(18, 206, 130, 40, '#39405c', STONE, 1, 1.5); box(12, 199, 142, 9, '#59607c', STONE, 1, 1.3); quad([[52, 199], [58, 190], [112, 190], [118, 199]], '#d9d2bf', '255,250,236', 1, 1.2); seg(56, 195, 114, 195, '150,140,120', 0.8, 1); 
    },
    vote({ s, now }) {
      // 投票用的石子：一颗颗深色的落进陶罐；墙上铁窗里，一点点光灭了
      const k = ramp(s, 0.4, 5.4); g.fillStyle = '#161e3a'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 340, '#212a4c', 20); A.tableTop(186); box(262, 54, 116, 78, '#070b18', STONE, 1, 2.6); [[284, 82], [312, 76], [340, 84], [298, 108], [328, 110], [358, 106]].forEach(([x, y], n) => { const q = ramp(k, n * 0.14, n * 0.14 + 0.2); if (q < 1) one(x, y, n % 2 ? WOMAN : LAMP, 5.6, 1 - q, now); }); for (let e = 281; e < 376; e += 19) seg(e, 54, e, 132, '176,186,212', 1, 2.6);
      haze(120, 200, 90, 50, 0.6, SAUL); for (let n = 0; n < 7; n++) { const t = ramp(s, 0.5 + n * 0.7, 1.7 + n * 0.7); if (t <= 0 || t >= 1) continue; const x = lerp(n % 2 ? 60 : 196, 122, t), y = lerp(180, 156, t) - Math.sin(Math.PI * t) * 46; at(x, y, t * 6, () => quad([[-6, 3], [-5, -4], [1, -6], [7, -2], [5, 5]], '#2a2430', '220,190,170', 1, 1.2)); } jar(122, 252, 98, 1); for (const [x, y] of [[190, 236], [206, 246], [222, 234]]) quad([[x - 7, y + 3], [x - 5, y - 5], [x + 2, y - 7], [x + 8, y - 2], [x + 6, y + 5]], '#2a2430', '220,190,170', 1, 1.2); saul(40, 164, now, 9); one(216, 166, PHAR, 8, 1, now); one(240, 158, PHAR, 7, 1, now); 
    },
    chase({ s, now }) {
      // 从一座城追到又一座城，绳子拖在后面；他到哪座，哪座的灯就暗下去
      const t = ramp(s, 0.2, 7), C = [[52, 216, 0.6], [140, 156, 0.46], [240, 206, 0.56], [340, 138, 0.44]]; sky(1); far(108, 0.7); ground(114, '#1a2240'); for (const [x, y, z] of [[-80, 170, 0.5], [450, 200, 0.6], [560, 150, 0.5]]) village(x, y, z, 0.8, now, 0.4); C.forEach(([x, y, z], n) => { const q = ramp(t, n * 0.3 - 0.02, n * 0.3 + 0.12); village(x, y, z, 0.9 * (1 - q) + 0.05, now, n * 0.2); haze(x, y - 20, 70, 44, 0.8 * q * (1 - ramp(t, n * 0.3 + 0.2, n * 0.3 + 0.4)), FOE); }); const P = (q) => { const m = Math.min(2, Math.floor(q * 3)), f = cl(q * 3 - m), [a, c] = C[m], [d, e] = C[m + 1]; return [lerp(a, d, f), lerp(c, e, f) + 14 + Math.sin(Math.PI * f) * 26]; }; prints(P, t, SAUL, 1.3, 0.022); const [x, y] = P(t), Q = []; for (let n = 0; n < 9; n++) { const [u, v] = P(Math.max(0, t - 0.02 - n * 0.012)); Q.push([u, v + 5 + Math.sin(n * 1.6 + now * 3) * 2.4]); } rope(Q, 2.4); haze(x, y - 4, 46, 32, 1, FOE); saul(x, y - 4, now, 8);
    },
    orders({ s, now }) {
      // 从耶路撒冷的城门出来，信插在行囊里，绳子盘在旁边，往北去
      const t = ramp(s, 0.2, 6); A.outside(now, { day: 0.75 }); const P = (q) => [lerp(84, 330, q), lerp(210, 246, q) + Math.sin(q * 5) * 6]; prints((q) => { const [x, y] = P(q); return [x, y + 10]; }, t, SAUL, 1.3, 0.05); [[0.16, 6], [0.25, -4], [0.33, 8]].forEach(([d, e], n) => { const q = t - d; if (q > 0) { const [x, y] = P(q); one(x, y + e - Math.abs(Math.sin(now * 5 + n)) * 1.6, LAMP, 6, ramp(q, 0, 0.06), now); } }); const [x, y] = P(t); haze(x, y, 44, 30, 0.8, SAUL); saul(x, y, now, 8.4); W.letter(x + 20, y - 10, 34, -1.25, 0.85); W.letter(x + 29, y - 8, 34, -1, 0.85); bag(x + 23, y + 16, 1); coil(x + 52, y + 14, 10, 1);
    },
    bright({ s, now }) {
      // 中午的太阳挂着，旁边另有一道光从天上来，亮得太阳都淡了
      const k = ramp(s, 1.6, 5); desert(now, 0.95); haze(74, 46, 70, 56, 0.9 * (1 - k * 0.6), '255,236,180'); ell(74, 46, 15, 15); fill(`rgb(255,${Math.round(lerp(236, 214, k))},${Math.round(lerp(176, 150, k))})`); ink('255,250,226', 1, 1.2); white(236, 30, 330, k); white(236, 170, 260, 0.75 * k); beams(236, 20, k, 38, 150, 34, '255,252,236'); if (k > 0) light(236, 20, 24 * k, '255,252,240', k); const P = [[206, 226, 1], [252, 232, 0], [282, 218, 0], [170, 236, 0], [230, 248, 0]]; for (const [x, y] of P) { ell(x + 16 * k * Math.sign(x - 236 || 1) * 0, y + 9, 13 * k + 1, 3 * k + 0.5); fill(`rgba(60,48,36,${0.6 * k})`); } P.forEach(([x, y, me]) => me ? saul(x, y - 2, now, 8) : one(x, y - 2, '176,196,238', 6.2, 1, now));
    },
    down({ s, now }) {
      // 这一回说的是：大家都倒在地上，行囊和杖散了一路；声音从光里来
      const k = ramp(s, 0.2, 1.8), v = ramp(s, 1.8, 4.6); desert(now, 0.9); white(200, 10, 360, 0.9); white(200, 190, 220, 0.5); beams(200, 0, 1, 26, 110 + Math.sin(now) * 6, 30, '255,252,236'); [[96, 236, 1], [140, 252, -1], [262, 250, 1], [306, 234, -1]].forEach(([x, y, e], n) => { one(x, lerp(y - 30, y, k), LAMP, lerp(6.6, 5, k), lerp(1, 0.75, k), now); seg(x + e * 14, y + 8, x + e * lerp(14, 46, k), y + lerp(-40, 10, k), '120,88,56', 1, 3); }); bag(60, 262, 0.95, -1.35 * k); bag(340, 262, 0.95, 1.35 * k); voiceTo(200, 240, now, v); saul(200, lerp(208, 242, k), now, lerp(8, 6.2, k), 0.85);
    },
    goad({ s, now }) {
      // 刺棒：赶牛的长棍，头上一截尖铁。牛往后一踢，踢到的是尖头
      const k = ramp(s, 0.4, 2.4), h = Math.sin(cl((s - 2.8) / 1) * Math.PI) + Math.sin(cl((s - 4.4) / 1) * Math.PI); day(0.6); far(146, 0.8); g.fillStyle = '#3a3438'; g.fillRect(L * 2, 160, 2500, 500); for (let n = 0; n < 9; n++) { const y = 176 + n * n * 1.6 + n * 5; path(Array.from({ length: 32 }, (_, m) => [L + m * 40, y + Math.sin(m * 1.7 + n) * 2])); ink('176,140,108', 0.35, 1.6); } W.ox(236 + h * 4, 246, 1.5, now * (1 - 0)); const x = lerp(-20, 62, k); seg(x - 60, 178, x + 92, 214, '120,88,56', 1, 5); seg(x - 60, 176.6, x + 92, 212.6, WOOD, 1, 1.4); path([[x + 90, 209], [x + 116, 220], [x + 88, 219]]); g.closePath(); fill('#a7b4d4'); ink('240,245,255', 1, 1.2); if (h > 0.05) for (let n = 0; n < 6; n++) { const a = -0.9 + n * 0.36; seg(x + 118 + Math.cos(a) * 6, 220 + Math.sin(a) * 6, x + 118 + Math.cos(a) * (8 + 12 * h), 220 + Math.sin(a) * (8 + 12 * h), '255,190,140', h, 2); }
    },
    stand({ s, now }) {
      // 他站起来了；头上那团金光递下来一点，落到他旁边
      const k = ramp(s, 0.4, 2.8), q = ramp(s, 2.8, 5.6); desert(now, 0.6); haze(200, 60, 230, 150, 1.1); beams(200, 62, 1, 24, 84, 32, '255,240,196'); light(200, 62, 17, GOLD, 1); const y = lerp(246, 214, k); W.letter(120, 256, 34, 0.3, 1); coil(278, 254, 13, 1); haze(200, y, 70 * k + 10, 50 * k + 10, k, PAUL); one(200, y, q > 0.9 ? PAUL : SAUL, lerp(6, 9.6, k), 1, now); if (q > 0.6) one(200, y, PAUL, 9.6, ramp(q, 0.6, 0.9), now); const ly = lerp(80, y - 11, q); light(lerp(204, 217, q), ly, 2.6, '255,240,190', ramp(s, 2.4, 3)); for (let n = 0; n < 7; n++) { const u = n / 7; if (u < q) { ell(lerp(204, 217, u), lerp(84, y - 14, u), 1.5, 1.5); fill('rgba(255,236,180,0.7)'); } } 
    },
    turn({ s, now }) {
      // 一地的人都朝着黑的那边；一个个转过来，黑里剩下空的，亮的这边满了
      const k = ramp(s, 0.4, 7); g.fillStyle = '#060913'; g.fillRect(L * 2, -500, 2500, 1300); { const e = lerp(330, 120, k), q = g.createLinearGradient(e - 90, 0, e + 130, 0); q.addColorStop(0, 'rgba(255,214,140,0)'); q.addColorStop(1, 'rgba(226,176,98,0.75)'); g.fillStyle = q; g.fillRect(L * 2, -500, 2500, 1300); haze(392, 70, 220, 190, 1); light(384, 66, 17, GOLD, 1); beams(384, 66, 1, 24, 70, 28); } for (let n = 0; n < 46; n++) { const [a, c, d] = RND[n + 70], x0 = -20 + a * 200, y0 = 96 + c * 160, q = ramp(k, d * 0.55, d * 0.55 + 0.4), x = lerp(x0, 176 + ((n * 0.618) % 1) * 200, q), y = lerp(y0, 110 + c * 146, q) - Math.sin(Math.PI * q) * 10; if (q > 0.02 && q < 0.98) for (let m = 1; m < 4; m++) { ell(x - m * 6, y, 1.6, 1.6); fill(`rgba(255,220,150,${0.5 - m * 0.13})`); } light(x, y, 5, '96,104,140', 1 - q); if (q > 0) light(x, y, 5.6, n % 2 ? '255,232,176' : LAMP, q); }
    },
    places({ s, now }) {
      // 大马士革、耶路撒冷、犹太的村子、海那边外族人的城：他走到哪里，哪里亮起来
      const t = ramp(s, 0.2, 7.4), P = curve([316, 104], [230, 160], [60, 150], [66, 262]), Q = (q) => q < 0.7 ? P(q / 0.7) : [lerp(66, 344, (q - 0.7) / 0.3), lerp(262, 246, (q - 0.7) / 0.3) + Math.sin(((q - 0.7) / 0.3) * Math.PI) * 10]; sky(1); far(80, 0.8); ground(84, '#1b2342'); g.save(); shape([[150, 330], [180, 236, 260, 214], [330, 196, 420, 196], [R * 2, 196], [R * 2, 330]]); g.closePath(); g.clip(); water(0, 8, 0.04, 196); g.restore(); gate2(316, 100, 0.42, now, ramp(t, -0.1, 0.06)); jerusalem(172, 164, 0.4, now, { lit: ramp(t, 0.3, 0.42) }); haze(172, 140, 90, 50, 0.7 * ramp(t, 0.3, 0.42)); for (const [x, y, z, d] of [[46, 176, 0.32, 0.5], [102, 206, 0.34, 0.58], [36, 234, 0.36, 0.66]]) { village(x, y, z, ramp(t, d - 0.06, d + 0.04), now, x); } shape([[300, 262], [330, 238, 368, 238], [420, 238, 460, 262]]); g.closePath(); fill('#222d52'); ink(PALE, 0.7, 1.1); W.colony(372, 250, 0.32, ramp(t, 0.9, 1)); haze(372, 236, 70, 40, 0.9 * ramp(t, 0.9, 1)); prints(Q, t, PAUL, 1.3, 0.02); const [x, y] = Q(t); haze(x, y - 6, 34, 24, 0.9, PAUL); if (t > 0.74 && t < 0.97) W.voyage(x, y + 2, 0.34, now, 1); paul(x, y - 6, now, 6.8);
    },
    pass({ s, now }) {
      // 一个金光先从地里起来；从他那里，一盏灯点一盏灯，左边一片，右边一片
      const r = ramp(s, 0.2, 2.4), k = ramp(s, 2.2, 7.4); sky(1 - 0.3 * k); K.dawn(0.5 * k); far(150, 0.7); ground(158, '#1a2140'); haze(200, lerp(200, 116, r), 180, 120, 1.1 * r); beams(200, lerp(200, 116, r), r, 20, 60, 28); light(200, lerp(200, 116, r), 13 * r + 0.1, GOLD, r); for (const e of [-1, 1]) for (let n = 0; n < 22; n++) { const c = n % 6, w = Math.floor(n / 6), x = 200 + e * (52 + c * 27 + w * 9), y = 184 + w * 22 + (c % 2) * 6, q = ramp(k, c * 0.1 + w * 0.05, c * 0.1 + w * 0.05 + 0.2); A.lamp(x, y, now + n, q, 0.72); light(x + 1, y + 11, 3.6, e < 0 ? LAMP : '190,232,170', 0.5 + 0.5 * q); if (c < 5 && q > 0.3 && w === 0) for (let m = 1; m < 4; m++) { ell(x + e * m * 6.5, y - 14 - Math.sin((m / 4) * Math.PI) * 5, 1.3, 1.3); fill('rgba(255,232,176,0.9)'); } }
    },
    mad({ s, now }) {
      // 一卷卷书越堆越高，忽然一声大喊，整堆塌了下来
      const k = ramp(s, 0.2, 2.6), c = ramp(s, 3, 4.6); hall(now, { cloth: 1 }); fest(330, 196, now, 10.5); box(100, 250, 170, 8, '#6a4a30', WOOD, 1, 1.3); const N = 15; for (let n = 0; n < N; n++) { const q = ramp(k * N, n, n + 3); if (q <= 0) continue; let m = n, r = 0; while (m >= 5 - r) { m -= 5 - r; r++; } const [a, d] = RND[n + 5], x0 = 186 + (m - (4 - r) / 2) * 34, y0 = 240 - r * 20, x1 = 40 + ((n * 0.618) % 1) * 270, y1 = 256 - d * 26, u = r ? c : c * 0.25, X = lerp(x0, x1, u), Y = lerp(y0 - (1 - q) * 40, y1, r ? c * c : 0); if (n % 3 === 1 && r) at(X, Y, (a - 0.5) * 0.7 * u, () => { const w = lerp(30, 62, c); quad([[-w / 2, -10], [w / 2, -10], [w / 2, 10], [-w / 2, 10]], '#d9cba4', '255,244,214', 1, 1.2); for (let l = 0; l < 3; l++) for (let v = -w / 2 + 6; v < w / 2 - 6; v += 6) seg(v, -5 + l * 5, v + 4, -5 + l * 5, '82,58,36', c, 1.2); for (const e of [-1, 1]) { g.beginPath(); g.roundRect((e * w) / 2 - 4, -12, 8, 24, 4); fill('#a8946a'); ink('255,240,204', 1, 1.1); } }); else W.letter(X, Y, 32, (r ? c : 0) * (a - 0.5) * 4, 1.45); } for (let n = 0; n < 4; n++) { const t = (now * 0.5 + n / 4) % 1; g.beginPath(); g.arc(330, 196, 18 + t * 130, Math.PI * 0.86, Math.PI * 1.16); ink(FEST, c * (1 - t), 2.4); } haze(58, 226, 50, 34, 0.9, PAUL); paul(58, 220, now, 9.4);
    },
    corner({ s, now }) {
      // 不是在屋角：墙往两边让开，外面是满街的人和亮着的城
      const k = ramp(s, 1.2, 6); day(0.6); far(130, 0.8); jerusalem(200, 176, 0.86, now, { lit: 1 }); g.fillStyle = '#262e50'; g.fillRect(L * 2, 176, 2500, 500); seg(L, 176, R, 176, STONE, 0.9, 1.3); for (let n = 0; n < 70; n++) { const [a, c, d] = RND[n + 130]; light(-100 + a * 600, 186 + c * 74, 4.2 + d, n % 7 === 2 ? WOMAN : n % 5 === 1 ? PHAR : LAMP, k); } const d = k * 330; for (const e of [-1, 1]) { const X = 200 + e * d; quad([[X, -400], [X, 196], [X + e * 700, 330], [X + e * 700, -400]], e < 0 ? '#1a2140' : '#1f284a', STONE, 1, 1.6); for (let n = 1; n < 8; n++) seg(X, 196 - n * 30, X + e * 700, 330 - n * 48, STONE, 0.16, 0.9); } if (k < 0.98) { quad([[200 - d, 196], [200 + d, 196], [900 + d, 330], [-500 - d, 330]], `rgba(24,28,50,${1 - k})`); A.lamp(196, 236, now, 1 - k * 0.7, 1.2); } haze(200, 240, 80 * k + 30, 44 * k + 16, 1); paul(220, 240, now, 8.6);
    },
    ask({ s, now }) {
      // 先知的书卷展开，一直送到王跟前；王没有动，金环搁在垫子上
      const k = ramp(s, 0.3, 4.6), x1 = lerp(120, 262, k); court(now, { who: 0 }); agri(256, 158, now, 10); bern(374, 164, now); fest(376, 232, now); haze((104 + x1) / 2, 212, 110, 50, 0.8); quad([[96, 224], [x1, lerp(224, 184, k)], [x1 + 4, lerp(248, 208, k)], [100, 248]], '#cbb98f', '255,240,204', 1, 1.5); for (let r = 0; r < 3; r++) for (let x = 106; x < x1 - 6; x += 8) { const y = lerp(230, lerp(230, 190, k), (x - 96) / Math.max(1, x1 - 96)) + r * 6; seg(x, y, x + 3 + RND[Math.round(x * 3 + r * 40) % 240][0] * 3, y - 0.8 * k, '82,58,36', 0.95, 1.5); } g.beginPath(); g.roundRect(89, 220, 12, 32, 5); fill('#a8946a'); ink('255,240,204', 1, 1.3); g.beginPath(); g.roundRect(x1 - 3, lerp(220, 180, k), 11, 31, 5); fill('#a8946a'); ink('255,240,204', 1, 1.3); paul(58, 230, now, 9.6); haze(58, 230, 50, 34, 0.9, PAUL);
    },
    chains({ s, now }) {
      // 厅里每一点光都一个个变得和他一样暖；只有那条铁链，他推到一边，谁也不给
      const k = ramp(s, 0.4, 5), c = ramp(s, 4.4, 7); court(now, { who: 0 }); const S = [[262, 160, AGRI, 9], [374, 164, BERN, 8], [220, 220, FEST, 8.6], [36, 206, FOE, 6], [16, 222, FOE, 6], [300, 232, '196,200,232', 6.4], [332, 244, '196,200,232', 6.4], [364, 230, '196,200,232', 6.4], [262, 246, FOE, 6], [66, 210, '196,200,232', 6], [-40, 224, FOE, 6], [440, 230, '196,200,232', 6], [500, 240, FOE, 6]]; S.forEach(([x, y, col, r], n) => { const d = Math.hypot(x - 140, y - 226) / 330, q = ramp(k, d * 0.7, d * 0.7 + 0.28); haze(x, y, 40, 30, 0.8 * q, PAUL); one(x, y, col, r, 1 - q, now); if (q > 0) paul(x, y, now, r, q); for (let m = 0; m < 3; m++) { const t = (now * 0.24 + m / 3 + n * 0.13) % 1; ell(lerp(150, x, t), lerp(220, y, t) - Math.sin(Math.PI * t) * 20, 1.7, 1.7); fill(`rgba(255,220,160,${q * Math.sin(Math.PI * t)})`); } }); haze(140, 222, 80, 50, 1, PAUL); paul(140, 222, now, 10.4); W.chain(lerp(-10, -20, c), 256, lerp(98, 40, c), 256, 6, { w: 1.4 }); cuff(lerp(112, 54, c), 256, 1.4, c);
    },
    aside({ s, now }) {
      // 座位空了；他们退到窗边，头挨着头低声说
      const k = ramp(s, 0.2, 3.4); court(now, { who: 0 }); box(70, 60, 108, 84, '#070d20', STONE, 1, 2.6); g.save(); g.beginPath(); g.rect(71, 61, 106, 82); g.clip(); day(0.7); water(0, 4, 0.04, 112); g.restore(); box(62, 144, 124, 8, '#59607c', STONE, 1, 1.3); const T = [[262, 160, 118, 196, AGRI, 9], [374, 164, 148, 208, BERN, 8], [220, 222, 90, 212, FEST, 8.6], [320, 236, 124, 226, '196,200,232', 6]]; T.forEach(([a, c, d, e, col, r]) => { const x = lerp(a, d, k), y = lerp(c, e, k) + Math.sin(Math.PI * k) * 14; haze(x, y, 44, 30, 0.7, col); one(x, y, col, r, 1, now); }); const v = ramp(s, 3.4, 5); for (let n = 0; n < 12; n++) { const t = (now * 0.4 + n / 12) % 1, a = t * TAU; ell(120 + Math.cos(a) * 16, 184 + Math.sin(a) * 5, 1.6, 1.6); fill(`rgba(255,232,176,${0.8 * v})`); } haze(300, 244, 50, 30, 0.9, PAUL); chained(300, 236, now, 400, 252, { side: 1, sag: 4, r: 8.6 });
    },
    free({ s, now }) {
      // 左边那扇开着的门和回家的路，慢慢暗下去；右边的帆升起来，要去罗马
      const k = ramp(s, 0.8, 6); sky(1); K.dawn(0.35); hills(130, L, R, 0.7); g.save(); g.beginPath(); g.rect(196, 120, R * 2, 400); g.clip(); water(0, 9, 0.05, 142); g.restore(); shape([[L, 150], [120, 146, 180, 156], [236, 190, 220, 330], [L, 330]]); g.closePath(); fill('#232c50'); ink(PALE, 0.7, 1.2); const P = curve([92, 214], [150, 210], [40, 176], [120, 152]); road(P, 18, 5, 1); fade(1 - k, () => { for (let q = 0.05; q < 1; q += 0.05) { const [x, y] = P(q); ell(x, y, lerp(5, 1.6, q), lerp(2, 0.9, q)); fill('rgba(255,226,158,0.9)'); } }); village(130, 150, 0.26, 1 - k * 0.7, now, 0.2); box(18, 130, 70, 96, '#2b3560', STONE, 1, 1.7); box(10, 121, 86, 10, '#59607c', STONE, 1, 1.3); W.door(54, 226, 38, 76, { open: 0.9 * (1 - k), glow: 0.9 * (1 - k) }); W.voyage(304, 214, 1.08, now, k); haze(304, 180, 90 * k + 1, 70 * k + 1, 0.8 * k); const x = lerp(96, 206, k); haze(x, 238, 50, 32, 0.9, PAUL); chained(x, 238, now, x - 60, 256, { sag: 3, r: 8.6 }); agri(100, 258, now, 6.6); fest(126, 262, now, 6.4);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
