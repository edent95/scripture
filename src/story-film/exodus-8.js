// 《出埃及记》第 8 章「讲成故事」：青蛙、蚊虫、苍蝇。法老头一次开口求人，灾一停又反悔。人物长相在 bible-stage.js，大殿与河边在 exodus-stage.js。
import { TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { EGYPT_FOLK } from './egypt-stage.js';
import { EXODUS_FOLK, PALACE, exodusStage } from './exodus-stage.js';

/** 这一章的道具：手杖、蛇、青蛙、河岸、宫门。K 是画笔，S 圣经布景，X 出埃及记布景 */
function props(K, S, X) {
  const { g } = K, { poly, limb, box, oval, glow, fade, put, lens, person, palm, flat } = S;
  const WOOD = '#8a5a34', mixc = (a, b, k) => { const h = (c, i) => parseInt(c.slice(i, i + 2), 16); return `rgb(${[1, 3, 5].map((i) => Math.round(lerp(h(a, i), h(b, i), cl(k)))).join(',')})`; };
  /** 拄着手杖的人；hold [x, y] 手伸到哪，tilt 手杖歪多少，down 手杖从手往下多长 */
  const withStaff = (who, x, y, { hold = [21, -45], tilt = 0, down = 45, up = 42, ...o } = {}) => { const f = o.face ?? 1, k = o.k ?? 1; person(who, x, y, { ...o, h1: hold }); put(x + hold[0] * f * k, y + hold[1] * k, k, () => { limb([[0, down], [0, -up]], WOOD, 3.4); limb([[0, -up], [0, -up + 7]], '#a87345', 4.4); oval(0, 1, 4.2, 4.2, '#a56d47'); }, tilt, f); };
  /** 地上的手杖变成蛇：m 0 是木头 1 是蛇；up 头抬多高；头朝 face */
  const snake = (x, y, k, now, { m = 1, up = 0, face = 1, c = '#4f7a4a', d = '#d9c46a' } = {}) => put(x, y, k, () => {
    const pts = []; for (let i = 0; i <= 22; i++) { const u = i / 22, r = cl((u - 0.7) / 0.3); pts.push([lerp(-46, 46, u) - r * r * 10 * up, Math.sin(u * 10 - now * 2.6) * 6.4 * m * (0.5 + 0.5 * u) * (1 - r * up * 0.8) - r * r * 40 * up]); }
    const col = mixc('#8a5a34', c, m); for (let i = 1; i < pts.length; i++) limb([pts[i - 1], pts[i]], col, lerp(3.6, 2.4 + 7 * Math.sin(cl(i / 22 + 0.12) * 2.6), m));
    if (m > 0.3) { for (let i = 4; i < 20; i += 2) oval(pts[i][0], pts[i][1] - 1.4, 1.9 * m, 1.5 * m, d); const [hx, hy] = pts[22]; oval(hx + 3, hy, 8.4 * m, 5.6 * m, c, up * 0.1); oval(hx + 5, hy - 2.4, 1.4, 1.4, '#17131a'); const q = Math.max(0, Math.sin(now * 5)); limb([[hx + 11, hy + 1], [hx + 11 + 7 * q * m, hy + 1]], '#c2413c', 1.5); }
  }, 0, face);
  /** 一只青蛙，底在 (x, y)，大约 30 宽；hop 0–1 跳起来 */
  const frog = (x, y, k, now, { face = 1, hop = 0, c = '#5f9a4a', d = '#447636' } = {}) => put(x, y - Math.sin(Math.PI * cl(hop)) * 20 * k, k, () => {
    const b = 0.5 + 0.5 * Math.sin(now * 3 + x), j = Math.sin(Math.PI * cl(hop)); limb([[-9, -5], [-15 - j * 5, -9 + j * 12], [-7 - j * 10, -1 + j * 9]], d, 4.4); oval(-1, -8, 13, 7.6, c, -0.3); oval(9, -13, 8, 6, c, -0.1); oval(8, -8.5, 6.4, 3.4 + b * 1.4, '#d8dc9a'); limb([[5, -6], [8, -1], [12, -0.6]], c, 3.2); oval(8.4, -18.4, 3.5, 3.5, c); oval(9, -18.8, 2, 2, '#f4dc7a'); oval(9.4, -18.8, 1, 1.3, '#17131a'); limb([[11, -11], [16.4, -12.4]], d, 1.2); for (const [u, v] of [[-6, -11], [-1, -13], [-9, -7]]) oval(u, v, 1.7, 1.2, d);
  }, 0, face);
  /** 远处的一大片青蛙，便宜的画法 */
  const frogs = (n0, n, x0, x1, y0, y1, now, k = 1) => { for (let i = n0; i < n0 + n; i++) { const t = (((now * 0.5 + RN[(i * 7) % 600] * 3) % 3) + 3) % 3, h = t < 0.3 ? Math.sin((t / 0.3) * Math.PI) * 9 : 0, y = lerp(y0, y1, (i - n0 + 0.5) / n), x = lerp(x0, x1, RN[(i * 3 + 5) % 600]), q = k * (0.6 + 0.5 * ((y - y0) / Math.max(1, y1 - y0))); oval(x, y - h * q, 8 * q, 5 * q, i % 2 ? '#5f9a4a' : '#4a8040'); oval(x + 5 * q, y - 4 * q - h * q, 3.6 * q, 3 * q, i % 2 ? '#6fae56' : '#5a9250'); oval(x + 6 * q, y - 6 * q - h * q, 1.2 * q, 1.2 * q, '#f4dc7a'); } };
  const BLUE = '#3f8fae', BLOOD = '#98292b';
  /** 河岸：左边是地，x > 250 是水。red 0–1 红色从 x = 268 散开多远；far 地平线上的王宫 */
  const bank = (now, v, { sky = 'day', red = 0, sun, night = 0 } = {}) => {
    S.sky(sky, v, now, { sun, hills: night ? ['#2f3560', '#262c52'] : ['#d3b184', '#c09a6a'], y: 196 });
    lens(v, 0.5, () => { box(-1500, 190, 3400, 400, night ? '#343a5c' : '#c9a874'); box(-1500, 200, 3400, 22, mixc(night ? '#2c4a78' : BLUE, BLOOD, (red - 0.45) * 2)); for (let n = -8; n < 14; n++) palm(n * 128 + 20, 201, 0.42 + (((n % 3) + 3) % 3) * 0.07, now); });
    lens(v, 0.7, () => palace(-160, 214, 0.62, night ? 'night' : 'day', 0, now));
    lens(v, 1, () => {
      box(-1600, 220, 3600, 1200, night ? '#4a4a62' : '#d9b67e'); poly([[214, 221], [2000, 221], [2000, 1400], [300, 1400], [268, 262], [250, 240]], night ? '#24406c' : BLUE); const R = red * red * 1700;
      if (red > 0.01) { g.save(); g.beginPath(); g.moveTo(214, 221); g.lineTo(2000, 221); g.lineTo(2000, 1400); g.lineTo(300, 1400); g.lineTo(268, 262); g.lineTo(250, 240); g.closePath(); g.clip(); oval(278, 256, R + 30 * cl(red * 8), R * 0.55 + 14 * cl(red * 8), 'rgba(152,41,43,.45)'); oval(278, 256, R * 0.86 + 18 * cl(red * 8), R * 0.46 + 8 * cl(red * 8), BLOOD); g.restore(); }
      for (let n = 0; n < 34; n++) { const x = 290 + RN[n + 40] * 900 + Math.sin(now * 0.6 + n) * 8, y = 230 + RN[n + 80] * 100; limb([[x, y], [x + 16 + RN[n] * 20, y]], red > 0.6 ? 'rgba(236,150,140,.4)' : 'rgba(236,250,250,.42)', 1.7); }
      for (let n = 0; n < 12; n++) { const x = -330 + n * 46 + RN[n] * 20, y = 256 + RN[n + 9] * 50; limb([[x, y], [x + 14, y]], 'rgba(120,80,44,.2)', 2); } for (let n = 0; n < 8; n++) reed(222 + n * 5, 226 + n * 5, 0.5 + RN[n + 4] * 0.3, now + n, night);
    });
  };
  /** 一根纸莎草 */
  const reed = (x, y, k, now, night = 0) => put(x, y, k, () => { const w = Math.sin(now * 0.9 + x) * 4; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(0, -40, w, -78); g.strokeStyle = night ? '#2f5a55' : '#5d8a48'; g.lineWidth = 3; g.lineCap = 'round'; g.stroke(); for (let n = -3; n <= 3; n++) limb([[w, -78], [w + n * 6, -94 + Math.abs(n) * 4]], night ? '#3d6d62' : '#86a856', 2.2); });
  /** 宫门连着两边的城墙；shut 门关上多少 */
  const palace = (x, y, k, time = 'day', shut = 0, now = 0, lit = 0) => { put(x, y, k, () => { const d = X.tone('#c49a66', time); box(-620, -92, 1240, 92, d); for (let n = -15; n < 16; n++) box(n * 40 - 9, -101, 18, 10, d); }); X.pylon(x, y, k, now, time, lit); put(x, y, k, () => { const w = 25 * cl(shut); if (w > 0.4) for (const f of [-1, 1]) { const x0 = f < 0 ? -25 : 25 - w; box(x0, -104, w, 104, '#7a4a2c'); for (const u of [-86, -54, -22]) box(x0, u, w, 5, '#e0a040'); } }); };
  /** 水罐里看得见的水面，罐口在 (x, y) */
  const bowl = (x, y, k, c, inside) => put(x, y, k, () => { g.beginPath(); g.moveTo(-26, 0); g.bezierCurveTo(-24, 24, -10, 28, -8, 28); g.lineTo(8, 28); g.bezierCurveTo(10, 28, 24, 24, 26, 0); g.closePath(); g.fillStyle = c; g.fill(); oval(0, 0, 26, 7, c); oval(0, 0.6, 22.5, 5, inside); limb([[-19, 11], [19, 11]], 'rgba(255,240,210,.3)', 2); });
  const cow = (x, y, k, now, c = '#a8683f', face = 1, graze = 0) => put(x, y, k, () => { for (const u of [-23, -14, 13, 22]) limb([[u, -24], [u, -2]], '#7a4a30', 6); oval(0, -34, 32, 15, c); const hy = lerp(-46, -10, graze) + Math.sin(now * 1.2 + x) * 1; limb([[24, -38], [38, hy + 4]], c, 12); oval(43, hy, 11, 8, c, 0.4); limb([[37, hy - 6], [31, hy - 20], [37, hy - 27]], '#f0e2c0', 3); limb([[42, hy - 7], [43, hy - 20], [50, hy - 26]], '#f0e2c0', 3); limb([[-31, -38], [-37, -14]], '#7a4a30', 2.6); }, 0, face);
  /** 泥砖小屋 */
  const mud = (x, y, k, lit = 0) => S.house(x, y, k, lit, '#cfa673', '#ae8656');
  return { WOOD, BLUE, BLOOD, mixc, withStaff, snake, frog, frogs, bank, reed, palace, bowl, cow, mud, flat };
}

/** 小飞虫：n 只，在一块长方形里乱飞。wings 1 是苍蝇，0 是蚊虫 */
const swarm = (g, n, x0, x1, y0, y1, now, wings = 1, k = 1) => {
  const at = (i) => { const a = RN[i % 600], b = RN[(i * 7 + 13) % 600]; return [lerp(x0, x1, a) + Math.sin(now * (1.7 + b * 2) + i) * 16 + Math.sin(now * 9 + i * 3) * 2, lerp(y0, y1, b) + Math.cos(now * (1.9 + a * 2) + i * 2) * 11]; };
  if (wings) { g.beginPath(); for (let i = 0; i < n; i++) { const [x, y] = at(i), f = (1.4 + Math.sin(now * 30 + i)) * k; g.moveTo(x, y); g.lineTo(x - 4.4 * k, y - 1.2 * k - f); g.lineTo(x - 2 * k, y - 0.2 * k); g.lineTo(x, y); g.lineTo(x + 4.4 * k, y - 1.2 * k - f); g.lineTo(x + 2 * k, y - 0.2 * k); g.closePath(); } g.fillStyle = 'rgba(222,226,240,.6)'; g.fill(); }
  g.beginPath(); for (let i = 0; i < n; i++) { const [x, y] = at(i); g.moveTo(x + 2 * k, y); g.ellipse(x, y, (wings ? 2.3 : 1.2) * k, (wings ? 1.6 : 1.1) * k, 0, 0, TAU); } g.fillStyle = wings ? '#1a1420' : '#46352f'; g.fill();
};

const START = {
  bank: { cx: 280, cy: 150, z: 1.1, out: 0, n: 0, ph: 0, turn: 0, light: 0, dawn: 0, bugs: 0 },
  town: { cx: 200, cy: 150, z: 0.85, n: 0, still: 0, heap: 0, bugs: 0, open: 0 },
  oven: { cx: 200, cy: 170, z: 1.2, lift: 0 },
  bed: { cx: 200, cy: 160, z: 1, n: 0, lift: 0, sit: 0, lie: 0 },
  hall: { cx: 200, cy: 146, z: 0.85, x: 150, frogs: 0, arm: 0, flies: 0, gnats: 0, mags: 0, lean: 0, reach: 0, wave: 0, point: 0, nod: 0, away: 0 },
  gate: { cx: 200, cy: 130, z: 0.85, shut: 0, pray: 0, x: 96, light: 0 },
  dust: { cx: 170, cy: 170, z: 1.3, hit: 0, up: 0, wide: 0 },
  try: { cx: 200, cy: 190, z: 1.4 },
  border: { cx: 200, cy: 140, z: 0.7, c: 0 },
  goshen: { cx: 200, cy: 150, z: 0.85, eat: 0 },
  altar: { cx: 200, cy: 150, z: 1, throw: 0 },
  desert: { cx: 200, cy: 150, z: 1, go: 0 },
  pasture: { cx: 200, cy: 150, z: 1 },
};
const FROG = { frogs: 1, x: 150 }, FLY = { flies: 1, x: 150 };
export const BEATS = chain(START, [
  ['法老还是不放人', 'bank', 7, { cx: 290, cy: 168, z: 1.45, light: 0.7 }],
  ['亚伦伸出了手', 'bank', 6, { cx: 338, cy: 212, z: 1.9, out: 1, n: 0.03, light: 0 }],
  ['连河岸都看不见了', 'bank', 6, { cx: 260, cy: 190, z: 1.15, n: 1 }],
  ['青蛙就上来，盖满了', 'town', 6, { n: 1, z: 0.75 }],
  ['一个女人掀开', 'oven', 7, { cx: 214, cy: 186, z: 1.5, lift: 1 }],
  ['夜里，法老掀开被子', 'bed', 7, { cx: 252, cy: 168, z: 1.25, n: 1, lift: 1 }],
  ['他的术士又来了', 'hall', 7, { ...FROG, x: -260, mags: 1, cx: 400, cy: 180, z: 1.25 }],
  ['法老派人去叫', 'hall', 7, { ...FROG, x: 150, mags: 0, cx: 190, cy: 140, z: 0.85 }],
  ['让青蛙离开我和我的百姓', 'hall', 7, { reach: 1, cx: 296, cy: 150, z: 1.6 }],
  ['摩西等这句话', 'hall', 5, { reach: 0, cx: 150, cy: 158, z: 2.2 }],
  ['他没有急着谢恩', 'hall', 7, { point: 1, cx: 220, cy: 156, z: 1.35 }],
  ['一只青蛙跳上宝座', 'hall', 5, { arm: 1, point: 0, cx: 308, cy: 162, z: 3 }],
  ['法老说：「明天', 'hall', 5, { wave: 0.6, cx: 322, cy: 144, z: 1.9 }],
  ['今天晚上还要跟它们一起睡', 'bed', 6, { n: 1, sit: 1, cx: 220, cy: 170, z: 1.5 }],
  ['就照你的话办', 'hall', 7, { ...FROG, arm: 1, nod: -0.08, cx: 166, cy: 150, z: 1.6 }],
  ['一出宫门，摩西就', 'gate', 7, { pray: 1, light: 1, cx: 120, cy: 120, z: 1.1 }],
  ['到了时候，叫声停了', 'town', 6, { n: 1, still: 1, cx: 200, cy: 190, z: 1.3 }],
  ['人们拿来筐子和木耙', 'town', 8, { heap: 1, cx: 200, cy: 146, z: 0.85 }],
  ['摩西站在宫门外，等', 'gate', 6, { cx: 128, cy: 176, z: 1.8 }],
  ['宫里，法老躺在', 'bed', 6, { lie: 1, cx: 190, cy: 176, z: 1.6 }],
  ['法老见灾难松了', 'hall', 6, { x: -400, lean: 1, cx: 324, cy: 146, z: 1.9 }],
  ['宫门没有开', 'gate', 6, { shut: 1, cx: 230, cy: 126, z: 0.95 }],
  ['这一次没有先去', 'dust', 6, { cx: 190, cy: 184, z: 1.7 }],
  ['手杖打下去，尘土扬起来', 'dust', 7, { hit: 1, up: 0.5, cx: 220, cy: 190, z: 1.5 }],
  ['人身上是，牛身上也是', 'dust', 7, { up: 1, cx: 300, cy: 140, z: 0.78 }],
  ['术士们也蹲下来', 'try', 7, { cx: 200, cy: 176, z: 1.25 }],
  ['他们「想变出蚊虫', 'try', 5, { cx: 118, cy: 214, z: 2.2 }],
  ['蛇，他们变过', 'hall', 7, { x: -400, mags: 1, gnats: 1, cx: 380, cy: 152, z: 1.1 }],
  ['这是上帝的手指', 'hall', 6, { cx: 452, cy: 158, z: 2 }],
  ['大殿里没有人接话', 'hall', 6, { away: 1, cx: 330, cy: 142, z: 1.6 }],
  ['又是清早，又是河边', 'bank', 6, { dawn: 1, ph: 1, turn: 1, cx: 190, cy: 142, z: 0.9 }],
  ['还是那句话', 'bank', 6, { cx: 186, cy: 170, z: 1.75 }],
  ['不放，来的就是', 'bank', 6, { bugs: 1, cx: 400, cy: 138, z: 1.15 }],
  ['可是有一块地方不会有', 'goshen', 7, { cx: 200, cy: 134, z: 0.8 }],
  ['我要在我的百姓和你的百姓', 'border', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['密密麻麻的苍蝇进了', 'hall', 7, { ...FLY, x: -400, wave: 1, cx: 300, cy: 150, z: 1.1 }],
  ['它们从田野上压过去', 'border', 8, { c: 1, cx: 170, cy: 130, z: 0.72 }],
  ['到了歌珊，一只', 'goshen', 7, { eat: 1, cx: 112, cy: 196, z: 1.9 }],
  ['法老又把两个老人', 'hall', 7, { ...FLY, wave: 1, cx: 226, cy: 146, z: 1.1 }],
  ['听起来是答应了', 'hall', 6, { wave: 0, cx: 140, cy: 150, z: 2.1 }],
  ['要是当着埃及人的面', 'altar', 7, { throw: 1, cx: 210, cy: 156, z: 1.1 }],
  ['我们要走三天的路', 'desert', 8, { go: 1, cx: 230, cy: 150, z: 0.95 }],
  ['苍蝇还在响', 'hall', 6, { ...FLY, wave: 1, cx: 326, cy: 148, z: 1.7 }],
  ['然后他又添了一句', 'hall', 6, { wave: 0, reach: 1, cx: 300, cy: 142, z: 2.2 }],
  ['宝座上的这个人', 'hall', 7, { reach: 0, cx: 220, cy: 136, z: 0.95 }],
  ['当着满殿的臣仆', 'hall', 7, { point: 1, cx: 190, cy: 152, z: 1.6 }],
  ['他出了宫', 'gate', 6, { pray: 1, light: 1, cx: 104, cy: 158, z: 1.55 }],
  ['让苍蝇都离开', 'town', 6, { bugs: 0, cx: 200, cy: 116, z: 0.85 }],
  ['人们推开门窗', 'town', 7, { open: 1, cx: 190, cy: 186, z: 1.35 }],
  ['这一次法老又让', 'hall', 7, { x: -400, away: 1, cx: 330, cy: 130, z: 1.15 }],
  ['两个老人还站在门外', 'pasture', 9, { cx: 214, cy: 162, z: 0.86 }],
]);

/** 从别的布景切回来时，人和东西直接是这一刻的样子，只有镜头在走；LIVE 里的例外，照样演一遍 */
const LIVE = { 青蛙就上来: 'n', 夜里: 'n lift', 一个女人: 'lift', 一出宫门: 'pray light', 他出了宫: 'pray light', '手杖打': 'hit', 它们从田野: 'c', 要是当着: 'throw', 我们要走: 'go', 宫门没有开: 'shut', 法老见灾难: 'lean', 到了歌珊: 'eat' };
const settle = (B, p) => { const i = BEATS.indexOf(B); if (!i || BEATS[i - 1].set === B.set) return p; const live = `cx cy z ${LIVE[Object.keys(LIVE).find((k) => B.at.startsWith(k))] ?? ''}`.split(' '), q = { ...p }; for (const k in B.p) if (!live.includes(k)) q[k] = B.p[k]; return q; };

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...EXODUS_FOLK, egyptman: EGYPT_FOLK.egyptman }), X = exodusStage(S, K), E = X.E, P = props(K, S, X), { poly, limb, box, oval, glow, fade, put, lens, person, palm, jar } = S, { withStaff, frog, frogs, palace, bowl, cow } = P;
  const br = (now, n = 0) => Math.sin(now * 1.4 + n) * 0.5;
  /** 一堆死了的青蛙，h 0–1 堆多高 */
  const heap = (x, y, k, h, now) => put(x, y, k, () => { const t = 58 * h; if (t < 2) return; g.beginPath(); g.moveTo(-58, 2); g.quadraticCurveTo(-34, -t, 0, -t * 1.04); g.quadraticCurveTo(34, -t, 58, 2); g.closePath(); g.fillStyle = '#4a6a42'; g.fill(); for (let n = 0; n < 34; n++) { const u = RN[n] * 2 - 1, w = RN[n + 60] * (1 - u * u) * t * 0.98; oval(u * 50, -w, 8, 4.4, n % 3 ? '#66824e' : '#7d9460', RN[n + 90] * 2 - 1); } for (let n = 0; n < 3; n++) { const u = (((now * 0.18 + n / 3) % 1) + 1) % 1; limb([[-20 + n * 20, -t - u * 40], [-14 + n * 20 + Math.sin(u * 9) * 4, -t - 12 - u * 40], [-20 + n * 20, -t - 24 - u * 40]], `rgba(196,200,120,${0.4 * h * Math.sin(Math.PI * u)})`, 3); } });
  /** 不动了的青蛙，散在地上 */
  const still = (n, x0, x1, y0, y1) => { for (let i = 0; i < n; i++) { const y = lerp(y0, y1, (i + 0.5) / n), x = lerp(x0, x1, RN[(i * 3 + 5) % 600]); oval(x, y, 9, 4, i % 2 ? '#66824e' : '#7d9460', 0.1); limb([[x - 6, y], [x - 12, y + 3]], '#566f44', 2); limb([[x + 5, y], [x + 11, y + 3]], '#566f44', 2); } };
  return {
    bank({ s, now, p: raw, B }) {
      const p = settle(B, raw), v = S.cam(p, now), dn = p.dawn > 0.5; X.river(v, now, { time: dn ? 'dawn' : 'day', boats: 1 }); if (p.bugs > 0.02) lens(v, 0.6, () => { const a = p.bugs; for (let n = 0; n < 9; n++) glow(330 + n * 52 + Math.sin(now * 0.6 + n) * 10, 146 - (n % 3) * 18, 56, 0.5 * a, '40,28,44'); swarm(g, Math.round(170 * a), 270, 800, 84, 176, now, 0, 1.2); });
      lens(v, 1, () => {
        S.above(286, 246, p.light, now); const n = p.n; if (n > 0.25) frogs(0, Math.round(46 * ramp(n, 0.2, 1)), -120, 290, 229, 282, now, 1.25); const mf = p.turn > 0.5 ? -1 : 1;
        if (p.ph > 0.5) { person('official', 0, 239, { breath: br(now, 1) }); person('official', 34, 241, { breath: br(now, 2) }); person('pharaoh', 126, 244, { k: 1.06, breath: br(now, 3) }); }
        person('mosesold', 240, 244, { face: mf, breath: br(now), h1: p.ph > 0.5 ? [25, -58] : undefined }); const o = p.out; withStaff('aaron', 336, 256, { face: mf, breath: br(now, 1), hold: [lerp(21, 38, o), lerp(-45, -58, o)], tilt: 1.35 * o, down: lerp(45, 20, o), up: lerp(42, 54, o) });
        if (n > 0.02) { const j = ramp(s, 0.8, 2.2); frog(lerp(400, 374, n > 0.25 ? 1 : j), lerp(276, 266, n > 0.25 ? 1 : j), 1.1, now, { face: -1, hop: n > 0.25 ? 0 : j }); } if (n > 0.3) for (const [x, y, k, f] of [[296, 236, 1, -1], [262, 262, 1.2, -1], [206, 256, 1.1, 1], [170, 268, 1.2, -1], [314, 246, 0.9, -1], [360, 266, 0.9, -1]]) frog(x, y, k * cl(n * 3 - 0.9), now, { face: f, hop: Math.max(0, Math.sin(now * 1.6 + x) * 3 - 2) });
      });
    },
    /** 埃及人住的一条街 */
    town({ s, now, p: raw, B }) {
      const p = settle(B, raw), v = S.cam(p, now), q = p.heap; S.sky('noon', v, now, { hills: ['#d9b888', '#c7a070'], y: 196, sun: [90, 14, 17] });
      lens(v, 0.6, () => { box(-1500, 196, 3400, 500, '#cfa876'); for (let n = -7; n < 12; n++) { S.house(n * 104 + 20, 206, 0.8, 0, '#d8b283', '#b88f62'); if (n % 2) palm(n * 104 + 74, 206, 0.8, now); } if (p.n > 0.3 && p.still < 0.5) frogs(60, 34, -300, 700, 204, 216, now, 0.6); });
      lens(v, 1, () => {
        S.flat(222, '#d3a873'); for (const [x, c, d] of [[-250, '#d8b485', '#b99467'], [52, '#e0bd8e', '#bf986a'], [352, '#d3aa78', '#b08558'], [660, '#dcb888', '#ba9264']]) { put(x, 234, 1, () => { box(-76, -140, 152, 140, c); box(46, -140, 30, 140, d); box(-82, -148, 164, 12, d, 2); box(-62, -100, 24, 24, p.open > 0.5 ? '#ffe2a0' : '#6b4a36', 1); limb([[-66, -76], [-34, -76]], '#8a5f3f', 3); box(-22, -98, 44, 98, '#5a3d30'); const o = p.open; box(-22, -98, lerp(44, 9, o), 98, '#9a6a42'); for (const u of [-80, -44, -14]) box(-22, u, lerp(44, 9, o), 4, '#7a4f30'); }); } palm(204, 232, 1.05, now); jar(140, 238, 1); jar(262, 240, 0.9);
        if (p.n > 0.02 && p.still < 0.5) { const a = ramp(s, 0, 2.6) * p.n; frogs(0, Math.round(80 * a), -340, 760, 228, 284, now, 1.35); for (const [x, y, k, f] of [[52, 87, 0.9, 1], [352, 87, 0.9, -1], [138, 206, 0.8, 1], [90, 262, 1.2, 1], [250, 270, 1.3, -1], [330, 254, 1.1, 1], [180, 250, 1, -1]]) frog(x, y, k * a, now, { face: f, hop: Math.max(0, Math.sin(now * 1.7 + x) * 3 - 2) }); }
        if (p.still > 0.5 && q < 0.99) fade(1 - q, () => still(64, -340, 760, 238, 290));
        if (q > 0.02) { heap(-90, 256, 1.1, q, now); heap(196, 262, 1.25, q, now); heap(450, 254, 1.1, q, now); [['egyptman', 104, 262, 1], ['egyptwoman', 294, 262, -1], ['egyptman', -190, 260, 1], ['egyptman', 548, 258, -1]].forEach(([w, x, y, f], i) => { const r = Math.sin(now * 2.2 + i * 1.7); person(w, x, y, { face: f, lean: 0.24 + r * 0.08, h1: [30 + r * 5, -40], h2: [22 + r * 4, -46] }); limb([[x + f * 14, y - 60], [x + f * (52 + r * 5), y - 8]], '#8a5a34', 3); limb([[x + f * (46 + r * 5), y - 10], [x + f * (60 + r * 5), y - 4]], '#6b4530', 4); }); }
        if (p.open > 0.02) { const w = p.open; person('egyptwoman', lerp(52, 96, w), lerp(238, 252, w), { step: w < 0.98 ? s * 5 : null, nod: -0.16, breath: br(now), h1: w > 0.9 ? [20, -78] : undefined }); person('child', lerp(56, 136, w), lerp(238, 256, w), { k: 0.62, step: w < 0.98 ? s * 6 : null, h1: [18, -66 - Math.sin(now * 3) * 4], h2: [10, -70] }); person('egyptman', lerp(352, 292, w), lerp(238, 256, w), { face: -1, step: w < 0.98 ? s * 5 : null, breath: br(now, 2), nod: -0.12 }); }
        if (B.at.startsWith('苍蝇飞走')) { const u = ramp(s, 0.2, 4.4); if (u < 0.99) { fade(1 - u * 0.7, () => { for (let n = 0; n < 8; n++) glow(60 + n * 56 + u * 560, 96 - (n % 3) * 26 - u * 170, 76, 0.5, '36,26,42'); }); swarm(g, Math.round(190 * (1 - u * 0.6)), -160 + u * 620, 560 + u * 620, 40 - u * 220, 230 - u * 260, now, 1, 1); } }
      });
    },
    /** 灶房：女人掀开盖面团的布 */
    oven({ now, p: raw, B }) {
      const p = settle(B, raw), v = S.cam(p, now), u = p.lift; S.wash(['#4a3038', '#7d5142', '#b07c54']); lens(v, 0.8, () => { box(330, 50, 54, 50, '#f3d9a0', 3); glow(357, 75, 120, 0.4); limb([[-300, 90], [250, 90]], '#6b4530', 5); for (let i = 0; i < 6; i++) bowl(-200 + i * 74, 62, 0.8, i % 2 ? '#c2713f' : '#9a6a42', '#5a3a28'); });
      lens(v, 1, () => { S.flat(222, '#8f6044'); put(96, 236, 1.2, () => { g.beginPath(); g.moveTo(-48, 0); g.bezierCurveTo(-50, -52, -26, -76, 0, -76); g.bezierCurveTo(26, -76, 50, -52, 48, 0); g.closePath(); g.fillStyle = '#c08a5a'; g.fill(); oval(0, -76, 13, 4, '#6d4634'); g.beginPath(); g.moveTo(-21, 0); g.lineTo(-21, -18); g.quadraticCurveTo(0, -46, 21, -18); g.lineTo(21, 0); g.closePath(); g.fillStyle = '#3a2028'; g.fill(); }); frog(90, 236, 1, now); frog(116, 240, 1.1, now); frog(60, 160, 0.9, now, { face: 1 });
        person('egyptwoman', 304, 246, { face: -1, lean: lerp(0.3, 0.02, u), nod: lerp(0.3, 0.1, u), h1: [lerp(36, 33, u), lerp(-50, -78, u)], h2: [28, lerp(-46, -70, u)], breath: br(now) }); box(196, 226, 90, 9, '#7a4f34', 2); for (const x of [204, 272]) box(x, 234, 7, 24, '#6b4530'); bowl(240, 186, 1.35, '#b98f5e', '#f0e0bc'); oval(240, 183, 27, 9, '#f0e0bc'); if (u > 0.3) frog(238, 182, 1.2, now, { face: 1 }); const w = 1 - u; g.beginPath(); g.moveTo(lerp(280, 278, w), lerp(150, 184, w)); g.quadraticCurveTo(lerp(262, 240, w), lerp(148, 160, w), lerp(252, 203, w), lerp(154, 188, w)); g.lineTo(lerp(256, 206, w), lerp(196, 200, w)); g.quadraticCurveTo(lerp(268, 240, w), lerp(204, 194, w), lerp(284, 276, w), lerp(194, 199, w)); g.closePath(); g.fillStyle = '#e6d6b4'; g.fill(); frogs(40, 12, -60, 460, 250, 280, now, 1.2); });
    },
    /** 法老的卧房 */
    bed({ s, now, p: raw, B }) {
      const p = settle(B, raw), v = S.cam(p, now), n = p.n * (p.sit > 0.5 ? 1 : ramp(s, 0.6, 3)); S.wash(['#1f2248', '#34386a', '#564f7c']); lens(v, 0.7, () => { E.frieze(-1500, 1900, 30, 1.2); for (let i = -6; i < 10; i++) E.column(i * 190 + 20, 232, 280, 30, '#a07e76', '#80625e'); box(270, 60, 56, 80, '#151a3c', 3); oval(304, 86, 9, 9, '#f1ecd8'); glow(304, 86, 60, 0.4, '200,215,255'); });
      lens(v, 1, () => {
        S.flat(226, '#6a5668'); if (p.lift > 0.02) person('pharaoh', 352, 240, { face: -1, breath: br(now), lean: lerp(0.3, -0.08, p.lift), h1: [36, lerp(-46, -66, p.lift)], h2: [30, lerp(-40, -58, p.lift)], nod: 0.1 });
        if (p.sit > 0.5) person('pharaoh', 262, 240, { face: -1, sit: 1, seat: 46, nod: 0.3, h1: [13, -58], h2: [16, -54], breath: br(now) });
        box(96, 204, 238, 14, '#e0a040', 3); box(96, 190, 238, 16, '#f1ead8', 5); for (const x of [104, 314]) poly([[x, 216], [x + 14, 216], [x + 11, 240], [x + 2, 240]], '#b87c2c'); box(88, 160, 12, 58, '#e0a040', 4); poly([[104, 190], [148, 190], [142, 176], [110, 176]], '#2f7f8a');
        if (p.sit > 0.5) { person('pharaoh', 262, 240, { face: -1, sit: 1, seat: 46, nod: 0.3, h1: [13, -58], h2: [16, -54], breath: br(now) }); }
        if (p.lie > 0.5) { put(226, 180, 1, () => person('pharaoh', 0, 0, { h1: [8, -44], breath: br(now) }), -Math.PI / 2); const b = Math.sin(now * 1.1) * 1.4; g.beginPath(); g.moveTo(176, 192); g.quadraticCurveTo(184, 162 - b, 214, 166 - b); g.quadraticCurveTo(290, 172, 334, 180); g.lineTo(338, 212); g.lineTo(172, 212); g.closePath(); g.fillStyle = '#b8433a'; g.fill(); limb([[172, 212], [338, 212]], '#f0b451', 3); limb([[178, 188], [184, 212]], '#f0b451', 3); }
        else if (p.sit < 0.5) { const u = p.lift; poly([[lerp(190, 262, u), lerp(190, 188, u)], [lerp(262, 296, u), lerp(188, 150, u)], [lerp(334, 322, u), lerp(188, 178, u)], [338, 212], [lerp(186, 256, u), 212]], '#b8433a'); limb([[lerp(190, 262, u), lerp(190, 188, u)], [lerp(262, 296, u), lerp(188, 150, u)], [lerp(334, 322, u), lerp(188, 178, u)]], '#f0b451', 3); }
        else { poly([[104, 190], [206, 190], [214, 212], [100, 212]], '#b8433a'); limb([[100, 212], [214, 212]], '#f0b451', 3); }
        if (n > 0.02) { frogs(0, Math.round(26 * n), -120, 520, 238, 272, now, 1.3); [[150, 194, 1], [196, 192, -1], [230, 194, 1], [122, 178, 1], [176, 204, 1], [214, 206, -1]].forEach(([x, y, f], i) => { if (n > i * 0.12) frog(x, y, 0.95, now, { face: f, hop: Math.max(0, Math.sin(now * 1.3 + i * 2) * 4 - 3) }); }); }
        S.oil(390, 234, 1.4, now);
      });
    },
    hall({ s, now, p: raw, B }) {
      const p = settle(B, raw), v = S.cam(p, now), hx = p.x, moving = B.p.x > 0 && Math.abs(B.p.x - hx) > 2, st = moving ? s * 5.2 : null; X.palace(v, now);
      lens(v, 1, () => {
        for (const [i, x] of [-30, -66, 530, 566].entries()) { const w = p.flies > 0.5 && i % 2 ? Math.sin(now * 6 + i) * 8 : 0; person('official', x, 234, { k: 0.97, face: x < 200 ? 1 : -1, breath: br(now, i), h1: p.flies > 0.5 && i % 2 ? [20, -84 + w] : undefined }); }
        if (p.mags > 0.02) for (let i = 0; i < 3; i++) { const gn = p.gnats > 0.5, x = lerp(640, 420, p.mags) + i * 34; person('magician', x, 241 + (i % 2) * 3, { face: -1, step: p.mags < 0.98 ? s * 5 + i : null, breath: br(now, i), nod: gn ? 0.16 : 0, h1: gn ? (i ? [16, -40] : [30, -74]) : [30, -66 + Math.sin(now * 2 + i) * 5], h2: gn ? [20, -42] : [24, -60] }); if (gn) oval(x - (i ? 16 : 30), 241 - (i ? 40 : 74), 4.4, 4.4, '#a8988a'); }
        const sway = Math.sin(now * 7) * 13 * p.wave, L = -0.14 * p.lean + 0.3 * p.reach; X.king({ face: p.away > 0.5 ? 1 : -1, lean: p.away > 0.5 ? 0.02 : L, nod: p.away > 0.5 ? 0.12 : 0, h1: p.reach > 0.04 ? [lerp(17, 48, p.reach), lerp(-44, -62, p.reach)] : p.wave > 0.04 ? [26 + sway * 0.5, -88 + sway] : [16, -PALACE.sitH - 18], h2: [13, -PALACE.sitH - 18], breath: br(now, 3) });
        if (p.arm > 0.02) { const u = ramp(p.arm, 0.1, 0.9); frog(lerp(270, 309, u), lerp(238, 164, u), 0.72, now, { face: 1, hop: u < 0.99 ? u : 0 }); }
        withStaff('aaron', hx - 54, 243, { step: st, breath: br(now, 1) }); person('mosesold', hx, 247, { step: st === null ? null : st + 1, nod: p.nod, breath: br(now), h1: p.point > 0.03 ? [lerp(10, 38, p.point), lerp(-42, -64, p.point)] : undefined });
        if (p.frogs > 0.3) { frogs(0, 40, -220, 640, 232, 284, now, 1.25); for (const [x, y, k, f] of [[196, 262, 1.2, 1], [262, 230, 0.8, 1], [380, 208, 0.9, -1], [62, 266, 1.3, 1], [404, 266, 1.2, -1], [300, 219, 0.8, -1]]) frog(x, y, k, now, { face: f, hop: Math.max(0, Math.sin(now * 1.6 + x) * 3 - 2) }); }
        if (p.gnats > 0.3) swarm(g, 170, 20, 640, 60, 250, now, 0, 1);
        if (p.flies > 0.3) { box(204, 214, 56, 6, '#7a4a30', 1); for (const x of [210, 248]) box(x, 218, 6, 26, '#6b4530'); oval(232, 212, 19, 5, '#e6cf9a'); swarm(g, 26, 206, 258, 198, 214, now * 0.3, 1, 1); swarm(g, 150, -60, 600, 40, 250, now, 1, 1); }
      });
    },
    /** 宫门外的摩西和亚伦 */
    gate({ now, p: raw, B }) {
      const p = settle(B, raw), v = S.cam(p, now), sit = p.shut > 0.5 || B.p.shut > 0.5; S.sky(sit ? 'dusk' : 'day', v, now, { hills: sit ? ['#8a5a70', '#6f4862'] : ['#d3b184', '#c09a6a'], y: 200, sun: sit ? [60, 150, 18] : null }); const tm = sit ? 'dusk' : 'day'; lens(v, 0.8, () => { for (const x of [-190, -60, 560, 700]) palm(x, 226, 1.1, now); });
      lens(v, 1, () => { S.flat(226, X.tone('#d9b67e', tm)); poly([[252, 228], [308, 228], [420, 420], [120, 420]], X.tone('#e6c896', tm)); palace(280, 228, 0.98, tm, p.shut, now); for (const x of [212, 348]) { const f = x < 280 ? -1 : 1; person('xguard', x, 236, { face: f, h1: [16, -56] }); limb([[x + f * 16, 238], [x + f * 16, 130]], '#8a5a34', 3); poly([[x + f * 16 - 4, 132], [x + f * 16, 116], [x + f * 16 + 4, 132]], '#d8dde0'); } S.above(p.x, 244, p.light, now); const u = p.pray; withStaff('aaron', p.x - 52, 248, { breath: br(now, 1), nod: 0.24 * u }); person('mosesold', p.x, 247, { breath: br(now), nod: -0.24 * u, lean: -0.05 * u, h1: u > 0.03 ? [lerp(8, 24, u), lerp(-42, -100, u)] : undefined, h2: u > 0.03 ? [lerp(0, 12, u), lerp(-42, -102, u)] : undefined }); });
    },
    /** 亚伦用手杖打地上的尘土，尘土变成蚊虫 */
    dust({ s, now, p: raw, B }) {
      const p = settle(B, raw), v = S.cam(p, now), h = p.hit; S.sky('noon', v, now, { hills: ['#d9b888', '#c7a070'], y: 196, sun: [340, 20, 16] }); lens(v, 0.6, () => { box(-1500, 196, 3400, 500, '#cfa876'); for (let n = -6; n < 11; n++) { S.house(n * 150 + 60, 206, 0.7, 0, '#d8b283', '#b88f62'); palm(n * 150 + 130, 206, 0.7, now); } if (p.up > 0.6) swarm(g, 90, -300, 700, 120, 210, now, 0, 0.9); });
      lens(v, 1, () => {
        S.flat(224, '#c99b66'); for (let n = 0; n < 30; n++) oval(-400 + RN[n] * 1100, 236 + RN[n + 40] * 50, 14 + RN[n + 80] * 20, 2.4, 'rgba(236,206,150,.5)');
        cow(430, 246, 1.05, now, '#a8683f', -1); cow(540, 238, 0.95, now + 2, '#8a5a40', -1); person('egyptman', 340, 246, { face: -1, breath: br(now), lean: p.up > 0.7 ? 0.1 : 0, nod: p.up > 0.7 ? 0.3 : 0, h1: p.up > 0.7 ? [18, -88 + Math.sin(now * 8) * 8] : undefined, h2: p.up > 0.7 ? [-4, -80 + Math.sin(now * 7) * 8] : undefined });
        person('mosesold', 110, 246, { breath: br(now) }); const blow = h > 0.02 ? Math.sin(Math.PI * cl(h * 1.0) * 0.5) : 0; withStaff('aaron', 166, 250, { lean: 0.34 * blow, hold: [lerp(21, 34, blow), lerp(-45, -30, blow)], tilt: 2.05 * blow, down: lerp(45, 14, blow), up: lerp(42, 60, blow), breath: br(now, 1) });
        const u = p.up; if (u > 0.02) { for (let n = 0; n < 22; n++) { const t = RN[n] * Math.PI, r = (30 + RN[n + 30] * 90) * (0.4 + u); oval(236 + Math.cos(t) * r, 250 - Math.sin(t) * r * 0.8 - Math.sin(now + n) * 3, 20 + RN[n + 50] * 16, 11 + RN[n + 70] * 8, `rgba(214,176,120,${0.26 * (1 - u * 0.7)})`); } swarm(g, Math.round(60 + 200 * u), lerp(190, -260, u), lerp(310, 720, u), lerp(170, 60, u), 252, now, 0, 1.15); }
      });
    },
    /** 术士也打地上的土，土还是土 */
    try({ now, p }) {
      const v = S.cam(p, now); S.sky('noon', v, now, { hills: ['#d9b888', '#c7a070'], y: 196 }); lens(v, 0.7, () => { palace(330, 212, 0.62, 'day', 0, now); }); lens(v, 1, () => { S.flat(222, '#c99b66'); for (let n = 0; n < 24; n++) oval(-300 + RN[n] * 1000, 232 + RN[n + 40] * 56, 14 + RN[n + 80] * 20, 2.4, 'rgba(236,206,150,.5)');
        [[72, 246, 1, 0], [250, 240, -1, 2.1], [330, 250, -1, 4]].forEach(([x, y, f, o]) => { const c = (((now * 0.55 + o) % 1) + 1) % 1, d = c < 0.3 ? c / 0.3 : 1 - (c - 0.3) / 0.7, tx = x + f * 74; person('magician', x, y, { face: f, sit: 0.9, seat: 17, legs: 'cross', lean: 0.34 + 0.16 * d, nod: 0.24, h1: [34, lerp(-42, -26, d)], h2: [20, -14] }); const hx = x + f * 34, hy = y + lerp(-42, -26, d); limb([[hx - f * 18, hy - 12], [lerp(tx - f * 6, tx, d), lerp(y - 34, y + 2, d)]], '#5a3a28', 3.4); oval(hx, hy, 4, 4, '#9a623f'); const a = c > 0.3 ? (c - 0.3) / 0.7 : 0; if (a > 0) for (let n = 0; n < 8; n++) { const t = -Math.PI * (0.1 + 0.1 * n); oval(tx + Math.cos(t) * 26 * a, y + 2 + Math.sin(t) * 26 * Math.sin(Math.PI * a), 4 + 3 * a, 3 + 2 * a, `rgba(236,206,150,${0.75 * (1 - a)})`); } oval(tx, y + 4, 22, 4, '#b98a56'); });
        swarm(g, 40, -100, 500, 60, 170, now, 0, 1); });
    },
    /** 埃及和歌珊的交界：苍蝇压到这里就没有了 */
    border({ now, p: raw, B }) {
      const p = settle(B, raw), v = S.cam(p, now), c = p.c; S.sky('day', v, now, { hills: ['#b8bf8a', '#9fae72'], y: 190, sun: [330, 16, 16] });
      lens(v, 0.6, () => { box(-1500, 190, 1690, 500, '#c7a86c'); box(190, 190, 1700, 500, '#92ab62'); for (let n = -8; n < 1; n++) S.house(n * 96 + 80, 200, 0.62, 0, '#d8b283', '#b88f62'); for (let n = 2; n < 14; n++) palm(n * 96 + 40, 200, 0.6, now); });
      lens(v, 1, () => {
        box(-1600, 214, 1810, 900, c > 0.5 ? '#a78550' : '#c9a458'); box(210, 214, 1700, 900, '#86a556'); poly([[206, 214], [220, 214], [262, 400], [196, 400]], '#5fa3b4'); limb([[206, 214], [196, 400]], '#d8bd84', 4); limb([[220, 214], [262, 400]], '#6d8c48', 4);
        for (let n = 0; n < 62; n++) { const x = -720 + n * 14.6, y = 226 + (n % 4) * 13, u = c > 0.06 ? ramp(c * 1080 - 760, x - 50, x + 60) : 0, h = lerp(32, 13, u), w = Math.sin(now * 1.4 + n) * 3 + u * 10; limb([[x, y], [x + w, y - h]], u > 0.5 ? '#8a6d40' : n % 2 ? '#8fa648' : '#b5b04e', 2.8); if (u < 0.5) oval(x + w, y - h, 2.8, 6, '#dcc766'); }
        for (const [x, y, k, f] of [[270, 236, 0.9, 1], [330, 250, 1, -1], [400, 234, 0.9, 1], [520, 246, 1, -1]]) S.sheep(x, y, k, now, '#f2ead9', f, 1); X.home(470, 224, 0.6, {}); X.home(620, 224, 0.62, {}); person('slave2', 364, 232, { k: 0.72, face: -1, breath: br(now) }); limb([[352, 233], [352, 168]], '#8a5a34', 2.6);
        if (c > 0.02) { const e = lerp(-760, 190, c); g.save(); g.beginPath(); g.rect(-1700, -900, 1700 + 196, 1400); g.clip(); for (let n = 0; n < 20; n++) glow(e - 30 - RN[n] * 560, 84 + RN[n + 30] * 150, 70 + RN[n + 60] * 60, 0.6, '38,28,42'); swarm(g, 230, e - 520, e - 6, 36, 262, now, 1, 1.25); g.restore(); }
      });
    },
    /** 歌珊：太阳底下吃饼的孩子 */
    goshen({ now, p: raw, B }) {
      const p = settle(B, raw), v = S.cam(p, now), e = p.eat; S.sky('day', v, now, { hills: ['#a9ba80', '#8fa668'], y: 194, sun: [300, 26, 18] }); lens(v, 0.6, () => { box(-1500, 194, 3400, 500, '#9db56c'); for (const x of [-300, -120, 160, 300, 470, 640]) X.home(x, 206, 0.55); for (let n = -5; n < 11; n++) palm(n * 130 + 60, 204, 0.72, now); });
      lens(v, 1, () => { S.flat(224, '#a8b56a'); poly([[-400, 236], [240, 236], [300, 400], [-500, 400]], '#cda873'); X.home(60, 238, 1); X.home(-250, 236, 0.95); for (let n = 0; n < 26; n++) { const x = 250 + n * 22; limb([[x, 246 + (n % 3) * 12], [x + 2 + Math.sin(now + n) * 2, 236 + (n % 3) * 12]], '#7d9a4c', 2.4); } S.sheep(300, 252, 1.05, now, '#f2ead9', 1, 1); S.sheep(372, 244, 0.95, now + 1, '#f2ead9', -1, 1); S.sheep(236, 242, 0.7, now + 2, '#fbf5e6', 1, 0); person('slavewoman', -30, 248, { breath: br(now), h1: [18, -44], h2: [14, -44] }); jar(-6, 214, 0.7); box(92, 240, 54, 11, '#b98a5e', 2); const b = Math.max(0, Math.sin(now * 1.1)) * e; person('slavechild', 116, 241, { k: 0.78, sit: 1, seat: 14, nod: 0.08 + b * 0.1, h1: [lerp(24, 15, b), lerp(-34, -52, b)], h2: [16, -30], breath: br(now) }); const hx = 116 + lerp(24, 15, b) * 0.78, hy = 241 + lerp(-34, -52, b) * 0.78; oval(hx + 4, hy - 2, 9, 7, '#e6c284'); oval(hx + 4, hy - 3, 6.4, 4.4, '#f3dba4'); glow(150, 190, 120, 0.22 * e); });
    },
    /** 摩西说的：在埃及人眼前献祭，他们会拿起石头 */
    altar({ now, p: raw, B }) {
      const p = settle(B, raw), v = S.cam(p, now), t = p.throw; S.sky('dusk', v, now, { hills: ['#8a5a70', '#6f4862'], y: 198, sun: [300, 140, 20] }); lens(v, 0.6, () => { palace(460, 208, 0.62, 'dusk', 0, now); }); lens(v, 1, () => { S.flat(226, '#a8705a'); S.altar(110, 244, 1.1, now, 36); person('mosesold', 46, 246, { breath: br(now), h1: [22, -60] }); person('slave2', 4, 242, { breath: br(now, 1) }); person('slavewoman', -34, 244, { breath: br(now, 2) });
        [[232, 246, 'egyptman'], [276, 250, 'official'], [322, 244, 'egyptman'], [366, 250, 'xguard'], [412, 246, 'egyptman']].forEach(([x, y, w], i) => { const u = cl(t * 1.6 - i * 0.12), hx = lerp(8, -13, u), hy = lerp(-40, -112, u); person(w, x, y, { face: -1, lean: 0.06 * u, h1: [hx, hy], h2: [24, -52], breath: br(now, i) }); put(x - hx - 1, y + hy - 6, 0.95, () => poly([[-9, 4], [-7, -5], [1, -8], [9, -4], [8, 5]], '#8c7a6e')); }); });
    },
    /** 三天的路，走进旷野 */
    desert({ s, now, p: raw, B }) {
      const p = settle(B, raw), v = S.cam(p, now), d = (s * 0.42 + 0.2) % 1, day = Math.sin(Math.PI * d), mc = P.mixc; S.wash([mc('#1c2350', '#5a9ac8', day * 1.5), mc('#6a4070', '#b5d3d0', day * 1.4), mc('#c97058', '#f3e3b8', day * 1.3)]); lens(v, 0.14, () => { if (day < 0.5) fade(1 - day * 2, () => S.stars(0.8, now)); const x = lerp(-40, 440, d), y = 190 - day * 190; glow(x, y, 120, 0.6); oval(x, y, 18, 18, '#ffeebd'); });
      lens(v, 0.35, () => S.ridge(196, 30, mc('#5a3a56', '#d0a878', day * 1.4), 0.01, 2 + s * 0.05)); lens(v, 0.6, () => S.ridge(214, 18, mc('#6d4552', '#dcb47c', day * 1.4), 0.014, 5 + s * 0.12)); lens(v, 1, () => { S.flat(232, mc('#7d5258', '#e2bd84', day * 1.4)); for (let n = 0; n < 16; n++) limb([[(((n * 90 - s * 26) % 1440) + 1440) % 1440 - 500, 246 + (n % 4) * 9], [(((n * 90 - s * 26) % 1440) + 1440) % 1440 - 470, 245 + (n % 4) * 9]], 'rgba(110,70,50,.25)', 2.4);
        withStaff('mosesold', 330, 246, { step: s * 4 }); person('aaron', 284, 244, { step: s * 4 + 1 }); person('slave2', 238, 246, { step: s * 4 + 2 }); person('slavewoman', 196, 243, { step: s * 4 + 3 }); person('slavechild', 168, 246, { k: 0.66, step: s * 6 }); S.sheep(132, 248, 0.95, now); S.sheep(98, 244, 0.9, now + 1); person('slave', 60, 246, { step: s * 4 + 1 }); person('foreman3', 18, 244, { step: s * 4 + 2 }); for (let n = 0; n < 16; n++) X.mite(-20 - n * 22, 238 + (n % 3) * 3, 1.1, ['#c2ab84', '#a08a6e', '#8d8296'][n % 3], now, 1, 1); });
    },
    /** 宫门外的田野：埃及人的牛羊低头吃草 */
    pasture({ now, p }) {
      const v = S.cam(p, now); S.sky('dusk', v, now, { hills: ['#8a5a70', '#6f4862'], y: 176, sun: [90, 136, 20] }); lens(v, 0.6, () => { box(-1500, 178, 3400, 500, '#8f7a56'); palace(330, 188, 0.66, 'dusk', 1, now); });
      lens(v, 0.8, () => { box(-1600, 200, 3600, 900, '#7f8450'); person('mosesold', 262, 212, { k: 0.62, face: 1, breath: br(now) }); withStaff('aaron', 236, 213, { k: 0.62, breath: br(now, 1) }); });
      lens(v, 1, () => { box(-1600, 226, 3600, 900, '#6d7a44'); for (let n = 0; n < 60; n++) { const x = -500 + n * 24, y = 234 + (n % 4) * 14; limb([[x, y], [x + 3 + Math.sin(now + n) * 2, y - 11]], n % 2 ? '#8f9c58' : '#59683a', 2.4); } cow(70, 254, 1.1, now, '#a8683f', 1, 1); cow(174, 246, 0.95, now + 2, '#d9c4a0', -1, 1); cow(330, 262, 1.2, now + 4, '#7d5040', -1, 1); cow(-90, 250, 1, now + 1, '#8a5a40', 1, 1); cow(500, 250, 1, now + 3, '#c79a6a', 1, 1); S.sheep(236, 266, 1, now, '#e8dcc6', 1, 1); S.sheep(412, 252, 0.9, now + 1, '#e8dcc6', -1, 1); S.sheep(-10, 268, 1, now + 2, '#e8dcc6', -1, 1); });
    },
  };
};
export const createFilm = (g, o = {}) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
