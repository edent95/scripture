// 《论语》第五篇的画面：二十八段话，大半是孔子评论人。没有情节，只画话里说到的东西和关系，不加人、不加事。
// 谁是哪种光见 analects-kit.js：孔子、君子 = 金；学生和一般人 = 蓝白，子贡 = 青，颜回 = 青绿；老人 = 橙；君主 = 紫；讨好 = 粉；怨恨、作乱、过错 = 红；出嫁的女儿 = 浅桃。
// 仁 = 一个虚线的空圈：孔子说「不知道」，所以圈一直是空的，不填金光（5.5、5.8、5.19 同一个画法）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BROWN, KING, LAND, LEAF, ORA, PINK, RED, RND, TEAL, WALL, mod, props } from './analects-kit.js';

export const BEATS = [
  { at: '虽然坐过牢', set: 'bonds', dur: 8, p: {} },
  { at: '避开刑罚', set: 'chaos', dur: 8, p: {} },
  { at: '要是鲁国没有君子', set: 'learnt', dur: 7.5, p: {} },
  { at: '你好比一件器具', set: 'vessel', dur: 7.5, p: {} },
  { at: '靠伶牙俐齿', set: 'talker', dur: 7.5, p: {} },
  { at: '去做官', set: 'office', dur: 8, p: {} },
  { at: '坐个木筏', set: 'raft', dur: 8, p: {} },
  { at: '没有地方弄到木材', set: 'timber', dur: 7, p: {} },
  { at: '一千辆兵车', set: 'army', dur: 7, p: {} },
  { at: '上千户人家', set: 'town', dur: 7, p: {} },
  { at: '接待外宾', set: 'court', dur: 7.5, p: {} },
  { at: '能推知十件', set: 'ten', dur: 8, p: {} },
  { at: '腐烂的木头', set: 'rotten', dur: 8, p: {} },
  { at: '还要看他做的事', set: 'deeds', dur: 8, p: {} },
  { at: '他欲望太多', set: 'pulled', dur: 7.5, p: {} },
  { at: '强加在我身上', set: 'load', dur: 8, p: {} },
  { at: '没有机会听到', set: 'heard', dur: 7.5, p: {} },
  { at: '只怕又听到新的', set: 'more', dur: 7.5, p: {} },
  { at: '也不觉得丢脸', set: 'below', dur: 7.5, p: {} },
  { at: '四个地方', set: 'four', dur: 8, p: {} },
  { at: '相处得越久', set: 'years', dur: 8, p: {} },
  { at: '替一只大乌龟', set: 'turtle', dur: 7.5, p: {} },
  { at: '三次当上令尹', set: 'thrice', dur: 8, p: {} },
  { at: '四十匹马', set: 'leave', dur: 8, p: {} },
  { at: '想好几遍', set: 'think', dur: 8, p: {} },
  { at: '显得像个傻子', set: 'fool', dur: 8, p: {} },
  { at: '我家乡的那些年轻学生', set: 'homeward', dur: 8, p: {} },
  { at: '从前的过错记在心里', set: 'oldred', dur: 7.5, p: {} },
  { at: '向他讨点醋', set: 'vinegar', dur: 8, p: {} },
  { at: '讨好人的脸色', set: 'flatter', dur: 7.5, p: {} },
  { at: '心里藏着', set: 'hidden', dur: 7.5, p: {} },
  { at: '车马和皮袍', set: 'share', dur: 8, p: {} },
  { at: '不宣扬自己的功劳', set: 'quiet', dur: 8, p: {} },
  { at: '让老年人过得安稳', set: 'wish', dur: 8, p: {} },
  { at: '看到自己的过错', set: 'faults', dur: 7.5, p: {} },
  { at: '十户人家', set: 'hamlet', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const COLD = '132,146,176', SHELL = '236,226,196', PEACH = '255,206,184', DARK = '34,45,82';

const sets = (K) => {
  const { g, at, ell, fill, hills, horse, ink, jar, light, moon, path, ring, seg, sky, bale, coil, dawn, water, sea } = K;
  const { glow, dim, ground, bez, part, along, rays, sage, tree, hut, home, hall, mat, slip, slips, desk, bowl, lamp, cart } = props(K);
  const person = (x, y, r, k = 0, a = 1, c = LAMP) => { light(x, y, r, c, a); if (k > 0.01 && a > 0.5) light(x, y, r, GOLD, cl(k)); };
  const FAR = [[-70, 1.6], [-200, 1.9], [-340, 1.5], [480, 1.6], [610, 1.9], [740, 1.5]];
  const stage = (now, F, trees = FAR, clear = 0.95) => { sky(clear); hills(F - 6, L, R, 0.85); ground(F); for (const [x, k] of trees) tree(x, F + 3, k, now); };
  const plane = (H) => { hills(H, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.6, 1); for (let n = 1; n < 10; n++) seg(L, H + n * n * 2.3, R, H + n * n * 2.3, PALE, 0.12, 0.6); };
  const line = (P, k, c, a, w = 1.4) => { if (k > 0.01) { path(part(P, k)); ink(c, a, w); } };
  const flow = (P, now, k, c, n = 3, r = 2.2) => { for (let m = 0; m < n; m++) { const u = mod(now * 0.25 + m / n, 1); if (u < k) light(...along(P, u), r, c, 0.9); } };
  const track = (P, w = 11, a = 1) => { path(P); ink(PALE, 0.4 * a, w + 1.6); path(P); ink(DARK, 1, w); };
  const cowries = (x, y, n, a = 1) => { if (a <= 0.02) return; seg(x, y, x, y + n * 5 + 2, PALE, 0.7 * a, 0.7); for (let m = 0; m < n; m++) { ell(x, y + 4 + m * 5, 2.7, 2.1); fill(`rgba(${SHELL},${cl(a)})`); seg(x - 1.7, y + 4 + m * 5, x + 1.7, y + 4 + m * 5, '90,80,60', a, 0.6); } };
  const cloth = (x, y, w, a = 1) => dim(a, () => { g.beginPath(); g.roundRect(x - w / 2, y - 7, w, 7, 3); fill('#3a4a78'); ink(PALE, 0.9, 1); ell(x + w / 2 - 1.5, y - 3.5, 2, 3.5); ink(PALE, 0.8, 0.8); });
  const grain = (x, y, w, k) => { if (k <= 0.04) return; const h = w * 0.62 * k; g.beginPath(); g.moveTo(x - w * k, y); g.quadraticCurveTo(x - w * 0.3 * k, y - h * 0.9, x, y - h); g.quadraticCurveTo(x + w * 0.3 * k, y - h * 0.9, x + w * k, y); g.closePath(); fill('#a8823c'); ink(GOLD, 1, 1.2); for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 200], v = b * b, q = (a * 2 - 1) * w * k * (1 - v) * 0.8; ell(x + q, y - 1.5 - v * h * 0.86, 1.5, 0.9, a * 3); fill('#ffe2a0'); } };
  const ding = (x, y, k, a = 1) => dim(a, () => at(x, y, 0, () => { g.scale(k, k); for (const e of [-13, 0, 13]) seg(e, -13, e * 1.1, 0, GOLD, 1, 3); g.beginPath(); g.moveTo(-18, -32); g.bezierCurveTo(-19, -7, 19, -7, 18, -32); g.closePath(); fill('#26345a'); ink(GOLD, 1, 1.3); seg(-21, -32, 21, -32, GOLD, 1, 2.2); for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 15 - 2.5, -41, 5, 8); ink(GOLD, 1, 1.3); } for (let q = -12; q <= 12; q += 6) ring(q, -25, 1.8, GOLD, 0.7, 0.8); }));
  const room = (F, now) => { sky(0.4); g.fillStyle = '#141d38'; g.fillRect(L, -400, R - L, 400 + F); for (let x = L + 30; x < R; x += 132) { g.fillStyle = '#26345a'; g.fillRect(x - 5, -400, 10, 400 + F); seg(x - 5, -400, x - 5, F, PALE, 0.4, 0.9); seg(x + 5, -400, x + 5, F, PALE, 0.4, 0.9); } seg(L, 30, R, 30, GOLD, 0.5, 1.4); seg(L, 38, R, 38, PALE, 0.25, 0.8); ground(F); for (const x of [-296, -164, 548, 680]) lamp(x, F + 4, 66, 1, now); };
  /** 说出口的话：一条波纹线，从 (x0, y0) 到 (x1, y1) */
  const wave = (x0, y0, x1, y1, now, c, a, k = 1, amp = 3.4) => { if (k <= 0.02 || a <= 0.01) return; const m = Math.max(3, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 4)), d = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / d, ny = (x1 - x0) / d; const P = Array.from({ length: m + 1 }, (_, n) => { const u = n / m, q = Math.sin(u * d * 0.2 - now * 2.6) * amp * Math.min(1, u * 5, (1 - u) * 5 + 0.2); return [lerp(x0, x1, u) + nx * q, lerp(y0, y1, u) + ny * q]; }); path(part(P, k)); ink(c, a, 1.6); };
  /** 仁：虚线的空圈，悬在光的上方，里面什么也没有 */
  const unknown = (x, y, a, now, r = 13) => { if (a <= 0.01) return; g.setLineDash([4.5, 4]); g.lineDashOffset = -now * 3; ring(x, y, r, GOLD, a, 1.6); g.setLineDash([]); g.lineDashOffset = 0; };
  const sprout = (x, y, z, a = 1) => { seg(x, y, x, y - 6 * z, LEAF, 0.95 * a, 1.1); path([[x - 3.4 * z, y - 9 * z], [x, y - 4.5 * z], [x + 3.4 * z, y - 9.5 * z]]); ink(LEAF, 0.95 * a, 1.1); };
  /** 夯土台，顶面中点 (x, y) */
  const block = (x, y, w, F, c = PALE) => { g.beginPath(); g.rect(x - w, y, w * 2, F - y); fill('#1a2544'); ink(c, 0.85, 1.2); for (let q = y + 8; q < F; q += 8) seg(x - w + 2, q, x + w - 2, q, PALE, 0.15, 0.5); };
  /** 戈：长柄，顶上横着一片刃。柄脚在 (x, y) */
  const ge = (x, y, h, rot, c = PALE, a = 1) => at(x, y, rot, () => { seg(0, 0, 0, -h, c, a, 1.8); path([[-3, -h + 4], [15, -h + 7], [20, -h + 11], [13, -h + 12], [-3, -h + 10]]); g.closePath(); fill('#33416a'); ink(c, a, 1.1); });
  /** 不高兴：头顶两三条短红线，往上飘 */
  const cross = (x, y, a, now) => { if (a <= 0.01) return; for (const e of [-1, 0, 1]) { const h = 8 + 3 * Math.sin(now * 4 + e * 2); path([[x + e * 5, y - 11], [x + e * 6 + 2, y - 11 - h * 0.5], [x + e * 7 - 1, y - 11 - h]]); ink(RED, a, 1.5); } };

  return {
    bonds({ s, now }) {
      const F = 214, free = ramp(s, 1.7, 3.4), out = ramp(s, 3, 5), wed = ramp(s, 4.4, 6.4), tie = ramp(s, 6, 7.6); stage(now, F);
      // 右：孔子的家，女儿在家里
      home(312, F, 58, 66); mat(336, F - 3, 18);
      // 左：牢，木柱一根根钉着，光被绳子一圈圈捆着；他身上干干净净，没有一点红
      const lx = lerp(84, 196, out), ly = F - 16 + Math.sin(Math.PI * out) * 10; g.beginPath(); g.rect(34, F - 84, 100, 84); fill('#0b1122');
      for (const y of [F - 86, F - 6]) { g.beginPath(); g.rect(28, y, 112, 6); fill('#26345a'); ink(PALE, 0.9, 1.1); }
      if (out < 0.02) person(lx, F - 34, 9, 0);
      if (free < 1) for (let n = 0; n < 5; n++) { const y = F - 34 - 12 + n * 6 + free * 30; ell(84, y, 15 + (n % 2) * 2, 3.6, 0.12 * (n % 2 ? 1 : -1)); ink(COLD, 1 - free, 2.6); }
      if (free > 0) dim(free, () => coil(62, F - 8, 14, 0.9));
      for (let n = 0; n < 7; n++) { const x = 38 + n * 15.4, up = n === 5 || n === 6 ? free : 0; if (up < 0.98) { g.beginPath(); g.rect(x - 2.6, F - 80, 5.2, 74 * (1 - up)); fill('#33416a'); ink(PALE, 0.95, 1); } }
      if (out >= 0.02) person(lx, ly, 9, 0);
      sage(338, F - 20, 9, now); const dx = lerp(296, 226, wed), dy = F - 16 + Math.sin(Math.PI * wed) * 10; light(dx, dy, 7.5, PEACH, 1);
      if (tie > 0.01) { line(bez(lx, ly - 4, 211, F - 50, dx, dy - 4, 16), tie, GOLD, 1, 1.8); mat(211, F + 4, 34 * tie); person(lx, ly, 9, 0); light(dx, dy, 7.5, PEACH, 1); }
      line(bez(330, F - 26, 282, F - 74, 230, F - 28, 20), wed, GOLD, 0.8 * (1 - tie), 1.2);
    },

    chaos({ s, now }) {
      const F = 218, bad = ramp(s, 3, 5), away = ramp(s, 2.8, 4.8), tie = ramp(s, 6, 7.6), X = 268; stage(now, F, [[-90, 1.6], [-230, 1.9], [-360, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]);
      glow(X, F - 60, 190 * bad, 130 * bad, RED, 0.5 * bad); home(76, F + 8, 50, 52);
      // 太平时：朝廷里有他的位置；乱起来：戈和红光压上来，他已经不在那里
      hall(X, F, 1.12); light(X - 30, F - 40, 6.5, KING, 1 - 0.7 * bad); mat(X + 22, F - 22, 13, GOLD, 0.9); glow(X, F - 46, 90 * (1 - bad), 50 * (1 - bad), GOLD, 0.5 * (1 - bad));
      for (const [n, [x, h, r]] of [[180, 88, 0.34], [212, 104, 0.2], [244, 92, 0.42], [300, 100, -0.3], [334, 92, -0.16], [366, 84, -0.42]].entries()) { const k = ramp(s, 3 + n * 0.18, 4 + n * 0.18); if (k > 0.01) { const q = Math.sin(now * 2.4 + n) * 0.05; g.save(); if (r < 0) { g.translate(x, 0); g.scale(-1, 1); g.translate(-x, 0); } ge(x, F + 26 + (1 - k) * 40, h, Math.abs(r) + q, RED, k); g.restore(); light(x + (r < 0 ? -11 : 11), F + 18, 5.4, RED, 0.9 * k); } }
      const P = bez(X + 22, F - 30, 160, F + 74, 62, F - 10, 24), [x, y] = along(P, away); if (away > 0.02) for (let n = 2; n < 22 * away; n += 2) { ell(...P[n], 1.7, 1.2); fill(`rgba(${PALE},0.5)`); }
      person(x, y, 8.5, 0); ring(x, y, 14, GOLD, 0.9, 1.2);
      if (tie > 0.01) { light(94, F - 8, 6.8, PEACH, tie); line(bez(66, F - 16, 79, F - 36, 92, F - 14, 12), tie, GOLD, 1, 1.6); }
    },

    learnt({ s, now }) {
      const H = 112, k = ramp(s, 0.4, 5), X = 200, Y = 196; sky(0.95); plane(H); for (const [x, y, z] of [[-60, 160, 1.3], [-200, 200, 1.7], [-340, 150, 1.2], [470, 160, 1.3], [600, 210, 1.7], [740, 150, 1.2], [200, 126, 0.7]]) tree(x, y, z, now);
      // 鲁国到处有君子（金），他从每一位那里学一点，自己这点光也变成金的
      const M = [[66, 150, 7], [44, 214, 8], [112, 250, 8], [292, 250, 8], [358, 206, 8], [330, 146, 7], [140, 138, 6], [264, 136, 6]];
      hut(98, 136, 0.5, 0.8); hut(306, 132, 0.46, 0.8);
      M.forEach(([x, y, r], n) => { const q = cl(k * 5 - n * 0.5), P = bez(x, y, (x + X) / 2 + (y - Y) * 0.25, (y + Y) / 2 - 26, X, Y, 18); line(P, q, GOLD, 0.85, 1.4); flow(P, now + n * 0.37, q, GOLD, 2, 2); mat(x, y + r + 5, r * 2, GOLD, 0.7); light(x, y, r, GOLD, 1); });
      mat(X, Y + 17, 30); glow(X, Y, 110 * k, 84 * k, GOLD, 0.6 * k); rays(X, Y, 19, 19 + 8 * k, 16, GOLD, k, now * 0.1); person(X, Y, lerp(8, 11, k), k); ring(X, Y, 16, GOLD, k, 1.2);
    },

    vessel({ s, now }) {
      const F = 232, k = ramp(s, 1, 3.4), full = ramp(s, 3, 5), th = ramp(s, 4.4, 6.4), X = 200, T = F - 44; room(F, now);
      // 祖庙的长案：旁边是寻常的陶罐、碗，正中那一件是盛祭祖粮食的瑚琏
      desk(X, T, 124, 44); jar(100, T, 30, 0.7); bowl(134, T, 12, 0, 0, now); bowl(268, T, 12, 0, 0, now); jar(302, T, 26, 0.7);
      glow(X, T - 42, 130 * k, 110 * k, GOLD, 0.6 * k);
      at(X, T, 0, () => { // 器身圆而宽，两只耳，高圈足；盖子揭起来，里面是满的粮食
        path([[-26, 0], [-20, -14], [20, -14], [26, 0]]); g.closePath(); fill('#5a4a22'); ink(GOLD, 1, 1.5); for (let q = -18; q <= 18; q += 6) seg(q, -12, q * 1.2, -2, GOLD, 0.5, 0.8);
        if (full > 0.02) { const h = 15 * full; g.beginPath(); g.moveTo(-36, -46); g.quadraticCurveTo(0, -46 - h * 2, 36, -46); g.closePath(); fill('#d9b45e'); ink(GOLD, 1, 1); for (let n = 0; n < 30; n++) { const [p, q] = RND[n + 60], x = (p * 2 - 1) * 32; ell(x, -47 - q * h * 0.9 * (1 - (x / 36) ** 2), 1.6, 1, p * 3); fill('#fff0c0'); } }
        g.beginPath(); g.moveTo(-40, -46); g.bezierCurveTo(-42, -16, -24, -14, -18, -14); g.lineTo(18, -14); g.bezierCurveTo(24, -14, 42, -16, 40, -46); g.closePath(); fill('#5a4a22'); ink(GOLD, 1, 1.7); seg(-43, -46, 43, -46, GOLD, 1, 2.6); seg(-39, -36, 39, -36, GOLD, 0.8, 1); for (let n = -4; n <= 4; n++) { path([[n * 8 - 4, -39], [n * 8 - 4, -44], [n * 8 + 1, -44], [n * 8 + 1, -41]]); ink(GOLD, 0.85, 0.9); } for (let n = -3; n <= 3; n++) { g.beginPath(); g.moveTo(n * 9, -33); g.quadraticCurveTo(n * 9 + 3, -25, n * 6, -18); ink(GOLD, 0.45, 0.8); }
        for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 41, -42); g.bezierCurveTo(e * 58, -46, e * 58, -22, e * 36, -26); ink(GOLD, 1, 2.6); }
        const u = -58 - 26 * k; g.beginPath(); g.moveTo(-40, u); g.bezierCurveTo(-34, u - 16, -14, u - 18, -9, u - 18); g.lineTo(9, u - 18); g.bezierCurveTo(14, u - 18, 34, u - 16, 40, u); g.closePath(); fill('#5a4a22'); ink(GOLD, 1, 1.5); g.beginPath(); g.rect(-7, u - 25, 14, 7); fill('#5a4a22'); ink(GOLD, 1, 1.3); seg(-34, u - 5, 34, u - 5, GOLD, 0.6, 0.9);
      });
      // 左：子贡（青）；右：孔子指给他看
      mat(64, F + 10, 22, TEAL, 0.7); mat(338, F + 10, 22); line(bez(332, F - 14, 300, 96, 244, T - 46, 18), k, GOLD, 0.8, 1.3); if (th > 0.01) { const P = bez(76, F - 12, 100, 100, 156, T - 46, 18); line(P, th, TEAL, 0.95, 1.5); flow(P, now, th, TEAL, 2, 2.2); } light(64, F - 7, 9, TEAL, 1); ring(64, F - 7, 15, GOLD, th, 1.4); sage(338, F - 7, 9.5, now);
    },

    talker({ s, now }) {
      const F = 206, a = ramp(s, 0.5, 3), hate = ramp(s, 2.6, 5), X = 190, Y = F + 14; stage(now, F, [[-90, 1.6], [-230, 1.9], [-360, 1.5], [126, 1.3], [520, 1.6], [650, 1.9], [770, 1.5]]);
      // 左：雍安安静静坐着，不说话；头上那个圈（仁）有没有，孔子没有说
      mat(72, Y + 14, 24); person(72, Y - 2, 9.5, 0); unknown(72, Y - 40, ramp(s, 0.2, 1.4), now, 15);
      // 右：伶牙俐齿的那个，话一股接一股朝人喷过去；听的人往后退，头上冒火
      const back = 10 * hate; for (const [n, [x, y]] of [[304, 176], [326, 218], [298, 254]].entries()) { const ex = 1, x1 = x + ex * back * 2, y1 = y; mat(x1, y1 + 15, 17, PALE, 0.7); for (const q of [-7, 0, 7]) wave(X + 15, Y - 2 + (n - 1) * 7 + q * 0.4, x1 - 20, y1 + q, now * 1.6 + q, PALE, 0.85, cl(a * 1.4 - n * 0.1), 2.6); light(x1, y1, 7, LAMP, 0.95); cross(x1, y1, hate, now + n); if (hate > 0.01) { g.beginPath(); g.arc(x1, y1, 13, ex > 0 ? Math.PI * 0.65 : -Math.PI * 0.35, ex > 0 ? Math.PI * 1.35 : Math.PI * 0.35); ink(RED, hate, 1.8); } }
      light(X, Y - 2, 9 + Math.sin(now * 9) * 0.8, LAMP, 1); mat(X, Y + 14, 22, PALE, 0.8); ring(X, Y - 2, 14 + Math.sin(now * 9) * 1.2, PALE, 0.8, 1.2);
    },

    office({ s, now }) {
      const F = 208, go = ramp(s, 0.8, 2.6), back = ramp(s, 3.4, 5.2), joy = ramp(s, 5.4, 7), X = 316; stage(now, F, [[-90, 1.6], [-230, 1.9], [-360, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]);
      // 右：官署开着，里面那张席空着等他
      hall(X, F, 0.92); mat(X, F - 18, 15); glow(X, F - 28, 46, 28, GOLD, 0.4);
      const P = bez(150, F + 26, 210, F + 46, 272, F + 14, 20); track(bez(L, F + 34, -100, F + 24, 60, F + 34, 12).concat(P, [[X, F + 4]]), 12);
      // 孔子指给他看这条路；他走到阶前停住，回来继续读他的竹简
      line(bez(66, F - 8, 180, 70, X - 6, F - 34, 24), cl(go * 1.4), GOLD, 0.8 * (1 - back), 1.4);
      const u = go * (1 - back) * 0.92, [x, y] = along(P, u); if (go > 0.9) for (let n = 1; n < 18; n += 2) { ell(P[n][0], P[n][1] + 4, 2, 1.1); fill(`rgba(${PALE},0.55)`); }
      desk(178, F + 6, 24, 16); slips(158, F + 6, 34, 18, 0.25 + 0.6 * joy); mat(142, F + 32, 20); person(x - 8 * (1 - u), y - 10, 8.5, 0); if (go > 0.6 && back < 0.3) { g.beginPath(); g.arc(x, y - 10, 14, -0.9, 0.9); ink(PALE, 1 - back * 3, 2); }
      mat(56, F + 14, 24); glow(56, F - 4, 130 * joy, 100 * joy, GOLD, 0.6 * joy); rays(56, F - 4, 21, 21 + 9 * joy, 16, GOLD, joy, now * 0.2); sage(56, F - 4 - Math.abs(Math.sin(now * 3)) * 4 * joy, 9.5, now);
    },

    raft({ s, now }) {
      const x = lerp(96, 214, ease(s / 8)); sky(1); moon(312, 24, 0.9, 164);
      // 离岸：左后方的陆地越来越远
      g.save(); g.translate(-46 * ease(s / 8), 0); hills(162, L - 60, 150, 0.9); g.restore();
      water(0, 2, 0.13, 158); const y = sea(x, 3, 0.13, 158), tilt = (sea(x + 30, 3, 0.13, 158) - sea(x - 30, 3, 0.13, 158)) / 60;
      at(x, y + 3, tilt, () => { // 木筏：一根根圆木并排，绳子捆两道
        for (let n = 0; n < 6; n++) { const q = -17 + n * 5.2, o = n * 5; seg(-62 + o, q, 50 + o, q, '104,86,58', 1, 6); seg(-62 + o, q - 2.6, 50 + o, q - 2.6, GOLD, 0.7, 0.9); ell(-62 + o, q, 2.6, 3); fill('#c79a5c'); ink('90,66,36', 1, 0.7); ell(50 + o, q, 2.6, 3); fill('#c79a5c'); ink('90,66,36', 1, 0.7); }
        for (const e of [-38, 32]) for (const w of [0, 4]) seg(e + w, -20, e + w + 26, 11, SHELL, 0.95, 1.5);
        jar(48, -8, 17); sage(-6, -23, 9.5, now); person(26, -17, 8.5, 0);
      });
      water(5, 9, 0.13, 158); if (s > 0.5) for (let n = 0; n < 4; n++) { const w = 20 + n * 12; seg(x - 70 - n * 20, y + 16 + n * 3, x - 70 - n * 20 - w, y + 16 + n * 3, LAMP, 0.5 - n * 0.1, 1.1); }
    },

    timber({ s, now }) {
      const F = 176, glad = ramp(s, 0.2, 1.2), k = ramp(s, 2.2, 4.6); sky(1); g.save(); g.beginPath(); g.rect(L, -400, R - L, 400 + F); g.clip(); water(0, 4, 0.08, 134); g.restore(); moon(322, 26, 0.9);
      // 光秃秃的沙岸，一棵树、一根木头也没有；木筏只是地上画的一个虚线样子
      g.beginPath(); g.moveTo(L, F + 4); for (let x = L; x <= R; x += 20) g.lineTo(x, F + Math.sin(x * 0.03) * 3); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1c2440'); path(Array.from({ length: 63 }, (_, n) => [L + n * 20, F + Math.sin((L + n * 20) * 0.03) * 3])); ink(LAMP, 0.8, 1.5); for (let n = 0; n < 110; n++) { const [p, q] = RND[n]; ell(L + p * (R - L), F + 10 + q * 100, 1, 0.7); fill(`rgba(${SHELL},0.4)`); }
      g.setLineDash([6, 5]); g.lineDashOffset = 0; for (let n = 0; n < 6; n++) { const o = n * 7, y = 208 + n * 8; g.beginPath(); g.roundRect(118 + o, y - 3.5, 128, 7, 3.5); ink(GOLD, 0.95 * cl(k * 6 - n), 1.3); } g.setLineDash([]);
      // 捆木筏的绳子和斧头都放好了，没有东西可砍
      coil(306, 250, 15, 0.95); seg(326, 252, 352, 226, '180,150,100', 1, 3); path([[345, 222], [352, 214], [364, 226], [357, 233]]); g.closePath(); fill('#33416a'); ink(PALE, 1, 1.2);
      // 子路高兴得跳起来；孔子坐着
      const j = Math.abs(Math.sin(now * 3.4)) * 15 * glad; ell(88, 216, 12 - j * 0.3, 2.6); fill('rgba(6,10,22,0.6)'); person(88, 204 - j, 9.5, 0); for (const e of [-1, 0, 1]) seg(88 + e * 11, 188 - j, 88 + e * 16, 180 - j - (e ? 0 : 4), LAMP, 0.9 * glad, 1.6);
      mat(318, 206, 22); sage(318, 189, 9.5, now);
    },

    army({ s, now, half }) {
      const F = 150, run = Math.min(s, 6.4); stage(now, F, [[-160, 1], [-300, 1.2], [520, 1], [660, 1.2]]);
      // 一排排兵车跟着他走；他头上那个圈是空的
      for (let r = 0; r < 3; r++) { const y = 172 + r * 34, z = 0.42 + r * 0.09, gap = 96 + r * 16, off = mod(run * 12, gap); for (let x = 200 - Math.ceil((half + 60) / gap) * gap; x < 200 + half + 90; x += gap) { const cx = x + off + r * 30 - 30; if (cx < L || cx > R) continue; cart(cx, y, z, run * 5 + r + x, run * 1.2); light(cx - 4 * z, y - 46 * z, 3.6 + r * 0.5, LAMP, 0.9); ge(cx - 16 * z, y - 20 * z, 46 * z + 6, -0.06, PALE, 0.9); } }
      const px = 200, py = 96; block(px, py + 16, 34, F + 4); mat(px, py + 11, 22); person(px, py - 5, 10.5, 0); ring(px, py - 5, 17, LAMP, 0.7, 1.2);
      for (const e of [-1, 1]) { seg(px + e * 44, F, px + e * 44, py - 24, PALE, 0.95, 2); const q = Math.sin(now * 2 + e) * 3; path([[px + e * 44, py - 24], [px + e * 70, py - 18 + q], [px + e * 66, py - 11 + q], [px + e * 70, py - 4 + q], [px + e * 44, py - 6]]); g.closePath(); fill('#5a2f3c'); ink(RED, 0.95, 1.2); }
      unknown(px, py - 48, ramp(s, 2.6, 4), now, 16);
    },

    town({ s, now }) {
      const k = ramp(s, 0.3, 3.6), H = 96; sky(0.95); plane(H);
      // 上千户人家的城，一家一家的灯点起来；他在正中管事；头上那个圈是空的
      const N = []; for (let r = 0; r < 5; r++) { const y = 122 + r * 34, z = 0.42 + r * 0.075, gap = 48 + r * 7; for (let n = -15; n < 15; n++) { const x = 200 + n * gap + (r % 2) * gap * 0.5 + (RND[(n + 20) * 5 + r][0] - 0.5) * 10; if (Math.abs(x - 200) < 62 && r > 0 && r < 4) continue; if (x > L && x < R) N.push([x, y + (RND[(n + 20) * 5 + r][1] - 0.5) * 6, z]); } }
      for (const [x, y, z] of N) { const d = Math.hypot(x - 200, (y - 190) * 1.6), on = cl(k * 5.4 - d / 90); hut(x, y, z, on * 0.95); }
      glow(200, 200, 100, 70, GOLD, 0.35 * k); hall(200, 220, 0.6); mat(200, 238, 24); person(200, 224, 10, 0); ring(200, 224, 16, LAMP, 0.7, 1.2);
      for (const [n, [x, y]] of [[104, 160], [96, 214], [118, 262], [296, 160], [304, 214], [284, 262]].entries()) { const P = bez(200, 224, (x + 200) / 2, Math.min(y, 224) - 14, x, y, 14); line(P, cl(k * 2 - n * 0.12), LAMP, 0.85, 1.3); flow(P, now + n * 0.3, k, LAMP, 1, 2); }
      unknown(200, 140, ramp(s, 3, 4.6), now, 16);
    },

    court({ s, now }) {
      const F = 222, come = ramp(s, 0.2, 2.6), k = ramp(s, 2.4, 4.6); room(F, now);
      // 左：国君坐在台上；中间：他站着接待；右：外国来的客人，带着礼物
      block(56, F - 34, 48, F); mat(56, F - 40, 26, KING); light(56, F - 58, 10, KING, 1); g.beginPath(); g.ellipse(56, F - 78, 10, 3, 0, 0, TAU); ink(GOLD, 1, 1.6);
      const X = 178, Y = F - 24; mat(X, F + 6, 26); person(X, Y, 10.5, 0); ring(X, Y, 17, LAMP, 0.8, 1.3);
      for (const [n, [x, y]] of [[266, F - 14], [316, F + 6], [360, F - 14]].entries()) { const q = x + (1 - come) * 190; mat(q, y + 16, 17, PALE, 0.8); light(q, y, 8, LAMP, 0.95); if (n === 0) cloth(q + 2, y + 40, 24); else if (n === 1) ring(q + 2, y + 32, 6, LEAF, 1, 3.4); else jar(q, y + 48, 20); }
      for (const [n, [x, y]] of [[266, F - 14], [316, F + 6], [360, F - 14]].entries()) { const y0 = Y - 6 + n * 5, y1 = y - (n === 1 ? 0 : 12); wave(X + 18, y0, x - 14, y1, now + n, n % 2 ? LAMP : GOLD, 0.9, cl(k * 1.6 - n * 0.3), 3); }
      wave(X - 18, Y - 4, 74, F - 60, now, KING, 0.8, k, 2.4); unknown(X, Y - 52, ramp(s, 4, 5.6), now, 16);
    },

    ten({ s, now }) {
      const F = 212, a = ramp(s, 0.3, 1.6), b = ramp(s, 1.6, 3), c = ramp(s, 2.4, 5), low = ramp(s, 5.4, 7), A = [98, F - 14], B = [282, F - 26]; stage(now, F, [[-90, 1.6], [-230, 1.9], [-360, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]); mat(A[0], F + 4, 24, TEAL, 0.8); block(B[0], F - 8, 34, F + 4, LEAF); mat(B[0], F - 12, 24, LEAF, 0.9);
      // 各听到一件（从上面落下来的一点）；子贡由它推出两件，颜回推出十件
      for (const [x, y] of [A, B]) { const y0 = -20, y1 = lerp(y0, y - 9, a); seg(x, y0 - 40, x, y1, LAMP, 0.25 + 0.4 * (1 - b), 1.2); if (a < 1) light(x, y1, 4.5, GOLD, 1); }
      const fan = ([x, y], n, k, rr, c0) => { for (let m = 0; m < n; m++) { const t = -Math.PI / 2 + (n === 2 ? (m - 0.5) * 1.1 : ((m - 4.5) / 9) * 2.75), q = cl(k * (n === 2 ? 1.6 : 3.6) - (n === 2 ? m * 0.4 : m * 0.28)), r = rr + (n > 2 ? (m % 2) * 20 : 0); if (q > 0.01) { const ex = x + Math.cos(t) * r * q, ey = y + Math.sin(t) * r * q; seg(x + Math.cos(t) * 12, y + Math.sin(t) * 12, ex, ey, GOLD, 0.8, 1.4); light(ex, ey, 5, GOLD, q); ring(ex, ey, 8.5, c0, 0.8 * q, 1); } } };
      fan(A, 2, b, 62, TEAL); fan(B, 10, c, 76, LEAF); light(...A, 9.5, TEAL, 1); glow(...B, 90 * c, 70 * c, GOLD, 0.35 * c); light(...B, 10, LEAF, 1);
      // 孔子坐到子贡这一边：两个人都在低的这边
      const sx = lerp(-10, 48, low); if (low > 0.01) dim(low, () => { mat(sx, F + 20, 22); }); if (low > 0.01) sage(sx, F + 3, 9, now, low); if (low > 0.5) line([[60, F], [84, F - 9]], low * 2 - 1, GOLD, 0.9, 1.4);
    },

    rotten({ s, now }) {
      const F = 208, cut = ramp(s, 1.4, 3), drop = ramp(s, 3.6, 5.6); sky(0.12); dawn(0.72); glow(150, 6, 120, 100, GOLD, 0.6); ell(150, 6, 15, 15); fill('#ffe9b0'); rays(150, 6, 21, 29, 14, GOLD, 0.9, now * 0.1); hills(F - 6, L, R, 0.8); ground(F); for (const [x, z] of [[-130, 1.6], [-260, 1.9], [-370, 1.5], [540, 1.6], [660, 1.9], [780, 1.5]]) tree(x, F + 3, z, now);
      // 大白天，他在屋里的席上睡着：光暗暗的，一起一伏；案上的竹简没人动
      home(72, F + 6, 56, 58); mat(56, F, 28); light(56, F - 9 + Math.sin(now * 1.1) * 1.4, 7.5, COLD, 0.6 + 0.12 * Math.sin(now * 1.1)); for (let n = 0; n < 3; n++) { const t = mod(now * 0.16 + n / 3, 1); ring(62 + t * 14, F - 18 - t * 24, 1.6 + t * 3.4, COLD, 0.8 * Math.sin(Math.PI * t), 1); } desk(104, F - 9, 14, 13); slips(94, F - 9, 18, 10, 0);
      // 中间：烂木头，凿子一碰就碎；右边：脏土垒的墙，刷上去的泥一块块掉
      const LX = 212, LY = F + 22; path([[LX - 46, LY - 14], [LX - 20, LY - 17], [LX - 12, LY - 14 + 9 * cut], [LX, LY - 13 + 14 * cut], [LX + 10, LY - 15 + 7 * cut], [LX + 30, LY - 16], [LX + 44, LY - 13], [LX + 46, LY + 8], [LX + 20, LY + 11], [LX - 44, LY + 10]]); g.closePath(); fill('#4a3b30'); ink('190,150,110', 1, 1.4); ell(LX - 45, LY - 2, 6, 12); fill('#5e4a3a'); ink('190,150,110', 1, 1.2); ell(LX - 45, LY - 1, 3, 6.5); fill('#1d1716'); for (const [x, y, w] of [[-24, 0, 6], [22, -3, 5], [34, 3, 4], [-6, 5, 5]]) { ell(LX + x, LY + y, w, w * 0.6); fill('#1d1716'); ink('150,116,86', 0.9, 0.8); } for (let n = 0; n < 4; n++) seg(LX - 36 + n * 8, LY + 8 - n, LX - 10 + n * 14, LY + 7 - n * 0.6, '150,116,86', 0.6, 0.8);
      at(LX + 2, LY - 14 + 10 * cut - Math.abs(Math.sin(now * 5)) * 7 * (cut < 1 && cut > 0 ? 1 : 0.15), 0.35, () => { g.beginPath(); g.rect(-2.5, -34, 5, 16); fill(BROWN); ink(GOLD, 1, 1); path([[-3.5, -18], [3.5, -18], [2.6, 0], [-2.6, 0]]); g.closePath(); fill('#54648c'); ink(PALE, 1, 1); }); for (let n = 0; n < 20; n++) { const [p, q] = RND[n + 20]; ell(LX + (p - 0.5) * 66 * cut, LY + 14 + q * 12 - (1 - cut) * 12, 2.2, 1.5, p * 3); fill(`rgba(190,150,110,${cut})`); }
      const WX = 330; path([[WX - 40, F + 12], [WX - 38, F - 62], [WX - 24, F - 68], [WX - 4, F - 63], [WX + 16, F - 69], [WX + 38, F - 60], [WX + 42, F + 12]]); g.closePath(); fill('#3b322d'); ink('178,146,116', 1, 1.4); for (let n = 0; n < 60; n++) { const [p, q] = RND[n + 80]; ell(WX - 36 + p * 72, F - 56 + q * 62, 1.6, 1.1, p * 3); fill('rgba(150,120,92,0.75)'); }
      for (let n = 0; n < 6; n++) { const c = n % 3, r = Math.floor(n / 3), x = WX - 24 + c * 24, y = F - 44 + r * 26, d = cl(drop * 3 - (n * 0.37) % 1.5), fy = lerp(y, F + 14 + (n % 2) * 6, d * d); at(x + d * (c - 1) * 6, fy, d * (n % 2 ? 0.5 : -0.4), () => { path([[-11, -10], [9, -12], [12, 8], [-3, 11], [-12, 7]]); g.closePath(); fill('#aeb6cc'); ink(LAMP, 0.9, 1); }); }
    },

    deeds({ s, now }) {
      const F = 176, w = ramp(s, 0.3, 2), b = ramp(s, 1.6, 2.6) * (1 - ramp(s, 3.2, 4.2)), look = ramp(s, 4, 6.4), X = 228, Y = F + 22, KX = 340; stage(now, F, [[-90, 1.6], [-230, 1.9], [-360, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]);
      // 左：他说要种好的那块田，其实只种了一个角，锄头丢在地上
      path([[30, F + 14], [176, F + 14], [190, F + 78], [10, F + 78]]); g.closePath(); fill('#17253d'); ink(PALE, 0.8, 1.2); for (let r = 0; r < 4; r++) { const y = F + 26 + r * 15; seg(26 - r * 4, y + 2, 180 + r * 3, y + 2, PALE, 0.35, 0.8); if (r < 2) for (let n = 0; n < 4 - r; n++) sprout(38 + n * 13 - r * 4, y, 1); } seg(108, F + 62, 146, F + 40, '180,150,100', 1, 2.6); path([[143, F + 36], [155, F + 40], [150, F + 48], [146, F + 42]]); g.closePath(); fill('#54648c'); ink(PALE, 1, 1);
      // 说话的人：话说得又长又好听
      mat(X, Y + 14, 20, PALE, 0.8); light(X, Y - 2, 8.5, LAMP, 1); for (const q of [-6, 0, 6]) wave(X + 14, Y - 4 + q, KX - 16, Y - 6 + q, now + q, LAMP, 0.9 - 0.45 * look, w, 3);
      // 从前：听了话就信（整点亮起来）；现在：听了话，还要看过去，看那块田
      mat(KX, Y + 14, 24); glow(KX, Y - 4, 90 * b, 70 * b, GOLD, 0.6 * b); rays(KX, Y - 4, 20, 20 + 8 * b, 14, GOLD, b, now * 0.1);
      const P = bez(KX - 6, Y - 14, 220, 66, 104, F + 40, 30); line(P, look, GOLD, 1, 2.2); flow(P, now, look, GOLD, 3, 2.2); if (look > 0.6) { ell(100, F + 46, 92 * ramp(s, 5.8, 7), 38 * ramp(s, 5.8, 7)); ink(GOLD, 0.95, 1.8); } sage(KX, Y - 4, 9.5, now);
    },

    pulled({ s, now }) {
      const F = 220, k = ramp(s, 0.4, 3.4), X = 200, sway = Math.sin(now * 1.7) * 26 * k + Math.sin(now * 4.1) * 5 * k, x = X - 34 * k + sway * 0.6, y = F - 46 + 14 * k + Math.cos(now * 2.3) * 5 * k; sky(0.95); plane(118); for (const [q, z] of [[-90, 1.6], [-230, 1.9], [-360, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]) tree(q, 190, z, now);
      // 中间一根直直的木柱：站得直就在柱顶；他被想要的东西一根根线扯下来，东倒西歪
      block(X, F - 10, 30, F + 6); g.beginPath(); g.rect(X - 4, F - 86, 8, 76); fill('#26345a'); ink(GOLD, 0.9, 1.3); mat(X, F - 88, 12, GOLD, 0.8);
      const T = [[56, F - 2], [40, F - 52], [112, F + 26], [112, F - 72], [292, F - 74], [356, F - 48], [346, F - 4], [274, F + 32]];
      const yy = lerp(F - 104, y, k), xx = lerp(X, x, k); T.forEach(([tx, ty], n) => { const q = cl(k * 4 - n * 0.35); if (q > 0.01) { const P = bez(xx, yy, (xx + tx) / 2, (yy + ty) / 2 + 12, tx, ty, 14); line(P, q, RED, 0.85, 1.5); } });
      grain(56, F + 6, 24, 1); seg(24, F - 30, 24, F - 72, PALE, 0.95, 2); seg(56, F - 30, 56, F - 72, PALE, 0.95, 2); seg(20, F - 70, 60, F - 70, PALE, 0.95, 2); cowries(35, F - 69, 6); cowries(45, F - 69, 5); jar(112, F + 44, 28); desk(112, F - 66, 24, 14); cloth(112, F - 66, 34); cloth(109, F - 73, 27); desk(292, F - 66, 20, 14); ring(292, F - 74, 7.5, LEAF, 1, 4); desk(356, F - 42, 20, 14); bowl(356, F - 42, 10, 1, 1, now); hut(346, F + 8, 0.6, 1); cart(270, F + 48, 0.44, 0, 0);
      light(xx, yy, 10, LAMP, 1); ring(xx, yy, 16, RED, k * 0.9, 1.5);
    },

    load({ s, now }) {
      const F = 206, a = ramp(s, 0.3, 1.6), b = ramp(s, 2.2, 3.4), c = ramp(s, 3.6, 4.6) * (1 - ramp(s, 4.9, 5.9)), d = ramp(s, 6, 7.4), X = 196, Y = F + 14; stage(now, F, [[-90, 1.6], [-230, 1.9], [-360, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]);
      // 远处坡上一点金：两样都做得到的地方，他离那里还有一长段石阶
      path([[232, F + 2], [300, F - 60], [330, F - 96], [364, F - 98], [420, F - 60], [500, F + 2]]); g.closePath(); fill('#18244a'); ink(PALE, 0.85, 1.2); for (let n = 0; n < 9; n++) { const u = n / 8, x = lerp(248, 340, u), y = lerp(F - 8, F - 96, u); path([[x - 6, y + 4], [x + 6, y + 4], [x + 6, y + 10]]); ink(GOLD, 0.35 + 0.65 * d, 1.6); } glow(350, F - 112, 70, 54, GOLD, 0.35 + 0.4 * d); rays(350, F - 112, 10, 16, 12, GOLD, 0.4 + 0.6 * d, now * 0.1); light(350, F - 112, 6, GOLD, 0.5 + 0.5 * d);
      // 左边的人把一包重东西推过来，他不要；他也有一包，想推给右边的人，推了一半收回来
      mat(56, Y + 16, 20, PALE, 0.8); light(56, Y, 8.5, LAMP, 1); mat(334, Y + 16, 20, PALE, 0.8); light(334, Y, 8.5, LAMP, 1); mat(X, Y + 16, 24, TEAL, 0.8);
      bale(lerp(92, 148, a) - 34 * b, Y + 15, 30, 25, 1); for (const q of [-6, 0, 6]) seg(66, Y + q, lerp(80, 128, a) - 34 * b, Y + q, RED, 0.8 * a * (1 - b * 0.7), 1.5); g.beginPath(); g.arc(X, Y, 26, Math.PI * 0.68, Math.PI * 1.32); ink(TEAL, b, 2.6);
      bale(246 + 44 * c, Y + 15, 26, 21, 1); if (c > 0.02) for (const q of [-5, 5]) seg(212, Y + q, 230 + 44 * c, Y + q, TEAL, c, 1.4); light(X, Y, 10, TEAL, 1);
      if (d > 0.01) { g.setLineDash([4, 5]); line(bez(X + 6, Y - 14, 226, F - 74, 338, F - 114, 18), d, TEAL, 0.9, 1.4); g.setLineDash([]); }
    },

    heard({ s, now }) {
      const F = 216, a = ramp(s, 0.4, 2.6), b = ramp(s, 3, 5.4), KX = 200, KY = F - 18, S = [[60, F + 12], [116, F + 28], [286, F + 28], [342, F + 12]]; stage(now, F, FAR, 1);
      // 上：天道（一圈圈慢慢转的星）和人的本性；孔子朝那里的话是虚线，到半路就淡了，没有一句落到学生这边
      for (let r = 0; r < 4; r++) for (let n = 0; n < 7 + r * 3; n++) { const t = (n / (7 + r * 3)) * TAU + now * 0.05 * (1 + r * 0.1) + r, x = 200 + Math.cos(t) * (44 + r * 40), y = 30 + Math.sin(t) * (18 + r * 15); if (y < 104) { ell(x, y, 1.5 + (n % 3) * 0.4, 1.5 + (n % 3) * 0.4); fill(`rgba(${LAMP},${0.35 + 0.6 * b})`); } } for (let r = 0; r < 4; r++) { ell(200, 30, 44 + r * 40, 18 + r * 15); ink(LAMP, 0.14 + 0.16 * b, 0.8); }
      if (b > 0.01) { g.setLineDash([3, 7]); for (const [x] of S) { const P = bez(200 + (x - 200) * 0.3, 74, x, 90, lerp(200, x, 0.9), 128, 14); line(P, b, LAMP, 0.6, 1.3); } g.setLineDash([]); }
      // 下：诗书礼乐，竹简、鼎、陶罐摆在面前，话（金色的波纹）一句句到学生耳边
      desk(KX, F + 14, 60, 18); slips(148, F + 14, 44, 19, a); ding(218, F + 14, 0.6); at(238, F + 12, 0, () => { for (let n = 0; n < 5; n++) seg(2 + n * 4, -2, 2 + n * 4, -20 + n * 2, GOLD, 0.95, 2.4); seg(0, -8, 20, -6, PALE, 0.9, 1); });
      for (const [n, [x, y]] of S.entries()) { const e = x < 200 ? -1 : 1; mat(x, y + 15, 17, PALE, 0.8); wave(KX + e * 18, KY + 2, x - e * 12, y - 4, now + n, GOLD, 0.95, cl(a * 1.4 - n * 0.1), 3); light(x, y, n ? 7.5 : 8.5, n ? LAMP : TEAL, 1); }
      sage(KX, KY, 10, now);
    },

    more({ s, now }) {
      const F = 168, work = 0.52 * cl(s / 7), a = ramp(s, 2.4, 4.4), sh = Math.sin(now * 16) * 1.5 * a; stage(now, F, [[-90, 1.3], [-230, 1.6], [-360, 1.3], [520, 1.3], [650, 1.6], [770, 1.3]]);
      // 先听到的一条（竹简插在田头）还没做完：田只种了一半，他急急忙忙往下种
      path([[36, F + 16], [364, F + 16], [384, F + 90], [16, F + 90]]); g.closePath(); fill('#17253d'); ink(PALE, 0.8, 1.2); const tot = 4 * 18; for (let n = 0; n < tot; n++) { const r = Math.floor(n / 18), c = r % 2 ? 17 - (n % 18) : n % 18, y = F + 32 + r * 17, x = lerp(44 - r * 5, 356 + r * 5, c / 17); if (c === 0) seg(40 - r * 5, y + 2, 360 + r * 5, y + 2, PALE, 0.35, 0.8); if (n < work * tot) sprout(x, y, 1.15); }
      slip(30, F + 2, 9, 38, 1); const n = work * tot, r = Math.floor(n / 18), u = (n % 18) / 17, x = r % 2 ? lerp(356 + r * 5, 44 - r * 5, u) : lerp(44 - r * 5, 356 + r * 5, u), y = F + 20 + r * 17 - Math.abs(Math.sin(now * 8)) * 4;
      // 新的一条条又从右上方来了，他缩着，怕它们落下来
      for (let m = 0; m < 5; m++) { const q = cl(a * 1.6 - m * 0.14), bx = lerp(420, 128 + m * 50, q), by = lerp(-60, 92 + (m % 2) * 24, q) + Math.sin(now * 1.4 + m) * 3; if (q > 0.01) { glow(bx, by, 24, 24, GOLD, 0.4 * q); slip(bx, by, 9, 38, 0.85, 0.5 - m * 0.08); for (const e of [-1, 1]) seg(bx + 12 + e * 4, by - 24 + e * 3, bx + 26 + e * 4, by - 44 + e * 3, GOLD, 0.6 * q, 1.1); } }
      light(x + sh, y, 9.5, LAMP, 1); if (a > 0.02) { g.beginPath(); g.arc(x + sh, y, 17, -Math.PI * 0.92, -Math.PI * 0.08); ink(LAMP, a, 2.4); }
    },

    below({ s, now }) {
      const F = 226, k = ramp(s, 0.5, 3.4), ask = ramp(s, 3.2, 4.4), get = ramp(s, 4.2, 6.6); room(F, now);
      // 右：高台上是他的席；他自己一级一级走下来，坐到最低的席子对面请教
      block(326, F - 88, 58, F); mat(326, F - 94, 30, GOLD, 0.8); for (let n = 0; n < 5; n++) { g.beginPath(); g.rect(200 + n * 14, F - 17.6 * (n + 1), 70 - n * 14, 17.6); fill('#1f2a4a'); ink(PALE, 0.85, 1.1); }
      const P = [[322, F - 97], [274, F - 97], [261, F - 88], [247, F - 70], [233, F - 53], [219, F - 35], [205, F - 28], [172, F - 8]], [x, y0] = along(P, k), y = y0 - Math.abs(Math.sin(k * 6 * Math.PI)) * 6 * (k < 1 ? 1 : 0);
      if (k > 0.05) { line(P, k, GOLD, 0.55, 1.2); } mat(172, F + 8, 22, GOLD, 0.8);
      const M = [[112, F - 2, 7], [64, F + 12, 6.4], [38, F - 6, 5.6]]; for (const [n, [mx, my, r]] of M.entries()) { mat(mx, my + 14, 16, PALE, 0.6); light(mx, my, r, LAMP, 1); const A = bez(x - 6, y - 6, (x + mx) / 2, y - 40 - n * 14, mx + 4, my - 8, 16), B = bez(mx + 4, my + 4, (x + mx) / 2, my + 26 + n * 6, x - 6, y + 6, 16); line(A, cl(ask * 1.4 - n * 0.2), PALE, 0.7, 1.1); const q = cl(get * 1.4 - n * 0.2); line(B, q, GOLD, 0.95, 1.6); flow(B, now + n * 0.3, q, GOLD, 2, 2.2); }
      glow(x, y, 90 * get, 70 * get, GOLD, 0.6 * get); rays(x, y, 18, 18 + 7 * get, 14, GOLD, get, now * 0.1); person(x, y, 10, get); ring(x, y, 15.5, GOLD, 0.8, 1.2);
    },

    four({ s, now }) {
      const k = [0.2, 1.9, 3.6, 5.3].map((q) => ramp(s, q, q + 1.6)), H = 94, X = 200, Y = 172; sky(0.95); plane(H); for (const [x, y, z] of [[-60, 160, 1.3], [-200, 210, 1.7], [-340, 150, 1.2], [480, 160, 1.3], [610, 210, 1.7], [750, 150, 1.2]]) tree(x, y, z, now);
      // 正中：自己坐得端端正正，光稳稳的，不摇
      mat(X, Y + 18, 30); glow(X, Y, 100 * k[0], 80 * k[0], GOLD, 0.5 * k[0]); rays(X, Y, 24, 24 + 8 * k[0], 16, GOLD, k[0]);
      // 上：侍奉君主；左下：给百姓粮食；右下：叫百姓种田，有人种，也有人歇着
      hall(314, 136, 0.62); light(314, 114, 7, KING, 1); { const P = bez(X + 12, Y - 8, 250, 176, 306, 142, 16); line(P, k[1], GOLD, 0.95, 1.8); flow(P, now, k[1], GOLD, 2, 2.2); mat(300, 152, 13, GOLD, k[1]); }
      hut(60, 200, 0.74, 0.3 + 0.7 * k[2]); hut(112, 214, 0.74, 0.3 + 0.7 * k[2]); { const P = bez(X - 12, Y + 2, 160, 166, 92, 222, 16); line(P, k[2], GOLD, 0.95, 1.8); flow(P, now, k[2], '255,226,160', 3, 2.2); } grain(76, 240, 21, k[2]); grain(122, 246, 17, k[2]); for (const [x, y] of [[40, 232], [98, 252], [146, 238]]) light(x, y, 6, LAMP, 0.6 + 0.4 * k[2]);
      path([[236, 206], [376, 206], [392, 258], [226, 258]]); g.closePath(); fill('#17253d'); ink(PALE, 0.8, 1.1); for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) { const y = 221 + r * 15, x = lerp(244 - r * 4, 366 + r * 5, n / 8); if (n === 0) seg(238 - r * 3, y + 2, 376 + r * 5, y + 2, PALE, 0.3, 0.7); if (n / 9 < k[3] * 1.1 - r * 0.05) sprout(x, y, 0.95); } { const P = bez(X + 10, Y + 6, 232, 180, 262, 206, 14); line(P, k[3], GOLD, 0.95, 1.8); flow(P, now, k[3], GOLD, 2, 2.2); } light(lerp(248, 352, k[3]), 212, 6, LAMP, 1); light(lerp(240, 330, k[3]), 240, 6.4, LAMP, 1);
      sage(X, Y, 11, now);
    },

    years({ s, now }) {
      const F = 214, k = cl(s / 7), n = k * 6, A = [146, F - 2], B = [254, F - 2]; sky(1); { const t = mod(k * 3, 1); if (k < 1) moon(-60 + 520 * t, 70 - 70 * Math.sin(Math.PI * t), Math.sin(Math.PI * t)); else moon(330, 14, 0.9); } hills(F - 6, L, R, 0.85); ground(F); for (const [x, z] of [[-90, 1.6], [-230, 1.9], [-360, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]) tree(x, F + 3, z, now);
      // 一年一年过去：小树长成大树，两个人还坐在一起；中间的线一年多一条，朋友对他的敬重一年比一年亮
      tree(200, F + 1, lerp(0.35, 3, ease(k)), now); mat(A[0], F + 16, 26); mat(B[0], F + 16, 26, PALE, 0.8); desk(200, F + 12, 22, 14); bowl(190, F + 12, 7, 0.8, 1, now); bowl(210, F + 12, 7, 0.8, 1, now);
      for (let m = 0; m < 6; m++) { const q = cl(n - m); if (q > 0.01) { line(bez(B[0] - 6, B[1] - 6, 200, F - 34 - m * 9, A[0] + 6, A[1] - 6, 20), q, GOLD, 0.9, 1.5); } } ring(A[0], A[1], 16.5, GOLD, 0.8, 1 + 3 * k); rays(A[0], A[1], 22, 22 + 12 * k, 16, GOLD, k, now * 0.05);
      glow(...A, 110 * k, 84 * k, GOLD, 0.6 * k); light(...A, 10, GOLD, 1); light(...B, 9, LAMP, 1);
    },

    turtle({ s, now }) {
      const F = 232, a = ramp(s, 0.6, 4.4), b = ramp(s, 2.2, 4.6), c = ramp(s, 4.4, 6); sky(0.9); hills(F - 6, L, R, 0.85); ground(F); for (const [x, z] of [[-60, 1.7], [-200, 1.9], [-340, 1.5], [470, 1.7], [610, 1.9], [750, 1.5]]) tree(x, F + 3, z, now);
      // 屋顶、梁、梁上的短柱（画水草）、柱顶的斗拱（雕成山）
      g.beginPath(); g.rect(44, 92, 312, F - 98); fill('#10182f'); g.beginPath(); g.rect(24, F - 8, 352, 12); fill('#1a2544'); ink(PALE, 0.9, 1.2); path([[4, 74], [70, -4], [330, -4], [396, 74]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.5); path([[84, 72], [118, 12], [282, 12], [316, 72]]); g.closePath(); fill('#10182f'); ink(PALE, 0.7, 1); for (const [p, q] of [[4, 84], [396, 316]]) for (let n = 1; n < 6; n++) seg(lerp(p, q, n / 6), 73, lerp(p < 200 ? 70 : 330, p < 200 ? 118 : 282, n / 6), lerp(-3, 11, n / 6), PALE, 0.35, 0.7);
      for (const y of [72, 38]) { const w = y === 72 ? 178 : 82; g.beginPath(); g.rect(200 - w, y, w * 2, 8); fill('#2a3960'); ink(GOLD, 0.9, 1.2); }
      for (const x of [140, 200, 260]) { const y0 = x === 200 ? 12 : 46, y1 = x === 200 ? 38 : 72; g.beginPath(); g.rect(x - 9, y0, 18, y1 - y0); fill('#26345a'); ink(GOLD, 0.9, 1.1); for (const e of [-4.5, 0, 4.5]) { const P = Array.from({ length: 10 }, (_, m) => [x + e + Math.sin(m * 0.9 + e + now * 0.8) * 1.6, y1 - 2 - m * (y1 - y0 - 5) / 9]); line(P, a, LEAF, 1, 1.4); } }
      for (const x of [62, 140, 260, 338]) { g.beginPath(); g.rect(x - 5, 104, 10, F - 112); fill('#2a3960'); ink(PALE, 0.9, 1.2); path([[x - 9, 106], [x + 9, 106], [x + 22, 82], [x - 22, 82]]); g.closePath(); fill('#26345a'); ink(GOLD, 0.95, 1.2); path([[x - 18, 84], [x - 11, 93], [x - 7, 88], [x, 101], [x + 7, 88], [x + 11, 93], [x + 18, 84]].map(([p, q]) => [p, 185 - q])); ink(GOLD, a, 1.5); }
      // 屋里不是人，是一只占卜用的大龟
      glow(200, F - 40, 120 * b, 70 * b, GOLD, 0.45 * b); block(200, F - 28, 70, F - 8, GOLD); at(200, F - 30, 0, () => { const h = Math.sin(now * 0.9) * 2 * (0.4 + 0.6 * c); for (const [x, r] of [[-34, 0.5], [32, -0.5]]) { ell(x, -5, 11, 6, r); fill('#3f5a4e'); ink(LEAF, 0.95, 1.2); } path([[-48, -8], [-60, -3], [-46, -3]]); g.closePath(); fill('#3f5a4e'); ink(LEAF, 0.95, 1.1); g.beginPath(); g.moveTo(38, -14); g.quadraticCurveTo(52, -14, 56, -24 + h); g.quadraticCurveTo(66, -30 + h, 72, -21 + h); g.quadraticCurveTo(70, -13 + h, 60, -13 + h); g.quadraticCurveTo(52, -4, 38, -5); g.closePath(); fill('#3f5a4e'); ink(LEAF, 0.95, 1.3); ell(66, -22 + h, 1.2, 1.2); fill('#0b1122'); g.beginPath(); g.moveTo(-50, -8); g.bezierCurveTo(-44, -56, 40, -56, 48, -8); g.closePath(); fill('#5a4a22'); ink(GOLD, 1, 1.8); path([[-13, -36], [13, -36], [20, -24], [12, -13], [-12, -13], [-20, -24]]); g.closePath(); ink(GOLD, 0.95, 1.3); for (const [x0, y0, x1, y1] of [[-13, -36, -16, -43], [13, -36, 16, -43], [20, -24, 38, -29], [-20, -24, -39, -29], [12, -13, 17, -8], [-12, -13, -17, -8]]) seg(x0, y0, x1, y1, GOLD, 0.95, 1.2); seg(-51, -7, 49, -7, GOLD, 1, 2.2); });
    },

    thrice({ s, now }) {
      const F = 222, u = cl(s / 6.2), W = [84, 188, 292], T = F - 58; room(F, now);
      // 三次走上宰相的席，三次走下来：光一直一样亮，没有变过
      const P = [[18, F - 12]]; W.forEach((x) => { P.push([x - 40, F - 12], [x - 30, F - 38], [x - 18, T - 18], [x + 18, T - 18], [x + 30, F - 38], [x + 42, F - 12]); }); P.push([356, F - 12]);
      W.forEach((x) => { path([[x - 38, F], [x - 38, F - 20], [x - 28, F - 20], [x - 28, F - 40], [x - 20, F - 40], [x - 20, T], [x + 20, T], [x + 20, F - 40], [x + 28, F - 40], [x + 28, F - 20], [x + 38, F - 20], [x + 38, F]]); g.closePath(); fill('#1a2544'); ink(PALE, 0.9, 1.2); mat(x, T - 4, 13); });
      line(P, u, LAMP, 0.6, 1.3); const [x, y] = along(P, u);
      // 每次下来，都把自己任内的竹简交给新上来的那个人
      W.forEach((wx, n) => { const q = cl((u * (P.length - 1) - (5 + n * 6)) / 1.6); if (q > 0.01) { light(wx - 9, T - 17, 7, LAMP, q * 0.7); slips(lerp(wx + 40, wx + 1, q), lerp(F, T - 7, q), 11, 15, 0.9); } });
      person(x, y, 10, 0); ring(x, y, 16, LAMP, 0.8, 1.2); unknown(200, 84, ramp(s, 5.8, 7.4), now, 17);
    },

    leave({ s, now }) {
      const k = cl((s - 0.8) / 6.2), H = 124, C = [[70, 0.62], [212, 0.5], [336, 0.5]]; sky(0.9); plane(H); for (const [x, y, z] of [[-60, 150, 1.1], [-200, 190, 1.5], [-340, 146, 1.1], [142, 136, 0.6], [276, 136, 0.6], [480, 150, 1.1], [610, 200, 1.6], [750, 150, 1.1]]) tree(x, y, z, now);
      track([[L, 236], [40, 234], [140, 240], [250, 234], [R, 240]], 14); for (const [x] of C) track([[x, 162], [x + 6, 200], [x + 2, 234]], 9);
      // 左：齐国，国君被杀（紫光只剩一圈），掌权的是红的；四十匹马都留在栏里
      C.forEach(([x, z], n) => { glow(x, 142, 60, 44, RED, 0.5); hall(x, 164, z); light(x + (n ? 0 : 12), 142, 7, RED, 1); }); ring(56, 142, 6, KING, 1, 1.8);
      for (let r = 0; r < 2; r++) for (let n = 0; n < 3; n++) horse(26 + n * 40 + r * 14, 194 + r * 19, 0.38, 0.6 + n * 0.15, 1); for (const y of [196, 204]) seg(-2, y + 14, 134, y + 14, PALE, 0.8, 1.4); for (let x = -2; x <= 134; x += 17) seg(x, 202, x, 222, PALE, 0.9, 2);
      // 他一个人走：到第二国，那里掌权的也是红的，又走；第三国也是，又走
      const P = [...bez(74, 226, 110, 246, 208, 238, 12), ...bez(214, 234, 218, 210, 212, 190, 8), ...bez(212, 190, 220, 220, 232, 238, 8), ...bez(236, 238, 290, 236, 334, 234, 8), ...bez(338, 230, 342, 210, 336, 190, 8), ...bez(336, 190, 346, 224, 372, 238, 8)], [x, y] = along(P, k); line(P, k, LAMP, 0.8, 1.5);
      light(x, y - 4, 9, LAMP, 1); ring(x, y - 4, 15, LAMP, 0.8, 1.2); unknown(200, 62, ramp(s, 6, 7.4), now, 17);
    },

    think({ s, now }) {
      const H = 104, u = cl(s / 6.6), v = cl((s - 3) / 3); sky(0.95); plane(H); for (const [x, y, z] of [[-60, 160, 1.3], [-200, 210, 1.7], [-340, 150, 1.2], [480, 160, 1.3], [610, 210, 1.7], [750, 150, 1.2]]) tree(x, y, z, now);
      // 上：要做的事（河上的桥搭好了）就在前面，他绕了三圈才走过去；下：绕两圈就过去
      const row = (y, n, k, c, r) => { const Q = [[-10, y], [40, y]]; for (let m = 0; m < n; m++) { const cx = 84 + m * 62; for (let q = 0; q <= 26; q++) { const t = (q / 26) * TAU; Q.push([cx + Math.sin(t) * 22 + (q / 26) * 10 - 5, y - 17 + Math.cos(t) * 17]); } } Q.push([84 + (n - 1) * 62 + 30, y], [286, y], [372, y]); path(Q); ink(PALE, 0.22, 1.2); line(Q, k, c, 0.95, 1.9); const [x, y1] = along(Q, k); if (c === GOLD) sage(x, y1 - 3, r, now); else light(x, y1 - 3, r, c, 1); };
      path([[288, H], [312, H], [344, 700], [286, 700]]); g.closePath(); fill('#12244c'); path([[288, H], [287, 700]]); ink(PALE, 0.7, 1.1); path([[312, H], [336, 700]]); ink(PALE, 0.7, 1.1); for (let n = 0; n < 9; n++) seg(294, 118 + n * 20 + Math.sin(now + n) * 2, 306 + n * 1.2, 118 + n * 20 + Math.sin(now + n) * 2, LAMP, 0.5, 1); for (const y of [168, 246]) { g.beginPath(); g.rect(276, y + 3, 60, 8); fill(BROWN); ink(GOLD, 0.95, 1.2); for (let q = 282; q < 336; q += 7) seg(q, y + 4, q, y + 10, GOLD, 0.5, 0.8); }
      row(168, 3, u, LAMP, 8.5); row(246, 2, v, GOLD, 8);
    },

    fool({ s, now }) {
      const F = 218, bad = ramp(s, 3, 4.6), X = 200, rise = ramp(s, 0.3, 2), T = F - 62 * rise * (1 - bad); stage(now, F); glow(200, 90, 420 * bad, 200 * bad, RED, 0.45 * bad);
      // 太平时：他亮，别人也亮得到一样高；乱起来：别人照旧亮着、冒火，只有他暗下来，像块石头
      const O = [[52, 38], [118, 44], [282, 42], [348, 36]]; O.forEach(([x, h], n) => { const top = F - h * ramp(s, 0.9 + n * 0.2, 2.6); block(x, (top + F) / 2, 33, F + 2); block(x, top, 22, (top + F) / 2); mat(x, top - 4, 16, PALE, 0.8); const jx = Math.sin(now * 13 + n * 2) * 2 * bad; person(x + jx, top - 19, 8.5, (1 - bad) * ramp(s, 1.4, 2.8)); if (bad > 0.02) { light(x + jx, top - 19, 8.5, RED, bad * 0.75); cross(x + jx, top - 20, bad, now + n); ge(x + (n < 2 ? 20 : -20), top, 46, n < 2 ? 0.1 : -0.1, RED, bad); } });
      if (F - T > 3) block(X, T, 24, F + 2); if (rise * (1 - bad) > 0.05) mat(X, T - 4, 15);
      for (const [dx, dy, w, h] of [[-46, 24, 13, 13], [38, 28, 16, 15], [-12, 34, 10, 9]]) dim(0.35 + 0.65 * bad, () => { path([[X + dx - w, F + dy], [X + dx - w * 0.7, F + dy - h], [X + dx + w * 0.4, F + dy - h * 1.15], [X + dx + w, F + dy]]); g.closePath(); fill('#2a3558'); ink(PALE, 0.8, 1.1); });
      const y = lerp(T - 19, F + 16, bad); glow(X, y, 90 * (1 - bad), 70 * (1 - bad), GOLD, 0.6 * (1 - bad)); light(X, y, 10, GOLD, 1 - bad); if (bad > 0.01) { light(X, y, 11, '176,190,218', bad * 0.95); }
    },

    homeward({ s, now }) {
      const F = 206, call = ramp(s, 0.2, 2.6), k = ramp(s, 2.4, 6); stage(now, F, [[-90, 1.6], [-230, 1.9], [520, 1.6], [650, 1.9], [770, 1.5]]);
      // 左：他在陈国，车停着，头朝家乡；右：家乡的年轻人，光一个个往高处窜
      track(bez(L, F + 40, 60, F + 30, 330, F + 26, 26).concat([[R, F + 30]]), 13); cart(64, F + 36, 0.8, 0.4, 0); hut(262, F + 4, 0.7, 1); hut(330, F + 6, 0.8, 1); hut(378, F + 2, 0.6, 1);
      const P = bez(70, F - 6, 150, F - 80, 246, F - 20, 24); line(P, call, GOLD, 0.95, 1.8); flow(P, now, call, GOLD, 3, 2.2); sage(60, F - 4, 9, now);
      // 一人扯着一匹织得很漂亮的锦，越扯越长，长短宽窄都没裁过，边上还挂着线头
      const Cs = [[LEAF, '#24483f'], [PINK, '#56304a'], [ORA, '#573f2c']]; for (let n = 0; n < 3; n++) { const q = cl(k * 1.4 - n * 0.18), [c, dark] = Cs[n], x0 = 246 + n * 44, h = [118, 168, 140][n] * q, w = [13, 16, 12][n], cx = (u) => x0 + Math.sin(u * 4.2 + n * 1.7 + Math.sin(now * 0.8 + n) * 0.12) * 17 * u, cy = (u) => F + 12 - u * h; if (h > 3) { const A = [], B = []; for (let m = 0; m <= 24; m++) { const u = m / 24; A.push([cx(u) - w, cy(u) + Math.sin(u * 5) * 4]); B.push([cx(u) + w, cy(u) - Math.sin(u * 5) * 4]); } path([...A, ...B.slice().reverse()]); g.closePath(); fill(dark); ink(c, 1, 1.4); const rows = Math.floor(h / 13); for (let m = 0; m < rows; m++) { const u = (m + 0.6) / rows, x = cx(u), y = cy(u), z = w * 0.62; if (m % 2) { path([[x, y - 5], [x + z, y], [x, y + 5], [x - z, y]]); g.closePath(); ink(c, 0.95, 1.2); fill(`rgba(${c},0.75)`); } else path([[x - w + 2, y + 3], [x - w / 2, y - 3], [x, y + 3], [x + w / 2, y - 3], [x + w - 2, y + 3]]), ink(SHELL, 0.85, 1.1); } for (let m = 0; m < 7; m++) { const x = cx(1) - w + (m / 6) * w * 2, y = cy(1) + lerp(1, -1, m / 6) * Math.sin(5) * 4; seg(x, y, x + Math.sin(now * 2 + m) * 2, y - 4 - RND[m + n * 7][0] * 11, c, 0.95, 1.1); } } for (const e of [-1, 1]) light(cx(1) + e * (w + 9), F + 6 - h + e * 5 + Math.sin(now * 2.6 + n + e) * 3, 6.4, LAMP, 1); }
    },

    oldred({ s, now }) {
      const F = 208, k = ramp(s, 1.6, 5.2), calm = ramp(s, 4.8, 6.8), A = [172, F - 2], B = [214, F + 6]; stage(now, F);
      // 别人从前的过错（红的旧印子）散在他们身边的地上；风一过，沙一样吹走，他们没有一样捡起来
      for (let n = 0; n < 16; n++) { const [p, q] = RND[n + 30], x = 118 + p * 160, y = F + 22 + q * 38, d = cl(k * 1.7 - (x - 118) / 230); if (d < 1) for (let m = 0; m < 6; m++) { const [e, f] = RND[n * 6 + m + 100], w = d * (90 + e * 120); ell(x + (e - 0.5) * 10 + w, y + (f - 0.5) * 6 - d * 40 * f, 2 - d, 1.4 - d * 0.6); fill(`rgba(${RED},${1 - d})`); } }
      for (let n = 0; n < 7; n++) { const u = mod(now * 0.35 + n * 0.143, 1), y = F - 60 + n * 17; path(bez(20 + u * 240, y, 70 + u * 240, y - 12, 120 + u * 240, y + 2, 12)); ink(PALE, 0.65 * Math.sin(Math.PI * u) * (0.25 + 0.75 * (k > 0 && k < 1 ? 1 : 0.2)), 1.2); }
      // 旁边的人和他们之间：红线（怨恨）一条条淡掉，慢慢坐近
      const O = [[36, F + 4, 78], [62, F + 40, 104], [364, F + 4, 312], [336, F + 40, 290]]; O.forEach(([x0, y, x1]) => { const x = lerp(x0, x1, calm), T = x < 200 ? A : B; const Q = Array.from({ length: 9 }, (_, m) => [lerp(x + (x < 200 ? 10 : -10), T[0] + (x < 200 ? -14 : 14), m / 8), lerp(y, T[1], m / 8) + (m % 2 ? 4 : -4) * (m && m < 8 ? 1 : 0)]); path(Q); ink(RED, 0.95 * (1 - k), 1.6); line(bez(x, y - 4, (x + T[0]) / 2, y - 24, T[0], T[1] - 4, 14), calm, GOLD, 0.85, 1.4); mat(x, y + 14, 15, PALE, 0.7); light(x, y, 7.5, LAMP, 1); });
      mat((A[0] + B[0]) / 2, F + 18, 42); glow(193, F, 120, 80, GOLD, 0.4 + 0.2 * calm); light(...A, 10, GOLD, 1); light(...B, 9, GOLD, 1); ring(...A, 16, GOLD, 0.8, 1.2); ring(...B, 14.5, GOLD, 0.8, 1.2);
    },

    vinegar({ s, now }) {
      const F = 204, ask = ramp(s, 0.3, 1.4), go = ramp(s, 1.8, 3.4), back = ramp(s, 3.8, 5.4), give = ramp(s, 5.6, 7), HX = 196, D = [172, F + 34]; stage(now, F, [[-90, 1.6], [-230, 1.9], [-360, 1.5], [110, 1.1], [520, 1.6], [650, 1.9], [770, 1.5]]);
      // 中间是他的家，自己的醋罐倒扣着，是空的；右边是邻居家，罐子满满排着
      home(HX, F, 40, 50); at(218, F - 22, Math.PI, () => jar(0, 0, 22, 0.8)); home(326, F, 42, 50); for (const [x, h] of [[300, 24], [350, 26]]) { jar(x, F, h); ell(x, F - h, h * 0.15, 2); fill(`rgba(${ORA},1)`); }
      light(326, F - 14, 7.5, LAMP, 1);
      // 讨醋的人在门前等；他不说没有，从屋后绕一个弯去邻居家讨来，再拿给人家
      const P = [...bez(D[0], D[1], 196, F + 84, 262, F + 60, 14), ...bez(262, F + 60, 312, F + 40, 322, F - 4, 14)], u = go * (1 - back); if (go > 0.01) line(P, back > 0 ? 1 : go, PINK, 0.9, 1.7); const [x, y] = along(P, u);
      mat(62, F + 48, 20, PALE, 0.8); light(66, F + 32, 8, LAMP, 1); wave(80, F + 30, 156, F + 32, now, LAMP, 0.9 * (1 - back), ask, 3);
      const jx = back > 0 || go > 0.98 ? lerp(x - 14, 92, give) : -999; if (jx > 0) { jar(jx, lerp(y + 8, F + 48, give), 22); glow(jx, lerp(y - 2, F + 38, give), 26, 26, ORA, 0.4); } if (give > 0.02) line([[D[0] - 12, D[1]], [106, F + 36]], give, PALE, 0.8, 1.3); light(x, y, 9, LAMP, 1);
    },

    flatter({ s, now }) {
      const F = 214, k = ramp(s, 0.3, 2.6), away = ramp(s, 3, 5), bow = Math.abs(Math.sin(now * 2.2)), X = 92, T = [206, F - 4]; stage(now, F);
      // 左：讨好的人（粉），一躬接一躬，话甜得满天飘，东西一样样捧上去
      mat(X, F + 18, 26, PINK, 0.8); glow(X, F, 90 * k, 70 * k, PINK, 0.6 * k); for (let n = 0; n < 5; n++) wave(X + 14, F - 10 + n * 5, T[0] - 18, F - 34 + n * 14, now * 1.3 + n, PINK, 0.9, cl(k * 1.5 - n * 0.12), 4); for (let n = 0; n < 9; n++) { const t = mod(now * 0.2 + n / 9, 1), a = k * Math.sin(Math.PI * t), x = X - 30 + n * 14, y = F - 30 - t * 60; for (let m = 0; m < 5; m++) { const q = (m / 5) * TAU + n; ell(x + Math.cos(q) * 3, y + Math.sin(q) * 3, 1.9, 1.9); fill(`rgba(${PINK},${0.85 * a})`); } }
      const by = F - 4 + bow * 15 * k; light(X + bow * 5 * k, by, 9, PINK, 1); for (let n = 1; n < 4; n++) { g.beginPath(); g.arc(X, F - 4 + 12, 14 + n * 5, -1.15, -0.25); ink(PINK, 0.55 * k * (1 - n * 0.2), 1.3); }
      mat(T[0], F + 18, 22, PALE, 0.8); light(...T, 9, LAMP, 1);
      // 右：左丘明和孔子都背过身去，隔开一道弧，走远一点
      for (const [n, [x, y, r]] of [[292, F + 2, 9.5], [330, F + 16, 9.5]].entries()) { const q = x + 20 * away; mat(q, y + 16, 21); if (away > 0.01) { g.beginPath(); g.arc(q, y, 23, Math.PI * 0.68, Math.PI * 1.32); ink(GOLD, away, 2.6); } sage(q, y, r, now + n); }
    },

    hidden({ s, now }) {
      const F = 204, k = ramp(s, 0.3, 2), red = ramp(s, 2.4, 4.6), away = ramp(s, 4.8, 6.6), A = [88, F - 4], B = [190, F - 4]; stage(now, F, [[-90, 1.6], [-230, 1.9], [-360, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]);
      // 面上：两个人一起吃饭，有说有笑（粉线）；席子底下：地里压着一团没灭的红火，根一条条伸到对方脚下
      path([[44, F + 24], [232, F + 24], [246, F + 74], [30, F + 74]]); g.closePath(); fill('#0a1020'); ink(PALE, 0.6, 1); g.save(); path([[44, F + 24], [232, F + 24], [246, F + 74], [30, F + 74]]); g.closePath(); g.clip(); glow(A[0], F + 48, 70 * red, 40 * red, RED, 0.9 * red); for (let n = 0; n < 5; n++) { const P = Array.from({ length: 14 }, (_, m) => { const u = m / 13; return [A[0] + 6 + u * (104 + n * 6), F + 48 + (n - 2) * 9 * u + Math.sin(u * 9 + n * 2) * 3]; }); line(P, red, RED, 0.9, 1.6); } for (let n = 0; n < 9; n++) { const [p, q] = RND[n + 70]; ell(A[0] - 13 + p * 26, F + 41 + q * 14, 4.4, 3); fill(`rgba(${RED},${red * (0.65 + 0.35 * Math.sin(now * 3 + n))})`); } g.restore();
      line([[A[0], F + 16], [A[0], F + 38]], red, RED, 0.95, 1.8);
      mat(A[0], F + 14, 26); mat(B[0], F + 14, 26, PALE, 0.8); desk(139, F + 2, 20, 14); bowl(130, F + 2, 7, 0.9, 1, now); bowl(148, F + 2, 7, 0.9, 1, now); { const P = bez(A[0] + 4, A[1] - 10, 139, F - 54, B[0] - 4, B[1] - 10, 20); line(P, k, PINK, 0.95, 1.8); flow(P, now, k, PINK, 3, 2.4); } ring(A[0], A[1], 15, PINK, k, 1.4); light(...A, 9, LAMP, 1); light(...B, 9, LAMP, 1);
      for (const [n, [x, y]] of [[296, F + 6], [334, F + 20]].entries()) { const q = x + 18 * away; mat(q, y + 16, 21); if (away > 0.01) { g.beginPath(); g.arc(q, y, 23, Math.PI * 0.68, Math.PI * 1.32); ink(GOLD, away, 2.6); } sage(q, y, 9.5, now + n); }
    },

    share({ s, now }) {
      const F = 200, k = ramp(s, 0.6, 5.4), wear = ramp(s, 4, 6.8); stage(now, F, [[-90, 1.6], [-230, 1.9], [-360, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]);
      // 子路的车马，朋友们坐在上面跑；皮袍撑在横杆上（两只袖子、交叠的领口），谁冷谁拿，磨破了也还挂着
      for (const q of [24, 122]) seg(q, F + 8, q, F - 66, PALE, 0.95, 2.6); seg(16, F - 62, 130, F - 62, PALE, 0.95, 2.8);
      for (const [n, x] of [[0, 73]]) { const hem = (e) => F - 6 - (RND[e + 5][0] * 13) * wear; path([[x - 47, F - 61], [x + 47, F - 61], [x + 49, F - 38], [x + 19, F - 42], [x + 23, F - 6], [x + 15, hem(1)], [x + 8, F - 6], [x, hem(2)], [x - 8, F - 6], [x - 16, hem(3)], [x - 23, F - 6], [x - 19, F - 42], [x - 49, F - 38]]); g.closePath(); fill('#574536'); ink('214,180,136', 1, 1.5); for (let m = 0; m < 44; m++) { const [p, q] = RND[m + n * 30 + 10], sl = m < 18, fx = sl ? x - 44 + p * 88 : x - 17 + p * 34, fy = sl ? F - 57 + q * 12 : F - 42 + q * 28; seg(fx, fy, fx + 1.5, fy + 5, '214,180,136', 0.6, 0.9); } path([[x - 8, F - 61], [x + 5, F - 40], [x + 7, F - 8]]); ink(SHELL, 1, 2.2); path([[x + 8, F - 61], [x - 1, F - 48]]); ink(SHELL, 1, 2.2); seg(x - 19, F - 32, x + 20, F - 32, SHELL, 0.95, 2); for (const e of [-1, 1]) seg(x + e * 48, F - 59, x + e * 48, F - 40, SHELL, 0.9, 1.8); }
      const cx = lerp(180, 262, k); cart(cx, F + 46, 1.12, s < 7.6 ? s * 6 : 45, cx * 0.08); for (const [n, x] of [[0, -14], [1, 6]]) light(cx + x * 1.12, F + 46 - 44 - (n ? 0 : 3), 7.4, LAMP, 1);
      person(152, F + 22, 10, 0); ring(152, F + 22, 16.5, LAMP, 0.9, 1.4); { const P = bez(160, F + 12, cx - 30, F - 40, cx - 8, F - 6, 16); line(P, ramp(s, 0.4, 1.8), GOLD, 0.95, 1.6); flow(P, now, 1, GOLD, 2, 2.2); const Q = bez(144, F + 12, 130, F - 20, 106, F - 30, 12); line(Q, ramp(s, 1, 2.4), GOLD, 0.95, 1.6); } light(64, F + 26, 7.4, LAMP, 1); light(104, F + 38, 7.4, LAMP, 1);
      for (let n = 0; n < 5; n++) { const t = mod(now * 0.9 + n / 5, 1); ell(cx - 34 - t * 28, F + 46 - t * 8, 1.5 + t * 3, 1.2 + t * 2); ink(PALE, 0.5 * (1 - t) * (s < 7.6 ? 1 : 0.2), 0.9); }
    },

    quiet({ s, now }) {
      const F = 190, k = ramp(s, 0.2, 3.4), step = ramp(s, 3.4, 5), use = ramp(s, 4.6, 6.8), A = 120, B = 286; sky(0.95); hills(F - 40, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, F - 40, R - L, 700); seg(L, F - 40, R, F - 40, PALE, 0.6, 1); for (const [x, z] of [[-90, 1.4], [-230, 1.7], [-360, 1.3], [30, 0.9], [366, 1], [520, 1.4], [650, 1.7], [770, 1.3]]) tree(x, F - 36, z, now);
      // 河上的桥，是他一块板一块板铺成的；铺好了，别人过桥，他退到柳树下的暗处，不说是自己做的
      path([[150, F - 40], [252, F - 40], [282, 700], [118, 700]]); g.closePath(); fill('#12244c'); path([[150, F - 40], [118, 700]]); ink(PALE, 0.8, 1.2); path([[252, F - 40], [282, 700]]); ink(PALE, 0.8, 1.2); for (let n = 0; n < 26; n++) { const [p, q] = RND[n + 40], x = 150 + p * 88, y = F - 32 + q * 130; seg(x, y, x + 14, y + Math.sin(now + n) * 1.5, LAMP, 0.45, 1); }
      for (let n = 0; n < 11; n++) { const q = cl(k * 11 - n), x = A + 6 + n * 14.6; if (q > 0.01) { g.beginPath(); g.rect(x, F + 8 - (1 - q) * 14, 13.4, 30); fill(BROWN); ink(GOLD, 0.95 * q, 1.2); seg(x + 6, F + 12, x + 6, F + 34, GOLD, 0.4 * q, 0.8); } } for (const x of [162, 202, 244]) if (k > (x - A) / 170) for (const y of [F + 38]) seg(x, y, x, y + 26, GOLD, 0.9, 3);
      for (let n = 0; n < 4; n++) { const t = mod(now * 0.09 + n / 4, 1), x = lerp(60, 344, t); if (use > 0.02) light(x, F + 14 + (n % 2) * 9, 7.4, LAMP, use * cl(Math.min(t, 1 - t) * 8)); }
      const x = step > 0 ? lerp(B, 330, step) : lerp(A + 4, B, k), y = step > 0 ? lerp(F + 18, F + 64, step) : F + 16 - Math.abs(Math.sin(now * 6)) * 5; dim(step, () => mat(330, F + 80, 20, LEAF, 0.7)); const show = ramp(s, 2.6, 3.4) * (1 - ramp(s, 3.6, 4.8)); rays(x, y, 15, 15 + 12 * show, 14, LEAF, show, now * 0.2); light(x, y, 9, LEAF, 1);
    },

    wish({ s, now }) {
      const F = 206, a = ramp(s, 0.4, 2.2), b = ramp(s, 2.2, 4), c = ramp(s, 4, 6), X = 200, Y = 150; stage(now, F, [[-90, 1.6], [-230, 1.9], [-360, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]); glow(X, Y, 200, 130, GOLD, 0.4);
      // 左：老人在屋里，有灯、有热饭；中：朋友围坐；右：小孩子在树下，有东西吃
      home(66, F + 4, 48, 58); mat(66, F, 34, ORA); lamp(30, F + 2, 34, a, now); light(56, F - 14, 9, ORA, 0.55 + 0.45 * a); light(82, F - 11, 8, ORA, 0.55 + 0.45 * a); bowl(70, F + 24, 9, 0.9, a, now);
      desk(X, F + 34, 24, 14); bowl(190, F + 34, 7, 0.8, b, now); bowl(210, F + 34, 7, 0.8, b, now); for (const [n, [x, y]] of [[154, F + 24], [246, F + 24], [168, F + 58], [232, F + 58]].entries()) { light(x, y, 8, LAMP, 0.6 + 0.4 * b); const P = bez(X, Y + 8, X + (x - X) * 0.75, F - 30, x, y - 8, 18); line(P, cl(b * 1.4 - n * 0.1), GOLD, 0.95, 1.6); }
      tree(346, F + 6, 2, now); for (const [n, [x, y]] of [[306, F + 22], [330, F + 34], [356, F + 26], [320, F + 50], [348, F + 52]].entries()) { const j = Math.abs(Math.sin(now * 3 + n * 1.3)) * 6 * c; light(x, y - j, 5, LAMP, 0.6 + 0.4 * c); glow(x, y - j, 20 * c, 20 * c, GOLD, 0.4 * c); } bowl(334, F + 72, 8, 1, c, now);
      for (const [q, tx, ty] of [[a, 66, F - 28], [c, 326, F + 14]]) { const P = bez(X, Y, (X + tx) / 2, Y - 46, tx, ty, 20); line(P, q, GOLD, 1, 2); flow(P, now, q, GOLD, 3, 2.4); } block(X, Y + 40, 78, F + 2); block(X, Y + 22, 40, Y + 40); mat(X, Y + 17, 24); sage(X, Y, 11, now);
    },

    faults({ s, now }) {
      const F = 176, u = cl((s - 0.4) / 5.4), end = ramp(s, 5.8, 7.2), N = [-350, -240, -130, 60, 162, 264]; stage(now, F, [[-90, 1.6], [-230, 1.9], [-360, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]);
      // 每个人身后都倒着一只自己打翻的陶罐，红水淌了一地；一个个都朝前看，没有人回头
      N.forEach((x, n) => { const y = F + 34 + (n % 2) * 16; const tip = n < 3 ? 1 : ramp(s, 0.3 + (n - 3) * 1.1, 1.3 + (n - 3) * 1.1); glow(x - 32, y + 12, 34, 20, RED, 0.6 * tip); for (let m = 0; m < 3; m++) { ell(x - 46 + m * 2, y + 19 + m, (9 + m * 5) * tip, (2.4 + m * 1.4) * tip); ink(RED, 0.95 - m * 0.2, 1.3); } at(x - 17 + 2 * tip, y + 16 - 5 * tip, -1.5 * tip, () => jar(0, 0, 32, 1)); mat(x + 12, y + 16, 15, PALE, 0.8); light(x + 12, y, 8.5, LAMP, 1); for (const e of [-1, 0, 1]) seg(x + 25, y - 1 + e * 2, x + 44 + Math.sin(now * 2 + n) * 3, y - 3 + e * 7, LAMP, 0.85, 1.4); });
      // 孔子一个个看过去，走到头也没找到一个；给那个人留的席空着
      mat(352, F + 54, 24, GOLD, 0.95); glow(352, F + 48, 60 * end, 34 * end, GOLD, 0.5 * end);
      const x = lerp(-10, 336, u), y = F - 2 - Math.abs(Math.sin(u * 14)) * 3; if (u > 0.02 && u < 1) { const m = N.reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a)); line(bez(x, y, (x + m) / 2 + 10, y + 4, m - 4, F + 30, 10), 1, GOLD, 0.7, 1.3); } sage(x, y, 9.5, now);
    },

    hamlet({ s, now }) {
      const k = ramp(s, 0.3, 2.8), b = ramp(s, 3, 6.6), H = 92; sky(1); plane(H); moon(330, 34, 0.85); for (const [x, y, z] of [[-60, 160, 1.3], [-200, 210, 1.7], [-340, 150, 1.2], [480, 160, 1.3], [610, 210, 1.7], [750, 150, 1.2], [20, 118, 0.8], [384, 122, 0.9]]) tree(x, y, z, now);
      // 十户人家，家家门口都有一点金（忠心、说话算数）；只有一家，竹简一卷卷堆起来，灯下还在读
      const N = [[54, 134], [120, 126], [190, 122], [260, 126], [334, 136], [42, 190], [352, 194], [58, 250], [340, 252]]; N.forEach(([x, y], n) => { const z = 0.5 + (y - 120) * 0.0022, q = cl(k * 3 - n * 0.2); hut(x, y, z, 0.35 + 0.35 * q); person(x + 28 * z + 3, y + 3, 5.8, q); glow(x + 28 * z + 3, y + 3, 26 * q, 26 * q, GOLD, 0.35 * q); });
      const X = 198, F = 246; home(X, F, 82, 66); lamp(X - 62, F, 40, 1, now); mat(X - 18, F - 1, 24); desk(X + 26, F - 15, 26, 15); slips(X + 6, F - 15, 32, 11, 0.95); for (let n = 0; n < 12; n++) { const q = cl(b * 12 - n); if (q > 0.01) { const r = n < 5 ? 0 : n < 9 ? 1 : 2, c = n - [0, 5, 9][r], x = X + 20 + c * 11 + r * 5.5, y = F + 14 - r * 9 + 0; ell(x + 0, y - (1 - q) * 20, 5.2, 4.6); fill('#6a5a34'); ink(GOLD, q, 1.2); ring(x, y - (1 - q) * 20, 2.2, GOLD, 0.8 * q, 0.9); } }
      glow(X - 18, F - 18, 110 * b, 70 * b, GOLD, 0.6 * b); sage(X - 18, F - 18, 10, now); line(bez(X - 10, F - 22, X + 6, F - 40, X + 22, F - 24, 10), b, GOLD, 0.95, 1.5);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
