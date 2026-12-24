// 《约翰福音》第 2 章故事版的画面：迦拿的婚宴和六口石缸、圣殿里翻倒的桌子、「这殿」是他的身体。
// 光的说法照第 1 章：耶稣 金，马利亚 淡粉，门徒 稍大的蓝白，众人与仆役 蓝白，管宴席的 青绿 MASTER，新郎 天蓝 GROOM，来质问的犹太人 淡紫。
// 石缸是车出来的石头缸（洁净礼用），不是陶罐；舀水、倒水用陶罐和陶碗。布景从 john-1.js 的 johnProps(K) 拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { HOLY, JOHN, MARY, PHAR, RND, STONE, WOOD, johnProps } from './john-1.js';

const MASTER = '120,216,196', GROOM = '126,186,246', WATER = '96,150,214', RED = '186,62,98';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('加利利的迦拿有一场婚宴', 'feast', 7),
  b('酒喝完了', 'empty', 7),
  b('我的时候还没有到', 'hour', 6.5),
  b('他吩咐你们什么，你们就做什么', 'tell', 6.5),
  b('那里摆着六口石缸', 'jars', 6.5, { near: 1 }),
  b('把缸装满水', 'jars', 7.5, { near: 1, fill: 1 }),
  b('现在舀出来', 'draw', 7),
  b('那水已经变成了酒', 'taste', 7),
  b('你却把好酒留到现在', 'best', 7),
  b('这是耶稣行的头一件神迹', 'glory', 7),
  b('下到湖边的迦百农', 'lake', 7),
  b('耶稣上耶路撒冷去', 'up', 7),
  b('他看见圣殿里有卖牛', 'court', 6.5, { look: 1 }),
  b('他用绳子做了一条鞭子', 'court', 7.5, { look: 1, drive: 1 }),
  b('掀翻他们的桌子', 'tables', 6.5),
  b('不要把我父的殿当成做买卖的地方', 'doves', 7),
  b('为你的殿发的热心', 'zeal', 6.5),
  b('能显什么神迹给我们看呢', 'ask', 6),
  b('我三天之内要把它立起来', 'three', 9),
  b('这殿造了四十六年', 'years', 7.5),
  b('是指他自己的身体', 'body', 7),
  b('后来他从死里复活', 'risen', 7.5),
  b('就信了他的名', 'crowd', 7),
  b('他自己知道人心里有什么', 'hearts', 7.5),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { jars: { near: 0, fill: 0 }, court: { look: 0, drive: 0 } });
