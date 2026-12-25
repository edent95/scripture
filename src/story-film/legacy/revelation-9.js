// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《启示录》第 9 章的画面：第五支号角，无底坑里出来的蝗虫；第六支号角，伯拉大河边放开的四个天使和两亿马军；其余的人仍不悔改。
// 光色照第 1 章开头那张表，号角、香坛照第 8 章。蝗虫画成马形的虫：铁甲、金额带、狮子牙、蝎子尾；「脸像人」「头发像女人」只在文字里说，不画。
// 骑马的人只是一点光，颜色就是他胸甲的颜色（火红、紫蓝、硫磺黄）；马是狮子头、蛇尾巴。
// 公用零件：hosts9(K) 返回 trumpets(K) 的全部，再加上：locust(x, y, k, now, { dir, open, fly, strike }) 一只蝗虫，(x, y) 是脚下中间；
//   shaftWell(x, y, k, now, { open, glow }) 无底坑的井口；mount(x, y, k, now, { dir, run, breath, c }) 狮头蛇尾的马；chain(pts, a) 一条铁链。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { STONE, WOOD } from './luke-1.js';
import { ANGEL, EVIL, FIRE, LEAF, RND, WARM } from './revelation-1.js';
import { trumpets } from './revelation-8.js';
import { beasts } from './daniel-7.js';

export const RED9 = '255,112,72', HYAC = '112,132,255', SULF = '244,220,92', IRONL = '206,216,236';

