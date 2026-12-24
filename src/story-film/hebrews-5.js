// 《希伯来书》第 5 章的画面：大祭司从人当中选出来，由上帝呼召；耶稣流着泪祷告，从受苦学会顺从；还在吃奶的人与能吃干粮的人。
// 亚伦和他的子孙 橙；麦基洗德 照创世记第 14 章（白金光带一条窄金箍）。大祭司的衣服只挂在架子上，不穿在光上。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { carve } from './1corinthians-1.js';
import { AARON, CLAY, RND, SOIL, WARM, scatter, yardFront } from './hebrews-1.js';
import { heb4 } from './hebrews-4.js';

/** 第 6–7 章也用：room 屋里，olive 橄榄树，aaron 橙色的祭司光 */
export const heb5 = (K) => {
  const { g, ell, fill, ink, light, seg } = K, H = heb4(K), { S, haze } = H;
  const room = (y = 222, warm = 0.6, cx = 200) => { g.fillStyle = '#1c1a30'; g.fillRect(L, -400, R - L, 700); for (let r = 0; r < 18; r++) for (let n = 0; n < 40; n++) seg(L + n * 32 + (r % 2) * 16, r * 13 - 12, L + n * 32 + (r % 2) * 16, r * 13 + 1, CLAY, 0.1, 0.8); S.earth(y, '#33293a', CLAY, 0.7); haze(cx, 150, 260, warm, '244,176,96'); };
  /** 橄榄树：粗而拧着的干，一团团灰绿的叶子 */
  const olive = (x, y, k, now) => { for (const [a, b, w] of [[-14, -58, 9], [12, -64, 9], [30, -46, 6]]) { g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - 10 * k, y - 20 * k, x + a * 0.2 * k, y - 34 * k, x + a * k, y + b * k); ink('88,66,56', 1, w * k); g.beginPath(); g.moveTo(x + 2 * k, y); g.bezierCurveTo(x - 6 * k, y - 20 * k, x + a * 0.2 * k, y - 34 * k, x + a * k, y + b * k); ink('176,146,120', 0.7, 1.1); } for (let n = 0; n < 46; n++) { const t = n * 2.4, r = Math.sqrt(n / 46), u = x + (6 + Math.cos(t) * r * 52) * k + Math.sin(now * 0.8 + n) * 1, v = y + (-76 + Math.sin(t) * r * 30) * k; ell(u, v, 11 * k, 6 * k, t); fill(n % 3 ? '#3f5a4c' : '#506e58'); ink('186,212,178', 0.45, 0.8); } };
  const aaron = (x, y, r, a = 1) => { haze(x, y, r * 5, 0.5 * a, AARON); light(x, y, r, AARON, a); };
  /** 麦基洗德：淡紫白的光，头上一条窄金箍，没有圈 */
  const mel = (x, y, r, now, a = 1) => H.fade(a, () => { haze(x, y, r * 7, 0.7, '226,206,255'); light(x, y, r * (1 + 0.03 * Math.sin(now * 2)), '236,222,255', 1); g.beginPath(); g.moveTo(x - r * 0.88, y - r * 0.47); g.quadraticCurveTo(x, y - r * 0.24, x + r * 0.88, y - r * 0.47); ink('214,158,70', 1, r * 0.17); });
  return { ...H, room, olive, aaron, mel };
};