const JARS = [[52, 226, 0.94], [104, 238, 1.05], [160, 226, 0.96], [216, 240, 1.06], [270, 227, 0.95], [324, 240, 1.05]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, seg, sky } = K;
  const J = johnProps(K), { bird, boat, bowl, box, coin, colonnade, curve, day, fade, far, folk, glow, ground, haze, house, jerusalem, jesus, lake, lamp, loaf, olive, one, ox, prints, quad, rings, road, say, scroll, shape, sheep, stone, stoneJar, sun, temple, tufts, village } = J;
  /** 办喜事的院子：石墙、拉着的青枝和花、墙上的灯 */
  const yard = (now, FY = 190) => { sky(0.95); box(L, 86, R - L, FY - 86, '#22304f'); for (let y = 96, m = 0; y < FY; y += 14, m++) { seg(L, y, R, y, STONE, 0.15, 0.6); for (let x = L + (m % 2) * 19; x < R; x += 38) seg(x, y, x, Math.min(FY, y + 14), STONE, 0.11, 0.6); } seg(L, 86, R, 86, STONE, 1, 2.6); g.fillStyle = '#262a44'; g.fillRect(L, FY, R - L, 500); seg(L, FY, R, FY, STONE, 0.8, 1.2); for (let n = 1; n < 7; n++) seg(L, FY + n * (7 + n), R, FY + n * (7 + n), STONE, 0.13, 0.7);
    // 墙上搭着的橄榄枝，长短不一；墙龛里的小油灯
    [[-330, 70], [-190, 96], [-40, 84], [88, 104], [236, 78], [352, 92], [492, 80], [620, 98], [740, 70]].forEach(([x0, w], m) => { const F = (t) => [x0 + t * w, 90 + Math.sin(Math.PI * t) * (12 + (m % 3) * 5) + t * (m % 2 ? 7 : -4)], pts = []; for (let t = 0; t <= 1.001; t += 0.1) pts.push(F(t)); path(pts); ink('150,176,140', 1, 1.8); for (let n = 1; n < 12; n++) { const [x, y] = F(n / 12), [a, c] = RND[n + m * 12]; for (const e of [-1, 1]) { ell(x + e * 2.4, y + e * 1.4 + 1, 1.7, 5 + a * 3, e * (0.7 + c * 0.7)); fill(n % 2 ? '#5f8a74' : '#4a7466'); } } }); for (const x of [-250, -80, 66, 214, 340, 470, 600, 720]) { shape([[x - 11, 136], [x - 12, 120, x, 117], [x + 12, 120, x + 11, 136]]); g.closePath(); fill('#141c34'); ink(STONE, 0.7, 1.1); lamp(x - 2, 133, now, 1, 0.75); } };
  /** 矮桌：贴地的木板，铺着布 */
  const board = (x, y, w) => { for (const e of [-0.8, 0.8]) box(x + e * w - 3, y, 6, 12, '#4a3626', WOOD, 1, 1); quad([[x - w, y], [x - w * 0.88, y - w * 0.2], [x + w * 0.88, y - w * 0.2], [x + w, y]], '#7a5a3c', WOOD, 1, 1.4); };
  const marys = (x, y, now, r = 6.4) => one(x, y, MARY, r, 1, now);
  /** 圣殿的院子 */
  const court = (now) => { day(0.55); colonnade(L, 118, 158, 70, 32); colonnade(282, R, 158, 70, 32); temple(200, 166, 0.86, now, { door: 0.3, glow: 0.8 }); g.fillStyle = '#2b2e48'; g.fillRect(L, 166, R - L, 500); seg(L, 166, R, 166, STONE, 0.8, 1.2); for (let n = 0; n < 6; n++) seg(L, 178 + n * (10 + n * 2), R, 178 + n * (10 + n * 2), STONE, 0.17, 0.7); for (let n = 0; n < 70; n++) { const [a, c] = RND[n + 150], y = 178 + Math.floor(c * 6) * 14, x = L + a * (R - L); seg(x, y, x + (x - 200) * 0.05, y + 12, STONE, 0.2, 0.7); } };
  /** 换钱的桌子，tip 掀翻多少 */
  const till = (x, y, k, tip = 0) => at(x, y, 0, () => { g.scale(k, k); at(-34 * tip, 0, -2.25 * tip, () => { for (const e of [-28, 28]) { seg(e, -24, e - 5, 0, WOOD, 1, 3.4); seg(e, -24, e + 5, 0, WOOD, 1, 3.4); } box(-38, -29, 76, 7, '#6a4a30', WOOD, 1, 1.5); if (tip < 0.05) for (const [e, h] of [[-26, 4], [-13, 6], [0, 3], [13, 5], [26, 4]]) for (let n = 0; n < h; n++) coin(e, -31 - n * 3, 5.4, 0.36); }); });
  /** 柳条笼子 */
  const cage = (x, y, k, n) => at(x, y, 0, () => { g.scale(k, k); const C = () => { shape([[-24, 0], [-27, -14, -20, -26], [0, -36, 20, -26], [27, -14, 24, 0]]); g.closePath(); }; C(); fill('rgba(50,42,40,0.8)'); for (let m = 0; m < n; m++) bird(-9 + m * 17, -10 - (m % 2) * 5, 0.62, 1.4, 1, '255,250,236'); for (let m = -4; m <= 4; m++) { shape([[m * 5.4, 0], [m * 6, -18, m * 3, -31 + Math.abs(m) * 0.9]]); ink('214,176,120', 0.9, 1); } C(); ink('214,176,120', 1, 1.6); seg(-26, -12, 26, -12, '214,176,120', 0.9, 1.2); });
  /** 用绳子编的鞭子：一把绳股，从 (x, y) 甩出去 */
  const whip = (x, y, now, a = 1) => { for (let n = 0; n < 5; n++) { const w = Math.sin(now * 4 + n * 0.5) * 9; shape([[x, y], [x + 22, y - 34 - n * 3, x + 46 + n * 3, y - 24 + n * 6 + w]]); ink('226,200,150', a, 1.8); ell(x + 46 + n * 3, y - 24 + n * 6 + w, 2.2, 2.2); fill(`rgba(226,200,150,${a})`); } seg(x - 5, y + 6, x + 3, y - 4, '196,160,108', a, 4); };

  return {
    feast({ s, now }) {
      yard(now); const k = ramp(s, 0.3, 5); haze(200, 220, 260, 90, 0.7); board(130, 222, 74); board(292, 228, 74); for (const x of [96, 130, 164]) loaf(x, 214, 8); for (const x of [258, 292, 326]) loaf(x, 219, 8); for (const [x, y] of [[112, 222], [150, 222], [276, 228], [312, 228]]) bowl(x, y, 0.6, 1, RED);
      for (let n = 0; n < 13; n++) folk(66 + (n % 7) * 22 + (n > 6 ? 158 : 0), (n % 2 ? 200 : 242) + (n > 6 ? 6 : 0), 1, 4 + RND[n][0]); one(196, 190, GROOM, 6.4, 1, now); one(214, 192, '255,214,196', 5.8, 1, now); marys(36, 224, now);
      for (const [d, c, r] of [[0, 0, 0], [0.1, LAMP, 5.2], [0.17, LAMP, 5.2], [0.24, LAMP, 5.2]]) { const t = Math.max(0, k - d), x = lerp(430, 208 + d * 280, t), y = 262 + Math.sin(t * 5) * 3; if (c) one(x, y, c, r, 1, now); else jesus(x, y, now, 8); }
    },
    empty({ s, now }) {
      // 酒罐倒过来，只滴下最后一滴；碗都空了；马利亚过来对他说
      const k = ramp(s, 0.2, 2.6), m = ramp(s, 2.6, 5.4); yard(now); board(160, 230, 130); const n0 = 1 - ramp(s, 0.4, 2.6); at(126, 176, lerp(0.7, 1.95, k), () => { shape([[-9, -36], [-8, -26, -10, -22], [-30, -10, -24, 14], [-18, 32, -7, 35], [7, 35], [18, 32, 24, 14], [30, -10, 10, -22], [8, -26, 9, -36]]); g.closePath(); fill('#8a5c3c'); ink('240,196,140', 1, 1.7); for (const q of [-10, -4, 12]) { shape([[-24, q], [0, q + 5, 24, q]]); ink('240,196,140', 0.5, 1); } shape([[10, -32], [30, -34, 24, -8]]); ink('240,196,140', 1, 3.4); ell(0, -36, 9, 2.6); fill('#241820'); ink('240,196,140', 1, 1.3); }); if (n0 > 0.02) seg(163, 180, 166, 206, RED, n0, 3.4); for (let n = 0; n < 2; n++) { const q = (s * 0.6 + n * 0.5) % 1; if (k > 0.8 && s < 5) { ell(164, lerp(182, 205, q), 2, 2.8); fill(`rgba(${RED},${1 - q * 0.4})`); } }
      for (const [x, w] of [[66, 0], [118, 0], [166, 1], [218, 0], [262, 0]]) bowl(x, 226, 0.95, w ? 0.18 : 0, RED); for (let n = 0; n < 9; n++) folk(40 + n * 27, 252 + (n % 2) * 10, 0.85, 4); const mx = lerp(292, 322, m), my = lerp(238, 210, m); marys(mx, my, now, 7); jesus(362, 206, now, 8.4); say(mx, my, -0.05, now, MARY, m, 22, 11, 0.45);
    },
    hour({ s, now }) {
      // 他的时候还没有到：日头还在山后面，没有升上来
      const k = ramp(s, 0.6, 5); sky(0.9); haze(208, 176, 330, lerp(20, 96, k), 1.1 * k); for (let n = 0; n < 9; n++) { const t = Math.PI * (1.16 + n * 0.085); seg(208 + Math.cos(t) * 60, 176 + Math.sin(t) * 44, 208 + Math.cos(t) * lerp(60, 112 + (n % 2) * 22, k), 176 + Math.sin(t) * lerp(44, 82 + (n % 2) * 16, k), '255,226,158', 0.6 * k, 1.3); } far(168, 1); ground(174, '#1b2342'); tufts(190, 80, now, 40); house(-10, 212, 1.05, now, { stair: 0 }); house(420, 212, 1.05, now, { stair: 0 }); jesus(236, 226, now, 9, 1, 3); marys(lerp(120, 166, k), 230, now, 7.6); say(236, 226, Math.PI, now, GOLD, 1 - k * 0.5, 38, 16, 0.45);
    },
    tell({ s, now }) {
      const k = ramp(s, 1.6, 5.6); yard(now); JARS.slice(3).forEach(([x, y, z]) => stoneJar(x + 34, y - 20, z * 0.8, 0)); jesus(224, 226, now, 9, 1, 3); marys(96, 214, now, 7.6); say(96, 214, 0.5, now, MARY, 1 - k * 0.6, 40, 14, 0.5); for (let n = 0; n < 5; n++) { const q = ramp(s, 1.6 + n * 0.35, 4 + n * 0.35), P = curve([56 + n * 18, 250 + (n % 2) * 8], [120 + n * 10, 284], [150, 270], [172 + n * 18, 250 + (n % 2) * 9]), [x, y] = P(q); prints(P, q, LAMP, 0.9, 0.12, 0); one(x, y - 4, LAMP, 5, 1, now); }
    },
    jars({ s, now, p, B }) {
      yard(now, 176); haze(200, 220, 280, 90, 0.6); JARS.forEach(([x, y, k], n) => { const q = B.p.fill ? cl(cl(s / 6.4) * 3.4 - ((n * 5) % 6) * 0.42) : 0; stoneJar(x, lerp(y - 36, y, p.near), k * lerp(0.8, 1.06, p.near), q, WATER); if (B.p.fill && q > 0.01 && q < 0.99) { const tx = x + 26, ty = y - 112; at(tx, ty, -2.1, () => jar(0, 14, 34, 1)); shape([[tx - 14, ty + 8], [x + 4, ty + 10, x + 1, y - 74]]); ink('150,196,244', 1, 3.4); one(tx + 17, ty - 4, LAMP, 4.8, 1, now); } if (q > 0.98) for (let m = 0; m < 2; m++) { const u = (now * 0.4 + m / 2) % 1; ell(x, y - 74, 6 + u * 13, 1.4 + u * 3); ink('230,240,255', 1 - u, 1); } });
      if (!B.p.fill) { const w = ramp(s, 1.4, 4.6), x = lerp(430, 370, w); at(370, 254, 0, () => { ell(0, 0, 24, 8); fill('#4a4650'); ink('240,232,212', 1, 1.4); ell(0, -2, 18, 5); fill('#274a78'); }); one(x, 220, LAMP, 5.4, 1, now); for (let n = 0; n < 6; n++) { const u = (now * 0.8 + n / 6) % 1; ell(366 + (n % 3) * 4, 228 + u * 22, 1.3, 2); fill(`rgba(150,196,244,${w * (1 - u * 0.5)})`); } }
      jesus(B.p.fill ? 14 : 20, 258, now, 7.6);
    },
    draw({ s, now }) {
      // 从缸里舀出一碗，送到管宴席的人那里；还在路上，颜色就变了
      const k = ramp(s, 0.2, 2), t = ramp(s, 2, 6.2); yard(now); stoneJar(66, 236, 1.35, lerp(1, 0.86, k), WATER); stoneJar(-6, 226, 1.1, 1, WATER); board(318, 226, 66); one(318, 192, MASTER, 7.2, 1, now); loaf(300, 217, 8); loaf(336, 217, 8); folk(364, 200, 1, 4.6); folk(272, 200, 1, 4.6); const x = lerp(66, 262, t), y = lerp(lerp(166, 118, k), 232, ramp(s, 2, 3.6)) - Math.abs(Math.sin(t * 14)) * 3, c = ramp(t, 0.35, 0.9), mix = [96, 150, 214].map((v, n) => Math.round(lerp(v, [186, 62, 98][n], c))).join(); if (t > 0.05) prints((q) => [lerp(90, x - 6, q), 252], 1, LAMP, 1, 0.09); haze(x, y - 14, 60, 40, 0.9, mix); bowl(x, y, 1.3, 1, mix); if (k < 0.99) for (let n = 0; n < 4; n++) { ell(x - 10 + n * 7, y + 6 + ((now * 30 + n * 7) % 22), 1.4, 2.4); fill('rgba(150,196,244,0.9)'); } one(x - 30, y - 12, LAMP, 5.8, 1, now); jesus(160, 176, now, 7);
    },
    taste({ s, now }) {
      // 近看这一碗：水一圈一圈变成酒
      const k = ramp(s, 0.6, 5.4); yard(now, 200); g.fillStyle = '#4a3428'; g.fillRect(L, 214, R - L, 400); seg(L, 214, R, 214, WOOD, 1, 2.4); for (let n = 1; n < 6; n++) seg(L, 214 + n * 13, R, 214 + n * 13, WOOD, 0.25, 0.8); haze(196, 186, 170, 90, 0.5 + 0.7 * k, k > 0.5 ? RED : WATER); at(196, 252, 0, () => { g.scale(3.7, 3.7); shape([[-18, -14], [-15, 0, -5, 0], [5, 0], [15, 0, 18, -14]]); g.closePath(); fill('#6a4632'); ink('226,176,120', 1, 0.7); for (const q of [-9, -5]) seg(-15.6, q, 15.6, q, '226,176,120', 0.4, 0.4); ell(0, -14, 18, 5.6); fill('#241820'); ink('226,176,120', 1, 0.7); g.save(); ell(0, -13.6, 16, 4.7); g.clip(); g.fillStyle = `rgb(${WATER})`; g.fillRect(-20, -22, 40, 20); ell(0, -13.6, 17 * k, 5 * k); fill(`rgb(${RED})`); for (let n = 0; n < 3; n++) { const u = (now * 0.24 + n / 3) % 1; ell(0, -13.6, 16 * u, 4.7 * u); ink('255,236,236', 0.7 * (1 - u), 0.4); } g.restore(); });
      one(lerp(340, 288, ramp(s, 0, 2.4)), 184, MASTER, 8.4, 1, now); rings(288, 184, ramp(s, 4, 6), MASTER, 2, 15, now); for (const [x, y] of [[60, 192], [84, 200]]) { folk(x, y, 1, 5); haze(x, y, 34 * k, 24 * k, k); } // 两个舀水的仆役：他们知道
    },
    best({ s, now }) {
      // 别人先上好酒，后来越来越差；这一家越到后来越好
      const k = ramp(s, 0.4, 5.6); yard(now); quad([[L, 234], [L, 208], [R, 208], [R, 234]], '#5a4230', WOOD, 1, 1.6); for (let n = 0; n < 5; n++) { const q = cl(k * 5.4 - n), x = 56 + n * 60, last = n === 4; if (q <= 0) continue; if (last) haze(x, 200, 70 * q, 50 * q, 1.2 * q); bowl(x, 226 - (last ? 4 : 0), last ? 1.6 : 1.05, q, last ? '214,54,96' : `${150 - n * 22},${56 + n * 4},${84 - n * 4}`); if (last) for (let m = 0; m < 9; m++) { const t = Math.PI * (1.1 + m * 0.1); seg(x + Math.cos(t) * 34, 200 + Math.sin(t) * 26, x + Math.cos(t) * 48, 200 + Math.sin(t) * 38, GOLD, q, 1.4); } } one(lerp(90, 250, k), 172, MASTER, 7.2, 1, now); one(344, 170, GROOM, 7, 1, now); say(lerp(90, 250, k), 172, 0, now, MASTER, 1, 44, 13, 0.4); for (let n = -6; n < 16; n++) folk(30 + n * 42, 256 + (n % 2) * 8, 0.85, 4);
    },
    glory({ s, now }) {
      const k = ramp(s, 0.6, 5.4); yard(now); JARS.forEach(([x, y, z], n) => stoneJar(x + 12, y - 30 - (n % 2) * 6, z * 0.78, 1, RED)); haze(200, 218, 300 * k, 120 * k, 1.1 * k); glow(200, 222, 0.6 * k, now, 150); jesus(200, 222, now, lerp(8, 11, k), 1, 3); for (const [x, y] of [[92, 240], [126, 256], [160, 264], [240, 264], [276, 254], [310, 240]]) { const q = ramp(s, 2.4 + Math.abs(x - 200) * 0.012, 4 + Math.abs(x - 200) * 0.012); folk(x, y, 1 - q, 5.4); light(x, y, 5.4, '255,236,190', q); haze(x, y, 34 * q, 22 * q, q); }
    },
    lake({ s, now }) {
      // 从山上的迦拿往下走到湖边
      day(0.6); lake(120, 176, now); g.beginPath(); g.moveTo(L, 128); g.lineTo(0, 124); g.quadraticCurveTo(120, 150, 210, 186); g.quadraticCurveTo(320, 212, 440, 206); g.lineTo(R, 206); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#22304a'); ink(STONE, 0.7, 1.2); village(26, 142, 0.42, 0.6, now); village(330, 218, 0.6, 0.8, now, 2); boat(262, 160, 0.42, now); boat(350, 142, 0.34, now); tufts(212, 66, now, 60); olive(60, 206, 0.9, now); const Q = curve([44, 146], [80, 224], [150, 220], [252, 236]), t = ramp(s, 0.2, 6.6); road(Q, 6, 22); [[0, 0], [0.09, MARY], [0.17, LAMP], [0.24, LAMP], [0.31, LAMP], [0.38, LAMP]].forEach(([d, c], n) => { const u = Math.max(0.01, t - d), [x, y] = Q(u), k = 0.5 + u * 0.5; if (c) one(x, y - 5 + (n % 2) * 5, c, 5.6 * k, 1, now); else { prints(Q, u, GOLD, k, 0.05, 0); jesus(x, y - 5, now, 8 * k); } });
    },
    up({ s, now }) {
      // 过节的人从四面八方上耶路撒冷去
      day(0.5); far(150, 0.9); shape([[L, 230], [-60, 214, 60, 150], [120, 116, 200, 114], [290, 116, 340, 150], [460, 214, R, 230], [R, 700], [L, 700]]); g.closePath(); fill('#1f2743'); ink(STONE, 0.6, 1.1); jerusalem(200, 122, 0.62, now, { lit: 1 }); const A = curve([-60, 300], [60, 240], [120, 190], [196, 128]), C = curve([460, 296], [340, 250], [270, 180], [204, 128]), D = curve([210, 320], [250, 250], [150, 200], [200, 128]); for (const Q of [A, C, D]) road(Q, 24, 4, 0.8); [A, C, D].forEach((Q, m) => { for (let n = 0; n < 14; n++) { const [a, , d] = RND[n + m * 20], t = cl((n / 14) * 0.9 + cl(s / 7) * 0.1 + a * 0.03), [x, y] = Q(t), k = 1.1 - t * 0.6; if (n % 5 === 2 && t < 0.7) sheep(x + 10 * k, y + 4, 0.42 * k, now * 3, 0); folk(x + (d - 0.5) * 12 * k, y - 4, 1, 4.4 * k); } }); const t = lerp(0.12, 0.8, ramp(s, 0.2, 6.8)), [x, y] = D(t); haze(x, y, 60, 36, 0.8); jesus(x, y - 5, now, lerp(10, 5.6, t));
    },
    court({ s, now, p, B }) {
      const go = B.p.drive ? ramp(s, 1.6, 7) : 0, d = p.drive, busy = d > 0.3 && go < 0.98; if (!B.p.drive) J.zoom(1 - p.look, 120, 214, 1.6); else g.save(); court(now); const run = go * 520; for (const [x, y, k, m] of [[84, 222, 0.62, 0], [30, 246, 0.7, 1], [148, 250, 0.66, 2]]) ox(x + run * (1 + m * 0.12), y, k, busy ? now * 9 + m : m); for (const [x, y, m] of [[236, 256, 0], [264, 262, 1], [290, 254, 2], [252, 244, 3], [310, 264, 4]]) sheep(x + run * (1.1 + m * 0.08), y, 0.62, busy ? now * 11 + m : m);
      till(352, 224, 0.72); till(-54, 226, 0.72); till(440, 236, 0.8); cage(302, 210, 0.66, 2); cage(262, 206, 0.6, 2); for (const [x, y] of [[332, 196], [280, 178], [120, 198], [60, 194], [196, 214], [220, 206]]) folk(x + (x < 240 ? run * 0.9 : 0), y, 1, 4.6); const jx = B.p.drive ? lerp(150, 176, ramp(s, 0.3, 3)) : lerp(-20, 150, ramp(s, 0.4, 5)), jy = 213; if (B.p.drive) { whip(jx + 8, jy - 4, now * 1.6, ramp(s, 0.4, 1.4)); for (let n = 0; n < 12; n++) { const [a, c] = RND[n + 15], q = (now * 0.5 + a) % 1; ell(210 + go * 190 + a * 120, 256 - c * 20 - q * 14, 4 + q * 7, 3 + q * 4); fill(`rgba(190,170,150,${0.3 * (1 - q) * Math.sin(Math.PI * cl(go))})`); } } jesus(jx, jy, now, 8.6); g.restore();
    },
    tables({ s, now }) {
      // 桌子掀翻，钱撒了一地
      const k = ramp(s, 0.6, 2.6); g.save(); g.translate(-90, -70); g.scale(1.45, 1.45); court(now); g.restore(); till(238, 236, 1.7, k); for (let n = 0; n < 44; n++) { const [a, c, d] = RND[n + 60], q = cl((s - 0.8 - a * 0.9) / 1.7), x0 = 188 + a * 100, y0 = 178, x1 = 30 + a * 350, y1 = 226 + c * 46; if (q <= 0) { coin(188 + (n % 6) * 20, 182 - Math.floor(n / 6) * 3.4, 6, 0.36); continue; } const x = lerp(x0, x1, q), y = lerp(y0, y1, q * q) - Math.sin(Math.PI * q) * 52 * (0.6 + d * 0.6); coin(x, y, 6 + c * 1.6, q < 1 ? 0.3 + 0.6 * Math.abs(Math.sin(q * 11 + n)) : 0.42); } jesus(98, 178, now, 10, 1, 2); folk(338, 186, 1, 5.6); folk(366, 196, 1, 5.2);
    },
    doves({ s, now }) {
      // 卖鸽子的人提着笼子往外走，殿里空了、静了
      const k = ramp(s, 1, 6.4); court(now); haze(200, 190, 300 * k + 20, 130 * k + 20, 1.1 * k); till(66, 250, 0.8, 1); for (let n = 0; n < 16; n++) { const [a, c] = RND[n + 60]; coin(40 + a * 110, 238 + c * 28, 4, 0.42); } jesus(150, 214, now, 9, 1, 3); say(150, 214, 0.1, now, GOLD, 1 - k * 0.6, 34, 16, 0.45); [[212, 238, 1], [256, 252, 1.05], [296, 236, 0.95]].forEach(([x, y, z], n) => { const t = ramp(s, 1 + n * 0.3, 7), fx = x + t * 88, st = Math.abs(Math.sin(t * 16 + n)) * 3 * (t < 0.99 ? 1 : 0); cage(fx, y - st, z, 2); one(fx + 4, y - 48 * z - st, LAMP, 5, 1, now); seg(fx + 3, y - 42 * z - st, fx, y - 32 * z - st, '214,176,120', 1, 1.6); if (t > 0.1) prints((q) => [lerp(x, fx - 20, q), y + 6], 1, LAMP, 0.9, 0.14); });
    },
    zeal({ s, now }) {
      // 对这殿的热心像火一样在他里面烧；门徒想起经上的话
      const k = ramp(s, 0.4, 4.4); court(now); haze(200, 176, 230 * k, 160 * k, k, JOHN); J.fire(200, 222, 34 * k + 1, 78 * k + 1, now, 0.85 * k); jesus(200, 206, now, 11, 1, 2); scroll(84, 236, 92, 40, 1, 1, 3); for (const [x, y] of [[36, 214], [66, 204], [104, 206], [130, 218]]) one(x, y, LAMP, 5.2, 1, now); haze(84, 236, 80 * k, 44 * k, 0.9 * k);
    },
    ask({ s, now }) {
      const k = ramp(s, 0.2, 5.4); court(now); jesus(276, 222, now, 9, 1, 3); [[40, 208], [64, 230], [92, 212], [30, 244], [112, 238], [80, 256], [130, 218]].forEach(([x, y], n) => one(x - 60 + k * (150 + (n % 3) * 14), y, n % 3 ? PHAR : LAMP, 5.4, 1, now)); for (const [x, y] of [[196, 238], [214, 212]]) say(x, y, 0, now, PHAR, ramp(s, 3, 5), 34, 12, 0.42); for (const [x, y] of [[322, 208], [344, 226], [326, 246]]) one(x, y, LAMP, 5.2, 1, now);
    },
    three({ s, now }) {
      // 殿塌成一堆石头；日头过了三回，它又立起来
      const D = ramp(s, 0.4, 2.4), U = ramp(s, 3, 8.4), T = cl((s - 2.6) / 5.8) * 3; day(0.3 + 0.35 * Math.abs(Math.sin(Math.PI * T))); far(170, 0.8); ground(176, '#262a44'); haze(200, 150, 240, 150, 0.4 + 0.8 * U); const h = lerp(1 - D, 1, U); if (h > 0.02) { g.save(); g.beginPath(); g.rect(L, 214 - 190 * h, R - L, 190 * h + 60); g.clip(); temple(200 + (U < 0.02 ? Math.sin(s * 30) * 1.6 * D : 0), 214, 0.86, now, { door: 0.4 + 0.6 * U, glow: U }); g.restore(); }
      for (let n = 0; n < 46; n++) { const [a, c, d] = RND[n + 80], up = ramp(U, a * 0.7, a * 0.7 + 0.3), a1 = D * (1 - up); if (a1 <= 0.01) continue; const x = 200 + (a - 0.5) * 210, y = 236 - c * Math.max(4, 58 - Math.abs(x - 200) * 0.5); fade(Math.min(1, a1 * 2), () => stone(lerp(x, 200 + (x - 200) * 0.6, up), y - up * 70, 1 + d * 0.5, n, 0.3 * U)); }
      for (let n = 0; n < 3; n++) { const q = cl(T - n); if (q > 0) { const x = [64, 200, 336][n], y = [62, 32, 62][n]; sun(lerp(x - 60, x, q), lerp(178, y, Math.sin((q * Math.PI) / 2)), 10, now, cl(q * 3)); } } jesus(64, 240, now, 8.4);
    },
    years({ s, now }) {
      // 四十六年：石头一块一块往上垒，墙脚的道道一年一年添
      const T = cl(s / 6.8), N = Math.floor(T * 46 + 0.001), rows = 9, per = 10; day(0.5); far(150, 0.8); ground(158, '#262a44'); fade(0.3, () => temple(180, 236, 0.98, now, { door: 0, glow: 0.2 })); for (const x of [40, 300]) { seg(x, 250, x, 84, WOOD, 1, 3); for (let y = 100; y < 240; y += 36) seg(x - 12, y, x + 12, y - 3, WOOD, 1, 2.2); } for (let n = 0; n < rows * per; n++) { const q = cl(T * rows * per - n); if (q <= 0) break; const r = Math.floor(n / per); if (r < 5 && n % per > 3 && n % per < 6) continue; const x = 66 + (n % per) * 22 + (r % 2) * 6; box(x + RND[n][0], 228 - r * 16 - 15 - (1 - q) * 26, 21, 15, n % 3 ? '#39425f' : '#434c6a', STONE, 0.95, 1.1); }
      if (T > 0.56) box(142, 146, 66, 8, '#8a6c38', GOLD, 1, 1.2);
      const top = 228 - Math.floor(T * rows) * 16, u = (now * 0.12) % 1, bx = lerp(372, 312, u), by = lerp(262, 238, u); quad([[296, 246], [296, 236], [388, 264], [388, 272]], '#4a3a30', WOOD, 1, 1.2); box(bx - 10, by - 13, 20, 14, '#4a5170', STONE, 1, 1.2); for (let n = 0; n < 3; n++) folk(bx + 16 + n * 9, by + n * 3, 1, 4); for (let n = 0; n < 4; n++) folk(96 + n * 52 + Math.sin(now + n) * 5, top - 6, 1, 4);
      for (let n = 0; n < N; n++) { const x = 58 + (n % 23) * 10, y = 246 + Math.floor(n / 23) * 14; seg(x, y, x + RND[n][1] * 1.6, y + 9, GOLD, 1, 1.7); }
    },
    body({ s, now }) {
      // 石头的殿淡下去，站在那里的是他自己
      const k = ramp(s, 0.6, 5.6); day(0.45); far(160, 0.8); ground(166, '#262a44'); haze(200, 150, 260 * k + 60, 170 * k + 40, 1.2 * k); fade(1 - k * 0.86, () => temple(200, 218, 1.12, now, { door: 1, glow: 0.5 })); glow(200, 150, 0.62 * k, now, 150); jesus(200, lerp(190, 150, k), now, lerp(6, 14, k), 1, 3); for (const [x, y] of [[70, 246], [104, 256], [298, 256], [334, 246]]) one(x, y, LAMP, 5.4, 1, now);
    },
    risen({ s, now }) {
      // 凿在石头里的坟，封口的石头滚到一边，里面是空的、亮的；门徒这才想起他说过的话
      const k = ramp(s, 0.4, 3.6), w = ramp(s, 3.6, 6.8); sky(1 - 0.5 * k); K.dawn(0.6 * k); shape([[L, 220], [L, 96], [-80, 60, 40, 78], [120, 50, 210, 66], [300, 80, 340, 130], [380, 190, 430, 206], [R, 210], [R, 700], [L, 700]]); g.closePath(); fill('#2f3656'); ink(STONE, 0.9, 1.4); for (let n = 0; n < 9; n++) { shape([[-60 + n * 40, 92 + (n % 3) * 9], [-50 + n * 40, 120, -64 + n * 41, 150 + (n % 2) * 18]]); ink(STONE, 0.3, 1); } g.fillStyle = '#262a44'; g.fillRect(L, 214, R - L, 500); seg(L, 214, R, 214, STONE, 0.6, 1.1);
      const q = g.createLinearGradient(0, 130, 0, 214); q.addColorStop(0, `rgba(150,120,96,${k})`); q.addColorStop(1, `rgba(255,232,176,${k})`); box(104, 138, 56, 76, '#05070f'); box(104, 138, 56, 76, q, STONE, 1, 2); haze(132, 190, 170 * k, 100 * k, 1.2 * k); box(108, 192, 48, 8, '#59607c', STONE, 0.9, 1); const x = lerp(132, 224, k); at(x, 178, k * 2, () => { ell(0, 0, 40, 40); fill('#4a5170'); ink(STONE, 1, 1.8); for (let n = 0; n < 12; n++) { const [a, c] = RND[n + 9], r = 8 + a * 26, t = c * TAU; seg(Math.cos(t) * r, Math.sin(t) * r, Math.cos(t + 0.3) * r, Math.sin(t + 0.3) * r, STONE, 0.4, 1); } }); jesus(lerp(132, 64, w), lerp(196, 236, w), now, 9.4, k, 3);
      scroll(330, 246, 78, 34, 1, 1, 3); for (const [a, c] of [[276, 236], [296, 268], [366, 218], [390, 248]]) { haze(a, c, 34 * w, 22 * w, w); one(a, c, LAMP, 5.2, 1, now); }
    },
    crowd({ s, now }) {
      const k = ramp(s, 0.4, 6.4); day(0.4); jerusalem(200, 150, 0.8, now, { lit: 1 }); ground(154, '#22284a'); haze(200, 210, 330 * k, 90 * k, 0.9 * k); jesus(200, 204, now, 9.6, 1, 3); for (let n = 0; n < 74; n++) { const [a, c, d] = RND[n + 40], x = -120 + a * 640, y = 176 + c * 90; if (Math.hypot(x - 200, (y - 204) * 1.3) < 30) continue; const r = Math.hypot(x - 200, y - 204), q = d < 0.62 ? ramp(s, 0.8 + r * 0.016, 2 + r * 0.016) : 0; folk(x, y, 1 - q, 3.2 + d * 1.4); light(x, y, 3.8 + d, '255,220,140', q); }
    },
    hearts({ s, now }) {
      // 他的光照下来，每个人心里的东西都看得见：有的是一点火苗，有的是一团黑烟，有的两样都有
      sky(0.7); ground(196, '#1a2040'); haze(200, 60, 340, 170, 0.9); jesus(200, 62, now, 11, 1, 3); [[50, 226, 1], [104, 248, 0], [156, 222, 2], [214, 250, 1], [264, 224, 0], [316, 248, 2], [368, 226, 1], [-10, 250, 0], [-64, 226, 1], [420, 250, 0], [474, 226, 2], [-120, 248, 2], [530, 248, 1]].forEach(([x, y, v], n) => { const q = ramp(s, 0.9 + (n % 7) * 0.5, 2.6 + (n % 7) * 0.5); if (v !== 1) for (let m = 0; m < 6; m++) { const u = (now * 0.1 + m / 6) % 1, z = v ? 0.7 : 1; haze(x + (v ? 10 : 0) + Math.sin(m * 2.1 + now * 0.5 + n) * 9 * u, y - 10 - u * 50 * z * q, (26 + 18 * u) * z, (19 + 10 * u) * z, 1.9 * q * (1 - u), m % 2 ? '134,34,50' : '16,6,16'); } if (v) J.fire(x - (v > 1 ? 9 : 0), y - 9, 8 * q + 0.1, (v > 1 ? 20 : 30) * q + 0.1, now + n, q); folk(x, y, 1, 6); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
