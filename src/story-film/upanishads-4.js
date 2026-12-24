// 《奥义书》第 4 章（羯陀奥义书下半）故事版的画面：死神接着教那支凯多，一个比喻接一个比喻，最后那支凯多学成了。
// 谁是哪种光照第 3 章：那支凯多 = 稍大的蓝白光；死神阎摩 = 橙光外面绕一圈细绳；天神 = 白；自我 / 梵 = 金光，贯穿全章；梦 = 淡紫。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { BODHI, FIRE, JADE, PINK, RED, RND } from './lotus-sutra-2.js';
import { CLAY, DEVA, GURU } from './upanishads-1.js';
import { katha } from './upanishads-3.js';

const DREAM = '190,170,240', WATER = '150,196,240';
export const BEATS = [
  { at: '凿成向外开的', set: 'turn', dur: 8, p: { on: 1 } },
  { at: '走进死神张开的罗网', set: 'net', dur: 7.5, p: { on: 1 } },
  { at: '醒着凭它看，梦里也凭它看', set: 'taste', dur: 8, p: { on: 1 } },
  { at: '它也叫「吃蜜的」', set: 'honey', dur: 7, p: { on: 1 } },
  { at: '在水之前就已经生出', set: 'waters', dur: 8, p: { on: 1 } },
  { at: '藏在两块钻火木之间', set: 'sticks', dur: 8, p: { on: 1 } },
  { at: '太阳从那里升起', set: 'sunrise', dur: 8, p: { on: 1 } },
  { at: '这里有的，那里也有', set: 'both', dur: 7, p: { on: 1 } },
  { at: '像没有烟的火光', set: 'thumb', dur: 8, p: { on: 1 } },
  { at: '就像雨落在高处', set: 'rain', dur: 7.5, p: { on: 1 } },
  { at: '就像清水倒进清水', set: 'pure', dur: 7, p: { on: 1 } },
  { at: '有一座十一道门的城', set: 'city', dur: 8, p: { on: 1 } },
  { at: '他是光明里的天鹅', set: 'gander', dur: 8, p: { on: 1 } },
  { at: '敬拜那坐在中间的小矮人', set: 'breath', dur: 7.5, p: { on: 1 } },
  { at: '有一天他离开了身体', set: 'leave', dur: 7.5, p: { on: 1 } },
  { at: '那支凯多最想问的事', set: 'secret', dur: 6.5, p: { on: 1 } },
  { at: '有的进入母胎', set: 'reborn', dur: 7.5, p: { on: 1 } },
  { at: '那个醒着的原人', set: 'dream', dur: 8, p: { on: 1 } },
  { at: '就像唯一的火进入了世界', set: 'fire', dur: 8, p: { on: 1 } },
  { at: '同一股风，吹进什么里面', set: 'wind', dur: 7.5, p: { on: 1 } },
  { at: '是全世界的眼睛', set: 'clean', dur: 7, p: { on: 1 } },
  { at: '把一种形体做成多种', set: 'many', dur: 8, p: { on: 1 } },
  { at: '它是自己发光，还是被照亮', set: 'which', dur: 6.5, p: { on: 1 } },
  { at: '太阳不发光，月亮和星星不发光', set: 'shine', dur: 8.5, p: { on: 1 } },
  { at: '根朝上、枝朝下', set: 'figtree', dur: 8, p: { on: 1 } },
  { at: '像举起的雷杵', set: 'bolt', dur: 7.5, p: { on: 1 } },
  { at: '要在身体坏散以前明白它', set: 'before', dur: 7.5, p: { on: 1 } },
  { at: '在自己里面看它', set: 'mirror', dur: 8.5, p: { on: 1 } },
  { at: '感官有升起，也有落下', set: 'layers', dur: 8, p: { on: 1 } },
  { at: '谁也不能用眼睛看见他', set: 'search', dur: 7.5, p: { on: 1 } },
  { at: '当五种认知和心一起停住', set: 'still', dur: 8, p: { on: 1 } },
  { at: '从说「它存在」的人那里', set: 'is', dur: 7.5, p: { on: 1 } },
  { at: '一切欲望都被放下', set: 'letgo', dur: 7.5, p: { on: 1 } },
  { at: '一切结都在这里被斩断', set: 'knots', dur: 7.5, p: { on: 1 } },
  { at: '心有一百零一条脉', set: 'veins', dur: 8, p: { on: 1 } },
  { at: '就像从文阇草里抽出草芯', set: 'reed', dur: 8, p: { on: 1 } },
  { at: '到达了梵，离开了污垢', set: 'end', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, ink, light, moon, path, seg, sky } = K;
  const U = katha(K), { darkHall, altar, along, beads, blossom, canoe, cow, crag, elephant, flame, glow, gold, goose, grass, ground, hills, hut, mat, me, murk, naci, night, pot, realm, river, road, rope, sh, spark, steps, stu, sun, tree, veena, veil, words, yama } = U;
  const go = (now) => { U.now = now; };
  const dot = (x, y, r, c, a = 1) => { ell(x, y, r, r); fill(`rgba(${c},${a})`); };
  /** 水面：从 y 往下，几条波纹；calm 1 = 平 */
  const pond = (y, calm = 0, a = 1, c = '#12244a') => veil(a, () => { g.fillStyle = c; g.fillRect(L, y, R - L, 500); for (let n = 0; n < 7; n++) { const P = [], v = y + 4 + n * n * 2.3 + n * 5; for (let x = L; x <= R; x += 14) P.push([x, v + Math.sin(x * 0.045 + U.now * 1.3 + n * 2) * (1 + n * 0.5) * (1 - calm)]); path(P); ink(WATER, 0.6 - n * 0.06, 1); } });
  /** 侧面看的一朵莲花，o 开多少 */
  const petals = (x, y, k, o = 1) => at(x, y, 0, () => { g.scale(k, k); for (const [m, c] of [[3, '#6a3a5c'], [2, '#8a4c72'], [1, '#aa6488'], [0, '#c87c9c']]) for (const e of m ? [-1, 1] : [1]) at(0, 0, e * m * (0.1 + 0.32 * o), () => { sh('M0 2 C-10 -8 -9 -24 0 -34 C9 -24 10 -8 0 2 Z'); fill(c); ink(PINK, 1, 1.1); }); });
  /** 陶碗 */
  const bowl = (x, y, w, c = '90,138,192') => { g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 0.8, y + w * 0.95, x + w * 0.8, y + w * 0.95, x + w, y); g.closePath(); fill('#7a4a36'); ink(CLAY, 1, 1.4); ell(x, y, w, w * 0.27); fill(c ? `rgb(${c})` : '#1c1012'); ink(CLAY, 1, 1.2); };
  /** 人住的「身体」：一间泥屋的剖面，圆顶，墙上几个小孔 */
  const HOLES = [[146, 116], [254, 116], [122, 184], [278, 184], [200, 78]];
  const bodyHouse = () => { sh('M116 238 L116 150 L284 150 L284 238 Z'); fill('#6a4434'); ink(CLAY, 1, 1.4); thatch(); sh('M128 238 L128 150 C136 112 164 94 200 92 C236 94 264 112 272 150 L272 238 Z'); fill('#1e151c'); ink(CLAY, 1, 1.4); };
  /** 茅草屋顶 */
  const thatch = () => { sh('M92 162 C104 104 148 66 200 62 C252 66 296 104 308 162 C270 150 130 150 92 162 Z'); fill('#7a6034'); ink(BODHI, 1, 1.4); for (let n = 0; n < 23; n++) { const u = -100 + n * 9.1; g.beginPath(); g.moveTo(200 + u, 158 - (1 - Math.abs(u) / 108) * 4); g.quadraticCurveTo(200 + u * 0.86, 100, 200 + u * 0.12, 63); ink(BODHI, 0.5, 1); } };
  /** 一道真的闪电：细、分叉 */
  const zap = (x, y, k, a = 1) => veil(a, () => at(x, y, 0, () => { g.scale(k, k); glow(0, 50, 70, DEVA, 0.55); for (const P of [[[0, 0], [-9, 20], [6, 34], [-6, 58], [8, 70], [-4, 108]], [[6, 34], [26, 48], [30, 66], [44, 78]], [[-6, 58], [-24, 72], [-28, 92]], [[-9, 20], [-28, 30], [-36, 46], [-34, 60], [-44, 74]], [[26, 48], [44, 46], [58, 56]], [[8, 70], [22, 84], [20, 100]], [[-28, 30], [-44, 28]]]) { path(P); ink(BODHI, 0.5, 5); path(P); ink('250,252,255', 1, 2.2); } }));
  return {
    // 屋子的窗都朝外开，光一直往外跑；后来全转回来，照见屋里的金光
    turn({ s, now }) {
      go(now); night(214, '#22303a'); const k = ramp(s, 3, 6.4); bodyHouse(); glow(200, 176, 100 * k + 4, GOLD, 0.65 * k); me(200, 176, 1.5, 0.12 + 0.88 * k); mat(200, 200, 30); for (const [x, y] of HOLES) { g.beginPath(); g.rect(x - 9, y - 8, 18, 16); fill(k > 0.5 ? '#c89850' : '#0a0c18'); ink(CLAY, 1, 2.6); seg(x, y - 8, x, y + 8, CLAY, 0.9, 1.4); const dx = x - 200, dy = y - 176, d = Math.hypot(dx, dy); for (let n = 0; n < 15; n++) { const t = (now * 0.16 + RND[n] + x) % 1, o = 1 - ramp(s, 2.4, 3.4); if (o > 0) dot(x + (dx / d) * t * 130 + Math.sin(n * 5) * t * 26, y + (dy / d) * t * 130 + Math.cos(n * 3) * t * 20, 1.8, LAMP, o * Math.sin(Math.PI * t)); const i = ramp(s, 3, 4.2); if (i > 0) dot(lerp(x, 200, t) + Math.sin(n * 5) * 5 * (1 - t), lerp(y, 176, t), 1.7, LAMP, i * Math.sin(Math.PI * t)); } }
    },
    // 一群小光追着亮东西，跑进张开的网里；有一个站住了
    net({ s, now }) {
      go(now); night(186, '#26222c'); const k = ramp(s, 0.4, 4.6), c = ramp(s, 4.4, 6.2); gold(326, 246, 1, 1); beads([[290, 236], [304, 250], [320, 252]], 0.9); yama(384, 200, 10); const X0 = 214, W = 160, h = lerp(120, 66, c); for (const [x, e] of [[X0, -1], [X0 + W, 1]]) { seg(x - e * 4, 264, x + e * 3, 262 - h - 12, CLAY, 1, 4); rope(x + e * 3, 262 - h - 8, x + e * 26, 266, 2, 1, 2); }
      const nx = (u, v) => [X0 + u * W, 262 - h * v - Math.sin(Math.PI * u) * lerp(-22, 26, c) * (0.3 + v * 0.7)]; for (let i = 0; i < 6; i++) { const y = i * 0; void y; const e = 20 + i * 5; const [x, v] = [92 + (i % 3) * 14, 212 + i * 9]; const t = cl(k * 1.35 - i * 0.07); stu(lerp(x, 262 + (i % 3) * 26, t), lerp(v, 214 + (i % 2) * 22, t) - Math.abs(Math.sin(t * 16)) * 5, 6.4, 1 - 0.35 * c); void e; }
      for (let i = 0; i <= 10; i++) { path(Array.from({ length: 13 }, (_, n) => nx(i / 10, n / 12))); ink('214,178,120', 0.85, 1.1); } for (let i = 0; i <= 8; i++) { path(Array.from({ length: 17 }, (_, n) => nx(n / 16, i / 8))); ink('214,178,120', 0.85, 1.1); } naci(50, 236, 10, 1, 0.2 + 0.6 * c);
    },
    // 金光在中间，一根根光线伸出去：花香、鼓声、果子、火的颜色；最后梦里也是它
    taste({ s, now }) {
      go(now); night(208, '#22303a'); const T = [[() => petals(74, 134, 1.1), 74, 116], [() => U.drum(326, 124, 0.8, now * 2), 326, 112], [() => { for (const [x, y] of [[70, 214], [84, 216], [77, 204]]) { ell(x, y, 8, 10); fill('#d8903c'); ink(BODHI, 1, 1.1); } }, 77, 208], [() => { altar(324, 236, 0.6, 1, 2); }, 324, 206]]; T.forEach(([f, x, y], n) => { const k = ramp(s, 0.3 + n * 1.1, 1.3 + n * 1.1); veil(0.22 + 0.78 * k, f); for (let q = 0; q < 14; q++) { const t = (q + (now * 0.8) % 1) / 14; if (t < k) dot(lerp(200, x, t), lerp(176, y, t) - Math.sin(Math.PI * t) * 12, 1.8, GOLD, Math.sin(Math.PI * t)); } }); const d = ramp(s, 4.8, 7); veil(d, () => { for (let n = 0; n < 5; n++) murk(140 + n * 30, 60 + (n % 2) * 10, 60, 24, 0.55, '84,72,140'); goose(200, 62, 0.75, now, 0.85); }); for (let q = 0; q < 10; q++) { const t = (q + (now * 0.8) % 1) / 10; dot(200 + Math.sin(t * 6) * 5, lerp(160, 80, t), 1.8, DREAM, d * Math.sin(Math.PI * t)); } mat(200, 200, 28); me(200, 176, 1.5);
    },
    // 树上一个野蜂巢，蜜滴下来，金光在尝；那支凯多走近
    honey({ s, now }) {
      go(now); night(210, '#1e3034'); sh('M-420 40 C-100 30 60 44 200 40 C300 36 360 20 820 10 L820 -20 C400 -4 260 14 180 16 C60 18 -100 8 -420 14 Z'); fill('#4a342c'); ink(CLAY, 1, 1.4); for (let n = 0; n < 20; n++) { const x = -60 + n * 27; if (Math.abs(x - 200) < 50) continue; for (const e of [-1, 1]) { ell(x + e * 8, 34 + (n % 3) * 7, 12, 5, e * 0.7); fill('#2c5a48'); ink(JADE, 0.9, 1); } } sh('M146 36 C140 82 172 128 204 130 C238 126 262 80 254 34 Z'); fill('#b87a30'); ink(BODHI, 1, 1.6); for (let r = 0; r < 7; r++) for (let n = 0; n < 9; n++) { const x = 156 + n * 12 + (r % 2) * 6, y = 46 + r * 11; if (Math.abs(x - 201) > 50 - r * r * 1.0) continue; path(Array.from({ length: 7 }, (_, i) => [x + Math.sin((i / 6) * TAU) * 5.4, y + Math.cos((i / 6) * TAU) * 5.4])); fill(RND[r * 9 + n] > 0.4 ? '#e8b04c' : '#7a4a22'); ink('110,66,30', 0.9, 0.9); }
      for (let n = 0; n < 7; n++) { const a = now * 1.6 + n * 1.9, x = 200 + Math.cos(a) * (62 + n * 6), y = 88 + Math.sin(a * 1.3) * 36; ell(x, y, 3, 2); fill('#e8b04c'); ink('60,36,20', 1, 0.7); ell(x - 1, y - 2.6, 2.4, 1.2, -0.5); fill('rgba(235,240,255,0.8)'); } for (let n = 0; n < 3; n++) { const t = (now * 0.45 + n / 3) % 1; ell(204, 130 + t * t * 68, 2.4, 4.4); fill(`rgba(255,206,104,${cl(6 - t * 6)})`); } const k = ramp(s, 1, 5.6); me(204, 212, 1.2 + 0.4 * k); mat(204, 238, 26); naci(lerp(40, 150, k), 226, 10, 1, 0.12 + 0.75 * k);
    },
    // 先有一点金光，后来才有水；光进了水边的洞穴
    waters({ s, now }) {
      go(now); sky(0.35 + 0.65 * ramp(s, 2, 5)); const w = ramp(s, 1.7, 4), c = ramp(s, 3.4, 5.2), m = ramp(s, 4.8, 7.2); veil(c, () => { path([[180, 300], [204, 190], [250, 120], [300, 84], [350, 104], [420, 80], [540, 160], [1120, 200], [1120, 300]]); g.closePath(); fill('#30335a'); ink(PALE, 0.8, 1.4); path([[258, 240], [262, 200], [284, 172], [312, 164], [340, 180], [352, 214], [350, 240]]); g.closePath(); fill('#080a14'); ink(CLAY, 1, 1.5); glow(306, 204, 60 * m + 2, GOLD, 0.8 * m); }); pond(lerp(330, 232, w), 0.3, w); const x = lerp(150, 306, m), y = lerp(110, 206, m) - Math.sin(Math.PI * m) * 30; me(x, y, 1.5 - 0.3 * m); veil(ramp(s, 6, 7.6), () => light(326, 216, 6, DEVA, 0.95));
    },
    // 一块木板、一根立着的木棒，绳子拉着转；里面的火越来越亮，冒烟，着了
    sticks({ s, now }) {
      go(now); night(216, '#22262e'); const k = ramp(s, 0.6, 5), f = ramp(s, 5, 6.8), w = Math.sin(s < 7.4 ? s * 7 : 52), r = 1 - f; sh('M92 246 L300 240 L312 254 L306 268 L100 272 L88 260 Z'); fill('#6a4630'); ink(CLAY, 1, 1.6); for (let n = 0; n < 6; n++) seg(104 + n * 32, 252, 126 + n * 32, 250 + (n % 2) * 8, '60,36,24', 0.9, 1.1); glow(200, 248, 46 * k + 4, FIRE, 0.95 * k); ell(200, 246, 12, 3.6); fill(k > 0.5 ? '#f0a050' : '#2a1a14'); at(200, 244, 0, () => { sh('M-7 0 L-6 -132 L6 -132 L7 0 Z'); fill('#8a5a3a'); ink(CLAY, 1, 1.6); for (let n = 0; n < 6; n++) { const v = -14 - n * 20 + 0; seg(-4 + ((w * 4 + n * 3) % 6), v, -1 + ((w * 4 + n * 3) % 6), v - 10, '60,36,24', 0.8, 1); } }); g.beginPath(); g.ellipse(200, 106, 24, 9, 0, Math.PI, 0); g.closePath(); fill('#5a3a2a'); ink(CLAY, 1, 1.5); light(236, 112, 7, LAMP, 0.9);
      rope(200, 176, 104 + w * 16 * r, 184, 4, 1, 2.6); rope(200, 184, 296 + w * 16 * r, 178, 4, 1, 2.6); for (let n = 0; n < 4; n++) seg(192, 174 + n * 4, 208, 171 + n * 4, '224,190,130', 1, 2); light(100 + w * 16 * r, 184, 7, LAMP, 1); light(300 + w * 16 * r, 178, 7, LAMP, 1); for (let q = 0; q < 14; q++) { const t = (now * 0.3 + q / 14) % 1; dot(214 + Math.sin(t * 6 + q) * 9 + t * 14, 240 - t * 92, 2 + t * 5, PALE, 0.4 * (1 - t) * ramp(s, 2, 4) * (1 - f)); } flame(214, 252, 66 * f); flame(188, 252, 48 * f);
    },
    // 太阳从金光里升起来，走过天，又落回金光里
    sunrise({ s, now }) {
      go(now); const u = cl(s / 7), x = lerp(60, 340, u), y = 208 - Math.sin(Math.PI * u) * 150; sky(1 - 0.5 * Math.sin(Math.PI * u)); dawn(0.7 * Math.sin(Math.PI * u)); glow(200, 262, 300, GOLD, 0.55); for (let n = 0; n < 34; n++) { const t = n / 33; if (t < u) dot(lerp(60, 340, t), 208 - Math.sin(Math.PI * t) * 150, 1.3, BODHI, 0.6); } for (let n = 0; n < 9; n++) light(44 + n * 39, 214 - Math.sin((n / 8) * Math.PI) * 26, 5, DEVA, 0.9 * ramp(s, 0.4 + n * 0.5, 1.2 + n * 0.5)); if (u < 0.99) sun(x, y, 16); hills(232, 0.5); { const q = g.createLinearGradient(0, 226, 0, 300); q.addColorStop(0, '#c8984c'); q.addColorStop(1, '#5a3c2c'); path([[L, 236], [40, 232], [200, 226], [360, 232], [R, 236], [R, 700], [L, 700]]); g.closePath(); g.fillStyle = q; g.fill(); } me(200, 256, 1.5);
    },
    // 雾墙把一个地方隔成两半；雾散了，两边原来一样
    both({ s, now }) {
      go(now); night(190, '#1e3034'); const k = ramp(s, 1.8, 5.4); for (const e of [-1, 1]) { const X = 200 + e * 110; tree(X, 206, 0.95, { bloom: 0.5 }); hut(X + e * 62, 212, 0.75, 1, 0.8); cow(X - e * 26 + 0, 250, 0.7, { flip: -e, down: 0.6 }); } for (let n = 0; n < 16; n++) murk(200 + Math.sin(n * 3 + now * 0.2) * 12, 10 + n * 19, 40, 24, 0.75 * (1 - k), '104,108,142'); glow(200, 190, 240, GOLD, 0.45 * k); me(200, 176, 1.6, k); stu(lerp(150, 176, k), 262, 7, 1, k);
    },
    // 屋里一小朵不冒烟的火，日夜从外面走过，它一点也不动
    thumb({ s, now }) {
      go(now); const u = (s / 7.6) * 2, d = Math.min(1, Math.floor(u)), v = cl(u - d); sky(d ? 1 : 0.35); if (!d) dawn(0.55 * Math.sin(Math.PI * v)); const X = lerp(20, 380, v), Y = 130 - Math.sin(Math.PI * v) * 92; if (!d) sun(X, Y, 13); else moon(X, Y, 1); hills(214, 0.7); ground(220, '#22303a'); at(200, 256, 0, () => { g.translate(-200, -238); bodyHouse(); }); glow(200, 208, 86, GOLD, 0.8); g.beginPath(); g.moveTo(180, 230); g.quadraticCurveTo(200, 252, 220, 230); g.closePath(); fill('#8a5640'); ink(CLAY, 1, 1.4); sh('M200 230 C188 222 192 208 200 192 C208 208 212 222 200 230 Z'); fill(`rgb(${GOLD})`); sh('M200 228 C194 222 196 214 200 205 C204 214 206 222 200 228 Z'); fill('#fff6dc'); altar(42, 262, 0.5, 0.7, 2); for (let q = 0; q < 16; q++) { const t = (now * 0.16 + q / 16) % 1; dot(42 + Math.sin(t * 7 + q) * 9 + t * 12, 240 - t * 100, 3 + t * 6, '150,150,170', 0.36 * (1 - t)); }
    },
    // 雨落在石山顶上，分成好多条往四面流；追着水跑的人也散了
    rain({ s, now }) {
      go(now); sky(0.5); for (const [x, y, w] of [[120, 34, 90], [200, 22, 110], [290, 36, 90]]) { ell(x, y, w, w * 0.26); fill('#3a4468'); ink(PALE, 0.5, 1); } hills(210, 0.7); ground(214, '#1e2c34'); crag(100, 232, 170, 78, '#30335a'); crag(300, 232, 180, 90, '#30335a'); path([[70, 236], [96, 204], [120, 198], [134, 166], [156, 156], [166, 118], [188, 88], [204, 94], [216, 84], [238, 124], [250, 156], [276, 166], [288, 200], [316, 208], [334, 236]]); g.closePath(); fill('#3e4268'); ink(PALE, 0.9, 1.5); for (const [x, y, w] of [[126, 196, 30], [176, 140, 26], [246, 162, 34], [216, 200, 40]]) seg(x, y, x + w, y + 5, PALE, 0.4, 1.1); for (let n = 0; n < 70; n++) { const t = (now * 1.3 + RND[n]) % 1, x = 60 + RND[n + 70] * 280, y = 40 + t * 150; if (y < 232 - Math.max(0, 148 - Math.abs(x - 200) * 1.05)) seg(x, y, x - 2, y + 9, WATER, 0.7, 1.1); } const k = ramp(s, 1, 5.4); const W = [[[196, 92], [170, 122], [160, 158], [126, 176], [116, 206], [40, 242], [-200, 262]], [[200, 92], [188, 136], [196, 164], [160, 206], [164, 236], [110, 296]], [[204, 94], [214, 134], [206, 168], [230, 200], [222, 240], [240, 300]], [[210, 92], [230, 128], [232, 160], [268, 186], [274, 224], [330, 290]], [[214, 88], [240, 126], [252, 158], [284, 176], [296, 206], [420, 240], [620, 256]]]; W.forEach((P, n) => { const Q = []; for (let i = 0; i <= 40; i++) { if (i / 40 > k) break; Q.push(along(P, i / 40)); } if (Q.length > 1) { path(Q); ink('60,110,180', 1, 3.4); path(Q); ink(WATER, 0.95, 1.2); } const [x, y] = along(P, cl(k * 0.9 - 0.06)); if (k > 0.1) stu(x + 7, y - 6, 6, 1); void n; });
    },
    // 一罐清水倒进一池清水，倒完就是一片水，映着一样的金光
    pure({ s, now }) {
      go(now); sky(1); hills(166, 0.8); ground(172, '#1e3034'); const k = ramp(s, 0.4, 1.4), f = s > 1.2 && s < 4.8, q = ramp(s, 4.6, 6.4); ell(200, 244, 150, 34); fill('#1a3a68'); ink(CLAY, 0.9, 2.4); ell(200, 246, 142, 30); ink(WATER, 0.6, 1.1); pot(116, lerp(190, 176, k) - 20 * q, 64, { tilt: 1.15 * k * (1 - q) }); light(92, lerp(166, 152, k) - 20 * q, 7, GURU, 0.8); if (f) for (let n = 0; n < 60; n++) { const t = (now * 1.2 + RND[n]) % 1; ell(168 + t * 26 + RND[n + 60] * 7, 162 + t * t * 78, 2, 4); fill('rgba(176,214,250,0.95)'); } for (let n = 0; n < 4; n++) { const t = (now * 0.5 + n / 4) % 1; if (s < 5.6) { ell(200, 242, 10 + t * 90, 2 + t * 19); ink(DEVA, 0.7 * (1 - t) * (1 - q) * (s > 1.4 ? 1 : 0), 1.1); } } glow(200, 246, 120 * q + 2, GOLD, 0.6 * q); me(214, 128, 1, q); veil(0.8, () => me(214, 248, 0.8, q)); naci(334, 214, 10, 1, 0.1 + 0.8 * q);
    },
    // 一圈土墙木栅的城，十一道门一道道亮起来，中间是金光
    city({ s, now }) {
      go(now); sky(1); hills(140, 0.8); ground(146, '#1e2c34'); const cx = 200, cy = 212, rx = 158, ry = 58, G = Array.from({ length: 11 }, (_, n) => Math.PI / 2 + (n / 11) * TAU), k = ramp(s, 4.4, 7), post = (a, lo) => { const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry, h = 20 + 9 * (Math.sin(a) + 1); path([[x - 4, y], [x - 4, y - h], [x, y - h - 5], [x + 4, y - h], [x + 4, y]]); g.closePath(); fill(lo ? '#4a3430' : '#6a4a38'); ink(CLAY, lo ? 0.6 : 0.95, 1); }; const near = (a) => G.findIndex((b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) < 0.085); const wall = (lo) => { for (let n = 0; n < 116; n++) { const a = (n / 116) * TAU; if ((Math.sin(a) < 0) === lo && near(a) < 0) post(a, lo); } G.forEach((a, n) => { if ((Math.sin(a) < 0) !== lo) return; const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry, h = 26 + 10 * (Math.sin(a) + 1), w = 6 + 6 * Math.abs(Math.sin(a)), o = ramp(s, 0.3 + n * 0.36, 0.9 + n * 0.36); glow(x, y - 10, 26, GOLD, 0.75 * o); path([[x - w, y], [x - w, y - h * 0.8], [x + w, y - h * 0.8], [x + w, y]]); g.closePath(); fill(o > 0.5 ? '#c8923c' : '#0c0a10'); for (const e of [-1, 1]) seg(x + e * w, y, x + e * w, y - h * 0.86, '122,82,58', 1, 4); path([[x - w - 7, y - h * 0.76], [x - w * 0.5, y - h * 1.12], [x + w * 0.5, y - h * 1.12], [x + w + 7, y - h * 0.76]]); g.closePath(); fill('#7a6034'); ink(BODHI, 0.5 + 0.5 * o, 1.1); }); }; ell(cx, cy, rx, ry); fill('#2e2a30'); wall(true); for (const [x, y] of [[130, 206], [270, 206], [160, 232], [244, 234]]) hut(x, y, 0.5, 1, 0.8); glow(200, 196, 130 * k + 30, GOLD, 0.6); me(200, 196, 1.2 + 0.4 * k); wall(false);
    },
    // 同一点金光，在天鹅里、祭火里、客人里、水里、牛里、山里
    gander({ s, now }) {
      go(now); sky(1); const T = (n) => ramp(s, 0.2 + n * 1.1, 1.3 + n * 1.1); hills(184, 0.7); crag(330, 194, 150, 118, '#34365a'); ground(190, '#1e3034'); river([[-420, 214], [-60, 210], [60, 226], [120, 262], [130, 300]], 16, 40); altar(214, 232, 0.85, 0.3 + 0.7 * T(1), 2); hut(322, 236, 1, 1, T(2)); cow(196, 278, 0.75, { flip: -1, down: 0.3 }); goose(lerp(20, 128, T(0)), 74, 1.35, now, 1); me(lerp(24, 132, T(0)), 72, 0.55, T(0)); me(214, 204, 0.6, T(1)); me(322, 226, 0.6, T(2)); me(50, 236, 0.6, T(3)); me(190, 252, 0.6, T(4)); me(326, 96, 0.7, T(5));
    },
    // 小小的金光坐在中间，气从它往上、往下走，天神围着
    breath({ s, now }) {
      go(now); sky(0.9); hills(224, 0.7); ground(230, '#1e2c34'); glow(200, 150, 130, GOLD, 0.5); for (let e = -1; e <= 1; e += 2) for (let m = 0; m < 5; m++) { const u = (m - 2) * 13, P = []; for (let i = 0; i <= 24; i++) { const t = i / 24; P.push([200 + u * (1 + t * 0.8) + Math.sin(t * 7 + now * 2 * e + m) * 6 * t, 150 + e * (18 + t * 92)]); } path(P); ink(e < 0 ? WATER : JADE, 0.16, 1.2); for (let q = 0; q < 5; q++) { const t = (now * 0.35 + q / 5 + m * 0.13) % 1, [x, y] = along(P, t); dot(x, y, 2.3, e < 0 ? DEVA : JADE, Math.sin(Math.PI * t)); } } for (const e of [-1, 1]) petals(200 + e * 0, 190, 1.25);  me(200, 150, 1.25); [[70, 90], [46, 142], [60, 196], [330, 90], [354, 142], [340, 196], [104, 230], [296, 230]].forEach(([x, y], n) => { const t = ramp(s, 0.4 + n * 0.6, 1.6 + n * 0.6); light(lerp(x + (x < 200 ? -90 : 90), x, t), y + Math.sin(now + n) * 2, 8, DEVA, t); });
    },
    // 屋子塌了，里面的气散了，金光离开，照样亮着
    leave({ s, now }) {
      go(now); night(214, '#22262e'); const k = ramp(s, 2, 4.6), m = ramp(s, 1, 6.6); if (k < 1) veil(1 - k, () => { sh('M116 238 L116 150 L284 150 L284 238 Z'); fill('#6a4434'); ink(CLAY, 1, 1.4); sh('M128 238 L128 150 L272 150 L272 238 Z'); fill('#1e151c'); ink(CLAY, 1, 1.2); }); at(200, 160, -0.24 * k, () => { g.translate(-200 - 26 * k, -160 + 100 * k); g.scale(1, 1); thatch(); }); if (k < 0.3) veil(1 - k * 3, () => { sh('M128 238 L128 152 C140 112 164 94 200 92 C236 94 260 112 272 152 L272 238 Z'); fill('#1e151c'); }); veil(1 - k, () => { for (let m2 = 0; m2 < 3; m2++) { const P = []; for (let i = 0; i <= 20; i++) P.push([150 + i * 5, 216 - m2 * 26 + Math.sin(i * 0.6 + now * 3 + m2) * 5]); path(P); ink(WATER, 0.7, 1.4); } }); ground(262, '#22262e', 0); veil(k, () => { path([[88, 268], [92, 226], [104, 214], [112, 236], [122, 244], [126, 270]]); g.closePath(); fill('#6a4434'); ink(CLAY, 1, 1.4); path([[276, 270], [280, 246], [290, 238], [300, 210], [312, 232], [314, 268]]); g.closePath(); fill('#6a4434'); ink(CLAY, 1, 1.4); seg(140, 262, 122, 176, CLAY, 1, 4); seg(262, 262, 288, 188, CLAY, 1, 4); for (let n = 0; n < 9; n++) { ell(104 + n * 24, 262 + (n % 3) * 5, 8, 4); fill('#5a4038'); ink(CLAY, 0.8, 0.9); } }); glow(200, lerp(196, 78, m), 150 * m + 4, GOLD, 0.6 * m); me(200, lerp(196, 78, m), 1.3 + 0.3 * m);
    },
    // 死神靠过来，把最深的那件事低声说给他听
    secret({ s, now }) {
      go(now); realm(320, 186, 1.8, 0.5); const k = ramp(s, 0.2, 2); altar(200, 262, 0.7, 0.6, 2); mat(124, 236, 24); naci(124, 222, 11, 1, 0.12 + 0.6 * ramp(s, 3, 6)); yama(lerp(280, 178, k), lerp(212, 212, k), 13); for (let n = 0; n < 40; n++) { const t = (now * 0.3 + RND[n]) % 1; if (s > 1.8) dot(lerp(166, 128, t) + Math.sin(n * 7) * 4, lerp(208, 216, t) - Math.sin(Math.PI * t) * (10 + RND[n + 40] * 26), 1.7, GOLD, Math.sin(Math.PI * t)); } glow(140, 200, 90, GOLD, 0.45 * ramp(s, 2, 5));
    },
    // 许多光落下来：一个进了母牛肚里，一个进了人家，一个进了树，一个进了草
    reborn({ s, now }) {
      go(now); night(192, '#1e3034'); tree(318, 214, 1.05); hut(86, 210, 1.15, 1, 0.3 + 0.7 * ramp(s, 1.6, 3)); cow(190, 250, 1.15, { down: 0.3, line: LAMP }); grass(268, 290, 34, JADE); [[196, 214, 0], [86, 196, 1.2], [318, 180, 2.4], [286, 268, 3.6]].forEach(([x, y, d], n) => { const t = ramp(s, 0.2 + d, 2.2 + d), x0 = 120 + n * 50; const u = lerp(x0, x, t) + Math.sin(t * 5) * 8 * (1 - t), v = lerp(20, y, t); for (let q = 1; q < 9; q++) { const w = t - q * 0.025; if (w > 0 && t < 1) dot(lerp(x0, x, w) + Math.sin(w * 5) * 8 * (1 - w), lerp(20, y, w), 1.6, LAMP, 0.6 - q * 0.06); } glow(u, v, 34, LAMP, 0.6); stu(u, v, 6.5, 1, 0.3); });
    },
    // 人都睡了；屋顶上一样一样冒出梦来，只有金光醒着
    dream({ s, now }) {
      go(now); sky(1); hills(214, 0.7); ground(220, '#1a2430'); moon(40, 40, 0.8); hut(200, 262, 2.7, 1, 0.25); for (const x of [92, 316]) hut(x, 252, 0.9, 1, 0); for (const x of [176, 224]) { mat(x, 268, 15); stu(x, 264, 5, 0.45); } me(200, 232, 1.3); const D = [[() => elephant(0, 24, 0.62), 92, 96], [() => canoe(0, 8, 0.8), 168, 62], [() => petals(0, 14, 0.95), 242, 66], [() => gold(0, 10, 0.8), 318, 98]]; D.forEach(([f, x, y], n) => { const t = ramp(s, 0.3 + n * 1.5, 2 + n * 1.5); if (t <= 0) return; const u = lerp(200, x, t), v = lerp(190, y, t); murk(u, v, 48 * t, 30 * t, 0.6, '84,72,140'); at(u, v + Math.sin(now + n) * 2, 0, () => { g.scale(0.2 + 0.8 * t, 0.2 + 0.8 * t); veil(0.9 * t, f); }); for (let q = 0; q < 7; q++) { const w = (q + (now * 0.5) % 1) / 7; dot(lerp(200, x, w * t), lerp(196, y + 26, w * t), 1.5, DREAM, 0.9 * Math.sin(Math.PI * w)); } });
    },
    // 一支火把，依次点着灯、祭坛、草堆、窑：火都是它，形状各不一样
    fire({ s, now }) {
      go(now); night(196, '#22262e'); const S = [[60, 0.3], [150, 1.9], [246, 3.5], [340, 5.1]], on = S.map(([, t]) => ramp(s, t + 0.7, t + 1.7)); bowl(60, 236, 18, null); flame(66, 238, 34 * on[0]); altar(150, 246, 0.75, on[1], 2); at(246, 250, 0, () => { path([[-34, 0], [-22, -30], [0, -46], [22, -28], [34, 0]]); g.closePath(); fill('#6a5434'); ink(BODHI, 0.9, 1.3); for (let n = 0; n < 12; n++) seg(-26 + n * 4.6, -2, -14 + n * 2.6, -26, BODHI, 0.6, 1); }); for (let n = 0; n < 7; n++) flame(222 + n * 8, 244, (92 - Math.abs(n - 3) * 18) * on[2]); at(340, 252, 0, () => { sh('M-36 0 C-38 -44 -20 -64 0 -66 C20 -64 38 -44 36 0 Z'); fill('#5a3a30'); ink(CLAY, 1, 1.8); sh('M-15 0 C-16 -22 -8 -30 0 -30 C8 -30 16 -22 15 0 Z'); fill('#0c0608'); ink(CLAY, 1, 1.2); }); g.save(); sh('M325 252 C324 230 332 222 340 222 C348 222 356 230 355 252 Z'); g.clip(); glow(340, 246, 60, FIRE, on[3]); for (let n = 0; n < 5; n++) flame(328 + n * 6, 254, 22 * on[3]); g.restore(); flame(340, 190, 26 * on[3]);
      const i = S.findIndex(([, t]) => s < t + 1.6), j = i < 0 ? 3 : i, p = j ? S[j - 1][0] : 0, x = lerp(p, S[j][0], ramp(s, S[j][1] - 0.4, S[j][1] + 0.7)) - 16 + 62 * ramp(s, 6.4, 7.4), up = i < 0 ? 1 : 0; const y = lerp(206, 196, up * ramp(s, 6.4, 7.4)); at(x, y, 0.25, () => { seg(0, 0, -8, 46, CLAY, 1, 4); }); flame(x + 1, y + 2, 26); light(x - 10, y + 44, 7, LAMP, 1); me(200, 66, 1.3, 0.35 + 0.65 * ramp(s, 1, 7));
    },
    // 同一股风，吹过草，吹鼓船帆，吹弯棕榈，卷起尘柱
    wind({ s, now }) {
      go(now); sky(0.9); hills(180, 0.7); ground(186, '#22303a'); pond(226, 0, 0); river([[130, 196], [200, 214], [260, 232], [330, 300]], 26, 80); const X = cl(s / 6) * 560 - 40, W = (x) => cl((X - x) / 60); for (let n = 0; n < 34; n++) { const x = -10 + n * 3.6, b = W(x) * (13 + Math.sin(now * 5 + n) * 3); g.beginPath(); g.moveTo(x, 256); g.quadraticCurveTo(x + 1, 236, x + 2 + b, 222 + b * 0.5); ink(JADE, 1, 1.4); } { const b = W(170); canoe(202, 238, 1.05); seg(202, 230, 202, 168, CLAY, 1, 2.6); seg(184, 174, 220, 174, CLAY, 1, 2.2); sh(`M184 174 L220 174 C${222 + 26 * b} 188 ${222 + 26 * b} 208 218 221 L186 221 C${186 + 24 * b} 206 ${186 + 24 * b} 188 184 174 Z`); fill('#a08458'); ink(BODHI, 1, 1.4); for (let n = 1; n < 5; n++) seg(186 + 20 * b * Math.sin(n * 0.63), 174 + n * 9.4, 220 + 22 * b * Math.sin(n * 0.63), 174 + n * 9.4, '90,66,40', 0.8, 1); } { const b = W(270) * (0.85 + 0.1 * Math.sin(now * 4)); g.beginPath(); g.moveTo(286, 222); g.quadraticCurveTo(288, 170, 296 + 20 * b, 132); ink(CLAY, 1, 6); for (let n = 0; n < 7; n++) { const a = -2.7 + n * 0.42, tx = 296 + 20 * b, dx = Math.cos(a) * 40, dy = Math.sin(a) * 26; g.beginPath(); g.moveTo(tx, 132); g.quadraticCurveTo(tx + dx * 0.6, 132 + dy - 6, tx + lerp(dx, 42 + n * 2, b * 0.8), 132 + lerp(dy + 18, -14 + n * 7, b * 0.8)); ink(JADE, 1, 3); } } { const b = W(340); for (let n = 0; n < 90; n++) { const v = RND[n], a = now * 5 + n * 2.4; dot(366 + Math.cos(a) * (5 + v * 24), 262 - v * 100 + Math.sin(a) * 3, 1.7, CLAY, 0.9 * b); } }
      for (let m = 0; m < 6; m++) { const P = [], y = 84 + m * 24; for (let i = 0; i <= 26; i++) { const x = X - 150 - m * 14 + i * 7 + (s > 5.9 ? 0 : 0); P.push([x, y + Math.sin(x * 0.04 + m) * 7]); } path(P); ink(DEVA, 0.7, 1.4); } if (s > 5) for (let m = 0; m < 4; m++) { const P = []; for (let i = 0; i <= 40; i++) P.push([i * 10, 70 + m * 22 + Math.sin(i * 0.4 - now * 2 + m) * 6]); path(P); ink(DEVA, 0.5 * ramp(s, 5, 6.5), 1.2); }
    },
    // 太阳照着莲花，也照着烂泥沟；它自己一点没沾上
    clean({ s, now }) {
      go(now); sky(0.5); const k = ramp(s, 0.2, 3), m = ramp(s, 2.4, 5.6); dawn(0.75 * k); hills(178, 0.6); ground(184, '#2a3634'); sun(200, lerp(150, 72, k), 22, 1); ell(100, 238, 92, 26); fill('#1a4a70'); ink(WATER, 0.9, 1.3); petals(64, 238, 1.1, k); petals(128, 250, 1, k); path([[214, 226], [260, 214], [330, 216], [390, 230], [380, 262], [300, 272], [228, 258]]); g.closePath(); fill('#3a2a20'); ink('140,100,70', 1, 1.5); for (let n = 0; n < 12; n++) { const x = 238 + RND[n] * 130, y = 228 + RND[n + 12] * 30; ell(x, y, 8, 3); fill('#2a1c16'); ink('120,86,60', 0.7, 0.9); } for (let n = 0; n < 5; n++) { const t = (now * 0.4 + n / 5) % 1; ell(250 + n * 26, 240 - 4 * Math.sin(t * 3), 3 * t + 1, 2.4 * t + 0.8); ink('190,150,110', 1 - t, 1); } for (const x of [96, 304]) for (let n = 0; n < 16; n++) { const t = (now * 0.3 + n / 16) % 1; dot(lerp(200, x + (n % 4 - 1.5) * 22, t), lerp(96, 236, t), 1.9, BODHI, m * Math.sin(Math.PI * t)); } glow(98, 236, 70, BODHI, 0.35 * m); glow(304, 240, 70, BODHI, 0.35 * m);
    },
    // 天上一点金光，地上每只碗里都有一点；碗碎了几只，光还是那一点
    many({ s, now }) {
      go(now); night(176, '#22303a'); glow(200, 70, 160, GOLD, 0.4); me(200, 70, 1.8); const B = [[70, 206, 20], [140, 198, 15], [204, 206, 22], [272, 198, 15], [334, 208, 20], [40, 252, 24], [112, 246, 18], [180, 258, 26], [256, 250, 20], [326, 260, 26]]; B.forEach(([x, y, w], n) => { const t = ramp(s, 0.2 + n * 0.32, 1 + n * 0.32), br = [1, 4, 6].includes(n) ? ramp(s, 5 + (n % 3) * 0.3, 5.8 + (n % 3) * 0.3) : 0; if (br > 0) { for (let q = 0; q < 6; q++) at(x + (q - 2.5) * w * 0.34 * (1 + br * 0.5), y + w * 0.5 + (q % 2) * 4, q * br, () => { path([[-6, -4], [3, -6], [7, 3], [-3, 5]]); g.closePath(); fill('#7a4a36'); ink(CLAY, 1, 1); }); ell(x, y + w * 0.75, w * 1.1 * br, 3); fill('rgba(70,120,180,0.6)'); return; } bowl(x, y, w); me(x, y, 0.036 * w, t); });
    },
    // 山后面透出光来：是它自己亮，还是被照亮的？他停下来问
    which({ s, now }) {
      go(now); sky(0.8); const k = ramp(s, 1.2, 5.6); glow(230, 150, 40 + 200 * k, GOLD, 0.05 + 0.8 * k); crag(120, 212, 200, 104, '#2c2f54'); crag(330, 212, 210, 122, '#2c2f54'); crag(226, 216, 180, 84, '#34365e'); ground(210, '#1e2830'); mat(120, 256, 22); naci(120, 242, 11, 1, 0.3); yama(312, 240, 13); words(132, 234, 218, 140, 1, LAMP, 20); for (let n = 0; n < 30; n++) { const t = (now * 0.18 + RND[n]) % 1; dot(150 + RND[n + 30] * 160, 140 - t * 80, 1.5, GOLD, k * Math.sin(Math.PI * t)); }
    },
    // 日、月、星、闪电、火都暗着；金光一亮，它们才跟着亮
    shine({ s, now }) {
      go(now); const d = 1 - ramp(s, 0.6, 2.4), k = ramp(s, 3.4, 6.4), a = Math.max(0.14, d, k); sky(Math.max(0.15, a * 0.9)); hills(214, 0.5); ground(220, '#1a222c'); const c = k > 0 ? 1 : 0; void c; sun(70, 74, 17, a); veil(a, () => { moon(330, 70, 1); }); for (const [x, y] of [[130, 40], [168, 66], [240, 38], [276, 74], [118, 98]]) { dot(x, y, 3, DEVA, a); glow(x, y, 14, DEVA, 0.6 * a); } veil(a, () => { zap(314, 112, 0.72); for (const [x, y, w] of [[296, 112, 34], [330, 112, 34], [312, 104, 34]]) { ell(x, y, w, 11); fill('#3a4468'); ink(PALE, 0.7, 1); } }); altar(78, 246, 0.8, 0.12 + 0.88 * a, 2); { const q = Math.max(0, k); glow(200, 158, 330 * q + 10, GOLD, 0.85 * q); me(200, 158, 0.5 + 1.9 * q, ramp(s, 2.4, 3.6)); [[70, 74], [330, 70], [240, 38], [130, 40], [312, 150], [78, 226]].forEach(([x, y]) => { for (let n = 0; n < 9; n++) { const t = (now * 0.4 + n / 9) % 1; dot(lerp(200, x, t), lerp(158, y, t), 1.8, GOLD, q * Math.sin(Math.PI * t)); } }); }
    },
    // 一棵倒着的无花果树：根在天上的金光里，枝叶垂下来
    figtree({ s, now }) {
      go(now); sky(0.9); glow(200, 0, 260, GOLD, 0.75); me(200, 18, 1.4); const k = ramp(s, 0.4, 6.4); hills(262, 0.6); ground(268, '#1a2830'); const lim = (P, w, c, t) => { const Q = []; for (let i = 0; i <= 24; i++) { if (i / 24 > t) break; Q.push(along(P, i / 24)); } if (Q.length < 2) return; for (let i = 1; i < Q.length; i++) seg(...Q[i - 1], ...Q[i], '96,64,48', 1, Math.max(1.4, w * (1 - (i / 24) * 0.7))); path(Q.map(([x, y]) => [x - w * 0.3, y])); ink(c, 0.7, 1); };
      for (const P of [[[196, 96], [170, 66], [128, 44], [70, 30]], [[204, 96], [236, 64], [280, 46], [336, 34]], [[198, 96], [184, 54], [158, 16], [140, -20]], [[204, 96], [218, 54], [246, 18], [262, -18]], [[200, 96], [200, 50], [198, 10], [200, -20]]]) lim(P, 9, BODHI, 1); lim([[200, 84], [202, 124], [198, 160]], 24, CLAY, 1); lim([[200, 84], [202, 124], [198, 166]], 26, CLAY, 1); const B = [[[198, 146], [160, 166], [110, 176], [50, 214]], [[200, 146], [240, 168], [296, 174], [350, 212]], [[198, 150], [176, 188], [140, 212], [116, 250]], [[200, 150], [224, 186], [256, 212], [286, 250]], [[199, 150], [202, 190], [196, 220], [202, 258]]]; B.forEach((P, n) => { const t = cl(k * 1.7 - n * 0.14); lim(P, 9, CLAY, t); for (let i = 3; i < 15; i++) { const u = i / 14; if (u > t) continue; const [x, y] = along(P, u); for (const e of [-1, 1]) at(x, y, e * 0.7 + Math.sin(now + i + n) * 0.08, () => { sh('M0 0 C-10 4 -10 15 0 25 C10 15 10 4 0 0 Z'); fill(e > 0 ? '#2c6a50' : '#24543f'); ink(JADE, 1, 1); seg(0, 2, 0, 20, JADE, 0.6, 0.7); }); } });
    },
    // 雷悬在头顶；火拼命烧，太阳、风、天神、死神都在跑
    bolt({ s, now }) {
      go(now); sky(0.6); hills(206, 0.7); ground(212, '#22262e'); for (const [x, y, w] of [[110, 24, 100], [290, 24, 100], [200, 14, 130]]) { ell(x, y, w, w * 0.24); fill('#343c60'); ink(PALE, 0.6, 1.1); } const k = ramp(s, 1.7, 2.8), f = 0.75 + 0.25 * Math.sin(now * 17); glow(200, 90, 130, DEVA, 0.55 * k * f); zap(200, 30, 1.45, k * f); const r = s < 7 ? s : 7, T = [[320, 0], [250, 1], [176, 2], [96, 3], [22, 4]]; altar(200, 262, 0.75, 0.6 + 0.6 * k, 2); flame(200, 236, 40 * k); T.forEach(([x0, n]) => { if (n === 1) return; const q = ((x0 / 440 + r * 0.075) % 1), x = q * 440 - 20, y = 232 - Math.abs(Math.sin(now * 6 + n)) * 5, e = Math.min(1, q * 8, (1 - q) * 8); for (let m = 1; m < 8; m++) dot(x - m * 7, y + Math.sin(m + n) * 3, 2.4 - m * 0.2, n === 0 ? BODHI : DEVA, e * (0.7 - m * 0.08)); if (n === 0) sun(x, y - 60, 12, e); else if (n === 2) light(x, y, 10, DEVA, e); else if (n === 3) { for (let m = 0; m < 46; m++) { const v = RND[m], a = now * 7 + m * 2.4; dot(x + Math.cos(a) * (3 + v * 15), y + 14 - v * 62 + Math.sin(a) * 2, 1.5, CLAY, e); } } else yama(x, y, 10, e); });
    },
    // 一只身体似的罐子快裂了：一个及时明白，升上去；一个又落进新的罐子里
    before({ s, now }) {
      go(now); night(204, '#22262e'); const c = ramp(s, 0.4, 2.8), b = ramp(s, 2.8, 4), u = ramp(s, 1.8, 6), v = ramp(s, 3.4, 6.2); for (const [x, e] of [[116, 0], [246, 1]]) { if (b < 0.98) { veil(1 - b, () => pot(x, 256, 84)); for (let n = 0; n < 4; n++) { const P = [[x - 20 + n * 14, 200], [x - 14 + n * 12, 216], [x - 22 + n * 14, 230], [x - 12 + n * 11, 248]]; const Q = []; for (let i = 0; i <= 12; i++) if (i / 12 <= cl(c * 1.4 - n * 0.12)) Q.push(along(P, i / 12)); if (Q.length > 1 && b < 0.5) { path(Q); ink('16,8,12', 1, 2.2); } } } if (b > 0) for (let n = 0; n < 9; n++) at(x + (n - 4) * 11 * (0.5 + b * 0.5), lerp(225, 254 + (n % 3) * 5, b), n * b, () => { path([[-8, -5], [3, -8], [9, 2], [-2, 7]]); g.closePath(); fill(n % 2 ? '#7a4a36' : '#8a5640'); ink(CLAY, b, 1.1); }); void e; } pot(344, 256, 84); glow(116, lerp(222, 70, u), 110 * u + 20, GOLD, 0.7 * u); stu(116, lerp(222, 70, u), 9, 1, u); const x = lerp(246, 344, v), y = lerp(222, 226, v) - Math.sin(Math.PI * v) * 92; glow(x, y, 34, LAMP, 0.6); stu(x, y, 8, 0.95, 0);
    },
    // 四样一样样出来：铜镜里、梦里、水里，看得越来越清；最后是大太阳下
    mirror({ s, now }) {
      go(now); sky(1); hills(218, 0.6); ground(224, '#1e2830'); const T = (n) => ramp(s, 0.2 + n * 1.9, 1.7 + n * 1.9); veil(T(0), () => { at(58, 164, 0, () => { sh('M-5 38 L5 38 L4 58 L-4 58 Z'); fill('#6a4630'); ink(CLAY, 1, 1.2); ell(0, 0, 35, 40); fill('#6a4428'); ink(CLAY, 1, 3); ell(0, 0, 29, 34); fill('#94683c'); ink('60,36,20', 0.9, 1); seg(-16, 14, 10, -20, '255,240,205', 0.5, 3); }); me(58, 162, 0.9, 0.9); }); veil(T(1), () => { for (let n = 0; n < 6; n++) murk(150 + Math.cos(n) * 18, 84 + Math.sin(n * 2) * 9, 44, 24, 0.75, '96,82,156'); hut(150, 254, 1.1, 1, 0.2); me(150, 84, 0.75, 0.55); for (let n = 0; n < 5; n++) dot(150 + Math.sin(n) * 4, 196 - n * 18, 2, DREAM, 0.9); }); veil(T(2), () => { ell(240, 254, 46, 17); fill('#1a4a78'); ink(CLAY, 1, 1.6); for (let n = 0; n < 5; n++) { const w = 26 - n * 4; seg(240 - w * 0.5 + Math.sin(now * 2 + n) * 4, 246 + n * 4, 240 + w * 0.5 + Math.sin(now * 2 + n) * 4, 246 + n * 4, GOLD, 0.9, 1.8); } glow(240, 252, 40, GOLD, 0.5); me(240, 170, 0.6, 0.5); }); veil(T(3), () => { glow(334, 90, 120, GOLD, 0.7); me(312, 72, 1.5); tree(344, 252, 0.95); path([[340, 254], [352, 254], [420, 270], [470, 278], [440, 288], [380, 280]]); g.closePath(); fill('rgba(3,5,14,0.85)'); });
    },
    // 水面五点光起起落落；上面一层又一层的云，最高处整片都是金的
    layers({ s, now }) {
      go(now); const k = ramp(s, 0.4, 7); sky(1); glow(200, -10, 360, GOLD, 0.25 + 0.65 * ramp(s, 4.6, 7)); pond(248, 0.2); for (let n = 0; n < 5; n++) { const v = Math.sin(now * 0.9 + n * 1.3); light(64 + n * 68, 250 - v * 20, 6.5, LAMP, cl(0.6 + v)); } for (let m = 0; m < 4; m++) { const y = 208 - m * 48, o = ramp(s, 0.4 + m * 1.2, 1.8 + m * 1.2); veil(0.25 + 0.7 * o, () => { for (let n = 0; n < 13; n++) { const x = L + n * 100 + (m % 2) * 46 + Math.sin(now * 0.2 + m) * 6; if (Math.abs(x - 200) < 30) continue; murk(x, y, 74, 20, 0.85, ['70,86,140', '86,102,156', '132,130,172', '196,170,150'][m]); } }); } const y = lerp(238, 36, k); for (let q = 0; q < 26; q++) { const v = 238 - q * 8; if (v > y + 8) dot(200 + Math.sin(q) * 2, v, 1.6, GOLD, 0.7); } glow(200, y, 60, GOLD, 0.6); naci(200, y, 10, 1 - 0.95 * ramp(k, 0.8, 1), 0.2 + 0.8 * k); me(200, y, 1.4, ramp(k, 0.8, 1));
    },
    // 许多人举着火把满山找，找不到；坐下来的那个，心里亮了
    search({ s, now }) {
      go(now); night(170, '#1a262e'); crag(90, 186, 200, 90, '#2e3158'); crag(320, 186, 200, 76, '#2e3158'); [[60, 160, 1], [112, 136, -1], [150, 184, 1], [300, 148, -1], [352, 170, 1], [262, 190, -1], [40, 224, 1], [364, 226, -1]].forEach(([x, y, e], n) => { const u = x + Math.sin(s * 0.9 + n * 2) * 20 * e, a = 1 - 0.45 * ramp(s, 4.4, 6.6); veil(a, () => { seg(u + 7, y + 2, u + 11, y - 12, CLAY, 1, 2.4); flame(u + 11, y - 11, 14); stu(u, y, 5.6, 1); }); }); const k = ramp(s, 2.6, 6.4); mat(200, 256, 30); glow(200, 238, 150 * k + 4, GOLD, 0.7 * k); naci(200, 238, 13, 1, 0.05 + 0.95 * k); me(200, 238, 0.9 * k, k);
    },
    // 五只水鸟搅着水；停下来，水平了，才映出整片金光
    still({ s, now }) {
      go(now); const c = ramp(s, 2, 5.4); sky(1); hills(160, 0.7); glow(200, 92, 150, GOLD, 0.45); me(200, 92, 1.7); pond(170, c); const m = s < 4 ? s - (s * s) / 8 : 2; [[52, 200, 0], [96, 240, 1], [58, 276, 2], [312, 246, 3], [350, 202, 4]].forEach(([x, y, n]) => { const u = x + Math.sin(m * 3 + n * 1.7) * 26, v = y + Math.cos(m * 3 + n) * 5; for (let q = 0; q < 3; q++) { const t = (now * 0.6 + q / 3) % 1; ell(u, v + 4, 14 + t * 40, 3 + t * 9); ink(DEVA, 0.7 * (1 - t) * (1 - c), 1.2); } sh2(u, v, n % 2 ? -1 : 1, c); }); for (let q = 0; q < 26; q++) { const v = 178 + q * 4, w = 30 * (1 - Math.abs(q - 12) / 14) + 4, j = Math.sin(now * 3 + q * 1.3) * 24 * (1 - c); if (w > 4) seg(200 + j - w, v, 200 + j + w, v, GOLD, 0.12 + 0.6 * c, 2.2); } veil(c, () => me(200, 226, 1.4, 0.95));
    },
    // 雾里抓不着；老师说一句「在」，雾就开了，光一直在那里
    is({ s, now }) {
      go(now); sky(0.9); const k = ramp(s, 2.6, 6.2); hills(190, 0.7); glow(250, 104, 220 * k + 10, GOLD, 0.7 * k); me(250, 104, 2, 0.1 + 0.9 * k); crag(250, 206, 240, 62, '#34365e'); ground(204, '#1e2c34'); for (let n = 0; n < 18; n++) { const e = n % 2 ? 1 : -1; murk(200 + (RND[n] - 0.5) * 300 + e * 300 * k, 60 + RND[n + 20] * 130, 90, 32, 0.6 * (1 - k * 0.8), '96,100,134'); } mat(92, 258, 22); naci(92, 244, 11, 1, 0.1 + 0.8 * k); yama(182, 238, 13); if (s < 2.4) for (let n = 0; n < 12; n++) { const t = cl(s * 0.6 - n * 0.03), y = 236 - Math.sin(t * Math.PI) * 90; dot(lerp(96, 236, t) + n, y + (n % 3) * 4, 1.8, LAMP, 1 - t); } if (s > 1.6) words(172, 234, 102, 238, 1, GOLD, 26);
    },
    // 他手里的金子、链子、琴、花，一样样放进河里漂走；最后只剩一点金光
    letgo({ s, now }) {
      go(now); sky(1); hills(160, 0.8); ground(166, '#1e3034'); river([[-420, 236], [0, 232], [200, 240], [420, 226], [820, 230]], 62, 62); const D = [[() => gold(0, 6, 0.75), 0], [() => beads([[-14, -4], [-8, 6], [6, 7], [14, -3]], 0.9), 1], [() => veena(0, 2, 0.62), 2], [() => { blossom(0, 0, 9, 0.2, PINK, 1); blossom(14, 3, 7, 0.9, PINK, 1); }, 3]]; D.forEach(([f, n]) => { const t = ramp(s, 0.6 + n * 0.9, 1.6 + n * 0.9), d = Math.max(0, s - 1.6 - n * 0.9), x0 = 96 + n * 21, y0 = 172 - (n % 2) * 16; const x = lerp(x0, 170, t) + d * 46, y = lerp(y0, 236 + (n % 2) * 12, t) + Math.sin(now * 2 + n) * 1.5 * t; at(x, y, 0.06 * Math.sin(now * 2 + n) * t, () => { if (t > 0.9) { ell(0, 8, 26, 6); fill('#2c5a48'); ink(JADE, 1, 1.2); } f(); }); }); const k = ramp(s, 3.6, 6.8); mat(64, 200, 26); glow(64, 184, 170 * k + 2, GOLD, 0.65 * k); naci(64, 184, 12, 1, 0.1 + 0.9 * k);
    },
    // 一团打了结的绳捆着金光；结一个个断开，光散出来
    knots({ s, now }) {
      go(now); night(232, '#22262e'); const k = ramp(s, 1, 6.6), b = (n) => ramp(s, 0.8 + n * 0.9, 1.6 + n * 0.9); glow(200, 146, 50 + 210 * k, GOLD, 0.3 + 0.55 * k); me(200, 146, 1.5 + 1 * k); for (const e of [-1, 1]) { sh(e < 0 ? 'M56 252 L60 62 L70 56 L78 64 L76 252 Z' : 'M324 252 L322 64 L330 56 L340 62 L344 252 Z'); fill('#5a3a2c'); ink(CLAY, 1, 1.4); } const Rp = [[96, 176, 176, 2], [146, 146, 150, 0], [186, 112, 260, 1], [126, 214, 252, 3], [212, 84, 118, 4]]; Rp.forEach(([y0, y1, x, n]) => { const c = b(n), y = lerp(y0, y1, (x - 70) / 260); if (c <= 0) { rope(68, y0, x, y, 7, 1, 5); rope(x, y, 332, y1, 7, 1, 5); for (let q = 0; q < 4; q++) { ell(x, y + 3, 14 - q * 2, 9 - q, q * 0.8 + n); ink('110,78,50', 1, 4.4); ell(x, y + 3, 14 - q * 2, 9 - q, q * 0.8 + n); ink('224,188,130', 1, 2.6); } } else { const f = c * c; rope(68, y0, lerp(x, 78 + n * 5, f), lerp(y, 246 + n * 3, f), 7, 1, 5); rope(332, y1, lerp(x, 320 - n * 5, f), lerp(y, 246 + n * 3, f), 7, 1, 5); if (c < 1) glow(x, y, 60, DEVA, 0.9 * (1 - c)); } });
    },
    // 从心里长出一百零一条细脉，像树根一样四散；只有一条往上，走到顶
    veins({ s, now }) {
      go(now); sky(0.8); const k = ramp(s, 0.2, 4), u = ramp(s, 3.6, 7); murk(200, 170, 200, 150, 0.4); for (let n = 0; n < 100; n++) { const a = -Math.PI / 2 + 0.3 + (n / 99) * (TAU - 0.6), d = 90 + RND[n] * 90, w = (RND[n + 100] - 0.5) * 0.9, P = []; for (let i = 0; i <= 16; i++) { const t = (i / 16) * k; P.push([200 + Math.cos(a + w * t) * d * t * 1.15 + Math.sin(t * 9 + n) * 4 * t, 178 + Math.sin(a + w * t) * d * t * 0.82]); } path(P); ink('150,84,84', 0.7, 1.2); const t = (now * 0.25 + RND[n]) % 1, [x, y] = along(P, t); if (n % 3 === 0) dot(x, y, 1.6, LAMP, 0.8 * k * (1 - t)); } const P = [[200, 178], [204, 130], [197, 84], [200, 24]], Q = []; for (let i = 0; i <= 24; i++) Q.push(along(P, (i / 24) * k)); path(Q); ink(GOLD, 1, 4); glow(200, 20, 170 * u + 2, GOLD, 0.7 * u); me(200, 178, 0.9, 1 - 0.7 * u); const [x, y] = along(P, u); me(x, y, 1.2);
    },
    // 一丛长草，外皮剥开，一根发亮的芯稳稳地抽出来
    reed({ s, now }) {
      go(now); night(246, '#1e3034'); for (let n = 0; n < 40; n++) { const x = 40 + n * 8.2, h = 110 + RND[n] * 80, b = (x - 200) * 0.16 + Math.sin(now * 0.8 + n) * 3; if (Math.abs(x - 200) < 34) continue; g.beginPath(); g.moveTo(x, 262); g.quadraticCurveTo(x + b * 0.3, 262 - h * 0.6, x + b, 262 - h); ink(n % 2 ? '84,130,104' : JADE, 0.8, 2); if (n % 4 === 0) for (let m = 0; m < 6; m++) seg(x + b, 262 - h + m * 3, x + b + (m % 2 ? 5 : -5), 258 - h + m * 3, '210,190,150', 0.8, 1); } const k = ramp(s, 1.4, 6.8), y = 96 * k; glow(200, 160 - y * 0.6, 60 + 110 * k, GOLD, 0.25 + 0.5 * k); path([[197.6, 262 - y * 0.95], [198.6, 96 - y * 0.65], [200, 84 - y * 0.65], [201.4, 96 - y * 0.65], [202.4, 262 - y * 0.95]]); g.closePath(); fill('#fff0c0'); ink(GOLD, 1, 2); me(200, 92 - y * 0.62, 0.9 + 0.5 * k); for (const e of [-1, 1]) { const o = 10 + 24 * ramp(s, 0.4, 3); g.beginPath(); g.moveTo(200 + e * 2, 264); g.bezierCurveTo(200 + e * 14, 220, 200 + e * 8, 180, 200 + e * o, 112); g.bezierCurveTo(200 + e * 5, 160, 200 + e * 3, 200, 200 - e * 1, 264); g.closePath(); fill(e > 0 ? '#3c7058' : '#2f5c48'); ink(JADE, 1, 1.5); }
    },
    // 他从死神的门里走出来，身上的灰落尽，天亮了；后面的人也一个个亮起来
    end({ s, now }) {
      go(now); const k = ramp(s, 0.6, 5.4), d = ramp(s, 2.4, 7); sky(1 - 0.5 * d); dawn(0.8 * d); hills(180, 0.7); ground(186, '#26303a'); murk(20, 120, 150, 120, 0.8); darkHall(44, 214, 1.4); yama(78, 226, 11); const P = [[96, 240], [160, 236], [224, 206], [270, 140], [286, 84]]; const [x, y] = along(P, k); glow(290, 80, 250, GOLD, 0.2 + 0.6 * d); for (let n = 0; n < 40; n++) { const t = (now * 0.4 + RND[n]) % 1, q = cl(k * 1.2 - RND[n + 40] * 0.4), [u, v] = along(P, Math.max(0, k - 0.05 - RND[n + 60] * 0.1)); dot(u + (RND[n + 80] - 0.5) * 20, v + 6 + t * 40, 1.8, '130,126,150', (1 - t) * (k < 0.8 ? 0.9 : 0) * cl(q * 4)); } me(x, y, 1.4 * d, d); naci(x, y, 12, 1 - 0.95 * d, 0.3 + 0.7 * k); [[150, 262], [190, 254], [232, 264], [274, 252], [316, 262], [356, 250]].forEach(([u, v], n) => { const t = ramp(s, 3.6 + n * 0.5, 5 + n * 0.5); mat(u, v + 9, 12); stu(u, v, 6.4, 1, t); });
    },
  };
  /** 浮在水上的水鸟：静下来时把头收好 */
  function sh2(x, y, e, c) { at(x, y, 0, () => { g.scale(e * 1.05, 1.05); sh('M-17 -2 C-20 -10 -12 -10 -6 -10 C2 -13 10 -10 13 -4 C10 6 -10 7 -17 -2 Z'); fill('#aeb8d4'); ink(DEVA, 1, 1.2); const h = lerp(-24, -17, c); g.beginPath(); g.moveTo(9, -6); g.quadraticCurveTo(17, -14, 12, h); ink('214,222,244', 1, 4); ell(13, h, 4.4, 3.4); fill('#d6def4'); path([[17, h - 1], [23, h + 1], [17, h + 2]]); g.closePath(); fill('#e0964c'); }); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
