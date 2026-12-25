// 《出埃及记》第 7 章「讲成故事」：八十岁的摩西又一次去见法老。手杖变蛇，尼罗河变红，法老还是不听。人物长相在 bible-stage.js，大殿与河边在 exodus-stage.js。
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

const START = {
  road: { cx: 150, cy: 150, z: 1.1, x: 100, light: 0, turn: 0, nod: 0, night: 0 },
  hall: { cx: 200, cy: 150, z: 0.9, x: -180, drop: 0, m: 0, up: 0, mags: 0, eat: 0, pick: 0, lean: 0, nod: 0, back: 0, call: 0 },
  bank: { cx: 200, cy: 150, z: 0.8, ph: 0, turn: 0, point: 0, lift: 0, hit: 0, red: 0, home: 0, own: 0, dawn: 1, steps: 0 },
  jars: { cx: 200, cy: 160, z: 1.1, red: 0 },
  pail: { cx: 200, cy: 150, z: 1.2, nod: 0 },
  fish: { cx: 200, cy: 150, z: 1, up: 0 },
  gate: { cx: 200, cy: 130, z: 0.8, shut: 0, light: 0, x: 60, wait: 0 },
  dig: { cx: 200, cy: 150, z: 0.8, give: 0 },
  days: { cx: 200, cy: 140, z: 0.85, t: 0 },
  bed: { cx: 200, cy: 160, z: 1, n: 0 },
  oven: { cx: 200, cy: 170, z: 1.1, n: 0 },
  reeds: { cx: 200, cy: 150, z: 1.2, night: 0, call: 0 },
};
export const BEATS = chain(START, [
  ['摩西刚刚问过上帝', 'road', 7, { cx: 110, cy: 176, z: 1.7, nod: 0.3 }],
  ['我让你对法老作上帝', 'road', 7, { cx: 140, cy: 130, z: 1, light: 1, nod: -0.1 }],
  ['亚伦就站在旁边', 'road', 6, { cx: 124, cy: 178, z: 2, turn: 1, light: 0.4, nod: 0 }],
  ['我要让法老的心刚硬', 'hall', 7, { cx: 326, cy: 140, z: 1.8 }],
  ['摩西望着王宫的方向', 'road', 6, { cx: 180, cy: 156, z: 1.35, turn: 0, light: 0.4 }],
  ['我伸手攻击埃及', 'road', 8, { cx: 190, cy: 104, z: 0.75, light: 1 }],
  ['那一年摩西八十岁', 'road', 7, { x: 290, cx: 320, cy: 160, z: 1.2, light: 0 }],
  ['上帝交代过', 'hall', 6, { cx: -130, cy: 160, z: 1.3, x: -150 }],
  ['大殿很高', 'hall', 8, { cx: 170, cy: 128, z: 0.72, x: 74 }],
  ['亚伦松开手', 'hall', 5, { cx: 164, cy: 224, z: 1.9, drop: 1 }],
  ['然后它动了', 'hall', 6, { cx: 184, cy: 238, z: 2.6, m: 1 }],
  ['臣仆们往后退', 'hall', 7, { cx: 270, cy: 166, z: 1.05, back: 1, call: 1 }],
  ['术士来了', 'hall', 7, { cx: 350, cy: 196, z: 1.3, mags: 1, call: 0 }],
  ['法老往后一靠', 'hall', 5, { cx: 330, cy: 138, z: 2.2, lean: 1 }],
  ['摩西盯着地上', 'hall', 6, { cx: 226, cy: 192, z: 1.3, nod: 0.45 }],
  ['有一条抬起了头', 'hall', 7, { cx: 250, cy: 214, z: 1.75, up: 1, eat: 1.4 }],
  ['一条接一条', 'hall', 7, { cx: 212, cy: 190, z: 1.3, eat: 4, pick: 1, up: 0, nod: 0 }],
  ['术士们空着两只手', 'hall', 5, { cx: 452, cy: 172, z: 1.7 }],
  ['法老都看见了', 'hall', 7, { cx: 330, cy: 146, z: 1.6, lean: 0 }],
  ['他不肯放百姓走', 'road', 7, { x: 100, cx: 110, cy: 140, z: 1.2, night: 1, light: 1 }],
  ['天刚亮，两个老人', 'bank', 7, { cx: 240, cy: 130, z: 0.75 }],
  ['小船慢慢划过去', 'bank', 7, { cx: 580, cy: 186, z: 1.2 }],
  ['摩西握紧手杖', 'bank', 5, { cx: 250, cy: 188, z: 2.6 }],
  ['法老出来了', 'bank', 7, { cx: 130, cy: 150, z: 0.9, ph: 1, turn: 1 }],
  ['摩西把上帝的话说了出来', 'bank', 8, { cx: 182, cy: 172, z: 1.7 }],
  ['他抬手指向河面', 'bank', 6, { cx: 300, cy: 180, z: 1.4, point: 1, turn: 0 }],
  ['不只是这条河', 'jars', 7, { cx: 200, cy: 176, z: 1.4 }],
  ['把手杖举了起来', 'bank', 5, { cx: 300, cy: 156, z: 1.25, lift: 1, dawn: 0, steps: 1, ph: 1 }],
  ['它落下去，水花溅开', 'bank', 7, { cx: 390, cy: 206, z: 1.5, lift: 0, hit: 1, red: 0.42 }],
  ['河里的水就全变成了血', 'bank', 7, { cx: 420, cy: 140, z: 0.7, red: 1 }],
  ['打水的女人往自己', 'pail', 6, { cx: 214, cy: 176, z: 2, nod: 1 }],
  ['鱼浮了上来', 'fish', 7, { cy: 172, z: 1.3, up: 1 }],
  ['摩西转头去看法老', 'bank', 6, { cx: 180, cy: 170, z: 1.6, turn: 1, ph: 1, red: 1, steps: 1, dawn: 0 }],
  ['法老看的是他的术士', 'bank', 7, { cx: 96, cy: 172, z: 1.8, own: 1 }],
  ['法老转身回了宫', 'bank', 7, { cx: 90, cy: 140, z: 0.85, home: 1, own: 0 }],
  ['宫门关上了', 'gate', 6, { cx: 280, cy: 130, z: 1.1, shut: 1 }],
  ['所有的埃及人都在', 'dig', 7, { cx: 90, cy: 146, z: 0.88 }],
  ['一个母亲跪在坑边', 'dig', 8, { cx: 150, cy: 204, z: 1.9, give: 1 }],
  ['摩西也在等', 'gate', 6, { shut: 1, cx: 96, cy: 180, z: 1.7, wait: 1 }],
  ['太阳升起来，落下去', 'days', 8, { t: 1, z: 0.7 }],
  ['七天过后，上帝', 'gate', 7, { shut: 1, wait: 0, cx: 110, cy: 134, z: 1.05, light: 1 }],
  ['青蛙？跟一条变成血', 'reeds', 6, { cx: 206, cy: 186, z: 2.3 }],
  ['可是它们会从河里上来', 'bed', 7, { cx: 214, cy: 176, z: 1.4, n: 1 }],
  ['烤炉里有，揉面的盆里也有', 'oven', 7, { cx: 210, cy: 190, z: 1.6, n: 1 }],
  ['摩西把这些话记在心里', 'gate', 7, { shut: 0, wait: 0, light: 0, x: 200, cx: 220, cy: 146, z: 1.2 }],
  ['天黑了，河面很静', 'reeds', 8, { night: 1, cx: 206, cy: 178, z: 1.7, call: 1 }],
]);

