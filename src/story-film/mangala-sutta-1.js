// 《吉祥经》全经的画面。没有情节的部分只画经文列出来的那些做法，不加事。
// 从头到尾同一套说法：佛 = 带一圈光芒的金光（不画样子）；天神 = 白光；照着做的人 = 稍大的蓝白光；做到了 = 他外面多一圈金环；
// 别的人 = 蓝白小光；智者、出家的修行人 = 淡金；愚人 = 暗红；父母 = 橙；妻子 = 淡粉，孩子 = 小金点；恶行、怒气 = 红。
// 兆头（鸟、水罐、鹿）只在天神发问时和最后一刻出现：先是人人盯着猜吉凶，最后只是鸟、罐子和鹿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, ramp, seeded, makeFilm } from './kit.js';
import { DARK, LEAF, ORA, PINK, RED, SAGE, WHITE, brushes } from './mangala-sutta-kit.js';

const FOOL = '196,112,98';
export const BEATS = [
  { at: '有一次，世尊', set: 'grove', dur: 5.5, p: {} },
  { at: '来了一位天神', set: 'grove', dur: 6.5, p: { come: 1 } },
  { at: '都在思量什么是吉祥', set: 'omens', dur: 7.5, p: {} },
  { at: '请您说说', set: 'ask', dur: 6, p: {} },
  { at: '不亲近愚人', set: 'company', dur: 7.5, p: {} },
  { at: '敬奉值得敬奉的人', set: 'honour', dur: 6.5, p: {} },
  { at: '住在合适的地方', set: 'place', dur: 6.5, p: {} },
  { at: '过去做过善事', set: 'past', dur: 7.5, p: {} },
  { at: '摆在正确的方向上', set: 'cross', dur: 7, p: {} },
  { at: '学识广博', set: 'craft', dur: 7.5, p: {} },
  { at: '说话说得好', set: 'speech', dur: 6.5, p: {} },
  { at: '奉养父母', set: 'home', dur: 6, p: { old: 1 } },
  { at: '照顾妻子儿女', set: 'home', dur: 6, p: { old: 1, kids: 1 } },
  { at: '做事有条不紊', set: 'work', dur: 7, p: {} },
  { at: '布施（', set: 'give', dur: 7, p: {} },
  { at: '照顾亲族', set: 'kin', dur: 7.5, p: {} },
  { at: '做无可指责的事', set: 'blame', dur: 7.5, p: {} },
  { at: '戒除恶行', set: 'evil', dur: 7.5, p: {} },
  { at: '克制饮酒', set: 'wine', dur: 7, p: {} },
  { at: '对善法不放逸', set: 'watch', dur: 8, p: {} },
  { at: '恭敬，谦卑', set: 'humble', dur: 7, p: {} },
  { at: '知足，知恩', set: 'thanks', dur: 7.5, p: {} },
  { at: '按时听闻佛法', set: 'hear', dur: 7.5, p: {} },
  { at: '忍耐。', set: 'patience', dur: 7, p: {} },
  { at: '肯听劝', set: 'advice', dur: 7.5, p: {} },
  { at: '去见出家的修行人', set: 'visit', dur: 8, p: {} },
  { at: '清净的梵行', set: 'pure', dur: 7.5, p: {} },
  { at: '看见圣者的真理', set: 'truths', dur: 7.5, p: {} },
  { at: '亲证涅槃', set: 'cool', dur: 8, p: {} },
  { at: '被世间的种种事触碰时', set: 'touch', dur: 7, p: {} },
  { at: '心不动摇', set: 'touch', dur: 7, p: { hold: 1 } },
  { at: '哪里都不会被打败', set: 'roads', dur: 8, p: {} },
  { at: '这就是他们最高的吉祥', set: 'morning', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.grove = { come: 0 }; START.home = { old: 0, kids: 0 }; START.touch = { hold: 0 };

const RND = (() => { const r = seeded(53); return Array.from({ length: 200 }, () => [r(), r(), r(), r()]); })();
/** 园林里的树：[x, y, 大小]，从远到近，中间留出空地 */
const GROVE = [[-330, 206, 0.9], [-228, 200, 1], [-120, 204, 0.86], [-64, 196, 0.98], [118, 172, 0.62], [226, 170, 0.58], [302, 174, 0.66], [20, 176, 0.72], [388, 174, 0.7], [58, 192, 1.02], [346, 192, 1.04], [440, 200, 0.92], [540, 196, 1.02], [650, 206, 0.9], [752, 200, 1]];
/** 散着的家什：[种类, 乱的时候 x, y, 歪多少, 收好以后 x, y] */
const STUFF = [['jar', 60, 234, 1.3, 104, 150], ['jar', 150, 246, -1.2, 134, 150], ['jar', 318, 230, 1.5, 164, 150], ['bale', 96, 214, 0.5, 236, 150], ['bale', 250, 250, -0.6, 276, 150], ['jar', 222, 214, -1.4, 104, 208], ['bale', 336, 262, 0.4, 236, 208], ['bowl', 180, 226, 2.6, 142, 208], ['bowl', 290, 218, -2.4, 176, 208], ['bale', 42, 262, -0.4, 276, 208], ['bowl', 122, 262, 2.9, 308, 208], ['jar', 368, 246, 1.2, 310, 150]];

const sets = (K0) => {
  const K = brushes(K0);
  const { g, at, along, bale, bird, bowl, buddha, coil, curve, dash, dawn, deer, deva, dim, ell, fill, flame, flower, glow, grass, ground, hills, hooks, hut, ink, jar, lamp, light, moon, part, path, pool, ring, road, say, seat, seg, shape, shout, sky, smoke, steps, tangle, thorns, tree } = K;
  /** 照着做的人。good：做到了多少，外面的金环就有多亮 */
  const me = (x, y, now, good = 0, k = 1) => { glow(x, y, 46 * k, 40 * k, GOLD, 0.3 * good); light(x, y, 5.6 * k * (1 + 0.04 * Math.sin(now * 2.2)), LAMP, 1); ring(x, y, 11 * k, LAMP, 0.75 * (1 - good), 1); ring(x, y, 12.5 * k, GOLD, good, 1.6); ring(x, y, 17.5 * k + Math.sin(now * 1.3), GOLD, 0.5 * good, 0.9); };
  const folk = (x, y, r = 3.4, c = LAMP, a = 1) => light(x, y, r, c, a);
  const fruit = (x, y, k = 1) => { for (const [dx, dy] of [[-6, 0], [6, 0], [0, -8]]) { ell(x + dx * k, y + dy * k, 5.4 * k, 6 * k); fill('#7c5a34'); ink(GOLD, 1, 1); } };
  /** 会被拿来猜运气的三样：树桩上叫的鸟、装满水的罐、过路的鹿 */
  const sign = (n, x, y, now) => { if (n === 0) { shape([[x - 7, y], [x - 5, y - 26], [x + 5, y - 28], [x + 8, y]]); g.closePath(); fill(DARK); ink(PALE, 0.9, 1.1); bird(x, y - 40, 1.25, now); for (let m = 0; m < 3; m++) { const t = (now * 0.4 + m / 3) % 1; g.beginPath(); g.arc(x + 22, y - 43, 4 + t * 14, -0.7, 0.7); ink(LAMP, 0.9 * Math.sin(Math.PI * cl(t + 0.15)), 1.1); } } else if (n === 1) { jar(x, y, 52, 1); ell(x, y - 52, 8.3, 2); fill('#4a78b8'); ink(LAMP, 1, 1); for (const d of [-1, 1]) { shape([[x + d * 7, y - 51], [x + d * 12, y - 46, x + d * 11, y - 36]]); ink('130,180,236', 0.95, 1.3); } } else deer(x, y, 0.86, 0); };
  /** 高低两排架子 */
  const discs = (x, y, r, c, a) => { ell(x, y, r, r); fill('#101a34'); ring(x, y, r, c, 0.95 * a, 1.5); ring(x, y, r - 3, c, 0.3 * a, 0.6); };

  return {
    // 夜里的园林：佛坐在树下；天神从天上来，整片树林亮起来
    grove({ s, now, p, half }) {
      const c = p.come; sky(1); hills(182, 0.6); ground(184, c > 0.5 ? '#16233f' : '#111a33');
      glow(230, 150, 520, 210, WHITE, 0.26 * c);
      GROVE.forEach(([x, y, k], n) => { if (Math.abs(x - 200) < half + 60) tree(x, y, k, now, lerp(0.15, 1, ramp(c * 1.7, Math.abs(x - 280) / 640, Math.abs(x - 280) / 640 + 0.6)), n); });
      hut(112, 196, 44, 42, 0.9, now); grass(200, 262, 70);
      seat(176, 226); buddha(176, 204, now, 1.1);
      const q = ramp(c, 0, 0.8), bow = Math.sin(Math.PI * ramp(s, 3.6, 5.6)) * 16; // 走到跟前，低下去行一次礼
      if (c > 0.01) { const w = part(curve(420, -60, 330, 60, 262, 206), q); path(w); ink(WHITE, 0.5 * (1 - ramp(s, 2.6, 4)), 1); const [x, y] = w.at(-1); deva(x, y + bow, now, 1.15); }
    },

    // 天上地下都在猜，各认各的：有人认定鸟叫，有人认定满罐的水，有人认定过路的鹿。人外面的圈和他认定的东西同一种颜色
    omens({ s, now }) {
      sky(0.9); dawn(0.32); hills(196, 0.8); ground(198);
      for (const x of [-250, -110, 505, 650]) hut(x, 206, 54, 62, 0.4, now, x);
      [[70, 162, 42, GOLD], [196, 174, 38, '112,208,200'], [326, 162, 50, PINK]].forEach(([x, y, r, c], n) => {
        const t = 0.2 + n * 1.9, a = ramp(s, t, t + 0.8), k = ramp(s, t + 0.7, t + 1.8), sx = n === 2 ? x - 4 : x;
        glow(x, y, r * 1.5, r * 1.5, c, 0.38 * k); dim(lerp(0.3, 1, a), () => sign(n, sx, n === 2 ? 194 : 200, now)); g.beginPath(); g.arc(x, y, r, Math.PI / 2 - Math.PI * k, Math.PI / 2 + Math.PI * k); ink(c, k, 2);
        folk(x, 246, 5.6); ring(x, 246, 11.5, c, k, 2.2); light(x, 72, 5, WHITE, 0.95); ring(x, 72, 11, c, k, 2);
      });
    },

    // 天神开口问；背后天上地下许多光都等着听
    ask({ s, now }) {
      const k = ramp(s, 0.3, 2.4); sky(1); hills(208, 0.8); ground(210);
      for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n], x = L + a * (R - L), y = 26 + b * 66; light(x, y, 1.6 + c * 1.3, WHITE, 0.8 * k); }
      for (let n = 0; n < 52; n++) { const [a, b, c] = RND[n + 50], x = L + a * (R - L), y = 236 + b * 34; light(x, y, 1.8 + c * 1.4, LAMP, 0.85 * k); }
      seat(118, 196); buddha(118, 170, now, 1.5); deva(290, 174, now, 1.4);
      for (let n = 0; n < 5; n++) { const t = (now * 0.24 + n / 5) % 1; g.beginPath(); g.arc(290, 174, 40 + t * 88, Math.PI - 0.42, Math.PI + 0.42); ink(WHITE, 0.95 * Math.sin(Math.PI * cl(t + 0.1)) * k, 1.5); }
    },

    // 左边一群往断崖走，右边几个人围着灯。他先跟着左边走，停住，转到右边去
    company({ s, now }) {
      const k = ramp(s, 0.3, 2), b = ramp(s, 2.6, 5.4); sky(0.9); hills(178, 0.6);
      // 断崖
      shape([[74, 196], [R, 196], [R, 600], [96, 600], [84, 270], [92, 240], [80, 220], [74, 196]]); g.closePath(); fill('#16223f'); ink(PALE, 0.9, 1.4); for (let n = 0; n < 7; n++) seg(80 + (n % 3) * 5, 206 + n * 11, 104 + (n % 2) * 14, 209 + n * 11, PALE, 0.35, 0.8); for (let n = 1; n < 6; n++) seg(96, 196 + n * n * 3, R, 196 + n * n * 3, PALE, 0.16, 0.6);
      shape([[L, 214], [-60, 206, -20, 212], [-8, 240, -16, 600], [L, 600]]); g.closePath(); fill('#16223f'); ink(PALE, 0.7, 1.2);
      // 愚人：一路挤着往崖边走，最前面那个已经掉下去
      for (let n = 0; n < 6; n++) { const x = lerp(206, 92, ramp(s, -0.5, 4)) + n * 15 + Math.sin(now * 3 + n * 2) * 1.6, y = 187 + (n % 2) * 6; folk(x, y, 4, FOOL, 0.95); }
      const f = (now * 0.32) % 1; folk(56 - f * 10, 206 + f * f * 90, 4, FOOL, 0.95 * (1 - f)); ring(50, 236, 5, FOOL, 0.7, 1); ring(40, 262, 5, FOOL, 0.45, 1);
      lamp(318, 197, 1.5, now); for (const [x, y] of [[282, 206], [300, 222], [342, 220], [360, 202]]) folk(x, y, 4.6, SAGE);
      const x = b > 0 ? lerp(196, 262, b) : lerp(240, 196, k), y = 214 - 6 * Math.sin(Math.PI * b); steps([[240, 219], [196, 219]], k, LAMP, 0.6); steps(curve(196, 232, 222, 236, 258, 228), b); me(x, y, now, ramp(s, 4.6, 6.4));
    },

    honour({ s, now }) {
      sky(1); hills(208, 0.8); ground(210); grass(222, 262, 40);
      for (const [n, w, y] of [[0, 96, 210], [1, 78, 194], [2, 60, 178]]) { g.beginPath(); g.rect(262 - w, y - 16, w * 2, 16); fill(n % 2 ? '#1d2a4c' : '#17233f'); ink(PALE, 0.85, 1.2); for (let x = 262 - w + 12 + n * 5; x < 262 + w - 4; x += 21) seg(x, y - 15, x, y - 1, PALE, 0.25, 0.6); }
      glow(262, 130, 130, 90, SAGE, 0.3); for (const [x, y, r] of [[230, 148, 5.4], [262, 140, 7], [294, 148, 5.4]]) { light(x, y, r, SAGE, 1); ring(x, y, r + 7, SAGE, 0.7, 1.1); ring(x, y, r + 12, SAGE, 0.35, 0.8); }
      // 一枝一枝把花放在台阶上，点上灯，低下来行礼
      const k = ramp(s, 0.2, 2); for (let n = 0; n < 5; n++) { const a = ramp(s, 1.4 + n * 0.45, 2 + n * 0.45); if (a > 0) { const x0 = 140, x = 186 + n * 22; flower(lerp(x0, x, a), lerp(200, 204, a) - 30 * Math.sin(Math.PI * a), 9, PINK, 1); } }
      lamp(312, 212, 1.05, now, ramp(s, 3.8, 4.6)); const bow = 14 * ramp(s, 4, 5.4); steps([[40, 222], [130, 222]], k); me(lerp(40, 138, k), 200 + bow, now, ramp(s, 4.4, 6));
    },

    // 从干裂的地走到有水、有树、有邻居的地方
    place({ s, now }) {
      const k = ramp(s, 0.3, 4.2); sky(1); hills(172, 0.9); ground(174);
      for (let n = 0; n < 34; n++) { const [a, b] = RND[n], x = L + a * 480, y = 184 + b * 84; if (x < 74) { path([[x - 14, y], [x, y + 3], [x + 9, y - 2], [x + 24, y + 2], [x + 36, y - 1]]); ink(PALE, 0.5, 1); path([[x + 9, y - 2], [x + 5, y - 9], [x + 11, y - 15]]); ink(PALE, 0.4, 0.9); path([[x + 24, y + 2], [x + 28, y + 10]]); ink(PALE, 0.4, 0.9); } }
      shape([[34, 176], [26, 160], [34, 146]]); ink(PALE, 0.8, 2); shape([[28, 160], [18, 150]]); ink(PALE, 0.8, 1.3); shape([[30, 154], [42, 144]]); ink(PALE, 0.8, 1.2);
      // 河
      const A = [], B = []; for (let u = 0; u <= 1.001; u += 0.05) { const y = lerp(175, 300, u), x = 128 + Math.sin(u * 4) * 12 - u * 20; A.push([x - 5 - u * 24, y]); B.push([x + 5 + u * 24, y]); } path([...A, ...[...B].reverse()]); g.closePath(); fill('#27477a'); path(A); ink(LAMP, 0.9, 1.2); path(B); ink(LAMP, 0.9, 1.2); for (let n = 0; n < 9; n++) { const u = ((n / 9 + now * 0.04) % 1), y = lerp(178, 292, u), x = 128 + Math.sin(u * 4) * 12 - u * 20; seg(x - 8 * u - 2, y, x + 8 * u + 2, y, LAMP, 0.6, 0.8); }
      for (const [x, y, z, n] of [[204, 182, 0.72, 1], [364, 184, 0.8, 2], [470, 186, 0.8, 3], [610, 190, 0.9, 4], [735, 188, 0.8, 5]]) tree(x, y, z, now, 1, n);
      for (const [x, y, w, h, n] of [[270, 196, 38, 42, 1], [322, 190, 34, 38, 2], [540, 196, 44, 48, 4], [420, 192, 36, 40, 5]]) { hut(x, y, w, h, 1, now, n); folk(x - 24, y + 5, 3.2); folk(x + 23, y + 8, 3); }
      for (let r = 0; r < 4; r++) for (let n = 0; n < 9; n++) { const x = 304 + n * 11 + r * 4, y = 220 + r * 12; shape([[x, y], [x - 1, y - 6, x - 3, y - 9]]); ink(LEAF, 0.8, 1); shape([[x, y], [x + 1, y - 6, x + 4, y - 8]]); ink(LEAF, 0.8, 1); }
      for (const [x, w] of [[82, 62]]) { g.beginPath(); g.rect(x, 221, w, 11); fill('#3a3a4c'); ink(GOLD, 0.95, 1.1); for (let q = x + 8; q < x + w - 2; q += 8) seg(q, 221, q, 232, GOLD, 0.6, 0.8); }
      hut(226, 250, 62, 68, ramp(s, 3.4, 5), now, 9);
      const w = curve(-10, 224, 80, 204, 176, 250); steps(w, k, LAMP, 0.7); const [x, y] = along(w, k); me(x + 6 * k, y - 8, now, ramp(s, 4.2, 6));
    },

    // 以前帮过的三个人，到今天都亮着；那些光顺着路追上他
    past({ s, now }) {
      sky(1); hills(196, 0.9); ground(198); const way = curve(-150, 250, 120, 262, 330, 214, 60);
      path(way.map(([x, y]) => [x, y + 9])); ink(PALE, 0.5, 1); path(way.map(([x, y]) => [x, y - 9])); ink(PALE, 0.5, 1); steps(way, 0.97, LAMP, 0.5, 13);
      const x = 326, y = 206; const on = (n) => ramp(s, 0.5 + n * 0.8, 1.5 + n * 0.8);
      // 给过一碗饭；背过一罐水；在黑路口点过一盏灯
      const P = [[38, 206], [122, 196], [212, 190]]; P.forEach(([px, py], n) => { const a = on(n); glow(px, py, 46, 38, GOLD, 0.4 * a); folk(px - 12, py, 4.6, LAMP, lerp(0.35, 1, a)); ring(px - 12, py, 9.5, GOLD, a, 1.4); if (n === 0) bowl(px + 12, py + 3, 1, 0.9); else if (n === 1) jar(px + 12, py + 9, 28, 1); else lamp(px + 11, py + 8, 1.1, now, 1); });
      P.forEach(([px, py], n) => { const c = curve(px, py - 14, lerp(px, x, 0.5), 118 + n * 16, x - 14, y - 4), q = ramp(s, 3 + n * 0.5, 5 + n * 0.5); if (q > 0.01) { path(part(c, q)); ink(GOLD, 0.9, 1.6); for (let m = 0; m < 3; m++) { const t = (now * 0.25 + m / 3) % 1; if (t < q) { const [a, b] = along(c, t); ell(a, b, 2.4, 2.4); fill('rgba(255,226,158,1)'); } } } });
      me(x, y, now, ramp(s, 4.6, 6.6), 1.15);
    },

    // 许多条路，朝向先是乱转，最后对准有光的那一条
    cross({ s, now }) {
      const H = 128, C = [200, 226]; sky(1); hills(H, 0.9); ground(H + 1); glow(236, H - 4, 90, 42, GOLD, 0.55); for (let n = 0; n < 9; n++) { const t = Math.PI + 0.25 + (n / 8) * (Math.PI - 0.5); seg(236 + Math.cos(t) * 12, H + Math.sin(t) * 12, 236 + Math.cos(t) * 30, H + Math.sin(t) * 30, GOLD, 0.8, 1.1); } g.beginPath(); g.arc(236, H, 8, Math.PI, TAU); fill('#ffe29e');
      for (const x of [-150, 30, 372, 560]) road(x, H + 1, C[0], C[1] + 8, 1.5, 9, { c: '#22305a', a: 0.55 }); road(236, H + 1, C[0], C[1] + 60, 2, 24, {}); 
      const turn = ramp(s, 0.4, 3.8), aim = Math.atan2(H + 16 - C[1], 236 - C[0]), t = lerp(aim - 5.6, aim, turn) + Math.sin(s * 2.4) * 0.35 * (1 - turn), go = ramp(s, 4.2, 6.8);
      const x = lerp(C[0], 222, go), y = lerp(C[1], 174, go); g.save(); g.translate(x, y); g.rotate(t); shape([[10, -4], [86, -20], [92, 0, 86, 20], [10, 4]]); g.closePath(); fill(`rgba(${GOLD},${(0.26 + 0.1 * turn) * (1 - go)})`); shape([[22, -8], [36, 0], [22, 8]]); ink(GOLD, 1, 2.2); g.restore();
      steps([[C[0], C[1] + 6], [222, 180]], go, GOLD, 0.9, 8); me(x, y, now, turn, lerp(1.15, 0.85, go));
    },

    // 几位老师讲的都进到他这里；他手下的陶轮上，一块泥长成一个好罐子
    craft({ s, now }) {
      sky(0.9); hills(208, 0.7); ground(210); const k = ramp(s, 1.6, 5.4), X = 216;
      for (let n = 0; n < 4; n++) { const px = [44, 96, 40, 108][n], py = [104, 84, 164, 146][n], q = ramp(s, 0.2 + n * 0.4, 1.6 + n * 0.4); folk(px, py, 5.2, SAGE); ring(px, py, 11, SAGE, 0.6, 1); const c = curve(px + 10, py, (px + X) / 2, py - 22, X - 14, 118 + n * 3); path(part(c, q)); ink(SAGE, 0.85, 1.4); for (let m = 0; m < 2; m++) { const t = (now * 0.3 + m / 2 + n * 0.2) % 1; if (t < q) { const [a, b] = along(c, t); ell(a, b, 2.2, 2.2); fill(`rgba(${GOLD},1)`); } } }
      // 陶轮
      seg(X, 210, X, 226, PALE, 0.9, 4); ell(X, 210, 44, 9); fill('#22304f'); ink(PALE, 0.95, 1.4); for (let n = 0; n < 6; n++) { const t = now * 2.6 + (n / 6) * TAU; seg(X, 210, X + Math.cos(t) * 41, 210 + Math.sin(t) * 8, PALE, 0.4, 0.8); } ell(X, 228, 30, 6); ink(PALE, 0.7, 1);
      const h = lerp(18, 62, k); if (k < 0.12) { shape([[X - 17, 208], [X - 18, 192, X, 191], [X + 18, 192, X + 17, 208]]); g.closePath(); fill('#3a3a4c'); ink(GOLD, 0.9, 1.2); } else at(X, 208, 0, () => { g.scale(lerp(1.7, 1, k), 1); jar(0, 0, h, 1); });
      // 做好的一排，一个比一个整齐
      seg(278, 210, R, 210, GOLD, 0.6, 1); for (let n = 0; n < 9; n++) { const a = n < 3 ? ramp(s, 3 + n * 0.8, 3.8 + n * 0.8) : 0.9; dim(a, () => jar(294 + n * 36, 210, 42, 1)); }
      me(X, 122, now, ramp(s, 4.6, 6.6), 1.1);
    },

    // 话说出去，暗着的人一个个亮起来
    speech({ s, now }) {
      sky(1); hills(204, 0.8); ground(206); grass(218, 262, 40); const P = [[292, 128], [336, 168], [288, 206], [430, 150], [520, 190], [610, 140]];
      P.forEach(([x, y], n) => { const c = curve(116, 168, lerp(116, x, 0.5), y - 40 + n * 6, x - 12, y), q = ramp(s, 0.5 + n * 0.5, 2.4 + n * 0.5), a = ramp(q, 0.8, 1), pts = part(c, q).map(([a1, b], m) => [a1, b + Math.sin(m * 0.9 - now * 2.2) * 2.6]); if (q > 0.02) { path(pts); ink(GOLD, 0.95, 1.7); }
        if (q < 0.98 && q > 0.02) { const [a1, b] = pts.at(-1); ell(a1, b, 3, 3); fill('rgba(255,226,158,1)'); }
        glow(x, y, 42, 36, GOLD, 0.32 * a); folk(x, y, lerp(3.6, 5.6, a), LAMP, lerp(0.35, 1, a)); ring(x, y, 11, GOLD, a, 1.4); });
      say(100, 168, 0, 1, 40, GOLD, now, 0.7); me(100, 168, now, ramp(s, 3.6, 5.6), 1.25);
    },

    // 一间敞着的屋子：灶在中间，左边是父母，右边是妻子和孩子
    home({ s, now, p }) {
      sky(1); hills(226, 0.6); ground(228); const o = p.old, k = p.kids;
      for (const x of [-190, 560]) hut(x, 232, 70, 78, 0.8, now, x);
      shape([[28, 118], [120, 74, 200, 48], [280, 74, 372, 118]]); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.95, 1.5); for (let n = -9; n <= 9; n++) seg(200 + n * 4, 52 + Math.abs(n) * 2.2, 200 + n * 18, 116, PALE, 0.3, 0.7);
      g.beginPath(); g.rect(48, 118, 304, 110); fill('#131d38'); ink(PALE, 0.85, 1.3); glow(200, 190, 170, 80, GOLD, 0.3); for (const x of [48, 352]) seg(x, 118, x, 228, PALE, 0.95, 3);
      jar(64, 228, 30, 0.9); for (const x of [318, 334]) jar(x, 146, 18, 0.8); seg(300, 146, 350, 146, PALE, 0.7, 1.2);
      // 灶上的锅
      for (const d of [-1, 1]) seg(200 + d * 18, 228, 200 + d * 12, 204, PALE, 0.9, 2); flame(200, 228, 22, now, 1); flame(192, 228, 14, now, 2); flame(209, 228, 15, now, 3); shape([[180, 192], [178, 210, 200, 210], [222, 210, 220, 192]]); g.closePath(); fill('#1a2747'); ink(GOLD, 1, 1.4); for (let n = -1; n <= 1; n++) smoke(200 + n * 8, 190, 0.9, now, n, 30);
      // 父母：坐在席子上，光弱；端来吃的，光就暖起来
      ell(106, 218, 40, 7); fill('#2a3150'); ink(ORA, 0.8, 1); for (const [x, n] of [[90, 0], [122, 1]]) { glow(x, 200, 36, 32, ORA, 0.45 * o); light(x, 200, lerp(4, 6.2, o), ORA, lerp(0.42, 1, o)); ring(x, 200, 11, ORA, 0.8 * o, 1.2); dim(ramp(o, 0.5 + n * 0.2, 0.8 + n * 0.2), () => bowl(x + 2, 219, 0.8, 1)); }
      // 妻子、两个孩子
      ell(294, 218, 44, 7); fill('#2a3150'); ink(PINK, 0.7, 1); glow(292, 200, 60, 34, PINK, 0.35 * k); light(276, 198, 5.6, PINK, lerp(0.42, 1, k)); ring(276, 198, 11, PINK, 0.8 * k, 1.2); for (const [x, n] of [[298, 0], [318, 1]]) { const hop = Math.abs(Math.sin(now * 3 + n * 1.4)) * 4 * k; light(x, 206 - hop, 3.6, '255,226,158', lerp(0.42, 1, k)); dim(ramp(k, 0.4 + n * 0.2, 0.7 + n * 0.2), () => bowl(x, 220, 0.62, 1)); } dim(ramp(k, 0.3, 0.6), () => bowl(276, 220, 0.75, 1));
      const first = k < 0.01, q = first ? ramp(s, 0.4, 3.2) : ramp(s, 0.4, 3.2), x = first ? lerp(200, 148, Math.sin(Math.PI * Math.min(0.5, q))) : lerp(148, 246, q);
      if (q < 0.96) bowl(x, 196, 0.7, 1); me(x, 172, now, Math.max(o * 0.8, k), 0.95);
    },

    // 东倒西歪的家什，一样一样归到架上
    work({ s, now }) {
      sky(0.95); hills(232, 0.6); ground(234); for (const y of [150, 208]) { g.beginPath(); g.rect(78, y, 260, 5); fill('#2a3860'); ink(PALE, 0.95, 1.1); } for (const x of [78, 334]) { g.beginPath(); g.rect(x, 96, 5, 138); fill('#22304f'); ink(PALE, 0.9, 1); }
      const n0 = STUFF.length; let hand = [60, 226];
      STUFF.forEach(([kind, x, y, t, x1, y1], n) => { const a = 0.4 + n * 0.4, k = ramp(s, a, a + 0.9), X = lerp(x, x1, k), Y = lerp(y, y1, k) - 24 * Math.sin(Math.PI * k); if (s > a) hand = [X, Y - 22]; at(X, Y, t * (1 - k), () => { if (kind === 'jar') jar(0, 0, 36, 1); else if (kind === 'bale') bale(0, 0, 32, 24, 1); else bowl(0, -7, 1.1); }); });
      const done = ramp(s, 0.4 + n0 * 0.4, 1.6 + n0 * 0.4); me(lerp(hand[0], 208, done), lerp(hand[1], 78, done), now, done, 1.05);
    },

    // 一堆米，分到别人的碗里
    give({ s, now }) {
      sky(1); hills(196, 0.8); ground(198); for (const x of [-180, 590]) hut(x, 206, 62, 70, 0.9, now, x); hut(62, 204, 74, 88, 1, now, 2); const k = (n) => ramp(s, 0.6 + n * 0.55, 1.6 + n * 0.55), all = ramp(s, 0.6, 5);
      // 米缸：越来越浅
      const h = lerp(30, 7, all); shape([[104, 214], [140, 214 - h * 2, 176, 214]]); g.closePath(); fill('#d9cfae'); ink('255,244,214', 0.95, 1); shape([[98, 212], [100, 240, 116, 244], [164, 244], [180, 240, 182, 212]]); g.closePath(); fill('#1a2747'); ink(GOLD, 1, 1.5); for (const y of [222, 230]) seg(103, y, 177, y, GOLD, 0.5, 0.8);
      for (let n = 0; n < 7; n++) { const x = 222 + n * 28 + (n % 2) * 4, y = 206 + (n % 2) * 26, a = k(n); if (a > 0 && a < 1) { const c = curve(150, 196, (150 + x) / 2, 130, x, y + 4); for (let m = 0; m < 6; m++) { const [px, py] = along(c, cl(a - m * 0.03)); ell(px, py, 1.8, 1.8); fill('#fff4d6'); } } folk(x, y - 16, lerp(3.6, 4.8, a), LAMP, lerp(0.4, 1, a)); ring(x, y - 16, 9, GOLD, ramp(a, 0.7, 1), 1.2); bowl(x, y + 4, 0.85, a); }
      me(140, 176, now, ramp(s, 3.6, 5.6), 1.1);
    },

    // 夜里一间一间暗着的屋子，他从自己家点了灯，一家一家送过去
    kin({ s, now }) {
      sky(1); hills(140, 0.9); ground(142); const H = [[78, 172, 48, 54], [322, 168, 46, 52], [58, 248, 62, 68], [344, 250, 62, 68], [-90, 210, 56, 62], [500, 206, 56, 62], [-250, 230, 60, 66], [660, 232, 60, 66]], C = [200, 220];
      const on = (n) => ramp(s, 0.6 + n * 0.8, 2 + n * 0.8);
      H.forEach(([x, y, w], n) => { const c = curve(C[0], C[1] - 4, lerp(C[0], x, 0.5), y + 6, x + (x < 200 ? w * 0.5 : -w * 0.5), y + 3); path(c); ink(PALE, 0.45, 5); path(c); ink('26,39,71', 1, 3.6); const q = n < 4 ? on(n) : ramp(s, 3.4, 5.4); if (q > 0.01) { path(part(c, q)); ink(GOLD, 0.95, 1.6); if (q < 0.99) { const [a, b] = along(c, q); lamp(a - 3, b, 0.75, now); } } });
      [...H.keys()].sort((a, b) => H[a][1] - H[b][1]).forEach((n) => { const [x, y, w, h] = H[n], a = ramp(n < 4 ? on(n) : ramp(s, 3.4, 5.4), 0.85, 1); hut(x, y, w, h, a, now, n); folk(x + (x < 200 ? 1 : -1) * w * 0.72, y - 2, 3.6, LAMP, lerp(0.3, 1, a)); });
      hut(C[0], C[1], 78, 88, 1, now, 20); me(C[0], C[1] + 20, now, ramp(s, 4, 6), 1.05);
    },

    // 路上有别人掉的一罐东西。他捡起来，原样放回主人家门口，自己空着手走开；看着的人都放心
    blame({ s, now }) {
      sky(0.95); hills(188, 0.8); ground(190); grass(202, 262, 40); hut(306, 206, 104, 116, 1, now); for (const x of [-170, 580]) hut(x, 204, 66, 74, 0.8, now, x);
      const near = ramp(s, 0.2, 1.4), carry = ramp(s, 1.7, 4.4), off = ramp(s, 4.9, 6.6), way = curve(74, 234, 160, 246, 254, 222), [cx, cy] = along(way, carry), up = Math.min(ramp(s, 1.4, 1.9), 1 - ramp(s, 4.4, 4.9));
      // 原来掉在地上的地方，只剩一圈印子
      dash(() => { ell(74, 236, 17, 5); ink(PALE, 0.9 * ramp(carry, 0.05, 0.2), 1.2); }, [3, 3]);
      steps(way.map(([x, y]) => [x, y + 12]), carry, GOLD, 0.95); steps([[238, 246], [176, 254]], off, GOLD, 0.95);
      at(cx, cy + 2 - 16 * up, 1.35 * (1 - ramp(s, 1.3, 1.9)), () => jar(0, 0, 38, 1)); glow(254, 208, 44, 38, GOLD, 0.45 * off);
      // 旁边看着的人
      [[116, 178], [156, 172], [196, 178]].forEach(([x, y], n) => { const ok = ramp(s, 4.8 + n * 0.4, 5.6 + n * 0.4); folk(x, y, 4.8); ring(x, y, 10.5, GOLD, ok, 1.6); });
      const x = off > 0 ? lerp(236, 176, off) : lerp(lerp(8, 52, near), cx - 22, ramp(carry, 0, 0.1)), y = off > 0 ? lerp(218, 232, off) : lerp(222, cy - 14, carry); me(x, y, now, off, 1.15);
    },

    // 红钩伸向别人家门口的罐子，快碰到了，收回来，断掉；他转身走开
    evil({ s, now }) {
      sky(0.9); hills(202, 0.8); ground(204); grass(226, 262, 40); hut(318, 212, 92, 104, 0.25, now); for (const x of [-160, 560]) hut(x, 210, 66, 74, 0.3, now, x); jar(248, 228, 44, 1); jar(272, 226, 30, 0.9);
      const out = ramp(s, 0.3, 2.4), back = ramp(s, 3, 4.6), q = out * (1 - back), go = ramp(s, 4.6, 6.8), x = lerp(142, 62, go), y = 206;
      if (q > 0.02) { const c = curve(150, 206, 190, 150, 236, 178), pts = part(c, q); path(pts); ink(RED, 1, 2.6); path(pts.map(([a, b], m) => [a, b + Math.sin(m * 0.7 + now * 2) * 3 + 4])); ink(RED, 0.55, 1.2); const [a, b] = pts.at(-1); g.beginPath(); g.arc(a + 3, b + 7, 8, -1.8, 1.7); ink(RED, 1, 2.6); glow(a, b, 34, 30, RED, 0.5); }
      // 断下来的钩，留在地上
      if (back > 0.4) dim(ramp(back, 0.4, 1), () => { for (const [a, b, t] of [[176, 236, 0.3], [198, 244, 2.4], [160, 246, 4]]) { g.beginPath(); g.arc(a, b, 6, t, t + 3.6); ink('150,92,92', 0.95, 2); } });
      steps([[142, 220], [62, 220]], go); me(x, y, now, ramp(s, 5, 7), 1.15); if (back < 0.9) ring(x, y, 17, RED, 0.85 * out * (1 - back), 1.4);
    },

    // 酒罐在路中间：到它跟前脚步是歪的；盖上盖子、扣下杯子，往后的路就直了
    wine({ s, now }) {
      sky(0.95); hills(196, 0.8); ground(198); const k = ramp(s, 0.2, 2.6), stop = ramp(s, 2.6, 4), go = ramp(s, 4, 6.4); const wob = []; for (let q = 0; q <= 1.001; q += 0.02) wob.push([lerp(-40, 142, q), 232 + Math.sin(q * 15) * 17 * (0.35 + 0.65 * q)]);
      path(part(wob, k)); ink('190,120,150', 0.85, 1.6); steps(wob, k, '214,150,170', 0.9, 10); if (go > 0) { seg(258, 232, lerp(258, 340, go), 232, GOLD, 0.9, 1.6); steps([[258, 232], [340, 232]], go, GOLD, 0.95, 10); }
      jar(200, 236, 92, 1); for (let n = 0; n < 3; n++) smoke(194 + n * 6, 142, 1.9 * (1 - stop), now, n * 2, 40 - (n % 2) * 10);
      // 布盖子，用绳扎住
      dim(ramp(stop, 0.1, 0.5), () => { const y = 144 - 26 * (1 - ramp(stop, 0.1, 0.8)); shape([[180, y + 9], [180, y - 9, 200, y - 10], [220, y - 9, 220, y + 9], [210, y + 5, 200, y + 10], [190, y + 5, 180, y + 9]]); g.closePath(); fill('#3a4a78'); ink(LAMP, 1, 1.3); seg(184, y + 3, 216, y + 3, GOLD, 1, 2); });
      at(252, 238, Math.PI * stop, () => { g.translate(0, stop > 0.5 ? 2 : -4); bowl(0, 0, 0.9); });
      const [wx, wy] = along(wob, k), pass = curve(142, 232, 196, 286, 258, 232), [px, py] = along(pass, stop), x = go > 0 ? lerp(258, 340, go) : stop > 0 ? px : wx, y = (go > 0 ? 232 : stop > 0 ? py : wy) - 14; if (stop > 0) steps(pass, stop, GOLD, 0.7, 10); me(x, y + (1 - stop) * Math.sin(now * 5) * 2, now, go, 1.1);
    },

    // 整夜守着一盏灯：星星转过去，灯快灭了，他添上油，又亮起来
    watch({ s, now }) {
      const t = ramp(s, 0, 7.4), low = ramp(s, 1.4, 3.4) * (1 - ramp(s, 4.2, 5.4)), lit = 1 - 0.72 * low; sky(1); dawn(0.3 * ramp(s, 6, 8));
      for (let n = 0; n < 22; n++) { const r = 60 + n * 19, a = RND[n][0] * TAU; g.beginPath(); g.arc(200, -30, r, a, a + 0.12 + 1.15 * t); ink(LAMP, 0.42, 1); const e = a + 0.12 + 1.15 * t; ell(200 + Math.cos(e) * r, -30 + Math.sin(e) * r, 1.5, 1.5); fill(`rgba(${LAMP},0.95)`); }
      hills(208, 0.9); ground(210); glow(200, 150, 190 * lit, 130 * lit, GOLD, 0.42 * lit);
      // 灯架
      seg(200, 172, 200, 226, PALE, 0.95, 3); ell(200, 228, 24, 5); fill('#22304f'); ink(PALE, 0.95, 1.2); for (const y of [190, 206]) seg(195, y, 205, y, GOLD, 0.8, 1.4); shape([[166, 160], [170, 176, 200, 176], [232, 176, 240, 158]]); g.closePath(); fill('#1a2747'); ink(GOLD, 1, 1.5); flame(228, 162, 62 * lit, now, 1, 1, ORA, GOLD);
      const k = ramp(s, 3, 3.9), off = ramp(s, 5.6, 6.8), up = k * (1 - off); at(lerp(126, 170, up), lerp(228, 146, up), 1.15 * up, () => jar(0, 0, 28, 1)); if (up > 0.8) seg(188, 134, 188, 160, '244,214,140', 1, 1.8);
      me(lerp(100, 140, up), lerp(206, 134, up), now, ramp(s, 5, 7), 1.15);
    },

    // 先把自己撑得又高又大，一圈圈风；风停了，落下来，低过对面的长者
    humble({ s, now }) {
      const k = ramp(s, 1.8, 5), b = 1 - k; sky(1); hills(214, 0.8); ground(216); const x = 130, y = lerp(112, 206, k);
      for (let n = 0; n < 5; n++) { const pts = []; for (let q = L; q <= R; q += 6) pts.push([q, 70 + n * 26 + Math.sin(q * 0.03 + now * 2 + n) * 12 * b]); path(pts); ink(PALE, 0.26 * b, 1); }
      dim(b, () => { glow(x, y, 120, 110, '170,150,230', 0.45); for (let n = 0; n < 34; n++) { const t = (n / 34) * TAU, q = (n % 2 ? 62 : 80) * (0.95 + 0.05 * Math.sin(now * 3 + n)) * lerp(0.4, 1, b); seg(x + Math.cos(t) * 24, y + Math.sin(t) * 24, x + Math.cos(t) * q, y + Math.sin(t) * q, '190,170,240', 0.9, 1.4); } for (const r of [30, 42, 54]) ring(x, y, r * lerp(0.4, 1, b), '190,170,240', 0.85, 1.2); });
      shape([[232, 216], [240, 184, 262, 182], [326, 182], [346, 184, 352, 216]]); g.closePath(); fill('#1a2747'); ink(PALE, 0.9, 1.3); for (const y1 of [194, 205]) seg(240, y1, 344, y1, PALE, 0.25, 0.7); for (const [q, r] of [[292, 8.5]]) { glow(q, 164, 50, 42, SAGE, 0.35 * lerp(0.4, 1, k)); light(q, 164, r, SAGE, lerp(0.55, 1, k)); ring(q, 164, 13, SAGE, 0.8, 1.2); }
      if (k > 0.96) for (const q of [98, 162]) flower(q, 222, 6, PINK, ramp(s, 5, 6)); me(x, y + 6 * ramp(s, 5, 6.2), now, k, lerp(1.4, 1, k));
    },

    // 一碗饭就够了，别的东西他没去拿；他记得这碗饭是谁给的，带着花回去谢他
    thanks({ s, now }) {
      sky(1); hills(192, 0.8); ground(194); grass(206, 262, 60); hut(36, 206, 68, 80, 1, now); hut(-90, 204, 60, 70, 0.8, now, 2); hut(-230, 206, 60, 70, 0.8, now, 3);
      // 路边那堆好东西
      bale(320, 222, 46, 32, 0.95); jar(356, 224, 50, 0.95); jar(286, 224, 36, 0.95); bale(322, 190, 34, 22, 0.95); fruit(286, 188, 0.9); jar(382, 226, 34, 0.95); for (let n = 0; n < 6; n++) bale(440 + n * 60, 226, 40, 30, 0.7);
      // 先是那个人把一碗饭递过来；后来他带着花走回去
      const gave = ramp(s, 0.2, 2), k = ramp(s, 3, 5.8), x = lerp(222, 132, k); for (let n = 0; n < 3; n++) flower(lerp(196, 104, k) - (n - 1) * 11, 232 - (n === 1 ? 5 : 0), 7, PINK, ramp(s, 2.2, 3));
      glow(82, 208, 44, 38, ORA, 0.4 * ramp(s, 4.4, 6)); light(80, 208, 6, ORA, 1); ring(80, 208, 12, ORA, 0.5 + 0.5 * ramp(s, 4.4, 6), 1.3);
      steps([[222, 244], [132, 244]], k); bowl(lerp(lerp(104, 242, gave), 154, k), 232 - 26 * Math.sin(Math.PI * gave), 1.05, 0.95); me(x, 206, now, ramp(s, 1.6, 2.6) * 0.5 + 0.5 * ramp(s, 4.8, 6.4), 1.1);
    },

    // 月亮圆了：各家的人沿着小路来到树下，坐下来听
    hear({ s, now }) {
      sky(1); moon(332, lerp(150, 34, ramp(s, 0, 5)), 1); hills(172, 1); ground(174); hut(36, 184, 46, 52, 0.9, now, 1); hut(-60, 190, 50, 56, 0.9, now, 2); hut(-190, 188, 50, 56, 0.9, now, 3); hut(486, 190, 50, 56, 0.9, now, 4); hut(610, 188, 50, 56, 0.9, now, 5);
      tree(206, 190, 1.35, now, 1, 2); glow(206, 176, 150, 80, GOLD, 0.35); seat(206, 206, 36); buddha(206, 184, now, 1.2); const k = ramp(s, 4, 6);
      for (let n = 0; n < 4; n++) { const t = (now * 0.2 + n / 4) % 1; ell(206, 196, 40 + t * 170, 14 + t * 62); ink(GOLD, 0.65 * (1 - t) * k, 1.2); }
      for (let n = 0; n < 30; n++) { const row = n % 3, m = Math.floor(n / 3), x = 206 + (m - 4.5) * 34 + (row === 1 ? 14 : 0) + (RND[n][0] - 0.5) * 24, y = 232 + row * 13 + (RND[n][1] - 0.5) * 10, q = ramp(s, RND[n][2] * 1.8, 2.8 + RND[n][2] * 1.8), left = x < 206; if (Math.abs(x - 170) < 17 && row === 0) continue; const X = lerp(left ? x - 240 : x + 260, x, q), Y = lerp(192, y, q); folk(X, Y - Math.abs(Math.sin(now * 4 + n)) * 1.6 * (1 - q), 3 + row * 0.4, LAMP, 0.95); }
      const q = ramp(s, 0.2, 3.6); me(lerp(48, 170, q), lerp(196, 228, q), now, k, 0.95);
    },

    // 刺一样的话一阵阵飞来，到他跟前就落在地上；他没有扔回去
    patience({ s, now }) {
      sky(0.9); hills(210, 0.7); ground(212); const x = 128, y = 172, calm = ramp(s, 4.4, 6.2), M = [[330, 148], [348, 190]]; M.forEach(([a, b], n) => { dim(1 - 0.6 * calm, () => { glow(a, b, 40, 36, RED, 0.45); for (let m = 0; m < 12; m++) { const t = (m / 12) * TAU, q = 14 + 5 * Math.abs(Math.sin(now * 5 + m + n)); seg(a + Math.cos(t) * 8, b + Math.sin(t) * 8, a + Math.cos(t) * q, b + Math.sin(t) * q, RED, 1, 1.4); } light(a, b, 5.4, RED, 1); }); });
      // 箭：尖朝着他。飞到跟前就没了力气，一头扎在他面前的地上
      const bolt = (px, py, t, c) => at(px, py, t, () => { seg(-20, 0, 19, 0, c, 1, 2.4); path([[-27, 0], [-15, -6.5], [-15, 6.5]]); g.closePath(); fill(`rgba(${c},1)`); for (const q of [12, 17]) for (const d of [-1, 1]) seg(q, 0, q + 6, d * 6, c, 1, 1.6); });
      for (let n = 0; n < 7; n++) { const t0 = 0.3 + n * 0.55, q = cl((s - t0) / 0.9), f = ramp(s, t0 + 0.85, t0 + 1.6); if (q <= 0) continue; const [a, b] = M[n % 2], ex = x + 52, ey = y - 18 + (n % 3) * 17, gx = 176 + n * 21, gy = 212 + (n % 2) * 22; if (f <= 0) bolt(lerp(a - 26, ex, q), lerp(b, ey, q), Math.atan2(b - ey, a - ex), RED); else bolt(lerp(ex, gx, f), lerp(ey, gy, f * f), -0.95 * f + (RND[n][0] - 0.5) * 0.3 * f, '214,128,112'); if (f > 0.98) { ell(gx - 15, gy + 21, 9, 2.6); ink(PALE, 0.7, 1); } }
      for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(x, y, 23 + n * 6, -0.9, 0.9); ink(LAMP, 0.9 - n * 0.25, 1.4); } me(x, y, now, ramp(s, 4, 6), 1.3);
    },

    // 前面的桥断了，他没看见；有人喊住他，他停下来，从好的那条桥过去
    advice({ s, now }) {
      const a = ramp(s, 0.2, 2.2), call = ramp(s, 1.4, 2.2) * (1 - 0.5 * ramp(s, 5, 6.4)), b = ramp(s, 3, 6.6); sky(1); hills(150, 0.8); ground(152);
      // 深沟
      const E = [], F = []; for (let u = 0; u <= 1.001; u += 0.1) { const y = lerp(152, 300, u), j = (RND[Math.round(u * 10)][0] - 0.5) * 7; E.push([206 - u * 16 + j, y]); F.push([246 + u * 26 + j, y]); } path([...E, ...[...F].reverse()]); g.closePath(); fill('#05091a'); path(E); ink(PALE, 0.95, 1.5); path(F); ink(PALE, 0.95, 1.5);
      const plank = (x0, x1, y, h) => { g.beginPath(); g.rect(x0, y, x1 - x0, h); fill('#3a3a4c'); ink(GOLD, 0.95, 1.1); for (let x = x0 + 8; x < x1 - 2; x += 8) seg(x, y, x, y + h, GOLD, 0.6, 0.8); };
      plank(182, 216, 176, 11); plank(244, 276, 176, 11); at(228, 204, 0.9, () => plank(-10, 8, 0, 8)); at(218, 222, -0.5, () => plank(-6, 8, 0, 7)); plank(172, 286, 238, 13);
      const w1 = [[24, 180], [168, 180]], w2 = [...curve(168, 180, 120, 196, 150, 240, 16), ...curve(150, 244, 220, 244, 332, 234, 24)]; seg(L, 188, 182, 188, PALE, 0.35, 0.9); seg(276, 188, R, 188, PALE, 0.35, 0.9);
      steps(w1.map(([x, y]) => [x, y + 8]), a, LAMP, 0.6); steps(w2, b); folk(312, 162, 5.4, SAGE); ring(312, 162, 11, SAGE, 0.7, 1); for (let n = 0; n < 4; n++) { const t = (now * 0.4 + n / 4) % 1; g.beginPath(); g.arc(312, 162, 14 + t * 92, Math.PI - 0.5, Math.PI + 0.4); ink(SAGE, 0.95 * Math.sin(Math.PI * cl(t + 0.1)) * call, 1.5); }
      const [x, y] = b > 0 ? along(w2, b) : along(w1, a); me(x, y - 4, now, ramp(s, 5.4, 7), 1);
    },

    // 树林里的修行人：晾着的衣、钵。他来坐下，话一来一往，中间越来越亮
    visit({ s, now }) {
      const k = ramp(s, 0.2, 2.6), talk = ramp(s, 2.6, 5.6); sky(1); hills(170, 0.7); ground(172); for (const [x, y, z, n] of [[-300, 190, 1, 1], [-170, 196, 0.9, 2], [-50, 190, 1.05, 3], [66, 186, 1.02, 4], [338, 188, 1.05, 5], [456, 194, 0.95, 6], [580, 190, 1.05, 7], [710, 194, 0.9, 8]]) tree(x, y, z, now, 0.9, n);
      // 树之间一根绳，晾着一件衣
      shape([[96, 126], [200, 140, 306, 126]]); ink(PALE, 0.8, 1); const sw = Math.sin(now * 1.2) * 2; shape([[222, 132], [240, 131], [243 + sw, 152], [232, 156, 224 + sw, 153]]); g.closePath(); fill('#4c3826'); ink(ORA, 0.8, 1); shape([[178, 134], [228, 132], [230, 150, 226 + sw, 168], [218, 176, 211 + sw, 169], [203, 164, 196 + sw, 172], [188, 178, 181 + sw, 169], [174, 152, 178, 134]]); g.closePath(); fill('#6a4a2c'); ink(ORA, 0.95, 1.2); for (const q of [0.2, 0.42, 0.63, 0.82]) { const a = lerp(178, 228, q); shape([[a, 134], [a - 3, 150, lerp(181, 226, q) + sw, 166]]); ink(ORA, 0.45, 0.8); }
      const C = [200, 226], P = [[126, 210], [168, 200], [234, 200], [276, 210], [280, 242]]; glow(...C, 90 * talk + 10, 44 * talk + 6, GOLD, 0.55 * talk); for (const [x, y] of P) { light(x, y, 5, SAGE, 1); ring(x, y, 10, SAGE, 0.6, 1); bowl(x + (x < 200 ? -16 : 16), y + 8, 0.6); }
      const X = lerp(10, 122, k), Y = lerp(256, 244, k); steps([[10, 262], [122, 252]], k); const all = [...P, [122, 244]];
      if (talk > 0.02) for (const [i, j, o] of [[5, 2, 0], [2, 0, 0.3], [1, 4, 0.6], [3, 5, 0.15], [4, 0, 0.8], [5, 1, 0.5]]) { const [a, b] = all[i], [c, d] = all[j], w = curve(a, b - 8, (a + c) / 2, Math.min(b, d) - 34, c, d - 8), t = (now * 0.3 + o) % 1; path(part(w, talk)); ink(GOLD, 0.55, 1); if (t < talk) { const [px, py] = along(w, t); ell(px, py, 2.6, 2.6); fill('rgba(255,226,158,1)'); } }
      me(X, Y, now, talk, 1);
    },

    // 离开灯火和音乐的城，过河，在一棵树下的草垫上坐下
    pure({ s, now }) {
      const k = ramp(s, 0.2, 4.6); sky(1); hills(162, 0.8); ground(164); for (let n = 0; n < 13; n++) { const x = 84 - n * 38, h = 34 + (n * 17) % 26, w = 30; g.beginPath(); g.rect(x - w / 2, 178 - h, w, h); fill(DARK); ink(PALE, 0.8, 1); seg(x - w / 2 - 2, 178 - h, x + w / 2 + 2, 178 - h, PALE, 0.95, 1.5); for (let q = 0; q < 4; q++) { g.beginPath(); g.rect(x - 9 + (q % 2) * 11, 184 - h + Math.floor(q / 2) * 11, 5, 6); fill(`rgba(255,196,130,${0.75 + 0.2 * Math.sin(now * 2 + n + q)})`); } } glow(-10, 150, 170, 60, ORA, 0.32);
      // 屋顶之间挂着一串串灯笼
      for (let n = -4; n < 2; n++) { const x = n * 38 + 8, c = curve(x, 132 - ((n + 9) * 7) % 9, x + 19, 156, x + 38, 134 - ((n + 9) * 5) % 9, 12); path(c); ink(PINK, 0.8, 1); for (let m = 2; m < 12; m += 3) { const [a, b] = c[m]; glow(a, b + 4, 11, 11, ORA, 0.6); ell(a, b + 4 + Math.sin(now * 2 + m) * 0.5, 2.8, 3.6); fill('rgba(255,206,130,1)'); } }
      const A = [], B = []; for (let u = 0; u <= 1.001; u += 0.05) { const y = lerp(165, 300, u), x = 152 + Math.sin(u * 4 + 1) * 8 - u * 12; A.push([x - 10 - u * 22, y]); B.push([x + 10 + u * 22, y]); } path([...A, ...[...B].reverse()]); g.closePath(); fill('#27477a'); path(A); ink(LAMP, 0.9, 1.2); path(B); ink(LAMP, 0.9, 1.2); for (let n = 0; n < 6; n++) { const x = 122 + n * 11, y = 214 + n * 1.5; ell(x, y, 4.6, 2.2); fill('#3a4a70'); ink(PALE, 0.95, 1); }
      tree(300, 196, 1.32, now, 1, 3); for (const x of [470, 640]) tree(x, 200, 1.05, now, 0.8, x % 2); ell(290, 230, 34, 6.5); fill('#3a3a2c'); ink(LEAF, 0.9, 1.1); for (let n = -5; n <= 5; n++) seg(290 + n * 5, 225, 290 + n * 5.6, 235, LEAF, 0.5, 0.7); jar(340, 234, 22, 0.95); bowl(248, 234, 0.75);
      const w = curve(66, 196, 170, 232, 290, 214); steps(w.map(([x, y]) => [x, y + 8]), k); const [x, y] = along(w, k); me(x, y - 2, now, ramp(s, 4.4, 6.8), 1.15);
    },

    // 雾散开，后面有四样：苦、苦从哪里来、苦停了、一条路
    truths({ s, now }) {
      sky(1); hills(256, 0.7); ground(258); const k = ramp(s, 0.6, 5), P = [[58, 140], [152, 104], [248, 104], [342, 140]];
      P.forEach(([x, y], n) => {
        const a = ramp(k, n * 0.18, n * 0.18 + 0.4); glow(x, y, 66, 60, n < 2 ? RED : GOLD, 0.3 * a); discs(x, y, 40, n < 2 ? RED : GOLD, a); g.save(); ell(x, y, 38, 38); g.clip(); dim(lerp(0.12, 1, a), () => {
          if (n === 0) { tangle(x, y, 33, 1, now); }
          if (n === 1) { hooks(x, y, 36, 1, now, 9); light(x, y, 4, LAMP, 1); }
          if (n === 2) { for (let m = 0; m < 3; m++) ring(x, y, 13 + m * 8 + Math.sin(now + m) * 0.6, GOLD, 0.9 - m * 0.22, 1.3); light(x, y, 6, GOLD, 1); }
          if (n === 3) { road(x + 4, y - 18, x, y + 44, 1.6, 22, { bend: 5, edge: GOLD }); glow(x + 4, y - 18, 26, 16, GOLD, 0.8); light(x + 4, y - 18, 3, GOLD, 1); }
        }); g.restore(); dash(() => seg(200, 212, lerp(200, x, a * 0.62), lerp(212, y + 30, a * 0.62), LAMP, 0.5 * a, 1), [3, 4]);
      });
      // 雾：往两边让开
      for (let n = 0; n < 18; n++) { const [a, b, c] = RND[n + 20], d = a < 0.5 ? -1 : 1, x = 40 + a * 320 + d * ramp(s, 0.4 + b * 1.2, 5) * 330, y = 84 + b * 90; dim(1 - 0.5 * k, () => { ell(x, y, 52 + c * 20, 17); fill('#2a3555'); for (let m = 0; m < 3; m++) { ell(x, y + m * 2, (52 + c * 20) * (1 - m * 0.2), 17 * (1 - m * 0.2), 0, 3, 6.2); ink(PALE, 0.6 - m * 0.15, 0.9); } }); }
      me(200, 226, now, ramp(s, 4.6, 6.6), 1.2);
    },

    // 三把火一把一把熄掉，只剩下烟，再连烟也没有；他自己成了金光
    cool({ s, now }) {
      const F = [[92, RED, ORA], [200, '232,72,60', RED], [308, '150,120,170', '112,96,140']], end = ramp(s, 5, 7.4); sky(lerp(0.7, 1, end)); hills(230, 0.7); ground(232);
      F.forEach(([x, c, c2], n) => { const o = ramp(s, 1 + n * 1.1, 2.4 + n * 1.1), y = 232 - (n === 1 ? 0 : 0); glow(x, y - 40, 84, 86, c, 0.45 * (1 - o)); for (const d of [-1, 1]) flame(x + d * 20, y, 56 * (1 - o), now, n * 3 + d, 0.9, c, c2); flame(x, y, 100 * (1 - o), now, n, 1, c, c2); for (let m = -1; m <= 1; m++) smoke(x + m * 9, y - 6, o * (1 - ramp(s, 5.6, 7.6)) , now, n + m, 54); for (let m = -2; m <= 2; m++) { ell(x + m * 10, y + 1 + (m % 2) * 2, 7, 3); fill('#26304a'); ink(PALE, 0.6 * Math.max(0.2, o), 0.8); } });
      glow(200, 116, 190, 130, GOLD, 0.5 * end); for (let n = 0; n < 4; n++) ring(200, 116, 26 + n * 20 + Math.sin(now * 0.9 + n), GOLD, end * (0.75 - n * 0.16), 1.2); light(200, 116, 7.5, LAMP, 1 - end); light(200, 116, 9.5, GOLD, end); ring(200, 116, 15, end > 0.5 ? GOLD : LAMP, 0.95, 1.5);
    },

    // 四对，从两边碰过来：得 / 失，有名 / 无名，称赞 / 责骂，乐 / 苦。先被推得晃；后来都从旁边流过去，他不动
    touch({ s, now, p }) {
      const h = p.hold, w = 1 - h, X = 200 + Math.sin(now * 2.6) * 9 * w, Y = 142 + Math.cos(now * 3.1) * 4 * w; sky(0.95); hills(268, 0.6);
      const Q = [[46, 'got'], [110, 'fame'], [174, 'praise'], [238, 'joy']]; Q.forEach(([y, kind], n) => { for (const d of [-1, 1]) {
        const x = 200 + d * 148, a = ramp(s + (h > 0.01 ? 9 : 0), n * 0.45 + (d > 0 ? 0.3 : 0), n * 0.45 + 1.1), c = d < 0 ? GOLD : RED;
        dim(a, () => at(x, y, 0, () => {
          g.scale(0.86, 0.86); g.translate(-x, -y); discs(x, y, 33, c, 0.9);
          if (kind === 'got') { if (d < 0) { bale(x, y + 20, 26, 18, 1); jar(x - 15, y + 20, 22, 1); jar(x + 16, y + 20, 22, 1); fruit(x, y - 4, 0.75); } else { bowl(x, y + 6, 1.4); dash(() => { ell(x, y - 13, 9, 7); ink(RED, 0.9, 1.1); }, [2, 3]); } }
          // 有名：许多人围拢过来；无名：一个人待着，旁边空空的
          if (kind === 'fame') { if (d < 0) { glow(x, y - 9, 22, 22, GOLD, 0.6); light(x, y - 10, 5, GOLD, 1); for (let m = 0; m < 9; m++) light(x + (m < 4 ? m - 1.5 : m - 6) * (m < 4 ? 9 : 10), y + (m < 4 ? 5 : 15) + (m % 2) * 2, 2.5, LAMP, 1); } else { light(x + 8, y + 8, 3.6, RED, 0.95); ell(x + 8, y + 16, 11, 3); ink(RED, 0.7, 1); } }
          if (kind === 'praise') for (let m = 0; m < 3; m++) { const f = m - 1; if (d < 0) { light(x - 10, y + f * 15, 3, LAMP, 1); g.beginPath(); g.arc(x - 10, y + f * 15, 9 + Math.sin(now * 2 + m), -0.8, 0.8); ink(GOLD, 1, 1.4); g.beginPath(); g.arc(x - 10, y + f * 15, 15, -0.7, 0.7); ink(GOLD, 0.7, 1.2); } else { light(x + 10, y + f * 15, 3, RED, 1); path([[x + 3, y + f * 15 - 4], [x - 5, y + f * 15 + 3], [x - 9, y + f * 15 - 4], [x - 19, y + f * 15 + 2]]); ink(RED, 1, 1.6); } }
          if (kind === 'joy') { if (d < 0) { flower(x - 9, y - 5, 12); flower(x + 11, y + 7, 9, GOLD); flower(x + 6, y - 14, 7); } else { for (const m of [-1, 0, 1]) thorns(curve(x + m * 5, y + 24, x + m * 9, y, x + m * 17, y - 22 + Math.abs(m) * 6, 10), RED, 1, 0.9); } }
        }));
        // 往他身上推的波：先撞上他，后来从上下绕开
        for (let m = 0; m < 3; m++) { const pts = [], off = (m - 1) * 7; for (let q = 0; q <= 1.001; q += 0.04) { const px = lerp(x - d * 36, X + d * 18, q), py = lerp(y + off, Y + off * 0.8 + (n - 1.5) * 6, ease(q)); pts.push([px, py + Math.sin(q * 12 - now * 4 * w + m) * 2.4 * w]); } dim(w * a, () => { path(pts); ink(c, 0.85, 1.4); }); }
        if (h > 0.02) for (let m = 0; m < 2; m++) { const pts = []; for (let q = 0; q <= 1.001; q += 0.05) { const px = lerp(x - d * 36, 200 + d * 40, q), v = [-54, -32, 32, 54][n]; pts.push([px, lerp(y + m * 8 - 4, 142 + v, ease(q))]); } dim(0.5 * h, () => { path(pts); ink(c, 0.7, 1); }); }
      } });
      ring(X, Y, 26 + Math.sin(now * 6) * 2 * w, LAMP, 0.7 * w, 1.2);
      // 沾在身上的尘，落下去
      for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + RND[n][0], q = 10 + RND[n][1] * 13, f = ramp(h, 0.2 + RND[n][2] * 0.3, 0.7 + RND[n][2] * 0.3); ell(X + Math.cos(t) * q, Y + Math.sin(t) * q + f * f * (120 - Math.sin(t) * q), 1.8, 1.8); fill(`rgba(160,150,150,${0.95 * (1 - f * 0.6)})`); }
      glow(200, 142, 110 * h + 1, 92 * h + 1, GOLD, 0.45 * h); me(X, Y, now, h, 1.45);
    },

    // 五个人往五个方向走：过山、穿林、过河、走荒地、进城。到哪里，哪里都是安稳的
    roads({ s, now }) {
      const LAY = [[104, 26, '#16234a'], [150, 16, '#182850'], [200, 9, '#1b2d58']]; sky(1); LAY.forEach(([y0, h, c], m) => { const pts = []; for (let x = L; x <= R; x += 5) pts.push([x, y0 - h * (0.5 + 0.5 * Math.sin(x * (0.017 - m * 0.003) + m * 2 + 1) + 0.25 * Math.sin(x * 0.04 + m))]); path([...pts, [R, 700], [L, 700]]); g.closePath(); fill(c); path(pts); ink(PALE, 0.75, 1.2); for (let n = 1; n < 4; n++) { path(pts.map(([x, y]) => [x, y + n * 5])); ink(PALE, 0.16, 0.6); } });
      for (const [x, y, k, n] of [[36, 176, 0.5, 1], [64, 184, 0.56, 2], [92, 178, 0.5, 3], [14, 188, 0.6, 4], [-60, 180, 0.6, 5], [-130, 190, 0.7, 6], [-230, 186, 0.6, 7]]) tree(x, y, k, now, 0.9, n);
      for (const [x, y, w, h, n] of [[310, 188, 24, 28, 1], [336, 182, 26, 32, 2], [362, 190, 24, 28, 3], [440, 190, 30, 34, 4], [520, 186, 30, 34, 5], [640, 190, 30, 36, 6]]) hut(x, y, w, h, 1, now, n);
      // 左下的河
      const Rv = []; for (let x = L; x <= 170; x += 8) Rv.push([x, 246 - (x + 100) * 0.03 + Math.sin(x * 0.03) * 3]); path([...Rv, ...[...Rv].reverse().map(([x, y]) => [x - 4, y + 17])]); g.closePath(); fill('#27477a'); path(Rv); ink(LAMP, 0.9, 1.1); for (let n = 0; n < 3; n++) { path(Rv.map(([x, y]) => [x, y + 4 + n * 4 + Math.sin(x * 0.08 + now * 1.4) * 0.8])); ink(LAMP, 0.35, 0.7); }
      const C = [200, 222], W = [curve(...C, 150, 200, 54, 196), curve(...C, 214, 150, 176, 88), curve(...C, 290, 210, 334, 194), curve(...C, 140, 226, 44, 262), curve(...C, 280, 240, 372, 254)];
      W.push(curve(...C, 60, 210, -180, 200), curve(...C, 380, 216, 560, 200)); W.forEach((w, n) => { const k = ramp(s, 0.4 + (n % 5) * 0.35, 5 + (n % 5) * 0.35); path(w); ink(PALE, 0.3, 1); path(part(w, k)); ink(GOLD, 0.95, 1.8); const [x, y] = along(w, k); glow(x, y, 40, 30, GOLD, 0.4 * k); light(x, y - 3, 4.6, LAMP, 1); ring(x, y - 3, 9.5, GOLD, 1, 1.5); ring(x, y - 3, 14 + Math.sin(now * 1.4 + n), GOLD, 0.45, 0.9); });
      glow(...C, 60, 34, GOLD, 0.4); for (let n = 0; n < 3; n++) { ell(C[0], C[1], 9 + n * 8, 3 + n * 3); ink(GOLD, 0.7 - n * 0.2, 1); }
    },

    // 天亮出门：鸟只是在叫，罐子只是盛着水，鹿只是走过。他不用猜，往前走
    morning({ s, now }) {
      const k = ramp(s, 0.2, 4), go = ramp(s, 1, 6.6); sky(1 - 0.8 * k); dawn(0.35 + 0.6 * k); glow(238, 172, 240, 130, '255,214,140', 0.65 * k); ell(238, lerp(206, 160, k), 21, 21); fill('#ffe6b0'); ink('255,240,200', 1, 1.4); hills(188, 0.95); ground(190, '#1a2747'); grass(200, 262, 70);
      hut(44, 208, 84, 100, 1, now); for (const x of [-180, 590]) hut(x, 204, 64, 74, 0.8, now, x); sign(0, 122, 208, now); sign(1, 190, 210, now); deer(lerp(286, 306, ramp(s, 0, 6)), 208, 0.86, now * 2 * (1 - ramp(s, 5, 6)), 1 * ramp(s, 6, 7.4));
      path([[L, 224], [R, 224], [R, 258], [L, 258]]); g.closePath(); fill('#2b3c69'); seg(L, 224, R, 224, PALE, 0.8, 1.1); seg(L, 258, R, 258, PALE, 0.8, 1.1); const x = lerp(48, 262, go), y = lerp(210, 234, ramp(go, 0, 0.18)); steps([[52, 246], [x, 246]], go > 0.05 ? 1 : 0, GOLD, 0.95); me(x, y, now, 1, 1.25);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
