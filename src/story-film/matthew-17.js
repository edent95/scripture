// 《马太福音》第 17 章故事版的画面：高山上的光、下山路上的话、治不好的孩子、鱼口里的一块银币。
// 光的说法照第 16 章：耶稣 金，彼得与约翰 橙（约翰照马可第 9 章），雅各 稍大的蓝白，众人 蓝白，文士 淡紫，鬼只画成红黑的影。
// 这一章里：摩西 白金带两块石板，以利亚 白金带一团火（照路加、马可第 9 章）；那位父亲 青，他的儿子 一盏弱的暖白光；施洗约翰 橙；收殿税的人 浅陶土色；地上的王 紫加窄金额带，王的儿子 小一点的紫。
// 山上变像只画成太阳一样的光，不画人；上帝只是云里来的光和话。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { CHILD, FOE, HOLY, KING, LEAF, PETER, PHAR, RND, STONE, WOOD, b, matt } from './matthew-16.js';

const TEAL = '150,206,196', JOHN = '244,156,88', TAX = '222,176,146';

export const BEATS = [
  b('领他们单独上了一座高山', 'climb', 8), b('像太阳一样发光', 'shine', 7.5), b('摩西和以利亚在他们眼前出现', 'two', 7.5), b('搭三座棚子', 'booths', 7.5), b('有一朵明亮的云罩住他们', 'cloud', 7), b('又有声音从云里出来', 'voice', 7.5), b('脸朝下趴在地上', 'fall', 6.5), b('摸摸他们', 'touch', 7), b('只有耶稣一个人', 'alone', 6.5),
  b('下山的时候', 'down', 7.5), b('说以利亚必须先来', 'first', 7), b('把一切恢复过来', 'restore', 7.5), b('以利亚已经来过了', 'came', 8), b('说的是施洗的约翰', 'john', 7.5),
  b('可怜我的儿子吧', 'beg', 6.5), b('常常跌进火里', 'fire', 8), b('他们却不能治好他', 'unable', 7), b('又不信又乖僻的世代', 'bring', 7), b('耶稣斥责那鬼', 'heal', 8), b('没能把它赶出去', 'ask', 6), b('因为你们的信心太小', 'small', 6.5), b('一粒芥菜种子', 'seed', 9),
  b('被交到人的手里', 'handed', 8.5), b('非常难过', 'grief', 6.5),
  b('收殿税的人来到彼得那里', 'tax', 7.5), b('地上的君王向谁收', 'kings', 7), b('儿子就不用交了', 'free', 7.5), b('抛下鱼钩', 'hook', 7.5), b('掰开它的嘴', 'coin', 8), b('当作我和你的税', 'pay', 7.5),
];
const START = Object.fromEntries(BEATS.map((x) => [x.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, seg, sky } = K;
  const { booth, box, curve, day, fade, far, flame, folkAt, ground, haze, him, house, jar, jesus, king, lamp, land, look, mass, one, pr, prints, quad, rays, road, room, say, scroll, shade, shape, slabs, stone, sun, throne, tufts, village, wavesAt } = matt(K);
  const three = [[-32, 8, LAMP], [0, 0, PETER], [32, 7, JOHN]], trio = (x, y, k = 1, r = 5.4, a = 1) => three.forEach(([u, v, c]) => one(x + u * k, y + v * k, c, r, a));
  const child = (x, y, r = 4.6, a = 0.6) => one(x, y, CHILD, r, a), dad = (x, y, r = 6.6, a = 1) => one(x, y, TEAL, r, a);
  /** 山顶：近处一块平石，四面是低下去的山 */
  const top = () => { hills(214, L, R, 0.7); hills(236, L, R, 0.9); mass([[L, 288], [-200, 262], [-30, 236], [40, 206], [78, 182], [104, 160], [150, 154], [258, 155], [300, 162], [326, 186], [366, 208], [440, 238], [600, 262], [R, 284], [R, 700], [L, 700]], '#232a48', GOLD, 80); };
  const white = (x, y, now, k) => { haze(x, y, 330 * k + 1, 240 * k + 1, 1.3 * k, '250,246,230'); haze(x, y, 90, 70, 1); rays(x, y, 19, 34 + 34 * k, '255,240,190', k, 26, 1.9); light(x, y, lerp(8.4, 14, k), k > 0.5 ? '255,246,214' : GOLD, 1); };
  const moses = (x, y, a = 1) => { haze(x, y, 54, 44, a, HOLY); light(x, y, 8, HOLY, a); fade(a, () => slabs(x - 27, y + 2, 1.1)); };
  const elijah = (x, y, now, a = 1) => { haze(x, y, 54, 44, a, HOLY); light(x, y, 8, HOLY, a); flame(x + 26, y + 15, 32, now, a); };
  /** 抓着孩子的黑影：一团打转的黑红的烟，没有定形 */
  const grip = (x, y, now, a = 1, k = 1) => { if (a <= 0.01 || k <= 0.02) return; const u = x + 8 * k, v = y - 18 * k, w = 32 * k, h = 27 * k; haze(u, v, w * 2.1, h * 2.1, 1.5 * a, '150,34,40'); for (let n = 0; n < 5; n++) { const q = n * 1.26 + now * 0.25; haze(u + Math.cos(q) * w * 0.55, v + Math.sin(q) * h * 0.45, w, h * 0.85, 1.5 * a, '10,4,10'); } for (let n = 0; n < 3; n++) { const q = (now * 0.13 + n / 3) % 1; haze(u + Math.sin(q * 5 + n * 2.3) * w * 0.5, v - h * (0.3 + q * 1.3), w * (0.6 - q * 0.2), h * 0.42, 1.5 * a * Math.sin(Math.PI * q), '22,7,13'); } haze(u, v, w * 0.85, h * 0.75, 1.8 * a, '8,3,8'); };
  /** 银币：灰白，边上一圈 */
  const silver = (x, y, r, sq = 0.45, a = 1) => fade(a, () => { ell(x, y + r * 0.2, r, r * sq); fill('#59668a'); ell(x, y, r, r * sq); fill('#b6c2de'); ink('244,248,255', 1, Math.max(1, r * 0.1)); if (r > 6) { ell(x, y, r * 0.72, r * 0.72 * sq); ink('92,108,146', 0.9, 1); for (let n = 0; n < 3; n++) seg(x - r * 0.3 + n * r * 0.3, y + r * 0.34 * sq, x - r * 0.2 + n * r * 0.3, y - r * 0.4 * sq, '92,108,146', 0.9, r * 0.08); } });
  /** 加利利湖里常见的一种扁鱼：高背、一排背鳍；open 嘴张多开。头朝左，嘴尖在 (x, y) */
  const tila = (x, y, k, now, open = 0, tilt = 0) => at(x, y, tilt, () => {
    g.scale(k, k); const w = Math.sin(now * 3) * 3, o = open * 9, E = '214,226,248'; shape([[92, -2], [116, -20 + w, 126, -22 + w], [119, w, 126, 22 + w], [114, 18 + w, 92, 4]]); g.closePath(); fill('#3b4c74'); ink(E, 1, 1.5); for (const q of [-10, -3, 4, 11]) seg(98, q * 0.4, 118, q * 1.3 + w, E, 0.5, 0.8);
    shape([[24, -24], [30, -42, 42, -44], [66, -44, 86, -18]]); g.closePath(); fill('#3b4c74'); ink(E, 1, 1.4); for (let n = 0; n < 9; n++) seg(30 + n * 6, -25 + n * 0.4, 32 + n * 6.2, -40 + Math.max(0, n - 4) * 3.6, E, 0.6, 0.9); shape([[54, 28], [58, 42, 74, 40], [80, 26, 76, 20]]); g.closePath(); fill('#3b4c74'); ink(E, 1, 1.3);
    shape([[16, 0], [0, -4 - o], [10, -18 - o * 0.4, 28, -27], [56, -36, 94, -4], [94, 5], [58, 38, 28, 26], [12, 18 + o * 0.5, 2, 5 + o]]); g.closePath(); fill('#566c9c'); ink(E, 1, 1.8); if (open > 0.05) { shape([[17, 0], [0, -4 - o], [-3, 0, 2, 5 + o]]); g.closePath(); fill('#141024'); ink('240,180,170', 1, 1.2); }
    g.beginPath(); g.moveTo(33, -22); g.quadraticCurveTo(42, 0, 32, 22); ink(E, 0.9, 1.3); for (let m = 0; m < 5; m++) for (let n = -2; n < 3; n++) { g.beginPath(); g.arc(46 + m * 9 + (n & 1) * 4, n * 8 * (1 - m * 0.12), 4, -1.3, 1.3); ink(E, 0.5, 0.8); } ell(23, -9, 2.6, 2.6); fill('#10162a'); ink(E, 1, 1);
  });
  /** 湖边的镇：迦百农 */
  const lakeside = (k, now) => { day(k); hills(108, L, R, 0.8); g.fillStyle = '#1d3f70'; g.fillRect(L, 108, R - L, 60); wavesAt(114, 164, now, LAMP, 0.36); shape([[L, 172], [60, 162, 200, 172], [330, 180, R, 166], [R, 700], [L, 700]]); g.closePath(); fill('#232a46'); ink(STONE, 0.9, 1.4); tufts(190, 90, now, 34); };
  /** 收钱的陶罐，罐口 y−40k */
  const chest = (x, y, k = 1) => jar(x, y, 40 * k, 1);

  return {
    climb({ s, now }) {
      day(0.4); hills(214, L, R, 0.9); ground(222, '#1b2543'); village(30, 236, 0.5, 0.7, now); folkAt(66, 250, 46, 10, 10, { r: 3.6 }); mass([[40, 260], [110, 226], [160, 176], [206, 122], [246, 74], [286, 52], [318, 70], [360, 116], [420, 170], [520, 224], [600, 260], [600, 700], [40, 700]], '#232a48', GOLD, 80); // 一座高山，四点光沿着弯弯的山路上去，人群留在山脚
      const P = (t) => { const Q = [[92, 252], [210, 226], [300, 204], [206, 176], [292, 144], [232, 112], [284, 66]], e = cl(t) * 5.999, i = Math.floor(e), q = e - i; return [lerp(Q[i][0], Q[i + 1][0], q), lerp(Q[i][1], Q[i + 1][1], q) - Math.sin(q * Math.PI) * 4]; }; for (let i = 0; i < 6; i++) { const pts = []; for (let q = 0; q <= 1.01; q += 0.1) pts.push(P((i + Math.min(q, 0.999)) / 6)); path(pts); ink('206,186,150', 0.45, 4.5 - i * 0.5); }
      const t = lerp(0.12, 0.97, ramp(s, 0, 7.4)); prints(P, t, GOLD, 0.7, 0.018); [[0.12, JOHN], [0.085, LAMP], [0.05, PETER]].forEach(([d, c]) => { const [x, y] = P(Math.max(0, t - d)); one(x, y - 5, c, lerp(4.8, 3.8, t)); }); const [x, y] = P(t); jesus(x, y - 5, now, lerp(7, 5.6, t));
    },
    shine({ s, now }) { sky(1); top(); white(200, 106, now, ramp(s, 0.4, 5.6)); trio(200, 204, 1.2, 6); }, // 像太阳升到了山顶上
    two({ s, now }) {
      sky(1); top(); white(200, 106, now, 0.78); const k = ramp(s, 0.6, 4.4), l = lerp(-10, 106, k), r = lerp(410, 294, k), y = lerp(20, 112, k); moses(l, y, k); elijah(r, y, now, k); const v = ramp(s, 4.2, 5.4); say(l, y, 0, now, HOLY, v, 56, 13, 0.24); say(r, y, Math.PI, now + 1, HOLY, v, 56, 13, 0.24); trio(200, 206, 1.2, 6);
    },
    booths({ s, now }) {
      sky(1); top(); white(200, 92, now, 0.6); moses(108, 96); elijah(292, 96, now); [112, 200, 288].forEach((x, n) => booth(x, 176 + (n === 1 ? 6 : 0), 0.95, 0.72 * ramp(s, 1 + n * 1.5, 2.6 + n * 1.5))); const q = cl(s / 6.4), px = lerp(110, 290, q); one(168, 228, LAMP, 5.6); one(236, 230, JOHN, 5.6); one(px, 206 - Math.abs(Math.sin(s * 4)) * 5 * (q < 1 ? 1 : 0), PETER, 7); say(px, 200, -1.57, now, PETER, 1, 40, 11, 0.6); // 三座棚子只是他说出来的，画成半透明
    },
    cloud({ s, now }) {
      sky(1); top(); const k = ramp(s, 0, 5); white(200, 106, now, 0.5 * (1 - k)); moses(106, 112, 1 - k); elijah(294, 112, now, 1 - k); // 明亮的云从上面沉下来，把他们都罩在里头
      jesus(200, 106, now, 8.4); for (let n = 0; n < 30; n++) { const [u, v, w] = RND[n + 50]; haze(200 + (u - 0.5) * 520 + Math.sin(now * 0.3 + n) * 8, lerp(-120, 40 + v * 150, k), 80 + w * 50, 36 + w * 24, 0.9 * k, n % 3 ? '236,240,255' : HOLY); } jesus(200, 106, now, 8.4, 1 - k * 0.4); trio(200, 204, 1.2, 6);
    },
    voice({ s, now }) {
      sky(1); top(); for (let n = 0; n < 30; n++) { const [u, v, w] = RND[n + 50]; haze(200 + (u - 0.5) * 520 + Math.sin(now * 0.3 + n) * 8, 40 + v * 150, 80 + w * 50, 36 + w * 24, 0.62, n % 3 ? '206,216,244' : HOLY); } const k = ramp(s, 0.6, 3); haze(200, 10, 230 * k + 1, 130 * k + 1, 1.8 * k, HOLY); for (let n = 0; n < 70; n++) { const [u, v] = RND[n + 60], q = (now * 0.2 + v) % 1, a = Math.PI * (0.14 + u * 0.72), d = 10 + q * 200; ell(200 + Math.cos(a) * d * 1.1, 8 + Math.sin(a) * d, 2.4, 3); fill(`rgba(${HOLY},${Math.sin(q * Math.PI) * k})`); } haze(200, 120, 80, 60, k); jesus(200, 120, now, lerp(8.4, 11, k)); trio(200, 206, 1.2, 6);
    },
    fall({ s, now }) {
      sky(1); top(); haze(200, 40, 330, 140, 0.8 - 0.3 * ramp(s, 2, 6), HOLY); jesus(200, 104, now, 8.8); const k = ramp(s, 0.6, 3); three.forEach(([u, v, c], n) => { const x = 200 + u * 1.6 + Math.sin(now * 16 + n * 2) * 1.3 * k, y = lerp(188, 232, k) + v; ell(x, 244 + v, lerp(6, 18, k), lerp(2, 4, k)); fill('rgba(3,5,12,0.7)'); one(x, y, c, lerp(6.4, 4.6, k), lerp(1, 0.55, k)); }); // 三点光一下子贴到地上，发抖
    },
    touch({ s, now }) {
      sky(1); top(); const X = [138, 200, 262]; let gx = lerp(200, 116, ramp(s, 0, 1)); gx = lerp(gx, 240, ramp(s, 1.4, 5.4)); three.forEach(([, v, c], n) => { const k = ramp(s, 1 + n * 1.6, 2.4 + n * 1.6); ell(X[n], 244 + v, lerp(18, 8, k), lerp(4, 2.4, k)); fill('rgba(3,5,12,0.7)'); haze(X[n], lerp(232, 210, k) + v, 40 * k + 1, 30 * k + 1, k); one(X[n], lerp(232, 210, k) + v, c, lerp(4.6, 6.6, k), lerp(0.5, 1, k)); }); jesus(gx, lerp(104, 184, ramp(s, 0, 1.2)), now, 9);
    },
    alone({ s, now }) {
      sky(1); top(); const o = 1 - ramp(s, 0, 2.4); moses(106, 112, o * 0.8); elijah(294, 112, now, o * 0.8); jesus(200, 126, now, 9.4); const k = ramp(s, 1, 4), a = Math.sin(k * Math.PI * 2) * 120; three.forEach(([u, v, c], n) => { const x = 200 + u * 1.3, y = 206 + v; one(x, y, c, 6); look(x, y - 8, 200 + a * (n === 1 ? -1 : 1), 126 + Math.abs(a) * 0.1, c, 0.9, 5); }); // 左看右看，都没有了
    },
    down({ s, now }) {
      day(0.6); hills(190, L, R, 0.7); ground(198, '#1b2543'); village(330, 220, 0.62, 0.8, now); village(500, 220, 0.6, 0.8, now, 0.4); mass([[L, 90], [-120, 50], [10, 26], [70, 54], [130, 104], [180, 156], [240, 208], [262, 700], [L, 700]], '#232a48', GOLD, 60); const P = curve([14, 50], [140, 96], [50, 176], [250, 248]); road(P, 7, 24); const t = lerp(0.22, 0.92, ramp(s, 0, 7)); prints(P, t, GOLD, 0.9, 0.035); const [x, y] = P(t); [[0.12, PETER], [0.19, LAMP], [0.26, JOHN]].forEach(([d, c]) => { const [u, v] = P(Math.max(0, t - d)); one(u, v - 8, c, 6); light(u, v - 8, 2.6, '255,252,240', 1); }); jesus(x, y - 8, now, 8); say(x, y - 8, Math.PI * 1.15, now, GOLD, 1, 34, 13, 0.5); // 各人心里还亮着山上那一点白
    },
    first({ s, now }) {
      land(0.4, 146, now); const k = ramp(s, 0.4, 4.6); scroll(270, 92, 168, 84, k, 1, 3); haze(270, 92, 120, 70, 0.5); [[304, 172], [334, 180], [274, 178]].forEach(([x, y]) => { pr(x, y, 6); look(x, y - 9, x - 6, 146, PHAR, 0.8, 3); }); road((t) => [lerp(L, R, t), 236], 34, 34); jesus(150, 226, now, 8.4); [[112, 222, PETER], [90, 236, LAMP], [68, 222, JOHN]].forEach(([x, y, c], n) => { one(x, y, c, 6); if (!n) say(x, y, 0, now, c, 1, 30, 9, 0.4); }); // 文士说：带火的那一位要先来
      const v = ramp(s, 3.6, 6); haze(150, 86, 60 * v + 1, 50 * v + 1, v, HOLY); one(140, 88, HOLY, 7, v); flame(162, 102, 28, now, v);
    },
    restore({ s, now }) {
      day(0.45); far(140); ground(148, '#1c2643'); tufts(164, 100, now, 30); const x = lerp(-20, 330, ramp(s, 0, 6.4)); for (const [X, k, n] of [[70, 0.95, 0], [186, 1.05, 1], [308, 0.95, 2]]) { const q = ramp(x - X, -20, 50); fade(1 - q, () => { quad([[X - 50, 208], [X - 50, 178], [X - 34, 168], [X - 26, 188], [X - 8, 192], [X, 208]], '#22304f', PALE, 0.9, 1.3); quad([[X + 26, 208], [X + 28, 190], [X + 40, 182], [X + 50, 196], [X + 50, 208]], '#22304f', PALE, 0.9, 1.3); for (let m = 0; m < 9; m++) stone(X - 48 + m * 12, 211 - (m % 3) * 5, 0.9, m + n * 9); }); fade(q, () => house(X, 208, k, now, { stair: 0 })); } // 塌掉的房子，他走过的地方又都立起来
      haze(x, 236, 60, 44, 1, HOLY); one(x, 236, HOLY, 8); flame(x + 22, 248, 28, now); prints((q) => [lerp(-60, x - 6, q), 254], 1, HOLY, 0.9, 0.05);
    },
    came({ s, now }) {
      day(0.25); far(140); ground(148, '#1b2441'); house(54, 188, 0.95, now, { stair: 0 }); house(150, 180, 0.8, now, { stair: 0 }); village(332, 178, 0.6, 0.7, now); const h = ramp(s, 1, 2.8), o = ramp(s, 2.8, 4.4), v = ramp(s, 4.8, 7), x = 116, y = 224; haze(x, y, 70, 50, 1 - o, HOLY); one(x, y, HOLY, 8, 1 - o); flame(x + 21, y + 13, 30 * (1 - o * 0.8), now, 1 - o); if (o > 0) for (let n = 0; n < 6; n++) { const q = (now * 0.2 + n / 6) % 1; ell(x + 10 + Math.sin(q * 6 + n) * 5, y - q * 46, 2 + q * 3, 2 + q * 2); fill(`rgba(170,176,196,${0.55 * o * (1 - q)})`); } // 来过了，没人认出；围上来，灭了。同一伙人又转向金光
      for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU + 0.3, X0 = x + Math.cos(a) * lerp(130, 42, h) + (1 - h) * 60, Y0 = y + Math.sin(a) * lerp(44, 24, h), X1 = 304 + Math.cos(a) * 46, Y1 = 226 + Math.sin(a) * 25; one(lerp(X0, X1, v), lerp(Y0, Y1, v), n % 3 === 1 ? KING : FOE, 5.6, 0.35 + 0.65 * h); } jesus(304, 226, now, 8.4);
    },
    john({ s, now }) {
      sky(1); far(150, 0.6); ground(156, '#17203c'); const k = ramp(s, 1, 4.4), u = ramp(s, 4.2, 6.4); fade(k, () => { shape([[300, 156], [286, 178, 318, 192], [340, 214, 262, 236], [220, 256, 210, 700], [470, 700], [440, 240, 392, 214], [350, 190, 344, 156]]); g.closePath(); fill('#2a62a0'); ink(LAMP, 1, 1.5); for (let n = 0; n < 8; n++) { const q = (now * 0.16 + n / 8) % 1, x = lerp(320, 316, q) + (n % 3 - 1) * (10 + q * 46); seg(x, 160 + q * 100, x + 14 + q * 12, 161 + q * 100, LAMP, Math.sin(Math.PI * q), 1.4); } for (const [X, Y] of [[282, 172], [364, 184], [232, 240], [246, 232], [400, 212]]) for (const d of [-1, 0, 1]) seg(X + d * 3, Y, X + d * 7, Y - 26, LEAF, 0.95, 1.5); }); // 带火的那一位，原来就是河边的施洗约翰
      haze(262, 196, 80, 60, 1, k > 0.5 ? JOHN : HOLY); one(262, 196, HOLY, 8, 1 - k); one(262, 196, JOHN, 9, k); flame(286, 210, 28, now, 1 - k); jesus(56, 214, now, 8); [[112, 226, LAMP], [142, 212, PETER], [168, 234, JOHN]].forEach(([x, y, c]) => { one(x, y, c, 6.4); rays(x, y, 13, 21, c, u, 10, 1.4); look(x + 14, y - 3, 236, 200, c, u, 4); });
    },
    beg({ s, now }) {
      land(0.5, 146, now); mass([[L, 60], [-60, 40], [20, 84], [74, 146], [L, 146]], '#232a48', GOLD, 16); folkAt(270, 184, 116, 22, 30, { r: 4, now }); jesus(108, 220, now, 8.8); [[74, 214, PETER], [54, 228, LAMP], [44, 210, JOHN]].forEach(([x, y, c]) => one(x, y, c, 5)); const k = ramp(s, 0.4, 4), d = ramp(s, 4, 5), x = lerp(296, 162, k), y = lerp(222, 242, d); prints((q) => [lerp(296, x, q), 250], k, TEAL, 0.9, 0.1); dad(x, y, 7.6); say(x, y, Math.PI * 1.08, now, TEAL, d, 44, 11, 0.4); child(326, 240, 4.8, 0.6); grip(326, 240, now, 0.8, 0.55);
    },
    fire({ s, now }) {
      sky(0.9); far(140, 0.7); ground(148, '#1c2140'); for (let n = 0; n < 8; n++) { const a = Math.PI * (n / 7); stone(82 + Math.cos(a) * 44, 244 + Math.sin(a) * 10, 1, n); } for (const [a, c] of [[-20, 0.3], [6, -0.25], [18, 0.2]]) at(82 + a, 244, c, () => box(-20, -4, 40, 7, '#5a4030', WOOD, 1, 1.1)); for (let n = 0; n < 5; n++) flame(58 + n * 12, 244, 36 + ((n * 3) % 4) * 8, now, 1, n); // 左边做饭的火，右边溪水；那盏弱光一会儿跌向这边，一会儿跌向那边
      shape([[262, 700], [270, 236, 312, 214], [350, 196, 338, 170], [332, 156, 352, 148], [388, 148], [376, 170, 400, 192], [428, 222, 420, 700]]); g.closePath(); fill('#1d4478'); ink(LAMP, 1, 1.4); for (let n = 0; n < 7; n++) { const q = (now * 0.2 + n / 7) % 1; seg(356 - q * 26 + (n % 3) * 14, 156 + q * 116, 372 - q * 30 + (n % 3) * 15, 158 + q * 116, LAMP, Math.sin(Math.PI * q) * 0.9, 1.3); }
      const X = [200, 100, 318, 100, 318], q = Math.min(3.999, s * 0.58), i = Math.floor(q), m = ramp(q - i, 0.1, 0.8), x = lerp(X[i], X[i + 1], m), y = 224 - Math.sin(m * Math.PI) * 74; grip(x, y, now, 1, 0.85); child(x, y, 5.4, 0.7); if (m > 0.85) for (let n = 0; n < 7; n++) { const a = -Math.PI * (0.1 + n * 0.13), d = Math.max(0, q - i - 0.7) * 90; ell(x + Math.cos(a) * d, y + 6 + Math.sin(a) * d, 2, 2.6); fill(X[i + 1] < 200 ? 'rgba(255,190,110,0.9)' : 'rgba(200,224,255,0.9)'); } dad(lerp(200, x, 0.35), 250, 7);
    },
    unable({ s, now }) {
      land(0.25, 144, now, '#1f2038'); const cx = 214, cy = 224, i = Math.floor(s / 1.05); grip(cx, cy, now, 1, 1.4); child(cx, cy, 6, 0.6); dad(292, 238, 7.4); for (let n = 0; n < 9; n++) { const hx = 64 + (n % 3) * 26 + Math.floor(n / 3) * 6, hy = 196 + Math.floor(n / 3) * 22 + (n % 3) * 5, q = n % 6 === i % 6 && s < 6.2 ? Math.sin(Math.PI * cl((s % 1.05) / 1.05)) : 0, tried = n % 6 < i; one(lerp(hx - (tried ? 14 : 0), cx - 30, q), lerp(hy, cy, q), LAMP, 5.4, tried ? 0.55 : 1); if (q > 0.6) for (let m = 0; m < 5; m++) { const t = Math.PI + (m - 2) * 0.35; seg(cx + Math.cos(t) * 26, cy + Math.sin(t) * 26, cx + Math.cos(t) * 36, cy + Math.sin(t) * 36, FOE, q, 2); } } folkAt(346, 204, 48, 30, 14, { r: 4.2, a: 0.8, from: 90 }); // 一个个上前，一个个退回来，影子还在
    },
    bring({ s, now }) {
      land(0.35, 144, now); const t = ramp(s, 1.6, 6.4), x = lerp(330, 178, t); folkAt(220, 176, 170, 16, 26, { r: 4, a: lerp(1, 0.5, ramp(s, 0, 1.6)) }); jesus(96, 220, now, 9.4); say(96, 220, 0, now, GOLD, 1 - t * 0.6, 120, 15, 0.34); prints((q) => [lerp(350, x + 14, q), 246], 1, TEAL, 0.9, 0.08); grip(x, 226, now, 1, 1); child(x, 226, 5.4, 0.6); dad(x + 34, 234, 7.2);
    },
    heal({ s, now }) {
      land(lerp(0.2, 0.55, ramp(s, 4, 7.4)), 144, now); const k = ramp(s, 1, 4.4), u = ramp(s, 3.6, 6.8); jesus(110, 216, now, 9.6); say(110, 216, 0.05, now, GOLD, 1 - u, 96, 15, 0.22); const sx = lerp(222, 356, k), sy = lerp(206, 40, k); grip(sx, sy + 14, now, 1 - ramp(s, 4.6, 7), lerp(1.2, 0.7, k)); haze(218, 226, 110 * u + 1, 80 * u + 1, 1.2 * u, CHILD); child(218, 226, lerp(5.4, 8.4, u), lerp(0.55, 1, u)); rays(218, 226, 16, 28, CHILD, u, 14, 1.5); dad(lerp(280, 256, u), 236, 7.4); folkAt(334, 214, 50, 28, 14, { r: 4.2, from: 90 }); // 黑影被赶走，那盏弱光亮起来
    },
    ask({ s, now }) {
      room(now, { FY: 200, door: 340, open: 0.12 }); box(60, 118, 40, 7, '#5a4430', WOOD, 1, 1.2); lamp(80, 111, now, 1, 1.2); jesus(120, 218, now, 8.8); const t = ramp(s, 0, 4.4); [[176, 212], [214, 200], [206, 230], [244, 214], [238, 238], [274, 204], [270, 230], [302, 216], [300, 240]].forEach(([x, y], n) => one(lerp(x + 150, x, cl(t * 1.8 - n * 0.09)), y, n === 0 ? PETER : LAMP, 5.4)); say(176, 212, Math.PI, now, PETER, ramp(s, 2.6, 3.6), 44, 10, 0.4);
    },
    small({ s, now }) {
      sky(1); far(150, 0.5); ground(156, '#151d38'); jesus(200, 178, now, 9); const k = ramp(s, 0.6, 5.6); for (let n = 0; n < 7; n++) { const x = 56 + n * 48, y = 226 + (n % 2) * 12; one(x - 12, y, n === 3 ? PETER : LAMP, 5.8, 0.85); at(x + 8, y + 6, 0, () => { shape([[-11, -4], [-8, 4, 0, 4], [8, 4, 12, -5], [2, -1, -11, -4]]); g.closePath(); fill('#7a5634'); ink(GOLD, 1, 1.3); }); flame(x + 19, y + 2, lerp(30, 7, k) + Math.sin(now * 9 + n), now, 1, n); for (let m = 0; m < 2; m++) { const q = (now * 0.25 + m / 2 + n * 0.17) % 1; ell(x + 19 + Math.sin(q * 6) * 4, y - 8 - q * 26, 1.4 + q * 2, 1.4 + q * 2); fill(`rgba(170,178,200,${0.5 * k * (1 - q)})`); } }
    },
    seed({ s, now }) {
      day(0.5); far(150); ground(158, '#1f2947'); tufts(176, 90, now, 40); const k = ramp(s, 3, 8), x = lerp(120, 336, k), j = k > 0 && k < 1 ? Math.sin(now * 22) * 1.4 : 0; fade(k, () => { quad([[34, 200], [52, 188], [84, 192], [112, 184], [150, 190], [186, 186], [206, 200], [196, 218], [160, 226], [118, 220], [80, 228], [48, 216]], '#0f1226', STONE, 1, 1.4); quad([[48, 216], [66, 206], [96, 212], [124, 204], [158, 210], [196, 218], [160, 226], [118, 220], [80, 228]], '#2a2a40', STONE, 0.6, 1); for (let n = 0; n < 7; n++) stone(30 + n * 29, 232 - (n % 3) * 3 - (n === 0 || n === 6 ? 14 : 0), 0.7, n); }); // 一粒小得快看不见的种子；一整座山从这边挪到了那边
      at(x + j, 208, 0, () => { const H = [[-104, 0], [-82, -34], [-52, -66], [-24, -110], [2, -128], [22, -112], [52, -72], [80, -36], [106, 0], [60, 5], [-60, 5]]; path(H); g.closePath(); fill('#36406a'); ink(GOLD, 0.95, 1.6); for (const [u, v, w] of RND.slice(20, 50)) { const Y = -8 - v * 88, X = (u - 0.5) * 170 * (1 + Y / 130); path([[X, Y], [X + 6 + w * 6, Y - 6], [X + 16, Y + 3]]); ink(PALE, 0.45, 1); } }); for (let n = 0; n < 12; n++) { const [u, v] = RND[n + 9]; ell(x - 100 + (u - 0.5) * 60, 206 - v * 18, 2 + u * 2, 1.6 + u); fill(`rgba(206,170,110,${0.8 * Math.sin(k * Math.PI)})`); }
      one(150, 252, PETER, 5.6); him(118, 256, 5.4); him(260, 250, 5.4); haze(200, 238, 40, 28, 1.2); ell(200, 238, 2.6, 2.1); fill('#ffe9a8'); for (let n = 0; n < 6; n++) { const q = (now * 0.3 + n / 6) % 1; light(lerp(204, x, q), lerp(234, 190, q), 1.8, GOLD, ramp(s, 1.4, 2.6) * Math.sin(Math.PI * q)); }
    },
    handed({ s, now }) {
      const h = ramp(s, 0.4, 2.4), o = ramp(s, 2.6, 4), up = ramp(s, 6.4, 8.2), d = cl((s - 4.2) / 2.4) * 2; sky(1); K.dawn(Math.max(d > 0 && d < 2 ? 0.3 * Math.sin((d % 1) * Math.PI) : 0, 0.75 * up)); hills(150, L, R, 0.7); ground(158, '#1b2341'); tufts(176, 90, now, 26); if (d > 0 && d < 2) sun(lerp(-30, 430, d % 1), 130 - Math.sin((d % 1) * Math.PI) * 90, 10, now, 0.9); jesus(170, 206, now, 9, 1 - o); for (let n = 0; n < 11; n++) { const a = (n / 11) * Math.PI * 1.7 - 0.9, x = 170 + Math.cos(a) * lerp(230, 48, h), y = 208 + Math.sin(a) * lerp(90, 32, h); one(x, y, FOE, 6, 1 - up * 0.5); } folkAt(330, 226, 44, 26, 9, { r: 4.8, from: 12, a: 1 - o * 0.4 + up * 0.4 }); one(292, 206, PETER, 6); // 红的围上来，光灭了；第三天又亮
      if (up > 0) { haze(170, 206, 170 * up + 1, 120 * up + 1, up); jesus(170, 206, now, 10, up); rays(170, 206, 20, 40, GOLD, up, 20, 1.8); }
    },
    grief({ s, now }) {
      day(0.15); hills(108, L, R, 0.8); g.fillStyle = '#16305a'; g.fillRect(L, 108, R - L, 52); wavesAt(114, 156, now, LAMP, 0.26); shape([[L, 164], [60, 156, 200, 166], [330, 172, R, 160], [R, 700], [L, 700]]); g.closePath(); fill('#1c2340'); ink(STONE, 0.7, 1.3); const k = ramp(s, 0.6, 5.4); jesus(200, 188, now, 8.6); for (let n = 0; n < 12; n++) { const a = Math.PI * (0.02 + (n / 11) * 0.96), x = 200 + Math.cos(a) * 140 + (RND[n][0] - 0.5) * 14, y = 178 + Math.sin(a) * 40 + 30 * k; one(x, y, n === 5 ? PETER : LAMP, 5.6, lerp(1, 0.42, k)); if (n % 3 === 1) { const q = (now * 0.3 + n * 0.21) % 1; ell(x + 4, y + 8 + q * 14, 1.8, 2.8); fill(`rgba(170,200,250,${k * Math.sin(q * Math.PI)})`); } }
    },
    tax({ s, now }) {
      lakeside(0.55, now); house(52, 208, 0.95, now, { stair: 0 }); village(330, 188, 0.66, 0.8, now); village(490, 186, 0.6, 0.8, now, 0.4); const k = ramp(s, 0, 4.6), x = lerp(400, 250, k); one(140, 226, PETER, 8); [[0, 0], [22, 14], [28, -10]].forEach(([u, v]) => one(x + u, 224 + v, TAX, 6.4)); chest(x - 10, 256, 0.9); say(x, 224, Math.PI, now, TAX, ramp(s, 2.8, 3.8) * (1 - ramp(s, 5.4, 6.2)), 74, 11, 0.4); say(140, 226, 0, now, PETER, ramp(s, 5.8, 6.8), 74, 11, 0.4); if (k > 0.5) for (let n = 0; n < 4; n++) silver(x - 40 - n * 11, 254 + (n % 2) * 4, 6.4, 0.5, ramp(k, 0.5, 1));
    },
    kings({ s, now }) {
      room(now, { FY: 196, door: 50, open: 0.6 }); jesus(126, 214, now, 9); const t = ramp(s, 0, 1.8); one(lerp(50, 182, t), 222, PETER, 7); prints((q) => [lerp(50, lerp(50, 176, t), q), 238], t, PETER, 0.9, 0.12); say(126, 214, 0, now, GOLD, ramp(s, 1.4, 2.4), 36, 12, 0.6); const k = ramp(s, 2, 4); fade(k, () => { haze(306, 116, 100, 80, 0.7, KING); throne(306, 164, 0.86); king(306, 112, 7.6, 1, now); for (const [x, y] of [[238, 156], [254, 170], [232, 174]]) one(x, y, KING, 5); for (let n = 0; n < 5; n++) him(350 + (n % 3) * 15, 154 + Math.floor(n / 3) * 16 + (n % 2) * 5, 5); }); // 一边是王的儿子，一边是外人
    },
    free({ s, now }) {
      land(0.4, 130, now); throne(338, 178, 0.72); king(338, 136, 7, 1, now); road((q) => [lerp(L, R, q), 196], 24, 24); road((q) => [lerp(L, R, q), 244], 26, 26); chest(206, 250, 0.9); one(240, 238, TAX, 6.4); const t = cl(s / 6.4); for (let n = 0; n < 3; n++) { const x = lerp(-10 - n * 34, 306 - n * 28, t); one(x, 190, KING, 6); if (!n) prints((q) => [lerp(L, x - 8, q), 202], 1, KING, 0.7, 0.03); } for (let n = 0; n < 6; n++) { const x = Math.min(174 - n * 26, lerp(60 - n * 30, 340 - n * 60, t)), q = cl(s * 0.9 - 2 - n * 0.7); him(x, 238, 5.6); if (q > 0 && q < 1) silver(lerp(x, 206, q), lerp(234, 214, q) - Math.sin(q * Math.PI) * 18, 5.6); } for (let n = 0; n < 4; n++) if (s * 0.9 - 3 - n * 0.7 > 0) silver(198 + (n % 3) * 8, 214 - Math.floor(n / 3) * 4, 5); // 上面一条路：王的儿子空着手过去。下面：外人一个个交钱
    },
    hook({ s, now }) {
      day(0.5); hills(96, L, R, 0.7); g.fillStyle = '#1d4478'; g.fillRect(L, 96, R - L, 700); wavesAt(104, 290, now, LAMP, 0.32); { const q = g.createLinearGradient(0, 130, 0, 290); q.addColorStop(0, 'rgba(8,16,38,0)'); q.addColorStop(1, 'rgba(8,16,38,0.8)'); g.fillStyle = q; g.fillRect(L, 130, R - L, 300); } shape([[L, 118], [10, 112, 74, 124], [116, 140, 104, 176], [90, 220, 110, 700], [L, 700]]); g.closePath(); fill('#2b3048'); ink(STONE, 1, 1.7); village(-60, 118, 0.5, 0.8, now); village(14, 114, 0.36, 0.8, now); one(82, 112, PETER, 8); // 一根线、一个骨钩，抛进湖里；鱼群里游来一条
      const c = ramp(s, 0.4, 2), hx = lerp(96, 152, c), hy = c < 1 ? lerp(104, 128, c) - Math.sin(c * Math.PI) * 16 : lerp(128, 206, ramp(s, 2, 3.8)); g.beginPath(); g.moveTo(90, 110); g.quadraticCurveTo(lerp(90, 148, c), lerp(106, 104, c), hx, hy - 6); ink('236,226,196', 1, 1.4); g.beginPath(); g.arc(hx - 5, hy, 6, 0, Math.PI * 0.95); ink('244,236,214', 1, 2.4); seg(hx + 1, hy - 8, hx + 1, hy, '244,236,214', 1, 2.4); tila(lerp(360, 163, ramp(s, 2.6, 6.8)), 208, 0.72, now * 1.6, 0.25); for (const [x, y, k] of [[300, 158, 0.3], [340, 250, 0.34], [196, 262, 0.3], [470, 190, 0.4], [560, 240, 0.4]]) tila(x + Math.sin(now * 0.4 + x) * 12, y, k, now * 1.5 + x, 0);
    },
    coin({ s, now }) {
      lakeside(0.45, now); const o = ramp(s, 1.4, 3.6), u = ramp(s, 3.8, 6); one(48, 214, PETER, 8.4); const w = Math.max(0, Math.sin(s * 9)) * 3 * (1 - o), cx = lerp(153, 104, u), cy = lerp(207, 222, u); tila(136, 206 - w, 2, now * (1 - o * 0.8), o, -0.03); haze(cx, cy, 80 * u + 1, 56 * u + 1, 1.3 * u, LAMP); if (o > 0.3) silver(cx, cy, 13, 0.72, ramp(o, 0.3, 0.7)); rays(cx, cy, 18, 27, LAMP, u, 12, 1.4); // 掰开嘴，里面含着一块银币
      for (let n = 0; n < 6; n++) { const [a, c] = RND[n + 9]; ell(170 + a * 200, 262 + c * 8, 2.6, 1.4); fill('rgba(200,224,255,0.7)'); }
    },
    pay({ s, now }) {
      lakeside(0.6, now); house(332, 204, 0.95, now, { stair: 0 }); jesus(332, 228, now, 8.8); chest(150, 258, 1.1); one(94, 222, TAX, 6.8); one(76, 240, TAX, 6.2); one(112, 206, TAX, 6.2); const t = ramp(s, 0.2, 3.2), q = ramp(s, 3.4, 5), px = lerp(300, 200, t); prints((e) => [lerp(300, px + 8, e), 246], t, PETER, 0.9, 0.1); one(px, 230, PETER, 7.6); if (q < 1) silver(lerp(px - 14, 150, q), lerp(226, 214, q) - Math.sin(q * Math.PI) * 24, 8, 0.6); const v = ramp(s, 5, 6.4); haze(332, 228, 70 * v + 1, 52 * v + 1, v); haze(px, 230, 60 * v + 1, 44 * v + 1, v, PETER); haze(150, 214, 44 * v + 1, 24 * v + 1, 1.3 * v, LAMP); // 一块钱，算两个人的
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
