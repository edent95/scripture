// 《使徒行传》第 23 章故事版的画面：粉刷过的墙、公会分成两派、四十多人的咒誓、外甥报信、夜里出城。
// 光和布景照第 1、22 章；保罗的外甥 浅杏 KIN；撒都该人 灰紫 SADD，法利赛人 淡紫；咒誓要杀他的人 红；总督腓力斯 紫。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, HOLY, KING, PAUL, PHAR, RND, STONE, WOOD } from './acts-1.js';
import { romeProps } from './acts-22.js';

export const KIN = '255,214,160', SADD = '136,122,168';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('定睛看着这些人', 'face', 6.5),
  b('打他的嘴', 'blow', 6.5),
  b('粉刷过的墙', 'lime', 7.5),
  b('首领的坏话', 'written', 6.5),
  b('撒都该人说没有复活', 'beliefs', 8),
  b('争吵起来', 'split', 7),
  b('抢出来，带进军营', 'pull', 7.5),
  b('也必须照样在罗马作见证', 'night', 8),
  b('就不吃不喝。参与', 'fast', 7),
  b('不等他走近就杀掉他', 'hide', 7),
  b('保罗的外甥听说了', 'nephew', 7.5),
  b('囚犯保罗把我叫去', 'bring', 7),
  b('拉着年轻人的手', 'aside', 7),
  b('四十多人正埋伏着等他', 'lane', 7.5),
  b('不要告诉任何人', 'secret', 7),
  b('七十个骑兵', 'muster', 7.5),
  b('地中海边的港口城', 'port', 7),
  b('他又写了一封信', 'write', 7.5),
  b('没有什么该死或该囚禁的罪名', 'nocase', 7),
  b('连夜赶路', 'march', 8),
  b('自己回军营去了', 'part', 7.5),
  b('把信交给总督', 'deliver', 7),
  b('等告你的人也到了', 'wait', 7),
  b('看守在希律的王府里', 'praet', 7),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));

