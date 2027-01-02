// 《中庸》第 10 章的画面：子路问强。南方人的强是不报复，北方人的强是不怕死，君子的强是站得住、不改变。
// 孔子、君子 = 金光；子路 = 稍大的蓝白光，身边一把青铜剑；好勇的人 = 橙光；蛮横的人 = 红光；别人 = 蓝白光。道 = 金线。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, ORA, RED, RND, mod } from './doctrine-of-the-mean-2.js';
import { more } from './doctrine-of-the-mean-8.js';

export const BEATS = [
  { at: '子路问老师，什么是强', set: 'ask', dur: 6.5, p: {} },
  { at: '你问的是南方人的强呢', set: 'three', dur: 8, p: {} },
  { at: '用宽厚温和去教导人', set: 'south', dur: 8, p: {} },
  { at: '把兵器和铠甲当床席', set: 'bed', dur: 7.5, p: {} },
  { at: '战死了也不后悔', set: 'charge', dur: 7.5, p: {} },
  { at: '和人相处随和', set: 'river', dur: 8, p: {} },
  { at: '不偏向任何一边', set: 'lean', dur: 8, p: {} },
  { at: '他出来做了官', set: 'rise', dur: 8, p: {} },
  { at: '到死也不改变', set: 'dark', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, light, path, ring, seg, sky } = K;
  const { armor, bowl, cart, dim, ge, glow, ground, hall, hut, land, line, mat, millet, one, petty, plate, pupil, sage, stone, sword, tree, village } = more(K);
  const fire = (x, y, k, now) => { glow(x, y - 10 * k, 90 * k, 70 * k, ORA, 0.55); for (const [a, b] of [[-14, 3], [14, 3], [-9, -2], [10, -2]]) seg(x + a * k, y + b * k * 0.4, x - a * 0.5 * k, y - 5 * k, '196,150,100', 0.95, 3 * k); for (const [dx, h, w, c] of [[0, 30, 9, '236,120,60'], [-7, 19, 6, '236,120,60'], [7, 21, 6, '236,120,60'], [0, 19, 5, '255,214,130']]) { const q = h * k * (0.9 + 0.13 * Math.sin(now * 8 + dx)), X = x + dx * k, t = Math.sin(now * 5 + dx) * 2.4 * k; g.beginPath(); g.moveTo(X - w * k, y - 3); g.quadraticCurveTo(X - w * k, y - q * 0.55, X + t, y - q); g.quadraticCurveTo(X + w * k, y - q * 0.5, X + w * k, y - 3); g.closePath(); fill(`rgba(${c},0.92)`); } };
  /** 好勇的人：橙光 */
  const bold = (x, y, r, now, a = 1) => { glow(x, y, r * 6, r * 6, ORA, 0.4 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 3)), ORA, a); };
  /** 说话声：从 (x, y) 朝 dir 散开的短弧 */
  const say = (x, y, dir, now, a, c) => { if (a <= 0.01) return; for (let n = 0; n < 4; n++) { const t = mod(now * 0.4 + n / 4, 1); g.beginPath(); g.arc(x, y, 15 + t * 34, dir - 0.5, dir + 0.5); ink(c, a * 0.95 * (1 - t), 1.6); } };
  const swordOn = (x, y, len, rot) => at(x, y, rot, () => sword(len));
  return {
    /** 子路大步过来坐下，把剑放在身边，开口就问 */
    ask({ s, now }) {
      const F = 218, k = ramp(s, 0.1, 2.4), x = lerp(-14, 132, k), y = F - 12 - Math.abs(Math.sin(s * 5)) * 4 * (1 - k); land(F); village(F, now, 215, 0.6); tree(200, F + 2, 3, now); mat(132, F - 1, 32); mat(272, F - 1, 32); glow(272, F - 20, 90, 70, GOLD, 0.3);
      const d = ramp(s, 2.3, 3.2); swordOn(lerp(x - 34, 98, d), lerp(y + 2, F + 20, d), 78, lerp(-0.25, 0, d)); pupil(x, y, 11, now, 1.4); sage(272, F - 14, 10, now); say(142, F - 14, -0.12, now, ramp(s, 3, 3.8), LAMP);
    },
    /** 三种强，一种一种亮起来：左边水田人家，右边营火兵器，中间是子路自己和他的剑 */
    three({ s, now }) {
      const F = 156, a = ramp(s, 0.4, 1.9), b = ramp(s, 2.4, 3.9), c = ramp(s, 4.6, 6.2); sky(1); hills(F, L, R, 0.8); ground(F);
      seg(200, 60, 200, F + 14, PALE, 0.22, 1); const L1 = 0.22 + 0.78 * a, R1 = 0.18 + 0.82 * b;
      // 南方：水、谷子、草屋
      glow(92, F - 16, 150, 90, LEAF, 0.35 * a); dim(L1, () => { hut(60, F + 1, 1.15, a); tree(118, F + 1, 1.25, now); tree(6, F + 1, 1.1, now); g.beginPath(); g.rect(L, F + 8, 182 - L, 14); fill('#27497c'); for (let n = 0; n < 40; n++) { const x = L + mod(n * 37 + now * 8, 176 - L); seg(x, F + 12 + (n % 3) * 3, x + 9, F + 12 + (n % 3) * 3, LAMP, 0.6, 0.9); } for (let n = 0; n < 34; n++) millet(-404 + n * 17, F + 36, 0.8, now); for (const x of [-60, -190, -330]) hut(x, F + 1, 1, a); });
      // 北方：营火、插着的戈、皮甲
      glow(310, F - 14, 150, 90, ORA, 0.35 * b); dim(R1, () => { for (const [x, q] of [[238, 82], [254, 92], [270, 80], [356, 88], [374, 78], [430, 86], [452, 78], [560, 88], [582, 80], [690, 90], [712, 78]]) at(x, F + 5, (x % 7) * 0.012 - 0.03, () => ge(q)); armor(384, F + 26, 34); armor(238, F + 28, 30); armor(520, F + 26, 34); armor(650, F + 26, 34); }); if (b > 0.02) dim(b, () => fire(314, F + 18, 1.1, now)); else for (const e of [-1, 1]) seg(314 - e * 14, F + 19, 314 + e * 8, F + 13, '196,150,100', 0.5, 3);
      // 你自己的
      const Y = 244; glow(200, Y, 60 + 60 * c, 40 + 20 * c, LAMP, 0.4 * c); swordOn(166, Y + 22, 72, 0); pupil(200, Y, 11 + 2 * c, now, 1.4); if (c > 0) for (let n = 0; n < 2; n++) ring(200, Y, 21 + n * 9 + Math.sin(now * 2 + n), LAMP, c * (0.85 - n * 0.35), 1.3);
    },
    /** 南方：石头一块块扔过来，落在他脚边；他一块也不扔回去，照样教 */
    south({ s, now }) {
      const F = 216, n0 = 7; land(F); village(F, now, 235, 0.6); g.beginPath(); g.rect(L, F - 4, R - L, 8); fill('#27497c'); for (let n = 0; n < 60; n++) { const x = L + mod(n * 21 + now * 8, R - L); seg(x, F - 1 + (n % 2) * 3, x + 9, F - 1 + (n % 2) * 3, LAMP, 0.5, 0.8); } tree(128, F + 8, 2.5, now); tree(-6, F - 3, 1.2, now); mat(170, F + 26, 28); const X = 170, Y = F + 13;
      // 听的人：他的话一阵阵过去，他们心里的金慢慢亮
      const T = [[52, F + 20], [84, F + 42], [30, F + 52], [112, F + 60]], teach = ramp(s, 0.4, 7.4); T.forEach(([x, y], n) => { for (let q = 0; q < 3; q++) { const t = mod(now * 0.28 + q / 3 + n * 0.21, 1); light(lerp(X, x, t), lerp(Y, y, t) - Math.sin(Math.PI * t) * 16, 1.6, GOLD, Math.sin(Math.PI * t)); } one(x, y, 6.4, 0.2 + 0.8 * teach); });
      const rx = 352, ry = F + 22; for (let n = 0; n < n0; n++) { const t0 = 0.5 + n * 0.86, t = cl((s - t0) / 0.75), [p, q, r] = RND[n + 9]; if (s < t0) continue; const ex = X + 30 + p * 42, ey = Y + 16 + q * 24, x = lerp(rx - 10, ex, t), y = lerp(ry, ey, t) - Math.sin(Math.PI * t) * 58; at(x, y, t * 5 * (r - 0.3), () => stone(0, 4, 8.5 + r * 3.5)); if (t > 0 && t < 1) for (let m = 1; m < 4; m++) seg(x + 8 + m * 7, y - (0.5 - t) * m * 9, x + 13 + m * 7, y - (0.5 - t) * m * 11, RED, 0.8 - m * 0.18, 1.3); }
      petty(rx + Math.sin(s * 7) * 3 * (s < 7 ? 1 : 0), ry, 8.5, now); sage(X, Y, 11, now);
    },
    /** 北方：把皮甲铺成席，兵器放在头边，躺下就睡 */
    bed({ s, now }) {
      const F = 212, k = ramp(s, 0.8, 3.6); sky(0.9); hills(F, L, R, 1); ground(F); for (const x of [26, 48, 70, -60, -86, -200, -226, -340, 372, 394, 470, 496, 600, 628, 740]) at(x, F + 5, Math.sin(x) * 0.05, () => ge(104 + (x % 5) * 3)); fire(322, F + 26, 1.35, now);
      // 铺开的皮甲：一片片连着，摆成一张席
      const Y = F + 36; for (let r = 4; r >= 0; r--) for (let c = 0; c < 12; c++) { const on = ramp(s, c * 0.1, c * 0.1 + 0.5); if (on > 0.02) plate(96 + c * 14 - r * 6, Y + r * 8, 14, 10, on, (c + r) % 2 ? '#5a3230' : '#4e2c33'); }
      swordOn(6, Y + 10, 70, 0.04); swordOn(2, Y + 21, 72, -0.03); const low = Math.sin(now * 1.1) * 0.6; bold(lerp(230, 168, k), lerp(F + 2, Y + 10, k) + low, lerp(11, 9.5, k), now, lerp(1, 0.8, ramp(s, 4, 6)));
    },
    /** 一个人冲向一排戈，灯灭在阵前，只剩一圈光，还朝着前面 */
    charge({ s, now }) {
      const F = 226, k = ramp(s, 0.2, 3.6), out = ramp(s, 3.7, 5.2); sky(0.8); hills(F, L, R, 1); ground(F); glow(330, F - 40, 200, 100, RED, 0.24);
      for (const [x, q] of [[286, 0], [310, 1], [336, 2], [362, 3], [390, 4], [440, 1], [480, 2], [530, 3], [590, 0], [650, 2], [720, 1], [780, 3]]) { at(x, F + 5, -0.62 + 0.03 * Math.sin(now * 2 + q), () => { g.scale(-1, 1); ge(112); }); petty(x + 2, F - 8 + (q % 2) * 9, 6, now, 0.9); }
      const X = lerp(-20, 206, k), Y = F - 17 - Math.abs(Math.sin(s * 6)) * 7 * (1 - ramp(s, 3, 3.6)); for (let x = 6; x < X - 14; x += 17) { ell(x, F + 9 + (x % 2) * 3, 3, 1.6); fill(`rgba(${ORA},0.85)`); } for (let n = 0; n < 5; n++) seg(X - 18 - n * 13, Y + (n % 3 - 1) * 7, X - 30 - n * 13, Y + (n % 3 - 1) * 7, ORA, (0.85 - n * 0.15) * (1 - out), 1.7);
      const fall = ramp(s, 3.7, 4.6); swordOn(lerp(X + 12, 176, fall), lerp(Y + 2, F + 18, fall), 74, lerp(-0.16, 0.06, fall)); bold(X, Y, 11, now, 1 - out); ring(X, Y, 11, ORA, out, 1.6); if (out > 0) { glow(X, Y, 46, 46, ORA, 0.28 * out); for (let n = 0; n < 14; n++) { const [a, b, c] = RND[n + 30], t = mod(now * 0.16 + a, 1); ell(X + (b - 0.5) * 26, Y - 8 - t * 74, 1.3, 1.3); fill(`rgba(${ORA},${out * 0.85 * (1 - t) * c + 0.05 * out})`); } }
    },
    /** 大家在水里顺流而下。他和他们一起说笑，水绕过他，他没有跟着漂走 */
    river({ s, now }) {
      const F = 142; sky(1); hills(F, L, R, 0.9); ground(F); for (const [x, q] of [[30, 1.1], [92, 0.9], [330, 1], [386, 1.2], [-60, 1.1], [-190, 1.2], [-320, 1], [500, 1.2], [620, 1], [740, 1.2]]) tree(x, F + 3, q, now);
      const A = 164, B = 272; g.beginPath(); g.rect(L, A, R - L, B - A); fill('#1f3f6e'); seg(L, A, R, A, LAMP, 0.8, 1.4); seg(L, B, R, B, LAMP, 0.8, 1.4); const X = 200, Y = 216, bump = (x, y) => { const d = (x - X) / 46; return (y > Y ? 1 : -1) * 21 * Math.exp(-d * d) * Math.exp(-Math.abs(y - Y) / 34); };
      for (let r = 0; r < 9; r++) { const y = A + 9 + r * 11.4; for (let n = 0; n < 17; n++) { const x = L + mod(n * 74 + r * 31 + now * 46, R - L), P = []; for (let q = 0; q <= 34; q += 5) P.push([x + q, y + bump(x + q, y) + Math.sin((x + q) * 0.06 + r) * 1.4]); path(P); ink(LAMP, 0.42, 1); } }
      for (let n = 0; n < 30; n++) { const [a, b, c] = RND[n + 50], lane = A + 14 + b * (B - A - 26), x = L + mod(a * 1240 + now * 40, R - L), y = lane + bump(x, lane) * 1.25, near = Math.exp(-(((x - X) / 60) ** 2)); one(x, y + Math.sin(now * 2 + n) * 1.5, 5 + c * 1.4, 0.2 + 0.7 * near); if (near > 0.5 && Math.abs(lane - Y) < 40) seg(x, y, lerp(x, X, 0.55), lerp(y, Y, 0.55), GOLD, 0.5 * near, 1); }
      path([[X - 38, Y + 22], [X - 27, Y + 9], [X - 8, Y + 5], [X + 14, Y + 6], [X + 29, Y + 11], [X + 38, Y + 22]]); g.closePath(); fill('#2b3a62'); ink(PALE, 0.95, 1.4); for (const [a, b, c, d] of [[-14, 8, -20, 19], [4, 8, 6, 19], [20, 11, 26, 20]]) seg(X + a, Y + b, X + c, Y + d, PALE, 0.4, 0.8); for (let n = 0; n < 2; n++) { ell(X, Y + 23, 44 + n * 9, 5 + n * 3, 0, 0, Math.PI); ink(LAMP, 0.8 - n * 0.3, 1.2); } sage(X, Y - 7, 11, now); for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(X, Y, 32 + n * 8, Math.PI * 0.62, Math.PI * 1.38); ink(LAMP, (0.9 - n * 0.3) * ramp(s, 0, 1.4), 1.8); }
    },
    /** 大风一会儿往左、一会儿往右，竹子全跟着倒，两边的人也跟着跑；他一直正正地站在中间 */
    lean({ s, now }) {
      const F = 226, w = Math.min(s, 7.6), tilt = Math.sin(w * 1.38 + 0.2) * lerp(0.6, 1, ramp(s, 0, 1.5)), X = 200; land(F); village(F, now, 235, 0.5);
      const cane = (x, y, h, k) => { const P = [], b = tilt * k; for (let n = 0; n <= 12; n++) { const t = n / 12; P.push([x + b * 62 * t * t, y - h * t + Math.abs(b) * 20 * t * t]); } path(P); ink('126,186,140', 0.95, 2.6); for (let n = 2; n < 12; n += 2) { const [a, c] = P[n]; seg(a - 2.4, c, a + 2.4, c, '190,226,180', 0.95, 1); if (n > 4) for (const e of [-1, 1]) for (let m = 0; m < 2; m++) { const d = tilt * 7 + Math.sin(now * 3 + x + n) * 1.2, ex = a + e * (11 + m * 5) + d, ey = c + 5 + m * 5; g.beginPath(); g.moveTo(a, c); g.quadraticCurveTo((a + ex) / 2, c - 3, ex, ey); g.quadraticCurveTo((a + ex) / 2, c + 4, a, c); g.closePath(); fill('#2b5a4c'); ink('126,186,140', 0.8, 0.7); } } };
      for (let n = 0; n < 34; n++) { const x = L + 12 + n * 36.4; if (Math.abs(x - X) > 40) cane(x + RND[n][0] * 12, F + 3 + RND[n][1] * 8, 118 + RND[n][2] * 40, 0.85 + RND[n][3] * 0.3); }
      for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n + 40], t = mod(a + tilt * 0.12, 1), x = L + t * (R - L), y = 60 + b * 150; seg(x, y, x + tilt * (24 + c * 20), y + 2, LAMP, 0.4 * Math.abs(tilt), 1); }
      for (const e of [-1, 1]) for (let n = 0; n < 6; n++) { const [a, b] = RND[n + (e > 0 ? 20 : 30)], x = X + e * (52 + n * 24) + tilt * 26, y = F + 24 + b * 34; if (Math.abs(tilt) > 0.25) for (let m = 1; m < 4; m++) { ell(x - tilt * (8 + m * 7), y + 6, 2, 1.1); fill(`rgba(${LAMP},${0.6 - m * 0.14})`); } one(x, y, 6, 0.25); }
      seg(X - 26, F + 34, X + 26, F + 34, GOLD, 0.25, 7); seg(X - 26, F + 34, X + 26, F + 34, GOLD, 0.95, 2.2); sage(X, F + 20, 12, now);
    },
    /** 从小草屋到大宫室：路远了，屋子大了，他还是坐那张旧席、用那只旧碗，光也没有变 */
    rise({ s, now }) {
      const F = 214, k = ramp(s, 1, 5.6); land(F); for (const [x, q] of [[-30, 1.1], [-150, 1], [-280, 1.2], [-390, 1], [640, 1.1], [760, 1.2]]) tree(x, F + 2, q, now); hut(70, F + 2, 1.35, 0.9 - 0.5 * k); hall(300, F + 2, 1.55); glow(300, F - 40, 170 * k, 100 * k, GOLD, 0.4); cart(480, F + 34, 1.1, 1.2, 0);
      const f = (x) => F + 30 - Math.sin(cl((x - 70) / 230) * Math.PI) * 5; line(f, 70, lerp(74, 300, k), 0.95); for (const [x, a] of [[70, 0.42], [lerp(70, 300, k), 1]]) dim(a, () => { mat(x, F + 30, 26); bowl(x + 22, F + 25, 7, 0.3); ring(x, F + 14, 19, GOLD, 0.9, 1.3); }); for (const [x, y] of [[196, F + 62], [246, F + 66], [352, F + 64], [396, F + 58], [150, F + 64], [470, F + 66], [-60, F + 60], [560, F + 64]]) one(x, y, 5, 0.5 + 0.3 * k);
      sage(lerp(70, 300, k), F + 14 - Math.sin(Math.PI * k) * 5, 10, now);
    },
    /** 宫室黑了，屋顶塌了，旁边的灯一盏盏灭掉；月亮一次次过去，他那一点金没有变 */
    dark({ s, now }) {
      const F = 214, k = ramp(s, 0.4, 5), t = cl(s / 8.2); sky(0.45); hills(F, L, R, 0.7); { const u = mod(t * 2 + 0.32, 1), a = Math.sin(Math.PI * u); K.moon(lerp(20, 380, u), 92 - a * 62, Math.min(1, a * 2) * 0.8); } ground(F); glow(200, F - 40, 420, 120, RED, 0.2 * k);
      hall(200, F + 2, 1.35, 1 - 0.6 * k); 
      // 塌下来的一角屋顶和断柱
      const fall = ramp(s, 1.4, 2.8); path([[216, 88], [226, 99], [220, 108], [236, 116], [232, 124], [252, 131], [276, 128], [290, 136], [300, 131], [263, 88]]); g.closePath(); fill(`rgba(13,21,44,${fall})`); for (const [a, b, c, d] of [[230, 92, 240, 118], [242, 92, 256, 130], [254, 92, 272, 122], [264, 100, 286, 132]]) seg(a, b, c, d, '214,184,128', 0.6 * fall, 1.6); seg(228, 106, 276, 106, '214,184,128', 0.45 * fall, 1.2); for (let n = 0; n < 7; n++) { const [a, b, c] = RND[n + 80], y = lerp(100, F + 10 + b * 16, ramp(s, 1.4 + a * 0.5, 2.6 + a * 0.5)); if (fall > 0.02) at(262 + a * 74, y, (c - 0.5) * 3 * fall, () => { g.beginPath(); g.rect(-13, -3.5, 26, 7); fill('#4a4330'); ink('214,184,128', 0.9, 1.1); }); }
      for (const [x, n] of [[42, 0], [94, 3], [146, 5], [262, 4], [314, 1], [366, 2], [-50, 1], [-140, 3], [-250, 2], [-360, 4], [460, 3], [560, 1], [670, 4], [770, 2]]) { const o = ramp(s, 1 + n * 0.7, 2 + n * 0.7), y = F + 40 + (n % 3) * 9; one(x, y, 6, 0.3 * (1 - o), 1 - o); ring(x, y, 6, PALE, 0.55 * o, 1); }
      line(() => F + 32, 150, 250, 0.9); mat(200, F + 31, 26); bowl(223, F + 26, 7, 0.1); glow(200, F + 15, 110, 60, GOLD, 0.5); sage(200, F + 15, 10, now);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
