// 《薄伽梵歌》第 4 章，「讲成故事」的写法：阿周那坐在车上不肯打，黑天一句一句讲，他一步一步松开，最后手碰到了弓。
// 人是平涂的（gita-cast.js），镜头连着走：p 里的 cx、cy、z 是镜头对准哪里、放多大，同一个布景里前后两刻会自己推过去。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { KRISHNA, RAJAS, RED, RND, SELF, gita } from './bhagavad-gita-kit.js';
import { RN, cast } from './gita-cast.js';

const START = {
  field: { cx: 205, cy: 156, z: 1.35, sit: 1, lean: 0.35, nod: 0.5, palm: 0, chest: 0, touch: 0, turn: 1, tell: 0, near: 0, aura: 0, wind: 1, dusk: 0, tangle: 0, souls: 0, spark: 0 },
  relay: { cx: 110, cy: 140, z: 1.25, lamp: 100, out: 0 },
  lives: { go: 0 }, descend: { on: 0 }, village: { come: 0, z: 1.15, cx: 215, cy: 160 },
  roads: { cx: 90, cy: 190, z: 1.7 }, leaf: { on: 0 },
  two: { cx: 105, cy: 150, z: 1.45, mind: 0, same: 0 },
  fires: { cx: 60, cy: 160, z: 1.35, pour: 0 },
  sage: { cx: 200, cy: 150, z: 1, bow: 0 }, boat: { x: 40 }, wood: { burn: 0 },
};
/** 接着上一刻写：同一个布景里没提到的，照上一刻的样子 */
const chain = (rows) => { let set, p; return rows.map(([at, name, dur, q]) => { p = { ...(name === set ? p : START[name]), ...q }; set = name; return { at, set, dur, p }; }); };
export const BEATS = chain([
  ['两支军队都在等一个人', 'field', 6, { z: 0.72, cx: 200, cy: 146, turn: 0 }],
  ['那个人坐在战车的车板上', 'field', 6, { cx: 172, cy: 166, z: 1.55 }],
  ['他说过，他不打了', 'field', 5, { cx: 196, cy: 188, z: 2.5 }],
  ['替他驾车的人没有催他', 'field', 6, { cx: 236, cy: 160, z: 1.7, turn: 1 }],
  ['传给了太阳神毗婆薮', 'relay', 8, { lamp: 410, cx: 400, cy: 142, z: 1.15 }],
  ['一个传一个，老王传给新王', 'relay', 7, { lamp: 860, cx: 820, z: 0.95, cy: 140 }],
  ['后来，灯灭了', 'relay', 7, { lamp: 1010, cx: 1010, z: 1.7, cy: 178, out: 1 }],
  ['阿周那抬起头', 'field', 5, { cx: 168, cy: 152, z: 2, turn: 1, nod: 0.02, lean: 0.12 }],
  ['今天我把这同一个古老的瑜伽', 'field', 6, { cx: 212, cy: 158, z: 1.6, tell: 1 }],
  ['太阳很久很久以前就在天上了', 'field', 6, { cx: 290, cy: 108, z: 1.15, tell: 0, near: 1 }],
  ['你出生在后，毗婆薮出生在前', 'field', 5, { cx: 185, cy: 154, z: 1.9, palm: 1 }],
  ['风把车上的旗吹得啪啪响', 'field', 5, { cx: 168, cy: 96, z: 1.5, palm: 0 }],
  ['都已经过了许多次出生', 'lives', 9, { go: 1 }],
  ['这双手从前握过什么', 'field', 6, { cx: 184, cy: 176, z: 3, turn: 1, nod: 0.45, lean: 0.18, palm: 1, tell: 0 }],
  ['黑天全都记得', 'field', 6, { cx: 252, cy: 142, z: 2.2, palm: 0, nod: 0, aura: 0.5 }],
  ['我虽然不生，本性不灭', 'descend', 8, { on: 1 }],
  ['每当正法衰微、非法抬头', 'village', 6, { come: 0, z: 1.35, cx: 185 }],
  ['强的欺负弱的', 'village', 8, { come: 1, z: 1.05, cx: 205, cy: 150 }],
  ['阿周那往后靠了一点', 'field', 6, { cx: 212, cy: 154, z: 1.75, turn: 1, nod: -0.06, lean: -0.14, aura: 1 }],
  ['黑天还是坐在那里', 'field', 5, { cx: 262, cy: 170, z: 2.3, aura: 0.2 }],
  ['阿周那想起战场外面的人', 'roads', 7, { cx: 170, cy: 196, z: 1.6 }],
  ['人们怎样归向我', 'roads', 8, { cx: 200, cy: 138, z: 0.86 }],
  ['像雨落在莲叶上', 'leaf', 7, { on: 1 }],
  ['然后，他把话转回阿周那身上', 'field', 6, { cx: 214, cy: 162, z: 1.6, turn: 1, tell: 1, nod: 0.05, lean: 0.1 }],
  ['阿周那看了一眼脚边的弓', 'field', 6, { cx: 196, cy: 190, z: 2.3, tell: 0, nod: 0.5, lean: 0.22 }],
  ['一个人坐在树下', 'two', 7, { mind: 1 }],
  ['另一个人在田里浇水', 'two', 7, { cx: 345, cy: 156, z: 1.45, mind: 1 }],
  ['哪一个在动', 'two', 6, { cx: 225, cy: 142, z: 0.9 }],
  ['树下那个人像谁', 'two', 6, { cx: 104, cy: 158, z: 1.9, same: 1 }],
  ['这样的火，阿周那从小看到大', 'fires', 7, { cx: 84, z: 1.45, pour: 1 }],
  ['有人管住耳朵和眼睛', 'fires', 6, { cx: 300, z: 1.4 }],
  ['有人把钱财送出去', 'fires', 7, { cx: 560, z: 1.2 }],
  ['有人什么也没拿', 'fires', 6, { cx: 800, z: 1.5 }],
  ['每个人放进去的都不一样', 'fires', 7, { cx: 430, cy: 150, z: 0.56 }],
  ['阿周那摊开手', 'field', 6, { cx: 182, cy: 170, z: 2.2, turn: 1, palm: 1, nod: 0.35, lean: 0.14 }],
  ['你要通过顶礼、请教和侍奉', 'sage', 7, { bow: 1, z: 1.15, cy: 158 }],
  ['阿周那是王子', 'sage', 6, { bow: 1, z: 1.55, cx: 205, cy: 176 }],
  ['到那时再看对面的人', 'field', 8, { cx: 200, cy: 146, z: 0.8, turn: 1, nod: 0, lean: 0.05, souls: 1 }],
  ['太远了，看不清一张脸', 'field', 6, { cx: 330, cy: 158, z: 1.2, souls: 0 }],
  ['你也能只靠知识之船', 'boat', 8, { x: 215 }],
  ['把木柴化为灰烬', 'wood', 8, { burn: 1 }],
  ['这样东西不在很远的地方', 'field', 6, { cx: 172, cy: 160, z: 2.4, turn: 1, nod: 0.2, lean: 0.1, spark: 1 }],
  ['他的声音沉了下来', 'field', 6, { cx: 224, cy: 150, z: 1.5, dusk: 1, spark: 0, tell: 1 }],
  ['阿周那按住胸口', 'field', 6, { cx: 168, cy: 166, z: 2.7, dusk: 1, chest: 1, tangle: 1, nod: 0.5, lean: 0.32, tell: 0 }],
  ['用知识之剑斩断你心中', 'field', 7, { cx: 178, cy: 158, z: 1.9, dusk: 0.2, tangle: 0, chest: 0.4, nod: 0, lean: 0 }],
  ['风停了。旗垂下来', 'field', 6, { cx: 200, cy: 138, z: 0.68, wind: 0, dusk: 0, chest: 0 }],
  ['阿周那伸出手', 'field', 6, { cx: 196, cy: 178, z: 2, touch: 1, lean: 0.62, nod: 0.1 }],
  ['弓很凉', 'field', 6, { cx: 212, cy: 200, z: 3.4 }],
  ['他还有一个问题', 'field', 7, { cx: 212, cy: 158, z: 1.7, nod: -0.75, lean: 0.55 }],
]);

