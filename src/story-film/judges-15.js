// 《士师记》第 15 章故事版的画面：狐狸和火把，两条新绳子，驴腮骨，凹处裂开的泉水。
// 光照第 9 章开头：参孙 = 嫩黄绿，他的妻子 = 珊瑚粉，犹大人 蓝白，非利士人 红，耶和华 = 没有轮廓的金光加散点。她的父亲 = 陶色，妹妹 = 淡粉。
// 杀人只画灭掉的光、丢下的盾和矛；着火的房子只画房子。
import { L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE } from './1samuel-1.js';
import { BRIDE, SAMSON, STONE, WOOD } from './judges-9.js';
import { timnah } from './judges-14.js';

const HOST = '226,150,110', SIS = '255,206,196', ROPE = '232,206,150', BONE = '238,228,208', FUR = '232,150,84';
const RND = (() => { const r = seeded(1515); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '她的父亲不让他进去', set: 'shut', dur: 7, p: {} },
  { at: '就把她给了你的朋友', set: 'sister', dur: 7, p: {} },
  { at: '绑上一个火把', set: 'foxes', dur: 7.5, p: {} },
  { at: '把狐狸放进非利士人', set: 'loose', dur: 7.5, p: {} },
  { at: '一直到橄榄园', set: 'burn', dur: 7.5, p: {} },
  { at: '这是谁干的', set: 'who', dur: 6.5, p: {} },
  { at: '用火烧死了那女人和她的父亲', set: 'house', dur: 7, p: {} },
  { at: '他大大地击杀他们', set: 'strike', dur: 7, p: {} },
  { at: '然后他下去，住在以坦磐', set: 'etam', dur: 7, p: {} },
  { at: '散开布满了利希', set: 'lehi', dur: 7, p: {} },
  { at: '有三千个犹大人下到', set: 'judah', dur: 7, p: {} },
  { at: '你们要向我起誓', set: 'oath', dur: 7, p: {} },
  { at: '用两条新绳子捆住参孙', set: 'bound', dur: 7.5, p: {} },
  { at: '像烧过的亚麻一样', set: 'melt', dur: 7, p: {} },
  { at: '他看见一块新鲜的驴腮骨', set: 'jaw', dur: 7, p: {} },
  { at: '堆成一堆，又一堆', set: 'heaps', dur: 7, p: {} },
  { at: '就把腮骨从手里扔出去', set: 'throw', dur: 6.5, p: {} },
  { at: '他渴得厉害', set: 'thirst', dur: 7, p: {} },
  { at: '水就从里面流出来', set: 'spring', dur: 8, p: {} },
  { at: '参孙做了二十年以色列的士师', set: 'judge', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, sky } = K;
  const S = timnah(K), { blaze, blob, booth, curve, dot, fade, gone, haze, hill, house, kid, motes, oliveT, one, prints, scene, shape, sheaf, smoke, sparks, spear, spots, tim, tufts, village, wheat, words, zor } = S;
  const sam = (x, y, r = 10, now = 0, a = 1) => one(x, y, SAMSON, r, a, now);
  /** 狐狸，朝右跑，尾巴平着往后 */
  const fox = (x, y, k, t, dir = 1) => at(x, y, 0, () => { g.scale(k * dir, k); for (const [e, p] of [[-18, 0], [-13, 1.2], [12, 2.6], [17, 3.6]]) { const w = Math.sin(t + p) * 8, Q = [[e, -13], [e + w * 0.4 + 1, -7], [e + w, 0]]; path(Q); ink('90,52,34', 1, 3.6); path(Q); ink(FUR, 0.8, 1.3); } shape([[-22, -18], [-10, -26, 8, -23], [16, -26, 22, -31], [24, -34, 22, -39], [27, -38, 30, -33], [38, -30, 46, -23], [38, -20, 30, -20], [22, -12, 12, -10], [-6, -9, -18, -9], [-26, -12, -22, -18]]); g.closePath(); fill('#a85a2e'); ink(FUR, 1, 1.2); shape([[28, -21], [36, -21, 46, -23], [38, -27, 30, -24]]); g.closePath(); fill('#f0dcc0'); ell(33, -28, 1.1, 1.1); fill('#120c10'); ell(46, -23, 1.5, 1.3); fill('#120c10'); shape([[-20, -17], [-32, -27, -46, -21], [-56, -17, -60, -17], [-50, -10, -38, -11], [-28, -10, -20, -12]]); g.closePath(); fill('#b4632f'); ink(FUR, 1, 1.2); shape([[-50, -20], [-58, -18, -62, -17], [-54, -12, -46, -11], [-50, -15, -50, -20]]); g.closePath(); fill('#f0dcc0'); });
  /** 一对狐狸，尾巴捆在一起，中间一个火把 */
  const pair = (x, y, k, now, lit = 1, run = 1) => { const t = now * 13 * run + x * 0.03; fox(x + 58 * k, y, k, t); fox(x - 58 * k, y + 2 * k, k, t + 1.6, -1); at(x, y - 16 * k, 0, () => { g.scale(k, k); seg(0, 6, 0, -22, WOOD, 1, 3.4); for (const e of [-4, 0, 4]) seg(e - 2, -3, e + 1, 5, ROPE, 1, 1.8); g.beginPath(); g.roundRect(-4, -29, 8, 9, 2); fill('#6a4a2e'); ink(WOOD, 1, 1); if (lit > 0) fade(lit, () => S.fire(0, -27, 0.75, now)); }); };
  /** 驴的下腮骨，一排牙 */
  const jaw = (x, y, k, a = 0) => at(x, y, a, () => { g.scale(k, k); shape([[-46, 2], [-40, -5, -30, -4], [-8, -5, 12, -6], [20, -12, 22, -30], [24, -38, 29, -34], [33, -36, 38, -32], [40, -16, 36, 0], [30, 12, 14, 10], [-10, 8, -30, 8], [-42, 8, -46, 2]]); g.closePath(); fill('#cfc2a4'); ink(BONE, 1, 1.5); const tooth = (u, v, w, h) => { g.beginPath(); g.roundRect(u, v, w, h, 1.2); fill('#f6eed8'); ink('150,132,100', 0.9, 0.7); }; for (let n = 0; n < 6; n++) tooth(-14 + n * 4.6, -11, 4, 6.4); for (let n = 0; n < 3; n++) tooth(-46 + n * 3.6, -7 + n * 0.6, 3.2, 7); shape([[-26, 3], [0, 3, 16, 2], [28, -4, 30, -22]]); ink('150,132,100', 0.6, 1); });
  /** 以坦磐：一整块大岩石，中间一道斜着裂下来的石缝 */
  const etam = (x, y, k, lit = 0) => at(x, y, 0, () => { g.scale(k, k); path([[-150, 4], [-134, -50], [-108, -66], [-96, -118], [-60, -140], [-30, -168], [10, -160], [22, -172], [60, -150], [88, -112], [112, -96], [126, -44], [152, 4]]); g.closePath(); fill('#2f3860'); ink(STONE, 0.9, 1.5); for (const Q of [[[-96, -118], [-84, -80], [-92, -40], [-80, 0]], [[60, -150], [54, -108], [70, -70], [64, -20]], [[-134, -50], [-110, -30], [-112, 0]], [[112, -96], [100, -60], [108, -20]], [[-30, -168], [-38, -130], [-28, -108]]]) { path(Q); ink(STONE, 0.36, 1); } path([[-34, 4], [-40, -18], [-22, -34], [-14, -58], [10, -76], [22, -108], [56, -146], [36, -106], [34, -80], [14, -58], [22, -36], [40, -26], [38, 4]]); g.closePath(); fill('#060914'); ink(STONE, 0.9, 1.4); path([[-60, 4], [-52, -26], [-34, -44], [-30, -70]]); ink(STONE, 0.6, 1.2); path([[38, -26], [62, -34], [76, -20], [74, 4]]); ink(STONE, 0.6, 1.2); if (lit) haze(0, -14, 40, 40, lit, SAMSON); });
  /** 绳子：两股拧着，从 (x0,y0) 到 (x1,y1)，往下坠 sag */
  const rope = (x0, y0, x1, y1, sag, a = 1, w = 3.4) => { const P = Array.from({ length: 25 }, (_, n) => { const u = n / 24; return [lerp(x0, x1, u), lerp(y0, y1, u) + Math.sin(Math.PI * u) * sag]; }); path(P); ink('110,82,48', a, w + 1.6); path(P); ink(ROPE, a, w); for (let n = 1; n < 24; n++) seg(P[n][0] - 1.6, P[n][1] - w * 0.5, P[n][0] + 1.6, P[n][1] + w * 0.5, '120,90,52', a, 0.9); };
  /** 利希：平地上一道高坡 */
  const lehi = () => hill(330, 128, 200, 208, '#22305a');
  const door = (a) => { g.fillStyle = `rgba(92,64,40,${a})`; g.fillRect(270, 163, 32, 51); };
  return {
    shut({ now, s }) {
      scene(0.5, 188); wheat(200, 14, now, { n: 90, x1: 150 }); house(286, 214, 1.4, now, { lit: 0.6 }); door(ramp(s, 2, 3.2)); const t = ramp(s, 0, 2.6), x = lerp(30, 178, t); prints((u) => [lerp(0, x - 6, u), 254], 1, SAMSON, 1.1, 0.07); kid(x - 40, 258, 0.9, now, { walk: t < 1 ? 1 : 0 }); sam(x, 240, 10, now); one(282, 236, HOST, 9, 1, now); words(190, 232, 268, 230, now, SAMSON, ramp(s, 1.4, 2.2) * (1 - ramp(s, 4, 5)), 9, 8);
    },
    sister({ now, s }) {
      scene(0.45, 188); house(286, 214, 1.4, now, { lit: 0.3 }); door(1); one(262, 236, HOST, 9, 1, now); kid(118, 258, 0.9, now); sam(158, 240, 10, now); const t = ramp(s, 0.4, 3.4), x = lerp(330, 226, t); one(x, 248, SIS, 7.5, 1, now); prints((u) => [lerp(334, x + 6, u), 258], 1, SIS, 0.9, 0.16); words(252, 228, 172, 232, now, HOST, 1, 12, 14); fade(0.6 * ramp(s, 0, 1.6), () => { haze(80, 128, 80, 40, 0.8, '150,170,220'); house(76, 146, 0.6, now, { lit: 0.7 }); dot(70, 156, 5, BRIDE); dot(86, 156, 5, FOE); }); // 半透明的：她已经在别人家里
    },
    foxes({ now, s }) {
      sky(1); S.land(200); haze(200, 200, 160, 70, 0.6 * ramp(s, 2.2, 3.6), '255,170,90'); for (const [x, y, q] of [[20, 214, 0], [370, 212, 1], [-80, 246, 2], [476, 244, 3]]) pair(x, y, 0.42, now, ramp(s, 3 + q * 0.4, 4 + q * 0.4), 0); pair(200, 262, 1.35, now, ramp(s, 2, 3.4), 0); sam(lerp(350, 256, ramp(s, 0, 1.8)), 190, 10, now);
    },
    loose({ now, s }) {
      sky(0.9); S.land(184); tim(330, 196, 0.4, now); haze(200, 230, 260, 60, 0.7 * ramp(s, 0, 7), '255,140,70'); wheat(208, 70, now, { n: 330, k: 0.9 }); const t = ramp(s, 0, 7); for (const [x, y, k, d] of [[30, 226, 0.4, 0], [260, 230, 0.42, 0.08], [150, 238, 0.46, 0.05], [-60, 244, 0.48, 0.03], [360, 250, 0.52, 0.1], [70, 256, 0.54, 0.02], [440, 266, 0.58, 0.06], [230, 268, 0.6, 0.04]]) { const X = x + lerp(-60, 60, t) + Math.sin(now * 2 + x) * 5; for (let n = 1; n < 8; n++) if (t > 0.1 + d + n * 0.05) S.fire(X - n * 20, y + 3, 0.34 + 0.1 * Math.sin(n + x), now + n); pair(X, y, k, now); }
    },
    burn({ now, s }) {
      sky(1); S.land(186); const t = ramp(s, 0, 6.4), F = lerp(20, 460, t); haze(F - 60, 200, 200, 90, 0.8, '255,120,60'); wheat(204, 50, now, { n: 260, x0: L, x1: 270, cut: (x) => x < F }); for (const [x, y] of [[36, 228], [74, 250], [118, 232], [160, 254]]) { if (x > F) sheaf(x, y, 1); else for (const e of [-5, 0, 5]) seg(x + e, y, x + e * 1.4, y - 9, '70,56,60', 1, 2.4); } for (const [x, y, k] of [[300, 236, 0.85], [362, 246, 1]]) { if (x > F) oliveT(x, y, k, now); else { seg(x, y, x + 2, y - 40 * k, '96,78,80', 1, 6 * k); for (const [a, b] of [[-22, -62], [-6, -72], [16, -66], [28, -50]]) seg(x + 1, y - 34 * k, x + a * k, y + b * k, '96,78,80', 1, 2.6 * k); } } if (t < 1) for (let n = 0; n < 5; n++) blaze(F - n * 15, 226 + (n % 3) * 14, 34, 52 - n * 6, now + n, 0.95, 4); for (let n = 0; n < 24; n++) { const x = L + RND[n] * (R - L); if (x < F - 40) haze(x, 210 + RND[n + 40] * 50, 14, 6, 0.7 + 0.3 * Math.sin(now * 3 + n), '255,110,60'); } for (const x of [60, 200, 330]) if (x < F) smoke(x, 210, 130, now, 0.4); sparks(F - 30, 220, 120, 120, now, 1 - ramp(s, 6, 7), 24);
    },
    who({ now, s }) {
      sky(1); S.land(188); for (let n = 0; n < 120; n++) { const x = L + RND[n] * (R - L), y = 200 + RND[n + 130] * 74; seg(x, y, x + 1, y - 6, '104,84,84', 0.9, 1.6); } for (const x of [40, 210, 350]) smoke(x, 206, 110, now, 0.4); spots(140, 240, 100, 20, 22, 3).forEach(([x, y]) => dot(x, y, 4.4, FOE)); const t = ramp(s, 0, 4), x = lerp(400, 290, t); one(x, 238, FOE, 7, 1, now); words(x - 8, 230, 236, 236, now, FOE, ramp(s, 1.4, 2.6), 10, 12); fade(0.6 * ramp(s, 1, 4), () => { sam(286, 122, 9, now); house(344, 140, 0.6, now, { lit: 0.6 }); dot(330, 150, 4.4, BRIDE); dot(352, 150, 4.4, HOST); }); // 半透明的：报信的人说起的事
    },
    house({ now, s }) {
      sky(1); S.land(196); const f = ramp(s, 0, 2) * (1 - ramp(s, 5, 6.8)), b = ramp(s, 3, 6); haze(204, 170, 200, 130, f, '255,120,60'); house(204, 220, 1.6, now, { lit: 0.5 * (1 - b) }); g.fillStyle = `rgba(10,8,14,${0.6 * b})`; g.fillRect(118, 143, 172, 77); if (f > 0) { blaze(204, 158, 160, 90 * f, now, f, 9); blaze(204, 221, 24, 40 * f, now, f, 3); } sparks(204, 150, 140, 130, now, f, 26); smoke(204, 146, 140, now, 0.3 + 0.4 * b); spots(330, 246, 60, 14, 14, 3).forEach(([x, y]) => dot(x + 40 * ramp(s, 4, 7), y, 4.4, FOE));
    },
    strike({ now, s }) {
      sky(1); S.land(190); const t = ramp(s, 0, 5.4), X = lerp(-10, 384, t); haze(X, 236, 100, 70, 0.7, SAMSON); for (let n = 0; n < 48; n++) { const x = 16 + RND[n] * 372, y = 208 + RND[n + 60] * 58, o = cl((X - x) / 26); if (o < 1) dot(x + (x > X ? cl(1 - (x - X) / 60) * 12 : 0), y, 4.4, FOE, 1 - o); if (o > 0) gone(x, y, 4, FOE, o); } for (const [x, y, r] of [[80, 262, 0.4], [170, 220, -0.3], [250, 258, 0.7], [330, 226, 0.2]]) if (x < X) { S.shield(x, y, 0.8, r); spear(x + 14, y + 8, 40, 1, 1.4 + r * 0.3); } sam(X, 238, 11.5, now);
    },
    etam({ now, s }) {
      scene(0.3, 190); hill(-60, 132, 160, 206, '#1f2c54'); hill(440, 126, 170, 206, '#1f2c54'); S.ground(206, '#172241'); const t = ramp(s, 0, 4.4); etam(230, 232, 1.05, ramp(s, 4, 5.4)); const P = curve([-10, 214], [70, 268], [150, 262], [230, 224]), [x, y] = P(t); prints(P, t, SAMSON, 1.1, 0.06); sam(x, y - 6, lerp(10, 8, t), now);
    },
    lehi({ now, s }) {
      scene(0.25, 186); lehi(); S.ground(208, '#172241'); const t = ramp(s, 0, 5); haze(300, 230, 200, 50, 0.6 * t, FOE); for (let r = 0; r < 2; r++) for (let n = 0; n < 6; n++) { const x = 440 - n * 78 + r * 36 + (RND[n + r * 9] - 0.5) * 16, y = 224 + r * 34, q = cl(t * 2 - n * 0.17); if (q > 0) fade(q, () => { booth(x, y, 1 + r * 0.2, 0.7, FOE); for (const e of [-24, -8, 10, 26]) dot(x + e, y + 9 + (e % 3), 3.4, FOE); }); } village(-40, 200, 0.4, 0.6, now, 0.4); spots(-20, 230, 40, 10, 12, 2).forEach(([x, y]) => dot(x, y, 4, LAMP));
    },
    judah({ now, s }) {
      scene(0.2, 188); etam(300, 226, 0.95, 1); S.ground(226, '#172241'); sam(300, 214, 9, now); const t = ramp(s, 0, 5); for (let n = 0; n < 90; n++) dot(lerp(-420, -70, t) + Math.floor(n / 5) * 18.5 + (RND[n] - 0.5) * 17, 234 + (n % 5) * 9.5 + (RND[n + 100] - 0.5) * 10, 3.4, LAMP); words(270, 236, 296, 222, now, LAMP, ramp(s, 4.4, 5.4), 8, 6);
    },
    oath({ now, s }) {
      sky(1); S.land(196); etam(330, 236, 1.15, 0.7); S.ground(236, '#172241'); sam(250, 240, 11, now); spots(96, 240, 84, 16, 24, 3).forEach(([x, y]) => dot(x, y, 4.6, LAMP)); words(238, 232, 184, 234, now, SAMSON, 1 - ramp(s, 2, 3.2), 10, 9); words(184, 238, 240, 240, now, LAMP, ramp(s, 2.4, 3.6), 10, 9); for (const [x, y] of [[96, 272], [156, 274]]) for (let n = 0; n < 4; n++) { ell(x, y - n * 3.4, 17 - n, 5); ink('110,82,48', 1, 4.6); ell(x, y - n * 3.4, 17 - n, 5); ink(ROPE, 1, 2.8); } // 两盘新绳子已经放在地上
    },
    bound({ now, s }) {
      sky(1); S.land(192); etam(364, 212, 0.62, 0.4); S.ground(212, '#172241'); const t = ramp(s, 1.6, 7), x = lerp(292, 176, t), y = 240, p = ramp(s, 0, 1.6); prints((u) => [lerp(330, x + 8, u), 256], 1, SAMSON, 1.1, 0.07); [[-86, -10], [-100, 14], [-112, -2], [88, -12], [100, 12], [114, 0], [-128, 16], [130, 16]].forEach(([u, v]) => dot(x + u, y + v, 5, LAMP)); sam(x, y, 13, now); for (const [e, v] of [[-1, -3], [1, 4]]) rope(x + e * 82, y + v * 2 - 8, x + e * lerp(76, 9, p), y + v, 6 * p, 1, 4); for (const v of [-8, -3, 2, 7]) { seg(x - 10 * p, y + v - 3, x + 10 * p, y + v + 2, '110,82,48', p, 5); seg(x - 10 * p, y + v - 3, x + 10 * p, y + v + 2, ROPE, p, 3.4); }
    },
    melt({ now, s }) {
      sky(1); S.land(190); lehi(); S.ground(208, '#172241'); const b = ramp(s, 1, 4.4), h = ramp(s, 0.4, 2); S.glow(140, 190, now, h, 1.25); spots(330, 240, 80, 24, 32, 3).forEach(([x, y]) => dot(x + 30 * (1 - ramp(s, 0, 2)), y, 4.4, FOE)); words(270, 232, 164, 232, now, FOE, 1 - 0.7 * b, 22, 26); for (const [e, v] of [[-1, -4], [1, 5]]) for (let n = 0; n < 30; n++) { const u = n / 30, x0 = 140 + e * lerp(8, 84, u), y0 = 236 + v * (1 - u) + Math.sin(Math.PI * u) * 14 - u * 6, off = cl(b * 1.5 - u * 0.5); if (off < 1) seg(x0, y0, x0 + e * 3.4, y0 + 1, off > 0.05 ? '255,150,80' : ROPE, 1 - off, 4.4); if (off > 0.2) { const q = cl(off * 1.2 - 0.2); ell(x0 + Math.sin(n + now) * 4 * q, y0 + q * q * 26, 1.8, 1.1); fill(`rgba(170,164,170,${0.9 * q})`); } } sam(140, 236, 11.5, now); motes(140, 226, 8, 80, 0, TAU, now, h, { n: 24 });
    },
    jaw({ now, s }) {
      sky(1); S.land(196); S.ground(208, '#1b2446'); tufts(222, 50, now, 40); const t = ramp(s, 0.6, 3.4), x = lerp(60, 128, ramp(s, 0, 2.2)); haze(206, 236, 90, 50, 0.6, BONE); spots(372, 236, 56, 22, 24, 3).forEach(([u, v]) => dot(u, v, 4.4, FOE)); prints((u) => [lerp(20, x - 6, u), 256], 1, SAMSON, 1.1, 0.12); jaw(214, lerp(254, 208, t), 1.75, lerp(0.08, -0.5, t)); sam(x, 240, 11, now);
    },
    heaps({ now, s }) {
      sky(1); S.land(186); lehi(); S.ground(208, '#172241'); const t = ramp(s, 0, 5); for (let n = 0; n < 110; n++) { const x = -40 + RND[n] * 480, y = 212 + RND[n + 200] * 62; if (Math.hypot(x - 200, y - 236) < 20) continue; const o = cl(t * 5 - Math.hypot((x - 200) / 60, (y - 236) / 24) * 0.9); if (o < 1) dot(x, y, 3.8, FOE, 1 - o); if (o > 0) gone(x, y, 3.4, FOE, o * 0.7); } for (const [cx, k] of [[88, ramp(s, 1.2, 3.4)], [318, ramp(s, 2.6, 5)]]) { for (let n = 0; n < 6; n++) { const q = cl(k * 3 - n * 0.3); if (q > 0) spear(cx - 26 + n * 10, 262, 60, q, [-0.8, -0.45, 0.2, -0.15, 0.55, 0.9][n]); } for (let n = 0; n < 9; n++) { const q = cl(k * 3 - n * 0.22); if (q > 0) fade(q, () => { const u = cx + [-34, -12, 12, 34, -22, 0, 22, -10, 10][n], v = 262 - [0, 0, 0, 0, 13, 13, 13, 25, 25][n]; S.shield(u, v, 0.92, (RND[n + 9] - 0.5) * 1.2); }); } } sam(190, 240, 11, now); jaw(226, 214, 0.8, -0.5 + Math.sin(now * 3) * 0.12 * (1 - t)); // 两堆丢下的盾和矛
    },
    throw({ now, s }) {
      scene(0.4, 190); lehi(); S.ground(208, '#172241'); const t = ramp(s, 0.3, 3.4), P = (u) => [lerp(110, 330, u), lerp(216, 124, u) - Math.sin(Math.PI * u) * 64]; sam(86, 238, 11, now); if (t < 1) for (let n = 1; n < 12; n++) { const u = t - n * 0.03; if (u > 0) { const [x, y] = P(u); ell(x, y, 2.4, 2.4); fill(`rgba(${BONE},${0.5 - n * 0.04})`); } } const [x, y] = P(t); haze(330, 120, 70, 40, ramp(s, 3.2, 5), BONE); jaw(x, y - 4, lerp(0.8, 1, t), (t - 1) * TAU * 1.5);
    },
    thirst({ now, s }) {
      sky(0.35); S.dawn(0.9); S.land(196); S.ground(196, '#4a3632'); for (let n = 0; n < 60; n++) { const x = L + RND[n] * (R - L), y = 204 + RND[n + 80] * 80; path([[x, y], [x + 9, y + 4], [x + 6, y + 11], [x + 18, y + 15]]); ink('24,14,18', 0.75, 1.4); } const t = ramp(s, 0, 4); haze(330, 70, 150, 110, 1, '255,190,120'); K.light(330, 70, 15, '255,214,150', 1); prints((u) => [lerp(40, 160, u), 262], 1, SAMSON, 1, 0.1); sam(170, lerp(236, 250, t), lerp(10, 8, t), now, 1 - 0.5 * t); words(170, 236, 176, 130, now, SAMSON, 1, 16, 18);
    },
    spring({ now, s }) {
      sky(0.8); S.dawn(0.4); S.land(192); S.ground(196, '#33303f'); const c = ramp(s, 0.2, 1.8), w = ramp(s, 1.2, 4.6), b = ramp(s, 3.8, 6); S.glow(216, 40, now, 1 - 0.4 * b, 1); at(236, 222, 0, () => { path([[-96, 20], [-84, -14], [-60, -22], [-46, -42], [-16, -46], [-4, -30], [6, -32], [20, -48], [50, -42], [66, -20], [90, -12], [100, 20]]); g.closePath(); fill('#4a4a62'); ink(STONE, 1, 1.5); path([[-46, -42], [-40, -18], [-52, 14]]); ink(STONE, 0.4, 1); path([[50, -42], [46, -14], [60, 14]]); ink(STONE, 0.4, 1); const d = 13 * c; const N = [[lerp(-4, -16, c), lerp(-30, -46, c)], [lerp(-4, -25, c), -31], [lerp(-2, -15, c), -17], [lerp(0, -9, c), lerp(-28, -4, c)], [lerp(2, 11, c), lerp(-28, -5, c)], [lerp(3, 21, c), -18], [lerp(4, 15, c), -33], [lerp(6, 20, c), lerp(-32, -48, c)]]; path([...N, [2, -30]]); g.closePath(); fill('#070b17'); path(N); ink(STONE, c, 1.2); });
      if (w > 0) { fade(cl(w * 4), () => { for (const [c, q, wd] of [['#3a78c0', 1, 11], [`rgba(${LAMP},0.55)`, 0.5, 1.6]]) for (const e of q < 1 ? [-3, 1, 4] : [0]) { path([[238 + e, 217], [250 + e, 224], [244 + e, 231], [226 + e, 235], [222 + e, 246]]); g.strokeStyle = c; g.lineWidth = wd; g.lineJoin = 'round'; g.stroke(); } }); shape([[236 - 110 * w, 254], [236 - 60 * w, 240, 236, 241], [236 + 76 * w, 240, 236 + 120 * w, 256], [236 + 40 * w, 274, 236, 273], [236 - 80 * w, 272, 236 - 110 * w, 254]]); g.closePath(); fill('#2b61a4'); ink(LAMP, 0.8, 1.2); for (let n = 0; n < 16; n++) { const x = 236 + (RND[n] - 0.5) * 170 * w, y = 247 + RND[n + 30] * 18; seg(x, y, x + 12 * w, y, LAMP, 0.5, 1); } } haze(104, 246, 60, 46, b, SAMSON); sam(104, 246, lerp(8, 11.5, b), now, lerp(0.5, 1, b));
    },
    judge({ now, s }) {
      scene(0.5, 188); zor(now); S.ground(206, '#172241'); tim(420, 200, 0.42, now, 0.6); const t = ramp(s, 0, 6); oliveT(196, 236, lerp(0.35, 1.3, t), now, { fruit: t > 0.8 ? 1 : 0 }); shape([[266, 258], [290, 246, 326, 248], [356, 252, 366, 260], [330, 270, 296, 268], [274, 266, 266, 258]]); g.closePath(); fill('#2b61a4'); ink(LAMP, 0.8, 1.1); for (const [x, y, n] of [[330, 245, 1], [346, 242, 2], [360, 249, 3], [343, 234, 4]]) blob(x, y, 12, 8, n, '#4a4a62', STONE, 0.9); sam(150, 246, 11, now); for (let n = 0; n < 20; n++) { const q = cl(t * 20 - n); if (q > 0) dot(lerp(-60, 122 - (n % 10) * 12.5 + (RND[n] - 0.5) * 9, q), 238 + Math.floor(n / 10) * 20 + (RND[n + 30] - 0.5) * 13, 4.2, LAMP, q); } // 树长大，来的人一个接一个：二十年
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