export const BEATS = [
  { at: '都是从人当中选出来的', set: 'chosen', dur: 7.5, p: {} },
  { at: '献上礼物，也为罪', set: 'offer', dur: 7.5, p: {} },
  { at: '他能温和相待', set: 'gentle', dur: 7.5, p: {} },
  { at: '也得同样为自己的罪献', set: 'both', dur: 7.5, p: {} },
  { at: '像当年的亚伦', set: 'rods', dur: 7.5, p: {} },
  { at: '他没有自己抬高自己', set: 'named', dur: 7.5, p: {} },
  { at: '你照着麦基洗德的等次', set: 'salem', dur: 7.5, p: {} },
  { at: '流着泪祷告', set: 'tears', dur: 7.5, p: {} },
  { at: '他的祷告蒙了垂听', set: 'heard', dur: 7.5, p: {} },
  { at: '从自己所受的苦里', set: 'learn', dur: 7.5, p: {} },
  { at: '成了永远得救的源头', set: 'well', dur: 7.5, p: {} },
  { at: '你们已经变得听不进去了', set: 'dull', dur: 7.5, p: {} },
  { at: '从头再教一遍', set: 'again', dur: 7.5, p: {} },
  { at: '你们又变回要吃奶的人', set: 'milk', dur: 7.5, p: {} },
  { at: '干粮是给长大成熟的人吃的', set: 'grown', dur: 7.5, p: {} },
  { at: '就分得出什么是好', set: 'sort', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const FOLK = scatter(13, 40, 360, 218, 262, 67, 30);

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, palm, path, ring, seg, sky } = K, H = heb5(K), { P, S, C, T, land, son, high, fall, folk, walk, home, haze, box, poly, fade, jar, room, olive, aaron } = H;
  const bench = (x, y, w, h = 13) => { box(x - w / 2, y - h, w, 5, '#6a4a30', CLAY, 1, 1.2); for (const e of [-1, 1]) box(x + e * (w / 2 - 7) - 3, y - h + 5, 6, h - 5, '#5a4030', CLAY, 1, 1); };
  const shelf = (x, y) => { poly([[x - 20, y], [x + 20, y], [x + 16, y + 7], [x - 16, y + 7]], '#5a4030', CLAY, 1, 1.1); };
  return {
    chosen({ s, now }) {
      // 营地里众人的光都一样；其中一点变成橙色，从人群里走出来，走到会幕门前
      const k = ramp(s, 0.4, 2), w = ramp(s, 2, 6); land(130, { hill: 0.7 }); yardFront(T, 286, 190, 4.2, now); for (const [x, y, z] of [[-60, 176, 0.9], [-190, 184, 0.9], [500, 178, 0.9], [630, 184, 0.9]]) S.longTent(x, y, z, 0.6, 1); FOLK.forEach(([x, y], n) => { if (n !== 3) folk([[x * 0.62, y, n]], now, 0, 6.4); }); const x = lerp(96, 270, w), y = lerp(240, 208, w) - walk(now, w > 0 && w < 1 ? 1 : 0); high(x, 20, 120, 0.6 * k); fall(x, 30, x, y - 12, now, { n: 9, a: k }); light(x, y, 7, LAMP, 1 - k); aaron(x, y, 8, k);
    },
    offer({ s, now }) {
      // 众人把谷子、饼和羊送到坛边；他站在坛前替大家献上，烟往上升
      const k = ramp(s, 0.2, 3.4), b = ramp(s, 3, 5.6); land(150, { hill: 0.7 }); T.altar(T.near({ x: 230, y: 216, k: 21 }), 0, 0, now, { fire: 0.4 + 0.6 * b, poles: 0 }); T.smoke(230, 150, 190, 44, now, b); aaron(306, 212, 10); [[44, 226, 1], [76, 246, 2], [32, 254, 3], [112, 256, 4]].forEach(([x, y, n]) => folk([[lerp(x - 90, x, k), y, n]], now, b, 6.6)); S.sheep(lerp(20, 136, k), 236, 1, k < 1 ? now * 5 : 0, 1); { const x = lerp(-40, 86, k), y = 222; P.bowl(x, y, 15, '224,184,100', 1); P.loaf(x + 36, y + 2, 1); } folk([[-60, 240, 2], [-120, 226, 3], [470, 240, 4], [540, 226, 5]], now, b, 6.6);
    },
    gentle({ s, now }) {
      // 雾里有人走错了路，绕来绕去；橙光自己也背着绳捆的重担，却提着灯过去，陪他慢慢走回来
      const k = ramp(s, 0.4, 3), b = ramp(s, 3.2, 6.8); land(180, { hill: 0.6, clear: 0.5 }); home(40, 208, 0.9, 0.9); home(-80, 208, 0.9, 0.7); const F = (t) => [330 + Math.sin(t * 11) * 34 - t * 20, 252 - t * 50 + Math.cos(t * 9) * 8]; S.prints(F, 1, LAMP, 2, 0.055); const lx = lerp(318, 122, b), ly = lerp(212, 234, b), ax = b > 0 ? lx - 34 : lerp(80, 284, k), ay = b > 0 ? ly + 6 : lerp(236, 218, k), w = walk(now, (k > 0 && k < 1) || (b > 0 && b < 1) ? 1 : 0); folk([[lx, ly - w, 1]], now, 0.2 + 0.7 * Math.max(b, k * 0.4), 7); S.rock(ax - 20, ay + 10 - w, 20, 16, '#5a5668'); seg(ax - 30, ay + 3 - w, ax - 10, ay + 6 - w, CLAY, 1, 1.6); seg(ax - 20, ay - 6 - w, ax - 20, ay + 9 - w, CLAY, 1, 1.6); aaron(ax, ay - w, 8.4); P.lamp(ax + 14, ay + 10, 0.72, now, 1); haze(ax + 12, ay, 90, 0.6); for (let n = 0; n < 12; n++) haze(210 + (RND[n] - 0.2) * 460 + Math.sin(now * 0.3 + n) * 14, 160 + RND[n + 20] * 110, 80, 0.22 * (1 - 0.6 * b), '196,206,236');
    },
    both({ s, now }) {
      // 坛前两样祭牲：先牵牛上去，为他自己，他身边的黑点没了；再牵羊上去，为众人，众人身边的黑点也没了
      const a = ramp(s, 0.2, 2), b = ramp(s, 2, 3), c = ramp(s, 3.6, 5.2), d = ramp(s, 5.2, 6.4), f = Math.max(b * (1 - c), d); land(150, { hill: 0.7 }); T.altar(T.near({ x: 210, y: 210, k: 17 }), 0, 0, now, { fire: 0.4 + 0.5 * f, poles: 0 }); T.smoke(210, 156, 180, 38, now, f); fade(1 - ramp(s, 1.9, 2.5), () => T.ox(lerp(330, 276, a), 226, 0.8, a > 0 && a < 1 ? now * 4 : 0, { flip: 1 })); fade(1 - ramp(s, 5.1, 5.7), () => S.sheep(lerp(40, 158, c), 232, 1, c > 0 && c < 1 ? now * 5 : 0, 1)); const spot = (x, y, r, q) => { for (let m = 0; m < 3; m++) { ell(x + Math.cos(m * 2.1 + x) * r * 1.7, y + Math.sin(m * 2.1 + x) * r * 1.6 - q * 20, 3.4, 2.8); fill(`rgba(120,44,50,${1 - q})`); } }; aaron(308, 196, 10); spot(308, 196, 9, b); [[40, 214], [76, 244], [30, 252], [108, 256], [84, 218], [-50, 230], [-110, 246]].forEach(([x, y], n) => { folk([[x, y, n]], now, d, 6.6); spot(x, y, 7, d); }); folk([[470, 236, 1], [540, 250, 2]], now, d, 6.6);
    },
    rods({ s, now }) {
      // 会幕里靠墙立着十二根杖，一夜过去，别的还是枯木，亚伦的那一根发了芽、开了花、结了杏子
      const k = ramp(s, 0.6, 5.6); T.inside(220); haze(222, 130, 190, 0.8 * k); for (let n = 0; n < 12; n++) { const x = 34 + n * 30.5, me = n === 6, h = 132 + ((n * 7) % 5) * 4, bar = () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(3, -h * 0.3, -3, -h * 0.7, 1, -h); }; at(x, 226, (RND[n] - 0.5) * 0.05, () => { bar(); ink('70,48,34', 1, 7); bar(); ink(me ? GOLD : '176,140,110', 1, 4); if (me) for (let m = 0; m < 11; m++) { const q = ramp(k, m * 0.05, 0.4 + m * 0.05), e = m % 2 ? 1 : -1, y = -h + 6 + m * 10; if (q <= 0) continue; g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(e * 8 * q, y - 4 * q, e * 17 * q, y - 9 * q); ink('150,190,120', 1, 1.8); if (m % 3 === 1) { ell(e * 19 * q, y - 8 * q, 5 * q, 3.4 * q, e * -0.5); fill('#b9c98a'); ink('236,246,196', 1, 1); } else { for (let v = 0; v < 5; v++) { const t = (v / 5) * 6.283; ell(e * 18 * q + Math.cos(t) * 4 * q, y - 10 * q + Math.sin(t) * 4 * q, 3 * q, 2.6 * q, t); fill('#f6d9e0'); } ell(e * 18 * q, y - 10 * q, 1.7 * q, 1.7 * q); fill('#e08aa0'); } } }); } aaron(254, 240, 9);
    },
    named({ s, now }) {
      // 架子上挂着大祭司的衣服，他没有去拿，只在低处等着；高处的光自己落到他身上，他亮了起来
      const k = ramp(s, 1.2, 5), X = 282; T.inside(222); fade(0.9, () => T.vest(86, 82, 0.86, now)); high(X, 10, 180, 0.3 + 0.8 * k); for (let m = 0; m < 3; m++) fall(X - 16 + m * 16, 30, X - 8 + m * 8, 196, now, { n: 13, a: k, ph: m * 0.3, w: 4 }); son(X, 216, lerp(8, 15, k), now, 1, 0.2 + 0.8 * k); haze(X, 210, 120, 0.7 * k);
    },
    salem({ s, now }) {
      // 古时撒冷城门前，麦基洗德摆出饼和酒；金光走来，站到他旁边，同一处高光照着两个
      const k = ramp(s, 0.4, 4.4); land(196, { hill: 0.7 }); poly([[60, 200], [104, 158], [160, 150], [240, 150], [300, 162], [350, 200]], '#26304e', CLAY, 0.6, 1.3); C.citadel(196, 152, 0.86); high(200, 0, 200, 0.4 + 0.6 * k); H.mel(136, 226, 12, now); P.loaf(176, 246, 1.2); P.cup(208, 248, 1); son(lerp(400, 268, k), 226 - walk(now, k > 0 && k < 1 ? 1 : 0), 13, now); for (const x of [136, 268]) fall(200, 20, x, 206, now, { n: 14, a: k, ph: x / 400, w: 5 }); palm(20, 212, 70, 1); palm(388, 210, 66, 1); home(-100, 216, 0.9, 0.6); home(510, 216, 0.9, 0.6, 1);
    },
    tears({ s, now }) {
      // 夜里的橄榄园，他独自俯在石头旁边，光压得很低；泪一滴滴落到地上，祷告像光粒往上升
      const k = ramp(s, 0.4, 5), x = 180, y = lerp(218, 232, k); sky(0.7); moon(324, 40, 0.8); hills(190, L, R, 0.6); S.earth(206, SOIL, CLAY, 0.6); for (const [a, b, z] of [[44, 216, 1.15], [372, 216, 1.2], [-90, 214, 1.1], [-220, 218, 1.2], [500, 214, 1.1], [640, 218, 1.2]]) olive(a, b, z, now); S.rock(246, 246, 78, 40, '#4a4a66'); son(x, y, 12, now, 1, 1 - 0.6 * k); for (let n = 0; n < 6; n++) { const t = (now * 0.4 + n / 6) % 1; at(x - 14 + (n % 3) * 14, lerp(y + 12, 264, t), 0, () => { g.beginPath(); g.moveTo(0, -6); g.quadraticCurveTo(4.4, 1, 0, 3.6); g.quadraticCurveTo(-4.4, 1, 0, -6); fill(`rgba(170,206,255,${k * (1 - t * 0.6)})`); }); } ell(182, 266, 24 * k, 4 * k); fill('rgba(110,150,215,0.7)'); for (let m = 0; m < 3; m++) fall(x - 8 + m * 8, y - 16, 176 + m * 14, lerp(150, 20, k), now, { n: 10, a: k, ph: m * 0.3, w: 9, sp: 0.16 });
    },
    heard({ s, now }) {
      // 光粒升到高处，那里亮起来；石头封住的洞口滚开，灭了的一圈重新亮成金光
      const k = ramp(s, 0.2, 2.4), b = ramp(s, 2.4, 5.4); sky(1 - 0.5 * b); K.dawn(0.6 * b); high(200, 10, 230, 0.2 + 0.9 * k); hills(196, L, R, 0.6); S.earth(222, SOIL, CLAY, 0.7); poly([[-80, 224], [-20, 150], [60, 110], [180, 88], [290, 108], [360, 156], [430, 224]], '#262f50', PALE, 0.9, 1.7); poly([[150, 224], [148, 178], [166, 150], [196, 142], [226, 152], [240, 180], [238, 224]], '#05060e', CLAY, 1, 1.8); if (b > 0) poly([[152, 223], [150, 178], [168, 152], [196, 144], [225, 154], [238, 180], [236, 223]], `rgba(255,226,158,${0.75 * b})`); ring(196, 200, 10, GOLD, (1 - b) * 0.9, 1.6); son(196, 196, lerp(7, 16, b), now, b); at(lerp(196, 306, b), 188, b * 2.4, () => { poly([[-44, 6], [-38, -24], [-14, -42], [18, -40], [40, -18], [43, 12], [26, 36], [-6, 42], [-34, 30]], '#4a4a66', LAMP, 1, 1.8); seg(-20, -18, -6, 6, LAMP, 0.4, 1.2); seg(12, -20, 20, 10, LAMP, 0.4, 1.2); }); for (let m = 0; m < 3; m++) fall(150 + m * 46, 88, 170 + m * 28, 20, now, { n: 6, a: k * (1 - b), ph: m * 0.3 });
    },
    learn({ s, now }) {
      // 一条满是石头和荆棘的上坡路，风迎面吹；他一步步走上去，走过的地方脚印亮着，光越走越稳
      const k = cl(s / 7), F = (t) => [lerp(16, 372, t), lerp(262, 128, t) + Math.sin(t * 8) * 9]; sky(0.6); hills(190, L, R, 0.6); g.beginPath(); g.moveTo(L, 320); g.lineTo(L, 282); g.lineTo(F(0)[0], F(0)[1] + 10); for (let t = 0; t <= 1; t += 0.05) g.lineTo(F(t)[0], F(t)[1] + 10); g.lineTo(R, 60); g.lineTo(R, 320); g.closePath(); fill(SOIL); ink(CLAY, 0.9, 1.6); for (let n = 0; n < 22; n++) { const t = (now * 0.6 + RND[n]) % 1, u = lerp(R, L, t), v = RND[n + 30] * 190; g.beginPath(); g.moveTo(u, v); g.quadraticCurveTo(u - 40, v - 6, u - 80, v + 8); ink(LAMP, 0.45 * Math.sin(Math.PI * t), 1.2); } for (let n = 0; n < 7; n++) { const [x, y] = F(0.1 + n * 0.13); S.rock(x + 14, y + 26, 22, 14, '#4a4a66'); for (let m = 0; m < 6; m++) { const a = -Math.PI / 2 + (m - 2.5) * 0.36, u = x - 6 + Math.cos(a) * 28, v = y + 12 + Math.sin(a) * 28; g.beginPath(); g.moveTo(x - 6, y + 12); g.quadraticCurveTo(x - 6 + Math.cos(a) * 10, y + 4 + Math.sin(a) * 16, u, v); ink('176,140,110', 1, 1.6); for (const q of [0.45, 0.72]) seg(lerp(x - 6, u, q), lerp(y + 12, v, q), lerp(x - 6, u, q) + 5, lerp(y + 12, v, q) - 4, '176,140,110', 1, 1); } } S.prints((t) => [F(t)[0], F(t)[1] + 14], k, GOLD, 1.5, 0.045); const [x, y] = F(k); son(x, y - 8 - walk(now, k < 1 ? 1 : 0), lerp(9, 13, k), now, 1, 0.3 + 0.7 * k);
    },
    well({ s, now }) {
      // 他站在一口井边，井水是亮的，一直往外满；各处的人提着空罐子来，打满了，罐子也亮了
      const k = ramp(s, 0.2, 3.4), b = ramp(s, 2.8, 6.2); land(180, { hill: 0.7 }); haze(200, 200, 200, 0.7 * k + 0.2); for (const [x, y] of [[-150, 208], [-96, 236], [500, 208], [560, 236]]) palm(x, y, 66, 1); poly([[146, 190], [254, 190], [268, 212], [132, 212]], '#5a5668', LAMP, 1, 1.8); poly([[162, 194], [238, 194], [246, 207], [154, 207]], '#3f7cc4', '236,246,255', 1, 1.4); for (let n = 0; n < 4; n++) seg(168 + n * 18 + Math.sin(now + n) * 3, 198 + (n % 2) * 4, 182 + n * 18 + Math.sin(now + n) * 3, 198 + (n % 2) * 4, '255,255,255', 0.5 + 0.5 * k, 1.4); for (let r = 0; r < 3; r++) for (let n = 0; n < 6; n++) S.rock(144 + n * 22 + (r % 2) * 8, 224 + r * 9, 22, 11, ['#4a4a66', '#565470', '#403f58'][(n + r) % 3]); for (let e = 0; e < 2; e++) { const p = [[176 + e * 46, 206], [174 + e * 48, 224], [170 + e * 56, 246], [160 + e * 78, 262]], q = p.slice(0, 1 + Math.ceil(k * 3)); path(q); ink('58,100,156', 1, 9); path(q); ink('190,214,246', 0.7, 1.4); } son(200, 150, 14, now, 1); fall(200, 168, 200, 194, now, { n: 4, a: k });
      [[58, 252], [104, 262], [298, 262], [346, 252], [28, 232], [376, 232]].forEach(([x, y], n) => { const e = x < 200 ? -1 : 1, X = lerp(x + e * 90, x, k), q = ramp(b, n * 0.1, 0.5 + n * 0.1); folk([[X, y - 8, n]], now, q, 7); jar(X - e * 22, y + 2, 26, { full: 0.9 * q }); });
    },
    dull({ s, now }) {
      // 没有名字的白光还在灯下讲，话像光粒飘出去；听的人一个个暗下去，话到跟前就掉在地上
      const k = ramp(s, 0.6, 5.6); room(222, 0.5, 60); P.lamp(28, 128, 1, now, 1); shelf(27, 128); P.table(74, 214, 96, 30); P.scroll(74, 196, 84, 30, 1, 1); H.writer(64, 158, 11, now); [[210, 232, 1], [244, 246, 2], [280, 230, 3], [312, 250, 4], [350, 232, 5], [226, 262, 6], [380, 256, 7], [440, 236, 8], [500, 250, 9]].forEach(([x, y, n]) => { const q = ramp(k, n * 0.06, 0.4 + n * 0.06); folk([[x, y + 4 * q, n]], now, 0, 7, 1 - 0.72 * q); }); for (let n = 0; n < 34; n++) { const t = (now * 0.2 + RND[n]) % 1, u = cl(t * 1.6), x = lerp(80, 188 + (1 - k) * 170 * RND[n + 40], u), f = cl((t - 0.62) / 0.38), y = lerp(158, 170 + RND[n + 70] * 34, u) + f * f * lerp(20, 66, k); ell(x, Math.min(266, y), 2.1, 2.1); fill(`rgba(${WARM},${1 - 0.6 * f})`); }
    },
    again({ s, now }) {
      // 本来坐在讲台边的几个，又挪回小板凳上；白光在泥板上从最简单的一笔、两笔重新写起
      const k = ramp(s, 0.2, 3), b = ramp(s, 1.6, 7); room(222, 0.7, 120); P.lamp(28, 90, 0.9, now, 1); shelf(27, 90); poly([[78, 222], [74, 150], [88, 96], [120, 74], [166, 82], [198, 70], [222, 104], [214, 150], [226, 184], [216, 222]], '#7a4e3a', CLAY, 1, 2); path([[74, 150], [92, 156], [86, 172], [96, 190]]); ink('60,34,26', 1, 1.6); const rows = 5, u = b * rows, r = Math.min(rows - 1, Math.floor(u)), f = Math.min(1, u - r), tx = 92 + 112 * f, ty = 98 + r * 23; for (let n = 0; n < rows; n++) { const q = cl(u - n); if (q <= 0) continue; g.beginPath(); carve(g, 148 + (n % 2) * 3, 102 + n * 23, 106, 1, 1, { k: q, z: 1.6, m: 9 + n * 13 }); ink('255,232,184', 1, 1.6); } seg(tx, ty, tx + 13, ty - 15, CLAY, 1, 2.6); H.writer(tx + 26, ty - 22, 9, now); for (let n = 0; n < 4; n++) bench(262 + (n % 2) * 78, 244 + Math.floor(n / 2) * 22, 42); [[262, 218], [340, 218], [288, 240], [366, 240]].forEach(([x, y], n) => folk([[lerp(246 + n * 40, x, k), lerp(150, y, k), n]], now, 0.6 * b, 8));
    },
    milk({ s, now }) {
      // 桌上有饼，够不着；一只敞口的罐子倒出白的奶，流进小碗；碗边只是一点很小的光
      const k = ramp(s, 0.2, 1.6), b = ramp(s, 1.4, 5.6); room(226, 0.7, 180); P.table(316, 178, 104, 48); for (let n = 0; n < 3; n++) P.loaf(286 + n * 30, 172, 1.3); P.lamp(246, 118, 0.8, now, 1); shelf(247, 118); at(92, 150, 1.15 * k, () => jar(0, 40, 84, { c: '#7a5442' })); if (k > 0.9) { g.beginPath(); g.moveTo(152, 142); g.quadraticCurveTo(166, 152, 167, 236); ink('250,248,240', 1, 6 + Math.sin(now * 7) * 0.8); } P.bowl(166, 240, 30, '250,248,240', b); haze(222, 246, 40, 0.5); folk([[222, 246, 1]], now, 0.5, 4.6);
    },
    grown({ s, now }) {
      // 同一间屋：小光长大了，坐到桌边；饼掰开来，一块块分着吃，碗里还有豆子和菜
      const k = ramp(s, 0.2, 3), b = ramp(s, 2.6, 5.8); room(226, 0.8, 220); P.lamp(210, 104, 0.8, now, 1); shelf(211, 104); P.table(220, 200, 210, 44); jar(44, 236, 60, { c: '#7a5442' }); P.bowl(92, 246, 20, '250,248,240', 0.12); for (const e of [-1, 1]) at(212 + e * 22 * b, 190 - 5 * b, e * 0.34 * b, () => { g.beginPath(); g.moveTo(0, -13); for (let n = 0; n <= 8; n++) g.lineTo(e * 30 * Math.sin((n / 8) * Math.PI), -13 + 24 * (n / 8)); for (let n = 0; n < 5; n++) g.lineTo((n % 2 ? 3 : -2) * b * e, 8 - n * 5); g.closePath(); fill('#c98f4e'); ink('255,226,170', 1, 1.6); }); P.bowl(140, 194, 15, '150,120,70', 1); P.bowl(296, 194, 15, '110,140,80', 1); folk([[lerp(96, 160, k), lerp(240, 156, k), 1]], now, 0.6 + 0.3 * k, lerp(4.6, 13, k)); folk([[262, 156, 2], [330, 172, 3]], now, 0.8 * k, 11); for (let n = 0; n < 5; n++) { const t = ramp(b, 0.4 + n * 0.08, 0.8 + n * 0.04); if (b > 0.4) { ell(lerp(212, [166, 180, 252, 272, 322][n], t), lerp(186, 178, t) - Math.sin(Math.PI * t) * 14, 4, 3); fill('#d9a45e'); } }
    },
    sort({ s, now }) {
      // 一堆混在一起的无花果：好的放左边的篮子，坏的放右边；开头又慢又犹豫，后来一个接一个，又快又准
      const u = cl(s / 7.2) ** 1.7 * 14, BAD = [0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 0], cnt = [0, 0]; room(214, 0.8, 200); P.lamp(200, 84, 0.9, now, 1); shelf(201, 84);
      const fig = (x, y, bad) => at(x, y, 0, () => { g.beginPath(); g.moveTo(0, -13); g.bezierCurveTo(5, -6, 11, -2, 9, 5); g.bezierCurveTo(6, 11, -6, 11, -9, 5); g.bezierCurveTo(-11, -2, -5, -6, 0, -13); g.closePath(); fill(bad ? '#3a2a22' : '#8a5aa0'); ink(bad ? '150,110,70' : '236,206,250', 1, 1.4); if (bad) { path([[-5, -2], [-1, 2], [-4, 6]]); ink('12,8,8', 1, 2); path([[3, -4], [5, 1], [2, 5]]); ink('12,8,8', 1, 2); } else seg(-3, -5, -4, 4, '236,206,250', 0.6, 1); });
      const bask = (x, c) => { poly([[x - 50, 208], [x + 50, 208], [x + 38, 254], [x - 38, 254]], '#6a4a30', c, 1, 1.8); for (let r = 0; r < 4; r++) for (let n = 0; n < 8; n++) seg(x - 40 + n * 10 + (r % 2) * 5, 214 + r * 10, x - 35 + n * 10 + (r % 2) * 5, 221 + r * 10, c, 0.5, 1.1); };
      const slot = BAD.map((bad) => { const m = cnt[bad]++; return [(bad ? 316 : 84) - 30 + (m % 4) * 20 + (m > 3 ? 10 : 0), 206 - Math.floor(m / 4) * 15]; }); BAD.forEach((bad, n) => { const t = ease(cl(u - n)), m = 13 - n; fig(lerp(172 + (m % 4) * 18 + (Math.floor(m / 4) % 2) * 9, slot[n][0], t), lerp(248 - Math.floor(m / 4) * 14, slot[n][1], t) - Math.sin(Math.PI * t) * 60, bad); }); bask(84, GOLD); bask(316, '176,140,110'); const i = Math.min(13, Math.floor(u)), f = ease(cl(u - i)); folk([[u >= 14 ? 200 : lerp(200, slot[i][0], f), 168 - Math.sin(Math.PI * f) * 40, 1]], now, 0.8, 9); haze(84, 210, 90, 0.5 * cl(u / 14));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
