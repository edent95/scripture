// 《启示录》第 13 章的画面：海里上来的兽、地里上来的兽、兽的像、印记和数目。
// 第一只兽照经文各部分画：豹的身子、熊的脚、狮子的口，七个头，十只角，十条窄金额带戴在角上；名号画成看不清的划痕。第二只：两只角像羔羊的角，吐出龙的舌头。
// 印记只画成光点旁边一块小小的黑红印，不画手和额头；数目只照经文写的 600、60、6，不说是谁。属于上帝的人 = 白光，住在地上的人 = 各国的颜色。
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { STONE, WOOD } from './luke-1.js';
import { ANGEL, EVIL, NATIONS, PURPLE, RND, WARM } from './revelation-1.js';
import { wyrm } from './revelation-12.js';

const SAINT = '248,250,255', RED = '255,112,84';

export const BEATS = [
  { at: '看见一只兽从海里上来', set: 'sea', dur: 8, p: {} },
  { at: '这兽像豹', set: 'look', dur: 8, p: {} },
  { at: '自己的宝座和大权柄都给了它', set: 'given', dur: 7.5, p: {} },
  { at: '那致命伤医好了', set: 'wound', dur: 8, p: {} },
  { at: '他们拜龙', set: 'bowed', dur: 7.5, p: {} },
  { at: '又有一张说大话的嘴给了它', set: 'boast', dur: 7.5, p: {} },
  { at: '又准它跟圣徒', set: 'saints', dur: 7.5, p: {} },
  { at: '名字没有写在生命册上', set: 'book', dur: 7.5, p: {} },
  { at: '谁有耳朵', set: 'hear', dur: 7, p: { chain: 0 } },
  { at: '谁该被掳去', set: 'hear', dur: 7.5, p: { chain: 1 } },
  { at: '另一只兽从地里上来', set: 'earth', dur: 7.5, p: {} },
  { at: '行使那只兽的全部权柄', set: 'agent', dur: 7.5, p: { fire: 0 } },
  { at: '叫火从天上降到地上', set: 'agent', dur: 7.5, p: { fire: 1 } },
  { at: '给那受了刀伤却活过来的兽造一个像', set: 'image', dur: 7.5, p: { made: 1 } },
  { at: '把气息给兽的像', set: 'image', dur: 7.5, p: { made: 1, alive: 1 } },
  { at: '受一个印记', set: 'mark', dur: 7.5, p: {} },
  { at: '谁也不能买', set: 'market', dur: 7.5, p: {} },
  { at: '或它名字的数目', set: 'letters', dur: 7.5, p: {} },
  { at: '它的数目是六百六十六', set: 'count', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { hear: { chain: 0 }, agent: { fire: 0 }, image: { made: 0, alive: 0 } });

/** 两只兽：14 章也用 */
export const beasts13 = (K) => {
  const { g, at, ell, fill, ink, path, seg } = K, V = wyrm(K), { fade, shape, poly, haze, B, wbody } = V;
  const SKIN = { live: { c: '#a87c36', d: '#7c5826', b: '#d8b070', e: '255,226,150', spot: '66,38,18', horn: '#c8b08a', maw: '#5a1418' }, stone: { c: '#6c7288', d: '#50566c', b: '#868ca4', e: '222,228,244', spot: '60,66,86', horn: '#8a90a8', maw: '#343a4e' } };
  const spots = (F, N, C, r) => { for (let n = 0; n < N; n++) { const P = F(n); if (P) { ell(P[0], P[1], r, r * 0.82); ink(C.spot, 1, r * 0.55); } } };
  /** 狮子的口长在豹的头上，朝 +x；horns = 这个头上的角 */
  const jaw = (now, C, { open = 0.6, horns = 1, wound = 0, scar = 0 } = {}) => {
    for (let n = 0; n < horns; n++) { const a = horns > 1 ? -0.55 + n * 0.75 : -0.15; B.horn(-4 + n * 11, -17, a, 36, 5.4, 0.12, C.horn, C.e); at(-4 + n * 11, -17, a, () => { poly([[-5.2, -9], [5.2, -10.4], [5, -15.4], [-4.8, -14]], '#d9a441', '255,246,212', 1, 1); }); }
    if (open > 0.05) { path([[6, 4], [38, 2], [33, 8 + open * 24], [6, 12 + open * 10]]); g.closePath(); fill(C.maw); }
    at(4, 7, open * 0.62, () => { shape([[-6, 1], [16, 5, 32, 2], [38, 8, 31, 14], [12, 18, -8, 11]]); g.closePath(); fill(C.d); ink(C.e, 1, 1.4); if (open > 0.15) for (const d of [16, 23, 30]) B.spike(d, 3.6, 0.05, d === 30 ? 11 : 6, 2.4, '#f6ecd2'); });
    for (const m of [0, 1, 2, 3, 4]) shape([[-16 - (m % 2) * 5, -12 + m * 6], [-24 - (m % 2) * 7, -8 + m * 6, -30, -2 + m * 6]]), ink(C.e, 0.8, 1.6);
    shape([[-18, -12], [-6, -26, 13, -20], [22, -14, 36, -12], [46, -6, 41, 4], [26, 10, 4, 8], [-18, 12, -18, -12]]); g.closePath(); fill(C.c); ink(C.e, 1, 1.7); if (open > 0.15) for (const d of [22, 29, 36]) B.spike(d, 4, Math.PI, d === 36 ? 11 : 6, 2.4, '#f6ecd2');
    ell(-9, -20, 6, 6); fill(C.d); ink(C.e, 1, 1.3); shape([[35, -11], [45, -9, 41, -3]]); g.closePath(); fill('#1a1016'); path([[13, -13], [19, -10], [25, -10]]); ink('24,10,12', 1, 3); path([[14, -11.6], [19, -9], [24, -9]]); ink('255,206,96', 1, 1.6); for (let m = 0; m < 5; m++) ell(-8 + m * 6, -4 + (m % 2) * 6, 1.8, 1.5), ink(C.spot, 1, 1.4); for (const d of [0, 4]) seg(30, -2 + d, 20, d * 1.6, C.e, 0.5, 0.8);
    for (let m = 0; m < 6; m++) seg(-3 + m * 3.4, -16.6 + (m % 3) * 0.6, -1.4 + m * 3.4 - (m % 2) * 2.4, -11.8, '60,10,16', 1, 1.3);
    if (wound > 0.01) { path([[-14, 6], [-8, -4], [-10, -10], [2, -22]]); ink('30,4,10', wound, 7); path([[-14, 6], [-8, -4], [-10, -10], [2, -22]]); ink('214,50,44', wound, 3); } if (scar > 0.01) { path([[-14, 6], [-8, -4], [-10, -10], [2, -22]]); ink('255,238,214', scar, 1.8); for (const [x, y] of [[-11, 1], [-9, -7], [-4, -16]]) seg(x - 4, y - 2, x + 4, y + 2, '255,238,214', scar, 1.4); }
  };
  const HX = [1, 1, 2, 2, 2, 1, 1];
  /** 熊的腿和脚：粗、毛、长爪 */
  const paw = (x, y, sw, C, z = 1) => at(x, y, sw, () => { g.scale(z, z); shape([[-17, 0], [-18, 26, -14, 44], [-22, 54, -18, 58], [6, 60, 24, 57], [26, 47, 13, 42], [14, 22, 17, 0]]); g.closePath(); fill(C === SKIN.stone ? '#5c6278' : '#4e382c'); ink(C === SKIN.stone ? C.e : '236,200,166', 1, 1.6); for (let n = 0; n < 7; n++) seg(-13 + (n % 3) * 9, 10 + n * 5, -15 + (n % 3) * 9, 17 + n * 5, '236,200,166', 0.55, 1); for (let n = 0; n < 5; n++) B.spike(-10 + n * 8, 56, Math.PI - 0.35, 13, 2.6, C === SKIN.stone ? '#a4aac0' : '#efe2c6', '90,60,40'); });
  /** 海里上来的兽：脚底在 y=0，朝右；fallen = 第三个头受伤垂下，heal = 伤口长好 */
  const beast = (x, y, k, now, { dir = 1, a = 1, open = 0.5, step = 0, tone = 'live', hurt = 0, heal = 0, glow = 0.8 } = {}) => fade(a, () => at(x, y, 0, () => {
    const C = SKIN[tone], t = tone === 'stone' ? 0 : now, w = (p) => Math.sin(now * 2.4 + p) * 0.16 * step; g.scale(k * dir, k); if (glow) haze(0, -100, 210, 150, glow, tone === 'stone' ? '150,164,210' : '226,120,50');
    wbody((q) => [-66 - q * 78 + Math.sin(q * 5 + t) * 9, -92 + Math.sin(q * 4.6) * -34 + q * 60], (q) => 7 - q * 3, t, { c: C.c, belly: C.b, rim: C.e, N: 16, spine: 0 });
    paw(-40, -56, 0.12 + w(0), C); paw(44, -56, -0.12 + w(2), C);
    shape([[-76, -72], [-78, -112, -36, -112], [0, -104, 34, -118], [78, -118, 78, -78], [70, -46, 30, -48], [0, -40, -34, -46], [-68, -44, -76, -72]]); g.closePath(); fill(C.c); ink(C.e, 1, 2); spots((n) => { const [u, v] = RND[n + 140], q = Math.floor(n / 13), X = -70 + (n % 13) * 11.6 + (q % 2) * 6 + u * 4, Y = -110 + q * 10.5 + v * 4; return (X / 72) ** 2 + ((Y + 79) / 31) ** 2 < 1 ? [X, Y] : null; }, 91, C, 3.5); shape([[-66, -56], [-40, -46, 0, -44], [40, -50, 66, -58]]); ink(C.b, 0.9, 3);
    paw(-56, -58, -0.05 + w(3), C); paw(58, -58, 0.08 + w(1), C);
    for (const n of [0, 6, 1, 5, 2, 4, 3]) { const e = (n - 3) / 3, h = n === 2 ? hurt * (1 - heal) : 0, A = lerp(-2.25 + n * 0.41, 0.95, h * 0.62) + Math.sin(t * 0.8 + n * 1.4) * 0.04, len = 80 + (n % 2) * 40, bx = 52 - e * 4, by = -94 + e * 12, ex = bx + Math.cos(A) * len, ey = by + Math.sin(A) * len; const N = (q) => { const m = Math.sin(Math.PI * q) * 11 * (n < 3 ? -1 : 0.7); return [lerp(bx, ex, q) + Math.sin(A) * m, lerp(by, ey, q) - Math.cos(A) * m]; }; wbody(N, (q) => 14 - 4 * q, t, { c: C.c, belly: C.b, rim: C.e, N: 10, spine: 0 }); for (let m = 1; m < 6; m++) { const [X, Y] = N(m / 6.5); ell(X + (m % 2 ? 4 : -4), Y - 2, 2.6, 2.2); ink(C.spot, 1, 1.6); } at(ex, ey, lerp(-0.55 + n * 0.17, 1.2, h) + Math.sin(t * 0.9 + n) * 0.05, () => { g.scale(0.7, 0.7); jaw(t, C, { open: cl(open * (tone === 'stone' ? 1 : 0.7 + 0.5 * Math.sin(now * 1.1 + n * 1.7) ** 2)) * (1 - h * 0.8), horns: HX[n], wound: n === 2 ? hurt * (1 - heal) : 0, scar: n === 2 ? Math.max(heal * hurt, tone === 'stone' ? 1 : 0) : 0 }); }); } }));
  /** 地里上来的兽：深色的身子，两只小弯角像羔羊，嘴里是龙的分叉舌头 */
  const second = (x, y, k, now, { dir = 1, a = 1, open = 0.6, step = 0 } = {}) => fade(a, () => at(x, y, 0, () => { const E = '232,176,216', C = '#4a3050', D = '#362240', w = (p) => Math.sin(now * 2.4 + p) * 0.16 * step; g.scale(k * dir, k); haze(0, -60, 130, 90, 0.8, '180,70,130'); const leg = (X, q, c) => at(X, -40, q, () => { shape([[-11, -6], [-10, 16, -7, 32], [-9, 40, 8, 40], [7, 30, 11, -6]]); g.closePath(); fill(c); ink(E, 1, 1.4); seg(0, 34, 0, 40, E, 0.9, 1.2); }); leg(-34, 0.1 + w(0), D); leg(34, -0.1 + w(2), D); shape([[-58, -66], [-60, -96, -24, -98], [16, -94, 46, -104], [66, -88, 58, -58], [34, -32, -10, -34], [-50, -30, -58, -66]]); g.closePath(); fill(C); ink(E, 1, 1.8); for (let n = 0; n < 30; n++) { const [u, v] = RND[n + 60], X = -48 + u * 98, Y = -90 + v * 48; g.beginPath(); g.arc(X, Y, 5, 0.3, 2.9); ink(E, 0.35, 1.1); } leg(-44, -0.06 + w(3), C); leg(46, 0.06 + w(1), C); at(66, -104, 0.1 + Math.sin(now) * 0.03, () => { const j = open; if (j > 0.1) { path([[4, 6], [30, 6], [27, 12 + j * 10], [4, 12]]); g.closePath(); fill('#5a1024'); const q = Math.sin(now * 3) * 3; path([[10, 9], [28, 12], [46, 9 + q]]); ink('255,96,110', 1, 2.4); seg(46, 9 + q, 56, 4 + q, '255,96,110', 1, 1.8); seg(46, 9 + q, 56, 14 + q, '255,96,110', 1, 1.8); } at(2, 8, j * 0.5, () => { shape([[-6, 0], [12, 4, 28, 1], [32, 7, 24, 10], [6, 12, -8, 6]]); g.closePath(); fill(D); ink(E, 1, 1.3); }); shape([[-22, 12], [-24, -16, -4, -20], [16, -16, 32, -4], [36, 4, 28, 7], [10, 10, -4, 12], [-14, 20, -22, 12]]); g.closePath(); fill(C); ink(E, 1, 1.6); seg(9, -6, 17, -3, '255,206,96', 1, 2.2); shape([[-14, -10], [-28, -12, -32, -2], [-22, 0, -13, -4]]); g.closePath(); fill(D); ink(E, 1, 1.2); for (const [X, z] of [[-8, 1], [2, 0.92]]) at(X, -17, 0, () => { g.scale(z, z); shape([[-4, 1], [-6, -14, -15, -15], [-22, -13, -20, -6], [-19, -11, -14, -10], [-7, -8, -3 + 7, 0]]); g.closePath(); fill('#e6d6b8'); ink('255,246,224', 1, 1.2); }); }); }));
  return { ...V, beast, second, jaw, paw };
};

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, water } = K, V = beasts13(K);
  const { G, beast, bolt, chain, cloud, crack, dragon, fade, flame, god, gone, haze, homes, lamb, papyrus, poly, second, shape, smoke, stand, sword, temple, words, box } = V;
  const crowd = (now, n, F, a = 1) => { for (let m = 0; m < n; m++) { const P = F(m); light(P[0], P[1] + Math.sin(now * 1.6 + m) * 0.7, P[2] || 5, P[3] || NATIONS[m % 6], a); } };
  /** 往前伏下去的光：站着时圆，伏下时低一点、扁一点 */
  const bowing = (x, y, r, c, d, e) => { haze(x, y, r * 4, r * 3, 0.7, c); ell(x + e * 5 * d, y + r * 0.7 * d, r * (1 + 0.45 * d), r * (1 - 0.45 * d)); fill(`rgb(${c})`); };
  /** 前景的海面，盖住兽没出水的部分 */
  const front = (y, now) => { const P = []; for (let x = L; x <= R; x += 10) P.push([x, y + Math.sin(x * 0.03 + now * 0.9) * 5 + Math.sin(x * 0.011 - now * 0.6) * 4]); path(P); g.lineTo(R, 900); g.lineTo(L, 900); g.closePath(); fill('#13264c'); path(P); ink('206,228,255', 1, 1.8); for (let r = 1; r < 6; r++) { path(P.map(([x, q], n) => [x, q + r * 13 + Math.sin(n * 0.4 + r * 2 + now) * 2.4])); ink('160,192,240', 0.55, 1.2); } };
  const markOn = (x, y, a, z = 1) => fade(a, () => at(x, y, 0.1, () => { g.scale(z, z); shape([[-4, -1], [-4, -4.4, 0, -4], [5, -3.6, 4, 0.4], [3.6, 4.4, -0.6, 4], [-4.6, 3.6, -4, -1]]); g.closePath(); fill('#5a0f18'); ink('255,140,110', 1, 0.9); path([[-2, -1.4], [-0.4, 1.4], [0.4, -1.8], [2, 1]]); ink('255,190,160', 1, 0.9); }));
  /** 一堆数数用的小石子 */
  const pebble = (x, y, r, a, c = '#8f98b4') => fade(a, () => { shape([[x - r, y], [x - r * 0.9, y - r * 0.9, x, y - r * 0.86], [x + r, y - r * 0.8, x + r, y + r * 0.1], [x + r * 0.7, y + r * 0.8, x - r * 0.1, y + r * 0.76], [x - r * 0.95, y + r * 0.7, x - r, y]]); g.closePath(); fill(c); ink('240,244,255', 1, 1.1); });
  /** 一片写字用的碎陶 */
  const shard = (x, y, w, h, c = '#9a5e3c') => { haze(x, y, w * 0.9, h * 0.9, 0.7, '240,170,110'); poly([[x - w / 2, y - h * 0.42], [x - w * 0.18, y - h / 2], [x + w * 0.2, y - h * 0.44], [x + w / 2, y - h * 0.34], [x + w * 0.44, y + h * 0.1], [x + w * 0.5, y + h * 0.42], [x + w * 0.1, y + h / 2], [x - w * 0.3, y + h * 0.42], [x - w * 0.47, y + h * 0.3], [x - w * 0.44, y - h * 0.04]], c, '255,220,176', 1, 1.6); };
  const PEN = '34,16,12', st = (P, a = 1, w = 3) => { path(P); ink(PEN, a, w); }, sv = (P, a = 1, w = 3) => { shape(P); ink(PEN, a, w); };
  return {
    sea({ s, now }) {
      const k = ramp(s, 0.4, 5.6); sky(0.5); haze(200, 180, 280, 130, 0.9 * k, '200,60,40'); water(0, 5, 0.3, 176); beast(176, lerp(420, 268, k), 1.02, now, { open: 0.7 * ramp(s, 3, 5) }); front(lerp(226, 238, k), now); for (let n = 0; n < 40; n++) { const [u, v, w] = RND[n + 12], t = (now * 0.5 + w) % 1; ell(80 + u * 210 + (u - 0.5) * t * 60, lerp(236, 190 + v * 30, Math.sin(Math.PI * t)), 2.4, 2.4); fill(`rgba(230,242,255,${0.9 * (1 - t) * ramp(s, 0.6, 2)})`); }
    },
    look({ s, now }) {
      // 镜头从豹的身子、熊的脚移到狮子的口
      const k = ramp(s, 0.6, 5.8); sky(0.4); haze(200, 160, 260, 170, 0.8, '200,60,40'); g.save(); const z = 2.0, x = lerp(150, 262, k), y = lerp(196, 122, k); g.translate(200, 146); g.scale(z, z); g.translate(-x, -y); poly([[-600, 232], [900, 232], [900, 700], [-600, 700]], '#4a3e3c', '236,204,160', 1, 1); beast(176, 236, 0.86, now, { open: 0.25 + 0.75 * k, step: 0.5 * (1 - k), glow: 0.4 }); g.restore();
    },
    given({ s, now }) {
      const k = ramp(s, 0.8, 4.8); sky(0.5); haze(100, 180, 220, 150, 0.9, '200,40,30'); hills(200, L, R, 0.4); G.ground(224, '#2a2232'); dragon(38, 222, 0.72, now, { reach: 0.6, open: 0.4 }); beast(346, 262, 0.66, now, { dir: -1, open: 0.4 }); const X = lerp(130, 218, k); at(X, 256, 0, () => { g.scale(1, 1); haze(0, -26, 60, 50, 1, '232,60,44'); box(-24, -58, 48, 44, '#3a1a26', RED, 1, 1.5); box(-30, -18, 60, 12, '#4a2030', RED, 1, 1.5); box(-34, -6, 68, 8, '#3a1a26', RED, 1, 1.5); for (const e of [-1, 1]) { box(e * 27 - 4, -66, 8, 52, '#4a2030', RED, 1, 1.3); box(e * 27 - 6, -70, 12, 6, '#5a2434', RED, 1, 1.2); } box(-16, -50, 32, 28, '#5a2434', RED, 0.8, 1); }); words(120, 150, 268, 150, k, now, RED, { bend: -34, n: 16, r: 2.4 });
    },
    wound({ s, now }) {
      // 一个头垂着，伤口开着；伤口合上，头抬起来；地上的人都跟过来
      const h = ramp(s, 2.2, 5); sky(0.5); haze(200, 150, 260, 160, 0.8, '200,60,40'); fade(ramp(s, 4.6, 7), () => { hills(200, L, R, 0.4); G.ground(222, '#2a2636'); }); const w = ramp(s, 4.6, 7); V.cam(1 - w, lerp(326, 268, h), lerp(152, 100, h), 1.9, () => beast(186, 258, 1.06, now, { hurt: 1, heal: h, open: 0.3 + 0.4 * h })); crowd(now, 34, (m) => { const [u, v] = RND[m + 80], e = m % 2 ? 1 : -1; return [200 + e * lerp(300 + u * 120, 60 + u * 190, w), 262 + v * 24, 5]; });
    },
    bowed({ s, now }) {
      const d = ramp(s, 1.2, 4.4); sky(0.5); haze(200, 130, 280, 150, 1, '200,50,34'); poly([[L, 214], [-60, 206], [30, 176], [120, 170], [200, 176], [290, 172], [390, 180], [460, 206], [R, 214], [R, 700], [L, 700]], '#332636', '236,180,150', 0.9, 1.4); dragon(76, 146, 0.62, now, { open: 0.5 }); beast(306, 184, 0.66, now, { open: 0.5 }); for (let n = 0; n < 46; n++) { const [u, v] = RND[n + 8], x = -150 + ((n * 0.618) % 1) * 700, y = 212 + (n % 4) * 20 + v * 6; bowing(x, y, 5.6, NATIONS[n % 6], d, x < 200 ? 1 : -1); if (n % 4 === 0) words(x, y - 8, x < 200 ? 110 : 330, 130, d, now + u * 3, WARM, { a: d * 0.8, bend: -14, n: 6 }); }
    },
    boast({ s, now }) {
      // 红色的大话往天上冲，打在云上那座发光的帐幕前面
      const k = ramp(s, 0.6, 5); sky(0.6); god(320, 10, 180, now, 1); for (let n = 0; n < 9; n++) cloud(210 + n * 38, 86 + (n % 2) * 8, 42, n, 1, ANGEL); crowd(now, 9, (m) => [240 + m * 20, 62 - (m % 3) * 9, 4.6, m % 2 ? ANGEL : LAMP]); poly([[286, 74], [292, 40], [320, 24], [348, 40], [354, 74]], '#d8c49a', '255,250,230', 1, 1.6); poly([[312, 74], [314, 48], [326, 48], [328, 74]], '#fff0c8', '255,250,230', 1, 1.2); for (const x of [300, 340]) seg(x, 36, x - (320 - x) * 0.1, 74, '150,110,60', 0.7, 1.2); hills(210, L, R, 0.4); G.ground(226, '#2a2232'); beast(96, 262, 0.98, now, { open: 1 }); for (let n = 0; n < 44; n++) { const [u, v, w] = RND[n * 3 % 400], t = (now * 0.24 + w) % 1; if (t > k) continue; const x = lerp(292, 330 + (u - 0.5) * 90, t), y = lerp(182 + (v - 0.5) * 16, 88, t) - Math.sin(Math.PI * t) * 12, r = 1.6 + u * 2; shape([[x - r * 2.4, y + r], [x - r, y - r, x + r * 2, y - r]]); ink('255,112,84', 0.95 * Math.min(1, (1 - t) * 3), 1.4 + r * 0.7); }
    },
    saints({ s, now }) {
      // 白光一点点灭掉；各国的光都归到兽脚下
      const k = ramp(s, 0.6, 5.4); sky(0.5); haze(110, 160, 240, 150, 1, '200,50,34'); hills(204, L, R, 0.4); G.ground(222, '#2a2434'); beast(lerp(60, 118, k), 258, 1, now, { open: 0.9, step: 1 - k * 0.6 }); for (let n = 0; n < 22; n++) { const [u, v] = RND[n + 50], x = 252 + ((n * 0.618) % 1) * 150 + u * 6, y = 170 + (n / 22) * 88 + v * 12, o = n % 7 === 6 ? 0 : cl(k * 2.2 - (x - 250) / 130); light(x, y, 6, SAINT, 1 - o); gone(x, y, 6, o); } crowd(now, 26, (m) => { const [u, v] = RND[m + 150], x0 = m % 2 ? -150 - u * 80 : 520 + u * 60; return [lerp(x0, -40 + ((m * 0.618) % 1) * 260, k), 266 + v * 20, 5]; });
    },
    book({ s, now }) {
      // 上面是生命册，羔羊在旁边，名字一行行亮着；底下的人都朝兽伏着，名字不在册上
      const k = ramp(s, 0.4, 3.4), d = ramp(s, 3, 5.4); sky(0.8); god(200, 40, 210, now, 1); papyrus(182, 78, 2.05, { open: 1, done: k, glow: 1.2 }); for (let r = 0; r < 6; r++) haze(182, 44 + r * 13, 80, 8, 0.8 * cl(k * 6 - r) * (0.7 + 0.3 * Math.sin(now * 1.3 + r)), '255,206,110'); lamb(330, 116, 0.82, now, {}); for (let n = 0; n < 9; n++) cloud(-60 + n * 64, 138 + (n % 2) * 8, 46, n, 1, ANGEL); hills(212, L, R, 0.4); G.ground(224, '#241f30'); beast(200, 246, 0.5, now, { open: 0.5 }); for (let n = 0; n < 32; n++) { const [u, v] = RND[n + 90], e = n % 2 ? 1 : -1; bowing(200 + e * (70 + u * 230), 240 + v * 42, 5, NATIONS[n % 6], d, -e); }
    },
    hear({ s, now, p }) {
      // 一句话传到各家，一扇一扇窗亮起来；接着有人被锁链带走，刀悬着，灯还亮
      const c = p.chain, k = c > 0.02 ? 1 : ramp(s, 0.4, 5); sky(0.8 - 0.3 * c); god(200, -10, 190, now, 1 - 0.6 * c); hills(190, L, R, 0.7); G.ground(202, '#22283c'); for (let r = 0; r < 3; r++) for (let n = 0; n < 6; n++) { const x = -130 + n * 120 + (r % 2) * 56, y = 216 + r * 30, q = cl(k * 2.4 - Math.abs(x - 200) / 260 - r * 0.2); if (c > 0.6 && r > 0) continue; fade(r > 0 ? 1 - c : 1, () => { haze(x, y - 8, 50, 26, 1.1 * q * (1 - c), GOLD); homes(x, y, 0.62, now, 0.06 + 0.94 * q, n + r); if (c < 0.5) words(200, 0, x, y - 20, q, now + n * 0.7, WARM, { a: q * (1 - q * 0.3), bend: 10, n: 9 }); }); }
      if (c > 0.02) { const m = ramp(s, 0.6, 6); for (let n = 0; n < 5; n++) { const x = lerp(-20, 62, m) + n * 42, y = 254 + (n % 2) * 6; if (n < 4) chain((t) => [x + 6 + t * 34, y + 2 + Math.sin(Math.PI * t) * 9], c, 7, 3.2); light(x, y, 6.6, SAINT, c); haze(x, y, 34, 30, 0.8 * c, WARM); } fade(c, () => { const q = ramp(s, 1.4, 3), o = ramp(s, 3, 3.8); sword(lerp(330, 322, q), lerp(110, 168, q), 84, 1, Math.PI / 2 + 0.12); light(318, 262, 7.4, SAINT, 1 - o); gone(318, 262, 7.4, o); haze(318, 262, 44, 36, 0.9 * o, WARM); box(-6, 188, 14, 84, '#30375a', STONE, 1, 1.4); box(-60, 200, 56, 72, '#2a3050', STONE, 1, 1.4); for (let n = 0; n < 4; n++) box(-60 + n * 15, 193, 9, 8, '#30375a', STONE, 1, 1); }); }
    },
    earth({ s, now }) {
      const k = ramp(s, 0.8, 5); sky(0.5); haze(210, 200, 220, 120, 0.9 * k, '180,60,110'); hills(200, L, R, 0.6); g.fillStyle = '#3e3034'; g.fillRect(L, 216, R - L, 600); seg(L, 216, R, 216, '236,204,160', 1, 1.4); g.save(); g.beginPath(); g.rect(L, -400, R - L, 648); g.clip(); second(190, lerp(390, 250, k), 1.28, now, { open: ramp(s, 3.4, 5.4) }); g.restore(); const q = ramp(s, 0, 1.6); poly([[L, 700], [L, 262], [60, 258], [96, 246 - 8 * q], [120, 254], [148, 240 - 6 * q], [176, 256], [204, 244 - 8 * q], [236, 256], [262, 242 - 6 * q], [286, 256], [330, 260], [R, 262], [R, 700]], '#4a3a3a', '236,204,160', 1, 1.6); for (let n = 0; n < 24; n++) { const [u, v, w] = RND[n + 60], t = (now * 0.5 + w) % 1; pebble(100 + u * 190 + (u - 0.5) * 40 * t, 250 - Math.sin(Math.PI * t) * (24 + v * 30), 2.6 + v * 2, q * (1 - ramp(s, 4.6, 6)), '#6a5650'); } const o = ramp(s, 4, 6); for (let n = 0; n < 18; n++) { const t = (now * 0.5 + n / 18) % 1; ell(302 + t * 90, 128 + Math.sin(n * 2 + t * 4) * (8 + t * 20), 2.4, 2.4); fill(`rgba(255,96,84,${o * Math.sin(Math.PI * t)})`); }
    },
    agent({ s, now, p }) {
      const f = p.fire, d = f > 0.02 ? 1 : ramp(s, 1, 4.6); sky(0.5); haze(310, 130, 230, 160, 0.9, '200,60,40'); hills(204, L, R, 0.4); G.ground(214, '#2a2434'); beast(300, 226, 0.84, now, { dir: -1, open: 0.4 }); second(92, 246, 0.72, now, { dir: f > 0.5 ? 1 : 1, open: 0.9 }); for (let n = 0; n < 40; n++) { const [u, v] = RND[n + 28], x = -120 + ((n * 0.618) % 1) * 640, y = 252 + v * 34; if (Math.abs(x - 214) < 30 * f + 1) continue; bowing(x, y, 5.2, NATIONS[n % 6], d, x < 280 ? 1 : -1); void u; } if (f < 0.98) words(146, 172, 262, 118, d, now, RED, { a: 1 - f, bend: -20, n: 14, r: 2.4 });
      if (f > 0.02) { const k = ramp(s, 0.6, 2.6); const yb = lerp(-60, 262, k); for (const [w, c, d] of [[25, '#c8461e', 0], [16, '#f08a34', 2], [7.5, '#ffe0a0', 4]]) { const A = [], D = []; for (let y = -70; y <= yb; y += 9) { const q = 1 + 0.35 * cl((y - 180) / 80), e = Math.min(1, (yb - y) / 60 + 0.12 + k ** 8), W = w * q * e; A.push([214 + Math.sin(y * 0.045 - now * 2.4 + d) * 5 - W * (0.8 + 0.25 * Math.sin(y * 0.16 - now * 3 + d)), y]); D.push([214 + Math.sin(y * 0.045 - now * 2.4 + d) * 5 + W * (0.8 + 0.25 * Math.sin(y * 0.13 - now * 3.4 + d * 2)), y]); } if (A.length > 1) { path([...A, ...D.reverse()]); g.closePath(); g.save(); g.globalAlpha *= f * 0.94; fill(c); g.restore(); } } haze(214, 80, 70, 220, 0.9 * f * k, '255,140,60'); if (k > 0.95) { flame(214, 262, 56, 52, now, f, 3); haze(214, 240, 130, 70, 1.4 * f, '255,150,70'); } }
    },
    image({ s, now, p }) {
      // 石头的像一层层砌起来；后来它自己发红、吐出话来，不拜的几点白光灭了
      const m = p.made, v = p.alive, up = v > 0.02 ? 1 : ramp(s, 0.4, 5.4); sky(0.5); haze(200, 130, 200, 140, 0.9 * v, '220,50,40'); hills(204, L, R, 0.4); G.ground(216, '#2a2838'); box(118, 214, 176, 18, '#4a5068', STONE, 1, 1.5); box(106, 230, 200, 20, '#424860', STONE, 1, 1.5); for (let n = 0; n < 7; n++) seg(130 + n * 26, 230, 130 + n * 26, 250, STONE, 0.4, 1); const top = up > 0.99 ? -400 : lerp(216, 14, up); g.save(); g.beginPath(); g.rect(L, top, R - L, 220 - top); g.clip(); beast(186, 215, 0.82, now, { tone: 'stone', open: 0.5, glow: 0.7 }); g.restore(); if (v > 0.02) fade(v * (0.55 + 0.2 * Math.sin(now * 1.4)), () => { haze(216, 110, 120, 80, 1.6, '255,60,40'); }); if (up < 0.99 || v < 0.5) fade((1 - v) * (1 - ramp(s, 5.4, 6.6) * (v > 0.02 ? 1 : 1)), () => { for (const x of [92, 316]) { seg(x, 250, x, 40, WOOD, 1, 3.4); } for (const y of [60, 110, 160, 206]) seg(84, y, 324, y, WOOD, 0.9, 2.2); for (let n = 0; n < 6; n++) light(110 + n * 40, Math.max(40, top - 6 + (n % 2) * 5), 4.6, NATIONS[n % 6], 1); });
      if (v > 0.02) for (let n = 0; n < 70; n++) { const [a, b, w] = RND[n * 3 % 400], t = (now * 0.26 + w) % 1; const r = 1.4 + a * 1.8, X = lerp(250, 280 + a * 200, t), Y = lerp(100 + b * 40, 60 + b * 210, t); shape([[X - r * 2.4, Y + r * 0.6], [X - r, Y - r, X + r * 2, Y - r * 0.4]]); ink('255,112,84', v * Math.sin(Math.PI * t), 1.4 + r * 0.7); } for (let n = 0; n < 30; n++) { const [a, b] = RND[n + 95], x = -130 + ((n * 0.618) % 1) * 660, y = 260 + b * 24; if (n % 6 === 0) { const o = v * ramp(s, 1.6, 4.4); light(x, y, 6, SAINT, 1 - o); gone(x, y, 6, o); } else bowing(x, y, 5.2, NATIONS[n % 6], v, x < 200 ? 1 : -1); void a; } void m;
    },
    mark({ s, now }) {
      // 大的小的、富的穷的、戴锁链的，一个个走过印章底下，出来就带着一块黑红的印
      sky(0.6); hills(196, L, R, 0.5); G.ground(214, '#2a2838'); haze(200, 150, 130, 100, 0.9, '200,50,40'); beast(66, 212, 0.5, now, { open: 0.4 }); second(330, 226, 0.74, now, { dir: -1, open: 0.7 }); words(286, 146, 214, 176, ramp(s, 0.4, 2.4), now, RED, { bend: -10, n: 9, r: 2.2 }); const T = 1.5, ph = (now / T) % 1, hit = ph > 0.8 ? Math.sin(((ph - 0.8) / 0.2) * Math.PI) : 0; for (let n = -6; n < 12; n++) { const i = n - Math.floor(now / T), m = ((i % 6) + 6) % 6, e = ease(cl(ph / 0.7)), x = 200 + (n - 0 + e - 1) * 62, y = 250, past = n + e - 1 > 0.02 || (n === 0 + 0 && ph > 0.9), r = [5, 9.5, 7, 6, 7.6, 6.4][m]; if (m === 1 || m === 2) V.band?.(x, y - r - 2, r * 0.8); if (m === 3) { shape([[x - 7, y + 11], [x - 5, y + 18, x + 1, y + 18], [x + 8, y + 17, x + 8, y + 11]]); g.closePath(); fill('#6a4a34'); ink('230,196,150', 1, 1); } if (m === 5) chain((t) => [x - 11 + t * 22, y + 11 + Math.sin(Math.PI * t) * 6], 1, 6, 3); light(x, y, r, m === 2 || m === 1 ? PURPLE : NATIONS[m], 1); if (past) markOn(x, y - r - (m === 1 || m === 2 ? 17 : 11), 1, 2.1); }
      const Y = lerp(192, 228, hit); haze(200, Y - 16, 50, 44, 0.9, '255,170,120'); ring(200, Y - 32, 8, '216,150,100', 1, 5); ring(200, Y - 32, 8, '255,214,170', 0.7, 1); shape([[-24 + 200, Y], [-24 + 200, Y - 14, 188, Y - 20], [200, Y - 26, 212, Y - 20], [224, Y - 14, 224, Y]]); g.closePath(); fill('#8a5038'); ink('255,206,160', 1, 1.6); for (let m = 0; m < 5; m++) seg(184 + m * 8, Y - 13, 182 + m * 9, Y - 3, '255,206,160', 0.5, 1); poly([[182, Y], [218, Y], [216, Y + 5], [184, Y + 5]], '#5a0f18', RED, 1, 1.2); void s;
    },
    market({ s, now }) {
      // 带印的上前，秤、饼、油都给；没有印的白光走过来，摊子的板放下来，空着篮子走开
      sky(0.7); hills(180, L, R, 0.5); homes(20, 200, 0.9, now, 0.8); homes(380, 200, 0.9, now, 0.8, 2); homes(-140, 200, 0.9, now, 0.8, 1); homes(540, 200, 0.9, now, 0.8); G.ground(202, '#2c2a3a'); const c = ramp(s, 2.6, 4.4), w = ramp(s, 1, 3), q = ramp(s, 4.6, 7); for (const x of [96, 304]) box(x - 3, 88, 6, 140, '#5a3e2a', WOOD, 1, 1.3); shape([[82, 96], [140, 84, 200, 92], [260, 84, 318, 96], [320, 104, 316, 116], [258, 104, 200, 112], [142, 104, 84, 116], [80, 104, 82, 96]]); g.closePath(); fill('#5a4238'); ink('230,196,150', 1, 1.5); for (let n = 0; n < 24; n++) seg(88 + n * 9.8, 108 + Math.abs(Math.sin(n * 0.27)) * 2, 87 + n * 9.8, 118, '230,196,150', 0.6, 1); box(92, 196, 216, 36, '#5a4030', WOOD, 1, 1.5); for (const x of [128, 164, 200, 236, 272]) seg(x, 196, x, 232, WOOD, 0.5, 1); for (let n = 0; n < 6; n++) { ell(112 + (n % 3) * 15 + (n > 2 ? 7 : 0), 190 - (n > 2 ? 8 : 0), 8, 5); fill('#d09a58'); ink('255,232,190', 1, 1); } jar(272, 197, 28, 1); jar(292, 197, 22, 1); seg(200, 128, 200, 194, GOLD, 1, 2.4); const b = Math.sin(now * 0.9) * 0.06; at(200, 134, b, () => { seg(-32, 0, 32, 0, GOLD, 1, 2.4); }); for (const e of [-1, 1]) { const X = 200 + e * 32, Y = 134 + e * 32 * b; for (const f of [-9, 9]) seg(X, Y, X + f, Y + 30, GOLD, 0.8, 1); shape([[X - 11, Y + 30], [X, Y + 40, X + 11, Y + 30]]); g.closePath(); fill('#a8783a'); ink('255,240,200', 1, 1.2); }
      for (const [x, y, n] of [[116, 250, 0], [150, 256, 1], [60, 262, 3]]) { light(x, y, 7, NATIONS[n], 1); markOn(x, y - 14, 1, 1.2); poly([[x + 9, y + 3], [x + 12, y + 13], [x + 26, y + 13], [x + 29, y + 3]], '#8a6238', '255,226,170', 1, 1.1); for (let m = 0; m < 3; m++) { ell(x + 14 + m * 5, y + 1, 4, 3); fill('#d09a58'); ink('255,232,190', 1, 0.8); } } const X = lerp(lerp(400, 262, w), 346, q), Y = 256; light(X, Y, 7.4, SAINT, 1); poly([[X + 10, Y + 3], [X + 13, Y + 13], [X + 27, Y + 13], [X + 30, Y + 3]], '#4a3828', '255,226,170', 1, 1.2); ell(X + 20, Y + 3, 10, 2.6); fill('#1c1418'); ink('255,226,170', 1, 1); if (c > 0.01) { const yb = lerp(112, 230, c); shape([[222, 106], [264, 100, 308, 108], [312, yb - 30, 308, yb], [286, yb - 5, 264, yb], [242, yb + 4, 220, yb], [216, yb - 40, 222, 106]]); g.closePath(); fill('#5a4238'); ink('230,196,150', 1, 1.5); for (let m = 1; m < 5; m++) shape([[222 + m * 17, 106], [219 + m * 17, yb * 0.6 + 40, 222 + m * 17, yb - 2]]), ink('230,196,150', 0.35, 1.2); }
    },
    letters({ s, now }) {
      // 碎陶片上写着当时的字母，每个字母旁边放上几颗石子：一、二、三
      sky(0.5); g.fillStyle = '#4a3a34'; g.fillRect(L, 206, R - L, 600); seg(L, 206, R, 206, '236,204,160', 1, 1.6); for (let n = 0; n < 6; n++) seg(L, 222 + n * 15, R, 222 + n * 15, WOOD, 0.35, 1.1); haze(200, 120, 250, 120, 0.8, '240,180,110'); [[80, 0], [200, 1], [320, 2]].forEach(([x, n]) => { const a = ramp(s, 0.3 + n * 1.7, 1.4 + n * 1.7), q = ramp(s, 1.1 + n * 1.7, 2 + n * 1.7); shard(x, 112, 96, 112); if (n === 0) { st([[x - 20, 144], [x, 82], [x + 20, 144]], a, 5); st([[x - 13, 124], [x + 13, 124]], a, 4.4); } if (n === 1) { st([[x - 17, 144], [x - 17, 82]], a, 5); sv([[x - 17, 83], [x + 18, 82, x + 14, 100], [x + 10, 111, x - 17, 111], [x + 24, 111, x + 20, 129], [x + 16, 145, x - 17, 144]], a, 4.6); } if (n === 2) st([[x - 16, 144], [x - 16, 83], [x + 20, 83], [x + 20, 92]], a, 5); for (let m = 0; m <= n; m++) pebble(x + (m - n / 2) * 28, lerp(170, 244, ease(q)), 11, q); }); stand(-60, 214, 80, now, 1); stand(460, 214, 80, now, 1);
    },
    count({ s, now }) {
      // 六颗大的、六颗中的、六颗小的石子：六个一百、六个十、六个一；碎陶上是抄本里这个数目的写法
      sky(0.5); g.fillStyle = '#4a3a34'; g.fillRect(L, 156, R - L, 700); seg(L, 156, R, 156, '236,204,160', 1, 1.6); for (let n = 0; n < 9; n++) seg(L, 172 + n * 15, R, 172 + n * 15, WOOD, 0.3, 1.1); haze(200, 90, 260, 130, 0.9, '240,180,110'); shard(200, 80, 250, 112); const a = (n) => ramp(s, 0.4 + n * 1.7, 1.6 + n * 1.7), Y = 80;
      st([[104, Y - 32], [146, Y + 32]], a(0), 5); st([[146, Y - 32], [102, Y + 32]], a(0), 5); sv([[178, Y - 34], [204, Y - 38, 216, Y - 32], [184, Y - 28, 184, Y - 18], [186, Y - 8, 210, Y - 8], [180, Y - 6, 180, Y + 8], [184, Y + 20, 206, Y + 20], [222, Y + 24, 204, Y + 38]], a(1), 5); sv([[294, Y - 30], [260, Y - 38, 254, Y - 6], [252, Y + 18, 276, Y + 20], [294, Y + 26, 274, Y + 40]], a(2), 5);
      for (let m = 0; m < 6; m++) for (const [n, x, r, c] of [[0, 116, 13, '#b07a5a'], [1, 206, 9, '#8f98b4'], [2, 284, 5.6, '#d8c8a0']]) { const q = cl(ramp(s, 1 + n * 1.7, 2.8 + n * 1.7) * 7 - m), gap = r * 2.3; pebble(x + ((m % 3) - 1) * gap, lerp(150, 194 + Math.floor(m / 3) * gap + (13 - r) * 1.2, ease(q)), r, q, c); } stand(-70, 178, 90, now, 1); stand(470, 178, 90, now, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
