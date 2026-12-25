// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《使徒行传》第 24 章故事版的画面：律师帖土罗的奉承和指控、保罗的答辩、腓力斯拖了两年。
// 光照第 1、22、23 章；总督腓力斯 紫，土西拉 淡粉；律师帖土罗 米黄 LAWYER；告他的长老 淡紫；继任的非斯都 蓝紫 FEST（第 25、26 章同色）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { FOE, HOLY, KING, PAUL, PHAR, RND, STONE, WOMAN, WOOD } from './acts-1.js';
import { romeProps } from './acts-22.js';

export const LAWYER = '232,214,176', FEST = '146,150,250';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('名叫帖土罗', 'come', 7),
  b('我们大享太平', 'flatter', 7.5),
  b('像瘟疫一样', 'plague', 8),
  b('同来的犹太人也一同附和', 'join', 6.5),
  b('不过十二天', 'twelve', 7),
  b('没有看见他在圣殿里和谁辩论', 'three', 8),
  b('写在先知书上的', 'books', 7),
  b('义人和不义的人将来都要复活', 'risen', 8),
  b('周济本族人的捐款', 'alms', 7),
  b('行过洁净的礼', 'clean', 7),
  b('他们查出了什么罪行', 'blank', 7),
  b('只是拖延他们', 'shelf', 7),
  b('不要拦阻', 'visit', 7),
  b('土西拉一同来了', 'pair', 7),
  b('节制和将来的审判', 'scale', 8),
  b('指望保罗送钱给他', 'purse', 7),
  b('这样满了两年', 'years', 8),
  b('接替了腓力斯', 'relay', 7),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));

