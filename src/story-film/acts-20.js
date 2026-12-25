// 《使徒行传》第 20 章「讲成故事」：点了好些灯的三楼、空了的窗台、一个人走的那段路，和米利都海边的告别。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK } from './acts-stage.js';

const eld = (cloth, shade, sash, wrap, beard) => ({ ...FOLK.elder, top: cloth, cloth, shade, sash, wrap, band: shade, hair: beard, beard });
const EXTRA = {
  ...ACTS_FOLK,
  eutychus: { ...FOLK.child, skin: '#b57c55', hair: '#2a1a18', top: '#d6b455', cloth: '#d6b455', shade: '#b3913f', sash: '#5f8a7a' },
  tychicus: { ...FOLK.man, hair: '#6a4a34', beard: 0, top: '#9a7fa8', cloth: '#9a7fa8', shade: '#775f84', sash: '#ead9ae' },
  eld1: eld('#6f8a8f', '#526a6e', '#e8cf9a', '#e6dfd0', '#efe9dd'), eld2: eld('#a8705a', '#825240', '#efe0bf', '#ecd9c4', '#cfc6b4'), eld3: eld('#7a6a94', '#5b4e72', '#e0c07a', '#ddd5e6', '#e6dfd2'), eld4: { ...eld('#8f9a62', '#6d7747', '#ead9ae', 0, '#9a8f84'), wrap: 0 }, eld5: { ...eld('#c2a05a', '#99793c', '#6a4a34', 0, '#5a4a40'), wrap: 0 },
};
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b), k = cl(t); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], k))).join(',')})`; };
const mod = (x, m) => ((x % m) + m) % m;

/** 希腊、罗马城里共用的东西 */
const greek = (K) => {
  const { g } = K, S = bibleStage(K, EXTRA), { poly, limb, box, oval, glow, fade, put, person } = S;
  /** 正在走：这个参数还没走到，就给走路的相位 */
  const go = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.2 ? now * 7 : null);
  const heading = (p, B, key, rest) => { const d = (B.p[key] ?? p[key]) - p[key]; return Math.abs(d) > 1.2 ? Math.sign(d) : rest; };
  const column = (x, y, h, w = 16, c = '#eadfca', d = '#c9b999') => { box(x - w / 2, y - h, w, h, c); box(x + w * 0.14, y - h, w * 0.36, h, d); for (const u of [-0.24, 0]) limb([[x + w * u, y - h + 4], [x + w * u, y - 4]], d, 1); box(x - w * 0.72, y - h - 6, w * 1.44, 7, c, 1); box(x - w * 0.72, y - 6, w * 1.44, 7, d, 1); };
  const temple = (x, y, k, c = '#efe4cd', d = '#cdbb98') => put(x, y, k, () => { for (let n = 0; n < 3; n++) box(-74 + n * 5, -5 - n * 5, 148 - n * 10, 5, n % 2 ? d : c); box(-54, -64, 108, 50, '#8f7c68'); box(-12, -56, 24, 42, '#5b4a44'); for (let n = 0; n < 6; n++) column(-55 + n * 22, -15, 50, 9, c, d); box(-64, -78, 128, 9, c); poly([[-68, -78], [0, -102], [68, -78]], d); poly([[-52, -80], [0, -98], [52, -80]], '#b8785a'); });
  /** 红瓦白墙的房子一排一排：y 地面，k 大小，t 夜色，lit 多少窗亮着 */
  const town = (y, k, t = 0, lit = 0, seed = 0, x0 = -1500, x1 = 1900) => { const w = 62 * k; for (let n = 0; n * w + x0 < x1; n++) { const i = (n * 7 + seed) % 180, x = x0 + n * w, h = (32 + RN[i] * 40) * k; box(x, y - h, w + 1, h + 30, mix(['#eedfc3', '#e0c9a4', '#f2e8d4', '#d8b98e'][i % 4], ['#2b3158', '#242a4e', '#323862'][i % 3], t)); poly([[x - 4 * k, y - h], [x + w / 2, y - h - (11 + RN[i + 9] * 9) * k], [x + w + 4 * k, y - h]], mix(i % 2 ? '#c8704c' : '#b8603f', i % 2 ? '#3d2f58' : '#352a50', t)); for (const u of [0.22, 0.6]) { const on = RN[i + (u > 0.5 ? 200 : 260)] < lit; box(x + w * u, y - h * 0.62, 9 * k, 12 * k, on ? '#ffcf82' : mix('#86604a', '#171a38', t), 1); if (on && k > 0.5) glow(x + w * u + 4 * k, y - h * 0.62 + 6 * k, 22 * k, 0.35); } } };
  /** 哥林多城后面的大石山 */
  const crag = (x, y, k, c = '#a98f7c', d = '#8b7466') => { poly([[x - 230 * k, y], [x - 150 * k, y - 62 * k], [x - 96 * k, y - 122 * k], [x - 58 * k, y - 128 * k], [x - 20 * k, y - 146 * k], [x + 44 * k, y - 138 * k], [x + 78 * k, y - 110 * k], [x + 130 * k, y - 60 * k], [x + 230 * k, y]], c); poly([[x + 6 * k, y], [x + 22 * k, y - 80 * k], [x - 4 * k, y - 142 * k], [x + 44 * k, y - 138 * k], [x + 78 * k, y - 110 * k], [x + 130 * k, y - 60 * k], [x + 230 * k, y]], d); for (let n = 0; n < 5; n++) box(x + (-20 + n * 13) * k, y - (149 - n * 1.6) * k, 8 * k, 7 * k, d); };
  /** 远处的小人：脚在 (x, y)，高约 62；up 举手 */
  const COAT = ['#c96f4c', '#4f8a8f', '#e2c27a', '#8a6a9f', '#7f9f6a', '#d8c9a8', '#a8503f', '#5f7fa8'];
  const mini = (x, y, k, i, face = 1, up = 0, dim = 0) => put(x, y, k, () => { const c = mix(COAT[mod(i, 8)], '#232849', dim), sk = mix(['#a56b45', '#94603d', '#b57c55'][mod(i, 3)], '#232849', dim), hr = mix(['#2a1c1a', '#4a3024', '#8a8078'][mod(i * 5, 3)], '#171a38', dim); limb([[-3, -2], [-3, -12]], sk, 3.4); limb([[4, -2], [4, -12]], sk, 3.4); poly([[-6, -46], [6, -46], [10, -6], [-9, -6]], c); limb([[-5, -44], [5, -44]], c, 5); limb([[4, -42], [lerp(8, 13, up), lerp(-30, -50, up)], [lerp(9, 11, up), lerp(-22, -64, up)]], sk, 3.6); oval(0, -55, 6, 7, hr); oval(1.6, -54, 5, 6, sk); }, 0, face);
  const stool = (x, y, h = 22) => { for (const u of [-11, 9]) limb([[x + u, y], [x + u * 0.8, y - h]], '#6b4530', 4); box(x - 16, y - h - 3, 31, 6, '#9a6a44', 2); };
  /** 卷起来的帐棚布 */
  const roll = (x, y, w, r, c = '#b08a5c', d = '#8a6440') => { box(x - w / 2, y - r * 2, w, r * 2, c, r * 0.6); for (const u of [-0.28, 0.24]) box(x + w * u - 2, y - r * 2, 4, r * 2, d); oval(x + w / 2 - 2, y - r, r * 0.6, r, d); oval(x + w / 2 - 2, y - r, r * 0.3, r * 0.5, c); };
  const loaf = (x, y, k = 1) => { oval(x, y - 4 * k, 12 * k, 5.4 * k, '#c98a48'); oval(x - 1.5 * k, y - 5.4 * k, 9 * k, 3.2 * k, '#e0aa66'); for (const u of [-5, 0, 5]) limb([[x + (u - 1) * k, y - 7 * k], [x + (u + 1) * k, y - 3.6 * k]], '#a86c34', 1.1 * k); };
  /** 摊开的书卷，中点 (x, y) */
  const scroll = (x, y, k = 1, w = 34) => put(x, y, k, () => { box(-w / 2, -9, w, 18, '#f3e6c4'); for (let n = 0; n < 4; n++) limb([[-w / 2 + 5, -5 + n * 3.4], [w / 2 - 5 - (n % 2) * 6, -5 + n * 3.4]], '#a8906a', 0.8); for (const u of [-w / 2, w / 2]) { box(u - 2.6, -12, 5.2, 24, '#e2cd9c', 2); limb([[u, -15], [u, 15]], '#7a5236', 1.8); } });
  /** 背着的小包袱，挂在手杖头上 */
  const pack = (x, y, f = 1) => { limb([[x + 16 * f, y + 20], [x - 22 * f, y - 10]], '#7a5236', 3); oval(x - 24 * f, y, 11, 13, '#c9a878'); poly([[x - 30 * f, y - 10], [x - 18 * f, y - 10], [x - 24 * f, y - 3]], '#a68555'); };
  const veil = (c, a) => { if (a <= 0.01) return; g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(-1600, -900, 3600, 2200); };
  const paving = (y, c, d) => { S.flat(y, c); for (let n = -14; n < 24; n++) limb([[n * 70 - (n - 3) * 6, y + 2], [n * 70 + (n - 3) * 60, y + 260]], d, 1.6); for (const h of [14, 36, 70, 120]) limb([[-1500, y + h], [1900, y + h]], d, 1.4); };
  return { ...S, go, heading, column, temple, town, crag, mini, stool, roll, loaf, scroll, pack, veil, paving, mix };
};
const DAYC = { cx: 200, cy: 140, z: 1 };
const SHORE = { ...DAYC, come: 1, tell: 0, far: 0, sleeve: 0, down: 0, point: 0, dusk: 0, look: 0 };
const START = {
  leave: { ...DAYC, px: 200, bye: 0 },
  road: { ...DAYC, px: -20 },
  harbor: { ...DAYC, ship: 330, tell: 0, px: 196, mx: -60 },
  troas: { ...DAYC, ship: 640, wave: 0 },
  upper: { ...DAYC, tell: 1, doze: 0, gone: 0, turn: 0, oil: 0 },
  streetn: { ...DAYC, run: 0, px: 300, kneel: 0, up: 0 },
  upper2: { ...DAYC, tell: 0, doze: 1, turn: 1 },
  upperlate: { ...DAYC, cut: 0, dawn: 0 },
  morning: { ...DAYC, out: 0 },
  path: { ...DAYC, px: 20 },
  sail: { ...DAYC, isle: 0 }, pass: { ...DAYC, isle: 0 },
  wait: { ...DAYC, run: 0, dusk: 0 },
  shore: { ...SHORE, come: 0 }, shore2: SHORE, shore3: { ...SHORE, dusk: 1 },
  homes: { ...DAYC, px: 40 },
  flock: { ...DAYC, wolf: 0, home: 0 },
  hands: { ...DAYC, open: 0 },
  bye: { ...DAYC, kneel: 0, cry: 0, hug: 0 },
  byehug: { ...DAYC, hug: 0 },
  sew: { ...DAYC },
  plank: { ...DAYC, go: 0, wind: 0 },
};
export const BEATS = chain(START, [
  ['以弗所安静下来了', 'leave', 7, { cx: 200, cy: 146, z: 1.2, bye: 1 }],
  ['他想把从前走过的地方', 'road', 7, { px: 170, cx: 200, z: 0.95 }],
  ['马其顿，然后是希腊', 'road', 6, { px: 292, cx: 270, cy: 156, z: 1.4 }],
  ['有人来报信', 'harbor', 6, { cx: 170, cy: 158, z: 1.6, mx: 146, tell: 1 }],
  ['保罗不在上面', 'harbor', 8, { cx: 200, cy: 136, z: 0.9, ship: 384, px: 30, mx: 146, tell: 0 }],
  ['同行的有七个人', 'troas', 6, { cx: 170, cy: 156, z: 1.35 }],
  ['海上走了五天', 'troas', 8, { cx: 220, cy: 138, z: 0.95, ship: 356, wave: 1 }],
  ['我们聚在一间屋子里掰饼', 'upper', 7, { cx: 200, cy: 142, z: 0.95 }],
  ['灯一盏挨一盏', 'upper', 6, { cx: 164, cy: 92, z: 1.9 }],
  ['有个年轻人叫犹推古', 'upper', 6, { cx: 340, cy: 150, z: 1.8 }],
  ['保罗天一亮就要走', 'upper', 6, { cx: 104, cy: 156, z: 1.7 }],
  ['犹推古的头往下一点', 'upper', 7, { cx: 344, cy: 146, z: 2.3, doze: 0.6 }],
  ['窗台上的人「睡熟了」', 'upper', 6, { cx: 220, cy: 146, z: 1.1, doze: 1 }],
  ['窗台空了', 'upper2', 7, { cx: 346, cy: 146, z: 2.1, turn: 1 }],
  ['楼下有人喊', 'streetn', 7, { cx: 200, cy: 120, z: 0.86, run: 1 }],
  ['保罗从人群里挤过来', 'streetn', 7, { cx: 190, cy: 176, z: 1.7, px: 226, kneel: 1 }],
  ['街上一点声音也没有', 'streetn', 6, { cx: 200, cy: 140, z: 1 }],
  ['不要慌乱', 'streetn', 7, { cx: 200, cy: 186, z: 2.3, up: 1 }],
  ['他们又回到楼上', 'upperlate', 7, { cx: 170, cy: 158, z: 1.4, cut: 1, dawn: 0.2 }],
  ['直到天亮', 'upperlate', 7, { cx: 214, cy: 140, z: 0.98, dawn: 1 }],
  ['年轻人自己走出了门', 'morning', 7, { cx: 200, cy: 158, z: 1.35, out: 1 }],
  ['三楼那扇窗下面', 'morning', 6, { cx: 236, cy: 66, z: 1.5 }],
  ['保罗没有上船', 'path', 7, { px: 120, cx: 200, z: 0.9, cy: 136 }],
  ['一整夜没睡的人', 'path', 8, { px: 230, cx: 240, cy: 160, z: 1.5 }],
  ['在亚朔，他上了我们的船', 'sail', 8, { isle: 1, z: 1.05 }],
  ['船从以弗所外面开了过去', 'pass', 8, { isle: 1, cx: 200, cy: 136, z: 1.1 }],
  ['他知道，一上岸就走不开了', 'pass', 6, { isle: 1.35, cx: 190, cy: 158, z: 2 }],
  ['可是船到了米利都', 'wait', 7, { cx: 200, cy: 146, z: 1.05, run: 1 }],
  ['保罗在海边等着他们', 'wait', 7, { cx: 214, cy: 164, z: 1.5, dusk: 1 }],
  ['他们来了，鞋上全是土', 'shore', 8, { cx: 200, cy: 142, z: 0.98, come: 1 }],
  ['是怎样为人的', 'shore', 6, { cx: 150, cy: 158, z: 1.7, tell: 1 }],
  ['他挨家挨户地走', 'homes', 8, { px: 262, cx: 210, cy: 150, z: 1.15 }],
  ['他朝南边的海转过脸去', 'shore2', 7, { cx: 150, cy: 146, z: 1.4, far: 1 }],
  ['抓住了他的袖子', 'shore2', 6, { cx: 172, cy: 184, z: 2.3, far: 0, sleeve: 1 }],
  ['然后他说了那句话', 'shore3', 7, { cx: 160, cy: 154, z: 1.8, tell: 0.5 }],
  ['只有海浪打在石头上', 'shore3', 6, { cx: 230, cy: 140, z: 0.95, tell: 0, down: 0.6 }],
  ['山坡上有个孩子', 'flock', 7, { cx: 200, cy: 150, z: 1.25, home: 1 }],
  ['必有凶恶的豺狼', 'flock', 7, { cx: 230, cy: 122, z: 1.05, wolf: 1, home: 1 }],
  ['几个长老都低下头去', 'shore3', 6, { cx: 280, cy: 170, z: 1.9, down: 1, look: 1 }],
  ['他伸出两只手', 'hands', 8, { open: 1, z: 1.1 }],
  ['我这两只手供给了我自己', 'sew', 7, { cx: 200, cy: 160, z: 1.6 }],
  ['保罗在石滩上跪了下来', 'bye', 7, { cx: 200, cy: 152, z: 1.15, kneel: 1 }],
  ['先哭出声的', 'bye', 6, { cx: 280, cy: 176, z: 1.9, cry: 1 }],
  ['他们抱住他的脖子', 'byehug', 7, { cx: 180, cy: 156, z: 1.7, hug: 1 }],
  ['风来了', 'plank', 6, { cx: 300, cy: 96, z: 1.2, wind: 1 }],
  ['一直走到水边', 'plank', 8, { cx: 196, cy: 160, z: 1.45, go: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = greek(K), { poly, limb, box, oval, glow, fade, put, lens, person, flat, go, heading, column, temple, town, crag, mini, stool, roll, loaf, pack, veil, paving } = S;
  const speak = (now, t, o = 0) => [lerp(8, 30, t), lerp(-40, -60 + Math.sin(now * 2.1 + o) * 5, t)];
  const coast = (v, now, dusk, base = 176) => { S.sky(dusk > 0.5 ? 'dusk' : 'day', v, now, { hills: ['#9aa7a0', '#7f9488'].map((c) => S.mix(c, '#6a567a', dusk * 0.8)), sun: dusk > 0.5 ? [300, 112, 17] : [90, 26, 15], y: base + 4 }); lens(v, 0.7, () => { for (let k = 0; k < 4; k++) S.sea(k, now, { base, c: dusk > 0.5 ? ['#5f7a9c', '#506b8e', '#43597c', '#384a6a'][k] : undefined }); if (dusk > 0.5) for (let n = 0; n < 9; n++) limb([[270 - n * 3 + Math.sin(now + n) * 5, base + 4 + n * 5], [300 + n * 5 + Math.sin(now + n) * 5, base + 4 + n * 5]], 'rgba(255,220,160,.55)', 2); }); };
  const beach = (y, dusk) => { flat(y, S.mix('#dcc79c', '#a68a88', dusk * 0.7)); for (let n = -12; n < 24; n++) { oval(n * 41 + RN[n + 20] * 26, y + 10 + RN[n + 60] * 62, 5 + RN[n + 90] * 6, 3 + RN[n + 90] * 2, S.mix(n % 2 ? '#c4ad84' : '#b9a27c', '#8a7078', dusk * 0.7)); } };
  /** 岸边一道白浪 */
  const surf = (y, now) => { for (let k = 0; k < 2; k++) { const q = []; for (let x = -1500; x <= 1900; x += 20) q.push([x, y - 5 + k * 5 + Math.sin(x * 0.03 + now * (0.9 + k * 0.4) + k) * 3 + Math.sin(now * 0.8 + k) * 3]); limb(q, k ? 'rgba(255,255,250,.55)' : 'rgba(255,255,250,.85)', k ? 2 : 3); } };
  /** 挂着或放着的小灯 */
  const lamp = (x, y, k, now) => { limb([[x, y - 60 * k], [x, y - 12 * k]], '#6b5040', 1.2); S.oil(x, y, k, now); };
  const kneel = (who, x, y, o = {}) => person(who, x, y, { sit: 1, seat: 15, ...o });

  /** 三楼的屋子。doze 窗台上的人打瞌睡，gone 窗台空了，turn 大家回头，late 他回来了，dawn 天亮 */
  const upper = ({ now, p }, mode) => {
    const late = mode === 'late', gone = mode === 'gone', v = S.cam(p, now), D = late ? p.dawn : 0; S.wash([S.mix('#4a2f3c', '#a88a78', D), S.mix('#8a5444', '#caa88a', D), S.mix('#a8684a', '#d9b898', D)]);
    lens(v, 0.95, () => { box(-1500, 28, 3400, 9, S.mix('#382430', '#7a5a48', D)); for (let n = -9; n < 14; n++) box(n * 90 + 10, 14, 14, 14, S.mix('#382430', '#7a5a48', D)); box(-1500, 188, 3400, 50, S.mix('#744238', '#b08a70', D)); for (let n = 0; n < 24; n++) box(-360 + RN[n] * 1100, 54 + RN[n + 30] * 120, 16, 2.4, 'rgba(60,30,34,.2)', 1);
      box(-130, 74, 56, 156, '#382430'); box(-124, 80, 44, 150, S.mix('#1c1626', '#8f7a70', D)); });
    lens(v, 1, () => {
      // 窗：高大的一扇，窗台在 y=196
      box(300, 72, 92, 130, S.mix('#382430', '#7a5a48', D), 3); box(307, 79, 78, 117, S.mix('#141a42', '#f3c08a', D)); if (D < 0.5) { for (let n = 0; n < 16; n++) oval(310 + RN[n] * 72, 82 + RN[n + 20] * 80, 0.9, 0.9, `rgba(255,250,230,${1 - D * 2})`); oval(366, 98, 7, 7, '#f1ecd8'); } g.save(); g.beginPath(); g.rect(307, 79, 78, 117); g.clip(); town(200, 0.4, 1 - D, 0.12, 9, 290, 400); g.restore(); box(292, 194, 108, 9, S.mix('#4a3038', '#96705a', D), 2);
      const sway = Math.sin(now * 0.8) * 4; poly([[307, 79], [322, 79], [317 + sway * 0.4, 140], [324 + sway, 190], [307, 192]], '#b06a52'); 
      flat(228, S.mix('#5f3a36', '#a07e66', D)); for (let n = -10; n < 20; n++) limb([[n * 60, 229], [n * 60 + (n - 3) * 26, 330]], S.mix('#4e2f2e', '#8b6b55', D), 1.6);
      for (const [x, y] of [[-60, 104], [24, 96], [88, 88], [152, 94], [216, 88], [274, 98], [440, 98], [500, 104]]) lamp(x, y, 0.85, now);
      // 后排的人
      for (const [x, i] of [[-70, 1], [-44, 4], [2, 6], [30, 2], [196, 3], [224, 0], [252, 5], [420, 1], [446, 6]]) mini(x, 232, 1.1, i, x < 100 ? 1 : p.turn > 0.5 && i % 2 ? 1 : -1);
      // 坐在窗台上的年轻人
      if (!gone && !late) { const d = p.doze, nodding = d > 0.05 && d < 0.95 ? Math.sin(now * 0.9) * 0.16 : 0; person('eutychus', 352, 218, { k: 0.86, face: -1, sit: 1, seat: 27, lean: lerp(-0.02, -0.16, d), nod: lerp(0.02, 0.55, d) + nodding, h1: d > 0.5 ? [15, -30] : [18, -42], h2: [10, -30] }); }
      const T = p.tell ?? 0, c = p.cut ?? 0; person('paulgrey', 92, 240, { k: 1.05, h1: late ? [lerp(16, 26, 1), lerp(-46, -56, c)] : speak(now, T), h2: late ? [22, -50] : [lerp(4, 18, T), lerp(-40, -48, T)], nod: late ? 0.1 : 0, lean: late ? 0.04 : 0 });
      if (late) { const o = 7 * c; put(92 + 27 - o * 0.4, 187, 0.75, () => loaf(0, 0, 1), -0.2 * c); if (c > 0.5) put(92 + 38 + o * 0.5, 188, 0.6, () => loaf(0, 0, 1), 0.3 * c); }
      box(118, 210, 84, 7, '#a8744a', 2); for (const x of [126, 194]) limb([[x, 216], [x, 244]], '#7a5236', 5); loaf(150, 210, 0.9); S.jar(182, 211, 0.55); S.oil(130, 209, 0.7, now);
      const trn = p.turn > 0.5 || gone; [['woman', 224, 250], ['man2', 262, 246], ['luke', 40, 250], ['timothy', 4, 246], ['man', 300, 254]].forEach(([w, x, y], i) => { const f = x < 90 ? 1 : trn && i !== 0 ? 1 : -1; stool(x, y, 16); person(w, x, y, { face: f, sit: 1, seat: 20, nod: trn && f > 0 && x > 200 ? -0.18 : late ? -0.02 : 0.05 * Math.sin(now * 0.7 + i), h1: trn && w === 'man' ? [30, -66] : undefined }); });
      if (late) { stool(346, 250, 16); person('eutychus', 346, 250, { k: 0.94, face: -1, sit: 1, seat: 20, h1: [22, -40], h2: [18, -36] }); poly([[330, 196], [356, 194], [364, 236], [342, 240], [330, 226]], '#6f8a9f'); limb([[330, 196], [330, 226]], '#a9bccb', 2); loaf(323, 210, 0.55); }
      if (D < 0.6) glow(180, 130, 260, 0.2 * (1 - D), '255,190,110'); if (D > 0.1) poly([[307, 79], [385, 79], [250, 330], [90, 330]], `rgba(255,236,196,${0.2 * D})`);
    });
  };

  /** 三层楼的房子，门在 x=236 */
  const tall = (now, t, win = 1) => { box(166, -70, 150, 292, S.mix('#d9b98f', '#3f3a5e', t)); box(276, -70, 40, 292, S.mix('#c4a47c', '#353052', t)); poly([[154, -68], [176, -94], [306, -94], [328, -68]], S.mix('#b8603f', '#43315a', t)); for (const y of [28, 122]) box(160, y, 162, 6, S.mix('#b08a62', '#2f2a4c', t)); for (const [x, y] of [[184, 52], [284, 52], [184, 140], [284, 140]]) box(x, y, 22, 30, S.mix('#7a5a48', '#1f1b38', t), 1); box(204, -48, 62, 62, S.mix('#7a5a48', '#2a2444', t), 2); box(209, -43, 52, 54, win ? '#ffd48c' : S.mix('#f3dcae', '#1f1b38', t)); if (win && t > 0.3) glow(235, -16, 120, 0.55 * t); box(200, 10, 70, 6, S.mix('#96705a', '#4a4066', t)); box(214, 152, 44, 70, S.mix('#6b4530', '#241d3a', t)); box(219, 157, 34, 65, win && t > 0.3 ? '#e8a868' : S.mix('#3a2a26', '#1a1530', t)); };
  /** 楼下的街。run 人跑下来，kneel 保罗伏下去，up 年轻人动了 */
  const streetn = ({ now, p, B }) => {
    const v = S.cam(p, now); S.sky('night', v, now, { hills: null, sun: [60, 10, 13] }); lens(v, 0.5, () => town(212, 0.7, 1, 0.08, 33));
    lens(v, 1, () => {
      paving(216, '#4a456a', '#3d3859'); box(-1500, 96, 1560, 124, '#363259'); box(-1500, 90, 1566, 8, '#43315a'); box(400, 110, 1500, 110, '#322e54'); box(400, 104, 1500, 8, '#43315a'); tall(now, 1); const R0 = p.run;
      // 围着的人提着灯
      const W = [['man2', 92, 1], ['woman', 58, 1], ['luke', 284, -1], ['timothy', 322, -1], ['man', 124, 1], ['woman2', 352, -1]]; const kx = 190;
      W.forEach(([w, x, f], i) => { const u = ramp(R0, i * 0.08, i * 0.08 + 0.55), xx = lerp(236, x, u), yy = lerp(222, 240 + (i % 3) * 5, u); if (u > 0.03) { person(w, xx, yy, { face: u < 0.97 ? Math.sign(x - 236) || 1 : f, step: u < 0.97 ? now * 9 + i : null, nod: u > 0.97 ? 0.24 - 0.2 * p.up : 0, h1: i < 4 ? [22, -52] : [12, -62] }); if (i < 4) S.oil(xx + 24 * (u < 0.97 ? Math.sign(x - 236) || 1 : f), yy - 52, 0.75, now); } });
      const k = p.kneel, st = go(p, B, 'px', now);
      // 被保罗挡住的年轻人：只露出外衣；他动了，就坐起来
      if (R0 > 0.6 && k > 0.55) { const u = p.up; if (u < 0.35) { g.beginPath(); g.moveTo(130, 258); g.quadraticCurveTo(160, 238, 208, 246); g.quadraticCurveTo(232, 250, 238, 259); g.closePath(); g.fillStyle = '#d6b455'; g.fill(); limb([[134, 257], [234, 258]], '#b3913f', 3); } else person('eutychus', 176, 260, { sit: 1, seat: 11, lean: lerp(0.9, 0.12, ramp(u, 0.35, 1)), nod: lerp(0.4, 0.1, u), h1: [26, -30], h2: [22, -26] }); }
      if (k > 0.04 || p.px < 298) person('paulgrey', p.px, lerp(250, 262, k), { k: 1.04, face: -1, step: st && k < 0.4 ? st : null, sit: k, seat: lerp(40, 15, k), lean: lerp(0.1, lerp(1.05, 0.34, p.up), k), nod: lerp(0, 0.2, k), h1: k > 0.3 ? [lerp(34, 36, p.up), lerp(-14, -34, p.up)] : [28, -56], h2: k > 0.3 ? [lerp(28, 32, p.up), lerp(-8, -26, p.up)] : [22, -50] });
      glow(kx, 220, 170, 0.3 * R0, '255,196,120');
    });
  };

  const ELD = [['eld1', 212, 262], ['eld2', 256, 256], ['eld4', 298, 264], ['eld3', 342, 256], ['eld5', 384, 266]];
  /** 米利都的海边。come 长老走来坐下，tell 说话，far 看海，sleeve 有人拉住袖子，down 低头，look 互相看 */
  const shore = ({ now, p, B }) => {
    const v = S.cam(p, now), D = B.set === 'shore3' ? 1 : 0; coast(v, now, D); lens(v, 0.75, () => S.ship(30, 200, 0.62, { now, sail: 0.12 }));
    lens(v, 1, () => { surf(222, now); beach(224, D); S.rock(442, 254, 1.5, S.mix('#a8947c', '#7a6470', D), S.mix('#8c7966', '#65525f', D)); for (const [w, x] of [['luke', 30], ['timothy', -12]]) person(w, x, 246, { nod: 0.1 * p.down });
      const c = p.come, T = p.tell; [[330, 3], [362, 1], [404, 5]].forEach(([x, i]) => mini(x + (1 - c) * 240, 236, 1.05, i, -1));
      ELD.forEach(([w, x, y], i) => { const xx = x + (1 - ramp(c, 0, 0.8)) * 330, w2 = c < 0.8 && c > 0.01, sit = ramp(c, 0.82, 1); if (sit > 0.5) S.rock(x + 3, y + 3, 0.62, S.mix('#a8947c', '#7a6470', D), S.mix('#8c7966', '#65525f', D)); const f = p.look > 0.5 && i % 2 === 0 && i < 4 ? 1 : -1; person(w, xx, y, { face: f, step: w2 ? now * 6 + i : null, sit, seat: 18, nod: 0.42 * p.down + 0.03 * Math.sin(now + i), h1: i === 0 && p.sleeve > 0.03 ? [lerp(17, 44, p.sleeve), lerp(-29, -56, p.sleeve)] : undefined, lean: i === 0 ? 0.2 * p.sleeve : 0 }); });
      const f = p.far > 0.5 ? -1 : 1; person('paulgrey', 146, 256, { k: 1.05, face: f, h1: p.sleeve > 0.4 ? [24, -48] : speak(now, T), h2: [lerp(4, 18, T), lerp(-40, -46, T)], nod: p.far > 0.5 ? -0.06 : 0.06 });
    });
  };
  /** 告别：kneel 一起跪下，hug 一个个抱住 */
  const bye = ({ now, p }, hug) => {
    const v = S.cam(p, now); coast(v, now, 1); lens(v, 0.75, () => S.ship(30, 200, 0.62, { now, sail: 0.12 }));
    lens(v, 1, () => { surf(222, now); beach(224, 1); S.rock(462, 254, 1.5, '#7a6470', '#65525f');
      if (!hug) { const k = p.kneel, C = p.cry; person('luke', 40, 250, { sit: ramp(k, 0.3, 0.8), seat: lerp(40, 15, k), nod: 0.3 * k }); person('timothy', -4, 252, { sit: ramp(k, 0.35, 0.85), seat: lerp(40, 15, k), nod: 0.3 * k }); person('paulgrey', 146, 260, { k: 1.05, sit: ramp(k, 0, 0.5), seat: lerp(42, 15, ramp(k, 0, 0.5)), nod: 0.34 * k, lean: 0.1 * k, h1: [lerp(8, 26, k), lerp(-40, -44, k)], h2: [lerp(0, 24, k), lerp(-40, -42, k)] });
        ELD.forEach(([w, x, y], i) => { const u = ramp(k, 0.15 + i * 0.12, 0.45 + i * 0.12), cr = C * (i % 2 ? 1 : 0.7); person(w, x + 6, y + 2, { face: -1, sit: u, seat: lerp(42, 15, u), nod: 0.32 * u + 0.16 * cr + 0.05 * C * Math.sin(now * 3 + i), lean: 0.08 * u + 0.1 * cr, h1: cr > 0.8 ? [17, -58] : [lerp(8, 25, u), lerp(-40, -42, u)], h2: cr > 0.8 ? [14, -56] : [lerp(0, 22, u), lerp(-40, -40, u)] }); }); }
      else { const h = p.hug, sob = Math.sin(now * 2.6) * 0.04; person('luke', 52, 248, { nod: 0.24 }); person('timothy', 12, 250, { nod: 0.3, h1: [15, -66] });
        person('eld3', 218, 254, { face: -1, nod: 0.3 + sob, h1: [30, -62], h2: [24, -52] }); person('eld4', 256, 260, { face: -1, nod: 0.36, h1: [15, -72], h2: [12, -68] }); person('eld5', 330, 258, { face: 1, nod: 0.42 + sob, h1: [15, -68], h2: [12, -64] }); person('eld2', 366, 256, { face: -1, nod: 0.2, h1: [30, -72] });
        person('paulgrey', 146, 258, { k: 1.05, lean: 0.1 * h, nod: 0.22 * h, h1: [30, -66], h2: [26, -54] }); person('eld1', lerp(214, 178, h), 262, { face: -1, step: h < 0.95 && h > 0.03 ? now * 6 : null, lean: 0.14 * h, nod: 0.3 * h + sob, h1: [lerp(20, 38, h), lerp(-50, -78, h)], h2: [lerp(16, 34, h), lerp(-46, -60, h)] }); }
    });
  };
  return {
    /** 以弗所家门口的早晨 */
    leave({ now, p }) {
      const v = S.cam(p, now); S.sky('dawn', v, now, { hills: null, sun: [330, 80, 15] }); lens(v, 0.5, () => { town(212, 0.62, 0.15, 0, 61); temple(40, 206, 0.8); }); lens(v, 1, () => { paving(216, '#d6bd9c', '#c0a585'); box(236, 84, 178, 136, '#dcb896'); poly([[224, 86], [242, 62], [408, 62], [426, 86]], '#b8603f'); box(300, 122, 54, 98, '#6b4530', 2); box(305, 127, 44, 93, '#4a352c'); box(258, 120, 22, 26, '#86604a', 2); box(374, 120, 22, 26, '#86604a', 2);
        for (const [x, i] of [[52, 1], [78, 4], [334, 2], [368, 6]]) mini(x, 228, 1.1, i, x < 200 ? 1 : -1); const b = p.bye; person('aquila', 292, 244, { face: -1, h1: [14, -48] }); person('priscilla', 250, 246, { face: -1, h1: [lerp(10, 30, b), lerp(-44, -58, b)], h2: [lerp(6, 26, b), lerp(-44, -50, b)], nod: 0.08 }); person('paulgrey', 196, 248, { k: 1.03, h1: [lerp(10, 30, b), lerp(-44, -58, b)], nod: 0.06 }); pack(190, 184); person('woman2', 128, 246, { nod: 0.12 }); person('man2', 92, 250, {}); });
    },
    /** 走过一座又一座城 */
    road({ now, p, B }) {
      const v = S.cam(p, now); S.sky('day', v, now, { hills: null, sun: [60, 24, 15] }); lens(v, 0.3, () => { S.ridge(170, 52, '#9fb3b4', 0.01, 1); }); lens(v, 0.55, () => { S.ridge(204, 26, '#8fa582', 0.013, 3); town(202, 0.36, 0, 0, 5, 40, 130); town(198, 0.36, 0, 0, 25, 300, 400); temple(350, 180, 0.34); });
      lens(v, 1, () => { const gy = (x) => 236 + 10 * Math.sin(x * 0.011); const q = [[-1500, 1000]]; for (let x = -1500; x <= 1900; x += 25) q.push([x, gy(x)]); q.push([1900, 1000]); poly(q, '#b9a470'); const r = []; for (let x = -1500; x <= 1900; x += 25) r.push([x, gy(x) + 14]); limb(r, '#d6c090', 13); for (let n = -8; n < 14; n++) { S.bush(n * 77, gy(n * 77) + 4, 0.5, '#8a9a5f'); S.rock(n * 103 + 50, gy(n * 103 + 50) + 36, 0.5); } S.tree(38, gy(38) + 4, 1, '#7f9a72', '#6b8660'); S.tree(410, gy(410) + 4, 1.1, '#7f9a72', '#6b8660'); person('paulgrey', p.px, gy(p.px) + 14, { step: go(p, B, 'px', now), lean: 0.06, h1: [20, -52] }); pack(p.px - 4, gy(p.px) - 52); limb([[p.px + 20, gy(p.px) - 60], [p.px + 24, gy(p.px) + 14]], '#8a5a34', 3); person('tychicus', p.px - 60, gy(p.px - 60) + 14, { step: go(p, B, 'px', now), h1: [14, -46] }); });
    },
    /** 希腊的港口：有人报信，船开走了 */
    harbor({ now, p, B }) {
      const v = S.cam(p, now); S.sky('dusk', v, now, { sun: [340, 106, 16], hills: ['#7f6a92', '#6a5a80'], y: 176 }); lens(v, 0.7, () => { for (let k = 0; k < 3; k++) S.sea(k, now, { base: 172, c: ['#5f7a9c', '#506b8e', '#43597c'][k] }); S.ship(p.ship, 204, lerp(1, 0.6, ramp(p.ship, 330, 384)), { now, sail: p.ship > 340 ? 1 : 0.15 }); });
      lens(v, 1, () => { S.sea(4, now, { base: 164, c: '#384a6a' }); flat(224, '#b89a80'); box(-1500, 218, 3400, 9, '#d6b898'); for (let n = -20; n < 30; n++) limb([[n * 58, 226], [n * 58 - 8, 246]], '#9c806a', 1.6); for (const x of [30, 280]) { box(x - 7, 204, 14, 22, '#6a4e44', 4); limb([[x - 9, 212], [x + 9, 215]], '#d8c39a', 3.4); } roll(330, 240, 50, 10, '#c9b48a', '#a08358'); S.jar(372, 240, 0.9); const st = go(p, B, 'px', now), L = p.px < 180; person('paulgrey', p.px, 244, { face: L || p.tell > 0.4 ? -1 : 1, step: st, nod: p.tell * 0.12, h1: L ? [18, -52] : undefined }); if (L) pack(p.px + 4, 178, -1); person('servant', L ? p.px + 60 : p.mx, 246, { face: L ? -1 : 1, step: L ? st : go(p, B, 'mx', now), lean: 0.14 * p.tell, h1: p.tell > 0.1 ? [lerp(14, 34, p.tell), lerp(-46, -68, p.tell)] : undefined }); });
    },
    /** 特罗亚的码头，先到的人在等 */
    troas({ now, p, B }) {
      const v = S.cam(p, now); S.sky('day', v, now, { sun: [60, 20, 15], hills: ['#9fb0a8', '#86988a'], y: 172 }); lens(v, 0.7, () => { for (let k = 0; k < 4; k++) S.sea(k, now, { base: 172 }); S.ship(p.ship, 206, 0.95, { now, sail: p.ship > 380 ? 1 : 0.2, deck: () => { person('paulgrey', -30, 0, { k: 0.82, face: -1, h1: p.wave > 0.5 ? [22, -88 + Math.sin(now * 4) * 6] : [24, -50] }); person('luke', 34, 0, { k: 0.82, face: -1 }); } }); });
      lens(v, 1, () => { box(-1500, 218, 1790, 300, '#cbb08a'); box(-1500, 212, 1796, 9, '#e6d0a8'); box(282, 218, 9, 300, '#a88e68'); S.sea(4.9, now, { base: 190 }); box(-1500, 220, 1782, 300, '#cbb08a'); for (let n = -20; n < 5; n++) limb([[n * 58, 224], [n * 58 - 8, 246]], '#b1966f', 1.6); S.jar(-30, 236, 0.9); roll(-60, 262, 50, 10); [['timothy', 226], ['aristarchus', 186], ['tychicus', 146], ['brother2', 106], ['man2', 66], ['man', 26], ['brother', -14]].forEach(([w, x], i) => person(w, x, 242 + (i % 2) * 8, { h1: p.wave > 0.4 && i % 2 === 0 ? [20, -92 + Math.sin(now * 5 + i) * 7] : i % 3 === 1 ? [16, -46] : undefined, breath: Math.sin(now + i) * 0.5 })); });
    },
    upper: (o) => upper(o), upper2: (o) => upper(o, 'gone'), upperlate: (o) => upper(o, 'late'),
    streetn,
    /** 早晨：他自己走出来 */
    morning({ now, p }) {
      const v = S.cam(p, now); S.sky('dawn', v, now, { hills: null, sun: [50, 100, 16] }); lens(v, 0.5, () => town(212, 0.7, 0.1, 0, 33)); lens(v, 1, () => { paving(216, '#dcc0a0', '#c6a888'); box(-1500, 96, 1560, 124, '#d6b28c'); box(-1500, 90, 1566, 8, '#b8603f'); box(400, 110, 1500, 110, '#d9b894'); box(400, 104, 1500, 8, '#b8603f'); tall(now, 0, 0); const o = p.out, x = lerp(236, 170, o), y = lerp(222, 248, o), st = o < 0.97 && o > 0.02 ? now * 6 : null;
        person('man', 84, 246, { h1: [22, -60] }); person('woman', 50, 250, { h1: [20, -72], h2: [16, -66] }); person('elder', 324, 246, { face: -1 }); person('woman2', x + 34, y - 1, { face: -1, step: st, h1: [32, -58] }); person('eutychus', x, y + 2, { face: -1, step: st, nod: lerp(0.1, -0.2, ramp(o, 0.8, 1)), h1: [12, -44] }); poly([[x - 11, y - 82], [x + 12, y - 82], [x + 14, y - 40], [x + 2, y - 46]], '#6f8a9f'); person('brother2', x - 32, y + 5, { face: o > 0.95 ? 1 : -1, step: st, h1: o > 0.95 ? [30, -60] : [-26, -58] }); });
    },
    /** 一个人走的路：身后是海 */
    path({ now, p, B }) {
      const v = S.cam(p, now); S.sky('day', v, now, { hills: null, sun: [320, 20, 15] }); lens(v, 0.35, () => { S.ridge(150, 14, '#a9bcc0', 0.012, 2); box(-1600, 142, 3600, 300, '#4f93b4'); for (let n = 0; n < 26; n++) limb([[-300 + n * 41, 150 + (n % 5) * 9], [-282 + n * 41, 150 + (n % 5) * 9]], 'rgba(240,248,246,.5)', 1.4); S.ship(210 + p.px * 0.3, 164, 0.24, { now }); });
      lens(v, 1, () => { const gy = (x) => 226 + 12 * Math.sin(x * 0.012 + 1); const q = [[-1500, 1000]]; for (let x = -1500; x <= 1900; x += 25) q.push([x, gy(x)]); q.push([1900, 1000]); poly(q, '#b5a06c'); const r = []; for (let x = -1500; x <= 1900; x += 25) r.push([x, gy(x) + 18]); limb(r, '#d6c090', 14); for (let n = -9; n < 14; n++) { S.bush(n * 79 + 20, gy(n * 79 + 20) + 4, 0.6, n % 2 ? '#8a9a5f' : '#75894f'); S.rock(n * 111, gy(n * 111) + 48, 0.7); } S.tree(330, gy(330) + 6, 1, '#6f8f64', '#5d7a55'); person('paulgrey', p.px, gy(p.px) + 18, { k: 1.02, step: go(p, B, 'px', now) ?? (B.dur > 7 ? now * 5 : null), lean: 0.08, nod: 0.1, h1: [20, -52] }); limb([[p.px + 20, gy(p.px) - 56], [p.px + 25, gy(p.px) + 18]], '#8a5a34', 3); });
    },
    /** 海上：一个岛又一个岛 */
    sail: (o) => voyage(o, 0), pass: (o) => voyage(o, 1),
    /** 米利都，派人去以弗所；等 */
    wait({ now, p }) {
      const v = S.cam(p, now); coast(v, now, p.dusk > 0.5 || p.dusk > 0.02 ? 1 : 0); const D = p.dusk > 0.02 ? 1 : 0; lens(v, 0.75, () => S.ship(30, 200, 0.62, { now, sail: 0.12 })); lens(v, 1, () => { surf(222, now); beach(224, D); poly([[300, 226], [360, 222], [700, 204], [700, 226]], S.mix('#cbb084', '#8f7678', D)); S.rock(196, 262, 1.35, S.mix('#a8947c', '#7a6470', D), S.mix('#8c7966', '#65525f', D)); if (!D) { person('paulgrey', 160, 250, { h1: [32, -62] }); const x = lerp(212, 420, p.run); person('tychicus', x, 246 - p.run * 14, { k: lerp(1, 0.82, p.run), step: now * 8, lean: 0.14 }); pack(x - 2, 182 - p.run * 6); } else { person('paulgrey', 194, 256, { sit: 1, seat: 27, h1: [22, -36], h2: [18, -34], nod: 0.02 }); S.palm(380, 236, 1.1, now); } });
    },
    shore, shore2: shore, shore3: shore,
    /** 从前在以弗所：一家一家敲门 */
    homes({ now, p, B }) {
      const v = S.cam(p, now); S.sky('noon', v, now, { hills: null }); lens(v, 0.5, () => town(120, 0.6, 0, 0, 61)); lens(v, 1, () => { paving(220, '#dcc8a2', '#c8b187'); [[-150, '#e6cda6'], [-20, '#dcb896'], [110, '#efe0c2'], [240, '#d9b48c'], [370, '#e8cfa8'], [500, '#dcb896']].forEach(([x, c], i) => { box(x, 84 - (i % 2) * 12, 130, 140 + (i % 2) * 12, c); poly([[x - 5, 86 - (i % 2) * 12], [x + 8, 68 - (i % 2) * 12], [x + 122, 68 - (i % 2) * 12], [x + 135, 86 - (i % 2) * 12]], i % 2 ? '#b8603f' : '#c8704c'); box(x + 66, 136, 40, 86, '#6b4530', 2); const near = 1 - ramp(Math.abs(p.px + 26 - x - 66), 30, 80); box(x + 70, 140, 32, 82, near > 0.4 ? '#ffd99a' : '#8a5f3f'); if (near > 0.4) person(['woman', 'man2', 'woman2', 'elder', 'man', 'woman'][i], x + 87, 224, { k: 0.8, face: -1, h1: [22, -46] }); box(x + 20, 124, 24, 28, '#86604a', 2); }); person('paulgrey', p.px, 244, { step: go(p, B, 'px', now), h1: go(p, B, 'px', now) === null ? [30, -68 + Math.sin(now * 5) * 3] : [14, -46] }); mini(-40, 250, 1.2, 3); mini(410, 252, 1.2, 1, -1); });
    },
    /** 山坡上的羊；wolf 天黑下来，山脊上有影子 */
    flock({ now, p }) {
      const v = S.cam(p, now), w = p.wolf; S.sky('dusk', v, now, { hills: null, sun: w > 0.4 ? null : [320, 100, 16] }); lens(v, 0.5, () => S.ridge(170, 40, '#6f5a80', 0.012, 2)); if (w > 0) veil('16,14,44', 0.5 * w);
      lens(v, 1, () => { const hy = (x) => 132 + 0.0011 * (x - 260) * (x - 260) * (x < 260 ? 0.7 : 1.1); const q = [[-1500, 1000]]; for (let x = -140; x <= 640; x += 20) q.push([x, Math.min(hy(x), 236)]); q.push([1900, 236], [1900, 1000]); 
        for (const [x, f, i] of [[148, 1, 0], [256, -1, 1], [350, -1, 2]]) fade(ramp(w, 0.2 + i * 0.15, 0.6 + i * 0.15), () => put(x, hy(x) + 2, 0.72, () => { const c = '#17132a'; oval(0, -20, 21, 8.5, c); poly([[12, -26], [28, -30], [31, -38], [35, -31], [40, -29], [51, -23], [38, -17], [26, -13]], c); limb([[-19, -23], [-34, -13]], c, 5); for (const u of [-15, -9, 10, 16]) limb([[u, -16], [u + 1, 0]], c, 4); oval(39, -26, 1.3, 1.3, '#f6d27a'); }, 0, f));
        poly(q, S.mix('#8a8a5c', '#3a3a52', w)); poly([[-1500, 236], [1900, 236], [1900, 1000], [-1500, 1000]], S.mix('#9a9264', '#45425a', w)); for (let n = 0; n < 20; n++) S.bush(-250 + n * 47, 246 + (n % 4) * 9, 0.4, S.mix('#7a8a50', '#33374a', w));
        const h = p.home, close = 1 - 0.35 * w; [[60, 0], [96, 8], [130, -4], [166, 6], [200, 0], [232, 10], [112, 18], [180, 20]].forEach(([x, y], i) => { const xx = lerp(x + 150, x, h), cx = 150; S.sheep(lerp(cx, xx, close), 238 + y, 1, now + i, S.mix('#f2ead9', '#a9a8bd', w), w > 0.4 ? (i % 2 ? 1 : -1) : -1, 0); }); const x = lerp(420, 286, h); person('child', x, 250, { k: 0.76, face: w > 0.5 ? 1 : -1, step: h < 0.97 ? now * 7 : null, h1: [22, -58], nod: -0.1 * w }); limb([[x + (w > 0.5 ? 17 : -17), 250], [x + (w > 0.5 ? 18 : -18), 184]], '#8a5a34', 2.6); if (w > 0) veil('16,14,44', 0.16 * w); });
    },
    /** 两只手，翻过来 */
    hands({ now, p }) {
      const v = S.cam(p, now), o = p.open; S.wash(['#5f4a72', '#b06a62', '#e0a070']); lens(v, 0.4, () => { glow(200, 60, 260, 0.5, '255,214,150'); box(-1600, 210, 3600, 300, '#6f7a9a'); for (let n = 0; n < 12; n++) limb([[-60 + n * 46, 222 + (n % 3) * 12], [-34 + n * 46, 222 + (n % 3) * 12]], 'rgba(255,230,190,.4)', 2); });
      lens(v, 1, () => { for (const e of [-1, 1]) put(200 + e * lerp(40, 70, o), lerp(230, 178, o), 1.2, () => { const sk = '#b27a50', dk = '#935f3c'; limb([[3, 60], [0, 14]], sk, 30); poly([[-30, 48], [32, 42], [46, 180], [-22, 180]], '#8f6a3f'); limb([[-30, 48], [32, 42]], '#e8cf9a', 5); box(-25, -24, 50, 50, sk, 15);
          for (const [u, a, l] of [[-18, -0.16, 38], [-6, -0.05, 45], [7, 0.05, 42], [19, 0.17, 32]]) { const L = l * lerp(0.62, 1, o), ex = u + Math.sin(a) * L, ey = -20 - Math.cos(a) * L; limb([[u, -16], [ex, ey]], dk, 13.4); limb([[u, -16], [ex, ey]], sk, 11.4); oval(ex, ey - 1, 4.4, 4.8, '#cf9a6c'); limb([[lerp(u, ex, 0.42) - 4, lerp(-16, ey, 0.42)], [lerp(u, ex, 0.42) + 4, lerp(-16, ey, 0.42)]], dk, 1.4); if (o > 0.4) fade((o - 0.4) * 1.6, () => { oval(u * 1.04, -14, 5, 3.6, '#d9ab7c'); for (let n = 0; n < 3; n++) oval(ex - 2.4 + n * 2.4, ey + 3 - (n % 2) * 3.4, 0.9, 0.9, '#6a3a26'); }); }
          limb([[-20, 12], [-40, -4], [-45, -20]], dk, 15.4); limb([[-20, 12], [-40, -4], [-45, -20]], sk, 13.4); oval(-45, -21, 5, 5.4, '#cf9a6c'); if (o > 0.4) for (let n = 0; n < 2; n++) oval(-46 + n * 3, -17 + n * 4, 0.9, 0.9, '#6a3a26'); limb([[-19, 6], [-4, -5], [18, -6]], dk, 1.8); limb([[-15, 15], [2, 6], [20, 4]], dk, 1.8); limb([[-10, -6], [-13, 10], [-6, 24]], dk, 1.8); }, e * 0.12, e); });
    },
    /** 夜里缝帐棚，旁边有人等着吃饭 */
    sew({ now, p }) {
      const v = S.cam(p, now); S.wash(['#3f2f48', '#7f5248', '#a06a50']); lens(v, 0.92, () => { box(-1500, 30, 3400, 8, '#32243a'); box(-1500, 186, 3400, 50, '#6f443e'); box(160, 64, 58, 58, '#32243a', 3); box(166, 70, 46, 46, '#1f2654'); for (let n = 0; n < 7; n++) oval(170 + RN[n] * 40, 74 + RN[n + 9] * 30, 0.9, 0.9, '#fff'); roll(20, 226, 52, 11); roll(26, 205, 48, 10, '#c9b48a', '#a08358'); });
      lens(v, 1, () => { flat(226, '#5a3834'); stool(150, 246); const a = Math.max(0, Math.sin(now * 2.4)), h = [31 + a * 3, -40 - a * 13]; poly([[164, 214], [200, 206], [244, 212], [262, 240], [232, 250], [196, 244], [164, 250]], '#b9925f'); poly([[196, 207], [210, 207], [216, 247], [200, 245]], '#8f6840'); poly([[238, 212], [246, 213], [264, 240], [252, 244]], '#8f6840'); person('paulgrey', 150, 246, { sit: 1, seat: 24, h1: h, h2: [26, -32], nod: 0.24, lean: 0.14 }); limb([[150 + h[0], 246 + h[1]], [192, 209]], '#f6eeda', 1); limb([[150 + h[0] - 5, 246 + h[1] - 6], [150 + h[0] + 3, 246 + h[1] + 3]], '#e8eef2', 1.8); S.oil(232, 200, 0.95, now); box(218, 200, 34, 5, '#7a5236'); limb([[235, 204], [235, 232]], '#7a5236', 4); glow(236, 188, 170, 0.45);
        stool(312, 250, 18); person('timothy', 312, 250, { face: -1, sit: 1, seat: 22, h1: [24, -52], h2: [18, -44] }); loaf(288, 200, 0.75); stool(358, 254, 18); person('luke', 358, 254, { face: -1, sit: 1, seat: 22, h1: [23, -34] }); loaf(336, 220, 0.75); });
    },
    bye: (o) => bye(o), byehug: (o) => bye(o, 1),
    /** 船边：wind 帆鼓起来，go 保罗踏上船板，手还被拉着 */
    plank({ now, p }) {
      const v = S.cam(p, now); coast(v, now, 1); lens(v, 1, () => { S.sea(4, now, { base: 168, c: '#384a6a' }); S.ship(352, 226, 1.12, { now, sail: p.wind, deck: () => { person('sailor2', 40, 0, { k: 0.82, face: -1, h1: [18, -80], h2: [14, -76] }); person('luke', -30, 0, { k: 0.82, face: -1 }); person('timothy', 0, 0, { k: 0.82, face: -1, h1: [15, -64] }); } });
        poly([[-1500, 224], [190, 224], [222, 236], [200, 262], [236, 300], [250, 1000], [-1500, 1000]], '#a68a88'); for (let n = 0; n < 22; n++) oval(-300 + n * 23, 236 + (n * 37) % 48, 6, 3, n % 2 ? '#8a7078' : '#967a7c'); limb([[190, 224], [222, 236], [201, 262], [236, 300]], 'rgba(255,255,250,.75)', 3); poly([[186, 240], [254, 198], [260, 203], [194, 247]], '#8a5f3f'); limb([[186, 240], [254, 198]], '#c49a6c', 2);
        const G = p.go, x = lerp(120, 206, G), y = lerp(252, 233, ramp(G, 0.5, 1)), st = G > 0.02 && G < 0.96 ? now * 5.5 : null; for (const [mx, i] of [[-70, 1], [-44, 5], [4, 3]]) mini(mx, 238, 1.05, i); person('eld3', lerp(20, 86, G), 250, { step: st, nod: 0.26, h1: [14, -68] }); person('eld2', lerp(-20, 46, G), 254, { step: st, nod: 0.2, h1: [18, -56] }); person('eld5', lerp(-62, 2, G), 252, { step: st, nod: 0.34, h1: [14, -66] }); person('eld1', lerp(62, 142, G), 256, { step: st, lean: 0.14 * G, h1: [36, -60], nod: 0.1 }); person('paulgrey', x, y, { k: 1.03, step: st, face: G > 0.96 ? -1 : 1, h1: G > 0.96 ? [30, -39] : [16, -46], h2: G > 0.96 ? undefined : [-28, -54], nod: 0.14 }); });
    },
  };
  function voyage({ now, p }, city) {
    const v = S.cam(p, now), D = city; S.sky(D ? 'dusk' : 'day', v, now, { hills: null, sun: D ? [70, 112, 16] : [80, 24, 15] }); const I = p.isle;
    lens(v, 0.45, () => { if (city) { const x = lerp(210, 20, I); S.ridge(184, 30, '#7a6488', 0.012, 2); town(186, 0.46, 0.45, 0.5, 61, x - 60, x + 330); temple(x + 60, 176, 0.62, '#ecd2b8', '#bf9f90'); glow(x + 120, 170, 170, 0.3); } else { for (const [x, w, h] of [[430, 100, 46], [930, 130, 62], [90, 70, 26]]) { const X = x - I * 560; poly([[X - w, 188], [X - w * 0.5, 188 - h * 0.8], [X - w * 0.1, 188 - h], [X + w * 0.4, 188 - h * 0.6], [X + w, 188]], '#8fa08c'); poly([[X, 188], [X - w * 0.1, 188 - h], [X + w * 0.4, 188 - h * 0.6], [X + w, 188]], '#768a76'); town(188, 0.22, 0, 0, 5, X - 30, X + 24); } } });
    lens(v, 0.8, () => { for (let k = 0; k < 3; k++) S.sea(k, now, { base: 182, c: D ? ['#5f7a9c', '#506b8e', '#43597c'][k] : undefined }); });
    lens(v, 1, () => { const b = Math.sin(now * 0.9) * 2.4; S.ship(206, 220 + b, 1.15, { now, rot: Math.sin(now * 0.7) * 0.02, deck: () => { person('paulgrey', -34, 0, { k: 0.86, face: city ? -1 : 1, h1: city ? [22, -50] : [22, -48], nod: city ? 0.04 : 0 }); person('luke', 22, 0, { k: 0.86, face: -1, h1: [18, -44] }); person('timothy', 56, 0, { k: 0.86, face: city ? -1 : 1 }); } }); for (let k = 3; k < 5; k++) S.sea(k, now, { base: 194, c: D ? ['', '', '', '#384a6a', '#2f3f5c'][k] : undefined }); });
  }
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
