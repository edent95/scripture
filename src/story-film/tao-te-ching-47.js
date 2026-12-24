// 《道德经》第 47 章的画面：关着门的屋子和里面一样烧火做饭的家家户户；窗板关着，外面天黑了、星星转起来，里面的人也在席上静下来；越走越远、家里的灯越来越小的人；大雾里站在许多岔路中间的人；门边一罐水结了冰，外面的河也冻了；埋在土里看不见的种子和它要长成的大树；母鸡自己孵出来的小鸡。没有情节，只画经文说的关系。
// 和第 1 到 46 章同一套说法：照着道做事的人（圣人）= 金光点，别人 = 蓝白光点；一直往外找的人 = 橙色；虚线 = 还没有的、看不见的（第 14、15 章）；种子里的一点金光 = 生命（第 21 章）；共用的布景在第 42 章的 taoProps。
// 这一章自己的说法：屋子切开来看，看得见里面的人；「知道」= 不出门，外面的东西一样一样亮起来。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { INK, taoProps } from './tao-te-ching-42.js';

export const BEATS = [
  { at: '不出家门', set: 'homes', dur: 8, p: {} },
  { at: '不往窗外看', set: 'day', dur: 9, p: {} },
  { at: '走出去越远', set: 'road', dur: 8, p: {} },
  { at: '知道的越少', set: 'fog', dur: 8, p: {} },
  { at: '圣人不出行就知道', set: 'ice', dur: 8, p: {} },
  { at: '不亲眼看就能明白', set: 'seed', dur: 8, p: {} },
  { at: '就能成功', set: 'hatch', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));
const { BARK, CLAY, WARM, HOT, STRAW } = INK;