/** 从别的布景切回来时，人和东西直接是这一刻的样子，只有镜头在走；LIVE 里的例外，照样演一遍 */
const LIVE = { 手杖举了起来: ['lift'], 摩西把这些话记在心里: ['x'], 宫门关上了: ['shut'], '七天过后，上帝': ['light'] };
const settle = (B, p) => { const i = BEATS.indexOf(B); if (!i || BEATS[i - 1].set === B.set) return p; const q = { ...p }; for (const k in B.p) if (!['cx', 'cy', 'z', ...(LIVE[B.at] ?? [])].includes(k)) q[k] = B.p[k]; return q; };

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...EXODUS_FOLK, egyptman: EGYPT_FOLK.egyptman, digger: { ...EGYPT_FOLK.egyptman, sash: '#2f7f8a', skin: '#a26a44' } }), X = exodusStage(S, K), E = X.E, P = props(K, S, X), { poly, limb, box, oval, glow, fade, put, lens, person, palm, jar } = S, { withStaff, snake, frog, frogs, bank, reed, palace, bowl, mixc, BLOOD, BLUE } = P;
  const br = (now, n = 0) => Math.sin(now * 1.4 + n) * 0.5;
  const walkTo = (p, B, s, from) => (Math.abs((B.p.x ?? p.x) - p.x) > 1.5 ? s * 5.4 : null);
  return {
    /** 摩西和亚伦在城外的高地上，远处是王宫 */
    road({ s, now, p: raw, B }) {
      const p = settle(B, raw);
      const v = S.cam(p, now), n = p.night > 0.5; S.sky(n ? 'night' : 'dusk', v, now, { sun: n ? [300, 10, 12] : [330, 120, 22], hills: n ? ['#2c3258', '#252a4c'] : ['#a8617a', '#7d4a68'], y: 196 });
      lens(v, 0.6, () => { box(-1500, 200, 3400, 500, n ? '#333657' : '#93566a'); palace(420, 206, 0.62, n ? 'night' : 'dusk', 0, now, 1); for (let i = 0; i < 8; i++) palm(i * 170 - 400, 206, 0.6, now); });
      lens(v, 1, () => { S.flat(228, n ? '#454564' : '#b57860'); for (let i = 0; i < 22; i++) limb([[-500 + i * 61, 244 + RN[i] * 40], [-486 + i * 61, 244 + RN[i] * 40]], 'rgba(60,30,40,.25)', 2); S.rock(20, 234, 0.9, '#8d6a64', '#6f5250'); S.above(p.x + 20, 230, p.light, now); const st = walkTo(p, B, s); withStaff('aaron', p.x + 58, 236, { face: p.turn > 0.5 ? -1 : 1, step: st, breath: br(now, 2), nod: p.nod * 0.4 }); person('mosesold', p.x, 238, { step: st === null ? null : st + 1, nod: p.nod, breath: br(now), h1: p.turn > 0.5 ? [16, -56] : undefined }); });
    },
    /** 法老的大殿：左边进来的是摩西和亚伦，右边台上是法老 */
    hall({ s, now, p: raw, B }) {
      const p = settle(B, raw), v = S.cam(p, now), st = walkTo(p, B, s), hx = p.x, eat = p.pick > 0 ? lerp(1.4, 4, cl(p.pick / 0.62)) : p.eat, pick = ramp(p.pick, 0.62, 1); X.palace(v, now);
      lens(v, 1, () => {
        const mg = p.mags; for (let i = 0; i < 3; i++) { const x = lerp(600, 424, mg) + i * 34, empty = eat > 3.5; if (mg > 0.02) person('magician', x, 241 + (i % 2) * 3, { face: -1, step: mg < 0.98 ? s * 5 + i : null, breath: br(now, i), nod: empty ? 0.35 : 0, h1: empty ? [16, -38] : mg > 0.6 ? [22, -46] : undefined, h2: empty ? [21, -40] : undefined }); }
        const bk = p.back; person('official', 190 + bk * 12, 231, { face: -1, lean: -0.14 * bk, h1: bk > 0.3 ? [14, -62] : undefined, breath: br(now, 5) }); person('official', 160 + bk * 10, 229, { k: 0.97, face: -1, lean: -0.18 * bk, h1: bk > 0.3 ? [15, -58] : undefined });
        X.king({ lean: -0.34 * p.lean, h1: p.call > 0.05 ? [lerp(17, 34, p.call), lerp(-38, -62, p.call)] : [16, -PALACE.sitH - 18], h2: [13, -PALACE.sitH - 18], breath: br(now, 3) });
        person('mosesold', hx - 14, 243, { step: st, nod: p.nod, breath: br(now) });
        const held = p.drop < 0.02, ax = hx + 32, up = ramp(pick, 0.45, 1); if (held) withStaff('aaron', ax, 247, { step: st, breath: br(now, 1), nod: p.nod * 0.5 }); else if (pick > 0.45) withStaff('aaron', ax, 247, { lean: (1 - up) * 0.75, hold: [lerp(38, 21, up), lerp(-16, -45, up)], down: lerp(20, 45, up), up: lerp(60, 42, up), tilt: (1 - up) * 1.45, breath: br(now, 1) }); else { const d = pick / 0.45; person('aaron', ax, 247, { lean: 0.75 * d, h1: [lerp(24, 38, d), lerp(-42, -16, d)], nod: p.nod * 0.5, breath: br(now, 1) }); }
        // 亚伦的手杖：落地，变蛇，吞掉别的
        if (!held && pick <= 0.45) { const q = ease(cl(p.drop)), e = cl(eat / 4), back = ramp(p.pick, 0.6, 0.75), sx = lerp(ax + 66, 236, e * (1 - back)), m1 = p.m * (1 - back), up1 = p.pick > 0 ? 1 - ramp(p.pick, 0.55, 0.65) : p.up, hx2 = sx + 40, hy2 = 264 - 40 * up1;
          [[300, 256, 0], [352, 268, 1], [408, 258, 2], [330, 278, 3]].forEach(([x, y, i]) => { const w = cl((p.mags - 0.7) * 3.4), d = cl(eat - i); if (w > 0.02 && d < 0.97) snake(lerp(x + 20 * (1 - w), hx2, d * d), lerp(lerp(200, y, w), hy2, d * d), (1 - d * 0.85) * 0.86, now + i * 2, { m: cl(w * 1.6 - 0.6), face: -1, c: ['#557d4c', '#4a7346', '#527a50', '#4d7748'][i] }); });
          put(sx, lerp(202, 264, q), 1 + 0.12 * e * (1 - back), () => snake(0, 0, 1, now, { m: m1, up: up1 }), lerp(1.3, 0, q)); if (q > 0.85 && p.m < 0.1) for (let i = 0; i < 5; i++) limb([[sx - 40 + i * 20, 270], [sx - 44 + i * 22, 276]], 'rgba(255,240,210,.5)', 1.6); }
      });
    },
    /** 尼罗河边的码头：摩西和亚伦等法老。宫门在左，水在右 */
    bank({ s, now, p: raw, B }) {
      const p = settle(B, raw), v = S.cam(p, now), hm = p.home, move = hm > 0.02 && hm < 0.98, coming = p.ph > 0.02 && p.ph < 0.98, all = ramp(p.red, 0.42, 0.95); X.river(v, now, { time: p.dawn > 0.5 ? 'dawn' : 'day', blood: all, fish: Math.round(14 * ramp(p.red, 0.8, 1)), boats: 0 });
      lens(v, 1, () => {
        // 红色从手杖打下去的地方散开
        const R = p.red; if (R > 0.01 && all < 0.99) { g.save(); g.beginPath(); [[290, 224], [2000, 224], [2000, 1200], [370, 1200], [370, 264], [350, 264], [350, 254], [330, 254], [330, 244], [310, 244], [310, 234], [290, 234]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); fade(1 - all, () => { oval(404, 266, R * 420, R * 150, 'rgba(125,35,38,.45)'); oval(404, 266, R * 350, R * 122, '#7d2326'); for (let n = 0; n < 9; n++) { const u = (n / 9) * TAU + n; limb([[404 + Math.cos(u) * R * 200, 266 + Math.sin(u) * R * 60], [426 + Math.cos(u) * R * 200, 266 + Math.sin(u) * R * 60]], 'rgba(236,170,140,.4)', 2); } }); g.restore(); }
        { const x = 690 - ((now * 6) % 60); person('egyptman', x - 4, 250, { k: 0.8, face: -1, h1: [22, -50], h2: [18, -36] }); X.skiff(x, 254, 1.05); limb([[x - 22, 204], [x - 32, 274]], '#8a5a34', 2.6); }
        const wat = X.mix(X.tone('#2f7595', p.dawn > 0.5 ? 'dawn' : 'day'), '#7d2326', R > 0.35 ? 1 : 0); person('egyptwoman', 540, 270, { face: -1, k: 0.94, breath: br(now), h1: [10, -90], h2: [-4, -44] }); jar(540, 176, 0.8); box(516, 254, 48, 24, wat); limb([[514, 255], [530, 252], [550, 252], [566, 255]], 'rgba(240,250,250,.6)', 1.6);
        if (R < 0.3) for (let n = 0; n < 6; n++) { const x = 400 + n * 40 + Math.sin(now * 0.8 + n) * 14, y = 268 + (n % 3) * 8; fade(0.55 + 0.3 * Math.sin(now * 2 + n * 2), () => { oval(x, y, 7, 2.6, '#e8f2ea'); poly([[x - 6, y], [x - 12, y - 4], [x - 12, y + 4]], '#e8f2ea'); }); }
        // 法老和跟着的人，从宫门里出来
        const off = lerp(-250, 0, p.ph) - hm * 118, f = hm > 0.02 ? -1 : 1, st = move || coming ? s * 5.2 : null;
        const come = (who, x, y, o = {}) => { if (hm < 0.01 || x + off > 9) person(who, x + off, y, { face: f, step: st === null ? null : st + x, breath: br(now, x), ...o }); };
        if (p.ph > 0.01) { come('official', 0, 239); come('official', 32, 241); if (p.own > 0.4) { person('magician', 68, 245, { face: 1, h1: [22, -58], h2: [18, -56], nod: 0.2 }); bowl(92, 180, 0.6, '#b98f5e', mixc(BLUE, BLOOD, p.own * 1.4 - 0.3)); } else come('magician', 68, 245); come('pharaoh', 132, 244, { k: 1.06, face: p.own > 0.4 ? -1 : f }); }
        const mf = p.turn > 0.5 ? -1 : 1, down = p.hit;
        // 亚伦站在下水的台阶上，拿着手杖举起、打下
        const strike = p.lift > 0.03 || down > 0.03, ours = p.steps > 0.5;
        if (strike) { withStaff('aaron', 336, 256, { face: 1, hold: [lerp(24, 34, down), lerp(-52 - 38 * p.lift, -32, down)], tilt: lerp(0.3, 1.62, down), down: 12, up: 50, lean: 0.24 * down, breath: br(now, 1) }); if (down > 0.5 && R < 0.6) for (let n = 0; n < 14; n++) { const u = (((now * 0.8 + RN[n + 11]) % 1) + 1) % 1, t = -Math.PI * (0.14 + (0.72 * n) / 13); oval(414 + Math.cos(t) * 46 * u, 256 + Math.sin(t) * 62 * u + 48 * u * u, 3.2 * (1 - u) + 0.7, 3.8 * (1 - u) + 0.7, n % 2 ? '#c9454a' : '#e9b0a0'); } }
        else if (ours) withStaff('aaron', 336, 256, { face: mf, breath: br(now, 1) }); else person('aaron', 336, 256, { face: mf, breath: br(now, 1) });
        const arm2 = p.point > 0.02 ? [lerp(8, 38, p.point), lerp(-40, -72, p.point)] : p.ph > 0.9 && !ours ? [26, -58] : undefined; if (ours) person('mosesold', 240, 244, { face: mf, breath: br(now) }); else withStaff('mosesold', 240, 244, { face: mf, breath: br(now), h2: arm2 });
      });
    },
    /** 屋里一排木头和石头的器皿，水暗暗地变色 */
    jars({ s, now, p }) {
      const v = S.cam(p, now), q = ramp(s, 1.6, 5); S.wash(['#4a3340', '#7a5348', '#a87656']); lens(v, 0.8, () => { box(-1500, 20, 3400, 4, 'rgba(60,30,30,.3)'); box(150, 40, 70, 60, '#f3d9a0', 3); glow(185, 70, 130, 0.5); limb([[185, 40], [185, 100]], '#6b4530', 4); }); lens(v, 1, () => { poly([[150, 100], [220, 100], [320, 300], [160, 300]], 'rgba(255,230,170,.12)'); box(-1500, 212, 3400, 700, '#6d4634'); box(-1500, 212, 3400, 6, '#8f6044'); [[84, '#a87345', 1], [150, '#c9c0b2', 1.15], [222, '#8a5a34', 0.95], [292, '#9fa3a6', 1.1], [360, '#b98f5e', 0.9]].forEach(([x, c, k], i) => { bowl(x, 184, k, c, mixc(BLUE, BLOOD, q * 1.5 - i * 0.1)); }); for (const x of [-40, 440, 520]) jar(x, 214, 1.4); });
    },
    /** 打水的女人看自己的罐子 */
    pail({ now, p }) {
      const v = S.cam(p, now); S.sky('day', v, now, { hills: ['#d3b184', '#c09a6a'], y: 190 }); lens(v, 0.6, () => { box(-1500, 190, 3400, 300, '#c9a874'); for (let n = -6; n < 12; n++) palm(n * 120, 200, 0.6, now); }); lens(v, 1, () => { box(-1600, 206, 3600, 900, BLOOD); for (let n = 0; n < 40; n++) limb([[-500 + n * 37, 212 + RN[n] * 70], [-480 + n * 37, 212 + RN[n] * 70]], 'rgba(236,150,140,.4)', 1.7); person('egyptwoman', 176, 252, { nod: 0.55 * p.nod, lean: 0.12, h1: [28, -46], h2: [22, -40], breath: br(now) }); g.save(); put(212, 200, 0.92, () => { g.beginPath(); g.moveTo(-14, -12); g.lineTo(14, -12); g.quadraticCurveTo(28, 2, 14, 26); g.lineTo(-14, 26); g.quadraticCurveTo(-28, 2, -14, -12); g.fillStyle = '#c2713f'; g.fill(); limb([[-21, 5], [21, 5]], '#e9b478', 2); oval(0, -12, 15, 5.4, '#8f4a2a'); oval(0, -11.4, 12, 3.8, BLOOD); limb([[-6, -12], [3, -12.4]], '#e58a84', 1.6); }); g.restore(); oval(204, 206, 4.4, 4.4, '#a26a44'); box(140, 242, 70, 40, BLOOD); limb([[140, 243], [156, 240], [194, 240], [210, 243]], '#e58a84', 1.8); });
    },
    /** 红色的水面上，鱼一条条浮起来 */
    fish({ now, p }) {
      const v = S.cam(p, now); S.sky('day', v, now, { hills: ['#c9a874', '#b08c5e'], y: 118 }); lens(v, 0.55, () => { box(-1500, 116, 3400, 900, '#b8323a'); for (let n = -8; n < 14; n++) palm(n * 118, 118, 0.5, now); }); lens(v, 1, () => { box(-1600, 134, 3600, 1200, BLOOD); for (let n = 0; n < 60; n++) limb([[-500 + n * 25, 142 + RN[n] * 150], [-478 + n * 25, 142 + RN[n] * 150]], 'rgba(236,150,140,.32)', 1.8); for (let n = 0; n < 15; n++) { const x = -190 + n * 54, y = 158 + ((n * 47) % 96), a = cl(p.up * 2.4 - RN[n] * 1.3), k = 0.7 + (y - 150) / 150; if (a > 0.02) fade(a, () => put(x, y + (1 - a) * 14 + Math.sin(now * 0.9 + n) * 1.6, k, () => { oval(0, 0, 21, 7, '#b9c3c2'); oval(2, -2, 16, 4.4, '#e6ebe4'); poly([[-18, 0], [-31, -8], [-28, 0], [-31, 8]], '#9aa8a8'); limb([[12, -4], [13, 4]], '#8d9a9a', 1.3); limb([[-2, -6], [3, -11]], '#9aa8a8', 2.4); limb([[-28, 8], [22, 9]], 'rgba(236,150,140,.6)', 1.6); }, 0.08 * Math.sin(n), n % 2 ? 1 : -1)); } for (let n = 0; n < 5; n++) { const x = 60 + n * 70, u = (((now * 0.2 + n * 0.2) % 1) + 1) % 1; limb([[x, 150 - u * 50], [x + 6 * Math.sin(u * 8), 140 - u * 50], [x, 130 - u * 50]], `rgba(190,190,120,${0.4 * p.up * Math.sin(Math.PI * u)})`, 3); } });
    },
    /** 宫门外 */
    gate({ s, now, p: raw, B }) {
      const p = settle(B, raw);
      const v = S.cam(p, now); S.sky(p.light > 0.5 ? 'dawn' : 'day', v, now, { hills: ['#d3b184', '#c09a6a'], y: 200 }); lens(v, 0.8, () => { for (const x of [-190, -60, 560, 700]) palm(x, 226, 1.1, now); }); const st = walkTo(p, B, s);
      lens(v, 1, () => { S.flat(226, '#d9b67e'); poly([[252, 228], [308, 228], [420, 420], [120, 420]], '#e6c896'); palace(280, 228, 0.98, 'day', p.shut, now); for (const x of [212, 348]) { person('xguard', x, 236, { face: x < 280 ? -1 : 1, h1: [16, -56] }); limb([[x + (x < 280 ? -16 : 16), 238], [x + (x < 280 ? -16 : 16), 130]], '#8a5a34', 3); poly([[x + (x < 280 ? -20 : 12), 132], [x + (x < 280 ? -16 : 16), 116], [x + (x < 280 ? -12 : 20), 132]], '#d8dde0'); } S.above(p.x + 20, 240, p.light, now); const w = B.p.wait > 0.5 ? 1 : 0; if (w) { S.rock(p.x - 6, 248, 0.9); S.rock(p.x + 48, 250, 0.8); } if (w) { person('mosesold', p.x, 246, { sit: 1, seat: 18, breath: br(now), h1: [18, -32], nod: 0.05 }); withStaff('aaron', p.x + 54, 250, { sit: 1, seat: 16, hold: [24, -36], down: 36, up: 48, nod: 0.3, breath: br(now, 1) }); } else { person('mosesold', p.x, 246, { step: st, breath: br(now), nod: -0.1 * p.light }); withStaff('aaron', p.x + 48, 249, { step: st === null ? null : st + 1, breath: br(now, 1) }); } });
    },
    /** 河边挖地找水的人 */
    dig({ s, now, p }) {
      const v = S.cam(p, now); bank(now, v, { sky: 'noon', red: 1, sun: [120, 16, 22] });
      lens(v, 1, () => {
        const hole = (x, y, k) => { oval(x, y, 24 * k, 7 * k, '#a87c4a'); oval(x, y + 1, 18 * k, 4.6 * k, '#5a3a2a'); oval(x, y + 2.4 * k, 11 * k, 2.4 * k, '#6fa9b8'); for (const u of [-26, 27]) poly([[x + (u - 13) * k, y + 5 * k], [x + u * k, y - 8 * k], [x + (u + 13) * k, y + 5 * k]], '#bd9058'); };
        [[-150, 0], [-56, 1.4], [24, 2.4], [-250, 3], [-340, 4]].forEach(([x, o], i) => { const q = Math.sin(now * 2.4 + o), hx = 28, hy = -46 - q * 22; hole(x + 46, 240, 0.9); person(i % 2 ? 'egyptman' : 'digger', x, 238, { lean: 0.42 - q * 0.22, h1: [hx, hy], h2: [hx - 6, hy + 6] }); limb([[x + hx - 10, 238 + hy - 6], [x + hx + 22, 238 + hy + 24]], '#8a5a34', 3); poly([[x + hx + 18, 238 + hy + 18], [x + hx + 30, 238 + hy + 24], [x + hx + 16, 238 + hy + 38]], '#6b4530'); });
        // 母亲和孩子
        hole(152, 252, 1.15); const u = ramp(s, 1.6, 4.4) * p.give; person('egyptwoman', 104, 254, { sit: 0.9, seat: 13, legs: 'cross', lean: lerp(0.55, 0.12, u), nod: 0.2, h1: [lerp(42, 58, u), lerp(-10, -34, u)], h2: [lerp(38, 52, u), lerp(-8, -32, u)] }); person('child', 187, 254, { k: 0.62, face: -1, nod: 0.2 * u, h1: u > 0.5 ? [28, -52] : [16, -40] }); bowl(lerp(150, 160, u), lerp(242, 217, u), 0.34, '#c2713f', '#8cc4d0');
      });
    },
    /** 七天：太阳一次次过去，河一直是红的 */
    days({ s, now, p }) {
      const v = S.cam(p, now), u = s * 0.5 + 0.12, d = u % 1, day = Math.sin(Math.PI * d); S.wash([mixc('#141a40', '#4f8fc0', day * 1.5), mixc('#5a3a66', '#9fcad2', day * 1.5), mixc('#a85a50', '#f0dfae', day * 1.3)]); lens(v, 0.15, () => { if (day < 0.5) fade(1 - day * 2, () => S.stars(0.8, now)); const x = lerp(-60, 460, d), y = 190 - Math.sin(Math.PI * d) * 210; glow(x, y, 120, 0.6); oval(x, y, 20, 20, '#ffeebd'); });
      lens(v, 0.4, () => { S.ridge(186, 18, mixc('#4a3a5a', '#c9a470', day * 1.4), 0.011, 1); for (let n = -8; n < 14; n++) palm(n * 118, 190, 0.5, now); }); lens(v, 1, () => { box(-1600, 190, 3600, 1100, mixc('#5e1a30', '#a1262e', day * 1.4)); for (let n = 0; n < 50; n++) limb([[-600 + n * 31, 198 + RN[n] * 80], [-576 + n * 31, 198 + RN[n] * 80]], 'rgba(236,150,140,.32)', 1.8); poly([[-1600, 250], [90, 248], [180, 270], [260, 1200], [-1600, 1200]], mixc('#4a3a48', '#d9b67e', day * 1.4)); person('mosesold', 34, 262, { breath: br(now) }); withStaff('aaron', 78, 264, { breath: br(now, 1) }); });
    },
    /** 想得到的样子：法老的床上全是青蛙 */
    bed({ s, now, p }) {
      const v = S.cam(p, now); bedroom(v, now); const n = ramp(s, 0.4, 4); lens(v, 1, () => { frogs(0, Math.round(26 * n), -120, 520, 236, 268, now, 1.3); [[150, 200, 1], [206, 198, -1], [262, 199, 1], [306, 197, -1], [118, 178, 1]].forEach(([x, y, f], i) => { if (n > i * 0.17) frog(x, y, 0.95, now, { face: f, hop: cl(1 - (n - i * 0.17) * 6) }); }); });
    },
    /** 灶房：烤炉和揉面的盆 */
    oven({ s, now, p }) {
      const v = S.cam(p, now), n = ramp(s, 0.6, 4); S.wash(['#4a3038', '#7d5142', '#b07c54']); lens(v, 0.8, () => { box(320, 50, 54, 50, '#f3d9a0', 3); glow(347, 75, 120, 0.4); limb([[-300, 90], [250, 90]], '#6b4530', 5); for (let i = 0; i < 6; i++) bowl(-200 + i * 74, 62, 0.8, i % 2 ? '#c2713f' : '#9a6a42', '#5a3a28'); });
      lens(v, 1, () => { S.flat(222, '#8f6044'); put(120, 236, 1.25, () => { g.beginPath(); g.moveTo(-48, 0); g.bezierCurveTo(-50, -52, -26, -76, 0, -76); g.bezierCurveTo(26, -76, 50, -52, 48, 0); g.closePath(); g.fillStyle = '#c08a5a'; g.fill(); oval(0, -76, 13, 4, '#6d4634'); g.beginPath(); g.moveTo(-21, 0); g.lineTo(-21, -18); g.quadraticCurveTo(0, -46, 21, -18); g.lineTo(21, 0); g.closePath(); g.fillStyle = '#3a2028'; g.fill(); }); if (n > 0.1) frog(110, 236, 1.05, now, { face: 1 }); if (n > 0.4) frog(136, 240, 1.15, now, { face: 1, hop: cl(1.6 - n * 2) }); bowl(268, 212, 1.5, '#b98f5e', '#f0e0bc'); oval(268, 208, 28, 9, '#f0e0bc'); if (n > 0.5) frog(262, 206, 1.1, now, { face: -1, hop: cl(2.4 - n * 2.6) }); if (n > 0.75) frog(288, 208, 0.9, now); frogs(40, Math.round(12 * n), -60, 460, 244, 276, now, 1.2); });
    },
    /** 芦苇丛里的一只青蛙 */
    reeds({ s, now, p }) {
      const v = S.cam(p, now), n = p.night > 0.5; S.sky(n ? 'night' : 'day', v, now, { sun: n ? [270, 40, 15] : null, hills: n ? ['#2a3058', '#232848'] : ['#d3b184', '#c09a6a'], y: 150 }); lens(v, 0.6, () => { box(-1500, 148, 3400, 700, n ? '#1f3560' : '#3f8fae'); for (let i = -8; i < 14; i++) palm(i * 120, 152, 0.55, now); if (n) for (let i = 0; i < 9; i++) limb([[250 - i * 2 + Math.sin(now + i) * 4, 158 + i * 9], [276 + i * 2 + Math.sin(now + i) * 4, 158 + i * 9]], 'rgba(240,232,200,.45)', 2); });
      lens(v, 1, () => { box(-1600, 212, 3600, 900, n ? '#182a50' : '#347fa0'); for (let i = 0; i < 30; i++) limb([[-300 + i * 34, 218 + RN[i] * 60], [-282 + i * 34, 218 + RN[i] * 60]], 'rgba(230,245,250,.22)', 1.6); for (let i = 0; i < 26; i++) { const x = -330 + i * 40 + RN[i] * 20; if (x < 130 || x > 285) reed(x, 236 + RN[i + 30] * 20, 1.15 + RN[i + 60] * 0.5, now + i, n); } oval(206, 226, 54, 10, n ? '#2f5f52' : '#5d9a55'); poly([[206, 226], [262, 220], [262, 230]], n ? '#182a50' : '#347fa0'); const c = p.call > 0.5 ? Math.max(0, Math.sin(now * 2.2)) : 0; frog(202, 224, 1.7, now, n ? { c: '#4f8a50', d: '#38683c' } : {}); if (c > 0.05) oval(218, 211, 9 * c, 8 * c, '#c8d090'); for (const [x, y] of [[90, 246], [306, 250], [330, 236]]) if (p.call > 0.5) { oval(x - 3, y, 2.4, 2.4, '#f4dc7a'); oval(x + 5, y, 2.4, 2.4, '#f4dc7a'); } for (const x of [150, 276, 292]) reed(x, 262, 1.3, now + x, n); });
    },
  };
  function bedroom(v, now) { S.wash(['#1f2248', '#34386a', '#564f7c']); lens(v, 0.7, () => { E.frieze(-1500, 1900, 30, 1.2); for (let n = -6; n < 10; n++) E.column(n * 190 + 20, 232, 280, 30, '#a07e76', '#80625e'); box(196, 66, 56, 80, '#151a3c', 3); oval(230, 92, 9, 9, '#f1ecd8'); glow(230, 92, 60, 0.4, '200,215,255'); }); lens(v, 1, () => { S.flat(226, '#6a5668'); box(96, 204, 238, 14, '#e0a040', 3); box(96, 190, 238, 16, '#f1ead8', 5); for (const x of [104, 314]) poly([[x, 216], [x + 14, 216], [x + 11, 240], [x + 2, 240]], '#b87c2c'); box(88, 160, 12, 58, '#e0a040', 4); poly([[104, 190], [148, 190], [142, 176], [110, 176]], '#2f7f8a'); poly([[190, 190], [334, 190], [338, 212], [186, 212]], '#b8433a'); limb([[186, 212], [338, 212]], '#f0b451', 3); S.oil(372, 232, 1.4, now); }); }
};
export const createFilm = (g, o = {}) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
