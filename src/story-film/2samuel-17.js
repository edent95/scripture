// 《撒母耳记下》第 17 章故事版的画面：亚希多弗的计谋、户筛的计谋、井里的两个人、连夜过约旦河。
// 光照第 15、16 章：大卫 金，押沙龙 橙红加金带，亚希多弗 灰蓝，户筛 草绿，撒督 近白，亚比亚他 天蓝，亚希玛斯与约拿单 两点浅色的小光；另有亚玛撒 = 黄绿，巴西莱 = 米金，亚扪人朔比 = 珊瑚，玛吉 = 浅紫，送信的婢女与井边的妇人 = 粉。
// 亚希多弗的死只画一间没有人的屋子、叠好的布、灭了的灯。上帝不画样子，只有从上面来的金光。方位：耶路撒冷在左（西），约旦河在中间，玛哈念在右（东）。
import { L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ABSALOM, BLOOD, EARTH, STONE, WOOD } from './2samuel-13.js';
import { AHIMAAZ, AHITH, HUSHAI, JONATHAN, flight } from './2samuel-15.js';

export const AMASA = '200,200,112', BARZILLAI = '226,200,156';
const MAID = '250,196,206', SHOBI = '232,140,120', MACHIR = '200,170,240', WATER = '130,190,240', SAND = '214,190,140';
const RND = (() => { const r = seeded(2217); return Array.from({ length: 1200 }, () => r()); })();