/** 第 4、5 章共用的东西 */
export const props = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky, dawn } = K, G = gita(K);
  /** 一粒火苗，底在 (x, y)，高 h。sway 摇多少：真我与知识的火是 0 */
  const flame = (x, y, h, c = SELF, a = 1, now = 0, sway = 0) => {
    if (a <= 0.01 || h <= 0.5) return; const w = Math.sin(now * 5 + x) * h * 0.16 * sway;
    const tongue = (k, col, o) => { const H = h * k; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - H * 0.52, y - H * 0.14, x - H * 0.06 + w * 0.5, y - H * 0.5, x + w, y - H); g.bezierCurveTo(x + H * 0.09 + w * 0.5, y - H * 0.5, x + H * 0.52, y - H * 0.14, x, y); fill(`rgba(${col},${o * a})`); };
    light(x, y - h * 0.3, Math.min(h * 0.17, 9), c, a * 0.85); tongue(1, c, 0.45); tongue(0.74, c, 0.75); tongue(0.44, '255,252,240', 0.95);
  };
  /** 一堆火：底宽 w、高 h */
  const fire = (x, y, w, h, now, a = 1, c = RAJAS) => { if (a <= 0.01 || h < 1) return; light(x, y - h * 0.35, h * 0.26, c, a * 0.8); for (let n = 0; n < 9; n++) { const u = (n - 4) / 4, k = (1 - Math.abs(u) * 0.55) * (0.78 + 0.22 * Math.sin(now * (4 + (n % 3)) + n * 2.1)); flame(x + u * w * 0.5, y, h * k, n % 2 ? c : GOLD, a * 0.6, now + n, 1); } for (let n = 0; n < 7; n++) { const t = (now * 0.35 + n / 7) % 1; ell(x + Math.sin(n * 2.3 + t * 4) * w * 0.4, y - h * (0.6 + t * 0.9), 1.1, 1.1); fill(`rgba(${GOLD},${a * (1 - t)})`); } };
  /** 砖砌的祭火坛，火在 (x, y) 上面 */
  const altar = (x, y, k = 1) => { for (let n = 0; n < 3; n++) { const w = (54 + n * 20) * k, h = 9 * k, t = y + n * h; g.beginPath(); g.rect(x - w / 2, t, w, h); fill(['#4a3040', '#3c2a3c', '#302438'][n]); ink(GOLD, 0.9, 1.1); for (let m = 1; m < 5 + n; m++) { const u = x - w / 2 + (w * (m - (n % 2) * 0.4)) / (5 + n); seg(u, t + 1, u, t + h - 1, GOLD, 0.35, 0.7); } } };
  /** 太阳 */
  const sun = (x, y, r, now, a = 1) => { const q = g.createRadialGradient(x, y, r * 0.5, x, y, r * 5); q.addColorStop(0, `rgba(255,210,130,${0.5 * a})`); q.addColorStop(1, 'rgba(255,190,110,0)'); g.fillStyle = q; g.fillRect(x - r * 5, y - r * 5, r * 10, r * 10); for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU + now * 0.05, l = n % 2 ? 1.75 : 1.45; seg(x + Math.cos(t) * r * 1.2, y + Math.sin(t) * r * 1.2, x + Math.cos(t) * r * l, y + Math.sin(t) * r * l, GOLD, a * 0.85, 1.2); } ell(x, y, r, r); fill(`rgba(255,222,150,${a})`); ink(GOLD, a, 1.4); for (let n = 1; n < 4; n++) ring(x, y, r * (1 - n * 0.2), '190,130,60', 0.35 * a, 0.7); };
  const flower = (x, y, r, a = 1, c = '232,150,170', open = 1) => { for (const [m, k] of [[7, 1], [6, 0.62]]) for (let n = 0; n < m; n++) { const t = -Math.PI / 2 + ((n - (m - 1) / 2) / m) * TAU * open; at(x, y, t + Math.PI / 2, () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-r * 0.44 * k, -r * 0.4 * k, -r * 0.3 * k, -r * 0.9 * k, 0, -r * k); g.bezierCurveTo(r * 0.3 * k, -r * 0.9 * k, r * 0.44 * k, -r * 0.4 * k, 0, 0); fill(`rgba(${k < 1 ? '122,60,86' : '86,44,70'},${a})`); ink(c, a, 1); }); } ell(x, y, r * 0.16, r * 0.16); fill(`rgba(${GOLD},${a})`); };
  const bell = (x, y, k, a = 1, now = 0) => at(x, y, Math.sin(now * 2.4) * 0.16, () => { g.scale(k, k); g.globalAlpha = a; ring(0, -17, 3.6, GOLD, 1, 1.4); g.beginPath(); g.moveTo(-4, -13); g.bezierCurveTo(-11, -10, -9, 4, -15, 11); g.lineTo(15, 11); g.bezierCurveTo(9, 4, 11, -10, 4, -13); g.closePath(); fill('#6a4a20'); ink(GOLD, 1, 1.4); for (const y1 of [-3, 6]) seg(-9 - (y1 > 0 ? 3 : 0), y1, 9 + (y1 > 0 ? 3 : 0), y1, GOLD, 0.6, 0.8); ell(0, 14, 3, 3); fill(`rgb(${GOLD})`); g.globalAlpha = 1; });
  const lamp = (x, y, k, a = 1, now = 0) => { g.globalAlpha = a; at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-15, 0); g.quadraticCurveTo(0, 17, 13, 4); g.lineTo(20, -2); g.quadraticCurveTo(2, 3, -15, 0); g.closePath(); fill('#6a4030'); ink(GOLD, 1, 1.3); seg(-5, 10, 5, 10, GOLD, 1, 2); }); flame(x + 18 * k, y - 1, 14 * k, GOLD, 1, now, 0.6); g.globalAlpha = 1; };
  const mango = (x, y, k, a = 1) => at(x, y, 0.4, () => { g.scale(k, k); g.globalAlpha = a; g.beginPath(); g.moveTo(0, -11); g.bezierCurveTo(13, -12, 13, 10, 0, 12); g.bezierCurveTo(-13, 11, -9, -10, 0, -11); g.closePath(); fill('#a8702e'); ink(GOLD, 1, 1.2); g.beginPath(); g.moveTo(0, -11); g.quadraticCurveTo(8, -20, 15, -15); g.quadraticCurveTo(8, -9, 0, -11); fill('#2e5a48'); ink('142,200,170', 1, 0.9); g.globalAlpha = 1; });
  const cloth = (x, y, k, a = 1, now = 0) => at(x, y, 0, () => { g.scale(k, k); g.globalAlpha = a; const w = Math.sin(now * 1.6) * 2; g.beginPath(); g.moveTo(-15, -11); g.quadraticCurveTo(0, -17 + w, 15, -11); g.quadraticCurveTo(11 + w, 2, 16, 14); g.quadraticCurveTo(6, 9 - w, 0, 14); g.quadraticCurveTo(-8, 9 + w, -16, 13); g.quadraticCurveTo(-11, 1, -15, -11); g.closePath(); fill('#3c3468'); ink('190,172,230', 1, 1.2); for (let n = -1; n <= 1; n++) { g.beginPath(); g.moveTo(n * 7, -13); g.quadraticCurveTo(n * 7 + 3 + w, 0, n * 8, 11); ink('190,172,230', 0.55, 0.8); } g.globalAlpha = 1; });
  /** 感官追着跑的五样东西：声、色、香、味、触 */
  const FIVE = [[bell, GOLD], [lamp, '255,206,130'], [(x, y, k, a) => flower(x, y + 9 * k, 22 * k, a), '232,150,170'], [mango, '238,170,90'], [cloth, '190,172,230']];
  /** 结果子的树；(x, y) 是树根。返回每个果子的位置 */
  const fruitTree = (x, y, k, now, hang = 1, gone = () => 0) => {
    g.beginPath(); g.moveTo(x - 9 * k, y); g.quadraticCurveTo(x - 3 * k, y - 34 * k, x - 7 * k, y - 66 * k); g.lineTo(x + 6 * k, y - 66 * k); g.quadraticCurveTo(x + 3 * k, y - 30 * k, x + 11 * k, y); g.closePath(); fill('#3a2c34'); ink(GOLD, 0.9, 1.2); for (let n = 0; n < 5; n++) seg(x - 3 * k, y - (8 + n * 11) * k, x + 2 * k, y - (13 + n * 11) * k, GOLD, 0.4, 0.8);
    for (const [u, v, r] of [[-38, -84, 28], [38, -86, 29], [-20, -110, 29], [22, -112, 28], [0, -88, 32]]) { ell(x + u * k, y + v * k, r * k * 1.1, r * k * 0.86); fill('#17352f'); ink('142,200,170', 0.6, 1); for (let n = 0; n < 9; n++) { const t = n * 2.4, d = r * k * (0.25 + (n % 4) * 0.19); g.beginPath(); g.arc(x + u * k + Math.cos(t) * d, y + v * k + Math.sin(t) * d * 0.8, 3.4 * k, 0.4, 2.8); ink('142,200,170', 0.5, 0.7); } }
    const out = [[-54, -72], [-30, -62], [-34, -100], [-6, -72], [-4, -118], [20, -66], [28, -104], [48, -74], [58, -96]].map(([u, v], n) => [x + u * k + Math.sin(now * 0.9 + n) * 0.8, y + v * k]);
    out.forEach(([u, v], n) => { const o = hang * (1 - gone(n)); if (o > 0.02) { seg(u, v - 9 * k, u, v - 4 * k, '142,200,170', o, 1); light(u, v, 4.6 * k, GOLD, o); } }); return out;
  };
  /** 车上：弓在车板上，两边是两军 */
  const cart = (s, now, day = 0.55) => { sky(0.5); dawn(day); G.hills(120, L, R, 0.8); G.ground(132, '#231f2e'); for (const e of [-1, 1]) for (let r = 0; r < 3; r++) for (let n = 0; n < 27; n++) light(200 + e * (120 + n * 17 + r * 8), 142 + r * 11, 2.3, e < 0 ? LAMP : RED, 0.65); G.cockpit(); G.gandiva(232, 246, 0.78, Math.PI / 2 + 0.08, 0, { arrow: 0 }); for (let n = 0; n < 3; n++) G.arrow(262 + n * 14, 220 + n * 7, 0.2 + n * 0.32, 0.9); };
  /** 一个人说给另一个人听：一串点子走过去 */
  const say = (x0, y0, x1, y1, s, c, bow = 24, from = 0.4) => { for (let n = 0; n < 15; n++) { const u = ramp(s, from + n * 0.12, from + 0.9 + n * 0.12), t = (n + 1) / 16; ell(lerp(x0, x1, t), lerp(y0, y1, t) - Math.sin(t * Math.PI) * bow, 1.9, 1.9); fill(`rgba(${c},${0.95 * u})`); } };
  const rings = (x, y, c, now, a = 1, m = 6, d = 13) => { for (let n = 0; n < m; n++) ring(x, y, 18 + n * d + ((now * 6) % d), c, a * (0.8 - (n * 0.72) / m), 1.2); };
  return { ...G, flame, fire, altar, sun, flower, bell, lamp, mango, cloth, FIVE, fruitTree, cart, say, rings };
};

