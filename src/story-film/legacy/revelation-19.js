// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《启示录》第 19 章的画面：天上的哈利路亚，羔羊的婚宴，骑白马的那一位，飞鸟聚集，兽被扔进火湖。
// 白马照真马画；骑马的那一位只是光 theOne，王冠、衣服、剑、铁杖都另外放，不摆成人形。吃肉的宴席只画鸟聚集。
// lastProps(K) 返回 goods(K) 的全部，再加（第 20 章起接着用）：
//   mount(x, y, k, now, t, a) 白马；lake(now, { y, x, w, a }) 远处一片火湖；bloody(x, y, w, d, now, a) 浸过血的白衣料，平铺。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { STONE } from './luke-1.js';
import { BRIGHT, ELDER, FIRE, PURPLE, RND, WARM } from './revelation-1.js';
import { WRATH } from './revelation-15.js';
import { OURS, goods } from './revelation-18.js';

const WHITE = ['#eef1fa', '120,136,186', '#c4cfea'], LINEN = ['#eef2fb', '#c2cce4', '140,154,198'];

export function lastProps(K) {
  const { g, ell, fill, ink, path } = K, T = goods(K), { fade, horse, flame, haze, poly, spread } = T;
  const mount = (x, y, k, now, t = 0, a = 1) => fade(a, () => { haze(x, y - 26 * k, 70 * k, 50 * k, 0.6, BRIGHT); horse(x, y, k, t, 1, WHITE); });
  const lake = (now, { y = 190, x = 200, w = 700, h = 26, a = 1 } = {}) => fade(a, () => { haze(x, y, w * 0.75, h * 4.4, 1.2, FIRE); const P = []; for (let n = 0; n <= 40; n++) { const t = (n / 40) * TAU; P.push([x + Math.cos(t) * w * 0.5, y + Math.sin(t) * h * (1 + 0.1 * Math.sin(n * 2.1))]); } poly(P, '#7a2618', '255,150,90', 0.9, 1.4); g.save(); path(P); g.closePath(); g.clip(); for (let r = 0; r < 6; r++) { const Q = []; for (let q = 0; q <= 50; q++) { const X = x - w * 0.5 + (q / 50) * w; Q.push([X, y - h + r * h * 0.4 + Math.sin(X * 0.05 + now * 0.7 + r * 2) * 2]); } path(Q); ink(r % 2 ? '255,196,110' : '240,110,60', 0.7, 1.5); } g.restore(); const N = Math.round(w / 17); for (let n = 0; n < N; n++) { const [u, v] = RND[(n * 3 + 7) % 400], X = x + ((n + 0.5) / N - 0.5) * w * 0.94, m = Math.sqrt(Math.max(0, 1 - (((n + 0.5) / N) * 2 - 1) ** 2)); flame(X, y - h * 0.6 * m + v * h * 1.2 * m, 5 + u * 4, (14 + v * 20) * (0.4 + 0.6 * m), now * 0.6, 0.9, n); } });
  const bloody = (x, y, w, d, now, a = 1, k = 1) => { spread(x, y, w, d, LINEN, now, 3, a); fade(a * k, () => { g.save(); const S = d * 0.55, E = (u, v) => [x + u * w - v * S, y + v * d]; path([E(0, 0), E(1, 0), E(1, 1), E(0, 1)]); g.closePath(); g.clip(); for (let n = 0; n < 34; n++) { const [u, v, q] = RND[n + 14], [X, Y] = E(u, 1.06 - v * v * 0.62), z = 0.55 + q * 0.7; g.save(); g.translate(X, Y); g.scale(1, 0.5); const c = g.createRadialGradient(0, 0, 0, 0, 0, d * 0.42 * z); c.addColorStop(0, 'rgba(150,24,34,0.9)'); c.addColorStop(0.7, 'rgba(178,44,48,0.62)'); c.addColorStop(1, 'rgba(200,80,80,0)'); g.fillStyle = c; g.fillRect(-d, -d, d * 2, d * 2); g.restore(); } g.restore(); }); };
  return { ...T, bloody, lake, mount };
}

