// 《历代志下》第 20 章故事版的画面：一大群敌人来了，约沙法带全国祷告；歌唱的人走在军队前面，敌人自相攻击。
// 光：约沙法 = 蓝加窄金额带，摩押人 = 砖红，亚扪人 = 橙，西珥山的人 = 紫红，雅哈悉 = 亮青，歌唱的利未人 = 亮蓝白与近白，百姓 = 蓝白，亚哈谢 = 粉紫加额带，以利以谢 = 淡绿。倒下的只画熄灭的光和矛盾。上帝只有从上面来的金光。
import { L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { LEVI, PRIEST, RND, WOOD, judah } from './2chronicles-10.js';
import { JEHOSHAPHAT } from './1kings-17.js';

const MOAB = '222,104,88', AMMON = '240,162,88', SEIR = '200,120,170', JAHAZIEL = '140,232,236', AHAZIAH = '226,150,226', ELIEZER = '190,236,196', FOES = [MOAB, AMMON, SEIR];

export const BEATS = [
  { at: '联合起来攻打约沙法', set: 'coming', dur: 7.5, p: {} },
  { at: '有人来报信', set: 'news', dur: 8, p: {} },
  { at: '叫全犹大的人都禁食', set: 'fast', dur: 7.5, p: {} },
  { at: '犹大各城的人都来了', set: 'gather', dur: 7.5, p: {} },
  { at: '站在圣殿的新院子前面', set: 'court', dur: 7.5, p: {} },
  { at: '我们就绕过去', set: 'around', dur: 8, p: {} },
  { at: '我们的眼睛只望着你', set: 'upward', dur: 8.5, p: {} },
  { at: '连妻子和孩子也站在那里', set: 'children', dur: 7.5, p: {} },
  { at: '这场战争不是你们的', set: 'jahaziel', dur: 8, p: {} },
  { at: '敌人会从洗斯坡上来', set: 'stand', dur: 8, p: {} },
  { at: '约沙法脸伏在地上', set: 'bowed', dur: 7.5, p: {} },
  { at: '用极大的声音赞美', set: 'praise', dur: 7.5, p: {} },
  { at: '往提哥亚的旷野去', set: 'morning', dur: 8, p: {} },
  { at: '走在拿兵器的人前面', set: 'singers', dur: 9, p: {} },
  { at: '他们刚开始唱', set: 'ambush', dur: 8, p: {} },
  { at: '接着又自相残杀', set: 'eachother', dur: 9, p: {} },
  { at: '犹大人来到旷野的瞭望台', set: 'lookout', dur: 8, p: {} },
  { at: '他们收了三天', set: 'threedays', dur: 8, p: {} },
  { at: '他们聚在一个山谷里', set: 'beracah', dur: 8.5, p: {} },
  { at: '众人欢喜回家', set: 'homeward', dur: 8, p: {} },
  { at: '都惧怕上帝', set: 'quiet', dur: 7.5, p: {} },
  { at: '只是高处没有除去', set: 'high', dur: 7.5, p: {} },
  { at: '在以旬迦别造船', set: 'ships', dur: 8, p: {} },
  { at: '那些船都破坏了', set: 'wrecked', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg, sky } = K;
  const S = judah(K), { above, blast, box, curve, day, fade, gone, harp, haze, idol, jar, jeru, king, land, lyre, mob, motes, one, pavis, pts, road, sack, shape, smoke, spear, tower, trumpet, veil, vision, who, wild, words } = S;
  /** 粗石：有棱角、底宽顶窄，不是圆头的碑 */
  const rough = (x, y, k, rot = 0) => K.at(x, y, rot, () => { const { g, path, fill, ink } = K; g.scale(k, k); path([[-14, 0], [-12, -13], [-8, -17], [-7, -33], [-2, -45], [3, -38], [5, -25], [10, -19], [14, 0]]); g.closePath(); fill('#565d78'); ink('226,220,206', 1, 1.3); path([[-2, -45], [-1, -27], [-5, -14], [-3, 0]]); ink('226,220,206', 0.4, 0.9); path([[-1, -27], [5, -25]]); ink('226,220,206', 0.4, 0.9); });
  const jeho = (x, y, r, now, a = 1) => king(x, y, r, now, JEHOSHAPHAT, a);
  const green = (y, c = '#2a4a42') => { g.fillStyle = c; g.fillRect(L, y, R - L, 400); };
  const rank = (P, now, c, r = 5, lean = 0, every = 4, a = 1) => P.forEach(([x, y], n) => { one(x, y, Array.isArray(c) ? c[n % c.length] : c, r, a, now); if (n % every === 0) spear(x + 4, y + 4, 28, a, lean); });
  /** 死海：两岸山中间一片水，y = 水面的远边 */
  const deadSea = (y, h, now) => { g.fillStyle = '#28608a'; g.fillRect(L, y, R - L, h); for (let n = 0; n < 26; n++) { const x = L + RND[n + 600] * (R - L), v = y + 3 + RND[n + 640] * (h - 6); seg(x + Math.sin(now + n) * 4, v, x + 26 + RND[n] * 30, v, LAMP, 0.45, 1); } seg(L, y, R, y, LAMP, 0.8, 1.1); seg(L, y + h, R, y + h, LAMP, 0.9, 1.3); };
  /** 海船：宽木身，两头翘，一根桅一张方帆；built = 造好几成，broke = 断开几成 */
  const ship = (x, y, k, now, { built = 1, sail = 1, broke = 0, bob = 1 } = {}) => at(x, y + Math.sin(now * 1.1 + x) * 1.6 * bob, 0, () => {
    g.scale(k, k); for (const e of broke > 0.02 ? [-1, 1] : [0]) at(e * 16 * broke, broke * 10, e * 0.42 * broke, () => { g.save(); if (e) { g.beginPath(); for (const [a, b] of e < 0 ? [[-140, -160], [4, -160], [-8, -30], [8, -16], [-6, 0], [6, 40], [-140, 40]] : [[140, -160], [4, -160], [-8, -30], [8, -16], [-6, 0], [6, 40], [140, 40]]) g.lineTo(a, b); g.closePath(); g.clip(); }
      const hull = [[-82, -34], [-74, -6, -44, 12], [0, 20, 44, 12], [72, -4, 86, -40], [72, -28, 60, -18], [0, -8, -58, -16], [-72, -22, -82, -34]]; for (let n = 0; n < 8; n++) { const a = -52 + n * 15; shape([[a, 12], [a * 1.08, -4, a * 1.14, -22]]); ink(WOOD, 1, 3); } fade(built, () => { shape(hull); g.closePath(); fill('#6a4628'); ink('240,200,150', 1, 1.8); for (const v of [0, 8]) { shape([[-66 + v * 1.4, -8 + v], [0, 4 + v, 68 - v * 1.4, -10 + v]]); ink('240,200,150', 0.6, 1); } }); if (built > 0.6) fade((built - 0.6) / 0.4, () => { seg(0, -8, 0, -104, '50,32,20', 1, 6); seg(0, -8, 0, -104, WOOD, 1, 3.6); }); if (sail > 0.02) { const h = 62 * sail; path([[-44, -98], [44, -98], [42, -98 + h], [0, -92 + h], [-42, -98 + h]]); g.closePath(); fill('#b9a888'); ink('255,244,214', 1, 1.4); for (const e of [-22, 0, 22]) seg(e, -97, e * 0.96, -95 + h, '130,104,72', 0.6, 1); seg(-48, -99, 48, -99, WOOD, 1, 3); } g.restore(); }); });
  const loot = [['sack', 0], ['jar', 1], ['pavis', 2], ['gold', 3], ['cloth', 4]], piece = (k, x, y, z) => at(x, y, 0, () => { g.scale(z, z); if (k === 'sack') sack(0, 0, 1); else if (k === 'jar') jar(0, 0, 34, 1); else if (k === 'pavis') pavis(0, 0, 32, 0, 0.1); else if (k === 'cloth') S.folded(0, 0, 0.8, '#5a3c78', '#e2c8ff'); else { path([[-13, 0], [-10, -10], [10, -10], [13, 0]]); g.closePath(); fill('#c9963e'); ink('255,240,190', 1, 1.4); } });
  return {
    coming({ now, s }) {
      day(0.35); wild(126); const t = ramp(s, 0, 7); [[lerp(500, 262, t), 158], [lerp(560, 300, t), 206], [lerp(530, 220, t), 246]].forEach(([x, y], m) => { rank(pts(46, x + 60, y, 104, 19, 50 + m * 60), now, FOES[m], 4.6, -0.15, 5); }); S.dust(lerp(480, 300, t), 262, 240, now, 0.8); jeru(40, 176, 0.42, now, { lit: 1 }); jeho(44, 204, 10, now); // 三族人，三股合成一片
    },
    news({ now, s }) {
      day(0.3); land(112); deadSea(118, 22, now); S.hill(320, 100, 150, 206, '#4a3a34'); green(206, '#2c3448'); for (let n = 0; n < 3; n++) S.palm(268 + n * 20, 206, 26, 1); const k = ramp(s, 0, 4); for (let n = 0; n < 60; n++) { const q = cl(k * 1.4 - RND[n] * 0.4); one(lerp(420, 236 + RND[n + 40] * 160, q), 150 + RND[n + 90] * 48, FOES[n % 3], 3.6, q, now); } const t = ramp(s, 0.6, 5.4); for (let n = 0; n < 2; n++) { const x = lerp(260, 134, t) + n * 14; one(x, 236 + n * 8 - Math.abs(Math.sin(now * 9)) * 3 * (t < 1 ? 1 : 0), LAMP, 7, 1, now); } for (let n = 0; n < 9; n++) { ell(lerp(262, 146, n / 9), 248 + (n % 2) * 5, 2.6, 1.6); fill(`rgba(${LAMP},${t > 1 - n / 9 - 0.1 ? 0.6 : 0})`); } jeru(40, 214, 0.5, now, { lit: 1 }); jeho(88, 238, 12.5, now); words(130, 234, 96, 232, LAMP, now, ramp(s, 5, 6), 8, 12);
    },
    fast({ now, s }) {
      sky(1); S.cedarRoom(now, { win: 140, view: () => sky(1) }); const k = ramp(s, 2, 6); jeho(262, lerp(206, 224, k), 14, now); haze(262, 220, 90, 60, k, JEHOSHAPHAT); S.mat(262, 252, 90); at(78, 246, 0, () => { box(-46, -12, 92, 7, '#6a4a2e', WOOD, 1, 1.3); for (const e of [-38, 32]) box(e, -5, 7, 16, '#5c4028', WOOD, 1, 1); }); const e = 1 - ramp(s, 1, 3.4); at(lerp(-60, 78, e), 234, 0, () => { S.cakeOn(-22, 0, 20, 1, 1); S.cakeOn(6, 0, 18, 1, 1); S.bowl(30, -4, 0.9, 1); }); one(lerp(-90, 54, e), 220, LAMP, 7, 1, now); above(262, 0.4 * k, now); // 饼和杯都端走了，桌子空着
    },
    gather({ now, s }) {
      day(0.4); land(134); green(136, '#26364a'); jeru(200, 184, 0.72, now, { lit: 1 }); for (let m = 0; m < 6; m++) { const a = [2.9, 2.2, 1.57, 0.94, 0.24, 3.4][m], P = (q) => [200 + Math.cos(a) * lerp(330, 34, q), 214 + Math.sin(a) * lerp(110, 14, q)]; for (let n = 0; n < 13; n++) { const q = cl(ramp(s, 0.1, 6.6) * 1.4 - n * 0.05); if (q <= 0) continue; const [x, y] = P(q * 0.92); one(x + (RND[n + m * 13] - 0.5) * lerp(20, 62, q), y + (RND[n + m * 13 + 80] - 0.5) * lerp(10, 34, q), LAMP, 4.8, 1, now); } } jeho(200, 206, 12, now);
    },
    court({ now, s }) {
      S.courtyard(now, { y: 180, k: 1.12, lit: 1, dayK: 0.2 }); const k = ramp(s, 1.6, 6); above(200, 0.4 + 0.6 * k, now); mob(pts(60, 200, 254, 186, 20, 31), now, { r: 4.8, a: 0.85 }); haze(200, 212, 90, 60, k); jeho(200, 212, lerp(11, 14.5, ramp(s, 0, 1.6)), now); motes(200, 200, 6, 130, -1.9, -1.24, now, k, { n: 30, c: '190,214,255' });
    },
    around({ now, s }) {
      day(0.45); land(104); green(106, '#5a4a3a'); g.fillStyle = 'rgba(120,96,70,0.35)'; g.fillRect(L, 190, R - L, 300); for (const [x, y, c, m] of [[150, 150, MOAB, 0], [262, 176, AMMON, 1], [160, 222, SEIR, 2]]) { S.hill(x, y - 34, 78, y + 16, '#4c3c40'); S.village(x, y + 4, 0.34, 0.9, now, m); mob(pts(9, x, y + 13, 44, 5, m * 9 + 4), now, { r: 3.8, c }); } const P = curve([-30, 268], [420, 300], [400, 180], [300, 118]), t = ramp(s, 0.2, 7); road(P, 26, 9, 0.8); for (let n = 0; n < 22; n++) { const q = cl(t * 0.97 - n * 0.02); if (q <= 0) continue; const [x, y] = P(q), z = lerp(1, 0.6, q); one(x + (RND[n] - 0.5) * 14 * z, y - 3 + (RND[n + 30] - 0.5) * 12 * z, LAMP, 5 * z, 1, now); } S.cloud(lerp(20, 330, t), 60, 60, 22, now, 0.25, 0.9, 20, 5); // 从前绕着他们的地走，没有进去
    },
    upward({ now, s }) {
      sky(1); wild(182); const k = ramp(s, 1.4, 6.6), d = 1 - 0.55 * ramp(s, 0, 2.4); for (let n = 0; n < 150; n++) one(L * 0.5 + RND[n + 200] * 820, 176 + RND[n + 420] * 16, FOES[n % 3], 2.8, 0.75, now); above(200, k, now, -50); haze(200, 100, 170, 130, 0.6 * k); for (let n = 0; n < 44; n++) { const [x, y] = [30 + RND[n + 10] * 340, 220 + RND[n + 70] * 48]; one(x, y, LAMP, 5.4, lerp(d, 1, k), now); const q = (now * 0.13 + RND[n + 130]) % 1; ell(lerp(x, 200 + (x - 200) * 0.45, q), lerp(y, 60, q), 1.7, 1.7); fill(`rgba(214,230,255,${k * Math.sin(Math.PI * q)})`); } jeho(200, 212, 14, now, lerp(d, 1, k)); // 没有力量，也没有办法，每一点光都往上望
    },
    children({ now, s }) {
      S.courtyard(now, { y: 160, k: 0.92, lit: 1, dayK: 0.35 }); above(200, 0.6, now); jeho(200, 186, 11, now); for (let n = 0; n < 15; n++) { const x = 14 + (n % 5) * 80 + RND[n] * 44, y = 206 + Math.floor(n / 5) * 24 + RND[n + 30] * 10, q = ramp(s, n * 0.26, 1.4 + n * 0.26); if (q <= 0) continue; one(x, y, LAMP, 6.6 * q, q, now); one(x + 19, y + 5 * RND[n + 50] - 2, '250,214,222', 6 * q, q, now); const kids = 1 + (n % 3); for (let m = 0; m < kids; m++) one(x + 33 + m * 10, y + 3 + (RND[n * 3 + m] - 0.5) * 9, '255,240,196', 3.4 * q, q, now); }
    },
    jahaziel({ now, s }) {
      S.courtyard(now, { y: 172, k: 1.04, lit: 0.8, dayK: 0.15 }); const k = ramp(s, 0.8, 3), P = pts(58, 200, 238, 190, 34, 31); above(112, k, now, -60); motes(112, 60, 6, 150, 1.3, 1.84, now, k * (1 - ramp(s, 4, 6)), { n: 24 }); P.forEach(([x, y], n) => { const d = Math.hypot(x - 112, y - 226), w = ramp(s, 3 + d / 90, 4.4 + d / 90); if (d > 18) one(x, y, LAMP, lerp(4.4, 5.6, w), lerp(0.55, 1, w), now); }); haze(112, 226, 90, 60, k, JAHAZIEL); who(112, 226, lerp(6, 12.5, k), now, JAHAZIEL); jeho(270, 214, 12.5, now); // 灵临到会众里的一个人
    },
    stand({ now, s }) {
      day(0.3); land(120); green(122, '#5a4836'); S.hill(330, 72, 230, 236, '#6a5540'); const P = curve([420, 210], [370, 190], [330, 120], [270, 86]); road(P, 18, 9, 0.7); const t = ramp(s, 0.4, 5); for (let n = 0; n < 30; n++) { const q = cl(t * 1.3 - n * 0.016); if (q <= 0) continue; const [x, y] = P(q * (0.3 + 0.62 * RND[n + 80])); one(x + (RND[n] - 0.5) * 16, y - 4 + (RND[n + 40] - 0.5) * 10, FOES[n % 3], 4, 1, now); } g.fillStyle = '#2c3448'; g.fillRect(L, 214, R - L, 400); seg(L, 214, R, 214, '214,184,140', 0.8, 1.2); mob(pts(34, 104, 240, 104, 18, 8), now, { r: 5.2 }); jeho(168, 230, 12.5, now); for (const [x, r] of [[40, 1.5], [84, 1.4], [128, 1.62]]) at(x, 268, r, () => spear(0, 16, 40, 1)); const k = ramp(s, 4, 7); above(210, k, now); // 站住，看：光落在两边中间
    },
    bowed({ now, s }) {
      S.courtyard(now, { y: 176, k: 1.06, lit: 1, dayK: 0.15 }); const d = ramp(s, 0.6, 4), P = pts(64, 200, 0, 186, 18, 31); above(200, 0.6 + 0.4 * d, now); P.forEach(([x, y], n) => { const q = ramp(s, 0.8 + Math.abs(x - 200) / 110, 2.6 + Math.abs(x - 200) / 110); one(x, lerp(216 + y, 262 + y * 0.35, q), LAMP, lerp(6, 5, q), lerp(1, 0.75, q), now); }); jeho(200, lerp(200, 248, ramp(s, 0.4, 2.4)), 13, now); haze(200, 256, 210, 30, 0.8 * d);
    },
    praise({ now, s }) {
      S.courtyard(now, { y: 176, k: 1.06, lit: 1, dayK: 0.25 }); const k = ramp(s, 1.4, 4); mob(pts(40, 200, 266, 190, 7, 8), now, { r: 4.6, a: 0.75 }); for (let n = 0; n < 14; n++) { const x = 44 + n * 24, u = ramp(s, n * 0.12, 1.4 + n * 0.12), y = lerp(258, 220 + Math.sin(n * 1.7) * 9, u) - Math.abs(Math.sin(now * 3 + n)) * 4 * k; one(x, y, n % 2 ? LEVI : PRIEST, 7.6, 1, now); } motes(200, 214, 60, 230, -2.7, -0.44, now, k, { n: 90, c: '216,232,255', k: 1.6 }); motes(200, 214, 60, 230, -2.7, -0.44, now + 3, k, { n: 40, k: 1.4 }); above(200, 0.7 * k, now); jeho(200, 252, 11.5, now);
    },
    morning({ now, s }) {
      const t = ramp(s, 0, 6.6); day(0.35 + 0.65 * t); wild(146); S.sun(318, lerp(166, 76, t), 14, now, t); jeru(44, 176, 0.5, now, { lit: 1 }); const P = curve([60, 196], [120, 262], [240, 256], [470, 220]); road(P, 14, 34, 0.8); for (let n = 26; n > 0; n--) { const q = 0.72 * t - n * 0.022; if (q <= 0) continue; const [x, y] = P(q); one(x + (RND[n] - 0.5) * 10, y - 6 + (RND[n + 30] - 0.5) * 18, LAMP, 5.2, 1, now); if (n % 3 === 0) spear(x + 4, y, 28, 1); } const [x, y] = P(0.72 * t); jeho(x, y - 10, 13.5, now); haze(x, y - 10, 70, 50, ramp(s, 4, 7), JEHOSHAPHAT);
    },
    singers({ now, s }) {
      day(0.75); wild(150); const t = ramp(s, 0, 7), X = lerp(-250, 0, t); g.fillStyle = 'rgba(90,72,70,0.55)'; g.fillRect(L, 226, R - L, 46); for (let n = 0; n < 34; n++) { const x = X - 40 + (n % 9) * 19 + RND[n] * 6, y = 212 + Math.floor(n / 9) * 15 + RND[n + 40] * 5; one(x, y, LAMP, 5, 0.85, now); if (n % 2) spear(x + 5, y + 5, 40, 1); if (n % 7 === 0) S.bigShield(x - 7, y + 14, 24, 0); } jeho(X + 160, 224, 12.5, now); for (let n = 0; n < 9; n++) { const x = X + 206 + n * 21, y = 222 + (n % 3) * 15 - Math.abs(Math.sin(now * 3 + n * 1.3)) * 4; haze(x, y, 26, 22, 0.8, '255,240,200'); one(x, y, n % 2 ? LEVI : PRIEST, 8, 1, now); if (n % 4 === 1) harp(x + 4, y + 27, 0.5, now, 1); if (n % 4 === 3) lyre(x + 3, y + 24, 0.46, now, 1); } motes(X + 290, 214, 14, 210, -2.5, -0.3, now, 1, { n: 80, c: '232,240,255', k: 1.6, flow: 0.12 }); motes(X + 290, 214, 14, 210, -2.5, -0.3, now + 5, 1, { n: 40, k: 1.5, flow: 0.12 }); // 歌唱的人在最前面，拿兵器的跟在后面
    },
    ambush({ now, s }) {
      day(0.55); wild(150); S.hill(196, 98, 120, 236, '#5a4836'); const k = ramp(s, 0.8, 3), t = ramp(s, 2.4, 7); for (let n = 0; n < 9; n++) { const x = 8 + n * 11, y = 226 + (n % 3) * 15 - Math.abs(Math.sin(now * 3 + n)) * 3; one(x, y, n % 2 ? LEVI : PRIEST, 6, 1, now); } motes(50, 214, 10, 240, -1.5, -0.2, now, 1, { n: 60, c: '232,240,255', k: 1.5, flow: 0.13 }); above(330, k, now); for (let n = 0; n < 78; n++) { const x0 = 292 + RND[n + 20] * 160, y0 = 176 + RND[n + 110] * 90, r = RND[n + 200] * 6.283; one(x0 + Math.cos(r) * 26 * t + Math.sin(now * 5 + n) * 2 * t, y0 + Math.sin(r) * 10 * t, FOES[n % 3], 5, 1, now); if (n % 5 === 0) spear(x0 + 4, y0 + 4, 28, 1, lerp(-0.1, (RND[n + 240] - 0.5) * 2.6, t)); } motes(330, 60, 10, 210, 0.9, 2.24, now, ramp(s, 1.6, 3), { n: 50, k: 1.6, flow: 0.22 }); // 歌声一起，那边就乱了
    },
    eachother({ now, s }) {
      day(0.4); wild(134); const a = ramp(s, 0, 2.2); for (let n = 0; n < 132; n++) { const f = n % 3, seir = f === 2, home = seir ? 200 : f ? 330 : 70, x0 = home + (RND[n + 700] - 0.5) * (seir ? 150 : 110), y = 150 + RND[n + 840] * 116, x1 = seir ? x0 : lerp(x0, 200 + (x0 - home) * 1.7 + (f ? 16 : -16), a), die = seir ? 1.4 + RND[n + 980] * 2 : 4 + RND[n + 980] * 3.4, q = ramp(s, die, die + 0.6), e = f ? -1 : 1, jab = Math.sin(now * 6 + n) * 3 * (1 - q); if (q > 0.6) gone(x1, y, 4.2, FOES[f], 0.75); else one(x1 + jab * a, y, FOES[f], 5, 1 - q, now); if (n % 4 === 0) spear(x1 + 4 * e, y + 4, 30, 1, seir ? (RND[n] - 0.5) * lerp(0.6, 3, q) : e * lerp(0.7, 1.5, q)); if (n % 17 === 0) pavis(x1 - 9 * e, y + 10, 20, 0, 0.6 * q); } // 先是中间那一族灭了，再是左右两边对打，一点一点都灭
    },
    lookout({ now, s }) {
      day(0.7); land(116); green(118, '#54443a'); for (let n = 0; n < 96; n++) { const x = 130 + RND[n + 700] * 330, y = 136 + RND[n + 840] * 126, z = 0.6 + (y - 136) / 260, q = ramp(s, 0.6 + (x - 130) / 120, 1.6 + (x - 130) / 120); fade(0.25 + 0.75 * q, () => { gone(x, y, 4.4 * z, FOES[n % 3], 0.8); if (n % 5 === 0) at(x, y, 1.4 + (RND[n] - 0.5) * 0.7, () => spear(0, 12, 32 * z, 1)); if (n % 9 === 0) pavis(x + 9, y + 8, 22 * z, 0, 0.7); }); } S.hill(6, 158, 140, 292, '#3a4450'); tower(24, 178, 52, 78); for (let n = 0; n < 3; n++) one(10 + n * 14, 92, LAMP, 5.6, 1, now); jeho(66, 168, 12.5, now); mob(pts(16, 26, 214, 60, 22, 8), now, { r: 5 }); // 从瞭望台上望过去，没有一点亮着的
    },
    threedays({ now, s }) {
      const cyc = s < 7.6 ? (s / 7.6) * 3 : 2.5, u = cyc % 1; day(s < 7.6 ? 0.25 + 0.6 * Math.sin(u * 3.14) : 0.85); wild(146); S.sun(lerp(30, 370, u), 122 - Math.sin(u * 3.14) * 78, 12, now, 1); const c = ramp(s, 0, 7.4); for (let n = 0; n < 34; n++) { const q = ramp(c, n / 40, n / 40 + 0.14), x0 = 230 + RND[n + 300] * 220, y0 = 190 + RND[n + 350] * 76, r = Math.floor(n / 9), x1 = -20 + (n % 9) * 22 + r * 13 + RND[n + 410] * 14, y1 = 270 - r * 17 - RND[n + 450] * 6; piece(loot[n % 5][0], lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(q * 3.14) * 16, 0.72); if (q > 0 && q < 1) one(lerp(x0, x1, q) + 14, lerp(y0, y1, q) - 8, LAMP, 6, 1, now); } jeho(222, 250, 12, now); for (let n = 0; n < 9; n++) one(252 + n * 17, 226 + (n % 3) * 16, LAMP, 5.4, 1, now); // 太阳过了三回
    },
    beracah({ now, s }) {
      day(0.8); land(150); S.hill(10, 60, 230, 240, '#3a6a54'); S.hill(390, 54, 230, 240, '#3f6e58'); green(236, '#2f5a48'); const k = ramp(s, 0.6, 4); above(200, 0.6 + 0.4 * k, now); for (let n = 0; n < 70; n++) { const x = 40 + RND[n + 210] * 320, y = 196 + RND[n + 290] * 74 + Math.abs(x - 200) * -0.1; one(x, y - Math.abs(Math.sin(now * 3 + n * 1.7)) * 5 * k, n % 4 ? LAMP : '255,236,190', 5.2, 1, now); } harp(126, 262, 0.62, now, 1); lyre(278, 262, 0.6, now, 1); jeho(200, 212, 13.5, now); motes(200, 210, 50, 230, -2.8, -0.34, now, k, { n: 80, c: '236,244,255', k: 1.6 }); motes(200, 210, 50, 230, -2.8, -0.34, now + 4, k, { n: 50, k: 1.6 }); S.olive(58, 176, 0.9, now); S.olive(344, 172, 0.9, now);
    },
    homeward({ now, s }) {
      day(0.6); land(150); S.solTemple(318, 206, 1.1, now, 1); const t = ramp(s, 0, 7), P = (q) => [lerp(-60, 292, q), 244 - Math.sin(q * 2.4) * 8]; road(P, 44, 38, 0.7); for (let n = 26; n > 0; n--) { const q = t * 0.88 - 0.02 - n * 0.024; if (q <= 0) continue; const [x, y] = P(q), v = y + (RND[n + 20] - 0.5) * 26 - Math.abs(Math.sin(now * 3.4 + n)) * 4; one(x, v, n % 3 ? LAMP : LEVI, 5.8, 1, now); if (n === 6 || n === 18) harp(x, v + 26, 0.52, now, 1); if (n === 12) lyre(x, v + 25, 0.52, now, 1); if (n === 3 || n === 15) { at(x, v - 7, 0, () => trumpet(0, 0, 0.6, -1, 1)); blast(x + 20, v - 38, now, 1, -1, 60); } } const [x, y] = P(t * 0.9); jeho(x, y - 6, 13.5, now); motes(150, 216, 30, 200, -2.6, -0.5, now, t, { n: 50, c: '255,240,200', k: 1.4 });
    },
    quiet({ now, s }) {
      sky(1); land(124); const k = ramp(s, 0.4, 4.6); for (let n = 0; n < 60; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (150 + RND[n + 30] * 160 + 90 * k), y = 142 + RND[n + 120] * 60; one(x, y, FOES[n % 3], 4, 1 - 0.75 * k, now); if (n % 6 === 0) at(x + 3, y + 3, 1.4 * k, () => spear(0, 0, 22, 1)); } haze(200, 210, 210, 90, 0.7 * k); green(214, '#26443f'); jeru(200, 212, 0.86, now, { lit: 1 }); above(200, 0.6 * k, now); jeho(200, 240, 12, now); for (const [x, y] of [[90, 246], [128, 262], [276, 262], [312, 248]]) S.sheep(x, y, 0.6, 0, 0.7); for (const x of [34, 366]) { S.house(x, 256, 0.5, now, { lit: 1 }); }
    },
    high({ now, s }) {
      sky(0.8); land(176); jeru(94, 196, 0.62, now, { lit: 1 }); above(94, 0.5, now); jeho(94, 222, 13, now); S.hill(320, 112, 170, 236, '#2c3352'); rough(292, 118, 1); S.stoneAltar(336, 118, 0.66, now, { fire: 1, smoke: 0.5 }); smoke(336, 96, 70, now, 0.8, 1); road((q) => [lerp(140, 300, q), lerp(258, 160, q)], 26, 12, 0.6); for (let n = 0; n < 16; n++) { const go = n % 2, q = go ? ramp(s, 0.4 + n * 0.16, 4.4 + n * 0.18) : 0, x0 = 60 + RND[n + 5] * 130, y0 = 244 + RND[n + 45] * 24, back = n % 4 === 3 ? ramp(s, 5, 7.4) * 0.6 : 0, u = q * (1 - back); one(lerp(x0, 290 + (n % 5) * 11, u), lerp(y0, 142 + (n % 3) * 8, u), LAMP, 5.2, 1, now); } // 有人往山上去，有人走到半路又回头
    },
    ships({ now, s }) {
      day(0.6); land(120); deadSea(124, 82, now); g.fillStyle = '#5a4836'; g.fillRect(L, 206, R - L, 400); seg(L, 206, R, 206, '236,206,160', 0.9, 1.3); const b = ramp(s, 0.4, 5), l = ramp(s, 5, 7); ship(112, 214, 0.86, now, { built: b, sail: l, bob: 0 }); ship(318, 208, 0.6, now, { built: ramp(s, 1, 5.6), sail: l, bob: 0 }); jeho(176, 244, 12.5, now); king(216, 244, 12.5, now, AHAZIAH); for (let n = 0; n < 10; n++) { const x = [44, 76, 146, 250, 320, 352, 30, 366, 100, 300][n], y = 236 + (n % 3) * 13; one(x, y - Math.abs(Math.sin(now * 5 + n)) * 2, n % 2 ? LAMP : '222,206,250', 5.4, 1, now); if (n % 3 === 0) S.beam(x + 6, y + 10, 30, 0.1); } S.palm(372, 206, 46, 1);
    },
    wrecked({ now, s }) {
      const k = ramp(s, 1.6, 5.6); sky(0.7); veil(0.12); land(112); deadSea(116, 114, now); for (let n = 0; n < 4; n++) S.cloud(20 + n * 120, 42 + (n % 2) * 14, 70, 24, now, 0, ramp(s, 0.4, 2.4), 24, n * 7); for (let n = 0; n < 5; n++) { const P = []; for (let x = L; x <= R; x += 14) P.push([x, 146 + n * 19 + Math.sin(x * 0.05 + now * 2 + n) * lerp(2, 7, k)]); path(P); ink(LAMP, 0.55, 1.3); } ship(110, 186, 0.86, now, { sail: 1 - k, broke: k }); ship(286, 180, 0.8, now, { sail: 1 - k, broke: ramp(s, 2.4, 6.2) }); for (let n = 0; n < 9; n++) fade(ramp(s, 3 + n * 0.3, 4 + n * 0.3), () => S.beam(40 + n * 40, 206 + (n % 3) * 8 + Math.sin(now * 1.4 + n) * 2, 26, (RND[n] - 0.5) * 0.9)); g.fillStyle = '#4a3c34'; g.fillRect(L, 232, R - L, 400); seg(L, 232, R, 232, '236,206,160', 0.9, 1.3); who(96, 252, 11.5, now, ELIEZER); words(108, 246, 196, 246, ELIEZER, now, ramp(s, 0.2, 1.2), 14, 14); jeho(212, 252, 12.5, now, 1 - 0.25 * k); king(262, 254, 11.5, now, AHAZIAH, 1 - 0.25 * k);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