const sets = (K) => {
  const { g } = K, C = cast(K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, steed, bow, blaze, oil, tree, hut, soldier, banner, tusker } = C;
  /** 手拿着机器拍的那一点点晃 */
  const cam = (p, now) => ({ cx: p.cx + Math.sin(now * 0.5) * 0.9, cy: p.cy + Math.sin(now * 0.37) * 0.6, z: p.z });
  const stars = (a, now) => { for (let n = 0; n < 70; n++) oval(-260 + RN[n] * 920, -110 + RN[n + 70] * 240, 0.5 + RN[n + 140] * 0.9, 0.5 + RN[n + 140] * 0.9, `rgba(240,232,255,${a * (0.45 + 0.35 * Math.sin(now * 1.4 + n))})`); };
  const ridge = (y, h, c, f = 0.013, o = 0) => { const p = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 20) p.push([x, y - h * (0.6 + 0.4 * Math.sin(x * f + o) + 0.22 * Math.sin(x * f * 2.7 + o * 2))]); p.push([1900, 900]); poly(p, c); };
  const flat = (y, c) => box(-1600, y, 3600, 1200, c);
  /** 两边的军队：左边是阿周那这一边（蓝），右边是对面（红） */
  function armies(now, wind, souls) {
    for (const [side, c1, c2, flag] of [[-1, '#35507f', '#2a406a', '#7fa6dc'], [1, '#7d3340', '#652836', '#e07a62']]) {
      const X = (u) => 200 + side * (96 + u);
      tusker(X(150), 196, 0.8, side < 0 ? '#4a5674' : '#5f4352', -side); tusker(X(330), 194, 0.74, side < 0 ? '#4a5674' : '#5f4352', -side);
      for (let r = 0; r < 4; r++) for (let n = 0; n < 24; n++) { const i = r * 24 + n; soldier(X(n * 19 + RN[i] * 9 - r * 5), 194 + r * 9 + RN[i + 100] * 2, 0.86 + r * 0.12, r % 2 ? c1 : c2, side < 0 ? '#c69a74' : '#b98768', cl(souls * 2.2 - RN[i + 200] * 1.1)); }
      for (let n = 0; n < 6; n++) banner(X(30 + n * 70), 192, 52 + RN[n + 300] * 18, flag, now, wind);
    }
  }
  /** 战车：车板在 y=214，轮子着地在 y=246 */
  function chariot(now, wind, over) {
    steed(352, 246, 1.02, now, '#e9e1d2', '#cbbfac'); steed(338, 250, 1.08, now + 2);
    limb([[286, 222], [330, 214]], '#8a4b2a', 5);
    limb([[128, 214], [128, 34]], '#d8a045', 4); { const w = 62, y = 38, q = Math.sin(now * 5) * 5 * wind; g.beginPath(); g.moveTo(130, y); g.bezierCurveTo(130 + w * 0.35 * wind + 3, y - 6 + q, 130 + w * 0.7 * wind + 4, y + 10 - q + (1 - wind) * 22, 130 + w * wind + 8, y + 4 + q + (1 - wind) * 44); g.lineTo(130 + w * 0.8 * wind + 8, y + 18 + q * 0.6 + (1 - wind) * 36); g.bezierCurveTo(130 + w * 0.6 * wind + 3, y + 30 - q + (1 - wind) * 16, 130 + w * 0.3 * wind + 2, y + 24 + q, 130, y + 30); g.closePath(); g.fillStyle = '#d9583b'; g.fill(); limb([[130, y + 26], [130 + w * 0.5 * wind + 3, y + 23 - q * 0.4 + (1 - wind) * 14]], '#f4cf7d', 2); }
    poly([[112, 214], [112, 176], [124, 170], [136, 180], [140, 214]], '#8f3b38'); limb([[112, 176], [124, 170], [136, 180]], '#f4cf7d', 3);
    poly([[276, 214], [280, 184], [292, 178], [298, 214]], '#8f3b38'); limb([[280, 184], [292, 178]], '#f4cf7d', 3);
    over();
    poly([[106, 213], [302, 213], [292, 229], [116, 229]], '#a5463c'); limb([[106, 213], [302, 213]], '#f4cf7d', 3.4); for (let n = 0; n < 9; n++) { oval(126 + n * 19.6, 221, 3.2, 3.2, '#f0b451'); }
    for (const x of [154, 250]) { oval(x, 225, 25, 25, '#5a2f28'); oval(x, 225, 20, 20, '#c9843f'); oval(x, 225, 16.4, 16.4, '#6a382e'); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + 0.2; limb([[x, 225], [x + Math.cos(t) * 18, 225 + Math.sin(t) * 18]], '#d8a045', 2.6); } oval(x, 225, 5, 5, '#f4cf7d'); }
  }
  /** 胸口那一团 */
  const knot = (x, y, a, now, cut = 0) => { if (a <= 0.02) return; for (let n = 0; n < 11; n++) { const e = n % 2 ? 1 : -1, d = cut * 34 * e; g.beginPath(); for (let q = 0; q <= 60; q++) { const t = (q / 60) * TAU * 2, r = (7 + RN[n] * 8) * (1 + 0.1 * Math.sin(now * 2 + n + t * 2)); const px = x + d + Math.cos(t + n) * r, py = y + cut * cut * 26 + Math.sin(t * (n % 2 ? 1.5 : 1) + n * 1.7) * r * 0.86; q ? g.lineTo(px, py) : g.moveTo(px, py); } g.strokeStyle = `rgba(${n % 3 ? '92,58,120' : '46,28,66'},${a * (1 - cut)})`; g.lineWidth = 1.7; g.lineJoin = 'round'; g.stroke(); } };

  return {
    field({ s, now, p, B }) {
      const v = cam(p, now), slash = B.at.startsWith('用知识之剑') ? s : 99;
      wash(['#2c2350', '#6b3f73', '#d9785a', '#f7c27a']);
      lens(v, 0.12, () => { glow(300, 138, 190, 0.75, '255,220,150'); oval(300, 138, 25, 25, '#ffe9b4'); if (p.near) { for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + now * 0.06; limb([[300 + Math.cos(t) * 32, 138 + Math.sin(t) * 32], [300 + Math.cos(t) * (42 + 5 * Math.sin(now + n)), 138 + Math.sin(t) * (42 + 5 * Math.sin(now + n))]], `rgba(255,233,180,${p.near * 0.8})`, 2.4); } } for (const [x, y, w] of [[60, 70, 60], [170, 96, 44], [430, 62, 70], [-60, 104, 50]]) { oval(x + Math.sin(now * 0.05 + x) * 12, y, w, 5, 'rgba(255,190,150,.35)'); oval(x + 20 + Math.sin(now * 0.05 + x) * 12, y + 6, w * 0.6, 3.6, 'rgba(255,214,170,.35)'); } });
      lens(v, 0.3, () => { ridge(182, 26, '#8d4c68', 0.011, 1); ridge(188, 14, '#6d3b5c', 0.017, 4); });
      lens(v, 0.62, () => { flat(186, '#a8684f'); flat(200, '#935847'); armies(now, p.wind, p.souls); for (let n = 0; n < 7; n++) oval(-160 + ((n * 131 + now * 14 * p.wind) % 760), 226 + (n % 3) * 7, 70, 8, 'rgba(235,180,130,.13)'); });
      lens(v, 1, () => {
        flat(240, '#74433f'); for (let n = 0; n < 46; n++) limb([[-420 + RN[n] * 1240, 247 + RN[n + 50] * 60], [-420 + RN[n] * 1240 + 9 + RN[n + 20] * 16, 247 + RN[n + 50] * 60]], n % 2 ? '#875049' : '#643937', 2); oval(210, 249, 150, 7, 'rgba(40,18,30,.4)');
        chariot(now, p.wind, () => {
          // 黑天：turn 0 朝前看马，1 转过来
          const turn = B.p.turn === 0 ? 0 : B.at.startsWith('替他驾车') ? p.turn : 1, kf = turn > 0.5 ? -1 : 1;
          box(248, 196, 30, 18, '#6a2f35', 2); limb([[248, 196], [278, 196]], '#f4cf7d', 2);
          limb([[turn > 0.5 ? 258 : 284, turn > 0.5 ? 196 : 186], [306, 190], [368, 176 + Math.sin(now) * 1.4]], '#c2413c', 1.6);
          person('krishna', 264, 214, { k: 0.84, face: kf, sit: 1, seat: 21, lean: 0.06 + 0.1 * p.tell, nod: 0.06, breath: Math.sin(now * 1.5) * 0.5, h1: kf < 0 ? [lerp(17, 36, p.tell), lerp(-33, -52 - Math.sin(now * 1.7) * 2, p.tell)] : [22, -36], h2: [14, -30], rim: p.aura });
          // 弓在两个人中间的车板上
          bow(217, 210, 76);
          const palm = p.palm, bodyLean = p.lean, shx = Math.sin(bodyLean) * 35;
          const hx = [17, -25], one = [lerp(lerp(lerp(hx[0], 29, palm), 10 + shx * 0.6, p.chest), 45, p.touch), lerp(lerp(lerp(hx[1], -31, palm), -37, p.chest), -11, p.touch)];
          person('arjuna', 166, 214, { k: 0.92, face: 1, sit: p.sit, seat: 13, lean: bodyLean, nod: p.nod, breath: Math.sin(now * (1.3 + p.tangle)) * (0.6 + p.tangle * 0.6), h1: one, h2: [lerp(lerp(12, 25, palm), 16, p.touch), lerp(lerp(-21, -27, palm), -21, p.touch)] });
          const hx0 = 166 + (Math.sin(bodyLean) * 22) * 0.92, hy0 = 214 - (13 + Math.cos(bodyLean) * 23) * 0.92;
          if (p.spark > 0.02) { glow(hx0, hy0, 60, p.spark * 0.8); oval(hx0, hy0, 3 * p.spark, 5.4 * p.spark, '#fff0bd'); }
          if (slash < 50) knot(hx0, hy0, 1, now, ramp(s, 1.9, 4)); else knot(hx0, hy0, p.tangle, now);
          if (slash < 50) { const c = ramp(s, 1.2, 2.1), o = 1 - ramp(s, 2.6, 4.2); if (c > 0) { glow(hx0, hy0, 90, o * c * 0.7, '255,248,220'); poly([[hx0 - 86, hy0 + 48], [hx0 - 86 + 176 * c, hy0 + 48 - 100 * c - 3], [hx0 - 86 + 182 * c, hy0 + 48 - 103 * c], [hx0 - 86 + 176 * c, hy0 + 48 - 100 * c + 3]], `rgba(255,250,228,${o})`); } }
        });
        if (p.wind > 0.05) for (let n = 0; n < 12; n++) { const u = (RN[n] + now * (0.05 + RN[n + 9] * 0.05)) % 1; oval(-40 + u * 520, 120 + RN[n + 30] * 120 + Math.sin(now + n) * 6, 1.3, 1.3, `rgba(255,226,170,${0.6 * p.wind * Math.sin(Math.PI * u)})`); }
      });
      if (p.dusk > 0.01) { const q = g.createRadialGradient(200, 140, 60, 200, 140, 330); q.addColorStop(0, `rgba(24,12,44,${0.25 * p.dusk})`); q.addColorStop(1, `rgba(16,8,32,${0.86 * p.dusk})`); g.fillStyle = q; g.fillRect(L - 900, -700, R - L + 1800, 1700); }
    },
    /** 一盏灯一个传一个，传到最后没有人接 */
    relay({ now, p }) {
      const v = cam(p, now), X = p.lamp, WHO = [['sun', 60], ['elder', 235], ['king', 400], ['king2', 560], ['king', 715], ['king2', 870]];
      wash(['#140f2c', '#241a44', '#3a2a58']);
      lens(v, 0.25, () => { stars(0.7, now); }); lens(v, 0.5, () => { for (let n = -6; n < 16; n++) { const x = n * 92; box(x, -90, 24, 330, '#2c2149'); box(x - 6, -4, 36, 9, '#3b2d5c'); box(x - 7, 196, 38, 14, '#3b2d5c'); } });
      lens(v, 1, () => {
        flat(228, '#3b2a45'); for (let n = -5; n < 26; n++) limb([[n * 60, 228], [n * 60 - 24, 330]], '#33243d', 2);
        glow(60, 150, 190, 0.75, '255,196,96'); oval(60, 138, 47, 47, '#f6b04c'); oval(60, 138, 41, 41, '#ffd782'); for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU + now * 0.1; poly([[60 + Math.cos(t - 0.07) * 52, 138 + Math.sin(t - 0.07) * 52], [60 + Math.cos(t) * 68, 138 + Math.sin(t) * 68], [60 + Math.cos(t + 0.07) * 52, 138 + Math.sin(t + 0.07) * 52]], '#ffd782'); }
        const down = ramp(p.out, 0.1, 0.55), dead = ramp(p.out, 0.55, 0.95), ly = lerp(170 + Math.sin(X * 0.04) * 3, 226, down);
        WHO.forEach(([w, x], i) => {
          const d = X - x, near = 1 - cl(Math.abs(d) / 96), past = d > 60, face = d < -4 ? -1 : 1, lit = cl(1 - Math.abs(d) / 260);
          fade(0.55 + 0.45 * Math.max(lit, i === 0 ? 1 : 0), () => person(w, x, 228, { k: 1.06, face, lean: near * 0.12, nod: past ? 0.12 : 0, h1: near > 0.02 ? [lerp(10, cl(Math.abs(d) / 1.06, 14, 39), ramp(near, 0, 0.35)), lerp(-44, -53, ramp(near, 0, 0.35))] : null, breath: Math.sin(now * 1.4 + i) * 0.5 }));
        });
        oil(X, ly, 1.35, now, 1 - dead);
        if (dead > 0) for (let n = 0; n < 9; n++) { const u = (now * 0.16 + n / 9) % 1; oval(X + 9 + Math.sin(u * 7 + n) * (3 + u * 7), ly - 12 - u * 64, 1.6 + u * 4, 1.6 + u * 4, `rgba(200,190,220,${0.24 * dead * (1 - u)})`); }
      });
      if (p.out > 0) { g.fillStyle = `rgba(8,5,20,${0.5 * ramp(p.out, 0.5, 1)})`; g.fillRect(-900, -700, 2400, 1700); }
    },
    /** 两个人一世一世地换样子，黑天那一个身上总有一点蓝光 */
    lives({ s, now }) {
      const v = { cx: lerp(70, 1010, ramp(s, 0.3, 8.4)), cy: 150, z: 1.25 };
      wash(['#17133a', '#3a2c66', '#8a5480']); lens(v, 0.15, () => stars(0.8, now)); lens(v, 0.35, () => { ridge(196, 30, '#3a2c5e', 0.012, 2); });
      lens(v, 1, () => {
        const pal = ['#3f6a4e', '#28557a', '#6a4a52', '#4b6a45', '#74433f']; pal.forEach((c, i) => { const q = g.createLinearGradient(-60 + i * 235, 0, 10 + i * 235, 0); q.addColorStop(0, i ? pal[i - 1] : c); q.addColorStop(1, c); g.fillStyle = q; g.fillRect(-60 + i * 235, 226, 236, 500); }); box(-1200, 226, 1141, 500, pal[0]); box(1115, 226, 900, 500, pal[4]);
        // 放牛
        tree(-14, 230, 1); put(118, 234, 0.8, () => { for (const u of [-18, -11, 13, 20]) limb([[u, -20], [u, -2]], '#cdbba3', 6); oval(0, -31, 28, 14, '#efe3cf'); oval(31, -40, 9, 8, '#efe3cf'); limb([[27, -47], [23, -58]], '#8a6a4a', 2.6); limb([[33, -47], [37, -58]], '#8a6a4a', 2.6); }); person('man', 38, 232, { k: 0.95, h1: [24, -40] }); limb([[62, 232], [60, 168]], '#c9975a', 2.6); person('child', 84, 232, { k: 0.72, face: -1, rim: 0.8 });
        // 划船
        box(172, 222, 176, 500, '#2f6a92'); for (let n = 0; n < 5; n++) limb([[180 + n * 32, 240 + (n % 2) * 9], [204 + n * 32, 240 + (n % 2) * 9]], '#5b94b8', 2); { const b = Math.sin(now * 1.3) * 2; person('farmer', 240, 222 + b, { k: 0.9, sit: 1, seat: 8, h1: [28, -26] }); person('monk', 288, 222 + b, { k: 0.9, face: -1, sit: 1, seat: 8, rim: 0.8 }); limb([[268, 196 + b], [244, 252 + b]], '#c9975a', 3.4); poly([[196, 214 + b], [328, 212 + b], [308, 236 + b], [214, 236 + b]], '#7d4a34'); limb([[196, 214 + b], [328, 212 + b]], '#f0b451', 2.4); }
        // 国王与将军
        box(400, 60, 20, 170, '#4b3452'); box(572, 60, 20, 170, '#4b3452'); box(394, 54, 204, 12, '#5d4263'); person('king2', 460, 228, { k: 1, face: 1, h1: [27, -56] }); person('king', 530, 228, { k: 1, face: -1, rim: 0.8, h1: [27, -56] });
        // 母亲和孩子
        hut(690, 230, 1.15, 1); person('woman', 752, 230, { k: 0.96, h1: [22, -38], lean: 0.15, rim: 0.8 }); person('child', 790, 230, { k: 0.62, face: -1, h1: [18, -58] });
        // 这一世
        banner(912, 230, 150, '#d9583b', now); person('arjuna', 975, 230, { k: 1.05, h1: [26, -50] }); person('krishna', 1046, 230, { k: 1.05, face: -1, h1: [26, -50], rim: 0.9 });
      });
    },
    /** 他自己来：光从没有边的天上下来，落地成一个人 */
    descend({ s, now }) {
      const t = ramp(s, 0.4, 4.6), form = ramp(s, 4.2, 6.6), v = { cx: 200, cy: lerp(-60, 142, t), z: lerp(1, 1.35, form) }, y = lerp(-70, 172, t);
      wash(['#0b0a24', '#1a1c4c', '#3c3a78']); lens(v, 0.2, () => stars(1, now)); lens(v, 0.4, () => ridge(214, 40, '#23224f', 0.012, 1));
      lens(v, 1, () => {
        poly([[-900, 700], [-160, 262], [60, 236], [200, 222], [350, 238], [560, 266], [1300, 700]], '#2f3a5c'); glow(200, y, 150, 0.8, '120,180,255'); limb([[200, y - 230], [200, y]], 'rgba(170,210,255,.28)', 9); limb([[200, y - 150], [200, y]], 'rgba(220,238,255,.5)', 3);
        for (let n = 0; n < 26; n++) { const u = (RN[n] + now * 0.09) % 1, r = 20 + RN[n + 30] * 70; oval(200 + Math.cos(n + now * 0.3) * r * (1 - form * 0.4), y - 60 + Math.sin(n * 2 + now * 0.3) * r - u * 20, 1.5, 1.5, `rgba(214,232,255,${0.8 * Math.sin(Math.PI * u)})`); }
        oval(200, y, 17 * (1 - form * 0.96), 17 * (1 - form * 0.96), '#eaf4ff'); person('krishna', 200, 224, { k: 1.05, a: form, face: -1, h1: [20, -58], rim: 1 });
      });
    },
    /** 村子的夜里：两个拿棍子的人堵着一家人；他来了，他们往后退，灯一盏盏亮 */
    village({ now, p }) {
      const v = cam(p, now), c = p.come;
      wash([`rgb(${lerp(30, 34, c)},${lerp(14, 26, c)},${lerp(30, 72, c)})`, `rgb(${lerp(84, 58, c)},${lerp(34, 58, c)},${lerp(44, 116, c)})`, `rgb(${lerp(150, 150, c)},${lerp(66, 110, c)},${lerp(54, 130, c)})`]); lens(v, 0.2, () => stars(0.3 + 0.6 * c, now)); lens(v, 0.45, () => ridge(204, 30, '#33203a', 0.013, 3));
      lens(v, 1, () => {
        flat(226, '#3d2b37'); hut(18, 228, 1.3, ramp(c, 0.5, 0.8)); hut(382, 228, 1.4, ramp(c, 0.7, 1)); tree(446, 230, 1.1, '#37503f', '#2b4034');
        if (c < 0.98) blaze(384, 150, 40, 34, now, (1 - c) * 0.95);
        person('woman2', 92, 230, { k: 0.94, face: 1, lean: lerp(-0.2, 0, c), nod: lerp(0.3, 0, c), h1: [lerp(20, 9, c), lerp(-66, -44, c)] }); person('child', 72, 230, { k: 0.6, face: 1, lean: -0.1, h1: [16, -56] });
        const back = c * 74, st = c > 0.02 && c < 0.98 ? now * 7 : null;
        for (const [x, d] of [[186, 0], [236, 1]]) { const hx = lerp(26, 14, c), hy = lerp(-90 + Math.sin(now * 2.4 + d) * 4, -40, c); person('thug', x + back, 231, { k: 1.06, face: -1, lean: lerp(0.18, -0.22, c), h1: [hx, hy], step: st }); limb([[x + back - hx * 1.06, 231 + hy * 1.06], [x + back - (hx + lerp(16, 12, c)) * 1.06, 231 + (hy - lerp(30, -26, c)) * 1.06]], '#a0703f', 5); }
        person('krishna', 148, 230, { k: 1.12, a: ramp(c, 0.15, 0.6), h1: [34, -62], h2: [-22, -46], rim: 1.2 });
      });
    },
    /** 走着不同的路的人；镜头拉开，路都通到同一处光 */
    roads({ s, now, p }) {
      const v = cam(p, now); wash(['#1c1a48', '#5a3c78', '#d07c70', '#f6c58a']); lens(v, 0.15, () => stars(0.35, now)); lens(v, 0.35, () => ridge(168, 24, '#6a4478', 0.012, 5));
      lens(v, 1, () => {
        poly([[-1500, 900], [-700, 262], [-240, 214], [20, 170], [130, 108], [200, 88], [270, 108], [380, 170], [640, 214], [1100, 262], [1900, 900]], '#3f5a5a');
        glow(200, 80, 170, 0.95, '150,205,255'); glow(200, 80, 60, 0.9, '240,248,255');
        const R4 = [[[-120, 262], [10, 236], [60, 176], [150, 138], [196, 92]], [[96, 300], [150, 246], [108, 200], [186, 150], [199, 92]], [[330, 300], [262, 250], [300, 196], [226, 152], [202, 92]], [[540, 262], [410, 232], [340, 178], [252, 138], [204, 92]]];
        const on = (r, u) => { const t = cl(u) * (r.length - 1), i = Math.min(r.length - 2, Math.floor(t)), k = t - i, q = (a) => { const P = (j) => r[Math.max(0, Math.min(r.length - 1, j))][a]; const [a0, a1, a2, a3] = [P(i - 1), P(i), P(i + 1), P(i + 2)]; return 0.5 * (2 * a1 + (a2 - a0) * k + (2 * a0 - 5 * a1 + 4 * a2 - a3) * k * k + (3 * a1 - a0 - 3 * a2 + a3) * k * k * k); }; return [q(0), q(1)]; };
        for (const r of R4) for (let n = 0; n < 40; n++) limb([on(r, n / 40), on(r, (n + 1) / 40)], '#e9c78f', lerp(17, 2.5, n / 39));
        R4.forEach((r, i) => { for (let n = 0; n < 5; n++) { const u = (n / 5 + 0.04 * i + now * 0.012) % 1, [x, y] = on(r, u), [x2] = on(r, u + 0.02), k = lerp(0.62, 0.12, u), who = ['farmer', 'woman', 'smith', 'monk', 'woman2', 'man'][(i * 2 + n) % 6]; person(who, x, y + 3, { k, face: x2 >= x ? 1 : -1, step: now * 4 + n * 2 + i, h1: [20, -52] }); if (k > 0.25) { const q = x2 >= x ? 1 : -1; if ((i + n) % 3 === 0) limb([[x + 20 * k * q, y - 88 * k], [x + 20 * k * q, y]], '#8a5a34', 3 * k); else if ((i + n) % 3 === 1) oil(x + 21 * k * q, y - 50 * k, 0.9 * k, now); } } });
      });
    },
    /** 雨落在莲叶上，滚下去，叶子是干的 */
    leaf({ s, now }) {
      wash(['#12303c', '#1d5560', '#2c7a78']); const v = { cx: 200, cy: 140, z: lerp(1.35, 1, ramp(s, 0, 5)) };
      lens(v, 0.5, () => { for (const [x, y, r] of [[-60, 130, 60], [430, 120, 74], [60, 90, 40], [330, 78, 36], [560, 170, 70], [-190, 200, 80]]) { oval(x, y, r, r * 0.34, '#1f6457'); oval(x, y - 2, r * 0.93, r * 0.3, '#2b7a63'); } });
      lens(v, 1, () => {
        for (let n = 0; n < 5; n++) { const u = (now * 0.2 + n / 5) % 1; g.beginPath(); g.ellipse(200, 214, 130 + u * 150, 30 + u * 38, 0, 0, TAU); g.strokeStyle = `rgba(170,230,220,${0.3 * (1 - u)})`; g.lineWidth = 1.6; g.stroke(); }
        limb([[300, 220], [320, 90 + Math.sin(now) * 2]], '#3f8a5e', 5); for (const [a, c] of [[-0.9, '#e79ab0'], [0.9, '#e79ab0'], [-0.45, '#f2b7c6'], [0.45, '#f2b7c6'], [0, '#fbd5de']]) put(320, 92 + Math.sin(now) * 2, 1, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-16, -26, 0, -52); g.quadraticCurveTo(16, -26, 0, 0); g.fillStyle = c; g.fill(); }, a);
        oval(200, 206, 140, 42, '#1f6b4d'); oval(200, 200, 138, 39, '#3f9a68'); for (let n = 0; n < 15; n++) { const t = (n / 15) * TAU; limb([[200, 198], [200 + Math.cos(t) * 124, 198 + Math.sin(t) * 34]], '#59b07c', 1.6); }
        for (let n = 0; n < 9; n++) { const u = (now * 0.24 + RN[n + 5]) % 1, t = RN[n + 60] * TAU, r0 = 0.2 + RN[n + 70] * 0.3, r = lerp(r0, 1.03, ramp(u, 0.25, 0.8)), x = 200 + Math.cos(t) * 134 * r, y = 196 + Math.sin(t) * 37 * r + (u > 0.8 ? (u - 0.8) * 120 : 0), a = u > 0.9 ? (1 - u) * 10 : 1; if (u < 0.2) { limb([[200 + Math.cos(t) * 134 * r0, y - (0.2 - u) * 900], [200 + Math.cos(t) * 134 * r0, y - (0.2 - u) * 900 - 12]], 'rgba(210,244,250,.8)', 2); continue; } fade(a, () => { oval(x, y, 7, 5.4, '#c9f1f5'); oval(x - 2, y - 1.8, 2.2, 1.5, '#ffffff'); }); }
        for (let n = 0; n < 34; n++) { const y = ((RN[n] * 380 + now * 300) % 380) - 110; limb([[-120 + RN[n + 40] * 640, y], [-122 + RN[n + 40] * 640, y + 13]], 'rgba(200,236,244,.3)', 1.3); }
      });
    },
    /** 左边树下的人不动，心里乱转；右边的人一直浇水，心里是静的 */
    two({ now, p }) {
      const v = cam(p, now); wash(['#3b5f8f', '#86a7b8', '#f0d3a0']); lens(v, 0.35, () => { ridge(190, 26, '#6f9aa0', 0.012, 2); }); lens(v, 0.6, () => ridge(204, 14, '#5c8a72', 0.02, 1));
      lens(v, 1, () => {
        flat(222, '#6f8f56'); poly([[248, 232], [560, 232], [660, 420], [220, 420]], '#7b5238'); for (let n = 0; n < 6; n++) { limb([[262 + n * 50, 234], [240 + n * 70, 400]], '#65412c', 5); } 
        tree(80, 232, 1.65, '#3f7d57', '#326848');
        for (let r = 0; r < 2; r++) for (let n = 0; n < 9; n++) { const x = 258 + n * 32 + r * 14, y = 240 + r * 22, h = 13 + 3 * Math.sin(n + r); limb([[x, y], [x + Math.sin(now + n) * 1.4, y - h]], '#4f9a4f', 2.6); limb([[x, y - h * 0.5], [x + 6, y - h * 0.9]], '#6cb65f', 2.6); limb([[x, y - h * 0.4], [x - 6, y - h * 0.8]], '#6cb65f', 2.6); }
        fade(1 - p.same, () => person('man', 112, 232, { sit: 1, seat: 11, legs: 'cross', k: 0.98 })); fade(p.same, () => person('arjuna', 112, 232, { sit: 1, seat: 11, legs: 'cross', nod: 0.25, k: 0.98 }));
        // 他头上的一团心事：输赢、别人的眼光，越转越快
        fade(p.mind, () => { oval(131, 164, 3, 3, '#fbf5ea'); oval(139, 154, 5, 5, '#fbf5ea'); for (const [x, y, a, b] of [[164, 120, 48, 32], [138, 126, 27, 21], [192, 128, 27, 20], [172, 100, 30, 20]]) oval(x, y, a, b, '#fbf5ea');
          for (let n = 0; n < 5; n++) { g.beginPath(); for (let q = 0; q <= 40; q++) { const t = (q / 40) * TAU * 1.5 + now * (1.3 + n * 0.3) + n * 1.3, r = 10 + n * 4.4; const x = 165 + Math.cos(t) * r * 1.25, y = 119 + Math.sin(t * (n % 2 ? 1 : -1)) * r * 0.72; q ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = `rgba(110,74,134,${0.32 + n * 0.08})`; g.lineWidth = 1.7; g.stroke(); }
          for (let n = 0; n < 3; n++) { const t = now * 1.5 + (n * TAU) / 3, x = 165 + Math.cos(t) * 31, y = 119 + Math.sin(t) * 18; if (n === 0) { poly([[x - 8, y + 5], [x - 8, y - 4], [x - 4, y], [x, y - 7], [x + 4, y], [x + 8, y - 4], [x + 8, y + 5]], '#e0a040'); } else if (n === 1) { limb([[x - 7, y + 6], [x + 7, y - 7]], '#8f3b38', 3); limb([[x + 7, y + 6], [x - 7, y - 7]], '#8f3b38', 3); } else { for (const d of [-7, 0, 7]) { oval(x + d, y - 3, 3, 3.4, '#5b4a86'); box(x + d - 3.4, y, 6.8, 6, '#5b4a86', 2); } } } });
        const w = Math.sin(now * 1.1) * 0.5 + 0.5, fx = 350; person('farmer', fx, 236, { lean: 0.22 + w * 0.12, nod: 0.16, h1: [30, -36 - w * 6], h2: [22, -34 - w * 6] }); { const px = fx + 33, py = 200 - w * 6; put(px, py, 1, () => { poly([[-13, -12], [10, -12], [14, 0], [6, 12], [-9, 12], [-16, 0]], '#c2713f'); limb([[-13, -12], [10, -12]], '#f0b451', 2.4); poly([[11, -6], [23, -13], [23, -8], [13, 1]], '#c2713f'); }, 0.42 + w * 0.2); for (let n = 0; n < 9; n++) { const u = (now * 0.9 + n / 9) % 1; oval(px + 24 + u * 12, py + 1 + u * u * 44, 1.8, 2.7, 'rgba(190,230,245,.95)'); } }
        glow(fx + 6, 180, 44, 0.55, '255,240,190');
      });
    },
    /** 一排火：祭司倒酥油；管住耳朵的人；送钱财的、读经的；只有呼吸的人 */
    fires({ s, now, p, B }) {
      const v = cam(p, now); wash(['#120f2e', '#2b1f4e', '#5a3354']); lens(v, 0.2, () => stars(0.8, now)); lens(v, 0.45, () => ridge(206, 30, '#2a1d42', 0.012, 2));
      lens(v, 1, () => {
        flat(230, '#3c2938'); const burst = p.pour > 0.5 && p.z > 1 ? 0.5 + 0.5 * Math.sin(now * 1.8) : 0.4;
        const altar = (x, h) => { for (let n = 0; n < 3; n++) box(x - 22 - n * 6, 206 + n * 9, 44 + n * 12, 9, ['#a55a42', '#8a4838', '#6f3a30'][n]); blaze(x, 206, 36, h, now); };
        altar(110, 40 + burst * 30); person('priest', 34, 232, { sit: 1, seat: 12, k: 1.05, lean: 0.2, h1: [38, -46 - burst * 5], h2: [28, -36] }); limb([[56, 190], [102, 176 + burst * 5]], '#c9975a', 4); oval(104, 177 + burst * 5, 7, 4, '#e0b060'); if (burst > 0.4) limb([[106, 180 + burst * 5], [108, 196]], '#ffe08a', 2.6);
        // 外面热闹，他捂住耳朵
        blaze(300, 232, 24, 26, now); person('monk', 262, 232, { sit: 1, seat: 11, legs: 'cross', nod: 0.12, h1: [8, -64], h2: [-3, -64] }); for (const [x, d] of [[196, 1], [364, -1]]) { put(x, 214, 1, () => { box(-13, -17, 26, 34, '#b8433a', 5); oval(0, -17, 13, 4.4, '#f3e2c0'); oval(0, 17, 13, 4.4, '#8f3b38'); }); for (let n = 0; n < 3; n++) { const u = (now * 0.7 + n / 3) % 1; g.beginPath(); g.arc(x + d * 14, 206, 8 + u * 30, d > 0 ? -0.7 : Math.PI - 0.7, d > 0 ? 0.7 : Math.PI + 0.7); g.strokeStyle = `rgba(255,214,140,${0.7 * (1 - u)})`; g.lineWidth = 2; g.stroke(); } }
        // 送出去；读经
        person('king', 470, 232, { h1: [34, -46], lean: 0.1 }); person('woman2', 548, 232, { k: 0.92, face: -1, h1: [30, -46], h2: [24, -42], nod: 0.12 }); for (let n = 0; n < 5; n++) { const u = (now * 0.5 + n / 5) % 1; oval(506 + u * 14, 184 - Math.sin(Math.PI * u) * 9 + u * 6, 3.2, 3.2, '#ffd36a'); } blaze(508, 232, 24, 26, now + 1);
        person('priest', 640, 232, { sit: 1, seat: 11, legs: 'cross', nod: 0.4, h1: [24, -33], h2: [18, -33] }); { const f = (now * 0.35) % 1; for (let n = 0; n < 5; n++) box(648, 200 - n * 2.4 - (n === 4 ? Math.sin(Math.PI * f) * 9 : 0), 38, 2, n % 2 ? '#e8d3a0' : '#f3e6c0', 1); } blaze(700, 232, 24, 26, now + 2);
        // 呼吸
        const b = Math.sin(now * 1.1); person('man', 800, 232, { sit: 1, seat: 11, legs: 'cross', breath: b * 1.8 }); for (let n = 0; n < 4; n++) { const u = b > 0 ? 1 - ((now * 0.5 + n / 4) % 1) : (now * 0.5 + n / 4) % 1; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(803 + d * 10, 172); g.quadraticCurveTo(803 + d * (22 + u * 22), 164 - u * 16, 803 + d * (26 + u * 46), 178 + u * 6); g.strokeStyle = `rgba(190,226,255,${0.5 * Math.sin(Math.PI * u)})`; g.lineWidth = 2; g.stroke(); } } blaze(852, 232, 24, 26, now + 3);
      });
    },
    /** 向懂的人请教：王子跪下来，把头低下去 */
    sage({ now, p }) {
      const v = cam(p, now), b = p.bow; wash(['#2a3a5e', '#7a6a80', '#e8b182']); lens(v, 0.35, () => ridge(200, 30, '#5a5578', 0.012, 4));
      lens(v, 1, () => {
        flat(226, '#54624a'); tree(292, 230, 1.75, '#4a7a55', '#3b6547'); box(236, 220, 74, 10, '#8a5f45', 3); limb([[236, 220], [310, 220]], '#d8b777', 2); glow(270, 178, 90, 0.5, '255,240,200');
        person('elder', 272, 220, { face: -1, sit: 1, seat: 11, legs: 'cross', nod: 0.1 * b, h1: [lerp(16, 30, b), lerp(-24, -46, b)] });
        person('arjuna', lerp(90, 158, ramp(b, 0, 0.5)), 234, { sit: ramp(b, 0.4, 0.75), seat: 15, lean: lerp(0, 1.02, ramp(b, 0.6, 1)), nod: 0.35 * ramp(b, 0.6, 1), step: b > 0.02 && b < 0.5 ? now * 6 : null, h1: b > 0.6 ? [42, -22] : null, h2: b > 0.6 ? [38, -20] : null });
        for (let n = 0; n < 7; n++) { const u = (now * 0.08 + RN[n]) % 1; put(190 + RN[n + 8] * 190 + Math.sin(now + n) * 9, 80 + u * 146, 1, () => oval(0, 0, 4, 1.9, '#d9b45a'), now + n); }
      });
    },
    boat({ s, now, p }) {
      const v = { cx: 200 + (p.x - 200) * 0.35, cy: 150, z: 1.12 }, x = p.x, w = (u, k) => 200 + k * 15 + Math.sin(u * 0.03 + now * 1.2 + k * 1.4) * (8 - k) + Math.sin(u * 0.071 - now * 0.9 + k) * 3;
      wash(['#0c1030', '#20285a', '#6a4c78', '#e09a72'], -140, 190); lens(v, 0.15, () => { stars(0.8, now); glow(400, 178, 170, 0.8, '255,206,140'); }); lens(v, 0.5, () => poly([[330, 200], [390, 170], [470, 160], [900, 176], [900, 240], [330, 240]], '#3b3358'));
      const sea = (k, c) => { const q = [[-500, 700]]; for (let u = -500; u <= 900; u += 12) q.push([u, w(u, k)]); q.push([900, 700]); poly(q, c); };
      lens(v, 1, () => { sea(0, '#273b70'); sea(1, '#213463'); const y = w(x, 1.4), r = (w(x + 40, 1.4) - w(x - 40, 1.4)) / 90, o = Math.sin(now * 2.1); put(x, y, 1.1, () => { person('arjuna', -4, 2, { sit: 1, seat: 9, k: 0.86, lean: 0.12 + o * 0.16, h1: [31 + o * 5, -29], h2: [26 + o * 5, -27] }); poly([[-62, -13], [62, -15], [44, 13], [-42, 13]], '#8a4f35'); limb([[-62, -13], [62, -15]], '#f4cf7d', 3); limb([[-52, 0], [52, -1]], '#6f3c2a', 2); limb([[18 + o * 5, -24], [44 - o * 20, 22]], '#d8a86a', 3.4); limb([[52, -15], [52, -52]], '#d8a045', 2.4); oil(49, -51, 1, now); }, r); sea(2.2, '#1b2b56'); sea(3.6, '#152248'); });
    },
    wood({ s, now }) {
      const b = ramp(s, 0.8, 6.6), v = { cx: 200, cy: 158, z: lerp(1.35, 1.1, ramp(s, 0, 6)) }; wash(['#0f0a1e', '#2a1530', '#5a2a30']);
      lens(v, 1, () => { flat(228, '#33202a'); const h = 1 - ramp(b, 0.35, 0.95); for (let r = 0; r < 4; r++) for (let n = 0; n < 5 - r; n++) { const x = 200 + (n - (4 - r) / 2) * 30, y = 222 - r * 17 * Math.max(h, 0.12); fade(cl(h * 1.6 - r * 0.1 + 0.1), () => { box(x - 15, y - 9, 30, 17, b > 0.3 ? '#4a2622' : '#8a5636', 8); oval(x + 11, y - 0.5, 6, 7.6, b > 0.3 ? '#7a3a26' : '#d8a46c'); oval(x + 11, y - 0.5, 3, 4, b > 0.3 ? '#4a2622' : '#a86f42'); }); }
        poly([[118, 230], [150, 222 - b * 5], [200, 219 - b * 8], [252, 222 - b * 5], [284, 230]], `rgba(150,138,150,${ramp(b, 0.5, 1)})`); blaze(200, 226, 150 * (0.4 + 0.6 * Math.sin(Math.PI * cl(b * 0.94 + 0.06))), 132 * Math.sin(Math.PI * cl(b * 0.9 + 0.05)), now);
        for (let n = 0; n < 34; n++) { const u = (now * (0.16 + RN[n] * 0.16) + RN[n + 40]) % 1; oval(200 + (RN[n + 80] - 0.5) * 170 + Math.sin(now * 2 + n) * 9, 214 - u * 230, 1.7, 1.7, `rgba(255,${Math.round(150 + RN[n] * 90)},90,${(1 - u) * Math.sin(Math.PI * cl(b + 0.1))})`); } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
