// 《哥林多后书》第 9 章的画面：礼物先预备好；撒得少收得少、撒得多收得多；种子越来越多；感谢满出来。
// 谁是哪种光照第 1 章；提多与两位弟兄的光、钱箱照第 8 章。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ASH, BRONZE, CLAY, FAIR, LEAF, PAUL, TIM, TITUS, kor } from './2corinthians-1.js';
import { crock } from './2corinthians-4.js';
import { BRO, BRO2 } from './2corinthians-8.js';

export const BEATS = [
  { at: '我常为你们向马其顿（希腊北部的省）人夸口', set: 'boast', dur: 9, p: {} },
  { at: '发现你们没有预备', set: 'bare', dur: 8.5, p: {} },
  { at: '预先备妥', set: 'tie', dur: 8.5, p: {} },
  { at: '也慷慨地收', set: 'sow', dur: 10, p: {} },
  { at: '上帝爱的是高高兴兴给的人', set: 'cheer', dur: 8.5, p: {} },
  { at: '样样充足', set: 'jars', dur: 8.5, p: {} },
  { at: '「他把财物散出去，给了穷人；他的义存到永远。」', set: 'steps', dur: 8.5, p: {} },
  { at: '加多你们的种子', set: 'grain', dur: 9, p: {} },
  { at: '使人对上帝生出感谢', set: 'bread', dur: 8.5, p: {} },
  { at: '借着许多人对上帝的感谢更加满溢', set: 'thanks', dur: 8, p: {} },
  { at: '切切地想念你们', set: 'across', dur: 9, p: {} },
  { at: '说不尽的恩赐', set: 'gift', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

/** 打散的 0 到 1（n 相邻也不排成斜线） */
const rnd = (n, k = 1) => { const v = Math.sin(n * 91.7 * k + 3.1) * 4375.85; return v - Math.floor(v); };

const sets = (K0) => {
  const K = kor(K0), { g, at, bale, ell, fill, hills, ink, light, path, seg, sky, dawn, water, wheat, haze, ground, scene, fade, poly, box, bowl, lamp, table, rays, flow, tileHouse, house, basket, sack, pile, purse, chest, coin, me, one, far, step, stream, wallRoom, town, block, door } = K;
  /** 一块翻过的田，从 y 往下 */
  const field = (y, f = '#33261f') => { g.fillStyle = f; g.fillRect(L, y, R - L, 420); seg(L, y, R, y, CLAY, 0.8, 1.4); for (let n = 1; n < 7; n++) seg(L, y + n * n * 2.6 + 6, R, y + n * n * 2.6 + 6, CLAY, 0.26, 1.2); };
  return {
    boast({ s, now }) {
      // 他在马其顿的院子里讲哥林多人；讲着讲着，听的人一个个亮起来，都去解自己的钱包
      const H = 208, k = cl((s - 0.8) / 6.4); scene(H, 0.9, 0.7); [[-60, 206], [40, 200], [360, 200], [470, 206], [-170, 206], [580, 206]].forEach(([x, y]) => tileHouse(x, y, 70, 50, 0.6)); haze(200, 200, 190, 0.7 * k); fade(0.9 * ramp(s, 0.6, 2.4), () => { haze(200, 96, 130, 0.6); at(200, 128, 0, () => { g.scale(0.62, 0.62); K.colony(0, 0, 1, 1); }); }); me(200, 206, 11, now); for (let n = 0; n < 4; n++) { const t = (now * 0.3 + n / 4) % 1; g.beginPath(); g.arc(200, 206, 18 + t * 120, 0.25, Math.PI - 0.25); ink('255,214,150', 0.7 * (1 - t), 1.6); } for (let n = 0; n < 10; n++) { const a = 0.12 + (n / 9) * 2.9, x = 200 + Math.cos(a) * 150, y = 218 + Math.sin(a) * 34, q = ramp(s, 1.6 + n * 0.45, 3 + n * 0.45); haze(x, y, 34, 0.6 * q); one(x, y - Math.abs(Math.sin(now * 3 + n)) * 4 * q, 6.8, q > 0.5 ? '255,238,200' : LAMP, 0.4 + 0.6 * q); if (q > 0) fade(q, () => purse(x + 13, y + 5, 0.46)); }
    },
    bare({ s, now }) {
      // 万一客人到了，箱子一打开，里面是空的；屋里的光都黯了
      const H = 230, w = ramp(s, 0, 2.6), o = ramp(s, 3, 4.4), d = ramp(s, 4.4, 6.4); wallRoom(H, { warm: 0.4 * (1 - d) }); lamp(320, 108, 1, now, 1 - 0.7 * d); box(294, 109, 54, 5, '#5a4030', CLAY, 1, 1.1); door(40, H + 4, 48, 106, { open: 1, glow: 0.35 * (1 - d) }); chest(214, H + 8, 130, 60, { open: o }); if (o > 0.4) { poly([[153, 177], [160, 150], [268, 150], [275, 177]], '#0a0709', CLAY, o, 1.2); poly([[158, 176], [166, 164], [262, 164], [270, 176]], '#2a1c16', CLAY, 0.6 * o, 1); for (const x of [192, 216, 240]) seg(x, 164, x + (x - 214) * 0.12, 176, CLAY, 0.4 * o, 1); g.beginPath(); for (const [a, b, c, e] of [[166, 166, 190, 178], [166, 178, 184, 164]]) { g.moveTo(a, b); g.lineTo(c, e); } ink(PALE, 0.6 * d, 0.9); at(222, 178, 0, () => coin(0, 0, 5)); } for (let n = 0; n < 5; n++) { const x = lerp(-60 - n * 22, 124 - n * 23, w); one(x, 246 + (n % 2) * 8 - step(now + n, w < 1), 6.8, '255,232,180', 1 - 0.55 * d); purse(x + 9, 256 + (n % 2) * 8, 0.32, 1 - 0.4 * d); } for (let n = 0; n < 4; n++) one(300 + n * 24 + 8 * d, 244 + (n % 2) * 9, 6.8, LAMP, 1 - 0.7 * d); me(lerp(-30, 148, w), 238 - step(now, w < 1), 9, now, 1 - 0.4 * d);
    },
    tie({ s, now }) {
      // 三位弟兄先到了，和大家一起把钱一袋袋扎好口，整整齐齐摆在门前，等着
      const H = 208; scene(H, 0.8, 0.6); town(H, 0.6); box(96, 92, 208, H - 90, '#1f2c52', PALE, 1, 1.7); box(88, 84, 224, 9, '#33467a', PALE, 1, 1.4); for (let r = 1; r < 6; r++) seg(96, 92 + r * 19, 304, 92 + r * 19, PALE, 0.2, 0.9); door(200, H + 2, 52, 92, { open: 1, glow: 0.9 }); const k = cl((s - 1) / 6); haze(200, 230, 170, 0.8 * k); for (let n = 0; n < 9; n++) { const q = ramp(s, 1 + n * 0.55, 2 + n * 0.55), X = 128 + n * 18, Y = 236; if (q > 0) { const y = Y - 34 * Math.sin(Math.PI * q); sack(lerp(200, X, q), y, 0.86, 1); if (q >= 1) { haze(X, Y - 12, 16, 0.6); } } } const w = ramp(s, 0, 1.4); [[-1, BRO, 8], [0, TITUS, 9.6], [1, BRO2, 8]].forEach(([e, c, r]) => one(lerp(-60, 200, w) + e * 26, 254 - step(now + e, w < 1), r, c)); [[56, 246], [84, 254], [316, 254], [344, 246], [372, 254], [28, 254]].forEach(([x, y], n) => one(x, y - Math.abs(Math.sin(now * 2.6 + n)) * 4, 6.6));
    },
    sow({ s, now }) {
      // 两块田：左边的人只捏出几粒，长出稀稀几根；右边的人大把大把撒，长成密密一片
      const H = 168, w = cl(s / 3.4), k = ramp(s, 3.8, 9); sky(1 - 0.7 * k); dawn(0.7 * k); hills(H, L, R, 1); field(H); haze(320, 180, 200, 0.7 * k); g.fillStyle = '#0d1226'; g.fillRect(196, H, 8, 300); seg(196, H, 196, 400, PALE, 0.8, 1.2); seg(204, H, 204, 400, PALE, 0.8, 1.2); const xa = lerp(10, 176, w), xb = lerp(222, 388, w); for (let n = 0; n < 5; n++) { const x = 24 + n * 36, y = H + 30 + (n % 2) * 32, p = cl((w - n / 5) * 5); if (k < 0.3 && p > 0) { ell(x, y, 2.4, 1.9); fill('rgba(255,232,170,1)'); } wheat(x, y, 40 * ramp(k, 0.1 + n * 0.1, 0.8), now, 1, '236,206,120'); } for (let n = 0; n < 3; n++) wheat(-60 - n * 110, H + 40, 40 * k, now, 1, '236,206,120'); for (let r = 0; r < 5; r++) for (let n = 0; n < 46; n++) { const x = 212 + n * 13 + rnd(n + r * 50) * 9, y = H + 14 + r * 19 + rnd(n + r * 31, 2) * 6, p = x < 400 ? cl((w - (x - 212) / 190) * 6) : w; if (p <= 0) continue; if (k < 0.25) { ell(x, y, 2, 1.6); fill('rgba(255,232,170,1)'); } wheat(x, y, (40 + r * 2) * ramp(k, 0.05 + rnd(n, 3) * 0.3, 0.75 + rnd(n, 3) * 0.25), now, 1, n % 3 ? '244,208,112' : '255,228,150'); } if (w < 1) { for (let n = 0; n < 14; n++) { const t = (now * 1.1 + n * 0.618) % 1; ell(xb + 8 + rnd(n) * 40 * t, 214 - Math.sin(Math.PI * t) * 30 + t * 24, 2.2, 1.8); fill('rgba(255,232,170,1)'); } } one(lerp(xa, 40, k), 226 - step(now, w < 1), 7.4, LAMP, 0.9 - 0.2 * k); one(lerp(xb, 250, k), 226 - step(now * 1.2, w < 1), 8, k > 0.5 ? '255,238,200' : LAMP);
    },
    cheer({ s, now }) {
      // 有人一路跳着来，把钱抛进盆里，盆里的光就跳起来迎他；旁边的人也跟着轻快起来
      const H = 222, k = cl((s - 0.8) / 6); scene(H, 0.6, 0.6); town(H, 0.6); K.stoa(200, H - 2, 300, 110, 9, 0.55); haze(200, 190, 80 + 130 * k, 0.95 * k); box(176, 216, 48, 30, '#2b3a68', PALE, 1, 1.5); bowl(200, 216, 42, '255,226,150', k); for (let n = 0; n < 16; n++) { const t = (now * 0.5 + n * 0.618) % 1, a = (rnd(n) - 0.5) * 1.6; ell(200 + a * 90 * t, 200 - Math.sin(Math.PI * t * 0.8) * 92 * k, 2.2, 2.2); fill(`rgba(255,232,160,${k * (1 - t)})`); } for (let n = 0; n < 8; n++) { const u = ramp(s, n * 0.6, 2 + n * 0.6), l = n % 2, x = lerp(l ? 460 : -60, 200 + (l ? 1 : -1) * (62 + Math.floor(n / 2) * 30), u), hop = Math.abs(Math.sin(now * 4.4 + n * 1.3)) * (u < 1 ? 16 : 10); one(x, 250 - hop, 7.4, u >= 1 ? '255,238,200' : LAMP); ell(x, 260, 7 - hop * 0.2, 1.8); fill('rgba(4,6,14,0.5)'); const t = cl((s - 2 - n * 0.6) / 0.9); if (t > 0 && t < 1) for (let m = 0; m < 3; m++) coin(lerp(x, 200 + (m - 1) * 10, t), lerp(236, 206, t) - Math.sin(Math.PI * t) * (60 + m * 10), 5); }
    },
    jars({ s, now }) {
      // 他的罐子一直往外倒，倒给一个又一个；上头一直有水添下来，罐子总是满的
      const H = 232, u = ramp(s, 0.4, 1.6); scene(H, 0.5, 0.6); haze(200, 90, 210, 0.8); poly([[L, 74], [170, 74], [190, 86], [230, 84], [250, 70], [R, 62], [R, -60], [L, -60]], '#1f2b52', PALE, 0.9, 1.5); for (const [a, b, c, d, e, f] of [[-60, 10, -20, 40, -30, 74], [60, 0, 88, 30, 76, 72], [150, 10, 172, 44, 190, 84], [270, 0, 250, 36, 250, 70], [340, 8, 318, 40, 330, 66], [470, 0, 440, 34, 452, 62]]) { path([[a, b], [c, d], [e, f]]); ink(PALE, 0.4, 1.2); } stream((t) => [206, lerp(84, 128, t)], 1, now, { w: 6, n: 4, c: '190,226,255', core: '255,255,255' }); crock(K, 206, 206, 82, 0, { cracks: 0 }); ell(206, 124, 16, 4.6); fill('rgba(200,232,255,0.98)'); box(170, 206, 72, 34, '#2b3a68', PALE, 1, 1.5); [[56, -1, 0], [112, -1, 1], [300, 1, 2], [356, 1, 3]].forEach(([x, e, n]) => { const q = ramp(s, 1 + n * 1.3, 2.2 + n * 1.3), f = ramp(s, 1.8 + n * 1.3, 3.4 + n * 1.3); stream((t) => [lerp(206 + e * 15, x, t), lerp(126, 214, t * t) - Math.sin(Math.PI * t) * (8 + (n % 2 ? 0 : 8))], q * u, now, { w: 3, n: 4, c: '190,226,255', core: '255,255,255' }); K.openJar(x, 250, 42, f, now, n); haze(x, 226, 44, 0.6 * f, '190,226,255'); one(x + e * 24, 252, 6.6, LAMP, 0.45 + 0.55 * f); }); me(206, 256, 9, now); if (s > 0) for (let n = 0; n < 6; n++) { const t = (now * 0.8 + n / 6) % 1; ell(206 + (n - 2.5) * 8 * t, 122 - Math.sin(Math.PI * t) * 12, 1.8, 2); fill(`rgba(230,246,255,${1 - t})`); }
    },
    steps({ s, now }) {
      // 夜里一条穷巷，他一家家走过，在每个门口悄悄放下一袋粮；他走远了，那一袋袋还亮着
      const H = 206; scene(H, 1, 0.3); K.moon(330, 48, 0.9); const X = [36, 114, 192, 270, 348]; [-210, -120, 440, 530, 620, ...X].forEach((x, n) => { const h = 66 + ((n * 7) % 5) * 7; box(x - 37, H - h, 74, h + 6, '#1f2c52', PALE, 1, 1.5); box(x - 40, H - h - 6, 80, 7, '#33467a', PALE, 1, 1.2); door(x - 8, H + 6, 24, 46, { open: 0 }); box(x + 14, H - h + 14, 12, 12, '#0c1226', PALE, 0.8, 1); }); const u = cl(s / 6.4) * 5.6, i = Math.min(5, Math.floor(u)), t = ease(cl((u - i) * 1.5)), px = i ? X[i - 1] : -40, x = lerp(px, i > 4 ? 460 : X[i], t) + 8; X.forEach((d, n) => { const on = n < i || (n === i && t >= 1) ? 1 : 0; if (on) { const q = ramp(s, 0.4 + (n + 1) * 1.14, 1.6 + (n + 1) * 1.14); haze(d - 8, 214, 50, 0.95 * q); sack(d - 8, 224, 0.8); } }); one(x, 244 - step(now, t < 1), 9, '255,238,200'); haze(x, 240, 50, 0.5); if (i < 5) sack(x + 18, 246, 0.6);
    },
    grain({ s, now }) {
      // 一粒种子落进土里，长成一棵穗；穗子又落下许多粒，长成一片田
      const H = 168, a = ramp(s, 0.2, 1.4), b = ramp(s, 1.6, 4), c = ramp(s, 4, 5.2), d = ramp(s, 5, 8.6); sky(1 - 0.8 * d); dawn(0.8 * d); haze(200, H, 260, 0.8 * d); light(330, lerp(200, 70, d), 18, GOLD, d); hills(H, L, R, 1); field(H); for (let n = 0; n < 420; n++) { const x = L + rnd(n, 1.3) * (R - L), y = H + 8 + rnd(n, 2.7) * 92, near = 1 - cl(Math.abs(x - 200) / 620), q = cl(d * 1.7 - (1 - near) * 0.7); if (q > 0) wheat(x, y, (30 + (y - H) * 0.2) * q, now, 1, n % 3 ? '244,208,112' : '255,228,150'); } if (d < 0.5) { ell(200, lerp(60, 236, a * a), 4, 3); fill('rgba(255,232,170,1)'); if (a < 1) haze(200, lerp(60, 236, a * a), 34, 0.8); } wheat(200, 238, 130 * b, now, 1, '255,222,130'); haze(200, 150, 90, 0.6 * b * (1 - d)); for (let n = 0; n < 16; n++) { const t = cl(c * 1.5 - n * 0.03); if (t > 0 && d < 0.4) { ell(200 + (n - 7.5) * 24 * t, lerp(124, 226 + (n % 3) * 12, t * t) - Math.sin(Math.PI * t) * 24, 2.8, 2.2); fill('rgba(255,232,170,1)'); } } one(80, 254, 7.4, d > 0.5 ? '255,238,200' : LAMP); one(108, 258, 6, LAMP);
    },
    bread({ s, now }) {
      // 耶路撒冷的屋里，桌上原本是空的；饼和钱一样样摆上来，围坐的人都亮了
      const H = 230, k = cl((s - 1) / 5.6); wallRoom(H, { warm: 0.12 + 0.5 * k }); const o = ramp(s, 0, 1.4); door(352, H + 4, 50, 108, { open: o, glow: o * 0.6 }); table(182, 186, 230, 50); lamp(186, 185, 1, now, 0.5 + 0.5 * k); haze(180, 170, 170, 0.9 * k); for (let n = 0; n < 6; n++) { const q = ramp(s, 1.2 + n * 0.7, 2.4 + n * 0.7), X = [92, 122, 152, 218, 246, 274][n]; if (q > 0) at(lerp(340, X, q), lerp(214, 180, q) - Math.sin(Math.PI * q) * 24, 0, () => K.loaf(0, 0, 1.05)); } one(352, 246, 9, TITUS, o); one(376, 252, 7.4, BRO, o); one(330, 254, 7.4, BRO2, o); [[60, 246], [94, 256], [130, 248], [166, 256], [202, 248], [238, 256], [274, 248]].forEach(([x, y], n) => one(x, y, 7, k > 0.8 ? '255,238,200' : LAMP, 0.3 + 0.7 * cl(k * 1.6 - n * 0.08)));
    },
    thanks({ s, now }) {
      // 许多屋顶上都站着人，感谢像一缕缕金光往上升，汇成一片，漫过了整个天
      const H = 210, k = ramp(s, 0.8, 6.6); scene(H, 1, 0.8); haze(200, -10, 90 + 300 * k, 0.95 * k); for (let r = 0; r < 2; r++) for (let n = 0; n < 11; n++) { const x = -300 + n * 98 + r * 46, y = H - 8 + r * 34, h = 40 + ((n * 3) % 4) * 6; box(x - 32, y - h, 64, h + 4, r ? '#26355f' : '#1c2849', PALE, 0.95, 1.4); box(x - 35, y - h - 5, 70, 6, '#33467a', PALE, 0.95, 1.1); box(x - 6, y - 22, 12, 24, `rgba(250,196,110,${0.35 + 0.5 * k})`, CLAY, 1, 1); const q = ramp(s, 0.4 + ((n * 5 + r * 3) % 7) * 0.5, 2.2 + ((n * 5 + r * 3) % 7) * 0.5); one(x - 14, y - h - 14, 5.8); one(x + 10, y - h - 14, 5.8); const P = []; for (let m = 0; m <= 16; m++) { const t = (m / 16) * q; P.push([lerp(x, 200 + (x - 200) * 0.6, t) + Math.sin(t * 7 + n + now * 0.8) * 7 * t, lerp(y - h - 22, -20, t)]); } if (q > 0.02) { path(P); ink(GOLD, 0.28, 6); path(P); ink('255,236,180', 0.75, 1.5); } }
    },
    across({ s, now }) {
      // 隔着海的两座城：钱箱的光从哥林多过去，想念和祈求的光又从那边一道道回来
      const k = ramp(s, 0.4, 3), b = ramp(s, 3.4, 7.2); sky(1); hills(150, L, 150, 0.8); hills(150, 270, R, 0.8); water(0, 7, 0.05, 172); poly([[L, 178], [130, 178], [150, 190], [120, 204], [L, 214]], '#1c2a4c', PALE, 0.9, 1.4); poly([[R, 178], [274, 178], [254, 190], [284, 204], [R, 214]], '#1c2a4c', PALE, 0.9, 1.4); at(66, 180, 0, () => { g.scale(0.56, 0.56); K.colony(0, 0, 1, 1); }); haze(66, 150, 60 + 60 * b, 0.4 + 0.5 * b); [[286, 180, 32, 26], [318, 176, 36, 34], [354, 178, 34, 28], [388, 176, 36, 34], [424, 178, 34, 26], [470, 178, 36, 30]].forEach(([x, y, w, h]) => house(x, y, w, h, 0.4 + 0.6 * k)); box(330, 104, 44, 40, '#33467a', PALE, 0.9, 1.4); box(324, 98, 56, 7, '#3f5288', PALE, 0.9, 1.2); haze(340, 150, 100, 0.8 * k); K.stream((t) => [lerp(110, 292, t), 186 + Math.sin(Math.PI * t) * 26], k, now, { w: 3, n: 4 }); for (let n = 0; n < 3; n++) K.stream((t) => [lerp(312 + n * 28, 40 + n * 16, t), 148 - Math.sin(Math.PI * t) * (34 + n * 22)], ramp(s, 3.4 + n * 0.4, 5.6 + n * 0.4), now + n * 0.3, { w: 1.8, n: 3, a: 0.85, c: '190,206,255', core: '236,242,255' }); [[30, 198], [58, 200], [88, 196], [-20, 200]].forEach(([x, y]) => one(x, y, 5.4, b > 0.6 ? '255,238,200' : LAMP)); [[296, 194], [322, 198], [350, 194], [378, 198]].forEach(([x, y]) => one(x, y, 5.4, '255,238,200', 0.4 + 0.6 * k));
    },
    gift({ s, now }) {
      // 山顶上几点小光抬头看；天边亮起来，光越来越大，大到整个天都装不下
      const k = ramp(s, 0.4, 7.4); sky(1 - k); dawn(k); haze(200, 200, 80 + 420 * k, 0.95); haze(200, 200, 40 + 220 * k, 0.9, '255,240,200'); for (let n = 0; n < 9; n++) { const x = -330 + n * 130 + Math.sin(now * 0.15 + n) * 14, y = 40 + (n % 3) * 34; for (let m = 0; m < 4; m++) haze(x + m * 34, y + (m % 2) * 7, 42, 0.42 * k, m % 2 ? '255,214,150' : '255,240,206'); } for (let n = 0; n < 60; n++) { const t = (now * 0.12 + n * 0.618) % 1; ell(L + rnd(n) * (R - L), lerp(200, -10, t), 1.8, 1.8); fill(`rgba(255,248,220,${0.9 * k * Math.sin(Math.PI * t)})`); } haze(200, 204, 30 + 150 * k, 1.1, '255,250,226'); light(200, 204, 14 + 26 * k, '255,240,196', 1); hills(204, L, R, 1); g.fillStyle = '#131d3a'; g.fillRect(L, 204, R - L, 300); poly([[L, 340], [L, 262], [-80, 250], [60, 238], [140, 220], [200, 214], [262, 220], [350, 240], [480, 252], [R, 264], [R, 340]], '#101830', PALE, 0.95, 1.6); [[200, 206, PAUL, 7], [180, 209, TIM, 5.6], [222, 208, TITUS, 6.4], [152, 212, LAMP, 5.4], [248, 212, LAMP, 5.4], [122, 218, LAMP, 5.4], [278, 217, LAMP, 5.4]].forEach(([x, y, c, r]) => one(x, y, r, c));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
