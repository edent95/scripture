// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《启示录》第 2 章的画面：口授给以弗所、士每拿、别迦摩、推雅推喇四座城的信。光色与零件照第 1 章。
// 每封信先看见那座城自己的样子，再看信里说的事。自称使徒的、自称女先知的 = 外面一层好看的光，里面是暗的；撒旦、魔鬼 = 贴着地的红黑影子。
// 零件 letters(K) 给第 3 章用：wreath 叶子编的冠、folded 叠好的衣、outgo 灭了的光、street 城和城前的地、crew 一群人。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { STONE, WOOD } from './luke-1.js';
import { eden } from './genesis-2.js';
import { BLOOD, BRIGHT, EVIL, FIRE, LEAF, NATIONS, RND, STANDS, WARM, revProps } from './revelation-1.js';

export function letters(K) {
  const { g, ell, fill, hills, ink, light, ring, seg, sky } = K, V = revProps(K), { box, fade, ground, haze, poly, shape, town } = V;
  /** 赛跑得胜的人戴的叶子冠：一圈细枝，两排叶子，顶上不合拢 */
  const wreath = (x, y, r, a = 1, c = ['#c89a4c', '#e8c070']) => fade(a, () => { haze(x, y, r * 2.6, r * 2.2, 0.8); g.beginPath(); g.ellipse(x, y, r, r * 0.86, 0, -Math.PI / 2 + 0.3, Math.PI * 1.5 - 0.3); ink('150,104,48', 1, r * 0.09); for (let n = 0; n < 13; n++) for (const e of [-1, 1]) for (const o of [-1, 1]) { const t = Math.PI / 2 + e * (0.12 + n * 0.215), X = x + Math.cos(t) * r, Y = y + Math.sin(t) * r * 0.86, d = t + e * (Math.PI / 2 - o * 0.6), l = r * 0.36, px = Math.cos(d), py = Math.sin(d); poly([[X, Y], [X + px * l * 0.5 - py * l * 0.24, Y + py * l * 0.5 + px * l * 0.24, X + px * l, Y + py * l], [X + px * l * 0.5 + py * l * 0.24, Y + py * l * 0.5 - px * l * 0.24, X, Y]], c[o > 0 ? 1 : 0], '255,240,200', 1, 0.8); } });
  /** 叠好的一摞衣：底边中间在 (x, y)，w 半宽，n 层 */
  const folded = (x, y, w, n = 3, c = '#eef2fc', a = 1, line = '128,142,190') => fade(a, () => { for (let m = 0; m < n; m++) { const Y = y - m * w * 0.24, d = ((m * 7) % 3 - 1) * 1.6; poly([[x - w + d, Y], [x - w - 3 + d, Y - w * 0.12, x - w + d, Y - w * 0.24], [x + w - 4 + d, Y - w * 0.26], [x + w + 3 + d, Y - w * 0.13, x + w - 2 + d, Y]], c, line, 1, 1.1); shape([[x - w * 0.7 + d, Y - w * 0.1], [x + d, Y - w * 0.16, x + w * 0.74 + d, Y - w * 0.1]]); ink(line, 0.6, 0.8); } });
  const outgo = (x, y, r, a = 1) => { ell(x, y, r, r); fill(`rgba(26,30,54,${0.9 * a})`); ring(x, y, r, '140,150,190', a, 1.4); };
  const street = (n, now, o = {}) => { sky(0.9); hills(150, L, R, 0.7); town(n, 200, 188, 1.9, now, o); ground(188, '#1c2242'); };
  /** 一群人：固定的位置，(x, y) 中间，w、h 半宽半高 */
  const crew = (x, y, w, h, n, now, { r = 4, c = LAMP, a = 1, seed = 0 } = {}) => { for (let m = 0; m < n; m++) { const u = (m * 0.618 + seed * 0.13) % 1, v = (m * 0.755 + 0.3) % 1; light(x + (u * 2 - 1) * w, y + (v * 2 - 1) * h, r, c, a * (0.86 + 0.14 * Math.sin(now * 1.7 + m * 2))); } };
  return { ...V, crew, folded, outgo, street, wreath };
}

