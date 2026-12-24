// 《启示录》第 22 章的画面：生命水的河从宝座流出来，两岸生命树，不再有黑夜；不封的书卷，洗净的袍子，明亮的晨星，「来！」，恩典与所有的人同在。
// 圣城、生命树、新天新地从第 21 章 import。耶稣说话时只有光 theOne。最后一刻是全书的收尾：安静、亮、开阔。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { STONE } from './luke-1.js';
import { BRIGHT, NATIONS, RND, WARM } from './revelation-1.js';
import { OURS } from './revelation-18.js';
import { newCity } from './revelation-21.js';

export const BEATS = [
  { at: '从上帝和羔羊的宝座那里流出来', set: 'river', dur: 9, p: { flow: 1 } },
  { at: '流在城里大街的中间', set: 'river', dur: 7, p: { flow: 1, folk: 1 } },
  { at: '结十二样果子', set: 'fruit', dur: 8.5, p: {} },
  { at: '树的叶子是为了医治列国', set: 'leaf', dur: 8, p: {} },
  { at: '也要看见他的脸', set: 'face', dur: 8, p: {} },
  { at: '不再有黑夜', set: 'night', dur: 8, p: {} },
  { at: '这些话可信', set: 'words', dur: 7, p: {} },
  { at: '遵守这书上预言的话的人有福了', set: 'soon', dur: 7.5, p: {} },
  { at: '我俯伏在天使脚前', set: 'bow', dur: 7.5, p: {} },
  { at: '不要把这书上预言的话封起来', set: 'open', dur: 7.5, p: {} },
  { at: '圣洁的，让他继续圣洁', set: 'still', dur: 7.5, p: {} },
  { at: '我的赏报在我这里', set: 'reward', dur: 7.5, p: {} },
  { at: '是首先的，也是末后的', set: 'first', dur: 7.5, p: {} },
  { at: '那些洗净自己袍子的人', set: 'wash', dur: 8, p: {} },
  { at: '在城外的有那些狗', set: 'outside', dur: 7, p: {} },
  { at: '是那明亮的晨星', set: 'star', dur: 9, p: {} },
  { at: '灵（上帝的灵）和新娘都说', set: 'come', dur: 7.5, p: {} },
  { at: '可以白白地取生命的水', set: 'drink', dur: 8, p: {} },
  { at: '在这些话上加添什么', set: 'keep', dur: 7.5, p: {} },
  { at: '是的，我很快就来', set: 'yes', dur: 8, p: {} },
  { at: '与所有的人同在', set: 'grace', dur: 10, p: {} },
];
/** 镜头推近：k 0 原样，1 放大 z 倍、对准 (x, y) */
const push = (g, k, z, x, y) => { const q = lerp(1, z, k); g.translate(200 - lerp(200, x, k) * q, 145 - lerp(145, y, k) * q); g.scale(q, q); };
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { river: { flow: 0, folk: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, seg, sky } = K, T = newCity(K), { G, angel, box, bowl, city, cloud, dawn, fade, flame, glyph, god, haze, houses, jackal, john, lamb, life, meadow, poly, robe, roll, seat, shape, star, theOne, words } = T;
  const folk = (now, n, f) => { for (let i = 0; i < n; i++) { const [x, y, r = 4.4, a = 1, c = NATIONS[i % 6]] = f(i, RND[(i * 3 + 17) % 400]); if (a > 0.01) { haze(x, y, r * 3.4, r * 3, 0.5 * a, WARM); light(x, y, r, c, a); } } void now; };
  /** 水面上的亮纹：往下游走 */
  const stream = (now, x0, y0, w0, x1, y1, w1, q = 1, bend = 0) => { const N = 26, C = (t) => [lerp(x0, x1, t) + Math.sin(t * 5.2) * bend * t, lerp(y0, y1, t)], W = (t) => lerp(w0, w1, t ** 1.25), A = [], B = [], n1 = Math.max(1, Math.round(N * q)); for (let n = 0; n <= n1; n++) { const t = (n / N), [x, y] = C(t); A.push([x - W(t), y]); B.push([x + W(t), y]); } if (q <= 0.02) return; const c = g.createLinearGradient(0, y0, 0, y1); c.addColorStop(0, '#f4fcff'); c.addColorStop(0.4, '#a9dcf6'); c.addColorStop(1, '#5fb0e2'); path([...A, ...B.reverse()]); g.closePath(); fill(c); ink('255,255,255', 1, 1.8); for (let n = 0; n < 34; n++) { const [u] = RND[n + 14], t = (n / 34 + now * 0.05) % 1; if (t > q) continue; const [x, y] = C(t), w = W(t), X = x + (u - 0.5) * 1.5 * w, l = w * (0.16 + 0.12 * u); g.beginPath(); g.moveTo(X - l, y); g.quadraticCurveTo(X, y + 1 + t * 4, X + l, y); ink('255,255,255', 0.9 * Math.min(1, t * 8), 0.8 + t * 1.2); } };
  /** 城里的大街：宝座在尽头，河在当中，生命树在两岸 */
  const avenue = (now, { flow = 1, trees = 1, fruit = 1, lit = 1 } = {}) => {
    const Y = 132; dawn(1, Y); haze(200, 70, 330, 210, 1.3 * lit, BRIGHT); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { g.save(); g.translate(200 + e * (74 + n * 158), Y + 1); g.scale(e * 1.5, 1.7 + n * 0.3); houses(0, 0, 106, 26, n + (e > 0 ? 70 : 80), now, 1); g.restore(); }
    const q = g.createLinearGradient(0, Y, 0, 300); q.addColorStop(0, '#fbe8b4'); q.addColorStop(1, '#dcab54'); g.fillStyle = q; g.fillRect(L, Y, R - L, 500); seg(L, Y, R, Y, '255,252,232', 0.9, 1.3); for (let n = -9; n <= 9; n++) if (n) seg(200 + n * 24, Y, 200 + n * 96, 300, '255,250,226', 0.45, 1); for (const e of [-1, 1]) poly([[200 + e * 14, Y + 2], [200 + e * 44, Y + 2], [200 + e * 190, 320], [200 + e * 92, 320]], '#8fc48a', '244,255,220', 0.9, 1);
    haze(200, 74, 120, 96, 1.6 * lit, BRIGHT); seat(200, 78, 0.78, now); lamb(200, 128, 0.5, now, { seven: 0 }); stream(now, 200, 134, 9, 200, 316, 96, flow);
    for (const [d, y, z] of [[56, 150, 0.42], [84, 170, 0.62], [128, 200, 0.9], [262, 216, 1.05], [400, 226, 1.1]]) for (const e of [-1, 1]) life(200 + e * d, y, z * trees, now, { fruit, gold: 0.4 });
  };

  return {
    river({ now, p }) { g.save(); push(g, p.folk, 1.65, 200, 212); avenue(now, { flow: p.flow }); folk(now, 22, (n, [u, v]) => { const e = n % 2 ? 1 : -1, i = Math.floor(n / 2), t = (i + 0.5) / 11, y = 158 + t * 108; return [200 + e * (lerp(34, 122, t ** 1.1) + u * 14 + v * 6), y, 2.6 + t * 3, ease(cl(p.folk * 1.8 - t * 0.8))]; });g.restore();  },
    fruit({ s, now }) {
      // 走近一棵生命树：开花，十二样果子一样一样结出来；上面的月亮缺了又圆
      const k = ramp(s, 0.6, 7.6); dawn(1, 200); haze(200, 100, 260, 190, 1.2, BRIGHT); meadow(now, 206, 1); stream(now, 200, 246, 640, 200, 316, 700, 1); life(200, 234, 1.86, now, { fruit: k }); for (const x of [-60, 460, -240, 640]) life(x, 226, 1.15, now, { fruit: k }); for (let n = 0; n < 12; n++) { const t = Math.PI * (1.04 + (n / 11) * 0.92), x = 200 + Math.cos(t) * 178, y = 126 + Math.sin(t) * 114, a = ease(cl(k * 12 - n)), ph = Math.sin((n / 11) * Math.PI); const f = Math.cos((ph * 1.9 - 0.95) * Math.PI / 2 + Math.PI / 2) * -1; g.beginPath(); g.arc(x, y, 5.6, Math.PI / 2, Math.PI * 1.5); g.ellipse(x, y, Math.max(0.01, Math.abs(f) * 5.6), 5.6, 0, -Math.PI / 2, Math.PI / 2, f < 0); g.closePath(); fill(`rgba(255,250,224,${0.25 + 0.75 * a})`); }
    },
    leaf({ s, now }) {
      // 叶子一片一片飘下来，落到各种颜色的光旁边；暗的光亮起来
      const k = ramp(s, 0.8, 6.8); dawn(1, 200); meadow(now, 208, 1); haze(200, 60, 320, 200, 1 + 0.4 * k, BRIGHT); life(200, 222, 1.7, now, { fruit: 1 }); const P = Array.from({ length: 26 }, (_, n) => [-190 + ((n * 0.618) % 1) * 780, 236 + RND[n + 5][1] * 30]); P.forEach(([x, y], n) => { const q = ease(cl(k * 1.6 - RND[n + 5][0] * 0.6)); haze(x, y, 26, 22, 0.9 * q, WARM); light(x, y, 5.6, NATIONS[n % 6], 0.35 + 0.65 * q); const X = lerp(200 + (RND[n + 8][0] - 0.5) * 130, x + 9, q) + Math.sin(q * 9 + n) * 14 * (1 - q), Y = lerp(80 + RND[n + 8][1] * 50, y - 6, q); at(X, Y, Math.sin(now * 1.1 + n) * 0.5 * (1 - q) + n, () => { shape([[-8, 0], [-2, -5.5, 8, 0], [-2, 5.5, -8, 0]]); g.closePath(); fill('#7cc47e'); ink('246,255,214', 1, 1); seg(-7, 0, 6, 0, '246,255,214', 0.9, 0.7); }); });
    },
    face({ s, now }) {
      // 宝座的光正对着所有人；众人近前来，每一点光上方不加东西，旁边亮起一个小小的名字
      const k = ramp(s, 0.4, 7); dawn(1, 176); haze(200, 80, 380 * (0.6 + 0.4 * k), 260, 1.5, BRIGHT); const q = g.createLinearGradient(0, 176, 0, 300); q.addColorStop(0, '#fbe8b4'); q.addColorStop(1, '#dcab54'); g.fillStyle = q; g.fillRect(L, 176, R - L, 400); seg(L, 176, R, 176, '255,252,232', 0.9, 1.4); seat(200, 82, 1.16, now); lamb(200, 166, 0.72, now, { seven: 0 }); haze(200, 80, 110 + 90 * k, 90 + 70 * k, 2 * k, BRIGHT); folk(now, 30, (n, [u]) => { const r = n % 3, i = Math.floor(n / 3), e = i % 2 ? 1 : -1, c = Math.floor(i / 2), x = 200 + e * (40 + c * 62 + r * 20 + u * 6), y = 204 + r * 24; return [lerp(200 + (x - 200) * 2.6, x, ease(k)), lerp(300, y, ease(k)), 4.8 + r * 0.8, 1, ['255,255,250', '110,196,190', '232,130,84', '216,120,190', '158,130,236', '120,160,236'][n % 6]]; }); for (let n = 0; n < 30; n++) { const r = n % 3, i = Math.floor(n / 3), e = i % 2 ? 1 : -1, c = Math.floor(i / 2), u = RND[(n * 3 + 17) % 400][0], x = 200 + e * (40 + c * 62 + r * 20 + u * 6), y = 204 + r * 24, a = ramp(s, 5.6 + (n % 7) * 0.12, 7 + (n % 7) * 0.12); glyph(x + 13, y, 5, n * 7 + 3, '122,78,24', a, 1.6); }
    },
    night({ s, now }) {
      // 夜退下去，灯一盏盏用不着了，太阳也淡了；光从宝座那里照满全城
      const k = ramp(s, 0.4, 6.6); dawn(k, 210); fade(1 - k, () => K.moon(320, 50, 1)); haze(200, 100, 360, 260, 1.5 * k, BRIGHT); meadow(now, 216, 0.25 + 0.75 * k, 1); city(196, 234, 0.98, now, { glory: 0.25 + 1.25 * k, lit: k }); fade(0.55 * (1 - k), () => { g.fillStyle = '#0c1530'; g.fillRect(L, -400, R - L, 1100); }); for (const [x, n] of [[24, 0], [372, 1], [-70, 2], [466, 3], [-180, 4], [580, 5]]) { T.stand(x, 258, 62, now, 1 - ramp(k, 0.15 + (n % 3) * 0.12, 0.6 + (n % 3) * 0.12), 1); } folk(now, 16, (n) => [76 + (n % 8) * 35, 254 + Math.floor(n / 8) * 11, 4, k]);
    },
    words({ s, now }) { dawn(0.75, 200); meadow(now, 210, 0.8); haze(300, 80, 190, 150, 1, WARM); angel(306, 78, now, 1, 1.4); const k = ramp(s, 0.6, 6); john(306, 236, now, 1, 8.5); roll(136, 132, 2.3, { done: k, glow: 1 }); words(300, 96, 304, 224, ramp(s, 0.2, 1.8), now, OURS, { bend: -9, n: 12 }); },
    soon({ s, now }) {
      // 远远一道光从天边沿着云路过来，越来越近
      const k = ramp(s, 0.2, 7); dawn(0.5 + 0.45 * k, 196); haze(200, 176, 330, 120, 0.8 + 0.6 * k, WARM); for (const e of [-1, 1]) for (let n = 0; n < 8; n++) cloud(200 + e * (50 + 40 * k + n * 52), 150 - n * 13, 46 + n * 8, n + e + 1, 0.95, '255,238,206', '116,132,176'); theOne(200, lerp(166, 92, k), lerp(0.22, 1.02, k), now); meadow(now, 212, 0.7 + 0.2 * k); roll(104, 246, 0.8, { done: 1 }); folk(now, 9, (n) => [166 + n * 27, 246 + (n % 2) * 12, 5, 1, OURS]);
    },
    bow({ s, now }) { dawn(0.7, 200); const d = ramp(s, 0.2, 2), u = ramp(s, 3.4, 6.4); god(110, 6, 230, now, 0.6 + 0.4 * u); haze(110, 10, 260, 190, 0.6 + u, BRIGHT); meadow(now, 210, 0.8); angel(300, 124, now, 1, 1.4); john(lerp(190, 266, d) - 116 * u, lerp(196, 248, d) - 26 * u, now, 1, 8.5); words(292, 136, 268, 236, d * (1 - u), now, WARM, { bend: 6, n: 9 }); if (u > 0.02) words(150, 206, 114, 36, u, now, OURS, { bend: 6, n: 15 }); },
    open({ s, now }) {
      // 封印和绳子解在一旁，书卷敞开着，字飞出去，飞到许多人那里
      const k = ramp(s, 0.4, 3), q = ramp(s, 2.6, 7); dawn(0.8, 200); meadow(now, 212, 0.85); haze(200, 100, 260, 170, 1.2, WARM); roll(200, 112, 2.5, { open: lerp(0.25, 1, k), done: k, glow: 1.1 }); for (const [x, r] of [[60, 0.4], [92, -0.6], [330, 0.9]]) at(x, 246, r, () => { for (const e of [-1, 1]) at(e * 7, e * 1.5, e * 0.25, () => { poly([[0, -8], [e * 6, -8, e * 10, -1], [e * 9, 7, 0, 8], [e * 2.4, 4], [-e * 1.4, 1], [e * 2, -3]], '#8a5a3c', '240,196,150', 1, 1.1); }); shape([[-26, 7], [-14, 1, -9, 5]]); ink('214,186,140', 1, 1.7); shape([[12, 5], [20, 9, 30, 3]]); ink('214,186,140', 1, 1.7); }); folk(now, 18, (n, [u, v]) => [-20 + n * 26, 232 + (n % 3) * 13 + v * 3, 4.8, 0.45 + 0.55 * q]); for (let n = 0; n < 26; n++) { const [u, v, w] = RND[n + 44], t = (now * 0.13 + w) % 1, x1 = -20 + (n % 18) * 26; if (q < 0.05) break; glyph(lerp(110 + u * 180, x1, t), lerp(90 + v * 50, 226, t) - Math.sin(Math.PI * t) * 36, 4.4, n * 5 + 1, '255,246,206', q * Math.sin(Math.PI * t), 1.6); }
    },
    still({ s, now }) {
      // 路分成两边：一边的光留在暗处，一边的光越来越亮；中间没有墙
      const k = ramp(s, 0.4, 6.6); dawn(0.6, 200); const q = g.createLinearGradient(-40, 0, 440, 0); q.addColorStop(0, 'rgba(14,18,34,0.88)'); q.addColorStop(0.42, 'rgba(14,18,34,0.45)'); q.addColorStop(0.62, 'rgba(14,18,34,0)'); meadow(now, 196, 0.8); g.fillStyle = q; g.globalAlpha = 0.4 + 0.6 * k; g.fillRect(L, -400, R - L, 1100); g.globalAlpha = 1; haze(350, 90, 230, 200, 1.3 * k, BRIGHT); for (let n = 0; n < 24; n++) { const [u, v] = RND[n + 26], e = n % 2 ? 1 : -1, i = Math.floor(n / 2), x = lerp(200 + e * 14, 200 + e * (44 + (i % 6) * 42 + u * 12), k), y = 214 + Math.floor(i / 6) * 28 + v * 12; if (e > 0) { haze(x, y, 28, 24, k, WARM); light(x, y, 5.6, OURS, 1); } else { light(x, y, 5.2, '150,120,130', lerp(0.9, 0.5, k)); } }
    },
    reward({ s, now }) {
      // 光从上面下来，每个人跟前各有一份，大小照他所做的
      const k = ramp(s, 0.2, 4), q = ramp(s, 2.6, 7); dawn(0.8, 200); haze(200, 60, 320, 210, 1.2, WARM); theOne(200, lerp(-20, 70, k), 0.95, now); meadow(now, 206, 0.9); for (let n = 0; n < 9; n++) { const x = 24 + n * 44, y = 238 + (n % 2) * 13, a = ease(cl(q * 1.7 - n * 0.08)), z = [0.8, 1.3, 0.6, 1.1, 1.5, 0.7, 1.2, 0.9, 1.4][n]; light(x, y, 6, NATIONS[n % 6], 1); for (let m = 0; m < 8; m++) { const t = m / 8; if (a > 0.02 && a < 0.99) ell(lerp(200, x + 15, a - t * 0.12), lerp(76, y + 3, a - t * 0.12), 2.2 - t * 1.6, 2.2 - t * 1.6), fill(`rgba(${GOLD},${1 - t})`); } fade(ramp(a, 0.9, 1), () => { haze(x + 16, y + 2, 22 * z, 18 * z, 1.1, GOLD); T.band(x + 16, y + 5, 7.4 * z, 1); }); }
    },
    first({ s, now }) {
      // 一个大圆光环从起点画出去，绕一整圈回到起点：头一个字母和末一个字母挨在一起
      const k = ramp(s, 0.4, 6.4); dawn(0.5, 220); haze(200, 116, 300, 190, 1.1, WARM); theOne(200, 106, 0.5, now); const P = []; for (let n = 0; n <= 90 * k; n++) { const t = Math.PI * 0.5 + 0.62 + (n / 90) * (TAU - 1.24); P.push([200 + Math.cos(t) * 142, 106 + Math.sin(t) * 88]); } if (P.length > 1) { path(P); ink('120,84,36', 0.6, 5); path(P); ink('255,236,180', 1, 2.6); const [x, y] = P[P.length - 1]; haze(x, y, 24, 20, 1.6, BRIGHT); light(x, y, 4.4, WARM, 1); } const A = (c, w) => { path([[104, 246], [122, 200], [140, 246]]); ink(c, 1, w); seg(110, 232, 134, 232, c, 1, w); }, O = (c, w) => { shape([[258, 246], [270, 246], [256, 232, 258, 218], [262, 200, 278, 200], [294, 200, 298, 218], [300, 232, 286, 246], [298, 246]]); ink(c, 1, w); }; for (const [f, t] of [[A, ramp(s, 0, 1.2)], [O, ramp(s, 5, 6.6)]]) fade(t, () => { f('110,70,24', 8.6); f('255,238,184', 4.6); });
    },
    wash({ s, now }) {
      // 河边晾着袍子：灰的在水里洗过，变白；光从开着的门进城
      const k = ramp(s, 0.6, 5), q = ramp(s, 4, 8); dawn(1, 180); meadow(now, 190, 1); city(306, 196, 0.62, now, { glory: 1.1 }); life(40, 206, 0.95, now, { fruit: 1 }); stream(now, 200, 226, 330, 200, 316, 470, 1); for (const [c, w] of [['90,60,30', 5.4], ['190,144,90', 3.2]]) { seg(76, 122, 224, 122, c, 1, w); seg(80, 216, 80, 116, c, 1, w); seg(220, 216, 220, 116, c, 1, w); } for (const [x, n] of [[108, 0], [150, 1], [192, 2]]) { robe(x, 124, 34, 66, now + n, 1, 0); fade(1 - ramp(k, n * 0.2, 0.5 + n * 0.2), () => { poly([[x - 17, 120], [x + 17, 120], [x + 18, 190], [x - 16, 190]], 'rgba(122,120,128,0.8)'); for (let m = 0; m < 6; m++) { const [u, v] = RND[n * 6 + m + 9]; haze(x + (u - 0.5) * 18, 132 + v * 50, 11, 9, 1.4, '84,84,96'); } }); } for (let n = 0; n < 9; n++) { const t = (now * 0.4 + n / 9) % 1; ell(100 + (n % 3) * 44, 194 + t * 34, 1.6, 2.6); fill(`rgba(255,255,255,${k * (1 - t)})`); } folk(now, 10, (n, [u]) => { const t = ease(cl(q * 1.5 - n * 0.05)); return [lerp(96 + n * 16, 288, t), lerp(212 + (n % 2) * 7, 174, t), lerp(4.8, 2, t), 1 - ramp(t, 0.96, 1) * 0.6, OURS]; });
    },
    outside({ s, now }) {
      // 城在远处亮着；城外的暗地里几只野狗走开，几点暗的光背着城
      const k = ramp(s, 0.2, 6); dawn(0.25, 190); haze(306, 120, 220, 150, 1.1, WARM); hills(170, L, R, 0.7); g.fillStyle = '#1f2740'; g.fillRect(L, 176, R - L, 400); seg(L, 176, R, 176, STONE, 0.8, 1.2); fade(0.95, () => city(312, 182, 0.5, now, { glory: 1 })); for (const [x, y, z, d] of [[190, 236, 1.05, -1], [126, 254, 1.2, -1], [250, 262, 1.1, -1], [-90, 240, 1.1, -1], [520, 246, 1.1, 1]]) jackal(x + d * 70 * k, y, z, d, now * (k < 0.98 ? 1 : 0.2)); for (let n = 0; n < 9; n++) light(lerp(236, 268, k) + (n % 5) * 25, 216 + (n % 3) * 12 + k * 14, 4, '150,110,120', 0.75);
    },
    star({ s, now }) {
      // 天快亮的时候，一颗星在东方的天边升起来，比别的都亮
      const k = ramp(s, 0.4, 7.4); sky(1 - 0.5 * k); const q = g.createLinearGradient(0, -60, 0, 214); q.addColorStop(0, `rgba(30,58,118,${0.75 * k})`); q.addColorStop(0.65, `rgba(92,120,176,${0.8 * k})`); q.addColorStop(1, `rgba(246,204,150,${0.95 * k})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 616); hills(206, L, R, 0.9); g.fillStyle = '#26365a'; g.fillRect(L, 214, R - L, 400); seg(L, 214, R, 214, '255,236,200', 0.8, 1.2); T.B; const Y = lerp(196, 78, k); haze(200, Y, 170, 150, 1.4 * k, WARM); haze(200, Y, 70, 64, 1.8, BRIGHT); for (const [a, l] of [[0, 58], [Math.PI / 2, 58], [Math.PI / 4, 44], [-Math.PI / 4, 44], [Math.PI / 8, 24], [-Math.PI / 8, 24], [Math.PI * 0.375, 24], [-Math.PI * 0.375, 24]]) { const z = l * (0.4 + 0.6 * k) * (1 + 0.04 * Math.sin(now * 1.1)), cx = Math.cos(a), cy = Math.sin(a), w = l > 50 ? 3.4 : 2.2; poly([[200 - cx * z, Y - cy * z], [200 - cy * w, Y + cx * w], [200 + cx * z, Y + cy * z], [200 + cy * w, Y - cx * w]], '#fffbe8'); } light(200, Y, 9 + 3 * k, BRIGHT, 1); for (const [x, y, n] of [[28, 236, 0], [86, 246, 1], [143, 236, 2], [200, 222, 3], [257, 236, 4], [314, 246, 5], [372, 236, 6]]) { T.stand(x, y + 20, 40, now + n, 1, 1); } john(200, 262, now, 1, 6.5);
    },
    come({ s, now }) {
      // 「来」：城那边传过来，听见的人又往外传，一圈接一圈
      const k = ramp(s, 0.2, 6.6); dawn(1, 186); meadow(now, 194, 1); city(200, 200, 0.74, now, { glory: 1.2 }); for (let n = 0; n < 5; n++) { const t = (now * 0.13 + n / 5) % 1; ell(200, 190, 60 + t * 330, 12 + t * 86, 0, 0.06, Math.PI - 0.06); ink('255,250,220', 0.95 * Math.sin(Math.PI * t), 2); } folk(now, 48, (n, [u, v]) => { const r = Math.floor(n / 12), t = Math.PI * (0.06 + ((n % 12) / 11) * 0.88), d = [92, 146, 206, 280][r], a = ease(cl(k * 4.4 - r)); return [200 + Math.cos(t) * d * 1.18, 200 + Math.sin(t) * d * 0.29 + v * 4, 3.4 + r * 0.7, 0.18 + 0.82 * a]; });
    },
    drink({ s, now }) {
      // 河边随便哪个人都可以来舀水；杯子摆着，没有人看守
      const k = ramp(s, 0.4, 6.4); dawn(1, 160); haze(200, 60, 320, 170, 1, BRIGHT); meadow(now, 168, 1); for (const [x, z] of [[24, 0.95], [376, 0.95], [-130, 1.1], [530, 1.1]]) life(x, 190, z, now, { fruit: 1 }); stream(now, 200, 166, 40, 200, 316, 200, 1); const P = [[116, 208], [96, 232], [72, 256], [284, 208], [304, 232], [328, 256], [40, 226], [360, 226], [10, 254], [390, 254]]; P.forEach(([x, y], n) => { const e = x < 200 ? -1 : 1, q = ease(cl(k * 1.7 - (n % 5) * 0.14)), X = lerp(200 + e * 420, x, q); haze(X, y, 26, 22, 0.9 * ramp(q, 0.8, 1), BRIGHT); light(X, y, 6, NATIONS[n % 6], lerp(0.5, 1, q)); const j = ramp(q, 0.8, 1); bowl(x - e * 17, y + 5, 0.42, now, { a: 1 }); ell(x - e * 17, y - 2, 11 * j, 3 * j); fill('#dff4ff'); });
    },
    keep({ s, now }) {
      // 书卷完完整整地摊着；多出来的字落下去碎了，缺的地方不让人动
      const k = ramp(s, 1, 6); dawn(0.6, 210); meadow(now, 222, 0.7); haze(200, 116, 280, 180, 1.2, WARM); roll(200, 118, 2.9, { done: 1, glow: 1.2 }); for (const [e, n] of [[-1, 4], [1, 9]]) for (let m = 0; m < 3; m++) { const t = cl(k * 1.5 - m * 0.2), x = 200 + e * lerp(178, 152 + t * 20, Math.sin(Math.PI * Math.min(1, t * 1.4))), y = 70 + m * 34 + ease(ramp(t, 0.45, 1)) * (178 - m * 34), a = 1 - ramp(t, 0.8, 1); glyph(x, y, 8, n + m * 7, '255,110,96', a, 3.2); if (a < 0.9) for (let f = 0; f < 5; f++) { ell(x + (RND[f + m][0] - 0.5) * 26, 252 + RND[f + m][1] * 8, 1.8, 1.3); fill('rgba(226,150,140,0.8)'); } } const B = 0.6 + 0.4 * Math.sin(now * 0.9); for (const v of [40, 196]) seg(66, v, 334, v, '255,246,206', 0.5 + 0.4 * k * B, 1.8);
    },
    yes({ s, now }) {
      // 天开了，光来到近前；地上所有的光都朝着他升高一点
      const k = ramp(s, 0.2, 6.6); dawn(0.7 + 0.3 * k, 206); haze(200, 80, 380, 260, 0.7 + 0.9 * k, BRIGHT); for (const e of [-1, 1]) for (let n = 0; n < 9; n++) cloud(200 + e * (26 + 110 * k + n * 46), 58 + (n % 3) * 26 - n * 3, 66, n + e + 1, 0.95, '255,250,232', '172,188,222'); theOne(200, lerp(20, 104, k), lerp(0.6, 1.5, k), now, ramp(s, 0, 1.4)); meadow(now, 216, 1); folk(now, 40, (n, [u, v]) => { const x = -190 + ((n * 0.618) % 1) * 780; return [x, 238 + v * 28 - 7 * k * Math.abs(Math.sin(now * 0.8 + n)), 5, 0.6 + 0.4 * k]; }); john(200, 258, now, 1, 8);
    },
    grace({ s, now }) {
      // 收尾：河、树、城、宝座的光在一起，光一点一点散到所有的人身上；最后很安静
      const k = ramp(s, 0.4, 8.4); dawn(1, 170); meadow(now, 178, 1); for (const [x, y, z] of [[70, 184, 0.46], [330, 184, 0.46], [-20, 190, 0.6], [420, 190, 0.6], [-130, 196, 0.72], [530, 196, 0.72], [-260, 200, 0.8], [660, 200, 0.8]]) life(x, y, z, now, { fruit: 1, gold: 0.6 }); city(196, 182, 0.72, now, { glory: 1.2 + 0.5 * k }); stream(now, 196, 184, 6, 214, 316, 78, 1, 16); folk(now, 64, (n, [u, v]) => { const e = n % 2 ? 1 : -1, y = 200 + v * 66, t = (y - 184) / 90, x = 200 + e * (22 + t * 62 + ((n * 0.382) % 1) * 380); return [x, y, 2.8 + t * 2.8, 0.4 + 0.6 * ease(cl(k * 1.6 - Math.abs(x - 200) / 420))]; }); for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n + 110], t = (now * 0.05 + w) % 1; ell(200 + (u - 0.5) * lerp(120, 860, t), lerp(40, 262, t), 1.7 + v, 1.7 + v); fill(`rgba(255,250,222,${0.95 * k * Math.sin(Math.PI * t)})`); } haze(200, 110, 420, 260, 0.35 * k, WARM);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