const sets = (K) => {
  const A = romeProps(K), { g, at, bale, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, water } = K;
  const { W, barrack, beams, bench, box, centurion, chained, council, cuff, curve, day, fade, far, ground, guard, hall, haze, hollow, house, jerusalem, lamp, loaf, mat, one, paul, plate, prints, purse, quad, road, scroll, seatStage, shape, stand, temple, village, wall, wax } = A;
  const gov = (x, y, now, r = 9.4, c = KING) => { haze(x, y, 60, 44, 0.8, c); one(x, y, c, r, 1, now); };
  const words = (x0, y0, x1, y1, now, k, c, n = 12, up = 20) => { for (let m = 0; m < n; m++) { const t = (now * 0.26 + m / n) % 1; if (t > k) continue; ell(lerp(x0, x1, t), lerp(y0, y1, t) - Math.sin(Math.PI * t) * up + Math.sin(m * 2 + t * 6) * 3, 2, 2); fill(`rgba(${c},${Math.sin(Math.PI * t)})`); } };
  return {
    come({ s, now }) {
      // 从山上的耶路撒冷下到海边的该撒利亚：几位长老，一个提着书卷筒的律师
      const t = 0.24 + 0.72 * ramp(s, 0, 6.8); day(0.6); hills(112, L, 260, 0.9); jerusalem(40, 120, 0.3, now, { lit: 0.5 }); shape([[L, 118], [40, 112, 130, 134], [230, 168, 300, 206], [330, 226, 340, 330], [L, 330]]); g.closePath(); fill('#25304f'); ink(PALE, 0.7, 1.2); g.save(); g.beginPath(); g.moveTo(130, 130); g.lineTo(R * 2, 130); g.lineTo(R * 2, 400); g.lineTo(340, 400); g.quadraticCurveTo(330, 226, 300, 206); g.quadraticCurveTo(230, 168, 130, 134); g.closePath(); g.clip(); water(0, 10, 0.04, 142); g.restore(); W.temple(268, 216, 60, 44, 1); for (const [x, y] of [[226, 206], [300, 236], [250, 246]]) W.tileHouse(x, y, 40, 26, 0.6);
      const P = curve([20, 132], [30, 210], [110, 260], [236, 256]); road(P, 9, 26, 1); [[0, PHAR, 6.6], [0.09, LAWYER, 6.8], [0.17, PHAR, 5.4], [0.24, PHAR, 5.4], [0.31, PHAR, 5]].forEach(([d, c, r], n) => { const [x, y] = P(cl(t - d)), k = lerp(0.6, 1.1, cl(t - d)); one(x, y - 8 - Math.abs(Math.sin(now * 5 + n)) * 1.5, c, r * k, 1, now); if (n === 1) { box(x + 10, y - 8, 11 * k, 15 * k, '#6a4630', WOOD, 1, 1.2); for (const e of [2, 5, 8]) { ell(x + 10 + e * k, y - 9, 1.7 * k, 1.4 * k); fill('#e4d3a4'); } } });
    },
    flatter({ s, now }) {
      // 奉承的话像一卷越拉越长的纸，一直铺到总督的台阶上
      const k = ramp(s, 0.6, 6.4), x1 = lerp(120, 262, k); hall(now, { cloth: 1 }); seatStage(300, 232, 1.05); gov(258, 172, now); stand(372, 238, 96, now); haze((112 + x1) / 2, 232, 100 * k + 20, 30, 0.6);
      quad([[104, 220], [x1, 220], [x1 + 6, 244], [110, 244]], '#cbb98f', '255,240,204', 1, 1.4); for (let r = 0; r < 3; r++) for (let x = 112; x < x1 - 6; x += 9) seg(x + r * 1.4, 226 + r * 6, x + r * 1.4 + 3 + RND[Math.round(x + r * 31) % 200][0] * 4, 226 + r * 6, '82,58,36', 0.95, 1.5); at(x1 + 3, 232, 0, () => { g.beginPath(); g.roundRect(-6, -14, 12, 28, 5); fill('#a8946a'); ink('255,240,204', 1, 1.3); }); one(72, 222, LAWYER, 9, 1, now); words(82, 212, 254, 160, now, k, '255,232,176', 16, 34); for (const [x, y] of [[34, 242], [20, 222], [52, 254]]) one(x, y, PHAR, 5.4, 1, now);
    },
    plague({ s, now }) {
      // 他说的「瘟疫」：从一个橙点开始，一座座城镇染红，圣殿也沾上了
      const k = ramp(s, 0.6, 6); sky(1); far(110, 0.6); ground(116, '#171f3b'); const V = [[60, 160, 0.34, 0.25], [330, 150, 0.32, 0.4], [200, 138, 0.26, 0.55], [20, 224, 0.42, 0.45], [360, 232, 0.46, 0.55], [116, 262, 0.44, 0.35], [-80, 176, 0.4, 0.7], [470, 180, 0.4, 0.75], [-160, 240, 0.44, 0.9], [560, 240, 0.44, 0.9]]; V.forEach(([x, y, z, d], n) => { const q = ramp(k, d - 0.2, d + 0.12); village(x, y, z, 0.8, now, n * 0.13); haze(x, y - 16 * z * 2, 150 * z, 90 * z, 1.3 * q, FOE); for (let m = 0; m < 5; m++) { const t = m / 5; if (t < q) { ell(lerp(196, x, t), lerp(216, y, t), 1.8, 1.8); fill(`rgba(${FOE},0.95)`); } } });
      temple(262, 226, 0.52, now, { door: 0.3 }); haze(262, 190, 60, 60, 1.2 * ramp(k, 0.7, 1), FOE); haze(196, 216, 60, 40, 1, FOE); paul(186, 218, now, 8);
    },
    join({ s, now }) {
      const k = ramp(s, 0.4, 3.6); hall(now, { cloth: 1 }); seatStage(200, 176, 0.9); gov(164, 122, now, 8.8); const P = [[58, 206], [84, 236], [128, 256], [272, 256], [316, 236], [342, 206], [30, 234], [370, 234]]; P.forEach(([x, y], n) => { const q = ramp(k, n * 0.08, n * 0.08 + 0.4), u = lerp(x, 200 + (x - 200) * 0.82, q); words(u, y - 2, lerp(u, 200, 0.86), lerp(y, 224, 0.86), now + n * 0.3, q, n === 0 ? LAWYER : FOE, 6, 6); one(u, y, n === 0 ? LAWYER : PHAR, 6.8, 1, now); }); haze(200, 226, 60, 34, 0.9, PAUL); paul(200, 226, now, 9);
    },
    twelve({ s, now }) {
      // 墙上十二道记号，一天一道；窗外是他上去敬拜的城
      const k = cl((s - 0.4) / 5.4) * 12; g.fillStyle = '#1b2341'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 350, '#27305a', 24); g.fillStyle = '#2a2a46'; g.fillRect(L * 2, 190, 2500, 500); seg(L, 190, R, 190, STONE, 1, 1.4); box(196, 42, 176, 104, '#070d20', STONE, 1, 2.6); g.save(); g.beginPath(); g.rect(197, 43, 174, 102); g.clip(); day(0.7); hills(120, L, R, 0.7); jerusalem(284, 140, 0.5, now); g.restore(); box(188, 146, 192, 9, '#59607c', STONE, 1, 1.3);
      for (let n = 0; n < 12; n++) { const q = cl(k - n), x = 40 + (n % 6) * 23, y = 66 + Math.floor(n / 6) * 42; if (q <= 0) continue; seg(x, y, x + 1.5, y + 26 * q, '20,22,40', 0.8, 5); seg(x, y, x + 1.5, y + 26 * q, '255,232,176', 1, 2.6); } haze(100, 98, 90, 60, 0.4 * cl(k / 12)); paul(lerp(60, 170, cl(k / 12)), 230, now, 9); gov(322, 230, now, 8.4);
    },
    three({ s, now }) {
      // 圣殿、会堂、城里的街：一处一处照过去，都安安静静
      const k = cl((s - 0.2) / 6.8) * 3; sky(1); far(130, 0.6); ground(140, '#19223f'); const X = [66, 200, 334]; temple(66, 214, 0.62, now, { door: 0.4 }); box(152, 134, 96, 80, '#28335a', STONE, 1, 1.6); box(144, 126, 112, 10, '#59607c', STONE, 1, 1.3); A.colonnade(158, 242, 212, 60, 21, 1); for (const [x, q] of [[304, 0.8], [368, 0.8]]) house(x, 214, q, now, { stair: 0, lit: 0.6 }); for (const x of [-60, -180, 450, 560, 680]) house(x, 214, 0.9, now, { stair: 0, lit: 0.4 });
      X.forEach((x, n) => { const q = cl(1.6 - Math.abs(k - n - 0.5) * 1.6) || 0, done = cl((k - n) * 2); if (n === Math.min(2, Math.floor(k)) || q > 0) haze(x, 190, 76, 76, 0.9 * cl(q)); for (const [dx, dy] of [[-30, 26], [-10, 38], [16, 28], [34, 40]]) light(x + dx, 214 + dy - 6, 5, LAMP, lerp(0.5, 1, done)); if (done > 0) paul(x, 226, now, 6.4, n === Math.min(2, Math.floor(k)) ? 1 : 0.0001 + 0.35); });
      const x = lerp(40, 350, k / 3); one(x, 262, PHAR, 6, 1, now); one(x - 20, 266, LAWYER, 6, 1, now);
    },
    books({ s, now }) {
      // 架上是律法和先知的书卷；他抽出一卷展开，字一行行亮
      const k = ramp(s, 0.4, 4.6); A.room(now, { FY: 200 }); for (const y of [74, 104]) { box(40, y, 320, 6, '#6a4a30', WOOD, 1, 1.3); for (let n = 0; n < 8; n++) if (!(y === 74 && n === 4)) { A.rolled(68 + n * 38, y - 6, 0.82, (n % 3 - 1) * 0.04); if (n % 2 && !(y === 74 && n === 3)) A.rolled(70 + n * 38, y - 15, 0.72, 0.03); } } for (const x of [40, 354]) box(x, 50, 6, 62, '#6a4a30', WOOD, 1, 1.2); haze(200, 166, 160 * k, 60 * k, 0.9 * k); scroll(200, lerp(70, 164, ramp(s, 0.2, 1.8)), lerp(16, 230, k), lerp(20, 78, ramp(s, 0.2, 2)), cl(k * 1.3 - 0.3), 1, 4); paul(200, 238, now, 9.4); lamp(70, 214, now, 1, 1.5);
    },
    risen({ s, now }) {
      // 地上一个个灭了的光圈，义人的、不义的，一个个重新亮起来，升离地面
      const k = ramp(s, 0.8, 7); sky(1 - 0.4 * k); K.dawn(0.7 * k); far(150, 0.8); ground(158, '#1a2240'); haze(200, 150, 330 * k, 80 * k, 0.8 * k); for (let n = 0; n < 34; n++) { const [a, c] = RND[n + 44], x = -120 + ((n * 0.618) % 1) * 640, y = 176 + (n % 4) * 25 + a * 8, q = ramp(k, c * 0.6, c * 0.6 + 0.32), dark = n % 3 === 1; if (q < 0.98) hollow(x, y, 6, 1 - q); if (q > 0) { haze(x, y - 26 * q, 26, 22, 0.7 * q, dark ? FOE : GOLD); one(x, y - 26 * q, dark ? '206,140,120' : '255,232,176', 6.2, q, now); } }
    },
    alms({ s, now }) {
      // 船靠岸，一袋一袋的捐款扛上岸来，堆在他旁边；还有要献的祭物
      const k = ramp(s, 0.2, 2.6); A.harbour(now, { sail: 0.1, x: lerp(380, 296, k), day: 0.5 }); const N = [[40, 250], [62, 254], [84, 250], [51, 238], [73, 239]]; N.forEach(([x, y], n) => { const q = ramp(s, 1.8 + n * 0.6, 3.6 + n * 0.6); if (q <= 0) return; purse(lerp(236, x, q), lerp(196, y, q) - Math.sin(Math.PI * q) * 22, 0.95, 1); }); haze(62, 244, 60, 26, 0.7 * ramp(s, 3, 6)); jar(16, 256, 30, 1); bale(110, 258, 24, 16); paul(128, 238, now, 9); for (const [x, y] of [[8, 224], [-20, 238], [-60, 230], [-110, 244]]) one(x, y, LAMP, 5.6, 1, now);
    },
    clean({ s, now }) {
      // 殿院里洗净了，安安静静；几个从亚西亚来的人在柱廊那头看见他，指着他
      const k = ramp(s, 2.6, 5); A.court(now, { day: 0.4 }); A.stoneJar(86, 252, 0.7, 1); at(150, 252, 0, () => { ell(0, 0, 30, 9); fill('#59607c'); ink(STONE, 1, 1.5); ell(0, -3, 25, 6.4); fill('#3a6cb0'); ink(LAMP, 0.9, 1); for (let n = 0; n < 3; n++) { const q = (now * 0.3 + n / 3) % 1; ell(0, -3, 22 * q + 1, 5.6 * q + 0.4); ink(LAMP, 0.8 * (1 - q), 1); } }); for (let n = 0; n < 7; n++) { const q = (now * 0.6 + n / 7) % 1; ell(172 + Math.sin(n * 3) * 9, lerp(216, 250, q), 1.5, 2.2); fill(`rgba(150,200,255,${ramp(s, 0.2, 1) * (1 - q * 0.5)})`); } haze(182, 224, 60, 40, 0.8); paul(182, 224, now, 8.6);
      [[322, 214], [344, 226], [366, 212]].forEach(([x, y], n) => { one(lerp(x + 40, x, ramp(s, 1.4, 3)), y, '196,226,150', 6, 1, now); words(x - 6, y, 206, 224, now + n, k, '216,240,170', 6, 10); });
    },
    blank({ s, now }) {
      // 要写罪状的蜡板，空空的；只写得出他喊的那一句
      const k = ramp(s, 3, 6); g.fillStyle = '#1b2341'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 340, '#242e52', 24); A.tableTop(180); haze(200, 120, 160, 90, 0.7); box(92, 36, 104, 134, '#6a4a30', '236,196,150', 1, 2); box(204, 36, 104, 134, '#6a4a30', '236,196,150', 1, 2); for (const x of [102, 214]) box(x, 46, 84, 114, '#2a1c1c', '236,196,150', 0.7, 1.1); for (const y of [66, 140]) seg(194, y, 206, y, '206,150,104', 1, 3); for (let n = 0; n < 6; n++) { seg(110, 62 + n * 16, 178, 62 + n * 16, '236,196,150', 0.14, 1); seg(222, 62 + n * 16, 290, 62 + n * 16, '236,196,150', 0.14, 1); } A.glyphs(112, 72, 64 * k, 1, 14, '255,232,176', 1, 2, 1, 21);
      const sx = lerp(300, 116 + 62 * k, ramp(s, 1.4, 3)), sy = lerp(206, 70, ramp(s, 1.4, 3)); seg(sx, sy, sx + 20, sy - 34, '176,186,212', 1, 3); for (const [x, y] of [[40, 214], [70, 232], [330, 232], [362, 214], [300, 250]]) one(x, y, PHAR, 7, 1, now); haze(200, 236, 60, 34, 0.9, PAUL); paul(200, 236, now, 10);
    },
    shelf({ s, now }) {
      // 案卷卷起来，放上高架，和一堆没办的案子搁在一起
      const k = ramp(s, 1.6, 5); hall(now); box(210, 48, 170, 142, '#20294c', WOOD, 1, 1.8); for (const y of [86, 122, 158]) { box(210, y, 170, 6, '#6a4a30', WOOD, 1, 1.2); for (let n = 0; n < 6; n++) if (!(y === 86 && n === 2)) W.letter(228 + n * 27, y - 7, 22, (n % 2 ? 0.08 : -0.06), 0.95); } const x = lerp(96, 282, k), y = lerp(206, 79, k) - Math.sin(Math.PI * k) * 14; haze(x, y, 44, 30, 0.9); W.letter(x, y, lerp(46, 24, k), lerp(-0.2, 0, k), lerp(1.3, 1, k)); bench(96, 222, 120, 26); gov(lerp(70, 190, k), lerp(180, 206, k), now); paul(330, 244, now, 8); guard(364, 258, now, 0.85); 
    },
    visit({ s, now }) {
      // 监里的门开着，朋友们带着饼、水和毯子进来
      const k = ramp(s, 0.4, 5); W.cell(214, { slit: [62, 60], dawn: 0.6 }); W.door(344, 214, 56, 120, { open: 0.9, glow: 0.8 }); W.wallRing(30, 130); mat(118, 248, 74); chained(112, 226, now, 30, 142, { r: 9, sag: 24 }); [[176, 226], [204, 240], [236, 224]].forEach(([x, y], n) => { const q = ramp(s, 0.2 + n * 0.8, 3 + n * 0.8); if (q <= 0) return; const u = lerp(346, x, q), v = lerp(212, y, q); one(u, v, LAMP, 7, 1, now); if (n === 0) { loaf(u - 14, v + 16, 10); loaf(u + 3, v + 18, 10); } if (n === 1) jar(u + 16, v + 20, 26, 1); if (n === 2) A.cloth(u + 26, v + 24, 0.8, 2); }); haze(170, 230, 120 * k, 50 * k, 0.8 * k); centurion(382, 236, now, 6.6);
    },
    pair({ s, now }) {
      // 总督和妻子坐在灯下，保罗被叫来
      const k = ramp(s, 0.4, 4); hall(now, { cloth: 1 }); quad([[214, 206], [370, 206], [388, 236], [200, 236]], '#5a2a56', '226,170,220', 1, 1.5); for (const x of [222, 366]) stand(x, 226, 92, now); for (const [x, c] of [[262, '#4a3c6a'], [322, '#6a3a56']]) A.seat(x, 214, 0.9, c); gov(290, 200, now, 9); one(344, 206, WOMAN, 7.8, 1, now); haze(344, 206, 44, 32, 0.7, WOMAN); const x = lerp(20, 128, k); prints((q) => [lerp(-10, 140, q), 250], cl((x + 10) / 150), PAUL, 1.2, 0.08); haze(x, 236, 56, 36, 0.8, PAUL); paul(x, 236, now, 9); for (let n = 0; n < 2; n++) cuff(x - 18 + n * 5, 252 + n, 0.8); words(x + 8, 228, 270, 198, now, ramp(s, 4, 5.6), GOLD, 9, 18);
    },
    scale({ s, now }) {
      // 公义：两边平的天平；节制：酒杯倒扣；将来的审判：高处照下来的光。总督往后退
      const k = ramp(s, 0.4, 2.4), c = ramp(s, 2, 3.6), j = ramp(s, 3.4, 6), w = Math.sin(now * 1.2 + 1) * 0.14 * (1 - k); g.fillStyle = '#1b2341'; hall(now); bench(150, 212, 230, 36); const X = 104, Y = 118; seg(X, 206, X, Y - 6, '222,160,96', 1, 4); ell(X, 206, 20, 5); fill('#8a5a34'); ink('255,214,150', 1, 1.2); at(X, Y, w, () => { seg(-46, 0, 46, 0, '222,160,96', 1, 3.4); }); for (const e of [-1, 1]) { const px = X + e * 46 * Math.cos(w), py = Y + e * 46 * Math.sin(w); for (const d of [-14, 0, 14]) seg(px, py, px + d, py + 42, '255,214,150', 0.8, 1); g.beginPath(); g.ellipse(px, py + 42, 17, 8, 0, 0, Math.PI); g.closePath(); fill('#8a5a34'); ink('255,214,150', 1, 1.4); } ell(X, Y, 4, 4); fill('rgb(255,214,150)');
      at(208, 206, 0, () => { g.save(); g.translate(0, -14); g.rotate(c * Math.PI); g.translate(0, 14); shape([[-13, -28], [-13, -10, -3, -9], [-3, -3], [-10, 0], [10, 0], [3, -3], [3, -9], [13, -10, 13, -28]]); g.closePath(); fill('#8a5a34'); ink('255,214,150', 1, 1.5); g.restore(); });
      haze(200, -20, 330 * j + 1, 190 * j + 1, 1.3 * j); beams(200, 8, j, 30, 120, 30, '255,244,212'); light(200, 8, 13 * j + 0.1, GOLD, j); paul(60, 236, now, 9); const gx = lerp(290, 366, j); gov(gx + Math.sin(now * 11) * 1.4 * j, lerp(222, 236, j), now, lerp(9.4, 6, j)); 
    },
    purse({ s, now }) {
      // 空钱袋敞着口放在桌上；保罗一次次被叫来，又一次次回去，袋子还是空的
      const t = cl(s / 6.4) * 3, q = t >= 3 ? 1 : 1 - Math.abs((t % 1) * 2 - 1); hall(now, { cloth: 1 }); bench(296, 214, 110, 34); purse(304, 208, 1.3, 0.42); haze(304, 196, 60, 34, 0.7, KING); gov(364, 200, now); W.door(48, 190, 50, 104, { open: 0.7, glow: 0.5 }); const x = lerp(52, 206, q); for (let n = 0; n < Math.min(3, Math.floor(t + 0.5)); n++) prints((u) => [lerp(60, 220, u), 230 + n * 11], 1, PAUL, 1.1, 0.075); paul(x, 226 + Math.min(2, Math.floor(t)) * 9, now, 8.6);
    },
    years({ s, now }) {
      // 窗外树绿了又落、落了又绿，满了两年；他还在那条链子旁边
      const k = cl((s - 0.2) / 7), y = k * 2, leaf = 0.5 + 0.5 * Math.cos(y * TAU); W.cell(212, { slit: null }); box(168, 40, 172, 112, '#070d20', STONE, 1, 2.8); g.save(); g.beginPath(); g.rect(169, 41, 170, 110); g.clip(); day(0.3 + 0.5 * leaf); hills(132, L, R, 0.7); g.fillStyle = '#202a48'; g.fillRect(100, 131, 300, 40); path([[252, 152], [251, 120], [240, 104], [232, 88]]); ink('150,112,80', 1, 4); path([[251, 120], [264, 98], [276, 84]]); ink('150,112,80', 1, 3.4); path([[252, 112], [253, 84]]); ink('150,112,80', 1, 2.6); for (let n = 0; n < 60; n++) { const [a, c, d] = RND[n + 60], t = a * TAU, r = Math.sqrt(c) * 34, on = cl((leaf - d * 0.7) * 3.4); if (on > 0) { ell(254 + Math.cos(t) * r * 1.2, 82 + Math.sin(t) * r * 0.72, 5 * on, 3.6 * on, t); fill(leaf > 0.6 ? 'rgb(120,176,128)' : 'rgb(206,150,84)'); } else if (leaf > 0.05 && leaf < 0.7) { const q = (now * 0.4 + a) % 1; ell(254 + Math.cos(t) * r * 1.2 + q * 14, lerp(82, 146, q), 2.6, 1.7, q * 5); fill('rgba(206,150,84,0.9)'); } } g.restore(); box(160, 152, 188, 9, '#59607c', STONE, 1, 1.3);
      W.wallRing(30, 126); mat(118, 246, 74); chained(114, 224, now, 30, 138, { r: 9, sag: 24 }); for (let n = 0; n < 24; n++) { const q = cl(k * 24 - n), x = 52 + (n % 12) * 8.4, v = 62 + Math.floor(n / 12) * 26; if (q > 0) seg(x, v, x + 1, v + 17 * q, '255,232,176', 0.95, 1.8); }
    },
    relay({ s, now }) {
      // 旧总督上船走了，新总督坐了上来；那扇牢门仍旧锁着
      const k = ramp(s, 0.2, 4.6), n1 = ramp(s, 2.4, 5.6); sky(1); K.dawn(0.4); hills(120, L, 160, 0.6); water(0, 8, 0.05, 134); const x = lerp(120, 50, k); W.voyage(x, lerp(196, 166, k), lerp(0.8, 0.44, k), now, 1, -1); one(x + 2, lerp(170, 151, k), KING, lerp(8, 5.4, k), 1, now); quad([[180, 330], [196, 208], [R * 2, 208], [R * 2, 330]], '#39425f', STONE, 1, 1.4); box(226, 70, 600, 140, '#2b3560', STONE, 1, 1.8); box(218, 60, 616, 12, '#59607c', STONE, 1, 1.4); W.door(268, 210, 46, 96, { open: 0 }); box(246, 156, 44, 7, '#7a5a38', '240,196,140', 1, 1.3); box(324, 118, 34, 34, '#0a1022', STONE, 1, 1.8); haze(341, 136, 44, 34, 0.9, PAUL); paul(341, 137, now, 7); for (const e of [333, 349]) seg(e, 118, e, 152, '196,206,230', 1, 1.8); gov(lerp(400, 226, n1), 240, now, 9, FEST); guard(306, 240, now, 0.85);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