export const BEATS = [
  { at: '请让我挑选一万二千人', set: 'choose', dur: 7.5, p: {} },
  { at: '我只杀王一个人', set: 'alone', dur: 7.5, p: {} },
  { at: '长老都觉得这话很好', set: 'elders', dur: 6.5, p: {} },
  { at: '把户筛也叫来', set: 'call', dur: 7, p: {} },
  { at: '像田野里丢了崽的母熊', set: 'bear', dur: 7.5, p: {} },
  { at: '现在他藏在某个坑里', set: 'pits', dur: 8, p: {} },
  { at: '像海边的沙那样多', set: 'sand', dur: 8, p: {} },
  { at: '像露水落在地上一样', set: 'dew', dur: 7, p: {} },
  { at: '拿绳子把那座城拖进山谷', set: 'ropes', dur: 8, p: {} },
  { at: '户筛的主意更好', set: 'better', dur: 7.5, p: {} },
  { at: '请他们赶快派人告诉大卫', set: 'priests', dur: 7.5, p: {} },
  { at: '等在城外的泉水旁边', set: 'spring', dur: 7.5, p: {} },
  { at: '躲进院子里的一口井', set: 'well', dur: 7.5, p: {} },
  { at: '拿一块盖子铺在井口上', set: 'cover', dur: 8, p: {} },
  { at: '他们过了小河去了', set: 'search', dur: 7.5, p: {} },
  { at: '两个人从井里上来', set: 'warn', dur: 7.5, p: {} },
  { at: '连夜过约旦河', set: 'cross', dur: 8.5, p: {} },
  { at: '就给驴备上鞍', set: 'home', dur: 7.5, p: {} },
  { at: '他把家里的事交代清楚', set: 'house', dur: 8, p: {} },
  { at: '在基列地安营', set: 'gilead', dur: 7.5, p: {} },
  { at: '给大卫送来铺盖', set: 'gifts', dur: 7.5, p: {} },
  { at: '还有蜂蜜、凝乳', set: 'supper', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, path, seg, sky } = K;
  const S = flight(K), { abiathar, above, absalom, ahith, box, city, curve, david, donkey, dots, fade, folded, hall, haze, hill, house, hushai, jordan, land, loaf, man, mat, olive, one, prints, road, rock, say, shape, smoke, tufts, village, zadok } = S;
  /** 山洞口（照 1samuel-22） */
  const mouth = (x, y, w, h, lit = 0, a = 1) => fade(a, () => { const P = () => { path([[-1, 0], [-0.9, -0.3], [-0.98, -0.46], [-0.66, -0.72], [-0.5, -0.94], [-0.16, -0.9], [0.1, -1.06], [0.34, -0.84], [0.62, -0.8], [0.72, -0.5], [0.94, -0.36], [0.86, -0.16], [1.02, 0]].map(([u, v]) => [x + u * w, y + v * h])); g.closePath(); }; P(); fill('#070a16'); if (lit > 0.01) { g.save(); P(); g.clip(); haze(x, y - h * 0.2, w * 1.3, h * 1.1, 1.3 * lit, '255,190,110'); g.restore(); } P(); ink(EARTH, 1, 1.6); });
  /** 母熊（照 1samuel-17） */
  const bear = (x, y, k, t) => at(x, y, 0, () => { g.scale(k, k); for (const [lx, ph] of [[30, 0], [21, 1.2], [-14, 2.8], [-23, 3.8]]) { const w = Math.sin(t + ph) * 6; path([[lx, -22], [lx - w * 0.5, -9], [lx - w, -1], [lx - w - 5, 0]]); ink('176,150,140', 1, 9); path([[lx, -22], [lx - w * 0.5, -9], [lx - w, -1], [lx - w - 5, 0]]); ink('62,48,50', 1, 6.4); } g.beginPath(); g.moveTo(38, -26); g.bezierCurveTo(45, -50, 20, -56, 2, -52); g.bezierCurveTo(-10, -62, -24, -60, -32, -52); g.lineTo(-34, -28); g.bezierCurveTo(-30, -20, -26, -17, -22, -15); g.bezierCurveTo(-2, -9, 28, -9, 38, -26); g.closePath(); fill('#3e3032'); ink('196,168,154', 1, 1.6); for (let n = 0; n < 15; n++) { const a = -14 + n * 3.4, b = -42 + (n % 4) * 7; seg(a, b, a + 4, b + 6, '196,168,154', 0.5, 0.8); }
    for (const [q, v] of [[-31, -60], [-51, -59]]) { ell(q, v, 6, 6); fill('#4e3c3c'); ink('196,168,154', 1, 1.5); ell(q, v + 0.6, 3, 3); fill('#8a6c62'); } ell(-41, -45, 17, 16); fill('#4e3c3c'); ink('196,168,154', 1, 1.6); // 圆头、圆耳、浅色的短嘴、黑鼻头
    ell(-55, -39, 11, 8, -0.12); fill('#a88874'); ink('226,200,180', 1, 1.4); ell(-63.5, -42, 4, 3.2, -0.3); fill('#120c0e'); g.beginPath(); g.moveTo(-63, -39); g.quadraticCurveTo(-60, -34, -51, -34.5); ink('40,24,24', 1, 1.4); });
  /** 井：一圈粗石头砌的井口，(x, y) 井口前沿。water 水面多亮，k 砌好几成 */
  const well = (x, y, z, now, { water = 0.8, k = 1 } = {}) => at(x, y, 0, () => { g.scale(z, z); const S = (n) => { const a = (n / 16) * TAU + 0.1; return [Math.cos(a) * 34, -13 + Math.sin(a) * 11]; };
    for (let n = 0; n < 16; n++) { const [a, b] = S(n); if (b < -13 && n / 16 < k) { ell(a, b - 3, 7.4, 4.6); fill('#4c465c'); ink(STONE, 0.9, 1.1); } } ell(0, -13, 29, 8.4); fill('#080c18'); if (water > 0.01) { ell(0, -11, 23, 5.6); fill(`rgba(70,130,200,${0.75 * water})`); for (const e of [-9, 3]) seg(e, -11 + e * 0.1, e + 9 + Math.sin(now * 1.4 + e) * 2, -11 + e * 0.1, LAMP, 0.8 * water, 1); }
    for (let n = 0; n < 16; n++) { const [a, b] = S(n); if (b >= -13 && n / 16 < k) { shape([[a - 7, b + 9], [a - 8.4, b - 3, a - 2, b - 4.6], [a + 7.6, b - 5, a + 7.6, b + 3], [a + 7, b + 10, a - 7, b + 9]]); g.closePath(); fill(n % 2 ? '#544d62' : '#474157'); ink(STONE, 1, 1.2); } } });
  const spear = (x, y) => seg(x + 5, y + 8, x + 6, y - 24, '206,150,96', 0.95, 1.4);
  /** 两个送信的年轻人 */
  const pair = (x, y, r, now, a = 1, dx = 16) => { haze(x + dx / 2, y, 50, 36, 0.4 * a, AHIMAAZ); one(x, y, AHIMAAZ, r, a, now); one(x + dx, y + 5, JONATHAN, r, a, now); };
  /** 巴户琳那家人的院子：左边屋子，右边一段矮石墙 */
  const yard = (now) => { sky(1); land(176); house(84, 206, 1.05, now, { lit: 0.7 }); for (let r = 0; r < 2; r++) for (let n = 0; n < 22; n++) { g.beginPath(); g.roundRect(190 + n * 17 + (r % 2) * 7, 196 - r * 12, 16, 11, 4.5); fill((n + r) % 2 ? '#39425f' : '#434d6c'); ink(STONE, 0.7, 0.9); } };
  return {
    choose({ now, s }) {
      sky(1); land(160); city(36, 176, 0.52, now, 0.6); absalom(46, 226, 10.5, now, { crowned: 1 }); ahith(104, 232, 10.5, now); say(104, 232, 0, now, AHITH, 1 - ramp(s, 5, 6.5), 50, 16, 0.4); for (let n = 0; n < 66; n++) { const c = n % 11, r = Math.floor(n / 11), k = ramp(s, 0.6 + r * 0.6 + c * 0.05, 1.4 + r * 0.6 + c * 0.05), m = ramp(s, 5, 7.5) * 26, x = 172 + c * 19 + (r % 2) * 8 + m, y = 190 + r * 15; man(x, y, 4.8, now, k); if (n % 3 === 0 && k > 0.2) spear(x, y); }
    },
    alone({ now, s }) {
      sky(1); land(168); const t = ramp(s, 1.4, 6); haze(-20, 220, 190, 120, 1.3 * ramp(s, 0.3, 3), BLOOD); for (let n = 0; n < 26; n++) { const a = (n / 26) * TAU, d = 34 + RND[n] * 40, x = 220 + Math.cos(a) * d, y = 232 + Math.sin(a) * d * 0.42, q = cl(t * 1.3 - RND[n + 40] * 0.3), ox = Math.cos(a) * 250 + 60, oy = Math.sin(a) * 36; man(x + ox * q, y + oy * q, 5.6, now, 1 - 0.75 * q); } david(220, 232, 11.5, now, { crowned: 0, a: 0.9 }); ahith(lerp(20, 130, t), 232, 10, now); for (let n = 0; n < 12; n++) man(lerp(-90, 72, t) - (n % 4) * 20, 206 + Math.floor(n / 4) * 22 + (n % 2) * 6, 5.4, now, 1, '240,170,130'); // 众人都散了，只剩王一个
    },
    elders({ now, s }) {
      hall(now, { dx: 200 }); absalom(200, 166, 12, now, { crowned: 1 }); ahith(200, 232, 10.5, now); for (let n = 0; n < 10; n++) { const e = n < 5 ? -1 : 1, m = n % 5, k = ramp(s, 1 + m * 0.6, 2 + m * 0.6), x = 200 + e * (58 + m * 27), y = 236 + (m % 2) * 14; haze(x, y, 34, 28, 0.9 * k, AHITH); man(x, y - Math.abs(Math.sin(now * 2 + n)) * 3 * k, 7, now, 1, '226,214,190'); dots(curve([200 + e * 16, 228], [200 + e * 30, 206], [x - e * 14, 206], [x, y - 12]), k, AHITH, 4, 1.7); }
    },
    call({ now, s }) {
      hall(now, { dx: 128 }); absalom(128, 166, 12, now, { crowned: 1 }); ahith(66, 234, 10, now, 0.8 - 0.35 * ramp(s, 4, 6.6)); const t = ramp(s, 0.2, 3), x = lerp(420, 238, t); prints((q) => [lerp(430, x + 8, q), 256], t, HUSHAI, 1.1, 0.08); hushai(x, 232, 10.5, now); say(x, 232, -2.6, now, HUSHAI, ramp(s, 3, 4), 80, 16, 0.42);
    },
    bear({ now, s }) {
      sky(1); land(182); hill(330, 150, 150, 184, '#24345c'); for (const [x, k] of [[24, 1.1], [378, 1.2]]) olive(x, 206, k, now); tufts(200, 70, now, 200); const t = ramp(s, 0, 7), x = lerp(120, 236, t); prints((q) => [lerp(270, 420, q), lerp(262, 236, q)], 1, SAND, 0.8 * (1 - 0.6 * t), 0.09); at(x, 262, 0, () => { g.scale(-1, 1); bear(0, 0, 1.5, t < 1 ? now * 5 : 0.6); }); for (let n = 0; n < 3; n++) smoke(x + 106, 200, 22, now + n, 0.3); // 前面有小小的脚印，越走越淡
    },
    pits({ now, s }) {
      sky(1); land(120); rock([[L, 300], [L, 128], [-40, 116], [70, 126], [170, 108], [290, 122], [400, 108], [R, 124], [R, 300]], { c: '#2b2c4c', n: 26 }); const H = [[66, 226, 34, 34], [160, 178, 26, 26], [258, 244, 38, 38], [346, 184, 30, 30]]; H.forEach(([x, y, w, h], n) => mouth(x, y, w, h, n === 2 ? 0.7 : 0)); david(258, 232, 7.5, now, { crowned: 0, a: 0.85 }); const t = ramp(s, 0.2, 7.6), P = curve([-20, 150], [110, 290], [200, 130], [420, 218]); for (let n = 0; n < 7; n++) { const q = t - n * 0.05; if (q <= 0) continue; const [x, y] = P(q); man(x, y, 5, now, 0.95, '240,170,130'); } prints((q) => { const [x, y] = P(q * Math.max(0, t - 0.3)); return [x, y + 9]; }, t > 0.3 ? 1 : 0, '240,170,130', 0.8, 0.07); // 找的人从旁边走过去，没看见
    },
    sand({ now, s }) {
      sky(1); land(130); const E = (y) => 236 + (y - 130) * 0.34 + Math.sin(y * 0.07 + now * 0.5) * 5; { const P = [[R, 130]]; for (let y = 130; y <= 310; y += 6) P.push([E(y), y]); P.push([R, 310]); path(P); g.closePath(); fill('#1f4c74'); path(P.slice(1, -1)); ink(LAMP, 0.9, 1.6); for (let n = 0; n < 12; n++) { const y = 142 + n * 13, x = E(y) + 20 + RND[n] * 120; seg(x, y, x + 26 + Math.sin(now + n) * 8, y, WATER, 0.6, 1); } } { const P = [[L, 130]]; for (let y = 130; y <= 310; y += 6) P.push([E(y) - 2, y]); P.push([L, 310]); path(P); g.closePath(); fill('#4a4250'); } for (let n = 0; n < 420; n++) { const y = 136 + RND[n] * 156, x = lerp(-420, E(y) - 6, RND[n + 420]), k = ramp(s, 0.6 + RND[n + 200] * 4.5, 1.6 + RND[n + 200] * 4.5) * (n % 4 ? 0 : 1); if (k > 0.05) man(x, y, lerp(1.4, 4.2, k), now); else { ell(x, y, 1.4, 1.1); fill(`rgba(${SAND},0.85)`); } } absalom(120, 212, 11.5, now, { crowned: 1, a: ramp(s, 3, 5) }); // 沙一粒粒亮起来，都成了人
    },
    dew({ now, s }) {
      sky(1); land(178); for (let n = 0; n < 54; n++) { const x = -100 + n * 12 + RND[n] * 6, h = 34 + RND[n + 60] * 34, b = (RND[n + 120] - 0.5) * 34, y = 286, t = ramp(s, 1 + RND[n + 200] * 3, 2.4 + RND[n + 200] * 3); shape([[x, y], [x + b * 0.2, y - h * 0.7, x + b, y - h]]); ink('110,176,140', 0.95, 2.2); ell(x + b, y - h, 3.4 * t, 3.4 * t); fill('rgba(226,242,255,1)'); if (n % 4 === 0) haze(x + b, y - h, 14, 14, 0.8 * t, LAMP); } for (let n = 0; n < 40; n++) { const q = (now * 0.22 + RND[n + 300]) % 1; ell(-60 + RND[n + 340] * 520, lerp(20, 236, q), 1.7, 2.4); fill(`rgba(210,232,255,${0.8 * Math.sin(Math.PI * q)})`); } }, // 一夜之间落满草尖
    ropes({ now, s }) {
      sky(1); const t = ramp(s, 1.6, 6.6), k = ramp(s, 6, 7.8); rock([[L, 300], [L, 262], [150, 268], [214, 236], [262, 176], [300, 152], [470, 150], [R, 156], [R, 300]], { c: '#26304f', n: 18 }); const Q = curve([340, 152], [280, 158], [246, 224], [190, 262]), [x, y] = Q(t); at(x, y, -0.5 * Math.sin(t * Math.PI), () => { S.town(0, 0, 0.6, now, 0.9 * (1 - t)); }); for (let n = 0; n < 5; n++) { const u = lerp(120, 40, t) - n * 16, v = 226 + n * 12; shape([[x - 34, y - 8 + n * 2], [(x + u) / 2, (y + v) / 2 + 12, u + 8, v]]); ink('214,184,132', 1, 2); for (let m = 0; m < 5; m++) man(u - m * 15, v + (m % 2) * 3, 5, now); } for (let n = 0; n < 18; n++) { const q = cl(t * 1.6 - 0.3 - RND[n] * 0.5); if (q <= 0) continue; const [u, v] = Q(q); ell(u + (RND[n + 20] - 0.5) * 70, v + 6 + RND[n + 40] * 16, 3.4, 2.8); fill('#8a8494'); } haze(x, y, 80, 40, 0.8 * k, '190,170,150'); }, // 几条绳子，把一整座城拖下山谷：户筛的大话
    better({ now, s }) {
      sky(1); land(184); const t = ramp(s, 0.8, 5.6); above(300, 0.9 * ramp(s, 3, 7), now); ahith(96, 226, 11, now, lerp(1, 0.45, t)); hushai(304, 226, 11, now); absalom(200, 204, 11.5, now, { crowned: 1 }); for (let n = 0; n < 24; n++) { const q = cl(t * 1.5 - RND[n] * 0.5), a = RND[n + 30] * TAU, d = 24 + RND[n + 60] * 34; man(lerp(96, 304, q) + Math.cos(a) * d, 236 + Math.sin(a) * d * 0.4 + 6 - Math.sin(q * Math.PI) * 10, 5.4, now); } }, // 人都从一边走到另一边去了
    priests({ now, s }) {
      sky(1); land(160); city(70, 190, 0.86, now, 0.6); hushai(96, 236, 10.5, now); zadok(150, 226, 9.5, now); abiathar(158, 254, 9.5, now); say(96, 236, 0, now, HUSHAI, 1, 34, 15, 0.4); david(352, 226, 9.5, now, { crowned: 0, a: 0.8 }); S.tufts(330, 40, now, 24, '196,180,130'); dots(curve([170, 232], [220, 190], [290, 190], [338, 218]), ramp(s, 2, 6.6), '255,240,204', 22, 2.1); jordan(400, 166, now, 20); },
    spring({ now, s }) {
      sky(1); land(170); city(20, 184, 0.6, now, 0.6); rock([[250, 300], [246, 214], [270, 186], [318, 172], [380, 180], [R, 176], [R, 300]], { c: '#2b2c4c', n: 14 }); mouth(300, 226, 20, 24, 0); { const P = [[290, 226], [312, 226], [300, 244], [262, 262], [200, 276], [120, 300], [230, 300], [280, 278], [330, 250], [312, 226]]; path(P); g.closePath(); fill('#24587f'); ink(WATER, 0.9, 1.2); for (let n = 0; n < 8; n++) { const q = (n / 8 + now * 0.16) % 1; const [u, v] = curve([302, 230], [300, 256], [240, 268], [176, 294])(q); seg(u - 8, v, u + 7, v, LAMP, 0.7, 1); } } olive(386, 184, 1, now); pair(224, 224, 7.5, now); const t = ramp(s, 0.2, 4.4), P = curve([56, 196], [90, 226], [130, 236], [184, 232]), [x, y] = P(t); prints((q) => { const [a, b] = P(q * t); return [a, b + 12]; }, 1, MAID, 1, 0.08); haze(x, y, 40, 32, 0.4, MAID); one(x, y, MAID, 7.5, 1, now); jar(x - 14, y + 12, 22); say(x, y, 0, now, MAID, ramp(s, 4.4, 5.2), 28, 12, 0.5); },
    well({ now, s }) {
      yard(now); const t = ramp(s, 0.2, 3), k = ramp(s, 3.2, 6); prints((q) => [lerp(430, lerp(420, 278, t) + 14, q), 262], t, AHIMAAZ, 1, 0.07); const go = (d, c) => { const q = cl((k - d) / 0.6), x = lerp(lerp(420, 268, t) + d * 60, 236, q), y = lerp(236, 214, q) - Math.sin(q * Math.PI) * 26; if (q < 1) { haze(x, y, 34, 28, 0.4, c); one(x, y, c, 7.5 * (1 - 0.35 * q), 1 - ramp(q, 0.75, 1), now); } }; well(236, 246, 1.35, now, { water: 0.2 }); haze(236, 226, 40, 18, 1.2 * ramp(k, 0.5, 1), AHIMAAZ); go(0, AHIMAAZ); go(0.35, JONATHAN); },
    cover({ now, s }) {
      sky(1); land(120); const c = ramp(s, 0.4, 2.8), k = ramp(s, 2.8, 7.4); at(200, 262, 0, () => { well(0, 0, 3.3, now, { water: 0.1 }); }); haze(200, 218, 80, 24, 1.2 * (1 - c), AHIMAAZ); fade(cl(c * 3), () => { const x = lerp(-150, 0, c), Q = () => { shape([[66 + x, 192], [132 + x, 180, 200 + x, 184], [270 + x, 178, 338 + x, 188], [330 + x, 214, 346 + x, 246], [270 + x, 256, 206 + x, 250], [130 + x, 260, 56 + x, 250], [72 + x, 222, 66 + x, 192]]); g.closePath(); }; Q(); fill('#4a4660'); ink('214,204,226', 1, 1.8); g.save(); Q(); g.clip(); for (const [u, w, col] of [[84, 9, '#7a3a46'], [104, 5, '#c9a05a'], [286, 5, '#c9a05a'], [298, 9, '#7a3a46']]) box(u + x, 170, w, 100, col); for (let n = 0; n < 9; n++) seg(50 + x, 188 + n * 8, 350 + x, 186 + n * 8, '214,204,226', 0.16, 0.8); g.restore(); for (let n = 0; n < 11; n++) for (const [u, v, e] of [[66 - n, 194 + n * 5.4, -9], [339 + n * 0.6, 190 + n * 5.4, 9]]) seg(u + x, v, u + x + e, v + 2, '214,204,226', 0.8, 1.2); }); for (let n = 0; n < 170; n++) { const q = cl(k * 5 - RND[n] * 4); if (q <= 0) continue; const a = RND[n + 200] * TAU, d = Math.sqrt(RND[n + 400]), x = 200 + Math.cos(a) * d * 118, y = 217 + Math.sin(a) * d * 29; at(x, lerp(y - 120, y, q * q), a, () => { ell(0, 0, 3.4, 2); fill('#e6bd6c'); ink('255,236,180', 0.8, 0.6); }); } haze(330, 120, 60, 46, 0.5, MAID); one(330, 120, MAID, 10, 1, now); },
    search({ now, s }) {
      yard(now); { mat(236, 246, 84); for (let n = 0; n < 50; n++) { ell(236 + (RND[n] - 0.5) * 74, 240 + (RND[n + 60] - 0.5) * 12, 2, 1.3); fill('#e6bd6c'); } } haze(156, 232, 40, 32, 0.5, MAID); one(156, 232, MAID, 8.5, 1, now); say(156, 232, -0.2, now, MAID, 1 - ramp(s, 4, 5), 46, 13, 0.4); const t = ramp(s, 0.2, 2), k = ramp(s, 3, 7.2); for (let n = 0; n < 7; n++) { const x = lerp(lerp(-40, 40, t) + (n % 4) * 22, 330 + n * 20, cl(k * 1.3 - n * 0.04)), y = 262 + (n % 2) * 9; man(x, y, 6, now, 1, '240,170,130'); } },
    warn({ now, s }) {
      sky(1); land(170); jordan(362, 172, now, 26); david(256, 220, 11, now, { crowned: 0 }); for (let n = 0; n < 12; n++) man(212 + (n % 6) * 21, 246 + Math.floor(n / 6) * 15, 5, now, 0.6 + 0.4 * ramp(s, 4, 6)); const t = ramp(s, 0.1, 4), x = lerp(-10, 196, t); prints((q) => [lerp(-30, x - 8, q), lerp(258, 238, q)], t, AHIMAAZ, 1.1, 0.055); pair(x - 16, lerp(240, 220, t) - Math.abs(Math.sin(now * 7)) * 4 * (t < 1 ? 1 : 0), 7.5, now); say(x, 222, 0, now, AHIMAAZ, ramp(s, 4, 4.8), 26, 14, 0.5); at(40, 194, 0, () => well(0, 0, 0.55, now, { water: 0.3 })); },
    cross({ now, s }) {
      const t = ramp(s, 0, 8); sky(1 - 0.4 * t); K.dawn(0.75 * ramp(s, 4, 8.4)); land(158); { const P = [[L, 208], [40, 204], [200, 210], [360, 202], [R, 206], [R, 252], [360, 250], [200, 256], [40, 250], [L, 254]]; path(P); g.closePath(); fill('#245a86'); path(P.slice(0, 5)); ink(LAMP, 0.9, 1.4); path(P.slice(5)); ink(LAMP, 0.9, 1.4); for (let n = 0; n < 26; n++) { const x = -160 + ((n * 47 + now * 14) % 720), y = 214 + (n % 6) * 6.4; seg(x, y, x + 18, y, LAMP, 0.55, 1); } } for (let n = 0; n < 46; n++) { const q = cl(t * 1.6 - RND[n] * 0.55), x = 60 + RND[n + 60] * 280, y = lerp(270 + RND[n + 120] * 16, 172 + RND[n + 120] * 22, q); man(x, y, lerp(5.6, 4.4, q), now); if (q > 0.2 && q < 0.75) { ell(x, y + 6, 9, 2.4); ink(LAMP, 0.7, 1); } } david(200, lerp(276, 184, cl(t * 1.6 - 0.5)), 10.5, now, { crowned: 0 }); }, // 从这一边到那一边；天亮了，这边一个也没有剩下
    home({ now, s }) {
      sky(1); land(176); hill(330, 116, 130, 188, '#24345c'); village(334, 128, 0.5, 0.6, now, 0.3); road(curve([-40, 262], [120, 262], [230, 230], [318, 140]), 44, 12); const t = ramp(s, 0, 7.4), P = curve([-40, 262], [120, 262], [230, 230], [318, 140]), [x, y] = P(lerp(0.22, 0.62, t)); prints((q) => { const [a, b] = P(q * lerp(0.2, 0.6, t)); return [a, b + 8]; }, 1, AHITH, 0.9, 0.05); donkey(x + 6, y + 6, lerp(1, 0.7, t), 1, now, t < 1 ? 1 : 0); ahith(x - 40, y - 8, lerp(10, 7.5, t), now, lerp(0.95, 0.6, t)); },
    house({ now, s }) {
      const k = ramp(s, 4, 5.6); g.fillStyle = '#2c2630'; g.fillRect(L - 300, -500, R - L + 600, 1300); for (let y = -90, r = 0; y < 214; y += 14, r++) { seg(L, y, R, y, EARTH, 0.14, 0.7); for (let x = L + (r % 2) * 16; x < R; x += 32) seg(x, y, x, y + 14, EARTH, 0.11, 0.7); } box(L, 24, R - L, 9, '#4a3424', WOOD, 0.9, 1.1); g.fillStyle = '#2a2430'; g.fillRect(L, 214, R - L, 400); seg(L, 214, R, 214, EARTH, 0.8, 1.3); path([[96, 92], [130, 88], [133, 134], [93, 137]]); g.closePath(); fill('#0c1226'); ink(EARTH, 1, 3.4); for (const [x, y] of [[104, 102], [122, 112], [112, 126]]) { ell(x, y, 1.1, 1.1); fill('#dfe8ff'); } for (let r = 0; r < 4; r++) for (let n = 0; n < 5; n++) { g.beginPath(); g.roundRect(188 + n * 23 - (r % 2) * 5, 201 - r * 13, 22, 12.4, 5); fill((n + r) % 2 ? '#4a4048' : '#544850'); ink(EARTH, 0.8, 1); } haze(224, 144, 230, 150, 1.2 * (1 - k), '255,196,116'); S.lamp(224, 158, now, 1 - k); if (k > 0.4) smoke(236, 146, 60, now, 0.8 * (1 - ramp(s, 6.6, 8))); folded(268, 160, 0.72, '#5a4636', '214,184,150'); jar(330, 232, 42); jar(62, 236, 34); g.fillStyle = `rgba(6,9,22,${0.42 * k})`; g.fillRect(L - 300, -500, R - L + 600, 1300); },
    gilead({ now, s }) {
      sky(1); land(150); jordan(150, 152, now, 26); hill(330, 104, 150, 166, '#24345c'); S.town(330, 118, 0.62, now, 0.9); david(330, 132, 8, now, { crowned: 0 }); const t = ramp(s, 0.2, 3.4), x = lerp(20, 246, t); absalom(x, 238, 10.5, now, { crowned: 1 }); one(x + 30, 246, AMASA, 8, 1, now); for (let n = 0; n < 20; n++) { const q = cl(t * 1.3 - RND[n] * 0.3); man(lerp(-40 - RND[n + 20] * 60, 184 + (n % 10) * 21, q), 264 + (n % 2) * 9, 4.8, now); } for (let n = 0; n < 5; n++) { const k = ramp(s, 3.4 + n * 0.5, 4.4 + n * 0.5); if (k > 0.03) at(200 + n * 46, 216 - (n % 2) * 10, 0, () => { g.scale(0.9, 0.9 * k); S.booth(0, 0, 1, 0.6); }); } },
    gifts({ now, s }) {
      sky(1); land(158); S.town(376, 172, 0.6, now, 0.7); david(330, 206, 10.5, now, { crowned: 0 }); const t = ramp(s, 0, 2.6); [[SHOBI, 0], [MACHIR, 1], [BARZILLAI, 2]].forEach(([c, n]) => { const x = lerp(-120, 84 + n * 62, t) , y = 190 + (n % 2) * 6; haze(x, y, 44, 34, 0.5, c); one(x, y, c, 9, 1, now); }); donkey(lerp(-160, 34, t), 214, 0.8, 1, now, t < 1 ? 1 : 0); mat(200, 268, 170); const P = (n, f) => { const k = ramp(s, 2.4 + n * 0.6, 3.3 + n * 0.6); if (k > 0) fade(k, () => at(0, -12 * (1 - k), 0, f)); }; P(0, () => { folded(80, 258, 0.9); }); P(1, () => { for (const x of [130, 160]) S.bowl(x, 256, 0.95, 0); }); P(2, () => { jar(196, 258, 38); jar(220, 262, 30); }); P(3, () => { S.sack(254, 260, 1.05); S.sack(282, 262, 0.95); }); P(4, () => { for (let r = 0; r < 3; r++) for (let n = 0; n < 5 - r; n++) { ell(312 + n * 8 + r * 4, 258 - r * 6, 4.4, 3.4); fill('#b98a4a'); ink('255,226,170', 0.9, 0.8); } }); },
    supper({ now, s }) {
      sky(1); land(170); const t = ramp(s, 0.4, 6); haze(200, 232, 240, 110, 0.9 * t, '255,190,110'); S.booth(40, 204, 1.2, 0.8); S.booth(366, 202, 1.1, 0.8); for (const [x, y] of [[262, 186], [310, 190], [286, 204]]) S.sheep(x, y, 0.72, now, 1); mat(200, 262, 104); jar(150, 254, 30); S.bowl(182, 256, 0.95, 1); S.bowl(214, 258, 0.95, 1); for (const [x, y] of [[244, 256], [258, 256], [251, 248]]) { ell(x, y, 8, 5.6); fill('#efe0b8'); ink('255,246,214', 1, 1); } david(140, 218, 11, now, { crowned: 0, a: lerp(0.7, 1, t) }); [[BARZILLAI, 176, 206], [MACHIR, 208, 204], [SHOBI, 240, 212]].forEach(([c, x, y]) => one(x, y, c, 8, 1, now)); for (let n = 0; n < 20; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2); man(200 + e * (118 + (m % 5) * 17), 240 + Math.floor(m / 5) * 18 + (m % 2) * 6, 5.4, now, lerp(0.35, 1, ramp(s, 1 + m * 0.4, 2.4 + m * 0.4))); } }, // 又饿又累的人，一个个亮了起来
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