export const BEATS = [
  { at: '好像有一大群人大声说', set: 'crowd', dur: 7.5, p: {} },
  { at: '烧她的烟往上冒', set: 'smoke', dur: 7, p: {} },
  { at: '二十四位长老和四个活物', set: 'elders', dur: 7.5, p: { down: 1 } },
  { at: '有声音从宝座', set: 'elders', dur: 7, p: { down: 1, call: 1 } },
  { at: '像许多水的声音', set: 'waters', dur: 7, p: {} },
  { at: '羔羊的婚礼到了', set: 'table', dur: 8, p: {} },
  { at: '明亮洁净的细麻衣', set: 'linen', dur: 7, p: {} },
  { at: '你写下来', set: 'write', dur: 7.5, p: {} },
  { at: '千万不可', set: 'bow', dur: 7.5, p: {} },
  { at: '有一匹白马', set: 'horse', dur: 7.5, p: {} },
  { at: '头上戴着许多王冠', set: 'crowns', dur: 7, p: {} },
  { at: '浸过血的衣服', set: 'garment', dur: 7, p: {} },
  { at: '天上的众军', set: 'army', dur: 7.5, p: {} },
  { at: '有一把利剑', set: 'sword', dur: 7, p: {} },
  { at: '烈怒的酒榨', set: 'press', dur: 7, p: {} },
  { at: '写着一个名字：', set: 'name', dur: 7, p: {} },
  { at: '站在太阳里', set: 'sun', dur: 7, p: {} },
  { at: '来吧，聚集起来', set: 'birds', dur: 7.5, p: {} },
  { at: '要跟骑马的那位', set: 'war', dur: 7.5, p: {} },
  { at: '兽被捉住了', set: 'caught', dur: 7.5, p: {} },
  { at: '烧着硫磺的火湖', set: 'lake', dur: 7.5, p: {} },
  { at: '所有的鸟都吃他们的肉', set: 'rest', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { elders: { down: 0, call: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K, T = lastProps(K), { G, angel, band, beast, bloody, bolt, bow, chairs, chalice, cloud, fade, four, glass, glyph, god, ground, haze, heaven, host, john, lake, lamb, lamp, linen, mount, poly, robe, roll, seat, shape, smoke, sword, theOne, words } = T;
  /** 一大群光，从 (y0) 到 (y1)，k 到齐几成 */
  const many = (now, y0, y1, n, k, c = OURS) => { for (let i = 0; i < n; i++) { const [u, v] = RND[(i + 33) % 400], x = -205 + ((i * 0.618) % 1) * 810, q = ease(cl(k * 1.6 - u * 0.6)), y = lerp(y1, y0, v); if (q > 0.01) light(x, y - Math.abs(Math.sin(now * 1.6 + i)) * 3.5 * q, 2.8 + ((y - y0) / Math.max(1, y1 - y0)) * 1.8, i % 3 ? LAMP : c, q); } };
  const rider = (x, y, k, now, t, a = 1) => { mount(x, y, k, now, t, a); theOne(x - 5 * k, y - 50 * k, 0.13 * k, now, a); light(x - 5 * k, y - 50 * k, 5.4 * k, BRIGHT, a); };
  const clouds = (y, n0 = 0, a = 1) => { for (let n = 0; n < 15; n++) cloud(L + 20 + n * 86, y + (n % 3) * 8, 70, n + n0, a); };
  const flock = (now, n, f) => { for (let i = 0; i < n; i++) { const [x, y, k, a = 1] = f(i, RND[(i * 3 + 11) % 400]); if (a > 0.01) fade(a, () => G.bird(x, y, k, now * 3 + i * 1.9)); } };

  return {
    crowd({ s, now }) { heaven(now); const k = ramp(s, 0.2, 5); haze(200, 30, 320, 180, 0.5 + k, WARM); god(200, 20, 210, now); many(now, 118, 262, 150, k); for (let n = 0; n < 3; n++) { const t = (now * 0.14 + n / 3) % 1; ell(200, 150 - t * 110, 210 - t * 130, 16 - t * 8, 0, Math.PI, TAU); ink(WARM, k * 0.7 * Math.sin(Math.PI * t), 1.5); } },
    smoke({ s, now }) { sky(1); const k = ramp(s, 0.2, 6); hills(196, L, R, 0.7); ground(204, '#201c30'); many(now, -10, 66, 90, 1); T.blaze(now, { y: 212, k: 0.3, fire: 1, h: 20 }); for (let n = 0; n < 30; n++) { const [u, v] = RND[n + 9], t = ((now * 0.05 + n / 30) % 1) * k, y = 196 - t * 250; haze(200 + Math.sin(t * 7 + now * 0.2) * 20 * t + (u - 0.5) * 46 * (0.6 + t), y, 20 + t * 34 + v * 8, 17 + t * 24, 0.62 * Math.min(1, t * 8), '150,136,150'); } },
    elders({ now, p }) { T.cam(p.call * 0.999, 200, 96, 1.5, () => { heaven(now); bow(200, 78, 78, now, 1); if (p.call) haze(200, 84, 260 * p.call, 170 * p.call, 1.2 * p.call, WARM); seat(200, 84, 0.8, now); chairs(now, { on: 1, down: p.down * (1 - p.call * 0.9) }); four(now); if (p.call > 0.01) for (let n = 0; n < 4; n++) { const t = (now * 0.17 + n / 4) % 1; ell(200, 96, 30 + t * 210, 14 + t * 120, 0, 0.2, Math.PI - 0.2); ink(WARM, p.call * 0.85 * Math.sin(Math.PI * t), 1.7); } }); },
    waters({ s, now }) {
      // 声音像许多水、像大雷：一道道浪从光那里推过来
      sky(1); const k = ramp(s, 0.4, 5); god(200, 34, 220, now); clouds(40, 3); if (s > 1) for (const [x, x1, n] of [[70, 40, 2], [332, 356, 6]]) { const q = Math.max(0, Math.sin(now * 0.9 + n)); bolt(x, 52, x1, 124, n, q * 0.8, 1.6); } g.fillStyle = '#1b3260'; g.fillRect(L, 128, R - L, 500); for (let r = 0; r < 8; r++) { const Y = 128 + r * (11 + r * 1.6), A = (3 + r * 1.9) * (0.3 + 0.7 * k), P = []; for (let x = L; x <= R; x += 8) { const u = x * (0.05 - r * 0.0032) + now * 0.8 + r * 1.9; P.push([x, Y - Math.abs(Math.sin(u)) ** 0.7 * A * 1.6]); } path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(['#1f3b70', '#234680', '#274f8e', '#2b5798'][r % 4]); path(P); ink('214,232,255', 0.85, 1.5); } many(now, 120, 128, 40, k);
    },
    table({ s, now }) {
      // 一张长桌，铺着白细麻布，灯、饼、杯摆上来；客人的光从两边来，羔羊站在桌子那头的光里
      heaven(now, { rim: 0 }); const k = ramp(s, 0.4, 3.6), q = ramp(s, 2.4, 7); haze(200, 80, 280, 140, 1, WARM); lamb(200, 104, 1.05, now, { seven: 1 }); poly([[-60, 170], [460, 170], [520, 214], [-120, 214]], '#eef2fb', '140,154,198', 1, 1.6); poly([[-120, 214], [520, 214], [520, 234], [-120, 234]], '#c8d2e8', '140,154,198', 1, 1.2); for (let n = 0; n < 26; n++) { const x = -116 + n * 25; shape([[x, 216], [x + 3, 224, x, 233]]); ink('140,154,198', 0.7, 1.1); } for (let n = 0; n < 9; n++) { const x = -40 + n * 60, a = ease(cl(k * 2 - n * 0.1)); fade(a, () => { if (n % 2) T.lamp(x, 190, now + n, 1, 1.15); else { ell(x, 190, 15, 5.4); fill('#c8904c'); ink('120,70,34', 1, 1.1); ell(x, 186, 11, 4.4); fill('#e2b06a'); ink('120,70,34', 0.9, 1); } chalice(x + 28, 206, 0.36, { full: 1 }); }); } for (let n = 0; n < 24; n++) { const e = n % 2 ? 1 : -1, r = n % 4 > 1 ? 1 : 0, i = Math.floor(n / 4), x = 200 + e * (16 + i * 46 + r * 8), z = ease(cl(q * 1.6 - i * 0.12)); light(lerp(200 + e * 480, x, z), r ? 156 : 250, r ? 4.4 : 5.6, n % 3 ? OURS : LAMP, z); }
    },
    linen({ s, now }) { heaven(now); const k = ramp(s, 0.2, 5); haze(200, 120, 280, 150, 1 * k, BRIGHT); for (const [c, w] of [['70,46,22', 6], ['176,130,80', 3.6]]) seg(L, 54, R, 54, c, 1, w); for (let n = -4; n < 6; n++) robe(144 + n * 112, 54, 74, 140, now, n === 0 || n === 1 ? ramp(s, 0.3 + n * 1.2, 2 + n * 1.2) : 1, 0); for (let n = 0; n < 46; n++) { const [u, v, w] = RND[n + 70], t = (now * 0.09 + w) % 1; ell(-20 + u * 440, lerp(256, 90, t), 1.9, 1.9); fill(`rgba(255,250,226,${k * Math.sin(Math.PI * t)})`); } many(now, 232, 262, 36, k); },
    write({ s, now }) {
      sky(1); haze(84, 70, 190, 150, 0.9, WARM); angel(78, 74, now, 1, 1.3); const k = ramp(s, 1.6, 6.8); roll(246, 154, 2.5, { done: k }); const n = Math.min(29, Math.floor(k * 30)), c = Math.floor(n / 6), r = n % 6, X = 246 + (-46 + 8 + c * 15.6 + 6) * 2.5, Y = 154 + (-17.5 + r * 7) * 2.5; if (k < 0.995 && k > 0.005) { seg(X, Y, X + 24, Y - 38, '70,46,22', 1, 5); seg(X, Y, X + 24, Y - 38, '220,184,110', 1, 3); } john(78, 226, now, 1, 8); words(80, 90, 80, 214, ramp(s, 0.2, 1.6), now, WARM, { bend: 10, n: 13 });
    },
    bow({ s, now }) {
      // 约翰的光低到地上；天使把他引向上面的宝座
      heaven(now); const d = ramp(s, 0.2, 2), u = ramp(s, 3.6, 6.6); bow(200, 46, 80, now, 1); seat(200, 52, 0.78, now); haze(200, 52, 260 * u, 200 * u, 1.1 * u, WARM); angel(286, 170, now, 1, 1.15); john(lerp(196, 262, d) - 76 * u, lerp(204, 250, d) - 14 * u, now, 1, 8); words(280, 176, 268, 240, d * (1 - u), now, WARM, { bend: 6, n: 8 }); if (u > 0.02) words(188, 226, 198, 84, u, now, OURS, { bend: 5, n: 14 });
    },
    horse({ s, now }) {
      // 云往两边开，白马从光里走出来
      sky(1); const o = ramp(s, 0, 3.4), k = ramp(s, 1.2, 6.4); haze(200, 80, 90 + 260 * o, 60 + 150 * o, 1.6 * o, WARM); for (const e of [-1, 1]) for (let n = 0; n < 9; n++) cloud(200 + e * (20 + n * 40 + o * (90 - n * 4)), 40 + (n % 4) * 44, 80, n + e * 3 + 4, 1); for (let n = 0; n < 11; n++) cloud(L + 40 + n * 112, 256 + (n % 2) * 8, 84, n, 1); rider(lerp(150, 204, k), lerp(170, 236, k), lerp(0.9, 2.6, k), now, k < 0.99 ? now * 3 : 0.6, ramp(s, 1, 2.4));
    },
    crowns({ s, now }) {
      // 他的光里有火焰；许多金环一个一个摆在石阶上，离光远远的；一行看不清的字
      sky(1); haze(120, 90, 200, 160, 1, WARM); theOne(116, 92, 0.62, now); for (const x of [104, 128]) void x; g.fillStyle = '#2b2d48'; for (let r = 0; r < 3; r++) { const y = 186 + r * 30; g.fillStyle = ['#343757', '#2e314f', '#292b47'][r]; g.fillRect(L, y, R - L, 400); seg(L, y, R, y, STONE, 0.9, 1.3); } for (let n = 0; n < 24; n++) { const r = Math.floor(n / 8), x = [-120, 176, 214, 252, 290, 328, 366, 520][n % 8] + r * 8, y = 180 + r * 30, a = ramp(s, 0.2 + ((n * 5) % 24) * 0.17, 1 + ((n * 5) % 24) * 0.17); band(x, y + 12, 13, a); } for (let n = 0; n < 9; n++) { const q = ramp(s, 3.6 + n * 0.2, 5 + n * 0.2); fade(q, () => { haze(222 + n * 20, 92, 14, 14, 0.9, WARM); glyph(222 + n * 20, 92, 7, n * 7 + 3, '255,240,200', 0.4 + 0.35 * Math.sin(now * 1.2 + n), 1.6); }); } T.flame(116, 116, 12, 40 * ramp(s, 0.4, 2.4), now * 0.7, 0.75, 2);
    },
    garment({ s, now }) { sky(1); g.fillStyle = '#2b2d48'; g.fillRect(L, 140, R - L, 500); seg(L, 140, R, 140, STONE, 0.9, 1.4); for (let n = 1; n < 6; n++) seg(L, 140 + n * (13 + n * 3), R, 140 + n * (13 + n * 3), STONE, 0.13, 0.8); haze(320, 50, 240, 150, 0.9, WARM); theOne(326, 48, 0.42, now); bloody(86, 164, 240, 84, now, 1, ramp(s, 0.8, 5)); for (const x of [-260, 470]) bloody(x, 164, 200, 84, now, 1, 1); const q = ramp(s, 3.6, 6.4); for (let n = 0; n < 7; n++) glyph(64 + n * 25, 82, 8.5, n * 11 + 4, '255,226,160', ease(cl(q * 7 - n)), 2.1); haze(140, 82, 110, 30, 0.6 * q, WARM); },
    army({ s, now }) {
      sky(1); haze(290, 70, 320, 190, 1.2, WARM); clouds(232, 2); clouds(256, 6); const k = ramp(s, 0, 5.4), t = k < 0.99 ? now * 3.6 : 0.6; [[-6, 118, 0.7], [70, 126, 0.74], [146, 116, 0.7], [-60, 160, 0.95], [40, 166, 1], [136, 160, 0.95], [-130, 126, 0.74], [-210, 118, 0.7], [-170, 164, 1], [-280, 160, 0.95], [-10, 218, 1.3], [112, 222, 1.34], [-140, 220, 1.3], [-270, 222, 1.34]].forEach(([x, y, z], n) => { const X = x - (1 - k) * (190 + (n % 3) * 40); mount(X, y, z, now, t + n); light(X - 4 * z, y - 48 * z, 4.4 * z, OURS, 1); }); rider(lerp(230, 308, k), 196, 2, now, t); for (const [x, y, z] of [[470, 130, 0.8], [560, 176, 1], [650, 126, 0.8], [720, 200, 1.2]]) { mount(x, y, z, now, t + x); light(x - 4 * z, y - 48 * z, 4.4 * z, OURS, 1); }
    },
    sword({ s, now }) {
      // 光里伸出一把利剑；铁杖立着，底下列国的光一片一片让开
      sky(1); const k = ramp(s, 0.2, 3), h = ramp(s, 2.6, 6); haze(84, 84, 220, 160, 1, WARM); hills(196, L, R, 0.6); ground(204, '#22243e'); theOne(74, 84, 0.52, now); sword(124, 90, 184 * k + 1, k, 0.08); fade(ramp(s, 2.6, 4), () => { at(330, 256, 0.16, () => { seg(0, 0, 0, -150, '30,36,52', 1, 15); seg(0, 0, 0, -150, '112,124,156', 1, 11); seg(-3, -2, -3, -148, '220,230,250', 0.85, 2); ell(0, -154, 10, 9); fill('#7a86a8'); ink('220,230,250', 1, 1.6); for (const y of [-138, -90, -84, -12]) seg(-6, y, 6, y, '44,52,76', 1, 2.6); }); }); const C = ['255,170,140', '150,220,190', '170,190,255', '255,220,140', '220,170,240', '150,220,240']; for (let n = 0; n < 70; n++) { const [u, v] = RND[n + 120], x = -200 + ((n * 0.618) % 1) * 800, y = 218 + v * 48, d = x - 240, z = Math.exp(-Math.abs(d) / 60) * 56 * h * Math.sign(d || 1); light(x + z, y, 3.6 + u, C[n % 6], 1); }
    },
    press({ s, now }) {
      // 石头凿的酒榨：葡萄堆在上面的池里，慢慢塌下去，深红的汁流进下面的小池
      sky(0.8); hills(130, L, R, 0.7); ground(138, '#2c2638'); const k = ramp(s, 0.6, 6); haze(320, 30, 200, 130, 0.9, WRATH); theOne(326, 34, 0.34, now); poly([[30, 160], [250, 152], [270, 176], [262, 206], [40, 214], [16, 186]], '#5a5470', STONE, 1, 1.6); poly([[48, 168], [238, 160], [250, 178], [242, 194], [54, 202], [36, 184]], '#2a1c2e', STONE, 0.8, 1.2); for (let n = 0; n < 90; n++) { const [u, v, w] = RND[n + 5], x = 62 + u * 168, d = Math.sin(Math.PI * u), y = 190 - v * (34 * d + 6) * (1 - 0.72 * k) + 2 - Math.abs(Math.sin(now * 2.4 + u * 9)) * 2 * (1 - k); ell(x, y, 5.2, lerp(5, 3.2, k)); fill(['#7a2c56', '#5e2450', '#8c3450'][n % 3]); ink('230,150,180', 0.7, 0.7); void w; } ell(142, 190, 90 * k, 9 * k); fill('rgba(150,34,44,0.75)'); poly([[240, 178], [262, 176], [288, 214], [274, 220]], '#4a4460', STONE, 0.9, 1.2); const f = ramp(s, 1.4, 2.8); if (f > 0) { path([[248, 184], [250 + 28 * f, 184 + 38 * f]]); ink('176,40,50', 0.95, 7); path([[249, 185], [250 + 28 * f, 184 + 38 * f]]); ink('236,110,100', 0.6, 1.6); } poly([[250, 220], [350, 214], [366, 236], [350, 258], [258, 262], [240, 242]], '#5a5470', STONE, 1, 1.5); ell(303, 238, 48, 15); fill('#201626'); ink(STONE, 0.8, 1.1); ell(303, 238 + 5 * (1 - k), 47 * Math.min(1, k * 1.6 + 0.05), 14 * Math.min(1, k * 1.6 + 0.05)); fill('#9a2634'); for (let n = 0; n < 2; n++) { const t = (now * 0.3 + n / 2) % 1; ell(292, 236, 6 + t * 26, 2 + t * 8); ink('240,150,140', k * (1 - t), 1); }
    },
    name({ s, now }) { sky(1); const k = ramp(s, 0.2, 5.4); haze(200, 60, 300, 170, 1.1, WARM); theOne(200, 34, 0.5, now); g.fillStyle = '#2b2d48'; g.fillRect(L, 216, R - L, 500); seg(L, 216, R, 216, STONE, 0.9, 1.4); bloody(120, 226, 200, 40, now); haze(200, 142, 230, 52, 0.7 * k, GOLD); for (let r = 0; r < 2; r++) for (let n = 0; n < 9; n++) { const m = r * 9 + n, q = ease(cl(k * 18 - m)), x = 72 + n * 32, y = 124 + r * 40; if (q > 0) { glyph(x, y, 12, m * 7 + 5, '255,226,156', q, 2.7); if (q < 1) haze(x, y, 20, 20, 2 * (1 - q), BRIGHT); } } },
    sun({ s, now }) { K.sky(0.6); T.day(0.18); const k = ramp(s, 0.2, 4); haze(200, 96, 330, 210, 1.3 * k, '255,190,110'); G.sun(200, 96, 60, now, 1); ell(200, 96, 60, 60); fill('rgba(226,128,44,0.62)'); fade(k, () => angel(200, 96, now, 1, 1.25)); hills(228, L, R, 0.9); ground(240, '#2a2a40'); const c = ramp(s, 3, 6); flock(now, 15, (n, [u, v]) => { const e = n % 2 ? 1 : -1; return [200 + e * (110 + u * 170 + (n % 5) * 14), 40 + v * 150, 0.9 + u * 0.5]; }); for (let n = 0; n < 4; n++) { const t = (now * 0.16 + n / 4) % 1; for (const e of [0, Math.PI]) { g.beginPath(); g.arc(200, 96, 66 + t * 130, e - 0.42, e + 0.42); ink('255,236,190', c * 0.9 * Math.sin(Math.PI * t), 1.8); } } },
    birds({ s, now }) {
      // 天上的鸟从四面八方飞过来，盘成一大圈，一层一层落到光秃的山冈上
      sky(1); haze(200, 60, 280, 150, 0.7, '255,190,110'); hills(176, L, R, 0.8); ground(190, '#282740'); poly([[-430, 340], [-430, 232], [-120, 226, 40, 212], [200, 190, 330, 208], [520, 230, R + 10, 224], [R + 10, 340]], '#383550', STONE, 0.9, 1.4); const k = ramp(s, 0, 6); flock(now, 44, (n, [u, v]) => { const t = (n / 44) * TAU + now * 0.12, r = 0.45 + v * 0.55, X = 200 + Math.cos(t) * 190 * r, Y = 98 + Math.sin(t) * 72 * r, e = n % 2 ? 1 : -1, q = ease(cl(k * 1.5 - u * 0.5)); return [lerp(200 + e * (330 + u * 240), X, q), lerp(20 + v * 60, Y, q), 0.7 + v * 0.55]; });
    },
    war({ s, now }) {
      // 一边是兽、众王和暗红的军队，一边是白马和白色的军队
      sky(0.9); hills(156, L, R, 0.7); ground(164, '#241f36'); const k = ramp(s, 0, 5); haze(60, 120, 220, 150, 1.2, WARM); haze(360, 180, 220, 120, 0.8, WRATH); for (const [x, y, z] of [[-20, 176, 0.8], [36, 180, 0.8], [-90, 200, 1], [-30, 252, 1.1], [44, 256, 1.1], [-170, 190, 0.9], [-260, 230, 1.1]]) { const X = x - 90 * (1 - k); mount(X, y, z, now, k < 0.98 ? now * 3 + x : 0.6); light(X - 4 * z, y - 48 * z, 4 * z, OURS, 1); } rider(lerp(30, 104, k), 222, 1.35, now, k < 0.98 ? now * 3 : 0.6); beast(lerp(470, 330, k), 214, 0.74, now, { open: 1 }); for (let n = 0; n < 9; n++) light(lerp(420, 232, k) + (n % 5) * 26 + (n > 4 ? 12 : 0), 232 + (n > 4 ? 14 : 0), 5, PURPLE, 1); for (let n = 0; n < 60; n++) { const [u, v] = RND[n + 40]; light(lerp(480, 240, k) + u * 340, 250 + v * 26, 3.4, '236,96,84', 0.95); }
    },
    caught({ s, now }) {
      // 粗铁链一圈一圈绕住兽的脚；旁边一点冒充的光也被圈住；众王的光散开
      sky(0.9); hills(150, L, R, 0.7); ground(158, '#241f36'); const k = ramp(s, 0.6, 5); haze(60, 70, 200, 150, 1, WARM); angel(66, 78, now, 1, 1.15); beast(236, 236, 1, now, { open: 0.7 * (1 - k) }); const chain = (P, q) => { const N = P.length - 1; for (let n = 0; n < N * q; n++) { const [x, y] = P[n], [u, v] = P[n + 1], r = Math.atan2(v - y, u - x); ell(x, y, 5.4, n % 2 ? 1.6 : 3.4, r); ink('24,30,46', 1, 4); ell(x, y, 5.4, n % 2 ? 1.6 : 3.4, r); ink('196,208,232', 1, 2); } }; const A = []; for (let n = 0; n <= 90; n++) { const t = n / 90; A.push([lerp(86, 160, cl(t * 4)) + (t > 0.25 ? (1 - Math.cos((t - 0.25) * 16.8)) * 74 : 0), lerp(104, 214, cl(t * 4)) + (t > 0.25 ? Math.sin((t - 0.25) * 16.8) * 10 + (t - 0.25) * 28 : 0)]); } chain(A, k); light(352, 228, 9, '232,104,130', 1); const B = []; for (let n = 0; n <= 20; n++) B.push([352 + Math.cos((n / 20) * TAU) * 27, 250 + Math.sin((n / 20) * TAU) * 9]); chain(B, ramp(s, 3.4, 6)); for (let n = 0; n < 9; n++) light(lerp(210 + n * 20, n % 2 ? 420 + n * 30 : -20 - n * 24, ramp(s, 1.6, 6)), 262 - (n % 3) * 5, 4.4, PURPLE, 0.9);
    },
    lake({ s, now }) {
      // 天边一大片火湖；兽和那一点光变小，落进火里不见了
      sky(0.6); hills(128, L, R, 0.6); ground(136, '#1e1a2c'); const k = ramp(s, 0.6, 5); lake(now, { y: 190, w: 620, h: 30, x: 210 }); smoke(210, 170, 230, 130, now, 0.5, '130,90,96', 16); const q = cl(k * 1.02), X = lerp(60, 214, q), Y = lerp(250, 190, q) - Math.sin(Math.PI * q) * 90; fade(1 - ramp(q, 0.86, 1), () => { beast(X, Y + 20, lerp(0.7, 0.24, q), now, { open: 0.4 }); light(X + lerp(70, 28, q), Y + 10, lerp(6, 3, q), '214,96,120', 1); }); if (k > 0.96) for (let n = 0; n < 3; n++) { const t = (now * 0.16 + n / 3) % 1; ell(214, 192, 10 + t * 90, 2 + t * 13); ink('255,214,130', 0.7 * (1 - t), 1.3); } poly([[-430, 340], [-430, 262], [-60, 246, 90, 262], [240, 276, 420, 258], [600, 246, R + 10, 262], [R + 10, 340]], '#2c2840', STONE, 0.8, 1.3);
    },
    rest({ s, now }) {
      // 战场静下来：地上只剩倒着的矛和盾，鸟一群群落在地上；远处白马站着
      sky(1); haze(76, 110, 200, 140, 1.1, WARM); hills(156, L, R, 0.7); ground(164, '#28263c'); rider(74, 182, 1.1, now, 0.6); sword(24, 206, 90, 0.95, 0.06); for (const [x, y, r] of [[176, 236, 0.1], [262, 214, -0.16], [330, 250, 0.2], [230, 262, -0.06], [-80, 240, 0.12], [-190, 220, -0.1], [480, 236, 0.1], [610, 224, -0.14]]) at(x, y, r, () => { seg(-46, 0, 40, 0, '70,46,22', 1, 4); seg(-46, 0, 40, 0, '176,130,80', 1, 2.4); poly([[38, -4], [58, 0], [38, 4]], '#8a96b4', '230,238,255', 1, 1.1); }); const k = ramp(s, 0.4, 6); for (let n = 0; n < 24; n++) { const [u, v] = RND[n * 2 + 60], x = 150 + ((n * 0.618) % 1) * 250 - (n % 6 === 0 ? 260 : 0) + (n % 6 === 1 ? 260 : 0), y = 206 + v * 58, q = ease(cl(k * 1.6 - u * 0.6)), z = 0.9 + v * 0.3; if (q < 0.97) { G.bird(x + (1 - q) * (90 + u * 120), y - (1 - q) * (130 + v * 80), z, now * 3 + n * 2); continue; } const d = n % 2 ? 1 : -1, p = Math.max(0, Math.sin(now * 1.3 + n * 2.1)) * 0.3; at(x, y, 0, () => { g.scale(z * d, z); seg(-2, 0, -3, 6, '230,190,120', 1, 1.3); seg(3, 0, 3, 6, '230,190,120', 1, 1.3); at(0, 0, p, () => { shape([[-19, 3], [-10, -7, 2, -9], [8, -10, 9, -14], [13, -18, 17, -13], [22, -11], [16, -9], [14, 0, 2, 2], [-8, 4, -19, 3]]); g.closePath(); fill('#2c3a66'); ink(PALE, 1, 1.2); shape([[-13, 1], [-4, -5, 6, -3]]); ink(PALE, 0.6, 1); }); }); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