export function hosts9(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K, V = trumpets(K), { box, fade, flame, haze, poly, shape, band } = V, B = beasts(K, V);
  const bez = (a, b, c, d) => (t) => { const u = 1 - t, f = (n) => u * u * u * a[n] + 3 * u * u * t * b[n] + 3 * u * t * t * c[n] + t * t * t * d[n]; return [f(0), f(1)]; };
  /** 一节一节的甲壳：沿 P 从尾往头叠 */
  const plates = (P, n, r0, r1, c, line, lw = 1.3) => { for (let m = n; m >= 0; m--) { const t = m / n, [x, y] = P(t), [p, q] = P(Math.min(1, t + 0.04)), [u, v] = P(Math.max(0, t - 0.04)), a = Math.atan2(q - v, p - u), r = lerp(r0, r1, t); at(x, y, a, () => { ell(0, 0, r * 0.82, r); fill(c[m % 2]); ink(line, 1, lw); g.beginPath(); g.ellipse(r * 0.18, 0, r * 0.5, r * 0.76, 0, -1.2, 1.2); ink(line, 0.45, 0.9); }); } };
  const limb = (pts, w, c, line = IRONL) => { path(pts); ink(line, 1, w + 2.2); path(pts); g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
  const locust = (x, y, k, now, { dir = 1, open = 0.6, fly = 0, strike = 0, a = 1, step = 0, seed = 0 } = {}) => fade(a, () => at(x, y, 0, () => {
    g.scale(k * dir, k); const f = Math.sin(now * 3 + seed) * 4, wz = Math.sin(now * 11 + seed) * 0.09, D = '#3a3040', M = '#52404a', w = (p) => Math.sin(now * 5 + p) * 6 * step; haze(-10, -90, 150, 110, 0.5, EVIL); if (fly) g.translate(0, f);
    for (const [r, len] of [[-2.62, 150], [-2.36, 136]]) at(6, -94, r + wz * (len > 140 ? 1 : -1), () => { shape([[0, -4], [len * 0.4, -26, len, -8], [len * 1.04, 6, len * 0.6, 18], [len * 0.2, 14, 0, 4]]); g.closePath(); fill('rgba(150,140,170,0.32)'); ink('226,214,240', 0.9, 1.2); for (let n = 1; n < 6; n++) { shape([[0, 0], [len * 0.4, -14 + n * 6, len * (0.95 - n * 0.05), -8 + n * 4]]); ink('226,214,240', 0.5, 0.8); } for (let n = 2; n < 9; n++) seg(len * n * 0.11, -14, len * n * 0.11 + 5, 12, '226,214,240', 0.28, 0.7); });
    const lift = fly ? 18 : 0; for (const [a0, b0, c0, p] of [[34, 52, 48, 0], [6, 12, 4, 2]]) limb([[a0, -48], [b0 + 6, -28 + lift * 0.3], [c0 + 4 + w(p), -lift]], 4.4, D, '150,150,176'); limb([[-16, -58], [-54, -98], [-66, -lift * 1.4]], 6, D, '150,150,176');
    const s = strike, T = bez([-4, -66], [-66, -34], [-150, -40], [lerp(-134, -120, s), -116]), U = bez([lerp(-134, -120, s), -116], [lerp(-126, -100, s), -166], [lerp(-86, -40, s), lerp(-182, -190, s)], [lerp(-62, 2, s), lerp(-150, -176, s)]); plates(U, 9, 13, 8.6, ['#5a3a3a', '#6e4642'], '255,196,150'); { const [p, q] = U(1), [u, v] = U(0.92), r = Math.atan2(q - v, p - u); at(p, q, r, () => { ell(3, 0, 10, 8.6); fill('#7e3a34'); ink('255,206,160', 1, 1.5); shape([[10, -5], [26, -5, 33, 10], [22, 6, 9, 6]]); g.closePath(); fill('#f2dcb4'); ink('120,50,40', 1, 1); }); haze(p, q, 34, 30, 0.8, RED9); } plates(T, 14, 27, 13, ['#4a3a44', '#5c4850'], '232,206,186');
    shape([[-22, -92], [10, -106, 46, -100], [66, -86, 60, -54], [44, -34, 8, -38], [-24, -42, -22, -92]]); g.closePath(); fill('#5b6580'); ink(IRONL, 1, 1.8); g.save(); shape([[-22, -92], [10, -106, 46, -100], [66, -86, 60, -54], [44, -34, 8, -38], [-24, -42, -22, -92]]); g.clip(); for (let r = 0; r < 6; r++) for (let n = 0; n < 9; n++) { const X = -26 + n * 11 + (r % 2) * 5.5, Y = -96 + r * 11; g.beginPath(); g.moveTo(X, Y); g.lineTo(X, Y + 7); g.quadraticCurveTo(X + 5.5, Y + 14, X + 11, Y + 7); g.lineTo(X + 11, Y); ink(IRONL, 0.7, 1); ell(X + 5.5, Y + 4, 1, 1); fill('rgba(236,242,255,0.8)'); } g.restore();
    shape([[34, -100], [44, -132, 58, -152], [84, -158, 90, -136], [74, -112, 62, -66], [44, -78, 34, -100]]); g.closePath(); fill('#5c4850'); ink('232,206,186', 1, 1.7); for (let n = 0; n < 5; n++) { const t = n / 5; shape([[lerp(37, 54, t), lerp(-100, -142, t)], [lerp(54, 74, t), lerp(-92, -132, t), lerp(66, 86, t), lerp(-76, -126, t)]]); ink('232,206,186', 0.6, 1.1); }
    for (const [p, q] of [[104, -204], [66, -206]]) { shape([[80, -156], [p * 0.92 + 6, -186, p + Math.sin(now * 1.4 + p) * 4, q]]); ink('232,206,186', 1, 1.7); }
    const j = open * 0.5; at(78, -124, j, () => { shape([[-6, -4], [16, 2, 40, 14], [44, 20, 36, 23], [10, 18, -8, 8]]); g.closePath(); fill(M); ink('232,206,186', 1, 1.5); for (let n = 0; n < 4; n++) B.spike(12 + n * 8, 4 + n * 3, 0.36, 11 - (n % 2) * 3, 2.6, '#f6ecd2'); }); poly([[76, -128], [112, -112], [106, -100 + open * 10], [80, -116]], 'rgba(60,14,18,0.95)');
    shape([[58, -150], [70, -168, 88, -160], [108, -138, 128, -116], [132, -106, 120, -104], [100, -114, 78, -124], [60, -130, 58, -150]]); g.closePath(); fill('#6a525a'); ink('244,220,200', 1, 1.8); for (let n = 0; n < 4; n++) B.spike(92 + n * 8.4, -118 + n * 4, Math.PI + 0.3, 12 - (n % 2) * 3, 2.7, '#f6ecd2'); ell(119, -112, 1.8, 1.4); fill('#1a1016'); seg(86, -146, 95, -140, '40,16,20', 1, 4.4); seg(88, -144.6, 93, -141.4, RED9, 1, 2.2); at(73, -153, -0.42, () => band(0, 0, 17));
    for (const [a0, b0, c0, p] of [[44, 64, 60, 3], [18, 30, 20, 1]]) { limb([[a0, -46], [b0 + 4, -24 + lift * 0.3], [c0 + 4 + w(p), -lift]], 4.8, M); if (!fly) limb([[c0 + 4 + w(p), 0], [c0 + 13 + w(p), 0]], 2.4, M); } limb([[-10, -56], [-46, -112], [-54, -lift * 1.6]], 7.4, M); if (!fly) limb([[-54, 0], [-42, 0]], 2.6, M); for (let n = 0; n < 5; n++) seg(-47 - n * 1.2, -92 + n * 17, -52 - n * 1.2, -88 + n * 17, IRONL, 0.8, 1.2);
  }));
  /** 真的蝎子，侧面，头朝右 */
  const scorpion = (x, y, k, now, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); const w = Math.sin(now * 1.6) * 3; for (let n = 0; n < 4; n++) limb([[-6 + n * 11, -10], [-14 + n * 13, -20], [-20 + n * 15, 0]], 2, '#6a4a30', '255,220,170'); const T = bez([-14, -13], [-52, -4], [-72, -36], [-46 + w, -62]); plates(T, 6, 9, 5.4, ['#7a5634', '#8c663e'], '255,220,170', 1.1); at(-46 + w, -62, 0.3, () => { shape([[-4, 0], [4, -10, 16, -6], [22, 0, 24, 9], [14, 3, 2, 6]]); g.closePath(); fill('#a86a3c'); ink('255,220,170', 1, 1.1); }); plates(bez([-14, -12], [0, -16], [16, -16], [34, -11]), 6, 9, 9.5, ['#7a5634', '#8c663e'], '255,220,170', 1.1); for (const [e, z] of [[-7, -1], [3, 1]]) { limb([[36, -11], [54, -15 + e], [64, -7 + e]], 3, '#7a5634', '255,220,170'); shape([[62, -9 + e], [72, -20 + e, 86, -10 + e], [76, -10 + e, 74, -5 + e], [80, -2 + e, 88, -4 + e], [76, 6 + e, 62, -3 + e]]); g.closePath(); fill('#8c663e'); ink('255,220,170', 1, 1.1); void z; } }));
  /** 无底坑的井口：一圈大石头垒的口，铜盖子；open 盖子掀开几成 */
  const shaftWell = (x, y, k, now, { open = 0, glow = 1 } = {}) => at(x, y, 0, () => { g.scale(k, k); haze(0, -60, 170, 110, open * glow, FIRE); ell(0, -50, 70, 13); fill('#0a0508'); if (open > 0.02) { const q = g.createRadialGradient(0, -48, 0, 0, -48, 70); q.addColorStop(0, `rgba(255,110,50,${0.9 * open})`); q.addColorStop(1, 'rgba(60,10,10,0)'); ell(0, -50, 66, 11); g.fillStyle = q; g.fill(); }
    const lid = () => { shape([[-74, 0], [0, 15, 74, 0], [74, -8], [0, -20, -74, -8], [-74, 0]]); g.closePath(); fill('#7a5a30'); ink('255,222,160', 1, 1.6); shape([[-74, -8], [0, 8, 74, -8]]); ink('255,222,160', 0.9, 1.2); for (let n = -5; n <= 5; n++) { ell(n * 12.4, 3 - n * n * 0.18, 1.8, 1.8); fill('#ffe0a0'); } box(-7, -9, 14, 9, '#3a2818', '255,222,160', 1, 1.1); box(-1.6, -7, 3.2, 6, '#0a0508'); }; at(-open * 84, -50 + open * 44, -open * 1.02, lid);
    const W = [[-78, 0], [-72, -46], [0, -36, 72, -46], [78, 0], [0, 13, -78, 0]]; poly(W, '#3c4260', STONE, 1, 1.8); g.save(); shape(W); g.closePath(); g.clip(); for (let r = 0; r < 4; r++) { const Y = -44 + r * 13; shape([[-80, Y], [0, Y + 11, 80, Y]]); ink(STONE, 0.75, 1.2); for (let n = 0; n < 8; n++) { const X = -74 + n * 21 + (r % 2) * 10, D = 10 * (1 - (X / 80) ** 2); seg(X, Y + D * 0.55, X + (RND[n + r * 8][0] - 0.5) * 4, Y + 13 + D * 0.55, STONE, 0.65, 1.1); } } g.restore(); });
  /** 坑里的烟，黑里透红 */
  const pitSmoke = (x, y, h, now, a = 1, w = 40) => { V.smoke(x, y, h, now, a, { w, c: '70,54,74', spread: 2.4, n: 30, sp: 0.07 }); V.smoke(x, y, h * 0.5, now + 5, a * 0.7, { w: w * 0.7, c: '190,84,50', spread: 1.2, n: 14, sp: 0.09 }); };
  const chain = (P, a = 1, n = 22, r = 4.6) => fade(a, () => { for (let m = 0; m < n; m++) { const [x, y] = P(m / (n - 1)), [p, q] = P(Math.min(1, m / (n - 1) + 0.02)), [u, v] = P(Math.max(0, m / (n - 1) - 0.02)); at(x, y, Math.atan2(q - v, p - u), () => { ell(0, 0, r, m % 2 ? r * 0.28 : r * 0.62); ink('20,24,40', 1, 3.2); ink(IRONL, 1, 1.7); }); } });
  const snakeTail = (P, w, now) => { const A = [], C = [], N = 22; for (let n = 0; n <= N; n++) { const t = n / N, [x, y] = P(t), [p, q] = P(Math.min(1, t + 0.02)), [u, v] = P(Math.max(0, t - 0.02)), d = Math.hypot(p - u, q - v) || 1, r = w * (0.8 + 0.35 * Math.sin(Math.PI * t)) * (t > 0.9 ? 0.86 : 1); A.push([x - ((q - v) / d) * r, y + ((p - u) / d) * r]); C.push([x + ((q - v) / d) * r, y - ((p - u) / d) * r]); } path([...A, ...C.reverse()]); g.closePath(); fill('#3f6a4c'); ink('196,236,190', 1, Math.max(1, w * 0.2)); for (let n = 1; n < 20; n++) { const [x, y] = P(n / 21); ell(x, y, w * 0.36, w * 0.36); fill('rgba(216,226,120,0.9)'); } const [x, y] = P(1), [u, v] = P(0.95); at(x, y, Math.atan2(y - v, x - u), () => { const z = w / 6; g.scale(z, z); seg(16, 1, 25 + Math.sin(now * 3) * 2, 1, RED9, 1, 1.4); seg(25, 1, 30, -3, RED9, 1, 1.2); seg(25, 1, 30, 5, RED9, 1, 1.2); shape([[-6, -6], [6, -11, 16, -4], [20, 1, 15, 5], [5, 10, -6, 6]]); g.closePath(); fill('#4f8058'); ink('214,246,204', 1, 1.4); ell(8, -3.4, 1.9, 1.7); fill('#ffd24a'); ell(8.6, -3.4, 0.7, 1.5); fill('#10180e'); }); };
  /** 狮头蛇尾的马，头朝右，蹄在 y=0；breath 口里喷出来几成；c 骑的人（一点光）的颜色 */
  const mount = (x, y, k, now, { dir = 1, run = 1, breath = 0, c = null, reach = 1, a = 1, armor = 1 } = {}) => fade(a, () => at(x, y, 0, () => { g.scale(k * dir, k); const t = run ? now * 5 + x : 0.4, Z = '#4a3b52', E = '244,214,190'; haze(0, -40, 90, 70, 0.4, RED9); g.translate(0, run ? -Math.abs(Math.sin(t)) * 3 : 0);
    snakeTail((q) => { const [p, r] = bez([-30, -40], [-66, -78], [-72, 2], [-96, -40])(q); return [p, r + Math.sin(q * 5 - now * 2) * 5 * q]; }, 5, now);
    for (const [lx, ph, f, near] of [[-20, 0.7, 1, 0], [18, 3.3, -1, 0], [-25, 0, 1, 1], [14, 2.6, -1, 1]]) { const w = run ? Math.sin(t + ph) : 0, kx = lx + w * 9, ky = -14 - Math.max(0, w) * 3, fx = kx + (run ? (f > 0 ? -2 : 3) + w * 9 : 0), fy = run ? -Math.max(0, Math.cos(t + ph)) * 7 : 0; limb([[lx, -30], [kx, ky], [fx, fy]], 5, near ? Z : '#352a3e', E); seg(fx - 2, fy, fx + 4, fy, E, 1, 2.4); }
    shape([[-32, -40], [-18, -52, 4, -46], [18, -50, 28, -70], [44, -78, 48, -62], [40, -44, 32, -32], [22, -20, 4, -24], [-14, -20, -26, -24], [-38, -30, -32, -40]]); g.closePath(); fill(Z); ink(E, 1, 1.7); for (let n = 0; n < 5; n++) { shape([[-22 + n * 8, -44], [-18 + n * 8, -34, -22 + n * 8, -26]]); ink(E, 0.3, 0.9); }
    if (armor && c) { const S = [[-14, -48], [0, -45, 12, -48], [14, -34, 10, -26], [-1, -20, -12, -26], [-16, -34, -14, -48]]; shape(S); g.closePath(); fill(`rgb(${c})`); ink('255,246,226', 1, 1.4); g.save(); shape(S); g.clip(); for (let r = 0; r < 4; r++) for (let n = 0; n < 6; n++) { g.beginPath(); g.arc(-15 + n * 5.6 + (r % 2) * 2.8, -44 + r * 5.6, 3, 0.2, 2.9); ink('30,20,40', 0.75, 0.9); } g.restore(); } if (c) light(-2, -66, 6.4, c, 1);
    at(42, -72, 0, () => { g.scale(0.72, 0.72); B.cat('lion', now, { mane: 1, open: 0.35 + breath * 0.65 }); }); if (breath > 0.01) { const X = 72, Y = -66, Q = breath * reach; V.smoke(X + 6, Y - 8, 46, now, breath, { w: 9, c: '150,146,170', n: 14, lean: 1.5 * reach, sp: 0.2 }); for (let n = 0; n < 16; n++) { const u = ((now * 0.55 + n / 16) % 1), d = u * 92 * Q; at(X + d, Y + 6 + Math.sin(n * 2.4) * d * 0.16, Math.PI / 2, () => flame(0, 6, 4 + u * 5, 15 + u * 13, now, Math.sin(Math.PI * Math.min(1, u * 0.9 + 0.1)), n)); } for (let n = 0; n < 46; n++) { const [p, q, r] = RND[n + 60], u = (now * 0.4 + p) % 1, d = u * 84 * Q; ell(X + d, Y + 12 + d * 0.28 + (q - 0.5) * d * 0.4 + u * 12, 1.4 + r * 1.6, 1.4 + r * 1.6); fill(`rgba(${SULF},${breath * Math.sin(Math.PI * u)})`); } }
  }));
  return { ...V, B, bez, chain, limb, locust, mount, pitSmoke, plates, scorpion, shaftWell, snakeTail };
}

