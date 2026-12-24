// 《但以理书》第 2 章故事版的画面：记不起来的梦、夜里显明的奥秘、一座金银铜铁泥的大像和一块石头。
// 光的说法和布景都从第 1 章来。大像照经文的字面画，没有五官；经文没有说是哪几个国，画面也不说。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props } from './genesis-kit.js';
import { KING, LEAF, OFF, PAL, RND, SAND, court } from './daniel-1.js';

export const BEATS = [
  { at: '在位第二年', set: 'bed', dur: 6.5, p: {} },
  { at: '巫师和迦勒底人都召来', set: 'call', dur: 6, p: { in: 1 } },
  { at: '愿王万岁', set: 'call', dur: 5.5, p: { in: 1, ask: 1 } },
  { at: '你们的房子也要变成粪堆', set: 'ruin', dur: 6.5, p: {} },
  { at: '赏赐和极大的尊荣', set: 'reward', dur: 6, p: {} },
  { at: '你们是在拖延时间', set: 'delay', dur: 7, p: {} },
  { at: '神明并不和人住在一起', set: 'reach', dur: 7, p: {} },
  { at: '大发烈怒', set: 'rage', dur: 6, p: {} },
  { at: '有人来找但以理', set: 'seek', dur: 6.5, p: {} },
  { at: '王的命令为什么这样急', set: 'door', dur: 6.5, p: { calm: 1 } },
  { at: '请王给他一些时间', set: 'time', dur: 6, p: { give: 1 } },
  { at: '请他们向天上的上帝求怜悯', set: 'home', dur: 6.5, p: { pray: 1 } },
  { at: '在夜里的异象中向但以理显明', set: 'home', dur: 7, p: { pray: 0.4, show: 1 } },
  { at: '从永远到永远', set: 'ever', dur: 6.5, p: {} },
  { at: '他废掉王，也立起王', set: 'turn', dur: 8, p: {} },
  { at: '他知道黑暗里有什么', set: 'deep', dur: 7, p: { down: 1 } },
  { at: '亚略急急忙忙', set: 'dash', dur: 6, p: {} },
  { at: '只有天上有一位上帝', set: 'only', dur: 6.5, p: { on: 1 } },
  { at: '心里想到以后会有什么事', set: 'later', dur: 6.5, p: {} },
  { at: '看见一座大像', set: 'image', dur: 7, p: { up: 1 } },
  { at: '像的头是精金的', set: 'image', dur: 8, p: { up: 1, part: 1 }, scan: 1 },
  { at: '不是人手凿的，打在', set: 'strike', dur: 6.5, p: {} },
  { at: '夏天打谷场上的糠', set: 'chaff', dur: 7, p: {} },
  { at: '变成一座大山', set: 'mount', dur: 7, p: {} },
  { at: '你就是那个金头', set: 'head', dur: 6.5, p: {} },
  { at: '又有第三个国', set: 'lands', dur: 7, p: {} },
  { at: '第四个国要强硬得像铁', set: 'iron', dur: 6.5, p: {} },
  { at: '王看见脚和脚趾', set: 'feet', dur: 6.5, p: {} },
  { at: '但是彼此粘不住', set: 'apart', dur: 7, p: {} },
  { at: '永远不会毁坏', set: 'stand', dur: 7.5, p: {} },
  { at: '它的讲解是可信的', set: 'match', dur: 7, p: {} },
  { at: '王俯伏在地', set: 'bow', dur: 6, p: { low: 1 } },
  { at: '众神的上帝、众王的主', set: 'lord', dur: 6.5, p: {} },
  { at: '管理巴比伦全省', set: 'rule', dur: 7, p: {} },
  { at: '自己留在王的朝门', set: 'post', dur: 6.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { call: { in: 0, ask: 0 }, door: { calm: 0 }, time: { give: 0 }, home: { pray: 0, show: 0 }, deep: { down: 0 }, only: { on: 0 }, image: { up: 0, part: 0 }, bow: { low: 0 } });

/** 五种料：[底色, 线, 暗线] */
export const METAL = { gold: ['#c08f34', '255,234,166', '110,74,22'], silver: ['#8693b4', '240,246,255', '58,68,98'], bronze: ['#96552e', '255,196,140', '84,40,18'], iron: ['#39425a', '178,192,218', '16,22,36'], clay: ['#a87450', '246,212,172', '96,58,34'] };
/** 五种料叠成的一座方尖碑，上窄下宽，没有头也没有手脚：底在 y=0，尖在 y=-204 */
const PARTS = [
  ['gold', [[-17, -160], [-13, -194], [0, -206], [13, -194], [17, -160]]],
  ['silver', [[-18, -160], [18, -160], [23, -110], [-23, -110]]],
  ['bronze', [[-24, -110], [24, -110], [30, -58], [-30, -58]]],
  ['iron', [[-31, -58], [-3, -58], [-3, -13], [-35, -13]]],
  ['iron', [[31, -58], [3, -58], [3, -13], [35, -13]]],
];
/** 铁泥相杂的一块基座；e 左右 */
export function metals(K) {
  const { g, at, fill, ink, path, seg } = K, { haze } = props(K);
  const poly = (P) => { path(P); g.closePath(); };
  const base = (e, m) => { const F = () => poly([[e * 2, -13], [e * 37, -13], [e * 41, 0], [e * 2, 0]]); F(); fill(METAL[m ?? 'clay'][0]); if (!m) { g.save(); F(); g.clip(); for (const P of [[[2, -14], [11, -14], [8, -6], [13, 1], [2, 1]], [[20, -14], [28, -14], [31, 1], [24, 1]], [[36, -9], [42, -8], [42, 1], [37, 1]]]) { poly(P.map(([x, y]) => [e * x, y])); fill(METAL.iron[0]); ink(METAL.iron[1], 1, 0.8); } g.restore(); } F(); ink(METAL[m ?? 'clay'][1], 1, 1.2); };
  /** 大像。lit(n) 每一段多亮（0 金 1 银 2 铜 3 铁 4 铁泥相杂的座）；all 指定整座是一种料 */
  const statue = (x, y, k, { lit = () => 1, all = null, now = 0, glow = 1, a = 1 } = {}) => at(x, y, 0, () => {
    const was = g.globalAlpha; g.globalAlpha = was * a; g.scale(k, k); if (glow) haze(0, -104, 130, 150, glow * 0.8, all ? '255,214,130' : '230,226,226');
    g.globalAlpha = was * a * lerp(0.28, 1, lit(4)); for (const e of [-1, 1]) base(e, all);
    PARTS.forEach(([m0, P], n) => { const m = METAL[all ?? m0], q = lit(Math.min(3, n)); g.globalAlpha = was * a * lerp(0.28, 1, q); poly(P); fill(m[0]); g.save(); g.clip(); for (let v = -210; v < 0; v += 4) seg(-46, v + 8, 46, v - 8, m[2], 0.35, 0.7); const s = (now * 0.35) % 2; poly([[-60 + s * 90, -210], [-46 + s * 90, -210], [-66 + s * 90, 0], [-84 + s * 90, 0]]); fill(`rgba(${m[1]},${0.28 * q})`); g.restore(); poly(P); ink(m[1], 1, 1.5); });
    g.globalAlpha = was;
  });
  return { statue };
}
/** 砸碎以后的碎块：从像身上哪里来、是什么料 */
const BITS = (() => { const r = seeded(35), out = [], band = [[-200, -163, 13, 'gold'], [-160, -110, 32, 'silver'], [-110, -58, 24, 'bronze'], [-58, -11, 22, 'iron'], [-11, 0, 22, 'clay']]; for (let n = 0; n < 190; n++) { const b = band[n % 9 < 1 ? 0 : n % 9 < 4 ? 1 : n % 9 < 6 ? 2 : n % 9 < 8 ? 3 : 4]; out.push([(r() * 2 - 1) * b[2], lerp(b[0], b[1], r()), b[3], r(), r(), r()]); } return out; })();

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, moon, palm, path, rage, ring, seg, sky } = K;
  const C = court(K), { box, crown, folk, four, gate, gold, gone, ground, hall, haze, house, king, lamp, night, off, pal, reed, rings, room, shape, shine, tablet, throne, torch, vessel, wall, wave, zig } = C, { bird, deer, lion } = props(K), { foot, statue } = metals(K);
  /** 一团看不清的梦：雾里有东西，看不出是什么。clear 散开多少 */
  const fog = (x, y, w, h, now, clear = 0, inner) => { ell(x, y, w, h); fill('#1b2348'); g.save(); ell(x, y, w, h); g.clip(); inner?.(); for (let m = 0; m < 26; m++) { const [a, b, c] = RND[m + 30]; ell(x + (a * 2 - 1) * w + Math.sin(now * 0.5 + m) * 6, y + (b * 2 - 1) * h, w * 0.34, h * 0.24); fill(`rgba(${m % 3 ? '112,118,160' : '150,132,178'},${0.5 * (1 - clear)})`); ell(x + (a * 2 - 1) * w + Math.sin(now * 0.5 + m) * 6, y + (b * 2 - 1) * h, w * 0.34, h * 0.24, 0, 3.4, 5.6); ink(LAMP, 0.4 * (1 - clear), 0.9); } g.restore(); ell(x, y, w, h); g.setLineDash([4, 6]); ink(KING, 0.9 - 0.3 * clear, 1.5); g.setLineDash([]); };
  const couch = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-62, 62]) seg(e, 8, e, 30, GOLD, 1, 4); box(-70, -4, 140, 14, '#4b3768', GOLD, 1, 1.5); shape([[-70, -4], [0, -13, 70, -4]]); g.closePath(); fill('#6a5490'); ink(GOLD, 0.9, 1.1); g.beginPath(); g.roundRect(-66, -20, 34, 14, 5); fill('#c9b9de'); ink(GOLD, 1, 1.2); box(-74, -34, 5, 44, '#8a6a32', GOLD, 1, 1.2); });
  /** 四类智者，各拿各的：泥板、香、灯、芦苇笔 */
  const SAGE = [70, 154, 246, 330];
  const sages = (y, k = 1, a = 1, now = 0) => SAGE.forEach((x, n) => { for (let m = 0; m < 5; m++) folk(x - 24 + m * 12, y + (m % 2) * 7, a, 3.8); at(x, y - 14, 0, () => { g.globalAlpha = a; if (n === 0) tablet(0, -8, 0.36, { rows: 4 }); else if (n === 1) { path([[-9, -10], [9, -10], [5, 0], [-5, 0]]); g.closePath(); fill('#8a5f3a'); ink('250,214,160', 1, 1.1); for (const e of [-3, 3]) { shape([[e, -11], [e - 6, -20, e + 2 + Math.sin(now * 2) * 2, -28], [e + 7, -36, e, -42]]); ink(PALE, 0.8, 1.2); } } else if (n === 2) lamp(-2, -4, 0.8, now); else { reed(-4, 0, 0.36); reed(6, 0, 0.36); } g.globalAlpha = 1; }); });
  const spear = (x, y, tilt, c = OFF) => at(x, y, tilt, () => { seg(0, 6, 0, -42, SAND, 1, 1.8); path([[0, -56], [4, -44], [0, -40], [-4, -44]]); g.closePath(); fill('#8693b4'); ink(LAMP, 1, 1); });
  const mountain = (x, y, w, h, a = 1, c = '#4a4f70') => { g.globalAlpha = a; const P = [[-1, 0], [-0.8, -0.2], [-0.62, -0.34], [-0.5, -0.56], [-0.3, -0.7], [-0.17, -0.92], [0, -1], [0.14, -0.88], [0.26, -0.72], [0.44, -0.6], [0.6, -0.34], [0.82, -0.18], [1, 0]].map(([u, v]) => [x + u * w, y + v * h]); path(P); g.closePath(); fill(c); ink('255,238,196', 1, 1.8); for (let n = 1; n < 12; n++) { const [u, v] = P[n]; for (let m = 0; m < 3; m++) seg(u, v, u + (n - 6) * w * 0.024 * (m + 1), lerp(v, y, 0.26 + m * 0.2), LAMP, 0.4 - m * 0.08, 1); } g.globalAlpha = 1; };
  const boulder = (x, y, r, rot = 0) => at(x, y, rot, () => { path([[-0.95, 0.2], [-0.8, -0.55], [-0.2, -0.95], [0.5, -0.85], [0.95, -0.25], [0.85, 0.5], [0.25, 0.92], [-0.5, 0.85]].map(([a, b]) => [a * r, b * r])); g.closePath(); fill('#6d7190'); ink('255,238,196', 1, 1.8); path([[-0.4, -0.7], [-0.1, -0.1], [0.5, 0.1], [0.7, 0.5]].map(([a, b]) => [a * r, b * r])); ink(LAMP, 0.7, 1.1); path([[-0.1, -0.1], [-0.5, 0.4]].map(([a, b]) => [a * r, b * r])); ink(LAMP, 0.7, 1.1); });
  const plainOf = () => { sky(1); hills(196, L, R, 0.8); ground(200, '#1a1f3c'); };
  const bit = (x, y, m, z, r, a = 1) => at(x, y, r, () => { path([[-z, z * 0.3], [-z * 0.3, -z], [z, -z * 0.5], [z * 0.7, z * 0.8]]); g.closePath(); g.globalAlpha = a; fill(METAL[m][0]); ink(METAL[m][1], 1, 1); g.globalAlpha = 1; });

  return {
    bed({ s, now }) {
      room(212); box(300, 20, 70, 92, '#0c1530', GOLD, 1, 2.6); g.save(); g.beginPath(); g.rect(300, 20, 70, 92); g.clip(); moon(336, 56, 1); g.restore(); for (let n = 0; n < 30; n++) { const [a, b] = RND[n]; if (a * 70 > 20 && a * 70 < 54 && b > 0.18 && b < 0.62) continue; ell(300 + a * 70, 20 + b * 92, 0.9, 0.9); fill(`rgba(${LAMP},0.8)`); }
      const k = ramp(s, 0.4, 3); g.globalAlpha = k; fog(150, 62, 96, 62, now, 0.1, () => statue(150, 134, 0.64, { a: 0.5, glow: 0.5, lit: () => 0 })); g.globalAlpha = 1; for (let n = 0; n < 4; n++) { ell(172 + n * 6, 138 + n * 13, 7 - n * 1.3, 5 - n); ink(KING, 0.8 * k, 1.2); } couch(200, 214, 1.15); const x = 204 + Math.sin(s * 2.4) * 28; for (let n = 1; n < 6; n++) king(204 + Math.sin((s - n * 0.16) * 2.4) * 28, 198, 0.12, 6); king(x, 196 - Math.abs(Math.cos(s * 2.4)) * 5, 1, 8.5); rage(x, 196 - Math.abs(Math.cos(s * 2.4)) * 5, 0.5 * k);
    },
    call({ s, now, p, B }) {
      hall(); throne(200, 118, 0.85); haze(200, 104, 100, 90, 0.6, KING); king(200, 104, 1, 8.5); const k = p.in, q = p.ask; g.save(); g.translate(0, lerp(80, 0, k)); g.globalAlpha = 1; sages(226, 1, k, now); g.restore();
      if (B.p.ask) { g.globalAlpha = 1; for (const x of SAGE) wave(x, 206, -Math.PI / 2 + (200 - x) * 0.003, now + x, LAMP, q, 3, 40, 0.6); g.globalAlpha = q; fog(200, 24, 74, 38, now); g.globalAlpha = 1; } else for (let n = 0; n < 3; n++) wave(200, 110, Math.PI * (0.2 + n * 0.3), now, KING, 1, 3, 70, 0.4); // 梦是什么样子，谁也看不见
    },
    ruin({ s, now }) {
      night(180); zig(200, 186, 0.75); king(200, 40, 1, 8); haze(200, 40, 80, 60, 0.7, KING); // 一排房子，一座座塌成土堆
      [-170, -100, -30, 44, 122, 200, 278, 356, 430, 500, 570].forEach((x, n) => { const k = ramp(s, 0.6 + ((n * 4) % 11) * 0.3, 2.4 + ((n * 4) % 11) * 0.3), h = 50 + (n % 3) * 12, gy = 232; if (k < 0.98) { g.save(); g.beginPath(); g.rect(x - 60, gy - 140, 120, 140); g.clip(); at(x, gy + h * k * 0.95, Math.sin(k * 9) * 0.03, () => house(0, 0, 54, h, 1 - k, '#1c2648')); g.restore(); } if (k > 0.02) { shape([[x - 38 * k, gy + 2], [x - 26 * k, gy - 15 * k, x - 6, gy - 22 * k], [x + 16 * k, gy - 24 * k, x + 38 * k, gy + 2]]); g.closePath(); fill('#5a4236'); ink(SAND, 1, 1.4); for (let m = 0; m < 9; m++) { const [a, b] = RND[n * 9 + m]; box(x + (a - 0.5) * 48 * k - 4, gy - 3 - b * 12 * k, 8, 4, '#7a5a44', SAND, 0.8, 0.7); } for (let m = 0; m < 5; m++) { const q = (now * 0.25 + m / 5) % 1; ell(x + (m - 2) * 9, gy - 18 - q * 30, 4 + q * 7, 3 + q * 5); ink(SAND, 0.4 * k * (1 - q), 0.9); } } });
      for (const x of [44, 122, 200, 278, 356]) { g.setLineDash([3, 6]); seg(200, 52, x, 206, '232,112,88', 0.55, 1.1); g.setLineDash([]); }
    },
    reward({ s, now }) {
      hall(); king(200, 40, 1, 8.5); haze(200, 40, 90, 60, 0.7, KING); const D = (n) => ramp(s, 0.3 + n * 0.7, 2 + n * 0.7), y = (n) => lerp(60, 200, D(n)); haze(200, 180, 190, 80, 0.8 * D(3)); // 礼物一样样从王那里落下来
      const put = (n, x, f) => { if (D(n) > 0.02) { g.globalAlpha = cl(D(n) * 3); at(lerp(200, x, D(n)), y(n), 0, f); g.globalAlpha = 1; } };
      put(0, 92, () => { box(-34, -30, 68, 30, '#5a3a26', GOLD, 1, 1.8); path([[-34, -30], [-28, -46], [28, -46], [34, -30]]); g.closePath(); fill('#6d482e'); ink(GOLD, 1, 1.6); for (let m = 0; m < 9; m++) { ell(-24 + m * 6, -33 - (m % 3) * 3, 4, 3); fill('#d6a545'); ink('255,240,190', 1, 0.8); } for (const e of [-18, 18]) seg(e, -28, e, -2, GOLD, 0.9, 2); }); put(1, 168, () => { vessel(2, -14, 0, 1.5); vessel(1, 18, 0, 1.6); }); put(2, 240, () => { shape([[-24, 0], [-20, -34], [-10, -46, 0, -40], [10, -46, 20, -34], [24, 0]]); g.closePath(); fill('#5b3a86'); ink(GOLD, 1, 1.6); for (let m = -16; m <= 16; m += 8) seg(m * 0.7, -36, m, -4, KING, 0.7, 1); seg(-23, -4, 23, -4, GOLD, 1, 3); }); put(3, 314, () => { g.beginPath(); g.ellipse(0, -24, 24, 22, 0, 0.1, Math.PI - 0.1); ink(GOLD, 1, 4); for (let m = 0; m < 9; m++) { const t = 0.15 + (m / 8) * (Math.PI - 0.3); ell(Math.cos(t) * 24, -24 + Math.sin(t) * 22, 4, 4); fill(m % 2 ? '#2f6aa8' : '#d6a545'); ink('255,240,200', 1, 0.8); } });
      for (let n = 0; n < 20; n++) folk(56 + n * 15, 230 + (n % 2) * 9, 1, lerp(3, 4.2, D(3)));
    },
    delay({ s, now }) {
      room(212); const k = cl(s / 5.2), end = ramp(s, 5.2, 6.4); box(60, 6, 280, 92, '#0c1530', GOLD, 1, 2.8); g.save(); g.beginPath(); g.rect(60, 6, 280, 92); g.clip(); const q = g.createLinearGradient(0, 6, 0, 98); q.addColorStop(0, `rgba(70,110,170,${1 - k * 0.7})`); q.addColorStop(1, `rgba(220,150,90,${1 - k * 0.45})`); g.fillStyle = q; g.fillRect(60, 6, 280, 92); hills(98, 0, 400, 1); const sx = lerp(84, 318, k), sy = 78 - Math.sin(Math.PI * k) * 56; haze(sx, sy, 60, 50, 1); ell(sx, sy, 10, 10); fill('#ffe29e'); g.restore(); // 太阳从这一头走到那一头，话还是推来推去
      const m = Math.abs(((s * 0.8) % 2) - 1), x = lerp(286, 126, m); g.setLineDash([3, 6]); seg(116, 174, 296, 174, PALE, 0.6, 1.2); g.setLineDash([]); if (end < 0.5) { light(x, 174, 4, LAMP, 1); ring(x, 174, 9, LAMP, 0.6, 1); } king(92, 176, 1, 9); haze(92, 176, 60, 50, 0.6, KING); for (let n = 0; n < 14; n++) folk(306 + (n % 5) * 15, 158 + Math.floor(n / 5) * 14, 1, 4);
      if (end > 0) { const y = lerp(-60, 178, end); haze(200, y, 90, 70, 0.8, '232,112,88'); tablet(200, y, 1.05, { rows: 1, seed: 5, frac: 1 }); g.beginPath(); g.roundRect(170, y - 40, 60, 80, 9); ink('232,112,88', 1, 2.4); } // 只有一个判决
    },
    reach({ s, now }) {
      sky(1); hills(214, L, R, 0.7); ground(218, '#141c37'); for (let n = 0; n < 9; n++) { const x = L + 60 + n * 145; for (const [dx, dy, w] of [[-42, 6, 40], [0, 0, 54], [44, 8, 38]]) { ell(x + dx, 62 + dy + Math.sin(now * 0.3 + n) * 2, w, 13); fill('#1d2850'); ink(LAMP, 0.7, 1.1); } } for (const [x, r, c] of [[60, 9, GOLD], [134, 7, LAMP], [206, 10, GOLD], [278, 7, KING], [344, 9, LAMP]]) { haze(x, 18, 46, 40, 0.7, c); light(x, 18, r, c, 1); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU; seg(x + Math.cos(t) * r * 1.5, 18 + Math.sin(t) * r * 1.5, x + Math.cos(t) * r * 2.2, 18 + Math.sin(t) * r * 2.2, c, 0.9, 1.2); } }
      for (let n = 0; n < 15; n++) { const [a, b, c] = RND[n + 70], x = 24 + n * 25, y = 238 + (n % 3) * 8, k = ramp(s, 0.2 + a * 0.8, 3 + a * 0.8), h = (52 + b * 48) * k, drop = ramp(s, 4.2 + c, 6.2 + c * 0.6), pts = []; for (let q = 0; q <= 1.001; q += 0.1) pts.push([x + Math.sin(q * 4 + n) * 5 * q, y - h * q + (drop * h * 0.35) * q * q]); path(pts); ink(LAMP, 0.9, 1.6); const e = pts.at(-1); light(e[0], e[1], 2.2, LAMP, 1 - drop * 0.6); folk(x, y, 1, 4); } g.setLineDash([2, 8]); seg(L, 108, R, 108, PALE, 0.7, 1.2); g.setLineDash([]); // 人够不着天上
    },
    rage({ s, now }) {
      night(186); for (let n = 0; n < 15; n++) house(-290 + n * 70 + RND[n][0] * 16, 194, 46, 36 + RND[n][1] * 36, 0.8); zig(200, 200, 0.85); const k = ramp(s, 0.4, 5); haze(200, 66, 260 * k + 30, 180 * k + 30, 0.9, '232,84,60'); for (let n = 0; n < 26; n++) { const t = (n / 26) * TAU, r = 24 + 10 * Math.abs(Math.sin(now * 4 + n)); seg(200 + Math.cos(t) * 18, 66 + Math.sin(t) * 18, 200 + Math.cos(t) * r * (1 + k * 0.7), 66 + Math.sin(t) * r * (1 + k * 0.7), '244,120,84', 1, 2); } king(200, 66, 1, 11);
      for (let n = 0; n < 11; n++) { const q = ramp(s, 1.4 + (n % 4) * 0.5, 3.6 + (n % 4) * 0.5), tx = 6 + n * 39, ty = 238 + (n % 2) * 9; folk(tx, ty, 1 - q * 0.4, 4.4); if (q <= 0) continue; const P = (u) => [lerp(200, tx, u), lerp(80, ty - 8, u) - Math.sin(Math.PI * u) * 20]; const pts = []; for (let u = 0; u <= q + 0.001; u += 0.05) pts.push(P(u)); if (pts.length > 1) { path(pts); ink('244,120,84', 0.9, 1.5); } if (q > 0.95) ring(tx, ty, 10, '244,120,84', 1, 1.6); } // 命令落到每一个智者头上
    },
    seek({ s, now }) {
      night(176); for (const [x, w, h] of [[-300, 80, 80], [-200, 90, 104], [-100, 84, 74], [10, 80, 92], [106, 84, 76], [430, 84, 92], [530, 90, 76], [640, 86, 104], [740, 80, 80]]) house(x, 206, w, h); // 一家一家找，找到亮着四点光的那一家
      box(232, 92, 132, 114, '#1f2950', GOLD, 1, 1.8); C.bricks(232, 364, 92, 206, 0.18); seg(226, 92, 370, 92, GOLD, 1, 3); box(248, 120, 78, 86, '#3a2c3e', GOLD, 1, 1.4); haze(287, 170, 70, 60, 0.8); lamp(268, 142, 0.8, now); four([[276, 186], [294, 192], [262, 194], [310, 188]], 1, 1.1); box(334, 156, 22, 50, '#5a3a26', GOLD, 1, 1.5);
      const k = ramp(s, 0.2, 5.8); for (let n = 0; n < 9; n++) { const x = lerp(-150, 214, k) - n * 21, y = 234 + (n % 2) * 9 - Math.abs(Math.sin(s * 6 + n)) * 3 * (1 - ramp(s, 5.4, 6)); spear(x + 7, y, 0.08); off(x, y, 1, 4.6); if (n % 3 === 0) { seg(x - 7, y, x - 7, y - 30, SAND, 1, 2); C.flame(x - 7, y - 30, 14, now); haze(x - 7, y - 36, 44, 40, 0.8, OFF); } }
    },
    door({ s, now, p }) {
      night(176); for (const [x, w, h] of [[-300, 84, 90], [-200, 90, 74], [520, 90, 88], [630, 90, 74]]) house(x, 206, w, h); box(30, 40, 150, 166, '#1f2950', GOLD, 1, 1.8); C.bricks(30, 180, 40, 206, 0.18); seg(24, 40, 186, 40, GOLD, 1, 3); box(76, 118, 58, 88, '#e0aa62', GOLD, 1, 2); for (const [x, y] of [[92, 190], [106, 196], [120, 190]]) pal(x, y, 1, 4.6); const k = p.calm; // 但以理站在门口，矛一支一支放低
      gold(160, 226, 1, 9); haze(160, 226, 90, 60, 0.7); rings(160, 226, 1, now); wave(168, 226, 0, now, GOLD, 1, 4, 74, 0.5); off(262, 226, 1, 8.5); if (k > 0.4) wave(254, 226, Math.PI, now + 0.5, OFF, k, 3, 50, 0.4); for (let n = 0; n < 8; n++) { const x = 292 + (n % 4) * 25, y = 214 + Math.floor(n / 4) * 20, t = ramp(s, 1.6 + n * 0.4, 3 + n * 0.4); spear(x + 6, y - lerp(0, 2, t), lerp(-0.75, 2.75, t)); off(x, y, 1, 4.8); }
    },
    time({ s, now, p }) {
      hall(); throne(200, 104, 0.9); king(200, 90, 1, 9); haze(200, 90, 100, 80, 0.6, KING); const k = p.give; tablet(lerp(200, 304, k), lerp(170, 92, k) - Math.sin(Math.PI * k) * 10, lerp(0.95, 0.7, k), { rows: 3, seed: 5, a: 1 - k * 0.45 }); // 判决先收起来，换成一盏灯的时间
      gold(200, 234, 1, 8.5); rings(200, 234, 0.6 + k * 0.4, now); if (k > 0.05) { g.globalAlpha = k; haze(200, 192, 130, 60, k); lamp(196, 200, 2.1, now, k); g.globalAlpha = 1; } for (let n = 0; n < 6; n++) { const x = n < 3 ? 86 + n * 18 : 278 + (n - 3) * 18; spear(x + 6, 224, 0); off(x, 226, 1, 4.6); }
    },
    home({ s, now, p, B }) {
      sky(1); hills(196, L, R, 0.5); ground(214, '#141b34'); for (const [x, w, h] of [[-320, 90, 90], [-215, 90, 112], [-110, 90, 80], [-12, 70, 100], [412, 76, 92], [510, 90, 116], [620, 100, 84], [730, 90, 104]]) house(x, 214, w, h, 0.25); const k = p.pray, v = p.show;
      box(56, 72, 288, 142, '#241f3a', GOLD, 1, 2.2); C.bricks(56, 344, 72, 214, 0.15); g.fillStyle = '#34406e'; g.fillRect(48, 62, 304, 11); seg(48, 62, 352, 62, GOLD, 1, 2); seg(48, 73, 352, 73, GOLD, 1, 1.4); lamp(76, 206, 1, now, 1 - v * 0.4); jar(330, 213, 34, 1); // 夜里的屋子
      if (v > 0.01) { shine(200, 206, 96, v); fog(200, 128, 74, 48, now, v * 0.94, () => statue(200, 174, 0.44, { now, glow: 1, a: v })); }
      const P = [[200, 200], [160, 206], [240, 206], [276, 200]]; four(P, 1, 1.35); if (k > 0.02) P.forEach(([x, y], n) => { const pts = [], m = B.p.show ? 1 : ramp(s, 0.2 + n * 0.5, 3 + n * 0.5); for (let q = 0; q <= m + 0.001; q += 0.05) pts.push([lerp(x, 200, Math.min(1, q * 2.2) ** 2), lerp(y - 10, -90, q)]); if (pts.length > 1) { path(pts); ink(n ? PAL : GOLD, 0.9 * k * (1 - v * 0.8), 1.8); } }); rings(200, 200, v, now, GOLD, 4, 15);
    },
    ever({ s, now }) {
      sky(1); const k = ramp(s, 0.3, 5), y = 170; haze(200, y, 90 + 560 * k, 90 + 60 * k, 1.1); for (let n = 0; n < 40; n++) { const a = Math.PI * (1 + (n + 0.5) / 40); seg(200 + Math.cos(a) * 60, y + Math.sin(a) * 44, 200 + Math.cos(a) * (60 + (n % 2 ? 380 : 540) * k), y + Math.sin(a) * (44 + (n % 2 ? 150 : 210) * k), GOLD, 0.36 * k, 1.2); }
      g.fillStyle = '#141b34'; g.fillRect(L, y, R - L, 500); for (let n = 1; n < 7; n++) seg(L, y + n * (7 + n), R, y + n * (7 + n), GOLD, 0.2 * k, 0.8); seg(200 - 640 * k, y, 200 + 640 * k, y, '255,244,214', 1, 3); for (let n = -9; n < 10; n++) { const x = 200 + n * 62, on = cl((640 * k - Math.abs(x - 200)) / 60); if (on > 0) { ell(x, y, 4 * on, 4 * on); fill('#ffe9b8'); } } for (let n = 0; n < 6; n++) { const q = (now * 0.16 + n / 6) % 1; for (const e of [-1, 1]) { ell(200 + e * q * 560, y, 7 * (1 - q) + 2, 3); fill(`rgba(255,246,220,${(1 - q) * k})`); } } gold(200, 216, 1, 10); rings(200, 216, k, now, GOLD, 4, 17); for (const x of [150, 250, 276]) pal(x, 226, 1, 6);
    },
    turn({ s, now }) {
      sky(0.8); const a = -0.5 + cl(s / 8) * TAU * 0.99, cx = 200, cy = 124, rr = 98; haze(cx, cy, 130, 130, 0.45); ell(cx, cy, rr, rr); ink(GOLD, 0.8, 1.4); g.setLineDash([3, 8]); ell(cx, cy, rr + 14, rr + 14); ink(PALE, 0.6, 1); g.setLineDash([]); // 日月轮转；一顶王冠落下去，一顶升起来
      { const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr; haze(x, y, 60, 60, 0.9); ell(x, y, 13, 13); fill('#ffe29e'); for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU; seg(x + Math.cos(t) * 16, y + Math.sin(t) * 16, x + Math.cos(t) * 21, y + Math.sin(t) * 21, '255,226,158', 1, 1.4); } const u = cx - Math.cos(a) * rr, v = cy - Math.sin(a) * rr; ell(u, v, 12, 12); fill('#ccd8f4'); ell(u + 5, v - 3, 10, 10); fill('#121b38'); }
      const k = ramp(s, 1.6, 6.8); g.save(); g.beginPath(); g.rect(90, 30, 220, 126); g.clip(); at(lerp(168, 158, k), lerp(108, 212, k), -0.8 * k, () => { light(0, 14, 8, KING, 1 - k * 0.7); crown(0, 2, 1.5, GOLD, 1); }); at(238, lerp(190, 108, k), 0, () => { light(0, 14, 8, OFF, 1); crown(0, 2, 1.5, GOLD, 1); }); g.restore(); box(132, 156, 136, 11, '#2d3762', GOLD, 1, 1.5);
    },
    deep({ s, now, p }) {
      const k = p.down; sky(1); g.fillStyle = '#2a2440'; g.fillRect(L, 26, R - L, 700); seg(L, 26, R, 26, SAND, 1, 1.8); for (let n = 0; n < 6; n++) { const y = 26 + n * 46, pts = []; for (let x = L; x <= R; x += 12) pts.push([x, y + Math.sin(x * 0.012 + n * 2) * 7]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(['#262241', '#1f1d3a', '#181832', '#121329', '#0c0d20', '#080917'][n]); ink(SAND, 0.4 - n * 0.04, 1); } // 光照到最深处，藏着的都看得见
      const Y = lerp(20, 262, k); path([[176, -300], [224, -300], [200 + lerp(24, 150, k), Y], [200 - lerp(24, 150, k), Y]]); g.closePath(); { const q = g.createLinearGradient(0, -80, 0, 262); q.addColorStop(0, 'rgba(255,240,200,0.7)'); q.addColorStop(1, 'rgba(255,226,158,0.16)'); fill(q); } haze(200, Y - 10, 150, 60, 0.9);
      const see = (y, f) => { const a = cl((Y - y) / 40); g.globalAlpha = lerp(0.1, 1, a); f(); g.globalAlpha = 1; }; see(96, () => { jar(172, 98, 40, 1); vessel(1, 222, 98, 1.2); }); see(150, () => { tablet(148, 142, 0.55, { rows: 4 }); at(240, 152, 0, () => { for (let m = 0; m < 5; m++) { path([[-26 + m * 12, 0], [-20 + m * 12, -16 - (m % 2) * 9], [-12 + m * 12, 0]]); g.closePath(); fill('#5f86b8'); ink(LAMP, 1, 1.2); } }); }); see(210, () => { for (const [x, r] of [[110, 0.3], [160, -0.4], [286, 0.5]]) at(x, 214, r, () => { shape([[-18, 0], [-6, -10, 10, 0], [18, -8], [18, 8], [10, 0], [-6, 10, -18, 0]]); ink(LAMP, 1, 1.5); seg(-6, -4, -6, 4, LAMP, 0.8, 1); }); at(226, 212, 0, () => { box(-22, -20, 44, 20, '#5a3a26', GOLD, 1, 1.5); seg(-22, -12, 22, -12, GOLD, 1, 1.2); box(-3, -14, 6, 6, '#d6a545', GOLD, 1, 1); }); }); gold(120, 16, 1, 7); for (const x of [98, 84, 70]) pal(x, 17, 1, 5);
    },
    dash({ s, now }) {
      night(176); for (const [x, w, h] of [[-330, 90, 90], [-230, 90, 76], [-130, 80, 100], [-34, 84, 80], [58, 70, 62], [560, 90, 92], [660, 90, 76], [760, 90, 100]]) house(x, 196, w, h); gate(318, 206, 1.2); king(318, 168, 1, 7); const k = ramp(s, 0, 5.4); for (let q = 0; q < k; q += 0.045) { ell(lerp(30, 270, q), 238 + (Math.round(q / 0.045) % 2) * 5, 2.6, 1.5); fill(`rgba(${OFF},0.8)`); } const x = lerp(46, 278, k), b = Math.abs(Math.sin(s * 9)) * 5 * (1 - ramp(s, 5, 5.6)); for (let n = 0; n < 7; n++) seg(x - 40 - (n % 3) * 9, 212 + n * 4, x - 58 - (n % 3) * 14, 212 + n * 4, OFF, 0.8 * (1 - ramp(s, 4.6, 5.6)), 1.4); off(x, 224 - b, 1, 8); gold(x - 25, 226 - b * 0.6, 1, 8); haze(x - 12, 224, 70, 50, 0.6); for (let n = 0; n < 6; n++) folk(30 + n * 18, 196, 1, 3.6); // 智者都还在
    },
    only({ s, now, p }) {
      hall(); const k = p.on; throne(200, 130, 0.62); king(200, 120, 1, 8); sages(238, 1, 1 - k * 0.5, now); shine(200, 196, 70, k); haze(200, -30, 260 * k, 120 * k, 1.2 * k, '255,240,200'); for (let n = 0; n < 24; n++) { const a = Math.PI * ((n + 0.5) / 24); seg(200 + Math.cos(a) * 26, -46 + Math.sin(a) * 26, 200 + Math.cos(a) * (60 + (n % 2) * 26), -46 + Math.sin(a) * (60 + (n % 2) * 26), '255,240,200', k, 1.6); } gold(200, 200, 1, 9); rings(200, 200, 1, now); // 四样本事都暗下去，只有天上的光照下来
    },
    later({ s, now }) {
      sky(1); g.fillStyle = '#1a1d38'; g.fillRect(L, 208, R - L, 500); seg(L, 208, R, 208, GOLD, 0.85, 1.4); C.bricks(L, R, 208, 290, 0.12); couch(110, 224, 1); shine(108, 214, 56, ramp(s, 0.4, 2.6) * 0.9); king(112, 204, 1, 8.5); // 一条路从床边通到看不见的以后，光一段一段往前照
      const A = (q) => [lerp(160, 330, q) + Math.sin(q * 5) * 34 * (1 - q * 0.5), lerp(200, 22, q ** 0.8)], w = (q) => lerp(26, 3, q ** 0.7), k = ramp(s, 1.4, 6); const l = [], r = []; for (let q = 0; q <= 1.001; q += 0.04) { const [x, y] = A(q); l.push([x - w(q), y]); r.unshift([x + w(q), y]); } path([...l, ...r]); g.closePath(); fill('#222c56'); ink(PALE, 0.7, 1.1); const l2 = [], r2 = []; for (let q = 0; q <= k + 0.001; q += 0.04) { const [x, y] = A(Math.min(q, 1)); l2.push([x - w(q), y]); r2.unshift([x + w(q), y]); } if (l2.length > 1) { path([...l2, ...r2]); g.closePath(); fill('rgba(240,204,128,0.75)'); ink('255,236,190', 1, 1.6); } const e = A(k); haze(e[0], e[1], 60, 50, 1); for (let n = 0; n < 5; n++) { const [x, y] = A(0.18 + n * 0.19), z = 1 - n * 0.16, on = cl((k - 0.18 - n * 0.19) * 8); ell(x, y, 4.5 * z, 4.5 * z); fill(on > 0.5 ? '#fff0c8' : '#4a5688'); } gold(300, 236, 1, 7); for (let n = 0; n < 5; n++) folk(320 + n * 12, 236 + (n % 2) * 5, 1, 3.8);
    },
    image({ s, now, p, B }) {
      plainOf(); const k = p.up, m = B.scan ? s : -1; for (let n = 0; n < 30; n++) { const t = Math.PI * (1 + (n + 0.5) / 30); seg(200 + Math.cos(t) * 80, 110 + Math.sin(t) * 80, 200 + Math.cos(t) * (120 + (n % 2) * 60) * 1.2, 110 + Math.sin(t) * (120 + (n % 2) * 60), '255,236,190', 0.45 * k * (0.8 + 0.2 * Math.sin(now * 2 + n)), 1.4); } haze(200, 100, 190 * k, 170 * k, 1.1 * k, '255,236,200');
      const f = (n) => (m < 0 ? 1 : cl((m - 0.3 - n * 1.25) * 1.4)); statue(200, 238, 1.24, { now, a: k, lit: f }); if (m >= 0) [['gold', 6], ['silver', 60], ['bronze', 134], ['iron', 190], ['clay', 230]].forEach(([c, y], n) => { const a = f(n); if (a <= 0) return; g.globalAlpha = a; const x = 318; seg(200 + [20, 28, 37, 44, 50][n], y, x - 14, y, METAL[c][1], 0.8, 1); if (n === 4) { box(x - 12, y - 9, 13, 18, METAL.iron[0], METAL.iron[1], 1, 1.4); box(x + 1, y - 9, 13, 18, METAL.clay[0], METAL.clay[1], 1, 1.4); } else { path([[x - 15, y + 9], [x - 10, y - 8], [x + 10, y - 8], [x + 15, y + 9]]); g.closePath(); fill(METAL[c][0]); ink(METAL[c][1], 1, 1.6); seg(x - 9, y - 4, x + 9, y - 4, METAL[c][1], 0.7, 1); } g.globalAlpha = 1; }); // 一段一种料
      king(66, 240, 1, 6.5); ring(66, 240, 12 + Math.sin(now * 9) * 1.5, KING, 0.7, 1.1);
    },
    strike({ s, now }) {
      plainOf(); mountain(-60, 202, 150, 230, 1, '#262f55'); path([[4, 80], [6, 66], [17, 57], [30, 60], [38, 72], [36, 86], [24, 93], [10, 90]]); g.closePath(); fill('#0b1022'); ink('255,238,196', 1, 1.6); for (let n = 0; n < 4; n++) seg(6 - n * 3, 98 + n * 9, 16 - n * 3, 104 + n * 9, LAMP, 0.7, 1.2); const t = cl((s - 1.2) / 1.6), hit = t >= 1, sh = hit ? Math.sin(s * 40) * 2.4 * Math.max(0, 1 - (s - 2.8) / 1.4) : 0, k = ramp(s, 2.8, 6); // 石头自己从山上下来，旁边一个人也没有
      at(252 + sh, 234, 0.075 * k, () => statue(0, 0, 1.06, { now, glow: 1 })); if (hit) { for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const [a, b, c] = RND[n + (e > 0 ? 9 : 0) + 200], u = 252 + e * 13 + (a - 0.5) * (20 + 100 * k), v = 234 - Math.sin(Math.PI * cl(k * 1.1)) * b * 60 + 3 * c; bit(u, v, n % 2 ? 'clay' : 'iron', 3.5 + c * 4, a * 7 + k * 3); } for (let n = 0; n < 7; n++) { const q = ramp(s, 2.8 + n * 0.3, 3.8 + n * 0.3), x0 = 240 + (n % 3) * 10, y0 = 222 - n * 6; if (q > 0) { path([[x0, y0], [x0 + 6 * q, y0 - 14 * q], [x0 - 3 * q, y0 - 24 * q], [x0 + 5 * q, y0 - 36 * q]]); ink('10,12,24', 1, 2.6); path([[x0, y0], [x0 + 6 * q, y0 - 14 * q], [x0 - 3 * q, y0 - 24 * q], [x0 + 5 * q, y0 - 36 * q]]); ink('255,246,220', 0.8, 0.9); } } for (let n = 0; n < 14; n++) { const a = Math.PI + (n / 13) * Math.PI; seg(238 + Math.cos(a) * 26, 228 + Math.sin(a) * 26, 238 + Math.cos(a) * (32 + 26 * (1 - ramp(s, 2.8, 5))), 228 + Math.sin(a) * (32 + 26 * (1 - ramp(s, 2.8, 5))), '255,238,196', 1, 1.8); } }
      const x = lerp(20, 216, t), y = lerp(74, 224, t * t); if (t > 0 && !hit) for (let n = 1; n < 9; n++) { const q = Math.max(0, t - n * 0.04); ell(lerp(20, 216, q), lerp(74, 224, q * q), 9 - n, 9 - n); fill(`rgba(255,238,196,${0.3 - n * 0.03})`); } haze(x, y, 50, 50, 0.7); boulder(x, y, 17, t * 5);
    },
    chaff({ s, now }) {
      sky(1 - 0.3); dawn(0.35); hills(196, L, R, 0.8); ground(200, '#2b2740'); ell(200, 234, 190, 26); fill('#4a3d44'); ink(SAND, 1, 1.6); ell(200, 234, 166, 20); ink(SAND, 0.5, 1); for (const x of [56, 340]) { shape([[x - 30, 222], [x - 20, 196, x, 190], [x + 20, 196, x + 30, 222]]); g.closePath(); fill('#a8894a'); ink('255,232,170', 1, 1.4); for (let n = 0; n < 9; n++) seg(x - 22 + n * 5.5, 220, x - 12 + n * 3, 198, '110,80,34', 0.7, 1); } // 打谷场；碎块落下来，越来越细，被风卷走
      BITS.forEach(([bx, by, m, a, b, c], n) => { const fall = cl((s - a * 0.5) / 1.3), y1 = 238 - b * 26 * (1 - Math.abs(bx) / 60), x1 = 200 + bx * 2.2; let x = lerp(200 + bx, x1, fall), y = lerp(236 + by, y1, fall * fall), z = lerp(8, 5, fall), al = 1; const w = cl((s - 1.9 - c * 1.6) / 2.9); if (w > 0) { x += w * w * (330 + a * 260); y -= w * (50 + b * 160) + Math.sin(w * 9 + n) * 12; z = lerp(5, 2, w); al = 1 - cl((w - 0.78) * 4.5) * (n % 5 ? 1 : 0.15); } if (al > 0.02) bit(x, y, m, z, a * 6 + w * 8, al); });
      for (let n = 0; n < 12; n++) { const q = (now * 0.35 + RND[n][0]) % 1, y = 60 + n * 14, x = lerp(-120, 560, q), pts = []; for (let u = 0; u < 90; u += 8) pts.push([x + u, y - u * 0.25 + Math.sin(u * 0.08 + n) * 4]); path(pts); ink(LAMP, 0.7 * Math.sin(Math.PI * q) * ramp(s, 1.4, 2.6), 1.3); } boulder(200, 226, 15, 0.4); haze(200, 226, 50, 40, 0.7);
    },
    mount({ s, now }) {
      sky(1); const k = ramp(s, 0.4, 6.4); haze(200, 120, 160 + 360 * k, 90 + 170 * k, 0.9 * k); hills(206, L, R, 0.8 * (1 - k)); ground(214, '#1a1f3c'); if (k < 0.12) boulder(200, 218, 15 + k * 60, 0.4); const w = lerp(20, 430, k ** 1.6), h = lerp(24, 236, k); if (k > 0.06) { mountain(200, 236, w, h, 1, '#3f4670'); for (let n = 0; n < 30; n++) { const [a, b, c] = RND[n + 150], u = (a * 2 - 1) * 0.8, v = b * (1 - Math.abs(u)) * 0.7; path([[200 + u * w - 0.03 * w, 236 - v * h], [200 + u * w, 236 - v * h - 0.05 * h], [200 + u * w + 0.035 * w, 236 - v * h + 0.02 * h]]); ink(LAMP, 0.35 * k + c * 0.1, 1.1); } } g.fillStyle = '#1f2648'; g.fillRect(L, 246, R - L, 200); seg(L, 246, R, 246, '255,238,196', 0.8, 1.4); // 从一块石头长到充满全地
    },
    head({ s, now }) {
      sky(0.9); dawn(0.4); hills(200, L, R, 0.8); ground(206, '#1c2346'); const k = ramp(s, 0.2, 3); haze(200, 100, 170, 160, 1.1); g.save(); g.beginPath(); g.rect(L, -300, R - L, 480); g.clip(); statue(200, 566, 2.5, { now, glow: 0, lit: (n) => (n ? 0.45 : 1) }); g.restore(); box(120, 180, 160, 26, '#2d3762', GOLD, 1, 1.8); for (let n = 0; n < 12; n++) { ell(130 + n * 12.8, 193, 3.6, 3.6); ink(GOLD, 0.9, 1.1); } for (let n = 0; n < 24; n++) { const t = Math.PI * (1 + (n + 0.5) / 24); seg(200 + Math.cos(t) * 74, 118 + Math.sin(t) * 74, 200 + Math.cos(t) * (n % 2 ? 90 : 104), 118 + Math.sin(t) * (n % 2 ? 90 : 104), GOLD, k, 1.6); }
      lion(lerp(30, 66, k), 240, 0.62, now); at(lerp(370, 340, k), 240, 0, () => { g.scale(-1, 1); deer(0, 0, 0.72, now * 0.2); }); for (const [x, y, q] of [[52, 52, 1.2], [92, 86, 0.9], [336, 56, 1.2], [304, 28, 0.9], [366, 100, 0.8]]) bird(x + Math.sin(now * 0.5 + x) * 8, y - 40 * (1 - k), q, now * 5 + x, k, LAMP); king(200, 236, 1, 8.5); haze(200, 236, 50, 34, 0.6, KING);
    },
    lands({ s, now }) {
      sky(1); hills(120, L, R, 0.6); // 三块地：金的在前；银的低一些；铜的铺满全地
      const slab = (m, x0, x1, y, h, a) => { if (a <= 0.01) return; g.globalAlpha = a; path([[x0 + 16, y], [x1 - 16, y], [x1, y + h], [x0, y + h]]); g.closePath(); fill(METAL[m][0]); ink(METAL[m][1], 1, 2); for (let x = x0 + 24; x < x1 - 10; x += 13) seg(x, y + 4, x - 5, y + h - 3, METAL[m][2], 0.6, 1); g.globalAlpha = 1; }, top = (m, x, y, k, a, c) => { if (a <= 0.01) return; g.globalAlpha = a; for (const [e, h] of [[-26, 26], [0, 42], [26, 22]]) { box(x + e * k - 11 * k, y - h * k, 22 * k, h * k, METAL[m][0], METAL[m][1], 1, 1.4); C.crenels(x + e * k - 10 * k, x + e * k + 11 * k, y - h * k, METAL[m][1], 7 * k); box(x + e * k - 3 * k, y - h * k + 8 * k, 6 * k, 8 * k, '#141b34', METAL[m][1], 1, 0.9); } g.globalAlpha = 1; crown(x, y - 54 * k, 0.9 * k, c, a); };
      const a = ramp(s, 1, 2.8), b = ramp(s, 3.2, 6), f = 1 - 0.55 * a, f2 = 1 - 0.4 * b; slab('gold', 30, 150, 98, 20, f); top('gold', 90, 98, 1.25, f, GOLD); slab('silver', 214, 334, lerp(230, 122, a), 18, a * f2); top('silver', 274, lerp(230, 122, a), 1, a * f2, LAMP); const w = lerp(30, 640, b); slab('bronze', 200 - w, 200 + w, 212, 40, b); top('bronze', 160, 212, 0.95, b, METAL.bronze[1]); if (b > 0.3) for (let n = 0; n < 9; n++) { const x = 204 + (n - 4) * 88; if (n !== 4 && Math.abs(x - 200) < w - 20) house(x, 212, 34, 24 + (n % 3) * 7, 1, '#4a2c1c'); }
    },
    iron({ s, now }) {
      plainOf(); const per = 1.9, c = cl(s / 6.4), t = s < 5.7 ? (s % per) / per : 1, n0 = Math.min(3, Math.floor(s / per + 0.25)), up = s < 5.7 ? (t < 0.75 ? ramp(t, 0, 0.6) : 1 - ((t - 0.75) / 0.25) ** 2) : 0; // 铁锤一下一下，金的银的铜的都压碎
      const M = ['gold', 'silver', 'bronze'], X = [94, 200, 306], cur = s < 5.7 ? Math.floor(s / per) : 2; box(L, 214, R - L, 14, '#2b3352', PALE, 0.9, 1.4); M.forEach((m, i) => { const broke = s > (i + 1) * per - 0.04, x = X[i]; if (!broke) { box(x - 26, 176, 52, 38, METAL[m][0], METAL[m][1], 1, 1.8); for (let q = 0; q < 6; q++) seg(x - 24 + q * 9, 212, x - 16 + q * 9, 178, METAL[m][2], 0.6, 1); crown(x, 174, 1.2, METAL[m][1]); } else { const e = ramp(s, (i + 1) * per, (i + 1) * per + 1.2); for (let q = 0; q < 17; q++) { const [a, b, d] = RND[q + i * 17 + 100]; bit(x + (a - 0.5) * lerp(40, 92, e), lerp(196, 210, e) - Math.sin(Math.PI * e) * b * 44 + d * 3, m, 3.4 + d * 4.6, a * 6 + e * 2); } } });
      const hx = X[cur], hy = lerp(212, 100, up) - (s >= 5.7 ? 0 : 0); at(hx, hy, 0.24 * up, () => { seg(0, -34, 0, -150, '110,80,50', 1, 11); seg(-3, -34, -3, -150, '196,156,104', 1, 2); box(-40, -42, 80, 42, METAL.iron[0], METAL.iron[1], 1, 2.6); for (let q = -34; q < 38; q += 9) seg(q, -4, q + 6, -38, METAL.iron[1], 0.4, 1); box(-40, -42, 80, 8, '#4a5674', METAL.iron[1], 1, 1.4); }); if (up < 0.12 || s >= 5.7) for (let n = 0; n < 10; n++) { const a = Math.PI * (1 + n / 9); seg(hx + Math.cos(a) * 46, 212 + Math.sin(a) * 14, hx + Math.cos(a) * 68, 212 + Math.sin(a) * 30, '255,238,196', s >= 5.7 ? 0.5 : 1, 1.8); }
    },
    feet({ s, now }) {
      plainOf(); haze(200, 150, 190, 120, 0.6, '230,226,226'); const k = ramp(s, 0.4, 3), c = ramp(s, 3.4, 5.6); g.save(); g.translate(0, 0); for (const e of [-1, 1]) at(200 + e * 90, 236, 0, () => { box(-34, -240, 68, 150, METAL.iron[0], METAL.iron[1], 1, 2.4); for (let q = 0; q < 9; q++) seg(-30, -100 - q * 17, 30, -112 - q * 17, METAL.iron[1], 0.3, 1); { path([[-50, -92], [50, -92], [74, -24], [-74, -24]]); g.closePath(); g.save(); g.scale(1, 1); fill(METAL.clay[0]); g.clip(); for (const P of [[[-40, -96], [4, -96], [-10, -62], [-52, -46]], [[20, -70], [60, -52], [52, -20], [16, -30]], [[-88, -36], [-50, -34], [-44, -20], [-88, -20]]]) { path(P); g.closePath(); fill(METAL.iron[0]); ink(METAL.iron[1], 1, 1.8); } g.restore(); path([[-50, -92], [50, -92], [74, -24], [-74, -24]]); g.closePath(); ink(METAL.clay[1], 1, 2.2); for (let q = 0; q < 5; q++) { const m = (q + (e > 0)) % 2 ? 'iron' : 'clay'; box(-78 + q * 31.2, -24, 31.2, 24, METAL[m][0], METAL[m][1], 1, 2); } } // 泥的那几处裂开，铁的那几处不动
        if (c > 0) { g.save(); g.scale(e, 1); for (const [x, y, l] of [[12, -66, 34], [-24, -44, 24], [e > 0 ? 0 : 0, -26, 24], [e > 0 ? 62 : -62, -26, 22]]) { path([[x, y], [x + 5, y + l * 0.35 * c], [x - 4, y + l * 0.6 * c], [x + 3, y + l * c]]); ink('40,20,14', 1, 2.8); path([[x + 1.5, y], [x + 6.5, y + l * 0.35 * c], [x - 2.5, y + l * 0.6 * c], [x + 4.5, y + l * c]]); ink('255,226,190', 0.8, 0.9); } for (let q = 0; q < 6; q++) { const [a, b, d] = RND[q + 220]; bit(-60 + a * 120, 238 - (1 - c) * 26 + b * 6, 'clay', 2 + d * 3, a * 5, c); } g.restore(); } }); g.restore(); g.fillStyle = '#1a1f3c'; g.fillRect(L, 238, R - L, 300); seg(L, 238, R, 238, LAMP, 0.9, 1.6); king(200, 262, 1, 6);
    },
    apart({ s, now }) {
      room(222); const t = ramp(s, 0.3, 2.2), o = ramp(s, 3.6, 6), d = lerp(92, 34, t) + 52 * o; haze(200, 150, 160, 90, 0.5, '230,226,226'); box(40, 206, 320, 16, '#4b3a2c', GOLD, 1, 1.8); // 铁和泥压到一起，一松手又分开
      at(200 - d, 206, -0.05 * o, () => { path([[-52, 0], [-52, -84], [36, -84], [30, -62], [38, -44], [29, -22], [36, 0]]); g.closePath(); fill(METAL.iron[0]); ink(METAL.iron[1], 1, 2.6); for (let q = 0; q < 8; q++) seg(-48, -8 - q * 10, 26, -14 - q * 10, METAL.iron[1], 0.35, 1); for (const [x, y] of [[-40, -72], [-40, -12], [14, -72], [14, -12]]) { ell(x, y, 3.4, 3.4); fill('#6a7698'); ink(METAL.iron[1], 1, 1); } }); at(200 + d, 206, 0.05 * o, () => { shape([[-36, 0], [-29, -22], [-38, -44], [-30, -62], [-36, -84], [0, -98, 40, -82], [60, -50, 50, 0]]); g.closePath(); fill(METAL.clay[0]); ink(METAL.clay[1], 1, 2.6); for (let q = 0; q < 6; q++) { shape([[-24 + q * 2, -14 - q * 12], [10, -22 - q * 12, 44 - q * 2, -12 - q * 12]]); ink(METAL.clay[2], 0.7, 1.4); } });
      if (o > 0) for (let q = 0; q < 16; q++) { const [a, b, c] = RND[q + 240], f = cl((s - 3.7 - a * 1.2) / 0.9); if (f > 0) bit(200 + (b - 0.5) * 66 * o, lerp(136 + a * 40, 203, f * f), q % 4 ? 'clay' : 'iron', 2 + c * 3, a * 6 + f * 3); } for (let n = 0; n < 3; n++) for (const e of [-1, 1]) { const x = 200 + e * (d + 78 + n * 11); if (t < 1) path([[x + e * 6, 156 - 6], [x, 156], [x + e * 6, 156 + 6]]), ink(GOLD, 0.9 * (1 - o), 1.8); } for (let n = 0; n < 8; n++) light(150 + (n % 4) * 10 - 46 * o - (n > 3 ? 6 : 0), 236 + Math.floor(n / 4) * 10, 3.4, LAMP, 1), light(220 + (n % 4) * 10 + 46 * o, 236 + Math.floor(n / 4) * 10, 3.4, METAL.clay[1], 1);
    },
    stand({ s, now }) {
      sky(1); haze(200, 110, 330, 190, 1); { const t = cl(s / 7.5); for (let n = 0; n < 4; n++) { const q = t * 1.4 - n * 0.3; if (q > 0 && q < 1) { const x = lerp(-60, 460, q), y = 60 - Math.sin(Math.PI * q) * 90; ell(x, y, 8, 8); fill('#ffe29e'); haze(x, y, 40, 40, 0.8); } } } mountain(200, 214, 250, 178, 1, '#4a5284'); mountain(80, 216, 150, 84, 1, '#3c4470'); mountain(330, 216, 160, 74, 1, '#3c4470'); mountain(-190, 216, 230, 110, 1, '#3c4470'); mountain(590, 216, 230, 120, 1, '#3c4470'); ground(216, '#1c2346'); shine(200, 40, 40, 0.8);
      ['gold', 'silver', 'bronze', 'iron'].forEach((m, n) => { const x = 62 + n * 92, k = ramp(s, 0.8 + n * 1.2, 2.4 + n * 1.2); if (k < 0.98) { g.save(); g.beginPath(); g.rect(x - 40, 140, 80, 98); g.clip(); at(x, 238 + 60 * k, 0, () => { box(-22, -36, 44, 36, METAL[m][0], METAL[m][1], 1, 1.8); crown(0, -38, 1.1, METAL[m][1]); }); g.restore(); } if (k > 0) for (let q = 0; q < 13; q++) { const [a, b, c] = RND[q + n * 13 + 60]; bit(x + (a - 0.5) * 56 * k, 238 - b * 9 * k + 4, m, (2.4 + c * 3.6) * k, a * 6); } }); // 四个国一个一个塌了，山还在
    },
    match({ s, now }) {
      room(222); haze(110, 120, 120, 130, 0.7); statue(106, 220, 0.98, { now, glow: 0.8 }); // 梦里的每一段，都对得上一句讲解
      ['gold', 'silver', 'bronze', 'iron', 'clay'].forEach((m, n) => { const y = [38, 78, 126, 172, 212][n], k = ramp(s, 0.3 + n * 0.9, 1.6 + n * 0.9), x0 = 106 + [16, 42, 30, 26, 30][n]; if (k <= 0) return; seg(x0, y, lerp(x0, 250, k), y, METAL[m][1], 1, 1.8); ell(x0, y, 3, 3); fill(`rgb(${METAL[m][1]})`); if (k > 0.5) { const a = (k - 0.5) * 2; g.globalAlpha = a; box(250, y - 16, 104, 32, '#b98a5c', METAL[m][1], 1, 2); for (let q = 0; q < 14; q++) C.wedge(262 + (q % 7) * 13, y - 7 + Math.floor(q / 7) * 13, RND[q + n * 14][0] < 0.4 ? -Math.PI / 2 : 0, '74,46,28', 1, 1.1); g.globalAlpha = 1; } }); gold(220, 246, 1, 7); king(180, 246, 1, 6);
    },
    bow({ s, now, p }) {
      hall(); const k = p.low; throne(98, 128, 0.85); haze(98, 116, 70, 70, 0.4, KING); haze(260, 196, 110, 90, 0.8); gold(268, 200, 1, 11); rings(268, 200, 1, now); const t = cl(k * 1.5), x = lerp(98, 200, t), y = lerp(112, 238, k); light(x, y, lerp(9, 7, k), KING, 1); crown(lerp(98, 232, k), lerp(99, 246, k) - Math.sin(Math.PI * k) * 20, 0.9); // 王座空着；王俯下去，冠放在地上
      const a = ramp(s, 2.4, 4.4); g.globalAlpha = a; for (const x of [318, 356]) { seg(x, 232, x, 204, GOLD, 1, 3); path([[x - 12, 192], [x + 12, 192], [x + 6, 204], [x - 6, 204]]); g.closePath(); fill('#8a6a32'); ink(GOLD, 1, 1.5); for (const e of [-4, 4]) { shape([[x + e, 190], [x + e - 10, 176, x + e + Math.sin(now * 1.5 + e) * 4, 160], [x + e + 11, 146, x + e, 128], [x + e - 8, 114, x + e + 3, 98]]); ink(LAMP, 0.7, 1.6); } } C.bread(340, 246, 1); C.grapes(296, 246, 1); g.globalAlpha = 1; for (let n = 0; n < 12; n++) folk(30 + n * 13, 248 + (n % 2) * 7, 1, 3.4);
    },
    lord({ s, now }) {
      sky(1); hills(206, L, R, 0.6); ground(212, '#171f3e'); const k = ramp(s, 0.6, 5); haze(200, -30, 380 * k + 60, 230 * k + 40, 1.3, '255,240,200'); for (let n = 0; n < 34; n++) { const a = Math.PI * ((n + 0.5) / 34); seg(200 + Math.cos(a) * 50, -64 + Math.sin(a) * 50, 200 + Math.cos(a) * (90 + (n % 2 ? 210 : 280) * k), -64 + Math.sin(a) * (90 + (n % 2 ? 130 : 180) * k), '255,240,200', 0.55 * k, 1.5); }
      for (let n = 0; n < 11; n++) { const x = 200 + (n - 5) * 35, y = 194 + Math.abs(n - 5) * 5, q = ramp(s, 0.8 + Math.abs(n - 5) * 0.4, 2.6 + Math.abs(n - 5) * 0.4), c = [KING, OFF, '136,200,206', '232,150,170'][n % 4]; if (n === 5) continue; light(x, y + 10 * q, 7, c, 1); at(x - (n - 5 > 0 ? 1 : -1) * 6 * q, y - 11 + 14 * q, (n - 5 > 0 ? -1 : 1) * 0.8 * q, () => crown(0, 0, 0.95)); } king(200, 226, 1, 9); gold(200, 176, 1, 7.5); rings(200, 176, k, now); // 各处的王冠都低下去
    },
    rule({ s, now }) {
      night(150, 0.2); const k = ramp(s, 0.4, 4.6); shape([[L, 262], [-100, 226, 60, 214], [200, 204, 320, 222], [520, 250, R, 226]]); ink('96,150,206', 0.9, 15); shape([[L, 262], [-100, 226, 60, 214], [200, 204, 320, 222], [520, 250, R, 226]]); ink(LAMP, 0.6, 1.4); const H = [[-120, 186], [-40, 200], [36, 184], [98, 196], [308, 192], [366, 204], [440, 188], [520, 210], [44, 250], [120, 254], [290, 256], [364, 250]]; for (const [x, y] of H) { house(x, y, 30, 20 + (x & 7) * 1.4); } gate(200, 196, 0.85); haze(200, 92, 160 * k + 40, 110 * k + 40, 0.9); H.forEach(([x, y], n) => { const q = ramp(s, 0.8 + (n % 6) * 0.5, 2.8 + (n % 6) * 0.5); if (q > 0) { const pts = []; for (let u = 0; u <= q + 0.001; u += 0.1) pts.push([lerp(200, x, u), lerp(88, y - 28, u) - Math.sin(Math.PI * u) * 22]); if (pts.length > 1) { path(pts); ink(GOLD, 0.85, 1.4); } if (q > 0.9) { haze(x, y - 12, 34, 28, 0.9); } } }); gold(200, 84, 1, 11); rings(200, 84, k, now); // 金线接到全省每一处
      for (const [n, f] of [[0, () => vessel(2, 152, 118, 0.9)], [1, () => vessel(1, 248, 118, 1)], [2, () => at(200, 124, 0, () => { box(-15, -13, 30, 13, '#5a3a26', GOLD, 1, 1.3); for (let m = 0; m < 5; m++) { ell(-9 + m * 4.6, -14, 3, 2.4); fill('#d6a545'); } })]]) { g.globalAlpha = ramp(s, n * 0.4, 1 + n * 0.4); f(); g.globalAlpha = 1; } for (let n = 0; n < 11; n++) folk(138 + n * 12.4, 30 + Math.abs(n - 5) * 5, k, 3.6); king(200, 6, 1, 7);
    },
    post({ s, now }) {
      night(176, 0.25); wall(L, R, 196, 50); for (const [x, w, h] of [[-300, 60, 100], [-220, 60, 84], [470, 60, 96], [550, 60, 80], [640, 60, 104]]) house(x, 146, w, h - 50); gate(98, 210, 1.25); king(98, 172, 1, 7); haze(98, 226, 90, 60, 0.8); gold(98, 228, 1, 9.5); rings(98, 228, 1, now); // 三个同伴走到省里去，但以理留在门口
      [[232, 202], [306, 206], [378, 202]].forEach(([x, y], n) => { house(x - 13, y, 32, 44, 1); house(x + 16, y, 25, 28, 1); const k = ramp(s, 0.3 + n * 0.5, 4 + n * 0.5), u = lerp(120, x, k), v = lerp(230, y + 22 + n * 5, k); for (let q = 0; q < k; q += 0.06) { ell(lerp(120, x, q), lerp(236, y + 28 + n * 5, q), 1.8, 1.1); fill(`rgba(${PAL},0.75)`); } haze(u, v, 50, 40, 0.8, PAL); pal(u, v, 1, 7.5); if (k > 0.9) ring(u, v, 14, PAL, 0.8, 1.2); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