const sets = (K) => {
  const A = romeProps(K), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, water } = K;
  const { W, barrack, beams, bench, box, centurion, chained, cuff, curve, day, fade, far, fortress, ground, guard, hall, haze, house, jerusalem, lamp, loaf, mat, one, palace, paul, pike, prints, quad, road, scroll, seatStage, shape, spear, stand, sword, torch, tribune, wall } = A;
  const horse = (x, y, k, t, flip = 1) => at(x, y, 0, () => { g.scale(flip, 1); g.save(); g.beginPath(); g.rect(-90 * k, -76 * k, 190 * k, 100 * k); g.clip(); K.horse(0, 0, k, t, 1); g.restore(); });
  const kin = (x, y, now, r = 6) => one(x, y, KIN, r, 1, now);
  const paveHall = () => { g.fillStyle = '#161e3a'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 340, '#1d2747', 20); for (const x of [-250, -110, 510, 650]) { box(x - 11, -200, 22, 380, '#39425f', STONE, 0.9, 1.3); box(x - 17, 170, 34, 11, '#4a5170', STONE, 1, 1.2); } g.fillStyle = '#23294a'; g.fillRect(L * 2, 180, 2500, 500); seg(L, 180, R, 180, STONE, 0.8, 1.2); };
  /** 一段石座：几级，坐着的人是 c */
  const benches = (x0, x1, y0, c, now, dx = 0) => { for (let r = 0; r < 3; r++) { box(x0 + dx, y0 + r * 25, x1 - x0, 26, r % 2 ? '#38425f' : '#434d6e', STONE, 0.95, 1.2); const n = Math.floor((x1 - x0) / 25); for (let m = 0; m < n; m++) one(x0 + dx + 14 + m * 25 + (r % 2) * 7, y0 + r * 25 - 6, c, 5, 1, now); } };
  /** 岩墓：山石上一个洞口，一块圆石头。roll 1 = 滚开 */
  const tomb = (x, y, k, roll, glow) => at(x, y, 0, () => { g.scale(k, k); quad([[-96, 0], [-92, -38], [-78, -52], [-72, -88], [-40, -96], [-22, -84], [10, -108], [38, -98], [52, -76], [78, -70], [84, -34], [96, -22], [98, 0]], '#4a4350', STONE, 1, 1.5); path([[-72, -88], [-56, -58], [-60, -22]]); ink(STONE, 0.4, 1); path([[38, -98], [44, -66], [62, -44], [58, -18]]); ink(STONE, 0.4, 1); path([[-22, -84], [-16, -68]]); ink(STONE, 0.4, 1); for (const [a, c, d, e] of [[-60, -60, -44, -66], [30, -80, 50, -72], [56, -40, 70, -34], [-70, -24, -56, -28]]) seg(a, c, d, e, STONE, 0.5, 1); haze(0, -28, 90 * glow, 60 * glow, glow); box(-24, -56, 48, 56, '#060914', STONE, 1, 1.6); if (glow > 0.01) { g.fillStyle = `rgba(255,228,164,${0.9 * glow})`; g.fillRect(-23, -55, 46, 55); } box(-90, 0, 190, 6, '#4a5170', STONE, 0.9, 1); at(lerp(0, 62, roll), -27, roll * 2.2, () => { ell(0, 0, 32, 30); fill('#565f80'); ink(STONE, 1, 1.7); for (const [a, c, d, e] of [[-16, -10, -4, -14], [8, 6, 18, 2], [-10, 14, 0, 17], [12, -16, 18, -10]]) seg(a, c, d, e, STONE, 0.7, 1.1); }); });
  /** 一队夜行的人：沿 P，head 走到哪 */
  const troopOn = (P, head, now, { n = 22, gap = 0.028, z = 1, me = 0.3 } = {}) => { for (let m = n - 1; m >= 0; m--) { const q = head - m * gap; if (q < -0.1 || q > 1.1) continue; const [x, y] = P(q), up = Math.abs(Math.sin(now * 5 + m)) * 1.6; if (m % 5 === 1) { horse(x, y + 6 * z, 0.42 * z, now * 6 + m); one(x, y - 27 * z, FOE, 4.4 * z, 1, now); } else { const dy = (m % 3) * 5 * z; if (m % 5 === 3) torch(x + 5 * z, y - 2 * z + dy, 0.62 * z, now + m); else spear(x + 5 * z, y + 8 * z + dy, 38 * z, 0.05); one(x, y - up + dy, FOE, 4.5 * z, 1, now); } } const [x, y] = P(head - n * gap * me); horse(x, y + 10 * z, 0.56 * z, now * 6); haze(x, y - 36 * z, 36 * z, 26 * z, 0.9, PAUL); paul(x, y - 36 * z, now, 6.6 * z); };
  return {
    face({ s, now }) {
      // 从他背后看过去：一排排坐着的人，他的眼光从左看到右
      const a = lerp(-1.05, 1.05, ramp(s, 0.4, 5.6)); paveHall(); for (let r = 0; r < 3; r++) { const y = 96 + r * 32; box(-110 - r * 20, y, 620 + r * 40, 33, r % 2 ? '#38425f' : '#434d6e', STONE, 0.95, 1.3); for (let n = 0; n < 20; n++) { const x = -90 + n * 31 + (r % 2) * 14, q = cl(1 - Math.abs(x - (200 + a * 190)) / 70); haze(x, y - 8, 28, 22, 0.9 * q, '255,226,170'); one(x, y - 8, PHAR, r === 0 && n === 9 ? 8 : 5.6 + q * 1.4, 0.65 + 0.35 * q, now); } } haze(200, 246, 70, 40, 1, PAUL); for (let n = 0; n < 9; n++) { const t = (now * 0.4 + n / 9) % 1; ell(lerp(200, 200 + a * 190, t), lerp(236, 130, t), 1.8, 1.8); fill(`rgba(255,214,150,${Math.sin(Math.PI * t)})`); } paul(200, 246, now, 10);
    },
    blow({ s, now }) {
      // 高座上一声吩咐，旁边的人一巴掌：只有一道短弧，光往后一晃
      const k = ramp(s, 0.4, 2), h = ramp(s, 2.4, 2.9), back = h * (1 - ramp(s, 3.2, 5.4) * 0.5); paveHall(); box(14, 128, 96, 56, '#434d6e', STONE, 1, 1.5); box(6, 120, 112, 10, '#59607c', STONE, 1, 1.3); one(62, 104, PHAR, 11, 1, now); haze(62, 104, 60, 40, 0.8, PHAR); A.say(70, 108, 0.42, now, PHAR, k * (1 - ramp(s, 3.4, 4.4)), 150, 16, 0.25); one(lerp(214, 238, h), 206, FOE, 8, 1, now); paul(270 + back * 26, 222 + back * 5, now, 9);
      if (h > 0.02) for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(238, 212, 26 + n * 6, -0.55, -0.55 + 1.3 * h); ink('255,196,150', 0.95 - n * 0.28, 3 - n * 0.7); } for (let n = 0; n < 7; n++) { const q = ramp(s, 2.7, 4.6), t = -0.9 + n * 0.3; ell(278 + Math.cos(t) * 46 * q, 220 + Math.sin(t) * 40 * q, 2, 2); fill(`rgba(${PAUL},${q > 0 ? 1 - q : 0})`); } for (const [x, y] of [[330, 246], [360, 226], [180, 250], [150, 232]]) one(x, y, PHAR, 5, 0.8, now);
    },
    lime({ s, now }) {
      // 一道刷得雪白的墙；裂开，白灰一片片掉，里面是碎土坯
      const k = ramp(s, 1.4, 6); day(0.45); far(150, 0.7); ground(214, '#262b46'); box(60, 62, 280, 156, '#5a4232', WOOD, 1, 1.4); for (let r = 0; r < 11; r++) { const y = 62 + r * 14.2; seg(60, y, 340, y, '30,20,18', 0.8, 1.4); for (let n = 0; n < 10; n++) seg(60 + (r % 2) * 13 + n * 27, y, 60 + (r % 2) * 13 + n * 27, y + 14, '30,20,18', 0.7, 1.2); } 
      for (let r = 0; r < 6; r++) for (let c = 0; c < 10; c++) { const [a, d] = RND[r * 10 + c + 3], q0 = a * 0.5 + Math.abs(c - 4.6) * 0.035 + (5 - r) * 0.02, q = ramp(k, q0, q0 + 0.3), x = 60 + c * 28, y = 62 + r * 26, go = (c < 1 || c > 8 || (r > 4 && c % 3)) ? 0 : q; if (go > 0.98) { quad([[x + d * 20, 224 + a * 22], [x + 16 + d * 20, 221 + a * 22], [x + 21 + d * 18, 231 + a * 22], [x + 4 + d * 20, 233 + a * 22]], '#d9d6cc', '255,255,248', 0.9, 1); continue; } at(x + 14, y + 13 + go * go * (214 - y), go * (a - 0.5) * 3, () => { box(-14.5, -13.5, 29, 27, `rgb(${226 - r * 5},${224 - r * 5},${214 - r * 4})`); if (go > 0.01) { g.beginPath(); g.rect(-14, -13, 28, 26); ink('120,112,104', 0.6, 0.8); } }); }
      box(52, 52, 296, 11, '#c9c6bc', '255,255,248', 1, 1.4); const c = ramp(s, 0.2, 1.8), Z = [[206, 64], [196, 86], [212, 104], [190, 128], [204, 152], [186, 176], [196, 212]]; path(Z.slice(0, 1 + Math.ceil(c * 6))); ink('70,52,44', 1 - k, 2.4); haze(30, 244, 40, 30, 0.8, PAUL); paul(30, 244, now, 7.6);
    },
    written({ s, now }) {
      const k = ramp(s, 0.4, 4.4); paveHall(); haze(200, 116, 190, 100, 0.9 * k); scroll(200, 112, lerp(60, 250, k), 104, cl(k * 1.2 - 0.2), 1, 4); one(66, 226, PHAR, 9, 1, now); for (const [x, y] of [[96, 240], [36, 240], [60, 252]]) one(x, y, PHAR, 5, 1, now); const y = lerp(214, 240, ramp(s, 3, 5.6)); haze(270, y, 60, 36, 0.8, PAUL); paul(270, y, now, 9);
    },
    beliefs({ s, now }) {
      // 左边：石头封住的坟，什么也没有。右边：石头滚开，有光，有天使
      const k = ramp(s, 1.2, 5.4); sky(1); far(160, 0.6); ground(172, '#171f3b'); tomb(92, 192, 0.98, 0, 0); tomb(296, 192, 0.98, k, k); A.angel(366, 66, now, k, 0.62); g.fillStyle = 'rgba(5,8,20,0.35)'; g.fillRect(L * 2, -500, -L * 2 + 196, 1300); seg(196, 60, 196, 330, STONE, 0.35, 1); for (const [x, y] of [[40, 230], [68, 244], [96, 232], [124, 246], [152, 234], [20, 250]]) one(x, y, SADD, 5.6, 1, now); for (const [x, y] of [[236, 236], [262, 248], [290, 236], [318, 250], [346, 236], [374, 248]]) one(x, y, PHAR, 5.8, 1, now); if (k > 0.05) one(296, 172 - k * 6, HOLY, 6, k, now);
    },
    split({ s, now }) {
      // 座位从当中裂成两半，两边往两头退，吵嚷的红光在中间
      const k = ramp(s, 0.4, 4), d = k * 40; paveHall(); benches(-420, 196, 104, SADD, now, -d); benches(204, 820, 104, PHAR, now, d); haze(200, 150, 120 * k, 100 * k, k, FOE); for (let n = 0; n < 26; n++) { const [a, c] = RND[n + 15], e = n % 2 ? 1 : -1, t = (now * 0.6 + a) % 1, y = 110 + c * 80, x = 200 + e * lerp(d + 10, -d * 0.4, t); seg(x, y, x + e * 9, y + (a - 0.5) * 6, e > 0 ? PHAR : FOE, k * Math.sin(Math.PI * t), 2.2); } for (const [x, y, q] of [[232, 212, 0], [262, 224, 0.2], [292, 212, 0.4]]) { const t = ramp(s, 2.6 + q, 4 + q); one(x + d * 0.5, lerp(y - 22, y, t), PHAR, lerp(5, 7.4, t), t, now); } paul(200, 240, now, 9);
    },
    pull({ s, now }) {
      // 兵从石阶上下来，插进人群，把他围住带上去
      const t = ramp(s, 0.2, 2.8), u = ramp(s, 3, 7); fortress(now, { open: 0.85 }); const heat = 1 - u * 0.4; for (const [x, y] of [[60, 246], [84, 258], [108, 244], [128, 260], [146, 246], [262, 246], [284, 260], [306, 244], [330, 258], [352, 246], [172, 264], [236, 264], [40, 262], [376, 262], [-40, 250], [450, 252], [-120, 258], [520, 246]]) { haze(x, y, 20, 14, 0.5 * heat, FOE); light(x + (x < 200 ? 1 : -1) * 26 * (1 - t) * (x > 0 && x < 400 ? 1 : 0) + Math.sin(now * 7 + x) * 2 * heat, y, 5, x % 4 ? PHAR : SADD, 1); }
      paul(200, lerp(240, 162, u), now, lerp(8.4, 7, u)); [[160, 0, 0], [238, 0, 1], [178, -14, 0], [222, -14, 0]].forEach(([x, dy, sh], n) => { const q = lerp(lerp(200 + (x - 200) * 0.7, x, t), 200 + (x - 200) * 0.75, u), y = lerp(158, 258 - (n % 2) * 4, t) - u * 72 + dy; sh ? guard(q, y, now, 0.74) : pike(q, y, now, 0.76, x < 200 ? -1 : 1); });
    },
    night({ s, now, half }) {
      // 夜里的军营：主的光站在他旁边；海那边，罗马的灯亮起来
      const k = ramp(s, 0.2, 2.6), t = ramp(s, 3, 7.4); W.cell(216, { half, slit: null }); box(150, 44, 214, 96, '#070d20', STONE, 1, 2.4); g.save(); g.beginPath(); g.rect(151, 45, 212, 94); g.clip(); sky(1); hills(92, L, R, 0.6); water(0, 5, 0.03, 104); haze(330, 86, 80, 44, t); W.colony(326, 100, 0.3, t); jerusalem(172, 134, 0.2, now); g.restore(); { const P = curve([186, 126], [220, 132], [270, 116], [314, 100]); for (let q = 0; q < t; q += 0.05) { const [x, y] = P(q); ell(x, y, 2, 1.4); fill('rgba(255,226,158,0.95)'); } } box(142, 138, 230, 8, '#59607c', STONE, 1, 1.2); W.wallRing(24, 130); mat(138, 246, 74); chained(136, 224, now, 24, 142, { r: 8.4, sag: 18 }); haze(196, 208, 150 * k, 110 * k, k); beams(196, 208, k, 17, 46, 24); light(196, 208, 11 * k + 0.1, GOLD, k);
    },
    fast({ s, now }) {
      // 一屋子人围着矮桌：饼推开，罐子倒扣过来，谁也不碰
      const k = ramp(s, 0.6, 4.4); A.room(now, { FY: 182, door: 356, open: 0.15 }); lamp(200, 92, now, 1, 1.2); box(178, 98, 46, 5, '#5a4430', WOOD, 1, 1.1); haze(200, 214, 190, 70, 0.35, FOE); ell(200, 220, 92, 24); fill('#7c5c3e'); ink(WOOD, 1, 1.8); ell(200, 217, 84, 20); ink(WOOD, 0.5, 1);
      for (const [x, y, dx] of [[172, 222, -40], [196, 228, -6], [222, 224, 38]]) loaf(x + dx * k * 0.6, y + 6 * k, 10); for (const [x, y, n] of [[150, 214, 0], [186, 208, 1], [232, 210, 2], [256, 218, 3]]) { const q = ramp(s, 0.8 + n * 0.5, 2 + n * 0.5); at(x, y - 9, q * 1.75, () => jar(0, 10, 23, 1)); }
      for (let n = 0; n < 42; n++) { const t = (n / 42) * TAU, r = 1 + (n % 3) * 0.2; one(200 + Math.cos(t) * 118 * r, Math.max(189 + (n % 3) * 4, Math.min(264 - (n % 3) * 3, 224 + Math.sin(t) * 34 * r)), FOE, 4.7, 1, now); }
    },
    hide({ s, now }) {
      // 一卷请求的信递过去；叠好的外衣一挪开，底下全是刀
      const k = ramp(s, 0.4, 3), o = ramp(s, 2.6, 5); g.fillStyle = '#171e38'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 340, '#222b4a', 20); A.tableTop(180); lamp(48, 170, now, 1, 1.5); for (const x of [260, 300, 340]) one(x, 150, PHAR, 8, 1, now); W.letter(lerp(230, 330, k), lerp(212, 200, k), 62, -0.08, 1.3); haze(lerp(230, 330, k), 200, 60, 30, 0.6, PHAR);
      haze(170, 232, 130 * o, 50 * o, o, FOE); for (let n = 0; n < 6; n++) sword(116 + n * 21, 252 - (n % 2) * 8, -1.25 + n * 0.1, 0.95); { const x = lerp(170, 10, o), w = lerp(88, 60, o), y = 258; quad([[x - w, y], [x - w + 14, y - 52], [x + w + 8, y - 54], [x + w - 4, y + 2]], '#6e4a3a', '240,204,160', 1, 1.6); for (const q of [0.12, 0.2, 0.8, 0.88]) seg(lerp(x - w, x + w - 4, q), y, lerp(x - w + 14, x + w + 8, q), y - 53, '240,204,160', 0.8, 2); for (const q of [0.36, 0.54, 0.68]) { g.beginPath(); g.moveTo(lerp(x - w, x + w, q), y - 3); g.quadraticCurveTo(lerp(x - w, x + w, q) + 12, y - 26, lerp(x - w, x + w, q) + 4, y - 48); ink('30,20,18', 0.5, 2); } } one(172, 150, FOE, 8, 1, now); one(134, 146, FOE, 8, 1, now); one(96, 150, FOE, 8, 1, now);
    },
    nephew({ s, now }) {
      // 他从街上跑来，进了营房，到舅舅跟前
      const t = ramp(s, 0.2, 5.6); sky(1); far(150, 0.6); for (const [x, k] of [[-300, 1], [-180, 1.1], [-60, 1], [40, 1]]) house(x, 200, k, now, { stair: 0, lit: 0.5 }); ground(200, '#1c2442'); box(170, 66, 680, 150, '#2b3458', STONE, 1, 2); for (let e = 170; e < R; e += 18) box(e, 57, 10, 10, '#2b3458', STONE, 0.95, 1); box(242, 96, 190, 118, '#141b34', STONE, 1, 1.6); W.door(204, 216, 36, 84, { open: 0.9, glow: 0.7 }); lamp(300, 126, now, 1, 1); box(282, 131, 40, 5, '#5a4430', WOOD, 1, 1); W.wallRing(394, 138); chained(346, 222, now, 390, 150, { r: 8.6, sag: 8, side: 1 }); guard(166, 240, now, 0.8);
      for (const [x, y] of [[34, 226], [14, 238], [56, 238]]) one(x, y, FOE, 4.8, 0.9, now); const P = curve([66, 250], [140, 276], [210, 262], [310, 236]); prints(P, t, KIN, 1.3, 0.05); const [x, y] = P(t); haze(x, y - 8, 40, 28, 0.8, KIN); kin(x, y - 8, now, 7); A.say(314, 226, -0.1, now, KIN, ramp(s, 5.2, 6.2), 22, 9, 0.5);
    },
    bring({ s, now }) {
      // 百夫长在前面走，年轻人跟着；走廊里一盏盏灯过去，到千夫长门口
      const t = ramp(s, 0.2, 6); g.fillStyle = '#171e38'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 356, '#242d4c', 20); for (const x of [-300, -160, -20, 100, 220, 480, 620, 760]) W.arch(x, 196, 78, 130, { inside: 'rgba(20,28,54,1)' }); for (const x of [-90, 40, 160, 280, 550, 690]) { box(x - 5, 100, 10, 5, '#4a5170', STONE, 1, 1); torch(x, 96, 0.8, now); } g.fillStyle = '#2a2c44'; g.fillRect(L * 2, 196, 2500, 500); seg(L, 196, R, 196, STONE, 0.9, 1.4); W.door(350, 196, 60, 112, { open: 0.85, glow: 0.9 }); tribune(366, 208, now, 8.4); const x = lerp(30, 296, t); prints((q) => [lerp(0, 330, q), 246], x / 330, KIN, 1.2, 0.04); centurion(x + 6, 228, now, 7.6); kin(x - 32, 234, now, 7);
    },
    aside({ s, now }) {
      // 拉到一旁的小屋：门关上，一盏灯，两点光挨着
      const k = ramp(s, 0.4, 3.6); barrack(now, { torch: 0 }); box(96, 60, 210, 138, '#1a2140', STONE, 1, 2); bench(256, 190, 66, 12); lamp(252, 180, now, 1, 1.2); W.door(66, 198, 48, 104, { open: 1 - k, glow: 0.5 * (1 - k) }); const x = lerp(76, 176, k); haze(180, 220, 100, 50, 0.7); tribune(x + 32, 226, now, 9); kin(x, 230, now, 7.4); for (let n = 0; n < 5; n++) { ell(x + 8 + n * 3.4, 230 - n * 0.8, 1.3, 1.3); fill(`rgba(${KIN},0.9)`); } centurion(26, 236, now, 6.4, 0.9);
    },
    lane({ s, now }) {
      // 他说的那条巷子：从营房通到公会，两边墙后面全是等着的红光和刀
      const k = ramp(s, 0.4, 5); sky(1); quad([[150, 70], [250, 70], [330, 330], [70, 330]], '#343a58', STONE, 0.9, 1.4); for (let n = 1; n < 8; n++) { const q = (n / 8) ** 1.5; seg(lerp(150, 70, q), lerp(70, 330, q), lerp(250, 330, q), lerp(70, 330, q), STONE, 0.22, 1); } box(140, 12, 120, 62, '#313b60', STONE, 1, 1.8); W.door(200, 74, 32, 46, { open: 0.8, glow: 0.7 });
      for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { const q0 = (n / 4) ** 1.25, q1 = ((n + 0.86) / 4) ** 1.25, xa = 200 + e * lerp(50, 130, q0), ya = lerp(70, 330, q0), xb = 200 + e * lerp(50, 130, q1), yb = lerp(70, 330, q1), h = lerp(40, 90, q1); quad([[xa, ya], [xb, yb], [xb, yb - h], [xa, ya - h * 0.7]], '#29345a', STONE, 0.95, 1.4); quad([[xa, ya - h * 0.7], [xb, yb - h], [e * 900 + 200, yb - h], [e * 900 + 200, ya - h * 0.7]], '#1f294a', STONE, 0.7, 1); }
      for (let n = 0; n < 42; n++) { const e = n % 2 ? 1 : -1, r = Math.floor(n / 2), q = ramp(k, r / 26, r / 26 + 0.2), y = 60 + (r % 7) * 30 + (r % 3) * 6, x = 200 + e * (66 + (r % 7) * 10 + Math.floor(r / 7) * 34 + (r % 2) * 8); if (q <= 0) continue; haze(x, y, 20, 16, 0.7 * q, FOE); one(x, y, FOE, 4.8, q, now); if (n % 4 < 2) sword(x + e * -7, y + 6, e > 0 ? Math.PI + 0.5 : -0.5, 0.4, q); } paul(200, lerp(96, 124, ramp(s, 0, 6)), now, 7);
    },
    secret({ s, now }) {
      // 门在他身后关上；他一个人从侧巷走回去，脚印后面暗下来
      const t = ramp(s, 0.4, 6.4), c = 1 - ramp(s, 1, 3); sky(1); moon(318, 44, 0.9); far(150, 0.6); box(L, 74, 520, 142, '#2b3458', STONE, 1, 2); for (let e = L; e < 96; e += 18) box(e, 65, 10, 10, '#2b3458', STONE, 0.95, 1); for (const [x, k] of [[190, 1], [312, 1.1], [440, 1], [560, 1.1], [690, 1]]) house(x, 210, k, now, { stair: 0, lit: 0.12 }); g.fillStyle = '#1a213d'; g.fillRect(L * 2, 210, 2500, 500); seg(L, 210, R, 210, STONE, 0.8, 1.2); W.door(52, 212, 48, 100, { open: 0.8 * c, glow: 0.8 * c }); fade(c, () => tribune(66, 206, now, 7)); const P = curve([70, 230], [140, 262], [230, 238], [354, 246]); for (let q = Math.max(0, t - 0.28); q < t - 0.02; q += 0.045) { const [x, y] = P(q); ell(x, y + 8, 2.6, 1.5); fill(`rgba(${KIN},${cl(1 - (t - q) * 3.4)})`); } const [x, y] = P(t); haze(x, y - 4, 30, 22, 0.6, KIN); kin(x, y - 4, now, 6.6);
    },
    muster({ s, now }) {
      // 院子里一队队站好：长矛、马、火把；当中一匹空着的马等着他
      const k = ramp(s, 0.2, 5); sky(1); wall(L, 30, 1240, 130, '#27315a', 18); for (const x of [-200, 80, 320, 600]) wall(x - 26, 0, 52, 160, '#323d62', 16); g.fillStyle = '#222845'; g.fillRect(L * 2, 160, 2500, 500); seg(L, 160, R, 160, STONE, 0.8, 1.2); for (let r = 0; r < 3; r++) for (let n = 0; n < 34; n++) { const x = -400 + n * 36 + (r % 2) * 14, q0 = Math.abs(x - 200) / 900 + r * 0.12, q = ramp(k, q0, q0 + 0.3), y = 184 + r * 15; if (q <= 0) continue; spear(x + 5, y + 10, 46, 0.03, q); one(x, y - (1 - q) * 16, FOE, 4.4, q, now); if (n % 5 === 2 && r === 1) torch(x + 14, y - 4, 0.6 * q + 0.01, now + n); }
      for (let n = 0; n < 9; n++) { const x = -330 + n * 96, q = ramp(s, 1 + (n % 4) * 0.4, 2.6 + (n % 4) * 0.4); if (Math.abs(x - 200) < 60 || q <= 0) continue; fade(q, () => { horse(x + 24 * (1 - q), 264, 0.66, now * 1.2 + n); one(x - 2, 214, FOE, 5, 1, now); }); } haze(200, 240, 90, 44, 0.9, PAUL); horse(200, 268, 0.86, now * 1.1); paul(lerp(142, 198, ramp(s, 3.6, 5.4)), lerp(262, 206, ramp(s, 3.6, 5.6)), now, 8);
    },
    port({ s, now }) {
      // 该撒利亚：海边的港，防波堤伸进海里，船一条条进来，灯亮起来
      const k = ramp(s, 0.2, 5); sky(1); moon(60, 40, 0.8); hills(118, 100, R + 200, 0.6); water(0, 8, 0.04, 124); quad([[R * 2, 150], [300, 150], [240, 172], [270, 330], [R * 2, 330]], '#26304e', STONE, 0.9, 1.4); g.beginPath(); g.moveTo(262, 184); g.bezierCurveTo(180, 172, 96, 176, 74, 202); ink('84,94,124', 1, 11); g.beginPath(); g.moveTo(262, 180); g.bezierCurveTo(180, 168, 96, 172, 74, 198); ink(STONE, 0.9, 1.3); box(62, 160, 22, 40, '#434d6e', STONE, 1, 1.5); box(58, 153, 30, 8, '#59607c', STONE, 1, 1.2); haze(73, 142, 60 * k, 44 * k, k); torch(73, 158, 0.8 * k + 0.01, now); W.temple(330, 160, 74, 60, 1); for (const [x, y, w, h] of [[280, 176, 44, 28], [390, 172, 50, 32], [300, 214, 56, 36], [368, 218, 60, 40], [446, 200, 60, 40], [520, 180, 56, 36], [600, 214, 64, 42], [700, 190, 60, 40]]) W.tileHouse(x, y, w, h, k); W.voyage(lerp(-40, 150, k), 224, 0.7, now, 1 - 0.6 * k); W.voyage(212, 196, 0.36, now, 0.1);
    },
    write({ s, now }) {
      const k = cl((s - 0.8) / 6); barrack(now, { torch: 0 }); A.tableTop(196); lamp(66, 184, now, 1, 1.6); haze(200, 220, 180, 60, 0.6); W.papyrus(196, 222, 200, 78, { open: 1, write: k * 0.86, cols: 3, pen: 0 }); { const d = k * 0.86 * 21, c = Math.floor(d / 7), r = Math.floor(d) % 7, X = 112 + c * 58.7 + (d % 1) * 46, Y = 196 + r * 8; seg(X + 2, Y - 2, X + 26, Y - 46, '240,196,140', 1, 3); haze(X + 28, Y - 52, 30, 26, 0.7, FOE); light(X + 28, Y - 52, 7, FOE, 1); } W.inkpot(322, 236, 1.2); sword(338, 252, -0.5, 1.1);
    },
    nocase({ s, now }) {
      // 信卷好捆上；旁边一副打开的铁箍，什么罪名也没有
      const k = ramp(s, 0.3, 3), o = ramp(s, 3, 5); barrack(now, { torch: 0 }); A.tableTop(178); lamp(56, 168, now, 1, 1.5); W.papyrus(150, 216, 170, 74, { open: 1 - 0.94 * k, write: 0.9, cols: 3, a: 1 - ramp(k, 0.9, 1) }); fade(ramp(k, 0.86, 1), () => W.letter(150, 214, 92, -0.1, 1.55)); haze(300, 222, 90 * o + 1, 44 * o + 1, o); W.chain(420, 196, 330, 232, 10, { w: 1.7 }); cuff(306, 234, 2.2, o); tribune(222, 156, now, 9);
    },
    march({ s, now }) {
      // 夜里一长队人，火把和马，从山上的城一路下到平地
      const t = 0.42 + 0.62 * ramp(s, 0, 7.4); sky(1); moon(330, 38, 0.95); far(140, 0.9); shape([[L, 132], [-40, 120, 60, 128], [150, 150, 230, 190], [320, 214, R, 214], [R, 500], [L, 500]]); g.closePath(); fill('#19223f'); ink(PALE, 0.6, 1.1); jerusalem(20, 134, 0.34, now, { lit: 0.7 }); const P = (q) => [lerp(20, 470, q), 134 + 104 * (1 - (1 - cl(q)) ** 2) + Math.sin(q * 9) * 5]; road(P, 10, 40, 1); for (const [x, y, k] of [[110, 238, 1], [40, 206, 0.8], [330, 190, 0.6], [386, 194, 0.7]]) A.olive(x, y, k, now); troopOn(P, t, now, { n: 26, gap: 0.03, z: 0.92, me: 0.36 });
    },
    part({ s, now }) {
      // 天亮了：骑兵带着他往海边去，步兵掉头回山上
      const t = ramp(s, 0.6, 7); day(0.85); far(130, 0.9); ground(140, '#2b2f49'); W.tileHouse(180, 168, 46, 30, 0.4); W.tileHouse(226, 172, 50, 32, 0.4); W.tileHouse(136, 172, 46, 30, 0.4); road((q) => [lerp(-120, 520, q), 214 + Math.sin(q * 6) * 5], 34, 34, 1); W.milestone(200, 206, 34);
      for (let n = 0; n < 9; n++) { const x = lerp(170 - n * 6, 80 - n * 26, t), y = 232 + (n % 3) * 9; spear(x + 5, y + 9, 38, 0.05); one(x, y - Math.abs(Math.sin(now * 5 + n)) * 1.6, FOE, 5, 1, now); } for (let n = 0; n < 4; n++) { const x = lerp(196 + n * 12, 236 + n * 44, t), me = n === 1, y = 188 + (n % 2) * 26; horse(x, 224 + (n % 2) * 26, 0.5, now * 6 + n * 2); if (me) { haze(x, y, 34, 24, 0.9, PAUL); paul(x, y, now, 7); } else one(x, y, FOE, 5.4, 1, now); }
    },
    deliver({ s, now }) {
      const k = ramp(s, 0.4, 4); hall(now, { cloth: 1 }); seatStage(284, 228, 1.05); one(250, 168, KING, 9.4, 1, now); haze(250, 168, 60, 44, 0.8, KING); stand(366, 236, 96, now); const x = lerp(60, 172, k); guard(x, 252, now, 0.95); const q = ramp(s, 3, 5.4), lx = lerp(x + 24, 226, q), ly = lerp(224, 184, q); haze(lx, ly, 40, 24, 0.7); W.letter(lx, ly, 40, -0.3, 1.1); paul(lerp(16, 108, k), 246, now, 8.4);
    },
    wait({ s, now }) {
      // 这边站着他；对面给原告坐的长凳还空着，门开着，没有人进来
      const k = ramp(s, 0.4, 3.6), o = ramp(s, 2, 5); hall(now, { cloth: 1 }); seatStage(200, 206, 1); one(162, 150, KING, 9.6, 1, now); haze(82, 236, 60, 40, 0.8, PAUL); paul(82, lerp(258, 234, k), now, 9); W.door(330, 190, 46, 100, { open: 0.8 * o, glow: 0.6 * o }); quad([[307, 192], [353, 192], [380, 262], [270, 262]], `rgba(255,214,140,${0.18 * o})`); bench(318, 226, 110, 18); bench(330, 246, 120, 18);
    },
    praet({ s, now }) {
      // 希律在海边盖的王府；门在他身后关上，窗里一点橙光
      const k = ramp(s, 0.6, 3.4); sky(1); moon(48, 40, 0.9); water(0, 8, 0.05, 150); quad([[70, 330], [96, 214], [R * 2, 214], [R * 2, 330]], '#39425f', STONE, 1, 1.4); for (let n = 1; n < 6; n++) seg(92 - n * 4, 214 + n * 13, R, 214 + n * 13, STONE, 0.22, 0.9); palace(250, 214, 1.12, '#343f66'); box(214, 118, 72, 96, '#1b2341', STONE, 1, 1); W.door(250, 214, 50, 86, { open: 1 - k, glow: 0.7 * (1 - k) }); haze(330, 154, 40 * k + 1, 34 * k + 1, k, PAUL); box(319, 134, 22, 26, '#0a1022', STONE, 1, 1.4); paul(330, 148, now, 6 * k + 0.1, k); for (const e of [325, 335]) seg(e, 134, e, 160, '196,206,230', 1, 1.6); pike(200, 240, now, 0.9, -1); guard(304, 240, now, 0.9); if (k < 0.98) paul(250, lerp(244, 206, k), now, 7, 1 - k);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