export const BEATS = [
  { at: '坑口的钥匙给了他', set: 'pit', dur: 7, p: { key: 1 } },
  { at: '他开了无底坑的坑口', set: 'pit', dur: 7, p: { key: 1, open: 1 } },
  { at: '太阳和天空都因这坑里的烟变黑了', set: 'pit', dur: 6.5, p: { key: 1, open: 1, dark: 1 } },
  { at: '有蝗虫从烟里出来', set: 'out', dur: 7.5, p: {} },
  { at: '不可伤害地上的草', set: 'spare', dur: 7.5, p: {} },
  { at: '受五个月的折磨', set: 'five', dur: 8, p: {} },
  { at: '死亡却躲开他们', set: 'flee', dur: 7.5, p: {} },
  { at: '像预备好上阵的马', set: 'near', dur: 7, p: { all: 1 } },
  { at: '牙齿像狮子的牙齿', set: 'near', dur: 6.5, p: { all: 0, head: 1 } },
  { at: '胸甲像铁的胸甲', set: 'wings', dur: 7.5, p: {} },
  { at: '像蝎子那样的尾巴和毒刺', set: 'near', dur: 7, p: { all: 0, tail: 1 } },
  { at: '它们有一个王管着它们', set: 'king', dur: 7, p: {} },
  { at: '第一样灾祸过去了', set: 'passed', dur: 7, p: {} },
  { at: '金坛的角上发出来', set: 'horns', dur: 7, p: {} },
  { at: '那里的四个天使放开', set: 'river', dur: 7, p: { see: 1 } },
  { at: '那四个天使就被放开了', set: 'river', dur: 7.5, p: { see: 1, free: 1 } },
  { at: '马军的数目有二万万', set: 'host', dur: 8, p: {} },
  { at: '火红、紫蓝、硫磺色的胸甲', set: 'riders', dur: 7, p: {} },
  { at: '马的头像狮子的头', set: 'breath', dur: 7, p: {} },
  { at: '杀死了人类的三分之一', set: 'third', dur: 8, p: {} },
  { at: '因为它们的尾巴像蛇', set: 'tails', dur: 7, p: {} },
  { at: '仍然不悔改（回头', set: 'idols', dur: 7.5, p: { come: 1 } },
  { at: '不能听，也不能走', set: 'idols', dur: 7, p: { come: 1, mute: 1 } },
  { at: '不肯离开他们的凶杀', set: 'fork', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { pit: { key: 0, open: 0, dark: 0 }, near: { all: 1, head: 0, tail: 0 }, river: { see: 0, free: 0 }, idols: { come: 0, mute: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, hills, horse, ink, jar, light, moon, path, ring, seg, sky, spokes } = K, V = hosts9(K);
  const { G, angel, band, bez, box, cam, chain, crack, fade, fields, flame, gone, goldAltar, haze, homes, locust, mount, pitSmoke, poly, scorpion, shade, shaftWell, shape, shofar, bell, smoke, snakeTail, sound, star, trees, words } = V;
  const barren = (now, y = 206) => { V.G.land((x) => y + Math.sin(x * 0.014) * 5, L, R, '#2a2436', STONE); for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n + 130], X = L + u * (R - L), Y = y + 14 + v * 76; shape([[X, Y], [X + 5, Y - 4 - w * 4, X + 10 + w * 9, Y + 1]]); ink(STONE, 0.4, 1); } };
  return {
    pit({ s, now, p, B }) {
      const { key, open: o, dark: d } = p; sky(0.9 - 0.7 * d); G.sun(74, 66, 20, now, 1 - 0.88 * d); if (d > 0.02) { ell(74, 66, 21, 21); fill(`rgba(20,12,20,${0.85 * d})`); ink('190,90,60', d, 1.2); } hills(190, L, R, 0.7); barren(now, 198);
      if (o > 0.01) { pitSmoke(214, 196, 230, now, Math.min(1, o * 1.4), 40 + 16 * d); if (d > 0.01) { for (let n = 0; n < 26; n++) { const [u, v, w] = RND[n + 14]; haze(-300 + ((u * 1000 + now * 6) % 1000), -30 + v * 110, 110 + w * 70, 46 + w * 26, 1.5 * d, '26,20,32'); } g.fillStyle = `rgba(8,6,14,${0.36 * d})`; g.fillRect(L, -400, R - L, 1200); } }
      shaftWell(214, 252, 1.08, now, { open: o }); const f = !B.p.open ? ramp(s, 0, 1.8) : 1; for (let n = 10; n > 0; n--) light(lerp(100, 74, 1) + n * 5, lerp(210, 210, 1) - n * 17 * (1 - 0) + (1 - f) * -140, 4 - n * 0.3, LAMP, 0.3 * (1 - ramp(s, 1.6, 3.4)) * (B.p.open ? 0 : 1)); const X = 84, Y = lerp(-30, 208, f); star(X, Y, 11, now, 1); haze(X, Y, 90, 80, 0.9, LAMP); const q = B.p.open ? 1 : ramp(s, 2, 5); V.key(lerp(150, lerp(128, 190, o), q), lerp(-30, lerp(196, 214, o), q), 1.25, lerp(1.4, 0.05, q), 1);
    },
    out({ s, now }) {
      sky(0.25); for (let n = 0; n < 20; n++) { const [u, v, w] = RND[n + 14]; haze(-300 + ((u * 1000 + now * 6) % 1000), -20 + v * 90, 120 + w * 70, 46, 1.4, '40,30,46'); } hills(170, L, R, 0.6); barren(now, 176); pitSmoke(120, 170, 200, now, 1, 38); shaftWell(120, 200, 0.62, now, { open: 1 });
      for (let n = 0; n < 16; n++) { const [u, v, w] = RND[n * 7 + 3], t = cl((s - 0.3 - n * 0.22) / 3.4), e = n % 2 ? 1 : n % 3 ? 1 : -1; if (t <= 0) continue; const X = lerp(120, e > 0 ? 160 + u * 330 : 90 - u * 260, ease(t)), Y = lerp(150, 26 + v * 128, ease(t)); locust(X, Y + 14 * Math.sin(now + n), lerp(0.05, 0.13 + w * 0.12, t), now, { dir: e, fly: 1, seed: n * 2 }); } locust(286, 268, lerp(0.3, 0.66, ramp(s, 2.6, 5.6)), now, { open: 0.5, a: ramp(s, 2.4, 3.6) }); scorpion(66, 274, 0.95, now);
    },
    spare({ s, now }) {
      // 草和树一根没动；额上有印的光（里面一点金）也没动；没有印的，蝗虫围过去
      sky(0.45); hills(168, L, R, 0.6); fields(now, 174, '#1b3038'); trees(now, 176, {}); const M = [[52, 252, 1], [96, 270, 1], [150, 250, 1], [232, 266, 0], [286, 252, 0], [340, 270, 0], [-60, 260, 1], [460, 258, 0]]; M.forEach(([x, y, k], n) => { light(x, y, 7.6, k ? LAMP : '214,176,190', 1); if (k) { haze(x, y, 50, 44, 0.9, GOLD); ell(x + 0.6, y - 3.6, 2.6, 2); fill('#f0a030'); } void n; });
      [[190, 118, 246, 214, 1], [330, 96, 300, 200, -1], [410, 130, 366, 216, -1], [60, 60, 210, 196, 1], [-40, 90, 268, 150, 1]].forEach(([a, b, c, d, e], n) => { const t = ramp(s, 0.4 + n * 0.5, 3.4 + n * 0.6); locust(lerp(a - e * 160, c - e * 40, t), lerp(b, d, t), 0.36, now, { fly: 1, dir: e, seed: n * 3, strike: 0.7 * t }); });
    },
    five({ s, now }) {
      // 五个月：头上五个月亮一个接一个亮起来；光没有熄，只是被蜇得发红
      sky(0.6); hills(196, L, R, 0.6); barren(now, 206); for (let n = 0; n < 5; n++) { const q = ramp(s, 0.3 + n * 1.2, 1.5 + n * 1.2), x = 64 + n * 68, y = 60 - Math.sin((n / 4) * Math.PI) * 18; ring(x, y, 17, PALE, 0.5, 1.2); at(x, y, 0, () => moon(0, 0, q)); } [[70, 244], [150, 262], [236, 246], [322, 262], [-60, 250], [470, 250]].forEach(([x, y], n) => { const h = 0.5 + 0.5 * Math.sin(now * 1.5 + n * 1.7), q = ramp(s, 0.6 + n * 0.3, 2 + n * 0.3); haze(x, y, 66, 54, (0.7 + 0.5 * h) * q, RED9); light(x, y, 8 + h * 0.8, LAMP, 1 - q); light(x, y, 8 + h * 0.8, '255,176,150', q); locust(x + 34, y - 6, 0.44, now, { dir: -1, strike: q * (0.5 + 0.5 * h), seed: n, open: 0.3, a: q }); });
    },
    flee({ s, now }) {
      // 山岩里一扇黑门（死亡）一直往远处退，追的光怎么也赶不上
      const k = ramp(s, 0.2, 6.4); sky(0.55); hills(112, L, R, 0.8); barren(now, 116); const P = (t) => [lerp(70, 330, t) + Math.sin(t * 4) * 14, lerp(330, 122, t)]; V.road(P, 70, 8, 1); const X = lerp(214, 330, k), Y = lerp(236, 122, k), z = lerp(1.45, 0.34, k); at(X, Y, 0, () => { g.scale(z, z); poly([[-128, 6], [-112, -34], [-88, -46], [-76, -88], [-48, -96], [-30, -126], [6, -118], [26, -136], [52, -104], [82, -96], [92, -54], [118, -40], [134, 6]], '#343a56', STONE, 1, 1.8); for (const L0 of [[[-88, -46], [-70, -30], [-78, 2]], [[-30, -126], [-38, -92], [-54, -70]], [[52, -104], [44, -80], [60, -50], [54, 0]], [[92, -54], [80, -30], [88, 4]]]) { path(L0); ink(STONE, 0.5, 1.2); } for (let n = 0; n < 14; n++) { const [u, v] = RND[n + 40], p = -44 + u * 84, q = -76 + v * 68; shape([[p, q], [p + 6, q - 5, p + 13, q + 1]]); ink(STONE, 0.45, 1.1); } poly([[-26, 5], [-23, -58], [22, -63], [27, 5]], '#04050a', STONE, 1, 1.8); poly([[-34, -56], [-33, -68], [31, -74], [34, -61]], '#565d80', STONE, 1, 1.4); });
      for (let n = 0; n < 7; n++) { const [u, v] = RND[n + 71], t = cl(0.1 + n * 0.05 + k * 0.36), [x, y] = P(t), r = lerp(8, 3.6, t), e = (u - 0.5) * 60 * (1 - t); for (let m = 1; m < 6; m++) { const [p, q] = P(cl(t - m * 0.03)); ell(p + e, q + 6, 1.8, 1.1); fill(`rgba(${LAMP},${0.55 - m * 0.09})`); } light(x + e, y + v * 6, r, '255,186,164', 1); }
    },
    near({ s, now, p, B }) {
      // 同一只蝗虫：先看全身，再推近看嘴，再看尾
      const h = p.head, t = p.tail, z = 1 + 1.35 * h + 0.75 * t, cx = lerp(lerp(200, 328, h), 112, t), cy = lerp(lerp(145, 112, h), 126, t); g.save(); g.translate(200 - cx * z, 145 - cy * z); g.scale(z, z); sky(0.3); haze(200, 100, 300, 150, 0.7, EVIL); hills(208, L, R, 0.5); barren(now, 214); if (h < 0.5 && t < 0.5) for (let n = 0; n < 9; n++) locust(-150 + n * 88, 222 - (n % 2) * 4, 0.3, now + n, { open: 0.2, seed: n }); const st = B.p.tail ? ramp(s, 2.6, 4) * (1 - ramp(s, 5, 6.6) * 0.5) : 0; locust(B.p.all ? lerp(60, 196, ramp(s, 0, 3)) : 196, 268, 1.2, now, { open: 0.45 + 0.4 * h, strike: st, step: B.p.all ? 1 - ramp(s, 2, 3.2) : 0 }); if (h > 0.02) { haze(276, 88, 46, 30, 1.9 * h, '46,34,48'); } g.restore();
    },
    wings({ s, now }) {
      sky(0.3); haze(200, 60, 320, 120, 0.8, EVIL); hills(176, L, R, 0.6); barren(now, 184); const k = ramp(s, 0, 2.6); locust(lerp(60, 170, k), 178, 0.98, now, { fly: 1, open: 0.4 }); for (const [x, y, z, n] of [[330, 80, 0.32, 1], [24, 70, 0.28, 2], [384, 134, 0.26, 3], [-70, 110, 0.4, 5], [500, 90, 0.4, 7]]) locust(x + Math.sin(now * 0.7 + n) * 8, y, z, now, { fly: 1, seed: n });
      const go = lerp(-180, 0, ramp(s, 1.2, 5)); for (const [x, y, z] of [[20, 250, 1], [178, 262, 1.1], [342, 252, 1], [-150, 256, 1.05], [510, 260, 1.05]]) at(x + go, y, 0, () => { g.scale(z, z); smoke(-34, 0, 26, now, 0.6, { w: 11, n: 7, c: '170,150,140', lean: -1.2 }); horse(40, 2, 0.62, now * 7 + x + 1, 0.8, ['#33283a', '230,200,190', GOLD]); horse(46, 6, 0.66, now * 7 + x, 1, ['#4a3444', '255,224,200', GOLD]); seg(-20, -14, 32, -18, '236,200,150', 1, 2); shape([[-40, -10], [-42, -32, -30, -34], [-14, -34, -10, -22], [-8, -10], [-40, -10]]); g.closePath(); fill('#6a3c34'); ink('255,206,160', 1, 1.5); spokes(-26, -4, 11, now * 7, GOLD, 1); });
    },
    king({ s, now }) {
      // 坑口上的一团红黑，没有样子；一条金额带浮在它旁边；蝗虫都朝着它
      sky(0.25); hills(192, L, R, 0.5); barren(now, 200); pitSmoke(200, 200, 220, now, 0.9, 42); const k = ramp(s, 0.4, 3.4); haze(200, lerp(196, 116, k), 170, 130, 1.5 * k, '214,56,40'); shade(200, lerp(230, 158, k), 74, 92, now, k, 3); haze(200, lerp(196, 120, k), 50, 44, 1.6 * k, '255,120,70'); shaftWell(200, 256, 0.95, now, { open: 1 }); band(292, 172, 22, ramp(s, 2.4, 3.6)); [[24, 250, 0.42, 1], [66, 284, 0.5, 1], [372, 250, 0.42, -1], [334, 286, 0.5, -1], [-80, 262, 0.5, 1], [480, 262, 0.5, -1]].forEach(([x, y, z, d], n) => locust(x, y, z, now + n, { dir: d, open: 0.2, seed: n })); [[50, 90, 1], [340, 84, -1], [100, 40, 1], [300, 34, -1]].forEach(([x, y, d], n) => locust(x + Math.sin(now * 0.8 + n) * 6, y, 0.24, now, { dir: d, fly: 1, seed: n + 5 }));
    },
    passed({ s, now }) {
      // 蝗虫往远处去，烟淡了；天上还有两支号角等着
      const k = ramp(s, 0.2, 5); sky(0.4 + 0.5 * k); hills(196, L, R, 0.8); fields(now, 204); homes(84, 236, 0.9, now, 0.8); homes(300, 238, 0.9, now, 0.8, 2); homes(-110, 238, 0.9, now, 0.8, 1); homes(510, 238, 0.9, now, 0.8, 3); smoke(330, 190, 120, now, 0.7 * (1 - 0.7 * k), { w: 24, c: '90,72,96' }); for (let n = 0; n < 12; n++) { const [u, v] = RND[n + 91]; locust(lerp(60 + u * 260, 330 + u * 50, k), lerp(170 + v * 50, 178 - v * 24, k), lerp(0.24, 0.05, k), now, { fly: 1, seed: n, a: 1 - 0.55 * k }); } for (const [x, n] of [[132, 0], [268, 1]]) { const q = ramp(s, 2.4 + n * 1.2, 4.2 + n * 1.2); angel(x, 54, now + n, 0.4 + 0.6 * q, 0.7); shofar(x - 40, lerp(134, 112, q), 1.05, { rot: lerp(0.6, 0.05, q), glow: 0.3 + 0.8 * q, a: 0.55 + 0.45 * q }); } for (const [x, y, n] of [[70, 262, 1], [180, 264, 2], [236, 256, 3], [350, 266, 4]]) light(x, y, 5.6, LAMP, 0.6 + 0.4 * k + 0 * n);
    },
    horns({ s, now }) {
      V.heaven(now); V.god(200, 6, 210, now, 0.8); goldAltar(162, 300, 3, now, { fire: 0.7 }); const k = ramp(s, 1, 2.6); for (const [x, y, a] of [[44, 62, -0.5], [280, 62, -0.6]]) { haze(x, y, 60, 50, 1.4 * k, WARM); words(x, y, 344, 70, ramp(s, 1.2, 4.6), now, WARM, { bend: -34, n: 22, sp: 0.36, r: 2.3 }); } angel(352, 76, now, 0.5 + 0.5 * ramp(s, 3, 5), 0.8); shofar(300, 158, 1.05, { rot: 0.1, glow: 0.6 + 0.6 * k });
    },
    river({ s, now, p, B }) {
      // 大河边一排方木桩，一条铁链横在四位天使前面；链子断了，四位往四方去
      const f = p.free; sky(0.7); hills(136, L, R, 0.8); G.land((x) => 142 + Math.sin(x * 0.02) * 3, L, R, '#23303c', LEAF); for (const [x, y, z] of [[20, 160, 1.3], [120, 154, 1.1], [286, 156, 1.2], [376, 160, 1.3], [-90, 158, 1.3], [500, 158, 1.3]]) G.plant('palm', x, y, z, now, x); g.save(); g.beginPath(); g.moveTo(L, 168); for (let x = L; x <= R; x += 14) g.lineTo(x, 168 + Math.sin(x * 0.03) * 3); for (let x = R; x >= L; x -= 14) g.lineTo(x, 214 + Math.sin(x * 0.024 + 1) * 4); g.closePath(); fill('#3a66ae'); ink(LAMP, 0.9, 1.4); g.clip(); for (let n = 0; n < 60; n++) { const [u, v] = RND[n + 20], x = L + ((u + now * 0.02) % 1) * (R - L); seg(x, 172 + v * 40, x + 14 + v * 14, 172 + v * 40, LAMP, 0.6, 1.1); } g.restore(); g.fillStyle = '#2a2c3c'; g.fillRect(L, 236, R - L, 500); G.land((x) => 220 + Math.sin(x * 0.024 + 1) * 4, L, R, '#2a2c3c', STONE);
      const X = [74, 158, 242, 326]; X.forEach((x, n) => { const q = ease(cl(f * 1.5 - n * 0.12)), [tx, ty] = [[-10, 60], [128, 20], [272, 20], [410, 60]][n]; for (let m = 1; m < 8 && q > 0.05; m++) light(lerp(x, lerp(x, tx, q), m / 8), lerp(222, lerp(222, ty, q), m / 8), 2, ANGEL, 0.4); angel(lerp(x, tx, q * 0.82), lerp(222, ty, q * 0.82), now + n, 0.55 + 0.45 * q, lerp(0.44, 0.72, q)); });
      [32, 116, 200, 284, 368].forEach((x, n) => { box(x - 7, 232, 14, 42, '#5e4430', '236,190,140', 1, 1.4); box(x - 9, 228, 18, 6, '#7a5a3e', '236,190,140', 1, 1.2); for (const d of [-2.5, 2]) seg(x + d, 238, x + d * 0.7, 270, '236,190,140', 0.4, 0.9); if (n < 4) { if (f < 0.35) chain((t) => [x + 6 + t * 72, 246 + Math.sin(Math.PI * t) * 11], 1, 15); else { const q = cl((f - 0.35) * 2.4); chain((t) => [x + 7 + t * 24, lerp(246, 270, q * t) + t * 5], 1, 6); chain((t) => [x + 77 - t * 24, lerp(246, 270, q * t) + t * 5], 1, 6); chain((t) => [x + 33 + t * 20, lerp(256, 278, q)], 1, 4); } } }); void s; void B;
    },
    host({ s, now }) {
      // 数不完的马军：从近处一直排到天边
      sky(0.35); haze(200, 100, 380, 90, 1.2, FIRE); hills(104, L, R, 0.7); G.land(() => 106, L, R, '#2c2430', '236,150,110'); const go = s * 7; for (let n = 0; n < 760; n++) { const t = ((n * 0.618) % 1) ** 1.25, y = 110 + t * 58, x = L + (((n * 0.7549 + 0.13 * t) % 1) * (R - L) + go * (0.4 + t)) % (R - L); ell(x, y, 0.8 + t * 1.5, 0.7 + t * 1.1); fill(`rgba(${[RED9, HYAC, SULF][n % 3]},${ramp(s, 0, 2.4) * (0.55 + 0.45 * t)})`); }
      for (const [y, z, gap, N] of [[190, 0.32, 42, 31], [222, 0.52, 66, 20], [272, 0.86, 108, 13]]) for (let n = 0; n < N; n++) { const x = L + ((n * gap + go * z * 2.4 + z * 77) % (N * gap)), c = [RED9, HYAC, SULF][(n + N) % 3]; horse(x, y, z, now * 5 + n * 1.7, 1, ['#43324a', '244,210,190', c]); light(x - 2 * z, y - 52 * z, 6 * z + 1, c, 1); }
    },
    riders({ s, now }) {
      sky(0.45); haze(200, 110, 330, 140, 0.7, RED9); hills(200, L, R, 0.6); barren(now, 210); [[88, 196, 0.92, HYAC, 1], [304, 194, 0.92, SULF, 2], [206, 274, 1.5, RED9, 0], [-90, 230, 1, RED9, 3], [500, 230, 1, HYAC, 4]].forEach(([x, y, z, c, n]) => { const q = ramp(s, n * 0.7, 2.2 + n * 0.7); haze(x, y - 50 * z, 80 * z, 60 * z, 0.9 * q, c); mount(lerp(x - 70, x, q), y, z, now, { c, run: q < 1 ? 1 : 0.0, a: 0.3 + 0.7 * q }); });
    },
    breath({ s, now }) {
      sky(0.35); haze(300, 130, 240, 160, 0.9, FIRE); hills(214, L, R, 0.5); barren(now, 222); const k = ramp(s, 1, 4); mount(116, 268, 2.1, now, { c: RED9, run: 0, breath: k, reach: 1.15 });
    },
    third({ s, now }) {
      // 三股东西扫过去：火、烟、硫磺；一大片光里，三分之一熄了
      sky(0.35); hills(112, L, R, 0.6); barren(now, 120); const k = ramp(s, 0.4, 5.6), F = lerp(-60, 470, k); for (const [x, y, z, c] of [[10, 176, 0.62, HYAC], [-10, 226, 0.76, RED9], [6, 284, 0.94, SULF], [-140, 240, 0.8, SULF]]) mount(x, y, z, now, { c, run: 0, breath: 1, reach: 1.3 });
      for (let n = 0; n < 54; n++) { const u = (n * 0.7549) % 1, v = (n * 0.5698) % 1, x = 92 + u * 440, y = 146 + v * 128, z = 0.6 + v * 0.5, dead = n % 3 === 0 ? cl((F - x) / 40) : 0; light(x, y, 6.4 * z, LAMP, 1 - dead); gone(x, y, 6.4 * z, dead); } const e = Math.sin(Math.PI * cl(k * 1.02)); for (const [y, c, h] of [[166, '150,146,170', 34], [214, FIRE, 40], [262, SULF, 34]]) for (let n = 0; n < 7; n++) haze(F - n * 44, y + Math.sin(now * 1.4 + n) * 8, 62, h, (1 - n / 8) * e, c);
    },
    tails({ s, now }) {
      // 近看马后面：尾巴是一条活蛇，有头，伸过来咬
      sky(0.35); hills(196, L, R, 0.5); barren(now, 206); const k = ramp(s, 1.6, 3.6), dead = ramp(s, 3.6, 5); mount(392, 292, 3, now, { c: SULF, run: 0 }); const w = Math.sin(now * 1.2) * 4; haze(140, 130, 150, 110, 0.7, '120,210,120'); snakeTail(bez([306, 172], [230, 30], [150, lerp(260, 220, k)], [lerp(140, 96, k), lerp(96, 196, k) + w]), 13, now); for (const [x, y, d] of [[64, 238, 1], [24, 262, 0], [130, 270, 0], [-60, 250, 0]]) { light(x, y, 9, LAMP, 1 - 0.85 * dead * d); if (d) { haze(x, y, 60, 50, 1.2 * dead, RED9); gone(x, y, 9, dead); } }
    },
    idols({ s, now, p, B }) {
      // 五座偶像：金的牛犊、银的鸟、铜的蛇、一块立石、一根木柱。人都朝它们去；话送过去，掉在地上
      const m = p.mute; V.cam(m, 130, 196, 1.75, () => { sky(0.6); hills(178, L, R, 0.7); barren(now, 186); const base = (x, w) => { box(x - w / 2, 206, w, 11, '#3c4260', STONE, 1, 1.3); box(x - w / 2 - 5, 217, w + 10, 8, '#333a56', STONE, 1, 1.2); };
      base(54, 52); at(54, 206, 0, () => { haze(0, -26, 50, 40, 0.8, GOLD); for (const x of [-14, -8, 9, 15]) seg(x, -18, x, 0, '255,240,196', 1, 5), seg(x, -18, x, -1, '196,142,58', 1, 3); shape([[-22, -34], [0, -38, 12, -36], [18, -50, 28, -48], [36, -44, 35, -36], [30, -34, 24, -32], [22, -18, 8, -17], [-8, -14, -20, -18], [-26, -24, -22, -34]]); g.closePath(); fill('#d2a04a'); ink('255,240,196', 1, 1.5); seg(21, -48, 17, -57, '255,240,196', 1, 2.4); seg(26, -48, 28, -57, '255,240,196', 1, 2.4); seg(-22, -32, -27, -16, '255,240,196', 1, 1.7); });
      base(130, 40); at(130, 206, 0, () => { haze(0, -26, 44, 40, 0.7, '220,230,250'); box(-3, -14, 6, 14, '#8f9ab8', '244,248,255', 1, 1); shape([[-22, -20], [-8, -44, 8, -40], [10, -54, 19, -52], [27, -48], [19, -44], [18, -22, 0, -13], [-12, -13, -22, -20]]); g.closePath(); fill('#b4bed8'); ink('250,252,255', 1, 1.5); for (let n = 0; n < 3; n++) { shape([[-13 + n * 3, -20 - n * 6], [-2 + n * 3, -16 - n * 6, 9, -24 - n * 5]]); ink('110,122,156', 1, 1.2); } });
      base(204, 40); at(204, 206, 0, () => { haze(0, -30, 44, 44, 0.7, '226,150,90'); seg(0, 0, 0, -58, '255,214,160', 1, 5); seg(0, 0, 0, -58, '128,78,40', 1, 3); const S = []; for (let t = 0; t <= 1.001; t += 0.03) S.push([Math.sin(t * 15) * (13 - t * 4), -4 - t * 56]); path(S); ink('255,214,160', 1, 7); path(S); ink('168,98,48', 1, 4.8); ell(9, -62, 8, 4.6, -0.2); fill('#a86230'); ink('255,214,160', 1, 1.3); });
      base(278, 42); poly([[260, 206], [264, 178], [262, 158], [269, 150], [273, 132], [284, 139], [287, 153], [294, 160], [291, 182], [297, 206]], '#6c7390', STONE, 1, 1.7); for (const P of [[[273, 133], [277, 160], [271, 184], [275, 205]], [[277, 160], [293, 162]], [[271, 184], [262, 180]]]) { g.beginPath(); P.forEach(([x, y]) => g.lineTo(x, y)); ink(STONE, 0.55, 1.1); }
      base(350, 40); poly([[342, 206], [340, 170, 343, 128], [357, 126], [359, 168, 358, 206]], '#6e4c30', '236,190,140', 1, 1.7); for (const [a, b, d] of [[343, 160, -1], [358, 144, 1], [357, 176, 1]]) poly([[a, b + 5], [a + d * 12, b - 9], [a + d * 15, b - 6], [a, b - 4]], '#6e4c30', '236,190,140', 1, 1.2); for (let n = 0; n < 5; n++) { shape([[343, 138 + n * 14], [350, 143 + n * 14, 358, 138 + n * 14]]); ink('236,190,140', 0.8, 1.2); }
      const X = [54, 130, 204, 278, 350]; for (let n = 0; n < 17; n++) { const [u, v] = RND[n + 63], q = cl(p.come * 1.5 - u * 0.5), t = X[n % 5], x = lerp(-60 + n * 32, t + (u - 0.5) * 54, ease(q)), y = lerp(300, 240 + v * 32, ease(q)); light(x, y, 6, LAMP, 1); if (m > 0.02 && n < 10) for (let j = 0; j < 7; j++) { const w = (now * 0.32 + j / 7 + u) % 1, up = Math.min(1, w * 1.8), dn = cl((w - 0.55) / 0.45); ell(lerp(x, t, up * 0.75) + (j % 3 - 1) * 4, lerp(y - 6, 196, up) + dn * dn * 42, 1.8, 1.8); fill(`rgba(${dn > 0 ? '140,146,180' : WARM},${m * (1 - dn * 0.6)})`); } }
      if (m > 0.02) for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n + 9], t = (now * 0.08 + w) % 1; ell(20 + u * 360, 110 + t * 100, 0.9 + v * 0.6, 0.9); fill(`rgba(176,170,176,${0.8 * m * Math.sin(Math.PI * t)})`); } }); void s; void B;
    },
    fork({ s, now }) {
      // 岔路：左边一条通到亮的地方，没有人走；大家都往右边去，路旁是刀、药罐、拉上帘子的门、墙上挖开的洞
      const k = ramp(s, 0.2, 6.4); sky(0.55); V.god(20, 84, 170, now, 0.9); hills(130, L, R, 0.8); barren(now, 136); V.road((t) => [lerp(186, -40, t) + Math.sin(t * 3) * 12, lerp(345, 138, t)], 80, 10, 1); V.road((t) => [lerp(186, 430, t), lerp(345, 214, 1 - (1 - t) ** 2)], 80, 40, 1);
      const house = (x, y) => { box(x - 34, y - 62, 68, 62, '#2a3558', PALE, 1, 1.4); seg(x - 38, y - 62, x + 38, y - 62, STONE, 1, 2.6); }; house(236, 206); box(224, 164, 26, 42, '#4a1f30', '236,160,150', 1, 1.4); for (let n = 0; n < 4; n++) { shape([[229 + n * 6, 165], [227 + n * 6 + Math.sin(now + n), 186, 229 + n * 6, 205]]); ink('236,160,150', 0.7, 1.1); } house(338, 196); poly([[318, 196], [324, 184], [319, 174], [331, 169], [336, 160], [346, 165], [355, 163], [353, 176], [361, 183], [356, 196]], '#05060c', STONE, 1, 1.5); for (const [x, y, r] of [[314, 198, 6], [326, 203, 5], [366, 199, 6]]) box(x - r, y - r * 0.8, r * 2, r * 1.4, '#565d80', STONE, 1, 1); at(384, 200, 0, () => { box(-11, -16, 22, 16, '#6e4c30', '236,190,140', 1, 1.2); seg(-11, -9, 11, -9, '236,190,140', 0.8, 1); });
      jar(286, 214, 24, 1); jar(270, 218, 16, 1); for (const e of [-6, 0, 6]) seg(286, 190, 286 + e, 176, LEAF, 1, 1.7); V.sword(136, 222, 62, 1, -0.2);
      for (let n = 0; n < 12; n++) { const [u, v] = RND[n + 48], t = cl(0.04 + n * 0.05 + k * 0.4), x = lerp(186, 430, t) + (u - 0.5) * 24, y = lerp(345, 210, 1 - (1 - t) ** 2) + (v - 0.5) * 20; for (let m = 1; m < 4; m++) { ell(x - m * 9, y + 8 + m * 3, 1.8, 1.1); fill(`rgba(${LAMP},${0.5 - m * 0.12})`); } light(x, y, 6.4, LAMP, 1); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