export const BEATS = [
  { at: '在七个金灯台中间行走的', set: 'walk', dur: 7.5, p: {} },
  { at: '你的劳苦和你的忍耐', set: 'eph', dur: 7, p: {} },
  { at: '看出他们是假的', set: 'test', dur: 7, p: {} },
  { at: '你把你起初的爱丢下了', set: 'love', dur: 7.5, p: {} },
  { at: '把你的灯台从原处挪走', set: 'move', dur: 7, p: {} },
  { at: '生命树上的果子', set: 'tree', dur: 7, p: {} },
  { at: '其实你是富足的', set: 'poor', dur: 7, p: {} },
  { at: '扔进监牢', set: 'jail', dur: 8, p: {} },
  { at: '生命的冠冕', set: 'crown', dur: 7, p: {} },
  { at: '第二次死的伤害', set: 'second', dur: 7, p: {} },
  { at: '撒旦的宝座所在的地方', set: 'perg', dur: 7, p: {} },
  { at: '安提帕是我的见证人', set: 'anti', dur: 7, p: {} },
  { at: '放下绊脚的东西', set: 'stumble', dur: 7, p: {} },
  { at: '用我口里的剑', set: 'war', dur: 6.5, p: {} },
  { at: '又赐他一块白石子', set: 'manna', dur: 7.5, p: {} },
  { at: '后来做的事比起初的更多', set: 'thya', dur: 7, p: {} },
  { at: '她自称是女先知', set: 'jez', dur: 7.5, p: {} },
  { at: '我要把她扔在床上', set: 'bed', dur: 7, p: {} },
  { at: '察看人肺腑和心的', set: 'search', dur: 7, p: {} },
  { at: '不把别的担子加在你们身上', set: 'burden', dur: 7, p: {} },
  { at: '像打碎陶器一样', set: 'rod', dur: 6.5, p: {} },
  { at: '还要把晨星赐给他', set: 'star', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, ell, fill, hills, ink, jar, light, path, ring, seg, sky, wind } = K, V = letters(K), E = eden(K);
  const { blk, box, cloud, crew, dark, fade, flame, folded, glyph, ground, haze, hut, lamp, mat, outgo, poly, prints, seven, shade, shape, stand, star, street, sword, theOne, town, words, wreath } = V;
  const floor = () => { sky(0.55); ground(168, '#1d2140'); haze(200, 210, 330, 70, 0.55); };
  /** 地面石板路 */
  const paved = (y, c = '#2a2c48') => { g.fillStyle = c; g.fillRect(L, y, R - L, 600); for (let r = 0; r < 7; r++) { const Y = y + r * (9 + r * 3); seg(L, Y, R, Y, STONE, r ? 0.2 : 0.8, r ? 0.8 : 1.3); for (let n = 0; n < 34; n++) { const x = L + n * 38 + (r % 2) * 19 + RND[n + r * 9][0] * 9; seg(x, Y, x - 5, Y + 9 + r * 3, STONE, 0.18, 0.8); } } };
  /** 粗石墙 */
  const wall = (y1, c = '#232a48') => { g.fillStyle = c; g.fillRect(L, -400, R - L, 400 + y1); for (let r = 0; r < 16; r++) for (let n = 0; n < 24; n++) { const [u, v] = RND[(r * 23 + n) % 320], x = L + n * 54 + (r % 2) * 26, y = y1 - 20 - r * 20; poly([[x + 2 + u * 4, y + 2], [x + 48 + v * 4, y + 1], [x + 50, y + 17], [x + 4, y + 18]], null, STONE, 0.17, 0.9); } };

  return {
    walk({ s, now }) {
      // 光在灯台中间慢慢走过去，走到谁旁边谁就更亮
      floor(); const t = ramp(s, 0.2, 7.2), P = (q) => [lerp(20, 330, q), 128 + Math.sin(q * 9) * 14]; const [X, Y] = P(t); STANDS.forEach(([x, y, z], n) => { if (n > 3) return; stand(x, y, 74 * z, now, 1); }); for (let n = 0; n < 18; n++) { const q = n / 18; if (q > t) break; const [x, y] = P(q); ell(x, 214 + (n % 2) * 7 + Math.sin(q * 9) * 5, 5, 2.2); fill(`rgba(${BRIGHT},${0.35 + 0.6 * q / Math.max(t, 0.1)})`); } theOne(X, Y, 0.66, now, 1); STANDS.forEach(([x, y, z], n) => { if (n > 3) stand(x, y, 74 * z, now, 1); }); STANDS.forEach(([x, y, z]) => haze(x, y - 78 * z, 60, 60, 1.3 * cl(1 - Math.abs(x - X) / 60)));
    },
    eph({ s, now }) {
      // 以弗所：夜里刮着大风，一群人围着灯台不让火灭
      street(0, now, { lit: 0.8 }); const w = 0.9, k = ramp(s, 0.3, 4); for (let n = 0; n < 26; n++) { const [u, v] = RND[n + 30], t = (now * (0.3 + v * 0.2) + u) % 1, x = lerp(-380, 760, t), y = 60 + ((n * 37) % 180), S = []; for (let q = 0; q <= 1; q += 0.1) S.push([x + q * 70, y + Math.sin(q * 5 + n) * 5]); path(S); ink(PALE, w * 0.55 * Math.sin(Math.PI * t), 1.3); }
      g.save(); g.translate(200, 262); g.transform(1, 0, 0.02 * Math.sin(now * 3), 1, 0, 0); stand(0, 0, 92, now, 0.45 + 0.4 * k + 0.12 * Math.sin(now * 5)); g.restore(); [[-1, 0], [-0.8, 0.6], [-0.3, 1], [0.35, 1], [0.8, 0.6], [1, 0], [0.7, -0.5], [-0.7, -0.5], [0, 1.25]].forEach(([a, b], n) => light(200 + a * lerp(230, 46, k), 240 + b * 20, 6, LAMP, 1));
    },
    test({ s, now }) {
      // 三个自称使徒的走到灯下，外面那层金一照就掉了
      sky(0.6); paved(170); haze(270, 150, 170, 130, 0.9); stand(290, 250, 130, now, 1); crew(352, 224, 30, 26, 8, now, { r: 5 }); [[118, 232], [160, 204], [196, 246]].forEach(([x1, y], n) => { const k = ramp(s, 0.1 + n * 0.3, 2.4 + n * 0.3), f = ramp(s, 2.4 + n * 0.5, 4.6 + n * 0.5), x = lerp(x1 - 170, x1, k); haze(x, y, 50, 46, 0.8 * (1 - f)); ell(x, y, 9, 9); fill('#4a3b4c'); ink('150,120,140', 1, 1.4); for (let m = 0; m < 9; m++) { const a = (m / 9) * TAU, d = f * (14 + (m % 3) * 8), X = x + Math.cos(a) * (6 + d * 0.5), Y = y + Math.sin(a) * 6 + f * f * (18 + (m % 4) * 5); poly([[X - 5, Y], [X, Y - 5], [X + 5, Y + 1], [X + 1, Y + 5]], `rgba(255,206,110,${1 - f * 0.35})`, '255,240,196', 1 - f * 0.4, 0.8); } });
    },
    love({ s, now }) {
      // 人往前走，一团暖火落在路后头，越来越远；走远了的自己也淡下去
      const k = ramp(s, 1.2, 7); sky(0.8); hills(150, L, R, 0.7); ground(158, '#1e2140'); poly([[-430, 268], [-100, 236, 120, 222], [280, 206, 420, 166], [600, 150, 830, 150], [830, 166], [600, 172, 430, 186], [300, 232, 130, 252], [-90, 270, -430, 300]], '#343452', STONE, 0.6, 1.1); const X = 92, Y = 238; haze(X, Y - 8, 90, 70, 1.6, '255,170,110'); for (let n = 0; n < 5; n++) flame(X - 14 + n * 7, Y + 4, 6, 24 + (n % 2) * 10, now, 1, n); prints((q) => [lerp(110, 330, q), lerp(236, 186, q ** 1.3)], k, LAMP, 1.2); for (let n = 0; n < 8; n++) { const u = (n * 0.618) % 1, x = lerp(102, 336, k) + (u - 0.5) * lerp(64, 40, k) + 14, y = lerp(234, 184, k ** 1.3) + ((n * 0.4) % 1 - 0.5) * 24; light(x, y, lerp(6, 4, k), LAMP, lerp(1, 0.62, k)); light(x, y, 3, '255,190,120', 1 - k); }
    },
    move({ s, now }) {
      // 七个灯台，头一个从原处拿走，地上只剩一圈印子
      floor(); const k = ramp(s, 1.4, 5.4); STANDS.forEach(([x, y, z], n) => { if (n !== 2) stand(x, y, 74 * z, now, 1); }); theOne(200, 92, 0.6, now, 1); const x = 134, y = 214; for (const e of [-1, 0, 1]) { ell(x + e * 26, y + (e ? 0 : 5), 6, 2.6); fill('#0c1024'); ink('120,126,160', 0.9 * ramp(s, 2, 3.4), 1.1); } ell(x, y - 2, 40, 9); ink('150,150,186', 0.8 * ramp(s, 2, 3.4), 1.3); stand(lerp(x, 206, k), lerp(y, 246, k) - Math.sin(Math.PI * k) * 46, 112, now, 1 - k * 0.85); if (k > 0.6) for (let n = 0; n < 4; n++) { const t = (now * 0.2 + n / 4) % 1; ell(206 + Math.sin(t * 6) * 5, 130 - t * 34, 2 + t * 5, 2 + t * 4); fill(`rgba(170,174,200,${0.4 * (k - 0.6) * 2.4 * Math.sin(Math.PI * t)})`); }
    },
    tree({ s, now }) { sky(1); E.garden(170, 110, 1, now, (x) => Math.abs(x - 200) < 92, 0.8); haze(200, 120, 240, 180, 0.9); E.tree('life', 200, 246, 214, now, { grow: 1, fruit: 1 }); const k = ramp(s, 1.6, 4.6); crew(200, 262, 90, 8, 7, now, { r: 5 }); for (let n = 0; n < 5; n++) { const x = 128 + n * 36, y = lerp(120 + (n % 2) * 16, 246, ease(cl(k * 1.5 - n * 0.12))); haze(x, y, 24, 24, 1, '255,190,110'); ell(x, y, 5.6, 6); fill('#f0a050'); ink('255,240,200', 1, 1.2); } },
    poor({ s, now }) {
      // 空空的屋子：空碗、倒着的罐子；可是每个人里面是金的
      hut(now, { FY: 186 }); mat(110, 232, 60); jar(330, 214, 44); shape([[52, 196], [58, 210, 74, 210], [90, 210, 96, 196]]); g.closePath(); fill('#7a5634'); ink('236,196,140', 1, 1.3); ell(74, 196, 22, 5); fill('#2a1c14'); ink('236,196,140', 1, 1.1); g.save(); g.translate(300, 238); g.rotate(1.5); jar(0, 0, 36); g.restore(); const k = ramp(s, 1.6, 5); [[150, 216], [184, 238], [206, 208], [236, 230], [172, 196], [262, 206]].forEach(([x, y], n) => { const q = cl(k * 2 - n * 0.18); light(x, y, 8, LAMP, 1); haze(x, y, 66 * q, 58 * q, 1.2 * q); light(x, y, 5.4 * q, GOLD, q); }); for (let n = 0; n < 40; n++) { const [u, v, w] = RND[n + 80], t = (now * 0.12 + w) % 1; ell(130 + u * 150, lerp(220, 130, t), 1.8, 1.8); fill(`rgba(${WARM},${k * Math.sin(Math.PI * t)})`); }
    },
    jail({ s, now }) {
      // 石头牢房，墙上一道一道刻下日子，刻到第十道
      wall(214, '#1d2340'); paved(214, '#20223a'); haze(320, 100, 60, 60, 0.7, LAMP); box(290, 70, 60, 48, '#0c1530', STONE, 1, 2); for (let n = 1; n < 5; n++) seg(290 + n * 12, 70, 290 + n * 12, 118, '150,140,150', 1, 3.4); seg(290, 94, 350, 94, '150,140,150', 1, 3); star(322, 84, 2.4, now); const k = cl((s - 0.6) / 6) * 10; for (let n = 0; n < 10; n++) { const q = cl(k - n); if (q > 0) { const x = 74 + n * 18, y = 96 + (n % 3) * 3; seg(x, y, x + 2 + (n % 2) * 2, y + 34 * q, '232,220,196', 1, 3); } } for (let n = 0; n < 3; n++) { const x = 110 + n * 70, y = 236 + (n % 2) * 8; light(x, y, 7, LAMP, 1); } for (const x of [70, 160, 250]) { for (let m = 0; m < 5; m++) { ell(x + 12 + m * 8, 222 + m * 4, 5, 3, 0.5); ink('150,140,150', 1, 1.8); } } 
    },
    crown({ s, now }) {
      // 牢门开着；叶子编的冠从光里送下来，放在前面
      const k = ramp(s, 0.6, 4); wall(214, '#1d2340'); paved(214, '#20223a'); box(236, 66, 96, 148, '#060a16', STONE, 1, 2.2); const q = g.createLinearGradient(0, 66, 0, 214); q.addColorStop(0, `rgba(255,226,158,${0.5 + 0.4 * k})`); q.addColorStop(1, `rgba(255,246,214,${0.6 + 0.4 * k})`); box(236, 66, 96, 148, q); for (let n = 0; n < 5; n++) seg(340 + n * 9, 60 + n * 2, 340 + n * 9, 222 + n * 3, '150,140,150', 1, 3.4); for (const v of [80, 150, 212]) seg(334, v, 382, v + 6, '150,140,150', 1, 3.4); haze(284, 150, 150, 130, 1.1 * k); poly([[236, 214], [332, 214], [300, 330], [40, 330]], `rgba(255,232,176,${0.2 * k})`); wreath(lerp(284, 176, k), lerp(130, 196, k), 34); light(92, 226, 9, LAMP, 1); light(92, 226, 5 * k, GOLD, k);
    },
    second({ s, now }) {
      // 一片黑影漫过来，到他们脚前就停住，过不去
      const k = ramp(s, 0.2, 4.6); sky(0.5); ground(160, '#171a32'); const X = lerp(-200, 132, k), P = [[L, -300]]; for (let n = 0; n <= 30; n++) { const y = -60 + n * 13; P.push([X + Math.sin(n * 0.7 + now * 0.9) * 12 + Math.sin(n * 1.9 - now * 1.3) * 6 + (y - 150) * 0.12, y]); } P.push([L, 400]); for (const [d, a] of [[16, 0.3], [6, 0.55], [-6, 0.97]]) { path(P.map(([x, y], n) => [n && n < P.length - 1 ? x + d : x, y])); g.closePath(); fill(`rgba(6,4,12,${a})`); } path(P.slice(1, -1)); ink('170,60,70', 0.8, 1.6); for (let n = 0; n < 18; n++) { const [u, v, w] = RND[n + 60], t = (now * 0.12 + w) % 1; ell(X - 20 - u * 150, lerp(280, 60, t) + v * 10, 1.5, 1.5); fill(`rgba(${EVIL},${Math.sin(Math.PI * t)})`); } haze(270, 190, 190, 130, 1); for (let n = 0; n < 26; n++) { const y = 84 + n * 7.4, x = 160 + Math.sin(n * 1.7) * 5; ell(x, y, 2, 2); fill(`rgba(${WARM},${cl(0.35 + 0.6 * k * (0.6 + 0.4 * Math.sin(now * 2 + n)))})`); } crew(276, 212, 78, 38, 12, now, { r: 6.4 });
    },
    perg({ s, now }) { street(2, now, { lit: 0.7 }); const k = ramp(s, 0.4, 4); shade(196, 66, 120, 60, now, 0.85 * k); for (let n = 0; n < 26; n++) { const [u, v, w] = RND[n + 90], t = (now * 0.13 + w) % 1; ell(196 + (u - 0.5) * 130 + Math.sin(t * 5 + n) * 8, lerp(150, 10, t), 1.8, 1.8); fill(`rgba(${EVIL},${k * Math.sin(Math.PI * t)})`); } crew(200, 246, 90, 20, 10, now, { r: 5 }); haze(200, 246, 130, 40, 0.8); },
    anti({ s, now }) {
      // 一个忠信的倒在坛前，光灭了；旁边的人没有散，手里的火没有放下
      const k = ramp(s, 1.4, 3.6); wall(150, '#1c2140'); paved(150, '#242642'); shade(300, 156, 90, 80, now, 1); poly([[250, 206], [256, 130], [348, 130], [354, 206]], '#39425f', STONE, 1, 1.6); box(244, 122, 116, 10, '#4a5170', STONE, 1, 1.4); for (let n = 0; n < 4; n++) flame(276 + n * 17, 122, 8, 32 + (n % 2) * 8, now, 0.9, n); const x = 206, y = 236; outgo(x, y, 9, k); haze(x, y, 80, 60, 1.2 * (1 - k)); light(x, y, 9, WARM, 1 - k); [[84, 214], [108, 246], [144, 222], [58, 250], [132, 262]].forEach(([a, b], n) => { light(a, b, 6.4, LAMP, 1); flame(a + 15, b + 4, 3.4, 16, now, 1, n); haze(a + 15, b - 4, 26, 24, 0.9, FIRE); }); if (k > 0.5) for (let n = 0; n < 14; n++) { const t = (now * 0.14 + n / 14) % 1; ell(x + Math.sin(t * 5 + n) * 8, y - t * 130, 1.8, 1.8); fill(`rgba(${WARM},${(k - 0.5) * 2 * Math.sin(Math.PI * t)})`); }
    },
    stumble({ s, now }) {
      g.save(); g.translate(-94, -96); g.scale(1.42, 1.42);
      // 路上放一块石头，旁边一桌供过偶像的肉；走过去的人绊倒、散开
      sky(0.8); hills(140, L, R, 0.7); ground(150, '#1e2140'); poly([[-430, 226], [-100, 214, 200, 214], [500, 214, 830, 208], [830, 256], [500, 262, 200, 262], [-100, 262, -430, 274]], '#363653', STONE, 0.7, 1.2); poly([[302, 202], [304, 186], [350, 186], [352, 202]], '#4a5170', STONE, 1, 1.4); { g.save(); g.translate(327, 186); g.scale(-0.62, 0.62); poly([[-34, 0], [-32, -34], [-38, -46], [-20, -54], [8, -52], [20, -62], [22, -76], [28, -66], [38, -66], [46, -76], [46, -60], [56, -48], [48, -42], [38, -44], [30, -30], [30, 0], [20, 0], [18, -24], [-16, -24], [-20, 0]], '#8a6a3a', '255,226,160', 1, 2); g.restore(); } box(238, 184, 56, 6, '#5a4430', WOOD, 1, 1.4); for (const x of [246, 286]) seg(x, 190, x, 208, WOOD, 1, 3); for (const [x, y] of [[252, 180], [266, 177], [280, 180]]) { poly([[x - 9, y + 4], [x - 8, y - 5, x, y - 6], [x + 9, y - 5, x + 9, y + 4]], '#8a4a38', '240,170,130', 1, 1.1); } for (let n = 0; n < 5; n++) { const t = (now * 0.2 + n / 5) % 1; ell(266 + Math.sin(t * 6 + n) * 6, 168 - t * 46, 3 + t * 6, 2 + t * 5); fill(`rgba(190,180,206,${0.4 * Math.sin(Math.PI * t)})`); }
      const rx = 196; poly([[rx - 28, 254], [rx - 24, 240], [rx - 12, 232], [rx + 4, 234], [rx + 16, 226], [rx + 26, 240], [rx + 30, 253], [rx + 8, 258]], '#6a7290', STONE, 1, 1.8); for (const S of [[[rx - 12, 232], [rx - 6, 246], [rx - 10, 256]], [[rx + 16, 226], [rx + 10, 242], [rx + 16, 256]], [[rx - 6, 246], [rx + 10, 242]]]) { path(S); ink(STONE, 0.7, 1.1); } for (let n = 0; n < 6; n++) { const t0 = n * 0.6, q = cl((s - t0) / 2.6), h = cl((s - t0 - 2.6) / 1.1), x = lerp(-90 - n * 6, rx - 32, q) + (h > 0 ? h * (54 + n * 9) : 0), y = 228 + (n % 3) * 9 - Math.sin(Math.PI * h) * 30 + h * (4 + (n % 2) * 14); light(x, y, 6, LAMP, 1 - h); if (h > 0) { ell(x, y, 6 * h, 6 * h); fill('#5a4a66'); ink('214,150,160', h, 1.3); } } g.restore();
    },
    war({ s, now }) { const k = ramp(s, 0.4, 4); floor(); shade(352, 262, 90, 100, now, 1 - k * 0.8); theOne(92, 100, 0.95, now, 1); sword(lerp(70, 176, k), lerp(150, 206, k), 150, ramp(s, 0.2, 1.4), 0.08); for (let n = 0; n < 22; n++) { const [u, v, w] = RND[n + 60], t = (now * 0.5 + w) % 1; ell(lerp(310, 400, t), 214 + (u - 0.5) * 70 * t, 1.9, 1.9); fill(`rgba(${n % 2 ? LAMP : BLOOD},${k * Math.sin(Math.PI * t)})`); } crew(60, 240, 46, 16, 6, now, { r: 5 }); },
    manna({ s, now }) {
      // 左边一只罐子，里头是藏着的吗哪；右边一块白石子，上面的字只有拿着的人看得见
      hut(now, { FY: 196 }); const k = ramp(s, 0.4, 3), j = ramp(s, 3, 5.6); poly([[-430, 330], [-430, 224], [830, 224], [830, 330]], '#463630', WOOD, 1, 1.6); haze(108, 170, 100, 90, 1.1 * k); poly([[72, 226], [56, 200, 62, 172], [66, 152, 84, 146], [84, 136], [132, 136], [132, 146], [150, 152, 154, 172], [160, 200, 144, 226]], '#8a6234', '255,226,160', 1, 1.8); for (const v of [168, 176]) seg(62, v, 154, v, '255,226,160', 0.6, 1); ell(108, 136, 24, 6); fill('#2a1c14'); ink('255,226,160', 1, 1.4); for (let n = 0; n < 34; n++) { const [u, v] = RND[n + 20], q = cl(k * 1.6 - v * 0.6); ell(108 + (u - 0.5) * 42, 134 - q * (6 + (1 - Math.abs(u - 0.5) * 2) * 16) * v, 4.4, 3); fill(`rgba(250,250,255,${q})`); ink('190,200,230', q, 0.7); } for (let n = 0; n < 16; n++) { const [u, v] = RND[n + 60]; ell(60 + u * 110, 232 + v * 14, 4, 2.6); fill(`rgba(250,250,255,${k})`); }
      haze(284, 200, 110, 90, 1.2 * j, '236,242,255'); poly([[246, 228], [242, 210, 258, 204], [276, 194, 300, 198], [322, 200, 328, 214], [332, 228, 316, 234], [288, 242, 262, 238], [248, 236, 246, 228]], '#dfe4f0', '150,164,206', ramp(s, 1.6, 3), 1.8); shape([[256, 212], [276, 202, 304, 205]]); ink('255,255,255', 1, 2.4); poly([[262, 238], [288, 242, 316, 234], [328, 230, 330, 220], [310, 234, 280, 234], [256, 234, 246, 226], [248, 236, 262, 238]], 'rgba(120,134,178,0.6)'); const on = ramp(s, 4, 6); [0, 3, 6, 7].forEach((q, n) => glyph(266 + n * 13, 219 - n * 0.8, 5.5, q, '170,116,40', on, 1.6)); light(364, 214, 8, LAMP, 1); light(364, 214, 4.6 * on, GOLD, on);
    },
    thya({ s, now }) { const k = ramp(s, 0.4, 6); street(3, now, { lit: 1 }); for (let n = 0; n < 22; n++) { const q = cl(k * 22 - n + 3), [u, v] = RND[n + 170], x = 24 + ((n * 0.618) % 1) * 350, y = 214 + v * 56; if (q > 0) { light(x, y, 5.4, LAMP, q); flame(x + 12, y + 4, 3, 14 * q, now, q, n); haze(x + 12, y - 3, 24, 22, 0.8 * q, FIRE); } } },
    jez({ s, now }) {
      // 一团好看的紫红光在另一头招引，人一个个离开灯台，往那边去
      const k = ramp(s, 0.8, 6.8); sky(0.6); paved(172, '#262845'); stand(76, 236, 116, now, 1); const X = 320, Y = 168; haze(X, Y, 130, 110, 1.2, '214,90,170'); for (let n = 0; n < 30; n++) { const [u, v, w] = RND[n + 40], t = (now * 0.2 + w) % 1; ell(X + Math.cos(u * TAU) * (14 + t * 70), Y + Math.sin(u * TAU) * (12 + t * 48), 1.8, 1.8); fill(`rgba(255,190,226,${Math.sin(Math.PI * t)})`); } light(X, Y, 12, '226,110,184', 1); shade(X + 10, 276, 90, 46, now, 0.9); poly([[270, 226], [276, 214], [364, 214], [370, 226]], '#5a4430', WOOD, 1, 1.4); for (const x of [292, 318, 344]) poly([[x - 9, 214], [x - 8, 205, x, 204], [x + 9, 205, x + 9, 214]], '#8a4a38', '240,170,130', 1, 1.1); for (let n = 0; n < 9; n++) { const q = ease(cl(k * 1.7 - n * 0.12)), stay = n > 6, x0 = 100 + RND[n + 11][0] * 66, y0 = 200 + RND[n + 11][1] * 60; if (stay) { light(x0, y0, 6, LAMP, 1); continue; } const x = lerp(x0, 258 + n * 16, q), y = lerp(y0, 238 + RND[n + 5][2] * 30, q) - Math.sin(Math.PI * q) * 12; light(x, y, 6, q > 0.7 ? '214,176,226' : LAMP, 1); } words(X, Y, 130, 214, 1, now, '255,170,214', { bend: -40, n: 12, sp: 0.24, r: 2 });
    },
    bed({ s, now }) {
      // 地上一张薄席，那团紫红的光落在席边，暗了；跟着她的也暗下去
      const k = ramp(s, 0.4, 3); hut(now, { FY: 184 }); dark(0.35 * k); mat(206, 244, 104); lamp(60, 200, now, 1 - k * 0.6, 1.2); const x = 232, y = lerp(110, 214, k); haze(x, y, 80, 66, 1.1 * (1 - k * 0.75), '214,90,170'); light(x, y, 10, '196,90,150', lerp(1, 0.35, k)); ring(x, y, 11, '226,130,184', 0.9 * k, 1.3); [[94, 250], [318, 252], [350, 220], [122, 214], [364, 262]].forEach(([a, b], n) => { const q = ramp(s, 2.6 + n * 0.5, 4 + n * 0.5); outgo(a, b, 7, q); light(a, b, 7, '214,176,226', 1 - q); }); shade(206, 288, 220, 40, now, 0.6 * k);
    },
    search({ s, now }) {
      // 一道光从左扫到右，照出每个人里面是金的还是黑的
      const k = ramp(s, 0.4, 6.2), X = lerp(-30, 420, k); sky(0.5); ground(166, '#1b1e3a'); theOne(X, 66, 0.6, now, 1); for (let n = 0; n < 30; n++) { const [u, v, w] = RND[n + 100], t = (now * 0.35 + w) % 1; ell(X + (u - 0.5) * lerp(20, 90, t), lerp(90, 250, t), 1.7, 1.7); fill(`rgba(${BRIGHT},${0.9 * Math.sin(Math.PI * t)})`); } haze(X, 214, 80, 60, 1.1); for (let n = 0; n < 13; n++) { const x = 34 + n * 28, y = 196 + ((n * 0.618) % 1) * 62, q = cl((X - x) / 30), good = n % 3 !== 1; light(x, y, 9, LAMP, 0.9 * (1 - q)); if (good) { haze(x, y, 44, 40, q); light(x, y, 9, GOLD, q); } else if (q > 0.02) { ell(x, y, 8, 8); fill(`rgba(58,24,40,${q})`); ink('190,80,84', q, 1.4); } }
    },
    burden({ s, now }) {
      // 一大捆柴放在路边，不背了；各人只护着手里那一朵火
      sky(0.9); hills(146, L, R, 0.7); ground(154, '#1e2342'); const k = ramp(s, 0.4, 3); const bx = lerp(170, 72, k), by = lerp(196, 244, k); poly([[bx - 46, by + 6], [bx - 62, by - 22, bx - 38, by - 40], [bx - 20, by - 52, bx - 8, by - 54], [bx - 16, by - 66], [bx + 2, by - 62], [bx + 16, by - 68], [bx + 10, by - 54], [bx + 30, by - 50, bx + 44, by - 34], [bx + 62, by - 14, bx + 46, by + 6], [bx, by + 12, bx - 46, by + 6]], '#7a6048', '236,206,150', 1, 1.8); for (const S of [[[bx - 9, by - 53], [bx, by - 50, bx + 11, by - 53]]]) { shape(S); ink('240,214,160', 1, 3.4); } for (const [a, b] of [[-26, -20], [-8, -30], [16, -28], [32, -14]]) { shape([[bx + a * 0.3, by - 50], [bx + a * 0.9, by - 36, bx + a, by + b + 14]]); ink('236,206,150', 0.45, 1.1); } const j = ramp(s, 2, 5); [[176, 224], [212, 252], [240, 208], [276, 238], [312, 214], [344, 246], [150, 256]].forEach(([x, y], n) => { light(x + k * 6, y, 6.4, LAMP, 1); flame(x + 20, y + 5, 4.4, 20 * (0.5 + 0.5 * j), now, 1, n); haze(x + 20, y - 4, 38 * j, 34 * j, 1.1 * j, FIRE); });
    },
    rod({ s, now }) {
      // 一根铁杖落下，一排陶罐碎开
      const k = ramp(s, 1, 1.9), b = ramp(s, 1.6, 4); hut(now, { FY: 196 }); poly([[-430, 330], [-430, 232], [830, 232], [830, 330]], '#3a2e36', WOOD, 1, 1.5); const J = [[60, 60], [128, 74], [204, 88], [284, 72], [350, 62]]; J.forEach(([x, h], n) => { const q = cl(b * 1.6 - Math.abs(n - 2) * 0.2); if (q < 0.05) { jar(x, 232, h, 1); return; } for (let m = 0; m < 9; m++) { const [u, v, w] = RND[n * 9 + m + 30], X = x + (u - 0.5) * h * lerp(0.6, 1.5, q), Y = lerp(232 - v * h * 0.8, 230 + w * 24, q * q) - Math.sin(Math.PI * q) * 18; g.save(); g.translate(X, Y); g.rotate(u * 7 + q * 3); const z = h * (0.12 + w * 0.09); poly([[-z, z * 0.5], [-z * 0.6, -z * 0.8, z * 0.3, -z], [z, z * 0.2], [z * 0.2, z * 0.8]], '#7a5038', '244,196,150', 1, 1.2); g.restore(); } }); g.save(); g.translate(lerp(40, 60, k), lerp(20, 142, k)); g.rotate(lerp(-0.5, 0.12, k)); seg(0, 0, 330, 0, '24,28,48', 1, 13); seg(0, 0, 330, 0, '142,154,190', 1, 9); seg(4, -2, 326, -2, '236,242,255', 0.9, 1.8); g.restore();
    },
    star({ s, now }) {
      // 天快亮了，最亮的一颗星升在山上头，照着守到最后的人
      const k = ramp(s, 0.2, 5.6); sky(1 - k * 0.4); K.dawn(0.5 * k); hills(180, L, R, 1); ground(188, '#20243f'); const Y = lerp(170, 74, k); haze(200, Y, 130 * k, 120 * k, 1.1, '226,236,255'); star(200, Y, 12, now, 1); town(3, 60, 206, 0.8, now, { lit: 0.5 }); crew(240, 238, 110, 22, 11, now, { r: 5.4 }); haze(240, 240, 170, 40, 0.8 * k, '226,236,255');
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