// 别人的家：[x, y, 大小, 先后]
const OTHERS = [[50, 150, 0.48, 1], [350, 150, 0.48, 2], [44, 250, 0.52, 3], [356, 250, 0.52, 4], [-70, 184, 0.8, 3.4], [470, 184, 0.8, 4.4], [-190, 192, 0.95, 5], [590, 192, 0.95, 6], [-330, 200, 1.1, 7], [740, 200, 1.1, 8]];
const RINGS = (() => { const q = seeded(4703); return Array.from({ length: 64 }, () => [16 + q() * 420, q() * TAU, 0.5 + q() * 1.1, q()]); })();
const PATH = [[78, 268], [176, 250], [236, 226], [196, 204], [150, 188], [196, 172], [262, 162], [286, 148], [262, 138]];
const walk = (u) => { const v = cl(u) * (PATH.length - 1), n = Math.min(PATH.length - 2, Math.floor(v)), k = v - n, P = (m) => PATH[cl(m, 0, PATH.length - 1)], [a, b, c, d] = [P(n - 1), P(n), P(n + 1), P(n + 2)], f = (i) => 0.5 * (2 * b[i] + (c[i] - a[i]) * k + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * k * k + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * k * k * k); return [f(0), f(1)]; };
const FORKS = [[-0.35, 1], [0.2, 1], [0.95, 1], [1.75, 0.9], [2.5, 1], [3.1, 1], [3.75, 0.8], [4.4, 0.7], [5.2, 0.8]];
const MIST = (() => { const q = seeded(4729); return Array.from({ length: 72 }, () => [L + q() * (R - L), 96 + q() * 200, 60 + q() * 50, q() * TAU, 5 + q() * 9]); })();
const SNOWS = (() => { const q = seeded(4733); return Array.from({ length: 170 }, () => [L + q() * (R - L), q(), 0.8 + q() * 1.5, q() * TAU, 0.06 + q() * 0.07]); })();

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, path, seg, sky } = K;
  const { haze, ground, tufts, dashed, man, sage, shape, house, bush, sides, tree, gaze, hen, sun, fire } = taoProps(K);
  /** 切开来看的屋子：地面在 y=0，宽 150，高 84，屋檐以上是草顶。inside 里面的东西 */
  const cut = (x, y, z, glow, inside, snow = 0) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.rect(-75, -84, 150, 84); fill('#251f2c'); g.fillStyle = `rgba(255,196,110,${0.2 * glow})`; g.fillRect(-75, -84, 150, 84); inside(); for (const d of [-75, 75]) { g.beginPath(); g.rect(d - 4, -84, 8, 86); fill('#4b3831'); ink(CLAY, 1, 1.4); } seg(-84, 1, 84, 1, CLAY, 1, 3.6); shape([[-102, -80], [-56, -130], [56, -130], [102, -80]], '#3b3428', STRAW, 1, 1.7); for (let n = -14; n <= 14; n++) seg(n * 3.9, -129, n * 6.9, -81, STRAW, 0.42, 0.9); if (snow > 0) { g.beginPath(); g.moveTo(-100, -82); g.lineTo(-58, -132); g.quadraticCurveTo(0, -139, 58, -132); g.lineTo(100, -82); g.quadraticCurveTo(70, -96, 40, -88); g.quadraticCurveTo(0, -98, -40, -88); g.quadraticCurveTo(-70, -96, -100, -82); g.closePath(); fill(`rgba(226,235,251,${snow})`); } });
  const door = (x, w = 30) => { g.beginPath(); g.rect(x - w / 2, -62, w, 62); fill('#5b4534'); ink(CLAY, 1, 1.5); for (let n = 1; n < 4; n++) seg(x - w / 2 + (n * w) / 4, -61, x - w / 2 + (n * w) / 4, -1, CLAY, 0.45, 0.9); seg(x - w / 2 - 3, -34, x + w / 2 + 3, -34, STRAW, 1, 3.4); };
  const hearth = (x, now, k = 1) => { fire(x, -3, 15 * k, now); for (const e of [-1, 1]) shape([[x + e * 15 - 5, 0], [x + e * 13 - 4, -17], [x + e * 13 + 4, -17], [x + e * 15 + 5, 0]], '#3a4468', PALE, 1, 1); g.beginPath(); g.moveTo(x - 17, -40); g.lineTo(x - 14, -36); g.bezierCurveTo(x - 26, -28, x - 18, -16, x, -16); g.bezierCurveTo(x + 18, -16, x + 26, -28, x + 14, -36); g.lineTo(x + 17, -40); g.closePath(); fill('#7a5644'); ink(CLAY, 1, 1.4); for (let n = 0; n < 3; n++) { const pts = []; for (let u = 0; u <= 1.001; u += 0.1) pts.push([x - 8 + n * 8 + Math.sin(u * 6 - now * 1.8 + n) * 2.4, -42 - u * 22]); path(pts); ink(LAMP, 0.55 * k, 1.2); } };
  return {
    // 自己家里要生火、做饭、睡觉，家家也都这样
    homes: ({ s, now, half }) => {
      sky(); hills(140, L, R, 0.8); ground(144); tufts(262, 296, half); for (const [x, y, z, d] of OTHERS) { if (Math.abs(x - 200) > half + 110) continue; const k = ramp(s, 0.9 + d * 0.62, 2.1 + d * 0.62); g.globalAlpha = 1; haze(x, y - 40 * z, 100 * z, 0.4 * k, HOT); cut(x, y + 14, z, k, () => { if (k > 0.02) { g.globalAlpha = k; hearth(-26, now + d); g.globalAlpha = 1; for (const [a, b] of [[14, -9], [36, -9], [56, -7]]) man(a, b, 6, k); } if (k < 1) { g.globalAlpha = 1 - k; g.beginPath(); g.rect(-75, -84, 150, 84); fill('#4a3b3d'); for (let m = 1; m < 6; m++) seg(-73, -m * 14, 73, -m * 14 + 1, CLAY, 0.24, 0.8); g.beginPath(); g.rect(-14, -46, 28, 46); fill('#0b0f1e'); ink(CLAY, 0.8, 1.2); g.globalAlpha = 1; } }); }
      haze(200, 214, 140, 0.5, HOT); cut(200, 262, 1.06, 1, () => { door(52); hearth(-42, now); man(-12, -9, 5); man(6, -7, 4); sage(26, -10, 6, now); });
    },
    // 窗板关着。外面天黑、星星转，里面的他在席上静下来
    day: ({ s, now, half }) => {
      const nite = ramp(s, 1.6, 5), set = ramp(s, 0, 4.4); sky(nite); dawn(0.9 * (1 - nite)); const C = [200, 52], turn = (s / 9) * 1.1 + now * 0.012; if (nite > 0.02) { for (const [r, t, w, o] of RINGS) { const e = 0.34; g.beginPath(); g.arc(C[0], C[1], r, t + turn - e, t + turn); ink(o > 0.7 ? WARM : LAMP, 0.42 * nite, w); const x = C[0] + Math.cos(t + turn) * r, y = C[1] + Math.sin(t + turn) * r; ell(x, y, w * 1.2, w * 1.2); fill(`rgba(255,255,255,${nite})`); } haze(...C, 16, 0.8 * nite); ell(...C, 2.6, 2.6); fill(`rgba(255,244,214,${nite})`); }
      if (set < 1) sun(lerp(352, 384, set), lerp(74, 236, set), 15); hills(200, L, R, 1); ground(204); tufts(262, 296, half); for (const [x, n] of [[-280, 0], [-130, 1], [520, 1], [670, 0]]) (n ? house : bush)(x, 216, 1.3, 1 - 0.6 * nite);
      const wake = 1 - nite; haze(200, 212, 150, 0.12 + 0.34 * wake, HOT); cut(200, 264, 1.2, 0.15 + 0.85 * wake, () => { g.beginPath(); g.rect(-62, -66, 40, 32); fill('#5b4534'); ink(CLAY, 1, 1.6); for (const n of [13, 27]) seg(-62 + n, -65, -62 + n, -35, CLAY, 0.7, 1); seg(-66, -50, -18, -50, STRAW, 1, 3); g.beginPath(); g.rect(-10, -4, 76, 4); fill('#5f5238'); ink(STRAW, 1, 1.1); const y = lerp(-14, -36, wake); haze(14, y, 34, 0.25 + 0.5 * wake); light(14, y, lerp(6, 7.4, wake), GOLD, 0.8 + 0.2 * wake); g.save(); g.translate(0, 0); for (let m = 0; m < 3; m++) { g.beginPath(); g.roundRect(52 - 24 / 2 + m * 1.5, -4 - 7 - m * 7, 24 - m * 3, 7, 3); fill('rgb(80,104,160)'); ink(LAMP, 0.95, 1.2); } g.restore(); });
    },
    // 一直往外走，家里的灯越来越小
    road: ({ s, now, half }) => {
      sky(); hills(128, L, R, 1); ground(134, 0.8, '#15213c'); tufts(150, 296, half, 0.28); const k = ramp(s, 0.4, 7.2); const pts = []; for (let u = 0; u <= 1.001; u += 0.02) pts.push(walk(u)); for (let n = 1; n < pts.length; n++) { const w = lerp(20, 2, n / pts.length); seg(...pts[n - 1], ...pts[n], '92,84,96', 1, w); } for (const [x, y, z] of [[262, 262, 1.1], [330, 236, 0.9], [110, 212, 0.7], [250, 190, 0.5], [130, 172, 0.44], [320, 164, 0.4], [-110, 250, 1.2], [450, 240, 1.2], [-250, 230, 1.2], [600, 250, 1.3]]) bush(x, y, z); for (const [x, y, z] of [[322, 196, 0.5], [84, 184, 0.44], [228, 152, 0.3]]) house(x, y, z, 0.8);
      haze(42, 236, lerp(90, 40, k), lerp(0.9, 0.35, k), HOT); house(42, 258, 1.25, lerp(1, 0.4, k)); const [x, y] = walk(k), z = lerp(1, 0.42, k); for (let n = 0; n < 26; n++) { const u = n / 26; if (u > k - 0.02) break; const [fx, fy] = walk(u), q = lerp(1, 0.3, u); ell(fx + (n % 2 ? 3 : -3) * q, fy, 3 * q, 1.5 * q); fill('rgba(30,30,48,0.75)'); } const [nx, ny] = walk(Math.min(1, k + 0.02)); if (k < 0.98) gaze(x, y - 8 * z, Math.atan2(ny - y, nx - x), 60 * z, 0.6, HOT); haze(x, y - 8 * z, 32 * z + 6, 0.65, HOT); light(x, y - 8 * z, 8 * z, HOT, 1);
    },
    // 雾里，脚下全是岔路，只看得见身边一点点
    fog: ({ s, now, half }) => {
      sky(0.7); hills(120, L, R, 0.8); ground(126, 0.6, '#1a2440'); const X = 200, Y = 214, k = ramp(s, 0.4, 5.6); for (const [t, len] of FORKS) { const pts = []; for (let u = 0; u <= 1.001; u += 0.1) pts.push([X + Math.cos(t + Math.sin(u * 4 + t * 3) * 0.16) * 330 * len * u, Y + Math.sin(t + Math.sin(u * 4 + t * 3) * 0.16) * 120 * len * u]); for (let n = 1; n < pts.length; n++) if (pts[n][1] > 128) seg(...pts[n - 1], ...pts[n], '104,96,108', 1, 15 + (pts[n][1] - 150) * 0.06); }
      for (const [x, y, z] of [[70, 178, 0.7], [326, 172, 0.66], [296, 268, 1], [104, 272, 1.1], [-90, 200, 1.1], [480, 210, 1.1]]) bush(x, y, z); for (const [x, y, z] of [[130, 160, 0.5], [266, 158, 0.5], [-190, 190, 1], [580, 200, 1]]) house(x, y, z, 0.7);
      const go = s < 7 ? s : 7, a = Math.floor(go / 1.75), f = ease(Math.sin(Math.PI * cl((go % 1.75) / 1.6))), t = FORKS[(a * 4 + 1) % FORKS.length][0], x = X + Math.cos(t) * 62 * f, y = Y + Math.sin(t) * 26 * f; // 每条路走几步又退回来
      for (const [mx, my, r, o, sp] of MIST) { const px = mx + Math.sin(now * 0.12 * sp * 0.2 + o) * 26, d = Math.hypot(px - x, (my - y) * 1.6), clear = cl((d - 58) / 80); g.save(); g.translate(px, my); g.scale(1.7, 0.75); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(158,172,206,${0.42 * k * clear})`); q.addColorStop(1, 'rgba(158,172,206,0)'); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }
      gaze(x, y - 8, s < 7 ? t : 0.2 + Math.sin(now * 0.8) * 1.2, 46, 0.7, HOT); haze(x, y - 8, 40, 0.65, HOT); light(x, y - 8, 8, HOT, 1);
    },
    // 门边那罐水结冰了，就知道外面的河也冻了
    ice: ({ s, now, half }) => {
      sky(0.9); const k = ramp(s, 0.4, 3), out = ramp(s, 2.6, 6.8); hills(150, L, R, 1); g.fillStyle = '#17233f'; g.fillRect(L, 154, R - L, 500); g.fillStyle = `rgba(150,172,214,${0.75 * out})`; g.fillRect(L, 154, R - L, 500); seg(L, 154, R, 154, LAMP, 0.9, 1.2);
      // 外面的河：先流着，后来冻住
      path([[196, 154], [214, 154], [246, 178], [224, 200], [300, 228], [420, 262], [R, 330], [R, 700], [250, 700], [236, 262], [180, 214], [186, 186], [210, 172]]); g.closePath(); fill('#2f5c9e'); fill(`rgba(206,226,250,${0.85 * out})`); ink(LAMP, 1, 1.4); for (let n = 0; n < 12; n++) { const u = ((n / 12) + (1 - out) * now * 0.06) % 1, x = lerp(206, 330, u * u), y = lerp(160, 286, u); seg(x, y, x + 18 * u + 4, y + 5 * u, '255,255,255', 0.75 * (1 - out), 1.4); } if (out > 0.2) for (const l of [[[212, 186], [228, 192], [220, 204], [236, 210]], [[262, 226], [286, 240], [278, 256], [306, 268]], [[330, 246], [350, 262], [342, 274]]]) { path(l); ink('90,130,190', out, 1.4); }
      for (const [x, y, z, d] of [[320, 178, 0.66, 0.2], [368, 200, 0.8, 0.45], [480, 196, 1.1, 0.7], [620, 200, 1.2, 0.8]]) { house(x, y, z, 1); const w = cl((out - d) * 3 + 0.3); at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-31, -28); g.lineTo(-17, -49); g.quadraticCurveTo(0, -52, 17, -49); g.lineTo(31, -28); g.quadraticCurveTo(16, -34, 0, -31); g.quadraticCurveTo(-16, -35, -31, -28); g.closePath(); fill(`rgba(226,235,251,${w})`); }); }
      for (const [fx, d, r, t, sp] of SNOWS) { const fy = -60 + ((d + now * sp) % 1) * 370; ell(fx + Math.sin(now + t) * 8, fy, r, r); fill(`rgba(240,246,255,${0.85 * out})`); }
      haze(96, 214, 130, 0.45, HOT); cut(92, 268, 1.12, 0.9, () => { sage(-34, -14, 7, now); g.beginPath(); g.rect(52, -62, 16, 62); fill('#5b4534'); ink(CLAY, 1, 1.4); seg(50, -34, 70, -34, STRAW, 1, 3); gaze(-34, -14, -0.35, 44, 0.6, GOLD); g.save(); g.translate(20, 0); g.beginPath(); g.moveTo(-22, -52); g.lineTo(-19, -46); g.bezierCurveTo(-32, -36, -26, -6, -14, 0); g.lineTo(14, 0); g.bezierCurveTo(26, -6, 32, -36, 19, -46); g.lineTo(22, -52); g.closePath(); fill('#7a5644'); ink(CLAY, 1, 1.7); ell(0, -52, 22, 5.6); fill('#3f6fb4'); fill(`rgba(222,238,255,${k})`); ink(LAMP, 1, 1.3); if (k > 0.1) { path([[-16, -56 + 4 * (1 - k)], [-6, -62 + 8 * (1 - k)], [6, -60 + 8 * (1 - k)], [17, -55 + 4 * (1 - k)], [8, -50], [-9, -50]]); g.closePath(); fill(`rgba(226,240,255,${k})`); ink('130,170,220', k, 1.2); path([[-5, -58], [1, -54], [-2, -51]]); ink('110,150,206', k, 1); } g.restore(); }, out);
    },
    // 埋在土里的种子看不见，他却明白它会长成什么样
    seed: ({ s, now, half }) => {
      sky(); hills(196, L, R, 0.8); { const q = g.createLinearGradient(0, 200, 0, 300); q.addColorStop(0, '#332b34'); q.addColorStop(1, '#171524'); g.fillStyle = q; g.fillRect(L, 200, R - L, 500); seg(L, 200, R, 200, CLAY, 0.9, 1.6); } for (let n = 0; n < 46; n++) { ell(L + n * 27, 214 + ((n * 41) % 74), 3 + (n % 3), 1.8); ink(CLAY, 0.32, 0.9); } for (const [x, n] of [[-280, 0], [-130, 1], [520, 1], [670, 0]]) (n ? house : bush)(x, 202, 1.3, 1);
      const X = 238, plan = ramp(s, 0.8, 2.8), grow = ramp(s, 3.6, 7.6); haze(X, 238, 44, 0.8 * (1 - 0.4 * grow)); for (const [d, l] of [[-1, 60], [-0.5, 40], [0.4, 46], [1, 64]]) { g.beginPath(); g.moveTo(X, 236); g.quadraticCurveTo(X + d * 20 * grow, 246, X + d * l * grow, 236 + 42 * grow * (1.2 - Math.abs(d) * 0.5)); ink(BARK, grow, 3.4); } if (grow > 0.02) seg(X, 238, X, 200, BARK, 1, 4 + 10 * grow); ell(X, 238, 13, 8.6, 0.3); fill('#c79a52'); ink(WARM, 1, 1.7); g.beginPath(); g.moveTo(X - 9, 235); g.quadraticCurveTo(X, 238, X + 9, 242); ink('120,80,44', 0.8, 1.1);
      dashed(() => { const a = plan * (1 - ramp(s, 6.4, 7.6)); g.beginPath(); g.moveTo(X - 7, 198); g.quadraticCurveTo(X - 4, 164, X - 10, 134); g.moveTo(X + 8, 198); g.quadraticCurveTo(X + 5, 164, X + 12, 134); ink(GOLD, a, 2); g.beginPath(); for (let n = 0; n <= 60; n++) { const t = (n / 60) * TAU; g.lineTo(X + Math.cos(t) * (84 + 6 * Math.sin(t * 7)), 88 + Math.sin(t) * (48 + 5 * Math.sin(t * 7))); } ink(GOLD, a, 2); }, [6, 5]);
      if (grow > 0.02) tree(X, 202, 0.1 + 1.6 * grow, now, 1); sage(110, 188, 8, now); gaze(110, 188, lerp(0.38, -0.55, plan), 76, 0.5 * (1 - 0.6 * grow), GOLD);
    },
    // 母鸡自己孵蛋，小鸡自己出来；他只在旁边坐着
    hatch: ({ s, now, half }) => {
      sky(); dawn(0.5 * ramp(s, 2, 6.4)); hills(204, L, R, 0.8); ground(208); tufts(232, 296, half); sides(218); hen(158, 256, 1.9, now, 0.6 + 0.4 * ramp(s, 0, 3)); const chick = (x, y, z, hop, dir) => at(x, y - Math.abs(Math.sin(hop)) * 4, 0, () => { g.scale(z * dir, z); for (const d of [-3, 4]) { seg(d, -6, d, 0, WARM, 1, 1.6); seg(d, 0, d + 4, 0, WARM, 1, 1.4); } ell(0, -14, 13, 10.5); fill('#e6c060'); ink(WARM, 1, 1.4); ell(10, -26, 8, 7.6); fill('#e6c060'); ink(WARM, 1, 1.4); ell(9, -20, 7, 5); fill('#e6c060'); shape([[17, -28], [24, -25], [17, -23]], '#e08a4a', WARM, 1, 0.8); ell(12.4, -27, 1.4, 1.4); fill('#10131f'); g.beginPath(); g.moveTo(3, -17); g.quadraticCurveTo(-6, -8, -12, -16); ink('170,124,50', 1, 1.3); });
      [[250, 262, 1.3, 1, 1.6], [292, 268, 1.15, 1, 3], [222, 276, 1.2, -1, 4.4]].forEach(([x, y, z, dir, t0], n) => { const u = ramp(s, t0, t0 + 0.8), v = ramp(s, t0 + 0.8, t0 + 2.4), ex = 236 + n * 9, ey = 262 + n * 3; if (v <= 0) { const w = Math.sin(now * 14) * 0.12 * u; at(ex, ey - 9, w, () => { haze(0, 0, 26, 0.6); ell(0, 0, 13, 10); fill('#f3e6cc'); ink(WARM, 1, 1.4); if (u > 0.1) { path([[-9, -2], [-4, -5], [-1, 1], [4, -4], [9, 0]].slice(0, 2 + Math.round(u * 3))); ink('110,80,60', 1, 1.6); } }); } else { for (const e of [-1, 1]) at(ex + e * 10 * v, ey - 3, e * 0.5, () => { g.beginPath(); g.moveTo(-9, -5); g.lineTo(-5, -1); g.lineTo(-1, -6); g.lineTo(3, -1); g.lineTo(9, -5); g.quadraticCurveTo(7, 5, 0, 5); g.quadraticCurveTo(-7, 5, -9, -5); g.closePath(); fill('#f3e6cc'); ink(WARM, 0.9, 1.1); }); chick(lerp(ex, x, v), lerp(ey, y, v), z * (0.7 + 0.3 * v), v < 1 ? s * 8 : now * 1.4 + n, dir); } });
      sage(352, 248, 8, now);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
